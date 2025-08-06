// static
import LogoutIcon from 'assets/icons/logout.svg?react';
import UserIcon from 'assets/icons/user.svg?react';
// types
import type { HeaderAvatarMenuItem } from 'components/layout/AppLayout/Header/types';

export const HEADER_AVATAR_MENU_ITEMS: HeaderAvatarMenuItem[] = [
  {
    key: 'profile',
    text: 'Профиль',
    Icon: UserIcon,
  },
  {
    key: 'logout',
    text: 'Выйти',
    Icon: LogoutIcon,
  },
];
