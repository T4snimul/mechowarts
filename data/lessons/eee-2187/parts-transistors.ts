import {
  arrow,
  capacitor,
  circle,
  dot,
  ground,
  line,
  path,
  resistor,
  source,
  text,
  type Draw,
  type Look,
} from "@/lib/lessons/draw";
import { battery, electron, hole, post, sign } from "./parts-diodes";

/** Turns places of a symbol into places on the sheet. */
type Place = (a: number, b: number) => [number, number];
const join = (at: Place, places: [number, number][]) =>
  "M" + places.map(([a, b]) => at(a, b).join(" ")).join("L");

/** A filled arrow head with its tip at one place, coming from another. */
export function head(
  [x, y]: [number, number],
  [fromX, fromY]: [number, number],
  look: Look = {},
  size = 16,
): Draw {
  const angle = Math.atan2(y - fromY, x - fromX);
  const wing = (turn: number) =>
    `L${x - size * Math.cos(angle + turn)} ${y - size * Math.sin(angle + turn)}`;
  return path(`M${x} ${y}${wing(0.42)}${wing(-0.42)}z`, {
    ...look,
    fill: true,
  });
}

/** A thick line, as the base and the channel are drawn. */
const bar = (at: Place, a: number, b1: number, b2: number, look: Look) =>
  path(
    join(at, [
      [a - 3.5, b1],
      [a + 3.5, b1],
      [a + 3.5, b2],
      [a - 3.5, b2],
    ]) + "z",
    { ...look, fill: true },
  );

const disc = (x: number, y: number, r: number, part?: string) =>
  circle(x, y, r, [], { part, tone: "soft" });

/**
 * A bipolar transistor with its base bar at (x, y). The base ends at
 * (x - 40, y), the collector at (x + 36, y - 56), the emitter at
 * (x + 36, y + 56). With `lying` the base points down, the emitter ends at
 * (x - 56, y - 36) and the collector at (x + 56, y - 36). With `flip` the
 * emitter is above.
 */
export function bjt(
  x: number,
  y: number,
  {
    pnp,
    lying,
    flip,
    ...look
  }: Look & { pnp?: boolean; lying?: boolean; flip?: boolean } = {},
): Draw {
  const at: Place = lying
    ? (a, b) => [x - b, y - a]
    : (a, b) => [x + a, y + (flip ? -b : b)];
  // The slanted line of the emitter, from the bar outwards.
  const slant = (share: number) => at(3 + 33 * share, 10 + 26 * share);
  return [
    disc(...at(12, 0), 46, look.part),
    bar(at, 0, -27, 27, look),
    path(
      join(at, [
        [-40, 0],
        [0, 0],
      ]) +
        join(at, [
          [3, -10],
          [36, -36],
          [36, -56],
        ]) +
        join(at, [
          [3, 10],
          [36, 36],
          [36, 56],
        ]),
      look,
    ),
    // Not pointing in: npn. Pointing in: pnp.
    pnp ? head(slant(0.2), slant(1), look) : head(slant(0.85), slant(0), look),
  ];
}

/**
 * A JFET with its channel at (x, y). The gate ends at (x - 56, y), the drain
 * at (x + 36, y - 58), the source at (x + 36, y + 58).
 */
export function jfet(
  x: number,
  y: number,
  { p, ...look }: Look & { p?: boolean } = {},
): Draw {
  const at: Place = (a, b) => [x + a, y + b];
  return [
    disc(x + 6, y, 44, look.part),
    bar(at, 0, -30, 30, look),
    path(
      `M${x - 56} ${y}H${x}M${x} ${y - 20}h36v-38M${x} ${y + 20}h36v38`,
      look,
    ),
    p ? head([x - 24, y], [x, y], look) : head([x - 3, y], [x - 30, y], look),
  ];
}

/**
 * A MOSFET with its channel at (x, y). The gate ends at (x - 60, y + 24), the
 * drain at (x + 38, y - 60), the source at (x + 38, y + 60). With `flip` the
 * source is above. The channel is broken in the enhancement type. The
 * substrate is joined to the source.
 */
export function mosfet(
  x: number,
  y: number,
  {
    p,
    enhancement,
    flip,
    ...look
  }: Look & { p?: boolean; enhancement?: boolean; flip?: boolean } = {},
): Draw {
  const at: Place = (a, b) => [x + a, y + (flip ? -b : b)];
  const channel: [number, number][] = enhancement
    ? [
        [-38, -18],
        [-10, 10],
        [18, 38],
      ]
    : [[-38, 38]];
  return [
    disc(x + 8, y, 52, look.part),
    bar(at, -16, -27, 27, look),
    channel.map(([from, to]) => bar(at, 0, from, to, look)),
    path(
      join(at, [
        [-60, 24],
        [-16, 24],
      ]) +
        join(at, [
          [0, -28],
          [38, -28],
          [38, -60],
        ]) +
        join(at, [
          [0, 28],
          [38, 28],
          [38, 60],
        ]) +
        join(at, [
          [0, 0],
          [38, 0],
          [38, 28],
        ]),
      look,
    ),
    dot(...at(38, 28), look),
    p ? head(at(28, 0), at(0, 0), look) : head(at(4, 0), at(30, 0), look),
  ];
}

/** A current source that something else controls. It drives downwards. */
export function driven(
  x: number,
  y: number,
  length: number,
  name = "",
  look: Look = {},
): Draw {
  const mid = y + length / 2;
  return [
    path(
      `M${x} ${y}V${mid - 32}M${x} ${mid + 32}V${y + length}` +
        `M${x} ${mid - 32}l26 32l-26 32l-26 -32z`,
      look,
    ),
    path(`M${x} ${mid - 17}V${mid + 8}`, look),
    head([x, mid + 18], [x, mid - 10], look, 15),
    name ? text(x + 36, mid, name, { ...look, at: "start" }) : [],
  ];
}

/** A supply at the end of a wire, with its name beside it. */
export const supply = (
  x: number,
  y: number,
  name: string,
  look: Look = {},
): Draw => [
  post(x, y, look),
  text(x + 18, y - 2, name, { ...look, at: "start" }),
];

/** An arrow head on a wire, and the name of the current beside it. */
export const current = (
  [x, y]: [number, number],
  from: [number, number],
  [nameX, nameY]: [number, number],
  name: string,
  look: Look & { at?: "start" | "middle" | "end" } = {},
): Draw => {
  const { at, ...rest } = look;
  return [
    head([x, y], from, { tone: "action", ...rest }, 18),
    text(nameX, nameY, name, { tone: "action", ...rest, at }),
  ];
};

/** What belongs to a circuit around one transistor. Names or values. */
export type Around = {
  supply: string;
  /** From the supply to the base or the gate. */
  r1?: string;
  /** From the base or the gate to ground. */
  r2?: string;
  /** Collector or drain. */
  rc: string;
  /** Emitter or source. */
  re?: string;
  /** Over the emitter resistor. */
  bypass?: string;
  /** Coupling capacitors, with the input on the left and the output right. */
  coupled?: boolean;
  /** Names of the input and the output. */
  ends?: [string, string];
  /** Turned over the resistor at the gate: a battery with minus up. */
  bias?: string;
  device?: "npn" | "jfet";
};

/**
 * One transistor with its resistors between a supply and ground. The base is
 * at (250, 210). Parts: supply, r1, r2, rc, q, re, bypass, in, out, base,
 * and the currents ib, ic, ie or ig, id, is.
 */
export function around({
  supply: volts,
  r1,
  r2,
  rc,
  re,
  bypass,
  coupled,
  ends = ["V_i", "V_o"],
  bias,
  device = "npn",
}: Around): Draw {
  const [left, base, x] = [230, 210, 430];
  const npn = device === "npn";
  const [i, o, s] = npn ? ["b", "c", "e"] : ["g", "d", "s"];
  const rail = r1 ? `M${left} 58H${x}` : "";
  const top = r1 ? 330 : x;
  return [
    supply(top, 20, volts, { part: "supply" }),
    path(`M${top} 26V58${rail}`, { part: "supply" }),
    r1
      ? resistor(left, 58, 152, r1, { down: true, other: true, part: "r1" })
      : [],
    r2
      ? [
          resistor(left, base, bias ? 94 : 150, r2, {
            down: true,
            other: true,
            part: "r2",
          }),
          bias
            ? battery(left, base + 94, 56, bias, {
                down: true,
                back: true,
                other: true,
                part: "bias",
              })
            : [],
          ground(left, base + 150, { part: bias ? "bias" : "r2" }),
        ]
      : [],
    line(left, base, x - 76, base, { part: "base" }),
    r1 && r2 ? dot(left, base, { part: "base" }) : [],
    resistor(x, 58, 96, rc, { down: true, part: "rc" }),
    npn ? bjt(x - 36, base, { part: "q" }) : jfet(x - 36, base, { part: "q" }),
    re
      ? [
          resistor(x, base + 57, 93, re, {
            down: true,
            other: !!bypass,
            part: "re",
          }),
          ground(x, base + 150, { part: "re" }),
        ]
      : [
          line(x, base + 57, x, base + 150, { part: "ground" }),
          ground(x, base + 150, { part: "ground" }),
        ],
    bypass
      ? [
          dot(x, base + 70, { part: "bypass" }),
          path(`M${x} ${base + 70}H${x + 90}`, { part: "bypass" }),
          capacitor(x + 90, base + 70, 80, bypass, {
            down: true,
            part: "bypass",
          }),
          ground(x + 90, base + 150, { part: "bypass" }),
        ]
      : [],
    coupled
      ? [
          text(30, base, ends[0], { part: "in", tone: "action" }),
          post(66, base, { part: "in" }),
          capacitor(72, base, left - 72, "", { part: "in" }),
          r1 || r2 ? dot(left, base, { part: "in base" }) : [],
          dot(x, 154, { part: "out" }),
          capacitor(x, 154, 154, "", { part: "out" }),
          post(x + 160, 154, { part: "out" }),
          text(x + 200, 154, ends[1], { part: "out", tone: "action" }),
        ]
      : [],
    current(
      [x - 100, base],
      [x - 130, base],
      [x - 122, base - 34],
      `I_${i.toUpperCase()}`,
      {
        part: `i${i}`,
        only: true,
      },
    ),
    arrow(x - 36, 76, x - 36, 132, {
      part: `i${o}`,
      only: true,
      tone: "action",
    }),
    text(x - 52, 100, `I_${o.toUpperCase()}`, {
      part: `i${o}`,
      only: true,
      tone: "action",
      at: "end",
    }),
    current(
      [x, base + 66],
      [x, base + 40],
      [x + 26, base + 52],
      `I_${s.toUpperCase()}`,
      { part: `i${s}`, only: true, at: "start" },
    ),
  ];
}

/** What stands in the small signal circuit, from left to right. */
export type Small = {
  /** From the input to ground. */
  bias: string;
  /** Between base and emitter. Without it: the open gate of a FET. */
  input?: string;
  source: string;
  /** Beside the source. Left out when it is very large. */
  own?: string;
  /** Collector or drain. */
  out: string;
  /** Names of the three terminals. */
  names?: [string, string, string];
};

/**
 * The small signal circuit of an amplifier. Parts: in, bias, input, ground,
 * source, own, out, vo, names.
 */
export function small({
  bias,
  input,
  source,
  own,
  out,
  names = ["b", "c", "e"],
}: Small): Draw {
  const [top, low] = [90, 330];
  // The name of the source of a FET is longer.
  const drive = input ? 360 : 320;
  const down = (x: number, name: string, part: string) => [
    resistor(x, top, low - top, name, { down: true, part }),
    dot(x, top, { part }),
    dot(x, low, { part }),
  ];
  return [
    post(30, top, { part: "in" }),
    post(30, low, { part: "in" }),
    text(30, 210, "V_i", { part: "in", tone: "action" }),
    path(`M36 ${top}H215`, { part: "in bias input" }),
    path(`M36 ${low}H644`, { part: "ground" }),
    path(`M${drive} ${top}H644`, { part: "source own out" }),
    down(100, bias, "bias"),
    input
      ? down(215, input, "input")
      : [
          post(215, top, { part: "input" }),
          text(215, 132, "V_{gs}", { part: "input", tone: "action" }),
        ],
    driven(drive, top, low - top, source, { part: "source", tone: "action" }),
    dot(drive, low, { part: "source" }),
    own ? down(470, own, "own") : [],
    down(560, out, "out"),
    post(650, top, { part: "vo" }),
    post(650, low, { part: "vo" }),
    text(650, 210, "V_o", { part: "vo", tone: "action" }),
    text(215, 58, names[0], { part: "names", small: true }),
    text(drive, 58, names[1], { part: "names", small: true }),
    text(290, 362, names[2], { part: "names", small: true }),
  ];
}

/** A sine on a level line. `cut` holds it between two heights. */
export function wave(
  x: number,
  y: number,
  width: number,
  high: number,
  {
    turned,
    cut = [-Infinity, Infinity],
    periods = 2,
    ...look
  }: Look & {
    turned?: boolean;
    /** How far it may go up and down. */
    cut?: [low: number, high: number];
    periods?: number;
  } = {},
): Draw {
  const count = periods * 40;
  const points = Array.from({ length: count + 1 }, (_, i) => {
    const up =
      high * Math.sin((i / count) * periods * 2 * Math.PI) * (turned ? -1 : 1);
    return `${x + (i / count) * width} ${y - Math.min(Math.max(up, cut[0]), cut[1])}`;
  });
  return path("M" + points.join("L"), { tone: "action", ...look });
}

// ---- Laws of the transistors, in volts and milliamperes. -------------------

/** Collector current. It bends below about 0.3 V: saturation. */
export const collector =
  (milliamps: number, slope = 0) =>
  (volts: number) =>
    milliamps * (1 - Math.exp(-volts / 0.09)) * (1 + slope * volts);

/** Drain current of an n-channel JFET, or of a MOSFET of the depletion type. */
export function drain(gate: number, most: number, pinch: number) {
  const open = 1 - gate / pinch;
  return (volts: number) => {
    if (gate <= pinch) return 0;
    const share = Math.min(volts / (gate - pinch), 1);
    // Below pinch-off the channel is a bent resistor.
    return most * open * open * (2 * share - share * share);
  };
}

/**
 * A transistor as a switch, with a resistor to its base and the load at its
 * collector. Parts: in, rb, supply, rc, q, out, ground, and the flows small
 * and big.
 */
export const switching = (
  volts: string,
  rb: string,
  rc: string,
  input = "V_i",
): Draw => [
  text(40, 210, input, { part: "in", tone: "action" }),
  post(76, 210, { part: "in" }),
  resistor(82, 210, 250, rb, { part: "rb" }),
  line(332, 210, 360, 210, { part: "rb" }),
  bjt(394, 210, { part: "q" }),
  supply(430, 20, volts, { part: "supply" }),
  line(430, 26, 430, 58, { part: "supply" }),
  resistor(430, 58, 96, rc, { down: true, other: true, part: "rc" }),
  dot(430, 154, { part: "out" }),
  line(430, 154, 564, 154, { part: "out" }),
  post(570, 154, { part: "out" }),
  text(610, 154, "V_o", { part: "out", tone: "action" }),
  line(430, 266, 430, 356, { part: "ground" }),
  ground(430, 356, { part: "ground" }),
  path("M90 210H394L430 246V350", { part: "small", only: true, moves: true }),
  path("M430 30V174L397 200V220L430 246V350", {
    part: "big",
    only: true,
    moves: true,
  }),
  current([262, 210], [230, 210], [252, 250], "I_B", {
    part: "small",
    only: true,
  }),
  // Beside the collector lead. Below the transistor it would be I_E.
  text(458, 106, "I_C", {
    part: "big",
    only: true,
    tone: "action",
    at: "start",
  }),
];

/**
 * One amplifier stage as its source and its load see it. Parts: signal, zi,
 * inner, zo, load, vi, vo.
 */
export const twoPort: Draw = [
  source(60, 110, 220, "V_s", { down: true, part: "signal" }),
  resistor(60, 110, 160, "R_s", { part: "signal" }),
  dot(220, 110, { part: "zi" }),
  text(224, 76, "V_i", { part: "vi", tone: "action" }),
  resistor(220, 110, 220, "Z_i", { down: true, part: "zi" }),
  source(350, 110, 220, "AV_i", { down: true, part: "inner" }),
  resistor(350, 110, 160, "Z_o", { part: "zo" }),
  line(510, 110, 610, 110, { part: "load" }),
  resistor(610, 110, 220, "R_L", { down: true, other: true, part: "load" }),
  text(610, 76, "V_o", { part: "vo", tone: "action" }),
  line(60, 330, 610, 330),
  path("M186 40H520V356H186z", { dashed: true, tone: "soft" }),
  text(353, 390, "one stage", { small: true }),
];

/**
 * A cut through an n-channel JFET, with the drain above. `top` and `low` say
 * how far the depletion regions have closed the channel at the drain end and
 * at the source end, from 0 to 1. Parts: channel, gate, region, ends, flow.
 */
export function jfetCut(top: number, low: number, x = 340): Draw {
  const half = 60;
  const side = (way: 1 | -1) => {
    // From the inner edge of the gate towards the middle.
    const edge = x - way * half;
    const [far, near] = [edge + way * half * top, edge + way * half * low];
    return [
      path(`M${x - way * 90} 140H${edge}V270H${x - way * 90}`, {
        part: "gate",
      }),
      path(
        `M${edge} 126C${far} 126 ${far} 150 ${far} 166C${far} 200 ${near} 230 ${near} 262C${near} 278 ${near} 284 ${edge} 284`,
        { part: "region", dashed: true, tone: "action" },
      ),
      text(x - way * 75, 205, "p", { part: "gate" }),
    ];
  };
  return [
    path(`M${x - 90} 50H${x + 90}V360H${x - 90}z`, { part: "channel" }),
    side(1),
    side(-1),
    text(x + 26, 332, "n", { part: "channel" }),
    path(`M${x - 30} 50h60M${x - 30} 360h60M${x} 50V16M${x} 360V394`, {
      part: "ends",
    }),
    post(x, 10, { part: "ends" }),
    post(x, 400, { part: "ends" }),
    text(x + 18, 8, "D", { part: "ends", at: "start" }),
    text(x + 18, 400, "S", { part: "ends", at: "start" }),
    path(
      `M${x - 90} 205H${x - 134}M${x + 90} 205H${x + 116}V96H${x + 90}M${x - 90} 96H${x - 116}V205`,
      { part: "gate" },
    ),
    path(`M${x - 90} 96H${x + 90}`, { part: "gate", dashed: true }),
    dot(x - 116, 205, { part: "gate" }),
    post(x - 140, 205, { part: "gate" }),
    text(x - 154, 205, "G", { part: "gate", at: "end" }),
    path(`M${x} 356V54`, { part: "flow", only: true, moves: true }),
  ];
}

/**
 * A cut through an n-channel MOSFET, as Boylestad draws it: the substrate on
 * the right, the oxide as a thin layer, the contacts on the left. `channel`
 * is how wide the channel is, 24 when it is built in and no gate voltage acts.
 * Parts: substrate, oxide, drain, source, gate, channel, charge, flow.
 */
export function mosfetCut({
  channel,
  made,
  gate,
}: {
  channel: number;
  /** The gate has made the channel. It is drawn with a broken line. */
  made?: boolean;
  /** The sign of the voltage at the gate. */
  gate?: "plus" | "minus";
}): Draw {
  const contact = (y: number, high: number, width: number, part: string) =>
    path(`M262 ${y}h${width}v${high}h${-width}z`, { part, fill: true });
  const lead = (y: number, name: string, part: string): Draw => [
    line(262, y, 176, y, { part }),
    post(170, y, { part }),
    text(150, y, name, { part, at: "end" }),
  ];
  return [
    path("M300 34H510V370H300z", { part: "substrate" }),
    text(436, 186, "p", { part: "substrate" }),
    text(436, 220, "substrate", { part: "substrate", small: true }),
    path("M510 160h14v80h-14z", { part: "substrate", fill: true }),
    line(524, 200, 570, 200, { part: "substrate" }),
    post(576, 200, { part: "substrate" }),
    text(592, 200, "SS", { part: "substrate", at: "start" }),
    path(
      "M278 34H300V370H278z" +
        Array.from({ length: 18 }, (_, i) => `M278 ${52 + i * 18}l22 -16`).join(
          "",
        ),
      { part: "oxide" },
    ),
    text(289, 6, "SiO_2", { part: "oxide" }),
    path("M300 56h56v60h-56z", { part: "drain" }),
    text(330, 86, "n", { part: "drain" }),
    path("M300 284h56v60h-56z", { part: "source" }),
    text(330, 314, "n", { part: "source" }),
    contact(68, 36, 38, "drain"),
    contact(296, 36, 38, "source"),
    contact(130, 140, 16, "gate"),
    lead(86, "D", "drain"),
    lead(200, "G", "gate"),
    lead(314, "S", "source"),
    channel
      ? [
          path(`M300 116h${channel}v168h${-channel}z`, {
            part: "channel",
            dashed: made,
            tone: "action",
          }),
          [138, 169, 200, 231, 262].map((y) =>
            electron(300 + channel / 2, y, { part: "channel", tone: "action" }),
          ),
        ]
      : [],
    gate
      ? [
          [146, 172, 228, 254].map((y) =>
            sign(238, y, gate === "plus", { part: "charge", tone: "action" }),
          ),
          // Holes in the substrate go away from plus, and come to minus.
          [150, 250].map((y) => [
            hole(gate === "plus" ? 352 : 388, y, { part: "charge" }),
            gate === "plus"
              ? arrow(364, y, 404, y, { part: "charge" })
              : arrow(376, y, 336, y, { part: "charge" }),
          ]),
        ]
      : [],
    path("M182 314H312V86H182", { part: "flow", only: true, moves: true }),
  ];
}

/** Drain current of an enhancement type MOSFET, with k in mA per V squared. */
export const enhanced =
  (gate: number, k: number, threshold: number) => (volts: number) => {
    const over = gate - threshold;
    if (over <= 0) return 0;
    const share = Math.min(volts / over, 1);
    return k * over * over * (2 * share - share * share);
  };

/**
 * The CMOS inverter: a p-channel MOSFET above, an n-channel one below, both
 * of the enhancement type. Parts: supply, p, n, gates, in, drains, out,
 * ground, and for the two inputs high and low.
 */
export const cmos = (volts = "+5 V"): Draw => {
  const [x, high, low] = [330, 112, 298];
  const drain = x + 38;
  const state = (part: "high" | "low", input: string, p: string, n: string) => [
    text(96, 156, input, { part, only: true, tone: "action" }),
    text(x + 84, high, p, { part, only: true, tone: "action", at: "start" }),
    text(x + 84, low, n, { part, only: true, tone: "action", at: "start" }),
    text(570, 156, part === "high" ? "0 V" : "5 V", {
      part,
      only: true,
      tone: "action",
    }),
  ];
  return [
    supply(drain, 10, volts, { part: "supply" }),
    line(drain, 16, drain, high - 60, { part: "supply" }),
    mosfet(x, high, { p: true, enhancement: true, flip: true, part: "p" }),
    mosfet(x, low, { enhancement: true, part: "n" }),
    path(`M${x - 60} ${high - 24}H210V${low + 24}H${x - 60}M210 205H122`, {
      part: "gates",
    }),
    dot(210, 205, { part: "gates" }),
    post(116, 205, { part: "in" }),
    text(74, 205, "V_i", { part: "in", tone: "action" }),
    line(drain, high + 60, drain, low - 60, { part: "drains" }),
    dot(drain, 205, { part: "drains" }),
    line(drain, 205, 544, 205, { part: "drains" }),
    post(550, 205, { part: "out" }),
    text(592, 205, "V_o", { part: "out", tone: "action" }),
    line(drain, low + 60, drain, 366, { part: "ground" }),
    ground(drain, 366, { part: "ground" }),
    text(x + 84, high, "p channel", { part: "names", at: "start", only: true }),
    text(x + 84, low, "n channel", { part: "names", at: "start", only: true }),
    state("high", "5 V", "off", "on"),
    state("low", "0 V", "on", "off"),
    // What the output is joined to: ground, or the supply.
    path(`M${drain} 362V${low + 28}H${x}V${low - 28}H${drain}V205H540`, {
      part: "high",
      only: true,
      tone: "action",
    }),
    path(`M${drain} 20V${high - 28}H${x}V${high + 28}H${drain}V205H540`, {
      part: "low",
      only: true,
      tone: "action",
    }),
  ];
};

/**
 * The output of a CMOS inverter on 5 V, and the current from the supply to
 * ground. `n` and `p` are the constants k of the transistors in mA per V
 * squared. Both have a threshold of 1 V, and curves that rise a little.
 */
export function inverted(input: number, n = 0.5, p = 0.5, supply = 5) {
  const flow = (gate: number, k: number) => (volts: number) =>
    enhanced(gate, k, 1)(volts) * (1 + 0.03 * volts);
  const [down, up] = [flow(input, n), flow(supply - input, p)];
  let [low, high] = [0, supply];
  for (let i = 0; i < 50; i++) {
    const mid = (low + high) / 2;
    if (down(mid) < up(supply - mid)) low = mid;
    else high = mid;
  }
  return { output: low, current: down(low) };
}

/**
 * The small signal circuit of a FET alone. Parts: gate, source, own, ends.
 */
export const fetModel: Draw = [
  text(46, 90, "G", { part: "gate", at: "end" }),
  post(70, 90, { part: "gate" }),
  line(76, 90, 194, 90, { part: "gate" }),
  post(200, 90, { part: "gate" }),
  text(200, 134, "+", { part: "gate", tone: "action" }),
  text(200, 210, "V_{gs}", { part: "gate", tone: "action" }),
  text(200, 284, "−", { part: "gate", tone: "action" }),
  driven(350, 90, 240, "g_mV_{gs}", { part: "source", tone: "action" }),
  resistor(530, 90, 240, "r_d", { down: true, part: "own" }),
  dot(530, 90, { part: "own" }),
  dot(530, 330, { part: "own" }),
  line(350, 90, 604, 90, { part: "ends" }),
  post(610, 90, { part: "ends" }),
  text(634, 90, "D", { part: "ends", at: "start" }),
  line(76, 330, 604, 330, { part: "ends" }),
  dot(350, 330, { part: "source" }),
  post(70, 330, { part: "ends" }),
  post(610, 330, { part: "ends" }),
  text(634, 330, "S", { part: "ends", at: "start" }),
];

/**
 * Where the gate at `gate` volts and a source resistor in kΩ put the drain
 * current: the smaller answer of the quadratic equation.
 */
export function settled(gate: number, rs: number, most: number, pinch: number) {
  // most * (1 - (gate - rs * i) / pinch)^2 = i, sorted by powers of i.
  const [flat, slope] = [1 - gate / pinch, rs / pinch];
  const [a, b, c] = [
    most * slope * slope,
    2 * most * flat * slope - 1,
    most * flat * flat,
  ];
  const root = Math.sqrt(b * b - 4 * a * c);
  return { low: (-b - root) / (2 * a), high: (-b + root) / (2 * a), a, b, c };
}
