import path from "node:path";

import { exists, markdownLinks, parseFrontmatter, read, walk } from "../lib.mjs";

export const scanSpecs = () =>
  walk(
    "docs/specs",
    (file) =>
      file.endsWith(".md") &&
      !file.endsWith("/README.md") &&
      !/\/_[^/]+\.md$/.test(file),
  ).map((file) => {
    const raw = read(file);
    const { data, body } = parseFrontmatter(raw);
    const fallbackId = /(\d{3})-[^/]+\.md$/.exec(file)?.[1] ?? file;
    return { file, id: data.id ?? fallbackId, data, body, raw };
  });

export const scanMarkers = () =>
  walk("src", (file) => /\.(ts|tsx)$/.test(file)).flatMap((file) => {
    const source = read(file);
    return [...source.matchAll(/@spec\s+([A-Za-z0-9-]+)/g)].map((match) => ({
      file,
      id: match[1].toLowerCase(),
    }));
  });

export const scanSpecSections = (body) =>
  [...body.matchAll(/^##\s+(.+)$/gm)].map((match) => match[1].trim());

export const scanDocLinks = () => {
  const files = [
    ...walk("docs", (file) => file.endsWith(".md")),
    "README.md",
    "AGENTS.md",
  ];
  const broken = [];

  for (const file of files) {
    if (!exists(file)) continue;
    const source = read(file);

    for (const target of markdownLinks(source)) {
      const resolved = path.posix.normalize(path.posix.join(path.posix.dirname(file), target));
      const candidates = [resolved, `${resolved}.md`, `${resolved}/README.md`];
      if (!candidates.some((candidate) => exists(candidate))) {
        broken.push({ file, target });
      }
    }
  }

  return broken;
};

// ─── Связи спек и текущее поведение (platform-008) ──────────────────────────

/** Зачёркнутое требование: \`- ~~текст~~ (заменено: groups-004)\` в одну строку. */
const REPLACED_RE = /^(\s*)-\s+~~(.+?)~~\s*\(заменено:\s*([A-Za-z0-9-]+)\)\s*$/;

/** Область спеки — каталог \`docs/specs/<area>/\`. */
export const specArea = (spec) => spec.file.split("/")[2] ?? "—";

export const specLinks = (spec, key) =>
  (Array.isArray(spec.data[key]) ? spec.data[key] : []).map((id) => id.toLowerCase());

/** Строки секции \`## <title>\` до следующего заголовка второго уровня. */
const sectionLines = (body, title) => {
  const lines = body.split("\n");
  const start = lines.findIndex((line) => new RegExp(`^##\\s+${title}\\s*$`).test(line));
  if (start === -1) return [];
  const rest = lines.slice(start + 1);
  const end = rest.findIndex((line) => /^##\s/.test(line));
  return end === -1 ? rest : rest.slice(0, end);
};

/**
 * Раздел «Требования» без зачёркнутых пунктов (и их вложенных строк)
 * плюс список заменённых требований.
 */
export const parseRequirements = (body) => {
  const kept = [];
  const replaced = [];
  const malformed = [];
  let skipIndent = null;

  for (const line of sectionLines(body, "Требования")) {
    const indent = /^\s*/.exec(line)[0].length;

    if (skipIndent !== null) {
      if (line.trim() !== "" && indent > skipIndent) continue;
      if (line.trim() !== "") skipIndent = null;
    }

    const match = REPLACED_RE.exec(line);
    if (match) {
      replaced.push({ text: match[2].trim(), by: match[3].toLowerCase() });
      skipIndent = match[1].length;
      continue;
    }

    // Пункт начинается с зачёркивания, но не в формате «~~текст~~ (заменено: id)»
    if (/^\s*-\s+~~/.test(line)) malformed.push(line.trim());
    kept.push(line);
  }

  return { text: kept.join("\n").trim(), replaced, malformed };
};

/** Ошибки связей: несуществующие ID, самоссылки, статусы, согласованность зачёркиваний. */
export const scanSpecRelations = (specs) => {
  const byId = new Map(specs.map((spec) => [spec.id, spec]));
  const problems = [];
  const add = (spec, message) => problems.push({ file: spec.file, message });

  for (const spec of specs) {
    for (const key of ["extends", "supersedes"]) {
      if (spec.data[key] !== undefined && !Array.isArray(spec.data[key])) {
        add(spec, `поле ${key} должно быть списком`);
        continue;
      }
      for (const id of specLinks(spec, key)) {
        const target = byId.get(id);
        if (id === spec.id) add(spec, `${key} ссылается на саму спеку`);
        else if (!target) add(spec, `${key}: спека ${id} не найдена`);
        else if (key === "supersedes" && target.data.status !== "deprecated") {
          add(spec, `supersedes: ${id} должна быть в статусе deprecated (сейчас ${target.data.status})`);
        } else if (key === "extends" && target.data.status === "deprecated") {
          add(spec, `extends: ${id} устарела — ссылайтесь на заменившую её спеку`);
        }
      }
    }

    const { replaced, malformed } = parseRequirements(spec.body);
    for (const line of malformed) {
      add(spec, `неверный формат заменённого требования (ожидается «- ~~текст~~ (заменено: id)» в одну строку): ${line}`);
    }
    for (const item of replaced) {
      const target = byId.get(item.by);
      if (!target) {
        add(spec, `требование заменено несуществующей спекой ${item.by}: «${item.text}»`);
      } else if (![...specLinks(target, "extends"), ...specLinks(target, "supersedes")].includes(spec.id)) {
        add(spec, `требование заменено спекой ${item.by}, но она не указывает ${spec.id} в extends/supersedes`);
      }
    }
  }

  return problems;
};
