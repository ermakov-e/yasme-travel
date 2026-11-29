import { api } from '@shared/api/apiSlice';
import type { Album, GroupLocation } from '@entities';

// @spec photos-002

export interface CreateAlbumPayload {
  groupId: string;
  name: string;
  location: GroupLocation;
  cover: File;
}

export const albumsApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getAlbums: builder.query<Album[], string>({
      query: (groupId) => `/groups/${groupId}/albums`,
      providesTags: (_result, _error, groupId) => [{ type: 'Album', id: `group-${groupId}` }],
    }),

    getAlbum: builder.query<Album, string>({
      query: (albumId) => `/albums/${albumId}`,
      providesTags: (_result, _error, albumId) => [{ type: 'Album', id: albumId }],
    }),

    createAlbum: builder.mutation<Album, CreateAlbumPayload>({
      query: ({ groupId, name, location, cover }) => {
        const body = new FormData();
        body.append('name', name);
        body.append('lat', String(location.lat));
        body.append('lng', String(location.lng));
        if (location.address) body.append('address', location.address);
        body.append('cover', cover);
        return { url: `/groups/${groupId}/albums`, method: 'POST', body };
      },
      invalidatesTags: (_result, _error, { groupId }) => [
        { type: 'Album', id: `group-${groupId}` },
        // счётчики альбомов в карточках историй
        'Group',
      ],
    }),
  }),
});

export const {
  useGetAlbumsQuery,
  useGetAlbumQuery,
  useCreateAlbumMutation,
  usePrefetch: useAlbumsPrefetch,
} = albumsApi;
