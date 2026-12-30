import {
  box,
  circle,
  dot,
  line,
  path,
  type Draw,
  type Look,
} from "@/lib/lessons/draw";
import {
  bar,
  degrees,
  shape,
  sin,
  surface,
  toward,
} from "../me-2155/parts-statics";

/** Shapes and sums that the lessons of ME 2156 share. */

type Point = [number, number];
const at = ([x, y]: Point) => `${x.toFixed(1)} ${y.toFixed(1)}`;

/** A gear with `count` teeth, seen from its side. */
export const gear = (
  x: number,
  y: number,
  r: number,
  count: number,
  look?: Look,
  first = 90,
): Draw => {
  const pitch = 360 / count;
  const high = r * 1.09;
  const points = Array.from({ length: count }, (_, i) => {
    const mid = first + i * pitch;
    return [
      toward(x, y, mid - pitch * 0.28, r),
      toward(x, y, mid - pitch * 0.14, high),
      toward(x, y, mid + pitch * 0.14, high),
      toward(x, y, mid + pitch * 0.28, r),
    ];
  }).flat();
  return path("M" + points.map(at).join("L") + "z", look);
};

/** A weight on a rope that hangs down from (x, y). */
export const load = (
  x: number,
  y: number,
  length: number,
  look?: Look,
  words = "",
): Draw => [
  line(x, y, x, y + length, look),
  box(x - 32, y + length, 64, 48, words, look),
];

/** A pin that joins two links. */
export const joint = (x: number, y: number, look?: Look): Draw => [
  circle(x, y, 8, [], look),
];

/** A crank that drives a block on a straight track, for any crank angle. */
export function sliderCrank(
  [x, y]: Point,
  r: number,
  l: number,
  angle: number,
): Draw {
  const pin = toward(x, y, angle, r);
  const end = x + slider(r, l, angle);
  const far = x + r + l + 44;
  const near = x + l - r - 44;
  return [
    circle(x, y, r, [], { part: "circle", dashed: true }),
    line(near, y - 32, far, y - 32, { part: "guide" }),
    surface(near, y + 32, far, y + 32, { part: "guide" }),
    line(x, y, ...pin, { part: "crank", tone: "action" }),
    line(...pin, end, y, { part: "rod" }),
    box(end - 40, y - 30, 80, 60, [], { part: "slider" }),
    dot(x, y, { part: "crank" }),
    dot(...pin, { part: "crank rod", tone: "action" }),
    dot(end, y, { part: "rod slider" }),
  ];
}

/** How far the block is from the crankshaft. */
export const slider = (r: number, l: number, angle: number) =>
  r * sin(90 - angle) + Math.sqrt(l * l - (r * sin(angle)) ** 2);

/**
 * A Geneva drive. Its crank pin enters a slot at `turned` 0, and then drives
 * the wheel until it leaves the slot again. The wheel turns with the clock.
 */
export function genevaAngle(slots: number, turned: number) {
  const full = Math.floor(turned / 360);
  const now = turned - full * 360;
  const drives = 180 - 360 / slots;
  const step = 360 / slots;
  if (now >= drives) return { wheel: (full + 1) * step, moves: false };
  const phi = now - drives / 2;
  const r = sin(180 / slots);
  const lean = degrees(Math.atan2(r * sin(phi), 1 - r * sin(90 - phi)));
  return { wheel: full * step + lean + step / 2, moves: now > 0 };
}

export function geneva(
  [x, y]: Point,
  apart: number,
  slots: number,
  turned: number,
): Draw {
  const step = 360 / slots;
  const crank = apart * sin(180 / slots);
  const wheel = apart * sin(90 - 180 / slots);
  const drives = 180 - step;
  const { wheel: lean } = genevaAngle(slots, turned);
  const half = 11;
  const edge = degrees(Math.asin(half / wheel));
  // Where the round cut for the lock disc begins.
  const cut = step / 2 - edge - Math.min(9, step / 8);
  const lock = Math.sqrt(
    apart ** 2 + wheel ** 2 - 2 * apart * wheel * sin(90 - cut),
  );
  const deep = apart - crank - half;
  let d = "";
  for (let i = 0; i < slots; i++) {
    const middle = i * step - lean;
    const slot = middle + step / 2;
    const [a, b] = [
      toward(x, y, middle - cut, wheel),
      toward(x, y, middle + cut, wheel),
    ];
    const side = (away: number, way: number): Point => {
      const [px, py] = toward(x, y, slot, away);
      return toward(px, py, slot + 90 * way, half);
    };
    d +=
      `${i ? "L" : "M"}${at(a)}A${lock.toFixed(1)} ${lock.toFixed(1)} 0 0 1 ${at(b)}` +
      `A${wheel.toFixed(1)} ${wheel.toFixed(1)} 0 0 0 ${at(side(Math.sqrt(wheel ** 2 - half ** 2), -1))}` +
      `L${at(side(deep + half, -1))}A${half} ${half} 0 0 1 ${at(side(deep + half, 1))}` +
      `L${at(side(Math.sqrt(wheel ** 2 - half ** 2), 1))}` +
      `A${wheel.toFixed(1)} ${wheel.toFixed(1)} 0 0 0 ${at(toward(x, y, middle + step - cut, wheel))}`;
  }
  const cx = x + apart;
  // The pin comes from above on the left of its shaft.
  const pinAngle = 180 - drives / 2 + turned;
  const pin = toward(cx, y, pinAngle, crank);
  const open = Math.min(75, drives / 2 + 8);
  const [from, to] = [
    toward(cx, y, pinAngle + open, lock - 3),
    toward(cx, y, pinAngle - open, lock - 3),
  ];
  return [
    path(d + "z", { part: "wheel" }),
    dot(x, y, { part: "wheel" }),
    path(
      `M${at(from)}A${(lock - 3).toFixed(1)} ${(lock - 3).toFixed(1)} 0 1 0 ${at(to)}Q${at(toward(cx, y, pinAngle, lock * 0.2))} ${at(from)}`,
      { part: "lock" },
    ),
    line(cx, y, ...pin, { part: "pin", tone: "action" }),
    dot(cx, y, { part: "pin lock" }),
    circle(...pin, 8, [], { part: "pin", tone: "action" }),
  ];
}

/** The angles of a quick return: `forward` for the cut and `back`. */
export const strokeAngles = (r: number, d: number) => {
  const back = 2 * degrees(Math.acos(r / d));
  return { forward: 360 - back, back };
};

/**
 * A crank and slotted lever. The lever turns on a pivot `d` below the crank
 * and is `l` long. `turned` counts with the clock from the start of the cut.
 */
export function quickReturn(
  [x, y]: Point,
  { r, d, l, turned }: { r: number; d: number; l: number; turned: number },
): Draw {
  const { forward } = strokeAngles(r, d);
  const pin = toward(x, y, 90 + forward / 2 - turned, r);
  const foot = y + d;
  const lean = degrees(Math.atan2(foot - pin[1], pin[0] - x));
  const top = toward(x, foot, lean, l);
  const ram = foot - l - 60;
  const hook = top[0] + Math.sqrt(180 ** 2 - (top[1] - ram) ** 2);
  const side = (away: number, along: number) =>
    toward(...toward(x, foot, lean, along), lean + 90, away);
  const slot = [d - r - 26, d + r + 18] as const;
  return [
    circle(x, y, r, [], { part: "circle", dashed: true }),
    path(
      `M${at(side(15, -8))}L${at(side(15, l + 8))}L${at(side(-15, l + 8))}L${at(side(-15, -8))}z`,
      { part: "lever" },
    ),
    path(
      `M${at(side(7, slot[0]))}L${at(side(7, slot[1]))}L${at(side(-7, slot[1]))}L${at(side(-7, slot[0]))}z`,
      { part: "lever" },
    ),
    line(x, y, ...pin, { part: "crank", tone: "action" }),
    dot(x, y, { part: "crank" }),
    circle(...pin, 7, [], { part: "crank", tone: "action" }),
    dot(x, foot, { part: "pivot lever" }),
    line(...top, hook, ram, { part: "rod" }),
    dot(...top, { part: "rod lever" }),
    dot(hook, ram, { part: "rod ram" }),
    path(
      `M${(hook - 30).toFixed(1)} ${(ram - 14).toFixed(1)}h150v-14h26v58l-14 12l-12 -12v-30h-150z`,
      { part: "ram" },
    ),
  ];
}

/** A helical spring that hangs from (x, y) and is `length` long. */
export const coilSpring = (
  x: number,
  y: number,
  length: number,
  turns = 9,
  look?: Look,
  wide = 26,
): Draw => {
  const lead = 14;
  const steps = turns * 16;
  const points = Array.from({ length: steps + 1 }, (_, i): Point => {
    const t = i / steps;
    const angle = t * turns * 2 * Math.PI;
    return [
      x + wide * Math.sin(angle),
      y + lead + t * (length - 2 * lead) + 5 * (1 - Math.cos(angle)),
    ];
  });
  return path(
    `M${x} ${y}L${points.map(at).join("L")}L${x} ${y + length}`,
    look,
  );
};

/** The force at which the pulley slips. A flat belt has a groove of 180. */
export const slipsAt = (
  preload: number,
  mu: number,
  lap: number,
  groove = 180,
) => preload * (1 - Math.exp((-mu * lap * Math.PI) / 180 / sin(groove / 2)));

/**
 * The belt apparatus: a pulley, a belt from its load on the left over the top
 * to a peg, and a thin rope with the driving load on the right.
 */
export function beltRig([x, y]: Point, r: number, lap: number): Draw {
  const peg = toward(x, y, 180 - lap, r + 10);
  return [
    circle(x, y, r, [], { part: "pulley" }),
    circle(x, y, 8, [], { part: "pulley" }),
    path(
      `M${x - r - 7} ${y + 96}V${y}A${r + 7} ${r + 7} 0 0 1 ${at(toward(x, y, 180 - lap, r + 7))}`,
      { part: "belt" },
    ),
    path(
      `M${x - r - 13} ${y + 96}V${y}A${r + 13} ${r + 13} 0 0 1 ${at(toward(x, y, 180 - lap, r + 13))}`,
      { part: "belt" },
    ),
    circle(...peg, 9, [], { part: "peg" }),
    load(x - r - 10, y + 96, 22, { part: "preload" }, "F_1"),
    load(x + r, y, 118, { part: "drive", tone: "action" }, "F"),
  ];
}

/**
 * A straight bar, 1 m long, that hangs from one end, with a mass `m` that is
 * clamped on it `y` below the pivot. The bar weighs 1 kg. Seconds and metres.
 */
export function pendulum(m: number, y: number) {
  const all = 1 + m;
  const h = (0.5 + m * y) / all;
  const inertia = 1 / 3 + m * y * y;
  return {
    h,
    k: Math.sqrt(inertia / all - h * h),
    period: 2 * Math.PI * Math.sqrt(inertia / (all * 9.81 * h)),
  };
}

/** The bar on its pivot at (x, top), `long` on the sheet, leaning by an angle. */
export function hangingBar(
  [x, top]: Point,
  long: number,
  { m, y, lean = 0 }: { m: number; y: number; lean?: number },
): Draw {
  const down = 270 + lean;
  const along = (s: number) => toward(x, top, down, s * long);
  const [mx, my] = along(y);
  const size = 26 + 14 * Math.sqrt(m);
  return [
    surface(x + 46, top - 14, x - 46, top - 14, { part: "pivot" }),
    path(`M${x - 12} ${top - 14}L${x} ${top}L${x + 12} ${top - 14}`, {
      part: "pivot",
    }),
    bar(...along(-0.03), ...along(1), 14, { part: "bar" }),
    shape(
      [
        [-0.75, -0.5],
        [0.75, -0.5],
        [0.75, 0.5],
        [-0.75, 0.5],
      ].map(([across, on]) =>
        toward(...toward(mx, my, down, on * size), lean, across * size),
      ),
      { part: "mass", fill: true },
    ),
    dot(...along(pendulum(m, y).h), { part: "g", tone: "action" }),
  ];
}

/**
 * The scale of a helical steel spring in N/m, from the wire, the mean
 * diameter of the coils (both in mm) and the number of working turns.
 */
export const springScale = (wire: number, turns: number, mean = 20) =>
  (79e9 * (wire / 1000) ** 4) / (8 * (mean / 1000) ** 3 * turns);
