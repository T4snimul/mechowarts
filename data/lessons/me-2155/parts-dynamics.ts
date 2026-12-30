import {
  arrow,
  circle,
  box,
  dot,
  line,
  path,
  text,
  type Draw,
  type Look,
} from "@/lib/lessons/draw";
import { name, span, surface, toward } from "./parts-statics";

type Point = [number, number];

/** A curve through many points. */
export const curve = (points: Point[], look?: Look & { moves?: boolean }) =>
  path(
    "M" + points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L"),
    look,
  );

/** A spring from one point to another, with a straight piece at both ends. */
export const spring = (
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  look?: Look,
  { turns = 6, wide = 13, lead = 16 } = {},
) => {
  const long = Math.hypot(x2 - x1, y2 - y1);
  const [ux, uy] = [(x2 - x1) / long, (y2 - y1) / long];
  const at = (along: number, side: number): Point => [
    x1 + ux * along - uy * side,
    y1 + uy * along + ux * side,
  ];
  const step = (long - 2 * lead) / (2 * turns);
  return curve(
    [
      at(0, 0),
      at(lead, 0),
      ...Array.from({ length: 2 * turns }, (_, i) =>
        at(lead + step * (i + 0.5), i % 2 ? -wide : wide),
      ),
      at(long - lead, 0),
      at(long, 0),
    ],
    look,
  );
};

/** A pulley with its axle. */
export const pulley = (x: number, y: number, r: number, look?: Look) => [
  circle(x, y, r, [], look),
  circle(x, y, 5, [], look),
];

/** The sign between the forces and what they do. */
export const equals = (x: number, y: number, look?: Look) =>
  path(`M${x - 16} ${y - 7}h32M${x - 16} ${y + 7}h32`, look);
export const plus = (x: number, y: number, look?: Look) =>
  path(`M${x - 14} ${y}h28M${x} ${y - 14}v28`, look);

/** The small mark of a right angle at (x, y), between `angle` and 90 more. */
export const square = (
  x: number,
  y: number,
  angle: number,
  look?: Look,
  size = 16,
) => {
  const a = toward(x, y, angle, size);
  const b = toward(...a, angle + 90, size);
  const c = toward(x, y, angle + 90, size);
  return curve([a, b, c], look);
};

/**
 * The path of a thrown body, from (x, y) on the sheet. `vx` and `vy` in m/s,
 * and `scale` pixels for a metre. A parabola is exactly one curve of this kind.
 */
export const thrown = (
  x: number,
  y: number,
  scale: number,
  [vx, vy]: [number, number],
  time: number,
  look?: Look & { moves?: boolean },
) => {
  const wide = vx * time * scale;
  const drop = (vy * time - 4.905 * time * time) * scale;
  return path(
    `M${x} ${y}Q${(x + wide / 2).toFixed(1)} ${(y - (vy * time * scale) / 2).toFixed(1)} ${(x + wide).toFixed(1)} ${(y - drop).toFixed(1)}`,
    look,
  );
};

/** A vector from a point, with its name beyond the tip. */
export const vector = (
  x: number,
  y: number,
  angle: number,
  length: number,
  words: string,
  look: Look = {},
  away = 22,
): Draw => {
  const [tx, ty] = toward(x, y, angle, length);
  return [
    arrow(x, y, tx, ty, look),
    words ? name(tx, ty, angle, away, words, look) : [],
  ];
};

/** A round body with a mark on its centre. */
export const disc = (x: number, y: number, r: number, look?: Look) => [
  circle(x, y, r, [], look),
  dot(x, y, look),
];

/** A body of any shape, with its mass centre at (x, y). */
export const blob = (x: number, y: number, look?: Look, size = 1) => {
  const step = (...by: number[]) =>
    "c" + by.map((one) => (one * size).toFixed(1)).join(" ");
  return [
    path(
      `M${(x - 100 * size).toFixed(1)} ${y}` +
        step(0, -80, 70, -98, 120, -88) +
        step(70, 14, 92, 60, 82, 112) +
        step(-12, 58, -72, 76, -122, 66) +
        step(-56, -12, -80, -40, -80, -90) +
        "z",
      look,
    ),
    dot(x, y, look),
  ];
};

/**
 * Block A on a table, and block B that hangs from two pieces of its cable.
 * With coordinates and names for a lesson, or bare for a question.
 */
export const onCable = (full = true): Draw => [
  path("M40 170H370V390", { tone: "soft" }),
  surface(40, 170, 370, 170, { tone: "soft" }),
  box(110, 110, 110, 60, "A", { part: "a" }),
  line(370, 170, 400, 162, { part: "top" }),
  line(220, 140, 400, 140, { part: "top" }),
  pulley(400, 162, 22, { part: "top" }),
  line(422, 162, 422, 280, { part: "left" }),
  path("M422 280a30 30 0 0 0 60 0", { part: "left right" }),
  line(482, 280, 482, 40, { part: "right" }),
  surface(560, 40, 420, 40, { tone: "soft" }),
  pulley(452, 280, 24, { part: "b" }),
  line(452, 285, 452, 330, { part: "b" }),
  box(402, 330, 100, 60, "B", { part: "b" }),
  full
    ? [
        span(220, 70, 400, 70, "x_A", { part: "coords", other: true }),
        line(400, 60, 400, 136, { part: "coords", tone: "soft" }),
        line(220, 60, 220, 106, { part: "coords", tone: "soft" }),
        line(500, 280, 600, 280, { part: "coords", tone: "soft" }),
        line(560, 40, 600, 40, { part: "coords", tone: "soft" }),
        span(590, 40, 590, 280, "y_B", { part: "coords" }),
        dot(422, 215, { part: "left" }),
        text(452, 215, "C", { part: "left" }),
        dot(482, 130, { part: "right" }),
        text(500, 130, "D", { part: "right", at: "start" }),
        arrow(106, 140, 40, 140, { part: "v", tone: "action" }),
        text(70, 108, "v_A", { part: "v", tone: "action" }),
        arrow(530, 390, 530, 326, { part: "v", tone: "action" }),
        text(546, 360, "v_B", { part: "v", tone: "action", at: "start" }),
      ]
    : [],
];

/** A lift E on two pieces of a motor cable, with a counterweight W. */
export const lift: Draw = [
  surface(560, 30, 100, 30, { tone: "soft" }),
  line(190, 30, 190, 90),
  pulley(190, 90, 36),
  line(154, 90, 154, 352, { part: "c" }),
  line(226, 90, 226, 190, { part: "c" }),
  path("M226 190a30 30 0 0 0 60 0", { part: "c" }),
  line(286, 190, 286, 30, { part: "c" }),
  dot(154, 230, { part: "c" }),
  text(134, 230, "C", { part: "c", at: "end" }),
  circle(182, 346, 28, "M", { part: "m" }),
  line(182, 374, 182, 392, { part: "m" }),
  surface(110, 392, 570, 392, { tone: "soft" }),
  pulley(256, 190, 24, { part: "e" }),
  line(256, 195, 256, 250, { part: "e" }),
  box(230, 250, 170, 100, "E", { part: "e" }),
  line(420, 30, 420, 90),
  pulley(420, 90, 36),
  line(384, 90, 384, 250, { part: "w" }),
  line(456, 90, 456, 220, { part: "w" }),
  box(430, 220, 52, 100, [], { part: "w" }),
  text(500, 270, "W", { part: "w", at: "start" }),
];
