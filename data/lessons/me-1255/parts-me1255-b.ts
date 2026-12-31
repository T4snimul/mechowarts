import {
  arrow,
  box,
  circle,
  dot,
  graph,
  line,
  path,
  placeIn,
  text,
  type Draw,
  type Graph,
  type Look,
} from "@/lib/lessons/draw";
import { tidy } from "./parts-thermo-a";

export type Points = [number, number][];
type At = [number, number, number, number];

/** What air is in every air standard cycle. */
export const G = 1.4;
export const CP = 1.005;
export const CV = 0.718;

/** A line through points of the sheet. */
export const trace = (points: Points, look?: Look & { fill?: boolean }) =>
  path("M" + points.map(([x, y]) => `${tidy(x)} ${tidy(y)}`).join("L"), look);

/** The same with an arrow head on the way, to show the direction. */
export function run(points: Points, look?: Look, where = 0.55): Draw {
  const steps = points
    .slice(1)
    .map(([x, y], i) => Math.hypot(x - points[i][0], y - points[i][1]));
  let left = steps.reduce((sum, one) => sum + one, 0) * where;
  let i = 0;
  while (i < steps.length - 1 && left > steps[i]) left -= steps[i++];
  const [[x1, y1], [x2, y2]] = [points[i], points[i + 1]];
  const part = steps[i] ? left / steps[i] : 0;
  const x = x1 + (x2 - x1) * part;
  const y = y1 + (y2 - y1) * part;
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const wing = (turn: number) =>
    `${tidy(x - 14 * Math.cos(angle + turn))} ${tidy(y - 14 * Math.sin(angle + turn))}`;
  return [
    trace(points, look),
    path(
      `M${wing(0.5)}L${tidy(x)} ${tidy(y)}L${wing(-0.5)}`,
      look && { ...look, dashed: false },
    ),
  ];
}

const many = (count = 32) =>
  Array.from({ length: count + 1 }, (_, i) => i / count);

// ---- Cycles with air -------------------------------------------------------

/** Volume and temperature, both compared with state 1. */
type Air = { v: number; t: number };
const pressure = ({ v, t }: Air, v1: number) => (t * v1) / v;
const entropy = ({ v, t }: Air, v1: number) =>
  Math.log(t) + (G - 1) * Math.log(v / v1);

export type Step = {
  /** Such as "12", the part of this process in both diagrams. */
  part: string;
  from: Air;
  to: Air;
  /** What stays the same on the way. */
  same: "s" | "v" | "p" | "t";
};

const wayOf = ({ from, to, same }: Step): Air[] =>
  many().map((k) => {
    if (same === "v") return { v: from.v, t: from.t + (to.t - from.t) * k };
    const v = from.v * (to.v / from.v) ** k;
    if (same === "t") return { v, t: from.t };
    if (same === "p") return { v, t: (from.t * v) / from.v };
    return { v, t: from.t * (from.v / v) ** (G - 1) };
  });

type Spot = [dx: number, dy: number];
type Names = Record<string, { pv: Spot; ts: Spot }>;

/**
 * The p-V diagram (left) and the T-s diagram (right) of a cycle with air. Every
 * curve is worked out. A process has the same part in both, such as "23".
 */
export function airCycle(
  steps: Step[],
  names: Names,
  {
    pv = [46, 60, 250, 280] as At,
    ts = [392, 60, 250, 280] as At,
    dashed = "",
    /** The ends of the axes, when they must not move with the cycle. */
    most = {} as { p?: number; v?: number; t?: number; s?: number },
    extra = (() => []) as (
      pv: (v: number, p: number) => [number, number],
      ts: (s: number, t: number) => [number, number],
    ) => Draw,
  } = {},
): Draw {
  const v1 = steps[0].from.v;
  const all = steps.flatMap(wayOf);
  const ps = all.map((one) => pressure(one, v1));
  const ss = all.map((one) => entropy(one, v1));
  const vMost = Math.max(...all.map(({ v }) => v));
  const [s0, s1] = [Math.min(...ss), Math.max(...ss)];
  const left: Graph = {
    at: pv,
    x: [0, most.v ?? vMost * 1.1],
    y: [0, most.p ?? Math.max(...ps) * 1.06],
    xName: "V",
    yName: "p",
  };
  const wide = most.s ?? s1 - s0;
  const right: Graph = {
    at: ts,
    x: [0, wide * 1.48],
    y: [0, most.t ?? Math.max(...all.map(({ t }) => t)) * 1.06],
    xName: "s",
    yName: "T",
  };
  const a = placeIn(left);
  // The axis stands a little left of the cycle, since only changes of s count.
  const bOf = placeIn(right);
  const b = (s: number, t: number) => bOf(s - s0 + wide * 0.28, t);
  return [
    graph(left),
    graph(right),
    extra(a, b),
    steps.map((step) => {
      const way = wayOf(step);
      const look: Look = {
        part: step.part,
        tone: "action",
        dashed: dashed.split(" ").includes(step.part),
      };
      return [
        run(
          way.map((one) => a(one.v, pressure(one, v1))),
          look,
        ),
        run(
          way.map((one) => b(entropy(one, v1), one.t)),
          look,
        ),
      ];
    }),
    steps.map(({ part, from }) => {
      const name = part[0];
      const [x, y] = a(from.v, pressure(from, v1));
      const [q, w] = b(entropy(from, v1), from.t);
      const spot = names[name];
      return [
        dot(x, y),
        dot(q, w),
        text(x + spot.pv[0], y + spot.pv[1], name),
        text(q + spot.ts[0], w + spot.ts[1], name),
      ];
    }),
  ];
}

/** Otto: `r` is the compression ratio, `heat` is T3 over T2. */
export function otto(r: number, heat: number): Step[] {
  const one = { v: r, t: 1 };
  const two = { v: 1, t: r ** (G - 1) };
  const three = { v: 1, t: two.t * heat };
  const four = { v: r, t: heat };
  return [
    { part: "12", from: one, to: two, same: "s" },
    { part: "23", from: two, to: three, same: "v" },
    { part: "34", from: three, to: four, same: "s" },
    { part: "41", from: four, to: one, same: "v" },
  ];
}

/** Diesel: `r` is the compression ratio, `cut` is V3 over V2. */
export function diesel(r: number, cut: number): Step[] {
  const one = { v: r, t: 1 };
  const two = { v: 1, t: r ** (G - 1) };
  const three = { v: cut, t: two.t * cut };
  const four = { v: r, t: cut ** G };
  return [
    { part: "12", from: one, to: two, same: "s" },
    { part: "23", from: two, to: three, same: "p" },
    { part: "34", from: three, to: four, same: "s" },
    { part: "41", from: four, to: one, same: "v" },
  ];
}

/** Efficiency of the Diesel cycle, and of the Otto cycle for a cut-off of 1. */
export const dieselEta = (r: number, cut: number) =>
  1 - (1 / r ** (G - 1)) * (cut === 1 ? 1 : (cut ** G - 1) / (G * (cut - 1)));

/** Dual: `up` is p3 over p2, `cut` is V4 over V3. */
export function dual(r: number, up: number, cut: number): Step[] {
  const one = { v: r, t: 1 };
  const two = { v: 1, t: r ** (G - 1) };
  const three = { v: 1, t: two.t * up };
  const four = { v: cut, t: three.t * cut };
  const five = { v: r, t: up * cut ** G };
  return [
    { part: "12", from: one, to: two, same: "s" },
    { part: "23", from: two, to: three, same: "v" },
    { part: "34", from: three, to: four, same: "p" },
    { part: "45", from: four, to: five, same: "s" },
    { part: "51", from: five, to: one, same: "v" },
  ];
}

/** Brayton: `rp` is the pressure ratio, `hot` is T3 over T1. */
export function brayton(rp: number, hot: number): Step[] {
  const x = rp ** ((G - 1) / G);
  const one = { v: 1, t: 1 };
  const two = { v: x / rp, t: x };
  const three = { v: hot / rp, t: hot };
  const four = { v: hot / x, t: hot / x };
  return [
    { part: "12", from: one, to: two, same: "s" },
    { part: "23", from: two, to: three, same: "p" },
    { part: "34", from: three, to: four, same: "s" },
    { part: "41", from: four, to: one, same: "p" },
  ];
}

/** Ericsson: two lines of constant temperature, two of constant pressure. */
export function ericsson(rp: number, hot: number): Step[] {
  const one = { v: 1, t: 1 };
  const two = { v: 1 / rp, t: 1 };
  const three = { v: hot / rp, t: hot };
  const four = { v: hot, t: hot };
  return [
    { part: "12", from: one, to: two, same: "t" },
    { part: "23", from: two, to: three, same: "p" },
    { part: "34", from: three, to: four, same: "t" },
    { part: "41", from: four, to: one, same: "p" },
  ];
}

// ---- Steam -----------------------------------------------------------------
// Numbers of the NIST Chemistry WebBook (IAPWS-95), in °C, bar, kJ/kg K, m³/kg.

/** Along the dome: T, p, s_f, s_g, v_f, v_g. */
export const DOME = [
  [0, 0.006125, 0, 9.155, 0.001, 205.7],
  [32.9, 0.05, 0.476, 8.394, 0.001005, 28.18],
  [45.8, 0.1, 0.649, 8.149, 0.00101, 14.67],
  [74.2, 0.3739, 1.007, 7.692, 0.001025, 4.254],
  [102.5, 1.109, 1.336, 7.324, 0.001045, 1.537],
  [117.7, 1.845, 1.503, 7.154, 0.001058, 0.9553],
  [140.7, 3.683, 1.746, 6.923, 0.00108, 0.4996],
  [160.5, 6.257, 1.947, 6.745, 0.001103, 0.3033],
  [179.6, 9.935, 2.135, 6.587, 0.001127, 0.1956],
  [199.7, 15.45, 2.328, 6.432, 0.001156, 0.128],
  [219.9, 23.17, 2.517, 6.284, 0.00119, 0.08618],
  [240, 33.47, 2.702, 6.142, 0.001229, 0.05971],
  [260.2, 47.08, 2.887, 6, 0.001277, 0.04203],
  [279.8, 63.99, 3.067, 5.859, 0.001332, 0.03024],
  [300.1, 86.05, 3.256, 5.705, 0.001405, 0.02161],
  [320, 112.9, 3.45, 5.537, 0.001499, 0.01546],
  [335.1, 137.2, 3.606, 5.39, 0.001597, 0.01184],
  [349.9, 165.1, 3.777, 5.212, 0.001739, 0.008819],
  [360.1, 186.8, 3.918, 5.052, 0.001897, 0.006937],
  [367, 203, 4.04, 4.899, 0.002082, 0.005617],
  [371, 212.9, 4.141, 4.76, 0.002278, 0.004705],
  [373, 218.1, 4.229, 4.636, 0.002503, 0.004057],
  [373.9, 220.6, 4.407, 4.407, 0.003106, 0.003106],
];

/** Superheated steam at a constant pressure: s and T, from the dome up. */
export const ISO: Record<number, Points> = {
  10: [
    [6.585, 179.9],
    [6.696, 200],
    [6.793, 220],
    [6.968, 260],
    [7.125, 300],
    [7.269, 340],
    [7.403, 380],
    [7.529, 420],
    [7.649, 460],
    [7.764, 500],
  ],
  40: [
    [6.07, 250.3],
    [6.138, 260],
    [6.26, 280],
    [6.364, 300],
    [6.458, 320],
    [6.543, 340],
    [6.624, 360],
    [6.699, 380],
    [6.771, 400],
  ],
  100: [
    [5.616, 311],
    [5.713, 320],
    [5.878, 340],
    [6.008, 360],
    [6.117, 380],
    [6.214, 400],
    [6.383, 440],
    [6.531, 480],
    [6.599, 500],
  ],
};

type Place = (a: number, b: number) => [number, number];

/** The dome on a T-s diagram. */
export const domeTs = (at: Place, look: Look = { tone: "soft" }) =>
  trace(
    [
      ...DOME.map(([t, , sf]) => at(sf, t)),
      ...DOME.toReversed().map(([t, , , sg]) => at(sg, t)),
    ],
    look,
  );

/** The dome on a p-v diagram whose axes hold the logarithms. */
export const domePv = (at: Place, look: Look = { tone: "soft" }) => {
  const seen = DOME.slice(1);
  return trace(
    [
      ...seen.map(([, p, , , vf]) => at(Math.log10(vf), Math.log10(p))),
      ...seen
        .toReversed()
        .map(([, p, , , , vg]) => at(Math.log10(vg), Math.log10(p))),
    ],
    look,
  );
};

/**
 * Water that is heated from the pump to boiling. It really lies on the dome:
 * it is lifted a little here, as every book does, so that it can be seen.
 */
export const heating = (at: Place, from: number, to: number, lift = 32) => {
  const inside = DOME.filter(([t]) => t > from + 4 && t < to - 4);
  const start = DOME.find(([t]) => Math.abs(t - from) < 1)!;
  const up = (t: number) => t + lift * (1 - (t - from) / (to - from));
  return [
    at(start[2], from + lift),
    ...inside.map(([t, , sf]) => at(sf - 0.03, up(t))),
  ] as Points;
};

// ---- Machines of a plant ---------------------------------------------------

/** A turbine: steam enters at its small end, and it opens to the right. */
export const turbine = (
  x: number,
  y: number,
  name: string,
  look?: Look,
): Draw => [
  path(`M${x} ${y - 28}L${x + 130} ${y - 60}V${y + 60}L${x} ${y + 28}z`, look),
  text(x + 70, y, name, look),
];

/** A pump that pushes to the left or up: a circle with a triangle. */
export const pump = (x: number, y: number, look?: Look): Draw => [
  circle(x, y, 30, [], look),
  path(`M${x + 15} ${y - 26}L${x - 30} ${y}L${x + 15} ${y + 26}`, look),
];

/** A box with a pipe that winds through it, such as a condenser. */
export const coilBox = (
  x: number,
  y: number,
  w: number,
  h: number,
  look?: Look,
): Draw => [
  box(x, y, w, h, [], look),
  path(
    `M${x + w + 34} ${y + h * 0.3}H${x + w * 0.3}L${x + w * 0.62} ${y + h / 2}L${x + w * 0.3} ${y + h * 0.7}H${x + w + 34}`,
    look,
  ),
];

// ---- Engine ----------------------------------------------------------------

/** How far the piston is from the top, in cranks. The rod is `rod` cranks long. */
export const pistonAt = (degrees: number, rod = 3) => {
  const a = (degrees * Math.PI) / 180;
  return 1 + rod - Math.cos(a) - Math.sqrt(rod ** 2 - Math.sin(a) ** 2);
};

/** One valve in the head. Its plate hangs below the head when it is open. */
const valve = (x: number, y: number, open: boolean, look: Look): Draw => {
  const down = open ? 15 : 0;
  return path(
    `M${x} ${y - 34 + down}V${y + 6 + down}M${x - 15} ${y + 6 + down}h30`,
    look,
  );
};

/**
 * A cylinder cut open, with its middle at `x` and its head at `y`. The crank
 * turns clockwise, and 0 degrees is top dead centre.
 */
export function engine(
  x: number,
  y: number,
  degrees: number,
  {
    inlet = false,
    exhaust = false,
    fire = false,
    diesel: injector = false,
    part = "",
    crank = 48,
  } = {},
): Draw {
  const w = 52;
  const rod = 2.6;
  const top = y + 24 + pistonAt(degrees, rod) * crank;
  const pin = top + 24;
  const cy = y + 24 + 24 + (1 + rod) * crank;
  const a = (degrees * Math.PI) / 180;
  const [px, py] = [x + crank * Math.sin(a), cy - crank * Math.cos(a)];
  const wall = y + 24 + 2 * crank + 46;
  const on = (name: string, tone?: Look["tone"]): Look => ({
    part: [part, name].filter(Boolean).join(" "),
    ...(tone ? { tone } : {}),
  });
  return [
    // Walls and head, with the two ports left open.
    path(
      `M${x - w} ${wall}V${y}M${x + w} ${wall}V${y}M${x - w} ${y}h8M${x - 10} ${y}h20M${x + w - 8} ${y}h8`,
      on("cylinder"),
    ),
    valve(x - 27, y, inlet, on("inlet", inlet ? "action" : undefined)),
    valve(x + 27, y, exhaust, on("exhaust", exhaust ? "action" : undefined)),
    injector
      ? path(`M${x - 5} ${y - 30}v32l5 10l5 -10v-32z`, on("plug"))
      : path(`M${x} ${y - 30}v36M${x - 5} ${y + 13}h10v-13`, on("plug")),
    fire
      ? path(
          `M${x - 18} ${y + 22}l-9 8M${x + 18} ${y + 22}l9 8M${x} ${y + 18}v12`,
          on("fire", "action"),
        )
      : [],
    path(
      `M${x - w + 3} ${top}h${2 * w - 6}v44h${-(2 * w - 6)}zM${x - w + 3} ${top + 10}h${2 * w - 6}`,
      on("piston"),
    ),
    line(x, pin, px, py, on("rod")),
    circle(x, cy, crank, [], { ...on("crank"), dashed: true, tone: "soft" }),
    line(x, cy, px, py, on("crank")),
    dot(x, cy, on("crank")),
    dot(px, py, on("crank")),
  ];
}

/** An arrow beside a cylinder that shows where the piston goes. */
export const going = (x: number, y: number, down: boolean, part: string) =>
  down
    ? arrow(x, y, x, y + 56, { part, tone: "action" })
    : arrow(x, y + 56, x, y, { part, tone: "action" });

// ---- The steam cycle with 40 bar, 400 °C and 0.1 bar --------------------------

const TS: Graph = {
  at: [70, 40, 560, 320],
  x: [0, 9.2],
  y: [0, 510],
  xName: "s",
  yName: "T",
};
const PV: Graph = {
  at: [110, 40, 520, 320],
  x: [0.5, 5.9],
  y: [0.4, 4.6],
  xName: "v",
  yName: "p",
  yMarks: [
    [Math.log10(0.1) + 2, "0.1 bar"],
    [Math.log10(40) + 2, "40 bar"],
  ],
};
/** The T axis starts at 60 degrees below zero, for air under the cycle. */
export const lowPlace = (graphOf: Graph): Place => {
  const at = placeIn(graphOf);
  return (s, t) => at(s, t + 60);
};
/** Both axes hold powers of ten, or water would not be seen beside steam. */
export const logPlace = (graphOf: Graph): Place => {
  const at = placeIn(graphOf);
  return (v, p) => at(v + 4, p + 2);
};
const action = (part: string): Look => ({ part, tone: "action" });
const states = (
  list: [name: string, at: [number, number], dx: number, dy: number][],
): Draw =>
  list.map(([name, [x, y], dx, dy]) => [dot(x, y), text(x + dx, y + dy, name)]);

/** T-s diagram of the Rankine cycle, with the cycle without superheat. */
export function rankineTs(): Draw {
  const at = lowPlace(TS);
  const water = heating(at, 45.8, 250.35);
  return [
    graph(TS),
    domeTs(at),
    run([at(0.649, 45.8), water[0]], action("12"), 1),
    run([...water, at(2.797, 250.35)], action("23 heat"), 0.5),
    run([at(2.797, 250.35), at(6.07, 250.35)], action("23 boil")),
    run(
      ISO[40].map(([s, t]) => at(s, t)),
      action("23 super"),
      0.7,
    ),
    run([at(6.771, 400), at(6.771, 45.8)], action("34")),
    run([at(6.771, 45.8), at(0.649, 45.8)], action("41")),
    line(...at(6.07, 250.35), ...at(6.07, 45.8), { part: "wet", dashed: true }),
    states([
      ["1", at(0.649, 45.8), 4, 26],
      ["2", water[0], -12, -22],
      ["3", at(6.771, 400), 22, -4],
      ["4", at(6.771, 45.8), 4, 26],
    ]),
  ];
}

/** The same cycle on a p-v diagram. */
export function rankinePv(): Draw {
  const at = logPlace(PV);
  const p = (v: number, bar: number) => at(Math.log10(v), Math.log10(bar));
  const down: Points = [
    [0.07343, 40],
    [0.09183, 30],
    [0.1257, 20],
    [0.2145, 10],
    [0.3711, 5],
    [0.8295, 2],
    [1.53, 1],
    [6.42, 0.2],
    [11.98, 0.1],
  ];
  return [
    graph(PV),
    domePv(at),
    run([p(0.00101, 0.1), p(0.00101, 40)], action("12")),
    run([p(0.00101, 40), p(0.07343, 40)], action("23")),
    run(
      down.map(([v, bar]) => p(v, bar)),
      action("34"),
    ),
    run([p(11.98, 0.1), p(0.00101, 0.1)], action("41")),
    states([
      ["1", p(0.00101, 0.1), -18, -20],
      ["2", p(0.00101, 40), -4, -26],
      ["3", p(0.07343, 40), 16, -22],
      ["4", p(11.98, 0.1), 14, -22],
    ]),
  ];
}

// ---- The reheat cycle: 100 bar, 10 bar and 0.1 bar, both times 500 °C ---------

/** T-s diagram with two expansions. Dashed: the first one without reheat. */
export function reheatTs(): Draw {
  const all = { ...TS, y: [0, 610] as [number, number] };
  const at = lowPlace(all);
  const water = heating(at, 45.8, 311, 40);
  return [
    graph(all),
    domeTs(at),
    run([at(0.649, 45.8), water[0]], action("12"), 1),
    run([...water, at(3.361, 311)], action("23"), 0.5),
    trace([at(3.361, 311), at(5.616, 311)], action("23")),
    run(
      ISO[100].map(([s, t]) => at(s, t)),
      action("23"),
      0.6,
    ),
    run([at(6.6, 500), at(6.6, 182.5)], action("34"), 0.45),
    run(
      [at(6.6, 182.5), ...ISO[10].slice(1).map(([s, t]) => at(s, t))],
      action("45"),
      0.6,
    ),
    run([at(7.764, 500), at(7.764, 45.8)], action("56")),
    run([at(7.764, 45.8), at(0.649, 45.8)], action("61")),
    line(...at(6.6, 182.5), ...at(6.6, 45.8), { part: "wet", dashed: true }),
    states([
      ["1", at(0.649, 45.8), 4, 26],
      ["2", water[0], -12, -22],
      ["3", at(6.6, 500), -4, -26],
      ["4", at(6.6, 182.5), -20, 14],
      ["5", at(7.764, 500), 20, -10],
      ["6", at(7.764, 45.8), 4, 26],
    ]),
  ];
}

/** The same cycle on a p-v diagram. */
export function reheatPv(): Draw {
  const all: Graph = {
    ...PV,
    yMarks: [
      [Math.log10(0.1) + 2, "0.1 bar"],
      [Math.log10(10) + 2, "10 bar"],
      [Math.log10(100) + 2, "100 bar"],
    ],
  };
  const at = logPlace(all);
  const p = (v: number, bar: number) => at(Math.log10(v), Math.log10(bar));
  const wet = 0.00101 + 0.9487 * (14.67 - 0.00101);
  return [
    graph(all),
    domePv(at),
    run([p(0.00101, 0.1), p(0.00101, 100)], action("12")),
    run([p(0.00101, 100), p(0.03281, 100)], action("23")),
    run(
      [
        p(0.03281, 100),
        p(0.03906, 80),
        p(0.04889, 60),
        p(0.06703, 40),
        p(0.1147, 20),
        p(0.1959, 10),
      ],
      action("34"),
    ),
    trace([p(0.1959, 10), p(0.3541, 10)], action("45")),
    run([p(0.3541, 10), p(5.2, 0.3), p(wet, 0.1)], action("56")),
    run([p(wet, 0.1), p(0.00101, 0.1)], action("61")),
    states([
      ["1", p(0.00101, 0.1), -18, -20],
      ["2", p(0.00101, 100), -16, -20],
      ["3", p(0.03281, 100), 20, -10],
      ["4", p(0.1959, 10), -16, 20],
      ["5", p(0.3541, 10), 20, -12],
      ["6", p(wet, 0.1), 14, -24],
    ]),
  ];
}

/** When the valves move, in degrees before or after a dead centre. */
export type Timing = {
  /** Inlet opens before top, closes after bottom. */
  ivo: number;
  ivc: number;
  /** Exhaust opens before bottom, closes after top. */
  evo: number;
  evc: number;
  /** The spark before top, or the spray from before to after top. */
  spark?: number;
  fuel?: [on: number, off: number];
};
export const PETROL: Timing = { ivo: 15, ivc: 35, evo: 40, evc: 12, spark: 25 };
export const DIESEL: Timing = {
  ivo: 20,
  ivc: 30,
  evo: 45,
  evc: 10,
  fuel: [12, 18],
};

/** Clockwise from the top, like the crank. */
const around = (cx: number, cy: number, r: number, degrees: number) => {
  const a = (degrees * Math.PI) / 180;
  return [cx + r * Math.sin(a), cy - r * Math.cos(a)] as [number, number];
};

/**
 * A valve timing diagram. Two turns of the crank are drawn as four arcs, one
 * inside the other: suction, compression, power and exhaust.
 */
export function timing(
  { ivo, ivc, evo, evc, spark, fuel }: Timing,
  { cx = 340, cy = 214, names = true, events = true } = {},
): Draw {
  const arc = (part: string, r: number, from: number, to: number): Draw => [
    run(
      Array.from({ length: 49 }, (_, i) =>
        around(cx, cy, r, from + ((to - from) * i) / 48),
      ),
      { part, tone: "action" },
      0.98,
    ),
    names
      ? text(cx + 162, part === "exhaust" ? cy + 40 : cy, part, {
          part,
          only: true,
          tone: "action",
          at: "start",
        })
      : [],
  ];
  /** A ray to the event, and its name with a short line to it. */
  const event = (
    part: string,
    degrees: number,
    words: string,
    dx: number,
    y: number,
  ): Draw => {
    if (!events) return [];
    const [x1, y1] = around(cx, cy, 135, degrees);
    const side = dx < 0 ? "end" : "start";
    return [
      line(cx, cy, x1, y1, { part }),
      line(x1, y1, cx + dx - Math.sign(dx) * 10, y, { part, tone: "soft" }),
      text(cx + dx, y, words, { part, at: side }),
    ];
  };
  return [
    line(cx, cy - 150, cx, cy + 150, { dashed: true, tone: "soft" }),
    text(cx, 38, "TDC"),
    text(cx, cy + 176, "BDC"),
    arc("suction", 118, -ivo, 180 + ivc),
    arc("compression", 100, 180 + ivc, 360),
    arc("power", 82, 360, 540 - evo),
    arc("exhaust", 64, 180 - evo, 360 + evc),
    event("ivo", -ivo, `IVO ${ivo}°`, -78, fuel ? 98 : 52),
    event("evc", evc, `EVC ${evc}°`, 78, 52),
    event("ivc", 180 + ivc, `IVC ${ivc}°`, -96, cy + 130),
    event("evo", 180 - evo, `EVO ${evo}°`, 110, cy + 130),
    spark ? event("spark", -spark, `spark ${spark}°`, -78, 98) : [],
    fuel
      ? [
          event("fuel", -fuel[0], `FVO ${fuel[0]}°`, -78, 52),
          event("fuel", fuel[1], `FVC ${fuel[1]}°`, 78, 98),
        ]
      : [],
  ];
}

/** A wind turbine. `size` is its blade length, `strong` how long the wind is. */
export function windTurbine(size: number, strong: number): Draw {
  const [x, y, r] = [400, 160, 140 * size];
  const blade = (turn: number) => {
    const a = (turn * Math.PI) / 180;
    const tip = [x + r * Math.sin(a), y - r * Math.cos(a)];
    const wide = [
      x + r * 0.3 * Math.sin(a) + 9 * Math.cos(a),
      y - r * 0.3 * Math.cos(a) + 9 * Math.sin(a),
    ];
    return path(
      `M${x} ${y}L${tidy(tip[0])} ${tidy(tip[1])}L${tidy(wide[0])} ${tidy(wide[1])}z`,
      { part: "blades" },
    );
  };
  return [
    circle(x, y, r, [], { part: "area", dashed: true, tone: "soft" }),
    path(`M${x - 7} ${y + 12}L${x - 13} 400H${x + 13}L${x + 7} ${y + 12}`, {
      part: "tower",
    }),
    line(300, 400, 500, 400, { part: "tower" }),
    [0, 120, 240].map(blade),
    circle(x, y, 12, [], { part: "blades" }),
    [90, 160, 230].map((high) =>
      arrow(30, high, 30 + 130 * strong, high, {
        part: "wind",
        tone: "action",
      }),
    ),
    text(40, 46, "wind V", { part: "wind", tone: "action", at: "start" }),
    text(570, 40, "area A", { part: "area", at: "start" }),
  ];
}

// ---- Steam for the plays ---------------------------------------------------

/** By the boiler pressure: boiling point, then h and s for 320, 340 ... 600 °C. */
const BOILER: Record<
  number,
  { t: number; sf: number; sg: number; h: number[]; s: number[] }
> = {
  20: {
    t: 212.38,
    sf: 2.447,
    sg: 6.339,
    h: [
      3070.1, 3115.3, 3159.9, 3204.2, 3248.3, 3292.3, 3336.3, 3380.2, 3424.2,
      3468.2, 3512.4, 3556.7, 3601.2, 3645.9, 3690.7,
    ],
    s: [
      6.8472, 6.9221, 6.9937, 7.0627, 7.1292, 7.1935, 7.256, 7.3168, 7.376,
      7.4337, 7.4901, 7.5453, 7.5994, 7.6523, 7.7043,
    ],
  },
  40: {
    t: 250.35,
    sf: 2.797,
    sg: 6.07,
    h: [
      3016.3, 3068.1, 3118.1, 3166.8, 3214.5, 3261.5, 3308.0, 3354.2, 3400.2,
      3446.0, 3491.8, 3537.5, 3583.2, 3629.0, 3674.9,
    ],
    s: [
      6.4576, 6.5435, 6.6238, 6.6994, 6.7714, 6.8402, 6.9064, 6.9703, 7.0321,
      7.0922, 7.1506, 7.2075, 7.2631, 7.3174, 7.3705,
    ],
  },
  60: {
    t: 275.58,
    sf: 3.028,
    sg: 5.89,
    h: [
      2953.6, 3014.9, 3072.0, 3126.1, 3178.2, 3228.9, 3278.4, 3327.2, 3375.4,
      3423.1, 3470.5, 3517.7, 3564.8, 3611.8, 3658.7,
    ],
    s: [
      6.1871, 6.2888, 6.3804, 6.4646, 6.5432, 6.6173, 6.6878, 6.7552, 6.8201,
      6.8826, 6.9432, 7.002, 7.0591, 7.1149, 7.1693,
    ],
  },
  80: {
    t: 295.01,
    sf: 3.208,
    sg: 5.745,
    h: [
      2878.4, 2953.9, 3020.6, 3081.8, 3139.4, 3194.3, 3247.3, 3299.0, 3349.6,
      3399.5, 3448.7, 3497.6, 3546.0, 3594.3, 3642.4,
    ],
    s: [
      5.9515, 6.0768, 6.1838, 6.279, 6.3658, 6.4462, 6.5217, 6.5931, 6.6613,
      6.7266, 6.7895, 6.8503, 6.9092, 6.9664, 7.0221,
    ],
  },
  100: {
    t: 311.0,
    sf: 3.361,
    sg: 5.616,
    h: [
      2782.8, 2882.1, 2962.7, 3033.2, 3097.4, 3157.5, 3214.6, 3269.6, 3323.0,
      3375.1, 3426.4, 3476.9, 3526.9, 3576.5, 3625.8,
    ],
    s: [
      5.7133, 5.8782, 6.0075, 6.1172, 6.2141, 6.302, 6.3833, 6.4593, 6.5311,
      6.5995, 6.6649, 6.7278, 6.7886, 6.8474, 6.9045,
    ],
  },
};
/** By the condenser pressure in hundredths of a bar. */
const CONDENSER: Record<
  number,
  { t: number; v: number; hf: number; hg: number; sf: number; sg: number }
> = {
  5: { t: 32.87, v: 0.0010053, hf: 137.75, hg: 2560.7, sf: 0.4762, sg: 8.3938 },
  10: {
    t: 45.81,
    v: 0.0010103,
    hf: 191.81,
    hg: 2583.9,
    sf: 0.6492,
    sg: 8.1488,
  },
  15: { t: 53.97, v: 0.001014, hf: 225.94, hg: 2598.3, sf: 0.7549, sg: 8.0071 },
  20: { t: 60.06, v: 0.0010172, hf: 251.42, hg: 2608.9, sf: 0.832, sg: 7.9072 },
};

/** The ideal Rankine cycle, for the pressures and temperatures of the tables. */
export function steamOf(p: number, t: number, c: number) {
  const sat = BOILER[p];
  const cold = CONDENSER[Math.round(c * 100)];
  const i = Math.round((t - 320) / 20);
  const [h3, s3] = [sat.h[i], sat.s[i]];
  const dry = (s3 - cold.sf) / (cold.sg - cold.sf);
  const h4 = cold.hf + dry * (cold.hg - cold.hf);
  const pumped = cold.v * (p - c) * 100;
  const net = h3 - h4 - pumped;
  /** The superheater: s and T from boiling to point 3. */
  const line: Points = [
    [sat.sg, sat.t],
    ...sat.s.slice(0, i + 1).map((s, k): [number, number] => [s, 320 + 20 * k]),
  ];
  return { sat, cold, s3, dry, net, eta: net / (h3 - cold.hf - pumped), line };
}

/**
 * Reheat at a pressure: T4, s5, the dryness at 6, the efficiency in percent and
 * the net work. Both times 500 °C, with 100 bar before and 0.1 bar after.
 */
const REHEAT: Record<number, [number, number, number, number, number]> = {
  5: [151.8, 8.0892, 0.9921, 40.73, 1630.5],
  10: [182.5, 7.7641, 0.9487, 41.34, 1599.1],
  15: [226.8, 7.5718, 0.9231, 41.58, 1571.7],
  20: [261.0, 7.4337, 0.9046, 41.68, 1546.6],
  25: [289.4, 7.3254, 0.8902, 41.7, 1523.0],
  30: [313.7, 7.2359, 0.8783, 41.67, 1501.1],
  35: [334.9, 7.1593, 0.8681, 41.62, 1480.6],
  40: [353.9, 7.0922, 0.8591, 41.55, 1461.2],
  45: [371.2, 7.0323, 0.8511, 41.47, 1442.7],
  50: [387.0, 6.9781, 0.8439, 41.38, 1424.9],
  55: [401.5, 6.9285, 0.8373, 41.28, 1407.9],
  60: [415.2, 6.8826, 0.8312, 41.17, 1391.4],
};
export function reheatOf(p: number) {
  const [t4, s5, dry, eta, work] = REHEAT[p];
  return { t4, s5, dry, eta, work };
}
