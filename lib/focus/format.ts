export function duration(minutes: number) {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return [hours && hours + " h", (rest || !hours) && rest + " min"]
    .filter(Boolean)
    .join(" ");
}
/** The shortest session, in minutes. With less left, nobody can join one. */
export const SHORTEST = 5;
/** The longest one, in minutes: two turns of the dial. */
export const LONGEST = 120;
/** The longest session that can be added by hand, in minutes. */
export const LONGEST_ADDED = 480;
/** How many days of sessions a student can see and change, with today. */
export const RECENT_DAYS = 7;
/** Begun minutes count, so somebody who joins sees the whole time that is left. */
export const minutesLeft = (end: number, now: number) =>
  Math.ceil(Math.max(0, end - now) / 60_000);
export function countdown(ms: number) {
  const seconds = Math.ceil(Math.max(ms, 0) / 1000);
  return [Math.floor(seconds / 60), seconds % 60]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");
}
