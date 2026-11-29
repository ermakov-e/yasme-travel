import type { Group } from "../types";

/** Сколько историй у каждого участника: memberId → число историй, где он есть. */
export const countSharedGroups = (groups: Group[]): Map<string, number> => {
  const counts = new Map<string, number>();
  for (const group of groups) {
    for (const member of group.members) {
      counts.set(member.id, (counts.get(member.id) ?? 0) + 1);
    }
  }
  return counts;
};
