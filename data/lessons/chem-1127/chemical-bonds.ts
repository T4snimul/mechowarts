import {
  arrow,
  circle,
  dot,
  line,
  path,
  text,
  type Draw,
} from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { around, bond, lone, molecule } from "./parts-chem1127-b";

/** The Born-Haber cycle of sodium chloride. Not to scale. */
const cycle = (
  values: [string, string, string, string, string, string],
): Draw => {
  const [sub, ion, split, gain, grid, form] = values;
  return [
    line(20, 300, 365, 300, { part: "start sub form" }),
    text(135, 278, "Na(s) + ½Cl_2(g)", { part: "start sub form" }),
    line(20, 215, 365, 215, { part: "sub ion" }),
    text(135, 193, "Na(g) + ½Cl_2(g)", { part: "sub ion" }),
    line(6, 130, 365, 130, { part: "ion split" }),
    text(6, 108, "Na^+(g) + e^- + ½Cl_2(g)", {
      part: "ion split",
      at: "start",
    }),
    line(20, 46, 668, 46, { part: "split gain" }),
    text(135, 24, "Na^+(g) + e^- + Cl(g)", { part: "split gain" }),
    line(436, 150, 668, 150, { part: "gain grid" }),
    text(530, 128, "Na^+(g) + Cl^-(g)", { part: "gain grid" }),
    line(20, 390, 668, 390, { part: "grid form" }),
    text(135, 368, "NaCl(s)", { part: "grid form" }),
    arrow(330, 296, 330, 221, { part: "sub", tone: "action" }),
    text(344, 258, sub, { part: "sub", tone: "action", at: "start" }),
    arrow(330, 211, 330, 136, { part: "ion", tone: "action" }),
    text(344, 173, ion, { part: "ion", tone: "action", at: "start" }),
    arrow(330, 126, 330, 52, { part: "split", tone: "action" }),
    text(344, 89, split, { part: "split", tone: "action", at: "start" }),
    arrow(650, 50, 650, 144, { part: "gain", tone: "action" }),
    text(634, 89, gain, { part: "gain", tone: "action", at: "end" }),
    arrow(650, 154, 650, 384, { part: "grid", tone: "action" }),
    text(634, 268, grid, { part: "grid", tone: "action", at: "end" }),
    arrow(330, 304, 330, 384, { part: "form", tone: "action" }),
    text(344, 345, form, { part: "form", tone: "action", at: "start" }),
  ];
};
const born = cycle([
  "S +107",
  "IE +496",
  "½D +122",
  "EA −349",
  "U = −787",
  "ΔH_f −411",
]);

/** One lobe of a p orbital, from its atom to the tip. */
const lobe = (x: number, y: number, angle: number, part: string) => {
  const [ax, ay] = around(x, y, 128, angle + 26);
  const [bx, by] = around(x, y, 128, angle - 26);
  return path(`M${x} ${y}C${ax} ${ay} ${bx} ${by} ${x} ${y}z`, {
    part,
    tone: part === "sigma" ? "action" : "ink",
  });
};
const overlaps: Draw = [
  lobe(90, 190, 0, "sigma"),
  lobe(90, 190, 180, "sigma"),
  lobe(230, 190, 180, "sigma"),
  lobe(230, 190, 0, "sigma"),
  dot(90, 190, { part: "sigma" }),
  dot(230, 190, { part: "sigma" }),
  text(160, 330, "σ: end to end", { part: "sigma" }),
  lobe(480, 190, 90, "pi"),
  lobe(480, 190, 270, "pi"),
  lobe(566, 190, 90, "pi"),
  lobe(566, 190, 270, "pi"),
  dot(480, 190, { part: "pi" }),
  dot(566, 190, { part: "pi" }),
  line(488, 190, 558, 190, { part: "pi", tone: "soft" }),
  path("M494 122H552M494 258H552", {
    part: "pi",
    tone: "action",
    dashed: true,
  }),
  text(523, 330, "π: side by side", { part: "pi" }),
];

const octet: Draw = [
  molecule(150, 190, 105, 3, 0, "B", "F", { part: "few" }),
  text(150, 350, "3 pairs: 6 e^-", { part: "few", tone: "action" }),
  molecule(480, 175, 130, 7, 0, "I", "F", { part: "many" }),
  text(480, 370, "7 pairs: 14 e^-", { part: "many", tone: "action" }),
];

/** o-Nitrophenol, and two molecules of water. */
const hydrogen: Draw = [
  // The ring, with every second bond double.
  path("M212 169L150 133L88 169V241L150 277L212 241z", { part: "inside" }),
  path("M200 176V234M150 263L100 234M100 176L150 147", { part: "inside" }),
  bond(212, 169, 275, 133, { part: "inside", from: 0 }),
  text(275, 133, "O", { part: "inside" }),
  bond(275, 133, 337, 169, { part: "inside" }),
  text(337, 169, "H", { part: "inside" }),
  bond(212, 241, 275, 277, { part: "inside", from: 0 }),
  text(275, 277, "N", { part: "inside" }),
  text(247, 293, "+", { part: "inside", small: true }),
  bond(275, 277, 337, 241, { part: "inside" }),
  text(337, 241, "O", { part: "inside" }),
  text(361, 232, "−", { part: "inside", small: true }),
  bond(275, 277, 275, 345, { part: "inside", order: 2 }),
  text(275, 345, "O", { part: "inside" }),
  line(337, 190, 337, 220, {
    part: "inside bridge",
    tone: "action",
    dashed: true,
  }),
  text(150, 395, "inside", { part: "inside" }),
  text(450, 110, "O", { part: "between" }),
  lone(450, 110, 150, { part: "between" }),
  lone(450, 110, 225, { part: "between" }),
  bond(450, 110, ...around(450, 110, 68, 60), { part: "between" }),
  text(...around(450, 110, 68, 60), "H", { part: "between" }),
  bond(450, 110, ...around(450, 110, 68, -44.5), { part: "between" }),
  text(...around(450, 110, 68, -44.5), "H", { part: "between" }),
  line(...around(450, 110, 90, -44.5), ...around(450, 110, 142, -44.5), {
    part: "between bridge",
    tone: "action",
    dashed: true,
  }),
  text(...around(450, 110, 186, -44.5), "O", { part: "between" }),
  // One lone pair of this oxygen points at the hydrogen.
  [135.5, 210.5].map((angle) =>
    lone(...around(450, 110, 186, -44.5), angle, { part: "between" }),
  ),
  [45, -59.5].map((angle) => {
    const [x, y] = around(450, 110, 186, -44.5);
    return [
      bond(x, y, ...around(x, y, 68, angle), { part: "between" }),
      text(...around(x, y, 68, angle), "H", { part: "between" }),
    ];
  }),
  text(560, 395, "between", { part: "between" }),
];

const metal: Draw = [
  [0, 1, 2].map((row) =>
    [0, 1, 2, 3, 4].map((column) =>
      circle(110 + column * 115, 90 + row * 115, 34, "+", { part: "ions" }),
    ),
  ),
  [0, 1].map((row) =>
    [0, 1, 2, 3].map((column) =>
      dot(167 + column * 115, 147 + row * 115 + (column % 2 ? 10 : -10), {
        part: "sea",
        tone: "action",
      }),
    ),
  ),
  path("M50 32H620M50 378H620", { part: "sea", moves: true }),
];

const lesson: Lesson = {
  id: "chemical-bonds",
  course: "Chem 1127",
  title: "Chemical bonds: ionic, covalent, metallic and hydrogen",
  topics: ["Different types of chemical bonds and their properties"],
  asked:
    "In four of the five finals of the bank (2022 to 2025), with ten questions for 2 to 5 marks. The Born-Haber cycle came twice, and the hydrogen bond three times.",
  recap: "write",
  stages: {
    kinds: {
      head: ["Bond", "Electrons", "Properties"],
      rows: [
        [
          "Ionic",
          "given and taken",
          "hard, high melting, conducts when molten",
        ],
        ["Covalent", "shared in pairs", "mostly low melting, no conduction"],
        ["Metallic", "free for all", "conducts, bends, shines"],
      ],
    },
    born: {
      label:
        "Born-Haber cycle of sodium chloride, not to scale. From the elements up: sublimation plus 107, ionization plus 496, half the dissociation of chlorine plus 122. Down again: electron affinity minus 349 and the lattice energy minus 787, to solid sodium chloride. The direct way down is the heat of formation, minus 411.",
      draw: born,
    },
    factors: {
      points: [
        "High ionization energy: nobody gives electrons away",
        "Similar and high electronegativity",
        "Small atoms: the shared pair is close to both nuclei",
        "Unpaired electrons, and orbitals that overlap well",
      ],
    },
    overlaps: {
      label:
        "Left: two p orbitals meet end to end on the line between the atoms, a sigma bond. Right: two p orbitals stand side by side and meet above and below that line, a pi bond.",
      draw: overlaps,
    },
    octet: {
      label:
        "Boron trifluoride has three bonds and six electrons around boron. Iodine heptafluoride has seven bonds and fourteen electrons around iodine.",
      draw: octet,
    },
    hydrogen: {
      label:
        "Left: in ortho nitrophenol the hydrogen of the OH group points at an oxygen of the nitro group beside it. Right: a hydrogen of one water molecule points at a lone pair on the oxygen of another.",
      draw: hydrogen,
    },
    metal: {
      label:
        "Rows of positive metal ions with free electrons moving between them.",
      draw: metal,
    },
    write: {
      steps: [
        "Bond: a force that holds atoms together and lowers the energy",
        "Ionic: transfer, lattice, properties",
        "Cycle: $\\Delta H_f = S + IE + \\frac{1}{2}D + EA + U$",
        "$\\sigma$ end to end, $\\pi$ side by side",
        "Hydrogen bond: H on N, O or F, inside or between",
      ],
    },
  },
  scenes: [
    {
      id: "join",
      title: "Why atoms join",
      lines: [
        {
          say: "A chemical bond is the force that holds atoms together. They join because together they have less energy than alone.",
          cue: "kinds",
        },
        {
          say: "In an ionic bond, a metal gives electrons to a nonmetal. The ions attract each other on all sides, so they build a hard crystal.",
          cue: "kinds:1",
        },
        {
          say: "In a covalent bond, two atoms share pairs of electrons.",
          cue: "kinds:2",
        },
        {
          say: "In a metal, the outer electrons belong to nobody. They form a sea around the positive ions.",
          cue: "metal:ions,sea",
        },
        {
          say: "These free electrons carry charge and heat through the metal. That is why metals conduct both so well.",
          cue: "metal:sea",
        },
      ],
    },
    {
      id: "born",
      title: "The Born-Haber cycle",
      lines: [
        {
          say: "How strong is an ionic crystal? We can't measure that directly. So we go around it in steps.",
          cue: "born:start,form",
        },
        {
          say: "Turn sodium into a gas. Take an electron from each atom. Split half a molecule of chlorine. All of this costs energy.",
          cue: "born:sub,ion,split",
          formula: "107 + 496 + 122 = 725\\ \\text{kJ}",
        },
        {
          say: "Chlorine takes the electron and gives a part back.",
          cue: "born:gain",
          formula: "725 - 349 = 376\\ \\text{kJ}",
        },
        {
          say: "Then the ions fall into the crystal. This is the lattice energy, and it pays for everything.",
          cue: "born:grid",
          formula: "U = -411 - 376 = -787",
        },
        {
          say: "Both ways lead from the same start to the same end. So their energies are equal. That is Hess's law.",
          cue: "born",
          formula: "\\Delta H_f = S{+}IE{+}\\tfrac{1}{2}D{+}EA{+}U",
        },
      ],
      stop: {
        question: "What changes in the cycle for $\\mathrm{CaCl_2}$?",
        say: "What changes in the cycle for calcium chloride?",
        choices: [
          "Two ionization energies, a whole $D$ and twice $EA$",
          "Twice every term of the cycle for NaCl",
          "Two ionization energies, but still $\\frac{1}{2}D$ and one $EA$",
          "Only the lattice energy",
        ],
        answer: 0,
        because:
          "Calcium loses two electrons, one after the other. Two chlorine atoms are needed: one whole molecule is split, and each atom takes an electron.",
      },
    },
    {
      id: "covalent",
      title: "The covalent bond",
      lines: [
        {
          say: "Atoms share when neither wants to give. Four things favour that.",
          cue: "factors",
        },
        {
          say: "A small cation with a high charge also pulls the electrons of its partner back. So beryllium chloride is mostly covalent, and magnesium chloride ionic.",
          cue: "factors:3",
        },
        {
          say: "If two orbitals meet end to end, on the line between the atoms, that is a sigma bond. It is strong.",
          cue: "overlaps:sigma",
        },
        {
          say: "If they meet side by side, above and below the line, it is a pi bond. It is weaker, and comes only after a sigma bond.",
          cue: "overlaps:pi",
        },
        {
          say: "Not everybody ends with eight electrons. Boron has only six here, and iodine has fourteen.",
          cue: "octet:few,many",
        },
      ],
      stop: {
        question:
          "What does the double bond of ethene, $\\mathrm{C_2H_4}$, consist of?",
        say: "What does the double bond of ethene consist of?",
        choices: [
          "Two $\\sigma$ bonds",
          "Two $\\pi$ bonds",
          "One $\\sigma$ and one $\\pi$ bond",
          "One $\\sigma$ bond and one lone pair",
        ],
        answer: 2,
        because:
          "There is room for only one overlap on the line between the atoms. The second pair has to meet above and below it.",
      },
    },
    {
      id: "hydrogen",
      title: "The hydrogen bond",
      lines: [
        {
          say: "Oxygen pulls the shared electrons away from hydrogen. The hydrogen is left a little positive, and a lone pair of another atom attracts it.",
          cue: "hydrogen:between,bridge",
        },
        {
          say: "Between two molecules we call it intermolecular. It holds water together, so water boils at a high temperature.",
          cue: "hydrogen:between",
        },
        {
          say: "Inside one molecule it is intramolecular. In ortho nitrophenol, the two groups are neighbours and close a ring.",
          cue: "hydrogen:inside,bridge",
        },
        {
          say: "So this hydrogen is busy already, and water can't hold it well. That is why ortho nitrophenol dissolves less than the other two.",
          cue: "hydrogen:inside",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define the bond by force and by energy.",
          cue: "write:1",
        },
        {
          say: "For ionic compounds, argue with the lattice. Potassium hydroxide dissolves a little better than sodium hydroxide, because the bigger ion holds more weakly.",
          cue: "write:2",
        },
        {
          say: "Draw the cycle with states and names, up for energy taken in and down for energy given out.",
          cue: "write:3",
        },
        {
          say: "Draw both overlaps. The picture earns as much as the words.",
          cue: "write:4",
        },
        {
          say: "For the hydrogen bond, give one example of each kind.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [salt, metalName, halogen, form, s, ie, half, ea] = rand.of([
      ["NaBr", "sodium", "bromine", -361, 107, 496, 112, -325],
      ["KBr", "potassium", "bromine", -394, 89, 419, 112, -325],
      ["KI", "potassium", "iodine", -328, 89, 419, 107, -295],
      ["LiF", "lithium", "fluorine", -617, 159, 520, 79, -328],
    ] as const);
    const up = s + ie + half + ea;
    const [two, m, form2, s2, ie1, ie2] = rand.of([
      ["CaCl_2", "calcium", -796, 178, 590, 1145],
      ["SrCl_2", "strontium", -829, 164, 549, 1064],
      ["BaCl_2", "barium", -859, 180, 503, 965],
    ] as const);
    const up2 = s2 + ie1 + ie2 + 243 - 2 * 349;
    const [formula, bonds] = rand.of([
      ["BeCl_2", 2],
      ["AlCl_3", 3],
      ["PCl_5", 5],
      ["SF_6", 6],
    ] as const);
    const [organic, singles, pis] = rand.of([
      ["ethyne, $\\mathrm{HC{\\equiv}CH}$", 3, 2],
      ["propene, $\\mathrm{CH_2{=}CH{-}CH_3}$", 8, 1],
      ["hydrogen cyanide, $\\mathrm{HC{\\equiv}N}$", 2, 2],
      ["methanal, $\\mathrm{H_2C{=}O}$", 3, 1],
    ] as const);
    return [
      number(
        `For ${salt} in kJ/mol: heat of formation ${form}, sublimation of ${metalName} +${s}, its ionization energy +${ie}, making one mole of ${halogen} atoms +${half}, their electron affinity ${ea}. What is the lattice energy, with its sign?`,
        form - up,
        "kJ/mol",
        `The steps to the ions take ${s} + ${ie} + ${half} − ${-ea} = ${up}. So $U = ${form} - ${up} = ${form - up}$ kJ/mol.`,
      ),
      number(
        `For $\\mathrm{${two}}$ in kJ/mol: heat of formation ${form2}, sublimation of ${m} +${s2}, ionization energies +${ie1} and +${ie2}, dissociation of $\\mathrm{Cl_2}$ +243, electron affinity −349 for each chlorine atom. What is the lattice energy, with its sign?`,
        form2 - up2,
        "kJ/mol",
        `${s2} + ${ie1} + ${ie2} + 243 − 2 × 349 = ${up2}. So $U = ${form2} - ${up2} = ${form2 - up2}$ kJ/mol. The electron affinity counts twice, and $D$ is whole.`,
      ),
      number(
        `How many electrons surround the central atom of a single molecule of $\\mathrm{${formula}}$?`,
        2 * bonds,
        "electrons",
        `${bonds} bonds with 2 electrons each make ${2 * bonds}, and the central atom has no lone pair. So it does not follow the octet rule.`,
      ),
      number(
        `How many $\\sigma$ bonds are in one molecule of ${organic}?`,
        singles,
        "bonds",
        `Every bond, single, double or triple, has exactly one $\\sigma$ bond: ${singles}. ${pis === 1 ? "The other one is a $\\pi$ bond." : "The other two are $\\pi$ bonds."}`,
      ),
      sort(
        rand,
        "Is the most important hydrogen bond inside one molecule, or between molecules?",
        {
          Intramolecular: ["o-nitrophenol", "Salicylaldehyde"],
          Intermolecular: ["Water", "Hydrogen fluoride", "p-nitrophenol"],
        },
        "Only groups that are neighbours in the same molecule reach each other. In the para position they are too far apart.",
      ),
      sort(
        rand,
        "Which kind of solid is it?",
        {
          Ionic: [
            "Conducts when it is molten, but not as a solid",
            "Hard and brittle, with a high melting point",
          ],
          Metallic: [
            "Conducts as a solid",
            "Can be hammered flat without breaking",
          ],
        },
        "In an ionic solid every ion has a fixed place. In a metal the electrons move, and the layers can slide without breaking the bond.",
      ),
      choice(
        rand,
        "Why does o-nitrophenol dissolve less in water than p-nitrophenol?",
        [
          "Its OH is already bonded to the group beside it, so it bonds less with water",
          "It has no OH group that could form hydrogen bonds",
          "Its molecules hold together by hydrogen bonds between them",
          "It is an ionic compound with a strong lattice",
        ],
        "The bond inside the molecule uses the hydrogen that water would need. In the para form it is free.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Draw the Born-Haber cycle for sodium bromide, starting from solid sodium and liquid bromine. Name every term, and write the equation for the lattice energy.",
      guide: [
        [
          1,
          "Start with $\\mathrm{Na(s)} + \\frac{1}{2}\\mathrm{Br_2(l)}$ and end with $\\mathrm{NaBr(s)}$; the direct way is $\\Delta H_f$",
        ],
        [1, "Up: sublimation of sodium $S$, and its ionization energy $IE$"],
        [
          1,
          "Up: making bromine atoms from the liquid. Down: their electron affinity $EA$",
        ],
        [
          1,
          "Down: the lattice energy $U = \\Delta H_f - (S + IE + \\Delta H_{atom} + EA)$, with $EA$ negative",
        ],
      ],
      figure: {
        label:
          "The same cycle for sodium chloride. With bromine, the step that makes the atoms starts from a liquid.",
        draw: born,
      },
    }),
    () => ({
      ask: "What is a hydrogen bond? Explain the two kinds, with a drawing of one example each, and say what they do to the boiling point and to the solubility in water.",
      guide: [
        [
          1,
          "Attraction between a hydrogen on N, O or F, which is a little positive, and a lone pair of another such atom",
        ],
        [
          1,
          "Intermolecular: between molecules, such as water or p-nitrophenol. It raises the boiling point and helps to dissolve in water",
        ],
        [
          1,
          "Intramolecular: inside one molecule, such as o-nitrophenol. It lowers both",
        ],
        [1, "Drawings with the hydrogen bond as a dashed line"],
      ],
      figure: {
        label: "o-Nitrophenol with a bond inside, and two water molecules.",
        draw: hydrogen,
      },
    }),
  ],
  past: {
    test: [],
    final: [
      "e98de277-e75b-477a-8592-7d73cebd56f0",
      "91fd8b0f-559b-4106-b891-61ae660904ea",
      "9e33843c-4eda-4f24-beaa-bfdb019a0896",
      "d5529861-adf7-4fd3-ad8e-4478feb58d48",
      "9e8a4f5d-2ac4-450d-b9dc-7098e6102a87",
      "08c90831-aadb-4008-8543-edb6f1f219a0",
    ],
  },
};
export default lesson;
