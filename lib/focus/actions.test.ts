import { sql } from "drizzle-orm";
import { expect, it, vi } from "vitest";
import { focusSessions, studentPlacements } from "@/db/schema";
import { changeTimer } from "./actions";
import { focusingNow } from "./data";

const state = vi.hoisted(() => ({ db: null as unknown, roll: "", series: "" }));
vi.mock("server-only", () => ({}));
vi.mock("@/db", () => ({ getScheduleDb: () => state.db }));
vi.mock("@/lib/student-directory", () => ({
  studentDirectory: async () => ({
    people: [{ roll: "9908002", name: "Rafi", image: null }],
  }),
}));
vi.mock("@/lib/schedule/access", () => ({
  getScheduleAccess: async () => ({
    studentId: "student:" + state.roll,
    ownSeries: state.series,
  }),
}));
const MINUTE = 60_000;

it("never changes the timer of somebody else", async () => {
  state.roll = "9908001";
  await expect(
    changeTimer("9908002", {
      type: "start",
      minutes: 25,
      courseId: null,
      open: true,
    }),
  ).rejects.toThrow("Sign in again");
});

// Needs a database: FOCUS_DB_TEST=1 DATABASE_URL=... It changes nothing in it.
it.runIf(process.env.FOCUS_DB_TEST)(
  "lets only the same series see and join an open timer",
  async () => {
    const { getScheduleDb } =
      await vi.importActual<typeof import("@/db")>("@/db");
    const rollback = new Error("rollback");
    await expect(
      getScheduleDb().transaction(async (tx) => {
        state.db = tx;
        for (const name of ["focus_sessions", "student_placements"])
          await tx.execute(
            sql`create temporary table ${sql.identifier(name)} (like public.${sql.identifier(name)} including all) on commit drop`,
          );
        const now = Date.now();
        const others = await tx
          .insert(focusSessions)
          .values(
            (
              [
                // A series of its own, so nobody of the database is in it.
                ["9908002", 17.5, true],
                ["9908003", 20, false],
                ["9908004", 3, true],
                ["9908005", -1, true],
                ["9808006", 30, true],
                // Studies with series 99 after a re-add.
                ["9808007", 40, true],
              ] as const
            ).map(([roll, left, open]) => ({
              roll,
              minutes: 50,
              open,
              endsAt: new Date(now + left * MINUTE),
            })),
          )
          .returning();
        await tx.insert(focusSessions).values({
          roll: "9908008",
          minutes: 50,
          open: true,
          pausedMs: 20 * MINUTE,
        });
        await tx.insert(studentPlacements).values({
          roll: "9808007",
          seriesCode: "99",
          labGroup: "first",
          assignedBy: "test",
        });
        const idOf = (roll: string) =>
          others.find((row) => row.roll === roll)!.id;
        const as = (roll: string, series: string) =>
          Object.assign(state, { roll, series });
        const join = (roll: string) =>
          changeTimer(state.roll, {
            type: "join",
            id: idOf(roll),
            courseId: null,
          });

        as("9908001", "99");
        const seen = await focusingNow({ series: "99", roll: "9908001" });
        expect(seen.map(({ roll, name }) => [roll, name])).toEqual([
          ["9908004", "9908004"],
          ["9908002", "Rafi"],
          ["9808007", "9808007"],
        ]);

        // Alone, nearly over, over, and another series.
        for (const roll of ["9908003", "9908004", "9908005", "9808006"])
          expect((await join(roll)).session, roll).toBeNull();

        const { session } = await join("9908002");
        expect(session).toMatchObject({
          roll: "9908001",
          minutes: 18,
          open: true,
          endsAt: new Date(now + 17.5 * MINUTE),
        });
        // One timer at a time: joining again keeps the one that runs.
        expect((await join("9808007")).session?.id).toBe(session!.id);

        // Closed again, the others lose sight of it, and its time stays.
        const shared = await changeTimer("9908001", {
          type: "share",
          id: session!.id,
          open: false,
        });
        expect(shared.session).toEqual({ ...session, open: false });
        expect(
          (await focusingNow({ series: "99", roll: "9908002" })).map(
            ({ roll }) => roll,
          ),
        ).toEqual(["9908004", "9808007"]);

        // Whoever left the series after a re-add sees their new one only.
        as("9808009", "98");
        expect(
          (await focusingNow({ series: "98", roll: "9808009" })).map(
            ({ roll }) => roll,
          ),
        ).toEqual(["9808006"]);
        expect((await join("9808007")).session).toBeNull();
        throw rollback;
      }),
    ).rejects.toBe(rollback);
  },
);
