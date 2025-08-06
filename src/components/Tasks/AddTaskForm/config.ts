// libraries
import * as yup from 'yup';
// components
import DatePickerInput from 'components/shared/Form/DatePickerInput';
import Dropdown from 'components/shared/Form/Dropdown';
import FileInput from 'components/shared/Form/FileInput';
import TextArea from 'components/shared/Form/TextArea';
import TextInput from 'components/shared/Form/TextInput';
// constants
import { TOMORROW } from 'constants/date';
import { MAX_FILE_SIZE } from 'constants/file';
import { TASK_STATUSES } from 'constants/tasks';
// types
import type { AddTaskParams } from 'components/Tasks/AddTaskForm/types';
import type { DropdownOption, FormField } from 'types/form';

export const ADD_TASK_FORM_SCHEMA = yup.object().shape({
  title: yup.string().required('Поле обязательное'),
  description: yup.string().required('Поле обязательное'),
  dueDate: yup.string().required('Поле обязательное'),
  status: yup.string().required('Поле обязательное'),
  assignee: yup.string(),
  comment: yup.string(),
  files: yup
    .array()
    .of(yup.mixed<File>())
    .notRequired()
    .test(
      'file-size',
      ({ value }) => {
        if (!Array.isArray(value) || value.length === 0) {
          return true;
        }

        const oversize = value
          .filter((file) => file.size > MAX_FILE_SIZE)
          .map((file) => file.name);

        return `Файл(ы) превышают 1 МБ: ${oversize.join(', ')}`;
      },
      (value) => {
        if (!Array.isArray(value) || value.length === 0) {
          return true;
        }

        return value.every((file) => file.size <= MAX_FILE_SIZE);
      },
    ),
});

export const ADD_TASK_FORM_DEFAULT_VALUES: AddTaskParams = {
  title: '',
  description: '',
  dueDate: TOMORROW.toISOString(),
  status: TASK_STATUSES[0].value,
  assignee: '',
  comment: '',
  files: [],
};

export const getAddTaskFormFields = (userOptions: DropdownOption[]): FormField<AddTaskParams>[] => [
  {
    component: TextInput,
    label: 'Название',
    name: 'title',
    placeholder: 'Введите название',
  },
  {
    component: TextArea,
    label: 'Описание',
    name: 'description',
    placeholder: 'Введите описание',
  },
  {
    component: Dropdown,
    label: 'Статус',
    name: 'status',
    options: TASK_STATUSES,
    placeholder: 'Выберите статус',
  },
  {
    component: Dropdown,
    label: 'Исполнитель',
    name: 'assignee',
    options: userOptions,
    placeholder: 'Выберите исполнителя',
  },
  {
    component: DatePickerInput,
    label: 'Дедлайн',
    minDate: TOMORROW,
    name: 'dueDate',
    placeholder: 'Установите дедлайн',
  },
  {
    component: FileInput,
    label: 'Файлы',
    name: 'files',
  },
  {
    component: TextArea,
    label: 'Комментарий',
    name: 'comment',
    placeholder: 'Напишите комментарий',
  },
];
