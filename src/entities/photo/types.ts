// @spec photos-003

/** Квадратная миниатюра size×size (сетка галереи). */
export interface PhotoThumb {
  size: number;
  url: string;
}

export interface Photo {
  id: string;
  groupId: string;
  albumId: string;
  createdAt: string;
  /** Оригинал — для будущего полноэкранного просмотра; в сетке не грузится. */
  url: string;
  width: number;
  height: number;
  /** Квадратные миниатюры по возрастанию size. */
  thumbs: PhotoThumb[];
  /** ThumbHash (base64) — размытое превью до загрузки миниатюры. */
  thumbhash: string | null;
}

/** Чьи фото: вся история или один альбом. */
export interface PhotoScope {
  kind: "group" | "album";
  id: string;
}

export interface PhotoMonth {
  /** «2026-11» */
  month: string;
  count: number;
}

export interface PhotoSummary {
  /** Фото в снимке (до until включительно). */
  total: number;
  /** Момент снимка: страницы стабильны, пока он не меняется. */
  until: string;
  /** Счётчики по месяцам, новые первыми. */
  months: PhotoMonth[];
}

export interface PhotoPage {
  items: Photo[];
  total: number;
}

/** Ячейка сетки: загружается файл, ещё нет данных страницы, или фото. */
export type PhotoGridItem =
  | { kind: "pending" }
  | { kind: "placeholder" }
  | { kind: "photo"; photo: Photo };

/** Что показать в хедере галереи для верхней видимой ячейки. */
export type PhotoDateLabel = { kind: "day"; iso: string } | { kind: "month"; month: string } | null;

/** Начало месяца в ленте — для быстрой прокрутки. */
export interface PhotoSection {
  month: string;
  startIndex: number;
}
