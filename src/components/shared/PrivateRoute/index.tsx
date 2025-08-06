// libraries
import type { FC } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
// constants
import { PATHS } from 'constants/routes';
// helpers
import { getAuthToken } from 'helpers/auth';

const PrivateRoute: FC = () => {
  const token = getAuthToken();

  if (!token) {
    return <Navigate replace to={PATHS.LOGIN} />;
  }

  return <Outlet />;
};

export default PrivateRoute;
