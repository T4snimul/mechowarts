// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import PageLinks, { shownPages } from "./page-links";

afterEach(cleanup);

it("shows the ends and the pages beside the open one", () => {
  expect(shownPages(1, 2)).toEqual([1, 2]);
  expect(shownPages(1, 9)).toEqual([1, 2, 0, 9]);
  expect(shownPages(4, 9)).toEqual([1, 2, 3, 4, 5, 0, 9]);
  expect(shownPages(5, 9)).toEqual([1, 0, 4, 5, 6, 0, 9]);
  expect(shownPages(9, 9)).toEqual([1, 0, 8, 9]);
});

it("links to the other pages, and to none before the first", () => {
  const href = (page: number) => "/list?read=" + page;
  const { rerender } = render(
    <PageLinks label="Pages of questions" page={1} pages={3} href={href} />,
  );
  screen.getByRole("navigation", { name: "Pages of questions" });
  screen.getByText("Page 1 of 3");
  const link = (name: string) => screen.getByRole("link", { name });
  expect(link("Previous page").getAttribute("aria-disabled")).toBe("true");
  expect(link("Page 1").getAttribute("aria-current")).toBe("page");
  expect(link("Page 3").getAttribute("href")).toBe("/list?read=3");
  expect(link("Next page").getAttribute("href")).toBe("/list?read=2");
  rerender(
    <PageLinks label="Pages of questions" page={1} pages={1} href={href} />,
  );
  expect(screen.queryByRole("navigation")).toBeNull();
});
