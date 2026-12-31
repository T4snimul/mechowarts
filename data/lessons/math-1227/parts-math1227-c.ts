import {
  graph,
  line,
  path,
  placeIn,
  type Draw,
  type Graph,
  type Look,
} from "@/lib/lessons/draw";

/** The axes that something is drawn on. */
export type Frame = Omit<Graph, "curves">;
export const axes = (frame: Frame): Draw => graph(frame);

/** A number as it is written on the sheet: no long tail, and a real minus. */
export const tidy = (value: number, digits = 2) =>
  num(value, digits).replace("-", "−");
/** The same inside a formula. */
export const num = (value: number, digits = 2) =>
  String(Number(value.toFixed(digits)) + 0);

/** A factor in front of a letter. Nobody writes 1x. */
export const times = (value: number) =>
  value === 1 ? "" : value === -1 ? "-" : num(value);

/** A fraction in its lowest terms, for a formula. */
export function ratio(top: number, below: number) {
  const shared = (a: number, b: number): number => (b ? shared(b, a % b) : a);
  const by = Math.abs(shared(top, below)) || 1;
  const sign = top * below < 0 ? "-" : "";
  const [a, b] = [Math.abs(top) / by, Math.abs(below) / by];
  return sign + (b === 1 ? String(a) : `\\dfrac{${a}}{${b}}`);
}

/** Terms with their signs, such as x^2 - 3x + 2. What is zero is left out. */
export function sum(...terms: [value: number, name: string][]) {
  const shown = terms.filter(([value]) => value !== 0);
  if (!shown.length) return "0";
  return shown
    .map(([value, name], i) => {
      const size = Math.abs(value);
      const sign = value < 0 ? "-" : i ? "+" : "";
      return sign + (name && size === 1 ? "" : num(size)) + name;
    })
    .join(" ");
}

/** A line through points of a graph. It breaks where it leaves the frame. */
export function trace(
  frame: Frame,
  points: [number, number][],
  look?: Look & { moves?: boolean },
): Draw {
  const place = placeIn(frame);
  const inside = ([a, b]: [number, number]) =>
    a >= frame.x[0] - 1e-9 &&
    a <= frame.x[1] + 1e-9 &&
    b >= frame.y[0] - 1e-9 &&
    b <= frame.y[1] + 1e-9;
  let pen = "M";
  let d = "";
  for (const point of points) {
    if (!inside(point)) {
      pen = "M";
      continue;
    }
    d += pen + place(...point).join(" ");
    pen = "L";
  }
  return path(d || "M0 0", look);
}

/** Points of a curve that is given by a parameter. */
export const along = (
  from: number,
  to: number,
  at: (t: number) => [number, number],
  count = 120,
) =>
  Array.from({ length: count + 1 }, (_, i) =>
    at(from + ((to - from) * i) / count),
  );

/** A short stroke with the slope of the equation, around one point. */
export function slope(
  frame: Frame,
  [a, b]: [number, number],
  steep: number,
  size = 13,
): string {
  const [, , w, h] = frame.at ?? [70, 40, 560, 320];
  const [px, py] = placeIn(frame)(a, b);
  const dx = w / (frame.x[1] - frame.x[0]);
  const dy = (steep * h) / (frame.y[1] - frame.y[0]);
  const by = size / Math.hypot(dx, dy);
  return `M${px - dx * by} ${py + dy * by}L${px + dx * by} ${py - dy * by}`;
}

/** The direction field of dy/dx = f(x, y). */
export function field(
  frame: Frame,
  f: (x: number, y: number) => number,
  [columns, rows]: [number, number],
  look?: Look,
): Draw {
  let d = "";
  for (let i = 0; i < columns; i++)
    for (let j = 0; j < rows; j++) {
      const a = frame.x[0] + ((i + 0.5) / columns) * (frame.x[1] - frame.x[0]);
      const b = frame.y[0] + ((j + 0.5) / rows) * (frame.y[1] - frame.y[0]);
      const steep = f(a, b);
      if (Number.isFinite(steep)) d += slope(frame, [a, b], steep);
    }
  return path(d, look);
}

/** The curve u(x, y) = c, also where it turns back. */
export function level(
  frame: Frame,
  u: (x: number, y: number) => number,
  c: number,
  look?: Look,
  [columns, rows]: [number, number] = [54, 36],
): Draw {
  const place = placeIn(frame);
  const x = (i: number) =>
    frame.x[0] + (i / columns) * (frame.x[1] - frame.x[0]);
  const y = (j: number) => frame.y[0] + (j / rows) * (frame.y[1] - frame.y[0]);
  let d = "";
  for (let i = 0; i < columns; i++)
    for (let j = 0; j < rows; j++) {
      const corners = [
        [x(i), y(j)],
        [x(i + 1), y(j)],
        [x(i + 1), y(j + 1)],
        [x(i), y(j + 1)],
      ].map(([a, b]) => [a, b, u(a, b) - c - 1e-9]);
      const cuts = corners.flatMap((one, k) => {
        const next = corners[(k + 1) % 4];
        if (one[2] < 0 === next[2] < 0) return [];
        const t = one[2] / (one[2] - next[2]);
        return [
          place(
            one[0] + t * (next[0] - one[0]),
            one[1] + t * (next[1] - one[1]),
          ),
        ];
      });
      for (let k = 0; k + 1 < cuts.length; k += 2)
        d += `M${cuts[k].join(" ")}L${cuts[k + 1].join(" ")}`;
    }
  return path(d || "M0 0", look);
}

/** Dashed lines from a point to both axes. */
export const drop = (frame: Frame, a: number, b: number, look?: Look): Draw => {
  const place = placeIn(frame);
  const [x, y] = place(a, b);
  return [
    line(x, y, x, place(a, 0)[1], { dashed: true, tone: "soft", ...look }),
    line(x, y, place(0, b)[0], y, { dashed: true, tone: "soft", ...look }),
  ];
};

/** y'' + by' + ky = 0, a mass that is let go at y(0) = 1 without a push. */
export function released(b: number, k: number) {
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

/** y'' + xy' + 2y = 0 with y(0) = 1 and y'(0) = 0, up to some power of x. */
export const partial = (terms: number) => (x: number) => {
  let term = 1;
  let all = 1;
  for (let n = 1; n < terms; n++) {
    term *= (-x * x) / (2 * n - 1);
    all += term;
  }
  return all;
};
