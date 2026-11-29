import { http, HttpResponse, delay } from 'msw';
import { rgbaToThumbHash } from 'thumbhash';

import { findAlbum } from './albums';
import { addPhoto, photosOf, THUMB_SIZES, type MockPhotoRecord, type MockScope } from './photoStore';

// @spec photos-003
// Контракт: summary → страницы по смещению внутри снимка until → новые фото after=until.

const BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';
const MAX_LIMIT = 500;
const THUMBHASH_MAX_SIDE = 100;

/**
 * Кеш-заголовки контракта (ADR-0006). MSW отвечает из service worker, поэтому
 * в моке они не кешируются браузером — но реальный бэкенд обязан отдавать именно их.
 */
const CACHE = {
  /** Сводка меняется с каждым новым фото — всегда сверяться с сервером. */
  revalidate: { 'Cache-Control': 'private, no-cache' },
  /** Страница внутри снимка (until) неизменна навсегда. */
  immutable: { 'Cache-Control': 'private, max-age=31536000, immutable' },
  noStore: { 'Cache-Control': 'no-store' },
} as const;

const scopeFrom = (kind: MockScope['kind'], id: unknown): MockScope => ({ kind, id: String(id) });

const inSnapshot = (until: string) => (p: MockPhotoRecord) => p.createdAt <= until;

const summary = (scope: MockScope) => {
  const until = new Date().toISOString();
  const items = photosOf(scope).filter(inSnapshot(until));
  const months: { month: string; count: number }[] = [];
  for (const photo of items) {
    const month = photo.createdAt.slice(0, 7);
    const last = months[months.length - 1];
    if (last?.month === month) last.count += 1;
    else months.push({ month, count: 1 });
  }
  return { total: items.length, until, months };
};

/** GET …/photos: либо страница снимка (offset/limit/until), либо новые фото (after). */
const list = (scope: MockScope, url: URL) => {
  const after = url.searchParams.get('after');
  if (after) {
    const items = photosOf(scope).filter((p) => p.createdAt > after);
    return { body: { items, total: items.length }, headers: CACHE.revalidate };
  }

  const until = url.searchParams.get('until') ?? new Date().toISOString();
  const offset = Math.max(0, Number(url.searchParams.get('offset') ?? 0));
  const limit = Math.min(MAX_LIMIT, Math.max(1, Number(url.searchParams.get('limit') ?? 120)));
  const snapshot = photosOf(scope).filter(inSnapshot(until));
  const body = { items: snapshot.slice(offset, offset + limit), total: snapshot.length };
  return { body, headers: url.searchParams.has('until') ? CACHE.immutable : CACHE.revalidate };
};

// ─── Обработка загрузки: то, что будет делать бэкенд ─────────────────────────

const toBlobUrl = (canvas: HTMLCanvasElement) =>
  new Promise<string | null>((resolve) =>
    canvas.toBlob((blob) => resolve(blob ? URL.createObjectURL(blob) : null), 'image/webp', 0.82),
  );

/** Квадратная миниатюра с центральной обрезкой (как object-fit: cover). */
const makeThumb = async (bitmap: ImageBitmap, size: number) => {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const side = Math.min(bitmap.width, bitmap.height);
  const sx = (bitmap.width - side) / 2;
  const sy = (bitmap.height - side) / 2;
  canvas.getContext('2d')?.drawImage(bitmap, sx, sy, side, side, 0, 0, size, size);
  const url = await toBlobUrl(canvas);
  return url ? { size, url } : null;
};

const makeThumbhash = (bitmap: ImageBitmap) => {
  const scale = THUMBHASH_MAX_SIDE / Math.max(bitmap.width, bitmap.height);
  const w = Math.max(1, Math.round(bitmap.width * scale));
  const h = Math.max(1, Math.round(bitmap.height * scale));
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  ctx.drawImage(bitmap, 0, 0, w, h);
  const hash = rgbaToThumbHash(w, h, ctx.getImageData(0, 0, w, h).data);
  return btoa(String.fromCharCode(...hash));
};

const processUpload = async (file: File) => {
  try {
    const bitmap = await createImageBitmap(file);
    const thumbs = (await Promise.all(THUMB_SIZES.map((size) => makeThumb(bitmap, size)))).filter(
      (thumb): thumb is { size: number; url: string } => thumb !== null,
    );
    const result = { width: bitmap.width, height: bitmap.height, thumbs, thumbhash: makeThumbhash(bitmap) };
    bitmap.close();
    return result;
  } catch {
    // Формат, который браузер не декодирует (например, HEIC): только оригинал.
    return { width: 0, height: 0, thumbs: [], thumbhash: null };
  }
};

export const photosHandlers = [
  http.get(`${BASE_URL}/groups/:id/photos/summary`, async ({ params }) => {
    await delay(250);
    return HttpResponse.json(summary(scopeFrom('group', params.id)), { headers: CACHE.revalidate });
  }),

  http.get(`${BASE_URL}/albums/:albumId/photos/summary`, async ({ params }) => {
    await delay(250);
    return HttpResponse.json(summary(scopeFrom('album', params.albumId)), {
      headers: CACHE.revalidate,
    });
  }),

  http.get(`${BASE_URL}/groups/:id/photos`, async ({ params, request }) => {
    await delay(350);
    const { body, headers } = list(scopeFrom('group', params.id), new URL(request.url));
    return HttpResponse.json(body, { headers });
  }),

  http.get(`${BASE_URL}/albums/:albumId/photos`, async ({ params, request }) => {
    await delay(350);
    const { body, headers } = list(scopeFrom('album', params.albumId), new URL(request.url));
    return HttpResponse.json(body, { headers });
  }),

  http.post(`${BASE_URL}/albums/:albumId/photos`, async ({ params, request }) => {
    await delay(1000 + Math.round(Math.random() * 1000));
    const album = findAlbum(String(params.albumId));
    if (!album) {
      return HttpResponse.json({ message: 'Альбом не найден' }, { status: 404 });
    }

    const form = await request.formData();
    const file = form.get('file');
    if (!(file instanceof File) || !file.type.startsWith('image/')) {
      return HttpResponse.json({ message: 'Нужен файл изображения' }, { status: 400 });
    }

    const processed = await processUpload(file);
    const photo: MockPhotoRecord = {
      id: `p${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      groupId: album.groupId,
      albumId: album.id,
      createdAt: new Date().toISOString(),
      url: URL.createObjectURL(file),
      ...processed,
    };
    addPhoto(photo);
    return HttpResponse.json(photo, { status: 201, headers: CACHE.noStore });
  }),
];
