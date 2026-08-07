import { lazyRemote } from "./lazyRemote";

import type { RemoteAppProps } from "@assistmitra/types";

export const PortalApp =
  lazyRemote<RemoteAppProps>(
    () => import("assist-portal/PortalApp"),
  );

export const AdminApp =
  lazyRemote<RemoteAppProps>(
    () => import("assist-admin/AdminApp"),
  );