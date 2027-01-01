import { useSyncExternalStore } from "react";

const query = "(min-width: 72rem)";
const listen = (change: () => void) => {
  const media = window.matchMedia?.(query);
  media?.addEventListener("change", change);
  return () => media?.removeEventListener("change", change);
};

/** Whether there is room for what is open beside its list, as `rail` has it. */
export const useWide = () =>
  useSyncExternalStore(
    listen,
    () => !!window.matchMedia?.(query).matches,
    () => true,
  );
