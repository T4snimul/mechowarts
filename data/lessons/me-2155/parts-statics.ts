import {
  arrow,
  dot,
  graph,
  line,
  path,
  placeIn,
  text,
  type Draw,
  type Look,
} from "@/lib/lessons/draw";

/** Rounds a number that is shown, so that 0.1 + 0.2 stays 0.3. */
export const tidy = (value: number, places = 1) =>
  Number(value.toFixed(places)) + 0;
export const sin = (degrees: number) => Math.sin((degrees * Math.PI) / 180);
export const cos = (degrees: number) => Math.cos((degrees * Math.PI) / 180);
export const tan = (degrees: number) => Math.tan((degrees * Math.PI) / 180);
export const degrees = (radians: number) => (radians * 180) / Math.PI;

type Side = { at: "start" | "middle" | "end" };
type Point = [number, number];

/**
 * Angles here are as on paper: in degrees, counterclockwise from the right.
 * So 90 is up, although y grows downwards on the sheet.
 */
export const toward = (
  x: number,
  y: number,
  angle: number,
  length: number,
): Point => [x + length * cos(angle), y - length * sin(angle)];

/** A force that starts at (x, y), such as a pull or a weight. */
export const force = (
  x: number,
  y: number,
  angle: number,
  length: number,
  look?: Look,
) => arrow(x, y, ...toward(x, y, angle, length), look);

/** A force that ends at (x, y), such as a push or the reaction of a floor. */
export const push = (
  x: number,
  y: number,
  angle: number,
  length: number,
  look?: Look,
) => arrow(...toward(x, y, angle + 180, length), x, y, look);

/** A name beside a point, `away` from it in a direction. */
export const name = (
  x: number,
  y: number,
  angle: number,
  away: number,
  words: string,
  look: Look & { small?: boolean } = {},
) => {
  const side: Side = {
    at: cos(angle) > 0.4 ? "start" : cos(angle) < -0.4 ? "end" : "middle",
  };
  return text(...toward(x, y, angle, away), words, { ...look, ...side });
};

/** A shape with straight sides. */
export const shape = (points: Point[], look?: Look & { fill?: boolean }) =>
  path(
    "M" +
      points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L") +
      "z",
    look,
  );

/** A bar between two points, `w` thick. */
export const bar = (
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  w = 16,
  look?: Look,
) => {
  const long = Math.hypot(x2 - x1, y2 - y1);
  const [a, b] = [(-(y2 - y1) / long) * (w / 2), ((x2 - x1) / long) * (w / 2)];
  return shape(
    [
      [x1 + a, y1 + b],
      [x2 + a, y2 + b],
      [x2 - a, y2 - b],
      [x1 - a, y1 - b],
    ],
    look,
  );
};

/** A block that stands with the middle of its base on (x, y), tilted. */
export const block = (
  x: number,
  y: number,
  w: number,
  h: number,
  angle = 0,
  look?: Look,
) => {
  const left = toward(x, y, angle + 180, w / 2);
  const right = toward(x, y, angle, w / 2);
  return shape(
    [
      left,
      right,
      toward(...right, angle + 90, h),
      toward(...left, angle + 90, h),
    ],
    look,
  );
};

/**
 * A fixed surface. The ground is on the right of the way from the first point
 * to the second: below a line that runs to the right.
 */
export const surface = (
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  look?: Look,
) => {
  const long = Math.hypot(x2 - x1, y2 - y1);
  const [ux, uy] = [(x2 - x1) / long, (y2 - y1) / long];
  let d = `M${x1} ${y1}L${x2} ${y2}`;
  for (let s = 14; s <= long; s += 20) {
    const [x, y] = [x1 + ux * s, y1 + uy * s];
    d += `M${x.toFixed(1)} ${y.toFixed(1)}L${(x - ux * 11 - uy * 12).toFixed(1)} ${(y - uy * 11 + ux * 12).toFixed(1)}`;
  }
  return path(d, look);
};

/** A pin support below (x, y): it stops both directions. */
export const pin = (x: number, y: number, look?: Look) => [
  path(`M${x} ${y}l-20 30h40z`, look),
  surface(x - 32, y + 30, x + 32, y + 30, look),
];

/** A roller below (x, y): it only pushes straight up. */
export const roller = (x: number, y: number, look?: Look) => [
  path(
    `M${x} ${y}l-17 20h34zM${x - 15} ${y + 25}a5 5 0 1 0 10 0a5 5 0 1 0 -10 0zM${x + 5} ${y + 25}a5 5 0 1 0 10 0a5 5 0 1 0 -10 0z`,
    look,
  ),
  surface(x - 32, y + 30, x + 32, y + 30, look),
];

/** A pin on a wall to the left of (x, y). */
export const wallPin = (x: number, y: number, look?: Look) => [
  path(`M${x} ${y}l-30 -20v40z`, look),
  surface(x - 30, y - 32, x - 30, y + 32, look),
];

/** A roller on a wall to the left of (x, y): it only pushes to the right. */
export const wallRoller = (x: number, y: number, look?: Look) => [
  path(
    `M${x} ${y}l-20 -17v34zM${x - 30} ${y - 10}a5 5 0 1 0 10 0a5 5 0 1 0 -10 0zM${x - 30} ${y + 10}a5 5 0 1 0 10 0a5 5 0 1 0 -10 0z`,
    look,
  ),
  surface(x - 30, y - 32, x - 30, y + 32, look),
];

/** The arc that marks an angle, from one direction to another. */
export const arc = (
  x: number,
  y: number,
  r: number,
  from: number,
  to: number,
  look?: Look,
) => {
  const [a, b] = [toward(x, y, from, r), toward(x, y, to, r)];
  const far = Math.abs(to - from) > 180 ? 1 : 0;
  return path(
    `M${a[0].toFixed(1)} ${a[1].toFixed(1)}A${r} ${r} 0 ${far} ${to > from ? 0 : 1} ${b[0].toFixed(1)} ${b[1].toFixed(1)}`,
    look,
  );
};

/** A moment: an arc with a head at its end. It turns from one angle to another. */
export const turn = (
  x: number,
  y: number,
  r: number,
  from: number,
  to: number,
  look?: Look,
) => {
  const [tx, ty] = toward(x, y, to, r);
  const way = to > from ? 1 : -1;
  // The head follows the arc, so it leans in a little.
  const angle = to + way * (90 - degrees(7 / r));
  const [a, b] = [
    toward(tx, ty, angle + 180 - 26, 15),
    toward(tx, ty, angle + 180 + 26, 15),
  ];
  return [
    arc(x, y, r, from, to, look),
    path(
      `M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${tx.toFixed(1)} ${ty.toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}`,
      look,
    ),
  ];
};

/** A dimension: heads at both ends, and short lines that say from where. */
export const span = (
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  words = "",
  { other, small, ...look }: Look & { other?: boolean; small?: boolean } = {},
): Draw => {
  const long = Math.hypot(x2 - x1, y2 - y1);
  const [ux, uy] = [(x2 - x1) / long, (y2 - y1) / long];
  const head = (x: number, y: number, way: number) =>
    [0.4, -0.4]
      .map((lean) => {
        const [c, s] = [Math.cos(lean) * 11 * way, Math.sin(lean) * 11];
        return `M${(x + ux * c - uy * s).toFixed(1)} ${(y + uy * c + ux * s).toFixed(1)}L${x} ${y}`;
      })
      .join("");
  const end = (x: number, y: number) =>
    `M${(x - uy * 9).toFixed(1)} ${(y + ux * 9).toFixed(1)}L${(x + uy * 9).toFixed(1)} ${(y - ux * 9).toFixed(1)}`;
  const upright = Math.abs(uy) > Math.abs(ux);
  const away = (upright ? 14 : 27) * (other ? -1 : 1);
  const [mx, my] = [(x1 + x2) / 2, (y1 + y2) / 2];
  return [
    path(
      `M${x1} ${y1}L${x2} ${y2}${head(x1, y1, 1)}${head(x2, y2, -1)}${end(x1, y1)}${end(x2, y2)}`,
      look,
    ),
    words
      ? upright
        ? text(mx + away, my, words, {
            ...look,
            small,
            at: other ? "end" : "start",
          })
        : text(mx, my + away, words, { ...look, small })
      : [],
  ];
};

/** The x and y axes from a corner. */
export const axes = (
  x: number,
  y: number,
  right: number,
  up: number,
  look: Look = {},
): Draw => [
  arrow(x, y, x + right, y, look),
  arrow(x, y, x, y - up, look),
  text(x + right + 18, y, "x", look),
  text(x, y - up - 20, "y", look),
];

// The box a wide and h high, with its lower left corner at (130, 300).
export const frame = {
  at: [130, 70, 380, 230] as [number, number, number, number],
  x: [0, 1] as [number, number],
  y: [0, 1] as [number, number],
  xName: "x",
  yName: "y",
};
export const inFrame = placeIn(frame);
export const cube = (x: number) => x ** 3;

/** An upright strip from one curve up to another. */
export const strip = (x: number, low: number, high: number) =>
  shape(
    [
      inFrame(x - 0.02, low),
      inFrame(x + 0.02, low),
      inFrame(x + 0.02, high),
      inFrame(x - 0.02, high),
    ],
    { part: "strip", tone: "action" },
  );
export const frameSizes = [
  span(130, 358, 510, 358, "a", { part: "sizes" }),
  span(562, 300, 562, 70, "h", { part: "sizes" }),
];

/** The area under y = kx^3, with one upright strip in it. */
export const underCubic = [
  graph({ ...frame, curves: [{ f: cube, part: "curve" }] }),
  line(510, 300, 510, 70, { part: "curve" }),
  frameSizes,
  strip(0.7, 0, cube(0.7)),
  text(396, 326, "dx", { part: "strip", tone: "action" }),
  span(424, 300, 424, 221, "y", { part: "tall", only: true }),
  dot(...inFrame(0.7, cube(0.7) / 2), { part: "middle" }),
  span(130, 188, 396, 188, "x", { part: "far", other: true }),
  line(396, 188, 396, 214, { part: "far", dashed: true }),
  text(440, 108, "y = kx^3", { part: "curve", at: "end" }),
  dot(510, 70, { part: "corner", tone: "action" }),
  dot(...inFrame(0.8, 2 / 7), { part: "c", tone: "action", only: true }),
  text(456, 236, "C", { part: "c", tone: "action", at: "start", only: true }),
];

/** The area between a straight line and the cubic curve below it. */
export const betweenCurves = [
  graph({
    ...frame,
    curves: [
      { f: (x) => x, part: "high" },
      { f: cube, part: "low" },
    ],
  }),
  frameSizes,
  strip(0.6, cube(0.6), 0.6),
  dot(...inFrame(0.6, (0.6 + cube(0.6)) / 2), { part: "middle" }),
  text(330, 112, "y_2 = hx/a", { part: "high", at: "end" }),
  text(416, 252, "y_1 = kx^3", { part: "low", at: "start" }),
];
