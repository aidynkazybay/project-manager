// libraries
import { type FC, memo } from 'react';
import { Menu, MenuItem } from '@blueprintjs/core';
// config
import { HEADER_AVATAR_MENU_ITEMS } from 'components/layout/AppLayout/Header/config';
// types
import type { HeaderAvatarMenuItemKey } from 'components/layout/AppLayout/Header/types';

type HeaderAvatarMenuProps = {
  onClick: (key: HeaderAvatarMenuItemKey) => void;
};

const HeaderAvatarMenu: FC<HeaderAvatarMenuProps> = ({ onClick }) => (
  <Menu className="header-avatar-menu">
    {HEADER_AVATAR_MENU_ITEMS.map(({ key, text, Icon }) => (
      <MenuItem
        key={key}
        className="header-avatar-menu-item"
        icon={<Icon className={`header-avatar-menu-icon ${key}`} />}
        onClick={() => onClick(key)}
        text={text}
      />
    ))}
  </Menu>
);

export default memo(HeaderAvatarMenu);
