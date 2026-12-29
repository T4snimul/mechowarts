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
          { id: "t1", courseId: "theory", teacherName: "A. Karim" },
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
    const event = named(data()).get("MTE 2205 class test")!;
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
    expect(named(data()).get("MTE 2205 semester exam")).toMatchObject({
      start: { dateTime: "2027-04-02T09:00:00+06:00" },
      end: { dateTime: "2027-04-02T12:00:00+06:00" },
      location: "",
    });
  });

  it("take the whole day for a test without a time", () => {
    const later = { ...test, customStartTime: null, customEndTime: null };
    expect(named(data([later])).get("MTE 2205 class test")).toMatchObject({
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
      named(data([{ ...test, state: "cancelled" }])).has("MTE 2205 class test"),
    ).toBe(false);
    const hidden = data();
    hidden.semester.testsPublishedAt = null;
    hidden.semester.finalsPublishedAt = null;
    expect([...named(hidden).keys()]).toEqual(["Viva"]);
    hidden.semester.routinePublishedAt = null;
    expect(calendarEvents(hidden, "first").size).toBe(0);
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
