import { useEffect, useState } from "react";

import {
  APP_EVENTS,
  subscribe,
} from "@assistmitra/app-events";

import type {
  RemoteAppProps,
  UserInfo,
} from "@assistmitra/types";

const DashboardPage = ({
  user: initialUser,
}: RemoteAppProps) => {
  const [user, setUser] =
    useState<UserInfo | undefined>(initialUser);

  useEffect(() => {
    const unsubscribe = subscribe<UserInfo>(
      APP_EVENTS.USER_UPDATED,
      (payload) => {
        setUser(payload);
      },
    );

    return unsubscribe;
  }, []);

  return (
    <>
      <h1>Admin Dashboard</h1>

      {user ? (
        <>
          <p>{user.name}</p>
          <p>{user.email}</p>
        </>
      ) : (
        <p>No user received.</p>
      )}
    </>
  );
};

export default DashboardPage;