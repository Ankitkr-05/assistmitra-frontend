import { lazy } from "react";

export const lazyRemote = <T extends React.ComponentType<unknown>>(
  loader: () => Promise<{ default: T }>,
) => lazy(loader);