// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import MemoriesPage from "./page";

const state = vi.hoisted(() => ({ isAdmin: false, editing: false }));
vi.mock("server-only", () => ({}));
vi.mock("next/headers", () => ({
  cookies: async () => ({
    get: () => (state.editing ? { value: "1" } : undefined),
  }),
}));
vi.mock("@/lib/student-session", () => ({ requireStudent: vi.fn() }));
vi.mock("@/lib/student-directory", () => ({
  studentDirectory: async () => ({ people: [] }),
}));
vi.mock("@/lib/schedule/access", () => ({
  getScheduleAccess: async () => ({
    studentId: "student:2408001",
    ownSeries: "24",
    // A representative of another series doesn't see its album either.
    editableSeries: ["23"],
    configuredSeriesCodes: ["22", "23", "24"],
    isAdmin: state.isAdmin,
  }),
  canEditSeries: () => false,
}));
vi.mock("@/db", () => ({
  getScheduleDb: () => ({
    select: () => ({
      from: () => ({ where: () => ({ orderBy: async () => [] }) }),
    }),
  }),
}));
vi.mock("./album", () => ({
  default: ({ code }: { code: string }) => <h1>{code} Series</h1>,
}));
afterEach(cleanup);

/** The open album, and the other ones that can be chosen. */
async function open(series?: string) {
  const searchParams = Promise.resolve({ series });
  render(await MemoriesPage({ searchParams }));
  const seen = [
    screen.getByRole("heading").textContent,
    screen.queryAllByRole("link").map((link) => link.textContent),
  ];
  cleanup();
  return seen;
}
const all = ["24 Series", "23 Series", "22 Series"];

it("has only the album of one's own series, whatever the address says", async () => {
  expect(await open()).toEqual(["24 Series", []]);
  expect(await open("23")).toEqual(["24 Series", []]);
});

it("opens the others to the administrator only while editing is on", async () => {
  state.isAdmin = true;
  expect(await open("23")).toEqual(["24 Series", []]);
  state.editing = true;
  expect(await open()).toEqual(["24 Series", all]);
  expect(await open("23")).toEqual(["23 Series", all]);
});
