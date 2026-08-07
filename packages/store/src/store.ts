import { configureStore } from "@reduxjs/toolkit";

import { rootReducer } from "./rootReducer";

interface CreateStoreOptions {
  devTools?: boolean;
}

export const createStore = ({
  devTools = false,
}: CreateStoreOptions = {}) =>
  configureStore({
    reducer: rootReducer,
    devTools,
  });

export type AppStore = ReturnType<typeof createStore>;

export type RootState = ReturnType<AppStore["getState"]>;

export type AppDispatch = AppStore["dispatch"];