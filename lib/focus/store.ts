"use client";
import { create } from "zustand";
import {
  LONGEST,
  LONGEST_BREAK,
  LONGEST_EXTRA,
  SHORTEST,
  SHORTEST_BREAK,
} from "./format";

export type FocusSession = {
  id: string;
  courseId: string | null;
  /** With the extra ones, as `endsAt` and `pausedMs` are too. */
  minutes: number;
  /** How many of the minutes are only for after the time is up. */
  extra: number;
  endsAt: Date | null;
  pausedMs: number | null;
  /** The series of the student sees it, and can join it. */
  open: boolean;
};

/** What the server said about the timer, and when it said it. */
export type FocusSnapshot = { session: FocusSession | null; now: number };

const BREAK_KEY = "mechowarts:focus-break";
const CHOICE_KEY = "mechowarts:focus-choice";
const SETTINGS_KEY = "mechowarts:focus-settings";
const WINDOW_KEY = "mechowarts:focus-window";
/** Narrower than this, in pixels, a page has no room beside it. */
const PHONE = 640;

/** The lengths that are one press away. The dial gives every other one. */
export const LENGTHS = [15, 25, 50];
export const BREAKS = [5, 10, 15];
/** How the timer works on this device, in minutes. */
export type FocusSettings = {
  breakMinutes: number;
  /** Whether a session goes on after its time is up, until it is stopped. */
  goOn: boolean;
  /** After this much extra time it stops by itself. */
  extra: number;
  /** How often it reminds the student to stop it. */
  remindEvery: number;
};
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
  /** What the dial sets while nothing runs. */
  mode: "focus" | "break";
  choice: FocusChoice | null;
  settings: FocusSettings;
  window: FocusWindow;
  /** The countdown that just reached zero, until the next one starts. */
  finished: "focus" | "break" | null;
  /**
   * The session that reached zero here. When this device's clock runs ahead,
   * the server still calls it running, and counting it down again would loop.
   */
  endedId: string | null;
  /** The extra minutes of that session, all used up. */
  endedExtra: number;
  sync: (snapshot: FocusSnapshot) => void;
  startBreak: () => void;
  endBreak: () => void;
  setMode: (mode: "focus" | "break") => void;
  choose: (choice: FocusChoice) => void;
  set: (settings: Partial<FocusSettings>) => void;
  setWindow: (window: FocusWindow) => void;
  finish: (kind: "focus" | "break") => void;
};

// One timer for the whole dashboard, so the sidebar, the tab title and the
// Pomodoro page always agree, even when a page is reused from the router cache.
export const useFocus = create<FocusState>()((set, get) => ({
  asOf: 0,
  session: null,
  guess: null,
  breakEndsAt: null,
  mode: "focus",
  choice: null,
  settings: { breakMinutes: 5, goOn: false, extra: 15, remindEvery: 5 },
  window: { hidden: false },
  finished: null,
  endedId: null,
  endedExtra: 0,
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
  startBreak: () => {
    const breakEndsAt = Date.now() + get().settings.breakMinutes * 60_000;
    saveBreak(breakEndsAt);
    set({ breakEndsAt, mode: "break", finished: null });
  },
  endBreak: () => {
    saveBreak(null);
    set({ breakEndsAt: null, mode: "focus" });
  },
  setMode: (mode) => set({ mode, finished: null }),
  choose: (choice) => {
    remember(CHOICE_KEY, choice);
    set({ choice });
  },
  set: (part) => {
    const settings = { ...get().settings, ...part };
    remember(SETTINGS_KEY, settings);
    set({ settings });
  },
  setWindow: (window) => {
    remember(WINDOW_KEY, window);
    set({ window });
  },
  finish: (finished) => {
    if (finished === "break") {
      saveBreak(null);
      set({ breakEndsAt: null, mode: "focus", finished });
    } else
      set((state) => ({
        session: null,
        mode: "break",
        finished,
        endedId: state.session?.id ?? state.endedId,
        endedExtra: state.session?.extra ?? 0,
      }));
  },
}));

/** What a session that starts now gets. */
export function extraMinutes({ goOn, extra }: FocusSettings) {
  return goOn ? extra : 0;
}

function remember(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Without storage it is remembered until the page is reloaded.
  }
}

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
  if (endsAt > Date.now() && endsAt <= Date.now() + LONGEST_BREAK * 60_000)
    useFocus.setState({ breakEndsAt: endsAt, mode: "break" });
}

/** How the timer was set up on this device. */
export function restoreSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem(SETTINGS_KEY) ?? "null");
    const within = (minutes: unknown, from: number, to: number) =>
      Number.isInteger(minutes) &&
      (minutes as number) >= from &&
      (minutes as number) <= to;
    if (
      within(saved?.breakMinutes, SHORTEST_BREAK, LONGEST_BREAK) &&
      within(saved.extra, 1, LONGEST_EXTRA) &&
      within(saved.remindEvery, 1, LONGEST_EXTRA)
    )
      useFocus.setState({
        settings: {
          breakMinutes: saved.breakMinutes,
          goOn: saved.goOn === true,
          extra: saved.extra,
          remindEvery: saved.remindEvery,
        },
      });
  } catch {}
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
