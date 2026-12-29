import "server-only";
import { and, desc, eq, max, sql } from "drizzle-orm";
import { getScheduleDb } from "@/db";
import { donations } from "@/db/schema";

export const verified = eq(donations.state, "verified");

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

/** Whoever did not choose to stay unnamed. */
export const namedDonors = async () =>
  (await loadDonors()).filter(({ hidden }) => !hidden).map(({ roll }) => roll);

/** Somebody gave something, and it arrived. */
export const isDonor = async (roll: string) =>
  (await getScheduleDb().$count(
    donations,
    and(eq(donations.roll, roll), verified),
  )) > 0;
