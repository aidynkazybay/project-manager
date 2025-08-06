// libraries
import { type FC, memo } from 'react';
import { useDroppable } from '@dnd-kit/core';
// components
import TaskCard from 'components/Tasks/TaskCard';
// helpers
import { formatTaskStatus } from 'helpers/task';
// types
import type { Task, TaskStatus } from 'types/task';

type TasksColumnProps = {
  id: TaskStatus;
  tasks: Task[];
  title: string;
};

const TasksColumn: FC<TasksColumnProps> = ({ id, tasks, title }) => {
  const { setNodeRef } = useDroppable({ id });

  return (
    <section ref={setNodeRef} className="tasks-column">
      <header
        className="tasks-column-header"
        data-status={formatTaskStatus(id)}
      >
        <span className="tasks-column-indicator">
          {tasks?.length}
        </span>
        <h2 className="tasks-column-title">
          {title}
        </h2>
      </header>

      <div className="tasks-column-list">
        {tasks?.map((task) => <TaskCard key={task.id} task={task} />)}
      </div>
    </section>
  );
};

export default memo(TasksColumn);
