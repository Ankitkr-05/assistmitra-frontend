import type { RemoteAppProps } from "@assistmitra/types";
import {
  Route,
  Routes,
} from "react-router-dom";

import DashboardPage from "../pages/DashboardPage";
import UsersPage from "../pages/UsersPage";

const AppRouter = ({ user }: RemoteAppProps) => {
  return (
    <Routes>
      <Route
        path="/"
        element={<DashboardPage user={user} />}
      />

      <Route
        path="/users"
        element={<UsersPage />}
      />

      <Route
        path="/roles"
        element={<h1>Roles</h1>}
      />
    </Routes>
  );
};

export default AppRouter;