import "server-only";

import {
  and,
  desc,
  eq,
  gt,
  gte,
  isNull,
  notInArray,
  or,
  sql,
} from "drizzle-orm";
import type { getScheduleDb } from "@/db";
import { bellNews, notificationStates } from "@/db/schema";
import { todayInDhaka } from "@/lib/schedule/dates";
import type { SemesterData } from "@/lib/schedule/types";
import { queuePush } from "./deliver";
import { KEEP_DAYS } from "./feed";
import {
  knownState,
  newsRow,
  same,
  scheduleChanges,
  type Change,
} from "./schedule-news";

type Tx = Parameters<
  Parameters<ReturnType<typeof getScheduleDb>["transaction"]>[0]
>[0];

/** Combine quick corrections in the bell. A device may already have seen the first push. */
const SLIP_MS = 60_000;
const DAY_MS = 86_400_000;

/**
 * Writes down what a saved change means for the students of a semester. Call it
 * in the transaction of the change, then run the returned function after commit.
 */
export async function tellSemester(
  tx: Tx,
  before: SemesterData,
  after: SemesterData,
  /** Who made the change. They know about it already. */
  by: string,
) {
  const today = todayInDhaka();
  const semesterId = after.semester.id;
  const alerts: NonNullable<ReturnType<typeof newsRow>>[] = [];
  const shown = and(
    eq(bellNews.semesterId, semesterId),
    gt(bellNews.createdAt, new Date(Date.now() - KEEP_DAYS.schedule * DAY_MS)),
  );
  for (const change of scheduleChanges(before, after)) {
    const { subject, href } = change;
    const formerly =
      change.formerly ?? (await takenAway(tx, shown, change, today));
    // What was told about it stays one subject, and leads to where it is now.
    const told = await tx
      .update(bellNews)
      .set({ subject, href })
      .where(and(shown, eq(bellNews.subject, formerly ?? subject)))
      .returning({
        id: bellNews.id,
        was: bellNews.was,
        at: bellNews.createdAt,
      });
    const last = told.sort((a, b) => +b.at - +a.at).at(0);
    const age = last ? Date.now() - last.at.getTime() : Infinity;
    const slip = last && age < SLIP_MS;
    const base = slip
      ? (change.usual ?? last.was)
      : knownState(change, last?.was ?? null, age < DAY_MS);
    const row = newsRow(change, base, today);
    if (!row) continue;
    // Even a quick undo must replace the original alert on the device.
    alerts.push(row);
    if (slip) {
      await tx.delete(bellNews).where(eq(bellNews.id, last.id));
      if (told.length === 1 && same(base, change.now)) continue;
    }
    const [{ id }] = await tx
      .insert(bellNews)
      // Several slips in a row still count from the first one.
      .values({ ...row, semesterId, ...(slip && { createdAt: last.at }) })
      .returning({ id: bellNews.id });
    await tx
      .insert(notificationStates)
      .values({ roll: by, key: "news:" + id })
      .onConflictDoNothing();
  }
  return () => {
    for (const { subject, title, body, href, labGroup } of alerts) {
      queuePush(
        { kind: "class", seriesCode: after.semester.seriesCode, labGroup },
        {
          kind: "schedule",
          title,
          body,
          url: href,
          tag: `schedule:${semesterId}:${subject}`,
        },
        { excludeRoll: by },
      );
    }
  };
}

/**
 * Something that is new, like a class test, may be back after it was taken
 * away. The news that it is gone must not stay beside the news that it is there.
 */
async function takenAway(
  tx: Tx,
  shown: ReturnType<typeof and>,
  { subject, present = [], was, now }: Change,
  today: string,
) {
  if (was || !now) return undefined;
  const slot = "what" in now ? now : null;
  const [gone] = await tx
    .select({ subject: bellNews.subject })
    .from(bellNews)
    .where(
      and(
        shown,
        sql`starts_with(${bellNews.subject}, ${subject.split(":")[0] + ":"})`,
        notInArray(bellNews.subject, present),
        // A day that is over is not in the bell any more.
        or(isNull(bellNews.lastDay), gte(bellNews.lastDay, today)),
        // The same course and kind, or a vacation with the same name.
        slot
          ? sql`${bellNews.was} ->> 'what' = ${slot.what}`
          : sql`${bellNews.was} ->> 'name' = ${"name" in now ? now.name : ""}`,
        slot?.half
          ? or(isNull(bellNews.labGroup), eq(bellNews.labGroup, slot.half))
          : undefined,
      ),
    )
    // Of two that are gone, the one that was on the same day.
    .orderBy(
      desc(
        sql`coalesce(${bellNews.was} ->> 'day' = ${slot?.day ?? ""}, false)`,
      ),
      desc(bellNews.createdAt),
    )
    .limit(1);
  return gone?.subject;
}
