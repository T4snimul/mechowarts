import { arrow, box, type Draw } from "@/lib/lessons/draw";

/** A number that is shown, without the dust of the computer. */
export const tidy = (value: number, digits = 1) =>
  Number(value.toFixed(digits));

export type Tier = {
  words: string | string[];
  width: number;
  part?: string;
  tone?: "ink" | "action" | "soft";
};

/**
 * Boxes stacked down the middle, each narrower than the one below it. An arrow
 * joins each box to the next one down.
 */
export function tiers(
  rows: Tier[],
  { top = 30, h = 70, gap = 16, arrows = true } = {},
): Draw {
  return rows.flatMap((row, i) => {
    const x = (680 - row.width) / 2;
    const y = top + i * (h + gap);
    return [
      arrows && i
        ? arrow(340, y - gap + 3, 340, y - 3, {
            part: row.part,
            tone: row.tone,
          })
        : [],
      box(x, y, row.width, h, row.words, {
        part: row.part,
        tone: row.tone,
      }),
    ];
  });
}
