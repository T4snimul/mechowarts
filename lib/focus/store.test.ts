// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  restoreBreak,
  restoreChoice,
  restoreSettings,
  useFocus,
} from "./store";

const BREAK_MS = 5 * 60_000;
const settings = { breakMinutes: 5, goOn: false, extra: 15, remindEvery: 5 };

const session = {
  id: "one",
  courseId: null,
  minutes: 25,
  endsAt: new Date("2026-12-24T10:25:00Z"),
  pausedMs: null,
  extra: 0,
  open: false,
};
beforeEach(() => {
  vi.useFakeTimers({ now: new Date("2026-12-24T10:00:00Z") });
  localStorage.clear();
  useFocus.setState({
    asOf: 0,
    session: null,
    breakEndsAt: null,
    finished: null,
    endedId: null,
    settings,
  });
});
afterEach(() => vi.useRealTimers());

describe("focus store", () => {
  it("ignores an older page that still thinks the timer is idle", () => {
    const { sync } = useFocus.getState();
    sync({ session, now: 2000 });
    sync({ session: null, now: 1000 });
    expect(useFocus.getState().session?.id).toBe("one");
    sync({ session: null, now: 3000 });
    expect(useFocus.getState().session).toBeNull();
  });

  it("keeps a break across a reload, but not one that has ended", () => {
    useFocus.getState().startBreak();
    useFocus.setState({ breakEndsAt: null });
    restoreBreak();
    expect(useFocus.getState().breakEndsAt).toBe(Date.now() + BREAK_MS);

    useFocus.setState({ breakEndsAt: null });
    vi.advanceTimersByTime(BREAK_MS + 1);
    restoreBreak();
    expect(useFocus.getState().breakEndsAt).toBeNull();
  });

  it("finishes a session once, even if the server's clock is behind", () => {
    const { finish, sync } = useFocus.getState();
    sync({ session, now: 1 });
    finish("focus");
    sync({ session, now: 2 });
    expect(useFocus.getState()).toMatchObject({
      session: null,
      finished: "focus",
    });
    sync({ session: { ...session, id: "two" }, now: 3 });
    expect(useFocus.getState()).toMatchObject({
      session: { id: "two" },
      finished: null,
    });
  });

  it("remembers what finished until something new starts", () => {
    const { finish, startBreak, sync } = useFocus.getState();
    sync({ session, now: 1 });
    finish("focus");
    expect(useFocus.getState()).toMatchObject({
      session: null,
      finished: "focus",
    });
    startBreak();
    expect(useFocus.getState().finished).toBeNull();
    finish("break");
    expect(useFocus.getState()).toMatchObject({
      breakEndsAt: null,
      finished: "break",
    });
  });

  it("remembers how the timer was set up, unless that makes no sense", () => {
    const after = (part: Partial<typeof settings>) => {
      useFocus.setState({ settings });
      useFocus.getState().set(part);
      useFocus.setState({ settings });
      restoreSettings();
      return useFocus.getState().settings;
    };
    const own = { breakMinutes: 12, goOn: true, extra: 30, remindEvery: 2 };
    expect(after(own)).toEqual(own);
    for (const wrong of [
      { breakMinutes: 0 },
      { breakMinutes: 61 },
      { extra: 61 },
      { remindEvery: 0 },
    ])
      expect(after({ goOn: true, ...wrong })).toEqual(settings);
  });

  it("remembers any length the dial can give, and no other", () => {
    const lengthAfter = (minutes: number) => {
      const choice = { minutes, courseId: null, open: false };
      useFocus.getState().choose(choice);
      useFocus.setState({ choice: null });
      restoreChoice();
      return useFocus.getState().choice?.minutes;
    };
    expect([5, 37, 120].map(lengthAfter)).toEqual([5, 37, 120]);
    expect([4, 121, 12.5].map(lengthAfter)).toEqual(Array(3).fill(undefined));
  });
});
