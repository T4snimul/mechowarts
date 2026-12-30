import "server-only";
import {
  and,
  asc,
  desc,
  eq,
  gt,
  gte,
  inArray,
  isNull,
  lte,
  ne,
  or,
  sql,
} from "drizzle-orm";
import { cache } from "react";
import { getScheduleDb } from "@/db";
import {
  courses,
  semesters,
  focusSessions as sessions,
  studentPlacements,
} from "@/db/schema";
import {
  addDays,
  timeInDhaka,
  todayInDhaka,
  weekStartFor,
} from "@/lib/schedule/dates";
import type { CourseIds } from "@/lib/schedule/queries";
import { RECENT_DAYS } from "./format";
import { studentDirectory } from "@/lib/student-directory";
import { FOCUS_XP_LIMIT, focusXp } from "@/lib/xp/levels";

export function tags(series: string) {
  return getScheduleDb()
    .select({ id: courses.id, code: courses.code })
    .from(courses)
    .innerJoin(semesters, eq(semesters.id, courses.semesterId))
    .where(and(eq(semesters.seriesCode, series), eq(semesters.state, "active")))
    .orderBy(asc(courses.code));
}
export function running(roll: string, now: Date) {
  return and(
    eq(sessions.roll, roll),
    or(isNull(sessions.endsAt), gt(sessions.endsAt, now)),
  );
}
// The layout and the timer page read this in the same request.
export const activeTimer = cache(
  async (
    roll: string,
  ): Promise<{ session: typeof sessions.$inferSelect | null; now: number }> => {
    const now = new Date();
    const [row] = await getScheduleDb()
      .select()
      .from(sessions)
      .where(running(roll, now))
      .limit(1);
    return { session: row ?? null, now: now.getTime() };
  },
);
/**
 * Timers that run now and are open to everyone who studies with a series. In
 * extra time there is nothing left to share, so they are not among them.
 */
const openTo = (series: string, now: Date) =>
  and(
    eq(sessions.open, true),
    gt(
      sessions.endsAt,
      sql`${now.toISOString()}::timestamptz + make_interval(mins => ${sessions.extra})`,
    ),
    // After a re-add it is not the series of their roll. The tables are named
    // by hand, because Drizzle drops them from a column, and both have a roll.
    sql`coalesce((select place.series_code from ${studentPlacements} place where place.roll = ${sessions}.roll), left(${sessions}.roll, 2)) = ${series}`,
  );
/** Who else of the series is focusing now, the one who ends first on top. */
export async function focusingNow(
  { series, roll }: { series: string; roll: string },
  now = new Date(),
) {
  const rows = await getScheduleDb()
    .select({
      id: sessions.id,
      roll: sessions.roll,
      course: courses.code,
      endsAt: sessions.endsAt,
      extra: sessions.extra,
    })
    .from(sessions)
    .leftJoin(courses, eq(courses.id, sessions.courseId))
    .where(and(openTo(series, now), ne(sessions.roll, roll)))
    .orderBy(
      sql`${sessions.endsAt} - make_interval(mins => ${sessions.extra})`,
      asc(sessions.roll),
    )
    .limit(100);
  if (!rows.length) return [];
  const { people } = await studentDirectory(roll);
  const known = new Map(people.map((person) => [person.roll, person]));
  return rows.map(({ endsAt, extra, ...row }) => ({
    ...row,
    name: known.get(row.roll)?.name ?? row.roll,
    image: known.get(row.roll)?.image ?? null,
    // Everyone chooses their own extra time, so it isn't part of the end.
    endsAt: endsAt!.getTime() - extra * 60_000,
  }));
}
export type FocusPerson = Awaited<ReturnType<typeof focusingNow>>[number];
/** When a timer that can be joined is up. Nothing when it can't be any more. */
export async function endToJoin(
  id: string,
  { series, roll }: { series: string; roll: string },
  now: Date,
) {
  const [row] = await getScheduleDb()
    .select({ endsAt: sessions.endsAt, extra: sessions.extra })
    .from(sessions)
    .where(
      and(eq(sessions.id, id), openTo(series, now), ne(sessions.roll, roll)),
    );
  return row?.endsAt
    ? new Date(row.endsAt.getTime() - row.extra * 60_000)
    : null;
}
const total = sql<number>`sum(${sessions.minutes})`.mapWith(Number);
export async function courseMinutes(roll: string, courseIds: CourseIds) {
  const [row] = await getScheduleDb()
    .select({ minutes: total })
    .from(sessions)
    .where(
      and(
        eq(sessions.roll, roll),
        inArray(sessions.courseId, courseIds),
        lte(sessions.endsAt, new Date()),
      ),
    );
  return row?.minutes ?? 0;
}
/** The last seven days, oldest first, and whether each had a finished session. */
export async function focusDays(roll: string, now = new Date()) {
  const today = todayInDhaka(now);
  const first = addDays(today, -6);
  const rows = await getScheduleDb()
    .select({ end: sessions.endsAt })
    .from(sessions)
    .where(
      and(
        eq(sessions.roll, roll),
        gte(sessions.endsAt, new Date(first + "T00:00:00+06:00")),
        lte(sessions.endsAt, now),
      ),
    );
  const focused = new Set(rows.map((row) => row.end && todayInDhaka(row.end)));
  return Array.from({ length: 7 }, (_, i) => {
    const date = addDays(first, i);
    return { date, done: focused.has(date) };
  });
}
/** What was finished in the last seven days, the newest first. */
export async function recentSessions(roll: string, now = new Date()) {
  const first = addDays(todayInDhaka(now), 1 - RECENT_DAYS);
  const rows = await getScheduleDb()
    .select({
      id: sessions.id,
      courseId: sessions.courseId,
      course: courses.code,
      minutes: sessions.minutes,
      manual: sessions.manual,
      endsAt: sessions.endsAt,
    })
    .from(sessions)
    .leftJoin(courses, eq(courses.id, sessions.courseId))
    .where(
      and(
        eq(sessions.roll, roll),
        gte(sessions.endsAt, new Date(first + "T00:00:00+06:00")),
        lte(sessions.endsAt, now),
      ),
    )
    .orderBy(desc(sessions.endsAt));
  return rows.map(({ endsAt, ...row }) => ({
    ...row,
    date: todayInDhaka(endsAt!),
    time: timeInDhaka(endsAt!),
  }));
}
export type RecentSession = Awaited<ReturnType<typeof recentSessions>>[number];
/** What was finished today, for the line under the timer. */
export function focusToday(recent: RecentSession[], now = new Date()) {
  const date = todayInDhaka(now);
  const today = recent.filter((session) => session.date === date);
  const sum = (some: RecentSession[]) =>
    some.reduce((minutes, session) => minutes + session.minutes, 0);
  // Time that was added by hand earns no XP.
  const timed = today.filter((session) => !session.manual);
  const xp = focusXp(sum(timed));
  return {
    count: today.length,
    minutes: sum(today),
    lastId: timed[0]?.id ?? null,
    lastXp: xp - focusXp(sum(timed.slice(1))),
    /** No more XP today. */
    full: xp >= FOCUS_XP_LIMIT,
  };
}
export async function focusStats(roll: string, now = new Date()) {
  const today = todayInDhaka(now);
  const week = weekStartFor(today);
  const start = new Date(week + "T00:00:00+06:00");
  const days = await getScheduleDb()
    .select({
      minutes: sessions.minutes,
      end: sessions.endsAt,
      course: courses.code,
    })
    .from(sessions)
    .leftJoin(courses, eq(courses.id, sessions.courseId))
    .where(
      and(
        eq(sessions.roll, roll),
        gte(sessions.endsAt, start),
        lte(sessions.endsAt, now),
      ),
    );
  const daily: Record<string, number> = {};
  const byCourse = new Map<string, number>();
  for (const row of days) {
    const name = row.course ?? "General study";
    byCourse.set(name, (byCourse.get(name) ?? 0) + row.minutes);
    if (row.end) {
      const key = todayInDhaka(row.end);
      daily[key] = (daily[key] ?? 0) + row.minutes;
    }
  }
  return {
    week,
    today: daily[today] ?? 0,
    daily,
    courses: [...byCourse]
      .map(([name, minutes]) => ({ name, minutes }))
      .sort((a, b) => b.minutes - a.minutes),
    count: days.length,
    minutes: days.reduce((sum, row) => sum + row.minutes, 0),
  };
}
