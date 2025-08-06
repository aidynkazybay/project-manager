// libraries
import { type FC, memo } from 'react';
// types
import type { TaskDetailsInfoRowProps } from 'components/Tasks/TaskDetails/types';

const TaskDetailsInfoRow: FC<TaskDetailsInfoRowProps> = ({
  label,
  value,
  onClick,
}) => {
  const renderActionButton = () => {
    if (!onClick) {
      return null;
    }

    return (
      <button
        className="task-info-row-action-btn"
        onClick={onClick}
        type="button"
      >
        Изменить
      </button>
    );
  };

  return (
    <div className="task-info-row">
      <span className="task-info-row-label">
        {label}
      </span>

      <span className="task-info-row-value">
        {value}
      </span>

      {renderActionButton()}
    </div>
  );
};

export default memo(TaskDetailsInfoRow);
