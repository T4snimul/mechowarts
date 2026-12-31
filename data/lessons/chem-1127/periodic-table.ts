import {
  arrow,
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
import { around, elements, shielding, tidy } from "./parts-chem1127-b";

const plot: Graph = {
  at: [96, 40, 540, 310],
  x: [0, 21],
  y: [0, 2500],
};
const at = placeIn(plot);
const energy: Draw = [
  graph({
    ...plot,
    xName: "atomic number 1 to 20",
    yName: "kJ/mol",
    yMarks: [1000, 2000],
  }),
  path("M" + elements.map(([, , ie], i) => at(i + 1, ie).join(" ")).join("L"), {
    part: "line",
  }),
  elements.map(([, , ie], i) =>
    dot(...at(i + 1, ie), {
      part: "line " + elements[i][0],
      tone: "action",
    }),
  ),
  [2, 10, 18].map((z) => {
    const [symbol, , ie] = elements[z - 1];
    const [x, y] = at(z, ie);
    return text(x + 14, y + (z === 2 ? 14 : -14), symbol, {
      part: "noble",
      at: "start",
    });
  }),
  [3, 11, 19].map((z) => {
    const [symbol, , ie] = elements[z - 1];
    const [x, y] = at(z, ie);
    return text(x, y + 26, symbol, { part: "alkali", small: true });
  }),
  text(at(7, 1402)[0] - 6, at(7, 1402)[1] - 24, "N", {
    part: "pair",
    at: "end",
    only: true,
  }),
  text(at(8, 1314)[0] + 8, at(8, 1314)[1] + 30, "O", {
    part: "pair",
    only: true,
  }),
];

/** Sodium, with what each shell takes away from the pull of its nucleus. */
const sodium: Draw = [
  circle(220, 210, 32, "+11", { part: "nucleus" }),
  [70, 118, 170].map((r, shell) =>
    circle(220, 210, r, [], { part: ["deep", "next", "outer"][shell] }),
  ),
  [90, 270].map((angle) =>
    dot(...around(220, 210, 70, angle), { part: "deep" }),
  ),
  Array.from({ length: 8 }, (_, i) =>
    dot(...around(220, 210, 118, 22.5 + i * 45), { part: "next" }),
  ),
  dot(390, 210, { part: "outer", tone: "action" }),
  arrow(384, 210, 344, 210, { part: "outer", tone: "action" }),
  text(430, 90, "2 × 1.00", { part: "deep", at: "start" }),
  text(430, 150, "8 × 0.85", { part: "next", at: "start" }),
  text(430, 210, "3s electron", { part: "outer", tone: "action", at: "start" }),
  text(430, 290, "S = 8.8", { part: "sum", at: "start" }),
  text(430, 345, "Z* = 2.2", { part: "sum", tone: "action", at: "start" }),
];

/** The outline of the table, and which way things grow. */
const table: Draw = [
  path("M140 60H200V110H260V320H140z", { part: "s" }),
  path("M260 170H430V320H260z", { part: "d" }),
  path("M430 110H590V60H620V320H430z", { part: "p" }),
  text(200, 240, "s", { part: "s" }),
  text(345, 240, "d", { part: "d" }),
  text(525, 240, "p", { part: "p" }),
  arrow(150, 22, 610, 22, { part: "right", tone: "action" }),
  text(380, 60, "pull grows", { part: "right", tone: "action" }),
  arrow(100, 80, 100, 320, { part: "down" }),
  text(60, 200, "size", { part: "down" }),
  text(380, 368, "period = outer shell", { part: "period" }),
];

const lesson: Lesson = {
  id: "periodic-table",
  course: "Chem 1127",
  title: "Periodic table: effective nuclear charge and trends",
  topics: ["Periodic table"],
  asked:
    "In three of the five finals of the bank (2022, 2024 and 2025), with nine questions for 2 to 5 marks: effective nuclear charge with Slater's rules, ionization energy and electron affinity.",
  recap: "write",
  stages: {
    laws: {
      head: ["", "Mendeleev", "Modern"],
      rows: [
        ["Order", "atomic mass", "atomic number"],
        ["Isotopes", "many places", "one place"],
        ["Ar and K", "swapped", "right"],
        ["Shows", "properties", "electrons too"],
      ],
    },
    table: {
      label:
        "Outline of the periodic table with its s, d and p blocks. To the right the pull on the outer electrons grows. Downwards the atoms get bigger.",
      draw: table,
    },
    sodium: {
      label:
        "A sodium atom with a nucleus of eleven protons. Two electrons lie in the first shell, eight in the second and one in the third. The inner ones shield 8.8 charges, so the outer electron feels 2.2.",
      draw: sodium,
    },
    slater: {
      head: ["Other electron", "Shields"],
      rows: [
        ["Same shell", "0.35"],
        ["Next shell inside", "0.85"],
        ["All deeper shells", "1.00"],
        ["Inside $1s$ only", "0.30"],
      ],
    },
    energy: {
      label:
        "First ionization energy of the elements 1 to 20. It climbs across each period to a noble gas, helium, neon and argon, and falls to its lowest at lithium, sodium and potassium. There are small dips at boron, oxygen, aluminium and sulphur.",
      draw: energy,
    },
    factors: {
      points: [
        "Effective nuclear charge: more pull, more energy",
        "Size: a far electron leaves easily",
        "Shielding by inner electrons: less energy",
        "Subshell: $s$ is held tighter than $p$ of the same shell",
        "Half filled or full subshells: extra energy",
      ],
    },
    affinity: {
      head: ["Atom", "Outside", "Gives out, kJ/mol"],
      rows: [
        ["F", "$2s^22p^5$", "328"],
        ["Cl", "$3s^23p^5$", "349"],
        ["Be", "$2s^2$, full", "about 0"],
        ["Mg", "$3s^2$, full", "about 0"],
        ["Ne", "$2s^22p^6$, full", "about 0"],
      ],
    },
    write: {
      steps: [
        "Law: properties repeat with atomic number",
        "$Z^* = Z - S$, with $S$ from Slater's rules",
        "Across: $Z^*$ grows, atoms shrink, ionization energy grows",
        "Down: a new shell, bigger atoms, less energy",
        "Exceptions: full and half filled subshells",
      ],
    },
  },
  scenes: [
    {
      id: "law",
      title: "Why there is a table",
      lines: [
        {
          say: "Put the elements in a row, and similar ones come back again and again. That is the periodic law.",
          cue: "table:s,p,d",
        },
        {
          say: "Mendeleev made the row by atomic mass. But isotopes have different masses, and argon is heavier than potassium.",
          cue: "laws:3",
        },
        {
          say: "The modern table counts protons instead. One element has one atomic number, so it has one place.",
          cue: "laws:4",
        },
        {
          say: "And the place tells you the electrons. The period is the outer shell. The block is the subshell that fills last.",
          cue: "table:period,s,d,p",
        },
      ],
    },
    {
      id: "charge",
      title: "What an outer electron feels",
      lines: [
        {
          say: "Sodium has eleven protons. But its outer electron does not feel all eleven.",
          cue: "sodium:nucleus,outer",
        },
        {
          say: "The inner electrons push it away. They hide a part of the nucleus. This is shielding.",
          cue: "sodium:deep,next",
        },
        {
          say: "What is left is the effective nuclear charge: the protons, minus the shielding.",
          cue: "sodium:nucleus,sum",
          formula: "Z^* = Z - S",
        },
        {
          say: "Slater gave numbers for S. The deeper an electron sits, the more it hides.",
          text: "Slater gave numbers for $S$. The deeper an electron sits, the more it hides.",
          cue: "slater:3",
        },
        {
          say: "For sodium, eight electrons are one shell inside, and two are deeper. So the outer electron feels only two point two.",
          cue: "sodium:deep,next,sum",
          formula: "Z^* = 11 - 6.8 - 2 = 2.2",
        },
      ],
      stop: {
        question:
          "Magnesium has one proton more, and a second 3s electron. What is $Z^*$ for a 3s electron?",
        say: "Magnesium has one proton more, and a second electron in its outer shell. What is the effective nuclear charge for one of the two?",
        choices: ["2.20", "2.85", "3.20", "2.50"],
        answer: 1,
        because:
          "The other 3s electron shields only 0.35. $S = 0.35 + 6.8 + 2 = 9.15$, and $12 - 9.15 = 2.85$.",
      },
    },
    {
      id: "ionization",
      title: "Ionization energy",
      lines: [
        {
          say: "Ionization energy is what it takes to pull the outermost electron off a single atom of the gas.",
          cue: "energy:line",
          formula: "\\mathrm{X(g)} \\to \\mathrm{X^+(g)} + e^-",
        },
        {
          say: "Across a period it climbs. Each new proton is hidden badly by the new electron, so the pull grows and the atom shrinks.",
          cue: "energy:line,noble",
          formula: "",
        },
        {
          say: "Then a new shell begins. It is far out and well shielded, so the energy falls to its lowest: the alkali metals.",
          cue: "energy:alkali",
        },
        {
          say: "There are small dips. Nitrogen has a half filled p subshell. Oxygen has two electrons in one p orbital, which repel each other.",
          text: "There are small dips. Nitrogen has a half filled $p$ subshell. Oxygen has two electrons in one $p$ orbital, which repel each other.",
          cue: "energy:pair,N,O",
        },
        {
          say: "An exam asks for the factors. Name all five, each with its direction.",
          cue: "factors",
        },
      ],
      stop: {
        question: "Why does aluminium need less energy than magnesium?",
        choices: [
          "Its electron leaves a $3p$ orbital, which lies higher than $3s$",
          "It has fewer protons than magnesium",
          "It starts a new shell",
          "Its $3p$ subshell is half filled",
        ],
        answer: 0,
        because:
          "Magnesium loses a $3s$ electron from a full subshell. The $3p$ electron of aluminium is farther out and better shielded.",
      },
    },
    {
      id: "affinity",
      title: "Taking an electron",
      lines: [
        {
          say: "Electron affinity is the energy that comes out when a single gas atom takes an electron.",
          cue: "affinity",
          formula: "\\mathrm{X(g)} + e^- \\to \\mathrm{X^-(g)}",
        },
        {
          say: "Fluorine and chlorine need one more electron to be like a noble gas. So they give out a lot.",
          cue: "affinity:2",
        },
        {
          say: "Beryllium and magnesium have a full s subshell. A new electron would have to go into the higher p. So the value is about zero.",
          text: "Beryllium and magnesium have a full $s$ subshell. A new electron would have to go into the higher $p$. So the value is about zero.",
          cue: "affinity:4",
        },
        {
          say: "Noble gases are full outside too. They hardly react, so we use them in lamps, in welding and for cooling.",
          cue: "affinity:5",
          formula: "",
        },
        {
          say: "Electronegativity is the pull on shared electrons. A cation has fewer electrons and the same protons, so it pulls harder than its atom.",
          cue: "table:right",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Say that the modern table goes by atomic number, and what that repairs.",
          cue: "write:1",
        },
        {
          say: "Define the effective nuclear charge. Write the configuration before you count the shielding.",
          cue: "write:2",
        },
        {
          say: "Explain every trend across a period with that charge.",
          cue: "write:3",
        },
        {
          say: "Explain every trend down a group with the new shell.",
          cue: "write:4",
        },
        {
          say: "And finish with the exceptions. They are where the marks are.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const z = rand.of([14, 15, 16, 17]);
    const [symbol, name] = elements[z - 1];
    const y = rand.of([4, 6, 7, 8, 9]);
    const [small, short] = elements[y - 1];
    const climb = rand.of([
      ["Na", "Al", "Mg", "Si"],
      ["Li", "B", "Be", "C"],
      ["B", "C", "O", "N"],
    ]);
    const tenth = (value: number) => tidy(value, 2);
    return [
      number(
        `Use Slater's rules. What is $Z^*$ for a $3p$ electron of ${name} (${symbol}, $Z = ${z}$)?`,
        tenth(z - shielding(z)),
        "",
        `${z - 11} others in shell 3, eight in shell 2, two in shell 1: $S = ${z - 11} \\times 0.35 + 8 \\times 0.85 + 2 = ${tenth(shielding(z))}$. So $Z^* = ${z} - ${tenth(shielding(z))} = ${tenth(z - shielding(z))}$.`,
        1,
      ),
      number(
        `Use Slater's rules. How much do the other electrons shield an outer electron of ${short} (${small}, $Z = ${y}$)? Find $S$.`,
        tenth(shielding(y)),
        "",
        `${y - 3} other${y === 4 ? "" : "s"} in shell 2 and two in shell 1: $S = ${y - 3} \\times 0.35 + 2 \\times 0.85 = ${tenth(shielding(y))}$.`,
        1,
      ),
      order(
        rand,
        "Put these atoms in the order of their first ionization energy, the lowest first.",
        climb,
        "It grows across the period, with two dips: the first $p$ electron leaves more easily than an $s$ electron, and the fourth $p$ electron is the first in a pair.",
      ),
      order(
        rand,
        "All of these have ten electrons. Put them in the order of size, the biggest first.",
        [
          "$\\mathrm{O^{2-}}$",
          "$\\mathrm{F^-}$",
          "$\\mathrm{Na^+}$",
          "$\\mathrm{Mg^{2+}}$",
        ],
        "With the same electrons, more protons pull them closer. Oxygen has 8 protons, and magnesium 12.",
      ),
      sort(
        rand,
        "What happens in general from left to right in a period?",
        {
          "It grows": [
            "Effective nuclear charge",
            "First ionization energy",
            "Electronegativity",
          ],
          "It gets smaller": ["Atomic radius", "Metallic character"],
        },
        "The nuclear charge grows, and electrons of the same shell hide it badly. Everything else follows from that.",
      ),
      choice(
        rand,
        "Why does $\\mathrm{Na^+}$ attract electrons more strongly than a sodium atom?",
        [
          "The same protons pull on fewer electrons in a smaller ion",
          "It has one proton more than the atom",
          "Its electrons shield the nucleus more than before",
          "It has one electron more than the atom",
        ],
        "The nucleus is the same. One electron is gone, so there is less shielding, and the ion is smaller.",
      ),
      choice(
        rand,
        "Why is the electron affinity of magnesium about zero?",
        [
          "Its $3s$ subshell is full, so the new electron would go into $3p$",
          "Its $3p$ subshell is half filled, so it is very stable",
          "It is a noble gas with eight outer electrons",
          "It has no empty orbitals in the third shell",
        ],
        "$3p$ lies higher than $3s$ and is better shielded, so taking an electron gives out no energy.",
      ),
    ];
  },
  written: [
    (rand) => {
      const z = rand.of([13, 15, 16, 17]);
      const [symbol, name] = elements[z - 1];
      const s = tidy(shielding(z));
      return {
        ask: `What is the effective nuclear charge? Calculate it for a $3p$ electron of ${name} (${symbol}, $Z = ${z}$), and explain how it affects the ionization energy.`,
        guide: [
          [
            1,
            "It is the part of the nuclear charge that an electron really feels, because the others shield it: $Z^* = Z - S$",
          ],
          [
            1,
            `Configuration $1s^2\\,2s^22p^6\\,3s^23p^${z - 12}$, and Slater's numbers 0.35, 0.85 and 1`,
          ],
          [
            1,
            `$S = ${z - 11} \\times 0.35 + 8 \\times 0.85 + 2 \\times 1 = ${s}$, so $Z^* = ${z} - ${s} = ${tidy(z - s)}$`,
          ],
          [
            1,
            "A larger $Z^*$ holds the electron tighter and closer, so the ionization energy is higher",
          ],
        ],
      };
    },
    () => ({
      ask: "Define ionization energy. How does it change across a period and down a group, and why? Explain also why oxygen has a lower value than nitrogen.",
      guide: [
        [
          1,
          "The energy needed to remove the outermost electron from an isolated gaseous atom",
        ],
        [
          1,
          "Across a period it grows, because $Z^*$ grows and the atom gets smaller",
        ],
        [
          1,
          "Down a group it falls, because the electron sits in a farther shell with more shielding",
        ],
        [
          1,
          "Nitrogen $2p^3$ is half filled and stable. Oxygen $2p^4$ has a pair that repels, so one electron leaves more easily",
        ],
      ],
      figure: {
        label:
          "First ionization energy against atomic number, with noble gases on the peaks and alkali metals at the bottom.",
        draw: energy,
      },
    }),
  ],
  past: {
    test: [],
    final: [
      "1227d09f-3925-4e04-9e8f-ff02ecdbf72f",
      "a988f86a-af97-4569-b4d2-e3390375e50e",
      "e9603f86-d969-4a73-9606-35ac19c3fa5f",
      "8cab1dca-69b8-45a4-a0f1-ef9f0b43b28f",
      "92dc4774-f395-4073-a3a5-5c31df16a5bc",
      "b81f03e7-916b-4cb5-b277-522f1241bb37",
    ],
  },
};
export default lesson;
