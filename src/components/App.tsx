// libraries
import { type FC, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
// components
import AppLayout from 'components/layout/AppLayout';
import Login from 'components/Login';
import NotFound from 'components/NotFound';
import Loader from 'components/shared/Loader';
import PrivateRoute from 'components/shared/PrivateRoute';
// constants
import { PATHS, PRIVATE_ROUTES } from 'constants/routes';

const App: FC = () => (
  <Suspense fallback={<Loader />}>
    <Routes>
      <Route element={<Login />} path={PATHS.LOGIN} />
      <Route element={<PrivateRoute />}>
        <Route element={<AppLayout />}>
          {PRIVATE_ROUTES.map(({ component: Component, key, path }) => (
            <Route key={key} element={<Component />} path={path} />
          ))}
        </Route>
      </Route>
      <Route element={<NotFound />} path="*" />
    </Routes>
  </Suspense>
);

export default App;
