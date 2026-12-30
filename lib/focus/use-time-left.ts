"use client";

import { useEffect, useState } from "react";
import { useFocus, type FocusSession } from "./store";

/**
 * What is left of the session, or of the break when there is none, in
 * milliseconds. Below zero it is the extra time since the session was up. Nothing while no time runs, or before the first look at the
 * clock of the browser.
 */
export function useTimeLeft(session: FocusSession | null) {
  const breakEndsAt = useFocus((state) => state.breakEndsAt);
  const [now, setNow] = useState(0);
  const extra = (session?.extra ?? 0) * 60_000;
  const end = session ? session.endsAt?.getTime() : breakEndsAt;
  useEffect(() => {
    if (!end) return;
    const tick = () => setNow(Date.now());
    const timer = setInterval(tick, 500);
    const first = setTimeout(tick, 0);
    return () => {
      clearInterval(timer);
      clearTimeout(first);
    };
  }, [end]);
  if (!end) return session ? (session.pausedMs ?? 0) - extra : undefined;
  return now ? Math.max(0, end - now) - extra : undefined;
}
