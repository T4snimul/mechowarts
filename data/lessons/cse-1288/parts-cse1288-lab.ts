import {
  arrow,
  box,
  path,
  text,
  type Draw,
  type Look,
} from "@/lib/lessons/draw";

/** Rows of words around the middle of a shape. */
const words = (x: number, y: number, all: string | string[], look?: Look) =>
  [all]
    .flat()
    .map((one, i, { length }) =>
      text(x, y + (i - (length - 1) / 2) * 34, one, look),
    );

// ---- Shapes of a flowchart. Each stands around its middle (x, y). ----------

/** Start and stop. */
export const oval = (
  x: number,
  y: number,
  w: number,
  name: string,
  look?: Look,
  h = 48,
): Draw => [
  path(
    `M${x - w / 2 + h / 2} ${y - h / 2}h${w - h}a${h / 2} ${h / 2} 0 0 1 0 ${h}h${h - w}a${h / 2} ${h / 2} 0 0 1 0 ${-h}z`,
    look,
  ),
  text(x, y, name, look),
];
/** Reading and printing. */
export const slant = (
  x: number,
  y: number,
  w: number,
  name: string,
  look?: Look,
  h = 52,
): Draw => [
  path(
    `M${x - w / 2 + 11} ${y - h / 2}H${x + w / 2 + 11}L${x + w / 2 - 11} ${y + h / 2}H${x - w / 2 - 11}z`,
    look,
  ),
  text(x, y, name, look),
];
/** A step that works something out. */
export const step = (
  x: number,
  y: number,
  w: number,
  name: string | string[],
  look?: Look,
  h = 52,
): Draw => [box(x - w / 2, y - h / 2, w, h, [], look), words(x, y, name, look)];
/** A question with two ways out. */
export const diamond = (
  x: number,
  y: number,
  w: number,
  h: number,
  name: string | string[],
  look?: Look,
): Draw => [
  path(
    `M${x - w / 2} ${y}L${x} ${y - h / 2}L${x + w / 2} ${y}L${x} ${y + h / 2}z`,
    look,
  ),
  words(x, y, name, look),
];

// ---- Memory ----------------------------------------------------------------

/**
 * An array: boxes in a row, with the index below each. Box number i is the
 * part "c0", "c1" and so on. The indexes are the part "index".
 */
export const strip = (
  x: number,
  y: number,
  size: number,
  values: (string | number)[],
  look: (i: number) => Look = () => ({}),
  { h = 64, index = true, part = "c" } = {},
): Draw =>
  values.map((value, i) => [
    box(x + i * size, y, size, h, String(value), {
      part: `${part}${i}`,
      ...look(i),
    }),
    index
      ? text(x + (i + 0.5) * size, y + h + 24, String(i), {
          small: true,
          tone: "soft",
          part: `index ${part}${i}`,
        })
      : [],
  ]);

/** Points at a box from above, with a name on top. */
export const marker = (
  x: number,
  y: number,
  name: string,
  look?: Look,
): Draw => [text(x, y - 62, name, look), arrow(x, y - 42, x, y - 6, look)];

/** What the program prints. Line number i is the part "s1", "s2" and so on. */
export const screen = (
  x: number,
  y: number,
  w: number,
  lines: string[],
): Draw => [
  box(x, y, w, lines.length * 44 + 24),
  lines.map((one, i) =>
    text(x + 20, y + 34 + i * 44, one, { at: "start", part: `s${i + 1}` }),
  ),
];

/** Rounds what the page shows. */
export const tidy = (value: number, places = 2) =>
  Number(value.toFixed(places));

/** The lowest mark of each grade, out of 100. */
export const GRADES: [from: number, name: string][] = [
  [0, "F"],
  [40, "D"],
  [45, "C"],
  [50, "C+"],
  [55, "B-"],
  [60, "B"],
  [65, "B+"],
  [70, "A-"],
  [75, "A"],
  [80, "A+"],
];

export const isPalindrome = (word: string) =>
  word === [...word].reverse().join("");

/** A sheet of paper with a folded corner: a file and the lines in it. */
export const page = (
  x: number,
  y: number,
  w: number,
  h: number,
  lines: string[],
  look: Look = {},
  lookOf: (line: string, i: number) => Look = () => ({}),
): Draw => [
  path(
    `M${x} ${y}H${x + w - 26}L${x + w} ${y + 26}V${y + h}H${x}zM${x + w - 26} ${y}V${y + 26}H${x + w}`,
    look,
  ),
  lines.map((one, i) =>
    text(x + 22, y + 46 + i * 40, one, {
      at: "start",
      ...look,
      ...lookOf(one, i),
    }),
  ),
];
