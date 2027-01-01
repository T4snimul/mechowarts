// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, expect, it, vi } from "vitest";
import LeaguesPage from "./page";

type Props = { roll: string; views: ReactNode };
vi.mock("@/lib/student-session", () => ({ requireStudent: vi.fn() }));
vi.mock("@/lib/schedule/access", () => ({
  getScheduleAccess: async () => ({
    studentId: "student:2408002",
    ownSeries: "24",
  }),
}));
vi.mock("./tables", () => ({
  SeriesLeague: ({ roll, views }: Props) => (
    <>
      {views}
      <p>Series of {roll}</p>
    </>
  ),
  DepartmentLeague: ({ roll, views }: Props) => (
    <>
      {views}
      <p>Everyone and {roll}</p>
    </>
  ),
}));
afterEach(cleanup);

it.each([
  [undefined, "24 Series", "Series of 2408002"],
  ["department", "Department", "Everyone and 2408002"],
  // Another series can't be asked for.
  ["23", "24 Series", "Series of 2408002"],
])("opens the league for %s", async (view, open, table) => {
  render(await LeaguesPage({ searchParams: Promise.resolve({ view }) }));
  expect(screen.getByRole("link", { current: "page" }).textContent).toBe(open);
  expect(screen.getByText(table)).toBeTruthy();
});
