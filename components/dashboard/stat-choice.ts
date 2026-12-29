/** The numbers a student can keep in view, in the order they stand. */
export const STATS = {
  level: "Level and XP",
  league: "League",
  week: "XP this week",
  cgpa: "CGPA",
  today: "Focus today",
  focus: "Focus this week",
} as const;
export type StatKey = keyof typeof STATS;

export const statKeys = Object.keys(STATS) as StatKey[];
/** One is enough beside every page. The sliders add the others. */
const USUAL: StatKey[] = ["level"];

// Read by the layout, so the sidebar is right on first paint.
export const STATS_COOKIE = "sidebar-stats";

/** What was chosen on this device. "none" is a choice too. */
export function readStats(saved: string | undefined): StatKey[] {
  if (!saved) return USUAL;
  const names = saved.split(".");
  return statKeys.filter((key) => names.includes(key));
}
export const writeStats = (chosen: StatKey[]) => chosen.join(".") || "none";
