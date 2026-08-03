import type { RemoteAppProps } from "@assistmitra/types";
import {
  Route,
  Routes,
} from "react-router-dom";

import ProfilePage from "../pages/ProfilePage";
import HomePage from "../pages/HomePage";

const AppRouter = ({ user }: RemoteAppProps) => {
  return (
    <Routes>
      <Route
        path="/"
        element={<ProfilePage user={user} />}
      />

      <Route
        path="/profile"
        element={<ProfilePage user={user} />}
      />

      <Route
        path="/home"
        element={<HomePage />}
      />
    </Routes>
  );
};

export default AppRouter;