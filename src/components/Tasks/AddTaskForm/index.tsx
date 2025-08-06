// libraries
import { type FC, useMemo } from 'react';
import type { ObjectSchema } from 'yup';
import clsx from 'clsx';
// components
import Loader from 'components/shared/Loader';
import ModalForm from 'components/shared/ModalForm';
// config
import { ADD_TASK_FORM_DEFAULT_VALUES, ADD_TASK_FORM_SCHEMA, getAddTaskFormFields } from 'components/Tasks/AddTaskForm/config';
// helpers
import { formatUsersToUserOptions } from 'helpers/user';
// hooks
import { useUploadFiles } from 'hooks/useUploadFiles';
import { useAddTaskCommentMutation, useCreateTaskMutation } from 'store/services/taskApi';
import { useGetUsersQuery } from 'store/services/userApi';
// types
import type { AddTaskParams } from 'components/Tasks/AddTaskForm/types';

type AddTaskFormProps = {
  projectId: string;
  onClose: () => void;
};

const AddTaskForm: FC<AddTaskFormProps> = ({ projectId, onClose }) => {
  const [createTask, { isLoading: isCreating }] = useCreateTaskMutation();
  const [addTaskComment, { isLoading: isAddingComment }] = useAddTaskCommentMutation();

  const { data: users = [], isLoading: isUsersLoading } = useGetUsersQuery();
  const { uploadFiles, isUploading } = useUploadFiles();

  const userOptions = useMemo(() => formatUsersToUserOptions(users!), [users]);
  const isSubmitting = isCreating || isAddingComment || isUploading;

  const formFields = getAddTaskFormFields(userOptions);

  const handleSubmit = async (data: AddTaskParams) => {
    const {
      files,
      assignee,
      comment,
      ...rest
    } = data;

    const payload = {
      assigneeId: assignee,
      ...rest,
    };

    const task = await createTask({ projectId, ...payload }).unwrap();

    if (files?.length) {
      await uploadFiles(task?.id, files);
    }

    if (comment?.trim()) {
      await addTaskComment({ taskId: task?.id, text: comment }).unwrap();
    }
  };

  if (isSubmitting || isUsersLoading) {
    return <Loader />;
  }

  return (
    <ModalForm<ObjectSchema<AddTaskParams>>
      buttonText="Добавить задачу"
      className="add-task-form"
      defaultValues={ADD_TASK_FORM_DEFAULT_VALUES}
      errorMessage="Ошибка при создании задачи"
      isLoading={isSubmitting}
      onClose={onClose}
      onSubmitFn={handleSubmit}
      schema={ADD_TASK_FORM_SCHEMA}
      successMessage="Задача успешно создана"
    >
      {formFields.map(({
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
          disabled={isSubmitting}
        />
      ))}
    </ModalForm>
  );
};

export default AddTaskForm;
