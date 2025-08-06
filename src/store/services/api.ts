// libraries
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
// config
import { API_TAGS } from 'constants/api';
// helpers
import { getAuthToken } from 'helpers/auth';

export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: API_BASE_URL,
    prepareHeaders: (headers: Headers) => {
      const token = getAuthToken();

      headers.set('Authorization', `Bearer ${token}`);

      return headers;
    },
  }),
  endpoints: () => (
    {}
  ),
  tagTypes: [
    API_TAGS.PROJECTS,
    API_TAGS.TASKS,
    API_TAGS.TASK_FILES,
    API_TAGS.USERS,
  ],
});
