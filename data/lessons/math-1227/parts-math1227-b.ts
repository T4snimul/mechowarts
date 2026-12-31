import {
  line,
  path,
  placeIn,
  text,
  type Draw,
  type Graph,
  type Look,
} from "@/lib/lessons/draw";

export type P2 = [number, number];
export type P3 = [number, number, number];
/** The rows of a matrix. A word stands for an unknown, such as "a". */
export type Rows = (number | string)[][];

/** Cuts the noise of a calculation, and never gives -0. */
export const cut = (value: number, places = 2) =>
  Number(value.toFixed(places)) + 0;
/** A number for a drawing, with a real minus. */
export const show = (value: number, places = 2) =>
  String(cut(value, places)).replace("-", "−");
/** A number for a formula. */
export const tex = (value: number, places = 2) => String(cut(value, places));
/** A number behind a minus or a times sign, in brackets when it is negative. */
export const inB = (value: number, places = 2) =>
  value < 0 ? `(${tex(value, places)})` : tex(value, places);

/** 3x^2 - xy from [[3, "x^2"], [-1, "xy"]]. Terms with a zero are left out. */
export const sum = (terms: [number, string][]) => {
  let all = "";
  for (const [value, name] of terms) {
    if (cut(value, 4) === 0) continue;
    const size = tex(Math.abs(value), 4);
    all += value < 0 ? "-" : all ? "+" : "";
    all += name && size === "1" ? name : size + name;
  }
  return all || "0";
};
/** 2i - 3j + k, with hats. */
export const ijk = ([a, b, c]: P3) =>
  sum([
    [a, "\\hat i"],
    [b, "\\hat j"],
    [c, "\\hat k"],
  ]);

/** A matrix in a formula. */
export const mat = (rows: Rows) =>
  `\\begin{bmatrix}${rows
    .map((row) =>
      row.map((v) => (typeof v === "number" ? tex(v) : v)).join("&"),
    )
    .join("\\\\")}\\end{bmatrix}`;
export const detOf = (rows: Rows) => mat(rows).replaceAll("bmatrix", "vmatrix");

// ---- Working with matrices -------------------------------------------------

export const product = (a: number[][], b: number[][]) =>
  a.map((row) =>
    b[0].map((_, j) => row.reduce((all, v, k) => all + v * b[k][j], 0)),
  );
export const turned = (a: number[][]) => a[0].map((_, j) => a.map((r) => r[j]));
export const det3 = (m: number[][]) =>
  m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) -
  m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) +
  m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
/** The cofactor of the element in row i and column j, counted from 0. */
export const cofactor = (m: number[][], i: number, j: number) => {
  const [a, b] = [0, 1, 2].filter((k) => k !== i);
  const [c, d] = [0, 1, 2].filter((k) => k !== j);
  return (-1) ** (i + j) * (m[a][c] * m[b][d] - m[a][d] * m[b][c]) + 0;
};
export const adjoint = (m: number[][]) =>
  [0, 1, 2].map((i) => [0, 1, 2].map((j) => cofactor(m, j, i)));

// ---- Matrices on the sheet -------------------------------------------------

type MatrixLook = {
  id?: string;
  /** The width of a column and the height of a row. */
  cw?: number;
  rh?: number;
  /** Which elements are teal. */
  teal?: (row: number, column: number) => boolean;
  /** A line before this column, as in [A | B]. */
  bar?: number;
  small?: boolean;
};

/**
 * A matrix around the point (x, y). With the id "A" its parts are "A" for all
 * of it, "Ar1" for the first row, "Ac2" for the second column, "A12" for one
 * element.
 */
export function matrix(
  x: number,
  y: number,
  rows: Rows,
  { id = "A", cw = 56, rh = 48, teal, bar, small }: MatrixLook = {},
): Draw {
  const n = rows[0].length;
  const [w, h] = [n * cw, rows.length * rh];
  const [left, top] = [x - w / 2, y - h / 2];
  const all = [
    id,
    ...rows.map((_, i) => `${id}r${i + 1}`),
    ...rows[0].map((_, j) => `${id}c${j + 1}`),
    ...rows.flatMap((row, i) => row.map((_, j) => `${id}${i + 1}${j + 1}`)),
  ].join(" ");
  return [
    path(
      `M${left + 6} ${top - 4}h-12v${h + 8}h12M${left + w - 6} ${top - 4}h12v${h + 8}h-12`,
      { part: all },
    ),
    bar === undefined
      ? []
      : line(left + bar * cw, top, left + bar * cw, top + h, {
          part: all,
          tone: "soft",
        }),
    rows.map((row, i) =>
      row.map((v, j) =>
        text(
          left + (j + 0.5) * cw,
          top + (i + 0.5) * rh,
          typeof v === "number" ? show(v) : v,
          {
            part: `${id} ${id}r${i + 1} ${id}c${j + 1} ${id}${i + 1}${j + 1}`,
            ...(teal?.(i, j) ? { tone: "action" } : {}),
            ...(small ? { small } : {}),
          },
        ),
      ),
    ),
  ];
}

/**
 * One step of row or column operations: before, what was done, and after.
 * What changed is teal. Parts: "from", "ops", "to", and "tor2" for its rows.
 */
export function change(
  before: Rows,
  after: Rows,
  ops: string[],
  { cw = 52, rh = 50, y = 210, bar, small }: MatrixLook & { y?: number } = {},
): Draw {
  const w = before[0].length * cw;
  const left = 16 + w / 2;
  const right = 664 - w / 2;
  const [a, b] = [left + w / 2 + 18, right - w / 2 - 18];
  return [
    matrix(left, y, before, { id: "from", cw, rh, bar, small }),
    small_arrow(a, y, b, y, { part: "ops" }),
    ops.map((one, i) =>
      text((a + b) / 2, y - 30 - (ops.length - 1 - i) * 34, one, {
        part: "ops",
        small: true,
      }),
    ),
    matrix(right, y, after, {
      id: "to",
      cw,
      rh,
      bar,
      small,
      teal: (i, j) => before[i][j] !== after[i][j],
    }),
  ];
}

// ---- Arrows and fields -----------------------------------------------------

/** An arrow with a smaller head, for many of them. */
export function small_arrow(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  look?: Look,
  head = 10,
): Draw {
  const size = Math.hypot(x2 - x1, y2 - y1);
  if (size < 3) return [];
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const wing = (turn: number) =>
    `${cut(x2 - Math.min(head, size) * Math.cos(angle + turn))} ${cut(y2 - Math.min(head, size) * Math.sin(angle + turn))}`;
  return path(
    `M${cut(x1)} ${cut(y1)}L${cut(x2)} ${cut(y2)}M${wing(0.5)}L${cut(x2)} ${cut(y2)}L${wing(-0.5)}`,
    look,
  );
}

type Frame = Omit<Graph, "curves">;
/** A sheet with the same scale on both axes, around (cx, cy). */
export const evenFrame = (
  cx: number,
  cy: number,
  unit: number,
  x: P2,
  y: P2,
): Frame => ({
  at: [
    cx + x[0] * unit,
    cy - y[1] * unit,
    (x[1] - x[0]) * unit,
    (y[1] - y[0]) * unit,
  ],
  x,
  y,
});

/** Arrows of a field, each with its middle on a point of the grid. */
export function field(
  frame: Frame,
  f: (x: number, y: number) => P2,
  xs: number[],
  ys: number[],
  /** How long an arrow of length 1 is, on the scale of the axes. */
  k: number,
  look?: Look,
): Draw {
  const at = placeIn(frame);
  return xs.flatMap((x) =>
    ys.map((y) => {
      const [u, v] = f(x, y);
      return small_arrow(
        ...at(x - (u * k) / 2, y - (v * k) / 2),
        ...at(x + (u * k) / 2, y + (v * k) / 2),
        look,
      );
    }),
  );
}

/** Points joined by lines. */
export const joined = (
  points: P2[],
  look?: Look & { fill?: boolean; moves?: boolean },
  closed = false,
) =>
  path(
    "M" +
      points.map(([x, y]) => `${cut(x)} ${cut(y)}`).join("L") +
      (closed ? "z" : ""),
    look,
  );

/** A curve given by a parameter, on a frame. */
export const traced = (
  frame: Frame,
  f: (t: number) => P2,
  from: number,
  to: number,
  look?: Look,
  count = 48,
) => {
  const at = placeIn(frame);
  return joined(
    Array.from({ length: count + 1 }, (_, i) =>
      at(...f(from + ((to - from) * i) / count)),
    ),
    look,
  );
};

// ---- Space -----------------------------------------------------------------

const rad = (degrees: number) => (degrees * Math.PI) / 180;

/**
 * Looks at space from far away. `az` is how far the eye is turned from the x
 * axis, `el` how high it stands. The x axis comes towards the left, y goes to
 * the right and z up.
 */
export const camera = (az: number, el: number, unit: number, [ox, oy]: P2) => {
  const [ca, sa, ce, se] = [
    Math.cos(rad(az)),
    Math.sin(rad(az)),
    Math.cos(rad(el)),
    Math.sin(rad(el)),
  ];
  return ([x, y, z]: P3): P2 => [
    cut(ox + unit * (-sa * x + ca * y), 1),
    cut(oy - unit * (-se * ca * x - se * sa * y + ce * z), 1),
  ];
};
export type Camera = ReturnType<typeof camera>;

export const curve3 = (
  at: Camera,
  f: (t: number) => P3,
  from: number,
  to: number,
  look?: Look,
  count = 40,
) =>
  joined(
    Array.from({ length: count + 1 }, (_, i) =>
      at(f(from + ((to - from) * i) / count)),
    ),
    look,
  );
export const line3 = (at: Camera, a: P3, b: P3, look?: Look) =>
  line(...at(a), ...at(b), look);
export const arrow3 = (at: Camera, a: P3, b: P3, look?: Look) =>
  small_arrow(...at(a), ...at(b), look, 14);
