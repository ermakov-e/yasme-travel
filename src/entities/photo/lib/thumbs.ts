import { thumbHashToDataURL } from "thumbhash";

import type { Photo } from "../types";

// @spec photos-003

/** srcset квадратных миниатюр: «…/200.webp 200w, …/400.webp 400w». Без миниатюр — оригинал. */
export const thumbSrcSet = (photo: Photo): string | undefined =>
  photo.thumbs.length > 0
    ? photo.thumbs.map((thumb) => `${thumb.url} ${thumb.size}w`).join(", ")
    : undefined;

/** src по умолчанию: самая маленькая миниатюра (браузер возьмёт нужную из srcset). */
export const thumbSrc = (photo: Photo): string => photo.thumbs[0]?.url ?? photo.url;

/** Миниатюра не меньше px физических пикселей — для предзагрузки. */
export const pickThumb = (photo: Photo, px: number): string =>
  (photo.thumbs.find((thumb) => thumb.size >= px) ?? photo.thumbs[photo.thumbs.length - 1])?.url ??
  photo.url;

const MAX_CACHE = 800;
const placeholderCache = new Map<string, string>();

/** ThumbHash → data URL размытого превью; результат кешируется. */
export const thumbhashPlaceholder = (hash: string | null): string | undefined => {
  if (!hash) return undefined;
  const cached = placeholderCache.get(hash);
  if (cached) return cached;

  try {
    const bytes = Uint8Array.from(atob(hash), (char) => char.charCodeAt(0));
    const url = thumbHashToDataURL(bytes);
    if (placeholderCache.size >= MAX_CACHE) {
      const oldest = placeholderCache.keys().next().value;
      if (oldest) placeholderCache.delete(oldest);
    }
    placeholderCache.set(hash, url);
    return url;
  } catch {
    return undefined;
  }
};
