// @vitest-environment jsdom
import type { ComponentProps } from "react";
import { cleanup, render, screen, within } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { topicId, type CourseQuestions } from "@/lib/questions/practice";
import { splitSyllabus } from "@/lib/schedule/syllabus";
import QuestionsOfCourse from "./course-questions";

vi.mock("server-only", () => ({}));
vi.mock("@/db", () => ({ getScheduleDb: vi.fn() }));
vi.mock("@/lib/schedule/access", () => ({}));
vi.mock("@/lib/student-directory", () => ({}));
vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams(window.location.search),
}));
vi.mock("next/link", () => ({
  default: ({
    onNavigate,
    prefetch,
    ...props
  }: ComponentProps<"a"> & {
    prefetch: boolean;
    onNavigate?: (event: { preventDefault: () => void }) => void;
  }) => (
    <a
      {...props}
      data-prefetch={prefetch}
      onClick={(event) =>
        onNavigate?.({ preventDefault: () => event.preventDefault() })
      }
    />
  ),
}));
const PAGE = "/dashboard/theories?course=X";
beforeEach(() => {
  window.history.replaceState(null, "", PAGE + "&tab=questions");
});
afterEach(cleanup);

const chapters = splitSyllabus(
  "Motors: slip, starting. Drives: braking, plugging.",
);
const topics = chapters.flatMap(({ title, topics }) =>
  topics.map(({ key, text }) => ({ key, text, chapter: title })),
);
const [slip, starting, braking] = topics.map(({ key }) => key);
type Row = CourseQuestions["rows"][number];
const row = (
  id: string,
  topicKey: string | null,
  papers: Row["papers"],
  tried?: { right: boolean; at: number },
): Row => ({
  id,
  kind: "written",
  topicKey,
  papers,
  right: tried?.right ?? null,
  triedAt: tried ? new Date(tried.at) : null,
  saved: null,
  savedAt: null,
});
const final = (year: number) => ({ year, exam: "final" as const, part: "1" });
const ct = (year: number) => ({ year, exam: "ct" as const, part: "CT 1" });
const rows = [
  row("a", slip, [final(2023), final(2022)]),
  row("b", starting, [ct(2023)]),
  row("c", braking, [final(2023)]),
  row("d", null, []),
];
const show = (list = rows) => (
  <QuestionsOfCourse
    course="X"
    href={PAGE}
    questions={{
      hasLockedQuestions: false,
      title: "X",
      course: { code: "X", type: "theory", level: "2-2" },
      chapters,
      topics,
      rows: list,
    }}
  />
);
const chapter = (name: RegExp) => screen.getByRole("button", { name });
const isOpen = (name: RegExp) =>
  chapter(name).getAttribute("aria-expanded") === "true";
const query = (link: HTMLElement) =>
  Object.fromEntries(
    new URL(link.getAttribute("href")!, "http://x").searchParams,
  );

it("folds each chapter of the syllabus into one line", async () => {
  const user = userEvent.setup();
  render(show());
  expect(isOpen(/Motors.*2 questions/)).toBe(true);
  expect(isOpen(/Drives.*1 question$/)).toBe(false);
  // What belongs to no topic comes last.
  expect(isOpen(/Everything else/)).toBe(false);
  expect(screen.queryByRole("link", { name: /Braking/ })).toBeNull();
  await user.click(chapter(/Drives/));
  expect(query(screen.getByRole("link", { name: /Braking/ }))).toEqual({
    course: "X",
    topic: topicId(braking),
    n: "1",
    from: "course",
  });
  await user.click(chapter(/Motors/));
  expect(screen.queryByRole("link", { name: /Slip/ })).toBeNull();
  await user.click(screen.getByRole("button", { name: "Open all" }));
  expect(isOpen(/Motors/) && isOpen(/Everything else/)).toBe(true);
});

it("opens at the chapter that was practised last", () => {
  render(
    show([
      { ...rows[0], right: true, triedAt: new Date(1000) },
      rows[1],
      { ...rows[2], right: false, triedAt: new Date(2000) },
    ]),
  );
  expect(isOpen(/Motors.*1 of 2 tried/)).toBe(false);
  expect(isOpen(/Drives.*1 of 1 tried/)).toBe(true);
  expect(screen.getByRole("link", { name: "Keep practising" })).toBeTruthy();
});

it("has the semester finals and the class tests apart, by year and together", async () => {
  const user = userEvent.setup();
  const { rerender } = render(show());
  await user.click(screen.getByRole("link", { name: "Semester finals" }));
  rerender(show());
  // The address keeps it, for the way back from a question.
  expect(new URLSearchParams(window.location.search).get("asked")).toBe(
    "final",
  );
  const finals = within(
    screen.getByRole("region", { name: "Semester finals" }),
  ).getAllByRole("link");
  expect(finals.map((link) => link.textContent)).toEqual([
    "All semester finals2 questions, topic by topic",
    "Semester final 20232 questions",
    "Semester final 20221 question",
  ]);
  expect(query(finals[0])).toMatchObject({ exam: "final", from: "course" });
  expect(query(finals[1])).toMatchObject({ paper: "final2023" });
  expect(screen.queryByRole("region", { name: "Topics" })).toBeNull();
  await user.click(screen.getByRole("link", { name: "Class tests" }));
  rerender(show());
  // One year needs no line for all of them.
  expect(
    within(screen.getByRole("region", { name: "Class tests" })).getAllByRole(
      "link",
    ),
  ).toHaveLength(1);
});

it("only offers the exams that asked something", () => {
  render(show([rows[0], rows[2]]));
  expect(screen.getByRole("link", { name: "Semester finals" })).toBeTruthy();
  expect(screen.queryByRole("link", { name: "Class tests" })).toBeNull();
});
