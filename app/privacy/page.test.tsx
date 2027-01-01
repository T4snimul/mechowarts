// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import PrivacyPage from "./page";
import sitemap from "@/app/sitemap";
import { config } from "@/proxy";

vi.mock("@clerk/nextjs/server", () => ({ clerkMiddleware: () => () => {} }));

afterEach(cleanup);

it("says who to write to, and links Google's policy", () => {
  render(<PrivacyPage />);
  expect(
    screen.getByRole("heading", { level: 1, name: "Who can see what" }),
  ).toBeVisible();
  expect(
    screen.getByRole("link", { name: "mechowarts@gmail.com" }),
  ).toHaveAttribute("href", "mailto:mechowarts@gmail.com");
  expect(
    screen.getByRole("link", { name: /User Data Policy/ }),
  ).toHaveAttribute(
    "href",
    "https://developers.google.com/terms/api-services-user-data-policy",
  );
});

it("can be found from the footer and by search engines", () => {
  render(<PrivacyPage />);
  expect(screen.getByRole("link", { name: "Privacy" })).toHaveAttribute(
    "href",
    "/privacy",
  );
  expect(sitemap().map(({ url }) => new URL(url).pathname)).toContain(
    "/privacy",
  );
});

it("opens without going through the sign in", () => {
  const pages = new RegExp("^" + config.matcher[0] + "$");
  expect(pages.test("/privacy")).toBe(false);
  expect(pages.test("/cover")).toBe(false);
  expect(pages.test("/dashboard")).toBe(true);
  expect(pages.test("/privacy/other")).toBe(true);
});

it("says who sees what in a table, as the code decides it", () => {
  render(<PrivacyPage />);
  const cells = (name: RegExp) =>
    within(screen.getByRole("row", { name }))
      .getAllByRole("cell")
      .map((cell) => cell.lastElementChild?.textContent);
  expect(cells(/^Marks, grades and CGPA/)).toEqual(["No", "No", "No"]);
  // The administrator has no way around the rule of photosFor either.
  expect(cells(/^Google photo/)).toEqual(Array(3).fill("Your gender"));
  expect(cells(/^Photos in an album/)).toEqual(["Yes", "No", "Yes"]);
  // Every part that the list names is there to jump to.
  for (const link of within(
    screen.getByRole("navigation", { name: "On this page" }),
  ).getAllByRole("link"))
    expect(
      document.querySelector(link.getAttribute("href")!)?.textContent,
    ).toContain(link.textContent);
});
