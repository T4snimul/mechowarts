"use client";

import { useEffect, useEffectEvent } from "react";

/** After this long without a touch, a tab is open but nobody looks at it. */
const IDLE = 5 * 60_000;
const TOUCHES = [
  "pointerdown",
  "pointermove",
  "keydown",
  "wheel",
  "scroll",
  // Coming back to the tab counts too.
  "visibilitychange",
];

let touched = Date.now();
const back = new Set<() => void>();

function touch() {
  const away = Date.now() - touched > IDLE;
  touched = Date.now();
  if (away) for (const look of back) look();
}

/** The page is on screen, and somebody used it in the last few minutes. */
export const inUse = () => !document.hidden && Date.now() - touched <= IDLE;

/**
 * Asks the server for something again and again, but only while somebody uses
 * the page. Each question costs processor time, and keeps a database awake that
 * could sleep. When they come back it asks at once.
 */
export function useBeat(
  ask: () => void,
  every: number,
  {
    first = false,
    idle = Infinity,
  }: {
    /** Ask when the page opens too. */
    first?: boolean;
    /** How often to ask while the page is on screen and nobody touches it. */
    idle?: number;
  } = {},
) {
  const run = useEffectEvent(ask);
  useEffect(() => {
    touched = Date.now();
    let last = first ? 0 : Date.now();
    const look = () => {
      if (document.hidden) return;
      if (Date.now() - last < (inUse() ? every : idle) - 1000) return;
      last = Date.now();
      run();
    };
    look();
    back.add(look);
    const timer = window.setInterval(look, every);
    document.addEventListener("visibilitychange", look);
    for (const name of TOUCHES)
      window.addEventListener(name, touch, { passive: true, capture: true });
    return () => {
      back.delete(look);
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", look);
      if (back.size) return;
      for (const name of TOUCHES)
        window.removeEventListener(name, touch, { capture: true });
    };
  }, [every, idle, first]);
}
