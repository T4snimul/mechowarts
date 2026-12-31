import {
  cooling,
  engine,
  pressureChart,
  strokeAt,
  tidy,
} from "@/data/lessons/me-1256/parts-eee-me-lab";
import { arrow, dot, graph, line, placeIn, text } from "../draw";
import type { Draw, Graph } from "../draw";
import type { Play } from "../types";

const near = (a: number, b: number, room: number) =>
  Math.abs(a - b) <= room + 1e-9;
const rad = (degrees: number) => (degrees * Math.PI) / 180;

// ---- The four strokes ---------------------------------------------------------

const strokes = [
  ["Intake", "inlet open"],
  ["Compression", "both closed"],
  ["Power", "both closed"],
  ["Exhaust", "outlet open"],
];
const otto = (ratio: number) => 1 - ratio ** -0.4;

const crank: Play = {
  knobs: [
    {
      id: "a",
      name: "Crank",
      unit: "°",
      from: 0,
      to: 710,
      step: 10,
      start: 60,
    },
    {
      id: "r",
      name: "Compression ratio",
      from: 6,
      to: 11,
      step: 0.5,
      start: 8,
    },
  ],
  goals: [
    {
      ask: "Turn the crank to about the middle of the power stroke.",
      hint: "It is the third stroke. The piston goes down, and both valves are closed.",
      done: ({ a }) => near(a, 450, 30),
    },
    {
      ask: "Now both valves have to be closed while the piston goes up. Stop about halfway.",
      hint: "Before the fuel burns, the gas is compressed. Look for the second stroke.",
      done: ({ a }) => near(a, 270, 30),
    },
    {
      ask: "Bring the ideal efficiency to about 60%.",
      hint: "The crank does not change it. $\\eta = 1 - 1/r^{0.4}$ grows with the compression ratio.",
      done: ({ r }) => near(otto(r), 0.6, 0.007),
    },
  ],
  show: ({ a, r }) => {
    const stroke = strokeAt(a);
    // The same crank and rod as in the drawing.
    const down = 42 * (1 - Math.cos(rad(a))) + 118;
    const travel = down - Math.sqrt(118 ** 2 - (42 * Math.sin(rad(a))) ** 2);
    const smallest = 1 / r;
    const v = smallest + (1 - smallest) * (travel / 84);
    const press = (at: number, burnt: boolean) => (burnt ? 2 : 1) * at ** -1.4;
    const p = stroke === 0 || stroke === 3 ? 1 : press(v, stroke === 2);
    const all: Graph = {
      at: [360, 60, 260, 270],
      x: [0, 1.1],
      y: [0, 60],
      xName: "V",
      yName: "p",
      curves: [
        { f: (x) => press(x, false), from: smallest, to: 1 },
        { f: (x) => press(x, true), from: smallest, to: 1, tone: "action" },
      ],
    };
    const at = placeIn(all);
    const goesDown = stroke % 2 === 0;
    return {
      label: `${strokes[stroke][0]} stroke at ${a} degrees, ${strokes[stroke][1]}. Beside it the ideal p V diagram with the point of the gas.`,
      draw: [
        engine(150, 70, a, { gap: 84 / (r - 1) }),
        goesDown
          ? arrow(240, 110, 240, 180, { tone: "action" })
          : arrow(240, 180, 240, 110, { tone: "action" }),
        text(150, 366, strokes[stroke][0].toLowerCase()),
        graph(all),
        line(
          ...at(smallest, press(smallest, false)),
          ...at(smallest, press(smallest, true)),
          {
            tone: "action",
          },
        ),
        line(...at(1, 1), ...at(1, 2)),
        dot(...at(v, p), { tone: "action" }),
      ],
      read: [
        ["Stroke", strokes[stroke][0]],
        ["Valves", strokes[stroke][1]],
        ["Ideal efficiency", `${tidy(100 * otto(r), 1)}%`],
      ],
    };
  },
};

// ---- Refrigeration ------------------------------------------------------------

const fridge: Play = {
  knobs: [
    {
      id: "cold",
      name: "Evaporates at",
      unit: "°C",
      from: -30,
      to: 10,
      step: 1,
      start: -10,
    },
    {
      id: "warm",
      name: "Condenses at",
      unit: "°C",
      from: 30,
      to: 60,
      step: 1,
      start: 40,
    },
  ],
  goals: [
    {
      ask: "A freezer shall have −18 °C. Its refrigerant has to be about 7 °C colder. Set the evaporator, and look at the COP.",
      hint: "Seven below −18 is −25 °C.",
      done: ({ cold }) => near(cold, -25, 1),
    },
    {
      ask: "Bring the COP to 5.",
      hint: "The compressor has less to do when the two temperatures are closer together.",
      done: ({ cold, warm }) => near(cooling(cold, warm).cop, 5, 0.12),
    },
    {
      ask: "On a hot day the condenser is at 55 °C. Find an evaporator that still gives a COP of 3.",
      hint: "Set 55 °C first. Then make the cold side less cold until the COP is 3.",
      done: ({ cold, warm }) =>
        near(warm, 55, 0.5) && near(cooling(cold, warm).cop, 3, 0.08),
    },
  ],
  show: ({ cold, warm }) => {
    const one = cooling(cold, warm);
    return {
      label: `The cycle on the p h chart. It evaporates at ${cold} degrees and ${tidy(one.low, 1)} bar, and condenses at ${warm} degrees and ${tidy(one.high, 1)} bar.`,
      draw: pressureChart(one),
      read: [
        ["Pressures", `${tidy(one.low, 1)} and ${tidy(one.high, 1)} bar`],
        ["Cooling", `${tidy(one.effect, 0)} kJ/kg`],
        ["Work", `${tidy(one.work, 0)} kJ/kg`],
        ["COP", String(tidy(one.cop, 1))],
      ],
    };
  },
};

// ---- Heat exchanger -------------------------------------------------------------

/**
 * Hot water with 50 °C and 3 L/min, cold water with 28 °C and `f` L/min. The
 * exchanger is `n` times as long as the one of the lab. The wall is a model:
 * at 2 L/min it passes the 1850 W/m²K of the lesson.
 */
const exchange = (f: number, n: number, counter: boolean) => {
  const [hot, cold] = [(3 / 60) * 4180, (f / 60) * 4180];
  const wall = 1 / (1 / 4000 + 1 / (3440 * (f / 2) ** 0.7));
  const ua = wall * 0.02 * n;
  // How fast the gap shrinks along the length, and the gap on the left.
  const s = ua * (1 / hot + (counter ? -1 : 1) / cold);
  const sum = (x: number) =>
    Math.abs(s) < 1e-6 ? x : (1 - Math.exp(-s * x)) / s;
  const left = counter ? 22 / (1 + (ua * sum(1)) / cold) : 22;
  const heat = (x: number) => ua * left * sum(x);
  const total = heat(1);
  return {
    total,
    hot: (x: number) => 50 - heat(x) / hot,
    cold: (x: number) => 28 + (counter ? total - heat(x) : heat(x)) / cold,
    hotOut: 50 - total / hot,
    coldOut: 28 + total / cold,
    share: total / (Math.min(hot, cold) * 22),
  };
};

const waters: Play = {
  knobs: [
    {
      id: "f",
      name: "Cold flow",
      unit: "L/min",
      from: 0.5,
      to: 6,
      step: 0.1,
      start: 2,
    },
    { id: "n", name: "Length, times ours", from: 1, to: 10, step: 1, start: 1 },
    {
      id: "c",
      name: "0 parallel, 1 counter",
      from: 0,
      to: 1,
      step: 1,
      start: 0,
    },
  ],
  goals: [
    {
      ask: "Keep the length of our rig, 1. Let the cold water leave with only 31 °C.",
      hint: "More water shares the heat, so each litre gets less warm.",
      done: ({ f, n, c }) =>
        n === 1 && near(exchange(f, n, c === 1).coldOut, 31, 0.1),
    },
    {
      ask: "Let the cold water leave at least 2 °C warmer than the hot water leaves.",
      hint: "In parallel flow it never happens. Change the way, and make the exchanger longer.",
      done: ({ f, n, c }) => {
        const one = exchange(f, n, c === 1);
        return one.coldOut >= one.hotOut + 2;
      },
    },
    {
      ask: "Set the cold flow to 3 L/min, as much as the hot flow, and get an effectiveness of about 60%.",
      hint: "In parallel flow two equal flows stop at 50%. In counter flow the length does the rest.",
      done: ({ f, n, c }) =>
        near(f, 3, 0.05) && near(exchange(f, n, c === 1).share, 0.6, 0.04),
    },
  ],
  show: ({ f, n, c }) => {
    const counter = c === 1;
    const one = exchange(f, n, counter);
    const all: Graph = {
      at: [80, 50, 460, 290],
      x: [0, 1],
      y: [22, 54],
      xName: "length",
      yName: "T (°C)",
      yMarks: [30, 40, 50],
      curves: [{ f: one.hot }, { f: one.cold, tone: "action" }],
    };
    const at = placeIn(all);
    const [end] = at(1, 0);
    const [middle] = at(0.5, 0);
    const [, below] = at(0, 25);
    const [, above] = at(0, 52.5);
    // The two names on the right never lie on each other.
    const [, y1] = at(0, one.hot(1));
    const [, y2] = at(0, one.cold(1));
    const push = Math.max(0, 36 - (y2 - y1)) / 2;
    const draw: Draw = [
      graph(all),
      text(end + 14, y1 - push, "hot", { at: "start" }),
      text(end + 14, y2 + push, "cold", { at: "start", tone: "action" }),
      arrow(middle - 40, above, middle + 40, above),
      counter
        ? arrow(middle + 40, below, middle - 40, below, { tone: "action" })
        : arrow(middle - 40, below, middle + 40, below, { tone: "action" }),
    ];
    return {
      label: `Temperatures along the exchanger in ${counter ? "counter" : "parallel"} flow. Hot leaves with ${tidy(one.hotOut, 1)} degrees, cold with ${tidy(one.coldOut, 1)} degrees.`,
      draw,
      read: [
        ["Way", counter ? "counter flow" : "parallel flow"],
        ["Hot leaves", `${tidy(one.hotOut, 1)} °C`],
        ["Cold leaves", `${tidy(one.coldOut, 1)} °C`],
        ["Heat", `${tidy(one.total, 0)} W`],
        ["Effectiveness", `${tidy(100 * one.share, 0)}%`],
      ],
    };
  },
};

// ---- Thermal conductivity ---------------------------------------------------------

/** How much the temperature falls between two radii in a disc of 5 mm. */
const drop = (w: number, k: number, from: number, to: number) =>
  (w * Math.log(to / from)) / (2 * Math.PI * 0.005 * k);

const plate: Play = {
  knobs: [
    {
      id: "w",
      name: "Heater",
      unit: "W",
      from: 10,
      to: 50,
      step: 5,
      start: 30,
    },
    {
      id: "k",
      name: "Conductivity",
      unit: "W/mK",
      from: 60,
      to: 400,
      step: 5,
      start: 120,
    },
  ],
  goals: [
    {
      ask: "In a disc of an unknown metal, 30 W make a drop of 8 K from 20 mm to 80 mm. Find its conductivity.",
      hint: "Leave the heater at 30 W. A better conductor needs a smaller drop.",
      done: ({ w, k }) => w === 30 && near(drop(w, k, 20, 80), 8, 0.2),
    },
    {
      ask: "Take a metal that conducts half as well as brass, 60 W/mK, and get the drop that brass has with 30 W: 11 K.",
      hint: "Half the conductivity makes twice the drop. What does the heater have to do?",
      done: ({ w, k }) => k === 60 && near(drop(w, k, 20, 80), 11, 0.2),
    },
    {
      ask: "Take copper, 390 W/mK. How many watts does it need for a drop of about 5 K?",
      hint: "Set 390 first. Copper conducts more than three times as well as brass, so brass would need only about 14 W.",
      done: ({ w, k }) => near(k, 390, 1) && near(drop(w, k, 20, 80), 5, 0.2),
    },
  ],
  show: ({ w, k }) => {
    // The cooling water keeps the rim, at 88 mm, near 305 K.
    const t = (r: number) => 305 + drop(w, k, r, 88);
    const all: Graph = {
      at: [90, 50, 530, 290],
      x: [0, 90],
      y: [300, 346],
      xName: "r (mm)",
      yName: "T (K)",
      xMarks: [20, 40, 60],
      yMarks: [310, 320, 330],
      curves: [{ f: t, from: 18, to: 86, tone: "action" }],
    };
    const at = placeIn(all);
    return {
      label: `Temperature over radius for ${w} watts and a conductivity of ${k}. It falls by ${tidy(drop(w, k, 20, 80), 1)} kelvin from the first to the last thermometer.`,
      draw: [
        graph(all),
        [20, 30, 40, 50, 60, 70, 80].map((r) => dot(...at(r, t(r)))),
      ],
      read: [
        ["At 20 mm", `${tidy(t(20), 1)} K`],
        ["At 80 mm", `${tidy(t(80), 1)} K`],
        ["Drop", `${tidy(drop(w, k, 20, 80), 1)} K`],
      ],
    };
  },
};

export const plays: Record<string, Play> = {
  "lab-engine": crank,
  "lab-refrigeration": fridge,
  "lab-heat-exchanger": waters,
  "lab-thermal-conductivity": plate,
};
