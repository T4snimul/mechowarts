import { describe, expect, it } from "vitest";
import type { ClassTestView, SemesterData } from "@/lib/schedule/types";
import { calendarEvents, eventId } from "./events";

const test: ClassTestView = {
  id: "ct",
  courseId: "theory",
  teacherAssignmentId: "t1",
  slotNumber: 1,
  plannedWeek: 1,
  confirmedDate: "2026-12-17",
  periodStart: null,
  periodCount: null,
  customStartTime: "10:00",
  customEndTime: "10:45",
  room: "Room 3",
  topics: "Error where x < 2; Bridges",
  state: "confirmed",
  cancellationNotice: null,
  version: 1,
};
function data(classTests: ClassTestView[] = [test]): SemesterData {
  return {
    semester: {
      id: "semester",
      seriesCode: "24",
      level: "2-2",
      academicSession: "2025-2026",
      firstTeachingDate: "2026-12-12",
      targetTeachingWeeks: 13,
      state: "active",
      routinePublishedAt: "2026-12-10T00:00:00.000Z",
      testsPublishedAt: "2026-12-10T00:00:00.000Z",
      finalsPublishedAt: "2026-12-10T00:00:00.000Z",
      version: 1,
      labFinals: {
        finals: [],
        viva: {
          date: "2027-03-20",
          first: "09:00",
          second: "11:00",
          room: "Lab 1",
        },
      },
    } as SemesterData["semester"],
    courses: [
      {
        id: "theory",
        code: "MTE 2205",
        title: "Sensors",
        type: "theory",
        teachers: [
          {
            id: "t1",
            courseId: "theory",
            teacherName: "A. Karim",
            shortName: "AK",
          },
          { id: "t2", courseId: "theory", teacherName: "B. Sultana" },
        ],
      },
    ] as SemesterData["courses"],
    weeklyMeetings: [],
    calendarChanges: [],
    classTests,
    finalExams: [
      {
        id: "final",
        courseId: "theory",
        examDate: "2027-04-02",
        startTime: "09:00:00",
        endTime: "12:00:00",
        room: null,
        syllabus: null,
        version: 1,
      },
    ],
    results: [],
  };
}
const named = (input: SemesterData, group: "first" | "second" = "first") =>
  new Map(
    [...calendarEvents(input, group).values()].map((e) => [e.summary, e]),
  );

describe("events for Google", () => {
  it("say what, when, where, who and which topics", () => {
    const event = named(data()).get("CT: MTE 2205 AK")!;
    expect(event).toMatchObject({
      location: "Room 3",
      start: { dateTime: "2026-12-17T10:00:00+06:00", timeZone: "Asia/Dhaka" },
      end: { dateTime: "2026-12-17T10:45:00+06:00" },
    });
    // Google would drop everything after a bare "<".
    expect(event.description.split("\n")).toEqual([
      "Sensors",
      "A. Karim",
      "Topics: Error where x &lt; 2; Bridges",
      expect.stringMatching(/^Open in Mechowarts: http.*board=test$/),
    ]);
  });

  it("read times of the database, which have seconds", () => {
    expect(named(data()).get("Final: MTE 2205")).toMatchObject({
      start: { dateTime: "2027-04-02T09:00:00+06:00" },
      end: { dateTime: "2027-04-02T12:00:00+06:00" },
      location: "",
    });
  });

  it("take the whole day for a test without a time", () => {
    const later = { ...test, customStartTime: null, customEndTime: null };
    expect(named(data([later])).get("CT: MTE 2205 AK")).toMatchObject({
      start: { date: "2026-12-17" },
      end: { date: "2026-12-18" },
    });
  });

  it("give each half its own time for the viva", () => {
    const start = (group: "first" | "second") =>
      named(data(), group).get("Viva")?.start;
    expect(start("first")).toMatchObject({
      dateTime: "2027-03-20T09:00:00+06:00",
    });
    expect(start("second")).toMatchObject({
      dateTime: "2027-03-20T11:00:00+06:00",
    });
    expect(named(data()).get("Viva")?.end).toMatchObject({
      dateTime: "2027-03-20T10:00:00+06:00",
    });
  });

  it("leave out what is cancelled or not published", () => {
    expect(
      named(data([{ ...test, state: "cancelled" }])).has("CT: MTE 2205 AK"),
    ).toBe(false);
    const hidden = data();
    hidden.semester.testsPublishedAt = null;
    hidden.semester.finalsPublishedAt = null;
    expect([...named(hidden).keys()]).toEqual(["Viva"]);
    hidden.semester.routinePublishedAt = null;
    expect(calendarEvents(hidden, "first").size).toBe(0);
  });

  it("hold the classes, with what was changed for a day", () => {
    const input = data();
    input.weeklyMeetings = [
      ["sat", "Sat", null],
      ["mon", "Mon", "first"],
      ["tue", "Tue", "second"],
    ].map(([id, day, labGroup]) => ({
      id,
      courseId: "theory",
      teacherAssignmentId: "t1",
      day,
      firstPeriod: 2,
      periodCount: 1,
      labGroup,
      room: "Room 1",
    })) as unknown as SemesterData["weeklyMeetings"];
    input.semester.vacations = [
      { name: "Winter vacation", start: "2026-12-26", end: "2026-12-30" },
    ];
    const events = [...calendarEvents(input, "first").values()];
    const classes = events.filter((e) => e.summary === "MTE 2205 AK");
    const days = classes.map((e) =>
      (e.start as { dateTime: string }).dateTime.slice(0, 10),
    );
    // Thirteen weeks of its own two days, and none in the vacation.
    expect(days).toHaveLength(26);
    expect(days.slice(0, 3)).toEqual([
      "2026-12-12",
      "2026-12-14",
      "2026-12-19",
    ]);
    expect(days).not.toContain("2026-12-15");
    expect(days).not.toContain("2026-12-26");
    expect(classes[0].description).toContain("view=day&week=2026-12-12");
    // Tests go to Google before the many classes.
    expect(events.findIndex((e) => e.summary.startsWith("CT: "))).toBeLessThan(
      3,
    );
    expect(events.at(-1)).toMatchObject({
      summary: "Winter vacation",
      start: { date: "2026-12-26" },
      end: { date: "2026-12-31" },
      transparency: "transparent",
    });

    input.calendarChanges = [
      {
        id: "extra",
        action: "add",
        courseId: "theory",
        teacherAssignmentId: "t2",
        // Long after the last teaching week.
        weekStartDate: "2027-04-03",
        targetDate: "2027-04-04",
        day: "Sun",
        firstPeriod: 4,
        periodCount: 1,
        room: "Room 9",
        labGroup: null,
      },
      {
        id: "off",
        action: "remove",
        weeklyMeetingId: "sat",
        weekStartDate: "2026-12-12",
        targetDate: "2026-12-12",
      },
    ] as unknown as SemesterData["calendarChanges"];
    const changed = [...calendarEvents(input, "first").values()].filter((e) =>
      e.summary.startsWith("MTE 2205 "),
    );
    expect(changed).toHaveLength(26);
    expect(changed[0].start).toMatchObject({
      dateTime: "2026-12-14T08:50:00+06:00",
    });
    expect(changed.at(-1)).toMatchObject({
      // No letters are known, so it is the whole name.
      summary: "MTE 2205 B. Sultana",
      start: { dateTime: "2027-04-04T10:50:00+06:00" },
      location: "Room 9",
    });

    input.semester.routinePublishedAt = null;
    expect(named(input).size).toBe(1);
  });

  it("name a lab without its teachers, and a class with all of them", () => {
    const input = data([]);
    const teachers = input.courses[0].teachers;
    input.courses.push({
      ...input.courses[0],
      id: "lab",
      code: "MTE 2206",
      type: "lab",
      teachers: teachers.map((t) => ({ ...t, id: "lab-" + t.id })),
    });
    input.weeklyMeetings = [
      ["theory", "Sat", "t1", "t2"],
      ["lab", "Sun", "lab-t1", "lab-t2"],
    ].map(([courseId, day, first, second]) => ({
      id: courseId,
      courseId,
      teacherAssignmentId: first,
      secondTeacherAssignmentId: second,
      day,
      firstPeriod: 1,
      periodCount: 1,
      labGroup: null,
      room: "Room 1",
    })) as unknown as SemesterData["weeklyMeetings"];
    const names = [...named(input).keys()];
    expect(names).toContain("MTE 2205 AK, B. Sultana");
    expect(names).toContain("Lab: MTE 2206");
  });

  it("keep their id when they move, and only then change their hash", () => {
    const id = eventId("semester", "test:ct");
    expect(id).toMatch(/^[a-f\d]{40}$/);
    const hash = (input: SemesterData) =>
      calendarEvents(input, "first").get(id)?.extendedProperties.private.hash;
    expect(hash(data())).toBe(hash(data()));
    expect(hash(data([{ ...test, confirmedDate: "2026-12-20" }]))).not.toBe(
      hash(data()),
    );
  });
});
