// libraries
import { type FC, memo } from 'react';
// components
import UserAvatar from 'components/shared/UserAvatar';
// helpers
import { formatRelativeDate } from 'helpers/date';
// types
import type { TaskComment } from 'types/task';

type TaskDetailsCommentProps = {
  comment: TaskComment;
};

const TaskDetailsComment: FC<TaskDetailsCommentProps> = ({ comment }) => {
  const { author, createdAt, text } = comment || {};

  return (
    <div className="task-comment">
      <UserAvatar className="task-comment-avatar" />

      <div className="task-comment-content">
        <div className="task-comment-header">
          <span className="task-comment-author">
            {author}
          </span>

          <span className="task-comment-date">
            {formatRelativeDate(createdAt)}
          </span>
        </div>

        <p className="task-comment-message">
          {text}
        </p>
      </div>
    </div>
  );
};

export default memo(TaskDetailsComment);
