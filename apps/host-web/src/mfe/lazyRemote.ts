import { lazy } from "react";

export const lazyRemote = <T extends React.ComponentType<any>>(
  loader: () => Promise<{ default: T }>,
) => lazy(loader);