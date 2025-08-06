// types
import type { ChangePassword } from 'components/Profile/types';
import type { Task } from 'types/task';

export type User = {
  id: string;
  username: string;
};

export type UserInfo = User & {
  assignedTasks: Task[];
  createdAt: Date;
};

export type ChangePasswordParams = ChangePassword & {
  userId: string;
};

export type ChangePasswordResponse = {
  message: string;
};
