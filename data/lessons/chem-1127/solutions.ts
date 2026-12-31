import {
  arrow,
  dot,
  graph,
  line,
  path,
  placeIn,
  text,
  type Draw,
  type Graph,
} from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { oxygenIn, tidy } from "./parts-chem1127-b";

const mixed = (x: number, part: string, big: boolean): Draw => [
  path(`M${x - 80} 70V300H${x + 80}V70`, { part }),
  line(x - 80, 110, x + 80, 110, { part }),
  (big
    ? [
        [-50, 282],
        [-30, 288],
        [-8, 282],
        [14, 288],
        [36, 282],
        [56, 288],
        [-20, 270],
        [24, 270],
        [2, 262],
      ]
    : [
        [-55, 140],
        [-10, 150],
        [40, 135],
        [-40, 195],
        [10, 205],
        [58, 190],
        [-58, 255],
        [-14, 262],
        [38, 250],
      ]
  ).map(([dx, y]) => dot(x + dx, y, { part, tone: "action" })),
];
const beakers: Draw = [
  mixed(180, "true", false),
  text(180, 340, "solution", { part: "true" }),
  text(180, 382, "same everywhere", { part: "true" }),
  mixed(500, "not", true),
  text(500, 340, "suspension", { part: "not" }),
  text(500, 382, "settles", { part: "not" }),
];

/** Gas above water, at a low and at a high pressure. */
const vessel = (x: number, part: string, lid: number, many: number): Draw => [
  path(`M${x - 85} 30V330H${x + 85}V30`, { part }),
  path(`M${x - 85} ${lid}H${x + 85}`, { part }),
  arrow(x, lid - 58, x, lid - 6, { part, tone: "action" }),
  path(`M${x - 85} 210q14 -8 28 0t28 0t29 0t28 0t28 0t29 0`, {
    part: part + " water",
  }),
  [
    [-55, 190],
    [10, 178],
    [55, 192],
    [-20, 160],
    [38, 152],
    [-60, 146],
  ].map(([dx, y]) => dot(x + dx, y, { part })),
  [
    [-40, 250],
    [35, 290],
    [50, 240],
    [-58, 300],
    [0, 270],
    [-15, 308],
  ]
    .slice(0, many)
    .map(([dx, y]) => dot(x + dx, y, { part, tone: "action" })),
];
const henry: Draw = [
  vessel(180, "low", 84, 2),
  text(180, 372, "low p, little gas", { part: "low" }),
  vessel(500, "high", 134, 6),
  text(500, 372, "high p, more gas", { part: "high" }),
];

const curve: Graph = {
  at: [90, 40, 530, 300],
  x: [0, 42],
  y: [0, 16],
  xName: "°C",
  yName: "mg oxygen per litre",
  xMarks: [10, 20, 30],
  yMarks: [5, 10, 15],
  curves: [{ f: oxygenIn, to: 40, part: "curve", tone: "action" }],
};
const at = placeIn(curve);
const warm: Draw = [
  graph(curve),
  [
    [10, "cold"],
    [30, "warm"],
  ].map(([t, name]) => {
    const [x, y] = at(Number(t), oxygenIn(Number(t)));
    return [
      dot(x, y, { part: String(name), tone: "action" }),
      text(x + 16, y - 26, `${tidy(oxygenIn(Number(t)), 1)}`, {
        part: String(name),
        at: "start",
      }),
    ];
  }),
];

const lesson: Lesson = {
  id: "solutions",
  course: "Chem 1127",
  title: "Solutions: concentration units and Henry's law",
  topics: ["Different types of solutions and their compositions."],
  asked:
    "Seven questions in the finals of 2022, 2023 and 2024, for 2 to 4 marks: four of them on gases in water, the others on units, molarity against normality, and what a true solution is.",
  recap: "write",
  stages: {
    beakers: {
      label:
        "Left: a true solution, with particles spread evenly. Right: a suspension, whose particles have settled at the bottom.",
      draw: beakers,
    },
    true: {
      points: [
        "One phase: the same everywhere, and clear",
        "Particles below about 1 nm, which nobody can see",
        "They pass through filter paper and never settle",
        "The composition can change, up to saturation",
      ],
    },
    units: {
      head: ["Unit", "What it counts"],
      rows: [
        ["Molarity", "moles in 1 L solution"],
        ["Molality", "moles in 1 kg solvent"],
        ["Normality", "equivalents in 1 L"],
        ["Mole fraction", "part of all moles"],
        ["ppm", "parts in a million"],
      ],
    },
    henry: {
      label:
        "Two closed vessels with gas over water. At low pressure only a few gas particles are in the water. At high pressure the gas is dense, and more particles dissolve.",
      draw: henry,
    },
    limits: {
      points: [
        "Pressure not too high, temperature not too low",
        "The gas dissolves only a little",
        "It does not react with the solvent: no $\\mathrm{NH_3}$ or $\\mathrm{HCl}$ in water",
        "It stays the same molecule in the liquid",
      ],
    },
    warm: {
      label:
        "Oxygen dissolved in water under air, against temperature. The curve falls from 14.6 milligrams per litre at 0 degrees to 11.3 at 10 degrees and 7.6 at 30 degrees.",
      draw: warm,
    },
    write: {
      steps: [
        "Solution: one phase, solute in solvent",
        "Unit: moles of what, per how much of what",
        "$N = nM$, with $n$ from $\\mathrm{H^+}$, $\\mathrm{OH^-}$ or electrons",
        "Henry: $C = kp$ at constant temperature, and its limits",
        "Warmer water holds less gas: dissolving gives out heat",
      ],
    },
  },
  scenes: [
    {
      id: "kinds",
      title: "What a solution is",
      lines: [
        {
          say: "Stir sugar into water, and it disappears. The solute is spread in the solvent as single molecules. That is a true solution.",
          cue: "beakers:true",
        },
        {
          say: "Fine sand is different. You can see it, filter it, and wait until it settles.",
          cue: "beakers:not",
        },
        {
          say: "These are the marks of a true solution. An exam asks for them.",
          cue: "true",
        },
        {
          say: "Both parts can be solid, liquid or gas. Brass is a solid solution, air is a gas, and soda water is a gas in a liquid.",
          cue: "beakers:true",
        },
      ],
    },
    {
      id: "units",
      title: "How much is in it",
      lines: [
        {
          say: "Molarity counts the moles of solute in one litre of solution.",
          cue: "units:1",
          formula: "M = \\dfrac{\\text{moles}}{\\text{litres of solution}}",
        },
        {
          say: "Molality counts them for one kilogram of solvent. Mass does not change with temperature, and volume does. So molality stays the same when it gets warm.",
          cue: "units:2",
          formula: "m = \\dfrac{\\text{moles}}{\\text{kg of solvent}}",
        },
        {
          say: "Normality counts equivalents. One mole of sulphuric acid gives two moles of hydrogen ions, so it counts as two equivalents.",
          cue: "units:3",
          formula: "\\text{equivalent mass} = \\dfrac{\\text{molar mass}}{n}",
        },
        {
          say: "So the same grams are n times as many equivalents as moles. That is the whole relation.",
          text: "So the same grams are $n$ times as many equivalents as moles. That is the whole relation.",
          cue: "units:3",
          formula: "N = n \\times M",
        },
        {
          say: "For traces we use parts per million. In water, one milligram in a litre is about one part per million.",
          cue: "units:5",
          formula:
            "\\text{ppm} = \\dfrac{\\text{mass of solute}}{\\text{mass of solution}} \\times 10^6",
        },
      ],
      stop: {
        question:
          "4.9 g of $\\mathrm{H_2SO_4}$ (98 g/mol) are in 250 mL of solution. What is its normality?",
        say: "Four point nine grams of sulphuric acid are in a quarter of a litre of solution. What is its normality? A mole has ninety-eight grams.",
        choices: ["0.2 N", "0.1 N", "0.4 N", "0.05 N"],
        answer: 2,
        because:
          "$4.9/98 = 0.05$ mol in 0.25 L is 0.2 M. Two $\\mathrm{H^+}$ for each molecule: $2 \\times 0.2 = 0.4$ N.",
      },
    },
    {
      id: "henry",
      title: "Gas in a liquid",
      lines: [
        {
          say: "Now a gas over a liquid. Some molecules dive in, and others escape. After a while, both happen equally often.",
          cue: "henry:low",
          formula: "",
        },
        {
          say: "Press on the gas. Now more molecules hit the surface, so more of them dissolve.",
          cue: "henry:high",
        },
        {
          say: "Henry's law says it exactly. At constant temperature, the dissolved gas is proportional to its pressure over the liquid.",
          cue: "henry:low,high",
          formula: "C = k\\,p",
        },
        {
          say: "A bottle of soda is closed under high pressure. Open it, the pressure falls, and the gas has to come out.",
          cue: "henry:high,low",
          formula: "\\dfrac{C_2}{C_1} = \\dfrac{p_2}{p_1}",
        },
        {
          say: "The law has limits. Ammonia reacts with water, so far more of it dissolves than Henry says.",
          cue: "limits",
          formula: "",
        },
      ],
      stop: {
        question:
          "The pressure of a gas over water becomes three times as high, at the same temperature. How much gas is dissolved now?",
        choices: [
          "Three times as much",
          "A third as much",
          "Nine times as much",
          "The same amount",
        ],
        answer: 0,
        because:
          "$C = kp$ is a straight line through zero. Only a change of temperature would change $k$.",
      },
    },
    {
      id: "warm",
      title: "Why fish like cold water",
      lines: [
        {
          say: "Warm the water, and it holds less gas. The molecules move faster and escape more easily.",
          cue: "warm:curve",
        },
        {
          say: "You can also argue with energy. Dissolving a gas gives out heat. So heating drives it back, by Le Chatelier's principle.",
          cue: "warm:curve",
          formula:
            "\\text{gas} + \\text{liquid} \\rightleftharpoons \\text{solution} + \\text{heat}",
        },
        {
          say: "At ten degrees a litre holds more than eleven milligrams of oxygen. At thirty degrees it is only about seven and a half. So fish breathe better in cold water.",
          cue: "warm:cold,warm",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define the solution, and list its marks.",
          cue: "write:1",
          formula: "",
        },
        {
          say: "For every unit, say what is divided by what. Volume of solution, or mass of solvent.",
          cue: "write:2",
        },
        {
          say: "Derive normality from the equivalent mass.",
          cue: "write:3",
        },
        {
          say: "State Henry's law with its condition, constant temperature, and give the limits.",
          cue: "write:4",
        },
        {
          say: "And explain the temperature with escaping molecules and with heat.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [salt, molar] = rand.of([
      ["NaOH", 40],
      ["NaCl", 58.5],
      ["KCl", 74.5],
    ] as const);
    const moles = rand.of([0.1, 0.2, 0.3]);
    const volume = rand.of([250, 400, 500]);
    const [acid, count, why] = rand.of([
      ["H_2SO_4", 2, "two $\\mathrm{H^+}$"],
      ["H_3PO_4", 3, "three $\\mathrm{H^+}$ when it reacts fully"],
      ["Ba(OH)_2", 2, "two $\\mathrm{OH^-}$"],
      ["H_2C_2O_4", 2, "two $\\mathrm{H^+}$"],
    ] as const);
    const strength = rand.of([0.05, 0.1, 0.15]);
    const sugar = rand.of([18, 27, 45]);
    const water = rand.of([200, 250, 500]);
    const lead = rand.of([3, 6, 9]);
    const kilos = rand.of([2, 5]);
    const before = rand.of([0.8, 1.2, 1.5]);
    const press = rand.of([2.5, 4, 5]);
    return [
      number(
        `${tidy(moles * molar)} g of $\\mathrm{${salt}}$ (${molar} g/mol) are dissolved to ${volume} mL of solution. What is the molarity?`,
        (moles * 1000) / volume,
        "mol/L",
        `${tidy(moles * molar)}/${molar} = ${moles} mol in ${volume / 1000} L make ${tidy((moles * 1000) / volume, 3)} mol/L.`,
      ),
      number(
        `A solution of $\\mathrm{${acid}}$ is ${strength} M. What is its normality in a complete reaction with acid or base?`,
        tidy(count * strength),
        "N",
        `Each formula unit gives ${why}, so $N = ${count} \\times ${strength} = ${tidy(count * strength)}$.`,
      ),
      number(
        `${sugar} g of glucose (180 g/mol) are dissolved in ${water} g of water. What is the molality?`,
        tidy((sugar / 180 / water) * 1000, 3),
        "mol/kg",
        `${sugar}/180 = ${tidy(sugar / 180, 3)} mol for ${water / 1000} kg of solvent: ${tidy((sugar / 180 / water) * 1000, 3)} mol/kg.`,
      ),
      number(
        `${kilos} kg of water contain ${lead} mg of lead. How many ppm by mass is that?`,
        lead / kilos,
        "ppm",
        `${kilos} kg are ${kilos} million mg. So ${lead} mg in ${kilos} million mg are ${tidy(lead / kilos)} ppm.`,
      ),
      number(
        `At 1 atm of a gas, ${before} g of it dissolve in a litre of water. How many grams dissolve at ${press} atm and the same temperature? Henry's law holds.`,
        tidy(before * press),
        "g",
        `$C$ is proportional to $p$: $${before} \\times ${press} = ${tidy(before * press)}$ g.`,
      ),
      sort(
        rand,
        "Does the value change when the same solution gets warmer?",
        {
          "It changes": ["Molarity", "Normality"],
          "It stays": ["Molality", "Mole fraction", "ppm by mass"],
        },
        "Molarity and normality are per litre, and a warm liquid needs more volume. Masses and moles stay the same.",
      ),
      choice(
        rand,
        "Which gas does not follow Henry's law in water?",
        [
          "Ammonia, because it reacts with water",
          "Nitrogen, because it hardly dissolves",
          "Oxygen, because fish use it",
          "Helium, because its atoms are too small",
        ],
        "The law needs a gas that dissolves a little and stays as it is. Ammonia forms $\\mathrm{NH_4^+}$ and $\\mathrm{OH^-}$, so more of it goes into the water.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "State and explain Henry's law. What are its limitations? Why does a bottle of soda water give off bubbles when it is opened, and more of them when it is warm?",
      guide: [
        [
          1,
          "At constant temperature, the amount of dissolved gas is proportional to its partial pressure over the liquid, $C = kp$",
        ],
        [
          1,
          "At a higher pressure more molecules hit the surface, until as many leave as enter",
        ],
        [
          1,
          "Limits: moderate pressure, small solubility, no reaction with the solvent, no change of the molecule",
        ],
        [
          1,
          "Opening lowers the pressure of $\\mathrm{CO_2}$, so $C$ has to fall. Heat makes $k$ smaller, because dissolving gives out heat",
        ],
      ],
      figure: {
        label: "Gas over water at a low and at a high pressure.",
        draw: henry,
      },
    }),
    (rand) => {
      const grams = rand.of([4.5, 9, 13.5]);
      const litres = rand.of([0.5, 2]);
      const m = grams / 90 / litres;
      return {
        ask: `Derive the relation between normality and molarity. A solution holds ${grams} g of oxalic acid, $\\mathrm{H_2C_2O_4}$ (90 g/mol), in ${litres} L. Find both.`,
        guide: [
          [
            1,
            "$M = \\frac{w}{\\text{molar mass} \\times V}$ and $N = \\frac{w}{\\text{equivalent mass} \\times V}$",
          ],
          [1, "Equivalent mass is molar mass divided by $n$, so $N = nM$"],
          [
            1,
            `$M = \\frac{${grams}}{90 \\times ${litres}} = ${tidy(m, 3)}$ mol/L. With two $\\mathrm{H^+}$: $N = 2 \\times ${tidy(m, 3)} = ${tidy(2 * m, 3)}$`,
          ],
        ],
      };
    },
  ],
  past: {
    test: [],
    final: [
      "1b075b53-9d13-4a46-b928-05e7fe127115",
      "6e0707da-6ced-48c8-82d7-a776cf5259b2",
      "1fe2f4f0-ac9e-4c3c-aeb0-9b8c4dd2267e",
      "3c1c6ef7-8e05-4606-a513-ae41aee0e1f0",
      "31249300-f0df-4b4b-812d-2376813488f6",
      "822d8e68-d79a-44ec-af1b-4af41ac94382",
    ],
  },
};
export default lesson;
