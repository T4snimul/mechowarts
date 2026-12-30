"use server";

import { and, count, eq, sql } from "drizzle-orm";
import { z } from "zod";
import { getScheduleDb } from "@/db";
import { bellNews, friendships } from "@/db/schema";
import { guestMode, NOT_FOR_GUESTS } from "@/lib/guest-rules";
import { queuePush } from "@/lib/notifications/deliver";
import { seriesOfStudents } from "@/lib/schedule/admin-data";
import { ActionError, runAction } from "@/lib/schedule/run-action";
import { studentDirectory } from "@/lib/student-directory";
import { friendFields } from "./data";
import {
  FRIENDS_PAGE,
  friendStep,
  friendSubject,
  MOST_REQUESTS,
  type FriendChange,
} from "./rules";

const input = z.object({
  roll: z.string().regex(/^\d{2}08\d{3}$/),
  change: z.enum(["add", "accept", "decline", "cancel", "remove"]),
});

/** Asks a student of another series to be friends, answers, or takes it back. */
export async function changeFriend(wanted: {
  roll: string;
  change: FriendChange;
}) {
  return runAction(async (access) => {
    if (guestMode()) throw new ActionError(NOT_FOR_GUESTS);
    const parsed = input.safeParse(wanted);
    const me = access.studentId.slice("student:".length);
    if (!parsed.success || parsed.data.roll === me)
      throw new ActionError("Choose another student.");
    const { roll: other, change } = parsed.data;
    const [{ people }, seriesOf] = await Promise.all([
      studentDirectory(),
      seriesOfStudents(),
    ]);
    if (change === "add") {
      if (!people.some(({ roll }) => roll === other))
        throw new ActionError("This student has no account any more.");
      if (seriesOf(other) === access.ownSeries)
        throw new ActionError("You study together already.");
    }
    const pair = [me, other].sort();
    const [a, b] = pair;
    const tell = await getScheduleDb().transaction(async (tx) => {
      // One at a time for these two, and for the count of this student.
      for (const key of ["friends:" + pair.join(), "friends:" + me])
        await tx.execute(sql`select pg_advisory_xact_lock(hashtext(${key}))`);
      const between = sql`least(${friendships.fromRoll}, ${friendships.toRoll}) = ${a} and greatest(${friendships.fromRoll}, ${friendships.toRoll}) = ${b}`;
      const [row] = await tx
        .select(friendFields)
        .from(friendships)
        .where(between);
      const step = friendStep(me, row, change);
      if (step.row === "keep") return;
      if (step.row === "update") {
        await tx.update(friendships).set(step.set).where(between);
        return step.tell;
      }
      if (row) await tx.delete(friendships).where(between);
      if (step.row === "delete") {
        // A request that was taken back is no news any more.
        await tx
          .delete(bellNews)
          .where(
            and(
              eq(bellNews.roll, other),
              eq(bellNews.subject, friendSubject(me)),
            ),
          );
        return;
      }
      const [open] = await tx
        .select({ count: count() })
        .from(friendships)
        .where(
          and(eq(friendships.fromRoll, me), eq(friendships.state, "sent")),
        );
      if (open.count >= MOST_REQUESTS)
        throw new ActionError(
          `${MOST_REQUESTS} of your requests still wait for an answer. Add more once some are answered.`,
        );
      await tx.insert(friendships).values({ fromRoll: me, toRoll: other });
      return step.tell;
    });
    if (tell) {
      const name = people.find(({ roll }) => roll === me)?.name ?? me;
      const news =
        tell === "request"
          ? {
              title: `${name} wants to be your friend`,
              body: `${access.ownSeries} Series, roll ${me}.`,
            }
          : {
              title: `${name} is now your friend`,
              body: "They accepted your request.",
            };
      const subject = friendSubject(me);
      await getScheduleDb()
        .insert(bellNews)
        .values({ roll: other, subject, href: FRIENDS_PAGE, ...news });
      queuePush(
        { kind: "roll", roll: other },
        { ...news, url: FRIENDS_PAGE, tag: subject, kind: "friend" },
      );
    }
    return undefined;
  });
}
