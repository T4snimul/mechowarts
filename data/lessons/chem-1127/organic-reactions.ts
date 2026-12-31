import {
  arrow,
  line,
  path,
  text,
  type Draw,
  type Look,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { around, bond, hash, wedge } from "./parts-chem1127-b";

/**
 * Carbon with CH3 in the paper, H to the front and C2H5 to the back. They
 * lean to the left, away from a group on the right, or the other way round.
 */
const center = (x: number, y: number, left: boolean, look: Look): Draw => {
  const turn = (angle: number) => (left ? angle : 180 - angle);
  const top = around(x, y, 72, turn(110));
  const front = around(x, y, 72, turn(215));
  const back = around(x, y, 78, turn(262));
  return [
    text(x, y, "C", look),
    bond(x, y, ...top, look),
    text(...top, "CH_3", look),
    wedge(x, y, ...front, { ...look, to: 20 }),
    text(...front, "H", look),
    hash(x, y, ...back, look),
    text(...back, "C_2H_5", look),
  ];
};

const behind: Draw = [
  text(40, 170, "HO^-", { part: "attack", tone: "action" }),
  arrow(76, 170, 158, 170, { part: "attack", tone: "action" }),
  center(190, 170, true, { part: "before" }),
  bond(190, 170, 268, 170, { part: "before leave" }),
  text(272, 170, "Br", { part: "before leave" }),
  arrow(318, 170, 392, 170),
  center(516, 170, false, { part: "after" }),
  bond(436, 170, 516, 170, { part: "after", from: 28 }),
  text(432, 170, "HO", { part: "after", tone: "action" }),
  text(642, 170, "Br^-", { part: "leave" }),
  text(190, 340, "groups lean left", { part: "before" }),
  text(516, 340, "groups lean right", { part: "after" }),
];

/** The flat cation, and what comes at it from both sides. */
const flat: Draw = [
  text(340, 105, "C^+", { part: "cation" }),
  bond(340, 105, 340, 28, { part: "cation" }),
  text(340, 24, "CH_3", { part: "cation" }),
  wedge(340, 105, 300, 172, { part: "cation" }),
  text(298, 176, "R", { part: "cation" }),
  hash(340, 105, 380, 172, { part: "cation" }),
  text(384, 176, "R'", { part: "cation" }),
  text(110, 105, "HO^-", { part: "left", tone: "action" }),
  arrow(150, 105, 300, 105, { part: "left", tone: "action" }),
  text(588, 105, "HO^-", { part: "right" }),
  arrow(546, 105, 482, 105, { part: "right" }),
  text(438, 105, "Br^-", { part: "right leave" }),
  text(150, 285, "inverted", { part: "left" }),
  text(150, 330, "a little more", { part: "left", tone: "action" }),
  text(530, 285, "as before", { part: "right" }),
  text(530, 330, "a little less", { part: "right" }),
  text(340, 385, "almost racemic", { part: "left right" }),
];

/** One hill, and two hills with a valley. */
const hills: Draw = [
  arrow(40, 330, 310, 330),
  arrow(40, 330, 40, 40),
  text(58, 40, "energy", { at: "start" }),
  path("M60 230C120 230 130 95 175 95S235 285 290 285", {
    part: "one",
    tone: "action",
  }),
  text(175, 375, "S_N2: one step", { part: "one" }),
  arrow(390, 330, 665, 330),
  arrow(390, 330, 390, 40),
  path(
    "M405 230C440 230 450 85 485 85S510 175 530 175S550 130 570 130S605 285 650 285",
    { part: "two", tone: "action" },
  ),
  text(526, 212, "C^+", { part: "two" }),
  text(520, 375, "S_N1: two steps", { part: "two" }),
];

/** But-2-ene with both CH3 on one side, or on opposite sides. */
const butene = (x: number, same: boolean, part: string): Draw => [
  bond(x, 180, x + 96, 180, { part, order: 2 }),
  [x, x + 96].map((cx, i) => [
    text(cx, 180, "C", { part }),
    [1, -1].map((up) => {
      const [px, py] = around(cx, 180, 88, i ? 60 * up : 180 - 60 * up);
      const methyl = i && !same ? up < 0 : up > 0;
      return [
        bond(cx, 180, px, py, { part }),
        text(px, py, methyl ? "CH_3" : "H", { part }),
      ];
    }),
  ]),
];
const alkenes: Draw = [
  butene(110, true, "cis"),
  path("M104 82Q158 62 212 82", { part: "push", tone: "action", dashed: true }),
  text(158, 40, "push", { part: "push", tone: "action" }),
  text(158, 325, "cis", { part: "cis" }),
  text(158, 370, "less stable", { part: "cis" }),
  butene(470, false, "trans"),
  text(518, 325, "trans", { part: "trans" }),
  text(518, 370, "more stable", { part: "trans", tone: "action" }),
];

/** 2-Methylbut-2-ene is cut into propanone and ethanal. */
const cut: Draw = [
  text(250, 90, "C", { part: "alkene" }),
  bond(250, 90, 346, 90, { part: "alkene", order: 2 }),
  text(346, 90, "C", { part: "alkene" }),
  bond(250, 90, 195, 40, { part: "alkene" }),
  text(180, 34, "CH_3", { part: "alkene", at: "end" }),
  bond(250, 90, 195, 140, { part: "alkene" }),
  text(180, 146, "CH_3", { part: "alkene", at: "end" }),
  bond(346, 90, 401, 40, { part: "alkene" }),
  text(414, 34, "CH_3", { part: "alkene", at: "start" }),
  bond(346, 90, 401, 140, { part: "alkene" }),
  text(414, 146, "H", { part: "alkene" }),
  line(298, 30, 298, 165, { part: "cut", tone: "action", dashed: true }),
  arrow(298, 185, 298, 262, { part: "ozone", tone: "action" }),
  text(316, 222, "1. O_3   2. Zn, H_2O", { part: "ozone", at: "start" }),
  text(120, 330, "C", { part: "products" }),
  bond(120, 330, 205, 330, { part: "products", order: 2 }),
  text(205, 330, "O", { part: "products", tone: "action" }),
  bond(120, 330, 75, 285, { part: "products" }),
  text(62, 278, "CH_3", { part: "products" }),
  bond(120, 330, 75, 375, { part: "products" }),
  text(62, 384, "CH_3", { part: "products" }),
  text(300, 330, "+", { part: "products" }),
  text(400, 330, "O", { part: "products", tone: "action" }),
  bond(400, 330, 485, 330, { part: "products", order: 2 }),
  text(485, 330, "C", { part: "products" }),
  bond(485, 330, 530, 285, { part: "products" }),
  text(545, 278, "CH_3", { part: "products", at: "start" }),
  bond(485, 330, 530, 375, { part: "products" }),
  text(545, 384, "H", { part: "products", at: "start" }),
];

const lesson: Lesson = {
  id: "organic-reactions",
  course: "Chem 1127",
  title: "Organic reactions: substitution, alkenes and alkynes",
  topics: ["Selective organic reactions."],
  asked:
    "Ten questions for 2 to 4 marks, all in the finals of 2021 and 2022: substitution of haloalkanes, stable alkenes, ozonolysis, alkynes and aluminium chloride. The later finals of the bank have none.",
  recap: "write",
  stages: {
    behind: {
      label:
        "Hydroxide comes to carbon from the side opposite to bromine. The three other groups lean to the left before and to the right after, like an umbrella that turns inside out.",
      draw: behind,
    },
    flat: {
      label:
        "A flat carbocation. Hydroxide can come from the left or from the right. On the right the bromide ion is still near, so a little more of the inverted product forms.",
      draw: flat,
    },
    hills: {
      label:
        "Energy along the reaction. SN2 has one hill. SN1 has a high hill, a valley for the carbocation, and a lower hill.",
      draw: hills,
    },
    compare: {
      head: ["", "$S_N1$", "$S_N2$"],
      rows: [
        ["Steps", "two", "one"],
        ["Rate", "$k[RX]$", "$k[RX][Nu^-]$"],
        ["Halide", "tertiary", "methyl, primary"],
        ["Product", "nearly racemic", "inverted"],
        ["Solvent", "polar protic", "polar aprotic"],
      ],
    },
    alkenes: {
      label:
        "But-2-ene twice. In the cis form both methyl groups are on the upper side and push each other. In the trans form they are on opposite sides.",
      draw: alkenes,
    },
    cut: {
      label:
        "The double bond of 2-methylbut-2-ene is cut by ozone and then zinc with water. Each carbon atom gets an oxygen: propanone and ethanal.",
      draw: cut,
    },
    more: {
      points: [
        "1-alkyne to 2-alkyne: hot alcoholic $\\mathrm{KOH}$",
        "2-alkyne to 1-alkyne: $\\mathrm{Na NH_2}$, then water",
        "Benzene with $\\mathrm{Cl_2}$: needs anhydrous $\\mathrm{AlCl_3}$",
      ],
    },
    write: {
      steps: [
        "$S_N2$: attack from behind, inversion",
        "$S_N1$: flat cation, two sides, a little more inversion",
        "Alkenes: more alkyl groups and trans are more stable",
        "Ozonolysis: cut $\\mathrm{C{=}C}$, put O on both ends",
        "Reagents above the arrow, names below the products",
      ],
    },
  },
  scenes: [
    {
      id: "behind",
      title: "Attack from behind",
      lines: [
        {
          say: "Bromine sits on a carbon atom, and hydroxide wants its place. Hydroxide is a nucleophile: it brings an electron pair.",
          cue: "behind:attack,before,leave",
        },
        {
          say: "Bromine is in the way on its side. So hydroxide comes from behind, and pushes bromide out at the same moment.",
          cue: "behind:attack,leave",
        },
        {
          say: "The other three groups turn over, like an umbrella in the wind. This is inversion.",
          cue: "behind:before,after",
        },
        {
          say: "Two particles meet in the only step. So this is S N two, and both concentrations count.",
          text: "Two particles meet in the only step. So this is $S_N2$, and both concentrations count.",
          cue: "hills:one",
          formula: "\\text{rate} = k[RX][Nu^-]",
        },
      ],
    },
    {
      id: "flat",
      title: "First leave, then attack",
      lines: [
        {
          say: "On a tertiary carbon, three big groups block the way. There, bromide leaves first, and a carbocation remains.",
          cue: "hills:two",
          formula: "\\text{rate} = k[RX]",
        },
        {
          say: "Only this slow step sets the rate, with one particle: S N one.",
          text: "Only this slow step sets the rate, with one particle: $S_N1$.",
          cue: "hills:two",
        },
        {
          say: "The cation is flat. The nucleophile can come from both sides, and that gives a mixture of both mirror forms.",
          cue: "flat:cation,left,right",
          formula: "",
        },
        {
          say: "But bromide has not gone far. It still covers its side. So a little more comes from the other side, and the product is not fully racemic.",
          cue: "flat:leave,left",
        },
        {
          say: "Protic solvents such as water hold the nucleophile in a cage of hydrogen bonds. That slows S N two. Aprotic ones such as acetone leave it free.",
          text: "Protic solvents such as water hold the nucleophile in a cage of hydrogen bonds. That slows $S_N2$. Aprotic ones such as acetone leave it free.",
          cue: "compare:5",
        },
      ],
      stop: {
        question:
          "You double the concentration of $\\mathrm{OH^-}$ in an $S_N1$ reaction. What happens to the rate?",
        say: "You double the concentration of hydroxide in an S N one reaction. What happens to the rate?",
        choices: [
          "It doubles, because more particles meet",
          "It stays the same, because the slow step needs no hydroxide",
          "It becomes four times as fast",
          "It halves, because the cation is used up",
        ],
        answer: 1,
        because:
          "Hydroxide comes only after the slow step. So it is not in the rate law.",
      },
    },
    {
      id: "alkenes",
      title: "Alkenes",
      lines: [
        {
          say: "In a cis alkene, both big groups are on the same side. They push each other, and that costs energy.",
          cue: "alkenes:cis,push",
        },
        {
          say: "In the trans form they are far apart. So trans is more stable.",
          cue: "alkenes:trans",
        },
        {
          say: "More alkyl groups also help. Their C H bonds share electrons with the double bond. This is hyperconjugation.",
          text: "More alkyl groups also help. Their C-H bonds share electrons with the double bond. This is hyperconjugation.",
          cue: "alkenes:cis,trans",
        },
        {
          say: "Ozone cuts a double bond. Then zinc and water give each of the two carbon atoms an oxygen.",
          cue: "cut:alkene,cut,ozone",
        },
        {
          say: "So this alkene gives propanone and ethanal. To go back, take the oxygens away and join the two carbon atoms.",
          cue: "cut:products,alkene",
        },
      ],
      stop: {
        question:
          "Ozonolysis gives only propanone, two moles from each mole of alkene. Which alkene was it?",
        say: "Ozonolysis gives only propanone, two moles from each mole of the alkene. Which alkene was it?",
        choices: [
          "2,3-dimethylbut-2-ene",
          "Hex-3-ene",
          "2-methylpropene",
          "Hex-2-ene",
        ],
        answer: 0,
        because:
          "Join two $\\mathrm{(CH_3)_2C}$ parts with a double bond: $\\mathrm{(CH_3)_2C{=}C(CH_3)_2}$. Hex-3-ene gives two moles of propanal.",
      },
    },
    {
      id: "alkynes",
      title: "Alkynes and aluminium chloride",
      lines: [
        {
          say: "Hot potassium hydroxide in alcohol moves a triple bond from the end into the chain, because it is more stable there.",
          cue: "more:1",
          formula: "\\mathrm{C_2H_5C{\\equiv}CH \\to CH_3C{\\equiv}CCH_3}",
        },
        {
          say: "Sodium amide does the opposite. It is so strong that it takes the acidic hydrogen of the end alkyne and keeps it as a salt. Water then sets it free.",
          cue: "more:2",
          formula: "\\mathrm{CH_3C{\\equiv}CCH_3 \\to C_2H_5C{\\equiv}CH}",
        },
        {
          say: "Benzene has many electrons, but chlorine alone does not attack it. Aluminium chloride takes a chloride away and leaves a strong electrophile.",
          cue: "more:3",
          formula: "\\mathrm{Cl_2 + AlCl_3 \\to Cl^+ + AlCl_4^-}",
        },
        {
          say: "It has to be dry. Water would give aluminium its lone pair and destroy it.",
          cue: "more:3",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw the attack from behind, with the groups turned over.",
          cue: "write:1",
          formula: "",
        },
        {
          say: "For S N one, draw the flat cation and explain why one side gets a little less.",
          text: "For $S_N1$, draw the flat cation and explain why one side gets a little less.",
          cue: "write:2",
        },
        {
          say: "For stability, name the reason: push, or hyperconjugation.",
          cue: "write:3",
        },
        {
          say: "For ozonolysis, show both parts with their oxygen.",
          cue: "write:4",
        },
        {
          say: "And never forget the reagents and the names.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const a = rand.of([2, 3, 4]);
    const b = rand.of([2, 3, 5]);
    const c = rand.of([2, 3, 4]);
    const d = rand.of([2, 5]);
    const alkenes = [
      ["Hex-3-ene", "only propanal, $\\mathrm{C_2H_5CHO}$"],
      ["Pent-2-ene", "ethanal and propanal"],
      ["2-methylpropene", "propanone and methanal"],
      ["But-1-ene", "propanal and methanal"],
    ];
    const [alkene, gives] = rand.of(alkenes);
    const reasons: Record<string, string> = {
      "Hex-3-ene": "$\\mathrm{C_2H_5CH{=}CHC_2H_5}$",
      "Pent-2-ene": "$\\mathrm{CH_3CH{=}CHC_2H_5}$",
      "2-methylpropene": "$\\mathrm{(CH_3)_2C{=}CH_2}$",
      "But-1-ene": "$\\mathrm{C_2H_5CH{=}CH_2}$",
    };
    return [
      number(
        `In an $S_N2$ reaction, the concentration of the haloalkane becomes ${a} times and that of the nucleophile ${b} times as large. How many times faster is the reaction?`,
        a * b,
        "times",
        `The rate is $k[RX][Nu^-]$, so it grows by $${a} \\times ${b} = ${a * b}$.`,
        1,
      ),
      number(
        `In an $S_N1$ reaction, the concentration of the haloalkane becomes ${c} times and that of the nucleophile ${d} times as large. How many times faster is the reaction?`,
        c,
        "times",
        `The rate is $k[RX]$. The nucleophile comes after the slow step, so only the ${c} counts.`,
        1,
      ),
      sort(
        rand,
        "$S_N1$ or $S_N2$?",
        {
          $S_N1$: [
            "A flat carbocation forms",
            "Tertiary haloalkanes prefer it",
            "The product is nearly racemic",
          ],
          $S_N2$: [
            "The configuration is inverted",
            "Both particles are in the rate law",
          ],
        },
        "One step from behind: inversion and two particles. Two steps with a cation: both sides, and only the haloalkane in the rate law.",
      ),
      order(
        rand,
        "Put the alkenes in the order of stability, the least stable first.",
        [
          "Ethene",
          "Propene",
          "cis-but-2-ene",
          "trans-but-2-ene",
          "2,3-dimethylbut-2-ene",
        ],
        "They have no, one, two, two and four alkyl groups on the double bond. Of the two forms of but-2-ene, trans is more stable.",
      ),
      choice(
        rand,
        `An alkene gives ${gives} with ozone and then zinc and water. Which one is it?`,
        [
          alkene,
          ...alkenes.map(([one]) => one).filter((one) => one !== alkene),
        ],
        `Take the oxygens away and join the two carbon atoms: ${reasons[alkene]}.`,
      ),
      order(
        rand,
        "Put the steps in order in which 2-bromo-2-methylpropane reacts with water.",
        [
          "The bond to bromine breaks slowly",
          "A flat carbocation is there",
          "Water attacks with a lone pair",
          "A proton leaves, and the alcohol remains",
        ],
        "It is a tertiary haloalkane, so it reacts by $S_N1$. Water is the nucleophile, and it still has a proton too many after the attack.",
      ),
      choice(
        rand,
        "Which solvent makes the $S_N2$ reaction of an anion fastest?",
        [
          "Acetone, because it does not cage the anion",
          "Water, because it is the most polar",
          "Methanol, because it forms hydrogen bonds",
          "Hexane, because it is nonpolar",
        ],
        "A polar aprotic solvent dissolves the salt but leaves the anion free. Water and methanol surround it with hydrogen bonds. Hexane does not dissolve the salt.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Compare the stereochemistry of $S_N1$ and $S_N2$ for a haloalkane whose carbon atom has four different groups. Why is the product of $S_N1$ not completely racemic?",
      guide: [
        [
          1,
          "$S_N2$: the nucleophile comes from the side opposite to the halogen, in one step",
        ],
        [1, "So the configuration is inverted, shown with a drawing"],
        [
          1,
          "$S_N1$: a flat carbocation, attacked from both sides, gives both mirror forms",
        ],
        [
          1,
          "The halide is still near and covers its side, so there is a little more of the inverted form",
        ],
      ],
      figure: {
        label: "Attack from behind and inversion of the three other groups.",
        draw: behind,
      },
    }),
    (rand) => {
      const [products, name, structure] = rand.of([
        [
          "one mole of propanone and one mole of ethanal",
          "2-methylbut-2-ene",
          "(CH_3)_2C{=}CHCH_3",
        ],
        [
          "one mole of butanone and one mole of methanal",
          "2-methylbut-1-ene",
          "CH_2{=}C(CH_3)C_2H_5",
        ],
        [
          "one mole of ethanal and one mole of propanal",
          "pent-2-ene",
          "CH_3CH{=}CHC_2H_5",
        ],
      ]);
      return {
        ask: `One mole of an alkene gives ${products} on ozonolysis with zinc and water. Find its structure and its name, and write the reaction.`,
        guide: [
          [
            1,
            "Ozone cuts the double bond, and each of its carbon atoms becomes a $\\mathrm{C{=}O}$ group",
          ],
          [
            1,
            `Without the oxygens the two parts join to $\\mathrm{${structure}}$, ${name}`,
          ],
          [
            1,
            "The reaction, with 1. $\\mathrm{O_3}$ and 2. $\\mathrm{Zn/H_2O}$ above the arrow",
          ],
        ],
      };
    },
  ],
  past: {
    test: [],
    final: [
      "410347b9-34cd-487e-a575-a4bd41da22e4",
      "fa58d6c0-c442-42a5-8010-20d6c59acc9b",
      "c555f47d-8a60-4753-824a-de362bfa78e2",
      "06b36577-3983-46ca-b775-b4f25c192e6a",
      "8e0263cd-2b28-487d-b8d8-ef26cd4de83b",
      "c78b196f-0964-4bb4-a46e-9bd6bcde4ac9",
    ],
  },
};
export default lesson;
