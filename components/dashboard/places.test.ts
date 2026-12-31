import { expect, it } from "vitest";
import {
  locate,
  places,
  readOpened,
  tabHref,
  withOpened,
  writeOpened,
} from "./places";

it.each([
  ["/dashboard", "Today", undefined],
  ["/dashboard/theories?level=2-2", "Courses", "Theories"],
  ["/dashboard/theories?note=1", "Courses", "Theories"],
  ["/dashboard/semesters", "Courses", "All semesters"],
  ["/dashboard/report-cover", "Courses", "Report cover"],
  ["/dashboard/course-access?semester=1-2", "Courses", "Course access"],
  ["/dashboard/course-access/manage", "Courses", "Payments and prices"],
  ["/dashboard/leagues?view=department", "Practice", "Leagues"],
  ["/dashboard/championship?day=2027-01-01", "Practice", "Championship"],
  ["/dashboard/pomodoro/stats", "Practice", "Stats"],
  ["/dashboard/questions?course=x&topic=y", "Practice", "Question bank"],
  ["/dashboard/schedule/exam-schedule", "Calendar", "Timetable"],
  ["/dashboard/schedule/exam-schedule?board=test", "Calendar", "Class tests"],
  ["/dashboard/schedule/exam-schedule?board=nope", "Calendar", "Timetable"],
  ["/dashboard/family/wall?show=blood", "Family", "Wall"],
  ["/dashboard/family/storage", "Family", "Storage"],
  ["/dashboard/chat", "Chat", undefined],
  ["/dashboard/profile", "Profile", "My profile"],
  ["/dashboard/admin/roll-access", "Profile", "Users"],
  ["/dashboard/admin/questions?course=x", "Profile", "Questions"],
  ["/dashboard/unknown", undefined, undefined],
])("finds %s in the menu", (address, place, tab) => {
  const found = locate(address);
  expect(found.place?.label).toBe(place);
  expect(found.tab?.label).toBe(tab);
});

it("keeps the chosen semester between tabs and drops everything else", () => {
  const { place, params } = locate(
    "/dashboard/theories?series=24&level=2-2&course=MTE+2205",
  );
  expect(tabHref(place!, place!.tabs[1], params)).toBe(
    "/dashboard/sessionals?series=24&level=2-2",
  );
  const calendar = places.find((item) => item.label === "Calendar")!;
  expect(tabHref(calendar, calendar.tabs[2], params)).toBe(
    "/dashboard/schedule/exam-schedule?series=24&board=test",
  );
});

it("keeps one page of each place, the one opened last from its More", () => {
  const open = (opened: string[], address: string) => {
    const { place, tab } = locate(address);
    return withOpened(opened, place, tab);
  };
  const first = open([], "/dashboard/semesters");
  expect(first).toEqual(["All semesters"]);
  const second = open(first, "/dashboard/leagues");
  expect(second).toEqual(["All semesters", "Leagues"]);
  expect(open(second, "/dashboard/report-cover")).toEqual([
    "Leagues",
    "Report cover",
  ]);
  // Main pages change nothing, and neither does the same page again.
  expect(open(second, "/dashboard/questions")).toBe(second);
  expect(open(second, "/dashboard/leagues")).toBe(second);
  expect(readOpened(decodeURIComponent(writeOpened(second)))).toEqual(second);
  expect(readOpened(undefined)).toEqual([]);
});
