// @vitest-environment jsdom
import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { utcMilliseconds } from "@/lib/schedule/dates";
import { upcomingTests } from "@/lib/schedule/today";
import type { SemesterData } from "@/lib/schedule/types";
import CourseTest from "./course-test";

afterEach(cleanup);

const data: SemesterData = {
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
    finalsPublishedAt: null,
    version: 1,
  },
  courses: [
    {
      id: "signals",
      code: "EEE 2297",
      title: "Signals and Linear Systems",
      type: "theory",
      teachers: [{ id: "t1", courseId: "signals", teacherName: "A. Karim" }],
      chapters: [],
    },
  ],
  weeklyMeetings: [],
  calendarChanges: [],
  classTests: [
    {
      id: "ct",
      courseId: "signals",
      teacherAssignmentId: "t1",
      slotNumber: 1,
      plannedWeek: 1,
      confirmedDate: "2026-12-28",
      periodStart: null,
      periodCount: null,
      customStartTime: "09:40",
      customEndTime: "10:10",
      room: "Room 301",
      topics: null,
      topicKeys: ["a", "b"],
      state: "confirmed",
      cancellationNotice: null,
      version: 1,
    },
  ],
  finalExams: [],
  results: [],
};
const show = (date: string, time: string, topics = true, semester = data) => {
  const now = utcMilliseconds(date, time);
  render(
    <CourseTest
      data={semester}
      courseSlides={courseSlides}
      upcoming={upcomingTests(semester, now)[0]}
      topics={
        topics
          ? [
              { key: "a", text: "Convolution" },
              { key: "b", text: "Linearity." },
            ]
          : []
      }
      study={new Map([["a", "Learned"]])}
      href="/course?a=1"
      today={date}
      now={now}
    />,
  );
};

it("says when the class test is and which topics are ready", () => {
  show("2026-12-27", "12:00");
  expect(screen.getByRole("heading").textContent).toBe(
    "Class test tomorrow at 9:40 AM",
  );
  expect(screen.getByText("Room 301")).toBeTruthy();
  expect(screen.getByText("A. Karim")).toBeTruthy();
  expect(screen.getByText("1 of 2 topics ready")).toBeTruthy();
  const topics = within(
    screen.getByRole("list", { name: "Topics of this test", hidden: true }),
  ).getAllByRole("link", { hidden: true });
  expect(topics.map((link) => link.textContent)).toEqual([
    "Convolution, ready",
    "Linearity",
  ]);
  expect(topics[1].getAttribute("href")).toBe("/course?a=1&topic=b");
  expect(
    screen.getByRole("link", { name: "View in Calendar" }).getAttribute("href"),
  ).toContain("week=2026-12-28");
});

it("says that it runs now, and that nobody added its topics", () => {
  show("2026-12-28", "10:00", false);
  expect(screen.getByRole("heading").textContent).toBe(
    "Class test now, since 9:40 AM",
  );
  expect(screen.getByText(/topics have not been added yet/)).toBeTruthy();
});

function withSlides(slideIds: string[]) {
  const semester = structuredClone(data);
  semester.classTests[0].slideIds = slideIds;
  return semester;
}

const courseSlides = [
  {
    teacherAssignmentId: "t2",
    id: "other",
    title: "Another teacher",
    topicKeys: ["a"],
    driveUrl: "https://drive.google.com/file/d/323456789012345/view",
  },
  {
    teacherAssignmentId: "t1",
    id: "one",
    title: "Lecture 1",
    topicKeys: ["a", "b"],
    driveUrl: "https://drive.google.com/file/d/123456789012345/view",
  },
  {
    teacherAssignmentId: "t1",
    id: "two",
    title: "Lecture 2",
    topicKeys: [],
    driveUrl: "https://drive.google.com/file/d/223456789012345/view",
  },
];

it("links only the assigned slides even when another file covers the topics", () => {
  show("2026-12-27", "12:00", true, withSlides(["two"]));
  expect(screen.getByText("Slides to study")).toBeTruthy();
  expect(
    screen.getByRole("link", { name: "Lecture 2" }).getAttribute("href"),
  ).toContain("223456789012345/preview");
  expect(screen.queryByText("Lecture 1")).toBeNull();
});

it("suggests a matching slide once when only topics were assigned", () => {
  show("2026-12-27", "12:00", true, withSlides([]));
  expect(screen.getByText("Related slides")).toBeTruthy();
  expect(screen.getByRole("link", { name: "Lecture 1" })).toBeTruthy();
  expect(screen.queryByText("Lecture 2")).toBeNull();
  expect(screen.queryByText("Another teacher")).toBeNull();
});

it("keeps the count when a selected slide is missing and no topics are listed", () => {
  show("2026-12-27", "12:00", false, withSlides(["two", "missing"]));
  expect(screen.getByText(/2 slides to study/)).toBeTruthy();
  expect(screen.getByRole("link", { name: "Lecture 2" })).toBeTruthy();
});
