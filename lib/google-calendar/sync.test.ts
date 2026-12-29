import { readFileSync } from "node:fs";
import { eq, sql } from "drizzle-orm";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import {
  googleCalendarPeople,
  googleCalendars,
  semesters,
  studentPlacements,
} from "@/db/schema";
import { addDays, todayInDhaka } from "@/lib/schedule/dates";
import type { ClassTestView, SemesterData } from "@/lib/schedule/types";
import {
  removeCalendarAddress,
  saveCalendarAddress,
  turnOnGoogleCalendar,
} from "./actions";
import { fakeGoogle } from "./fake-google";
import { calendarStatus, settlePerson, syncCalendars } from "./sync";

const state = vi.hoisted(() => ({
  db: null as unknown,
  roll: "9908001",
  admin: false,
  load: null as unknown as (semester: { id: string }) => unknown,
}));
const site = vi.hoisted(() => ({
  siteUrl: new URL("https://mechowarts.example"),
}));
vi.mock("@/lib/site", () => site);
vi.mock("server-only", () => ({}));
vi.mock("@/db", () => ({ getScheduleDb: () => state.db }));
vi.mock("@/lib/schedule/access", () => ({
  getScheduleAccess: async () => ({
    studentId: "student:" + state.roll,
    ownSeries: state.roll.slice(0, 2),
    isAdmin: state.admin,
  }),
  noAccessReason: async () => "Your sign in has ended.",
}));
vi.mock("@/lib/schedule/queries", () => ({
  mapSemester: (row: object) => row,
  loadSemesterData: async (semester: { id: string }) => state.load(semester),
}));

const keys = () => {
  vi.stubEnv("GOOGLE_CALENDAR_CLIENT_ID", "id");
  vi.stubEnv("GOOGLE_CALENDAR_CLIENT_SECRET", "secret");
  vi.stubEnv("GOOGLE_CALENDAR_REFRESH_TOKEN", "refresh");
};
beforeEach(() => {
  keys();
  vi.spyOn(console, "error").mockImplementation(() => {});
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

it("does nothing without the keys", async () => {
  vi.stubEnv("GOOGLE_CALENDAR_REFRESH_TOKEN", "");
  state.db = null;
  const google = fakeGoogle();
  vi.stubGlobal("fetch", google.fetch);
  await syncCalendars("99");
  expect(await settlePerson("9908001")).toBeNull();
  expect(await calendarStatus("99")).toBeNull();
  expect(google.calls).toEqual([]);
});

it("does nothing on a computer of ours, even with the keys", async () => {
  const live = site.siteUrl;
  site.siteUrl = new URL("http://localhost:3000");
  state.db = null;
  expect(await calendarStatus("99")).toBeNull();
  site.siteUrl = live;
});

it("has no last change for a series that is off", async () => {
  const none = { where: async () => [] };
  state.db = {
    select: () => ({
      from: () => ({
        ...none,
        leftJoin: () => ({ where: async () => [{ people: 0, limited: 0 }] }),
      }),
    }),
  };
  expect(await calendarStatus("99")).toEqual({
    on: false,
    syncedAt: null,
    problem: null,
    people: 0,
    limited: 0,
  });
});

it("lets only the administrator turn a series on", async () => {
  state.admin = false;
  state.db = null;
  expect(await turnOnGoogleCalendar("99")).toMatchObject({
    ok: false,
    error: "Only the schedule administrator can do that.",
  });
});

it("asks for an address that can be one", async () => {
  state.db = null;
  expect(await saveCalendarAddress("rafi at gmail")).toMatchObject({
    ok: false,
    error: expect.stringContaining("not an email address"),
  });
});

const SEMESTER = "00000000-0000-4000-8000-000000000001";
const NEXT = "00000000-0000-4000-8000-000000000002";
const day = (days: number) => addDays(todayInDhaka(), days);
const planned = (id: string, date: string): ClassTestView => ({
  id,
  courseId: "c",
  teacherAssignmentId: "t",
  slotNumber: 1,
  plannedWeek: 1,
  confirmedDate: date,
  periodStart: 1,
  periodCount: 1,
  customStartTime: null,
  customEndTime: null,
  room: "R",
  topics: null,
  state: "confirmed",
  cancellationNotice: null,
  version: 1,
});

type Tx = Parameters<
  Parameters<
    ReturnType<(typeof import("@/db"))["getScheduleDb"]>["transaction"]
  >[0]
>[0];

/** Tables of their own that are gone at the end, and a semester with tests. */
async function inTables(
  run: (tools: {
    tx: Tx;
    google: ReturnType<typeof fakeGoogle>;
    tests: ClassTestView[];
    save: (change: () => void) => Promise<void>;
    row: (
      group?: "first" | "second",
    ) => Promise<typeof googleCalendars.$inferSelect>;
    person: (
      roll?: string,
    ) => Promise<typeof googleCalendarPeople.$inferSelect | undefined>;
    again: () => Promise<void>;
  }) => Promise<void>,
) {
  const { getScheduleDb } =
    await vi.importActual<typeof import("@/db")>("@/db");
  const rollback = new Error("rollback");
  const google = fakeGoogle();
  vi.stubGlobal("fetch", google.fetch);
  const tests = [
    planned("over", day(-5)),
    planned("a", day(3)),
    planned("b", day(9)),
  ];
  state.load = (semester) =>
    ({
      semester: {
        ...semester,
        routinePublishedAt: "yes",
        testsPublishedAt: "yes",
      },
      courses: [
        { id: "c", code: "MTE 1", title: "One", type: "theory", teachers: [] },
      ],
      weeklyMeetings: [],
      calendarChanges: [],
      classTests: semester.id === SEMESTER ? structuredClone(tests) : [],
      finalExams: [],
      results: [],
    }) as unknown as SemesterData;
  await expect(
    getScheduleDb().transaction(async (tx) => {
      state.db = tx;
      for (const name of ["semesters", "student_placements"])
        await tx.execute(
          sql`create temporary table ${sql.identifier(name)} (like public.${sql.identifier(name)} including all) on commit drop`,
        );
      // As the migration makes them, without the link to the real series.
      for (const part of readFileSync(
        "drizzle/0042_google_calendar.sql",
        "utf8",
      ).split("--> statement-breakpoint"))
        if (part.includes("CREATE TABLE"))
          await tx.execute(
            sql.raw(part.replace("CREATE TABLE", "CREATE TEMPORARY TABLE")),
          );
      await tx.insert(semesters).values({
        id: SEMESTER,
        seriesCode: "99",
        level: "2-2",
        academicSession: "2025-2026",
        firstTeachingDate: day(-20),
        targetTeachingWeeks: 13,
        state: "active",
      });
      await tx.insert(googleCalendars).values([
        { seriesCode: "99", labGroup: "first" },
        { seriesCode: "99", labGroup: "second" },
      ]);
      await run({
        tx,
        google,
        tests,
        save: async (change) => {
          change();
          await tx
            .update(semesters)
            .set({ version: sql`${semesters.version} + 1` })
            .where(eq(semesters.id, SEMESTER));
        },
        row: async (group = "first") =>
          (
            await tx
              .select()
              .from(googleCalendars)
              .where(eq(googleCalendars.labGroup, group))
          )[0],
        person: async (roll = "9908001") =>
          (
            await tx
              .select()
              .from(googleCalendarPeople)
              .where(eq(googleCalendarPeople.roll, roll))
          )[0],
        // As if the wait after a failure were over.
        again: async () => {
          const over = { retryAt: new Date(Date.now() - 1000) };
          await tx.update(googleCalendars).set(over);
          await tx
            .update(googleCalendarPeople)
            .set(over)
            .where(sql`${googleCalendarPeople.retryAt} is not null`);
        },
      });
      throw rollback;
    }),
  ).rejects.toBe(rollback);
}

// Needs a database: CALENDAR_DB_TEST=1 DATABASE_URL=... It changes nothing in it.
const stored = it.runIf(process.env.CALENDAR_DB_TEST);

stored("writes only what is different", () =>
  inTables(async ({ google, tests, save, row }) => {
    await syncCalendars("99");
    const { calendarId } = await row();
    expect(google.calendars.get(calendarId!)?.summary).toBe(
      "Mechowarts 99, 1st 30",
    );
    expect(google.calendars.size).toBe(2);
    expect(google.shown(calendarId!)).toHaveLength(3);

    google.calls.length = 0;
    await syncCalendars("99");
    expect(google.calls).toEqual([]);

    await save(() => (tests[1].confirmedDate = day(4)));
    await syncCalendars("99");
    // One for each half.
    expect(google.writes().map((call) => call.split(" ")[0])).toEqual([
      "PUT",
      "PUT",
    ]);

    // Cancelled, and then planned again.
    await save(() => (tests[1].state = "cancelled"));
    await syncCalendars("99");
    expect(google.shown(calendarId!)).toHaveLength(2);
    await save(() => (tests[1].state = "confirmed"));
    await syncCalendars("99");
    expect(google.shown(calendarId!)).toHaveLength(3);
  }),
);

stored("goes on where a failed sync stopped", () =>
  inTables(async ({ google, row, again }) => {
    let added = 0;
    google.refuse = (call) =>
      call.startsWith("POST calendar-") && ++added > 2
        ? [403, "quotaExceeded"]
        : undefined;
    await syncCalendars("99");
    expect(await row()).toMatchObject({
      semesterId: null,
      busyUntil: null,
      problem: "limit",
    });
    // Nobody asks Google again before the wait is over.
    google.refuse = null;
    google.calls.length = 0;
    await syncCalendars("99");
    expect(google.calls).toEqual([]);

    await again();
    await syncCalendars("99");
    expect(google.writes()).toHaveLength(4);
    expect(google.calendars.size).toBe(2);
    expect(await row()).toMatchObject({ semesterId: SEMESTER, problem: null });
  }),
);

stored("ends with the last version when two people save at once", () =>
  inTables(async ({ google, tests, save, row, tx }) => {
    await syncCalendars("99");
    const load = state.load;
    let saved = false;
    state.load = async (semester: { id: string }) => {
      const read = load(semester);
      if (!saved) {
        saved = true;
        // Somebody else saves while the first sync is busy.
        await save(() => (tests[2].confirmedDate = day(12)));
      }
      return read;
    };
    await save(() => (tests[1].confirmedDate = day(4)));
    await Promise.all([syncCalendars("99"), syncCalendars("99")]);
    const [{ version }] = await tx.select().from(semesters);
    for (const group of ["first", "second"] as const) {
      const { calendarId, semesterVersion } = await row(group);
      expect(semesterVersion).toBe(version);
      expect(
        google
          .shown(calendarId!)
          .map(({ start }) => (start as { dateTime: string }).dateTime)
          .sort(),
      ).toEqual([
        expect.stringContaining(day(-5)),
        expect.stringContaining(day(4)),
        expect.stringContaining(day(12)),
      ]);
    }
  }),
);

stored("keeps what is over when the semester ends", () =>
  inTables(async ({ google, row, tx }) => {
    await syncCalendars("99");
    await tx.update(semesters).set({ state: "archived" });
    await tx.insert(semesters).values({
      id: NEXT,
      seriesCode: "99",
      level: "3-1",
      academicSession: "2025-2026",
      firstTeachingDate: day(1),
      targetTeachingWeeks: 13,
      state: "active",
    });
    await syncCalendars("99");
    const { calendarId } = await row();
    expect(google.calendars.size).toBe(2);
    expect(google.shown(calendarId!)).toHaveLength(1);
  }),
);

stored("makes a new calendar when it was deleted in Google", () =>
  inTables(async ({ google, row, person, save }) => {
    await syncCalendars("99");
    await saveCalendarAddress("rafi@gmail.com");
    google.calendars.delete((await row()).calendarId!);
    await save(() => {});
    await syncCalendars("99");
    const { calendarId } = await row();
    expect(google.shown(calendarId!)).toHaveLength(3);
    expect(google.calendars.get(calendarId!)?.readers).toEqual(
      new Set(["rafi@gmail.com"]),
    );
    expect(await person()).toMatchObject({ sharedCalendarId: calendarId });
  }),
);

stored("shares with a student, follows them, and lets them go", () =>
  inTables(async ({ google, row, person, tx }) => {
    await syncCalendars("99");
    const first = (await row()).calendarId!;
    const second = (await row("second")).calendarId!;
    const readers = (id: string) => [...google.calendars.get(id)!.readers];
    expect(await saveCalendarAddress(" Rafi@Gmail.com ")).toMatchObject({
      ok: true,
      data: {
        email: "rafi@gmail.com",
        link: "https://calendar.google.com/calendar/render?cid=" + first,
      },
    });
    expect(readers(first)).toEqual(["rafi@gmail.com"]);
    expect(await calendarStatus("99")).toMatchObject({ on: true, people: 1 });

    // Another address takes the place of the first.
    await saveCalendarAddress("rafi@student.ruet.ac.bd");
    expect(readers(first)).toEqual(["rafi@student.ruet.ac.bd"]);

    // Moved to the other half. The bell of anybody finds it.
    await tx.insert(studentPlacements).values({
      roll: "9908001",
      seriesCode: "99",
      labGroup: "second",
      assignedBy: "test",
    });
    await syncCalendars("99");
    expect(readers(first)).toEqual([]);
    expect(readers(second)).toEqual(["rafi@student.ruet.ac.bd"]);

    // Two students with one address. Only the last one takes it off.
    state.roll = "9908031";
    await saveCalendarAddress("rafi@student.ruet.ac.bd");
    expect((await removeCalendarAddress()).ok).toBe(true);
    expect(readers(second)).toHaveLength(1);
    expect(await person("9908031")).toBeUndefined();
    state.roll = "9908001";
    await removeCalendarAddress();
    expect(readers(second)).toEqual([]);
    expect(await person()).toBeUndefined();
  }),
);

stored("tells apart an address Google refuses and a limit", () =>
  inTables(async ({ google, person, again }) => {
    await syncCalendars("99");
    google.refuse = (call) =>
      / acl/.test(call) ? [400, "invalid"] : undefined;
    expect(await saveCalendarAddress("wrong@gmail.com")).toMatchObject({
      data: { link: null, refused: true },
    });
    google.refuse = (call) =>
      / acl/.test(call) ? [403, "quotaExceeded"] : undefined;
    // Another address is tried at once.
    expect(await saveCalendarAddress("rafi@gmail.com")).toMatchObject({
      data: { link: null, refused: false },
    });
    expect(await calendarStatus("99")).toMatchObject({ people: 1, limited: 1 });
    google.refuse = null;
    await again();
    await syncCalendars("99");
    expect(await person()).toMatchObject({
      sharedEmail: "rafi@gmail.com",
      problem: null,
      retryAt: null,
    });

    // Google is down while the address is removed. It goes later.
    google.refuse = (call) =>
      call.startsWith("DELETE") ? [403, "quotaExceeded"] : undefined;
    await removeCalendarAddress();
    expect(await person()).toMatchObject({ email: null });
    google.refuse = null;
    await again();
    await syncCalendars("99");
    expect(await person()).toBeUndefined();
    expect(
      [...google.calendars.values()].every(({ readers }) => !readers.size),
    ).toBe(true);
  }),
);

stored("refuses a student whose series has none", () =>
  inTables(async ({ tx, person }) => {
    await tx.delete(googleCalendars);
    expect(await saveCalendarAddress("rafi@gmail.com")).toMatchObject({
      ok: false,
      error: "Your series has no Google calendar yet.",
    });
    expect(await person()).toBeUndefined();
  }),
);
