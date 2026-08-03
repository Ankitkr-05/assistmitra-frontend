import { lazyRemote } from "./lazyRemote";

export const PortalApp = lazyRemote(
  () => import("assist-portal/PortalApp"),
);

export const AdminApp = lazyRemote(
  () => import("assist-admin/AdminApp"),
);