// libraries
import type { ReactNode } from 'react';
import * as yup from 'yup';
// config
import {
  EDIT_TASK_ASSIGNEE_FORM_SCHEMA,
  EDIT_TASK_STATUS_FORM_SCHEMA,
  TASK_COMMENT_SCHEMA,
  TASK_FILES_SCHEMA,
} from 'components/Tasks/TaskDetails/config';
// types
import type { TaskDetailsModalType, TaskStatus } from 'types/task';

export type EditTaskStatusParams = yup.InferType<typeof EDIT_TASK_STATUS_FORM_SCHEMA>;

export type EditTaskAssigneeParams = yup.InferType<typeof EDIT_TASK_ASSIGNEE_FORM_SCHEMA>;

export type AddTaskComment = yup.InferType<typeof TASK_COMMENT_SCHEMA>;

export type AddTaskFiles = yup.InferType<typeof TASK_FILES_SCHEMA>;

export type TaskDetailsInfoRowProps = {
  label: string;
  value: string;
  onClick?: () => void;
};

export type TaskDetailsInfo = TaskDetailsInfoRowProps & {
  key: string;
};

export type GetTaskDetailsModalsParams = {
  taskId: string;
  status: TaskStatus;
  assigneeId: string;
  closeModal: () => void;
};

export type TaskDetailsModalsMap = Record<Exclude<TaskDetailsModalType, null>, {
  title: string;
  component: ReactNode;
}>;
