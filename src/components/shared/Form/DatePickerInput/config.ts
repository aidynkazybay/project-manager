// libraries
import type { PopoverProps } from '@blueprintjs/core';

type OmittedProps =
    | 'disabled'
    | 'fill'
    | 'autoFocus'
    | 'content'
    | 'defaultIsOpen'
    | 'enforceFocus'
    | 'renderTarget';

export const POPOVER_PROPS: Partial<Omit<PopoverProps, OmittedProps>> = {
  minimal: true,
  placement: 'bottom',
};
