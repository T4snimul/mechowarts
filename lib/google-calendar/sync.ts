import "server-only";
import {
  and,
  count,
  eq,
  inArray,
  isNotNull,
  isNull,
  lte,
  ne,
  or,
  sql,
  type SQL,
} from "drizzle-orm";
import { getScheduleDb } from "@/db";
import {
  googleCalendarPeople as people,
  googleCalendars as calendars,
  semesters,
  studentPlacements,
} from "@/db/schema";
import { queueTask } from "@/lib/notifications/deliver";
import { todayInDhaka } from "@/lib/schedule/dates";
import { labLabels, type Half } from "@/lib/schedule/groups";
import { loadSemesterData, mapSemester } from "@/lib/schedule/queries";
import { calendarEvents } from "./events";
import {
  calendarReady,
  createCalendar,
  GoogleError,
  listEvents,
  removeEvent,
  saveEvent,
  share,
  unshare,
  type Problem,
} from "./google";

const MINUTE = 60_000;
/** Longer than a sync can take, so nobody takes over one that still runs. */
const LEASE = 3 * MINUTE;
/** After that a sync stops where it is, and the next one goes on. */
const STOP = 40_000;
/** How many calls to Google run at a time. With ten it said they were too many. */
const AT_ONCE = 3;

const inMs = (ms: number) => new Date(Date.now() + ms);

/** What went wrong, and when to try again. */
function trouble(error: unknown, what: string) {
  const problem: Problem =
    error instanceof GoogleError ? error.problem : "busy";
  console.error(
    `Google Calendar, ${what}:`,
    error instanceof Error ? error.message : "unknown error",
  );
  const soon = problem === "busy" || problem === "gone";
  return { problem, retryAt: inMs(soon ? 5 * MINUTE : 60 * MINUTE) };
}

/** The semester students are in is not the one Google has, or it changed. */
const calendarBehind = sql`(${calendars.calendarId} is null or (
  select ${semesters.id} || '/' || ${semesters.version} from ${semesters}
  where ${semesters.seriesCode} = ${calendars.seriesCode} and ${semesters.state} = 'active'
) is distinct from ${calendars.semesterId} || '/' || ${calendars.semesterVersion})`;

type CalendarRow = typeof calendars.$inferSelect;

/** Only one sync writes to a calendar at a time. */
async function takeCalendar(seriesCode: string, labGroup: Half) {
  const now = new Date();
  const [row] = await getScheduleDb()
    .update(calendars)
    .set({ busyUntil: inMs(LEASE) })
    .where(
      and(
        eq(calendars.seriesCode, seriesCode),
        eq(calendars.labGroup, labGroup),
        or(isNull(calendars.busyUntil), lte(calendars.busyUntil, now)),
        or(isNull(calendars.retryAt), lte(calendars.retryAt, now)),
        calendarBehind,
      ),
    )
    .returning();
  return row;
}

/** Writes to the row, if this sync still has it. */
const note = (row: CalendarRow, set: Partial<CalendarRow>) =>
  getScheduleDb()
    .update(calendars)
    .set(set)
    .where(
      and(
        eq(calendars.seriesCode, row.seriesCode),
        eq(calendars.labGroup, row.labGroup),
        eq(calendars.busyUntil, row.busyUntil!),
      ),
    );

/** Makes the calendar what the app shows. False when there was no time left. */
async function syncCalendar(row: CalendarRow, stopAt: number) {
  const { seriesCode } = row;
  const group = row.labGroup as Half;
  // Read before its contents. A change in between makes it newer, and then the
  // next sync goes over it again.
  const [current] = await getScheduleDb()
    .select()
    .from(semesters)
    .where(
      and(eq(semesters.seriesCode, seriesCode), eq(semesters.state, "active")),
    );
  const semester = current && mapSemester(current);
  const wanted = semester
    ? calendarEvents(await loadSemesterData(semester, null, true, true), group)
    : new Map();

  const today = todayInDhaka();
  const from =
    semester && semester.firstTeachingDate < today
      ? semester.firstTeachingDate
      : today;
  let id = row.calendarId;
  let found = id ? await listEvents(id, from) : null;
  if (!id || !found) {
    id = await createCalendar(
      `Mechowarts ${seriesCode}, ${labLabels[group]}`,
      "Classes, labs, tests and exams from Mechowarts. It changes by itself.",
    );
    await note(row, { calendarId: id });
    found = [];
  }

  const calendarId = id;
  const there = new Map(found.map((event) => [event.id, event]));
  const now = Date.now();
  const work = [
    ...[...wanted].flatMap(([key, event]) => {
      const old = there.get(key);
      return old?.hash === event.extendedProperties.private.hash
        ? []
        : [() => saveEvent(calendarId, key, event, !!old)];
    }),
    // What is over from an earlier semester stays.
    ...found
      .filter(
        ({ id, semester: of, end }) =>
          !wanted.has(id) && (of === semester?.id || end > now),
      )
      .map((event) => () => removeEvent(calendarId, event.id)),
  ];
  while (work.length) {
    if (Date.now() > stopAt) return false;
    await Promise.all(work.splice(0, AT_ONCE).map((write) => write()));
  }
  await note(row, {
    semesterId: semester?.id ?? null,
    semesterVersion: semester?.version ?? null,
    syncedAt: new Date(),
    problem: null,
    retryAt: null,
  });
  return true;
}

async function syncHalf(seriesCode: string, group: Half, stopAt: number) {
  // Again when somebody saved meanwhile. They found it taken, and left.
  while (Date.now() < stopAt) {
    const row = await takeCalendar(seriesCode, group);
    if (!row) return;
    let after: Partial<CalendarRow> = {};
    try {
      if (!(await syncCalendar(row, stopAt))) stopAt = 0;
    } catch (error) {
      after = trouble(error, `${seriesCode} ${group}`);
      stopAt = 0;
    }
    await note(row, { ...after, busyUntil: null });
  }
}

/* ─────────────────────────────── People ─────────────────────────────── */

const placedSeries = sql`coalesce(${studentPlacements.seriesCode}, left(${people.roll}, 2))`;
/** The same rule as `groupOf`. */
const placedGroup = sql`coalesce(${studentPlacements.labGroup}::text, case when right(${people.roll}, 3)::int <= 30 then 'first' else 'second' end)`;

/** Every address, with the calendar of the half that student is in now. */
const withCalendar = (where?: SQL) =>
  getScheduleDb()
    .select({
      roll: people.roll,
      email: people.email,
      sharedEmail: people.sharedEmail,
      sharedCalendarId: people.sharedCalendarId,
      retryAt: people.retryAt,
      problem: people.problem,
      calendarId: calendars.calendarId,
    })
    .from(people)
    .leftJoin(studentPlacements, eq(studentPlacements.roll, people.roll))
    .leftJoin(
      calendars,
      sql`${calendars.seriesCode} = ${placedSeries} and ${calendars.labGroup}::text = ${placedGroup}`,
    )
    .where(where);

type Person = Awaited<ReturnType<typeof withCalendar>>[number];

/**
 * Google may not have it as it should be. While somebody works on it `retryAt`
 * is set, so what stopped halfway counts too.
 */
const personBehind = or(
  isNull(people.email),
  isNotNull(people.retryAt),
  sql`${people.sharedCalendarId} is distinct from ${calendars.calendarId}`,
  and(
    isNotNull(calendars.calendarId),
    sql`${people.sharedEmail} is distinct from ${people.email}`,
  ),
);

/** Whether this student can open the calendar now. */
export const isShared = (person: Person) =>
  !!person.calendarId &&
  !person.retryAt &&
  person.sharedCalendarId === person.calendarId &&
  person.sharedEmail === person.email;

const mayTry = () =>
  or(isNull(people.retryAt), lte(people.retryAt, new Date()));

/** Shares the right calendar with a student, and takes them off a wrong one. */
export async function settlePerson(roll: string): Promise<Problem | null> {
  if (!calendarReady()) return null;
  const db = getScheduleDb();
  const mine = eq(people.roll, roll);
  // Again when the address changed meanwhile. More often is somebody playing.
  for (let round = 0; round < 3; round++) {
    const lease = inMs(LEASE);
    const [taken] = await db
      .update(people)
      .set({ retryAt: lease, problem: null })
      .where(and(mine, mayTry()))
      .returning({ roll: people.roll });
    if (!taken) return null;
    const held = and(mine, eq(people.retryAt, lease));
    const [person] = await withCalendar(mine);
    if (!person) return null;
    const { email, calendarId, sharedEmail, sharedCalendarId } = person;
    try {
      if (
        sharedEmail &&
        sharedCalendarId &&
        (sharedEmail !== email || sharedCalendarId !== calendarId)
      ) {
        const [other] = await db
          .select({ roll: people.roll })
          .from(people)
          .where(
            and(
              ne(people.roll, roll),
              eq(people.sharedEmail, sharedEmail),
              eq(people.sharedCalendarId, sharedCalendarId),
            ),
          )
          .limit(1);
        if (!other) await unshare(sharedCalendarId, sharedEmail);
        await db
          .update(people)
          .set({ sharedEmail: null, sharedCalendarId: null })
          .where(held);
      }
      if (email && calendarId) {
        // Written first. If it stops here, the address can still be taken off.
        await db
          .update(people)
          .set({ sharedEmail: email, sharedCalendarId: calendarId })
          .where(held);
        await share(calendarId, email);
      }
    } catch (error) {
      const after = trouble(error, "sharing");
      if (after.problem === "gone" && calendarId)
        // The next sync makes a new one.
        await db
          .update(calendars)
          .set({ calendarId: null })
          .where(eq(calendars.calendarId, calendarId));
      await db.update(people).set(after).where(held);
      return after.problem;
    }
    await db.update(people).set({ retryAt: null }).where(held);
    await db
      .delete(people)
      .where(and(mine, isNull(people.email), isNull(people.sharedEmail)));
    const [again] = await withCalendar(and(mine, personBehind));
    if (!again) return null;
  }
  return null;
}

/** Brings Google up to date for one series. It never throws. */
export async function syncCalendars(seriesCode: string) {
  if (!calendarReady()) return;
  const stopAt = Date.now() + STOP;
  try {
    await syncHalf(seriesCode, "first", stopAt);
    await syncHalf(seriesCode, "second", stopAt);
    const due = await withCalendar(
      and(
        personBehind,
        mayTry(),
        or(
          eq(calendars.seriesCode, seriesCode),
          // Whoever has left this series.
          inArray(
            people.sharedCalendarId,
            getScheduleDb()
              .select({ id: calendars.calendarId })
              .from(calendars)
              .where(eq(calendars.seriesCode, seriesCode)),
          ),
        ),
      ),
    );
    for (const { roll } of due) {
      if (Date.now() > stopAt) return;
      const problem = await settlePerson(roll);
      // The others would hear the same.
      if (problem && problem !== "address") return;
    }
  } catch (error) {
    trouble(error, seriesCode);
  }
}

/** After the answer is sent, so that nobody waits for Google. */
export function queueCalendarSync(seriesCode: string) {
  if (calendarReady()) queueTask(() => syncCalendars(seriesCode));
}

export function queuePerson(roll: string) {
  if (calendarReady())
    queueTask(async () => {
      await settlePerson(roll);
    });
}

const LOOK_EVERY = 30_000;
const looked = new Map<string, number>();

/** The bell of whoever is online finishes what a save could not. */
export function catchUp(seriesCode: string) {
  if ((looked.get(seriesCode) ?? 0) > Date.now() - LOOK_EVERY) return;
  looked.set(seriesCode, Date.now());
  queueCalendarSync(seriesCode);
}

/* ────────────────────────────── For pages ────────────────────────────── */

export const personOf = async (roll: string) =>
  (await withCalendar(eq(people.roll, roll))).at(0);

export async function calendarIsOn(seriesCode: string) {
  if (!calendarReady()) return false;
  const rows = await getScheduleDb()
    .select({ code: calendars.seriesCode })
    .from(calendars)
    .where(eq(calendars.seriesCode, seriesCode))
    .limit(1);
  return rows.length > 0;
}

/** What the administrator sees. How many use it, but not who. */
export async function calendarStatus(seriesCode: string) {
  if (!calendarReady()) return null;
  const db = getScheduleDb();
  const [rows, [used]] = await Promise.all([
    db
      .select({ syncedAt: calendars.syncedAt, problem: calendars.problem })
      .from(calendars)
      .where(eq(calendars.seriesCode, seriesCode)),
    db
      .select({
        people: count(),
        limited:
          sql<number>`count(*) filter (where ${people.problem} = 'limit')`.mapWith(
            Number,
          ),
      })
      .from(people)
      .leftJoin(studentPlacements, eq(studentPlacements.roll, people.roll))
      .where(
        and(isNotNull(people.email), sql`${placedSeries} = ${seriesCode}`),
      ),
  ]);
  const times = rows.map(({ syncedAt }) => syncedAt?.getTime() ?? 0);
  return {
    on: rows.length > 0,
    /** Of the half that is furthest behind. Empty until both were made. */
    syncedAt: (times.length && Math.min(...times)) || null,
    problem: rows.find((row) => row.problem)?.problem ?? null,
    ...used,
  };
}
