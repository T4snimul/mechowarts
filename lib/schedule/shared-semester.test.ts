import { getTableName, type Table } from "drizzle-orm";
import { beforeEach, expect, it, vi } from "vitest";
import { loadSemesterData } from "./queries";
import type { SemesterOption } from "./types";

const state = vi.hoisted(() => ({ reads: [] as string[], fail: false }));
vi.mock("server-only", () => ({}));
/** Answers every query with no rows, and remembers which table it read. */
vi.mock("@/db", () => ({
  getScheduleDb: () => ({
    select: () => {
      let table = "";
      const query: object = new Proxy(
        {},
        {
          get: (_, name) => {
            if (name === "from")
              return (from: Table) => {
                table = getTableName(from);
                return query;
              };
            if (name === "getSQL") return undefined;
            if (name === "then")
              return (
                done: (rows: []) => void,
                not: (error: Error) => void,
              ) => {
                state.reads.push(table);
                if (state.fail) not(new Error("no connection"));
                else done([]);
              };
            return () => query;
          },
        },
      );
      return query;
    },
  }),
}));

let made = 0;
const semester = () =>
  ({ id: "semester-" + ++made, version: 1 }) as SemesterOption;
const SHARED = [
  "calendar_changes",
  "class_tests",
  "courses",
  "final_exams",
  "submission_files",
  "submissions",
  "teacher_assignments",
  "weekly_meetings",
];
const reads = () => state.reads.splice(0).sort();
beforeEach(() => {
  reads();
  state.fail = false;
});

it("reads what a series shares once, and what is personal every time", async () => {
  const one = semester();
  await loadSemesterData(one, "student:2408901", true);
  expect(reads()).toEqual(
    [
      ...SHARED,
      "private_attendance",
      "private_results",
      "private_submissions",
    ].sort(),
  );
  await loadSemesterData(one, "student:2408905", true);
  expect(reads()).toEqual([
    "private_attendance",
    "private_results",
    "private_submissions",
  ]);
});

it("reads it again for a new version, and not for an older one", async () => {
  const one = semester();
  await loadSemesterData(one, null, true);
  reads();
  await loadSemesterData({ ...one, version: 2 }, null, true);
  expect(reads()).toEqual(SHARED);
  await loadSemesterData(one, null, true);
  expect(reads()).toEqual([]);
});

it("asks once for two who come together", async () => {
  const one = semester();
  await Promise.all([
    loadSemesterData(one, null, true),
    loadSemesterData(one, null, true),
  ]);
  expect(reads()).toEqual(SHARED);
});

it("does not keep a failure", async () => {
  const one = semester();
  state.fail = true;
  await expect(loadSemesterData(one, null, true)).rejects.toThrow();
  state.fail = false;
  reads();
  await loadSemesterData(one, null, true);
  expect(reads()).toEqual(SHARED);
});
