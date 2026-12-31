import {
  arrow,
  circle,
  line,
  path,
  text,
  type Draw,
  type Look,
} from "@/lib/lessons/draw";
import { radians } from "../phy-1127/parts-phy1127-c";

// ---- e/m: the tube and the coils of this lab. ------------------------------

/** Charge over mass of an electron, in C/kg. */
export const EM = 1.7588e11;
/** The field of our Helmholtz coils: 132 turns each, 14.75 cm wide. */
export const field = (amps: number) =>
  (4 * Math.PI * 1e-7 * 0.8 ** 1.5 * 132 * amps) / 0.1475;
/** The radius of the beam in metres. */
export const beam = (volts: number, amps: number) =>
  Math.sqrt((2 * volts) / EM) / field(amps);

/**
 * The tube from the front, with 16 units for each cm. The gun stands still,
 * and the circle of the beam grows to the left. Parts: coils, bulb, gun, beam.
 */
export function tube(radius: number, x = 230, y = 200): Draw {
  const from = x + 96;
  const r = radius * 1600;
  // Too wide a circle ends at the glass.
  const hits = 2 * r - 96 > 128;
  const points: string[] = [];
  for (let i = 0; i <= 120; i++) {
    const angle = (i / 120) * 2 * Math.PI;
    const px = from - r + r * Math.cos(angle);
    const py = y - r * Math.sin(angle);
    if (Math.hypot(px - x, py - y) > 128) break;
    points.push(`${px} ${py}`);
  }
  return [
    circle(x, y, 190, [], { part: "coils" }),
    circle(x, y, 176, [], { part: "coils" }),
    circle(x, y, 128, [], { part: "bulb" }),
    path(`M${points.join("L")}`, {
      part: "beam",
      tone: "action",
      dashed: hits,
    }),
    path(
      `M${from - 10} ${y + 6}h20v26h-20zM${from - 5} ${y + 32}v14M${from + 5} ${y + 32}v14`,
      { part: "gun" },
    ),
  ];
}

// ---- Compound pendulum: a bar of one metre. --------------------------------

/** Its radius of gyration in metres, and g here. */
export const [GYRATION, G] = [0.2887, 9.79];
/** The time of one swing, with the knife edge l metres from the middle. */
export const swing = (l: number) =>
  2 * Math.PI * Math.sqrt((GYRATION ** 2 + l * l) / (G * l));

/**
 * The bar on its knife edge at (x, y). `l` is how far the centre of gravity
 * lies below, as a share of the length `long`. Parts: bar, holes, edge, g.
 */
export function pendulum(
  x: number,
  y: number,
  long: number,
  l: number,
  angle: number,
): Draw {
  const [c, s] = [Math.cos(radians(angle)), Math.sin(radians(angle))];
  /** A place on the bar: down from the knife edge, and across. */
  const at = (down: number, side: number) =>
    `${x + down * s + side * c} ${y + down * c - side * s}`;
  const [top, low] = [l * long - long / 2, l * long + long / 2];
  const holes = Array.from({ length: 19 }, (_, i) => (i - 9) / 20);
  return [
    path(`M${at(top, -13)}L${at(top, 13)}L${at(low, 13)}L${at(low, -13)}z`, {
      part: "bar",
    }),
    holes.map((share) => {
      const [hx, hy] = at((share + l) * long, 0)
        .split(" ")
        .map(Number);
      return share === 0 ? [] : circle(hx, hy, 4, [], { part: "holes" });
    }),
    path(`M${x - 9} ${y + 8}L${x} ${y - 6}L${x + 9} ${y + 8}z`, {
      part: "edge",
      fill: true,
      tone: "action",
    }),
    path(`M${x - 46} ${y + 9}h92`, { part: "edge" }),
    path(
      `M${at(l * long, -7)}L${at(l * long, 7)}M${at(l * long - 7, 0)}L${at(l * long + 7, 0)}`,
      { part: "g", tone: "action" },
    ),
  ];
}

// ---- Melde: a string of 9.8 mg for each cm and a fork of 64 Hz. ------------

/** The wavelength on the string in cm, for a load in grams. */
export const wavelength = (grams: number, along: boolean) =>
  Math.sqrt((grams * 980) / 0.0098) / (along ? 32 : 64);

/** A vibrating string between two places: both ends of its swing. */
export function loops(
  x1: number,
  x2: number,
  y: number,
  count: number,
  high: number,
  look: Look = {},
): Draw {
  const curveOf = (way: number) =>
    "M" +
    Array.from({ length: 121 }, (_, i) => {
      const t = i / 120;
      return `${x1 + (x2 - x1) * t} ${y - way * high * Math.sin(Math.PI * count * t)}`;
    }).join("L");
  return [path(curveOf(1), look), path(curveOf(-1), { ...look, dashed: true })];
}

/**
 * A tuning fork whose prong holds the string at (x, y). It swings up and down,
 * or along the string.
 */
export const fork = (x: number, y: number, along: boolean, look: Look): Draw =>
  along
    ? [
        path(
          `M${x} ${y}V${y + 52}q0 26 -22 26q-22 0 -22 -26V${y}M${x - 22} ${y + 78}V${y + 128}`,
          look,
        ),
        arrow(x - 12, y - 30, x + 16, y - 30, { ...look, tone: "action" }),
        arrow(x + 4, y - 30, x - 24, y - 30, { ...look, tone: "action" }),
      ]
    : [
        path(
          `M${x} ${y}H${x - 44}q-26 0 -26 22q0 22 26 22H${x}M${x - 70} ${y + 22}H${x - 104}`,
          look,
        ),
        arrow(x - 24, y - 8, x - 24, y - 38, { ...look, tone: "action" }),
        arrow(x - 24, y - 24, x - 24, y - 6, { ...look, tone: "action" }),
      ];

/** The pulley at the end of the string, and the pan with its load. */
export const pulley = (x: number, y: number, look: Look): Draw => [
  circle(x, y + 16, 16, [], look),
  line(x + 16, y + 16, x + 16, y + 96, look),
  path(`M${x + 16} ${y + 96}l-24 26h48z`, look),
  path(`M${x + 2} ${y + 122}v-14h28v14z`, { ...look, fill: true }),
];

/** A galvanometer with its needle, `share` from -1 to 1. */
export function needle(
  x: number,
  y: number,
  r: number,
  share: number,
  look: Look = {},
): Draw {
  const angle = radians(-90 + 55 * Math.max(-1, Math.min(1, share)));
  const mark = (at: number) => {
    const a = radians(-90 + 55 * at);
    return `M${x + (r - 12) * Math.cos(a)} ${y + (r - 12) * Math.sin(a)}L${x + (r - 3) * Math.cos(a)} ${y + (r - 3) * Math.sin(a)}`;
  };
  return [
    circle(x, y, r, [], look),
    path([-1, -0.5, 0, 0.5, 1].map(mark).join(""), look),
    line(x, y, x + (r - 16) * Math.cos(angle), y + (r - 16) * Math.sin(angle), {
      ...look,
      tone: "action",
    }),
  ];
}

/** An arc with a small arrow head, such as for an angle. */
export const bow = (
  x: number,
  y: number,
  r: number,
  from: number,
  to: number,
  look: Look = {},
) =>
  path(
    "M" +
      Array.from({ length: 25 }, (_, i) => {
        const a = radians(from + ((to - from) * i) / 24);
        return `${x + r * Math.cos(a)} ${y - r * Math.sin(a)}`;
      }).join("L"),
    look,
  );

export const label = (x: number, y: number, words: string, part: string) =>
  text(x, y, words, { part, at: "start" });

/** A resistor on a wire that runs aslant, such as an arm of a bridge. */
export function aslant(
  [x1, y1]: [number, number],
  [x2, y2]: [number, number],
  look: Look = {},
): Draw {
  const long = Math.hypot(x2 - x1, y2 - y1);
  const [c, s] = [(x2 - x1) / long, (y2 - y1) / long];
  const zigzag = [0, 6, 18, 30, 42, 54, 66, 72].map((a, i) => {
    const [along, off] = [
      (long - 72) / 2 + a,
      i === 0 || i === 7 ? 0 : i % 2 ? -12 : 12,
    ];
    return `${x1 + along * c - off * s} ${y1 + along * s + off * c}`;
  });
  return path(`M${x1} ${y1}L${zigzag.join("L")}L${x2} ${y2}`, look);
}
