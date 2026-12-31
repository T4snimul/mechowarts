import {
  arrow,
  line,
  path,
  text,
  type Draw,
  type Look,
} from "@/lib/lessons/draw";
import { diode } from "../eee-2187/parts-diodes";

/** A number as we write it on paper, without a long tail. */
export const tidy = (value: number, digits = 2) =>
  Number(value.toFixed(digits));
/** The same with its zeros at the end, such as 1.50. */
export const fixed = (value: number, digits = 2) =>
  value.toFixed(digits).replace("-", "−");
export const radians = (degrees: number) => (degrees * Math.PI) / 180;
export const degrees = (angle: number) => (angle * 180) / Math.PI;

export type Point = [number, number];

/** The part of a line that is on the sheet, or nothing. */
export function onSheet(
  [x1, y1]: Point,
  [x2, y2]: Point,
  [left, top, right, bottom] = [4, 0, 676, 408],
): [Point, Point] | undefined {
  let [from, to] = [0, 1];
  for (const [p, q] of [
    [x1 - x2, x1 - left],
    [x2 - x1, right - x1],
    [y1 - y2, y1 - top],
    [y2 - y1, bottom - y1],
  ]) {
    if (p === 0) {
      if (q < 0) return;
    } else if (p < 0) from = Math.max(from, q / p);
    else to = Math.min(to, q / p);
  }
  if (from >= to) return;
  const at = (t: number): Point => [x1 + t * (x2 - x1), y1 + t * (y2 - y1)];
  return [at(from), at(to)];
}

/** Light along some points, with an arrow head in the middle of long pieces. */
export function ray(points: Point[], look: Look = {}, heads = true): Draw {
  const d = points.slice(1).map((end, i) => {
    const seen = onSheet(points[i], end);
    if (!seen) return "";
    const [[x1, y1], [x2, y2]] = seen;
    const piece = `M${x1} ${y1}L${x2} ${y2}`;
    if (!heads || Math.hypot(x2 - x1, y2 - y1) < 46) return piece;
    const angle = Math.atan2(y2 - y1, x2 - x1);
    const [x, y] = [
      (x1 + x2) / 2 + 7 * Math.cos(angle),
      (y1 + y2) / 2 + 7 * Math.sin(angle),
    ];
    const wing = (turn: number) =>
      `${x - 13 * Math.cos(angle + turn)} ${y - 13 * Math.sin(angle + turn)}`;
    return `${piece}M${wing(0.45)}L${x} ${y}L${wing(-0.45)}`;
  });
  return path(d.join("") || "M0 0", look);
}

/** A thin lens, seen from the side. */
export function lens(
  x: number,
  y: number,
  half: number,
  { concave, ...look }: Look & { concave?: boolean } = {},
): Draw {
  const [top, low] = [y - half, y + half];
  return path(
    concave
      ? `M${x - 17} ${top}H${x + 17}Q${x - 7} ${y} ${x + 17} ${low}H${x - 17}Q${x + 7} ${y} ${x - 17} ${top}z`
      : `M${x} ${top}Q${x + 32} ${y} ${x} ${low}Q${x - 32} ${y} ${x} ${top}z`,
    look,
  );
}

/** Where a thin lens puts the image. Real distances are positive. */
export const imageAt = (u: number, f: number) => (u * f) / (u - f);

/**
 * The three rays that build an image, worked out with the lens equation. The
 * lens stands at (x, y), the object at a distance u, h units high. The first
 * ray comes in parallel, the second goes through the centre, and the third
 * leaves parallel.
 */
export function imaging(
  { x, y, f, u, h }: { x: number; y: number; f: number; u: number; h: number },
  /** How far the rays go on behind the lens. */
  reach = 676,
) {
  const v = imageAt(u, f);
  const m = -v / u;
  const tip: Point = [x - u, y - h];
  const image: Point = [x + v, y - m * h];
  const rays = [y - h, y, y - m * h].map((at) => {
    const hit: Point = [x, at];
    const slope = (image[1] - at) / (image[0] - x);
    const end: Point = v > 0 ? image : [reach, at + slope * (reach - x)];
    return {
      light: [tip, hit, end],
      /** The eye thinks that the light came along here. */
      back: v > 0 ? [] : [hit, image],
    };
  });
  return { v, m, tip, image, rays };
}

/** A length between two places, with its name below or above the line. */
export function span(
  x1: number,
  x2: number,
  y: number,
  name: string,
  { above, ...look }: Look & { above?: boolean } = {},
): Draw {
  const head = (x: number, way: number) =>
    `M${x + 11 * way} ${y - 6}L${x} ${y}L${x + 11 * way} ${y + 6}`;
  return [
    path(`M${x1} ${y}H${x2}${head(x1, 1)}${head(x2, -1)}`, look),
    text((x1 + x2) / 2, y + (above ? -24 : 26), name, look),
  ];
}
/** The same from top to bottom, with its name beside it. */
export function rise(
  x: number,
  y1: number,
  y2: number,
  name: string,
  { left, ...look }: Look & { left?: boolean } = {},
): Draw {
  const head = (y: number, way: number) =>
    `M${x - 6} ${y + 11 * way}L${x} ${y}L${x + 6} ${y + 11 * way}`;
  return [
    path(`M${x} ${y1}V${y2}${head(y1, 1)}${head(y2, -1)}`, look),
    text(x + (left ? -16 : 16), (y1 + y2) / 2, name, {
      ...look,
      at: left ? "end" : "start",
    }),
  ];
}

/** A curve through many points. */
export const curve = (points: Point[], look: Look = {}) =>
  path("M" + points.map((p) => p.join(" ")).join("L"), look);

/** Light as a short wave with an arrow head, from one place to another. */
export function photon(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  look: Look = {},
  waves = 3,
  high = 9,
): Draw {
  const long = Math.hypot(x2 - x1, y2 - y1);
  const [c, s] = [(x2 - x1) / long, (y2 - y1) / long];
  const at = (a: number, b: number) =>
    `${x1 + a * c - b * s} ${y1 + a * s + b * c}`;
  const body = long - 16;
  const points = Array.from({ length: waves * 12 + 1 }, (_, i) =>
    at((i / (waves * 12)) * body, high * Math.sin((i / 12) * 2 * Math.PI)),
  );
  return path(
    `M${points.join("L")}L${at(long, 0)}M${at(long - 13, -7)}L${at(long, 0)}L${at(long - 13, 7)}`,
    look,
  );
}

/** Light of a point through a round opening: the Airy pattern, from 0 to 1. */
export function airy(x: number): number {
  if (Math.abs(x) < 1e-6) return 1;
  // Bessel's J1, from its integral.
  const count = 60;
  let sum = 0;
  for (let i = 0; i < count; i++) {
    const t = ((i + 0.5) * Math.PI) / count;
    sum += Math.cos(t - x * Math.sin(t));
  }
  return ((2 * sum) / count / x) ** 2;
}
/** Its first dark ring. */
export const FIRST_DARK = 3.8317;

/** A light emitting diode on a wire, with its two arrows of light. */
export function led(
  x: number,
  y: number,
  length: number,
  { down, ...look }: Look & { down?: boolean } = {},
): Draw {
  const mid = length / 2;
  return [
    diode(x, y, length, "", { down, ...look }),
    [-12, 10].map((far) =>
      down
        ? arrow(x + 28, y + mid + far, x + 60, y + mid + far - 22, look)
        : arrow(x + mid + far, y - 28, x + mid + far + 22, y - 60, look),
    ),
  ];
}

/**
 * The current of a solar cell in amperes. In full sun, 1, it gives 3 A when
 * it is shorted and 0.6 V when it is open.
 */
export const solar = (sun: number) => (volts: number) =>
  3 * sun - 3 * Math.exp(-20) * (Math.exp(volts / 0.03) - 1);
/** Where this cell gives the most power. */
export function best(sun: number) {
  let found = { volts: 0, amps: 0, watts: 0 };
  for (let volts = 0; volts <= 0.6; volts += 0.0005) {
    const amps = solar(sun)(volts);
    if (volts * amps > found.watts)
      found = { volts, amps, watts: volts * amps };
  }
  return found;
}

/** Where the front of the fibre is, its axis, and half of the core. */
export const [FRONT, MIDDLE, CORE] = [130, 205, 60];
const inCore = 1.5;
/**
 * A ray that meets the front of a fibre at an angle in degrees. The core has
 * n = 1.5. The rays are worked out, but the angles are larger than real ones.
 */
export function inFibre(angle: number, cladding: number) {
  const inside = Math.asin(Math.sin(radians(angle)) / inCore);
  const points: Point[] = [
    [40, MIDDLE + 90 * Math.tan(radians(angle))],
    [FRONT, MIDDLE],
  ];
  const critical = Math.asin(cladding / inCore);
  const stays = Math.PI / 2 - inside >= critical;
  let up = -1;
  let [x, y] = [FRONT, MIDDLE];
  while (x < 640) {
    const wall = MIDDLE + up * CORE;
    const next = x + Math.abs(wall - y) / Math.tan(inside);
    if (next > 640) {
      points.push([640, y + up * (640 - x) * Math.tan(inside)]);
      break;
    }
    points.push([next, wall]);
    [x, y] = [next, wall];
    if (!stays) {
      const out = Math.asin((inCore * Math.cos(inside)) / cladding);
      points.push([x + 58 * Math.tan(out), y + up * 58]);
      break;
    }
    up = -up;
  }
  return { points, stays, inside, critical };
}
export const fibre: Draw = [
  path(`M${FRONT} ${MIDDLE - CORE}H640M${FRONT} ${MIDDLE + CORE}H640`, {
    part: "core",
  }),
  path(
    `M${FRONT} ${MIDDLE - 110}H640M${FRONT} ${MIDDLE + 110}H640M${FRONT} ${MIDDLE - 110}V${MIDDLE + 110}`,
    { part: "cladding" },
  ),
  line(30, MIDDLE, 640, MIDDLE, { tone: "soft", dashed: true }),
];
