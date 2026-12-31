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
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { tidy } from "./parts-chem1127-b";

/** Solvent molecules leave a surface, which is partly blocked on the right. */
const beaker = (x: number, part: string, blocked: number[]): Draw => [
  path(`M${x - 110} 60V320H${x + 110}V60`, { part }),
  line(x - 110, 180, x + 110, 180, { part }),
  [0, 1, 2, 3, 4, 5].map((i) =>
    blocked.includes(i)
      ? path(`M${x - 98 + i * 34} 186h22v22h-22z`, { part, fill: true })
      : [
          dot(x - 87 + i * 34, 197, { part, tone: "action" }),
          arrow(x - 87 + i * 34, 170, x - 87 + i * 34, 122, {
            part,
            tone: "action",
          }),
        ],
  ),
  [
    [-70, 250],
    [-20, 280],
    [30, 245],
    [80, 285],
  ].map(([dx, y], i) =>
    blocked.length && i % 2
      ? path(`M${x + dx - 11} ${y - 11}h22v22h-22z`, { part, fill: true })
      : dot(x + dx, y, { part, tone: "action" }),
  ),
];
const surface: Draw = [
  beaker(170, "pure", []),
  text(170, 360, "pure: p", { part: "pure" }),
  beaker(500, "mixed", [1, 4]),
  text(500, 360, "solution: p_s < p", { part: "mixed" }),
];

const plot: Graph = {
  at: [100, 40, 470, 300],
  x: [0, 1],
  y: [0, 34],
  yMarks: [18, 30],
};
const at = placeIn(plot);
/** Two liquids that both evaporate: 30 kPa and 18 kPa. */
const partial: Draw = [
  graph({
    ...plot,
    curves: [
      { f: (x) => 30 * x, part: "a", tone: "action" },
      { f: (x) => 18 * (1 - x), part: "b" },
      { f: (x) => 18 + 12 * x, part: "total", dashed: true },
    ],
  }),
  line(570, 340, 570, 40),
  text(...at(0.82, 19.5), "p_A", { part: "a", tone: "action", at: "start" }),
  text(...at(0.14, 11.5), "p_B", { part: "b" }),
  text(...at(0.42, 27.5), "total", { part: "total" }),
  text(100, 374, "only B", { part: "b" }),
  text(570, 374, "only A", { part: "a" }),
  text(335, 392, "x_A", { part: "a b total" }),
  text(46, 6, "kPa", { small: true }),
];

/** The curves of the solvent, its solution and its solid. */
const boiling: Draw = [
  arrow(74, 372, 660, 372),
  arrow(74, 372, 74, 20),
  text(92, 16, "p", { at: "start" }),
  text(656, 400, "T", {}),
  path("M170 300Q390 260 560 60", { part: "solvent" }),
  path("M125 338Q400 300 614 71", { part: "solution", tone: "action" }),
  path("M92 366L170 300", { part: "solid" }),
  text(330, 196, "solvent", { part: "solvent" }),
  text(440, 312, "solution", { part: "solution", tone: "action" }),
  line(80, 90, 640, 90, { part: "air", dashed: true }),
  text(34, 90, "1 atm", { part: "air", small: true }),
  dot(532, 90, { part: "rise" }),
  dot(596, 90, { part: "rise", tone: "action" }),
  path("M532 90V372M596 90V372", { part: "rise", dashed: true, tone: "soft" }),
  text(564, 400, "ΔT_b", { part: "rise", tone: "action" }),
  dot(170, 300, { part: "fall" }),
  dot(125, 338, { part: "fall", tone: "action" }),
  path("M170 300V372M125 338V372", {
    part: "fall",
    dashed: true,
    tone: "soft",
  }),
  text(150, 400, "ΔT_f", { part: "fall", tone: "action" }),
];

/** A tube with a membrane at the bottom. */
const osmosis: Draw = [
  path("M90 60V340H590V60M250 60V240H430V60"),
  line(340, 240, 340, 340, { part: "membrane", dashed: true }),
  text(340, 384, "membrane", { part: "membrane" }),
  line(90, 180, 250, 180, { part: "solvent" }),
  text(170, 215, "water", { part: "solvent" }),
  line(430, 100, 590, 100, { part: "solution" }),
  text(510, 135, "solution", { part: "solution" }),
  [
    [470, 195],
    [540, 225],
    [460, 290],
    [550, 300],
    [390, 312],
  ].map(([x, y]) =>
    path(`M${x - 9} ${y - 9}h18v18h-18z`, { part: "solution", fill: true }),
  ),
  arrow(270, 290, 326, 290, { part: "flow", tone: "action" }),
  arrow(354, 268, 400, 268, { part: "flow", tone: "action" }),
  arrow(640, 180, 640, 106, { part: "height", tone: "action" }),
  line(604, 180, 664, 180, { part: "height", dashed: true, tone: "soft" }),
  text(640, 212, "π", { part: "height", tone: "action" }),
];

const lesson: Lesson = {
  id: "dilute-solutions",
  course: "Chem 1127",
  title: "Dilute solutions: Raoult's law and colligative properties",
  topics: ["Properties of dilute solutions."],
  asked:
    "In all five finals of the bank, with ten questions: mostly 2 to 5 marks for Raoult's law, the boiling point and osmosis, and in 2021 a whole question of 10 marks on two volatile liquids.",
  recap: "write",
  stages: {
    surface: {
      label:
        "Left: a pure solvent, whose molecules leave from the whole surface. Right: a solution, where solute particles take a part of the surface, so fewer molecules leave.",
      draw: surface,
    },
    four: {
      head: ["Property", "Formula"],
      rows: [
        ["Vapour pressure falls", "$\\dfrac{p - p_s}{p} = \\dfrac{n}{n + N}$"],
        ["Boiling point rises", "$\\Delta T_b = K_b \\times$ molality"],
        ["Freezing point falls", "$\\Delta T_f = K_f \\times$ molality"],
        ["Osmotic pressure", "$\\pi V = nRT$"],
      ],
    },
    partial: {
      label:
        "Partial pressures of two liquids against the mole fraction of A. The pressure of A rises on a straight line from 0 to 30 kilopascals, that of B falls from 18 to 0. The total is a straight line from 18 to 30.",
      draw: partial,
    },
    boiling: {
      label:
        "Vapour pressure against temperature. The curve of the solution lies below that of the solvent, so it reaches one atmosphere at a higher temperature. It meets the curve of the solid at a lower temperature.",
      draw: boiling,
    },
    osmosis: {
      label:
        "Water and a solution in a U-shaped tube with a membrane at the bottom. Water passes to the solution, whose level rises until the extra pressure stops it.",
      draw: osmosis,
    },
    compare: {
      head: ["Osmosis", "Diffusion"],
      rows: [
        ["needs a semipermeable membrane", "needs no membrane"],
        ["only solvent moves", "all particles move"],
        ["dilute to concentrated", "concentrated to dilute"],
        ["pressure can stop it", "ends when all is equal"],
      ],
    },
    write: {
      steps: [
        "Colligative: depends on the number of particles only",
        "Raoult: $\\dfrac{p - p_s}{p} = \\dfrac{n}{n + N} \\approx \\dfrac{wM}{mW}$",
        "Diagram: two curves, 1 atm, $\\Delta T_b$",
        "$m = \\dfrac{1000\\,K_b\\,w}{\\Delta T_b\\,W}$",
        "$\\pi = CRT$, with atm, mol/L and kelvin",
      ],
    },
  },
  scenes: [
    {
      id: "surface",
      title: "A blocked surface",
      lines: [
        {
          say: "Vapour comes from molecules that leave the surface of a liquid.",
          cue: "surface:pure",
        },
        {
          say: "Dissolve sugar in it. Sugar does not evaporate, but it takes a part of the surface. So fewer molecules leave, and the vapour pressure falls.",
          cue: "surface:mixed",
        },
        {
          say: "Raoult measured it. The relative lowering equals the mole fraction of the solute.",
          cue: "surface:pure,mixed",
          formula: "\\dfrac{p - p_s}{p} = \\dfrac{n}{n + N}",
        },
        {
          say: "In a dilute solution, small n in the sum hardly matters. Write moles as mass over molar mass, and you can find the molar mass of the solute.",
          text: "In a dilute solution, small $n$ in the sum hardly matters. Write moles as mass over molar mass, and you can find the molar mass $m$ of the solute.",
          cue: "four:1",
          formula: "\\dfrac{p - p_s}{p} \\approx \\dfrac{w\\,M}{m\\,W}",
        },
        {
          say: "Three more properties follow from this one. All four depend only on how many particles there are. We call them colligative.",
          cue: "four:4",
          formula: "",
        },
      ],
    },
    {
      id: "partial",
      title: "Two liquids that evaporate",
      lines: [
        {
          say: "Now mix two liquids, A and B. Each gives its own pressure, in proportion to its mole fraction.",
          cue: "partial:a,b",
          formula: "p_A = x_A\\,p_A^0 \\qquad p_B = x_B\\,p_B^0",
        },
        {
          say: "So one line rises and the other falls. Together they make a straight line for the total.",
          cue: "partial:total,a,b",
          formula: "p = p_A + p_B",
        },
        {
          say: "B has the lower vapour pressure. It needs more heat to reach one atmosphere, so B has the higher boiling point.",
          cue: "partial:b",
        },
      ],
      stop: {
        question:
          "Pure A has 30 kPa and pure B has 18 kPa. What is the total pressure of a mixture with equal moles of both?",
        say: "Pure A has a vapour pressure of thirty kilopascals, and pure B has eighteen. What is the total pressure of a mixture with equal moles of both?",
        choices: ["48 kPa", "24 kPa", "30 kPa", "12 kPa"],
        answer: 1,
        because:
          "Both mole fractions are 0.5. So $0.5 \\times 30 + 0.5 \\times 18 = 24$ kPa.",
      },
    },
    {
      id: "boiling",
      title: "It boils later",
      lines: [
        {
          say: "A liquid boils when its vapour pressure reaches one atmosphere.",
          cue: "boiling:solvent,air",
          formula: "",
        },
        {
          say: "The curve of the solution lies lower. So it gets there later, at a higher temperature. At the cold end, it also freezes later.",
          cue: "boiling:solution,rise,fall",
        },
        {
          say: "For dilute solutions, the rise is proportional to the lowering of the pressure. And Raoult tells us that this depends on w over m times W.",
          text: "For dilute solutions, the rise is proportional to the lowering of the pressure. And Raoult tells us that this depends on $w/mW$.",
          cue: "boiling:rise",
          formula:
            "\\Delta T_b \\propto \\dfrac{p - p_s}{p} \\propto \\dfrac{w}{m\\,W}",
        },
        {
          say: "Put W in grams and add a constant. K b is the rise for one mole in one kilogram of solvent.",
          text: "Put $W$ in grams and add a constant. $K_b$ is the rise for one mole in one kilogram of solvent.",
          cue: "boiling:rise,solution",
          formula: "\\Delta T_b = K_b\\,\\dfrac{1000\\,w}{m\\,W}",
        },
        {
          say: "Three grams of urea in one hundred grams of water are half a mole for a kilogram. That lifts the boiling point by a quarter of a degree.",
          cue: "boiling:rise",
          formula:
            "0.52 \\times \\dfrac{1000 \\times 3}{60 \\times 100} = 0.26\\text{ K}",
        },
      ],
      stop: {
        question: "Which of these solutions boils at the highest temperature?",
        choices: [
          "0.1 mol of glucose in 1 kg of water",
          "0.1 mol of urea in 1 kg of water",
          "0.1 mol of sucrose in 1 kg of water",
          "0.1 mol of NaCl in 1 kg of water",
        ],
        answer: 3,
        because:
          "Only the number of particles counts. NaCl falls apart into two ions, so it brings about 0.2 mol of particles.",
      },
    },
    {
      id: "osmosis",
      title: "Osmosis",
      lines: [
        {
          say: "A semipermeable membrane lets the solvent through and holds the solute back.",
          cue: "osmosis:membrane",
          formula: "",
        },
        {
          say: "So water flows into the solution, and its level rises. This flow is osmosis.",
          cue: "osmosis:flow,solvent,solution",
        },
        {
          say: "The pressure that just stops it is the osmotic pressure. It obeys a law like that of a gas.",
          cue: "osmosis:height",
          formula: "\\pi V = nRT \\;\\Rightarrow\\; \\pi = CRT",
        },
        {
          say: "Two solutions with the same osmotic pressure are isotonic. The weaker one is called hypotonic, and the stronger one hypertonic.",
          cue: "osmosis:solution,height",
        },
        {
          say: "Don't mix it up with diffusion. There, no membrane is needed, and all particles move.",
          cue: "compare",
          formula: "",
        },
        {
          say: "Osmotic pressure also follows from the lowering of vapour pressure. Here d is the density of the solvent, and capital M its molar mass.",
          text: "Osmotic pressure also follows from the lowering of vapour pressure. Here $d$ is the density of the solvent, and $M$ its molar mass.",
          cue: "four:4",
          formula: "\\pi \\approx \\dfrac{dRT}{M}\\cdot\\dfrac{p - p_s}{p}",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define colligative, and list all four.",
          cue: "write:1",
          formula: "",
        },
        {
          say: "State Raoult's law, and explain it with the blocked surface.",
          cue: "write:2",
        },
        {
          say: "Draw the two curves, and mark the rise.",
          cue: "write:3",
        },
        {
          say: "Derive the molar mass from there.",
          cue: "write:4",
        },
        {
          say: "For osmosis, take kelvin and litres. Isotonic means the same moles in a litre.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const sugar = rand.of([18, 36, 54]);
    const n = sugar / 180;
    const [pure, warm] = rand.of([
      [17.5, 20],
      [31.8, 30],
      [55.3, 40],
    ] as const);
    const w = rand.of([6, 9, 12]);
    const water = rand.of([200, 250]);
    const real = rand.of([60, 180, 342]);
    const rise = Number(((0.52 * 1000 * w) / (real * water)).toPrecision(3));
    const [a, b] = rand.of([
      [40, 24],
      [36, 16],
      [28, 12],
    ] as const);
    const x = rand.of([0.25, 0.4, 0.75]);
    const grams = rand.of([9, 27, 45]);
    const t = rand.of([17, 27, 37]);
    const urea = rand.of([3, 6]);
    const unknown = rand.of([9, 17.1, 18]);
    return [
      number(
        `${sugar} g of glucose (180 g/mol) are dissolved in 180 g of water (18 g/mol) at ${warm} °C. Pure water has a vapour pressure of ${pure} mm Hg. By how many mm Hg does it fall?`,
        tidy((pure * n) / (n + 10), 3),
        "mm Hg",
        `$n = ${sugar}/180 = ${tidy(n)}$ and $N = 180/18 = 10$. So $p - p_s = ${pure} \\times \\dfrac{${tidy(n)}}{${tidy(n + 10)}} = ${tidy((pure * n) / (n + 10), 3)}$ mm Hg.`,
      ),
      number(
        `${w} g of a substance in ${water} g of water raise the boiling point by ${rise} K. $K_b$ of water is 0.52 K kg/mol. What is the molar mass?`,
        tidy((520 * w) / (rise * water), 1),
        "g/mol",
        `$m = \\dfrac{1000 \\times 0.52 \\times ${w}}{${rise} \\times ${water}} \\approx ${tidy((520 * w) / (rise * water), 0)}$ g/mol.`,
      ),
      number(
        `Pure A has a vapour pressure of ${a} kPa and pure B of ${b} kPa. In an ideal mixture the mole fraction of A is ${x}. What is the total vapour pressure?`,
        tidy(a * x + b * (1 - x)),
        "kPa",
        `$${x} \\times ${a} + ${tidy(1 - x)} \\times ${b} = ${tidy(a * x)} + ${tidy(b * (1 - x))} = ${tidy(a * x + b * (1 - x))}$ kPa.`,
      ),
      number(
        `A litre of solution holds ${grams} g of glucose (180 g/mol) at ${t} °C. What is its osmotic pressure in atm? $R = 0.0821$ L atm/(mol K).`,
        tidy((grams / 180) * 0.0821 * (t + 273), 3),
        "atm",
        `$C = ${grams}/180 = ${tidy(grams / 180)}$ mol/L and $T = ${t + 273}$ K: $\\pi = ${tidy(grams / 180)} \\times 0.0821 \\times ${t + 273} = ${tidy((grams / 180) * 0.0821 * (t + 273))}$ atm.`,
      ),
      number(
        `A solution with ${unknown} g of a substance in a litre is isotonic with a solution of ${urea} g of urea (60 g/mol) in a litre, at the same temperature. What is the molar mass of the substance?`,
        tidy((unknown * 60) / urea, 1),
        "g/mol",
        `Isotonic means the same moles in a litre: $${unknown}/m = ${urea}/60 = ${urea / 60}$. So $m = ${tidy((unknown * 60) / urea)}$ g/mol.`,
      ),
      order(
        rand,
        "Each solution has 0.1 mol of the salt or sugar in 1 kg of water. Put them in the order of their boiling points, the lowest first.",
        [
          "Glucose",
          "$\\mathrm{NaCl}$",
          "$\\mathrm{CaCl_2}$",
          "$\\mathrm{AlCl_3}$",
        ],
        "They give one, two, three and four particles for each formula unit. More particles raise the boiling point more.",
      ),
      sort(
        rand,
        "Osmosis or diffusion?",
        {
          Osmosis: [
            "Only the solvent moves",
            "It needs a semipermeable membrane",
            "Pressure on the solution can stop it",
          ],
          Diffusion: [
            "All particles move",
            "The smell of perfume fills a room",
          ],
        },
        "In osmosis a membrane holds the solute back, so only solvent passes to the stronger solution. In diffusion everything spreads.",
      ),
      choice(
        rand,
        "Why does a non-volatile solute lower the vapour pressure?",
        [
          "Fewer solvent molecules are at the surface, so fewer leave",
          "The solute evaporates and pushes the vapour back",
          "The solution gets colder than the pure solvent",
          "The solvent molecules become heavier",
        ],
        "The solute takes a part of the surface but does not evaporate itself. The number of its particles counts, and not their kind.",
      ),
    ];
  },
  written: [
    (rand) => {
      const w = rand.of([4.5, 7.5]);
      const rise = w === 4.5 ? 0.13 : 0.26;
      return {
        ask: `Show from Raoult's law how the elevation of the boiling point gives the molar mass of a solute. ${w} g of a non-volatile solute in 100 g of water raise the boiling point by ${rise} K ($K_b = 0.52$ K kg/mol). Find its molar mass.`,
        guide: [
          [
            1,
            "Diagram: the curve of the solution lies below that of the solvent and reaches 1 atm at a higher temperature. So $\\Delta T_b \\propto (p - p_s)/p$",
          ],
          [
            1,
            "Raoult for a dilute solution: $\\dfrac{p - p_s}{p} = \\dfrac{wM}{mW}$, with $M$ constant",
          ],
          [
            1,
            "So $\\Delta T_b = K_b\\,\\dfrac{1000\\,w}{m\\,W}$, with $K_b$ for one mole in 1000 g of solvent",
          ],
          [
            2,
            `$m = \\dfrac{1000 \\times 0.52 \\times ${w}}{${rise} \\times 100} = ${tidy((5.2 * w) / rise)}$ g/mol`,
          ],
        ],
        figure: {
          label:
            "Vapour pressure curves of solvent and solution, with the boiling points at one atmosphere.",
          draw: boiling,
        },
      };
    },
    () => ({
      ask: "Two liquids A and B have vapour pressures of 30 kPa and 18 kPa. State Raoult's law, draw both partial pressures and the total against the mole fraction of A, and say which liquid boils at the higher temperature.",
      guide: [
        [
          2,
          "The partial pressure of each liquid is its mole fraction times its vapour pressure as a pure liquid",
        ],
        [2, "$p_A$: straight line from 0 at $x_A = 0$ to 30 kPa at $x_A = 1$"],
        [2, "$p_B$: straight line from 18 kPa at $x_A = 0$ to 0 at $x_A = 1$"],
        [1, "Total: straight line from 18 to 30 kPa"],
        [
          3,
          "B, because at the same temperature it has the lower vapour pressure. It must get hotter to reach 1 atm",
        ],
      ],
      figure: {
        label: "Partial pressures and the total of two liquids.",
        draw: partial,
      },
    }),
  ],
  past: {
    test: [],
    final: [
      "c5b012a0-9561-447e-a720-d104a8508ec4",
      "ddc7af20-a7f9-45b7-9ae2-a68b0ed56c7b",
      "3b7a0443-2e2b-4be4-8d48-545985836ae2",
      "285c9891-7aa4-4bff-82ba-83e012dd449a",
      "894f0a4d-ff8b-49c1-ae49-bc188fc97f14",
      "bdf422a0-e6cf-4a2e-8a02-771b71543631",
    ],
  },
};
export default lesson;
