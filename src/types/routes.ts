// libraries
import type { ComponentType } from 'react';

export type Route = {
  component: ComponentType<Record<string, unknown>>;
  key: string;
  path: string;
};
