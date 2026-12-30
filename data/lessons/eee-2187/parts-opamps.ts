import {
  arrow,
  box,
  capacitor,
  circle,
  dot,
  ground,
  line,
  opAmp,
  path,
  resistor,
  text,
  type Draw,
  type Look,
} from "@/lib/lessons/draw";
import { trace } from "../mte-2205/parts";

/** A number as it is written in an answer: at most `digits` that count. */
export const tidy = (value: number, digits = 4) =>
  Number(value.toPrecision(digits));

/** One part between two points of a circuit, such as ["C", "C_1"]. */
export type Piece = ["R" | "C", string];

const piece = (
  [kind, name]: Piece,
  x: number,
  y: number,
  length: number,
  look: Look & { down?: boolean; other?: boolean },
) => (kind === "R" ? resistor : capacitor)(x, y, length, name, look);

/** Three dots that flow along a current, with its name above them. */
const current = (x: number, y: number, name: string, part: string): Draw => [
  path(`M${x} ${y}h60`, { part, only: true, moves: true }),
  path(`M${x + 60} ${y - 8}l14 8l-14 8`, { part, only: true, tone: "action" }),
  text(x + 34, y + 28, name, { part, only: true, tone: "action" }),
];

/**
 * An op-amp with its plus input on ground. `fronts` lead to the minus input,
 * one below the other, and `back` leads there from the output. Parts: in,
 * in1 and so on, node, back, beside, amp, out, and i for the currents.
 */
export const inverter = ({
  fronts,
  back,
  beside,
  inputs = ["V_{in}"],
}: {
  fronts: Piece[];
  back: Piece;
  /** Over the feedback, side by side with it. */
  beside?: Piece;
  inputs?: string[];
}): Draw => {
  const many = fronts.length > 1;
  const top = 210 - (fronts.length > 2 ? 80 : 0);
  const end = many ? 240 : 300;
  return [
    opAmp(470, 250, { part: "amp" }),
    line(end, 210, 340, 210, { part: "node" }),
    dot(300, 210, { part: "node" }),
    path("M340 290H312V310", { part: "amp ground" }),
    ground(312, 310, { part: "amp ground" }),
    fronts.map((front, i) => {
      const y = top + i * 80;
      const part = `in in${i + 1}`;
      return [
        text(40, y, inputs[i], { part, tone: "action" }),
        piece(front, 78, y, end - 78, { part }),
        many ? dot(end, y, { part }) : [],
      ];
    }),
    many
      ? line(end, top, end, top + (fronts.length - 1) * 80, { part: "node" })
      : [],
    path(`M300 210V${beside ? 34 : 100}`, { part: "back" }),
    path(`M520 250V${beside ? 34 : 100}`, { part: "back" }),
    piece(back, 300, 100, 220, { part: "back rf", other: !!beside }),
    beside
      ? [
          piece(beside, 300, 34, 220, { part: "back beside" }),
          dot(300, 100, { part: "back" }),
          dot(520, 100, { part: "back" }),
        ]
      : [],
    line(470, 250, 596, 250, { part: "out amp" }),
    dot(520, 250, { part: "out amp" }),
    text(630, 250, "V_o", { part: "out", tone: "action" }),
    many
      ? []
      : [
          current(110, 246, "I", "i"),
          current(376, 134, beside ? "" : "I", "i"),
        ],
  ];
};

/**
 * An op-amp whose signal goes to the plus input. `net` stands in front of it,
 * and R_F with R_1 sets the gain. Parts: in, net, gain, r1, rf, amp, out.
 */
export const plusSide = ({
  net,
  input = "V_{in}",
  gain = true,
}: {
  net?: "low" | "high" | "high2" | "all";
  input?: string;
  /** Without it the output goes straight back: a voltage follower. */
  gain?: boolean;
} = {}): Draw => [
  opAmp(480, 210, { part: "amp" }),
  line(480, 210, 604, 210, { part: "amp out" }),
  text(636, 210, "V_o", { part: "out", tone: "action" }),
  dot(530, 210, { part: "out" }),
  text(38, 250, input, { part: "in", tone: "action" }),
  gain
    ? [
        path("M300 60V170H350", { part: "gain" }),
        path("M530 60V210", { part: "gain" }),
        dot(300, 60, { part: "gain" }),
        resistor(90, 60, 210, "R_1", { part: "gain r1" }),
        resistor(300, 60, 230, net === "all" ? "R_1" : "R_F", {
          part: "gain rf",
        }),
        net === "all"
          ? [
              path("M90 60V250", { part: "gain r1" }),
              dot(90, 250, { part: "in" }),
            ]
          : ground(90, 60, { part: "gain r1" }),
      ]
    : path("M350 170H310V60H530V210", { part: "gain" }),
  net === "high2"
    ? [
        capacitor(75, 250, 110, "", { part: "net" }),
        capacitor(185, 250, 105, "", { part: "net" }),
        text(130, 206, "C_2", { part: "net" }),
        text(238, 206, "C_3", { part: "net" }),
        line(290, 250, 350, 250, { part: "net" }),
        dot(185, 250, { part: "net" }),
        dot(290, 250, { part: "net" }),
        resistor(290, 250, 90, "R_3", {
          down: true,
          other: true,
          part: "net",
        }),
        ground(290, 340, { part: "net" }),
        resistor(185, 250, 110, "R_2", {
          down: true,
          other: true,
          part: "net again",
        }),
        path("M185 360V402H570V210", { part: "net again" }),
        dot(570, 210, { part: "again" }),
      ]
    : net
      ? [
          piece(
            net === "high" ? ["C", "C"] : ["R", "R"],
            net === "all" ? 90 : 75,
            250,
            net === "all" ? 180 : 195,
            { part: "net series", other: net === "all" },
          ),
          net === "all" ? line(72, 250, 90, 250, { part: "in" }) : [],
          line(270, 250, 350, 250, { part: "net" }),
          dot(270, 250, { part: "net" }),
          piece(net === "high" ? ["R", "R"] : ["C", "C"], 270, 250, 110, {
            down: true,
            other: net !== "all",
            part: "net shunt",
          }),
          ground(270, 360, { part: "net shunt" }),
        ]
      : line(75, 250, 350, 250, { part: "in" }),
];

/** An amplifier A and a feedback network, as blocks in a ring. */
export const ring = (input = true): Draw => [
  input
    ? [
        text(36, 120, "V_{in}", { part: "in", tone: "action" }),
        arrow(66, 120, 112, 120, { part: "in" }),
        circle(150, 120, 34, "Σ", { part: "sum" }),
        arrow(184, 120, 266, 120, { part: "sum" }),
        text(180, 180, "−", { part: "minus", only: true, tone: "action" }),
        text(180, 180, "+", { part: "plus", only: true, tone: "action" }),
      ]
    : path("M150 120H254M150 120V300", { part: "ring" }),
  input ? [] : arrow(150, 120, 266, 120, { part: "ring" }),
  box(270, 70, 150, 100, "A", { part: "a" }),
  arrow(420, 120, 590, 120, { part: "out" }),
  text(626, 120, "V_o", { part: "out", tone: "action" }),
  dot(510, 120, { part: "beta" }),
  path("M510 120V300H424", { part: "beta" }),
  arrow(510, 300, 424, 300, { part: "beta" }),
  box(270, 250, 150, 100, "β", { part: "beta" }),
  input
    ? arrow(150, 300, 150, 158, { part: "beta" })
    : line(270, 300, 150, 300, { part: "ring" }),
  input ? line(270, 300, 150, 300, { part: "beta" }) : [],
  path("M536 134V332H450", { part: "flow", only: true, moves: true }),
  path("M240 332H124V160", { part: "flow", only: true, moves: true }),
];

/**
 * A voltage over the time in its own row, around the middle `y`. `f` gives -1
 * to 1 for a time from 0 to 1. Without a name there is no axis.
 */
export const row = (
  y: number,
  high: number,
  name: string,
  f: (t: number) => number,
  look: Look & { count?: number } = {},
): Draw => {
  const { count = 240, ...rest } = look;
  return [
    name
      ? [
          text(6, y, name, { ...rest, at: "start" }),
          arrow(86, y, 664, y, { part: rest.part }),
        ]
      : [],
    trace((t) => [90 + t * 550, y - high * f(t)], 0, 1, rest, count),
  ];
};

/** A repeating shape: +1 in the first half and -1 in the second. */
export const square = (turns: number) => (t: number) =>
  (Math.min(t, 0.9999) * turns) % 1 < 0.5 ? 1 : -1;

/** What an op-amp makes of `wanted` when it can only climb `most` a step. */
export function slewed(wanted: number[], most: number) {
  let now = wanted[0];
  return wanted.map((one) => {
    now += Math.max(-most, Math.min(most, one - now));
    return now;
  });
}

/** Noise that is the same every time, between -1 and 1. */
export const noise = (t: number) =>
  0.45 * Math.sin(211 * t + 1) +
  0.35 * Math.sin(373 * t + 2) +
  0.2 * Math.sin(97 * t);

/**
 * The output of a Schmitt trigger with its signal on the minus input: +1 or
 * -1 for each value. With no gap it is a plain comparator.
 */
export function flips(values: number[], low: number, high: number, first = 1) {
  let out = first;
  return values.map((value) => {
    if (out > 0 && value > high) out = -1;
    else if (out < 0 && value < low) out = 1;
    return out;
  });
}

/** Gains of first order over decades: they reach 0.707 at `at`. */
export const falls = (d: number, at: number) =>
  1 / Math.sqrt(1 + 100 ** (d - at));
export const climbs = (d: number, at: number) => falls(at, d);
/** A low pass up to `from` and a high pass above `to`, added together. */
export const stops = (d: number, from: number, to: number) => {
  const a = 10 ** (d - from);
  const b = 10 ** (d - to);
  return Math.hypot(1 - a * b, 2 * b) / (Math.hypot(1, a) * Math.hypot(1, b));
};

/** The four kinds of filter, each with its ideal and its real gain. */
export const fourFilters: Draw = (
  [
    {
      name: "low pass",
      part: "low",
      at: [20, 20],
      f: (d) => falls(d, 2),
      wall: [
        [0, 1],
        [2, 1],
        [2, 0],
      ],
    },
    {
      name: "high pass",
      part: "high",
      at: [370, 20],
      f: (d) => climbs(d, 2),
      wall: [
        [2, 0],
        [2, 1],
        [3.9, 1],
      ],
    },
    {
      name: "band pass",
      part: "band",
      at: [20, 230],
      f: (d) => climbs(d, 1.2) * falls(d, 2.8),
      wall: [
        [1.2, 0],
        [1.2, 1],
        [2.8, 1],
        [2.8, 0],
      ],
    },
    {
      name: "band stop",
      part: "stop",
      at: [370, 230],
      f: (d) => stops(d, 1.1, 2.9),
      wall: [
        [0, 1],
        [1.1, 1],
        [1.1, 0],
        [2.9, 0],
        [2.9, 1],
        [3.9, 1],
      ],
    },
  ] as {
    name: string;
    part: string;
    at: [number, number];
    f: (d: number) => number;
    wall: [number, number][];
  }[]
).map(({ name, part, at: [x, y], f, wall }) => {
  const place = (d: number, gain: number): [number, number] => [
    x + 10 + d * 70,
    y + 130 - 104 * gain,
  ];
  return [
    path(`M${x + 10} ${y - 10}V${y + 130}H${x + 290}`, { part }),
    path("M" + wall.map(([d, gain]) => place(d, gain).join(" ")).join("L"), {
      part,
      dashed: true,
    }),
    trace((d) => place(d, f(d)), 0, 3.9, { part, tone: "action" }),
    text(x + 150, y + 158, name, { part }),
  ];
});

/**
 * The wave of an oscillator from its start. Each turn makes it `gain` times
 * as high, until the op-amp stops it at 1.
 */
export const swell =
  (gain: number, turns: number, from: number) => (t: number) =>
    Math.max(
      -1,
      Math.min(
        1,
        from * gain ** (t * turns) * Math.sin(2 * Math.PI * turns * t),
      ),
    );
