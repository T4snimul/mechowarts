import "server-only";
import { eq, inArray, sql } from "drizzle-orm";
import type { getScheduleDb } from "@/db";
import {
  calendarChanges,
  classTests,
  courses,
  finalExams,
  privateFinalResults,
  privateResults,
  semesters,
  weeklyMeetings,
} from "@/db/schema";
import { ActionError } from "./checks";
import { scheduleDiff, stored } from "./edits";
import type { SemesterData } from "./types";

type Tx = Parameters<
  Parameters<ReturnType<typeof getScheduleDb>["transaction"]>[0]
>[0];

const ids = (rows: { id: string }[]) => rows.map(({ id }) => id);
const changed = <T extends { version: unknown }>(table: T) => ({
  version: sql`${table.version} + 1`,
  updatedAt: new Date(),
});

/** Nobody may lose a mark because the test or exam it is for went away. */
async function checkMarks(tx: Tx, tests: string[], finals: string[]) {
  const [test] = tests.length
    ? await tx
        .select({ id: privateResults.classTestId })
        .from(privateResults)
        .where(inArray(privateResults.classTestId, tests))
        .limit(1)
    : [];
  if (test)
    throw new ActionError(
      "A class test you removed has saved student results, so it has to stay.",
    );
  const [final] = finals.length
    ? await tx
        .select({ id: privateFinalResults.finalExamId })
        .from(privateFinalResults)
        .where(inArray(privateFinalResults.finalExamId, finals))
        .limit(1)
    : [];
  if (final)
    throw new ActionError(
      "An exam you deleted has saved student marks, so it has to stay.",
    );
}

/**
 * Writes the rows that differ between the saved semester and the draft of it,
 * and raises the version of the semester once. What is gone goes first, because
 * something new can take its place.
 */
export async function writeDraft(
  tx: Tx,
  before: SemesterData,
  after: SemesterData,
) {
  const diff = scheduleDiff(before, after);
  const { meetings, changes, tests, finals, vacations, labFinals } = diff;
  const semesterId = before.semester.id;
  await checkMarks(tx, ids(tests.removed), ids(finals.removed));

  if (changes.removed.length)
    await tx
      .delete(calendarChanges)
      .where(inArray(calendarChanges.id, ids(changes.removed)));
  if (tests.removed.length)
    await tx
      .delete(classTests)
      .where(inArray(classTests.id, ids(tests.removed)));
  if (finals.removed.length)
    await tx
      .delete(finalExams)
      .where(inArray(finalExams.id, ids(finals.removed)));

  for (const row of diff.courses.changed)
    await tx
      .update(courses)
      .set({ ...stored.course(row), ...changed(courses) })
      .where(eq(courses.id, row.id));

  for (const row of meetings.changed)
    await tx
      .update(weeklyMeetings)
      .set({ ...stored.meeting(row), ...changed(weeklyMeetings) })
      .where(eq(weeklyMeetings.id, row.id));
  if (meetings.added.length)
    await tx
      .insert(weeklyMeetings)
      .values(
        meetings.added.map((row) => ({ id: row.id, ...stored.meeting(row) })),
      );

  for (const row of changes.changed)
    await tx
      .update(calendarChanges)
      .set({ ...stored.change(row), ...changed(calendarChanges) })
      .where(eq(calendarChanges.id, row.id));
  if (changes.added.length)
    await tx.insert(calendarChanges).values(
      changes.added.map((row) => ({
        id: row.id,
        semesterId,
        ...stored.change(row),
      })),
    );
  if (meetings.removed.length)
    await tx
      .delete(weeklyMeetings)
      .where(inArray(weeklyMeetings.id, ids(meetings.removed)));

  const teacherOf = new Map(
    before.classTests.map((test) => [test.id, test.teacherAssignmentId]),
  );
  const handedOver = tests.changed.filter(
    (test) => teacherOf.get(test.id) !== test.teacherAssignmentId,
  );
  // Two tests can swap teachers. Out of the way first, or their numbers meet.
  if (handedOver.length > 1)
    await tx
      .update(classTests)
      .set({ slotNumber: sql`${classTests.slotNumber} + 100000` })
      .where(inArray(classTests.id, ids(handedOver)));
  for (const row of tests.changed)
    await tx
      .update(classTests)
      .set({
        ...stored.test(row),
        slotNumber: row.slotNumber,
        ...changed(classTests),
      })
      .where(eq(classTests.id, row.id));
  if (tests.added.length)
    await tx.insert(classTests).values(
      tests.added.map((row) => ({
        id: row.id,
        slotNumber: row.slotNumber,
        ...stored.test(row),
      })),
    );

  for (const row of finals.changed)
    await tx
      .update(finalExams)
      .set({ ...stored.final(row), ...changed(finalExams) })
      .where(eq(finalExams.id, row.id));
  if (finals.added.length)
    await tx
      .insert(finalExams)
      .values(
        finals.added.map((row) => ({ id: row.id, ...stored.final(row) })),
      );

  const plan = after.semester.labFinals;
  await tx
    .update(semesters)
    .set({
      ...(vacations && { vacations: after.semester.vacations }),
      ...(labFinals &&
        plan && {
          labFinals: {
            ...plan,
            viva: plan.viva && { ...plan.viva, room: plan.viva.room.trim() },
          },
        }),
      ...changed(semesters),
    })
    .where(eq(semesters.id, semesterId));
}
