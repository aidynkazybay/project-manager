// libraries
import type { ComponentType, SVGProps } from 'react';
import * as yup from 'yup';
// config
import type { CHANGE_PASSWORD_FORM_SCHEMA } from 'components/Profile/config';

export type ChangePassword = yup.InferType<typeof CHANGE_PASSWORD_FORM_SCHEMA>;

export type ProfileInfoItem = {
  key: string;
  label: string;
  value: string;
};

export type ProfileLinkItem = {
  key: string;
  label: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  link: string;
  linkText: string;
};
