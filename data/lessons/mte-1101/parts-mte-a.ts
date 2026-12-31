import {
  arrow,
  box,
  circle,
  dot,
  line,
  path,
  resistor,
  source,
  type Draw,
  type Look,
} from "@/lib/lessons/draw";

/**
 * A Wheatstone bridge as two dividers side by side, with the meter between
 * them. The arms are parts: a over b on the left, c over d on the right.
 */
export const bridge = (
  [a, b, c, d]: string[],
  { meter = "V_o", supply = "V_s" } = {},
): Draw => [
  source(70, 40, 340, supply, { down: true, part: "supply" }),
  line(70, 40, 500, 40, { part: "supply" }),
  line(70, 380, 500, 380, { part: "supply" }),
  resistor(240, 40, 170, a, { down: true, other: true, part: "a left" }),
  resistor(240, 210, 170, b, { down: true, other: true, part: "b left" }),
  resistor(500, 40, 170, c, { down: true, part: "c right" }),
  resistor(500, 210, 170, d, { down: true, part: "d right" }),
  dot(240, 210),
  dot(500, 210),
  line(240, 210, 330, 210, { part: "meter" }),
  line(410, 210, 500, 210, { part: "meter" }),
  circle(370, 210, 40, meter, { part: "meter", tone: "action" }),
];

/** The arrow through a resistor that changes with what it measures. */
export const changes = (x: number, y: number, look?: Look) =>
  arrow(x - 30, y + 34, x + 30, y - 34, { tone: "action", ...look });

/** A line that flows along a path and an arrow head that stays still. */
export const flow = (
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  look?: Look,
): Draw => {
  const long = Math.hypot(x2 - x1, y2 - y1);
  const [x, y] = [((x2 - x1) / long) * 16, ((y2 - y1) / long) * 16];
  return [
    path(`M${x1} ${y1}L${x2 - x} ${y2 - y}`, { ...look, moves: true }),
    arrow(x2 - x / 2, y2 - y / 2, x2, y2, look),
  ];
};

/** A smooth line through points that a function gives. */
export const trace = (
  f: (x: number) => [number, number],
  from: number,
  to: number,
  look?: Look & { moves?: boolean },
  count = 80,
) =>
  path(
    "M" +
      Array.from({ length: count + 1 }, (_, i) =>
        f(from + ((to - from) * i) / count)
          .map((one) => one.toFixed(1))
          .join(" "),
      ).join("L"),
    look,
  );

/** A box with its name, used for loops and chains. */
export const block = (
  x: number,
  y: number,
  w: number,
  h: number,
  words: string | string[],
  look?: Look,
) => box(x, y, w, h, words, look);
