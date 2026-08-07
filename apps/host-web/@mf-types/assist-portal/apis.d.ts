
    export type RemoteKeys = 'assist-portal/PortalApp';
    type PackageType<T> = T extends 'assist-portal/PortalApp' ? typeof import('assist-portal/PortalApp') :any;