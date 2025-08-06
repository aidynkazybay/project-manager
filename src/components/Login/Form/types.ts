// libraries
import * as yup from 'yup';
// config
import type { LOGIN_FORM_SCHEMA } from 'components/Login/Form/config';

export type LoginCredentials = yup.InferType<typeof LOGIN_FORM_SCHEMA>;
