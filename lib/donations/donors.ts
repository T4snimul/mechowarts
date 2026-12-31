import "server-only";
import { and, desc, eq, isNull, max, sql } from "drizzle-orm";
import { getScheduleDb } from "@/db";
import { donations } from "@/db/schema";
import { adminRoll, isAdminRoll } from "@/lib/schedule/config";

/** Money for a course, a semester or storage is here too, but is no donation. */
export const isDonation = and(
  isNull(donations.course),
  isNull(donations.semester),
  isNull(donations.storageMb),
);

export const verified = and(isDonation, eq(donations.state, "verified"));

/** Everyone whose donation arrived, the latest first. */
export const loadDonors = () =>
  getScheduleDb()
    .select({
      roll: donations.roll,
      amount: sql<number>`sum(${donations.amount})::int`,
      // What they chose last counts for all of it.
      hidden: sql<boolean>`(array_agg(${donations.hidden} order by ${donations.createdAt} desc))[1]`,
    })
    .from(donations)
    .where(verified)
    .groupBy(donations.roll)
    .orderBy(desc(max(donations.createdAt)));

/**
 * Who shows the Supporter badge: whoever gave and did not choose to stay
 * unnamed, and the administrator.
 */
export async function shownSupporters() {
  const donors = await loadDonors();
  const admin = adminRoll();
  const shown = donors.filter(({ hidden }) => !hidden).map(({ roll }) => roll);
  // One who gave without a name stays unnamed.
  return admin && !donors.some(({ roll }) => roll === admin)
    ? [...shown, admin]
    : shown;
}

/**
 * Whether somebody has what donors get: a donation of theirs arrived, or they
 * are the administrator, who has every perk.
 */
export const hasPerks = async (roll: string) =>
  isAdminRoll(roll) ||
  (await getScheduleDb().$count(
    donations,
    and(eq(donations.roll, roll), verified),
  )) > 0;
