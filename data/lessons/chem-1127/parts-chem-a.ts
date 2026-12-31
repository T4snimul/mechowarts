/** Helpers shared by the Chem 1127 lessons of chem-a. */

/** A number for a formula, without zeros that say nothing. */
export const tidy = (value: number, places = 1) =>
  Number(value.toFixed(places));

/** Pressure and temperature in the water phase diagram, logs not needed. */
export const clamp = (value: number, low: number, high: number) =>
  Math.min(high, Math.max(low, value));
