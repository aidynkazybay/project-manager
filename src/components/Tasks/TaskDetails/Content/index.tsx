// libraries
import { type FC, memo } from 'react';
// components
import Modal from 'components/shared/Modal';
import TaskDetailsDescription from 'components/Tasks/TaskDetails/Description';
import TaskDetailsInfoRow from 'components/Tasks/TaskDetails/InfoRow';
// config
import { getTaskDetailsModals } from 'components/Tasks/TaskDetails/config';
// helpers
import { formatPrettyDate } from 'helpers/date';
import { getStatusLabelByValue } from 'helpers/task';
// hooks
import { useTaskDetailsModal } from 'hooks/useTaskDetailsModal';
import { useGetUserInfoQuery } from 'store/services/userApi';
// types
import type { TaskDetailsInfo } from 'components/Tasks/TaskDetails/types';
import type { Task } from 'types/task';

type TaskDetailsContentProps = {
  task: Task;
};

const TaskDetailsContent: FC<TaskDetailsContentProps> = ({ task }) => {
  const { modalType, openModal, closeModal } = useTaskDetailsModal();

  const {
    id,
    assigneeId,
    description,
    dueDate,
    status,
  } = task || {};

  const { data: userInfo } = useGetUserInfoQuery(assigneeId!, { skip: !assigneeId });

  const { username } = userInfo || {};

  const modals = getTaskDetailsModals({
    taskId: id,
    status,
    assigneeId,
    closeModal,
  });

  const infoRows: TaskDetailsInfo[] = [
    {
      key: 'status',
      label: 'Статус',
      value: getStatusLabelByValue(status),
      onClick: () => openModal('status'),
    },
    {
      key: 'assignee',
      label: 'Исполнитель',
      value: username ?? 'Не назначено',
      onClick: () => openModal('assignee'),
    },
    {
      key: 'deadline',
      label: 'Дедлайн',
      value: formatPrettyDate(dueDate),
    },
  ];

  const renderDescription = () => {
    if (!description) {
      return null;
    }

    return <TaskDetailsDescription description={description} />;
  };

  const renderFormModal = () => {
    if (!modalType) {
      return null;
    }

    return (
      <Modal isOpen onClose={closeModal} title={modals[modalType].title}>
        {modals[modalType].component}
      </Modal>
    );
  };

  return (
    <div className="task-details-content">
      {renderDescription()}
      {infoRows?.map((row) => <TaskDetailsInfoRow {...row} />)}
      {renderFormModal()}
    </div>
  );
};

export default memo(TaskDetailsContent);
