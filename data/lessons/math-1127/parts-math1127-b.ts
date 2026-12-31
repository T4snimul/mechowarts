import {
  arrow,
  dot,
  path,
  placeIn,
  text,
  type Draw,
  type Look,
} from "@/lib/lessons/draw";
import type { Frame } from "./parts-math-a";

/** A straight piece through a point of a graph, `half` units long each way. */
export function through(
  frame: Frame,
  x: number,
  y: number,
  slope: number,
  half: number,
  look?: Look,
): Draw {
  const place = placeIn(frame);
  const [px, py] = place(x, y);
  const [qx, qy] = place(x + 1, y + slope);
  const long = Math.hypot(qx - px, qy - py);
  const [dx, dy] = [((qx - px) / long) * half, ((qy - py) / long) * half];
  return path(`M${px - dx} ${py - dy}L${px + dx} ${py + dy}`, look);
}

/** The small square that says two lines are perpendicular. */
export function corner(
  [x, y]: [number, number],
  [ax, ay]: [number, number],
  [bx, by]: [number, number],
  look?: Look,
  size = 16,
): Draw {
  const step = (tx: number, ty: number) => {
    const long = Math.hypot(tx - x, ty - y);
    return [((tx - x) / long) * size, ((ty - y) / long) * size];
  };
  const [a, b] = step(ax, ay);
  const [c, d] = step(bx, by);
  return path(
    `M${x + a} ${y + b}L${x + a + c} ${y + b + d}L${x + c} ${y + d}`,
    look,
  );
}

/** Thin upright lines between a curve and the axis, or another curve. */
export function hatch(
  frame: Frame,
  f: (x: number) => number,
  from: number,
  to: number,
  look: Look & { base?: (x: number) => number; gap?: number } = {},
): Draw {
  const { base = () => 0, gap = 13, ...rest } = look;
  const place = placeIn(frame);
  const wide = Math.abs(place(to, 0)[0] - place(from, 0)[0]);
  const count = Math.max(1, Math.round(wide / gap));
  let d = "";
  for (let i = 0; i <= count; i++) {
    const x = from + ((to - from) * i) / count;
    const [px, top] = place(x, f(x));
    const [, low] = place(x, base(x));
    if (Math.abs(top - low) > 1) d += `M${px} ${low}V${top}`;
  }
  return path(d || "M0 0", { tone: "soft", ...rest });
}

// ---- Space: x comes towards us, y runs to the right, z goes up. ------------

export type Point3 = [number, number, number];
export type Space = {
  /** Where the origin is on the sheet. */
  at: [number, number];
  /** How long one step is on the sheet. */
  unit: number;
};

/** The place of a point in space on the sheet. */
export const spot =
  ({ at: [ox, oy], unit }: Space) =>
  ([x, y, z]: Point3): [number, number] => [
    ox + unit * (y - 0.6 * x),
    oy + unit * (0.45 * x - z),
  ];

export function join3(
  space: Space,
  points: Point3[],
  look?: Look & { fill?: boolean },
): Draw {
  const place = spot(space);
  return path("M" + points.map((p) => place(p).join(" ")).join("L"), look);
}

export const arrow3 = (space: Space, from: Point3, to: Point3, look?: Look) =>
  arrow(...spot(space)(from), ...spot(space)(to), look);

export const mark3 = (space: Space, point: Point3, look?: Look) =>
  dot(...spot(space)(point), look);

/** Words beside a point, moved by dx and dy on the sheet. */
export function label3(
  space: Space,
  point: Point3,
  words: string,
  dx: number,
  dy: number,
  look?: Look & { at?: "start" | "middle" | "end"; small?: boolean },
): Draw {
  const [x, y] = spot(space)(point);
  return text(x + dx, y + dy, words, look);
}

/** The three axes with their names, each as long as asked. */
export const axes3 = (space: Space, [a, b, c]: Point3, look?: Look): Draw => [
  arrow3(space, [0, 0, 0], [a, 0, 0], look),
  arrow3(space, [0, 0, 0], [0, b, 0], look),
  arrow3(space, [0, 0, 0], [0, 0, c], look),
  label3(space, [a, 0, 0], "x", -18, 12, look),
  label3(space, [0, b, 0], "y", 18, 0, look),
  label3(space, [0, 0, c], "z", 22, 2, look),
];

/** The box between the origin (or `from`) and a point. */
export function box3(
  space: Space,
  [x, y, z]: Point3,
  look?: Look,
  [a, b, c]: Point3 = [0, 0, 0],
): Draw {
  const edges: [Point3, Point3][] = [];
  for (const [p, q] of [
    [b, c],
    [b, z],
    [y, c],
    [y, z],
  ])
    edges.push([
      [a, p, q],
      [x, p, q],
    ]);
  for (const [p, q] of [
    [a, c],
    [a, z],
    [x, c],
    [x, z],
  ])
    edges.push([
      [p, b, q],
      [p, y, q],
    ]);
  for (const [p, q] of [
    [a, b],
    [a, y],
    [x, b],
    [x, y],
  ])
    edges.push([
      [p, q, c],
      [p, q, z],
    ]);
  return edges.map((edge) => join3(space, edge, look));
}

/** A line on a surface, from t = from to t = to. */
export const curve3 = (
  space: Space,
  at: (t: number) => Point3,
  from: number,
  to: number,
  look?: Look,
): Draw =>
  join3(
    space,
    Array.from({ length: 49 }, (_, i) => at(from + ((to - from) * i) / 48)),
    look,
  );

/** The net of lines on the surface z = f(x, y). */
export const net = (
  space: Space,
  f: (x: number, y: number) => number,
  xs: number[],
  ys: number[],
  look?: Look,
): Draw => [
  xs.map((x) => curve3(space, (t) => [x, t, f(x, t)], ys[0], ys.at(-1)!, look)),
  ys.map((y) => curve3(space, (t) => [t, y, f(t, y)], xs[0], xs.at(-1)!, look)),
];

// ---- The oval x^2 + xy + y^2 = 7, in a lesson and in its play. --------------

export const ellipseFrame: Frame = {
  at: [150, 45, 380, 304],
  x: [-4.5, 4.5],
  y: [-3.6, 3.6],
};
/** The point of the oval in the direction of an angle in degrees. */
export function onEllipse(degrees: number): [number, number] {
  const [c, s] = [
    Math.cos((degrees * Math.PI) / 180),
    Math.sin((degrees * Math.PI) / 180),
  ];
  const r = Math.sqrt(7 / (1 + c * s));
  return [r * c, r * s];
}
export const ellipse = Array.from({ length: 121 }, (_, i) => onEllipse(i * 3));

// ---- The hump 1 + 4x - x^2 over 0 to 4, in a lesson and in its play. -------

export const humpFrame: Frame = {
  at: [70, 40, 520, 300],
  x: [0, 4.3],
  y: [0, 5.6],
};
export const hump = (x: number) => 1 + 4 * x - x * x;
/** Its mean value: the integral 44/3 over the length 4. */
export const HUMP_MEAN = 11 / 3;

/** The arc of the angle between two directions at the origin. */
export function arc3(
  space: Space,
  from: Point3,
  to: Point3,
  r: number,
  look?: Look,
): Draw {
  const long = (p: Point3) => Math.hypot(...p);
  const unit = (p: Point3): Point3 => [
    p[0] / long(p),
    p[1] / long(p),
    p[2] / long(p),
  ];
  const [a, b] = [unit(from), unit(to)];
  const cos = a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const angle = Math.acos(Math.min(1, Math.max(-1, cos)));
  if (angle < 0.01 || angle > Math.PI - 0.01) return [];
  const side = unit([b[0] - cos * a[0], b[1] - cos * a[1], b[2] - cos * a[2]]);
  return curve3(
    space,
    (t) => [
      r * (Math.cos(t) * a[0] + Math.sin(t) * side[0]),
      r * (Math.cos(t) * a[1] + Math.sin(t) * side[1]),
      r * (Math.cos(t) * a[2] + Math.sin(t) * side[2]),
    ],
    0,
    angle,
    look,
  );
}
