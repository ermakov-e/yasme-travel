import { api } from '@shared/api/apiSlice';
import type { Photo } from '@entities';

// @spec photos-002

export interface UploadPhotoPayload {
  groupId: string;
  albumId: string;
  file: File;
}

export const photosApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getGroupPhotos: builder.query<Photo[], string>({
      query: (groupId) => `/groups/${groupId}/photos`,
      providesTags: (_result, _error, groupId) => [{ type: 'Photo', id: `group-${groupId}` }],
    }),

    getAlbumPhotos: builder.query<Photo[], string>({
      query: (albumId) => `/albums/${albumId}/photos`,
      providesTags: (_result, _error, albumId) => [{ type: 'Photo', id: `album-${albumId}` }],
    }),

    uploadPhoto: builder.mutation<Photo, UploadPhotoPayload>({
      query: ({ albumId, file }) => {
        const body = new FormData();
        body.append('file', file);
        return { url: `/albums/${albumId}/photos`, method: 'POST', body };
      },
      // Фото сразу кладём в кеш галерей: скелетон сменяется фото без перезапроса.
      async onQueryStarted({ groupId, albumId }, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          dispatch(
            photosApi.util.updateQueryData('getAlbumPhotos', albumId, (draft) => {
              draft.unshift(data);
            }),
          );
          dispatch(
            photosApi.util.updateQueryData('getGroupPhotos', groupId, (draft) => {
              draft.unshift(data);
            }),
          );
        } catch {
          // ошибка обрабатывается в useUploadPhotos
        }
      },
      // Счётчики фото в карточках альбомов и историй.
      invalidatesTags: (_result, _error, { groupId, albumId }) => [
        { type: 'Album', id: `group-${groupId}` },
        { type: 'Album', id: albumId },
        'Group',
      ],
    }),
  }),
});

export const { useGetGroupPhotosQuery, useGetAlbumPhotosQuery, useUploadPhotoMutation } =
  photosApi;
