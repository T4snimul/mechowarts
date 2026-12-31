import {
  arrow,
  box,
  circle,
  graph,
  path,
  text,
  type Draw,
} from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { electron, hole } from "../eee-2187/parts-diodes";
import { tidy } from "./parts-phy1127-c";

const across = [120, 340, 560];
const downwards = [50, 200, 350];
/**
 * Nine atoms with two electrons in each bond. `middle` stands in the centre.
 * With `gap` the bond on its right has lost one electron.
 */
const crystal = (middle: string, gap: boolean): Draw => [
  across.flatMap((x, i) =>
    downwards.map((y, j) => {
      const own = i === 1 && j === 1;
      return circle(x, y, 28, own ? middle : "Si", {
        part: own ? "middle" : "atoms",
        ...(own && middle !== "Si" && { tone: "action" as const }),
      });
    }),
  ),
  [0, 1].flatMap((i) =>
    downwards.flatMap((y, j) => {
      const x = across[i] + 110;
      return [
        path(`M${x - 78} ${y - 9}h156m-156 18h156`, {
          part: "bonds",
          tone: "soft",
        }),
        gap && i === 1 && j === 1
          ? hole(x, y - 9, { part: "hole", tone: "action" })
          : electron(x, y - 9, { part: "bonds" }),
        electron(x, y + 9, { part: "bonds" }),
      ];
    }),
  ),
  across.flatMap((x) =>
    [0, 1].flatMap((j) => {
      const y = downwards[j] + 75;
      return [
        path(`M${x - 9} ${y - 43}v86m18 -86v86`, {
          part: "bonds",
          tone: "soft",
        }),
        electron(x - 9, y, { part: "bonds" }),
        electron(x + 9, y, { part: "bonds" }),
      ];
    }),
  ),
];

/** The two bands of a doped crystal, with its own level between them. */
const doped = (left: number, donor: boolean): Draw => {
  const part = donor ? "n" : "p";
  const level = donor ? 142 : 268;
  return [
    box(left, 40, 260, 70, [], { part }),
    box(left, 300, 260, 70, [], { part }),
    path(
      [0, 1, 2, 3, 4].map((i) => `M${left + 20 + i * 48} ${level}h28`).join(""),
      { part, tone: "action" },
    ),
    [0, 1, 2, 3, 4].map((i) => {
      const x = left + 34 + i * 48;
      return donor
        ? electron(x, 92, { part, tone: "action" })
        : hole(x, 318, { part, tone: "action" });
    }),
    text(left + 130, donor ? 62 : 75, "conduction", { part, small: true }),
    text(left + 130, donor ? 335 : 348, "valence", { part, small: true }),
    text(left + 130, donor ? 176 : 234, donor ? "donors" : "acceptors", {
      part,
      tone: "action",
    }),
    text(left + 130, 398, donor ? "n type" : "p type", { part }),
  ];
};

/** Resistance against the value at 280 K. */
const copper = (t: number) => (1 + 0.0039 * (t - 293)) / (1 + 0.0039 * -13);
const silicon = (t: number) =>
  Math.exp((1.12 / (2 * 8.617e-5)) * (1 / t - 1 / 280));

const lesson: Lesson = {
  id: "semiconductor-basics",
  course: "Phy 1127",
  title: "Semiconductors: bands, holes and doping",
  topics: ["Semiconductor characteristics", "Classification of semiconductor"],
  asked:
    "The bank has no question of this course. From the syllabus, expect the band picture, intrinsic against extrinsic, and n type against p type, for 3 to 5 marks.",
  recap: "write",
  stages: {
    bands: {
      label:
        "Energy bands of three solids. In a conductor the bands overlap. In a semiconductor a gap of about one electron volt lies between them, and a few electrons are above it. In an insulator the gap is five electron volts or more.",
      draw: [
        box(20, 90, 180, 130, [], { part: "con" }),
        box(20, 170, 180, 160, [], { part: "con" }),
        text(110, 126, "conduction", { part: "con", small: true }),
        text(110, 278, "valence", { part: "con", small: true }),
        [50, 80, 110, 140, 170].map((x) =>
          electron(x, 195, { part: "con", tone: "action" }),
        ),
        box(250, 60, 180, 80, [], { part: "semi" }),
        box(250, 250, 180, 80, [], { part: "semi" }),
        text(340, 86, "conduction", { part: "semi", small: true }),
        text(340, 306, "valence", { part: "semi", small: true }),
        [300, 380].map((x) => [
          electron(x, 120, { part: "semi", tone: "action" }),
          hole(x, 270, { part: "semi", tone: "action" }),
        ]),
        arrow(270, 246, 270, 145, { part: "semi" }),
        text(360, 195, "≈ 1 eV", { part: "semi" }),
        box(480, 20, 180, 70, [], { part: "ins" }),
        box(480, 290, 180, 70, [], { part: "ins" }),
        text(570, 55, "conduction", { part: "ins", small: true }),
        text(570, 325, "valence", { part: "ins", small: true }),
        arrow(500, 286, 500, 95, { part: "ins" }),
        text(590, 190, "> 5 eV", { part: "ins" }),
        text(110, 396, "conductor", { part: "con" }),
        text(340, 396, "semiconductor", { part: "semi" }),
        text(570, 396, "insulator", { part: "ins" }),
      ],
    },
    pair: {
      label:
        "Pure silicon. Every atom shares two electrons with each neighbour. One bond has lost an electron: it is free now, and a hole is left in the bond.",
      draw: [
        crystal("Si", true),
        electron(506, 140, { part: "free", tone: "action" }),
        arrow(459, 183, 495, 148, { part: "free", tone: "action" }),
        text(450, 112, "free", { part: "free", tone: "action" }),
        text(450, 252, "hole", { part: "hole", tone: "action" }),
      ],
    },
    heat: {
      label:
        "Resistance against temperature, from 280 to 360 kelvin. The line of copper rises slowly. The curve of silicon falls steeply towards zero.",
      draw: [
        graph({
          at: [80, 50, 520, 290],
          x: [280, 362],
          y: [0, 1.5],
          xName: "T (K)",
          yName: "R / R_{280}",
          xMarks: [300, 320, 340],
          yMarks: [1],
          curves: [
            { f: copper, to: 360, part: "metal" },
            { f: silicon, to: 360, part: "semi", tone: "action" },
          ],
        }),
        text(560, 58, "copper", { part: "metal" }),
        text(290, 230, "pure silicon", {
          part: "semi",
          tone: "action",
          at: "start",
        }),
      ],
    },
    tree: {
      label:
        "The classes of semiconductors. Intrinsic ones are pure. Extrinsic ones are doped, and are n type or p type.",
      draw: [
        box(200, 20, 280, 60, "semiconductor", { part: "top" }),
        path("M340 80V120M150 160V120H490V160", { part: "top" }),
        box(30, 160, 240, 90, ["intrinsic", "pure"], { part: "pure" }),
        box(370, 160, 240, 90, ["extrinsic", "doped"], { part: "doped" }),
        path("M490 250V285M380 320V285H590V320", { part: "doped" }),
        box(300, 320, 160, 60, "n type", { part: "n", tone: "action" }),
        box(510, 320, 160, 60, "p type", { part: "p", tone: "action" }),
      ],
    },
    donor: {
      label:
        "Silicon with a phosphorus atom in the middle. Four of its five electrons are in bonds, and the fifth one is free.",
      draw: [
        crystal("P", false),
        electron(396, 146, { part: "extra", tone: "action" }),
        text(450, 118, "the fifth", { part: "extra", tone: "action" }),
      ],
    },
    acceptor: {
      label:
        "Silicon with a boron atom in the middle. It has only three electrons, so one of its bonds has a hole.",
      draw: [
        crystal("B", true),
        text(450, 252, "hole", { part: "hole", tone: "action" }),
      ],
    },
    levels: {
      label:
        "The bands of doped silicon. In n type the donor level lies just below the conduction band, which holds many electrons. In p type the acceptor level lies just above the valence band, which holds many holes.",
      draw: [doped(40, true), doped(380, false)],
    },
    compare: {
      head: ["", "n type", "p type"],
      rows: [
        ["Added atom", "P, As, Sb", "B, Al, Ga, In"],
        ["Its electrons", "five", "three"],
        ["It is called", "donor", "acceptor"],
        ["Majority", "electrons", "holes"],
        ["Minority", "holes", "electrons"],
        ["Total charge", "neutral", "neutral"],
      ],
    },
    write: {
      steps: [
        "Bands: overlap, about 1 eV, more than 5 eV",
        "Heat frees pairs, so $R$ falls when $T$ rises",
        "Intrinsic: $n = p = n_i$",
        "n type: 5 valence electrons, p type: 3",
        "$np = n_i^2$ and $\\sigma = q(n\\mu_n + p\\mu_p)$",
      ],
    },
  },
  scenes: [
    {
      id: "bands",
      title: "Between copper and glass",
      lines: [
        {
          say: "Copper conducts, glass does not. Silicon lies between them, and we can choose how well it conducts. Why?",
          cue: "bands",
        },
        {
          say: "In a solid, electrons may only have energies inside certain bands. The valence band holds the electrons of the bonds.",
          cue: "bands:semi",
        },
        {
          say: "In the conduction band they are free to move. In a metal both bands overlap, so there are always free electrons.",
          cue: "bands:con",
        },
        {
          say: "In an insulator the gap between them is wide. Heat can't lift an electron across it.",
          cue: "bands:ins",
        },
        {
          say: "In a semiconductor the gap is about one electron volt. At room temperature, a few electrons get over it.",
          cue: "bands:semi",
          formula:
            "E_g:\\; \\text{Si } 1.1\\text{ eV},\\quad \\text{Ge } 0.67\\text{ eV}",
        },
      ],
    },
    {
      id: "pairs",
      title: "Electrons and holes",
      lines: [
        {
          say: "Each silicon atom has four outer electrons, and shares them with four neighbours. All of them sit in bonds.",
          cue: "pair:atoms,middle,bonds",
          formula: "",
        },
        {
          say: "Heat shakes the crystal, and now and then a bond breaks. The electron walks away, and leaves an empty place: a hole.",
          cue: "pair:free,hole",
        },
        {
          say: "An electron of a neighbour can jump into the hole. Then the hole is there. So a hole moves too, like a positive charge.",
          cue: "pair:hole,bonds",
        },
        {
          say: "In a pure crystal both come in pairs, so there are as many electrons as holes. We call it intrinsic.",
          cue: "pair:free,hole",
          formula: "n = p = n_i \\approx 1.5\\times 10^{10}/\\text{cm}^3",
        },
        {
          say: "Warmer means more pairs, so the resistance falls. In a metal it rises. This is the sign of a semiconductor.",
          cue: "heat:metal,semi",
          formula: "",
        },
      ],
      stop: {
        question:
          "You heat a copper wire and a rod of pure silicon. What happens to their resistances?",
        choices: [
          "Both rise",
          "Both fall",
          "Copper rises, silicon falls",
          "Copper falls, silicon rises",
        ],
        answer: 2,
        because:
          "Copper keeps the same number of free electrons, and they bump more often. Silicon gets many more carriers, and that counts more.",
      },
    },
    {
      id: "doping",
      title: "Two kinds by doping",
      lines: [
        {
          say: "Pure silicon conducts badly. So we add a tiny amount of another element. This is doping, and the crystal is then extrinsic.",
          cue: "tree:pure,doped",
        },
        {
          say: "Phosphorus has five outer electrons. Four go into bonds. The fifth has no place, and is free at room temperature.",
          cue: "donor:middle,extra",
        },
        {
          say: "That is n type. Phosphorus is a donor: it gives an electron away. Electrons are the majority, holes the minority.",
          cue: "levels:n",
        },
        {
          say: "Boron has only three. One bond lacks an electron, so there is a hole from the start.",
          cue: "acceptor:middle,hole",
        },
        {
          say: "That is p type. Boron is an acceptor: it takes an electron from a neighbour. Now holes are the majority.",
          cue: "levels:p",
        },
        {
          say: "Both kinds stay neutral as a whole. Each added atom brings as many protons as electrons.",
          cue: "compare",
        },
      ],
      stop: {
        question:
          "A crystal of n type silicon lies on the table. What is its charge?",
        choices: [
          "Negative, because it has extra electrons",
          "Zero, because each donor brought a proton too",
          "Positive, because the donors lost electrons",
          "Negative in the middle and positive outside",
        ],
        answer: 1,
        because:
          "The free electrons balance the donors that lost them. The n only names the carriers that move.",
      },
    },
    {
      id: "numbers",
      title: "How well does it conduct?",
      lines: [
        {
          say: "More electrons swallow some holes. The product of both stays the same. This is the law of mass action.",
          cue: "levels:n",
          formula: "n\\,p = n_i^2",
        },
        {
          say: "Say one atom in five million is a donor. Then there are ten to the sixteen electrons in each cubic centimetre, and hardly any holes.",
          cue: "donor:middle,extra",
          formula:
            "p = \\dfrac{n_i^2}{10^{16}} \\approx 2\\times 10^4/\\text{cm}^3",
        },
        {
          say: "The conductivity adds both carriers. Mu is the mobility: how easily a carrier drifts in a field.",
          text: "The conductivity adds both carriers. $\\mu$ is the mobility: how easily a carrier drifts in a field.",
          cue: "compare:5",
          formula: "\\sigma = q\\,(n\\mu_n + p\\mu_p)",
        },
        {
          say: "For this crystal it is half a million times higher than for pure silicon. That is what a pinch of phosphorus does.",
          cue: "donor:middle,extra",
          formula: "\\sigma \\approx q\\,n\\,\\mu_n \\approx 2.2\\text{ S/cm}",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw the three band pictures with their gaps.",
          cue: "write:1",
        },
        {
          say: "Say that heat makes pairs, and that a pure crystal has as many electrons as holes.",
          cue: "write:3",
        },
        {
          say: "Then the two kinds of doping, each with an example, its majority carrier, and a drawing of the bonds.",
          cue: "write:4",
        },
        {
          say: "Two formulas are enough for the numbers.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [power, much] = rand.of([
      [15, 1],
      [16, 2],
      [16, 5],
      [17, 1],
    ]);
    const donors = much * 10 ** power;
    const few = 2.25e20 / donors;
    const sigma = 1.6e-19 * donors * 1200;
    const [stuff, gap] = rand.of([
      ["silicon", 1.12],
      ["germanium", 0.67],
      ["gallium arsenide", 1.42],
    ] as const);
    const size = Math.floor(Math.log10(few));
    return [
      number(
        `Silicon is doped with $${much}\\times 10^{${power}}$ donors per cm³, and $n_i = 1.5\\times 10^{10}$ cm⁻³. How many holes are in one cm³? Answer in units of $10^{${size}}$.`,
        few / 10 ** size,
        `× 10^${size}`.replace("^3", "³").replace("^4", "⁴").replace("^5", "⁵"),
        `$p = \\dfrac{n_i^2}{n} = \\dfrac{2.25\\times 10^{20}}{${much}\\times 10^{${power}}} = ${tidy(few / 10 ** size, 3)}\\times 10^{${size}}$ cm⁻³.`,
      ),
      number(
        `Silicon holds $${much}\\times 10^{${power}}$ free electrons per cm³ with a mobility of 1200 cm²/Vs. Leave out the few holes. What is its conductivity in S/cm?`,
        sigma,
        "S/cm",
        `$\\sigma = qn\\mu_n = 1.6\\times 10^{-19} \\times ${much}\\times 10^{${power}} \\times 1200 = ${tidy(sigma, 3)}$ S/cm.`,
      ),
      number(
        `The gap of ${stuff} is ${gap} eV. What is the longest wavelength whose photons can lift an electron across it, in nm? Use $E = 1240/\\lambda$.`,
        1240 / gap,
        "nm",
        `$\\lambda = 1240/${gap} = ${tidy(1240 / gap, 0)}$ nm. Longer waves have too little energy, and pass through.`,
      ),
      sort(
        rand,
        "Which element makes which type of silicon?",
        {
          "n type": ["Phosphorus", "Arsenic", "Antimony"],
          "p type": ["Boron", "Gallium", "Indium"],
        },
        "Five outer electrons: one is left over, n type. Three outer electrons: one is missing, p type.",
      ),
      sort(
        rand,
        "Majority or minority carrier?",
        {
          Majority: ["Electrons in n type", "Holes in p type"],
          Minority: ["Holes in n type", "Electrons in p type"],
        },
        "Doping makes the majority. The minority comes only from pairs that heat sets free.",
      ),
      choice(
        rand,
        "What does a hole in the valence band do in an electric field?",
        [
          "It drifts like a positive charge, because electrons fill it one after the other",
          "It stays where it is, because it is only an empty place in a bond",
          "It drifts the same way as the free electrons, only more slowly",
          "It vanishes, because the field pulls the electrons out of all bonds",
        ],
        "Each electron that jumps into the hole leaves a new one behind. So the empty place moves against the electrons.",
      ),
      choice(
        rand,
        "Where does the energy level of a donor lie?",
        [
          "Just below the conduction band",
          "Just above the valence band",
          "In the middle of the gap",
          "Inside the valence band",
        ],
        "Its fifth electron needs only about 0.05 eV to get free. So room temperature is enough.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Explain with energy band diagrams the difference between conductors, semiconductors and insulators. Why does the resistance of a semiconductor fall when it gets warmer?",
      guide: [
        [
          2,
          "Three diagrams: overlapping bands, a gap of about 1 eV, and a gap of more than 5 eV",
        ],
        [
          1,
          "In a conductor there are always free electrons, in an insulator almost none",
        ],
        [
          1,
          "In a semiconductor heat lifts some electrons over the gap, and each one leaves a hole",
        ],
        [
          1,
          "More heat makes many more pairs. This outweighs that they are hindered more often",
        ],
      ],
    }),
    (rand) => {
      const much = rand.of([2, 4, 5]);
      const n = much * 1e15;
      const sigma = 1.6e-19 * n * 1350;
      return {
        ask: `What are intrinsic and extrinsic semiconductors? Silicon is doped with $${much}\\times 10^{15}$ arsenic atoms per cm³. Find the number of electrons and holes per cm³ and the conductivity. Take $n_i = 1.5\\times 10^{10}$ cm⁻³ and $\\mu_n = 1350$ cm²/Vs.`,
        guide: [
          [1, "Intrinsic: pure, with $n = p = n_i$. Extrinsic: doped"],
          [
            1,
            `Arsenic is a donor, so $n \\approx ${much}\\times 10^{15}$ cm⁻³: n type`,
          ],
          [
            1,
            `$p = \\dfrac{2.25\\times 10^{20}}{${much}\\times 10^{15}} = ${tidy(2.25e20 / n / 1e4, 3)}\\times 10^4$ cm⁻³`,
          ],
          [
            2,
            `$\\sigma \\approx qn\\mu_n = 1.6\\times 10^{-19} \\times ${much}\\times 10^{15} \\times 1350 = ${tidy(sigma, 3)}$ S/cm`,
          ],
        ],
      };
    },
  ],
  past: { test: [], final: [] },
};
export default lesson;
