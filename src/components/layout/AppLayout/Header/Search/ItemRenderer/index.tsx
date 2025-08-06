// libraries
import { MenuItem } from '@blueprintjs/core';
import type { ItemRenderer, ItemRendererProps } from '@blueprintjs/select';
// types
import type { Project } from 'types/project';

const HeaderSearchItemRenderer: ItemRenderer<Project> = (
  project: Project,
  { handleClick, modifiers }: ItemRendererProps,
) => {
  const { id, name } = project || {};

  return (
    <MenuItem
      key={id}
      active={modifiers.active}
      onClick={handleClick}
      text={name}
    />
  );
};

export default HeaderSearchItemRenderer;
