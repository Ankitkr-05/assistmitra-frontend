declare module "assist-portal/PortalApp" {
  import { ComponentType } from "react";
  import type { RemoteAppProps } from "@assistmitra/types";

  const PortalApp: ComponentType<RemoteAppProps>;

  export default PortalApp;
}

declare module "assist-admin/AdminApp" {
  import { ComponentType } from "react";
  import type { RemoteAppProps } from "@assistmitra/types";

  const AdminApp: ComponentType<RemoteAppProps>;

  export default AdminApp;
}