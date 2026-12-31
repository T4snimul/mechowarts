import { box, text, type Draw, type Look } from "@/lib/lessons/draw";

/** Round a number for what the page shows. */
export const tidy = (value: number, places = 2) =>
  Number(value.toFixed(places));

/** A row of bit boxes, each with its bit inside and a weight below. */
export function bits(
  x: number,
  y: number,
  w: number,
  h: number,
  gap: number,
  values: string[],
  look: Look = {},
  weights: string[] = [],
): Draw {
  return values.map((value, i) => {
    const left = x + i * (w + gap);
    return [
      box(left, y, w, h, value, look),
      weights[i]
        ? text(left + w / 2, y + h + 26, weights[i], {
            small: true,
            ...look,
          })
        : [],
    ];
  });
}
