import { eq, sql } from "drizzle-orm";
import { expect, it, vi } from "vitest";
import { focusSessions, studentPlacements } from "@/db/schema";
import { todayInDhaka } from "@/lib/schedule/dates";
import { addSession, changeTimer, editSession, removeSession } from "./actions";
import { focusingNow, focusToday, recentSessions } from "./data";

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

const session = (minutes: number, manual = false) => ({
  id: String(minutes),
  courseId: null,
  course: null,
  minutes,
  manual,
  date: "2026-12-29",
  time: "10:00",
});
it("gives no XP for time that was added by hand", () => {
  const now = new Date("2026-12-29T12:00:00+06:00");
  expect(
    focusToday(
      [
        session(200, true),
        session(30),
        session(100),
        { ...session(50), date: "2026-12-28" },
      ],
      now,
    ),
  ).toEqual({ count: 3, minutes: 330, lastId: "30", lastXp: 20, full: true });
});

it("only adds a session of the last seven days that is over", async () => {
  Object.assign(state, { roll: "9908001", series: "99" });
  const add = (days: number, time = "00:00", minutes = 25) =>
    addSession("9908001", {
      courseId: null,
      minutes,
      date: todayInDhaka(new Date(Date.now() + days * 24 * 60 * MINUTE)),
      time,
    });
  expect(await add(1)).toBe("That time is still to come.");
  expect(await add(-7)).toBe("Only the last seven days can be changed.");
  expect(await add(-1, "00:00", 0)).toMatch(/1 to 480 minutes/);
  expect(await add(-1, "later")).toMatch(/Give a day, a time/);
  await expect(removeSession("9908002", "any")).rejects.toThrow(
    "Sign in again",
  );
  const change = {
    courseId: null,
    minutes: 25,
    date: todayInDhaka(new Date(Date.now() - 7 * 24 * 60 * MINUTE)),
    time: "00:00",
  };
  await expect(editSession("9908002", "any", change)).rejects.toThrow(
    "Sign in again",
  );
  expect(await editSession("9908001", "any", change)).toBe(
    "Only the last seven days can be changed.",
  );
});

it.runIf(process.env.FOCUS_DB_TEST)(
  "keeps the time of a stopped timer, and lets the student correct it",
  async () => {
    const { getScheduleDb } =
      await vi.importActual<typeof import("@/db")>("@/db");
    const rollback = new Error("rollback");
    await expect(
      getScheduleDb().transaction(async (tx) => {
        state.db = tx;
        Object.assign(state, { roll: "9908001", series: "99" });
        await tx.execute(
          sql`create temporary table focus_sessions (like public.focus_sessions including all) on commit drop`,
        );
        const roll = state.roll;
        const start = async (minutes: number) =>
          (await changeTimer(roll, {
            type: "start",
            minutes,
            courseId: null,
            open: false,
          }))!.session!.id;
        const stop = (id: string) => changeTimer(roll, { type: "stop", id });

        // At once: nothing stays.
        expect(await stop(await start(37))).toMatchObject({
          session: null,
          counted: 0,
        });
        expect(await recentSessions(roll)).toEqual([]);

        // While it runs, and while it is paused.
        const running = await start(37);
        await tx
          .update(focusSessions)
          .set({ endsAt: new Date(Date.now() + 24.5 * MINUTE) })
          .where(eq(focusSessions.id, running));
        expect((await stop(running)).counted).toBe(12);
        const paused = await start(120);
        await tx
          .update(focusSessions)
          .set({ endsAt: null, pausedMs: 30 * MINUTE })
          .where(eq(focusSessions.id, paused));
        // A timer that isn't over is no session to delete.
        await removeSession(roll, paused);
        expect((await stop(paused)).counted).toBe(90);
        await removeSession(roll, paused);

        // Extra time counts as well, and is part of the end from the start.
        const late = await changeTimer(roll, {
          type: "start",
          minutes: 25,
          courseId: null,
          open: true,
          extra: 15,
        });
        expect(late.session).toMatchObject({ minutes: 40, extra: 15 });
        expect(late.session!.endsAt!.getTime() - late.now).toBe(40 * MINUTE);
        const seen = () => focusingNow({ series: "99", roll: "9908002" });
        expect((await seen()).map(({ endsAt }) => endsAt - late.now)).toEqual([
          25 * MINUTE,
        ]);
        await tx
          .update(focusSessions)
          .set({ endsAt: new Date(Date.now() + 11.5 * MINUTE) })
          .where(eq(focusSessions.id, late.session!.id));
        // Its time is up, so there is nothing to join.
        expect(await seen()).toEqual([]);
        expect((await stop(late.session!.id)).counted).toBe(28);
        await removeSession(roll, late.session!.id);
        await tx.insert(focusSessions).values({
          id: paused,
          roll,
          minutes: 90,
          endsAt: new Date(),
        });

        const yesterday = todayInDhaka(new Date(Date.now() - 24 * 60 * MINUTE));
        expect(
          await addSession(roll, {
            courseId: null,
            minutes: 200,
            date: yesterday,
            time: "14:05",
          }),
        ).toBe("");
        const saved = await recentSessions(roll);
        expect(saved.map(({ minutes, manual }) => [minutes, manual])).toEqual([
          [90, false],
          [12, false],
          [200, true],
        ]);
        expect(saved[2]).toMatchObject({ date: yesterday, time: "14:05" });

        const read = async (id: string) =>
          (await recentSessions(roll)).find((one) => one.id === id)!;
        const edit = async (id: string, part: { minutes?: number }) => {
          const { courseId, minutes, date, time } = await read(id);
          const typed = { courseId, minutes, date, time, ...part };
          return editSession(state.roll, id, typed);
        };
        // Less time is still the time of the timer. More of it is not.
        expect(await edit(running, { minutes: 10 })).toBe("");
        expect(await read(running)).toMatchObject({
          minutes: 10,
          manual: false,
        });
        expect(await edit(running, { minutes: 11 })).toBe("");
        expect(await read(running)).toMatchObject({
          minutes: 11,
          manual: true,
        });

        // Nobody else can change or delete it.
        state.roll = "9908002";
        expect(await edit(paused, { minutes: 1 })).toBe(
          "That session is not there any more.",
        );
        await removeSession("9908002", paused);
        state.roll = roll;
        expect((await read(paused)).minutes).toBe(90);
        expect(await recentSessions(roll)).toHaveLength(3);
        await removeSession(roll, paused);
        expect(await recentSessions(roll)).toHaveLength(2);
        throw rollback;
      }),
    ).rejects.toBe(rollback);
  },
);
