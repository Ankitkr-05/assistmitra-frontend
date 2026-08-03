import { Suspense, useEffect } from "react";
import {
  BrowserRouter,
  Route,
  Routes,
} from "react-router-dom";

import {
  AdminApp,
  PortalApp,
} from "../mfe/remoteApps";

import {
  APP_EVENTS,
  emit,
} from "@assistmitra/app-events";

const AppRouter = () => {

const currentUser = {
  id: "1",
  name: "Ankit Kumar",
  email: "ankit@assistmitra.com",
};

useEffect(() => {
  emit(APP_EVENTS.USER_UPDATED, currentUser);
}, []);

  return (
    <BrowserRouter>
      <Suspense fallback={<div>Loading...</div>}>
        <Routes>
          <Route
            path="/"
            element={<h1>AssistMitra Host</h1>}
          />

          <Route
            path="/portal/*"
            element={<PortalApp user={currentUser} />}
          />

          <Route
            path="/admin/*"
            element={<AdminApp user={currentUser} />}
          />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
};

export default AppRouter;