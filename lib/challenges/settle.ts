import "server-only";
import { and, eq, isNull, lte } from "drizzle-orm";
import { getScheduleDb } from "@/db";
import {
  bellNews,
  challengePlayers,
  challenges,
  mockTests,
  notificationStates,
} from "@/db/schema";
import { clock } from "@/lib/clock";
import { queuePush } from "@/lib/notifications/deliver";
import { GRACE } from "@/lib/questions/marking";
import { closeTest } from "@/lib/questions/tests";
import { partOf, peopleByRoll, readChallenges } from "./read";
import {
  challengeHref,
  isOver,
  resultNews,
  seenBy,
  stateOf,
  subjectOf,
  type Challenge,
} from "./rules";

const allStates = ({ entries, closesAt }: Challenge, now: number) =>
  entries.map((entry) => stateOf(entry, closesAt, now));

/** Something has to be written down: a test to mark, or how it ended. */
export const isDue = (challenge: Challenge, now: number) =>
  !challenge.settled &&
  (challenge.entries.some(
    ({ test }) => test && !test.finished && test.endsAt + GRACE <= now,
  ) ||
    (!challenge.held && isOver(allStates(challenge, now))));

/**
 * Marks the tests that ran out of time. Once nobody can play any more, it tells
 * everyone how it went. Safe to run at any time, also twice at once.
 */
export async function settleChallenge(
  id: string,
  /** Who is looking at the result already. It is no news for them. */
  by?: string,
) {
  const people = await peopleByRoll();
  const about = { subject: subjectOf(id), href: challengeHref(id) };
  const told = await getScheduleDb().transaction(async (tx) => {
    const [row] = await tx
      .select({ settledAt: challenges.settledAt })
      .from(challenges)
      .where(eq(challenges.id, id))
      .for("update");
    if (!row || row.settledAt) return [];
    const late = await tx
      .select({
        id: mockTests.id,
        roll: mockTests.roll,
        items: mockTests.items,
      })
      .from(mockTests)
      .innerJoin(challengePlayers, eq(challengePlayers.testId, mockTests.id))
      .where(
        and(
          eq(challengePlayers.challengeId, id),
          isNull(mockTests.finishedAt),
          lte(mockTests.endsAt, new Date(clock().getTime() - GRACE)),
        ),
      )
      .for("update", { of: mockTests });
    for (const test of late) await closeTest(tx, test, test.items);

    const [challenge] = await readChallenges(eq(challenges.id, id), tx);
    const now = clock();
    if (challenge.held || !isOver(allStates(challenge, now.getTime())))
      return [];
    await tx
      .update(challenges)
      .set({ settledAt: now })
      .where(eq(challenges.id, id));
    const news = challenge.entries
      .map(({ roll }) => ({
        roll,
        view: seenBy(challenge, roll, people, now.getTime()),
      }))
      // Whoever sent it also hears that nobody is left to play against.
      .filter(
        ({ view }) =>
          view.state === "done" || (view.byMe && view.state === "waiting"),
      )
      .map(({ roll, view }) => ({ roll, ...resultNews(view), ...about }));
    // An invitation is no use any more.
    await tx.delete(bellNews).where(eq(bellNews.subject, about.subject));
    if (!news.length) return [];
    const rows = await tx
      .insert(bellNews)
      .values(news)
      .returning({ id: bellNews.id, roll: bellNews.roll });
    const seen = rows.find(({ roll }) => roll === by);
    if (seen && by)
      await tx
        .insert(notificationStates)
        .values({ roll: by, key: "news:" + seen.id })
        .onConflictDoNothing();
    return news.filter(({ roll }) => roll !== by);
  });
  for (const { roll, title, body, href, subject } of told)
    queuePush(
      { kind: "roll", roll },
      { title, body, url: href, tag: subject, kind: "challenge" },
    );
}

/** A test has ended, and it may have been the last one of a challenge. */
export async function settleAfter(test: string, roll: string) {
  try {
    const [player] = await getScheduleDb()
      .select({ challenge: challengePlayers.challengeId })
      .from(challengePlayers)
      .where(eq(challengePlayers.testId, test));
    if (player) await settleChallenge(player.challenge, roll);
  } catch (error) {
    // The test is safe, and the next one to look settles it.
    console.error(
      "Settling a challenge failed:",
      error instanceof Error ? error.message : "unknown error",
    );
  }
}

/** Finishes the challenges of a student that ended while nobody was looking. */
export async function settleChallenges(roll: string) {
  const open = await readChallenges(
    and(partOf(roll), isNull(challenges.settledAt)),
  );
  const now = clock().getTime();
  for (const challenge of open)
    if (isDue(challenge, now)) await settleChallenge(challenge.id);
}
