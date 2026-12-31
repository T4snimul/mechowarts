/**
 * Money that arrived, questions and album photos outlive a deleted account.
 * They then have an "x" and six random signs where the roll number was.
 */
export const isDeletedRoll = (roll: string) => roll.startsWith("x");

/** What to show for a roll that has no name. */
export const rollName = (roll: string) =>
  isDeletedRoll(roll) ? "Deleted account" : roll;
