// libraries
import type { ItemRenderer, ItemRendererProps } from '@blueprintjs/select';
// components
import DropdownMenuItem from 'components/shared/Form/Dropdown/MenuItem';
// types
import type { DropdownOption } from 'types/form';

const DropdownItemRenderer: ItemRenderer<DropdownOption> = (
  item: DropdownOption,
  { handleClick, modifiers }: ItemRendererProps,
) => {
  const { value } = item || {};

  return (
    <DropdownMenuItem
      key={value}
      handleClick={handleClick}
      item={item}
      modifiers={modifiers}
    />
  );
};

export default DropdownItemRenderer;
