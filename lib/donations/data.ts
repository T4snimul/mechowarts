import "server-only";
import { rollName } from "@/lib/deleted-roll";
import {
  and,
  count,
  desc,
  eq,
  exists,
  isNotNull,
  lt,
  max,
  not,
  or,
  sql,
} from "drizzle-orm";
import { getScheduleDb } from "@/db";
import {
  bkashMessages,
  donationCosts,
  donations,
  donationSettings,
  donationVotes,
} from "@/db/schema";
import type { ScheduleAccess } from "@/lib/schedule/access";
import { adminRoll, isAdminRoll } from "@/lib/schedule/config";
import { studentDirectory } from "@/lib/student-directory";
import { isDonation, loadDonors, verified } from "./donors";

export async function loadDonations(access: ScheduleAccess) {
  const db = getScheduleDb();
  const roll = access.studentId.slice("student:".length);
  const admin = adminRoll();
  const [settings, donors, own, votes, costs, { people }] = await Promise.all([
    loadSettings(),
    loadDonors(),
    db
      .select({
        id: donations.id,
        amount: donations.amount,
        trxId: donations.trxId,
        state: donations.state,
        at: donations.createdAt,
      })
      .from(donations)
      .where(and(eq(donations.roll, roll), isDonation))
      .orderBy(desc(donations.createdAt))
      .limit(20),
    db
      .select({ roll: donationVotes.roll, upgrade: donationVotes.upgrade })
      .from(donationVotes)
      // Money that turns out not to have arrived takes its vote with it.
      .where(
        or(
          exists(
            db
              .select({ id: donations.id })
              .from(donations)
              .where(and(eq(donations.roll, donationVotes.roll), verified)),
          ),
          admin ? eq(donationVotes.roll, admin) : undefined,
        ),
      ),
    db.select().from(donationCosts).orderBy(desc(donationCosts.createdAt)),
    studentDirectory(),
  ]);
  const names = new Map(people.map((person) => [person.roll, person.name]));
  const given = donors.reduce((sum, { amount }) => sum + amount, 0);
  const tally: Partial<Record<string, number>> = {};
  for (const { upgrade } of votes) tally[upgrade] = (tally[upgrade] ?? 0) + 1;
  return {
    number: settings?.number ?? null,
    autoVerify: settings?.autoVerify ?? true,
    given,
    left: given - costs.reduce((sum, { amount }) => sum + amount, 0),
    /** Without the amounts, so nobody is measured by them. */
    donors: donors
      .filter(({ hidden }) => !hidden)
      .map((donor) => names.get(donor.roll) ?? donor.roll),
    unnamed: donors.filter(({ hidden }) => hidden).length,
    own,
    /** Whether they have what donors get, as `hasPerks` decides it. */
    perks: isAdminRoll(roll) || donors.some((donor) => donor.roll === roll),
    votes: tally,
    vote: votes.find((vote) => vote.roll === roll)?.upgrade,
    costs,
  };
}
export type Donations = Awaited<ReturnType<typeof loadDonations>>;

async function loadSettings() {
  const [row] = await getScheduleDb().select().from(donationSettings);
  return row;
}

/** Money for courses, semesters and storage, or donations. */
const kindOf = (courses: boolean) => (courses ? not(isDonation!) : isDonation);

/**
 * What only the administrator sees: payments to check and how it is set up.
 * Those for courses are on their own page.
 */
export async function loadDonationWork(courses = false) {
  const db = getScheduleDb();
  const [settings, waiting, decided, messages, { people }] = await Promise.all([
    loadSettings(),
    db
      .select({
        id: donations.id,
        roll: donations.roll,
        course: donations.course,
        semester: donations.semester,
        storageMb: donations.storageMb,
        amount: donations.amount,
        trxId: donations.trxId,
        at: donations.createdAt,
        poisha: bkashMessages.poisha,
      })
      .from(donations)
      .leftJoin(bkashMessages, eq(bkashMessages.trxId, donations.trxId))
      .where(and(eq(donations.state, "waiting"), kindOf(courses)))
      .orderBy(donations.createdAt)
      .limit(100),
    db
      .select({
        id: donations.id,
        roll: donations.roll,
        course: donations.course,
        semester: donations.semester,
        storageMb: donations.storageMb,
        amount: donations.amount,
        trxId: donations.trxId,
        state: donations.state,
        at: donations.decidedAt,
      })
      .from(donations)
      .where(and(isNotNull(donations.decidedBy), kindOf(courses)))
      .orderBy(desc(donations.decidedAt))
      .limit(10),
    // Money that arrived and that nobody has written down.
    db
      .select({
        trxId: bkashMessages.trxId,
        poisha: bkashMessages.poisha,
        phone: bkashMessages.phone,
        at: bkashMessages.createdAt,
      })
      .from(bkashMessages)
      .where(
        sql`not exists (select 1 from ${donations} d where d.trx_id = ${bkashMessages.trxId} and d.state <> 'refused')`,
      )
      .orderBy(desc(bkashMessages.createdAt))
      .limit(20),
    studentDirectory(),
  ]);
  const names = new Map(people.map(({ roll, name }) => [roll, name]));
  const named = <T extends { roll: string }>(row: T) => ({
    ...row,
    name: names.get(row.roll) ?? rollName(row.roll),
  });
  return {
    number: settings?.number ?? "",
    secretEnd: settings?.secretEnd ?? null,
    heardAt: settings?.heardAt ?? null,
    autoVerify: settings?.autoVerify ?? true,
    waiting: waiting.map(named),
    decided: decided.map(named),
    messages,
  };
}
export type DonationWork = Awaited<ReturnType<typeof loadDonationWork>>;

/**
 * The message often comes a moment after the student, so give it some time.
 * While auto verification is off there is nothing to wait for.
 */
const PATIENCE = 5 * 60_000;

export async function donationsToCheck(courses = false) {
  const [row] = await getScheduleDb()
    .select({ count: count(), at: max(donations.createdAt) })
    .from(donations)
    .where(
      and(
        eq(donations.state, "waiting"),
        kindOf(courses),
        or(
          lt(donations.createdAt, new Date(Date.now() - PATIENCE)),
          sql`exists (select 1 from ${donationSettings} s where not s.auto_verify)`,
        ),
      ),
    );
  return { count: row.count, at: row.at?.getTime() ?? 0 };
}
