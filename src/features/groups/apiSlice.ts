import { api } from '@shared/api/apiSlice';
import type { Group, GroupLocation, GroupMember } from '@entities';

export interface CreateGroupPayload {
  name: string;
  location: GroupLocation;
  memberIds: string[];
}

export const groupsApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getGroups: builder.query<Group[], void>({
      query: () => '/groups',
      providesTags: ['Group'],
    }),

    getGroup: builder.query<Group, string>({
      query: (id) => `/groups/${id}`,
      providesTags: (_result, _error, id) => [{ type: 'Group', id }],
    }),

    getFriends: builder.query<GroupMember[], void>({
      query: () => '/friends',
      providesTags: ['User'],
    }),

    createGroup: builder.mutation<Group, CreateGroupPayload>({
      query: (data) => ({
        url: '/groups',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Group'],
    }),
  }),
});

export const {
  useGetGroupsQuery,
  useGetGroupQuery,
  useGetFriendsQuery,
  useCreateGroupMutation,
} = groupsApi;
