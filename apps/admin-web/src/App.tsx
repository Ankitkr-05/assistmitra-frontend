import type { RemoteAppProps } from "@assistmitra/types";

import { AppRouter } from "./routes";

const App = ({ user }: RemoteAppProps) => {
  return <AppRouter user={user} />;
};

export default App;