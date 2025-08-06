// libraries
import type { FC } from 'react';
import { useParams } from 'react-router-dom';
import { closestCorners, DndContext } from '@dnd-kit/core';
// components
import Loader from 'components/shared/Loader';
import TasksColumn from 'components/Tasks/Column';
// constants
import { TASK_STATUSES } from 'constants/tasks';
// hooks
import { useTasks } from 'hooks/useTasks';

const Tasks: FC = () => {
  const { projectId } = useParams<{ projectId: string }>();

  const {
    hasTasks,
    isLoading,
    sensors,
    tasksColumns,
    handleDragEnd,
  } = useTasks(projectId);

  if (isLoading) {
    return <Loader />;
  }

  if (!hasTasks) {
    return <p className="tasks-empty">В этом проекте нет задач!</p>;
  }

  return (
    <div className="tasks">
      <DndContext
        collisionDetection={closestCorners}
        onDragEnd={handleDragEnd}
        sensors={sensors}
      >
        <div className="tasks-columns">
          {TASK_STATUSES.map(({ label, value }) => (
            <TasksColumn
              key={value}
              id={value}
              tasks={tasksColumns[value]}
              title={label}
            />
          ))}
        </div>
      </DndContext>
    </div>
  );
};

export default Tasks;
