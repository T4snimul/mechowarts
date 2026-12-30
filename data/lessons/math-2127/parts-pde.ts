import {
  arrow,
  dot,
  line,
  path,
  text,
  type Draw,
  type Look,
} from "@/lib/lessons/draw";

export { fraction, pieces, tidy, type Frame } from "./parts-fourier";

const PI = Math.PI;
const rad = (degrees: number) => (degrees * PI) / 180;
const round = (value: number) => Math.round(value * 10) / 10;

export type Place = [x: number, y: number, z: number];
type Along = Look & { moves?: boolean };

/**
 * Space on the sheet, seen from far away: `turn` degrees around z from the x
 * axis, and `above` degrees over the floor. x comes to the front and to the
 * left, y runs to the right.
 */
export function space({
  zero = [340, 260] as [number, number],
  unit = 60,
  turn = 35,
  above = 25,
} = {}) {
  const [s, c] = [Math.sin(rad(turn)), Math.cos(rad(turn))];
  const [up, flat] = [Math.sin(rad(above)), Math.cos(rad(above))];
  const at = ([x, y, z]: Place): [number, number] => [
    round(zero[0] + unit * (c * y - s * x)),
    round(zero[1] + unit * (up * (c * x + s * y) - flat * z)),
  ];
  const curve = (
    f: (t: number) => Place,
    from: number,
    to: number,
    look?: Along,
    count = 40,
  ): Draw =>
    path(
      "M" +
        Array.from({ length: count + 1 }, (_, i) =>
          at(f(from + ((to - from) * i) / count)).join(" "),
        ).join("L"),
      look,
    );
  return {
    at,
    curve,
    line: (a: Place, b: Place, look?: Look) => line(...at(a), ...at(b), look),
    arrow: (a: Place, b: Place, look?: Look) => arrow(...at(a), ...at(b), look),
    /** The surface z = f(distance) around an upright axis, as a net. */
    turned: (
      f: (r: number) => number,
      radius: number,
      [x, y]: [number, number],
      look?: Look,
    ): Draw => [
      [0.35, 0.7, 1].map((share) => {
        const r = share * radius;
        return curve(
          (t) => [x + r * Math.cos(t), y + r * Math.sin(t), f(r)],
          0,
          2 * PI,
          look,
        );
      }),
      [0, 1, 2, 3, 4, 5].map((i) => {
        const angle = (i * PI) / 6;
        return curve(
          (r) => [
            x + r * Math.cos(angle),
            y + r * Math.sin(angle),
            f(Math.abs(r)),
          ],
          -radius,
          radius,
          look,
        );
      }),
    ],
  };
}

/** `3x` with its sign in front, for KaTeX. Nothing when the number is zero. */
export const plus = (factor: number, name = "") =>
  factor === 0
    ? ""
    : `${factor < 0 ? "-" : "+"} ${times(Math.abs(factor), name)}`;
/** `3x`, and only `x` or `-x` when the number is 1 or -1. */
export const times = (factor: number, name = "") =>
  name && Math.abs(factor) === 1
    ? (factor < 0 ? "-" : "") + name
    : factor + name;
/** The function f(y + mx), or f(y - mx). */
export const moved = (m: number) => `(y ${plus(m, "x")})`;

/**
 * An arch z = 4 - y^2 at the wall x = 0, and the threads that leave it. Along
 * each of them y changes by `m` and z by `k` for every step in x. They end at `to`, and
 * `points` are marked.
 */
export function threads(
  m: number,
  k: number,
  {
    unit = 80,
    zero = [430, 270] as [number, number],
    to = 4,
    points = [] as [name: string, place: Place][],
  } = {},
): Draw {
  // z is drawn lower than it is, so that there is room for the front.
  const { at, arrow, curve, line } = space({
    zero,
    unit,
    turn: 52,
    above: 24,
  });
  const low = ([x, y, z]: Place): Place => [x, y, 0.62 * z];
  const place = (y: number, x: number) =>
    low([x, y + m * x, 4 - y * y + k * x]);
  const starts = [-2, -1.5, -1, -0.5, 0, 0.5, 1, 1.5, 2];
  const [front, side, top] = [
    at([to + 0.5, 0, 0]),
    at([0, 3.3, 0]),
    at([0, 0, 3.1]),
  ];
  return [
    arrow([0, 0, 0], [to + 0.5, 0, 0], { tone: "soft" }),
    arrow([0, -2.4, 0], [0, 3.3, 0], { tone: "soft" }),
    arrow([0, 0, 0], [0, 0, 3.1], { tone: "soft" }),
    text(front[0] - 18, front[1] - 6, "x"),
    text(side[0] + 4, side[1] + 26, "y"),
    text(top[0] - 22, top[1] + 6, "z"),
    curve((y) => place(y, 0), -2, 2, { part: "arch" }),
    [to / 2, to].map((x) =>
      curve((y) => place(y, x), -2, 2, { part: "sheet", tone: "soft" }),
    ),
    starts.map((y) =>
      line(place(y, 0), place(y, to), { part: "threads", tone: "action" }),
    ),
    points.map(([name, one]) => {
      const [px, py] = at(low(one));
      return [dot(px, py), text(px - 22, py - 14, name)];
    }),
  ];
}
