import { buildWeekEntries, entryTimes } from "@/lib/schedule/routine";
import { describe, expect, it } from "vitest";
import {
  applyEdit,
  applyEdits,
  isSameSchedule,
  scheduleDiff,
  stored,
  type Edit,
  type EditInput,
  type EditType,
} from "./edits";
import type { SemesterData } from "./types";

const teacher = (id: string, courseId: string) => ({
  id,
  courseId,
  teacherName: "Dr " + id,
});
const meeting = {
  id: "mon",
  courseId: "signals",
  teacherAssignmentId: "t1",
  day: "Mon" as const,
  firstPeriod: 1,
  periodCount: 1,
  room: "Room 301",
};
const base = {
  semester: {
    id: "semester",
    seriesCode: "24",
    level: "2-2",
    academicSession: "2025-2026",
    firstTeachingDate: "2026-12-12",
    targetTeachingWeeks: 13,
    state: "active",
    vacations: [],
    version: 1,
  },
  courses: [
    {
      id: "signals",
      code: "EEE 2297",
      title: "Signals",
      type: "theory",
      teachers: [teacher("t1", "signals"), teacher("t2", "signals")],
    },
    {
      id: "controls",
      code: "MTE 2201",
      title: "Controls",
      type: "theory",
      teachers: [teacher("t3", "controls")],
    },
  ],
  weeklyMeetings: [
    meeting,
    {
      ...meeting,
      id: "tue",
      courseId: "controls",
      teacherAssignmentId: "t3",
      day: "Tue",
    },
  ],
  calendarChanges: [],
  classTests: [],
  finalExams: [],
  results: [],
} as unknown as SemesterData;

let count = 0;
const edit = <T extends EditType>(type: T, input: EditInput<T>) =>
  ({ id: `new-${++count}`, type, input }) as Edit;

const moved = {
  weeklyMeetingId: "mon",
  originalDate: "2026-12-14",
  targetDate: "2026-12-16",
  courseId: "signals",
  teacherAssignmentId: "t1",
  firstPeriod: 2,
  periodCount: 1,
  room: "Room 301",
};
const test = {
  courseId: "signals",
  teacherAssignmentId: "t1",
  plannedWeek: 3,
  plannedDay: null,
  state: "confirmed" as const,
  confirmedDate: "2026-12-28",
  timeMode: "period" as const,
  periodStart: 3,
  periodCount: 1,
  customStartTime: null,
  customEndTime: null,
  room: "Room 301",
  cancellationNotice: null,
};
const final = {
  courseId: "signals",
  examDate: "2027-04-06",
  startTime: "09:00",
  endTime: "12:00",
  room: null,
};

/** One of every kind of edit that adds something. */
const plan = () => [
  edit("saveMeeting", { ...meeting, id: undefined, day: "Wed" }),
  edit("saveDayClass", moved),
  edit("cancelClass", { weeklyMeetingId: "tue", date: "2026-12-15" }),
  edit("saveVacation", {
    name: "Winter",
    start: "2027-01-02",
    end: "2027-01-06",
  }),
  edit("saveTest", test),
  edit("saveFinal", final),
];

it("plans many changes, one after the other, without touching the original", () => {
  const before = structuredClone(base);
  const { data, problems } = applyEdits(base, plan());
  expect(problems).toEqual([]);
  expect(base).toEqual(before);
  const diff = scheduleDiff(base, data);
  expect(diff.vacations).toBe(true);
  expect(diff.meetings.added).toHaveLength(1);
  expect(diff.changes.added.map(({ action }) => action)).toEqual([
    "add",
    "remove",
  ]);
  expect(diff.tests.added).toHaveLength(1);
  expect(diff.finals.added).toHaveLength(1);
});

it("changes nothing the second time, when the first answer got lost", () => {
  const edits = plan();
  const once = applyEdits(base, edits).data;
  const twice = applyEdits(once, edits);
  expect(twice.problems).toEqual([]);
  expect(isSameSchedule(once, twice.data)).toBe(true);
});

it("changes something that was only added a moment ago", () => {
  const add = edit("saveTest", test);
  const { data, problems } = applyEdits(base, [
    add,
    edit("saveTest", { ...test, id: add.id, confirmedDate: "2026-12-29" }),
  ]);
  expect(problems).toEqual([]);
  expect(data.classTests).toMatchObject([
    { id: add.id, confirmedDate: "2026-12-29", slotNumber: 1 },
  ]);
  const without = applyEdit(data, edit("removeTest", { id: add.id }));
  expect(isSameSchedule(base, without)).toBe(true);
});

it("has nothing to save once a class is back where it was", () => {
  const move = edit("saveDayClass", moved);
  const there = applyEdit(base, move);
  expect(isSameSchedule(base, there)).toBe(false);
  const back = applyEdit(
    there,
    edit("saveDayClass", {
      ...moved,
      weeklyMeetingId: undefined,
      originalDate: undefined,
      replaceId: move.id,
      targetDate: "2026-12-14",
      firstPeriod: 1,
    }),
  );
  expect(isSameSchedule(base, back)).toBe(true);
  expect(
    isSameSchedule(
      base,
      applyEdit(there, edit("undoDayChange", { id: move.id })),
    ),
  ).toBe(true);
});

it("leaves out what does not fit any more, and says which", () => {
  const add = edit("saveTest", test);
  const late = edit("saveTest", {
    ...test,
    courseId: "controls",
    teacherAssignmentId: "t3",
  });
  const { data, problems } = applyEdits(base, [add, late]);
  expect(problems).toEqual([
    {
      id: late.id,
      message: "A class test is already scheduled for this day.",
    },
  ]);
  expect(data.classTests).toHaveLength(1);
});

it("takes the changes of one day with a class that leaves the week", () => {
  const { data } = applyEdits(base, [
    edit("cancelClass", { weeklyMeetingId: "tue", date: "2026-12-15" }),
    edit("removeMeeting", { id: "tue" }),
  ]);
  expect(data.weeklyMeetings.map(({ id }) => id)).toEqual(["mon"]);
  expect(data.calendarChanges).toEqual([]);
});

describe("says what is wrong", () => {
  it.each<[string, Edit]>([
    ["Room is required.", edit("saveDayClass", { ...moved, room: " " })],
    [
      "Thursday and Friday are not teaching days. Choose Saturday through Wednesday.",
      edit("saveDayClass", { ...moved, targetDate: "2026-12-17" }),
    ],
    [
      "This overlaps MTE 2201, Tue P1.",
      edit("saveMeeting", { ...meeting, day: "Tue" }),
    ],
    [
      "That teacher is not assigned to the selected course.",
      edit("saveTest", { ...test, teacherAssignmentId: "t3" }),
    ],
    [
      "The last day can’t be before the first day.",
      edit("saveVacation", {
        name: "Winter",
        start: "2027-01-06",
        end: "2027-01-02",
      }),
    ],
    [
      "The exam must end after it starts.",
      edit("saveFinal", { ...final, endTime: "08:00" }),
    ],
  ])("%s", (message, wrong) => {
    expect(() => applyEdit(base, wrong)).toThrow(message);
  });

  it("when a request holds an edit that does not exist", () => {
    for (const type of ["dropEverything", "constructor", "__proto__"])
      expect(() =>
        applyEdit(base, { id: "x", type, input: {} } as unknown as Edit),
      ).toThrow("This change is not known any more.");
  });

  it("when a test or exam with marks would go away", () => {
    const { data } = applyEdits(base, plan());
    const marked = {
      ...data,
      classTests: data.classTests.map((one) => ({ ...one, marked: true })),
      finalExams: data.finalExams.map((one) => ({ ...one, marked: true })),
    };
    const [{ id }] = data.classTests;
    expect(() => applyEdit(marked, edit("removeTest", { id }))).toThrow(
      /saved student results/,
    );
    expect(() =>
      applyEdit(marked, edit("removeFinal", { id: data.finalExams[0].id })),
    ).toThrow(/saved student marks/);
  });
});

it("moves one occurrence after P9, then restores its regular period", () => {
  const late = edit("saveDayClass", {
    ...moved,
    targetDate: moved.originalDate,
    customStartTime: "18:15",
    customEndTime: "19:10",
  });
  const data = applyEdit(base, late);
  const entry = buildWeekEntries("2026-12-12", data).find(
    (e) => e.date === moved.originalDate,
  )!;
  expect(entry.firstPeriod).toBe(0);
  expect(entryTimes(entry)).toEqual({ start: "18:15", end: "19:10" });
  const [added] = scheduleDiff(base, data).changes.added;
  expect(stored.change(added)).toMatchObject({
    customStartTime: "18:15",
    customEndTime: "19:10",
  });
  const restored = applyEdit(
    data,
    edit("saveDayClass", {
      ...moved,
      replaceId: late.id,
      targetDate: moved.originalDate,
      firstPeriod: 1,
    }),
  );
  expect(restored.calendarChanges).toEqual([]);
});

it("checks custom classes by the minute and rejects incomplete or reversed times", () => {
  const add = (start: string, end: string) =>
    edit("saveDayClass", {
      ...moved,
      weeklyMeetingId: undefined,
      customStartTime: start,
      customEndTime: end,
    });
  const data = applyEdit(base, add("08:00", "08:20"));
  expect(() => applyEdit(data, add("08:20", "08:40"))).not.toThrow();
  expect(() => applyEdit(data, add("08:19", "08:40"))).toThrow(/overlaps/);
  expect(() => applyEdit(base, add("20:30", "21:15"))).toThrow(/9 PM/);
  expect(() => applyEdit(base, add("18:30", ""))).toThrow(/valid custom/);
  expect(() => applyEdit(base, add("18:30", "18:15"))).toThrow(/after/);
});

it("keeps a custom class when an evening test ends at its start", () => {
  const data = applyEdit(
    base,
    edit("saveDayClass", {
      ...moved,
      customStartTime: "18:30",
      customEndTime: "19:00",
    }),
  );
  const withTest = applyEdit(
    data,
    edit("saveTest", {
      ...test,
      confirmedDate: moved.targetDate,
      timeMode: "custom",
      periodStart: null,
      periodCount: null,
      customStartTime: "18:00",
      customEndTime: "18:30",
    }),
  );
  expect(
    buildWeekEntries("2026-12-12", withTest)
      .filter((e) => e.date === moved.targetDate)
      .map((e) => e.kind)
      .sort(),
  ).toEqual(["class", "test"]);
});
