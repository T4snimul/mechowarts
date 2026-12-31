import {
  dot,
  path,
  placeIn,
  type Draw,
  type Graph,
  type Look,
} from "@/lib/lessons/draw";

export const PI = Math.PI;

/** The axes that something is drawn on. */
export type Frame = Omit<Graph, "curves">;

/** A number as it is written in a sentence: short, and with a real minus. */
export const tidy = (value: number, digits = 2) =>
  String(Number(value.toFixed(digits))).replace("-", "−");

/** A small filled circle at a point of a graph. */
export const mark = (frame: Frame, x: number, y: number, look?: Look): Draw =>
  dot(...placeIn(frame)(x, y), look);

/** A small open circle at a point of a graph. */
export const ring = (frame: Frame, x: number, y: number, look?: Look): Draw => {
  const [px, py] = placeIn(frame)(x, y);
  return path(`M${px - 7} ${py}a7 7 0 1 0 14 0a7 7 0 1 0 -14 0z`, look);
};

/** A straight segment between two points of a graph. */
export function join(
  frame: Frame,
  points: [number, number][],
  look?: Look & { fill?: boolean },
): Draw {
  const place = placeIn(frame);
  return path(
    "M" + points.map(([a, b]) => place(a, b).join(" ")).join("L"),
    look,
  );
}

/** A fraction in its lowest terms, for KaTeX. `unit` stands on top, like π. */
export function fraction(top: number, below: number, unit = "") {
  const shared = (a: number, b: number): number => (b ? shared(b, a % b) : a);
  const by = shared(top, below);
  const above = top === by && unit ? unit : top / by + unit;
  return below === by ? above : `\\dfrac{${above}}{${below / by}}`;
}

/** A polynomial term with a sign in front, such as `+ 3x^2`. */
export const term = (value: number, body: string) =>
  `${value > 0 ? "+" : "-"} ${Math.abs(value)}${body}`;
