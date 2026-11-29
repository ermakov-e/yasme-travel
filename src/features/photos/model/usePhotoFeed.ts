import { useCallback, useEffect, useMemo, useState } from 'react';
import { shallowEqual } from 'react-redux';
import { skipToken } from '@reduxjs/toolkit/query';

import { useAppDispatch, useAppSelector } from '@app/hooks';
import type {
  Photo,
  PhotoDateLabel,
  PhotoGridItem,
  PhotoPage,
  PhotoScope,
  PhotoSection,
} from '@entities';

import {
  PHOTO_PAGE_SIZE,
  photosApi,
  useGetPhotoSummaryQuery,
  useGetRecentPhotosQuery,
} from '../apiSlice';

// @spec photos-003

const NO_PHOTOS: Photo[] = [];
const PENDING: PhotoGridItem = { kind: 'pending' };
const PLACEHOLDER: PhotoGridItem = { kind: 'placeholder' };
/** Стабильные объекты ячеек: memo-ячейка сетки не перерисовывается без нужды. */
const photoItems = new WeakMap<Photo, PhotoGridItem>();
const photoItem = (photo: Photo): PhotoGridItem => {
  let item = photoItems.get(photo);
  if (!item) {
    item = { kind: 'photo', photo };
    photoItems.set(photo, item);
  }
  return item;
};

/**
 * Снимок не перезапрашивается при возврате на вкладку или в сеть: новый until сдвинул бы
 * все страницы. Свежие фото приходят через getRecentPhotos — он обновляется как обычно.
 */
const SNAPSHOT_SUBSCRIPTION = { refetchOnFocus: false, refetchOnReconnect: false } as const;

/** Сколько страниц держать подписанными по краям видимого окна. */
const PAGE_OVERSCAN = 1;

interface PageWindow {
  first: number;
  last: number;
}

export interface PhotoFeed {
  /** Всего ячеек: загружаются + новые + снимок. */
  count: number;
  getItem: (index: number) => PhotoGridItem;
  dateAt: (index: number) => PhotoDateLabel;
  /** Начала месяцев — для быстрой прокрутки. */
  sections: PhotoSection[];
  /** Сетка сообщает видимый диапазон ячеек [start, end). */
  onRangeChange: (start: number, end: number) => void;
  isLoading: boolean;
  isError: boolean;
  refetch: () => void;
}

/**
 * Лента фото истории или альбома: сводка → только видимые страницы снимка → новые фото.
 * Сетка не знает про страницы — она спрашивает ячейку по индексу.
 */
export const usePhotoFeed = (scope: PhotoScope | null, pendingCount = 0): PhotoFeed => {
  const dispatch = useAppDispatch();
  const kind = scope?.kind;
  const id = scope?.id;
  const stableScope = useMemo<PhotoScope | null>(
    () => (kind && id ? { kind, id } : null),
    [kind, id],
  );

  const summaryQuery = useGetPhotoSummaryQuery(stableScope ?? skipToken, SNAPSHOT_SUBSCRIPTION);
  const summary = summaryQuery.data;
  const until = summary?.until;
  const total = summary?.total ?? 0;

  const recentQuery = useGetRecentPhotosQuery(
    stableScope && until ? { scope: stableScope, after: until } : skipToken,
  );
  const recent = recentQuery.data?.items ?? NO_PHOTOS;
  const head = pendingCount + recent.length;

  // ── Окно страниц: подписываемся только на видимые (+запас) ────────────────
  const [pageWindow, setPageWindow] = useState<PageWindow>({ first: 0, last: 0 });
  const lastPage = Math.max(0, Math.ceil(total / PHOTO_PAGE_SIZE) - 1);
  const first = Math.min(pageWindow.first, lastPage);
  const last = Math.min(pageWindow.last, lastPage);
  const pagesKey = total > 0 && until ? `${first}-${last}` : '';

  useEffect(() => {
    if (!stableScope || !until || !pagesKey) return;
    const [from, to] = pagesKey.split('-').map(Number);
    const subscriptions: { unsubscribe: () => void }[] = [];
    for (let page = from; page <= to; page += 1) {
      subscriptions.push(
        dispatch(
          photosApi.endpoints.getPhotoPage.initiate(
            { scope: stableScope, until, page },
            { subscriptionOptions: SNAPSHOT_SUBSCRIPTION },
          ),
        ),
      );
    }
    return () => subscriptions.forEach((subscription) => subscription.unsubscribe());
  }, [dispatch, stableScope, until, pagesKey]);

  const pageSelectors = useMemo(() => {
    if (!stableScope || !until || !pagesKey) return [];
    const [from, to] = pagesKey.split('-').map(Number);
    return Array.from({ length: to - from + 1 }, (_, i) => ({
      page: from + i,
      select: photosApi.endpoints.getPhotoPage.select({ scope: stableScope, until, page: from + i }),
    }));
  }, [stableScope, until, pagesKey]);

  const pageData = useAppSelector(
    (state) => pageSelectors.map(({ select }) => select(state).data),
    shallowEqual,
  );

  const pages = useMemo(() => {
    const map = new Map<number, PhotoPage>();
    pageSelectors.forEach(({ page }, i) => {
      const data = pageData[i];
      if (data) map.set(page, data);
    });
    return map;
  }, [pageSelectors, pageData]);

  const onRangeChange = useCallback(
    (start: number, end: number) => {
      const from = Math.max(0, start - head);
      const to = Math.max(0, end - 1 - head);
      const next = {
        first: Math.max(0, Math.floor(from / PHOTO_PAGE_SIZE) - PAGE_OVERSCAN),
        last: Math.floor(to / PHOTO_PAGE_SIZE) + PAGE_OVERSCAN,
      };
      setPageWindow((prev) =>
        prev.first === next.first && prev.last === next.last ? prev : next,
      );
    },
    [head],
  );

  // ── Ячейки ──────────────────────────────────────────────────────────────
  const getItem = useCallback(
    (index: number): PhotoGridItem => {
      if (index < pendingCount) return PENDING;
      if (index < head) return photoItem(recent[index - pendingCount]);
      const offset = index - head;
      const photo = pages.get(Math.floor(offset / PHOTO_PAGE_SIZE))?.items[offset % PHOTO_PAGE_SIZE];
      return photo ? photoItem(photo) : PLACEHOLDER;
    },
    [pendingCount, head, recent, pages],
  );

  // ── Месяцы: из сводки, без загрузки страниц ───────────────────────────────
  const sections = useMemo<PhotoSection[]>(
    () =>
      (summary?.months ?? []).reduce<{ list: PhotoSection[]; next: number }>(
        (acc, { month, count }) => ({
          list: [...acc.list, { month, startIndex: acc.next }],
          next: acc.next + count,
        }),
        { list: [], next: head },
      ).list,
    [summary, head],
  );

  const dateAt = useCallback(
    (index: number): PhotoDateLabel => {
      // Загружаемые сейчас — это «сегодня».
      if (index < pendingCount) return { kind: 'day', iso: new Date().toISOString() };
      const item = getItem(index);
      if (item.kind === 'photo') return { kind: 'day', iso: item.photo.createdAt };
      let section: PhotoSection | undefined;
      for (const candidate of sections) {
        if (candidate.startIndex > index) break;
        section = candidate;
      }
      return section ? { kind: 'month', month: section.month } : null;
    },
    [pendingCount, getItem, sections],
  );

  const { refetch: refetchSummary } = summaryQuery;
  const refetch = useCallback(() => {
    refetchSummary();
  }, [refetchSummary]);

  return {
    count: head + total,
    getItem,
    dateAt,
    sections,
    onRangeChange,
    isLoading: summaryQuery.isLoading,
    isError: summaryQuery.isError,
    refetch,
  };
};
