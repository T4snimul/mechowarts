import "server-only";
import { and, eq, type SQL } from "drizzle-orm";
import { z } from "zod";
import { getScheduleDb } from "@/db";
import { challenges, studentPlacements } from "@/db/schema";
import { clock } from "@/lib/clock";
import { rollOf } from "@/lib/questions/change";
import type { ScheduleAccess } from "@/lib/schedule/access";
import { studentDirectory } from "@/lib/student-directory";
import { partOf, peopleByRoll, readChallenges } from "./read";
import { seenBy } from "./rules";
import { isDue, settleChallenge } from "./settle";

/** Everyone who studies with the same series, but not the student themselves. */
export async function classmates(access: ScheduleAccess) {
  const [{ people }, placed] = await Promise.all([
    studentDirectory(),
    getScheduleDb()
      .select({
        roll: studentPlacements.roll,
        series: studentPlacements.seriesCode,
      })
      .from(studentPlacements),
  ]);
  // After a re-add it is not the series of their roll.
  const moved = new Map(placed.map(({ roll, series }) => [roll, series]));
  return people
    .filter(
      ({ roll }) =>
        roll !== rollOf(access) &&
        (moved.get(roll) ?? roll.slice(0, 2)) === access.ownSeries,
    )
    .map(({ roll, name }) => ({ roll, name }));
}
export type Classmate = Awaited<ReturnType<typeof classmates>>[number];

async function load(roll: string, which?: SQL) {
  const read = () => readChallenges(and(partOf(roll), which));
  let found = await read();
  const due = found.filter((challenge) => isDue(challenge, clock().getTime()));
  if (due.length) {
    for (const { id } of due) await settleChallenge(id, roll);
    found = await read();
  }
  if (!found.length) return [];
  const people = await peopleByRoll();
  const now = clock().getTime();
  return found.map((challenge) => seenBy(challenge, roll, people, now));
}

/** The newest challenges a student is part of. */
export const listChallenges = (access: ScheduleAccess) => load(rollOf(access));

/** One of them, or nothing when they are not a player. */
export async function loadChallenge(access: ScheduleAccess, id: string) {
  if (!z.uuid().safeParse(id).success) return null;
  return (await load(rollOf(access), eq(challenges.id, id))).at(0) ?? null;
}
