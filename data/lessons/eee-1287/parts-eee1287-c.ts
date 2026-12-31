import {
  arrow,
  dot,
  line,
  path,
  placeIn,
  text,
  type Draw,
  type Graph,
  type Look,
} from "@/lib/lessons/draw";

/** A number as we write it on paper, without a long tail. */
export const tidy = (value: number, digits = 2) => {
  const short = Number(value.toFixed(digits));
  return Object.is(short, -0) ? 0 : short;
};

type Point = [number, number];

/** A complex number: its real and its imaginary part. */
export type Complex = [number, number];
export const polar = (size: number, degrees: number): Complex => [
  size * Math.cos((degrees * Math.PI) / 180),
  size * Math.sin((degrees * Math.PI) / 180),
];
export const plus = (...all: Complex[]): Complex => [
  all.reduce((sum, [re]) => sum + re, 0),
  all.reduce((sum, [, im]) => sum + im, 0),
];
export const minus = (a: Complex, b: Complex): Complex => [
  a[0] - b[0],
  a[1] - b[1],
];
export const times = (a: Complex, b: Complex): Complex => [
  a[0] * b[0] - a[1] * b[1],
  a[0] * b[1] + a[1] * b[0],
];
export const over = (a: Complex, b: Complex): Complex => {
  const size = b[0] ** 2 + b[1] ** 2;
  return [
    (a[0] * b[0] + a[1] * b[1]) / size,
    (a[1] * b[0] - a[0] * b[1]) / size,
  ];
};
export const sizeOf = ([re, im]: Complex) => Math.hypot(re, im);
export const angleOf = ([re, im]: Complex) =>
  (Math.atan2(im, re) * 180) / Math.PI;

/** An angle between minus 180 and plus 180 degrees. */
export const turned = (degrees: number) => {
  const angle = (((degrees + 180) % 360) + 360) % 360;
  return angle === 0 ? 180 : angle - 180;
};
/** Size and angle, as in $26\angle-53.13^\circ$, but without the dollars. */
export const asAngle = (size: number, degrees: number, digits = 2) =>
  `${tidy(size, digits)}\\angle{${tidy(turned(degrees), 1)}^\\circ}`;

// ---- Phasors ---------------------------------------------------------------

/** The end of a phasor that starts at (x, y). Angles count as on paper. */
export const tip = (
  x: number,
  y: number,
  size: number,
  degrees: number,
): Point => {
  const [re, im] = polar(size, degrees);
  return [x + re, y - im];
};

const widthOf = (words: string) => words.replace(/[_^{}]/g, "").length * 14;

/** An arrow with its name beyond the tip, or `aside` degrees next to it. */
export function phasor(
  x: number,
  y: number,
  size: number,
  degrees: number,
  name = "",
  {
    aside = 0,
    away = 20,
    ...look
  }: Look & { aside?: number; away?: number } = {},
): Draw {
  const [tx, ty] = tip(x, y, size, degrees);
  const [dx, dy] = polar(1, degrees + aside);
  const half = widthOf(name) / 2;
  const far = size + away + Math.abs(dx) * half;
  return [
    arrow(x, y, tx, ty, look),
    name ? text(x + dx * far, y - dy * far, name, look) : [],
  ];
}

/** The arc of an angle, counted as on paper. */
export function arc(
  x: number,
  y: number,
  r: number,
  from: number,
  to: number,
  look?: Look,
): Draw {
  const [ax, ay] = tip(x, y, r, from);
  const [bx, by] = tip(x, y, r, to);
  return path(
    `M${ax} ${ay}A${r} ${r} 0 ${Math.abs(to - from) > 180 ? 1 : 0} ${to > from ? 0 : 1} ${bx} ${by}`,
    look,
  );
}

// ---- Three phase circuits --------------------------------------------------

/** Turns points along a wire from (x1, y1) to (x2, y2) into places. */
const between = (x1: number, y1: number, x2: number, y2: number) => {
  const length = Math.hypot(x2 - x1, y2 - y1);
  const [ux, uy] = [(x2 - x1) / length, (y2 - y1) / length];
  const at = (a: number, b: number) =>
    `${x1 + ux * a - uy * b} ${y1 + uy * a + ux * b}`;
  return { length, at };
};

/** An impedance: a box on a wire at any angle. */
export function load(a: Point, b: Point, look?: Look): Draw {
  const { length, at } = between(...a, ...b);
  const [from, to] = [length / 2 - 28, length / 2 + 28];
  return path(
    `M${at(0, 0)}L${at(from, 0)}M${at(to, 0)}L${at(length, 0)}` +
      `M${at(from, -12)}L${at(to, -12)}L${at(to, 12)}L${at(from, 12)}z`,
    look,
  );
}

/** A winding on a wire at any angle. */
export function winding(a: Point, b: Point, look?: Look, back = false): Draw {
  const { length, at } = between(...a, ...b);
  const from = length / 2 - 32;
  const humps = Array.from({ length: 33 }, (_, i) =>
    at(
      from + i * 2,
      (back ? 1 : -1) * Math.abs(Math.sin((i / 8) * Math.PI)) * 15,
    ),
  );
  return path(`M${at(0, 0)}L${humps.join("L")}L${at(length, 0)}`, look);
}

/** A round source on a wire at any angle. */
export function wave(a: Point, b: Point, look?: Look): Draw {
  const { length, at } = between(...a, ...b);
  const [x, y] = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  return path(
    `M${at(0, 0)}L${at(length / 2 - 22, 0)}M${at(length / 2 + 22, 0)}L${at(length, 0)}` +
      `M${x - 22} ${y}a22 22 0 1 0 44 0a22 22 0 1 0 -44 0z` +
      `M${x - 13} ${y}q6.5 -16 13 0t13 0`,
    look,
  );
}

type Names = [string, string, string];

/**
 * A three phase source on the left and a load on the right. The parts are
 * "source", "load", "lines", "a", "b", "c" and "neutral".
 */
export function threePhase({
  from = "star",
  to = "star",
  volts = ["V_{an}", "V_{bn}", "V_{cn}"],
  loads = ["Z", "Z", "Z"],
  neutral = false,
  currents = ["I_a", "I_b", "I_c"],
  corners = true,
}: {
  from?: "star" | "delta";
  to?: "star" | "delta";
  volts?: Names;
  /** In a delta: the sides AB, BC and CA. */
  loads?: Names;
  neutral?: boolean;
  currents?: Names;
  /** The small names of the terminals. */
  corners?: boolean;
}): Draw {
  const [a, b, c, n]: Point[] = [
    [125, 70],
    [220, 260],
    [30, 260],
    [125, 205],
  ];
  const [A, B, C, N]: Point[] = [
    [555, 70],
    [460, 260],
    [650, 260],
    [555, 205],
  ];
  const s = (part: string) => ({ part: `source ${part}` });
  const l = (part: string) => ({ part: `load ${part}` });
  return [
    // The three lines.
    line(...a, ...A, { part: "lines a" }),
    line(...b, ...B, { part: "lines b" }),
    path(`M${c[0]} ${c[1]}V365H${C[0]}V${C[1]}`, { part: "lines c" }),
    currents.map((name, i) => {
      const y = [70, 260, 365][i];
      const part = `lines ${"abc"[i]}`;
      return name
        ? [
            arrow(318, y, 362, y, { part, tone: "action" }),
            text(340, y - 30, name, { part, tone: "action" }),
          ]
        : [];
    }),
    from === "star"
      ? [
          wave(n, a, s("a")),
          wave(n, b, s("b")),
          wave(n, c, s("c")),
          dot(...n, { part: "source neutral" }),
          text(96, 186, "n", { part: "source neutral" }),
          text(88, 124, volts[0], { ...s("a"), at: "end" }),
          text(178, 292, volts[1], s("b")),
          text(82, 292, volts[2], s("c")),
        ]
      : [
          winding(a, b, s("a"), true),
          winding(b, c, s("b"), true),
          winding(c, a, s("c"), true),
          text(200, 150, volts[0], { ...s("a"), at: "start" }),
          text(125, 304, volts[1], s("b")),
          text(56, 150, volts[2], { ...s("c"), at: "end" }),
        ],
    to === "star"
      ? [
          load(A, N, l("a")),
          load(B, N, l("b")),
          load(C, N, l("c")),
          dot(...N, { part: "load neutral" }),
          text(585, 186, "N", { part: "load neutral" }),
          text(584, 124, loads[0], { ...l("a"), at: "start" }),
          text(502, 294, loads[1], l("b")),
          text(594, 294, loads[2], l("c")),
        ]
      : [
          load(A, B, l("a")),
          load(B, C, l("b")),
          load(C, A, l("c")),
          text(478, 150, loads[0], { ...l("a"), at: "end" }),
          text(555, 304, loads[1], l("b")),
          text(630, 150, loads[2], { ...l("c"), at: "start" }),
        ],
    neutral ? line(...n, ...N, { part: "neutral" }) : [],
    corners
      ? [
          text(125, 44, "a", s("a")),
          text(238, 286, "b", s("b")),
          text(10, 262, "c", s("c")),
          text(555, 44, "A", l("a")),
          text(438, 286, "B", l("b")),
          text(672, 262, "C", l("c")),
        ]
      : [],
    [a, b, c].map((at, i) => dot(...at, s("abc"[i]))),
    [A, B, C].map((at, i) => dot(...at, l("abc"[i]))),
  ];
}

// ---- Magnetic circuits -----------------------------------------------------

type Core = {
  x: number;
  y: number;
  w: number;
  h: number;
  /** How thick the legs are on the sheet. */
  t: number;
};

/** An iron ring seen from the front, with its middle path. */
export function core({ x, y, w, h, t }: Core, gap = 0, look?: Look): Draw {
  const mid = y + h / 2;
  const [right, inner] = [x + w, x + w - t];
  return path(
    gap
      ? `M${right} ${mid - gap / 2}V${y}H${x}V${y + h}H${right}V${mid + gap / 2}H${inner}V${y + h - t}H${x + t}V${y + t}H${inner}V${mid - gap / 2}z`
      : `M${x} ${y}h${w}v${h}h${-w}zM${x + t} ${y + t}h${w - 2 * t}v${h - 2 * t}h${2 * t - w}z`,
    look,
  );
}

/** The middle path of a core, where the flux runs. */
export const middle = (
  { x, y, w, h, t }: Core,
  look: Look & { moves?: boolean } = {},
) => {
  const [a, b] = [t / 2, t];
  // From below the coil upwards: the way that this coil pushes.
  return path(
    `M${x + a} ${y + h - a}V${y + a}H${x + w - b + a}V${y + h - a}z`,
    look,
  );
};

/** Turns around an upright leg from `x` to `x + t`, with two ends on the left. */
export function turns(
  x: number,
  y: number,
  t: number,
  count: number,
  look?: Look,
): Draw {
  const step = 24;
  let d = `M${x - 70} ${y}H${x - 9}`;
  for (let i = 0; i < count; i++) {
    const top = y + i * step;
    d += `M${x - 9} ${top}L${x + t + 9} ${top + 12}`;
  }
  d += `M${x - 9} ${y + count * step}H${x - 70}`;
  // The short bends at both sides of the leg.
  for (let i = 0; i < count; i++) {
    const top = y + i * step;
    d += `M${x + t + 9} ${top + 12}q6 6 -4 8`;
    d += `M${x - 9} ${top + step}q-6 -6 4 -8`;
  }
  return path(d, look);
}

// ---- Iron ------------------------------------------------------------------

/**
 * A hysteresis loop in units of its own: `coercive` is the wanted width, `full`
 * the highest H and `steep` how slowly it turns over. B goes up to about 1.
 */
export function loop(coercive: number, full = 3, steep = 0.7) {
  const s = (h: number) => Math.tanh(h / steep);
  const lift = (s(full + coercive) - s(full - coercive)) / 2;
  const down = (h: number) => s(h + coercive) - lift;
  const up = (h: number) => s(h - coercive) + lift;
  /** Its area, in H times B. */
  let area = 0;
  for (let i = 0; i < 600; i++) {
    const h = -full + ((i + 0.5) * full) / 300;
    area += ((down(h) - up(h)) * full) / 300;
  }
  return { up, down, area, full, top: down(full), rest: down(0) };
}

/** Both sides of a loop as one closed line on the sheet of a graph. */
export function loopPath(
  frame: Graph,
  { up, down, full }: ReturnType<typeof loop>,
  look: Look & { fill?: boolean; moves?: boolean } = {},
): Draw {
  const at = placeIn(frame);
  const places: string[] = [];
  for (let i = 0; i <= 80; i++) {
    const h = -full + (i * full) / 40;
    places.push(at(h, up(h)).join(" "));
  }
  for (let i = 80; i >= 0; i--) {
    const h = -full + (i * full) / 40;
    places.push(at(h, down(h)).join(" "));
  }
  return path(`M${places.join("L")}z`, look);
}

/**
 * The steel of these lessons: 0.375 T at 50 A/m, 0.6 T at 100, 0.75 T at 150
 * and 1.125 T at 450.
 */
export const steelB = (h: number) => (1.5 * h) / (h + 150);
export const steelH = (b: number) => (150 * b) / (1.5 - b);
export const MU = 4 * Math.PI * 1e-7;
