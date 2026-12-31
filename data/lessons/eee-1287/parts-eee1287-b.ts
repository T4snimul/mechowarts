import {
  arrow,
  box,
  capacitor as plates,
  circle,
  coil as winding,
  dot,
  graph,
  line,
  path,
  placeIn,
  text,
  type Draw,
  type Look,
} from "@/lib/lessons/draw";
import { acSource, sign } from "./parts-eee-a";

export { battery, post, sign, tidy } from "./parts-eee-a";

export const rad = (degrees: number) => (degrees * Math.PI) / 180;
export const deg = (radians: number) => (radians * 180) / Math.PI;

/** What a signed imaginary part looks like in a formula: "+ j3" or "- j3". */
export const plusJ = (value: number, name = String(Math.abs(value))) =>
  `${value < 0 ? "-" : "+"} j${name}`;

/** The same in a drawing, with a real minus sign. */
export const signed = (value: number) =>
  value < 0 ? `−${Math.abs(value)}` : String(value);

type Along = Look & { down?: boolean; other?: boolean; back?: boolean };

/** An AC source that runs down, with the signs of its reference. */
export const mains = (
  x: number,
  y: number,
  length: number,
  name = "",
  look: Along = {},
): Draw => {
  const { other = true, ...rest } = look;
  const middle = y + length / 2;
  const side = other ? -18 : 18;
  return [
    acSource(x, y, length, name, { down: true, other, ...rest }),
    sign(x + side, middle - 46, true, rest),
    sign(x + side, middle + 46, false, rest),
  ];
};

/** A current source that runs down. Its arrow points up, or down with `back`. */
export function currentSource(
  x: number,
  y: number,
  length: number,
  name = "",
  { other = true, back, ...look }: Along = {},
): Draw {
  const middle = y + length / 2;
  const tip = back ? 18 : -18;
  return [
    path(`M${x} ${y}V${middle - 30}M${x} ${middle + 30}V${y + length}`, look),
    circle(x, middle, 30, [], look),
    arrow(x, middle - tip, x, middle + tip, look),
    name
      ? text(x + (other ? -44 : 44), middle, name, {
          ...look,
          at: other ? "end" : "start",
        })
      : [],
  ];
}

/** The name of a part, with room for its humps or plates. */
const named = (
  x: number,
  y: number,
  length: number,
  name: string,
  { down, other, ...look }: Along,
): Draw =>
  !name
    ? []
    : down
      ? text(x + (other ? -36 : 36), y + length / 2, name, {
          ...look,
          at: other ? "end" : "start",
        })
      : text(x + length / 2, y + (other ? 46 : -44), name, look);

export const coil = (
  x: number,
  y: number,
  length: number,
  name = "",
  look: Along = {},
): Draw => [winding(x, y, length, "", look), named(x, y, length, name, look)];

export const capacitor = (
  x: number,
  y: number,
  length: number,
  name = "",
  look: Along = {},
): Draw => [plates(x, y, length, "", look), named(x, y, length, name, look)];

/** A box with an impedance on a wire. */
export function impedance(
  x: number,
  y: number,
  length: number,
  name: string,
  { down, wide = 150, ...look }: Along & { wide?: number } = {},
): Draw {
  const high = 56;
  const middle = length / 2;
  return down
    ? [
        path(
          `M${x} ${y}V${y + middle - high / 2}M${x} ${y + middle + high / 2}V${y + length}`,
          look,
        ),
        box(x - wide / 2, y + middle - high / 2, wide, high, name, look),
      ]
    : [
        path(
          `M${x} ${y}H${x + middle - wide / 2}M${x + middle + wide / 2} ${y}H${x + length}`,
          look,
        ),
        box(x + middle - wide / 2, y - high / 2, wide, high, name, look),
      ];
}

/** Where an arrow of this length and angle ends. Angles turn to the left. */
export const tip = (
  x: number,
  y: number,
  length: number,
  degrees: number,
): [number, number] => [
  x + length * Math.cos(rad(degrees)),
  y - length * Math.sin(rad(degrees)),
];

/**
 * An arrow from (x, y), as long and as steep as its phasor. The name stands
 * beyond the tip, moved by `by`.
 */
export function phasor(
  x: number,
  y: number,
  length: number,
  degrees: number,
  name = "",
  { by = [0, 0], ...look }: Look & { by?: [number, number] } = {},
): Draw {
  const [a, b] = tip(x, y, length, degrees);
  const [c, d] = tip(x, y, length + 28, degrees);
  return [
    arrow(x, y, a, b, look),
    name ? text(c + by[0], d + by[1], name, look) : [],
  ];
}

/** A part of a circle around (x, y), from one angle to another. */
export function arc(
  x: number,
  y: number,
  r: number,
  from: number,
  to: number,
  look?: Look,
): Draw {
  const [a, b] = tip(x, y, r, from);
  const [c, d] = tip(x, y, r, to);
  const big = Math.abs(to - from) > 180 ? 1 : 0;
  return path(
    `M${a} ${b}A${r} ${r} 0 ${big} ${to > from ? 0 : 1} ${c} ${d}`,
    look,
  );
}

/** Thin upright lines between a curve and zero, for an area. */
export const hatch = (
  place: (a: number, b: number) => [number, number],
  f: (x: number) => number,
  from: number,
  to: number,
  count: number,
  look: Look = {},
): Draw =>
  path(
    Array.from({ length: count }, (_, i) => {
      const x = from + ((i + 0.5) / count) * (to - from);
      const [a, b] = place(x, f(x));
      const [, zero] = place(x, 0);
      return Math.abs(zero - b) < 5 ? "" : `M${a} ${zero}V${b}`;
    }).join(""),
    { tone: "soft", ...look },
  );

export type Wave = Look & {
  f: (degrees: number) => number;
  from?: number;
  to?: number;
};

/** The frame of a wave: its angle to the right, from -1.25 to 1.25 high. */
export const frameOf = (
  to = 360,
  at: [number, number, number, number] = [70, 30, 540, 300],
) => ({
  at,
  x: [0, to] as [number, number],
  y: [-1.25, 1.25] as [number, number],
});

/**
 * Waves against their angle. The marks stand below the graph, with a thin line
 * up to the axis, because the waves cross the axis where the marks belong.
 */
export function waves(
  frame: ReturnType<typeof frameOf>,
  curves: Wave[],
  marks: [degrees: number, name: string, look?: Look][] = [],
  { xName = "", yName = "" } = {},
): Draw {
  const place = placeIn(frame);
  const bottom = frame.at[1] + frame.at[3];
  return [
    graph({ ...frame, xName, yName, curves }),
    marks.map(([degrees, name, look]) => {
      const [x, zero] = place(degrees, 0);
      return [
        line(x, zero, x, bottom, { dashed: true, tone: "soft", ...look }),
        text(x, bottom + 24, name, { small: true, ...look }),
      ];
    }),
  ];
}

/** The end of a coil that turns between two poles, and its normal. */
export function coilBetween(
  turned: number,
  {
    x = 340,
    y = 200,
    wide = 200,
    r = 95,
    pole = 90,
    normal = true,
    moves = true,
    name = "θ",
  } = {},
): Draw {
  const [a, b] = tip(x, y, r, turned + 90);
  const [c, d] = tip(x, y, r, turned - 90);
  const push = Math.round(Math.sin(rad(turned)) * 100);
  const [out, into]: [number, number][] =
    push > 0
      ? [
          [a, b],
          [c, d],
        ]
      : [
          [c, d],
          [a, b],
        ];
  const cross = (px: number, py: number) =>
    path(`M${px - 8} ${py - 8}l16 16m0 -16l-16 16`, { part: "coil" });
  // Each side runs along the circle, to the left.
  const way = (px: number, py: number, degrees: number) => {
    const [ex, ey] = tip(px, py, 62, degrees);
    return arrow(px, py, ex, ey, { part: "speed", tone: "action" });
  };
  return [
    box(x - wide - pole, 40, pole, 320, "N", { part: "poles" }),
    box(x + wide, 40, pole, 320, "S", { part: "poles" }),
    [60, 200, 340].map((at) =>
      arrow(x - wide + 8, at, x + wide - 8, at, {
        part: "field",
        tone: "soft",
        dashed: true,
      }),
    ),
    line(a, b, c, d, { part: "coil" }),
    // The current comes out of one side and goes into the other.
    push ? [dot(...out, { part: "coil" }), cross(...into)] : [],
    circle(a, b, 13, [], { part: "coil" }),
    circle(c, d, 13, [], { part: "coil" }),
    moves
      ? [
          way(...tip(x, y, r + 26, turned + 90), turned + 180),
          way(...tip(x, y, r + 26, turned - 90), turned),
        ]
      : [],
    normal
      ? [
          phasor(x, y, r * 0.8, turned, "n", {
            part: "normal",
            tone: "action",
            // Off the middle field line.
            by: Math.abs(Math.sin(rad(turned))) < 0.3 ? [0, -26] : [0, 0],
          }),
          turned > 25 && name
            ? [
                arc(x, y, 40, 0, turned, { part: "normal" }),
                text(...tip(x, y, 62, turned / 2), name, { part: "normal" }),
              ]
            : [],
        ]
      : [],
  ];
}
