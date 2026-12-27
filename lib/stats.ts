import "server-only";
import { getScheduleDb } from "@/db";
import { settleDue } from "@/lib/championship/settle";
import { clock } from "@/lib/clock";
import { focusStats } from "@/lib/focus/data";
import { loadStanding } from "@/lib/leagues/data";
import { loadDegree, savedResults } from "@/lib/results/data";
import { results } from "@/lib/results/grades";
import type { ScheduleAccess } from "@/lib/schedule/access";
import { loadXp } from "@/lib/xp/data";

/** A student's own numbers, for the menu of every page. Only for them. */
export async function loadStats(access: ScheduleAccess, now = clock()) {
  const roll = access.studentId.slice("student:".length);
  await settleDue(roll.slice(0, 2), now);
  const [xp, league, focus, cgpa] = await Promise.all([
    loadXp(roll, now),
    loadStanding(roll, now),
    focusStats(roll, now),
    loadCgpa(access, roll, now),
  ]);
  return {
    level: xp.level,
    xp: xp.total,
    /** How far it is to the next level. */
    done: xp.done,
    size: xp.size,
    tier: league.tier,
    /** Nothing before the first XP of the week. */
    place: league.rows.find((row) => row.roll === roll)?.place,
    /** In hundredths. Nothing without results. */
    cgpa,
    focusMinutes: focus.minutes,
  };
}
export type Stats = Awaited<ReturnType<typeof loadStats>>;

async function loadCgpa(access: ScheduleAccess, roll: string, now: Date) {
  const saved = await savedResults(getScheduleDb(), roll);
  if (!saved.length) return;
  const { courses } = await loadDegree(access, now);
  const grades = new Map(saved.map((row) => [row.level, row.grades]));
  return results(courses, grades).at(-1)?.cgpa;
}
