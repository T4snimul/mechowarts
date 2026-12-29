// @vitest-environment jsdom
import { afterEach, expect, it, vi } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import Pomodoro from "./page";
import Stats from "./stats/page";
import { focusStats } from "@/lib/focus/data";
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
    courses: [{ name: "MTE 3101", minutes: 75 }],
  })),
}));
afterEach(() => {
  cleanup();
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
  expect(
    screen.getByText("25 min of it today. 3 sessions finished this week."),
  ).toBeTruthy();
  const days = screen.getAllByRole("list")[0].textContent;
  expect(days).toContain("50 min");
  expect(days).toContain("no focus time");
  expect(
    within(screen.getByRole("region", { name: "Your sessions" })).getByText(
      "Tue, 22 Dec, 2:05 PM · Added by you",
    ),
  ).toBeTruthy();
});
