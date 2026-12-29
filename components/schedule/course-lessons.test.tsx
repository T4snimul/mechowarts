// @vitest-environment jsdom
import { cleanup, render, screen, within } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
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
const openAll = () =>
  userEvent.click(screen.getByRole("button", { name: "Open all" }));
const card = (title: string) =>
  within(
    screen
      .getByRole("heading", { level: 3, name: title })
      .closest<HTMLElement>("li")!,
  );

it("opens only the chapter of the next lesson", () => {
  const shelves = lessonShelves(code, chapters, new Map());
  const at = shelves.findIndex(({ lessons }) =>
    lessons.some(({ id }) => id === second.id),
  );
  show(code, new Map<string, Step[]>([[second.id, ["watch"]]]));
  expect(
    screen
      .getAllByRole("button", { name: /of \d+ done$/ })
      .map((button) => button.getAttribute("aria-expanded")),
  ).toEqual(shelves.map((_, i) => String(i === at)));
  expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(
    shelves[at].lessons.length,
  );
});

it("shows each lesson with its picture, how far it is and its topics", async () => {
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
  await openAll();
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

it("names each topic once, and marks only those that are learned", async () => {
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
  await openAll();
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

it("shows the lessons of the class test first, and the others one press away", async () => {
  const user = userEvent.setup();
  render(
    <CourseLessons
      course={code}
      shelves={lessonShelves(code, chapters, new Map())}
      href="/course?a=1"
      forTest={[second.id, third.id]}
    />,
  );
  const titles = () =>
    screen
      .getAllByRole("heading", { level: 3 })
      .map(({ textContent }) => textContent);
  expect(titles().toSorted()).toEqual([second.title, third.title].toSorted());
  await user.click(screen.getByRole("button", { name: /^All lessons/ }));
  await openAll();
  expect(titles()).toHaveLength(lessonsOf(code).length);
});

it("finds lessons by title and topic, also outside the class test", async () => {
  const user = userEvent.setup();
  render(
    <CourseLessons
      course={code}
      shelves={lessonShelves(code, chapters, new Map())}
      href="/course?a=1"
      forTest={[second.id]}
    />,
  );
  const box = screen.getByRole("searchbox", { name: "Search lessons" });
  await user.type(box, third.title.toUpperCase());
  expect(card(third.title)).toBeTruthy();
  expect(screen.getByRole("status").textContent).toMatch(
    /^\d+ lessons? found$/,
  );

  const topic = lessonShelves(code, chapters, new Map())[0].lessons[0];
  await user.clear(box);
  await user.type(box, topic.topics[0].text.replace(/[[{]/g, "$&$&"));
  expect(card(topic.title)).toBeTruthy();

  await user.clear(box);
  await user.type(box, "zzz");
  expect(screen.getByRole("status").textContent).toBe(
    "No lesson matches “zzz”.",
  );
  expect(screen.queryAllByRole("heading", { level: 3 })).toHaveLength(0);
  await user.clear(box);
  expect(card(second.title)).toBeTruthy();
});
