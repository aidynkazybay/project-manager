// libraries
import * as yup from 'yup';
// config
import { ADD_TASK_FORM_SCHEMA } from 'components/Tasks/AddTaskForm/config';

export type AddTaskParams = yup.InferType<typeof ADD_TASK_FORM_SCHEMA>;
