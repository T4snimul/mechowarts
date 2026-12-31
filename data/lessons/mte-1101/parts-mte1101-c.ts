import { arrow, path, text, type Draw, type Look } from "@/lib/lessons/draw";

export type Place = readonly [number, number];

/** A number without the noise of floating point, for texts. */
export const tidy = (value: number, digits = 2) =>
  Number(value.toFixed(digits));

/** A wire over these places, with an arrow at its end. */
export const wire = (places: Place[], look?: Look): Draw => {
  const [from, to] = places.slice(-2);
  return [
    places.length > 2
      ? path(
          places
            .slice(0, -1)
            .map((place, i) => `${i ? "L" : "M"}${place.join(" ")}`)
            .join(""),
          look,
        )
      : [],
    arrow(from[0], from[1], to[0], to[1], look),
  ];
};

/** A box with one or two lines of small words in it. */
export const tile = (
  x: number,
  y: number,
  w: number,
  h: number,
  words: string | string[],
  look?: Look,
): Draw => {
  const all = [words].flat();
  return [
    path(`M${x} ${y}h${w}v${h}h${-w}z`, look),
    all.map((one, i) =>
      text(x + w / 2, y + h / 2 + (i - (all.length - 1) / 2) * 32, one, {
        ...look,
        small: true,
      }),
    ),
  ];
};

/** Where signals are added: a circle with a cross, `r` from its middle. */
export const adder = (x: number, y: number, look?: Look, r = 22): Draw => {
  const d = r * 0.7;
  return path(
    `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0zM${x - d} ${y - d}L${x + d} ${y + d}M${x + d} ${y - d}L${x - d} ${y + d}`,
    look,
  );
};

/** A block with a fraction in it. `y` is its middle. */
export const fraction = (
  x: number,
  y: number,
  w: number,
  top: string,
  bottom: string,
  look?: Look,
): Draw => [
  path(`M${x} ${y - 46}h${w}v92h${-w}zM${x + 12} ${y}H${x + w - 12}`, look),
  text(x + w / 2, y - 23, top, look),
  text(x + w / 2, y + 23, bottom, look),
];

type Names = Record<
  "controller" | "actuator" | "process" | "sensor",
  string | string[]
> & { set: string; out: string };

/**
 * A closed loop. Its parts are called set, compare, controller, actuator,
 * process, out, sensor and back.
 */
export const closedLoop = (names: Names): Draw => [
  text(0, 14, names.set, { part: "set", at: "start", small: true }),
  arrow(0, 90, 40, 90, { part: "set" }),
  text(20, 62, "+", { part: "compare" }),
  adder(64, 90, { part: "compare" }),
  text(94, 134, "−", { part: "compare" }),
  arrow(88, 90, 126, 90, { part: "compare controller" }),
  tile(130, 46, 210, 88, names.controller, { part: "controller" }),
  arrow(343, 90, 386, 90, { part: "controller actuator" }),
  tile(390, 46, 210, 88, names.actuator, { part: "actuator" }),
  arrow(495, 137, 495, 176, { part: "actuator process" }),
  tile(390, 180, 210, 88, names.process, { part: "process" }),
  arrow(603, 224, 676, 224, { part: "process out" }),
  text(680, 160, names.out, { part: "out", at: "end", small: true }),
  wire(
    [
      [640, 224],
      [640, 336],
      [344, 336],
    ],
    { part: "sensor" },
  ),
  tile(130, 292, 210, 88, names.sensor, { part: "sensor" }),
  wire(
    [
      [127, 336],
      [64, 336],
      [64, 116],
    ],
    { part: "back", tone: "action" },
  ),
];

/** The answer of a second order system to a unit step, exactly. */
export const stepAnswer =
  (zeta: number, wn = 1) =>
  (t: number) => {
    const at = wn * t;
    if (Math.abs(zeta - 1) < 1e-6) return 1 - Math.exp(-at) * (1 + at);
    if (zeta < 1) {
      const root = Math.sqrt(1 - zeta * zeta);
      return (
        1 -
        Math.exp(-zeta * at) *
          (Math.cos(root * at) + (zeta / root) * Math.sin(root * at))
      );
    }
    const root = Math.sqrt(zeta * zeta - 1);
    const [slow, fast] = [zeta - root, zeta + root];
    return (
      1 -
      (fast * Math.exp(-slow * at) - slow * Math.exp(-fast * at)) / (2 * root)
    );
  };

/** Two arrow heads on a line, for a size. */
export const size = (
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  look?: Look,
): Draw => [arrow(x1, y1, x2, y2, look), arrow(x2, y2, x1, y1, look)];

/** A wire seen from its end: a cross when the current goes into the paper. */
export const wireEnd = (
  x: number,
  y: number,
  into: boolean,
  look?: Look,
  r = 13,
): Draw => {
  const d = r * 0.7;
  return [
    path(
      `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z` +
        (into
          ? `M${x - d} ${y - d}L${x + d} ${y + d}M${x + d} ${y - d}L${x - d} ${y + d}`
          : ""),
      look,
    ),
    into
      ? []
      : path(`M${x - 4} ${y}a4 4 0 1 0 8 0a4 4 0 1 0 -8 0z`, {
          ...look,
          fill: true,
        }),
  ];
};

/** A place at an angle around a middle. 0 is up, and it turns clockwise. */
export const around = (
  cx: number,
  cy: number,
  r: number,
  degrees: number,
): [number, number] => {
  const a = (degrees * Math.PI) / 180;
  return [cx + r * Math.sin(a), cy - r * Math.cos(a)];
};

/** A bent arrow around a middle, from one angle to another. */
export const turn = (
  cx: number,
  cy: number,
  r: number,
  from: number,
  to: number,
  look?: Look,
): Draw => {
  const [x1, y1] = around(cx, cy, r, from);
  const [x2, y2] = around(cx, cy, r, to);
  const way = to > from ? 1 : -1;
  const back = 900 / r;
  const [hx, hy] = around(cx, cy, r, to - way * back);
  const angle = Math.atan2(y2 - hy, x2 - hx);
  const wing = (a: number) =>
    `${(x2 - 15 * Math.cos(angle + a)).toFixed(1)} ${(y2 - 15 * Math.sin(angle + a)).toFixed(1)}`;
  const big = Math.abs(to - from) > 180 ? 1 : 0;
  return path(
    `M${x1.toFixed(1)} ${y1.toFixed(1)}A${r} ${r} 0 ${big} ${way > 0 ? 1 : 0} ${x2.toFixed(1)} ${y2.toFixed(1)}M${wing(0.45)}L${x2.toFixed(1)} ${y2.toFixed(1)}L${wing(-0.45)}`,
    look,
  );
};

/** Which way the current goes in the coils A and B of a stepper motor. */
export type Coils = readonly [a: -1 | 0 | 1, b: -1 | 0 | 1];

/**
 * A stepper motor cut through: four poles with the coils A (up and down) and B
 * (right and left), and a magnet that can turn. 0 degrees is north up.
 */
export const stepper = (
  cx: number,
  cy: number,
  degrees: number,
  [a, b]: Coils,
): Draw => {
  // A stator pole that is a south pole pulls the north pole of the rotor.
  const poles = [
    { at: 0, name: "A", now: a },
    { at: 90, name: "B", now: b },
    { at: 180, name: "A", now: a === 0 ? 0 : -a },
    { at: 270, name: "B", now: b === 0 ? 0 : -b },
  ];
  const corner = (r: number, side: number, angle: number) => {
    const [x, y] = around(cx, cy, r, angle);
    const [dx, dy] = around(0, 0, side, angle + 90);
    return `${(x + dx).toFixed(1)} ${(y + dy).toFixed(1)}`;
  };
  return [
    path(`M${cx - 180} ${cy}a180 180 0 1 0 360 0a180 180 0 1 0 -360 0z`, {
      part: "stator",
    }),
    poles.map(({ at, name, now }) => {
      const [x, y] = around(cx, cy, 142, at);
      return [
        path(
          `M${corner(176, -30, at)}L${corner(106, -30, at)}L${corner(106, 30, at)}L${corner(176, 30, at)}`,
          { part: `stator ${name}`, tone: now ? "action" : "ink" },
        ),
        text(x, y, now ? (now > 0 ? "S" : "N") : name, {
          part: `stator ${name}`,
          tone: now ? "action" : "ink",
        }),
      ];
    }),
    path(
      `M${corner(94, -24, degrees)}L${corner(94, 24, degrees)}L${corner(94, -24, degrees + 180)}L${corner(94, 24, degrees + 180)}z`,
      { part: "rotor" },
    ),
    path(`M${corner(0, 24, degrees)}L${corner(0, -24, degrees)}`, {
      part: "rotor",
    }),
    text(...around(cx, cy, 60, degrees), "N", { part: "rotor" }),
    text(...around(cx, cy, 60, degrees + 180), "S", { part: "rotor" }),
  ];
};
