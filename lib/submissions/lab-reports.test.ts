import { expect, it, vi } from "vitest";
import { calendarEvents } from "@/lib/google-calendar/events";
import { calendarGrid, type CalendarShown } from "@/lib/schedule/calendar-grid";
import { overview } from "@/lib/schedule/overview";
import type {
  CalendarChangeView,
  SavedSubmission,
  SemesterData,
  WeeklyMeetingView,
} from "@/lib/schedule/types";
import { reportOptions, submissionsOf } from "./list";

vi.mock("server-only", () => ({}));

const meeting = (
  id: string,
  courseId: string,
  change: Partial<WeeklyMeetingView>,
): WeeklyMeetingView => ({
  id,
  courseId,
  teacherAssignmentId: courseId + "-teacher",
  secondTeacherAssignmentId: null,
  switchWeek: null,
  labGroup: null,
  day: "Sat",
  firstPeriod: 1,
  periodCount: 1,
  room: "301",
  ...change,
});
const course = (id: string, code: string, type: "theory" | "lab") => ({
  id,
  code,
  title: code,
  type,
  credits: "1.50",
  teachers: [{ id: id + "-teacher", courseId: id, teacherName: "A. Karim" }],
});
/** Four weeks from Sat 12 Dec. The halves have their lab on Sat and on Mon. */
const data = (change: Partial<SemesterData> = {}): SemesterData => ({
  semester: {
    id: "semester",
    seriesCode: "24",
    level: "2-2",
    academicSession: "2025-2026",
    firstTeachingDate: "2026-12-12",
    targetTeachingWeeks: 4,
    state: "active",
    routinePublishedAt: "2026-12-10T00:00:00.000Z",
    testsPublishedAt: null,
    finalsPublishedAt: null,
    version: 1,
  },
  courses: [
    course("lab", "MTE 2206", "lab"),
    course("theory", "MTE 2205", "theory"),
  ],
  weeklyMeetings: [
    meeting("a", "lab", { labGroup: "first", periodCount: 3 }),
    meeting("b", "lab", { labGroup: "second", periodCount: 3, day: "Mon" }),
    meeting("t", "theory", { day: "Sun", firstPeriod: 4 }),
  ],
  calendarChanges: [],
  classTests: [],
  finalExams: [],
  submissions: [],
  results: [],
  ...change,
});
const at = (time: string) => new Date(time + ":00+06:00");
const AFTER_ALL = at("2027-02-01T00:00");
const brief = (
  source: SemesterData,
  now: Date | undefined,
  group: "first" | "second" | null = "first",
) =>
  submissionsOf(source, { group, now }).map(
    ({ title, dueDate, dueTime }) => `${title}: ${dueDate} ${dueTime}`,
  );
const saved = (change: Partial<SavedSubmission>): SavedSubmission => ({
  id: "row",
  courseId: "lab",
  kind: "report",
  title: "Exp 1 and 2 Report",
  details: null,
  files: [],
  dueDate: "2026-12-19",
  dueTime: "08:00",
  version: 1,
  ...change,
});
const LAB = "weekly:a:2026-12-12/2026-12-12";

it("asks for a report once a lab is over, due at the next lab of that half", () => {
  expect(brief(data(), at("2026-12-12T10:29"))).toEqual([]);
  expect(brief(data(), at("2026-12-12T10:30"))).toEqual([
    "Exp 1 Report: 2026-12-19 08:00",
  ]);
  expect(brief(data(), at("2026-12-12T10:30"), "second")).toEqual([]);
  // The last lab has no next one.
  expect(brief(data(), AFTER_ALL, "second")).toEqual([
    "Exp 1 Report: 2026-12-21 08:00",
    "Exp 2 Report: 2026-12-28 08:00",
    "Exp 3 Report: 2027-01-04 08:00",
  ]);
});

it("separates future and removed defaults from visible work for editors", () => {
  const source = data({
    submissions: [saved({ lab: LAB, labGroup: "first", removed: true })],
  });
  const now = at("2026-12-15T00:00");
  const { upcoming, removed } = reportOptions(source, "lab", now);
  expect(removed).toMatchObject([
    {
      id: "row",
      title: "Exp 1 Report",
      labGroup: "first",
      dueDate: "2026-12-19",
    },
  ]);
  expect(upcoming.map(({ title }) => title)).toEqual([
    "Exp 1 Report",
    "Exp 2 Report",
    "Exp 2 Report",
    "Exp 3 Report",
  ]);
  expect(brief(source, now)).toEqual([]);
  source.submissions = [];
  expect(brief(source, now)).toEqual(["Exp 1 Report: 2026-12-19 08:00"]);
  expect(reportOptions(source, "lab", now).removed).toEqual([]);
});

it("makes one report for a lab that both halves have together", () => {
  const source = data({
    weeklyMeetings: [meeting("a", "lab", { periodCount: 3 })],
  });
  const list = submissionsOf(source, { group: null, now: AFTER_ALL });
  expect(list).toHaveLength(3);
  expect(list[0]).toMatchObject({ key: LAB, labGroup: null });
});

it("makes none for a draft, an old semester, or a hidden timetable", () => {
  const { semester } = data();
  for (const change of [
    { state: "archived" as const },
    { state: "draft" as const },
    { routinePublishedAt: null },
  ])
    expect(
      brief(data({ semester: { ...semester, ...change } }), AFTER_ALL),
    ).toEqual([]);
});

it("counts and moves with the timetable", () => {
  const off = {
    id: "off",
    action: "remove",
    weeklyMeetingId: "a",
    weekStartDate: "2026-12-19",
  } as CalendarChangeView;
  const source = data({ calendarChanges: [off] });
  expect(brief(source, AFTER_ALL)).toEqual([
    "Exp 1 Report: 2026-12-26 08:00",
    "Exp 2 Report: 2027-01-02 08:00",
  ]);
  // A saved report follows the next lab until somebody sets another deadline.
  source.submissions = [
    saved({ lab: LAB, labGroup: "first", atNextLab: true }),
  ];
  expect(brief(source, at("2026-12-13T00:00"))).toEqual([
    "Exp 1 and 2 Report: 2026-12-26 08:00",
  ]);
  source.submissions = [saved({ lab: LAB, labGroup: "first" })];
  expect(brief(source, at("2026-12-13T00:00"))).toEqual([
    "Exp 1 and 2 Report: 2026-12-19 08:00",
  ]);
});

it("asks for no report of a lab final, which still takes the last one", () => {
  const { semester } = data();
  const labFinals = {
    finals: [
      {
        courseId: "lab",
        group: "first" as const,
        slot: "weekly:a:2027-01-02",
      },
    ],
    viva: null,
  };
  const source = data({
    semester: { ...semester, labFinals } as SemesterData["semester"],
  });
  expect(brief(source, AFTER_ALL).at(-1)).toBe(
    "Exp 3 Report: 2027-01-02 08:00",
  );
});

it("renumbers only the affected half after removing the first report", () => {
  const source = data({
    submissions: [saved({ lab: LAB, labGroup: "first", removed: true })],
  });
  expect(brief(source, AFTER_ALL)).toEqual([
    "Exp 1 Report: 2026-12-26 08:00",
    "Exp 2 Report: 2027-01-02 08:00",
  ]);
  expect(brief(source, AFTER_ALL, "second")[0]).toMatch(/^Exp 1 Report/);
});

it("closes gaps in saved default titles and restores their numbers without changing custom titles", () => {
  const first = saved({
    lab: LAB,
    labGroup: "first",
    title: "Sensor calibration",
  });
  const second = saved({
    id: "second",
    lab: "weekly:a:2026-12-19/2026-12-19",
    labGroup: "first",
    removed: true,
  });
  const third = saved({
    id: "third",
    lab: "weekly:a:2026-12-26/2026-12-26",
    labGroup: "first",
    title: "Exp 3 Report",
    atNextLab: true,
  });
  const source = data({ submissions: [first, second, third] });
  expect(brief(source, AFTER_ALL)).toEqual([
    "Sensor calibration: 2026-12-19 08:00",
    "Exp 2 Report: 2027-01-02 08:00",
  ]);
  source.submissions = [first, third];
  expect(brief(source, AFTER_ALL)).toEqual([
    "Sensor calibration: 2026-12-19 08:00",
    "Exp 2 Report: 2026-12-26 08:00",
    "Exp 3 Report: 2027-01-02 08:00",
  ]);
});

const shown: CalendarShown = {
  view: "week",
  date: "2026-12-19",
  weekStart: "2026-12-19",
  filters: { weekends: false, kind: "", course: "", teacher: "" },
  group: "first",
  own: "first",
  today: "2026-12-14",
  now: at("2026-12-14T18:00").getTime(),
};

it("puts what is due in a class of the same course on that class", () => {
  const task = saved({
    id: "task",
    courseId: "theory",
    kind: "assignment",
    title: "Task",
    dueDate: "2026-12-20",
    dueTime: "10:50",
  });
  const source = data({
    submissions: [task],
    submitted: [LAB],
    readyToSubmit: ["task"],
  });
  const on = (change: Partial<CalendarShown> = {}) =>
    calendarGrid(source, { ...shown, ...change }).grid.deadlines.map(
      ({ title, on, mark }) => [title, on, mark?.status],
    );
  expect(on()).toEqual([
    ["Exp 1 Report", ["weekly:a:2026-12-19"], "submitted"],
    ["Task", ["weekly:t:2026-12-20"], "ready"],
  ]);
  // The other half reports too, and its status is not this student's.
  expect(on({ group: null })).toContainEqual([
    "Exp 1 Report",
    ["weekly:b:2026-12-21"],
    undefined,
  ]);
  // Without its class, it stands above the periods.
  const { filters } = shown;
  expect(on({ filters: { ...filters, kind: "due" } })).toEqual([
    ["Exp 1 Report", [], "submitted"],
    ["Task", [], "ready"],
  ]);
  expect(on({ filters: { ...filters, kind: "lab" } })).toEqual([
    ["Exp 1 Report", ["weekly:a:2026-12-19"], "submitted"],
  ]);
  // In the class of another course it is not a part of that class.
  task.dueDate = "2026-12-19";
  task.dueTime = "08:00";
  expect(on()).toContainEqual(["Task", [], "ready"]);
});

it("leaves what is handed in out of Today", () => {
  const today = (submitted: string[]) => {
    const { agenda, submissions } = overview(
      data({ submitted }),
      "first",
      "2026-12-19",
      at("2026-12-19T07:00"),
    );
    return [agenda, submissions].map((list) => list.map(({ title }) => title));
  };
  expect(today([])).toEqual([["MTE 2206"], ["Exp 1 Report"]]);
  expect(today([LAB])).toEqual([["MTE 2206"], []]);
});

it("names what is due after the class in Google, without a second event", () => {
  const source = data({
    submissions: [
      saved({
        courseId: "theory",
        kind: "assignment",
        title: "Task",
        dueDate: "2026-12-20",
        dueTime: "10:50",
      }),
      saved({ id: "late", kind: "project", dueDate: "2026-12-22" }),
    ],
  });
  const events = [...calendarEvents(source, "first").values()];
  const named = (date: string) =>
    events
      .filter(
        ({ start }) => "dateTime" in start && start.dateTime.startsWith(date),
      )
      .map(({ summary }) => summary);
  expect(named("2026-12-12")).toEqual(["Lab: MTE 2206"]);
  expect(named("2026-12-19")).toEqual(["Lab: MTE 2206 + Lab report"]);
  expect(named("2026-12-20")).toEqual(["MTE 2205 A. Karim + Assignment"]);
  expect(named("2026-12-22")).toEqual(["Due: MTE 2206 Exp 1 and 2 Report"]);
  expect(
    events.find(({ summary }) => summary.endsWith("+ Assignment"))!.description,
  ).toMatch(/To submit by 10:50 AM: Task/);
});
