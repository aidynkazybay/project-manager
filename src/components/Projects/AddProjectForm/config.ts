// libraries
import * as yup from 'yup';
// components
import TextArea from 'components/shared/Form/TextArea';
import TextInput from 'components/shared/Form/TextInput';
// types
import type { AddProjectParams } from 'components/Projects/AddProjectForm/types';
import type { FormField } from 'types/form';

export const ADD_PROJECT_FORM_SCHEMA = yup.object().shape({
  name: yup.string().required('Поле обязательное'),
  description: yup.string(),
});

export const ADD_PROJECT_FORM_FIELDS: FormField<AddProjectParams>[] = [
  {
    component: TextInput,
    label: 'Название',
    name: 'name',
    placeholder: 'Введите название',
  },
  {
    component: TextArea,
    label: 'Описание',
    name: 'description',
    placeholder: 'Введите описание',
  },
];
