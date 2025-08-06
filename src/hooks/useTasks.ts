// libraries
import { useMemo } from 'react';
import {
  type DragEndEvent, PointerSensor, TouchSensor, useSensor, useSensors,
} from '@dnd-kit/core';
// constants
import { TASK_STATUSES } from 'constants/tasks';
// helpers
import { handleErrorToast } from 'helpers/error';
import { groupTasksByStatus } from 'helpers/task';
import { showSuccessToast } from 'helpers/toast';
// hooks
import { useGetTasksQuery, useUpdateTaskStatusOptimisticMutation } from 'store/services/taskApi';
// types
import type { Task, TasksColumns, TaskStatus } from 'types/task';

type UseTasksBoardReturn = {
  hasTasks: boolean;
  isLoading: boolean;
  sensors: ReturnType<typeof useSensors>;
  tasksColumns: Record<TaskStatus, Task[]>;
  handleDragEnd: (event: DragEndEvent) => Promise<void>;
};

export const useTasks = (projectId: string): UseTasksBoardReturn => {
  const [updateTaskStatusOptimistic] = useUpdateTaskStatusOptimisticMutation();
  const { data: tasks = [], isLoading } = useGetTasksQuery(projectId!, { skip: !projectId });

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(TouchSensor),
  );

  const tasksColumns: TasksColumns = useMemo(() => groupTasksByStatus(tasks), [tasks]);

  const handleDragEnd = async ({ active, over }: DragEndEvent): Promise<void> => {
    if (!active || !over) {
      return;
    }

    const activeId = active.id;
    const overId = over.id;

    if (typeof activeId !== 'string' || typeof overId !== 'string') {
      return;
    }

    if (!TASK_STATUSES.some(({ value }) => value === overId)) {
      return;
    }

    const taskId = activeId;
    const newStatus = overId as TaskStatus;

    const task = tasks.find(({ id }) => id === taskId);

    if (!task || task.status === newStatus) {
      return;
    }

    try {
      await updateTaskStatusOptimistic({ taskId, projectId, status: newStatus }).unwrap();

      showSuccessToast('Статус задачи успешно обновлён');
    } catch (error) {
      handleErrorToast(error, 'Ошибка при обновлении статуса задачи');
    }
  };

  const hasTasks = Object.values(tasksColumns).some((tasksColumn) => tasksColumn.length > 0);

  return {
    hasTasks,
    isLoading,
    sensors,
    tasksColumns,
    handleDragEnd,
  };
};
