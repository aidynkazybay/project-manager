// constants
import { ENDPOINTS } from 'constants/api';
// config
import {
  invalidateUserTagById,
  provideUserListAndItemsTags,
  provideUserTagById,
} from 'store/config';
// services
import { api } from 'store/services/api';
// types
import type {
  ChangePasswordParams,
  ChangePasswordResponse,
  User,
  UserInfo,
} from 'types/user';

export const userApi = api.injectEndpoints({
  endpoints: (build) => (
    {
      getUsers: build.query<User[], void>({
        query: () => ENDPOINTS.USERS,
        providesTags: provideUserListAndItemsTags,
      }),

      getUserInfo: build.query<UserInfo, string>({
        query: (userId) => `${ENDPOINTS.USERS}/${userId}`,
        providesTags: provideUserTagById,
      }),

      changePassword: build.mutation<ChangePasswordResponse, ChangePasswordParams>(
        {
          query: ({ userId, ...body }) => (
            {
              url: `${ENDPOINTS.USERS}/${userId}/${ENDPOINTS.PASSWORD}`,
              method: 'PATCH',
              body,
            }
          ),
          invalidatesTags: invalidateUserTagById,
        },
      ),
    }
  ),
});

export const {
  useGetUsersQuery,
  useGetUserInfoQuery,
  useChangePasswordMutation,
} = userApi;
