// types
import type { User } from 'types/user';

export type LoginResponse = {
  token: string;
  user: User,
};
