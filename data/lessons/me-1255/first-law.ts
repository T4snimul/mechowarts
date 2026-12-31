import {
  arrow,
  box,
  dot,
  graph,
  line,
  placeIn,
  text,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { frame } from "./parts-thermo-a";

const zeroth = [
  box(70, 150, 110, 100, ["A"], { part: "a" }),
  box(285, 150, 110, 100, ["B"], { part: "b" }),
  box(500, 150, 110, 100, ["C"], { part: "c" }),
  line(180, 200, 285, 200, { part: "contact" }),
  line(395, 200, 500, 200, { part: "contact" }),
  text(232, 118, "same T", { part: "contact" }),
  text(447, 118, "same T", { part: "contact" }),
];

const law = [
  arrow(70, 210, 226, 210, { part: "heat", tone: "action" }),
  arrow(454, 210, 610, 210, { part: "work", tone: "action" }),
  box(230, 150, 220, 120, ["system", "ΔU"], { part: "gas" }),
  text(140, 172, "Q", { part: "heat", tone: "action" }),
  text(535, 172, "W", { part: "work", tone: "action" }),
];

const pathPlot = {
  ...frame,
  x: [0, 10] as [number, number],
  y: [0, 10] as [number, number],
  xName: "V",
  yName: "p",
};
const place = placeIn(pathPlot);
const upperPeak = place(5, 4.5);
const lowerTrough = place(5, 2.6);

const paths = [
  graph({
    ...pathPlot,
    curves: [
      {
        f: (x) => 2 + 0.5 * (x - 2) + Math.sin((Math.PI * (x - 2)) / 6),
        from: 2,
        to: 8,
        part: "upper",
        tone: "action",
      },
      {
        f: (x) => 2 + 0.5 * (x - 2) - 0.9 * Math.sin((Math.PI * (x - 2)) / 6),
        from: 2,
        to: 8,
        part: "lower",
        dashed: true,
      },
    ],
  }),
  dot(...place(2, 2), { part: "ends" }),
  dot(...place(8, 5), { part: "ends" }),
  text(172, 288, "A", { part: "ends", at: "end" }),
  text(508, 190, "B", { part: "ends", at: "start" }),
  text(upperPeak[0], upperPeak[1] - 30, "C", { part: "upper" }),
  text(lowerTrough[0], lowerTrough[1] + 32, "D", { part: "lower" }),
];

const lesson: Lesson = {
  id: "first-law",
  course: "ME 1255",
  title: "Zeroth and first law of thermodynamics",
  topics: ["Laws of Thermodynamics"],
  asked:
    "Six of nine finals asked 3 or 4 marks on the zeroth law, the first law, its limits or PMM-1. The class tests of 2023 and 2024 asked 7 marks on the laws and the limits of the first law.",
  recap: "write",
  stages: {
    zeroth: {
      label:
        "Three bodies A, B and C in a row touching at the same temperature, showing thermal equilibrium through a third body.",
      draw: zeroth,
    },
    law: {
      label:
        "A closed system box with heat Q entering from the left, work W leaving to the right, and internal energy change inside.",
      draw: law,
    },
    paths: {
      label:
        "A pressure-volume graph with states A and B joined by a solid upper path through C and a dashed lower path through D.",
      draw: paths,
    },
    laws: {
      head: ["Law", "In short"],
      rows: [
        ["Zeroth", "Thermal equilibrium is transitive"],
        ["First", "Energy is conserved"],
        ["Second", "Heat has a direction"],
      ],
    },
    write: {
      steps: [
        "State the zeroth law and give the thermometer example",
        "State the first law in words, then $Q - W = \\Delta U$ with signs",
        "Apply it to a closed system or a cycle",
        "Explain PMM-1 and why the first law forbids it",
        "Give two limitations: direction and maximum efficiency",
      ],
    },
  },
  scenes: [
    {
      id: "zeroth",
      title: "The zeroth law",
      lines: [
        {
          say: "Put two bodies in contact and wait until nothing changes. They are then in thermal equilibrium, with the same temperature.",
          cue: "zeroth:a,b,c,contact",
        },
        {
          say: "The zeroth law says if A balances B, and B balances C, then A also balances C.",
          cue: "zeroth:a,b,c,contact",
          formula: "T_A = T_B = T_C",
        },
        {
          say: "That law lets a thermometer work. Its reading gives the temperature of anything it balances with.",
          cue: "zeroth:b,c,contact",
        },
        {
          say: "Temperature is an intensive property, and at equilibrium there is no net heat flow.",
          cue: "zeroth:a,c",
        },
      ],
      stop: {
        question:
          "Water, a metal spoon and a thermometer are in thermal equilibrium. The thermometer reads 40 °C. What is the spoon's temperature?",
        say: "Water, a metal spoon and a thermometer are in thermal equilibrium. The thermometer reads forty degrees Celsius. What is the temperature of the spoon?",
        choices: [
          "40 °C",
          "Lower than 40 °C, because metal conducts",
          "Higher than 40 °C",
          "It cannot be known from this data",
        ],
        answer: 0,
        because:
          "By the zeroth law, all bodies in thermal equilibrium with one another share the same temperature.",
      },
    },
    {
      id: "law",
      title: "The first law",
      lines: [
        {
          say: "The first law is energy conservation. Inside a closed system energy can change form, but it is not created or destroyed.",
          cue: "law:gas",
        },
        {
          say: "Write Q minus W equals delta U. Q is heat added, W is work done by the system, and U is internal energy.",
          cue: "law:heat,work",
          formula: "Q - W = \\Delta U",
        },
        {
          say: "If heat enters and no work leaves, internal energy rises. If work leaves and no heat enters, it falls.",
          cue: "law:heat,work,gas",
        },
        {
          say: "Heat lost by the system lowers its internal energy. Work done on the system raises it.",
          cue: "law:heat,work",
        },
      ],
      stop: {
        question:
          "A closed system receives 70 kJ of heat and does 25 kJ of work. What is the change in its internal energy?",
        say: "A closed system receives seventy kilojoules of heat and does twenty five kilojoules of work. What is the change in its internal energy?",
        choices: ["45 kJ", "95 kJ", "−45 kJ", "25 kJ"],
        answer: 0,
        because: "Using $\\Delta U = Q - W = 70 - 25 = 45$ kJ.",
      },
    },
    {
      id: "paths",
      title: "Path and point functions",
      lines: [
        {
          say: "Heat and work depend on the path, so they are not properties. Internal energy depends only on the end states, so it is a property.",
          cue: "paths:upper,lower",
        },
        {
          say: "Go from A to B by C, or by D. Heat and work differ, but heat minus work is the same, so internal energy is a property.",
          cue: "paths:upper,lower,ends",
          formula: "Q_C - W_C = Q_D - W_D",
        },
        {
          say: "For a cycle the change in internal energy is zero, so net heat equals net work.",
          cue: "paths:upper,lower",
          formula: "\\oint dQ = \\oint dW",
        },
      ],
      stop: {
        question:
          "Two paths join the same states A and B. Which quantity is the same on both paths?",
        choices: [
          "Change in internal energy",
          "Work done by the system",
          "Heat absorbed by the system",
          "Sum of heat and work",
        ],
        answer: 0,
        because:
          "Internal energy is a property and depends only on the end states. Heat and work depend on the path taken.",
      },
    },
    {
      id: "limits",
      title: "Limitations and PMM-1",
      lines: [
        {
          say: "The first law does not tell whether a process can happen. It gives no direction of change.",
          cue: "laws:2",
        },
        {
          say: "It also allows an engine to turn all heat into work, so it gives no maximum efficiency.",
          cue: "laws:3",
        },
        {
          say: "A machine that creates work from nothing is a perpetual motion machine of the first kind. The first law forbids it.",
          cue: "laws:2",
        },
        {
          say: "The second law is needed for direction and for the best possible efficiency.",
          cue: "laws:3",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "For the zeroth law, name three bodies, state the conclusion, and give the thermometer example.",
          cue: "write:1",
        },
        {
          say: "For the first law, state energy conservation in words, then write Q minus W equals delta U.",
          cue: "write:2",
          formula: "Q - W = \\Delta U",
        },
        {
          say: "Give the signs: heat added and work done by the gas are positive.",
          cue: "write:2",
        },
        {
          say: "Define P M M one as a machine doing work from nothing, and say the first law forbids it.",
          cue: "write:4",
        },
        {
          say: "End with limitations: it gives no direction of change and no maximum efficiency.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const qin = rand.of([90, 100, 120, 150]);
    const wout = rand.of([20, 30, 40, 50]);
    const lost = rand.of([40, 50, 60, 80]);
    const win = rand.of([10, 15, 20, 25]);
    const delta = qin - wout;
    const fall = lost - win;
    return [
      number(
        `A closed system receives ${qin} kJ of heat and does ${wout} kJ of work. What is the change in its internal energy?`,
        delta,
        "kJ",
        `$\\Delta U = Q - W = ${qin} - ${wout} = ${delta}$ kJ.`,
      ),
      number(
        `A rigid tank loses ${lost} kJ of heat while a paddle does ${win} kJ of work on the gas. By how many kJ does the internal energy fall?`,
        fall,
        "kJ",
        `Heat out and work in give $\\Delta U = -${lost} + ${win} = -${fall}$ kJ, so internal energy falls by ${fall} kJ.`,
      ),
      choice(
        rand,
        "Which sign convention is used in this course?",
        [
          "Heat added to the system and work done by the system are positive",
          "Heat added to the system and work done on the system are positive",
          "Heat lost by the system and work done by the system are positive",
          "Heat lost by the system and work done on the system are positive",
        ],
        "We take heat received by the system as positive and work done by the system as positive, so $Q - W = \\Delta U$.",
      ),
      choice(
        rand,
        "Why is a perpetual motion machine of the first kind impossible?",
        [
          "It would create energy, which the first law forbids",
          "It would need a cold reservoir to reject heat",
          "It would violate the zeroth law of thermodynamics",
          "It would always have friction in its moving parts",
        ],
        "PMM-1 delivers work with no energy input. That contradicts conservation of energy, which is the first law.",
      ),
      sort(
        rand,
        "Property or path function?",
        {
          Property: ["Internal energy", "Temperature", "Pressure"],
          "Path function": ["Heat", "Work", "Area under a p-V curve"],
        },
        "Properties depend only on the state. Heat and work depend on the path taken between states.",
      ),
      order(
        rand,
        "Apply the first law to a closed system: the signs, then the law, then the numbers. Put the steps in order.",
        [
          "Fix the sign convention: heat in positive, work out positive",
          "Write $Q - W = \\Delta U$ for the closed system",
          "Find the net heat and net work from the data",
          "Solve for the unknown energy and check its sign",
        ],
        "The sign convention decides the signs in $Q - W = \\Delta U$. Substitute carefully and then solve for the unknown.",
      ),
    ];
  },
  written: [
    (rand) => {
      const qin = rand.of([90, 120, 150]);
      const wout = rand.of([30, 45, 60]);
      const qout = rand.of([10, 15, 20]);
      const first = qin - wout;
      const total = first - qout;
      return {
        ask: `(a) State and explain the first law of thermodynamics for a closed system, and write two limitations of it. (b) What is PMM-1? (c) A closed system receives ${qin} kJ of heat and does ${wout} kJ of work. Find its change in internal energy. It is then cooled at constant volume, losing ${qout} kJ of heat. Find its total change in internal energy from the start.`,
        guide: [
          [
            1,
            "First law: energy is conserved; for a closed system $Q - W = \\Delta U$, with heat in positive and work out positive",
          ],
          [
            1,
            "Limitations: it gives no direction of change and no maximum efficiency; it allows all heat to become work",
          ],
          [
            1,
            "PMM-1 is a machine that produces work from nothing; it is impossible by the first law",
          ],
          [1, `First step: $\\Delta U_1 = ${qin} - ${wout} = ${first}$ kJ`],
          [
            1,
            `Cooling at constant volume: $W = 0$, so $\\Delta U_2 = -${qout}$ kJ`,
          ],
          [1, `Total change $= ${first} - ${qout} = ${total}$ kJ`],
        ],
        figure: {
          label:
            "A closed system box with heat Q entering from the left, work W leaving to the right, and internal energy change inside.",
          draw: law,
        },
      };
    },
    () => ({
      ask: "State the zeroth law of thermodynamics with a suitable example. Why is the first law not enough to decide whether a process can happen?",
      guide: [
        [
          1,
          "Zeroth law: if two bodies are each in thermal equilibrium with a third, they are in equilibrium with each other",
        ],
        [
          1,
          "Example: a thermometer reads the same temperature as a liquid and as the container, so the liquid and container share one temperature",
        ],
        [
          1,
          "The first law is energy accounting only; it does not say whether a process can happen in a given direction",
        ],
        [
          1,
          "It also allows an engine to convert all heat into work, so it cannot give the maximum efficiency",
        ],
      ],
    }),
  ],
  past: {
    test: [
      "ab78354c-3663-4b3c-8c02-696d6d1257f7",
      "f940b9bb-58ad-4d84-af4f-c0ef5cb9a28c",
    ],
    final: [
      "6cd18f85-4a50-41e4-932f-d556104131a3",
      "734ab937-c5b6-44c0-b6df-c6e36e0dfd95",
      "b1b83042-2c20-401c-8eab-071cb54861f5",
      "bfcd5e27-bbab-4723-ac7b-c06e8af3301c",
      "3e57975f-ab69-4b91-b6fe-9e467de41c53",
      "8a0b7ed1-ea39-492e-bdb0-0e5c4e6294cd",
    ],
  },
};
export default lesson;
