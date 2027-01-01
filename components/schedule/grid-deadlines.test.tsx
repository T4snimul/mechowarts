// @vitest-environment jsdom
import { cleanup, render, screen, within } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";
import type { RoutineGridEntry } from "@/lib/schedule/types";
import RoutineGrid, { type GridData } from "./routine-grid";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ refresh: vi.fn() }),
  useSearchParams: () => new URLSearchParams(),
  usePathname: () => "/",
}));
vi.mock("@/lib/schedule/attendance-action", () => ({
  recordAttendance: vi.fn(),
  recordAttendanceBatch: vi.fn(),
}));
vi.mock("@/lib/submissions/mark-action", () => ({
  markSubmittedAction: vi.fn(),
}));
vi.mock("@/lib/schedule/actions", () => ({}));
vi.stubGlobal(
  "ResizeObserver",
  class {
    observe() {}
    unobserve() {}
    disconnect() {}
  },
);
afterEach(cleanup);

const entry: RoutineGridEntry = {
  key: "class",
  source: "weekly",
  kind: "class",
  courseId: "course",
  courseCode: "MTE 2205",
  courseTitle: "Sensors",
  teacherNames: ["Teacher"],
  room: "301",
  date: "2026-12-12",
  day: "Sat",
  firstPeriod: 1,
  periodCount: 1,
};
const deadline = (
  title: string,
  on: string[],
  submitted: boolean,
): NonNullable<GridData["deadlines"]>[number] => ({
  key: title,
  code: "MTE 2205",
  kind: "Assignment",
  title,
  details: "On paper.",
  files: [{ id: "f", name: "Task.pdf", bytes: 1000 }],
  date: "2026-12-12",
  time: "08:00",
  on,
  href: "/course",
  mark: {
    semesterId: "s",
    courseId: "course",
    item: title,
    status: submitted ? "submitted" : "todo",
  },
});
const grid = (props: Partial<Parameters<typeof RoutineGrid>[0]>) => (
  <RoutineGrid
    weekStart="2026-12-12"
    today="2026-12-12"
    entries={[entry]}
    courseInfo={{ course: { photos: {} } }}
    {...props}
  />
);

it("marks a class with what is due in it, and shows it when opened", async () => {
  const user = userEvent.setup();
  const onEdit = vi.fn();
  render(grid({ deadlines: [deadline("Task 1", ["class"], false)], onEdit }));
  expect(screen.getAllByText("Assignment")).toHaveLength(1);
  // Also for whoever edits, who otherwise gets the form at once.
  await user.click(
    screen.getByRole("button", { name: /MTE 2205 Sat P1, Task 1 due/ }),
  );
  expect(onEdit).not.toHaveBeenCalled();
  const opened = within(screen.getByRole("dialog"));
  expect(opened.getByRole("heading", { name: "Task 1" })).toBeTruthy();
  expect(opened.getByText("Assignment · Due 8:00 AM")).toBeTruthy();
  expect(opened.getByText("On paper.")).toBeTruthy();
  expect(opened.getByRole("link", { name: /Task.pdf/ })).toBeTruthy();
  expect(opened.getByRole("combobox").textContent).toBe("To Do");
  await user.click(opened.getByRole("button", { name: "Edit entry" }));
  expect(onEdit).toHaveBeenCalled();
});

it("opens what is due outside a class from above the periods", async () => {
  const user = userEvent.setup();
  render(grid({ deadlines: [deadline("Task 2", [], true)] }));
  expect(screen.getByRole("img", { name: "Submitted:" })).toBeTruthy();
  await user.click(screen.getByRole("button", { name: /Task 2/ }));
  const opened = within(screen.getByRole("dialog"));
  expect(opened.getByRole("combobox").textContent).toBe("Submitted");
  expect(
    opened.getByRole("link", { name: "Open the course" }).getAttribute("href"),
  ).toBe("/course");
});

it("has the same chip in the month", () => {
  render(
    grid({
      view: "month",
      weeks: [{ week: "2026-12-12", label: "Week 1" }],
      deadlines: [deadline("Task 1", ["class"], false)],
    }),
  );
  expect(
    screen.getByRole("button", { name: /^P1 MTE 2205.*Assignment$/ }),
  ).toBeTruthy();
});
