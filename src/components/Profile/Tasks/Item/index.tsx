// libraries
import { type FC, memo } from 'react';
import { Link } from 'react-router-dom';
// components
import ProfileTasksItemRow from 'components/Profile/Tasks/Item/Row';
// helpers
import { formatPrettyDate } from 'helpers/date';
import { getProjectDetailsPath, getTaskDetailsPath } from 'helpers/navigation';
import { formatTaskStatus, getStatusLabelByValue } from 'helpers/task';
// hooks
import { useGetProjectByIdQuery } from 'store/services/projectApi';
// types
import type { Task } from 'types/task';

type ProfileTasksItemProps = {
  task: Task;
};

const ProfileTasksItem: FC<ProfileTasksItemProps> = ({ task }) => {
  const {
    id,
    projectId,
    dueDate,
    status,
    title,
  } = task || {};

  const { data: project, isLoading } = useGetProjectByIdQuery(projectId!, { skip: !projectId });

  const { name } = project || {};

  const profileTaskItemRows = [
    {
      key: 'project',
      caption: 'Проект',
      link: getProjectDetailsPath(projectId),
      value: name,
    },
    {
      key: 'deadline',
      caption: 'Дедлайн',
      value: formatPrettyDate(dueDate),
    },
  ];

  if (isLoading) {
    return <p>Загрузка...</p>;
  }

  return (
    <article className="profile-task-item">
      <header className="profile-task-item-header">
        <Link className="profile-task-item-label" to={getTaskDetailsPath(projectId, id)}>
          {title}
        </Link>

        <span className="profile-task-item-status" data-status={formatTaskStatus(status)}>
          {getStatusLabelByValue(status)}
        </span>
      </header>

      {profileTaskItemRows?.map((row) => (
        <ProfileTasksItemRow {...row} />
      ))}
    </article>
  );
};

export default memo(ProfileTasksItem);
