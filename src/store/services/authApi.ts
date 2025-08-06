// config
import { ENDPOINTS } from 'constants/api';
// services
import { api } from 'store/services/api';
// types
import type { LoginCredentials } from 'components/Login/Form/types';
import type { LoginResponse } from 'types/auth';

export const authApi = api.injectEndpoints({
  endpoints: (build) => (
    {
      login: build.mutation<LoginResponse, LoginCredentials>({
        query: (body) => (
          {
            url: ENDPOINTS.LOGIN,
            method: 'POST',
            body,
          }
        ),
      }),
    }
  ),
});

export const { useLoginMutation } = authApi;
