// libraries
import { type FC, memo } from 'react';

type TaskDetailsDescriptionProps = {
  description: string;
};

const TaskDetailsDescription: FC<TaskDetailsDescriptionProps> = ({ description }) => {
  if (!description) {
    return null;
  }

  return (
    <div className="task-details-description">
      <h5 className="task-details-description-title">
        Описание задачи
      </h5>

      <p className="task-details-description-text">
        {description}
      </p>
    </div>
  );
};

export default memo(TaskDetailsDescription);
