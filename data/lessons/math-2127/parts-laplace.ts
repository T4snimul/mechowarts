import {
  arrow,
  box,
  path,
  placeIn,
  text,
  type Draw,
  type Look,
} from "@/lib/lessons/draw";
import type { Frame } from "./parts-fourier";

/** A factor in front of a letter. Nobody writes 1s. */
export const times = (value: number) => (value === 1 ? "" : String(value));

/** Poles, as crosses on the plane of s. */
export const poles = (
  frame: Frame,
  places: [number, number][],
  look: Look = {},
): Draw =>
  places.map(([a, b]) => {
    const [x, y] = placeIn(frame)(a, b);
    return path(
      `M${x - 9} ${y - 9}L${x + 9} ${y + 9}M${x - 9} ${y + 9}L${x + 9} ${y - 9}`,
      look,
    );
  });

/** The way round through s, from an equation to its solution. */
export const detour = (start: string, answer: string): Draw => [
  box(20, 40, 240, 90, start, { part: "start" }),
  box(420, 40, 240, 90, answer, { part: "answer", tone: "action" }),
  arrow(264, 85, 416, 85, { part: "hard", dashed: true }),
  text(340, 52, "hard", { part: "hard" }),
  box(20, 290, 240, 90, "algebra in s", { part: "below" }),
  box(420, 290, 240, 90, "y(s)", { part: "below" }),
  arrow(140, 134, 140, 286, { part: "down" }),
  text(164, 210, "L", { part: "down", at: "start" }),
  arrow(264, 335, 416, 335, { part: "below" }),
  arrow(540, 286, 540, 134, { part: "up" }),
  text(516, 210, "L^{−1}", { part: "up", at: "end" }),
];

/**
 * X'' + bX' + kX = 0, a mass on a spring that is pulled to X = 1 and let go.
 */
export function damped(b: number, k: number) {
  const a = b / 2;
  const rest = k - a * a;
  return (t: number) => {
    if (Math.abs(rest) < 1e-9) return Math.exp(-a * t) * (1 + a * t);
    const w = Math.sqrt(Math.abs(rest));
    return rest > 0
      ? Math.exp(-a * t) * (Math.cos(w * t) + (a / w) * Math.sin(w * t))
      : Math.exp(-a * t) * (Math.cosh(w * t) + (a / w) * Math.sinh(w * t));
  };
}

/** The Bessel function of order zero, from its integral. */
export function besselJ0(x: number) {
  const steps = 48;
  let sum = 0;
  for (let i = 0; i < steps; i++)
    sum += Math.cos(x * Math.sin((Math.PI * (i + 0.5)) / steps));
  return sum / steps;
}
