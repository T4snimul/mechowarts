"use server";
import { and, eq, sql } from "drizzle-orm";
import { z } from "zod";
import { getScheduleDb } from "@/db";
import { focusSessions } from "@/db/schema";
import { getScheduleAccess } from "@/lib/schedule/access";
import { endToJoin, running, tags } from "./data";
import { minutesLeft, SHORTEST } from "./format";

const command = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("start"),
    minutes: z.union([z.literal(15), z.literal(25), z.literal(50)]),
    courseId: z.uuid().nullable(),
    open: z.boolean(),
  }),
  // The `id` is of the session to join. The new one ends when that one does.
  z.object({
    type: z.literal("join"),
    id: z.uuid(),
    courseId: z.uuid().nullable(),
  }),
  z.object({ type: z.literal("share"), id: z.uuid(), open: z.boolean() }),
  z.object({ type: z.enum(["pause", "resume", "cancel"]), id: z.uuid() }),
]);
/** Changes the student's own timer. Joining one that is over changes nothing. */
export async function changeTimer(
  expectedRoll: string,
  input: z.input<typeof command>,
) {
  const access = await getScheduleAccess();
  if (!access || access.studentId !== "student:" + expectedRoll)
    throw Error("Sign in again");
  const action = command.parse(input);
  let now = new Date();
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
        .values({ roll: expectedRoll, courseId: action.courseId, ...start })
        .returning();
      return created;
    }
    if (!current || current.id !== action.id) return current ?? null;
    const match = and(
      eq(focusSessions.id, current.id),
      eq(focusSessions.roll, expectedRoll),
    );
    if (action.type === "cancel") {
      await tx.delete(focusSessions).where(match);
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
  return { session, now: now.getTime() };
}
