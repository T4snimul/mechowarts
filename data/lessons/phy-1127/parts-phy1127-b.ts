import {
  arrow,
  circle,
  dot,
  line,
  path,
  text,
  type Draw,
  type Look,
} from "@/lib/lessons/draw";

/** A number as we write it on paper, without a long tail. */
export const tidy = (value: number, digits = 2) => {
  const short = Number(value.toFixed(digits));
  return Object.is(short, -0) ? 0 : short;
};
export const MU0 = 4 * Math.PI * 1e-7;

export type Point = [number, number];
const round = (value: number) => Math.round(value * 10) / 10;

/** A line through points of the sheet. */
export const through = (
  points: Point[],
  look?: Look & { moves?: boolean; fill?: boolean },
) =>
  path("M" + points.map(([x, y]) => `${round(x)} ${round(y)}`).join("L"), look);

/** A curve that `f` draws, from one value to another. */
export const traced = (
  f: (t: number) => Point,
  from: number,
  to: number,
  look?: Look & { moves?: boolean; fill?: boolean },
  count = 120,
) =>
  through(
    Array.from({ length: count + 1 }, (_, i) =>
      f(from + ((to - from) * i) / count),
    ),
    look,
  );

/** The head of an arrow on a curve. The angle counts as on paper. */
export function headAt(
  x: number,
  y: number,
  degrees: number,
  look?: Look,
  size = 14,
): Draw {
  const wing = (turn: number) => {
    const angle = ((degrees + 180 + turn) * Math.PI) / 180;
    return `${round(x + size * Math.cos(angle))} ${round(y - size * Math.sin(angle))}`;
  };
  return path(`M${wing(28)}L${round(x)} ${round(y)}L${wing(-28)}`, look);
}

/** A current or a field that comes out of the sheet: the tip of an arrow. */
export const outOf = (x: number, y: number, r = 13, look?: Look): Draw => [
  circle(x, y, r, [], look),
  dot(x, y, look),
];
/** One that goes into the sheet: the tail of an arrow. */
export const into = (x: number, y: number, r = 13, look?: Look): Draw => {
  const a = round(r * 0.7);
  return [
    circle(x, y, r, [], look),
    path(
      `M${x - a} ${y - a}L${x + a} ${y + a}M${x - a} ${y + a}L${x + a} ${y - a}`,
      look,
    ),
  ];
};
/** Only the cross, for a field over a whole area. */
export const cross = (x: number, y: number, look?: Look) =>
  path(
    `M${x - 7} ${y - 7}L${x + 7} ${y + 7}M${x - 7} ${y + 7}L${x + 7} ${y - 7}`,
    look,
  );

/** A bar magnet with its north pole at the right, or at the left. */
export const magnet = (
  x: number,
  y: number,
  w: number,
  h: number,
  north: "left" | "right",
  look?: Look,
): Draw => [
  path(`M${x} ${y}h${w}v${h}h${-w}zM${x + w / 2} ${y}v${h}`, look),
  text(x + w / 4, y + h / 2, north === "left" ? "N" : "S", look),
  text(x + (3 * w) / 4, y + h / 2, north === "left" ? "S" : "N", look),
];

/** A spring that looks like one, with ten turns at any length. */
export function spring(x1: number, y: number, x2: number, look?: Look): Draw {
  const [from, to] = [x1 + 14, x2 - 14];
  const turns = 9;
  const wide = 7;
  return [
    path(`M${x1} ${y}H${from}M${to} ${y}H${x2}`, look),
    traced(
      (t) => [
        from +
          ((to - from) * t) / (2 * Math.PI * turns) +
          wide * (1 - Math.cos(t)),
        y - 20 * Math.sin(t),
      ],
      0,
      2 * Math.PI * turns,
      look,
      turns * 16,
    ),
  ];
}

/** A wall on the left of a thing, from `y1` down to `y2`. */
export const wall = (x: number, y1: number, y2: number, look?: Look): Draw => {
  const count = Math.floor((y2 - y1) / 18);
  return [
    line(x, y1, x, y2, look),
    path(
      Array.from(
        { length: count },
        (_, i) => `M${x} ${y1 + 4 + i * 18}l-14 14`,
      ).join(""),
      look,
    ),
  ];
};

/** A size between two points, with its name beside the middle. */
export const size = (
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  name: string,
  look?: Look,
  side = 1,
): Draw => {
  const flat = y1 === y2;
  return [
    arrow((x1 + x2) / 2, (y1 + y2) / 2, x1, y1, look),
    arrow((x1 + x2) / 2, (y1 + y2) / 2, x2, y2, look),
    flat
      ? text((x1 + x2) / 2, y1 - 28 * side, name, look)
      : text(x1 + 20 * side, (y1 + y2) / 2, name, {
          ...look,
          at: side > 0 ? "start" : "end",
        }),
  ];
};

/** A galvanometer. The needle leans to the right for a positive value. */
export const galvanometer = (
  x: number,
  y: number,
  lean = 0,
  look?: Look,
): Draw => {
  const angle = (Math.max(-1, Math.min(1, lean)) * 55 * Math.PI) / 180;
  return [
    circle(x, y, 34, [], look),
    arrow(
      x,
      y + 18,
      x + 42 * Math.sin(angle),
      y + 18 - 42 * Math.cos(angle),
      look,
    ),
  ];
};

/**
 * A coil on a round core. We see the front of its turns. A current that comes
 * in at the left end runs down in front, so its flux points to the right.
 * Both ends leave below, at `x` and at `x + w`.
 */
export const wound = (
  x: number,
  y: number,
  w: number,
  h: number,
  turns: number,
  look?: Look,
  lead = 60,
): Draw => {
  const step = w / turns;
  const [top, low] = [y - 8, y + h + 8];
  return [
    path(
      Array.from(
        { length: turns },
        (_, i) =>
          `M${round(x + i * step)} ${top}L${round(x + (i + 1) * step)} ${low}`,
      ).join("") + `M${x} ${low}v${lead - 8}M${x + w} ${low}v${lead - 8}`,
      look,
    ),
  ];
};

/** A resistor on a wire at any angle, with its name beside it. */
export function slanted(
  [x1, y1]: Point,
  [x2, y2]: Point,
  name = "",
  look?: Look,
  side = 1,
): Draw {
  const length = Math.hypot(x2 - x1, y2 - y1);
  const [ux, uy] = [(x2 - x1) / length, (y2 - y1) / length];
  const at = (a: number, b: number): Point => [
    x1 + ux * a - uy * b,
    y1 + uy * a + ux * b,
  ];
  const from = length / 2 - 36;
  const zigzag = [6, 18, 30, 42, 54, 66].map((a, i) =>
    at(from + a, i % 2 ? 12 : -12),
  );
  // A long name needs more room beside a slanted part.
  const away = name.length > 2 ? 62 : 38;
  const [nx, ny] = at(length / 2, -away * side);
  return [
    through(
      [at(0, 0), at(from, 0), ...zigzag, at(from + 72, 0), at(length, 0)],
      look,
    ),
    name ? text(nx, ny, name, look) : [],
  ];
}

const [C, B, A, D]: Point[] = [
  [110, 180],
  [340, 30],
  [570, 180],
  [340, 330],
];
/**
 * The bridge of the lab sheet: P from C to B, Q from B to A, R from C to D
 * and S from D to A. The meter lies between B and D, the cell between C and A.
 */
export const bridge = (
  [p, q, r, s]: string[],
  needle: Draw = galvanometer(340, 180, 0, { part: "meter" }),
): Draw => [
  slanted(C, B, p, { part: "p top" }),
  slanted(B, A, q, { part: "q top" }),
  slanted(C, D, r, { part: "r low" }, -1),
  slanted(D, A, s, { part: "s low", tone: "action" }, -1),
  path("M340 30V146M340 214V330", { part: "meter" }),
  needle,
  path("M110 180H50V385H323", { part: "source" }),
  path("M323 361v48M337 373v24M337 385H630V180H570", { part: "source" }),
  [C, B, A, D].map(([x, y]) => dot(x, y)),
  text(84, 154, "C", { part: "ends" }),
  text(340, 4, "B", { part: "middle" }),
  text(596, 154, "A", { part: "ends" }),
  text(372, 344, "D", { part: "middle" }),
  text(294, 360, "+", { part: "source" }),
];

/**
 * Field lines around and through a round rod that lies across an even field.
 * `k` is (µ - 1)/(µ + 1): 0 for air, 1 for the best iron, -1 when the field
 * can't get in at all. The lines are those of the exact solution.
 */
export const fieldLines = (
  cx: number,
  cy: number,
  a: number,
  k: number,
  apart: number[],
  half: number,
  look?: Look,
): Draw =>
  apart.map((c) => {
    const far = Math.abs(c);
    const flux = (x: number, y: number) =>
      y * (1 + (k * a * a) / Math.max(x * x + y * y, a * a));
    const heightAt = (x: number) => {
      let [low, high] = [0, 400];
      for (let i = 0; i < 40; i++) {
        const y = (low + high) / 2;
        if (flux(x, y) < far) low = y;
        else high = y;
      }
      return low * Math.sign(c);
    };
    return [
      traced((x) => [cx + x, cy - heightAt(x)], -half, half, look, 80),
      headAt(cx + half, cy - heightAt(half), 0, look, 11),
    ];
  });

/** An ear at (x, y) that listens to the left, or to the right. */
export const ear = (
  x: number,
  y: number,
  listens: "left" | "right",
  look?: Look,
): Draw => {
  const s = listens === "left" ? -1 : 1;
  return path(
    `M${x - s * 10} ${y + 24}C${x + s * 2} ${y + 30} ${x + s * 4} ${y + 12} ${x + s * 14} ${y + 4}` +
      `C${x + s * 24} ${y - 8} ${x + s * 12} ${y - 28} ${x - s * 4} ${y - 24}` +
      `C${x - s * 16} ${y - 20} ${x - s * 14} ${y - 6} ${x - s * 10} ${y - 2}` +
      `M${x} ${y - 12}q${s * 12} 2 ${s * 2} 16`,
    look,
  );
};

/**
 * Waves of a source at (x, y) now, that moves to the right with `mach` times
 * the speed of the waves. Each circle has its centre where it was sent out.
 */
export const waveFronts = (
  x: number,
  y: number,
  apart: number,
  mach: number,
  count: number,
  look?: Look,
): Draw =>
  Array.from({ length: count }, (_, i) =>
    circle(x - (i + 1) * apart * mach, y, (i + 1) * apart, [], look),
  );
