// @vitest-environment jsdom
import { cleanup, render, screen, within } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, beforeAll, beforeEach, expect, it, vi } from "vitest";
import curriculum from "@/data/curriculum.json";
import { lessonsOf, STEPS, type Step } from "@/lib/lessons/lessons";
import { splitSyllabus } from "@/lib/schedule/syllabus";
import { LearnFrom, lessonCounts, Lessons } from "./lessons";
import Options from "./options";
import PickTopics from "./pick-topics";

const push = vi.hoisted(() => vi.fn());
vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));
beforeAll(() => {
  Element.prototype.hasPointerCapture ??= () => false;
  Element.prototype.scrollIntoView ??= () => {};
});
beforeEach(() => push.mockClear());
afterEach(cleanup);

const button = (name: string | RegExp) => screen.getByRole("button", { name });
const topics = [
  { id: "a-0", name: "Convolution", count: 4 },
  { id: "b-0", name: "Fourier series", count: 1 },
  { id: "other", name: "Other questions", count: 2 },
];

it("practises the topics that were ticked, in the order of the course", async () => {
  const user = userEvent.setup();
  render(<PickTopics course="EEE 2297" topics={topics} />);
  await user.click(button("Choose topics"));
  expect(button("Practise them")).toHaveProperty("disabled", true);
  await user.click(screen.getByRole("checkbox", { name: /Other questions/ }));
  await user.click(screen.getByRole("checkbox", { name: /Convolution \(4\)/ }));
  await user.click(button("Practise 6 questions"));
  const query = new URL(push.mock.calls[0][0], "http://x").searchParams;
  expect(query.get("course")).toBe("EEE 2297");
  expect(query.get("topic")).toBe("a-0,other");
  expect(query.get("read")).toBeNull();
});

it("begins with the topics on the page, and forgets what was not used", async () => {
  const user = userEvent.setup();
  render(
    <Options pick={{ course: "EEE 2297", topics, chosen: ["b-0"] }}>
      <a href="#all">All</a>
    </Options>,
  );
  const change = async () => {
    await user.click(button("Options"));
    await user.click(button("Change topics"));
  };
  await change();
  await user.click(screen.getByRole("checkbox", { name: /Convolution/ }));
  expect(button("Practise 5 questions")).toBeTruthy();
  await user.keyboard("{Escape}");
  await vi.waitFor(() =>
    expect(document.activeElement).toBe(button("Options")),
  );
  await change();
  expect(button("Practise 1 question")).toBeTruthy();
  await user.click(button("Read them all"));
  const query = new URL(push.mock.calls[0][0], "http://x").searchParams;
  expect(query.get("topic")).toBe("b-0");
  expect(query.get("read")).toBe("1");
});

it("keeps how to go through questions behind one button, which says what is left out", async () => {
  const user = userEvent.setup();
  render(
    <Options only="Quick only">
      <a href="#written">Written 6</a>
    </Options>,
  );
  expect(screen.queryByRole("link")).toBeNull();
  await user.click(button("Quick only"));
  // Papers and saved questions have no topics to change.
  expect(screen.queryByRole("button", { name: "Change topics" })).toBeNull();
  await user.click(screen.getByRole("link", { name: "Written 6" }));
  expect(screen.queryByRole("link")).toBeNull();
});

const course = { code: "EEE 2287", type: "theory" as const, level: "2-2" };
const chapters = splitSyllabus(
  curriculum.find(({ code }) => code === course.code)!.syllabus,
);
const [first, second] = lessonsOf(course.code);

it("lists each lesson of a course once, with how far it is", () => {
  const steps = new Map<string, Step[]>([
    [first.id, [...STEPS]],
    [second.id, ["watch"]],
  ]);
  render(<Lessons course={course} chapters={chapters} steps={steps} />);
  const links = screen.getAllByRole("link");
  expect(links).toHaveLength(lessonsOf(course.code).length);
  for (const link of links)
    expect(link.querySelector(".lucide-play")).toBeTruthy();
  const row = (title: string) =>
    links.find(({ textContent }) => textContent?.includes(title))!;
  expect(within(row(first.title)).getByText("Done")).toBeTruthy();
  expect(within(row(second.title)).getByText("1 of 3 steps")).toBeTruthy();
  const query = new URL(row(first.title).getAttribute("href")!, "http://x");
  expect(query.pathname).toBe("/dashboard/theories");
  expect(Object.fromEntries(query.searchParams)).toEqual({
    course: course.code,
    level: course.level,
    lesson: first.id,
  });
});

it("says so when a course has no lessons", () => {
  render(
    <Lessons
      course={{ ...course, code: "HUM 1101" }}
      chapters={[]}
      steps={new Map()}
    />,
  );
  expect(screen.getByText("This course has no lessons yet.")).toBeTruthy();
});

it("offers the lessons about the topics that are practised", () => {
  const counts = lessonCounts(course.code, chapters);
  const keys = chapters.flatMap(({ topics }) => topics.map(({ key }) => key));
  const taught = keys.find((key) => counts.get(key) === 1)!;
  const { container, rerender } = render(
    <LearnFrom course={course} chapters={chapters} keys={[taught]} />,
  );
  expect(screen.getByText("Lesson on this topic")).toBeTruthy();
  expect(screen.getAllByRole("link")).toHaveLength(1);
  rerender(<LearnFrom course={course} chapters={chapters} keys={keys} />);
  expect(screen.getAllByRole("link")).toHaveLength(3);
  rerender(<LearnFrom course={course} chapters={chapters} keys={["other"]} />);
  expect(container.childNodes).toHaveLength(0);
});
