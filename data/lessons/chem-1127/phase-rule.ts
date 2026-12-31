import { dot, line, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";

/** A closed vessel, with the surface of a liquid when it has one. */
const closed = (x: number, part: string, level?: number): Draw => [
  path(`M${x - 85} 60H${x + 85}V290H${x - 85}z`, { part }),
  level ? line(x - 85, level, x + 85, level, { part }) : [],
];
const gas = (x: number, part: string, spots: [number, number][]) =>
  spots.map(([dx, y]) => dot(x + dx, y, { part, tone: "action" }));

const vessels: Draw = [
  closed(115, "ice"),
  path("M30 180H50M92 180H120M164 180H200", { part: "ice" }),
  gas(115, "ice vapour", [
    [-50, 90],
    [5, 110],
    [50, 85],
  ]),
  path("M50 175h42v36h-42zM120 174h44v38h-44z", { part: "ice solid" }),
  text(115, 328, "ice, water,", { part: "ice" }),
  text(115, 360, "vapour", { part: "ice" }),
  text(115, 400, "P = 3", { part: "ice", tone: "action" }),
  closed(340, "oil", 130),
  line(255, 200, 425, 200, { part: "oil" }),
  text(340, 165, "oil", { part: "oil" }),
  text(340, 245, "water", { part: "oil" }),
  text(340, 328, "oil, water,", { part: "oil" }),
  text(340, 360, "vapour", { part: "oil" }),
  text(340, 400, "P = 3", { part: "oil", tone: "action" }),
  gas(340, "oil", [
    [-45, 92],
    [15, 84],
    [52, 106],
  ]),
  closed(565, "air"),
  gas(565, "air", [
    [-55, 100],
    [0, 90],
    [50, 120],
    [-30, 160],
    [35, 185],
    [-60, 220],
    [5, 240],
    [55, 262],
    [-25, 272],
  ]),
  text(565, 328, "nitrogen,", { part: "air" }),
  text(565, 360, "oxygen", { part: "air" }),
  text(565, 400, "P = 1", { part: "air", tone: "action" }),
];

/** Limestone, lime and carbon dioxide in a closed vessel. */
const limestone: Draw = [
  path("M170 60H510V310H170z"),
  path("M200 310L250 230L320 310z", { part: "stone" }),
  text(256, 348, "CaCO_3", { part: "stone" }),
  path("M360 310L420 240L490 310z", { part: "lime" }),
  text(424, 348, "CaO", { part: "lime" }),
  gas(340, "gas", [
    [-130, 110],
    [-80, 170],
    [-40, 100],
    [30, 180],
    [95, 95],
    [130, 160],
  ]),
  text(340, 135, "CO_2", { part: "gas" }),
];

const lesson: Lesson = {
  id: "phase-rule",
  course: "Chem 1127",
  title: "Phase rule: phases, components and freedom",
  topics: ["Phase rule"],
  asked:
    "Two questions, both in the final of 2024: define phase and component with examples (3 marks), and the significance of the phase rule (2 marks). You also need it for the diagram of water.",
  recap: "write",
  stages: {
    vessels: {
      label:
        "Three closed vessels. The first holds ice, water and vapour, three phases. The second holds oil on water with vapour above, three phases. The third holds nitrogen and oxygen, one phase.",
      draw: vessels,
    },
    limestone: {
      label:
        "A closed vessel with a heap of calcium carbonate, a heap of calcium oxide, and carbon dioxide gas above them.",
      draw: limestone,
    },
    systems: {
      head: ["In a closed vessel", "$P$", "$C$", "$F$"],
      rows: [
        ["water vapour", "1", "1", "2"],
        ["water, vapour", "2", "1", "1"],
        ["ice, water, vapour", "3", "1", "0"],
        [
          "$\\mathrm{CaCO_3}$, $\\mathrm{CaO}$, $\\mathrm{CO_2}$",
          "3",
          "2",
          "1",
        ],
      ],
    },
    count: {
      points: [
        "Unknowns: $C - 1$ fractions in each of $P$ phases, plus $T$ and $p$",
        "$P(C - 1) + 2$",
        "Equations: each component is in balance between the phases",
        "$C(P - 1)$",
        "Difference: $F = C - P + 2$",
      ],
    },
    use: {
      points: [
        "Holds for physical and chemical equilibria",
        "Needs no knowledge of molecules or amounts",
        "Tells how many phases can exist together",
        "Different systems with the same $F$ behave alike",
        "Limit: only in equilibrium, and nothing about time",
      ],
    },
    write: {
      steps: [
        "Phase $P$: uniform, and separated by a surface",
        "Component $C$: smallest number of independent substances",
        "Freedom $F$: what you can change and keep all phases",
        "$F = C - P + 2$ in equilibrium",
        "Uses, and one limit",
      ],
    },
  },
  scenes: [
    {
      id: "phase",
      title: "Count the phases",
      lines: [
        {
          say: "A phase is a part that is the same all through, and has a surface where another part begins. You could separate it mechanically.",
          cue: "vessels",
        },
        {
          say: "Ice, water and vapour are three phases. Two pieces of ice still count as one.",
          cue: "vessels:ice,solid",
        },
        {
          say: "Oil and water do not mix, so they are two phases. With the vapour above them, it is three.",
          cue: "vessels:oil",
        },
        {
          say: "Gases always mix completely. So any mixture of gases is one phase, and so is a true solution.",
          cue: "vessels:air",
        },
      ],
    },
    {
      id: "component",
      title: "Count the components",
      lines: [
        {
          say: "Components are the smallest number of substances from which you can write the composition of every phase.",
          cue: "systems",
        },
        {
          say: "Ice, water and vapour are all the same substance. So there is one component.",
          cue: "systems:3",
        },
        {
          say: "Now heat limestone in a closed vessel. We see three substances and three phases.",
          cue: "limestone:stone,lime,gas",
          formula: "\\mathrm{CaCO_3 \\rightleftharpoons CaO + CO_2}",
        },
        {
          say: "But the reaction ties them together. If you know two of them, the third follows. So there are only two components.",
          cue: "limestone:lime,gas",
          formula: "C = 3 - 1 = 2",
        },
      ],
      stop: {
        question:
          "A closed flask holds sugar solution and the vapour above it. What are $P$ and $C$?",
        say: "A closed flask holds sugar solution and the vapour above it. How many phases, and how many components?",
        choices: [
          "$P = 3$, $C = 2$",
          "$P = 1$, $C = 2$",
          "$P = 2$, $C = 1$",
          "$P = 2$, $C = 2$",
        ],
        answer: 3,
        because:
          "The solution is one phase and the vapour another. Sugar and water are two substances, and no reaction ties them together.",
      },
    },
    {
      id: "rule",
      title: "What you are free to change",
      lines: [
        {
          say: "The degrees of freedom are the conditions, such as temperature, pressure and concentration, that you can change while all phases stay.",
          cue: "systems:1",
          formula: "",
        },
        {
          say: "Count the unknowns first. In every phase, all fractions but one are free. Temperature and pressure make two more.",
          cue: "count:2",
          formula: "P(C - 1) + 2",
        },
        {
          say: "Then count the equations. In equilibrium, every component is in balance between all phases.",
          cue: "count:4",
          formula: "C(P - 1)",
        },
        {
          say: "What is left is free. That is the phase rule of Gibbs.",
          cue: "count:5",
          formula: "F = C - P + 2",
        },
        {
          say: "Vapour alone has two freedoms. With water beside it, only one: choose the temperature, and the pressure follows. With ice too, none.",
          cue: "systems:3",
        },
        {
          say: "The limestone has one. At each temperature, there is one pressure of carbon dioxide.",
          cue: "systems:4",
          formula: "F = 2 - 3 + 2 = 1",
        },
      ],
      stop: {
        question:
          "How many phases of one pure substance can be in equilibrium at most?",
        choices: ["Two", "Three", "Four", "As many as you like"],
        answer: 1,
        because:
          "$F$ can't be negative. With $C = 1$ and $F = 0$, the rule gives $P = 3$. Only at one temperature and one pressure can all three exist.",
      },
    },
    {
      id: "use",
      title: "What it is good for",
      lines: [
        {
          say: "The rule needs no molecules and no amounts. A bucket of water and a drop obey the same rule.",
          cue: "use:2",
          formula: "",
        },
        {
          say: "It tells how many phases can live together. If you find more, the system is not in equilibrium.",
          cue: "use:4",
        },
        {
          say: "But it says nothing about how long equilibrium takes.",
          cue: "use:5",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define the phase with two examples: one with ice, one with gases.",
          cue: "write:1",
        },
        {
          say: "Define the component, and show with limestone why three substances can be two components.",
          cue: "write:2",
        },
        {
          say: "Define the freedom, and then state the rule for a system in equilibrium.",
          cue: "write:4",
        },
        {
          say: "Close with the uses and one limit.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [system, phases, reason] = rand.of([
      [
        "A closed flask holds water, petrol and the vapour above them.",
        3,
        "The two liquids don't mix, and the vapours are one gas",
      ],
      [
        "A cylinder holds nitrogen, hydrogen and ammonia, all as gases.",
        1,
        "Gases always mix completely",
      ],
      [
        "A closed flask holds a salt solution, five crystals of salt and the vapour.",
        3,
        "The solution, the solid salt and the vapour. The number of crystals does not matter",
      ],
      [
        "A cylinder is filled completely with water and three pieces of ice, without vapour.",
        2,
        "All pieces of ice are one phase",
      ],
    ] as const);
    const [other, components, because] = rand.of([
      [
        "Solid $\\mathrm{NH_4Cl}$ is heated in an empty closed vessel, and a part of it becomes $\\mathrm{NH_3}$ and $\\mathrm{HCl}$.",
        1,
        "The gas has the same composition as the solid, because both gases come from it in equal amounts. So one formula is enough",
      ],
      [
        "In a closed vessel, solid $\\mathrm{MgCO_3}$ is in equilibrium with $\\mathrm{MgO}$ and $\\mathrm{CO_2}$.",
        2,
        "Three substances, and one reaction that ties them together",
      ],
      [
        "Solid iodine is in equilibrium with its vapour.",
        1,
        "Both phases are the same substance",
      ],
      [
        "A solution of glucose in water is in equilibrium with ice.",
        2,
        "Glucose and water, and no reaction between them",
      ],
    ] as const);
    const c = rand.of([1, 2, 3]);
    const p = rand.of([1, 2, 3]);
    const most = rand.of([2, 3, 4]);
    return [
      number(
        `${system} How many phases are there?`,
        phases,
        "phases",
        `${reason}.`,
        1,
      ),
      number(
        `${other} How many components are there?`,
        components,
        "components",
        `${because}.`,
        1,
      ),
      number(
        `A system in equilibrium has ${c} component${c === 1 ? "" : "s"} and ${p} phase${p === 1 ? "" : "s"}. How many degrees of freedom has it?`,
        c - p + 2,
        "",
        `$F = C - P + 2 = ${c} - ${p} + 2 = ${c - p + 2}$.`,
        1,
      ),
      number(
        `How many phases can be in equilibrium at most in a system of ${most} components?`,
        most + 2,
        "phases",
        `The smallest $F$ is zero: $P = C + 2 = ${most} + 2 = ${most + 2}$.`,
        1,
      ),
      sort(
        rand,
        "One phase or more than one?",
        {
          "One phase": [
            "Sugar dissolved in water",
            "Clean dry air",
            "A mixture of ethanol and water",
          ],
          "More than one": ["Oil and water", "Ice in water"],
        },
        "Gases and true solutions are the same all through. A surface inside means a second phase.",
      ),
      choice(
        rand,
        "What does the phase rule not tell?",
        [
          "How fast the system reaches equilibrium",
          "How many phases can exist together",
          "How many conditions you may choose",
          "Whether a system with too many phases is in equilibrium",
        ],
        "The rule is about systems that are in equilibrium already. Time is not in it, and neither are the amounts.",
      ),
      choice(
        rand,
        "Liquid water and its vapour are in equilibrium in a closed vessel. What can you choose freely?",
        [
          "Either the temperature or the pressure",
          "Both the temperature and the pressure",
          "Neither the temperature nor the pressure",
          "Only the amount of vapour in moles",
        ],
        "$F = 1 - 2 + 2 = 1$. When you choose the temperature, the vapour pressure belongs to it.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Define phase, component and degree of freedom with one example each. State the phase rule, and find $F$ for limestone that is in equilibrium with lime and carbon dioxide.",
      guide: [
        [
          1,
          "Phase: uniform part with a surface around it. Ice, water and vapour are three",
        ],
        [
          1,
          "Component: smallest number of independent substances that describe every phase. For ice, water and vapour it is one",
        ],
        [
          1,
          "Degree of freedom: a condition that can change without losing a phase. Water with vapour has one",
        ],
        [1, "$F = C - P + 2$ for a system in equilibrium"],
        [
          1,
          "$C = 3 - 1 = 2$ and $P = 3$ (two solids and a gas), so $F = 2 - 3 + 2 = 1$",
        ],
      ],
      figure: {
        label:
          "Calcium carbonate, calcium oxide and carbon dioxide in a closed vessel.",
        draw: limestone,
      },
    }),
  ],
  past: {
    test: [],
    final: [
      "124babaa-05e7-42a8-a251-fc79e429bc1d",
      "1ef2dcfe-55f9-4af0-a126-a1996ff5b3fd",
    ],
  },
};
export default lesson;
