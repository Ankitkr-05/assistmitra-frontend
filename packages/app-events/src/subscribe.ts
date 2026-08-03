import type { AppEventName } from "./events";

export const subscribe = <T>(
  event: AppEventName,
  listener: (payload: T) => void,
): (() => void) => {
  const handler = (eventObject: Event) => {
    const customEvent = eventObject as CustomEvent<T>;

    listener(customEvent.detail);
  };

  window.addEventListener(event, handler);

  return () => {
    window.removeEventListener(event, handler);
  };
};