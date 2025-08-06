// libraries
import { type FC, useMemo } from 'react';
import { useParams } from 'react-router-dom';
// components
import TaskDetailsCommentsForm from 'components/Tasks/TaskDetails/Comments/Form';
import TaskDetailsComment from 'components/Tasks/TaskDetails/Comments/TaskDetailsComment';
// helpers
import { sortCommentsByDate } from 'helpers/task';
// hooks
import { useGetTaskByIdQuery } from 'store/services/taskApi';

const TaskDetailsComments: FC = () => {
  const { taskId } = useParams<{ taskId: string }>();
  const { data: task } = useGetTaskByIdQuery(taskId!, { skip: !taskId });

  const sortedCommentsByDate = useMemo(() => sortCommentsByDate(task?.comments), [task?.comments]);

  return (
    <div className="task-comments">
      <TaskDetailsCommentsForm />

      <h5 className="task-comments-title">
        Комментарии
        <span className="task-comments-title-indicator">
          {sortedCommentsByDate?.length}
        </span>
      </h5>

      <div className="task-comments-list">
        {sortedCommentsByDate?.map((comment) => (
          <TaskDetailsComment key={comment.id} comment={comment} />
        ))}
      </div>
    </div>
  );
};

export default TaskDetailsComments;
