import { expect, it, vi } from "vitest";
import { calendarEvents } from "@/lib/google-calendar/events";
import { calendarGrid, type CalendarShown } from "@/lib/schedule/calendar-grid";
import { overview } from "@/lib/schedule/overview";
import { planToday } from "@/lib/schedule/today";
import type { SemesterData } from "@/lib/schedule/types";

vi.mock("server-only", () => ({}));

const HREF = "/dashboard/theories?course=MTE%202205&tab=submissions";
const data = (dueDate: string, dueTime = "23:59"): SemesterData => ({
  semester: {
    id: "semester",
    seriesCode: "24",
    level: "2-2",
    academicSession: "2025-2026",
    firstTeachingDate: "2026-12-12",
    targetTeachingWeeks: 13,
    state: "active",
    routinePublishedAt: "2026-12-10T00:00:00.000Z",
    testsPublishedAt: null,
    finalsPublishedAt: null,
    version: 1,
  },
  courses: [
    {
      id: "theory",
      code: "MTE 2205",
      title: "Sensors",
      type: "theory",
      teachers: [{ id: "t1", courseId: "theory", teacherName: "A. Karim" }],
    },
  ],
  weeklyMeetings: [],
  calendarChanges: [],
  classTests: [],
  finalExams: [],
  submissions: [
    {
      id: "s1",
      courseId: "theory",
      kind: "assignment",
      title: "Motor sizing",
      details: "On paper.",
      files: [],
      dueDate,
      dueTime,
      version: 1,
    },
  ],
  results: [],
});
const shown: CalendarShown = {
  view: "week",
  date: "2026-12-14",
  weekStart: "2026-12-12",
  filters: { weekends: false, kind: "", course: "", teacher: "" },
  group: "first",
  own: "first",
  today: "2026-12-14",
  now: Date.parse("2026-12-14T10:00:00+06:00"),
};

it("puts a deadline in the calendar, with a way to its course", () => {
  const { grid } = calendarGrid(data("2026-12-14"), shown);
  expect(grid.deadlines).toEqual([
    {
      key: "s1",
      code: "MTE 2205",
      kind: "Assignment",
      title: "Motor sizing",
      details: "On paper.",
      files: [],
      date: "2026-12-14",
      time: "23:59",
      mark: {
        semesterId: "semester",
        courseId: "theory",
        item: "s1",
        submitted: false,
      },
      on: [],
      href: HREF + "&series=24&level=2-2",
    },
  ]);
  expect(grid.weekends).toBe(false);
});

it("shows only what is asked for", () => {
  const count = (change: Partial<CalendarShown>, date = "2026-12-14") =>
    calendarGrid(data(date), { ...shown, ...change }).grid.deadlines.length;
  const { filters } = shown;
  expect(count({ filters: { ...filters, kind: "due" } })).toBe(1);
  expect(count({ filters: { ...filters, kind: "test" } })).toBe(0);
  expect(count({ filters: { ...filters, course: "other" } })).toBe(0);
  expect(count({ view: "day", date: "2026-12-15" })).toBe(0);
  expect(count({}, "2026-12-20")).toBe(0);
  expect(count({ view: "month" }, "2026-12-20")).toBe(1);
  // After the last teaching week.
  expect(count({ view: "semester" }, "2027-06-01")).toBe(1);
});

it("opens the weekend when something is due on it", () => {
  expect(calendarGrid(data("2026-12-18"), shown).grid.weekends).toBe(true);
});

it("has a list of its own on Today, and is the message when nothing comes before", () => {
  const source = data("2026-12-14");
  const now = new Date(shown.now);
  const { agenda, next, submissions } = overview(
    source,
    "first",
    "2026-12-14",
    now,
  );
  expect(agenda).toEqual([]);
  expect(next).toBeNull();
  expect(submissions).toMatchObject([
    {
      kind: "Assignment due",
      title: "Motor sizing",
      href: HREF,
      due: "Assignment",
    },
  ]);
  const plan = planToday({
    data: source,
    learned: new Map(),
    agenda,
    next,
    submissions,
    now: shown.now,
  });
  expect(plan.title).toBe("Next: MTE 2205 assignment due at 11:59 PM");
  source.semester.routinePublishedAt = null;
  expect(overview(source, "first", "2026-12-14", now).submissions).toEqual([]);
});

it("is on Today however far off it is, and after its deadline", () => {
  const listed = (dueDate: string, dueTime?: string) =>
    overview(
      data(dueDate, dueTime),
      "first",
      "2026-12-14",
      new Date(shown.now),
    ).submissions.map(({ date }) => date);
  expect(listed("2027-02-01")).toEqual(["2027-02-01"]);
  expect(listed("2026-12-13")).toEqual(["2026-12-13"]);
  // What is over is not what comes next.
  const over = data("2026-12-14", "10:00");
  const { agenda, next, submissions } = overview(
    over,
    "first",
    "2026-12-14",
    new Date(shown.now),
  );
  expect(submissions).toHaveLength(1);
  expect(
    planToday({
      data: over,
      learned: new Map(),
      agenda,
      next,
      submissions,
      now: shown.now,
    }).title,
  ).toBe("Nothing is scheduled yet");
});

it("lets a class that starts at the deadline go first in the message", () => {
  const source = data("2026-12-14", "11:00");
  const { submissions } = overview(
    source,
    "first",
    "2026-12-14",
    new Date(shown.now),
  );
  const title = (time: string) =>
    planToday({
      data: source,
      learned: new Map(),
      agenda: [
        {
          id: "c",
          code: "MTE 2207",
          title: "Control",
          kind: "Class",
          time,
          end: "12:00",
          room: "",
          teachers: [],
        },
      ],
      next: null,
      submissions,
      now: shown.now,
    }).title;
  expect(title("11:00")).toBe("Next: Control at 11:00 AM");
  expect(title("11:10")).toBe("Next: MTE 2205 assignment due at 11:00 AM");
  expect(title("09:30")).toBe("Now: Control");
});

it("ends an event in Google at the deadline, and leaves the student free", () => {
  const [event] = [...calendarEvents(data("2026-12-14"), "second").values()];
  expect(event).toMatchObject({
    summary: "Due: MTE 2205 Motor sizing",
    start: { dateTime: "2026-12-14T23:29:00+06:00" },
    end: { dateTime: "2026-12-14T23:59:00+06:00" },
    transparency: "transparent",
  });
  expect(event.description).toMatch(
    /^Assignment due at 11:59 PM\.\nOpen in Mechowarts: http.*tab=submissions$/,
  );
});
