// @vitest-environment jsdom
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import Pomodoro from "./page";
import Stats from "./stats/page";
import { focusStats } from "@/lib/focus/data";
vi.mock("server-only", () => ({}));
vi.mock("@/lib/student-session", () => ({ requireStudent: vi.fn() }));
vi.mock("@/lib/schedule/access", () => ({
  getScheduleAccess: async () => ({
    studentId: "student:2308001",
    ownSeries: "23",
  }),
}));
vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh: vi.fn() }) }));
vi.mock("@/lib/focus/actions", () => ({
  changeTimer: vi.fn(),
  addSession: vi.fn(),
  editSession: vi.fn(),
  removeSession: vi.fn(),
}));
vi.mock("@/lib/focus/data", () => ({
  focusingNow: async () => {
    throw new Error("The list is only an extra.");
  },
  activeTimer: async () => ({ session: null, now: 0 }),
  tags: async () => [{ id: "one", code: "MTE 3101" }],
  recentSessions: async () => [
    {
      id: "last",
      courseId: "one",
      course: "MTE 3101",
      minutes: 25,
      manual: true,
      date: "2026-12-22",
      time: "14:05",
    },
    {
      id: "first",
      courseId: null,
      course: null,
      minutes: 50,
      manual: false,
      date: "2026-12-20",
      time: "20:00",
    },
  ],
  focusToday: () => ({
    count: 0,
    minutes: 0,
    lastId: null,
    lastXp: 0,
    full: false,
  }),
  focusStats: vi.fn(async () => ({
    today: 25,
    minutes: 75,
    count: 3,
    week: "2026-12-19",
    daily: { "2026-12-20": 50, "2026-12-22": 25 },
    courses: [
      { name: "General study", minutes: 50 },
      { name: "MTE 3101", minutes: 25 },
    ],
  })),
}));
// Only the date, so that nothing waits for a timer.
beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date"], now: new Date("2026-12-22T09:00Z") });
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.clearAllMocks();
});
it("shows only the course code and leaves the leaderboard to the stats page", async () => {
  render(await Pomodoro({ searchParams: Promise.resolve({ course: "one" }) }));
  expect(
    screen.getByRole("combobox", { name: "Studying for" }).textContent,
  ).toBe("MTE 3101");
  expect(focusStats).not.toHaveBeenCalled();
});
it("shows only personal totals on the stats route", async () => {
  render(await Stats());
  expect(focusStats).toHaveBeenCalledWith("2308001");
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(
    "1 h 15 min of focus this week",
  );
  expect(screen.getByText("25 min of it today.")).toBeTruthy();
  expect(screen.getByText("3 sessions")).toBeTruthy();
  expect(screen.getByText("Sun, 50 min")).toBeTruthy();
  const days = screen.getAllByRole("list")[0].textContent;
  expect(days).toContain("General study 50 min");
  expect(days).toContain("MTE 3101 25 min");
  expect(days).toContain("no focus time");
  expect(
    within(screen.getByRole("region", { name: "Your sessions" })).getByText(
      "Today, 2:05 PM · Added by you",
    ),
  ).toBeTruthy();
});
