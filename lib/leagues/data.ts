import "server-only";
import {
  and,
  desc,
  eq,
  gte,
  inArray,
  isNull,
  like,
  lt,
  max,
  min,
  sql,
} from "drizzle-orm";
import { getScheduleDb } from "@/db";
import { championships, leagueWeeks, xpDaily } from "@/db/schema";
import { clock } from "@/lib/clock";
import { addDays, todayInDhaka, weekStartFor } from "@/lib/schedule/dates";
import { studentDirectory } from "@/lib/student-directory";
import { loadLevels } from "@/lib/xp/data";
import { closeWeeks, rank, standings, type Ranked } from "./rules";

/** The first week that counts. A Saturday. */
const FIRST_WEEK = "2026-12-19";
const FIRST_PLACES = 20;

type Source = (typeof xpDaily.$inferSelect)["source"];
/** Topics and lessons are left out, because students mark them themselves. */
const SERIES_SOURCES: Source[] = [
  "focus",
  "steady",
  "championship",
  "report",
  "fix",
];
/** What means the same in every year. Add shared activities here. */
const SHARED_SOURCES: Source[] = ["focus", "report", "fix"];

type Db = Pick<ReturnType<typeof getScheduleDb>, "select" | "selectDistinctOn">;
const ofSeries = (series: string) => like(xpDaily.roll, series + "%");

/**
 * Closes the finished weeks of one series. Safe to run at any time. Pages call
 * `settleDue`, which marks the championships first.
 */
export async function settleLeagues(series: string, now = clock()) {
  const thisWeek = weekStartFor(todayInDhaka(now));
  const db = getScheduleDb();
  const nextWeek = async (db: Db) => {
    const [row] = await db
      .select({ week: max(leagueWeeks.week) })
      .from(leagueWeeks)
      .where(eq(leagueWeeks.seriesCode, series));
    return row?.week ? addDays(row.week, 7) : FIRST_WEEK;
  };
  const open = await nextWeek(db);
  if (open >= thisWeek) return;
  const earned = (from: string, until: string) =>
    and(
      ofSeries(series),
      inArray(xpDaily.source, SERIES_SOURCES),
      gte(xpDaily.day, from),
      lt(xpDaily.day, until),
    );
  // Without XP there is nothing to close, and the weeks stay open. This runs
  // for every page, so find that out before anyone has to wait for the lock.
  const some = await db
    .select({ day: xpDaily.day })
    .from(xpDaily)
    .where(earned(open, thisWeek))
    .limit(1);
  if (!some.length) return;
  await db.transaction(async (tx) => {
    await tx.execute(
      sql`select pg_advisory_xact_lock(hashtext(${"league:" + series}))`,
    );
    // Another visit may have closed them while this one waited.
    const from = await nextWeek(tx);
    // A closed week never changes, so it waits until its championship is marked.
    const [waiting] = await tx
      .select({ day: min(championships.day) })
      .from(championships)
      .where(
        and(
          eq(championships.seriesCode, series),
          isNull(championships.settledAt),
          lt(championships.day, thisWeek),
        ),
      );
    const until = waiting?.day ? weekStartFor(waiting.day) : thisWeek;
    if (from >= until) return;
    const days = await tx
      .select({
        roll: xpDaily.roll,
        day: xpDaily.day,
        amount: xpDaily.amount,
      })
      .from(xpDaily)
      .where(earned(from, until));
    if (!days.length) return;
    const weeks = new Map<string, Map<string, number>>();
    for (const { roll, day, amount } of days) {
      const week = weekStartFor(day);
      const scores = weeks.get(week) ?? new Map<string, number>();
      weeks.set(week, scores.set(roll, (scores.get(roll) ?? 0) + amount));
    }
    await tx
      .insert(leagueWeeks)
      .values(
        closeWeeks(weeks, await currentTiers(tx, series)).map((row) => ({
          ...row,
          seriesCode: series,
        })),
      )
      .onConflictDoNothing();
  });
}

/** Where each student of a series stands. Nobody listed is in the first. */
async function currentTiers(db: Db, series: string) {
  const rows = await db
    .selectDistinctOn([leagueWeeks.roll], {
      roll: leagueWeeks.roll,
      tier: leagueWeeks.nextTier,
    })
    .from(leagueWeeks)
    .where(eq(leagueWeeks.seriesCode, series))
    .orderBy(leagueWeeks.roll, desc(leagueWeeks.week));
  return new Map(rows.map(({ roll, tier }) => [roll, tier]));
}

function thisWeeksXp(week: string, sources: Source[], series?: string) {
  const xp = sql<number>`sum(${xpDaily.amount})`.mapWith(Number);
  return getScheduleDb()
    .select({ roll: xpDaily.roll, xp })
    .from(xpDaily)
    .where(
      and(
        series ? ofSeries(series) : undefined,
        inArray(xpDaily.source, sources),
        gte(xpDaily.day, week),
      ),
    )
    .groupBy(xpDaily.roll);
}

/** Adds the name, picture and level. The roll stands in for a missing name. */
async function withPeople<T extends Ranked>(rows: T[], viewer: string) {
  const [{ people }, levels] = await Promise.all([
    studentDirectory(viewer),
    loadLevels(rows.map((row) => row.roll)),
  ]);
  const byRoll = new Map(people.map((person) => [person.roll, person]));
  return rows.map((row) => ({
    ...row,
    name: byRoll.get(row.roll)?.name ?? row.roll,
    image: byRoll.get(row.roll)?.image ?? null,
    level: levels.get(row.roll) ?? 1,
  }));
}

/**
 * The league this student is in, as it stands now. Always the series of their
 * roll, also after a re-add. Run `settleDue` first.
 */
export async function loadStanding(roll: string, now = clock()) {
  const series = roll.slice(0, 2);
  const [scores, tiers] = await Promise.all([
    thisWeeksXp(weekStartFor(todayInDhaka(now)), SERIES_SOURCES, series),
    currentTiers(getScheduleDb(), series),
  ]);
  const tier = tiers.get(roll) ?? 1;
  const same = scores.filter((score) => (tiers.get(score.roll) ?? 1) === tier);
  return { tier, ...standings(same, tier) };
}

/** The same with names and pictures, and how their last week ended. */
export async function loadLeague(roll: string, now = clock()) {
  const week = weekStartFor(todayInDhaka(now));
  const [{ rows, ...standing }, before] = await Promise.all([
    loadStanding(roll, now),
    getScheduleDb()
      .select({
        place: leagueWeeks.place,
        tier: leagueWeeks.tier,
        nextTier: leagueWeeks.nextTier,
      })
      .from(leagueWeeks)
      .where(
        and(
          eq(leagueWeeks.roll, roll),
          eq(leagueWeeks.week, addDays(week, -7)),
        ),
      ),
  ]);
  return {
    week,
    ...standing,
    rows: await withPeople(rows, roll),
    /** How this student's last week ended. Nothing without XP in it. */
    last: before.at(0),
  };
}

/** The first places in the department, and this student's if it is lower. */
export async function loadDepartmentLeague(roll: string, now = clock()) {
  const week = weekStartFor(todayInDhaka(now));
  const ranked = rank(await thisWeeksXp(week, SHARED_SOURCES));
  const rows = await withPeople(
    ranked.filter((row, i) => i < FIRST_PLACES || row.roll === roll),
    roll,
  );
  return {
    week,
    count: ranked.length,
    own: rows.find((row) => row.roll === roll),
    first: rows.slice(0, FIRST_PLACES),
    lower: rows.slice(FIRST_PLACES),
  };
}
