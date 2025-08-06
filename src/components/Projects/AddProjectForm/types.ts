// libraries
import * as yup from 'yup';
// config
import { ADD_PROJECT_FORM_SCHEMA } from 'components/Projects/AddProjectForm/config';

export type AddProjectParams = yup.InferType<typeof ADD_PROJECT_FORM_SCHEMA>;
