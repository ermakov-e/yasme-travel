import { useCallback } from 'react';

import { useAppDispatch } from '@app/hooks';
import { pickThumb, type PhotoScope } from '@entities';

import { photosApi } from '../apiSlice';

// @spec photos-003

const PRELOAD_THUMBS = 12;
const GRID_COLUMNS = 3;

/** Сколько физических пикселей займёт ячейка сетки на этом экране. */
const cellPixels = () =>
  Math.ceil((window.innerWidth / GRID_COLUMNS) * (window.devicePixelRatio || 1));

/**
 * Предзагрузка ленты при намерении открыть историю или альбом:
 * сводка → первая страница и новые фото → первые миниатюры нужного размера.
 * Подписки сразу снимаются: данные остаются в кеше на keepUnusedDataFor.
 */
export const usePrefetchPhotoFeed = () => {
  const dispatch = useAppDispatch();

  return useCallback(
    async (scope: PhotoScope) => {
      const summarySub = dispatch(photosApi.endpoints.getPhotoSummary.initiate(scope));
      try {
        const { until } = await summarySub.unwrap();
        const pageSub = dispatch(
          photosApi.endpoints.getPhotoPage.initiate({ scope, until, page: 0 }),
        );
        const recentSub = dispatch(
          photosApi.endpoints.getRecentPhotos.initiate({ scope, after: until }),
        );
        try {
          const page = await pageSub.unwrap();
          const px = cellPixels();
          for (const photo of page.items.slice(0, PRELOAD_THUMBS)) {
            const image = new Image();
            image.decoding = 'async';
            image.src = pickThumb(photo, px);
          }
        } finally {
          pageSub.unsubscribe();
          recentSub.unsubscribe();
        }
      } catch {
        // Предзагрузка — оптимизация: ошибки не важны, галерея загрузит сама.
      } finally {
        summarySub.unsubscribe();
      }
    },
    [dispatch],
  );
};
