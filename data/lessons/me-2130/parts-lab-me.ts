import {
  arrow,
  line,
  path,
  text,
  type Draw,
  type Look,
} from "@/lib/lessons/draw";

/** Shapes that the lessons of ME 2130 share. */

export type Point = [number, number];
const at = ([x, y]: Point) => `${x.toFixed(1)} ${y.toFixed(1)}`;

/** A thick line, twice as wide as the others: an edge that you see. */
export const edge = (points: Point[], look?: Look, half = 3): Draw => {
  const strokes = points.slice(1).map((to, i) => {
    const from = points[i];
    const long = Math.hypot(to[0] - from[0], to[1] - from[1]);
    const [ux, uy] = [(to[0] - from[0]) / long, (to[1] - from[1]) / long];
    // A little longer at both ends, so that corners are closed.
    const corner = ([x, y]: Point, along: number, side: number): Point => [
      x + (ux * along - uy * side) * half,
      y + (uy * along + ux * side) * half,
    ];
    return (
      "M" +
      [
        corner(from, -1, 1),
        corner(to, 1, 1),
        corner(to, 1, -1),
        corner(from, -1, -1),
      ]
        .map(at)
        .join("L") +
      "z"
    );
  });
  return path(strokes.join(""), { ...look, fill: true });
};

/** A rectangle of thick lines. */
export const plate = (
  x: number,
  y: number,
  w: number,
  h: number,
  look?: Look,
): Draw =>
  edge(
    [
      [x, y],
      [x + w, y],
      [x + w, y + h],
      [x, y + h],
      [x, y],
    ],
    look,
  );

/** A thick circle, or a part of one. Angles as on paper, in degrees. */
export const ring = (
  x: number,
  y: number,
  r: number,
  look?: Look,
  from = 0,
  to = 360,
): Draw => {
  const point = (angle: number, away: number): Point => [
    x + away * Math.cos((angle * Math.PI) / 180),
    y - away * Math.sin((angle * Math.PI) / 180),
  ];
  const [out, inner] = [r + 3, r - 3];
  const mid = (from + to) / 2;
  const half = (a: number, b: number, away: number, way: 0 | 1) =>
    `A${away} ${away} 0 0 ${way} ${at(point((a + b) / 2, away))}A${away} ${away} 0 0 ${way} ${at(point(b, away))}`;
  const side = (away: number, back: boolean) =>
    back
      ? half(to, mid, away, 1) + half(mid, from, away, 1)
      : half(from, mid, away, 0) + half(mid, to, away, 0);
  return path(
    `M${at(point(from, out))}${side(out, false)}L${at(point(to, inner))}${side(inner, true)}z`,
    { ...look, fill: true },
  );
};

/** Long and short dashes in turn, as an axis or a phantom line has them. */
const dashes = (
  [x1, y1]: Point,
  [x2, y2]: Point,
  pattern: number[],
  look?: Look,
) => {
  const long = Math.hypot(x2 - x1, y2 - y1);
  const on = (s: number): Point => [
    x1 + ((x2 - x1) * s) / long,
    y1 + ((y2 - y1) * s) / long,
  ];
  // Stretched so that it ends with a long dash.
  const turn = pattern.reduce((a, b) => a + b, 0);
  const count = Math.max(1, Math.round((long - pattern[0]) / turn));
  const fit = long / (count * turn + pattern[0]);
  let d = "";
  for (let i = 0, s = 0; s < long - 1; i++) {
    const step = pattern[i % pattern.length] * fit;
    if (i % 2 === 0) d += `M${at(on(s))}L${at(on(Math.min(long, s + step)))}`;
    s += step;
  }
  return path(d, look);
};
export const axis = (
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  look?: Look,
) => dashes([x1, y1], [x2, y2], [30, 8, 8, 8], look);
export const phantom = (
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  look?: Look,
) => dashes([x1, y1], [x2, y2], [30, 8, 8, 8, 8, 8], look);

/** The two centre lines of a circle, a bit longer than its radius. */
export const cross = (x: number, y: number, r: number, look?: Look): Draw => [
  axis(x - r, y, x + r, y, look),
  axis(x, y - r, x, y + r, look),
];

/** Thin parallel lines at 45 degrees in a rectangle, for a cut surface. */
export const cut = (
  x: number,
  y: number,
  w: number,
  h: number,
  look?: Look,
  gap = 16,
) => {
  let d = "";
  for (let c = gap; c < w + h; c += gap) {
    const [ax, ay] = c <= h ? [0, c] : [c - h, h];
    const [bx, by] = c <= w ? [c, 0] : [w, c - w];
    d += `M${x + ax} ${y + ay}L${x + bx} ${y + by}`;
  }
  return path(d, look);
};

/**
 * A place in space on the sheet. x runs to the right and down, y to the left
 * and down, and z up.
 */
export const isoAt =
  (ox: number, oy: number, scale = 1) =>
  (x: number, y: number, z: number): Point => [
    ox + (x - y) * 0.866 * scale,
    oy + ((x + y) * 0.5 - z) * scale,
  ];
export type Space = ReturnType<typeof isoAt>;

export const loop = (points: Point[], look?: Look & { fill?: boolean }) =>
  path("M" + points.map(at).join("L") + "z", look);
export const open = (points: Point[], look?: Look) =>
  path("M" + points.map(at).join("L"), look);

/** The three sides that you see of a block with a corner at (x, y, z). */
export const isoBlock = (
  put: Space,
  [x, y, z]: [number, number, number],
  [a, b, c]: [number, number, number],
  look?: Look,
): Draw => [
  loop(
    [
      put(x, y, z + c),
      put(x + a, y, z + c),
      put(x + a, y + b, z + c),
      put(x, y + b, z + c),
    ],
    look,
  ),
  open(
    [
      put(x, y + b, z + c),
      put(x, y + b, z),
      put(x + a, y + b, z),
      put(x + a, y, z),
      put(x + a, y, z + c),
    ],
    look,
  ),
  open([put(x + a, y + b, z), put(x + a, y + b, z + c)], look),
];

/** A circle that lies flat, at a height z. */
export const isoCircle = (
  put: Space,
  [x, y, z]: [number, number, number],
  r: number,
  look?: Look,
  from = 0,
  to = 360,
) => {
  const points = Array.from({ length: 49 }, (_, i) => {
    const angle = ((from + ((to - from) * i) / 48) * Math.PI) / 180;
    return put(x + r * Math.cos(angle), y + r * Math.sin(angle), z);
  });
  return to - from === 360 ? loop(points, look) : open(points, look);
};

/** A small word with a thin line to what it names. */
export const pointer = (
  x: number,
  y: number,
  toX: number,
  toY: number,
  words: string,
  look?: Look & { at?: "start" | "middle" | "end" },
): Draw => {
  const { at: side, ...rest } = look ?? {};
  return [
    line(x, y, toX, toY, rest),
    text(
      side === "end" ? x - 12 : side === "start" ? x + 12 : x,
      side === "middle" || !side ? y - 20 : y,
      words,
      { ...rest, ...(side ? { at: side } : {}) },
    ),
  ];
};

/** Axes with marks, from an origin at the lower left. */
const unit = 50;
export const spot = (x: number, y: number): Point => [
  60 + x * unit,
  366 - y * unit,
];
export const paper = (look?: Look, wide = 10, high = 6): Draw => {
  let d = "";
  for (let x = 1; x <= wide; x++) d += `M${at(spot(x, 0))}v${x % 2 ? -8 : -14}`;
  for (let y = 1; y <= high; y++) d += `M${at(spot(0, y))}h${y % 2 ? 8 : 14}`;
  const [ox, oy] = spot(0, 0);
  return [
    path(d, look),
    arrow(ox, oy, ox + wide * unit + 34, oy, look),
    arrow(ox, oy, ox, oy - high * unit - 34, look),
    text(ox + wide * unit + 54, oy, "x", look),
    text(ox + 28, oy - high * unit - 26, "y", look),
    [2, 4, 6, 8, 10]
      .filter((x) => x <= wide)
      .map((x) =>
        text(spot(x, 0)[0], oy + 28, String(x), { ...look, small: true }),
      ),
    [2, 4, 6]
      .filter((y) => y <= high)
      .map((y) =>
        text(ox - 16, spot(0, y)[1], String(y), {
          ...look,
          small: true,
          at: "end",
        }),
      ),
  ];
};

/** A regular polygon with corners `r` from its middle and a flat bottom. */
export const polygon = (
  x: number,
  y: number,
  r: number,
  sides: number,
  look?: Look,
) =>
  loop(
    Array.from({ length: sides }, (_, i): Point => {
      const angle = ((270 + (360 * (i + 0.5)) / sides) * Math.PI) / 180;
      return [x + r * Math.cos(angle), y - r * Math.sin(angle)];
    }),
    look,
  );

/** One tooth of a gear, `count` of which fill the circle. */
export const tooth = (
  x: number,
  y: number,
  [root, tip]: [number, number],
  angle: number,
  count: number,
  look?: Look,
) => {
  const pitch = 360 / count;
  const on = (r: number, share: number): Point => {
    const turned = ((angle + pitch * share) * Math.PI) / 180;
    return [x + r * Math.cos(turned), y - r * Math.sin(turned)];
  };
  return open(
    [on(root, 0.27), on(tip, 0.13), on(tip, -0.13), on(root, -0.27)],
    look,
  );
};

// ---- Electrical symbols on a wire that runs to the right, 80 long. ---------

type Along = Look & { button?: boolean };

/** The arm of a push button over a contact. */
const button = (x: number, y: number, look?: Look): Draw => [
  line(x + 38, y - 18, x + 38, y - 48, { ...look, dashed: true }),
  path(`M${x + 24} ${y - 40}v-10h28v10`, look),
];
/** Open at rest: it closes when it is pressed. */
export const opens = (
  x: number,
  y: number,
  { button: pressed, ...look }: Along = {},
): Draw => [
  path(`M${x} ${y}h20M${x + 80} ${y}h-20l-42 -26`, look),
  pressed ? button(x, y, look) : [],
];
/** Closed at rest: its arm lies on a small stop. */
export const closes = (
  x: number,
  y: number,
  { button: pressed, ...look }: Along = {},
): Draw => [
  path(`M${x} ${y}h20v-26M${x + 80} ${y}h-20l-46 -23`, look),
  pressed ? button(x, y - 2, look) : [],
];
export const lamp = (x: number, y: number, look?: Look): Draw =>
  path(
    `M${x} ${y}h16M${x + 64} ${y}h16M${x + 16} ${y}a24 24 0 1 0 48 0a24 24 0 1 0 -48 0zM${x + 23} ${y - 17}l34 34M${x + 57} ${y - 17}l-34 34`,
    look,
  );
export const fuse = (x: number, y: number, look?: Look): Draw =>
  path(`M${x} ${y}h80M${x + 14} ${y - 12}h52v24h-52z`, look);
/** The coil of a relay or a contactor. */
export const relay = (
  x: number,
  y: number,
  words: string,
  look?: Look,
): Draw => [
  path(`M${x} ${y}h14M${x + 66} ${y}h14M${x + 14} ${y - 24}h52v48h-52z`, look),
  text(x + 40, y, words, look),
];

/** Where the elbow and the hand of an arm with two links are. */
export function reach(
  [x, y]: Point,
  [one, two]: [number, number],
  [first, second]: [number, number],
): [Point, Point] {
  const on = ([a, b]: Point, r: number, angle: number): Point => [
    a + r * Math.cos((angle * Math.PI) / 180),
    b - r * Math.sin((angle * Math.PI) / 180),
  ];
  const elbow = on([x, y], one, first);
  return [elbow, on(elbow, two, first + second)];
}

/** An arm on a base, with a hand of two fingers. Angles in degrees. */
export function robotArm(
  [x, y]: Point,
  links: [number, number],
  angles: [number, number],
  parts: { links?: string; base?: string } = {},
): Draw {
  const [elbow, hand] = reach([x, y], links, angles);
  const beam = ([ax, ay]: Point, [bx, by]: Point, w: number) => {
    const long = Math.hypot(bx - ax, by - ay);
    const [ux, uy] = [((bx - ax) / long) * w, ((by - ay) / long) * w];
    // Round at both ends, as real links are.
    return path(
      `M${at([ax - uy, ay + ux])}L${at([bx - uy, by + ux])}A${w} ${w} 0 0 0 ${at([bx + uy, by - ux])}L${at([ax + uy, ay - ux])}A${w} ${w} 0 0 0 ${at([ax - uy, ay + ux])}z`,
      { part: parts.links },
    );
  };
  const turned = ((angles[0] + angles[1]) * Math.PI) / 180;
  const [c, s] = [Math.cos(turned), -Math.sin(turned)];
  const tip = (along: number, side: number): Point => [
    hand[0] + c * along - s * side,
    hand[1] + s * along + c * side,
  ];
  return [
    path(
      `M${x - 17} ${y + 8}L${x - 30} ${y + 48}H${x + 30}L${x + 17} ${y + 8}M${x - 54} ${y + 48}H${x + 54}V${y + 64}H${x - 54}zM${x - 90} ${y + 64}H${x + 90}`,
      { part: parts.base },
    ),
    beam([x, y], elbow, 15),
    beam(elbow, hand, 12),
    [[x, y] as Point, elbow, hand].map(([a, b]) =>
      path(`M${a - 5} ${b}a5 5 0 1 0 10 0a5 5 0 1 0 -10 0`, {
        part: parts.links,
      }),
    ),
    open([tip(12, 0), tip(20, 14), tip(44, 14)], { part: parts.links }),
    open([tip(12, 0), tip(20, -14), tip(44, -14)], { part: parts.links }),
  ];
}
