// libraries
import type { FC } from 'react';
import type { ObjectSchema } from 'yup';
import clsx from 'clsx';
// components
import ModalForm from 'components/shared/ModalForm';
// config
import { CHANGE_PASSWORD_FORM_FIELDS, CHANGE_PASSWORD_FORM_SCHEMA } from 'components/Profile/config';
// helpers
import { getUserId } from 'helpers/auth';
// hooks
import { useChangePasswordMutation } from 'store/services/userApi';
// types
import type { ChangePassword } from 'components/Profile/types';

type ProfileChangePasswordFormProps = {
  onClose: () => void;
};

const ProfileChangePasswordForm: FC<ProfileChangePasswordFormProps> = ({ onClose }) => {
  const [changePassword, { isLoading }] = useChangePasswordMutation();

  const handleSubmit = async (data: ChangePassword) => {
    const userId = getUserId();

    await changePassword({ userId, ...data }).unwrap();
  };

  return (
    <ModalForm<ObjectSchema<ChangePassword>>
      buttonText="Изменить"
      errorMessage="Ошибка при изменении пароля"
      isLoading={isLoading}
      onClose={onClose}
      onSubmitFn={handleSubmit}
      schema={CHANGE_PASSWORD_FORM_SCHEMA}
      successMessage="Пароль успешно изменён"
    >
      {CHANGE_PASSWORD_FORM_FIELDS.map(({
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
    </ModalForm>
  );
};

export default ProfileChangePasswordForm;
