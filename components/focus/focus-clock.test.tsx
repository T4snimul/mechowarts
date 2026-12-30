// @vitest-environment jsdom
import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { Toaster } from "@/components/ui/sonner";
import FocusClock from "./focus-clock";
import { changeTimer } from "@/lib/focus/actions";
import { playChime } from "@/lib/focus/chime";
import { useFocus } from "@/lib/focus/store";

const refresh = vi.hoisted(() => vi.fn());
vi.mock("next/navigation", () => ({
  usePathname: () => "/dashboard",
  useRouter: () => ({ refresh }),
}));
vi.mock("@/lib/focus/actions", () => ({ changeTimer: vi.fn() }));
vi.mock("@/lib/focus/chime", () => ({
  playChime: vi.fn(),
  prepareChime: vi.fn(),
}));

const start = Date.parse("2026-12-24T10:00:00Z");
const session = {
  id: "one",
  courseId: null,
  minutes: 15,
  endsAt: new Date(start + 15 * 60_000),
  pausedMs: null,
  extra: 0,
  open: false,
};
beforeEach(() => {
  vi.useFakeTimers({ now: start });
  vi.clearAllMocks();
  localStorage.clear();
  vi.stubGlobal("matchMedia", () => ({
    matches: false,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
  document.title = "Mechowarts";
  useFocus.setState({
    asOf: 0,
    session: null,
    breakEndsAt: null,
    finished: null,
    endedId: null,
    endedExtra: 0,
    settings: { breakMinutes: 5, goOn: false, extra: 15, remindEvery: 5 },
  });
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.useRealTimers();
});
const page = (now: number, running = session) => (
  <>
    <FocusClock roll="1" initial={{ session: running, now }} />
    <Toaster />
  </>
);
const pass = (ms: number) => act(() => void vi.advanceTimersByTime(ms));
// A toast leaves in steps, and each one waits for the one before.
const moveToasts = async () => {
  for (let step = 0; step < 3; step++)
    await act(() => vi.advanceTimersByTimeAsync(300));
};

it("counts down in the tab title and announces the end once", async () => {
  const { rerender } = render(page(start));
  pass(1000);
  expect(document.title).toBe("14:59 · Mechowarts");

  pass(15 * 60_000);
  await moveToasts();
  expect(screen.getByText("Focus complete")).toBeTruthy();
  expect(document.title).toBe("Mechowarts");
  expect(refresh).toHaveBeenCalledTimes(1);

  // The server's clock is a little behind, so it still sees a running timer.
  rerender(page(start + 899_000));
  pass(5000);
  expect(refresh).toHaveBeenCalledTimes(1);
  expect(playChime).toHaveBeenCalledTimes(1);

  act(() => screen.getByRole("button", { name: "5 min break" }).click());
  await moveToasts();
  expect(screen.queryByText("Focus complete")).toBeNull();
  rerender(page(start + 899_500));
  pass(5 * 60_000 + 1000);
  await moveToasts();
  expect(screen.getByText("Break over")).toBeTruthy();
  expect(playChime).toHaveBeenCalledTimes(2);
});

/** 15 minutes, and then up to 12 more. */
const longer = {
  ...session,
  minutes: 27,
  extra: 12,
  endsAt: new Date(start + 27 * 60_000),
};

it("reminds every few minutes of extra time, then stops by itself", async () => {
  render(page(start, longer));
  pass(1000);
  expect(document.title).toBe("14:59 · Mechowarts");
  pass(14 * 60_000 + 59_000);
  await moveToasts();
  expect(screen.getByText("Your time is up")).toBeTruthy();
  expect(playChime).toHaveBeenCalledTimes(1);
  expect(refresh).not.toHaveBeenCalled();

  pass(4 * 60_000);
  expect(document.title).toMatch(/^\+04:0\d · Mechowarts$/);
  expect(playChime).toHaveBeenCalledTimes(1);
  pass(60_000);
  await moveToasts();
  expect(screen.getByText("5 min of extra time")).toBeTruthy();
  expect(playChime).toHaveBeenCalledTimes(2);
  pass(5 * 60_000);
  expect(playChime).toHaveBeenCalledTimes(3);

  pass(2 * 60_000);
  await moveToasts();
  expect(screen.getByText(/stopped after 12 min of extra time/)).toBeTruthy();
  expect(screen.queryByText(/min of extra time$/)).toBeNull();
  expect(playChime).toHaveBeenCalledTimes(4);
  expect(refresh).toHaveBeenCalledTimes(1);
  expect(useFocus.getState()).toMatchObject({ session: null, mode: "break" });
});

it("can be stopped from the reminder, and is quiet after a reload", async () => {
  vi.setSystemTime(start + 16 * 60_000);
  render(page(start + 16 * 60_000, longer));
  pass(1000);
  expect(playChime).not.toHaveBeenCalled();
  pass(4 * 60_000);
  await moveToasts();
  vi.mocked(changeTimer).mockResolvedValue({
    session: null,
    now: Date.now(),
    counted: 20,
  });
  await act(async () =>
    screen.getByRole("button", { name: "Stop timer" }).click(),
  );
  expect(changeTimer).toHaveBeenCalledExactlyOnceWith("1", {
    type: "stop",
    id: "one",
  });
  await moveToasts();
  expect(screen.queryByText("5 min of extra time")).toBeNull();
  expect(useFocus.getState().mode).toBe("break");
});
