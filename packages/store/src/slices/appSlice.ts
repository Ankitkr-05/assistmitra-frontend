import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type ThemeMode = "light" | "dark";

interface AppState {
  themeMode: ThemeMode;
}

const initialState: AppState = {
  themeMode: "light",
};

const appSlice = createSlice({
  name: "app",

  initialState,

  reducers: {
    setThemeMode: (
      state,
      action: PayloadAction<ThemeMode>,
    ) => {
      state.themeMode = action.payload;
    },
  },
});

export const {
  setThemeMode,
} = appSlice.actions;

export default appSlice.reducer;