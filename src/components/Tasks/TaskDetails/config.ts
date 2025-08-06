// libraries
import { createElement } from 'react';
import * as yup from 'yup';
// components
import TaskDetailsEditAssigneeForm from 'components/Tasks/TaskDetails/EditAssigneeForm';
import TaskDetailsEditStatusForm from 'components/Tasks/TaskDetails/EditStatusForm';
// constants
import { MAX_FILE_SIZE } from 'constants/file';
// types
import type { AddTaskComment, GetTaskDetailsModalsParams, TaskDetailsModalsMap } from 'components/Tasks/TaskDetails/types';
import type { TaskStatus } from 'types/task';

export const EDIT_TASK_STATUS_FORM_SCHEMA = yup.object().shape({
  status: yup.mixed<TaskStatus>().required('Поле обязательное'),
});

export const EDIT_TASK_ASSIGNEE_FORM_SCHEMA = yup.object().shape({
  assignee: yup.string().required('Поле обязательное'),
});

export const TASK_COMMENT_SCHEMA = yup.object().shape({
  text: yup.string(),
});

export const TASK_FILES_SCHEMA = yup.object().shape({
  files: yup
    .array()
    .of(yup.mixed<File>())
    .required('Поле обязательное')
    .test('non-empty', 'Необходимо загрузить хотя бы один файл', (value) => !!value?.length)
    .test(
      'file-size',
      ({ value }) => {
        if (!Array.isArray(value)) {
          return true;
        }

        const oversize = value
          .filter((file) => file.size > MAX_FILE_SIZE)
          .map((file) => file.name);

        return `Файл(ы) превышают 1 МБ: ${oversize.join(', ')}`;
      },
      (files) => Array.isArray(files) && files.every((file) => file.size <= MAX_FILE_SIZE),
    ),
});

export const TASK_COMMENT_DEFAULT_VALUES: AddTaskComment = {
  text: '',
};

export const getTaskDetailsModals = ({
  taskId,
  status,
  assigneeId,
  closeModal,
}: GetTaskDetailsModalsParams): TaskDetailsModalsMap => ({
  status: {
    title: 'Изменение статуса',
    component: createElement(
      TaskDetailsEditStatusForm,
      {
        taskId,
        status,
        onClose: closeModal,
      },
    ),
  },
  assignee: {
    title: 'Назначить исполнителя',
    component: createElement(
      TaskDetailsEditAssigneeForm,
      {
        taskId,
        assigneeId,
        onClose: closeModal,
      },
    ),
  },
});
