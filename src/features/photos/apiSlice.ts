import { api } from '@shared/api/apiSlice';
import type { Photo, PhotoPage, PhotoScope, PhotoSummary } from '@entities';

// @spec photos-002
// @spec photos-003

/** Размер страницы ленты фото. */
export const PHOTO_PAGE_SIZE = 120;

export interface PhotoPageArgs {
  scope: PhotoScope;
  /** Снимок из summary: смещения стабильны, пока он не меняется. */
  until: string;
  page: number;
}

export interface RecentPhotosArgs {
  scope: PhotoScope;
  /** Фото новее снимка — загруженные после открытия галереи. */
  after: string;
}

export interface UploadPhotoPayload {
  groupId: string;
  albumId: string;
  file: File;
}

const basePath = (scope: PhotoScope) =>
  scope.kind === 'group' ? `/groups/${scope.id}/photos` : `/albums/${scope.id}/photos`;

const scopeTag = (scope: PhotoScope) => `${scope.kind}-${scope.id}`;

export const photosApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getPhotoSummary: builder.query<PhotoSummary, PhotoScope>({
      query: (scope) => `${basePath(scope)}/summary`,
      providesTags: (_result, _error, scope) => [{ type: 'Photo', id: `summary-${scopeTag(scope)}` }],
      keepUnusedDataFor: 300,
    }),

    getPhotoPage: builder.query<PhotoPage, PhotoPageArgs>({
      query: ({ scope, until, page }) => ({
        url: basePath(scope),
        params: { offset: page * PHOTO_PAGE_SIZE, limit: PHOTO_PAGE_SIZE, until },
      }),
      // Страницы вне видимого окна освобождаются, но держатся, чтобы возврат был мгновенным.
      keepUnusedDataFor: 120,
    }),

    getRecentPhotos: builder.query<PhotoPage, RecentPhotosArgs>({
      query: ({ scope, after }) => ({ url: basePath(scope), params: { after } }),
      providesTags: (_result, _error, { scope }) => [{ type: 'Photo', id: `recent-${scopeTag(scope)}` }],
      keepUnusedDataFor: 300,
    }),

    uploadPhoto: builder.mutation<Photo, UploadPhotoPayload>({
      query: ({ albumId, file }) => {
        const body = new FormData();
        body.append('file', file);
        return { url: `/albums/${albumId}/photos`, method: 'POST', body };
      },
      // Новое фото — в кеш «новых» всех открытых лент этой истории и альбома:
      // скелетон сменяется фото без перезапроса и без сдвига страниц снимка.
      async onQueryStarted({ groupId, albumId }, { dispatch, getState, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          const cached = photosApi.util.selectCachedArgsForQuery(getState(), 'getRecentPhotos');
          for (const args of cached) {
            const matches =
              (args.scope.kind === 'group' && args.scope.id === groupId) ||
              (args.scope.kind === 'album' && args.scope.id === albumId);
            if (!matches) continue;
            dispatch(
              photosApi.util.updateQueryData('getRecentPhotos', args, (draft) => {
                draft.items.unshift(data);
                draft.total += 1;
              }),
            );
          }
        } catch {
          // ошибка обрабатывается в useUploadPhotos
        }
      },
      // Счётчики фото в карточках альбомов и историй; новые фото — сверка с сервером
      // (фото уже вставлено выше, перезапрос лишь подтверждает его без мигания).
      invalidatesTags: (_result, _error, { groupId, albumId }) => [
        { type: 'Photo', id: `recent-group-${groupId}` },
        { type: 'Photo', id: `recent-album-${albumId}` },
        { type: 'Album', id: `group-${groupId}` },
        { type: 'Album', id: albumId },
        'Group',
      ],
    }),
  }),
});

export const {
  useGetPhotoSummaryQuery,
  useGetRecentPhotosQuery,
  useUploadPhotoMutation,
  usePrefetch: usePhotosPrefetch,
} = photosApi;
