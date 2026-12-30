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
/** A break is at most one turn of the dial, in minutes. */
export const SHORTEST_BREAK = 1;
export const LONGEST_BREAK = 60;
/** How long a timer may go on after its time is up, in minutes. */
export const LONGEST_EXTRA = 60;
/** The longest session that can be added by hand, in minutes. */
export const LONGEST_ADDED = 480;
/**
 * Whether a session of the timer still earns XP after a correction. More time,
 * or another time of day, is only the word of the student.
 */
export const keepsXp = (before: number, after: number, sameEnd: boolean) =>
  sameEnd && after <= before;
/** How many days of sessions a student can see and change, with today. */
export const RECENT_DAYS = 7;
/** Begun minutes count, so somebody who joins sees the whole time that is left. */
export const minutesLeft = (end: number, now: number) =>
  Math.ceil(Math.max(0, end - now) / 60_000);
/** The time that is left, or with a plus the extra time since it was up. */
export function countdown(ms: number) {
  const seconds = ms < 0 ? Math.floor(-ms / 1000) : Math.ceil(ms / 1000);
  const time = [Math.floor(seconds / 60), seconds % 60]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");
  return ms < 0 ? "+" + time : time;
}
