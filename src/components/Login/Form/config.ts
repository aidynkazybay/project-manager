// libraries
import * as yup from 'yup';
// components
import PasswordInput from 'components/shared/Form/PasswordInput';
import TextInput from 'components/shared/Form/TextInput';
// types
import type { LoginCredentials } from 'components/Login/Form/types';
import type { FormField } from 'types/form';

export const LOGIN_FORM_SCHEMA = yup.object().shape({
  username: yup.string().required('Поле обязательное'),
  password: yup.string().required('Поле обязательное'),
});

export const LOGIN_FORM_DEFAULT_VALUES: LoginCredentials = {
  username: 'user01',
  password: 'pass01',
};

export const LOGIN_FORM_FIELDS: FormField<LoginCredentials>[] = [
  {
    component: TextInput,
    label: 'Имя пользователя',
    name: 'username',
    placeholder: 'Введите имя пользователя',
  },
  {
    component: PasswordInput,
    label: 'Пароль',
    name: 'password',
    placeholder: 'Введите пароль',
  },
];
