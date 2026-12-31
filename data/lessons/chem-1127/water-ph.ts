import {
  arrow,
  circle,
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
import { acidPh, rx, sci, tidy } from "./parts-chem1127-c";

/** An oxygen with hydrogens around it, at angles in degrees. */
const molecule = (
  x: number,
  y: number,
  angles: number[],
  part: string,
): Draw => [
  circle(x, y, 30, "O", { part }),
  angles.map((angle) => {
    const a = (angle * Math.PI) / 180;
    return circle(x + 49 * Math.cos(a), y + 49 * Math.sin(a), 19, "H", {
      part,
    });
  }),
];

/** Half of pKw: the pH of pure water at some temperatures. */
const pure: [number, number][] = [
  [0, 7.47],
  [25, 7.0],
  [40, 6.77],
  [60, 6.51],
  [80, 6.3],
  [100, 6.13],
];
const warm: Graph = {
  at: [110, 50, 480, 290],
  x: [0, 105],
  y: [6, 7.6],
  xName: "T (°C)",
  yName: "pH of pure water",
  xMarks: [25, 60],
  yMarks: [
    [6.51, "6.5"],
    [7, "7.0"],
  ],
};
const inWarm = placeIn(warm);

const thin: Graph = {
  at: [100, 50, 500, 290],
  x: [1, 9],
  y: [0, 9.4],
  xName: "−log c",
  yName: "pH",
  xMarks: [3, 5, 7],
  yMarks: [3, 7],
};
const inThin = placeIn(thin);

const scaleX = (ph: number) => 40 + (ph / 14) * 600;
const onScale = (
  ph: number,
  name: string,
  above: boolean,
  part: string,
): Draw => [
  line(scaleX(ph), above ? 170 : 214, scaleX(ph), above ? 128 : 270, {
    part,
  }),
  text(scaleX(ph), above ? 104 : 292, name, { part }),
];

const lesson: Lesson = {
  id: "water-ph",
  course: "Chem 1127",
  title: "Ionization of water and pH",
  topics: ["Ionization of water and pH concept."],
  asked:
    "No paper in the bank asks for it, so this is as deep as 3 to 5 marks. It is needed for titrations, for the hydrogen electrode, and in the sessional.",
  recap: "write",
  stages: {
    swap: {
      label:
        "Two water molecules. One gives a hydrogen ion to the other. Then there is a hydronium ion with three hydrogens and a plus, and a hydroxide ion with one hydrogen and a minus.",
      draw: [
        molecule(80, 150, [130, 25], "before"),
        molecule(80, 280, [155, 50], "before"),
        path("M136 178Q160 220 112 262M125 246L112 262L131 265", {
          part: "give",
          tone: "action",
        }),
        text(172, 218, "H^+", { part: "give", tone: "action", at: "start" }),
        arrow(262, 206, 346, 206, { part: "before after" }),
        arrow(346, 226, 262, 226, { part: "before after" }),
        molecule(440, 150, [130], "hydroxide"),
        text(500, 150, "OH^−", { part: "hydroxide", at: "start" }),
        molecule(440, 290, [155, 40, 270], "hydronium"),
        text(520, 290, "H_3O^+", { part: "hydronium", at: "start" }),
      ],
    },
    scale: {
      label:
        "The pH scale from 0 to 14. Acid is on the left, neutral at 7, base on the right. Stomach acid is near 1.5, vinegar near 3, soap water near 10.",
      draw: [
        path("M40 172H640V212H40z"),
        path(
          Array.from({ length: 13 }, (_, i) => `M${scaleX(i + 1)} 198v14`).join(
            "",
          ),
        ),
        text(40, 236, "0", { small: true }),
        text(640, 236, "14", { small: true }),
        onScale(1.5, "stomach", true, "acid"),
        onScale(3, "vinegar", false, "acid"),
        onScale(7, "pure water", true, "neutral"),
        onScale(10, "soap", false, "base"),
        text(130, 40, "acid", { part: "acid", tone: "action" }),
        text(340, 40, "neutral", { part: "neutral", tone: "action" }),
        text(560, 40, "base", { part: "base", tone: "action" }),
        arrow(300, 350, 60, 350, { part: "acid", tone: "action" }),
        text(180, 380, "more H^+", { part: "acid", tone: "action" }),
        arrow(380, 350, 620, 350, { part: "base", tone: "action" }),
        text(500, 380, "more OH^−", { part: "base", tone: "action" }),
      ],
    },
    kinds: {
      head: ["", "Strong acid", "Weak acid"],
      rows: [
        ["Splits", "all of it", "a small part"],
        ["Example", "HCl", "acetic acid"],
        ["$[\\mathrm{H^+}]$", "$c$", "$\\approx \\sqrt{K_ac}$"],
        ["pH at 0.1 M", "1.0", "2.9"],
      ],
    },
    thin: {
      label:
        "The pH of hydrochloric acid against how thin it is. It rises by one for each ten times of dilution, bends near 6, and then stays just below 7.",
      draw: [
        graph({
          ...thin,
          curves: [
            { f: (p) => p, from: 6, part: "wrong", dashed: true },
            { f: (p) => acidPh(10 ** -p, -3), part: "real", tone: "action" },
          ],
        }),
        line(...inThin(1, 7), ...inThin(9, 7), { part: "seven", dashed: true }),
        text(180, 105, "neutral", { part: "seven", at: "start" }),
        text(536, 40, "pH = −log c", { part: "wrong", at: "end" }),
        text(570, 176, "real", { part: "real", tone: "action" }),
      ],
    },
    warm: {
      label:
        "The pH of pure water against temperature. It is 7.47 at 0 degrees, 7.00 at 25, 6.51 at 60 and 6.13 at 100.",
      draw: [
        graph(warm),
        path("M" + pure.map(([t, ph]) => inWarm(t, ph).join(" ")).join("L"), {
          part: "curve",
          tone: "action",
        }),
        dot(...inWarm(25, 7), { part: "room" }),
        text(inWarm(25, 7)[0] + 20, inWarm(25, 7)[1] - 20, "K_w = 10^{−14}", {
          part: "room",
          at: "start",
        }),
        dot(...inWarm(60, 6.51), { part: "hot" }),
        text(
          inWarm(60, 6.51)[0] + 20,
          inWarm(60, 6.51)[1] - 20,
          "9.6 × 10^{−14}",
          {
            part: "hot",
            at: "start",
          },
        ),
      ],
    },
    write: {
      steps: [
        `$${rx("2H2O <=> H3O^+ + OH^-")}$`,
        "$K_w = [\\mathrm{H^+}][\\mathrm{OH^-}] = 10^{-14}$ at 25 °C",
        "$\\mathrm{pH} = -\\log[\\mathrm{H^+}]$",
        "$\\mathrm{pH} + \\mathrm{pOH} = 14$ at 25 °C",
        "Weak acid: $[\\mathrm{H^+}] \\approx \\sqrt{K_ac}$",
      ],
    },
  },
  scenes: [
    {
      id: "water",
      title: "Water splits itself",
      lines: [
        {
          say: "Even the purest water carries a little current. So it must hold some ions.",
          cue: "swap:before",
        },
        {
          say: "Now and then, one water molecule gives a hydrogen ion to another. So water is an acid and a base at once.",
          cue: "swap:before,give",
          formula: rx("2H2O <=> H3O^+ + OH^-"),
        },
        {
          say: "That makes a hydronium ion and a hydroxide ion. For short, we write only H plus.",
          text: "That makes a hydronium ion and a hydroxide ion. For short, we write only $\\mathrm{H^+}$.",
          cue: "swap:hydronium,hydroxide",
        },
        {
          say: "The two concentrations multiplied are a constant. At twenty five degrees it is ten to the power minus fourteen.",
          cue: "swap:hydronium,hydroxide",
          formula: "K_w = [\\mathrm{H^+}][\\mathrm{OH^-}] = 10^{-14}",
        },
        {
          say: "Pure water makes as many of one as of the other: ten to the minus seven moles in a litre. That is very little.",
          cue: "swap:hydronium,hydroxide",
          formula: "[\\mathrm{H^+}] = [\\mathrm{OH^-}] = 10^{-7}\\text{ M}",
        },
      ],
    },
    {
      id: "scale",
      title: "The pH scale",
      lines: [
        {
          say: "These numbers are awkward. So take the logarithm, and change the sign: that is pH.",
          text: "These numbers are awkward. So take the logarithm, and change the sign: that is $\\mathrm{pH}$.",
          cue: "scale:neutral",
          formula: "\\mathrm{pH} = -\\log[\\mathrm{H^+}]",
        },
        {
          say: "More hydrogen ions mean a smaller pH. One step on the scale is ten times as much.",
          cue: "scale:acid",
        },
        {
          say: "Add a base, and hydroxide grows. Then hydrogen ions must fall, because the product stays.",
          cue: "scale:base",
          formula: "\\mathrm{pH} + \\mathrm{pOH} = 14",
        },
      ],
      stop: {
        question:
          "Solution A has pH 3, solution B has pH 5. How do they differ?",
        say: "Solution A has a pH of three, solution B has a pH of five. How do they differ?",
        choices: [
          "A has two more moles of $\\mathrm{H^+}$ in a litre",
          "A has 100 times as much $\\mathrm{H^+}$",
          "B has 100 times as much $\\mathrm{H^+}$",
          "A has 20 times as much $\\mathrm{H^+}$",
        ],
        answer: 1,
        because:
          "$10^{-3}/10^{-5} = 10^2$. Each step of pH is a factor of ten, and the smaller pH has more.",
      },
    },
    {
      id: "acids",
      title: "Strong and weak",
      lines: [
        {
          say: "A strong acid, such as hydrochloric acid, splits completely. So its concentration is that of the hydrogen ions.",
          cue: "kinds:4",
          formula: "0.01\\text{ M HCl: } \\mathrm{pH} = 2",
        },
        {
          say: "A weak acid keeps most of its hydrogen. How much splits off is told by its constant, K a.",
          text: "A weak acid keeps most of its hydrogen. How much splits off is told by its constant, $K_a$.",
          cue: "kinds:1",
          formula:
            "K_a = \\dfrac{[\\mathrm{H^+}][\\mathrm{A^-}]}{[\\mathrm{HA}]}",
        },
        {
          say: "Both ions are equal, and hardly any acid is lost. So the hydrogen ions are about the root of K a times c.",
          text: "Both ions are equal, and hardly any acid is lost. So $[\\mathrm{H^+}]$ is about the root of $K_a$ times $c$.",
          cue: "kinds:3",
          formula: "[\\mathrm{H^+}] \\approx \\sqrt{K_ac}",
        },
        {
          say: "Mix a weak acid with its salt, and you have a buffer. It takes up acid or base, and its pH hardly moves.",
          cue: "kinds:4",
          formula:
            "\\mathrm{pH} = \\mathrm{p}K_a + \\log\\dfrac{[\\text{salt}]}{[\\text{acid}]}",
        },
      ],
      stop: {
        question: "What is the pH of 0.001 M NaOH at 25 °C?",
        say: "Sodium hydroxide has a concentration of one thousandth of a mole in a litre. What is the pH at room temperature?",
        choices: ["3", "10", "4", "11"],
        answer: 3,
        because:
          "$[\\mathrm{OH^-}] = 10^{-3}$, so $\\mathrm{pOH} = 3$ and $\\mathrm{pH} = 14 - 3 = 11$. The 3 is the pOH.",
      },
    },
    {
      id: "limits",
      title: "Two traps",
      lines: [
        {
          say: "Dilute an acid ten times, and its pH rises by one. But it never becomes a base.",
          cue: "thin:real",
          formula: "",
        },
        {
          say: "Below a millionth of a mole in a litre, the ions of the water itself count too. So the pH stops just under seven.",
          cue: "thin:real,seven,wrong",
        },
        {
          say: "Splitting water takes up heat, so hot water has more ions. At sixty degrees, neutral is six point five.",
          cue: "warm:room,hot,curve",
          formula: "K_w = 9.6 \\times 10^{-14}\\text{ at 60 °C}",
        },
        {
          say: "It is still neutral, since both ions grew together. Neutral means equal amounts, and seven holds only at twenty five degrees.",
          cue: "warm:hot",
          formula: "[\\mathrm{H^+}] = [\\mathrm{OH^-}]",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Write how water splits, and the product of its ions.",
          cue: "write:2",
        },
        {
          say: "Define pH, and derive that pH and p O H add up to fourteen.",
          text: "Define pH, and derive that pH and pOH add up to 14.",
          cue: "write:4",
        },
        {
          say: "In a problem, first ask: acid or base, strong or weak?",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const strong = rand.of([0.002, 0.005, 0.02, 0.05]);
    const base = rand.of([0.003, 0.004, 0.02, 0.05]);
    const weak = rand.of([0.05, 0.1, 0.2]);
    const ka = rand.of([1.8e-5, 6.3e-5, 1.4e-5]);
    const h = Math.sqrt(ka * weak);
    const given = rand.of([2.4, 3.7, 4.2, 5.6]);
    const salt = rand.of([0.2, 0.3, 0.5]);
    const hot = rand.of([
      [40, 2.9],
      [60, 9.6],
      [50, 5.5],
    ]);
    return [
      number(
        `What is the pH of ${strong} M HCl at 25 °C? Give two decimals.`,
        -Math.log10(strong),
        "",
        `HCl splits completely: $\\mathrm{pH} = -\\log ${strong} = ${tidy(-Math.log10(strong), 2)}$.`,
      ),
      number(
        `What is the pH of ${base} M NaOH at 25 °C? Give two decimals.`,
        14 + Math.log10(base),
        "",
        `$\\mathrm{pOH} = -\\log ${base} = ${tidy(-Math.log10(base), 2)}$, so $\\mathrm{pH} = 14 - ${tidy(-Math.log10(base), 2)} = ${tidy(14 + Math.log10(base), 2)}$.`,
        1,
      ),
      number(
        `A weak acid has $K_a = ${sci(ka)}$. What is the pH of its ${weak} M solution? Give two decimals.`,
        -Math.log10(h),
        "",
        `$[\\mathrm{H^+}] \\approx \\sqrt{${sci(ka)} \\times ${weak}} = ${sci(h, 2)}$, so $\\mathrm{pH} = ${tidy(-Math.log10(h), 2)}$.`,
      ),
      number(
        `Juice has a pH of ${given}. What is its $[\\mathrm{H^+}]$, in millionths of a mole per litre?`,
        10 ** (6 - given),
        "µM",
        `$[\\mathrm{H^+}] = 10^{-${given}} = ${sci(10 ** -given, 2)}$ M. In µM that is ${tidy(10 ** (6 - given), 1)}.`,
        4,
      ),
      number(
        `A buffer holds ${salt} M sodium acetate and 0.1 M acetic acid, with $\\mathrm{p}K_a = 4.74$. What is its pH? Give two decimals.`,
        4.74 + Math.log10(salt / 0.1),
        "",
        `$\\mathrm{pH} = 4.74 + \\log\\dfrac{${salt}}{0.1} = ${tidy(4.74 + Math.log10(salt / 0.1), 2)}$. More salt than acid puts it above $\\mathrm{p}K_a$.`,
        1,
      ),
      choice(
        rand,
        "HCl is diluted to $10^{-9}$ M at 25 °C. What is its pH?",
        ["Just under 7", "Exactly 9", "Just above 7", "Exactly 5"],
        "The water itself brings about $10^{-7}$ M of $\\mathrm{H^+}$, a hundred times more than the acid. An acid can never lift the pH above that of pure water.",
      ),
      choice(
        rand,
        `At ${hot[0]} °C, $K_w = ${hot[1]} \\times 10^{-14}$. What is true for pure water then?`,
        [
          "Its pH is below 7, and it is neutral",
          "Its pH is below 7, so it is acidic",
          "Its pH is 7, as always",
          "Its pH is above 7, and it is neutral",
        ],
        `$[\\mathrm{H^+}] = \\sqrt{${hot[1]} \\times 10^{-14}} = ${sci(Math.sqrt(hot[1] * 1e-14))}$ M, so the pH is ${tidy(-Math.log10(Math.sqrt(hot[1] * 1e-14)), 2)}. The $[\\mathrm{OH^-}]$ is the same, so it is neutral.`,
      ),
      sort(
        rand,
        "All at 25 °C. Acid, neutral or base?",
        {
          Acid: ["$[\\mathrm{H^+}] = 10^{-4}$ M", "$\\mathrm{pOH} = 11$"],
          Neutral: ["$[\\mathrm{OH^-}] = 10^{-7}$ M"],
          Base: [
            "$[\\mathrm{OH^-}] = 10^{-5}$ M",
            "$[\\mathrm{H^+}] = 10^{-9}$ M",
          ],
        },
        "Turn each into a pH: 4, 3, 7, 9 and 9. With pOH and $[\\mathrm{OH^-}]$ take the way over 14.",
      ),
    ];
  },
  written: [
    (rand) => {
      const c = rand.of([0.05, 0.1, 0.2]);
      const h = Math.sqrt(1.8e-5 * c);
      return {
        ask: `What is the ionic product of water? Show that $\\mathrm{pH} + \\mathrm{pOH} = 14$ at 25 °C. Then find the pH of ${c} M acetic acid, with $K_a = 1.8 \\times 10^{-5}$, and of ${c} M HCl.`,
        guide: [
          [
            1,
            `$${rx("2H2O <=> H3O^+ + OH^-")}$, and $K_w = [\\mathrm{H^+}][\\mathrm{OH^-}] = 10^{-14}$ at 25 °C. The water itself is constant and is a part of $K_w$`,
          ],
          [
            1,
            "Take $-\\log$ of both sides: $\\mathrm{pH} + \\mathrm{pOH} = 14$",
          ],
          [
            2,
            `Acetic acid is weak: $[\\mathrm{H^+}] \\approx \\sqrt{K_ac} = ${sci(h, 2)}$ M, so $\\mathrm{pH} = ${tidy(-Math.log10(h), 2)}$`,
          ],
          [
            1,
            `HCl splits completely: $\\mathrm{pH} = -\\log ${c} = ${tidy(-Math.log10(c), 2)}$, much lower at the same concentration`,
          ],
        ],
      };
    },
  ],
  past: { test: [], final: [] },
};
export default lesson;
