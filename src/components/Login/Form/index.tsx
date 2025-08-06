// libraries
import type { FC } from 'react';
import { useNavigate } from 'react-router-dom';
import type { ObjectSchema } from 'yup';
import clsx from 'clsx';
// components
import Button from 'components/shared/Button';
import Form from 'components/shared/Form';
// constants
import { PATHS } from 'constants/routes';
// config
import { LOGIN_FORM_DEFAULT_VALUES, LOGIN_FORM_FIELDS, LOGIN_FORM_SCHEMA } from 'components/Login/Form/config';
// helpers
import { setAuthToken, setUserId } from 'helpers/auth';
import { handleErrorToast } from 'helpers/error';
import { showSuccessToast } from 'helpers/toast';
// hooks
import { useLoginMutation } from 'store/services/authApi';
// types
import type { LoginCredentials } from 'components/Login/Form/types';

const LoginForm: FC = () => {
  const [login, { isLoading }] = useLoginMutation();

  const navigate = useNavigate();

  const buttonText = isLoading ? 'Загрузка' : 'Войти';

  const handleSubmit = async (data: LoginCredentials): Promise<void> => {
    try {
      const { token, user } = await login(data).unwrap();

      setAuthToken(token);
      setUserId(user.id);

      showSuccessToast('Вы успешно авторизовались!');

      navigate(PATHS.PROJECTS);
    } catch (error) {
      handleErrorToast(error, 'Ошибка при авторизации');
    }
  };

  return (
    <Form<ObjectSchema<LoginCredentials>>
      defaultValues={LOGIN_FORM_DEFAULT_VALUES}
      onSubmit={handleSubmit}
      schema={LOGIN_FORM_SCHEMA}
    >
      {LOGIN_FORM_FIELDS.map(({
        className,
        component: Component,
        name,
        ...props
      }) => (
        <Component
          key={name}
          className={clsx('form-field', className)}
          name={name}
          {...props}
          disabled={isLoading}
        />
      ))}

      <Button className="login-form-btn" disabled={isLoading} type="submit">
        {buttonText}
      </Button>
    </Form>
  );
};

export default LoginForm;
