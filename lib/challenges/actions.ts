"use server";
import { and, count, eq, gt, inArray, isNull, sql } from "drizzle-orm";
import { z } from "zod";
import { visibleQuestion } from "@/lib/course-access/data";
import { getScheduleDb } from "@/db";
import {
  bellNews,
  challengePlayers,
  challenges,
  mockTests,
  questions,
  questionTries,
} from "@/db/schema";
import { clock } from "@/lib/clock";
import { queuePush } from "@/lib/notifications/deliver";
import { rollOf, type Tx } from "@/lib/questions/change";
import { quickMinutes, shuffle } from "@/lib/questions/marking";
import { courseQuestions, isQuick, onTopics } from "@/lib/questions/practice";
import { oneTestAtATime } from "@/lib/questions/tests";
import { todayInDhaka } from "@/lib/schedule/dates";
import { ActionError, runAction } from "@/lib/schedule/run-action";
import { classmates } from "./data";
import { peopleByRoll, readChallenges } from "./read";
import {
  challengeHref,
  closesFor,
  explain,
  headline,
  MOST_OPEN,
  MOST_OTHERS,
  seenBy,
  SIZES,
  stateOf,
  subjectOf,
} from "./rules";
import { settleChallenge } from "./settle";

const sent = z.object({
  course: z.string().max(24),
  topics: z.array(z.string()).max(100),
  count: z.literal(SIZES),
  rolls: z.array(z.string().length(7)).min(1).max(MOST_OTHERS),
});
export type ChallengeInput = z.input<typeof sent>;

/** Sends the same questions to some classmates. The sender plays too. */
export async function sendChallenge(input: ChallengeInput) {
  return runAction(async (access) => {
    const read = sent.safeParse(input);
    if (!read.success)
      throw new ActionError(`Choose from 1 to ${MOST_OTHERS} classmates.`);
    const { course, topics, count: size } = read.data;
    const roll = rollOf(access);
    const known = new Set((await classmates(access)).map((one) => one.roll));
    const rolls = [...new Set(read.data.rolls)];
    if (!rolls.every((one) => known.has(one)))
      throw new ActionError("You can only challenge students of your series.");
    const all = await courseQuestions(access, course);
    const pool = onTopics(all, topics)
      .filter(isQuick)
      .map(({ id }) => id);
    if (pool.length < SIZES[0])
      throw new ActionError(
        `A challenge needs at least ${SIZES[0]} short questions, and there ${pool.length === 1 ? "is" : "are"} ${pool.length || "none"} here. Choose more topics.`,
      );
    const players = [roll, ...rolls];
    const db = getScheduleDb();
    const tried = new Map(
      (
        await db
          .select({ id: questionTries.questionId, by: count() })
          .from(questionTries)
          .where(
            and(
              inArray(questionTries.roll, players),
              inArray(questionTries.questionId, pool),
            ),
          )
          .groupBy(questionTries.questionId)
      ).map(({ id, by }) => [id, by]),
    );
    // Those that nobody has seen come first, so it is fair.
    const questions = shuffle(pool)
      .sort((a, b) => (tried.get(a) ?? 0) - (tried.get(b) ?? 0))
      .slice(0, size);
    const people = await peopleByRoll();
    const now = clock();
    const closesAt = closesFor(now);
    const made = await db.transaction(async (tx) => {
      await tx.execute(
        sql`select pg_advisory_xact_lock(hashtext(${"challenge:" + roll}))`,
      );
      const open = await tx
        .select({ id: challenges.id })
        .from(challenges)
        .where(
          and(
            eq(challenges.roll, roll),
            isNull(challenges.settledAt),
            gt(challenges.closesAt, now),
          ),
        );
      if (open.length >= MOST_OPEN)
        throw new ActionError(
          `You already have ${MOST_OPEN} challenges open. Finish one first.`,
        );
      const [{ id }] = await tx
        .insert(challenges)
        .values({
          roll,
          courseCode: course,
          topics,
          questions,
          createdAt: now,
          closesAt,
        })
        .returning({ id: challenges.id });
      await tx
        .insert(challengePlayers)
        .values(players.map((one) => ({ challengeId: id, roll: one })));
      const [challenge] = await readChallenges(eq(challenges.id, id), tx);
      const view = seenBy(challenge, rolls[0], people, now.getTime());
      const news = {
        title: headline(view),
        body: explain(view, now.getTime()),
        href: challengeHref(id),
        subject: subjectOf(id),
      };
      await tx.insert(bellNews).values(
        rolls.map((one) => ({
          ...news,
          roll: one,
          lastDay: todayInDhaka(closesAt),
        })),
      );
      return { id, news };
    });
    const { title, body, href, subject } = made.news;
    for (const one of rolls)
      queuePush(
        { kind: "roll", roll: one },
        { title, body, url: href, tag: subject, kind: "challenge" },
      );
    return { id: made.id };
  });
}

/** One challenge of this player, held until the transaction ends. */
async function holdChallenge(tx: Tx, roll: string, id: string) {
  const [row] = z.uuid().safeParse(id).success
    ? await tx
        .select()
        .from(challenges)
        .where(eq(challenges.id, id))
        .for("update")
    : [];
  const [challenge] = row
    ? await readChallenges(eq(challenges.id, id), tx)
    : [];
  const entry = challenge?.entries.find((one) => one.roll === roll);
  if (!entry) throw new ActionError("That challenge is not there any more.");
  const state = stateOf(entry, challenge.closesAt, clock().getTime());
  return { row, challenge, entry, state, settled: !!row.settledAt };
}

const own = (id: string, roll: string) =>
  and(eq(challengePlayers.challengeId, id), eq(challengePlayers.roll, roll));
const forgetInvitation = (tx: Tx, id: string, roll: string) =>
  tx
    .delete(bellNews)
    .where(and(eq(bellNews.subject, subjectOf(id)), eq(bellNews.roll, roll)));

/** Starts the time of this player. It is a test like any other from here. */
export async function startChallenge(id: string) {
  return runAction(async (access) => {
    const roll = rollOf(access);
    return getScheduleDb().transaction(async (tx) => {
      const { row, entry, state, settled } = await holdChallenge(tx, roll, id);
      // They pressed twice, or it runs in another tab.
      if (entry.test) return { test: entry.test.id };
      if (settled || state !== "waiting")
        throw new ActionError("This challenge is over.", true);
      const gate = visibleQuestion(access);
      if (gate) {
        const open = await tx
          .select({ id: questions.id })
          .from(questions)
          .where(and(inArray(questions.id, row.questions), gate));
        if (open.length !== row.questions.length)
          throw new ActionError(
            "Unlock this course before joining this challenge.",
          );
      }
      await oneTestAtATime(tx, roll);
      const now = clock();
      const items = row.questions.map((question) => ({
        id: question,
        outOf: 1,
        answer: null,
        got: null,
      }));
      const [test] = await tx
        .insert(mockTests)
        .values({
          roll,
          courseCode: row.courseCode,
          title: "Challenge",
          items,
          startedAt: now,
          endsAt: new Date(now.getTime() + quickMinutes(items.length) * 60_000),
        })
        .returning({ id: mockTests.id });
      await tx
        .update(challengePlayers)
        .set({ testId: test.id })
        .where(own(id, roll));
      await forgetInvitation(tx, id, roll);
      return { test: test.id };
    });
  });
}

/** Says not now. The others go on without this player. */
export async function declineChallenge(id: string) {
  return runAction(async (access) => {
    const roll = rollOf(access);
    await getScheduleDb().transaction(async (tx) => {
      const { row, state } = await holdChallenge(tx, roll, id);
      if (state === "declined") return;
      if (state !== "waiting" || row.roll === roll)
        throw new ActionError("You can’t say no to this one any more.", true);
      await tx
        .update(challengePlayers)
        .set({ declinedAt: clock() })
        .where(own(id, roll));
      await forgetInvitation(tx, id, roll);
    });
    await settleChallenge(id, roll);
    return undefined;
  });
}

/** Takes a challenge back, as long as nobody else has started. */
export async function callOffChallenge(id: string) {
  return runAction(async (access) => {
    const roll = rollOf(access);
    await getScheduleDb().transaction(async (tx) => {
      const { row, challenge, settled } = await holdChallenge(tx, roll, id);
      if (row.roll !== roll)
        throw new ActionError("Only the one who sent it can do that.");
      if (settled) throw new ActionError("This challenge is over.", true);
      if (challenge.entries.some((one) => one.test && one.roll !== roll))
        throw new ActionError("Somebody has started already.", true);
      await tx.delete(challenges).where(eq(challenges.id, id));
      await tx.delete(bellNews).where(eq(bellNews.subject, subjectOf(id)));
    });
    return undefined;
  });
}
