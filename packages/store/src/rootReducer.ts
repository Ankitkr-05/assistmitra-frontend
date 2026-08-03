import { combineReducers } from "@reduxjs/toolkit";

import {
  appReducer,
  authReducer,
} from "./slices";

export const rootReducer = combineReducers({
  auth: authReducer,
  app: appReducer,
});