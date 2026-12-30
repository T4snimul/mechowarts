import {
  box,
  circle,
  path,
  text,
  type Draw,
  type Look,
} from "@/lib/lessons/draw";

/** Rows of numbers, one in each cell. Each cell is a part: name, row, column. */
export const grid = (
  x: number,
  y: number,
  size: number,
  rows: number[][],
  partOf: (row: number, column: number) => string,
  look: (row: number, column: number) => Look = () => ({}),
): Draw =>
  rows.map((row, i) =>
    row.map((value, j) =>
      box(x + j * size, y + i * size, size, size, String(value), {
        part: partOf(i, j),
        ...look(i, j),
      }),
    ),
  );

/** What the program prints, line by line. Each line is a part: "s1", "s2". */
export const screen = (
  x: number,
  y: number,
  w: number,
  lines: string[],
): Draw => [
  box(x, y, w, lines.length * 46 + 24),
  lines.map((one, i) =>
    text(x + 18, y + 35 + i * 46, one, {
      at: "start",
      part: `s${i + 1}`,
    }),
  ),
];

/** The ring of all int numbers: zero on top, the jump at the bottom. */
export const RING = { x: 340, y: 215, r: 118 };
export const numberRing = (look: Look = {}): Draw => {
  const { x, y, r } = RING;
  return [
    circle(x, y, r, [], look),
    path(`M${x} ${y - r - 12}v24M${x} ${y + r - 12}v24`, look),
  ];
};
/** Where a number stands on it. */
export const onRing = (value: number): [number, number] => {
  const turn = (value / 2 ** 31) * Math.PI;
  return [RING.x + RING.r * Math.sin(turn), RING.y - RING.r * Math.cos(turn)];
};
