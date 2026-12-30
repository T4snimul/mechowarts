import {
  held,
  onScreen,
  screen,
  tidy,
} from "@/data/lessons/eee-2188/parts-lab-eee";
import { collector } from "@/data/lessons/eee-2187/parts-transistors";
import { through } from "@/data/lessons/eee-2187/parts-diodes";
import { dot, graph, path, placeIn, text, type Graph } from "../draw";
import type { Play } from "../types";

// ---- The scope --------------------------------------------------------------

/** Two volts and half a millisecond for each square. */
const [voltsPer, timePer] = [2, 0.5];

const scope: Play = {
  knobs: [
    {
      id: "volts",
      name: "Generator, peak to peak",
      unit: "V",
      from: 1,
      to: 14,
      step: 0.5,
      start: 10,
    },
    {
      id: "hertz",
      name: "Generator, frequency",
      unit: "Hz",
      from: 100,
      to: 1000,
      step: 25,
      start: 200,
    },
  ],
  goals: [
    {
      ask: "The scope stands at 2 V and 0.5 ms for each square. Make a wave that is exactly 3 squares high.",
      hint: "Count from the lowest point to the highest. Each square is 2 V.",
      done: ({ volts }) => Math.abs(volts / voltsPer - 3) < 0.05,
    },
    {
      ask: "One period shall be 4 squares wide.",
      hint: "Four squares are 2 ms. The frequency is one over the period.",
      done: ({ hertz }) => Math.abs(1000 / hertz / timePer - 4) < 0.05,
    },
    {
      ask: "Make a wave of 8 V from peak to peak, with 4 whole periods on the screen.",
      hint: "The screen is ten squares wide, which is 5 ms. Four periods share them.",
      done: ({ volts, hertz }) =>
        Math.abs(volts - 8) < 0.1 && Math.abs((hertz * 5) / 1000 - 4) < 0.05,
    },
  ],
  show: ({ volts, hertz }) => {
    const high = volts / voltsPer;
    const wide = 1000 / hertz / timePer;
    return {
      label: `The screen of an oscilloscope with a sine wave. It is ${tidy(high)} squares high, and one period is ${tidy(wide)} squares wide.`,
      draw: [
        screen(110, 18, 46),
        onScreen(
          110,
          18,
          46,
          (t) => (high / 2) * Math.sin((2 * Math.PI * t) / wide),
          { tone: "action" },
        ),
      ],
      read: [
        ["Height", `${tidy(high)} squares`],
        ["One period", `${tidy(wide)} squares`],
        ["Period", `${tidy(1000 / hertz)} ms`],
      ],
    };
  },
};

// ---- Half wave with a capacitor ----------------------------------------------

const halfWave = (micro: number, hertz: number) => {
  // A load of 10 kilo ohms, and a peak of 10 V behind the diode.
  const wave = held(1e4 * micro * 1e-6 * hertz);
  return { ...wave, ripple: 10 * (wave.high - wave.low) };
};

const rectifier: Play = {
  knobs: [
    {
      id: "micro",
      name: "Capacitor",
      unit: "µF",
      from: 0.5,
      to: 50,
      step: 0.5,
      start: 1,
    },
    {
      id: "hertz",
      name: "Frequency",
      unit: "Hz",
      from: 50,
      to: 1000,
      step: 25,
      start: 50,
    },
  ],
  goals: [
    {
      ask: "Load 10 kΩ, peak 10 V. Stay at 50 Hz, and bring the ripple to 1 V or less.",
      hint: "Put $V_r = V_m/(fRC)$ the other way round. It needs about 20 µF.",
      done: ({ micro, hertz }) =>
        hertz < 51 && halfWave(micro, hertz).ripple <= 1,
    },
    {
      ask: "Now use only 2 µF, and still get a ripple of 1 V or less.",
      hint: "The capacitor is ten times smaller. So the peaks must come ten times as often.",
      done: ({ micro, hertz }) =>
        Math.abs(micro - 2) < 0.1 && halfWave(micro, hertz).ripple <= 1,
    },
    {
      ask: "Find a filter so weak that the output falls to less than 2 V between the peaks.",
      hint: "Take the smallest capacitor and a low frequency.",
      done: ({ micro, hertz }) => halfWave(micro, hertz).ripple > 8,
    },
  ],
  show: ({ micro, hertz }) => {
    const { f, hump, low, mean, ripple } = halfWave(micro, hertz);
    return {
      label: `The output over two periods. Between the peaks of 10 volts it falls to ${(10 * low).toFixed(1)} volts.`,
      draw: graph({
        at: [100, 50, 510, 290],
        x: [0, 2],
        y: [0, 11],
        yName: "v_o (V)",
        yMarks: [5, 10],
        xMarks: [
          [1, `${tidy(1000 / hertz, 1)} ms`],
          [2, `${tidy(2000 / hertz, 1)} ms`],
        ],
        curves: [
          { f: (t) => 10 * hump(t), dashed: true, tone: "soft" },
          { f: (t) => 10 * f(t), tone: "action" },
        ],
      }),
      read: [
        ["Ripple", `${ripple.toFixed(2)} V`],
        ["Mean", `${(10 * mean).toFixed(1)} V`],
        ["RC", `${tidy(10 * micro, 0)} ms`],
      ],
    };
  },
};

// ---- Two transistors in one circuit -------------------------------------------

/** 15 V, 470 ohms at the collector, `re` ohms at the emitter. */
const biased = (rb: number, re: number, beta: number) => {
  const base = 14.3 / (rb + ((beta + 1) * re) / 1000);
  const most = 14.8 / (0.47 + re / 1000);
  const current = Math.min(beta * base, most);
  return {
    wanted: beta * base,
    current,
    volts: 15 - current * (0.47 + re / 1000),
  };
};

const biasing: Play = {
  knobs: [
    {
      id: "rb",
      name: "Base resistor, pot and 22 kΩ",
      unit: "kΩ",
      from: 22,
      to: 522,
      step: 2,
      start: 22,
    },
    {
      id: "re",
      name: "Emitter resistor",
      unit: "Ω",
      from: 0,
      to: 1000,
      step: 20,
      start: 0,
    },
  ],
  goals: [
    {
      ask: "Fixed bias, so no emitter resistor. Set the transistor with $\\beta$ = 150 to $V_{CE}$ = 7.5 V.",
      hint: "With the pot at zero both are saturated. Turn the base resistor up.",
      done: ({ rb, re }) =>
        re < 10 && Math.abs(biased(rb, re, 150).volts - 7.5) <= 0.2,
    },
    {
      ask: "Now use the emitter resistor. The first transistor stays within 0.5 V of 7.5 V, and the second one comes less than 3 V below it.",
      hint: "Give the emitter some hundred ohms, then set the base resistor again.",
      done: ({ rb, re }) => {
        const [one, two] = [150, 250].map((beta) => biased(rb, re, beta).volts);
        return Math.abs(one - 7.5) <= 0.5 && one - two < 3;
      },
    },
    {
      ask: "Without an emitter resistor again: find a setting where the second transistor is saturated, and the first one is not.",
      hint: "The second one needs less base current. Go down from the middle, slowly.",
      done: ({ rb, re }) =>
        re < 10 &&
        biased(rb, re, 250).volts < 0.25 &&
        biased(rb, re, 150).volts > 1,
    },
  ],
  show: ({ rb, re }) => {
    const [one, two] = [150, 250].map((beta) => biased(rb, re, beta));
    const total = 0.47 + re / 1000;
    const top = 15 / total;
    const frame: Graph = {
      at: [110, 50, 470, 290],
      x: [0, 16],
      y: [0, 40],
    };
    const at = placeIn(frame);
    const own = (one: { wanted: number }) => ({
      f: collector(Math.min(one.wanted, 36)),
      to: 15.6,
    });
    return {
      label: `A load line from ${top.toFixed(1)} milliamperes to 15 volts. The first transistor sits at ${one.volts.toFixed(1)} volts, the second at ${two.volts.toFixed(1)} volts.`,
      draw: [
        graph({
          ...frame,
          yName: "I_C (mA)",
          xMarks: [
            [7.5, "7.5 V"],
            [15, "15 V"],
          ],
          yMarks: [[top, top.toFixed(1)]],
          curves: [
            { ...own(one) },
            { ...own(two), dashed: true },
            { f: (v) => (15 - v) / total, to: 15, tone: "action" },
          ],
        }),
        dot(...at(one.volts, one.current), { tone: "action" }),
        dot(...at(two.volts, two.current), { tone: "action" }),
      ],
      read: [
        ["β = 150", `${one.volts.toFixed(1)} V, ${one.current.toFixed(1)} mA`],
        [
          "β = 250, dashed",
          `${two.volts.toFixed(1)} V, ${two.current.toFixed(1)} mA`,
        ],
        ["Difference", `${(one.volts - two.volts).toFixed(1)} V`],
      ],
    };
  },
};

// ---- The integrator ------------------------------------------------------------

/** Height of the triangle for ±2 V, with 0.1 µF. The output ends at ±13 V. */
const ramp = (kilo: number, hertz: number) => {
  const wanted = (2 / (kilo * 1e3 * 1e-7)) * (0.5 / hertz);
  return { wanted, height: Math.min(wanted, 26) };
};

const integrator: Play = {
  knobs: [
    {
      id: "kilo",
      name: "Resistor at the input",
      unit: "kΩ",
      from: 5,
      to: 200,
      step: 2.5,
      start: 100,
    },
    {
      id: "hertz",
      name: "Frequency",
      unit: "Hz",
      from: 20,
      to: 500,
      step: 10,
      start: 100,
    },
  ],
  goals: [
    {
      ask: "The input is a square wave of ±2 V, the capacitor has 0.1 µF. Keep 100 Hz, and make a triangle of 4 V from peak to peak.",
      hint: "Now it is 1 V. The slope is $V_i/RC$, so what must happen to $R$?",
      done: ({ kilo, hertz }) =>
        Math.abs(hertz - 100) < 1 &&
        Math.abs(ramp(kilo, hertz).height - 4) <= 0.1,
    },
    {
      ask: "Turn to 200 Hz, and get 4 V from peak to peak again.",
      hint: "Half the time to climb. So it must climb twice as fast.",
      done: ({ kilo, hertz }) =>
        Math.abs(hertz - 200) < 1 &&
        Math.abs(ramp(kilo, hertz).height - 4) <= 0.2,
    },
    {
      ask: "Drive the output into saturation, so that the tips are cut off.",
      hint: "The output ends at ±13 V. Take a small resistor and a low frequency.",
      done: ({ kilo, hertz }) => ramp(kilo, hertz).wanted > 26,
    },
  ],
  show: ({ kilo, hertz }) => {
    const { wanted, height } = ramp(kilo, hertz);
    const cut = wanted > 26;
    const top = [1, 2.5, 5, 14].find((one) => one >= height / 2) ?? 14;
    const above: Graph = {
      at: [110, 40, 500, 110],
      x: [0, 2],
      y: [-2.5, 2.5],
      yName: "v_i",
      yMarks: [
        [2, "2 V"],
        [-2, "−2 V"],
      ],
    };
    const below: Graph = {
      at: [110, 220, 500, 160],
      x: [0, 2],
      y: [-1.1 * top, 1.1 * top],
      yName: "v_o",
      yMarks: [
        [top, `${top} V`],
        [-top, `−${top} V`],
      ],
    };
    // From one end it climbs at its own slope, until it reaches the other one.
    const share = Math.min(1, height / wanted) / 2;
    const half = height / 2;
    const places = [0, 1].flatMap((n): [number, number][] => [
      [n, half],
      [n + share, -half],
      [n + 0.5, -half],
      [n + 0.5 + share, half],
      [n + 1, half],
    ]);
    return {
      label: `A square wave of plus and minus 2 volts, and below it the output of the integrator. It goes from plus to minus ${tidy(half)} volts${cut ? ", and its tips are cut flat" : ""}.`,
      draw: [
        graph(above),
        through(
          above,
          [0, 1].flatMap((n): [number, number][] => [
            [n, n ? -2 : 2],
            [n, 2],
            [n + 0.5, 2],
            [n + 0.5, -2],
            [n + 1, -2],
          ]),
          {},
        ),
        graph(below),
        through(below, places, { tone: "action" }),
      ],
      read: [
        ["Output, peak to peak", `${height.toFixed(1)} V`],
        ["Slope", `${tidy(20 / kilo)} V each ms`],
        ["Half a period", `${tidy(500 / hertz)} ms`],
      ],
    };
  },
};

// ---- The LM317 ------------------------------------------------------------------

/** 240 ohms, half an ampere, and two volts that the chip needs for itself. */
const regulated = (r2: number, input: number) => {
  const wanted = 1.25 * (1 + r2 / 240);
  const out = Math.max(0, Math.min(wanted, input - 2));
  return { wanted, out, heat: (input - out) * 0.5, lost: wanted > input - 2 };
};

const regulator: Play = {
  knobs: [
    {
      id: "r2",
      name: "Resistor R2",
      unit: "Ω",
      from: 0,
      to: 2000,
      step: 20,
      start: 240,
    },
    {
      id: "input",
      name: "Input",
      unit: "V",
      from: 5,
      to: 20,
      step: 0.5,
      start: 12,
    },
  ],
  goals: [
    {
      ask: "$R_1$ is 240 Ω, and the load takes 0.5 A. Leave the input at 12 V, and set the output to 5 V.",
      hint: "$5/1.25 = 4$, so $1 + R_2/R_1$ must be 4.",
      done: ({ r2, input }) =>
        Math.abs(input - 12) < 0.1 &&
        Math.abs(regulated(r2, input).out - 5) <= 0.11,
    },
    {
      ask: "The chip makes 3.5 W of heat now. Keep the 5 V, but bring the heat to 1.5 W or less.",
      hint: "The heat is $(V_i - V_o)I$. The output and the current stay.",
      done: ({ r2, input }) => {
        const { out, heat, lost } = regulated(r2, input);
        return !lost && Math.abs(out - 5) <= 0.11 && heat <= 1.5;
      },
    },
    {
      ask: "Set $R_2$ for 10 V. Then lower the input until the chip can’t hold it any more.",
      hint: "It needs about 2 V for itself. So look below 12 V at the input.",
      done: ({ r2, input }) => {
        const { wanted, lost } = regulated(r2, input);
        return Math.abs(wanted - 10) <= 0.1 && lost;
      },
    },
  ],
  show: ({ r2, input }) => {
    const { wanted, out, heat, lost } = regulated(r2, input);
    const frame: Graph = {
      at: [90, 50, 510, 290],
      x: [0, 21],
      y: [0, 13],
    };
    const at = placeIn(frame);
    const [x, y] = at(input, out);
    return {
      label: `Output against input. The output rises with the input, two volts below it, and then stays at ${tidy(wanted)} volts. The input is at ${input} volts, and the output at ${tidy(out)} volts.`,
      draw: [
        graph({
          ...frame,
          yName: "V_o (V)",
          xName: "V_i (V)",
          xMarks: [5, 10, 15],
          yMarks: [5, 10],
          curves: [
            {
              f: (v) => Math.max(0, Math.min(wanted, v - 2)),
              to: 20.5,
              tone: "action",
            },
          ],
        }),
        path(`M${x} ${y}V${at(0, 0)[1]}`, { dashed: true }),
        dot(x, y, { tone: "action" }),
        text(590, 24, lost ? "input too low" : "holds", {
          at: "end",
          tone: lost ? "ink" : "action",
        }),
      ],
      read: [
        ["Output", `${out.toFixed(2)} V`],
        ["Heat in the chip", `${heat.toFixed(2)} W`],
        ["Room", `${(input - out).toFixed(1)} V`],
      ],
    };
  },
};

/** By the id of the lesson. */
export const plays: Record<string, Play> = {
  "lab-electronics-tools": scope,
  "lab-half-wave": rectifier,
  "lab-bjt-biasing": biasing,
  "lab-op-amp": integrator,
  "lab-regulator-relay": regulator,
};
