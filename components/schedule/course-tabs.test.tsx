// @vitest-environment jsdom
import type { ComponentProps } from "react";
import { cleanup, render, screen, within } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import type { CourseEntry } from "./course-found";
import CourseTabs from "./course-tabs";

vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams(window.location.search),
}));
vi.mock("next/link", () => ({
  default: ({
    onNavigate,
    onClick,
    prefetch,
    ...props
  }: ComponentProps<"a"> & {
    prefetch: boolean;
    onNavigate?: (event: { preventDefault: () => void }) => void;
  }) => (
    <a
      {...props}
      data-prefetch={prefetch}
      onClick={(event) => {
        onClick?.(event);
        onNavigate?.({ preventDefault: () => event.preventDefault() });
      }}
    />
  ),
}));
beforeEach(() => {
  window.history.replaceState(null, "", "/course?a=1");
});
afterEach(cleanup);

const entries: CourseEntry[] = [
  {
    tab: "lessons",
    title: "Roots of unity",
    detail: "8 min · Complex numbers",
    words: "Complex Variable",
    href: "/course?a=1&lesson=roots",
  },
  {
    tab: "lessons",
    title: "Complex numbers",
    detail: "12 min",
    href: "/course?a=1&lesson=numbers",
  },
  {
    tab: "materials",
    title: "Complex-number basics",
    detail: "Slides",
    url: "https://drive.google.com/file/d/1/preview",
  },
  {
    tab: "submissions",
    title: "First assignment",
    detail: "Assignment · Due tomorrow",
    words: "complex.pdf",
    stay: "/course?a=1&submission=s1",
  },
  {
    tab: "syllabus",
    title: "Complex numbers",
    detail: "Complex Variable",
    stay: "/course?a=1&topic=angle",
  },
];
const show = (questions: string | false = "All questions") => (
  <CourseTabs
    href="/course?a=1"
    first="lessons"
    entries={entries}
    bank={questions ? "MATH 1" : undefined}
    lessons="All lessons"
    questions={questions}
    materials="All slides"
    submissions="All submissions"
    syllabus="All topics"
  />
);
const at = (query: string) => {
  window.history.replaceState(null, "", "/course?a=1" + query);
  render(show());
  const [open, ...others] = screen.getAllByRole("region");
  expect(others).toEqual([]);
  const name = open.getAttribute("aria-label");
  expect(screen.getByRole("link", { current: "page" }).textContent).toBe(name);
  cleanup();
  return name;
};

it("opens the tab of the address, else the one that has the most to offer", () => {
  expect(at("")).toBe("Lessons");
  expect(at("&tab=questions")).toBe("Questions");
  expect(at("&tab=materials")).toBe("Materials");
  expect(at("&tab=submissions")).toBe("Submissions");
  expect(at("&tab=syllabus")).toBe("Syllabus");
  expect(at("&tab=toString")).toBe("Lessons");
});

it("has no tab for a part with nothing in it", () => {
  window.history.replaceState(null, "", "/course?a=1&tab=questions");
  render(show(false));
  expect(screen.queryByRole("link", { name: "Questions" })).toBeNull();
  expect(screen.getByRole("region", { name: "Lessons" })).toBeTruthy();
});

it("opens the tab that has the topic or the slide of a link", () => {
  expect(at("&topic=angle")).toBe("Syllabus");
  expect(at("&slide=s1")).toBe("Materials");
  expect(at("&submission=s1")).toBe("Submissions");
  // The student chose another one since.
  expect(at("&slide=s1&tab=syllabus")).toBe("Syllabus");
});

it("has an address for each tab, and changes without loading the page", async () => {
  const user = userEvent.setup();
  const { rerender } = render(show());
  const materials = screen.getByRole("link", { name: "Materials" });
  expect(materials.getAttribute("href")).toBe("/course?a=1&tab=materials");
  await user.click(materials);
  expect(window.location.search).toBe("?a=1&tab=materials");
  rerender(show());
  expect(screen.getByRole("region", { name: "Materials" })).toBeTruthy();
  expect(screen.queryByRole("region", { name: "Lessons" })).toBeNull();
});

it("starts a tab at its top, and goes back to the place in the other one", () => {
  const inPage = () => <main>{show()}</main>;
  const { container, rerender } = render(inPage());
  const go = (query: string) => {
    window.history.replaceState(null, "", "/course?a=1" + query);
    rerender(inPage());
  };
  const page = container.querySelector("main")!;
  const scrollTo = (top: number) => {
    page.scrollTop = top;
    page.dispatchEvent(new Event("scroll"));
  };
  const nav = container.querySelector("nav")!;
  nav.getBoundingClientRect = () => ({ bottom: 140 }) as DOMRect;
  // The bar sticks to the top once 260 px of the page have gone by.
  nav.parentElement!.nextElementSibling!.getBoundingClientRect = () =>
    ({ top: 400 - page.scrollTop }) as DOMRect;

  // The top of the page is still in view, so nothing moves.
  scrollTo(100);
  go("&tab=materials");
  expect(page.scrollTop).toBe(100);
  go("&tab=lessons");
  scrollTo(1500);
  // A topic brings itself into view.
  go("&topic=angle");
  expect(page.scrollTop).toBe(1500);
  scrollTo(900);
  go("&tab=materials");
  expect(page.scrollTop).toBe(260);
  go("&tab=lessons");
  expect(page.scrollTop).toBe(1500);
});

const box = () => screen.getByRole("searchbox", { name: "Search this course" });
const status = () => screen.getByRole("status").textContent;

it("searches all the tabs at once, with what is named so first", async () => {
  const user = userEvent.setup();
  render(show());
  await user.type(box(), "COMPLEX number");
  expect(status()).toBe("4 found in this course");
  expect(
    screen
      .getAllByRole("heading", { level: 2 })
      .map(({ textContent }) => textContent),
  ).toEqual(["Lessons2", "Materials1", "Syllabus1"]);
  expect(screen.queryByText("All lessons")!.closest("section")!.hidden).toBe(
    true,
  );
  expect(screen.queryByRole("link", { current: "page" })).toBeNull();
  expect(
    within(screen.getByRole("region", { name: "Lessons" }))
      .getAllByRole("link")
      .map((link) => link.getAttribute("href")),
  ).toEqual(["/course?a=1&lesson=numbers", "/course?a=1&lesson=roots"]);
  expect(
    screen
      .getByRole("link", { name: /^Complex-number basics/ })
      .getAttribute("target"),
  ).toBe("_blank");
  expect(
    screen
      .getByRole("link", { name: /^Search inside the questions/ })
      .getAttribute("href"),
  ).toBe("/dashboard/questions?course=MATH+1&q=COMPLEX+number");

  await user.clear(box());
  await user.type(box(), "zzz");
  expect(status()).toBe("Nothing in this course matches “zzz”.");
  await user.clear(box());
  expect(screen.getByRole("region", { name: "Lessons" }).textContent).toBe(
    "All lessons",
  );
});

it("leaves the search for what was opened, or for any tab", async () => {
  const user = userEvent.setup();
  const { rerender } = render(show());
  await user.type(box(), "complex.pdf");
  await user.click(screen.getByRole("link", { name: /^First assignment/ }));
  rerender(show());
  expect(box()).toHaveProperty("value", "");
  expect(screen.getByRole("region").textContent).toBe("All submissions");

  // Also the tab that was open before, whose address is the same.
  await user.click(screen.getByRole("link", { name: "Submissions" }));
  rerender(show());
  await user.type(box(), "roots");
  await user.click(screen.getByRole("link", { name: "Submissions" }));
  rerender(show());
  expect(screen.getByRole("region").textContent).toBe("All submissions");
});

it("goes back to the place in the tab when the search is cleared", async () => {
  const user = userEvent.setup();
  const { container } = render(<main>{show()}</main>);
  const page = container.querySelector("main")!;
  page.scrollTop = 700;
  page.dispatchEvent(new Event("scroll"));
  await user.type(box(), "roots");
  page.scrollTop = 0;
  page.dispatchEvent(new Event("scroll"));
  await user.clear(box());
  expect(page.scrollTop).toBe(700);
});
