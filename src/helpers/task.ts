// constants
import { TASK_STATUSES } from 'constants/tasks';
// helpers
import { getTimestamp } from 'helpers/date';
// types
import type {
  Task, TaskComment, TasksColumns, TaskStatus,
} from 'types/task';

const STATUS_LABEL_MAP = Object.fromEntries(TASK_STATUSES.map(({ value, label }) => [value, label]));

export const groupTasksByStatus = (tasks: Task[]): TasksColumns => {
  const grouped = {} as TasksColumns;

  TASK_STATUSES.forEach(({ value }) => {
    grouped[value] = tasks.filter((task) => task.status === value);
  });

  return grouped;
};

export const sortCommentsByDate = (comments: TaskComment[] = []): TaskComment[] => [...comments!].sort(
  (a, b) => getTimestamp(b.createdAt) - getTimestamp(a.createdAt),
);

export const getStatusLabelByValue = (status: TaskStatus): string => STATUS_LABEL_MAP[status] ?? '';

export const formatTaskStatus = (status: TaskStatus) => status.toLowerCase().replace(/\s+/g, '-');
