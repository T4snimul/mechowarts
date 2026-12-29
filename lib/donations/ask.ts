import { taka } from "@/lib/notes/words";
import type { Upgrade } from "./upgrades";

const DAY = 86_400_000;
/** On a device: the first time after some days of use, then this often. */
export const FIRST_ASK = 3 * DAY;
export const NEXT_ASK = 14 * DAY;
/** Whoever gave, or says so, is left alone this long. */
const THANKED = 60 * DAY;

/** What the pop up says, or nothing when there is no reason to ask. */
export type Ask = {
  goal: string;
  /** How much of it is there, of the whole. */
  left: number;
  cost: number;
} | null;

export function whatToAsk(
  {
    number,
    left,
    own,
  }: {
    number: string | null;
    left: number;
    own: { state: string; at: Date }[];
  },
  next: Upgrade | undefined,
  now: Date,
): Ask {
  if (!number || !next || left >= next.cost) return null;
  const gave = own.some(
    ({ state, at }) =>
      state !== "refused" && now.getTime() - at.getTime() < THANKED,
  );
  if (gave) return null;
  return { goal: next.goal, left: Math.max(0, left), cost: next.cost };
}

/** "190 of 400 taka for Neon Launch" */
export const progressWords = ({ goal, left, cost }: NonNullable<Ask>) =>
  `${left.toLocaleString("en")} of ${taka(cost)} for ${goal}`;
