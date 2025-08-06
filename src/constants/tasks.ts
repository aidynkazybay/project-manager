// types
import type { TaskStatusWithLabel } from 'types/task';

export const TASK_STATUSES: TaskStatusWithLabel[] = [
  {
    label: 'Запланировано',
    value: 'To Do',
  },
  {
    label: 'В процессе',
    value: 'In Progress',
  },
  {
    label: 'Готово',
    value: 'Done',
  },
];
