import {
  circle,
  dot,
  graph,
  path,
  placeIn,
  text,
  type Draw,
  type Graph,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { titration } from "../chem-1128/parts-chem1127-c";
import { rx, tidy, titrated } from "./parts-chem1127-c";

const curves: Graph = {
  at: [90, 40, 520, 310],
  x: [0, 50],
  y: [0, 14],
  xName: "mL of base",
  yName: "pH",
  xMarks: [25],
  yMarks: [7, 14],
};
const inCurves = placeIn(curves);
/** The range of an indicator, as two dashed lines over the graph. */
const band = (from: number, to: number, name: string, part: string): Draw => {
  const [left, top] = inCurves(0, to);
  const [right, bottom] = inCurves(50, from);
  return [
    path(`M${left} ${top}H${right}M${left} ${bottom}H${right}`, {
      part,
      dashed: true,
    }),
    // The narrow one has its name below, where no line crosses it.
    text(372, to - from > 1.5 ? (top + bottom) / 2 : bottom + 24, name, {
      part,
      at: "start",
    }),
  ];
};

/** Five shots on a target. */
const target = (
  x: number,
  shots: [number, number][],
  name: string[],
  part: string,
): Draw => [
  [80, 50, 20].map((r) => circle(x, 150, r, [], { part })),
  shots.map(([dx, dy]) => dot(x + dx, 150 + dy, { part, tone: "action" })),
  name.map((one, i) => text(x, 276 + i * 36, one, { part })),
];

const lesson: Lesson = {
  id: "analytical-chemistry",
  course: "Chem 1127",
  title: "Analytical chemistry: titration, weighing and errors",
  topics: ["Analytical chemistry"],
  asked:
    "No paper in the bank asks for it, so this is as deep as 3 to 5 marks. The sessional is built on it: most of its experiments are titrations.",
  recap: "write",
  stages: {
    ways: {
      head: ["Way", "Measured", "Example"],
      rows: [
        ["Volumetric", "volume", "acid with base"],
        ["Gravimetric", "mass of a solid", "chloride as AgCl"],
        ["Optical", "light absorbed", "iron in water"],
        ["Electrical", "voltage", "pH electrode"],
      ],
    },
    setup: {
      label:
        "A titration. A burette with the standard base hangs in a stand, above a conical flask with the unknown acid and an indicator.",
      draw: titration({
        above: "NaOH, known",
        below: ["acid, unknown,", "indicator"],
        ml: 6,
      }),
    },
    curves: {
      label:
        "pH against the volume of base. For a strong acid the pH jumps from 4 to 10 at 25 millilitres. For a weak acid the curve starts higher, and jumps only from 7 to 10, with its middle near 9.",
      draw: [
        graph({
          ...curves,
          curves: [
            { f: (v) => titrated(v, -3), part: "strong", tone: "action" },
            { f: (v) => titrated(v, 4.76), part: "weak" },
          ],
        }),
        band(8.2, 10, "phenolphthalein", "phenol"),
        band(3.1, 4.4, "methyl orange", "orange"),
        text(150, 299, "strong", { part: "strong", tone: "action" }),
        text(170, 216, "weak", { part: "weak" }),
        text(inCurves(25, 0)[0] - 20, 90, "jump", { part: "jump", at: "end" }),
      ],
    },
    light: {
      label:
        "Absorbance against concentration for five known solutions. The points lie on a straight line through zero. An unknown solution is read off the line.",
      draw: [
        graph({
          at: [100, 50, 500, 290],
          x: [0, 5.4],
          y: [0, 1.2],
          xName: "c",
          yName: "absorbance",
          curves: [{ f: (c) => 0.2 * c, to: 5.2, part: "line" }],
        }),
        [
          [1, 0.205],
          [2, 0.395],
          [3, 0.605],
          [4, 0.795],
          [5, 1.005],
        ].map(([c, a]) =>
          dot(100 + (c / 5.4) * 500, 340 - (a / 1.2) * 290, { part: "line" }),
        ),
        path("M100 219H331.5V340", {
          part: "unknown",
          tone: "action",
          dashed: true,
        }),
        text(116, 190, "unknown", {
          part: "unknown",
          tone: "action",
          at: "start",
        }),
        text(500, 250, "known", { part: "line" }),
      ],
    },
    targets: {
      label:
        "Three targets. On the first, all shots are close together, but far from the centre. On the second, they are spread around the centre. On the third, all are close together in the centre.",
      draw: [
        target(
          110,
          [
            [42, -46],
            [52, -38],
            [44, -34],
            [55, -50],
            [48, -54],
          ],
          ["precise,", "not accurate"],
          "one",
        ),
        target(
          340,
          [
            [-46, -14],
            [38, 34],
            [8, -52],
            [44, -20],
            [-34, 44],
          ],
          ["right only", "on average"],
          "two",
        ),
        target(
          570,
          [
            [-6, -4],
            [6, 5],
            [2, -9],
            [9, -4],
            [-4, 8],
          ],
          ["precise and", "accurate"],
          "three",
        ),
      ],
    },
    write: {
      steps: [
        "Primary standard: pure, stable, heavy, weighed directly",
        "$N_1V_1 = N_2V_2$, with equivalents",
        "Indicator: its range must lie in the jump",
        "Gravimetry: mass × factor, such as $\\dfrac{\\mathrm{Cl}}{\\mathrm{AgCl}} = 0.2474$",
        "Accurate: near the truth. Precise: near each other",
      ],
    },
  },
  scenes: [
    {
      id: "ways",
      title: "What is in it, and how much",
      lines: [
        {
          say: "Is there iron in this water? That is qualitative analysis. How much iron? That is quantitative.",
          cue: "ways",
        },
        {
          say: "To find an amount, we measure something that depends on it: a volume, a mass, light, or a voltage.",
          cue: "ways:3",
        },
      ],
    },
    {
      id: "titration",
      title: "Titration",
      lines: [
        {
          say: "Let a solution of known strength run into the unknown one, until both have reacted completely.",
          cue: "setup:burette,flask",
        },
        {
          say: "The known one comes from a primary standard: a solid so pure and stable that you can trust its weight. Sodium carbonate is one.",
          cue: "write:1",
        },
        {
          say: "Sodium hydroxide is not. It takes water and carbon dioxide from the air, so it is a secondary standard.",
          cue: "setup:burette",
        },
        {
          say: "When both have reacted, their equivalents are equal. For an acid, one equivalent gives one mole of hydrogen ions.",
          cue: "write:2",
          formula: "N_1V_1 = N_2V_2",
        },
        {
          say: "Sulphuric acid gives two, so a one molar solution is two normal.",
          cue: "setup:flask",
          formula: "N = M \\times n",
        },
      ],
      stop: {
        question:
          "20 mL of sulphuric acid need 30 mL of 0.1 M NaOH. How strong is the acid?",
        say: "Twenty millilitres of sulphuric acid need thirty millilitres of sodium hydroxide, which is zero point one molar. How strong is the acid?",
        choices: ["0.15 M", "0.075 M", "0.30 M", "0.067 M"],
        answer: 1,
        because:
          "$N = 0.1 \\times 30/20 = 0.15$ N. Each molecule gives two $\\mathrm{H^+}$, so it is $0.15/2 = 0.075$ M.",
      },
    },
    {
      id: "indicator",
      title: "Which indicator",
      lines: [
        {
          say: "Follow the pH. For long it hardly moves. Then, at the equivalence point, one drop makes it jump.",
          cue: "curves:strong,jump",
          formula: "",
        },
        {
          say: "An indicator changes its colour within a small range. This range must lie in the jump.",
          cue: "curves:phenol,strong,jump",
        },
        {
          say: "With a weak acid, the jump is shorter and higher up, because its salt is a little basic. Methyl orange would change far too early.",
          cue: "curves:weak,orange",
        },
        {
          say: "Phenolphthalein fits. For a strong acid and base, both are fine.",
          cue: "curves:weak,phenol",
        },
      ],
      stop: {
        question:
          "Ammonia, a weak base, is titrated with HCl. The pH at the equivalence point is about 5. Which indicator?",
        say: "Ammonia, a weak base, is titrated with hydrochloric acid. The pH at the equivalence point is about five. Which indicator?",
        choices: [
          "Phenolphthalein, 8.2 to 10",
          "Thymolphthalein, 9.3 to 10.5",
          "None can work with a weak base",
          "Methyl red, 4.4 to 6.2",
        ],
        answer: 3,
        because:
          "Its range has the 5 in it. Phenolphthalein would lose its colour long before all ammonia has reacted.",
      },
    },
    {
      id: "others",
      title: "Weighing and light",
      lines: [
        {
          say: "In gravimetry, turn the thing you look for into a solid that does not dissolve. Filter it, dry it and weigh it.",
          cue: "ways:2",
          formula: rx("Ag^+ + Cl^- -> AgCl"),
        },
        {
          say: "Only a part of that mass is chloride. The factor is the ratio of the molar masses.",
          cue: "write:4",
          formula: "\\dfrac{35.45}{143.32} = 0.2474",
        },
        {
          say: "Coloured solutions swallow light. How much, grows with the concentration. Measure known ones, draw the line, and read off the unknown.",
          cue: "light:line,unknown",
          formula: "A = \\varepsilon\\,c\\,l",
        },
      ],
    },
    {
      id: "errors",
      title: "Can you trust it?",
      lines: [
        {
          say: "Repeat it three times. Results that lie close together are precise. But all of them can be wrong, if the balance is.",
          cue: "targets:one",
          formula: "",
        },
        {
          say: "Accurate means near the true value. A steady error is found with a known sample. Random ones get smaller by repeating.",
          cue: "targets:two,three",
          formula:
            "\\text{error} = \\dfrac{\\text{found} - \\text{true}}{\\text{true}} \\times 100\\%",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define the primary standard, with its conditions and an example.",
          cue: "write:1",
        },
        {
          say: "Draw the curve, and choose the indicator from the jump.",
          cue: "write:3",
        },
        {
          say: "Keep accurate and precise apart, with one example.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const base = rand.of([0.1, 0.12, 0.15]);
    const used = rand.of([18, 22, 24]);
    const acid = rand.of([20, 25]);
    const normal = rand.of([0.05, 0.1, 0.2]);
    const flask = rand.of([100, 250, 500]);
    const agcl = rand.of([0.31, 0.42, 0.56]);
    const sample = rand.of([0.2, 0.25, 0.3]);
    const strong = rand.of([
      [0.4, 3.2],
      [0.5, 4],
      [0.3, 2.4],
    ]);
    const read = rand.of([0.24, 0.32, 0.36]);
    const truth = rand.of([20, 25, 40]);
    const off = rand.of([0.3, 0.5, -0.4]);
    return [
      number(
        `${acid} mL of HCl need ${used} mL of ${base} N NaOH. What is the normality of the acid?`,
        (base * used) / acid,
        "N",
        `$N = \\dfrac{${base} \\times ${used}}{${acid}} = ${tidy((base * used) / acid, 4)}$ N.`,
      ),
      number(
        `How much $\\mathrm{Na_2CO_3}$ do you weigh for ${flask} mL of a ${normal} N solution, in g? (106.0 g/mol, it takes 2 $\\mathrm{H^+}$)`,
        (normal * 53 * flask) / 1000,
        "g",
        `The equivalent mass is $106/2 = 53$ g, so $${normal} \\times 53 \\times ${flask / 1000} = ${tidy((normal * 53 * flask) / 1000, 3)}$ g.`,
      ),
      number(
        `${sample} g of a salt give ${agcl} g of dry AgCl. How many percent of chloride are in it? Use the factor 0.2474.`,
        (100 * agcl * 0.2474) / sample,
        "%",
        `Chloride: $${agcl} \\times 0.2474 = ${tidy(agcl * 0.2474, 4)}$ g. Divided by ${sample} g: ${tidy((100 * agcl * 0.2474) / sample)}%.`,
      ),
      number(
        `A standard with ${strong[1]} mg/L of iron has an absorbance of ${strong[0]}. In the same cell an unknown has ${read}. How much iron is in it, in mg/L?`,
        (read * strong[1]) / strong[0],
        "mg/L",
        `Absorbance grows in step with concentration: $${strong[1]} \\times \\dfrac{${read}}{${strong[0]}} = ${tidy((read * strong[1]) / strong[0], 2)}$ mg/L.`,
      ),
      number(
        `The true value is ${truth}%, and you find ${tidy(truth + off)}%. What is the relative error in percent, with its sign?`,
        (100 * off) / truth,
        "%",
        `$\\dfrac{${tidy(truth + off)} - ${truth}}{${truth}} \\times 100 = ${tidy((100 * off) / truth, 2)}$%.`,
      ),
      sort(
        rand,
        "Primary or secondary standard?",
        {
          Primary: [
            "$\\mathrm{Na_2CO_3}$, dried",
            "Oxalic acid crystals",
            "$\\mathrm{K_2Cr_2O_7}$",
          ],
          Secondary: ["NaOH", "HCl", "$\\mathrm{KMnO_4}$"],
        },
        "NaOH takes up water and $\\mathrm{CO_2}$, HCl gas escapes, and $\\mathrm{KMnO_4}$ always holds some $\\mathrm{MnO_2}$. Their solutions must be titrated first.",
      ),
      choice(
        rand,
        "Three titrations give 24.90, 24.92 and 24.91 mL. The true value is 23.50 mL. How good are they?",
        [
          "Precise, but not accurate",
          "Accurate, but not precise",
          "Both accurate and precise",
          "Neither accurate nor precise",
        ],
        "They agree within 0.02 mL, but all are 1.4 mL too high. That is a steady error, such as a wrong standard solution.",
      ),
      order(
        rand,
        "Find a chloride by weighing. In which order?",
        [
          "Dissolve the weighed sample",
          "Add silver nitrate in a small excess",
          "Filter and wash the solid",
          "Dry it until the mass stays the same",
          "Multiply the mass by the factor",
        ],
        "The mass counts only when the solid is clean and dry.",
      ),
    ];
  },
  written: [
    (rand) => {
      const mass = rand.of([0.53, 0.54, 0.52]);
      const used = rand.of([9.6, 9.8, 10.3]);
      const n = mass / 53 / 0.1;
      return {
        ask: `What is a primary standard? Name its conditions and one example. ${mass} g of dry sodium carbonate are dissolved to 100 mL. 10 mL of it need ${used} mL of hydrochloric acid with methyl orange. How strong is the acid? ($\\mathrm{Na_2CO_3}$ = 106 g/mol)`,
        guide: [
          [
            1,
            "A substance whose solution has a strength known from its weight alone",
          ],
          [
            1,
            "It is very pure, does not change in air or in solution, dissolves well, and has a high equivalent mass. Example: $\\mathrm{Na_2CO_3}$",
          ],
          [
            1,
            `Equivalent mass $106/2 = 53$ g, so $N_1 = \\dfrac{${mass}}{53 \\times 0.1} = ${tidy(n, 4)}$ N`,
          ],
          [
            1,
            `$N_2 = \\dfrac{${tidy(n, 4)} \\times 10}{${used}} = ${tidy((tidy(n, 4) * 10) / used, 4)}$ N`,
          ],
        ],
      };
    },
    () => ({
      ask: "Sketch the curves of pH for 25 mL of 0.1 M HCl, and of 0.1 M acetic acid, while 0.1 M NaOH runs in. Which indicator do you choose for each, and why?",
      guide: [
        [
          1,
          "HCl: starts at pH 1, jumps from about 4 to 10 at 25 mL, middle at 7",
        ],
        [
          1,
          "Acetic acid: starts near 2.9, runs flat around 4.8, jumps from about 7 to 10 at 25 mL, middle near 8.7",
        ],
        [
          1,
          "The range of the indicator must lie in the jump. HCl: methyl orange or phenolphthalein",
        ],
        [
          1,
          "Acetic acid: only phenolphthalein. Methyl orange, 3.1 to 4.4, has changed long before 25 mL",
        ],
      ],
      figure: {
        label: "The two curves against the volume of base.",
        draw: [
          graph({
            ...curves,
            curves: [
              { f: (v) => titrated(v, -3), tone: "action" },
              { f: (v) => titrated(v, 4.76) },
            ],
          }),
          text(150, 299, "HCl", { tone: "action" }),
          text(210, 206, "acetic acid"),
        ],
      },
    }),
  ],
  past: { test: [], final: [] },
};
export default lesson;
