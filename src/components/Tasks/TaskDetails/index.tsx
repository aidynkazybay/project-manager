// libraries
import { type FC, useMemo } from 'react';
import { useParams } from 'react-router-dom';
// components
import Loader from 'components/shared/Loader';
import TaskDetailsComments from 'components/Tasks/TaskDetails/Comments';
import TaskDetailsContent from 'components/Tasks/TaskDetails/Content';
import TaskDetailsFiles from 'components/Tasks/TaskDetails/Files';
// hooks
import { useGetTaskByIdQuery } from 'store/services/taskApi';

const TaskDetails: FC = () => {
  const { taskId } = useParams<{ taskId: string }>();

  const { data: task, isLoading } = useGetTaskByIdQuery(taskId!, { skip: !taskId });

  const { title } = task || {};

  const memoizedFiles = useMemo(() => <TaskDetailsFiles />, []);
  const memoizedComments = useMemo(() => <TaskDetailsComments />, []);

  if (isLoading) {
    return <Loader />;
  }

  if (!task) {
    return <p>Задача не найдена</p>;
  }

  return (
    <div className="task-details">
      <header className="task-details-header">
        <h4 className="task-details-header-title">
          {title}
        </h4>
      </header>

      <TaskDetailsContent task={task} />
      {memoizedFiles}
      {memoizedComments}
    </div>
  );
};

export default TaskDetails;
