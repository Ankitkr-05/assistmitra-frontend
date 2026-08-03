export const APP_EVENTS = {
  USER_UPDATED: "assistmitra:user-updated",
  USER_LOGOUT: "assistmitra:user-logout",
  THEME_CHANGED: "assistmitra:theme-changed",
  LANGUAGE_CHANGED: "assistmitra:language-changed",
} as const;

export type AppEventName =
  (typeof APP_EVENTS)[keyof typeof APP_EVENTS];