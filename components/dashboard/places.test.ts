import { expect, it } from "vitest";
import {
  locate,
  managePlace,
  openTabs,
  places,
  profilePlace,
  tabHref,
} from "./places";

it.each([
  ["/dashboard", "Today", undefined],
  ["/dashboard/theories?level=2-2", "Courses", "All courses"],
  ["/dashboard/theories?note=1", "Courses", "All courses"],
  ["/dashboard/sessionals?course=MTE+2206", "Courses", "All courses"],
  ["/dashboard/semesters", "Courses", "All semesters"],
  ["/dashboard/report-cover", "Courses", "Report cover"],
  ["/dashboard/course-access?semester=1-2", "Courses", "Course access"],
  ["/dashboard/course-access/manage", "Manage", "Payments"],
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
  ["/dashboard/profile", "Profile", undefined],
  ["/dashboard/admin/roll-access", "Manage", "Users"],
  ["/dashboard/admin/questions?course=x", "Manage", "Questions"],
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
  expect(tabHref(place!, place!.tabs[0], params)).toBe(
    "/dashboard/theories?series=24&level=2-2",
  );
  const calendar = places.find((item) => item.label === "Calendar")!;
  expect(tabHref(calendar, calendar.tabs[2], params)).toBe(
    "/dashboard/schedule/exam-schedule?series=24&board=test",
  );
});

it("only shows the pages for running the app to those who may", () => {
  const shown = (managers: boolean, content: boolean, admin: boolean) =>
    openTabs(managePlace, { managers, content, admin }).map(
      ({ label }) => label,
    );
  expect(shown(false, false, false)).toEqual([]);
  expect(shown(false, true, false)).toEqual(["Questions"]);
  expect(shown(true, true, true)).toHaveLength(5);
});

it("keeps every place short enough for the sidebar", () => {
  for (const { tabs } of [...places, managePlace, profilePlace])
    expect(tabs.length).toBeLessThanOrEqual(8);
});
