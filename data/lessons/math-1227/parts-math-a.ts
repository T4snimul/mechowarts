import {
  arrow,
  graph,
  line,
  path,
  placeIn,
  text,
  type Draw,
  type Graph,
  type Look,
} from "@/lib/lessons/draw";

export type V3 = [number, number, number];
export type V2 = [number, number];

/** A number rounded for a question's answer. */
export const round = (value: number, places = 2) =>
  Number(value.toFixed(places)) + 0;
/** A number as it is written on the sheet, with a real minus. */
export const tidy = (value: number, places = 2) =>
  String(round(value, places)).replace("-", "−");

export const add = (a: V3, b: V3): V3 => [
  a[0] + b[0],
  a[1] + b[1],
  a[2] + b[2],
];
export const sub = (a: V3, b: V3): V3 => [
  a[0] - b[0],
  a[1] - b[1],
  a[2] - b[2],
];
export const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];
export const dot3 = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross3 = (a: V3, b: V3): V3 => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
export const norm3 = (a: V3) => Math.hypot(a[0], a[1], a[2]);
export const unit3 = (a: V3): V3 => mul(a, 1 / norm3(a));
export const triple = (a: V3, b: V3, c: V3) => dot3(a, cross3(b, c));

/** A vector written as a column on the sheet: x i + y j + z k. */
export const vec = (a: V3) =>
  a
    .map((n, i) => {
      const mark = ["i", "j", "k"][i];
      if (n === 0) return "";
      const size = Math.abs(n) === 1 ? mark : `${Math.abs(n)}${mark}`;
      return (n < 0 ? "-" : "+") + size;
    })
    .join("")
    .replace(/^\+/, "");

/** A vector in the form 2\hat i-3\hat j+\hat k for writing in a formula. */
export const hat = (a: V3) => {
  const names = ["\\hat i", "\\hat j", "\\hat k"];
  let out = "";
  a.forEach((n, i) => {
    if (n === 0) return;
    const sign = n < 0 ? "-" : out ? "+" : "";
    const size = Math.abs(n) === 1 ? "" : String(Math.abs(n));
    out += sign + size + names[i];
  });
  return out || "0";
};

/** The three coordinate axes in a perspective that fits a sheet. */
export const project3 = (
  p: V3,
  o: [number, number] = [200, 330],
  s = 48,
): [number, number] => [
  round(o[0] + s * (-0.56 * p[0] + 0.92 * p[1])),
  round(o[1] + s * (0.38 * p[0] + 0.06 * p[1] - p[2])),
];

export const axes3 = (
  o: [number, number] = [170, 330],
  s = 48,
  reach = 1.45,
): Draw => {
  const at = (p: V3) => project3(p, o, s);
  const [xx, xy] = at([reach, 0, 0]);
  const [yx, yy] = at([0, reach, 0]);
  const [zx, zy] = at([0, 0, reach]);
  return [
    arrow(...at([0, 0, 0]), xx, xy),
    arrow(...at([0, 0, 0]), yx, yy),
    arrow(...at([0, 0, 0]), zx, zy),
    text(xx - 10, xy + 16, "x", { at: "end" }),
    text(yx + 12, yy + 8, "y", { at: "start" }),
    text(zx, zy - 16, "z"),
  ];
};

/** An arrow between two points of space, drawn on the sheet. */
export const arrow3 = (
  from: V3,
  to: V3,
  look?: Look,
  o: [number, number] = [200, 330],
  s = 48,
): Draw => arrow(...project3(from, o, s), ...project3(to, o, s), look);

/** A line between two points of space. */
export const line3 = (
  from: V3,
  to: V3,
  look?: Look,
  o: [number, number] = [200, 330],
  s = 48,
): Draw => line(...project3(from, o, s), ...project3(to, o, s), look);

/** A word beside a point of space, moved away by (dx, dy) on the sheet. */
export const text3 = (
  p: V3,
  words: string,
  dx = 0,
  dy = 0,
  look: Look & { small?: boolean; at?: "start" | "middle" | "end" } = {},
  o: [number, number] = [200, 330],
  s = 48,
): Draw => {
  const [x, y] = project3(p, o, s);
  return text(x + dx, y + dy, words, look);
};

/** A closed or open polyline through points of space. */
export const poly3 = (
  points: V3[],
  look?: Look,
  o: [number, number] = [200, 330],
  s = 48,
  closed = false,
): Draw =>
  path(
    "M" +
      points.map((p) => project3(p, o, s).join(" ")).join("L") +
      (closed ? "z" : ""),
    look,
  );

/** The edges of a box with one corner at `origin` and three edge vectors. */
export const box3 = (
  origin: V3,
  a: V3,
  b: V3,
  c: V3,
  look?: Look,
  o: [number, number] = [200, 330],
  s = 48,
): Draw => {
  const p = (i: number, j: number, k: number) =>
    add(origin, add(mul(a, i), add(mul(b, j), mul(c, k))));
  const ends: [number, number][] = [
    [0, 0],
    [1, 0],
    [1, 1],
    [0, 1],
  ];
  const edges: Draw = [];
  for (const k of [0, 1])
    edges.push(
      poly3(
        ends.map(([i, j]) => p(i, j, k)),
        look,
        o,
        s,
        true,
      ),
    );
  for (const [i, j] of ends)
    edges.push(line3(p(i, j, 0), p(i, j, 1), look, o, s));
  return edges;
};

/** A curve through points on the plane of the sheet. */
export const poly2 = (points: V2[], look?: Look): Draw =>
  path("M" + points.map(([x, y]) => `${round(x)} ${round(y)}`).join("L"), look);

/** The arrow of a vector on the sheet from (x, y), with its name at the tip. */
export const nameAt = (
  tip: [number, number],
  angle: number,
  words: string,
  look?: Look & { at?: "start" | "middle" | "end" },
  away = 22,
): Draw => {
  const x = tip[0] + away * Math.cos(angle);
  const y = tip[1] - away * Math.sin(angle);
  const at =
    Math.cos(angle) > 0.35
      ? "start"
      : Math.cos(angle) < -0.35
        ? "end"
        : "middle";
  return text(x, y, words, { ...look, at });
};

/** A frame with a graph, as the other math lessons use. */
export type Frame = Omit<Graph, "curves">;
export const axes = (frame: Frame): Draw => graph(frame);
export const inFrame = (frame: Frame) => placeIn(frame);
export const curveOn = (frame: Frame, points: V2[], look?: Look): Draw =>
  path(
    "M" + points.map(([a, b]) => placeIn(frame)(a, b).join(" ")).join("L"),
    look,
  );

/** Fill a polygon on the sheet with the soft colour, behind other lines. */
export const region = (points: V2[], look?: Look): Draw =>
  path(
    "M" + points.map(([x, y]) => `${round(x)} ${round(y)}`).join("L") + "z",
    { ...look, fill: true },
  );
