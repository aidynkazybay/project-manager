// libraries
import type { FC } from 'react';
import { Navigate } from 'react-router-dom';
// components
import LoginForm from 'components/Login/Form';
import Logo from 'components/shared/Logo';
// constants
import { PATHS } from 'constants/routes';
// helpers
import { getAuthToken } from 'helpers/auth';

const Login: FC = () => {
  const token = getAuthToken();

  if (token) {
    return <Navigate replace to={PATHS.PROJECTS} />;
  }

  return (
    <div className="login">
      <div className="login-card">
        <Logo className="login-logo" />

        <h3 className="login-title">
          Войти
        </h3>

        <LoginForm />
      </div>
    </div>
  );
};

export default Login;
