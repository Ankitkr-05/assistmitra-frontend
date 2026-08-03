export interface UserInfo {
  id: string;
  name: string;
  email: string;
}

export interface RemoteAppProps {
  user?: UserInfo;
}