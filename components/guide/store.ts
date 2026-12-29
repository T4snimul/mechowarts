"use client";

import { useSyncExternalStore } from "react";

// Kept on the device: the menus sit in other places on a phone and a laptop.
const KEY = "page-guides";
const CHANGED = "page-guides-changed";
type Saved = {
  off: boolean;
  seen: string[];
  /** The day of the last one. */
  day?: string;
  /** The student asked for them, so they don't wait for another day. */
  all?: boolean;
};
const fresh: Saved = { off: false, seen: [] };
// Used when the browser refuses to store anything.
let memory = "";

function read() {
  try {
    return localStorage.getItem(KEY) ?? memory;
  } catch {
    return memory;
  }
}
function parse(text: string): Saved {
  try {
    const { off, seen, day, all } = JSON.parse(text);
    return {
      off: off === true,
      seen: Array.isArray(seen) ? seen : [],
      day,
      all: all === true,
    };
  } catch {
    return fresh;
  }
}
function save(next: Saved) {
  const text = JSON.stringify(next);
  try {
    localStorage.setItem(KEY, text);
    memory = "";
  } catch {
    memory = text;
  }
  window.dispatchEvent(new Event(CHANGED));
}

function subscribe(changed: () => void) {
  window.addEventListener(CHANGED, changed);
  window.addEventListener("storage", changed);
  return () => {
    window.removeEventListener(CHANGED, changed);
    window.removeEventListener("storage", changed);
  };
}

const today = () => new Date().toDateString();

/** Whether this page may show its guide now. */
export const guideDue = ({ off, seen, day, all }: Saved, name: string) =>
  !off && !seen.includes(name) && (all || day !== today());

/** A guide opened by itself today. */
export const guideToday = () => parse(read()).day === today();

/** Whether guides are on, and which pages have already shown theirs. */
export function useGuides(): Saved {
  return parse(useSyncExternalStore(subscribe, read, () => ""));
}
export function guideSeen(name: string) {
  const saved = parse(read());
  save({ ...saved, seen: [...new Set([...saved.seen, name])], day: today() });
}
/** Turning guides on again shows every one of them again, on any day. */
export function setGuides(on: boolean) {
  save(on ? { ...fresh, all: true } : { ...parse(read()), off: true });
}
