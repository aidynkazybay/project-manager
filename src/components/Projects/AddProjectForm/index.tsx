// libraries
import type { FC } from 'react';
import type { ObjectSchema } from 'yup';
import clsx from 'clsx';
// components
import ModalForm from 'components/shared/ModalForm';
// config
import { ADD_PROJECT_FORM_FIELDS, ADD_PROJECT_FORM_SCHEMA } from 'components/Projects/AddProjectForm/config';
// hooks
import { useAddProjectMutation } from 'store/services/projectApi';
// types
import type { AddProjectParams } from 'components/Projects/AddProjectForm/types';

type AddProjectFormProps = {
  onClose: () => void;
};

const AddProjectForm: FC<AddProjectFormProps> = ({ onClose }) => {
  const [addProject, { isLoading }] = useAddProjectMutation();

  const handleSubmit = async (data: AddProjectParams): Promise<void> => {
    await addProject(data).unwrap();
  };

  return (
    <ModalForm<ObjectSchema<AddProjectParams>>
      buttonText="Добавить проект"
      errorMessage="Ошибка в добавлении проекта"
      isLoading={isLoading}
      onClose={onClose}
      onSubmitFn={handleSubmit}
      schema={ADD_PROJECT_FORM_SCHEMA}
      successMessage="Проект успешно добавлен"
    >
      {ADD_PROJECT_FORM_FIELDS.map(({
        className,
        component: Component,
        name,
        ...props
      }) => (
        <Component
          key={name}
          className={clsx('form-field', className)}
          name={name}
          {...props}
          disabled={isLoading}
        />
      ))}
    </ModalForm>
  );
};

export default AddProjectForm;
