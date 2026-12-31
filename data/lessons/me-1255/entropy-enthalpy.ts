import {
  arrow,
  box,
  graph,
  line,
  path,
  placeIn,
  text,
  dot,
  type Draw,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { CP, run, type Points } from "./parts-me1255-b";
import { tidy } from "./parts-thermo-a";

/** Gas under a piston with a weight, warmed from below. */
const lift: Draw = [
  path("M240 70V330H440V70", { part: "gas" }),
  path("M244 170h192v26h-192z", { part: "piston" }),
  box(290, 118, 100, 52, "load", { part: "piston" }),
  text(340, 238, "gas", { part: "gas" }),
  line(236, 250, 180, 250, { part: "piston", dashed: true }),
  arrow(200, 246, 200, 188, { part: "piston", tone: "action" }),
  text(184, 218, "p\u0394V", { part: "piston", tone: "action", at: "end" }),
  [285, 340, 395].map((x) =>
    arrow(x, 400, x, 342, { part: "heat", tone: "action" }),
  ),
  text(250, 384, "Q", { part: "heat", tone: "action" }),
  text(340, 284, "\u0394U", { part: "gas" }),
];

/** Heat that falls from a hot body to a cold one. */
const fall: Draw = [
  box(40, 120, 200, 130, "600 K", { part: "hot" }),
  box(440, 120, 200, 130, "300 K", { part: "cold" }),
  arrow(244, 185, 434, 185, { part: "heat", tone: "action" }),
  text(340, 150, "600 kJ", { part: "heat", tone: "action" }),
  text(140, 292, "−1 kJ/K", { part: "hot" }),
  text(540, 292, "+2 kJ/K", { part: "cold" }),
  text(340, 360, "total: +1 kJ/K", { part: "sum", tone: "action" }),
];

const field = {
  at: [80, 50, 520, 300] as [number, number, number, number],
  x: [0, 10] as [number, number],
  y: [0, 10] as [number, number],
};
const at = placeIn(field);
const climb = (s: number) => 3.2 * Math.exp((s - 2) * 0.16);
const upTo: Points = Array.from({ length: 25 }, (_, i) =>
  at(2 + i / 4, climb(2 + i / 4)),
);
const area: Draw = [
  graph({ ...field, xName: "s", yName: "T" }),
  [3, 4, 5, 6, 7].map((s) =>
    line(...at(s, 0.15), ...at(s, climb(s) - 0.2), {
      part: "area",
      tone: "soft",
    }),
  ),
  line(...at(2, 0), ...at(2, climb(2)), { part: "area" }),
  line(...at(8, 0), ...at(8, climb(8)), { part: "area" }),
  run(upTo, { part: "way", tone: "action" }),
  dot(...at(2, climb(2))),
  dot(...at(8, climb(8))),
  text(at(2, 0)[0] - 4, at(2, climb(2))[1] - 26, "1"),
  text(at(8, 0)[0] + 20, at(8, climb(8))[1] - 8, "2"),
  text(...at(2.8, 7.4), "area = heat", { part: "area", at: "start" }),
];

/** Two ways between two states: one of them is reversible. */
const bow = (k: number, high: number): [number, number] => {
  const x = 2 + 5.6 * k;
  return at(x, 6.6 - 3.6 * k + high * Math.sin(Math.PI * k));
};
const way = (high: number): Points =>
  Array.from({ length: 33 }, (_, i) => bow(i / 32, high));
const loop: Draw = [
  graph({ ...field, xName: "V", yName: "p" }),
  run(way(2.2), { part: "real", dashed: true, tone: "action" }, 0.5),
  run(way(-1.8).toReversed(), { part: "back" }, 0.5),
  dot(...bow(0, 0)),
  dot(...bow(1, 0)),
  text(bow(0, 0)[0] - 20, bow(0, 0)[1] - 8, "1"),
  text(bow(1, 0)[0] + 20, bow(1, 0)[1] + 8, "2"),
  text(380, 80, "real", { part: "real", tone: "action" }),
  text(250, 300, "reversible", { part: "back" }),
];

const lesson: Lesson = {
  id: "entropy-enthalpy",
  course: "ME 1255",
  title: "Enthalpy, entropy and why entropy grows",
  topics: ["Entropy and Enthalpy"],
  asked:
    "Four finals asked for 3 to 6 marks: define entropy, state the Clausius inequality, and show that the entropy of the universe goes up.",
  recap: "write",
  stages: {
    lift: {
      label:
        "Gas in a cylinder under a piston with a load. Heat Q from below makes the gas hotter, delta U, and lifts the load, p delta V.",
      draw: lift,
    },
    fall: {
      label:
        "600 kilojoules flow from a body at 600 kelvin to a body at 300 kelvin. The hot one loses 1 kilojoule per kelvin of entropy, the cold one gains 2, so the total grows by 1.",
      draw: fall,
    },
    area: {
      label:
        "T-s diagram. A curve climbs from state 1 to state 2, and the area under it down to the axis is the heat.",
      draw: area,
    },
    loop: {
      label:
        "p-V diagram with two ways between the states 1 and 2: a real process, dashed, from 1 to 2, and a reversible one back from 2 to 1.",
      draw: loop,
    },
    uses: {
      points: [
        "It says which way a process can go",
        "It measures what is lost through friction, mixing and heat that falls",
        "It shows how much heat can't become work: $T_0\\,\\Delta S$",
        "With $s$ constant, an ideal turbine or compressor is easy to calculate",
      ],
    },
    write: {
      steps: [
        "$dS = \\dfrac{\\delta Q_{rev}}{T}$, in kJ/K. It is a property",
        "Clausius: $\\oint \\dfrac{\\delta Q}{T} \\le 0$ for every cycle",
        "Real process there, reversible one back: $\\Delta S > \\int \\dfrac{\\delta Q}{T}$",
        "The universe is isolated, so $\\delta Q = 0$ and $\\Delta S > 0$",
        "$\\Delta S = 0$ only if all is reversible",
      ],
    },
  },
  scenes: [
    {
      id: "enthalpy",
      title: "Enthalpy",
      lines: [
        {
          say: "Warm a gas under a piston that carries a load. The heat does two things: it makes the gas hotter, and it lifts the load.",
          cue: "lift",
          formula: "Q = \\Delta U + p\\,\\Delta V",
        },
        {
          say: "We put both in one quantity and call it enthalpy. It is internal energy plus pressure times volume.",
          cue: "lift:gas,piston",
          formula: "H = U + pV",
        },
        {
          say: "So at constant pressure, the heat is just the change of enthalpy. That is why boilers are calculated with it.",
          cue: "lift:heat",
          formula: "Q_p = \\Delta H = m\\,c_p\\,\\Delta T",
        },
      ],
    },
    {
      id: "entropy",
      title: "Entropy",
      lines: [
        {
          say: "Heat flows from a hot body to a cold one, and never back by itself. Energy does not explain this, because none is lost.",
          cue: "fall:hot,heat,cold",
          formula: "",
        },
        {
          say: "Entropy does. Its change is the reversible heat, divided by the kelvin temperature at which it flows.",
          cue: "fall:heat",
          formula: "dS = \\dfrac{\\delta Q_{rev}}{T}",
        },
        {
          say: "The hot body loses one kilojoule per kelvin. The cold body gets the same heat at half the temperature, so it gains two.",
          cue: "fall:hot,cold",
          formula: "-\\dfrac{600}{600} + \\dfrac{600}{300} = -1 + 2",
        },
        {
          say: "Together there is more entropy than before. The energy is still there, but less of it can do work.",
          cue: "fall:sum",
        },
        {
          say: "Entropy is a property, so we can draw it. On a T s diagram, the area below a reversible process is its heat.",
          cue: "area:way,area",
          formula: "Q_{rev} = \\int T\\,dS",
        },
      ],
      stop: {
        question:
          "1000 kJ flow from a body at 500 K to one at 400 K. How much does the total entropy change?",
        say: "One thousand kilojoules flow from a body at five hundred kelvin to one at four hundred kelvin. How much does the total entropy change?",
        choices: ["+0.5 kJ/K", "−0.5 kJ/K", "0", "+4.5 kJ/K"],
        answer: 0,
        because:
          "$-\\dfrac{1000}{500} + \\dfrac{1000}{400} = -2 + 2.5 = +0.5$ kJ/K.",
      },
    },
    {
      id: "clausius",
      title: "The Clausius inequality",
      lines: [
        {
          say: "Clausius looked at whole cycles. Add up heat over temperature all the way round.",
          cue: "loop",
          formula: "\\oint \\dfrac{\\delta Q}{T} \\le 0",
        },
        {
          say: "For a reversible cycle the sum is zero. For a real one it is negative. It is never positive.",
          cue: "loop",
        },
        {
          say: "Now go from one to two in a real way, and back in a reversible way. The whole cycle is then not reversible.",
          cue: "loop:real,back",
          formula:
            "\\int_1^2 \\dfrac{\\delta Q}{T} + \\int_2^1 \\dfrac{\\delta Q_{rev}}{T} < 0",
        },
        {
          say: "The way back is a change of entropy, S one minus S two. Bring it to the other side.",
          cue: "loop:back",
          formula: "S_2 - S_1 > \\int_1^2 \\dfrac{\\delta Q}{T}",
        },
      ],
    },
    {
      id: "universe",
      title: "The universe",
      lines: [
        {
          say: "Nothing lies outside the universe, so no heat can come in. For any isolated system, the right side is zero.",
          cue: "loop:real",
          formula: "\\delta Q = 0 \\;\\Rightarrow\\; \\Delta S > 0",
        },
        {
          say: "Every real process has some friction, or heat that falls. So the entropy of the universe goes up with every one.",
          cue: "fall:sum",
          formula: "\\Delta S_{universe} \\ge 0",
        },
        {
          say: "One body may lose entropy, such as water in a freezer. Then the surroundings gain more.",
          cue: "fall:hot,cold",
        },
        {
          say: "This is why entropy is useful.",
          cue: "uses",
          formula: "",
        },
      ],
      stop: {
        question: "Can the entropy of a cup of hot tea go down?",
        choices: [
          "No, entropy never goes down",
          "Only if somebody does work on it",
          "Yes, but the room then gains more",
          "Yes, and the total goes down as well",
        ],
        answer: 2,
        because:
          "The tea gives away heat, so its entropy falls. The room takes the same heat at a lower temperature, so it gains more than the tea loses.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define entropy with its formula and its unit, and say that it is a property.",
          cue: "write:1",
        },
        {
          say: "Then state the inequality of Clausius.",
          cue: "write:2",
        },
        {
          say: "Use it on a cycle of one real and one reversible process.",
          cue: "write:3",
        },
        {
          say: "Last, take the universe as an isolated system. No heat crosses its boundary, so its entropy can only grow.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [heat, hot, cold] = rand.of([
      [900, 600, 300],
      [1200, 800, 400],
      [600, 500, 300],
      [2400, 1200, 300],
      [1500, 750, 500],
    ]);
    const mass = rand.of([2, 3, 5]);
    const [t1, t2] = rand.of([
      [300, 450],
      [290, 580],
      [300, 750],
      [310, 465],
    ]);
    const du = rand.of([210, 240, 300]);
    const p = rand.of([200, 300, 400]);
    const dv = rand.of([0.2, 0.3, 0.4]);
    const [m, c, warm] = rand.of([
      [4, 0.45, 500],
      [6, 0.39, 450],
      [3, 0.9, 420],
      [5, 0.45, 600],
    ]);
    const lake = 300;
    const block = tidy(m * c * Math.log(lake / warm), 3);
    const water = tidy((m * c * (warm - lake)) / lake, 3);
    return [
      number(
        `${heat} kJ flow from a body at ${hot} K to a body at ${cold} K. How much does the total entropy grow, in kJ/K?`,
        heat / cold - heat / hot,
        "kJ/K",
        `$\\dfrac{${heat}}{${cold}} - \\dfrac{${heat}}{${hot}} = ${tidy(heat / cold, 2)} - ${tidy(heat / hot, 2)} = ${tidy(heat / cold - heat / hot, 2)}$ kJ/K.`,
      ),
      number(
        `${mass} kg of air are heated at constant pressure from ${t1} K to ${t2} K. How much does its entropy grow, in kJ/K? Take $c_p$ = 1.005 kJ/kg K.`,
        mass * CP * Math.log(t2 / t1),
        "kJ/K",
        `$T$ changes on the way, so integrate: $\\Delta S = m\\,c_p\\ln\\dfrac{T_2}{T_1} = ${mass} \\times 1.005 \\times \\ln\\dfrac{${t2}}{${t1}} = ${tidy(mass * CP * Math.log(t2 / t1), 3)}$ kJ/K.`,
      ),
      number(
        `A gas is heated at a constant pressure of ${p} kPa. Its internal energy grows by ${du} kJ, and its volume by ${dv} m³. How much does its enthalpy grow, in kJ?`,
        du + p * dv,
        "kJ",
        `$\\Delta H = \\Delta U + p\\,\\Delta V = ${du} + ${p} \\times ${dv} = ${tidy(du + p * dv)}$ kJ. This is also the heat.`,
      ),
      number(
        `A metal block of ${m} kg, with $c$ = ${c} kJ/kg K, falls into a big lake and cools from ${warm} K to 300 K. The lake stays at 300 K. How much entropy does the lake gain, in kJ/K?`,
        (m * c * (warm - lake)) / lake,
        "kJ/K",
        `The heat is $${m} \\times ${c} \\times ${warm - lake} = ${tidy(m * c * (warm - lake))}$ kJ, taken in at 300 K: ${water} kJ/K. The block itself changes by $mc\\ln(300/${warm}) = ${block}$ kJ/K, so together they gain.`,
      ),
      sort(
        rand,
        "What does the cyclic sum of $\\delta Q/T$ tell about each cycle?",
        {
          Reversible: ["It is 0 kJ/K"],
          Real: ["It is −0.3 kJ/K", "It is −2 kJ/K"],
          Impossible: ["It is +0.3 kJ/K", "It is +1 kJ/K"],
        },
        "Clausius: the sum is zero for a reversible cycle, negative for a real one, and never positive.",
      ),
      order(
        rand,
        "Show that the entropy of the universe grows. Put the steps in order.",
        [
          "Clausius: the cyclic sum of $\\delta Q/T$ is never positive",
          "Use it on a cycle of a real process and a reversible way back",
          "So $S_2 - S_1 > \\int \\delta Q/T$ for the real process",
          "For the universe, the right side of this is zero",
          "So its entropy goes up with every real process",
        ],
        "The inequality comes first. The last two steps use the result on the universe, where no heat crosses the boundary.",
      ),
      choice(
        rand,
        "Water freezes in a freezer, and its entropy goes down. Why does this not break the second law?",
        [
          "The kitchen around it gains more entropy than the water loses",
          "The second law does not hold for water",
          "Freezing is a reversible process",
          "The freezer makes energy that replaces the entropy",
        ],
        "The law is about an isolated system: water, freezer and kitchen together. Their total goes up.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Define entropy. State the Clausius inequality, and use it to show that the entropy of the universe goes on increasing. Name two uses of entropy.",
      guide: [
        [
          1,
          "$dS = \\delta Q_{rev}/T$ in kJ/K. A property that measures the energy that can't do work, or disorder",
        ],
        [
          1,
          "$\\oint \\delta Q/T \\le 0$: zero for a reversible cycle, negative for an irreversible one",
        ],
        [
          2,
          "Cycle of an irreversible process 1-2 and a reversible one 2-1: $\\int_1^2 \\delta Q/T + (S_1 - S_2) < 0$, so $S_2 - S_1 > \\int_1^2 \\delta Q/T$",
        ],
        [
          1,
          "The universe is isolated, so $\\delta Q = 0$ and $\\Delta S > 0$. It would be 0 only if every process were reversible",
        ],
        [
          1,
          "Two uses, such as: the direction of a process, the loss through irreversibility, or calculating ideal turbines",
        ],
      ],
      figure: {
        label:
          "Two ways between the states 1 and 2 on a p-V diagram: a real one there, dashed, and a reversible one back.",
        draw: loop,
      },
    }),
    (rand) => {
      const [m, c, warm] = rand.of([
        [8, 0.45, 550],
        [10, 0.39, 500],
        [5, 0.9, 450],
      ]);
      const heat = tidy(m * c * (warm - 295));
      const block = tidy(m * c * Math.log(295 / warm), 3);
      const lake = tidy(heat / 295, 3);
      return {
        ask: `A hot metal block of ${m} kg, with $c$ = ${c} kJ/kg K, is thrown into a large lake. It cools from ${warm} K to the 295 K of the lake, whose temperature does not change. Find the change of entropy of the block, of the lake, and of both together. What does the result show?`,
        guide: [
          [
            1,
            `Block: $mc\\ln\\dfrac{T_2}{T_1} = ${m} \\times ${c} \\times \\ln\\dfrac{295}{${warm}} = ${block}$ kJ/K`,
          ],
          [
            1,
            `Heat: $${m} \\times ${c} \\times ${warm - 295} = ${heat}$ kJ, so the lake gains $${heat}/295 = ${lake}$ kJ/K`,
          ],
          [
            1,
            `Together: $${lake} - ${Math.abs(block)} = ${tidy(lake + block, 3)}$ kJ/K`,
          ],
          [
            1,
            "It is positive, so the process is irreversible, and the entropy of the universe has grown",
          ],
        ],
      };
    },
  ],
  past: {
    test: [],
    final: [
      "38a045ba-056c-4043-94eb-67e5ac0c88a8",
      "8b027c0f-8fc9-4dcd-b7eb-2aa97477a964",
      "aaedb5b2-b6a8-4254-a16b-8d60e61b882c",
    ],
  },
};
export default lesson;
