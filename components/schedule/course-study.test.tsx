// @vitest-environment jsdom
import {
  cleanup,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import type { StudyLesson, StudyPlan } from "@/lib/lessons/study-plan";
import { setTopicStudyAction } from "@/lib/schedule/actions";
import CourseStudy from "./course-study";

let address = "";
vi.mock("next/navigation", () => ({
  useRouter: () => ({ refresh: vi.fn() }),
  useSearchParams: () => new URLSearchParams(address),
}));
vi.mock("@/lib/schedule/actions", () => ({ setTopicStudyAction: vi.fn() }));
beforeEach(() => {
  address = "";
  vi.mocked(setTopicStudyAction).mockReset();
  vi.mocked(setTopicStudyAction).mockResolvedValue({ ok: true });
});
afterEach(cleanup);

const lesson = (id: string, more: Partial<StudyLesson> = {}): StudyLesson => ({
  id,
  title: "About " + id,
  minutes: 3,
  done: 0,
  steps: 3,
  ...more,
});
const sensors = lesson("sensors", { done: 3 });
const bridges = lesson("bridges", { done: 1 });
const plan: StudyPlan = {
  chapters: [
    {
      title: "Sensors",
      units: [
        {
          topics: [{ key: "angle", text: "Angular displacement" }],
          lessons: [sensors],
          slides: [{ id: "s", title: "Week 1", url: "https://drive.test/1" }],
        },
      ],
    },
    {
      title: "Bridges",
      units: [
        {
          topics: [
            { key: "wheat", text: "Wheatstone bridge" },
            { key: "error", text: "Bridge error" },
          ],
          lessons: [bridges, lesson("noise", { rare: "only finals ask it" })],
          slides: [],
        },
      ],
    },
  ],
  next: bridges,
};
const show = (props: Partial<Parameters<typeof CourseStudy>[0]> = {}) => (
  <CourseStudy plan={plan} href="/course?a=1" {...props} />
);
const chapter = (name: RegExp) => screen.getByRole("button", { name });
const isOpen = (name: RegExp) => chapter(name).getAttribute("aria-expanded");

it("opens the chapter of the next lesson, with what teaches each topic", async () => {
  const user = userEvent.setup();
  render(show({ tick: "course", study: new Map([["angle", "Learned"]]) }));
  expect(isOpen(/^Bridges/)).toBe("true");
  expect(isOpen(/^Sensors/)).toBe("false");
  expect(chapter(/^Sensors/).textContent).toContain("1 of 1 learned");

  const from = within(screen.getByRole("list", { name: "Learn them from" }));
  const [first, second] = from.getAllByRole("link");
  expect(first.getAttribute("href")).toBe("/course?a=1&lesson=bridges");
  expect(first.textContent).toContain("Next · Lesson, 1 of 3 steps done");
  expect(second.textContent).toContain("Lesson, 3 min · only finals ask it");

  await user.click(screen.getByRole("button", { name: "Open all" }));
  expect(isOpen(/^Sensors/)).toBe("true");
  expect(
    screen.getByRole("link", { name: /About sensors/ }).textContent,
  ).toContain("Lesson, done");
  const slide = screen.getByRole("link", { name: /Week 1/ });
  expect(slide.getAttribute("target")).toBe("_blank");
  await user.click(screen.getByRole("button", { name: "Close all" }));
  expect(screen.queryByRole("link", { name: /About bridges/ })).toBeNull();
});

it("ticks a topic at once, and takes it back when saving fails", async () => {
  const user = userEvent.setup();
  const { rerender } = render(show({ tick: "course", study: new Map() }));
  const mark = chapter(/^I know Wheatstone bridge/);
  const pressed = () => mark.getAttribute("aria-pressed");
  await user.click(mark);
  expect(pressed()).toBe("true");
  expect(chapter(/^Bridges/).textContent).toContain("1 of 2 learned");
  expect(setTopicStudyAction).toHaveBeenLastCalledWith({
    courseId: "course",
    topicKey: "wheat",
    status: "Learned",
  });
  // The page brings the same answer.
  rerender(show({ tick: "course", study: new Map([["wheat", "Learned"]]) }));
  expect(pressed()).toBe("true");

  vi.mocked(setTopicStudyAction).mockResolvedValueOnce({
    ok: false,
    error: "No.",
  });
  await user.click(mark);
  expect(setTopicStudyAction).toHaveBeenLastCalledWith(
    expect.objectContaining({ status: null }),
  );
  expect(pressed()).toBe("true");
  expect(screen.getByText("No.")).toBeTruthy();
});

it("starts at the topic of a link", async () => {
  address = "topic=angle";
  render(show({ tick: "course", study: new Map() }));
  expect(isOpen(/^Sensors/)).toBe("true");
  expect(isOpen(/^Bridges/)).toBe("false");
  await waitFor(() =>
    expect(document.activeElement).toBe(
      chapter(/^I know Angular displacement/),
    ),
  );
});

it("goes to the topic of a lesson on the same page", async () => {
  const props = { tick: "course", study: new Map() };
  const { rerender } = render(show(props));
  expect(isOpen(/^Sensors/)).toBe("false");
  address = "topic=angle";
  rerender(show(props));
  // What was open stays open.
  expect(isOpen(/^Sensors/)).toBe("true");
  expect(isOpen(/^Bridges/)).toBe("true");
  await waitFor(() =>
    expect(document.activeElement).toBe(
      chapter(/^I know Angular displacement/),
    ),
  );
});

it("only shows what was taught in a course of someone else", async () => {
  address = "topic=wheat";
  render(show({ taught: new Map([["wheat", "Taught"]]) }));
  expect(chapter(/^Bridges/).textContent).toContain("1 of 2 taught");
  expect(screen.queryByRole("button", { name: /^I know/ })).toBeNull();
  await waitFor(() =>
    expect(document.activeElement?.textContent).toBe(
      "Wheatstone bridge, taught",
    ),
  );
});
