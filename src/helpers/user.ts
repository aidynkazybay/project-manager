// types
import type { DropdownOption } from 'types/form';
import type { User } from 'types/user';

export const formatUsersToUserOptions = (users: User[]): DropdownOption[] => users.map((user) => ({
  label: user.username,
  value: user.id,
}));
