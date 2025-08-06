// libraries
import { configureStore } from '@reduxjs/toolkit';
// services
import { api } from 'store/services/api';

export const store = configureStore({
  reducer: {
    [api.reducerPath]: api.reducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware()
    .concat(api.middleware),
});
