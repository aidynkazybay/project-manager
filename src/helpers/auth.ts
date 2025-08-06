const TOKEN_STORAGE_KEY = 'token';
const USER_ID_STORAGE_KEY = 'userId';

export const getAuthToken = (): string | null => localStorage.getItem(
  TOKEN_STORAGE_KEY,
);

export const setAuthToken = (token: string) => localStorage.setItem(
  TOKEN_STORAGE_KEY,
  token,
);

export const removeAuthToken = () => localStorage.removeItem(TOKEN_STORAGE_KEY);

export const getUserId = (): string | null => localStorage.getItem(
  USER_ID_STORAGE_KEY,
);

export const setUserId = (userId: string) => localStorage.setItem(
  USER_ID_STORAGE_KEY,
  userId,
);

export const removeUserId = () => localStorage.removeItem(USER_ID_STORAGE_KEY);
