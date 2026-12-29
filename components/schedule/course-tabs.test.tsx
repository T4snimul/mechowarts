// @vitest-environment jsdom
import type { ComponentProps } from "react";
import { cleanup, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import CourseTabs from "./course-tabs";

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
    onNavigate: (event: { preventDefault: () => void }) => void;
  }) => (
    <a
      {...props}
      data-prefetch={prefetch}
      onClick={(event) =>
        onNavigate({ preventDefault: () => event.preventDefault() })
      }
    />
  ),
}));
beforeEach(() => {
  window.history.replaceState(null, "", "/course?a=1");
});
afterEach(cleanup);

const show = (questions: string | false = "All questions") => (
  <CourseTabs
    href="/course?a=1"
    first="lessons"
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
  nav.nextElementSibling!.getBoundingClientRect = () =>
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
