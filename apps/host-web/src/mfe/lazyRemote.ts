import { lazy } from "react";

import type { ComponentType, LazyExoticComponent } from "react";

export const lazyRemote = <P>(
  loader: () => Promise<{
    default: ComponentType<P>;
  }>,
): LazyExoticComponent<ComponentType<P>> => lazy(loader);