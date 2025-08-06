// libraries
import type { ComponentType, SVGProps } from 'react';

export type HeaderAvatarMenuItemKey = 'profile' | 'logout';

export type HeaderAvatarMenuItem = {
  key: HeaderAvatarMenuItemKey;
  text: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
};
