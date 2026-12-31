import "server-only";
import { randomBytes } from "node:crypto";
import { and, eq, inArray, ne, sql } from "drizzle-orm";
import type { PgColumn, PgTable } from "drizzle-orm/pg-core";
import * as t from "@/db/schema";
import { tellOwnerGone, type Tx } from "@/lib/notes/buyers";
import { pageKey } from "@/lib/notes/words";
import { leaveWall } from "@/lib/wall/blood";
import { photoKeys } from "@/lib/wall/rules";

/** Rows about the student alone. They go. */
export const ERASED: PgColumn[] = [
  t.studentRoles.roll,
  t.studentPlacements.roll,
  t.rollAccounts.roll,
  t.studentProfileFields.roll,
  t.rollAttempts.roll,
  t.studentDataLinks.roll,
  t.studentPresence.roll,
  t.friendships.fromRoll,
  t.friendships.toRoll,
  t.chatMembers.roll,
  // Both ways, or whoever signs up with the roll next could read them.
  t.chatMessages.sender,
  t.chatMessages.recipient,
  t.focusSessions.roll,
  t.topicXp.roll,
  t.semesterResults.roll,
  t.lessonSteps.roll,
  t.lessonReviews.roll,
  t.leagueWeeks.roll,
  t.questionSeen.roll,
  t.questionTries.roll,
  t.questionSaves.roll,
  // Before the mock tests, which they point to.
  t.challengePlayers.roll,
  t.mockTests.roll,
  t.championshipEntries.roll,
  t.studentBadges.roll,
  t.pushSubscriptions.roll,
  t.bellNews.roll,
  t.notificationStates.roll,
  t.notes.roll,
  t.workplaces.roll,
  t.donationVotes.roll,
  t.wallPhotos.roll,
  t.wallPosts.roll,
];

/** Rows others still need. They stay, but no longer say who it was. */
export const UNNAMED: PgColumn[] = [
  t.chatGroups.creator,
  t.questions.writtenBy,
  t.questions.checkedBy,
  t.questionFigures.addedBy,
  t.questionFixes.roll,
  t.questionFixes.undoneBy,
  t.questionReports.roll,
  t.questionReports.closedBy,
  t.challenges.roll,
  t.memories.roll,
  t.workplaces.savedBy,
  // Only money that arrived. The rest is deleted.
  t.notePurchases.roll,
  t.donations.roll,
  t.donations.decidedBy,
  // Only blood that was given. Other offers are deleted.
  t.bloodDonors.roll,
];

/** Google takes the address off the calendar first. Then the row goes too. */
export const LATER: PgColumn[] = [t.googleCalendarPeople.roll];

/** Marks and attendance, by "student:" and the roll, or by an older login. */
export const BY_LOGIN: PgColumn[] = [
  t.seriesRepresentatives.clerkUserId,
  t.privateTopicProgress.userId,
  t.privateSlideProgress.userId,
  t.privateResults.clerkUserId,
  t.privateFinalResults.clerkUserId,
  t.attendance.userId,
  t.privateSubmissions.userId,
];

/**
 * Erases what belongs to a roll number. Returns the files to delete from the
 * storage. A new table with a roll in it has to be in one of the lists above.
 */
export async function eraseStudent(tx: Tx, roll: string, googleId?: string) {
  const key = "student:" + roll;
  await tx.execute(sql`select pg_advisory_xact_lock(hashtext(${key}))`);

  const logins = await tx
    .select({ id: t.studentDataLinks.accountId })
    .from(t.studentDataLinks)
    .where(eq(t.studentDataLinks.roll, roll));
  const ids = [key, ...logins.map(({ id }) => id)];
  if (googleId) ids.push(googleId);

  const pages = await tx
    .select({ note: t.notePages.noteId, page: t.notePages.page })
    .from(t.notePages)
    .innerJoin(t.notes, eq(t.notes.id, t.notePages.noteId))
    .where(eq(t.notes.roll, roll));
  await tellOwnerGone(tx, roll);
  const photos = await leaveWall(tx, roll);

  // A challenge needs two. Its result has nobody to compare with otherwise.
  const mine = tx
    .select({ id: t.challengePlayers.challengeId })
    .from(t.challengePlayers)
    .where(eq(t.challengePlayers.roll, roll));
  const alone = await tx
    .delete(t.challenges)
    .where(
      and(
        inArray(t.challenges.id, mine),
        sql`(select count(*) from challenge_players p where p.challenge_id = ${t.challenges.id}) < 3`,
      ),
    )
    .returning({ id: t.challenges.id });
  if (alone.length)
    await tx.delete(t.bellNews).where(
      inArray(
        t.bellNews.subject,
        alone.map(({ id }) => "challenge:" + id),
      ),
    );

  // Money that never arrived says nothing to anybody.
  await tx
    .delete(t.donations)
    .where(and(eq(t.donations.roll, roll), ne(t.donations.state, "verified")));
  await tx
    .delete(t.notePurchases)
    .where(
      and(eq(t.notePurchases.roll, roll), ne(t.notePurchases.state, "paid")),
    );
  await tx
    .update(t.donations)
    .set({ hidden: true })
    .where(eq(t.donations.roll, roll));

  for (const column of BY_LOGIN)
    await tx.delete(column.table as PgTable).where(inArray(column, ids));
  for (const column of ERASED)
    await tx.delete(column.table as PgTable).where(eq(column, roll));

  // The same for all rows, so that one person still counts as one.
  const unnamed = "x" + randomBytes(3).toString("hex");
  for (const column of UNNAMED)
    await tx
      .update(column.table as PgTable)
      .set({ [keyOf(column)]: unnamed })
      .where(eq(column, roll));

  // Nobody is left in these.
  await tx
    .delete(t.chatGroups)
    .where(
      and(
        eq(t.chatGroups.creator, unnamed),
        sql`not exists (select 1 from chat_members m where m.group_id = ${t.chatGroups.id})`,
      ),
    );
  await tx
    .update(t.googleCalendarPeople)
    .set({ email: null, updatedAt: new Date() })
    .where(eq(t.googleCalendarPeople.roll, roll));

  return [
    ...pages.map(({ note, page }) => pageKey(note, page)),
    ...photos.flatMap((id) => Object.values(photoKeys(id))),
  ];
}

/** The name of a column in the schema, which is not the one in the database. */
function keyOf(column: PgColumn) {
  const found = Object.entries(column.table).find(([, one]) => one === column);
  if (!found) throw new Error("A column without a table.");
  return found[0];
}
