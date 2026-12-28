import "server-only";
import { and, eq, gt, inArray, isNull, sql } from "drizzle-orm";
import {
  mockTests,
  questions,
  questionTries,
  type MockItem,
} from "@/db/schema";
import { heldQuestions } from "@/lib/championship/held";
import { clock } from "@/lib/clock";
import { ActionError } from "@/lib/schedule/run-action";
import type { Tx } from "./change";
import { isRight } from "./marking";

/** Refuses to start a test while another one runs, also when pressed twice. */
export async function oneTestAtATime(tx: Tx, roll: string) {
  await tx.execute(
    sql`select pg_advisory_xact_lock(hashtext(${"mock:" + roll}))`,
  );
  const [running] = await tx
    .select({ id: mockTests.id })
    .from(mockTests)
    .where(
      and(
        eq(mockTests.roll, roll),
        isNull(mockTests.finishedAt),
        gt(mockTests.endsAt, clock()),
      ),
    );
  if (running)
    throw new ActionError(
      "You are already taking a test. Finish it first, under My tests.",
    );
}

/** Marks what the computer can and ends the test. Hold its row first. */
export async function closeTest(
  tx: Tx,
  { id, roll }: Pick<typeof mockTests.$inferSelect, "id" | "roll">,
  answered: MockItem[],
) {
  const keys = await tx
    .select({
      id: questions.id,
      kind: questions.kind,
      answerIndex: questions.answerIndex,
      answerValue: questions.answerValue,
      tolerancePercent: questions.tolerancePercent,
      unit: questions.unit,
    })
    .from(questions)
    .where(
      inArray(
        questions.id,
        answered.map((item) => item.id),
      ),
    );
  const items = answered.map((item) => {
    const key = keys.find((key) => key.id === item.id);
    const right = key ? isRight(key, item.answer) : null;
    return right === null ? item : { ...item, got: right ? item.outOf : 0 };
  });
  await tx
    .update(mockTests)
    .set({ items, finishedAt: clock() })
    .where(eq(mockTests.id, id));
  // Only what was answered counts as tried. A question of a championship
  // that is open doesn't: "To try again" would say how it went.
  const held = await heldQuestions(
    items.map((item) => item.id),
    tx,
  );
  const tried = items.filter(
    (item) => item.got !== null && item.answer !== null && !held.has(item.id),
  );
  if (tried.length)
    await tx
      .insert(questionTries)
      .values(
        tried.map((item) => ({
          roll,
          questionId: item.id,
          right: !!item.got,
        })),
      )
      .onConflictDoUpdate({
        target: [questionTries.roll, questionTries.questionId],
        set: { right: sql`excluded.right`, triedAt: sql`now()` },
      });
}
