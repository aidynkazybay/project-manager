// libraries
import type { FC, MouseEventHandler } from 'react';
import { MenuItem } from '@blueprintjs/core';
import type { ItemModifiers } from '@blueprintjs/select';
// types
import type { DropdownOption } from 'types/form';

type DropdownMenuItemProps = {
  item: DropdownOption;
  modifiers: ItemModifiers;
  handleClick: MouseEventHandler<HTMLElement>;
};

const DropdownMenuItem: FC<DropdownMenuItemProps> = ({
  item,
  modifiers,
  handleClick,
}) => (
  <MenuItem
    active={modifiers.active}
    className="dropdown-menu-item"
    disabled={modifiers.disabled}
    onClick={handleClick}
    role="option"
    text={item?.label}
  />
);

export default DropdownMenuItem;
