import type { AppEventName } from "./events";

export const emit = <T>(
  event: AppEventName,
  payload?: T,
): void => {
  window.dispatchEvent(
    new CustomEvent(event, {
      detail: payload,
    }),
  );
};