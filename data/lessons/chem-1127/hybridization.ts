import { arrow, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { around, bond, boxes, molecule, shapeNames } from "./parts-chem1127-b";

/** The outer electrons of carbon: as it is, excited, and mixed. */
const carbon: Draw = [
  text(20, 60, "alone", { part: "ground", at: "start" }),
  boxes(230, 60, [2], "2s", { part: "ground" }),
  boxes(330, 60, [1, 1, 0], "2p", { part: "ground" }),
  arrow(560, 80, 560, 190, { part: "excited", tone: "action" }),
  text(580, 135, "energy", { part: "excited", tone: "action", at: "start" }),
  text(20, 200, "excited", { part: "excited", at: "start" }),
  boxes(230, 200, [1], "2s", { part: "excited" }),
  boxes(330, 200, [1, 1, 1], "2p", { part: "excited" }),
  arrow(560, 220, 560, 330, { part: "mixed", tone: "action" }),
  text(580, 275, "mix", { part: "mixed", tone: "action", at: "start" }),
  text(20, 340, "mixed", { part: "mixed", at: "start" }),
  boxes(256, 340, [1, 1, 1, 1], "sp^3", { part: "mixed", tone: "action" }),
];

const three: Draw = [
  molecule(110, 170, 80, 2, 0, "Be", "Cl", { part: "sp" }),
  text(110, 330, "sp", { part: "sp", tone: "action" }),
  text(110, 375, "180°", { part: "sp" }),
  molecule(345, 180, 90, 3, 0, "B", "F", { part: "sp2" }),
  text(345, 330, "sp^2", { part: "sp2", tone: "action" }),
  text(345, 375, "120°", { part: "sp2" }),
  molecule(565, 170, 90, 4, 0, "C", "H", { part: "sp3" }),
  text(565, 330, "sp^3", { part: "sp3", tone: "action" }),
  text(565, 375, "109.5°", { part: "sp3" }),
];
const more: Draw = [
  molecule(115, 175, 92, 5, 0, "P", "Cl", { part: "five" }),
  text(115, 335, "sp^3d", { part: "five", tone: "action" }),
  text(115, 380, "90°, 120°", { part: "five" }),
  molecule(337, 175, 90, 6, 0, "S", "F", { part: "six" }),
  text(337, 335, "sp^3d^2", { part: "six", tone: "action" }),
  text(337, 380, "90°", { part: "six" }),
  molecule(562, 175, 100, 7, 0, "I", "F", { part: "seven" }),
  text(562, 335, "sp^3d^3", { part: "seven", tone: "action" }),
  text(562, 380, "72°, 90°", { part: "seven" }),
];

/** Phosphate, and ammonia with its lone pair. */
const counted: Draw = [
  molecule(170, 180, 105, 4, 0, "P", "O", { part: "phosphate" }).slice(0, 1),
  bond(170, 180, 170, 75, { part: "phosphate", order: 2 }),
  text(170, 75, "O", { part: "phosphate" }),
  (
    molecule(170, 180, 105, 4, 0, "P", "O^-", { part: "phosphate" })[1] as Draw
  ).slice(1),
  text(170, 335, "4 pairs, 4 bonds", { part: "phosphate" }),
  text(170, 380, "tetrahedron", { part: "phosphate", tone: "action" }),
  molecule(500, 180, 105, 4, 1, "N", "H", { part: "ammonia" }),
  text(500, 335, "4 pairs, 3 bonds", { part: "ammonia" }),
  text(500, 380, "pyramid", { part: "ammonia", tone: "action" }),
];

/** Ethene is flat, and ethyne is straight. */
const carbons: Draw = [
  bond(120, 170, 220, 170, { part: "ethene", order: 2 }),
  [120, 220].map((x) => [
    text(x, 170, "C", { part: "ethene" }),
    [60, 300].map((angle) => {
      const [hx, hy] = around(x, 170, 80, x === 120 ? 180 - angle : angle);
      return [
        bond(x, 170, hx, hy, { part: "ethene" }),
        text(hx, hy, "H", { part: "ethene" }),
      ];
    }),
  ]),
  text(170, 320, "sp^2 and π", { part: "ethene", tone: "action" }),
  text(170, 365, "flat", { part: "ethene" }),
  bond(450, 170, 550, 170, { part: "ethyne", order: 3 }),
  bond(450, 170, 375, 170, { part: "ethyne" }),
  bond(550, 170, 625, 170, { part: "ethyne" }),
  text(375, 170, "H", { part: "ethyne" }),
  text(450, 170, "C", { part: "ethyne" }),
  text(550, 170, "C", { part: "ethyne" }),
  text(625, 170, "H", { part: "ethyne" }),
  text(500, 320, "sp and 2 π", { part: "ethyne", tone: "action" }),
  text(500, 365, "straight", { part: "ethyne" }),
];

const lesson: Lesson = {
  id: "hybridization",
  course: "Chem 1127",
  title: "Hybridization: mixed orbitals and the shapes they give",
  topics: ["Hybridization"],
  asked:
    "Two questions in the five finals of the bank, for 3 marks each: the rules of hybridization (2024), and the hybridization and geometry of a given molecule and ion (2022).",
  recap: "write",
  stages: {
    carbon: {
      label:
        "The outer electrons of carbon in boxes. Alone: two in 2s and one each in two of the 2p boxes. Excited: one in each of the four boxes. Mixed: four equal sp3 boxes with one electron each.",
      draw: carbon,
    },
    rules: {
      points: [
        "Only orbitals of the same atom mix, with nearly the same energy",
        "As many hybrids come out as orbitals went in",
        "Hybrids of one kind have equal energy and shape",
        "They make $\\sigma$ bonds or hold lone pairs, never $\\pi$ bonds",
        "They point as far away from each other as they can",
      ],
    },
    three: {
      label:
        "Beryllium chloride with two sp hybrids is straight. Boron trifluoride with three sp2 hybrids is a flat triangle. Methane with four sp3 hybrids is a tetrahedron.",
      draw: three,
    },
    more: {
      label:
        "Phosphorus pentachloride with five hybrids is a trigonal bipyramid. Sulphur hexafluoride with six is an octahedron. Iodine heptafluoride with seven is a pentagonal bipyramid.",
      draw: more,
    },
    carbons: {
      label:
        "Ethene: two carbon atoms with a double bond and four hydrogen atoms in one plane. Ethyne: a straight row of hydrogen, carbon, a triple bond, carbon and hydrogen.",
      draw: carbons,
    },
    counted: {
      label:
        "The phosphate ion with four oxygen atoms at the corners of a tetrahedron. Ammonia with three bonds and a lone pair, a pyramid.",
      draw: counted,
    },
    write: {
      steps: [
        "$H = \\frac{1}{2}(V + M - C + A)$",
        "$H$ = 2, 3, 4, 5, 6, 7: $sp$, $sp^2$, $sp^3$, $sp^3d$, $sp^3d^2$, $sp^3d^3$",
        "Lone pairs: $H$ minus the atoms around it",
        "Draw the shape, and name it by its atoms",
      ],
    },
  },
  scenes: [
    {
      id: "why",
      title: "Four equal bonds",
      lines: [
        {
          say: "Carbon has only two single electrons. So it should make two bonds. But methane has four, and all are the same.",
          cue: "carbon:ground",
        },
        {
          say: "First, a little energy lifts one electron from two s to two p. Now there are four single electrons.",
          text: "First, a little energy lifts one electron from $2s$ to $2p$. Now there are four single electrons.",
          cue: "carbon:excited",
        },
        {
          say: "Then the one s orbital and the three p orbitals mix. Four new ones come out, all equal. This is hybridization.",
          text: "Then the one $s$ orbital and the three $p$ orbitals mix. Four new ones come out, all equal. This is hybridization.",
          cue: "carbon:mixed",
        },
        {
          say: "We call them s p three. A hybrid is fat on one side, so it overlaps better. The bonds pay back more than the lift cost.",
          text: "We call them $sp^3$. A hybrid is fat on one side, so it overlaps better. The bonds pay back more than the lift cost.",
          cue: "carbon:mixed,excited",
        },
      ],
    },
    {
      id: "rules",
      title: "The rules",
      lines: [
        {
          say: "Exams ask for the rules. Only orbitals of one atom mix, and their energies have to be close.",
          cue: "rules:1",
        },
        {
          say: "The number stays the same: three in, three out. And all three are equal.",
          cue: "rules:3",
        },
        {
          say: "Orbitals mix, and electrons don't. So a hybrid can hold a single electron, a lone pair, or start empty.",
          cue: "rules:3",
        },
        {
          say: "Hybrids make sigma bonds. Pi bonds come from p orbitals that did not mix, as in ethene and ethyne.",
          text: "Hybrids make $\\sigma$ bonds. $\\pi$ bonds come from $p$ orbitals that did not mix, as in ethene and ethyne.",
          cue: "carbons",
        },
        {
          say: "And hybrids turn away from each other. That gives the shape.",
          cue: "rules:5",
        },
      ],
      stop: {
        question: "One $s$ and two $p$ orbitals mix. What comes out?",
        say: "One s orbital and two p orbitals mix. What comes out?",
        choices: [
          "Two $sp^2$ hybrids, and one $p$ is left",
          "Three $sp^2$ hybrids, in a flat triangle",
          "Three $sp^2$ hybrids, in a pyramid",
          "One big $sp^2$ hybrid for all electrons",
        ],
        answer: 1,
        because:
          "Three orbitals went in, so three come out. The greatest distance for three is a flat triangle with 120 degrees. The third $p$ orbital did not take part.",
      },
    },
    {
      id: "shapes",
      title: "From two to seven",
      lines: [
        {
          say: "Two hybrids make a straight line, three a flat triangle, and four a tetrahedron.",
          cue: "three:sp,sp2,sp3",
        },
        {
          say: "From the third shell on, d orbitals are said to join. Five hybrids point to three corners around the middle, and to the top and bottom.",
          text: "From the third shell on, $d$ orbitals are said to join. Five hybrids point to three corners around the middle, and to the top and bottom.",
          cue: "more:five",
        },
        {
          say: "Six make an octahedron. Each bond is at right angles to its neighbours.",
          cue: "more:six",
        },
        {
          say: "Seven make a pentagonal bipyramid: five in a ring, one above and one below.",
          cue: "more:seven",
        },
      ],
    },
    {
      id: "count",
      title: "Find it for any molecule",
      lines: [
        {
          say: "You can count the hybrids. V is the number of outer electrons of the middle atom. M is the number of atoms with one bond, such as hydrogen or chlorine.",
          text: "You can count the hybrids. $V$ is the number of outer electrons of the middle atom. $M$ is the number of atoms with one bond, such as H or Cl.",
          cue: "write:1",
          formula: "H = \\tfrac{1}{2}(V + M - C + A)",
        },
        {
          say: "C is the charge of a cation, and A that of an anion. Oxygen makes two bonds, so it counts as zero in M.",
          text: "$C$ is the charge of a cation, and $A$ that of an anion. Oxygen makes two bonds, so it counts as zero in $M$.",
          cue: "write:1",
        },
        {
          say: "Phosphate has five outer electrons and a charge of minus three. That makes four hybrids for four oxygen atoms: a tetrahedron.",
          cue: "counted:phosphate",
          formula: "\\tfrac{1}{2}(5 + 0 + 3) = 4 \\;\\Rightarrow\\; sp^3",
        },
        {
          say: "In ammonia it is four again. But there are only three atoms, so one hybrid holds a lone pair.",
          cue: "counted:ammonia",
          formula: "\\tfrac{1}{2}(5 + 3) = 4 \\;\\Rightarrow\\; sp^3",
        },
        {
          say: "The hybridization counts the lone pair. The name of the shape does not. So ammonia is a pyramid.",
          cue: "counted:ammonia,phosphate",
        },
      ],
      stop: {
        question:
          "What are the hybridization and the shape of $\\mathrm{NO_3^-}$?",
        say: "What are the hybridization and the shape of the nitrate ion?",
        choices: [
          "$sp^3$, a pyramid",
          "$sp^3$, a tetrahedron",
          "$sp^2$, bent",
          "$sp^2$, a flat triangle",
        ],
        answer: 3,
        because:
          "$H = \\frac{1}{2}(5 + 0 + 1) = 3$. Three hybrids for three oxygen atoms, so no lone pair is left.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Write the formula, and say what each letter stands for.",
          cue: "write:1",
        },
        {
          say: "Name the hybridization that belongs to the number.",
          cue: "write:2",
        },
        {
          say: "Find the lone pairs.",
          cue: "write:3",
        },
        {
          say: "Then draw it, with wedges to the front and dashes to the back, and write the angle.",
          cue: "write:4",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [name, v, m, charge] = rand.of([
      ["SF_4", 6, 4, 0],
      ["ClF_3", 7, 3, 0],
      ["BrF_5", 7, 5, 0],
      ["XeF_4", 8, 4, 0],
      ["NH_2^-", 5, 2, -1],
      ["PF_6^-", 5, 6, -1],
    ] as const);
    const h = (v + m - charge) / 2;
    const [other, outer, around1, sign] = rand.of([
      ["XeF_2", 8, 2, 0],
      ["BrF_3", 7, 3, 0],
      ["IF_5", 7, 5, 0],
      ["H_2S", 6, 2, 0],
      ["ICl_4^-", 7, 4, -1],
    ] as const);
    const h2 = (outer + around1 - sign) / 2;
    const [ion, own, oxygens, negative] = rand.of([
      ["CO_3^{2-}", 4, 3, 2],
      ["ClO_3^-", 7, 3, 1],
      ["ClO_4^-", 7, 4, 1],
      ["SO_3", 6, 3, 0],
      ["SO_3^{2-}", 6, 3, 2],
    ] as const);
    const h3 = (own + negative) / 2;
    const shape = shapeNames[`${h3},${h3 - oxygens}`];
    const known = ["flat triangle", "pyramid", "tetrahedron", "T shape"];
    const minus = (c: number) => (c < 0 ? ` + ${-c}` : "");
    return [
      number(
        `How many hybrid orbitals does the central atom of $\\mathrm{${name}}$ use? It has ${v} outer electrons of its own.`,
        h,
        "orbitals",
        `$H = \\frac{1}{2}(${v} + ${m}${minus(charge)}) = ${h}$. ${m} of them make bonds${h > m ? `, and ${h - m === 1 ? "1 holds a lone pair" : `${h - m} hold lone pairs`}` : ""}.`,
        1,
      ),
      number(
        `How many lone pairs has the central atom of $\\mathrm{${other}}$? It has ${outer} outer electrons of its own.`,
        h2 - around1,
        "lone pairs",
        `$H = \\frac{1}{2}(${outer} + ${around1}${minus(sign)}) = ${h2}$, and ${around1} hybrids make bonds: $${h2} - ${around1} = ${h2 - around1}$.`,
        1,
      ),
      choice(
        rand,
        `Which shape has $\\mathrm{${ion}}$? Its central atom has ${own} outer electrons.`,
        [shape, ...known.filter((one) => one !== shape)].map(
          (one) => one[0].toUpperCase() + one.slice(1),
        ),
        `Oxygen counts as zero: $H = \\frac{1}{2}(${own}${negative ? ` + ${negative}` : ""}) = ${h3}$. ${oxygens} oxygen atoms leave ${h3 - oxygens || "no"} lone pair${h3 - oxygens === 1 ? "" : "s"}.`,
      ),
      sort(
        rand,
        "Which hybridization has the central atom, or each carbon atom?",
        {
          $sp$: ["$\\mathrm{BeCl_2}$", "$\\mathrm{C_2H_2}$"],
          "$sp^2$": ["$\\mathrm{BF_3}$", "$\\mathrm{C_2H_4}$"],
          "$sp^3$": ["$\\mathrm{H_2O}$", "$\\mathrm{C_2H_6}$"],
        },
        "Count $\\sigma$ bonds and lone pairs: two make $sp$, three $sp^2$ and four $sp^3$. $\\pi$ bonds don't count.",
      ),
      choice(
        rand,
        "Which sentence about hybridization is wrong?",
        [
          "One $s$ and three $p$ orbitals give three hybrids",
          "Hybrid orbitals can hold lone pairs",
          "The orbitals that mix belong to one atom",
          "Hybrids of one kind have the same energy",
        ],
        "The number of orbitals never changes: four go in, so four $sp^3$ hybrids come out.",
      ),
      order(
        rand,
        "Put the steps in order to find the shape of a molecule.",
        [
          "Write down the outer electrons of the middle atom",
          "Add one for each H or halogen atom, and correct for the charge",
          "Halve the sum: that many hybrids",
          "Subtract the atoms around it: lone pairs",
          "Name the shape from the places of the atoms",
        ],
        "The lone pairs need the number of hybrids, and the shape needs the lone pairs.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [formula, element, v, m] = rand.of([
        ["IF_7", "Iodine", 7, 7],
        ["SF_6", "Sulphur", 6, 6],
        ["PCl_5", "Phosphorus", 5, 5],
      ] as const);
      const names = {
        5: ["$sp^3d$", "trigonal bipyramid, 90° and 120°"],
        6: ["$sp^3d^2$", "octahedron, 90°"],
        7: ["$sp^3d^3$", "pentagonal bipyramid, 72° and 90°"],
      }[m];
      return {
        ask: `Find the hybridization of the central atom and the geometry of $\\mathrm{${formula}}$ and $\\mathrm{PO_4^{3-}}$. Show how you count.`,
        guide: [
          [
            1,
            "$H = \\frac{1}{2}(V + M - C + A)$, with outer electrons, atoms with one bond, and the charge",
          ],
          [
            1,
            `${element}: $H = \\frac{1}{2}(${v} + ${m}) = ${m}$, so ${names[0]} without a lone pair: ${names[1]}`,
          ],
          [
            1,
            "Phosphorus in $\\mathrm{PO_4^{3-}}$: $H = \\frac{1}{2}(5 + 0 + 3) = 4$, so $sp^3$ without a lone pair: tetrahedron, 109.5°",
          ],
        ],
      };
    },
    () => ({
      ask: "What is hybridization? Write down its rules, and use them to explain why methane has four equal bonds.",
      guide: [
        [
          1,
          "Mixing of orbitals of one atom, with nearly the same energy, to the same number of equal new orbitals",
        ],
        [
          1,
          "The hybrids make $\\sigma$ bonds or hold lone pairs, and point as far apart as possible. Orbitals mix, not electrons",
        ],
        [
          1,
          "Carbon: $2s^2\\,2p^2$, excited to $2s^1\\,2p^3$, then four $sp^3$ hybrids with one electron each",
        ],
        [1, "Four equal $\\sigma$ bonds with hydrogen, at 109.5°"],
      ],
      figure: {
        label: "The outer electrons of carbon alone, excited and mixed.",
        draw: carbon,
      },
    }),
  ],
  past: {
    test: [],
    final: [
      "bafc8d4a-eafb-4a1f-992e-5ea484cfc5db",
      "e0c4f3ef-c117-471c-8332-9cae07abf2e1",
    ],
  },
};
export default lesson;
