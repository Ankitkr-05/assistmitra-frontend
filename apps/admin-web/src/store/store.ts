import { createStore } from "@assistmitra/store";

export const store = createStore({
  devTools: import.meta.env.DEV,
});