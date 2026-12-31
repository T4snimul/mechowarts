import {
  arrow,
  cell,
  circle,
  dot,
  line,
  path,
  resistor,
  text,
  type Draw,
  type Look,
} from "@/lib/lessons/draw";
import { battery, sign } from "../eee-1287/parts-eee-a";

/** A number as we write it on paper, without a long tail. */
export const tidy = (value: number, digits = 2) =>
  Number(value.toFixed(digits));

/**
 * A voltmeter on both ends of a part that lies between `x1` and `x2` on a wire
 * at `y`. `off` is how far it hangs away from the wire: below, or above when
 * it is negative.
 */
export const beside = (
  x1: number,
  x2: number,
  y: number,
  off: number,
  look: Look = {},
): Draw => {
  const mid = (x1 + x2) / 2;
  return [
    path(
      `M${x1} ${y}V${y + off}H${mid - 26}M${mid + 26} ${y + off}H${x2}V${y}`,
      look,
    ),
    circle(mid, y + off, 26, "V", look),
    dot(x1, y, look),
    dot(x2, y, look),
  ];
};

/** The same for a part that runs down from `y1` to `y2` at `x`. */
export const besideDown = (
  x: number,
  y1: number,
  y2: number,
  off: number,
  look: Look = {},
): Draw => {
  const mid = (y1 + y2) / 2;
  return [
    path(
      `M${x} ${y1}H${x + off}V${mid - 26}M${x + off} ${mid + 26}V${y2}H${x}`,
      look,
    ),
    circle(x + off, mid, 26, "V", look),
    dot(x, y1, look),
    dot(x, y2, look),
  ];
};

/** The knob of a supply: an arrow through a battery that stands at `x`. */
export const turnable = (x: number, y: number, look: Look = {}): Draw =>
  arrow(x - 34, y + 34, x + 36, y - 36, look);

/** The supply of the bench, with the arrow of its knob. Plus is on top. */
export const supply = (
  x: number,
  y: number,
  length: number,
  name: string,
  look: Look = {},
): Draw => {
  const mid = y + length / 2;
  return [
    cell(x, y, length, "", { down: true, ...look }),
    sign(x - 22, mid - 32, true, look),
    sign(x + 22, mid + 32, false, look),
    turnable(x, mid, look),
    name ? text(x - 46, mid, name, { at: "end", ...look }) : [],
  ];
};

/** A variable resistor that runs down, with an arrow through it. */
export const pot = (
  x: number,
  y: number,
  length: number,
  name: string,
  look: Look & { other?: boolean } = {},
): Draw => [
  resistor(x, y, length, name, { down: true, ...look }),
  arrow(x - 26, y + length / 2 + 30, x + 24, y + length / 2 - 30, {
    part: look.part,
    tone: look.tone,
  }),
];

/** Where a hole of the breadboard is. Rows 0 to 4 are above the groove. */
export const hole = (column: number, row: number): [number, number] => [
  58 + column * 47,
  70 + row * 32 + (row > 4 ? 40 : 0),
];

/**
 * A breadboard with 13 columns. Its five holes below each other are one. Holes
 * under a word are left out: `empty` says which.
 */
export const breadboard = (
  empty: (column: number, row: number) => boolean = () => false,
): Draw => [
  path("M20 40h640v360h-640z", { part: "board" }),
  path("M20 238h640", { part: "board", tone: "soft" }),
  Array.from({ length: 13 }, (_, column) =>
    Array.from({ length: 10 }, (_, row) => {
      const [x, y] = hole(column, row);
      if (empty(column, row)) return [];
      return path(`M${x - 4} ${y - 4}h8v8h-8z`, {
        part: "board",
        tone: "soft",
        fill: true,
      });
    }),
  ),
];

/** The five holes of one column, which are one piece of metal inside. */
export const strip = (
  column: number,
  lower: boolean,
  look: Look = {},
): Draw => {
  const [x, y] = hole(column, lower ? 5 : 0);
  return path(`M${x - 15} ${y - 16}h30v160h-30z`, look);
};

/** A resistor as it looks, between two holes of the same row. */
export const real = (
  from: number,
  to: number,
  row: number,
  look: Look = {},
): Draw => {
  const [x1, y] = hole(from, row);
  const [x2] = hole(to, row);
  const mid = (x1 + x2) / 2;
  return [
    line(x1, y, mid - 34, y, look),
    line(mid + 34, y, x2, y, look),
    path(`M${mid - 34} ${y - 13}h68v26h-68z`, look),
    [-20, -8, 4, 22].map((at) => path(`M${mid + at} ${y - 13}v26`, look)),
    dot(x1, y, look),
    dot(x2, y, look),
  ];
};

/** A line of words on a tag, for what a meter shows. */
export const reads = (x: number, y: number, words: string, look: Look = {}) =>
  text(x, y, words, { tone: "action", ...look });

/** The network of the lab, up to its terminals a and b at x = 470. */
export const inside = (alive = true): Draw => [
  alive
    ? battery(100, 100, 230, "10 V", {
        down: true,
        other: true,
        part: "source",
      })
    : [
        line(100, 100, 100, 330, { part: "source", tone: "action" }),
        text(78, 215, "wire", { part: "source", at: "end", tone: "action" }),
      ],
  resistor(100, 100, 170, "4.7 kΩ", { part: "net r1" }),
  resistor(270, 100, 230, "3.3 kΩ", { down: true, part: "net r2" }),
  resistor(270, 100, 200, "2.2 kΩ", { part: "net r3" }),
  line(100, 330, 470, 330),
  dot(270, 100),
  dot(270, 330),
];
