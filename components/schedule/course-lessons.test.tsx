// @vitest-environment jsdom
import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import curriculum from "@/data/curriculum.json";
import { lessons, lessonsOf, STEPS, type Step } from "@/lib/lessons/lessons";
import { lessonShelves, studyPlan } from "@/lib/lessons/study-plan";
import { splitSyllabus } from "@/lib/schedule/syllabus";
import type { TopicStudy } from "@/lib/schedule/topics";
import LessonPicture from "@/components/lessons/lesson-picture";
import CourseLessons from "./course-lessons";

afterEach(cleanup);

const code = "EEE 2287";
const chapters = splitSyllabus(
  curriculum.find((course) => course.code === code)!.syllabus,
);
const [first, second, third] = lessonsOf(code);
const show = (
  course: string,
  steps = new Map<string, Step[]>(),
  study?: TopicStudy,
) =>
  render(
    <CourseLessons
      course={course}
      shelves={lessonShelves(course, course === code ? chapters : [], steps)}
      next={
        studyPlan(course, course === code ? chapters : [], [], steps, study)
          .next
      }
      href="/course?a=1"
      study={study}
    >
      <p>To go over again</p>
    </CourseLessons>,
  );
const card = (title: string) =>
  within(
    screen
      .getByRole("heading", { level: 3, name: title })
      .closest<HTMLElement>("li")!,
  );

it("shows each lesson with its picture, how far it is and its topics", () => {
  const known = lessonShelves(code, chapters, new Map())[0].lessons[0]
    .topics[0];
  const { container } = show(
    code,
    new Map<string, Step[]>([
      [first.id, [...STEPS]],
      [second.id, ["watch"]],
    ]),
    new Map([[known.key!, "Learned" as const]]),
  );
  expect(
    container.querySelectorAll("li svg[viewBox='0 -14 680 434']").length,
  ).toBe(lessonsOf(code).length);
  expect(card(first.title).getByText(/^Done/)).toBeTruthy();
  expect(
    card(second.title).getByText(/^Next · 1 of 3 steps done/),
  ).toBeTruthy();
  expect(card(third.title).getByText(/^\d+ min/)).toBeTruthy();

  const topic = card(first.title).getByRole("link", {
    name: known.text + ", learned",
  });
  expect(topic.getAttribute("href")).toBe("/course?a=1&topic=" + known.key);
  expect(
    card(third.title)
      .getByRole("link", { name: third.title })
      .getAttribute("href"),
  ).toBe("/course?a=1&lesson=" + third.id);
  // The one button goes on with the lesson that was begun.
  expect(
    screen
      .getByRole("link", { name: "Continue the lesson" })
      .getAttribute("href"),
  ).toBe("/course?a=1&lesson=" + second.id);
  expect(screen.getByText("To go over again")).toBeTruthy();
});

it("names each topic once, and marks only those that are learned", () => {
  // The way it was typed for one series, with lines that break in a topic.
  const typed = splitSyllabus(
    "Transformer: Equivalent circuit, Single and three phase transformer,\n" +
      "short circuit & open circuit tests.\n" +
      "Induction Motor: Theory of operation, equivalent circuit, slip.",
  );
  const { container } = render(
    <CourseLessons
      course={code}
      shelves={lessonShelves(code, typed, new Map())}
      href="/course?a=1"
      study={new Map([[typed[0].topics[0].key, "Learned" as const]])}
    />,
  );
  for (const list of screen.getAllByRole("list", { name: "Topics" })) {
    const names = within(list)
      .getAllByRole("listitem")
      .map(({ textContent }) => textContent);
    expect(new Set(names).size, names.join()).toBe(names.length);
  }
  const marks = [...container.querySelectorAll("[aria-label=Topics] svg")];
  expect(marks.length).toBeGreaterThan(0);
  for (const mark of marks)
    expect(mark.closest("a")?.textContent).toBe("Equivalent circuit, learned");
  expect(container.querySelector("[aria-label=Topics] .border-dashed")).toBe(
    null,
  );
});

it("has no next lesson when all are done, and names the experiment of a lab", () => {
  const labs = lessonsOf("EEE 2288");
  show("EEE 2288", new Map(labs.map(({ id }) => [id, [...STEPS]])));
  expect(
    screen.queryByRole("link", { name: /the (next )?lesson$/ }),
  ).toBeNull();
  expect(screen.getByRole("heading", { level: 2 }).textContent).toBe(
    `Lessons${labs.length} of ${labs.length} done`,
  );
  const [lab] = labs;
  expect(card(lab.title).getByText(lab.topics[0])).toBeTruthy();
  expect(card(lab.title).getAllByRole("link")).toHaveLength(1);
});

it("says when a course has no lessons", () => {
  show("CHEM 1127");
  expect(screen.getByText(/has no lessons yet/)).toBeTruthy();
  expect(screen.queryByRole("list")).toBeNull();
});

it("has a picture for every lesson, without anything only shown in focus", () => {
  for (const lesson of lessons) {
    const { container } = render(<LessonPicture lesson={lesson} />);
    expect(
      container.querySelectorAll("path").length,
      lesson.id,
    ).toBeGreaterThan(0);
    expect(container.innerHTML, lesson.id).not.toContain("NaN");
    expect(container.querySelector(".lesson-current"), lesson.id).toBeNull();
    cleanup();
  }
});
