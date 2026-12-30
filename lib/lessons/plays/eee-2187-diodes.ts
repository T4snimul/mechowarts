import {
  battery,
  diode,
  filtered,
  post,
  sine,
  stretches,
  through,
} from "@/data/lessons/eee-2187/parts-diodes";
import {
  capacitor,
  dot,
  graph,
  line,
  path,
  placeIn,
  resistor,
  text,
  type Draw,
  type Graph,
} from "../draw";
import type { Play } from "../types";

/** With a real minus sign, as on paper. */
const signed = (value: number, digits = 1) =>
  (Math.abs(value) < 0.5 / 10 ** digits ? 0 : value)
    .toFixed(digits)
    .replace("-", "−");

/** A silicon diode with 2.3 mA at 0.7 V, as in the lesson. */
const milliamps = (volts: number) => 2.3 * Math.exp((volts - 0.7) / 0.052);
/** Where the curve of the diode meets the load line of E and R (in kΩ). */
const working = (supply: number, kilo: number) => {
  let [low, high] = [0, supply];
  for (let i = 0; i < 60; i++) {
    const v = (low + high) / 2;
    if (milliamps(v) < (supply - v) / kilo) low = v;
    else high = v;
  }
  return { volts: low, current: (supply - low) / kilo };
};
/** By how many percent the ideal model is above the real current. */
const tooHigh = (supply: number, kilo: number) =>
  100 * (supply / kilo / working(supply, kilo).current - 1);
/** The smallest sheet that holds a value, with some room. */
const sheetFor = (value: number, sizes: number[]) =>
  sizes.find((size) => value <= 0.9 * size) ?? sizes.at(-1)!;

/** A supply with a peak of 15 V on 50 Hz mains, and a filter capacitor in µF. */
const peak = 15;
const supply = (micro: number, amps: number, each: number) => {
  const farads = micro / 1e6;
  const wave = filtered(amps / (50 * farads * peak), each === 1 ? 1 : 2);
  const mean = wave.all.reduce((sum, { v }) => sum + v, 0) / wave.all.length;
  return {
    ...wave,
    ripple: (wave.high - wave.low) * peak,
    formula: amps / (50 * each * farads),
    mean: mean * peak,
  };
};

/** A shunt regulator with a Zener diode of 10 V and 1 W, behind 220 ohms. */
const zenerVolts = 10;
const regulated = (input: number, load: number) => {
  // First without the Zener diode: does it get its voltage at all?
  const alone = (input * load) / (load + 220);
  const on = alone >= zenerVolts;
  const output = on ? zenerVolts : alone;
  const amps = on ? (input - output) / 220 - output / load : 0;
  return { on, output, amps, watts: output * amps };
};

/** A clipper with two silicon diodes, each with its battery. */
const cutAt = (left: number, right: number) => ({
  top: left + 0.7,
  bottom: right - 0.7,
});

/** Between which voltages a silicon clamper puts a sine of plus and minus 5 V. */
const clamped = (volts: number, up: number) => {
  // The diode only charges the capacitor in one direction.
  const shift = up
    ? Math.max(0, volts - 0.7 + 5)
    : Math.min(0, volts + 0.7 - 5);
  return { shift, low: shift - 5, high: shift + 5 };
};
const near = (value: number, wanted: number, room = 0.11) =>
  Math.abs(value - wanted) <= room;

/** A diode with a battery below it. A negative battery is turned around. */
const branch = (
  x: number,
  volts: number,
  look: { back?: boolean; other?: boolean; part?: string },
): Draw => [
  dot(x, 100),
  dot(x, 340),
  diode(x, 100, 120, "", { down: true, back: look.back, tone: "action" }),
  battery(x, 220, 120, `${Math.abs(volts).toFixed(1)} V`, {
    down: true,
    other: look.other,
    back: volts < 0,
  }),
];

/** By the id of the lesson. */
export const plays: Record<string, Play> = {
  "diode-circuits": {
    knobs: [
      {
        id: "e",
        name: "Supply E",
        unit: "V",
        from: 1,
        to: 20,
        step: 0.1,
        start: 3,
      },
      {
        id: "r",
        name: "Resistor R",
        unit: "kΩ",
        from: 0.2,
        to: 5,
        step: 0.1,
        start: 1,
      },
    ],
    goals: [
      {
        ask: "Bring the real current to 5 mA. A little more or less is fine.",
        hint: "The current is about $(E - 0.7)/R$. Raise $E$, or take a smaller $R$.",
        done: ({ e, r }) => Math.abs(working(e, r).current - 5) <= 0.2,
      },
      {
        ask: "The ideal model forgets the voltage of the diode. Find a circuit where its current is more than 50% too high.",
        hint: "0.7 V matters most when $E$ itself is small.",
        done: ({ e, r }) => tooHigh(e, r) > 50,
      },
      {
        ask: "Now a circuit where the ideal model is less than 5% wrong.",
        hint: "0.7 V has to be small against $E$. Does $R$ change much?",
        done: ({ e, r }) => tooHigh(e, r) < 5,
      },
    ],
    show: ({ e, r }) => {
      const { volts, current } = working(e, r);
      const frame: Graph = {
        at: [120, 40, 500, 310],
        x: [0, sheetFor(e, [5.6, 11.2, 22.4])],
        y: [0, sheetFor(e / r, [5, 12, 30, 112])],
      };
      const at = placeIn(frame);
      const [qx, qy] = at(volts, current);
      return {
        label: `The curve of the diode and the load line from ${(e / r).toFixed(1)} milliamperes to ${e.toFixed(1)} volts. They meet at ${volts.toFixed(2)} volts and ${current.toFixed(2)} milliamperes.`,
        draw: [
          graph({
            ...frame,
            xMarks: [[e, `${e.toFixed(1)} V`]],
            yMarks: [[e / r, `${(e / r).toFixed(1)} mA`]],
            curves: [
              { f: milliamps, to: Math.min(frame.x[1], 1) },
              { f: (v) => (e - v) / r, to: e, tone: "action" },
            ],
          }),
          text(100, 26, "I_D", { at: "end" }),
          text(636, 326, "V_D", { at: "end" }),
          dot(qx, qy, { tone: "action" }),
          text(qx + 18, qy - 18, "Q", { at: "start", tone: "action" }),
        ],
        read: [
          ["Real current", `${current.toFixed(2)} mA`],
          ["Ideal model", `${(e / r).toFixed(2)} mA`],
          ["Too high by", `${tooHigh(e, r).toFixed(0)}%`],
        ],
      };
    },
  },
  "rectifier-filter": {
    knobs: [
      {
        id: "c",
        name: "Capacitor",
        unit: "µF",
        from: 500,
        to: 10000,
        step: 100,
        start: 1000,
      },
      {
        id: "i",
        name: "Load current",
        unit: "A",
        from: 0.05,
        to: 1,
        step: 0.05,
        start: 0.5,
      },
      {
        id: "each",
        name: "Humps in one period",
        from: 1,
        to: 2,
        step: 1,
        start: 2,
      },
    ],
    goals: [
      {
        ask: "The load needs 0.5 A. Bring the ripple below 1 V.",
        hint: "$V_r = I/(f_rC)$. A bigger capacitor makes the ripple smaller.",
        done: ({ c, i, each }) => i >= 0.49 && supply(c, i, each).ripple < 1,
      },
      {
        ask: "Now with a half wave rectifier, so with one hump. Again 0.5 A, and less than 1 V of ripple.",
        hint: "The capacitor has to wait twice as long for the next hump.",
        done: ({ c, i, each }) =>
          each === 1 && i >= 0.49 && supply(c, i, each).ripple < 1,
      },
      {
        ask: "You only have a capacitor of 2200 µF. Get at least 0.2 A with less than 1 V of ripple.",
        hint: "Take the rectifier with two humps, and turn the current down.",
        done: ({ c, i, each }) =>
          c <= 2200 && i >= 0.19 && supply(c, i, each).ripple < 1,
      },
    ],
    show: ({ c, i, each }) => {
      const now = supply(c, i, each);
      const frame: Graph = {
        at: [110, 45, 480, 315],
        x: [0, 2],
        y: [0, 1.1],
      };
      const at = placeIn(frame);
      const [, high] = at(0, now.high);
      const [, low] = at(0, now.low);
      return {
        label: `The output with ${c} microfarads. It lies between ${(now.low * peak).toFixed(1)} and ${peak} volts.`,
        draw: [
          graph({
            ...frame,
            xName: "t",
            yName: "v_o",
            yMarks: [[1, `${peak} V`]],
            curves: [{ f: now.hump, dashed: true, tone: "soft" }],
          }),
          stretches(now.all).map(({ places }) =>
            through(frame, places, { tone: "action" }),
          ),
          line(110, high, 602, high, { dashed: true }),
          line(110, low, 602, low, { dashed: true }),
          text(612, (high + low) / 2, "V_r", { at: "start" }),
        ],
        read: [
          ["Ripple", `${now.ripple.toFixed(2)} V`],
          ["By the formula", `${now.formula.toFixed(2)} V`],
          ["DC output", `${now.mean.toFixed(1)} V`],
        ],
      };
    },
  },
  "zener-regulator": {
    knobs: [
      {
        id: "v",
        name: "Input",
        unit: "V",
        from: 10,
        to: 40,
        step: 0.5,
        start: 12,
      },
      {
        id: "load",
        name: "Load resistor",
        unit: "Ω",
        from: 100,
        to: 2000,
        step: 10,
        start: 300,
      },
    ],
    goals: [
      {
        ask: "$V_Z$ is 10 V and $R_S$ is 220 Ω. The load has 300 Ω. Find the lowest input that gives 10 V at the output, up to 1 V above it.",
        hint: "Without the Zener diode the load has to get 10 V: $V_i \\cdot 300/520$.",
        done: ({ v, load }) =>
          Math.abs(load - 300) < 6 && regulated(v, load).on && v <= 18.5,
      },
      {
        ask: "Now the load takes little: 2000 Ω. The Zener diode stands 1 W. How high may the input go? Come close, to 0.9 W or more.",
        hint: "What the load does not take flows through the Zener diode. $P_Z = V_ZI_Z$.",
        done: ({ v, load }) => {
          const { watts } = regulated(v, load);
          return load >= 1990 && watts >= 0.9 && watts <= 1;
        },
      },
      {
        ask: "The input is 20 V. How small can the load resistor get before the output falls below 10 V? Go to 240 Ω or less.",
        hint: "At the limit nothing flows through the Zener diode. $R_S$ and $R_L$ then share the 20 V.",
        done: ({ v, load }) =>
          Math.abs(v - 20) < 0.3 && load <= 240 && regulated(v, load).on,
      },
    ],
    show: ({ v, load }) => {
      const { on, output, amps, watts } = regulated(v, load);
      const frame: Graph = {
        at: [100, 45, 370, 300],
        x: [0, 42],
        y: [0, 12.5],
      };
      const high = (power: number) => 345 - power * 200;
      return {
        label: `The output against the input. At ${v} volts the output is ${output.toFixed(1)} volts, and the Zener diode is ${on ? "on" : "off"}. It has to stand ${watts.toFixed(2)} watts.`,
        draw: [
          graph({
            ...frame,
            xName: "V_i",
            yName: "V_o",
            xMarks: [[20, "20 V"]],
            yMarks: [[10, "10 V"]],
            curves: [
              { f: (x) => regulated(x, load).output, tone: "action" },
              { f: () => zenerVolts, dashed: true, tone: "soft" },
            ],
          }),
          dot(...placeIn(frame)(v, output)),
          line(530, 345, 620, 345),
          watts > 0
            ? path(`M545 345V${high(watts)}H605V345z`, {
                tone: watts > 1 ? "ink" : "action",
                fill: true,
              })
            : [],
          line(525, high(1), 620, high(1), { dashed: true }),
          text(626, high(1), "1 W", { at: "start", small: true }),
          text(575, 377, "P_Z"),
        ],
        read: [
          ["Output", `${output.toFixed(1)} V`],
          ["Zener diode", on ? `on, ${(amps * 1000).toFixed(0)} mA` : "off"],
          ["Its power", `${watts.toFixed(2)} W`],
        ],
      };
    },
  },
  clippers: {
    knobs: [
      {
        id: "left",
        name: "Left battery",
        unit: "V",
        from: 0,
        to: 10,
        step: 0.1,
        start: 5,
      },
      {
        id: "right",
        name: "Right battery, below 0 it is turned",
        unit: "V",
        from: -10,
        to: 1,
        step: 0.1,
        start: -3,
      },
    ],
    goals: [
      {
        ask: "An input stands 5 V. Let the output be cut between 4.8 and 5 V at the top.",
        hint: "The left diode is on at its battery and 0.7 V more.",
        done: ({ left, right }) => {
          const { top } = cutAt(left, right);
          return top > 4.79 && top < 5.01;
        },
      },
      {
        ask: "Nor may it get below zero. Keep the top, and cut the bottom at 0 V.",
        hint: "The right diode is on 0.7 V below its battery. So which battery gives zero?",
        done: ({ left, right }) => {
          const { top, bottom } = cutAt(left, right);
          return top > 4.79 && top < 5.01 && Math.abs(bottom) < 0.11;
        },
      },
      {
        ask: "Make almost a square wave: let the output stay between −1 V and +1 V.",
        hint: "Even without batteries, each diode keeps its 0.7 V.",
        done: ({ left, right }) => {
          const { top, bottom } = cutAt(left, right);
          return top < 1.01 && bottom > -1.01;
        },
      },
    ],
    show: ({ left, right }) => {
      const { top, bottom } = cutAt(left, right);
      const input = sine(10);
      const frame: Graph = {
        at: [450, 50, 200, 320],
        x: [0, 2],
        y: [-11.5, 11.5],
      };
      return {
        label: `Two diodes with batteries of ${signed(left)} and ${signed(right)} volts across the output. The wave of 10 volts is cut at ${signed(top)} and ${signed(bottom)} volts.`,
        draw: [
          post(24, 100),
          post(24, 340),
          text(24, 175, "v_i"),
          resistor(30, 100, 120, "R"),
          line(150, 100, 334, 100),
          line(30, 340, 334, 340),
          branch(150, left, { other: true }),
          branch(235, right, { back: true }),
          post(340, 100),
          post(340, 340),
          text(340, 175, "v_o"),
          graph({
            ...frame,
            yMarks: [
              [10, "10 V"],
              [-10, "−10 V"],
            ],
            curves: [
              { f: input, dashed: true, tone: "soft" },
              {
                f: (t) => Math.min(top, Math.max(bottom, input(t))),
                tone: "action",
              },
            ],
          }),
        ],
        read: [
          ["Highest output", `${signed(Math.min(10, top))} V`],
          ["Lowest output", `${signed(Math.max(-10, bottom))} V`],
        ],
      };
    },
  },
  clampers: {
    knobs: [
      {
        id: "volts",
        name: "Battery, below 0 it is turned",
        unit: "V",
        from: -10,
        to: 10,
        step: 0.1,
        start: 0,
      },
      {
        id: "up",
        name: "Arrow of the diode: 0 is down, 1 is up",
        from: 0,
        to: 1,
        step: 1,
        start: 0,
      },
    ],
    goals: [
      {
        ask: "The sine swings between −5 V and +5 V. Move it, so that it lies between 0 V and 10 V.",
        hint: "It has to stand on a level, so the arrow points up. The level is the battery minus 0.7 V.",
        done: ({ volts, up }) => near(clamped(volts, up).low, 0),
      },
      {
        ask: "Now let it lie between −13 V and −3 V.",
        hint: "It hangs below −3 V. This level is the battery plus 0.7 V.",
        done: ({ volts, up }) => near(clamped(volts, up).high, -3),
      },
      {
        ask: "Keep the arrow down, and find a battery with which the wave does not move at all.",
        hint: "Then the diode is never on. Even the peak of 5 V must not be enough.",
        done: ({ volts, up }) => up === 0 && clamped(volts, up).shift > -0.01,
      },
    ],
    show: ({ volts, up }) => {
      const { shift, low, high } = clamped(volts, up);
      const input = sine(5);
      const frame: Graph = {
        at: [460, 45, 190, 330],
        x: [0, 2],
        y: [-21, 21],
      };
      // Where the diode begins to conduct, also when the wave never gets there.
      const [x1, y] = placeIn(frame)(0, up ? volts - 0.7 : volts + 0.7);
      const [x2] = placeIn(frame)(2, 0);
      return {
        label: `A clamper with its arrow ${up ? "up" : "down"} and a battery of ${signed(volts)} volts. The output lies between ${signed(low)} and ${signed(high)} volts.`,
        draw: [
          post(24, 100),
          post(24, 340),
          text(24, 175, "v_i"),
          capacitor(30, 100, 130, "C"),
          line(160, 100, 364, 100),
          line(30, 340, 364, 340),
          branch(160, volts, { back: up === 1 }),
          dot(300, 100),
          dot(300, 340),
          resistor(300, 100, 240, "R", { down: true }),
          post(370, 100),
          post(370, 340),
          text(370, 175, "v_o"),
          graph({
            ...frame,
            yMarks: [
              [10, "10"],
              [-10, "−10"],
            ],
            curves: [
              { f: input, dashed: true, tone: "soft" },
              { f: (t) => input(t) + shift, tone: "action" },
            ],
          }),
          line(x1, y, x2, y, { dashed: true }),
        ],
        read: [
          ["Highest output", `${signed(high)} V`],
          ["Lowest output", `${signed(low)} V`],
          ["Moved by", `${signed(shift)} V`],
        ],
      };
    },
  },
};
