import { beforeEach, expect, it, vi } from "vitest";
import type { ScheduleAccess } from "./access";
import { ownCourses } from "./own-courses";
import { getSemesterOptions } from "./queries";

const sent = vi.hoisted(() => [] as { query: string; params: unknown[] }[]);
vi.mock("server-only", () => ({}));
vi.mock("./queries", () => ({ getSemesterOptions: vi.fn() }));
// Writes the real SQL.
vi.mock("@/db", async () => {
  const { drizzle } = await import("drizzle-orm/pg-proxy");
  const db = drizzle(async (query, params) => {
    sent.push({ query, params });
    return { rows: [["MTE 2205", "Instrumentation", "theory"]] };
  });
  return { getScheduleDb: () => db };
});
const semesters = (...states: string[]) =>
  vi
    .mocked(getSemesterOptions)
    .mockResolvedValue(
      states.map((state) => ({ id: state + " one", state })) as never,
    );
const student = { ownSeries: "24", ownSeriesConfigured: true };
const ask = (access = student) => ownCourses(access as ScheduleAccess);
beforeEach(() => {
  vi.clearAllMocks();
  sent.length = 0;
});

it("gives the courses of the running semester, the theories first", async () => {
  semesters("archived", "active");
  expect(await ask()).toEqual([
    { code: "MTE 2205", title: "Instrumentation", type: "theory" },
  ]);
  // Never a draft, which students must not see.
  expect(getSemesterOptions).toHaveBeenCalledWith("24", false);
  expect(sent).toHaveLength(1);
  expect(sent[0].params).toEqual(["active one"]);
  // "theory" comes before "lab" in the type of the database.
  expect(sent[0].query).toMatch(/order by "courses"."type" asc, .*"code" asc/);
});

it("gives nothing between semesters, or before the series is set up", async () => {
  semesters("archived");
  expect(await ask()).toEqual([]);
  expect(await ask({ ...student, ownSeriesConfigured: false })).toEqual([]);
  expect(sent).toEqual([]);
});
