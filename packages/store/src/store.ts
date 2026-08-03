import { configureStore } from "@reduxjs/toolkit";

import { rootReducer } from "./rootReducer";

export const createStore = () =>
  configureStore({
    reducer: rootReducer,
    devTools: import.meta.env.DEV,
  });

export type AppStore = ReturnType<typeof createStore>;

export type RootState = ReturnType<
  AppStore["getState"]
>;

export type AppDispatch = AppStore["dispatch"];