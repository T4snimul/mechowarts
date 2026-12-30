/** The parts of Today that fold on a phone. */
const SECTIONS = [
  "submissions",
  "classes",
  "learn",
  "focus",
  "machine",
] as const;
export type TodaySection = (typeof SECTIONS)[number];

// Read by the page, so what is folded stays folded on first paint.
export const FOLD_COOKIE = "today-folded";

export function readFolded(saved: string | undefined): TodaySection[] {
  const names = saved?.split(".") ?? [];
  return SECTIONS.filter((name) => names.includes(name));
}
export const writeFolded = (folded: TodaySection[]) => folded.join(".");
