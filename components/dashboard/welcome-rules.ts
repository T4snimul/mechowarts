import { GENDER_FIELD } from "@/lib/gender";

/** Set by "Do this later". Read by the layout. */
export const WELCOME_COOKIE = "welcome-later";
export const LATER_DAYS = 7;

export type WelcomeAsks = { gender: boolean; details: boolean };

/** What a student has not told yet. Nothing once they answered all of it. */
export function whatToAsk(rows: { fieldKey: string }[]): WelcomeAsks | null {
  const has = (key: string) => rows.some(({ fieldKey }) => fieldKey === key);
  // Saving a profile, even an empty one, saves who can see it.
  const asks = { gender: !has(GENDER_FIELD), details: !has("profile") };
  return asks.gender || asks.details ? asks : null;
}
