"use server";
import { and, eq, lte, sql } from "drizzle-orm";
import { z } from "zod";
import { getScheduleDb } from "@/db";
import { focusSessions } from "@/db/schema";
import { getScheduleAccess } from "@/lib/schedule/access";
import {
  addDays,
  isDateString,
  isTimeString,
  todayInDhaka,
  utcMilliseconds,
} from "@/lib/schedule/dates";
import { endToJoin, running, tags } from "./data";
import {
  keepsXp,
  LONGEST,
  LONGEST_ADDED,
  LONGEST_EXTRA,
  minutesLeft,
  RECENT_DAYS,
  SHORTEST,
} from "./format";

/** Minutes to go on after the time is up. A page from before has none. */
const extra = z.int().min(0).max(LONGEST_EXTRA).default(0);
const command = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("start"),
    minutes: z.int().min(SHORTEST).max(LONGEST),
    courseId: z.uuid().nullable(),
    open: z.boolean(),
    extra,
  }),
  // The `id` is of the session to join. The new one ends when that one does.
  z.object({
    type: z.literal("join"),
    id: z.uuid(),
    courseId: z.uuid().nullable(),
    extra,
  }),
  z.object({ type: z.literal("share"), id: z.uuid(), open: z.boolean() }),
  z.object({ type: z.enum(["pause", "resume", "stop"]), id: z.uuid() }),
]);
async function ownAccess(expectedRoll: string) {
  const access = await getScheduleAccess();
  if (!access || access.studentId !== "student:" + expectedRoll)
    throw Error("Sign in again");
  return access;
}
/**
 * Changes the student's own timer. Joining one that is over changes nothing.
 * Stopping keeps the full minutes so far, and says how many in `counted`.
 */
export async function changeTimer(
  expectedRoll: string,
  input: z.input<typeof command>,
): Promise<{
  session: typeof focusSessions.$inferSelect | null;
  now: number;
  counted?: number;
}> {
  const access = await ownAccess(expectedRoll);
  const action = command.parse(input);
  let now = new Date();
  let counted: number | undefined;
  const starts = action.type === "start" || action.type === "join";
  const [courses, joined] = await Promise.all([
    starts && action.courseId ? tags(access.ownSeries) : null,
    action.type === "join"
      ? endToJoin(
          action.id,
          { series: access.ownSeries, roll: expectedRoll },
          now,
        )
      : null,
  ]);
  if (courses && !courses.some((t) => starts && t.id === action.courseId))
    throw Error("Course unavailable");
  const session = await getScheduleDb().transaction(async (tx) => {
    await tx.execute(
      sql`select pg_advisory_xact_lock(hashtext(${"focus:" + expectedRoll}))`,
    );
    // Another tab may have held the lock, so read the clock after waiting.
    now = new Date();
    const [current] = await tx
      .select()
      .from(focusSessions)
      .where(running(expectedRoll, now))
      .limit(1);
    if (starts) {
      if (current) return current;
      const start =
        action.type === "start"
          ? {
              minutes: action.minutes,
              endsAt: new Date(now.getTime() + action.minutes * 60000),
              open: action.open,
            }
          : joined && {
              minutes: minutesLeft(joined.getTime(), now.getTime()),
              endsAt: joined,
              open: true,
            };
      if (!start || start.minutes < SHORTEST) return null;
      const [created] = await tx
        .insert(focusSessions)
        .values({
          roll: expectedRoll,
          courseId: action.courseId,
          open: start.open,
          extra: action.extra,
          minutes: start.minutes + action.extra,
          endsAt: new Date(start.endsAt.getTime() + action.extra * 60_000),
        })
        .returning();
      return created;
    }
    if (!current || current.id !== action.id) return current ?? null;
    const match = and(
      eq(focusSessions.id, current.id),
      eq(focusSessions.roll, expectedRoll),
    );
    if (action.type === "stop") {
      const left =
        current.pausedMs ?? current.endsAt!.getTime() - now.getTime();
      // Only full minutes, so a wrong press leaves nothing behind.
      counted = current.minutes - minutesLeft(left, 0);
      if (counted > 0)
        await tx
          .update(focusSessions)
          .set({ minutes: counted, endsAt: now, pausedMs: null })
          .where(match);
      else await tx.delete(focusSessions).where(match);
      return null;
    }
    const change =
      action.type === "share"
        ? { open: action.open }
        : action.type === "pause" && current.endsAt
          ? { pausedMs: current.endsAt.getTime() - now.getTime(), endsAt: null }
          : action.type === "resume" && current.pausedMs
            ? {
                pausedMs: null,
                endsAt: new Date(now.getTime() + current.pausedMs),
              }
            : null;
    if (!change) return current;
    const [updated] = await tx
      .update(focusSessions)
      .set(change)
      .where(match)
      .returning();
    return updated;
  });
  return { session, now: now.getTime(), counted };
}
const added = z.object({
  courseId: z.uuid().nullable(),
  minutes: z.int().min(1).max(LONGEST_ADDED),
  /** When it ended, in Dhaka. */
  date: z.string().refine(isDateString),
  time: z.string().refine(isTimeString),
});
type Added = z.input<typeof added>;
/** What a student typed in, or what is wrong with it. */
function readAdded(input: Added) {
  const parsed = added.safeParse(input);
  if (!parsed.success)
    return `Give a day, a time and 1 to ${LONGEST_ADDED} minutes.`;
  const { courseId, minutes, date, time } = parsed.data;
  const now = new Date();
  const endsAt = new Date(utcMilliseconds(date, time));
  if (endsAt > now) return "That time is still to come.";
  if (date < addDays(todayInDhaka(now), 1 - RECENT_DAYS))
    return "Only the last seven days can be changed.";
  return { courseId, minutes, endsAt };
}
const NO_COURSE = "That course is not in your semester any more.";
const inSemester = async (series: string, courseId: string) =>
  (await tags(series)).some(({ id }) => id === courseId);
/** One of the student's own sessions. The running timer is not one. */
const finished = (roll: string, id: string) =>
  and(
    eq(focusSessions.id, z.uuid().parse(id)),
    eq(focusSessions.roll, roll),
    lte(focusSessions.endsAt, new Date()),
  );
/** Adds a session that the timer missed. Says what is wrong with it, if any. */
export async function addSession(expectedRoll: string, input: Added) {
  const access = await ownAccess(expectedRoll);
  const session = readAdded(input);
  if (typeof session === "string") return session;
  if (
    session.courseId &&
    !(await inSemester(access.ownSeries, session.courseId))
  )
    return NO_COURSE;
  await getScheduleDb()
    .insert(focusSessions)
    .values({ roll: expectedRoll, ...session, manual: true });
  return "";
}
/** Corrects a session. Says what is wrong with the change, if anything. */
export async function editSession(
  expectedRoll: string,
  id: string,
  input: Added,
) {
  const access = await ownAccess(expectedRoll);
  const session = readAdded(input);
  if (typeof session === "string") return session;
  const { courseId, minutes } = session;
  const own = finished(expectedRoll, id);
  return getScheduleDb().transaction(async (tx) => {
    const [old] = await tx
      .select()
      .from(focusSessions)
      .where(own)
      .for("update");
    if (!old) return "That session is not there any more.";
    // A course of the last semester may stay, but not be chosen.
    if (
      courseId &&
      courseId !== old.courseId &&
      !(await inSemester(access.ownSeries, courseId))
    )
      return NO_COURSE;
    // The form has no seconds, so the same minute is the same time.
    const sameEnd =
      Math.floor(old.endsAt!.getTime() / 60_000) ===
      session.endsAt.getTime() / 60_000;
    await tx
      .update(focusSessions)
      .set({
        courseId,
        minutes,
        endsAt: sameEnd ? old.endsAt : session.endsAt,
        manual: old.manual || !keepsXp(old.minutes, minutes, sameEnd),
      })
      .where(own);
    return "";
  });
}
/** Deletes one of the student's own sessions. The running timer is not one. */
export async function removeSession(expectedRoll: string, id: string) {
  await ownAccess(expectedRoll);
  await getScheduleDb().delete(focusSessions).where(finished(expectedRoll, id));
}
