"use client";
import { create } from "zustand";
import { LONGEST, SHORTEST } from "./format";

export type FocusSession = {
  id: string;
  courseId: string | null;
  minutes: number;
  endsAt: Date | null;
  pausedMs: number | null;
  /** The series of the student sees it, and can join it. */
  open: boolean;
};

/** What the server said about the timer, and when it said it. */
export type FocusSnapshot = { session: FocusSession | null; now: number };

export const BREAK_MS = 5 * 60_000;
const BREAK_KEY = "mechowarts:focus-break";
const CHOICE_KEY = "mechowarts:focus-choice";
const WINDOW_KEY = "mechowarts:focus-window";
/** Narrower than this, in pixels, a page has no room beside it. */
const PHONE = 640;

/** The lengths that are one press away. The dial gives every other one. */
export const LENGTHS = [15, 25, 50];
/** What the student studied last, for how long, and whether others can join. */
export type FocusChoice = {
  minutes: number;
  courseId: string | null;
  open: boolean;
};

/** The floating timer. Without a place it is where the page puts it. */
export type FocusWindow = {
  hidden: boolean;
  /** How far it is from the right and the bottom of the screen, in pixels. */
  place?: { right: number; bottom: number };
};

type FocusState = {
  /** Server time of the newest snapshot. Zero until the browser has one. */
  asOf: number;
  session: FocusSession | null;
  /** What a button just asked for. The answer of the server replaces it. */
  guess: { session: FocusSession | null } | null;
  breakEndsAt: number | null;
  choice: FocusChoice | null;
  window: FocusWindow;
  /** The countdown that just reached zero, until the next one starts. */
  finished: "focus" | "break" | null;
  /**
   * The session that reached zero here. When this device's clock runs ahead,
   * the server still calls it running, and counting it down again would loop.
   */
  endedId: string | null;
  sync: (snapshot: FocusSnapshot) => void;
  setBreak: (endsAt: number | null) => void;
  choose: (choice: FocusChoice) => void;
  setWindow: (window: FocusWindow) => void;
  finish: (kind: "focus" | "break") => void;
};

// One timer for the whole dashboard, so the sidebar, the tab title and the
// Pomodoro page always agree, even when a page is reused from the router cache.
export const useFocus = create<FocusState>()((set) => ({
  asOf: 0,
  session: null,
  guess: null,
  breakEndsAt: null,
  choice: null,
  window: { hidden: false },
  finished: null,
  endedId: null,
  sync: ({ session, now }) =>
    set((state) => {
      if (now <= state.asOf) return state;
      const running = session?.id === state.endedId ? null : session;
      return {
        asOf: now,
        session: running,
        finished: running ? null : state.finished,
      };
    }),
  setBreak: (breakEndsAt) => {
    saveBreak(breakEndsAt);
    set(breakEndsAt ? { breakEndsAt, finished: null } : { breakEndsAt });
  },
  choose: (choice) => {
    try {
      localStorage.setItem(CHOICE_KEY, JSON.stringify(choice));
    } catch {
      // Without storage it is remembered until the page is reloaded.
    }
    set({ choice });
  },
  setWindow: (window) => {
    try {
      localStorage.setItem(WINDOW_KEY, JSON.stringify(window));
    } catch {
      // Without storage it is remembered until the page is reloaded.
    }
    set({ window });
  },
  finish: (finished) => {
    if (finished === "break") {
      saveBreak(null);
      set({ breakEndsAt: null, finished });
    } else
      set((state) => ({
        session: null,
        finished,
        endedId: state.session?.id ?? state.endedId,
      }));
  },
}));

function saveBreak(endsAt: number | null) {
  try {
    if (endsAt) localStorage.setItem(BREAK_KEY, String(endsAt));
    else localStorage.removeItem(BREAK_KEY);
  } catch {
    // Without storage the break still runs until the page is reloaded.
  }
}

/** A break only lives in this browser, so it survives a reload here. */
export function restoreBreak() {
  let endsAt = 0;
  try {
    endsAt = Number(localStorage.getItem(BREAK_KEY));
  } catch {}
  if (endsAt > Date.now() && endsAt <= Date.now() + BREAK_MS)
    useFocus.setState({ breakEndsAt: endsAt });
}

/** The last choice, so the next session starts the same way. */
export function restoreChoice() {
  if (useFocus.getState().choice) return;
  try {
    const saved = JSON.parse(localStorage.getItem(CHOICE_KEY) ?? "null");
    if (
      Number.isInteger(saved?.minutes) &&
      saved.minutes >= SHORTEST &&
      saved.minutes <= LONGEST
    )
      useFocus.setState({
        choice: {
          minutes: saved.minutes,
          courseId: typeof saved.courseId === "string" ? saved.courseId : null,
          open: saved.open === true,
        },
      });
  } catch {}
}

/** Where the floating timer was, and whether it was hidden. */
export function restoreWindow() {
  try {
    const saved = JSON.parse(localStorage.getItem(WINDOW_KEY) ?? "null");
    if (!saved) {
      // On a phone it would cover what they read. A tap opens it.
      if (innerWidth < PHONE) useFocus.setState({ window: { hidden: true } });
      return;
    }
    const { right, bottom } = saved.place ?? {};
    useFocus.setState({
      window: {
        hidden: saved.hidden === true,
        place:
          Number.isFinite(right) && Number.isFinite(bottom)
            ? { right, bottom }
            : undefined,
      },
    });
  } catch {}
}

/** Uses the server's snapshot until the browser has a newer one. */
export function useFocusSession({ session, now }: FocusSnapshot) {
  const state = useFocus();
  if (state.guess) return state.guess.session;
  if (state.asOf >= now) return state.session;
  return session?.id === state.endedId ? null : session;
}
