import { expect, it, vi } from "vitest";
import { lessonsOf } from "@/lib/lessons/lessons";
import { lessonShelves } from "@/lib/lessons/study-plan";
import type { CourseQuestions } from "@/lib/questions/practice";
import { courseEntries } from "./course-entries";
import { findEntries } from "./course-found";

vi.mock("server-only", () => ({}));

const course = "EEE 2287";
const chapters = [
  { title: "Machines", topics: [{ key: "slip", text: "Slip of a motor." }] },
];
const row = { kind: "written", right: null, triedAt: null };
const all = courseEntries({
  course,
  href: "/course?a=1",
  shelves: lessonShelves(course, [], new Map()),
  questions: {
    topics: [{ ...chapters[0].topics[0], chapter: "Machines" }],
    chapters,
    rows: [
      {
        ...row,
        id: "1",
        topicKey: "slip",
        papers: [{ exam: "final", year: 2023, part: "1" }],
      },
      { ...row, id: "2", topicKey: "slip", papers: [] },
    ],
  } as unknown as CourseQuestions,
  slides: [
    {
      id: "s1",
      courseId: "c",
      teacherAssignmentId: "t1",
      title: "Lecture 4",
      driveUrl: "https://drive.google.com/file/d/1QEgOgQwAcAjjdEn4H33/view",
      topicKeys: ["slip", "gone"],
      taughtTopicKeys: [],
      taughtWithoutTopics: false,
      sortOrder: 0,
      version: 1,
    },
  ],
  books: [{ title: "Electric Machinery", author: "Fitzgerald", url: null }],
  notes: [
    {
      id: "n1",
      title: "Solved examples",
      topics: ["Slip of a motor"],
      mine: false,
      owner: { roll: "2308007", name: "Nadia Islam", image: null },
    },
  ],
  teachers: [{ id: "t1", teacherName: "Dr. Rahman" }],
  submissions: [
    {
      id: "one",
      kind: "assignment",
      title: "Motor sizing",
      details: "On paper",
      dueDate: "2027-01-05",
      dueTime: "17:00",
      files: [{ name: "Task.pdf" }],
    },
  ],
  chapters,
  now: Date.parse("2027-01-04T12:00:00+06:00"),
});
const find = (text: string) => findEntries(all, text)!;

it("has what is in every tab", () => {
  expect(all.filter(({ tab }) => tab === "lessons")).toHaveLength(
    lessonsOf(course).length,
  );
  expect(new Set(all.map(({ tab }) => tab)).size).toBe(5);
});

it("finds a topic with its questions and slides", () => {
  const found = find("slip of a motor").filter(({ tab }) => tab !== "lessons");
  expect(found.map(({ tab, title }) => [tab, title])).toEqual([
    ["questions", "Slip of a motor"],
    ["syllabus", "Slip of a motor"],
    ["materials", "Lecture 4"],
    ["materials", "Solved examples"],
  ]);
  expect(found[0].detail).toBe("2 questions · Machines");
  expect(found[1]).toHaveProperty("stay", "/course?a=1&topic=slip");
  expect(found[2].detail).toBe("Slides · Dr. Rahman · Slip of a motor");
  expect(found[2]).toHaveProperty(
    "url",
    "https://drive.google.com/file/d/1QEgOgQwAcAjjdEn4H33/preview",
  );
});

it("finds a note by who wrote it, and opens it in the course", () => {
  expect(find("nadia")).toMatchObject([
    {
      title: "Solved examples",
      detail: "Notes · Nadia Islam · Slip of a motor",
      href: "/course?a=1&note=n1",
    },
  ]);
});

it("finds a paper by its year, a book by its author and work by its PDF", () => {
  expect(find("final 2023")).toMatchObject([
    { title: "Semester final 2023", detail: "1 question" },
  ]);
  // Without a link of its own, it leads to the books.
  expect(find("fitzgerald")).toMatchObject([
    {
      title: "Electric Machinery",
      stay: "/course?a=1&tab=materials&part=book",
    },
  ]);
  const [work] = find("task.pdf");
  expect(work).toHaveProperty("stay", "/course?a=1&submission=one");
  expect(work.detail).toMatch(/^Assignment · Due .*5:00 PM$/);
});
