import type { RemoteAppProps } from "@assistmitra/types";

import App from "../App";

const RemoteApp = ({ user }: RemoteAppProps) => {
  return <App user={user} />;
};

export default RemoteApp;