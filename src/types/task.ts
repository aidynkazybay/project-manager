// types
import type { AddTaskParams } from 'components/Tasks/AddTaskForm/types';
import type { AddTaskComment, EditTaskStatusParams } from 'components/Tasks/TaskDetails/types';

export type TaskStatus = 'To Do' | 'In Progress' | 'Done';

export type TaskComment = {
  id: string;
  author: string;
  createdAt: string;
  text: string;
};

export type TaskFile = {
  id: string;
  filename: string;
  originalName: string;
  uploadedAt: string;
};

export type Task = {
  id: string;
  assigneeId?: string;
  projectId: string;
  comments?: TaskComment[];
  description?: string;
  dueDate: string;
  status: TaskStatus;
  title: string;
  files?: TaskFile[];
};

export type TasksColumns = Record<TaskStatus, Task[]>;

export type CreateTaskParams = AddTaskParams & {
  projectId: string;
};

export type UpdateTaskStatusParams = EditTaskStatusParams & {
  taskId: string;
};

export type UpdateTaskStatusOptimisticParams = UpdateTaskStatusParams & {
  projectId: string;
};

export type UpdateTaskAssigneeParams = {
  taskId: string;
  assigneeId: string;
};

export type TaskDetailsModalType = 'status' | 'assignee' | null;

export type TaskStatusWithLabel = {
  label: string;
  value: TaskStatus;
};

export type AddTaskCommentParams = AddTaskComment & {
  taskId: string;
};

export type AddTaskFilesParams = {
  taskId: string;
  formData: FormData;
};

export type DeleteFileParams = {
  taskId: string;
  fileId: string;
};

export type DeleteFileResponse = {
  file: TaskFile;
  message: string;
};
