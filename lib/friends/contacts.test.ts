import { expect, it, vi } from "vitest";
import { chatContacts } from "./data";

vi.mock("server-only", () => ({}));
vi.mock("@/lib/schedule/admin-data", () => ({
  // 2308009 took a re-add and studies with series 24 now.
  seriesOfStudents: async () => (roll: string) =>
    roll === "2308009" ? "24" : roll.slice(0, 2),
}));
const me = "2408001";
const row = (from: string, to: string, state: string) => ({
  from,
  to,
  state,
  withdrawn: false,
});
vi.mock("@/db", () => ({
  getScheduleDb: () => ({
    select: () => ({
      from: () => ({
        where: async () => [
          row("2308001", me, "accepted"),
          row(me, "2208001", "sent"),
          row("2208002", me, "sent"),
        ],
      }),
    }),
  }),
}));

it("lists the series and friends, but nobody who only asked", async () => {
  const people = [
    me,
    "2408002",
    "2308009",
    "2308001",
    "2308002",
    "2208001",
    "2208002",
  ].map((roll) => ({ roll }));
  expect(await chatContacts(me, "24", people)).toEqual([
    "2408002",
    "2308009",
    "2308001",
  ]);
});
