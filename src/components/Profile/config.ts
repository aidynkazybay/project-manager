// libraries
import * as yup from 'yup';
// components
import PasswordInput from 'components/shared/Form/PasswordInput';
// static
import FacebookIcon from 'assets/icons/facebook.svg?react';
import GithubIcon from 'assets/icons/github.svg?react';
import InstagramIcon from 'assets/icons/instagram.svg?react';
import LinkedinIcon from 'assets/icons/linkedin.svg?react';
import WebsiteIcon from 'assets/icons/website.svg?react';
// types
import type { ChangePassword, ProfileInfoItem, ProfileLinkItem } from 'components/Profile/types';
import type { FormField } from 'types/form';

export const CHANGE_PASSWORD_FORM_SCHEMA = yup.object().shape({
  oldPassword: yup.string().required('Поле обязательное'),
  newPassword: yup.string().required('Поле обязательное'),
});

export const CHANGE_PASSWORD_FORM_FIELDS: FormField<ChangePassword>[] = [
  {
    component: PasswordInput,
    label: 'Старый пароль',
    name: 'oldPassword',
    placeholder: 'Введите пароль',
  },
  {
    component: PasswordInput,
    label: 'Новый пароль',
    name: 'newPassword',
    placeholder: 'Введите пароль',
  },
];

export const PROFILE_INFO: ProfileInfoItem[] = [
  {
    key: 'email',
    label: 'Email адрес',
    value: 'some.email@example.com',
  },
  {
    key: 'fullName',
    label: 'ФИО',
    value: 'Александров Александр Александрович',
  },
  {
    key: 'phone',
    label: 'Номер телефона',
    value: '+7 (777) 777-77-77',
  },
  {
    key: 'address',
    label: 'Адрес',
    value: 'г. Алматы, ул. Жибек Жолы 27, 98',
  },
];

export const PROFILE_LINKS: ProfileLinkItem[] = [
  {
    key: 'website',
    label: 'Website',
    icon: WebsiteIcon,
    link: 'https://www.google.com/',
    linkText: 'link',
  },
  {
    key: 'github',
    label: 'Github',
    icon: GithubIcon,
    link: 'https://github.com/',
    linkText: 'link',
  },
  {
    key: 'facebook',
    label: 'Facebook',
    icon: FacebookIcon,
    link: 'https://www.facebook.com/',
    linkText: 'link',
  },
  {
    key: 'instagram',
    label: 'Instagram',
    icon: InstagramIcon,
    link: 'https://www.instagram.com/',
    linkText: 'link',
  },
  {
    key: 'linkedin',
    label: 'Linkedin',
    icon: LinkedinIcon,
    link: 'https://www.linkedin.com/',
    linkText: 'link',
  },
];
