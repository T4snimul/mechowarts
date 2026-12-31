import { tidy } from "@/data/lessons/eee-1288/parts-eee-me-lab";
import { arrow, dot, graph, line, path, placeIn, text } from "../draw";
import type { Draw, Graph } from "../draw";
import type { Play } from "../types";

const near = (a: number, b: number, room: number) =>
  Math.abs(a - b) <= room + 1e-9;

// ---- Ohm's law --------------------------------------------------------------

/** 1 kΩ and the second resistor in series, in V, kΩ and mA. */
const loop = (v: number, r: number) => {
  const i = v / (1 + r);
  return { i, power: i * i * r };
};

const ohm: Play = {
  knobs: [
    {
      id: "v",
      name: "Supply",
      unit: "V",
      from: 0,
      to: 20,
      step: 0.5,
      start: 10,
    },
    {
      id: "r",
      name: "Second resistor",
      unit: "kΩ",
      from: 0.5,
      to: 10,
      step: 0.1,
      start: 4.7,
    },
  ],
  goals: [
    {
      ask: "1 kΩ is always in the loop, in series with your resistor. Bring the ammeter to 4 mA.",
      hint: "$V = I \\times R_T$, and $R_T$ is 1 kΩ more than your resistor. For example 12 V and 3 kΩ together.",
      done: ({ v, r }) => near(loop(v, r).i, 4, 0.05),
    },
    {
      ask: "Stay at 10 V, and bring the current to 2 mA.",
      hint: "The whole resistance has to be $10/2 = 5$ kΩ. How much of it is your resistor?",
      done: ({ v, r }) => near(v, 10, 0.1) && near(loop(v, r).i, 2, 0.045),
    },
    {
      ask: "At 20 V, find the second resistor that gets hottest. How big is it?",
      hint: "Watch its power. Too small, and it has no voltage. Too big, and it has no current.",
      done: ({ v, r }) => near(v, 20, 0.1) && near(r, 1, 0.1),
    },
  ],
  show: ({ v, r }) => {
    const { i, power } = loop(v, r);
    const all: Graph = {
      at: [110, 50, 480, 290],
      x: [0, 21],
      y: [0, 14],
      xName: "V (V)",
      yName: "I (mA)",
      xMarks: [5, 10, 15],
      yMarks: [4, 8, 12],
    };
    const at = placeIn(all);
    const [x, y] = at(v, i);
    return {
      label: `Current against voltage for ${tidy(1 + r, 1)} kilo ohms. The point is at ${v} volts and ${tidy(i)} milliamperes.`,
      draw: [
        graph({ ...all, curves: [{ f: (u) => u / (1 + r), tone: "action" }] }),
        line(x, y, x, at(0, 0)[1], { dashed: true }),
        line(x, y, at(0, 0)[0], y, { dashed: true }),
        dot(x, y, { tone: "action" }),
      ],
      read: [
        ["Whole resistance", `${tidy(1 + r, 1)} kΩ`],
        ["Current", `${tidy(i)} mA`],
        ["Power of the second", `${tidy(power, 1)} mW`],
      ],
    };
  },
};

// ---- Current divider ----------------------------------------------------------

/** 1 kΩ in front, then 1, 4.7 and `r` kΩ in parallel. */
const split = (v: number, r: number) => {
  const parallel = 1 / (1 + 1 / 4.7 + 1 / r);
  const total = v / (1 + parallel);
  const across = total * parallel;
  return { total, all: [across, across / 4.7, across / r] };
};

const divider: Play = {
  knobs: [
    {
      id: "v",
      name: "Supply",
      unit: "V",
      from: 0,
      to: 20,
      step: 0.1,
      start: 8,
    },
    {
      id: "r",
      name: "Third branch",
      unit: "kΩ",
      from: 0.5,
      to: 15,
      step: 0.1,
      start: 10,
    },
  ],
  goals: [
    {
      ask: "The branches have 1 kΩ, 4.7 kΩ and your resistor. Let the second and the third carry the same current.",
      hint: "In parallel both have the same voltage. So when are their currents equal?",
      done: ({ v, r }) => v > 1 && near(r, 4.7, 0.05),
    },
    {
      ask: "Set the third branch to 10 kΩ, and bring the whole current to 10 mA.",
      hint: "Every current grows with the supply. The meter in front has to show 10.",
      done: ({ v, r }) => near(r, 10, 0.05) && near(split(v, r).total, 10, 0.1),
    },
    {
      ask: "Let the first branch carry 5 mA, and the third one 2.5 mA.",
      hint: "Half the current at the same voltage needs twice the resistance. Then turn the supply.",
      done: ({ v, r }) => {
        const { all } = split(v, r);
        return near(all[0], 5, 0.08) && near(all[2], 2.5, 0.13);
      },
    },
  ],
  show: ({ v, r }) => {
    const { total, all } = split(v, r);
    const long = (i: number) => i * 36;
    const bar = (row: number, from: number, i: number, tone?: "action"): Draw =>
      path(
        `M${90 + long(from)} ${40 + row * 92}h${Math.max(2, long(i))}v44h${-Math.max(2, long(i))}z`,
        { tone },
      );
    let from = 0;
    return {
      label: `Four bars. The whole current of ${tidy(total)} milliamperes is as long as the currents ${all.map((i) => tidy(i)).join(", ")} of the branches put end to end.`,
      draw: [
        bar(0, 0, total),
        text(66, 62, "I_T", { at: "end" }),
        all.map((i, n) => {
          const start = from;
          from += i;
          return [
            bar(n + 1, start, i, "action"),
            text(66, 62 + (n + 1) * 92, `I_${n + 1}`, {
              at: "end",
              tone: "action",
            }),
            line(
              90 + long(from),
              84 + n * 92,
              90 + long(from),
              40 + (n + 1) * 92,
              { dashed: true, tone: "soft" },
            ),
          ];
        }),
        line(90 + long(total), 84, 90 + long(total), 316, {
          dashed: true,
          tone: "soft",
        }),
      ],
      read: [
        ["Whole current", `${tidy(total)} mA`],
        ...all.map((i, n): [string, string] => [
          ["First", "Second", "Third"][n],
          `${tidy(i)} mA`,
        ]),
      ],
    };
  },
};

// ---- Superposition ------------------------------------------------------------

/** The bridge of the lab: what each supply alone sends through the load. */
const bridge = (v1: number, v2: number) => {
  const all = (10 * 4.7) / 14.7 + 1 + (10 * 3.3) / 13.3;
  return {
    one: (v1 * 4.7) / 14.7 / all,
    two: -(v2 * 3.3) / 13.3 / all,
  };
};

const signed = (value: number, digits: number) =>
  `${Math.round(value * 10 ** digits) < 0 ? "−" : ""}${Math.abs(value).toFixed(digits)}`;

const superposition: Play = {
  knobs: [
    {
      id: "v1",
      name: "Left supply",
      unit: "V",
      from: 0,
      to: 20,
      step: 0.1,
      start: 10,
    },
    {
      id: "v2",
      name: "Right supply",
      unit: "V",
      from: 0,
      to: 20,
      step: 0.1,
      start: 5,
    },
  ],
  goals: [
    {
      ask: "Both supplies are at 5 V or more. Make the load current zero.",
      hint: "The two arrows have to be equally long. The right side is weaker, so it needs more volts.",
      done: ({ v1, v2 }) => {
        const { one, two } = bridge(v1, v2);
        return v1 >= 5 && v2 >= 5 && Math.abs(one + two) < 0.003;
      },
    },
    {
      ask: "Turn the current of the load around: 0.2 mA to the left.",
      hint: "Left is minus. The right supply has to win.",
      done: ({ v1, v2 }) => {
        const { one, two } = bridge(v1, v2);
        return near(one + two, -0.2, 0.004);
      },
    },
    {
      ask: "Leave the left supply at 10 V. Let the right one take away half of what the left one sends.",
      hint: "Alone, 10 V send 0.479 mA. The other arrow has to be half as long.",
      done: ({ v1, v2 }) => {
        const { one, two } = bridge(v1, v2);
        return near(v1, 10, 0.01) && near(-two, one / 2, 0.008);
      },
    },
  ],
  show: ({ v1, v2 }) => {
    const { one, two } = bridge(v1, v2);
    const sum = one + two;
    const x = (i: number) => 340 + i * 300;
    const push = (y: number, from: number, to: number, tone?: "action") =>
      Math.abs(x(to) - x(from)) < 4
        ? dot(x(from), y, { tone })
        : arrow(x(from), y, x(to), y, { tone });
    return {
      label: `The left supply alone sends ${signed(one, 3)} milliamperes through the load, the right one ${signed(two, 3)}. Together it is ${signed(sum, 3)}. Plus is to the right.`,
      draw: [
        path("M340 30V390", { dashed: true, tone: "soft" }),
        text(20, 60, "left alone", { at: "start" }),
        push(100, 0, one),
        text(20, 180, "right alone", { at: "start" }),
        push(220, one, sum),
        path(`M${x(one)} 100V220`, { dashed: true, tone: "soft" }),
        text(20, 300, "both", { at: "start", tone: "action" }),
        push(340, 0, sum, "action"),
        path(`M${x(sum)} 220V340`, { dashed: true, tone: "soft" }),
      ],
      read: [
        ["Left alone", `${signed(one, 3)} mA`],
        ["Right alone", `${signed(two, 3)} mA`],
        ["Both", `${signed(sum, 3)} mA`],
      ],
    };
  },
};

// ---- Maximum power ------------------------------------------------------------

const taken = (v: number, rth: number, rl: number) =>
  (v / (rth + rl)) ** 2 * rl;

const matching: Play = {
  knobs: [
    {
      id: "rth",
      name: "Inner resistance",
      unit: "kΩ",
      from: 0.5,
      to: 6,
      step: 0.1,
      start: 4,
    },
    {
      id: "rl",
      name: "Load",
      unit: "kΩ",
      from: 0.2,
      to: 20,
      step: 0.1,
      start: 1,
    },
  ],
  goals: [
    {
      ask: "The source has 8 V. Leave its inner resistance at 4 kΩ, and find the load that takes the most power.",
      hint: "Go over the top of the hill and back. What is the load compared to 4 kΩ?",
      done: ({ rth, rl }) => near(rth, 4, 0.01) && near(rl, rth, 0.15),
    },
    {
      ask: "Now let at least 80% of the power reach the load, and still take 60% of the maximum.",
      hint: "For 80%, the load has to be four times as big as the inner resistance. Not much bigger, or the power gets too small.",
      done: ({ rth, rl }) =>
        rl / (rl + rth) >= 0.8 - 1e-9 &&
        taken(8, rth, rl) >= 0.6 * taken(8, rth, rth),
    },
    {
      ask: "The load is fixed at 1 kΩ. This time you may choose the inner resistance. Which one gives the load the most?",
      hint: "Don't match here. Every inner ohm only takes power away.",
      done: ({ rth, rl }) => near(rl, 1, 0.1) && near(rth, 0.5, 0.1),
    },
  ],
  show: ({ rth, rl }) => {
    const top = taken(8, rth, rth);
    const all: Graph = {
      at: [110, 60, 480, 280],
      x: [0, 20.5],
      y: [0, 118],
      xName: "R_L (kΩ)",
      yName: "P_L (%)",
      xMarks: [5, 10],
      yMarks: [50, 100],
    };
    const at = placeIn(all);
    const share = (100 * taken(8, rth, rl)) / top;
    const [x, y] = at(rl, share);
    return {
      label: `The power of the load in percent of its maximum. The load of ${tidy(rl, 1)} kilo ohms takes ${tidy(share, 0)} percent of it.`,
      draw: [
        graph({
          ...all,
          curves: [
            {
              f: (r) => (100 * taken(8, rth, r)) / top,
              from: 0,
              tone: "action",
            },
          ],
        }),
        line(x, y, x, at(0, 0)[1], { dashed: true }),
        dot(x, y, { tone: "action" }),
      ],
      read: [
        ["Power", `${tidy(taken(8, rth, rl))} mW`],
        ["Maximum for this source", `${tidy(top)} mW`],
        ["Reaches the load", `${tidy((100 * rl) / (rl + rth), 0)}%`],
      ],
    };
  },
};

export const plays: Record<string, Play> = {
  "lab-ohm-law": ohm,
  "lab-kcl": divider,
  "lab-superposition": superposition,
  "lab-max-power": matching,
};
