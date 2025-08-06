// libraries
import {
  type CSSProperties, type FC, memo, type SyntheticEvent,
} from 'react';
import { Link } from 'react-router-dom';
import { useDraggable } from '@dnd-kit/core';
import clsx from 'clsx';
// helpers
import { formatPrettyDate } from 'helpers/date';
import { getTaskDetailsPath } from 'helpers/navigation';
// static
import ClockIcon from 'assets/icons/clock.svg?react';
// types
import type { Task } from 'types/task';

type TaskCardProps = {
  task: Task;
};

const TaskCard: FC<TaskCardProps> = ({ task }) => {
  const {
    id,
    projectId,
    description,
    dueDate,
    title,
  } = task || {};

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    isDragging,
  } = useDraggable({ id });

  const taskCardStyle: CSSProperties = transform
    ? { transform: `translate(${transform.x}px, ${transform.y}px)` }
    : {};

  const stopEventPropagation = (e: SyntheticEvent) => {
    e.stopPropagation();
  };

  return (
    <article
      ref={setNodeRef}
      className={clsx('task-card', { isDragging })}
      style={taskCardStyle}
      {...attributes}
      {...listeners}
    >
      <Link
        className="task-card-title"
        onMouseDown={stopEventPropagation}
        onPointerDown={stopEventPropagation}
        onTouchStart={stopEventPropagation}
        to={getTaskDetailsPath(projectId, id)}
      >
        {title}
      </Link>

      <p className="task-card-description">
        {description}
      </p>

      <div className="task-card-deadline">
        <ClockIcon className="task-card-deadline-icon" />

        <span className="task-card-deadline-text">
          <span className="task-card-deadline-text-prefix">до</span>
          <time dateTime={dueDate}>{formatPrettyDate(dueDate)}</time>
        </span>
      </div>
    </article>
  );
};

export default memo(TaskCard);
