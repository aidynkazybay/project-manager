// libraries
import { type FC, useMemo } from 'react';
import type { ObjectSchema } from 'yup';
// components
import Dropdown from 'components/shared/Form/Dropdown';
import Loader from 'components/shared/Loader';
import ModalForm from 'components/shared/ModalForm';
// config
import { EDIT_TASK_ASSIGNEE_FORM_SCHEMA } from 'components/Tasks/TaskDetails/config';
// helpers
import { formatUsersToUserOptions } from 'helpers/user';
// hooks
import { useUpdateTaskAssigneeMutation } from 'store/services/taskApi';
import { useGetUsersQuery } from 'store/services/userApi';
// types
import type { EditTaskAssigneeParams } from 'components/Tasks/TaskDetails/types';

type TaskDetailsEditAssigneeFormProps = {
  taskId: string;
  onClose: () => void;
  assigneeId?: string;
};

const TaskDetailsEditAssigneeForm: FC<TaskDetailsEditAssigneeFormProps> = ({
  taskId,
  onClose,
  assigneeId,
}) => {
  const [updateTaskAssignee, { isLoading: isUpdateTaskLoading }] = useUpdateTaskAssigneeMutation();
  const { data: users = [], isLoading: isUsersLoading } = useGetUsersQuery();

  const userOptions = useMemo(() => formatUsersToUserOptions(users), [users]) ?? [];

  const handleSubmit = async (data: EditTaskAssigneeParams): Promise<void> => {
    await updateTaskAssignee({ taskId, assigneeId: data.assignee }).unwrap();
  };

  if (isUpdateTaskLoading || isUsersLoading) {
    return <Loader />;
  }

  return (
    <ModalForm<ObjectSchema<EditTaskAssigneeParams>>
      buttonText="Изменить"
      defaultValues={{ assignee: assigneeId }}
      errorMessage="Ошибка при обновлении исполнителя"
      isLoading={isUpdateTaskLoading}
      onClose={onClose}
      onSubmitFn={handleSubmit}
      schema={EDIT_TASK_ASSIGNEE_FORM_SCHEMA}
      successMessage="Исполнитель успешно обновлён"
    >
      <Dropdown<EditTaskAssigneeParams>
        className="form-field"
        disabled={isUpdateTaskLoading}
        label="Исполнитель"
        name="assignee"
        options={userOptions}
        placeholder="Выберите исполнителя"
      />
    </ModalForm>
  );
};

export default TaskDetailsEditAssigneeForm;
