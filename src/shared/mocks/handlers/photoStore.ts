// @spec photos-003
// Хранилище фото мока. Типы повторяют контракт `Photo` из entities структурно,
// без импорта вверх по слоям (см. architecture-check).

export type MockPhotoRecord = {
  id: string;
  groupId: string;
  albumId: string;
  createdAt: string;
  url: string;
  width: number;
  height: number;
  thumbs: { size: number; url: string }[];
  thumbhash: string | null;
};

export type MockScope = { kind: 'group' | 'album'; id: string };

const DAY = 24 * 60 * 60 * 1000;
const THUMB_SIZES = [200, 400];

const picsum = (seed: string, w: number, h: number, ext = '') =>
  `https://picsum.photos/seed/${seed}/${w}/${h}${ext}`;

/** Детерминированный «шум» 0..1 — сиды одинаковы между перезагрузками. */
const noise = (n: number) => {
  const x = Math.sin(n * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};

/**
 * Сид-фото альбома: count штук за spanDays дней, начиная startDaysAgo дней назад.
 * thumbhash = null: picsum отдаёт случайные картинки, превью бы не совпало.
 */
const seedAlbum = (
  albumId: string,
  groupId: string,
  count: number,
  startDaysAgo: number,
  spanDays: number,
): MockPhotoRecord[] => {
  const now = Date.now();
  const step = (spanDays * DAY) / count;
  return Array.from({ length: count }, (_, i) => {
    const seed = `${albumId}-${i}`;
    const time = now - startDaysAgo * DAY - i * step - noise(i + albumId.length) * step * 0.8;
    return {
      id: `${albumId}-p${String(i).padStart(5, '0')}`,
      groupId,
      albumId,
      createdAt: new Date(time).toISOString(),
      url: picsum(seed, 1600, 1200),
      width: 1600,
      height: 1200,
      thumbs: THUMB_SIZES.map((size) => ({ size, url: picsum(seed, size, size, '.webp') })),
      thumbhash: null,
    };
  });
};

const byNewest = (a: MockPhotoRecord, b: MockPhotoRecord) =>
  b.createdAt.localeCompare(a.createdAt) || b.id.localeCompare(a.id);

/** Все фото, всегда отсортированы: createdAt desc, id desc. */
const photos: MockPhotoRecord[] = [
  // «Поход в горы»: 2100 фото за 18 месяцев
  ...seedAlbum('a1', '1', 1400, 12, 540),
  ...seedAlbum('a2', '1', 700, 5, 180),
  // «Байкал 2024»
  ...seedAlbum('a3', '2', 60, 30, 20),
].sort(byNewest);

export const photosOf = (scope: MockScope) =>
  photos.filter((p) => (scope.kind === 'group' ? p.groupId === scope.id : p.albumId === scope.id));

export const countPhotos = (filter: (p: MockPhotoRecord) => boolean) =>
  photos.reduce((sum, p) => (filter(p) ? sum + 1 : sum), 0);

/** Новое фото новее всех — встаёт в начало, порядок не нарушается. */
export const addPhoto = (photo: MockPhotoRecord) => {
  photos.unshift(photo);
};

export { THUMB_SIZES };
