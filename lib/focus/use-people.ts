"use client";

import { useCallback, useEffect, useState } from "react";
import { inUse } from "@/lib/use-beat";
import type { FocusPerson } from "./data";

const EVERY = 20_000;
/** While somebody studies and does not touch the page. */
const QUIET = 2 * 60_000;
const TICK = 5_000;

/**
 * Who else is focusing, kept up to date while the page is on screen, and the
 * time to count from. `look` asks again now.
 */
export function useFocusPeople(initial: FocusPerson[], serverNow: number) {
  const [latest, setLatest] = useState({ people: initial, now: serverNow });
  const [now, setNow] = useState(serverNow);
  const look = useCallback(async () => {
    try {
      const response = await fetch("/api/focus");
      if (response.ok) setLatest(await response.json());
    } catch {
      // A missed look is harmless: the next one catches up.
    }
  }, []);
  useEffect(() => {
    let last = Date.now();
    function beat() {
      if (document.hidden) return;
      if (Date.now() - last < (inUse() ? EVERY / 2 : QUIET)) return;
      last = Date.now();
      void look();
    }
    // The page may be a copy that the browser kept for a while.
    if (Math.abs(last - serverNow) > EVERY / 2) last = 0;
    const tick = () => setNow(Date.now());
    const first = setTimeout(() => {
      tick();
      beat();
    }, 0);
    const timer = setInterval(beat, EVERY);
    const clock = setInterval(tick, TICK);
    document.addEventListener("visibilitychange", beat);
    return () => {
      clearTimeout(first);
      clearInterval(timer);
      clearInterval(clock);
      document.removeEventListener("visibilitychange", beat);
    };
  }, [look, serverNow]);
  const { people } = latest.now >= serverNow ? latest : { people: initial };
  return { people: people.filter(({ endsAt }) => endsAt > now), now, look };
}
