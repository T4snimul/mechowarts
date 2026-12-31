import {
  arrow,
  circle,
  dot,
  line,
  path,
  text,
  type Draw,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  arc,
  fillOrbitals,
  molecule,
  orbitalDiagram,
} from "./parts-chem1127-b";

/** Four pairs around the middle, with no, one and two lone pairs. */
const shapes: Draw = [
  molecule(115, 190, 100, 4, 0, "N", "H", { part: "ammonium" }),
  text(180, 90, "+", { part: "ammonium" }),
  text(115, 335, "109.5°", { part: "ammonium" }),
  text(115, 380, "NH_4^+", { part: "ammonium" }),
  molecule(340, 190, 100, 4, 1, "N", "H", { part: "ammonia" }),
  text(340, 335, "107°", { part: "ammonia", tone: "action" }),
  text(340, 380, "NH_3", { part: "ammonia" }),
  molecule(565, 190, 100, 4, 2, "O", "H", { part: "water" }),
  arc(565, 190, 44, 221, 319, { part: "water", tone: "action" }),
  text(565, 335, "104.5°", { part: "water", tone: "action" }),
  text(565, 380, "H_2O", { part: "water" }),
];

/** Dipole arrows of bonds that cancel, and of bonds that don't. */
const dipoles: Draw = [
  molecule(170, 180, 110, 4, 0, "C", "H", { part: "methane" }),
  text(170, 335, "CH_4", { part: "methane" }),
  text(170, 380, "nonpolar", { part: "methane" }),
  text(470, 70, "Cl", { part: "chloro" }),
  molecule(470, 180, 110, 4, 0, "C", "H", { part: "chloro" }).slice(0, 1),
  (
    molecule(470, 180, 110, 4, 0, "C", "H", { part: "chloro" })[1] as Draw
  ).slice(1),
  line(470, 156, 470, 94, { part: "chloro" }),
  arrow(604, 200, 604, 75, { part: "chloro", tone: "action" }),
  line(592, 186, 616, 186, { part: "chloro", tone: "action" }),
  text(624, 135, "μ", { part: "chloro", tone: "action", at: "start" }),
  text(470, 335, "CH_3Cl", { part: "chloro" }),
  text(470, 380, "polar", { part: "chloro" }),
];

const combine: Draw = [
  path(
    "M75 120C75 60 150 60 170 95C190 60 265 60 265 120C265 180 190 180 170 145C150 180 75 180 75 120z",
    {
      part: "plus",
      tone: "action",
    },
  ),
  dot(125, 120, { part: "plus" }),
  dot(215, 120, { part: "plus" }),
  text(170, 215, "bonding", { part: "plus" }),
  circle(420, 120, 52, [], { part: "minus" }),
  circle(560, 120, 52, [], { part: "minus" }),
  dot(420, 120, { part: "minus" }),
  dot(560, 120, { part: "minus" }),
  line(490, 45, 490, 190, { part: "minus", dashed: true }),
  text(490, 215, "antibonding", { part: "minus" }),
  line(90, 320, 210, 320, { part: "energy" }),
  text(75, 320, "1s", { part: "energy", at: "end" }),
  line(470, 320, 590, 320, { part: "energy" }),
  text(605, 320, "1s", { part: "energy", at: "start" }),
  line(280, 365, 400, 365, { part: "energy plus", tone: "action" }),
  text(414, 382, "σ", { part: "energy plus", at: "start", tone: "action" }),
  line(280, 270, 400, 270, { part: "energy minus" }),
  text(414, 258, "σ*", { part: "energy minus", at: "start" }),
  path("M210 320L280 365M210 320L280 270M470 320L400 365M470 320L400 270", {
    part: "energy",
    tone: "soft",
    dashed: true,
  }),
];

const nitrogen = orbitalDiagram("N", "N_2", 5, 10, false);
const oxygen = orbitalDiagram("O", "O_2", 6, 12, true);

const lesson: Lesson = {
  id: "molecular-structures",
  course: "Chem 1127",
  title: "Molecular structures: VSEPR and molecular orbitals",
  topics: ["Molecular structures of compounds"],
  asked:
    "In all five finals of the bank, for 2 to 5 marks: most often the molecular orbital diagram of nitrogen or oxygen with its bond order, and three times shape or polarity.",
  recap: "write",
  stages: {
    shapes: {
      label:
        "Three molecules with four electron pairs around the middle. The ammonium ion has four bonds and 109.5 degrees. Ammonia has one lone pair and 107 degrees. Water has two lone pairs and 104.5 degrees.",
      draw: shapes,
    },
    rule: {
      points: [
        "Count the electron pairs around the central atom",
        "They sit as far from each other as they can",
        "Lone pairs need more room than bonds",
        "So each lone pair closes the bond angle a little",
      ],
    },
    dipoles: {
      label:
        "Methane has four equal bonds in a tetrahedron, and their dipoles cancel. In chloromethane the bond to chlorine is different, so a dipole points to the chlorine.",
      draw: dipoles,
    },
    combine: {
      label:
        "Two atomic orbitals make two molecular orbitals. The bonding one has electrons between the nuclei and lies lower. The antibonding one has an empty plane between the nuclei and lies higher.",
      draw: combine,
    },
    theories: {
      head: ["", "Valence bond", "Molecular orbital"],
      rows: [
        ["Orbitals", "stay with their atoms", "belong to all atoms"],
        ["A bond", "two orbitals overlap", "bonding minus antibonding"],
        [
          "$\\mathrm{O_2}$",
          "says diamagnetic: wrong",
          "says paramagnetic: right",
        ],
      ],
    },
    nitrogen: {
      label:
        "Molecular orbitals of nitrogen from its ten outer electrons. From below: sigma 2s with two, sigma star 2s with two, two pi 2p with four, sigma 2p with two. Pi star and sigma star 2p are empty.",
      draw: nitrogen,
    },
    minus: {
      label:
        "The same levels with eleven electrons. The last one sits alone in a pi star orbital.",
      draw: orbitalDiagram("N", "N_2^-", 5, 11, false),
    },
    oxygen: {
      label:
        "Molecular orbitals of oxygen from its twelve outer electrons. Sigma 2p now lies below pi 2p. The last two electrons sit alone, one in each pi star orbital.",
      draw: oxygen,
    },
    write: {
      steps: [
        "Shape: count bonds and lone pairs, then the angle",
        "Diagram: atoms outside, molecule in the middle",
        "Up to $\\mathrm{N_2}$: $\\pi_{2p}$ below $\\sigma_{2p}$. From $\\mathrm{O_2}$ on: above",
        "Bond order $= \\frac{1}{2}(N_b - N_a)$",
        "Unpaired electron: paramagnetic. None: diamagnetic",
      ],
    },
  },
  scenes: [
    {
      id: "shapes",
      title: "Pairs push each other away",
      lines: [
        {
          say: "Electron pairs around an atom repel each other. So they sit as far apart as they can. This is VSEPR theory.",
          cue: "rule:2",
        },
        {
          say: "Four pairs point to the corners of a tetrahedron. In the ammonium ion, all four are bonds, and every angle is the same.",
          cue: "shapes:ammonium",
        },
        {
          say: "Ammonia has four pairs too, but one of them is a lone pair. It belongs to one nucleus only, so it spreads out and pushes harder.",
          cue: "shapes:ammonia",
        },
        {
          say: "It presses the three bonds together, to one hundred and seven degrees. The molecule is a pyramid.",
          cue: "shapes:ammonia,ammonium",
        },
        {
          say: "Water has two lone pairs. They push even more, and the molecule is bent.",
          cue: "shapes:water",
        },
      ],
      stop: {
        question:
          "Ammonia takes up $\\mathrm{H^+}$ and becomes $\\mathrm{NH_4^+}$. Why does the angle grow?",
        say: "Ammonia takes up a proton and becomes the ammonium ion. Why does the angle grow?",
        choices: [
          "The positive charge pushes the hydrogens apart",
          "Nitrogen now has five electron pairs",
          "The lone pair became a bond, so all pairs push equally",
          "The hydrogens now form a flat square",
        ],
        answer: 2,
        because:
          "The number of pairs stays four. Only the one that needed more room is gone, so the angle opens from 107 to 109.5 degrees.",
      },
    },
    {
      id: "polar",
      title: "Polar or not",
      lines: [
        {
          say: "Shape also decides polarity. In methane the four small dipoles point to all sides and cancel.",
          cue: "dipoles:methane",
        },
        {
          say: "Put chlorine in the place of one hydrogen. Now one side pulls more, and the molecule is polar.",
          cue: "dipoles:chloro",
        },
      ],
    },
    {
      id: "combine",
      title: "Orbitals of the whole molecule",
      lines: [
        {
          say: "Molecular orbital theory goes further. Atomic orbitals combine, and new ones belong to the whole molecule.",
          cue: "combine:energy",
        },
        {
          say: "Two orbitals always make two. In the bonding one, the waves add up between the nuclei and hold them together. It lies lower.",
          cue: "combine:plus,energy",
        },
        {
          say: "In the antibonding one, they cancel there. The nuclei repel, and the energy is higher.",
          cue: "combine:minus",
        },
        {
          say: "So count both kinds. Half of the difference is the bond order.",
          cue: "theories:2",
          formula: "\\text{bond order} = \\dfrac{N_b - N_a}{2}",
        },
      ],
    },
    {
      id: "diagrams",
      title: "Nitrogen and oxygen",
      lines: [
        {
          say: "Two nitrogen atoms bring ten outer electrons. Fill from below, two in each orbital.",
          cue: "nitrogen:atoms,s,sstar",
          formula: "",
        },
        {
          say: "Eight end up in bonding orbitals and two in antibonding ones. That makes a triple bond.",
          cue: "nitrogen:s,sstar,pi,sigma",
          formula: "\\dfrac{8 - 2}{2} = 3",
        },
        {
          say: "Every electron has a partner. So nitrogen is diamagnetic: a magnet does not attract it.",
          cue: "nitrogen:pi,sigma",
        },
        {
          say: "Add one electron. It has to go to pi star, and it is alone. So the negative ion is paramagnetic.",
          cue: "minus:pistar",
          formula: "\\dfrac{8 - 3}{2} = 2.5",
        },
        {
          say: "Oxygen has twelve. The last two go to the two pi star orbitals, one in each, with the same spin.",
          cue: "oxygen:pistar",
          formula: "\\dfrac{8 - 4}{2} = 2",
        },
        {
          say: "So oxygen is paramagnetic, and a magnet really attracts it. Valence bond theory could not explain that.",
          cue: "theories:3",
          formula: "",
        },
      ],
      stop: {
        question:
          "$\\mathrm{O_2}$ loses one electron and becomes $\\mathrm{O_2^+}$. What happens to the bond?",
        say: "Oxygen loses one electron and becomes a positive ion. What happens to the bond?",
        choices: [
          "It gets weaker, because one electron is missing",
          "It gets stronger, because an antibonding electron leaves",
          "It stays the same, because the electron was not in a bond",
          "It breaks, because no unpaired electron is left",
        ],
        answer: 1,
        because:
          "The highest electron sits in $\\pi^*$. Without it the bond order is $\\frac{8 - 3}{2} = 2.5$ instead of 2.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "For a shape, count bonds and lone pairs, and name the stronger repulsion.",
          cue: "write:1",
        },
        {
          say: "For a diagram, draw the atoms outside and label every level.",
          cue: "write:2",
        },
        {
          say: "Take care with the order. Up to nitrogen, sigma of two p lies above pi. From oxygen on, it lies below.",
          text: "Take care with the order. Up to nitrogen, $\\sigma_{2p}$ lies above $\\pi_{2p}$. From oxygen on, it lies below.",
          cue: "write:3",
        },
        {
          say: "Then calculate the bond order.",
          cue: "write:4",
        },
        {
          say: "And look for single electrons. They decide the magnetism.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [ion, electrons, late] = rand.of([
      ["O_2^+", 11, true],
      ["O_2^-", 13, true],
      ["N_2^+", 9, false],
      ["F_2", 14, true],
      ["C_2", 8, false],
    ] as const);
    const bonds = fillOrbitals(electrons, late);
    const [magnet, count, high] = rand.of([
      ["O_2", 12, true],
      ["B_2", 6, false],
      ["O_2^-", 13, true],
      ["N_2^-", 11, false],
      ["N_2^+", 9, false],
    ] as const);
    const alone = fillOrbitals(count, high);
    return [
      number(
        `$\\mathrm{${ion}}$ has ${electrons} valence electrons. What is its bond order?`,
        bonds.order,
        "",
        `${bonds.bonding} electrons are in bonding orbitals and ${bonds.against} in antibonding ones: $\\frac{${bonds.bonding} - ${bonds.against}}{2} = ${bonds.order}$.`,
        1,
      ),
      number(
        `$\\mathrm{${magnet}}$ has ${count} valence electrons. ${high ? "In it $\\sigma_{2p}$ lies below $\\pi_{2p}$." : "In it $\\pi_{2p}$ lies below $\\sigma_{2p}$."} How many electrons are unpaired?`,
        alone.single,
        "electrons",
        `Fill from below: ${alone.filled
          .filter(({ each }) => each.some(Boolean))
          .map(
            ({ part, each }) =>
              `$${{ s: "\\sigma_{2s}", sstar: "\\sigma^*_{2s}", pi: "\\pi_{2p}", sigma: "\\sigma_{2p}", pistar: "\\pi^*_{2p}", sigmastar: "\\sigma^*_{2p}" }[part]}$ ${each.reduce((sum, one) => sum + one, 0)}`,
          )
          .join(
            ", ",
          )}. In the last level ${alone.single === 1 ? "one electron is" : "two electrons are"} alone.`,
        1,
      ),
      order(
        rand,
        "Put the molecules in the order of their bond angles, the smallest first.",
        [
          "$\\mathrm{H_2O}$",
          "$\\mathrm{NH_3}$",
          "$\\mathrm{CH_4}$",
          "$\\mathrm{BF_3}$",
          "$\\mathrm{CO_2}$",
        ],
        "104.5, 107, 109.5, 120 and 180 degrees. The first three have four pairs with two, one and no lone pair. Then come three and two groups.",
      ),
      sort(
        rand,
        "Diamagnetic or paramagnetic?",
        {
          Diamagnetic: [
            "$\\mathrm{N_2}$",
            "$\\mathrm{F_2}$",
            "$\\mathrm{CH_4}$",
          ],
          Paramagnetic: [
            "$\\mathrm{O_2}$",
            "$\\mathrm{N_2^-}$",
            "$\\mathrm{O_2^-}$",
          ],
        },
        "$\\mathrm{O_2}$ has two unpaired electrons in $\\pi^*$, and the two ions have one. The others have none.",
      ),
      sort(
        rand,
        "Does the molecule have a dipole moment?",
        {
          Polar: ["$\\mathrm{H_2O}$", "$\\mathrm{NH_3}$", "$\\mathrm{CHCl_3}$"],
          Nonpolar: [
            "$\\mathrm{CO_2}$",
            "$\\mathrm{BF_3}$",
            "$\\mathrm{CCl_4}$",
          ],
        },
        "Equal bonds in a line, a flat triangle or a tetrahedron cancel. A lone pair or a different atom spoils that.",
      ),
      choice(
        rand,
        "What is true for an antibonding orbital?",
        [
          "It lies higher than the atomic orbitals it was made from",
          "Most of its electrons are found between the nuclei",
          "It can hold only one electron",
          "An electron in it makes the bond stronger",
        ],
        "The waves cancel between the nuclei, so an electron there costs energy and weakens the bond. Like every orbital it holds two.",
      ),
      order(
        rand,
        "In which order do the electrons of $\\mathrm{N_2}$ fill these orbitals?",
        ["$\\sigma_{2s}$", "$\\sigma^*_{2s}$", "$\\pi_{2p}$", "$\\sigma_{2p}$"],
        "In nitrogen the 2s and 2p orbitals lie close together and mix. That pushes $\\sigma_{2p}$ above $\\pi_{2p}$.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [ion, all, unpaired] = rand.of([
        ["O_2^+", 11, 1],
        ["O_2^-", 13, 1],
        ["O_2^{2-}", 14, 0],
      ] as const);
      const { bonding, against, order: bondOrder } = fillOrbitals(all, true);
      return {
        ask: `Draw the molecular orbital diagram of $\\mathrm{O_2}$ and find its bond order. How do the bond order and the magnetism change in $\\mathrm{${ion}}$?`,
        guide: [
          [
            1,
            "The atoms outside with $2s^2\\,2p^4$, and six kinds of molecular orbitals in between, with $\\sigma_{2p}$ below $\\pi_{2p}$",
          ],
          [
            1,
            "$\\sigma_{2s}^2\\,\\sigma_{2s}^{*2}\\,\\sigma_{2p}^2\\,\\pi_{2p}^4\\,\\pi_{2p}^{*2}$, the last two unpaired",
          ],
          [1, "$\\frac{8 - 4}{2} = 2$, paramagnetic"],
          [
            1,
            `$\\mathrm{${ion}}$ has ${all} valence electrons: $\\frac{${bonding} - ${against}}{2} = ${bondOrder}$, with ${unpaired ? "one unpaired electron, so still paramagnetic" : "no unpaired electron, so diamagnetic"}`,
          ],
        ],
        figure: {
          label: "Molecular orbital diagram of the oxygen molecule.",
          draw: oxygen,
        },
      };
    },
    () => ({
      ask: "Use VSEPR theory to explain the shapes of $\\mathrm{NH_3}$ and $\\mathrm{H_2O}$. Why are their angles smaller than in $\\mathrm{CH_4}$?",
      guide: [
        [
          1,
          "Electron pairs repel each other and take the greatest distance. Four pairs form a tetrahedron, 109.5° in $\\mathrm{CH_4}$",
        ],
        [1, "$\\mathrm{NH_3}$: three bonds and one lone pair, a pyramid, 107°"],
        [1, "$\\mathrm{H_2O}$: two bonds and two lone pairs, bent, 104.5°"],
        [
          1,
          "Repulsion: lone and lone, more than lone and bond, more than bond and bond",
        ],
      ],
      figure: {
        label: "The ammonium ion, ammonia and water with their lone pairs.",
        draw: shapes,
      },
    }),
  ],
  past: {
    test: [],
    final: [
      "3c546f5d-c5fb-4392-ba38-bc4db2bc7dba",
      "cb9e81d0-58f1-4d8b-990a-f63791c82c49",
      "cb75bb9a-cb4a-4609-944c-9ebcbfa4d53c",
      "428991d5-851b-4051-97ad-ccc8e094b32f",
      "6b5f3aa2-6b31-4a77-9191-f38d63f2ad43",
      "fd506b68-44e4-4883-a177-00c89f4dd082",
    ],
  },
};
export default lesson;
