// libraries
import type { FC } from 'react';
import type { ObjectSchema } from 'yup';
// components
import Dropdown from 'components/shared/Form/Dropdown';
import ModalForm from 'components/shared/ModalForm';
// constants
import { TASK_STATUSES } from 'constants/tasks';
// config
import { EDIT_TASK_STATUS_FORM_SCHEMA } from 'components/Tasks/TaskDetails/config';
// hooks
import { useUpdateTaskStatusMutation } from 'store/services/taskApi';
// types
import type { EditTaskStatusParams } from 'components/Tasks/TaskDetails/types';
import type { TaskStatus } from 'types/task';

type TaskDetailsEditStatusFormProps = {
  taskId: string;
  onClose: () => void;
  status: TaskStatus;
};

const TaskDetailsEditStatusForm: FC<TaskDetailsEditStatusFormProps> = ({
  taskId,
  onClose,
  status,
}) => {
  const [updateTaskStatus, { isLoading }] = useUpdateTaskStatusMutation();

  const handleSubmit = async (data: EditTaskStatusParams): Promise<void> => {
    await updateTaskStatus({ taskId, ...data }).unwrap();
  };

  return (
    <ModalForm<ObjectSchema<EditTaskStatusParams>>
      buttonText="Изменить"
      defaultValues={{ status }}
      errorMessage="Ошибка при обновлении статуса"
      isLoading={isLoading}
      onClose={onClose}
      onSubmitFn={handleSubmit}
      schema={EDIT_TASK_STATUS_FORM_SCHEMA}
      successMessage="Статус успешно обновлён"
    >
      <Dropdown<EditTaskStatusParams>
        className="form-field"
        disabled={isLoading}
        label="Статус"
        name="status"
        options={TASK_STATUSES}
        placeholder="Выберите статус"
      />
    </ModalForm>
  );
};

export default TaskDetailsEditStatusForm;
