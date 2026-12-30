import "server-only";
import { desc, eq, inArray, type SQL } from "drizzle-orm";
import { getScheduleDb } from "@/db";
import {
  challengePlayers,
  challenges,
  curriculum,
  mockTests,
} from "@/db/schema";
import { heldQuestions } from "@/lib/championship/held";
import { studentDirectory } from "@/lib/student-directory";
import type { Challenge } from "./rules";

const LATEST = 30;

/** The challenges a student is part of. Nobody else can open them. */
export const partOf = (roll: string) =>
  inArray(
    challenges.id,
    getScheduleDb()
      .select({ id: challengePlayers.challengeId })
      .from(challengePlayers)
      .where(eq(challengePlayers.roll, roll)),
  );

export async function readChallenges(
  which: SQL | undefined,
  // Inside a transaction, pass it: a second connection could wait forever.
  db: Pick<ReturnType<typeof getScheduleDb>, "select"> = getScheduleDb(),
): Promise<Challenge[]> {
  const rows = await db
    .select({
      challenge: challenges,
      course: { code: curriculum.code, title: curriculum.title },
    })
    .from(challenges)
    .innerJoin(curriculum, eq(curriculum.code, challenges.courseCode))
    .where(which)
    .orderBy(desc(challenges.createdAt))
    .limit(LATEST);
  if (!rows.length) return [];
  const entries = await db
    .select({ player: challengePlayers, test: mockTests })
    .from(challengePlayers)
    .leftJoin(mockTests, eq(mockTests.id, challengePlayers.testId))
    .where(
      inArray(
        challengePlayers.challengeId,
        rows.map(({ challenge }) => challenge.id),
      ),
    );
  const held = await heldQuestions(
    [...new Set(rows.flatMap(({ challenge }) => challenge.questions))],
    db,
  );
  return rows.map(({ challenge, course }) => ({
    id: challenge.id,
    by: challenge.roll,
    course,
    topics: challenge.topics,
    count: challenge.questions.length,
    closesAt: challenge.closesAt.getTime(),
    settled: !!challenge.settledAt,
    held: challenge.questions.some((id) => held.has(id)),
    entries: entries
      .filter(({ player }) => player.challengeId === challenge.id)
      .map(({ player, test }) => ({
        roll: player.roll,
        declined: !!player.declinedAt,
        test: test && {
          id: test.id,
          items: test.items,
          endsAt: test.endsAt.getTime(),
          finished: !!test.finishedAt,
        },
      })),
  }));
}

/** Everyone's name, by their roll, with the pictures that `viewer` may see. */
export const peopleByRoll = async (viewer?: string) =>
  new Map((await studentDirectory(viewer)).people.map((p) => [p.roll, p]));
