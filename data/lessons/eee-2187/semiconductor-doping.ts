import {
  arrow,
  box,
  circle,
  line,
  path,
  text,
  type Draw,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { electron, hole, sign, tidy } from "./parts-diodes";

const columns = [110, 340, 570];
const rows = [60, 210, 360];

/**
 * Nine atoms with a pair of electrons in each bond. The bond on the right of
 * the middle one can miss an electron.
 */
const lattice = (middle: string, missing: boolean): Draw => [
  columns.flatMap((x, i) =>
    rows.map((y, j) => {
      const own = i === 1 && j === 1 && middle !== "Si";
      return circle(x, y, 30, own ? middle : "Si", {
        part: own ? "added" : "atoms",
        ...(own && { tone: "action" as const }),
      });
    }),
  ),
  [0, 1].flatMap((i) =>
    rows.map((y, j) => {
      const x = columns[i] + 115;
      const broken = missing && i === 1 && j === 1;
      return [
        path(`M${x - 81} ${y - 9}h162m-162 18h162`, {
          part: "bonds",
          tone: "soft",
        }),
        broken ? [] : electron(x, y - 9, { part: "bonds" }),
        electron(x, y + 9, { part: "bonds" }),
      ];
    }),
  ),
  columns.flatMap((x) =>
    [0, 1].map((j) => {
      const y = rows[j] + 75;
      return [
        path(`M${x - 9} ${y - 41}v82m18 -82v82`, {
          part: "bonds",
          tone: "soft",
        }),
        electron(x - 9, y, { part: "bonds" }),
        electron(x + 9, y, { part: "bonds" }),
      ];
    }),
  ),
];

/** One row of atoms. The bond with the hole is counted from the left. */
const chainOf = (y: number, empty: number, part: string): Draw =>
  [90, 257, 423, 590].map((x, i) => [
    circle(x, y, 28, "Si", { part }),
    i < 3
      ? [
          path(`M${x + 32} ${y - 9}h103m-103 18h103`, { part, tone: "soft" }),
          electron(x + 83, y + 9, { part }),
          i === empty
            ? hole(x + 83, y - 9, { part, tone: "action" })
            : electron(x + 83, y - 9, { part }),
        ]
      : [],
  ]);

/** Atoms of silicon in good order, or in a loose net. */
const net = (left: number, loose: number, part: string): Draw => {
  const at = (i: number, j: number) => [
    left + i * 58 + loose * Math.sin(i * 7.3 + j * 3.1),
    50 + j * 58 + loose * Math.sin(i * 2.7 + j * 9.4 + 1),
  ];
  const all = [0, 1, 2, 3, 4];
  return all.flatMap((i) =>
    all.map((j) => {
      const [x, y] = at(i, j);
      const link = (a: number, b: number) => {
        const [x2, y2] = at(a, b);
        return line(x, y, x2, y2, { part, tone: "soft" });
      };
      // Some bonds are missing where the order is broken.
      const whole = (n: number) => !loose || (i * 3 + j * 5 + n) % 6 > 0;
      return [
        i < 4 && whole(0) ? link(i + 1, j) : [],
        j < 4 && whole(2) ? link(i, j + 1) : [],
        path(`M${x - 9} ${y}a9 9 0 1 0 18 0a9 9 0 1 0 -18 0z`, {
          part,
          fill: true,
          ...(loose && { tone: "action" as const }),
        }),
      ];
    }),
  );
};

const lesson: Lesson = {
  id: "semiconductor-doping",
  course: "EEE 2187",
  title: "Semiconductors and doping",
  topics: [
    "Classification of Metals",
    "Intrinsic and extrinsic semiconductors",
    "Doping",
  ],
  asked:
    "In eight of the ten finals, for 3 or 4 marks: a definition, n type against p type, or what doping is for. One class test asked two parts of it, for 6 and 7 marks.",
  recap: "write",
  stages: {
    bands: {
      label:
        "Energy bands. In a conductor the conduction band and the valence band overlap. In a semiconductor there is a gap of about one electron volt between them. In an insulator the gap is wider than five electron volts.",
      draw: [
        box(20, 80, 180, 140, [], { part: "con conduction" }),
        box(20, 180, 180, 150, [], { part: "con valence" }),
        text(110, 130, "conduction", { part: "con conduction" }),
        text(110, 285, "valence", { part: "con valence" }),
        [50, 80, 110, 140, 170].map((x) =>
          electron(x, 200, { part: "con", tone: "action" }),
        ),
        box(250, 60, 180, 90, [], { part: "semi conduction" }),
        text(340, 122, "conduction", { part: "semi conduction" }),
        electron(310, 82, { part: "semi", tone: "action" }),
        electron(370, 82, { part: "semi", tone: "action" }),
        box(250, 240, 180, 90, [], { part: "semi valence" }),
        text(340, 302, "valence", { part: "semi valence" }),
        hole(310, 260, { part: "semi", tone: "action" }),
        hole(370, 260, { part: "semi", tone: "action" }),
        arrow(270, 236, 270, 155, { part: "semi" }),
        text(360, 196, "1.1 eV", { part: "semi" }),
        box(480, 30, 180, 80, "conduction", { part: "ins conduction" }),
        box(480, 280, 180, 80, "valence", { part: "ins valence" }),
        arrow(505, 276, 505, 115, { part: "ins" }),
        text(590, 196, "> 5 eV", { part: "ins" }),
        text(110, 396, "conductor", { small: true, part: "con" }),
        text(340, 396, "semiconductor", { small: true, part: "semi" }),
        text(570, 396, "insulator", { small: true, part: "ins" }),
      ],
    },
    kinds: {
      head: ["", "Ω cm", "Examples"],
      rows: [
        ["Conductor", "$10^{-6}$", "copper, silver"],
        ["Semiconductor", "$50$ to $50\\,000$", "germanium, silicon"],
        ["Insulator", "$10^{12}$", "mica, glass"],
      ],
    },
    pure: {
      label:
        "A crystal of pure silicon. Each atom shares pairs of electrons with four neighbours. One bond is broken: its electron is free, and a hole stays in the bond.",
      draw: [
        lattice("Si", true),
        hole(455, 201, { part: "hole", tone: "action" }),
        electron(512, 146, { part: "free", tone: "action" }),
        arrow(464, 190, 498, 158, { part: "free", tone: "action" }),
        text(455, 116, "electron", { part: "free", tone: "action" }),
        text(455, 258, "hole", { part: "hole", tone: "action" }),
      ],
    },
    hop: {
      label:
        "Two rows of atoms. First the hole is in the middle bond. An electron from the bond on its left jumps in. Then the hole is in the left bond.",
      draw: [
        chainOf(130, 1, "first"),
        path("M173 104C200 50 300 50 334 100M334 100l-19 -8M334 100l0 -21", {
          part: "first",
          tone: "action",
        }),
        text(90, 50, "first", { part: "first" }),
        chainOf(320, 0, "then"),
        text(90, 240, "then", { part: "then" }),
        arrow(340, 270, 186, 270, { part: "then", tone: "action" }),
        text(400, 270, "hole", {
          part: "then",
          tone: "action",
          at: "middle",
        }),
      ],
    },
    currents: {
      label:
        "A piece of silicon between minus on the left and plus on the right. Free electrons run to the plus side. Holes run to the minus side.",
      draw: [
        box(100, 100, 480, 200),
        path("M100 200H30M580 200H650"),
        sign(55, 160, false, {}, 13),
        sign(625, 160, true, {}, 13),
        electron(150, 155, { part: "electrons", tone: "action" }),
        text(255, 155, "electrons", { part: "electrons", tone: "action" }),
        arrow(345, 155, 530, 155, { part: "electrons", tone: "action" }),
        hole(530, 245, { part: "holes" }),
        text(460, 245, "holes", { part: "holes" }),
        arrow(400, 245, 150, 245, { part: "holes" }),
      ],
    },
    donor: {
      label:
        "Silicon with one phosphorus atom in the middle. Four of its electrons are in bonds, and the fifth is almost free.",
      draw: [
        lattice("P", false),
        electron(398, 160, { part: "extra", tone: "action" }),
        text(455, 116, "5th electron", { part: "extra", tone: "action" }),
      ],
    },
    acceptor: {
      label:
        "Silicon with one boron atom in the middle. One of its four bonds has only one electron. The empty place is a hole.",
      draw: [
        lattice("B", true),
        hole(455, 201, { part: "hole", tone: "action" }),
        text(455, 258, "hole", { part: "hole", tone: "action" }),
      ],
    },
    levels: {
      label:
        "Two band pictures. In n type silicon a donor level lies just below the conduction band. In p type silicon an acceptor level lies just above the valence band.",
      draw: [
        text(175, 26, "n type", { part: "donor" }),
        box(40, 55, 270, 80, [], { part: "donor" }),
        text(175, 108, "conduction", { part: "donor" }),
        [90, 145, 205, 260].map((x) => [
          electron(x, 76, { part: "donor", tone: "action" }),
          arrow(x, 160, x, 139, { part: "donor", tone: "action" }),
        ]),
        line(50, 165, 300, 165, {
          part: "donor",
          tone: "action",
          dashed: true,
        }),
        text(175, 198, "donor level", { part: "donor", tone: "action" }),
        box(40, 300, 270, 80, "valence", { part: "donor" }),
        text(505, 26, "p type", { part: "acceptor" }),
        box(370, 55, 270, 80, "conduction", { part: "acceptor" }),
        text(505, 236, "acceptor level", { part: "acceptor", tone: "action" }),
        line(380, 270, 630, 270, {
          part: "acceptor",
          tone: "action",
          dashed: true,
        }),
        [420, 475, 535, 590].map((x) => [
          hole(x, 320, { part: "acceptor", tone: "action" }),
          arrow(x, 296, x, 275, { part: "acceptor", tone: "action" }),
        ]),
        box(370, 300, 270, 80, [], { part: "acceptor" }),
        text(505, 354, "valence", { part: "acceptor" }),
      ],
    },
    types: {
      head: ["", "n type", "p type"],
      rows: [
        [
          "Added atom",
          "P, As, Sb: 5 outer electrons",
          "B, Ga, In: 3 outer electrons",
        ],
        ["It is a", "donor", "acceptor"],
        ["Majority", "electrons", "holes"],
        ["Minority", "holes", "electrons"],
        ["Charge", "neutral", "neutral"],
      ],
    },
    order: {
      label:
        "Left, the atoms of a single crystal stand in one regular pattern. Right, in amorphous silicon they stand in a loose net with missing bonds.",
      draw: [
        net(54, 0, "crystal"),
        net(394, 13, "loose"),
        text(170, 350, "single crystal", { part: "crystal" }),
        text(510, 350, "amorphous", { part: "loose" }),
      ],
    },
    write: {
      points: [
        "Bands: overlap, about 1 eV, above 5 eV",
        "Intrinsic: pure, so $n = p$",
        "n type: 5 outer electrons, donor, electrons",
        "p type: 3 outer electrons, acceptor, holes",
        "New level: 0.05 eV from a band",
      ],
    },
  },
  scenes: [
    {
      id: "bands",
      title: "Who lets current through",
      lines: [
        {
          say: "To carry a current, an electron has to get away from its atom. What matters is how much energy that takes.",
          cue: "bands",
        },
        {
          say: "Think of energy as height. In the valence band, electrons are tied in bonds. Above it, in the conduction band, they are free.",
          cue: "bands:valence,conduction",
        },
        {
          say: "In a conductor such as copper, the bands overlap. So it always has free electrons.",
          cue: "bands:con",
        },
        {
          say: "In an insulator such as mica, there is a wide gap. Almost no electron gets across.",
          cue: "bands:ins",
          formula: "E_g > 5\\text{ eV}",
        },
        {
          say: "A semiconductor such as silicon has a small gap. The warmth of a room already lifts a few electrons over it.",
          cue: "bands:semi",
          formula:
            "\\text{Si: } 1.1\\text{ eV} \\qquad \\text{Ge: } 0.67\\text{ eV}",
        },
        {
          say: "Their resistivity shows the same: very low, in the middle, or very high.",
          cue: "kinds",
          formula: "",
        },
      ],
      stop: {
        question: "Pure silicon gets warmer. What happens to its resistance?",
        choices: [
          "It rises, as in a metal",
          "It rises, because the gap gets wider",
          "It falls, because more electrons get free",
          "It stays the same, because the silicon is pure",
        ],
        answer: 2,
        because:
          "Heat lifts more electrons over the gap. We say that a semiconductor has a negative temperature coefficient. A metal has a positive one.",
      },
    },
    {
      id: "pure",
      title: "Pure silicon",
      lines: [
        {
          say: "A silicon atom shares its four outer electrons with four neighbours. Each shared pair is a covalent bond.",
          cue: "pure:atoms,bonds",
        },
        {
          say: "Pure silicon is called intrinsic. Heat breaks a few bonds. Each time an electron gets free, and leaves an empty place, a hole.",
          cue: "pure:free,hole",
          formula: "n = p = n_i",
        },
        {
          say: "An electron from the next bond can jump into this hole. So the hole seems to move the other way.",
          cue: "hop:first,then",
          formula: "",
        },
        {
          say: "So there are two currents. Free electrons run to the plus side, and holes run to the minus side.",
          cue: "currents",
        },
      ],
    },
    {
      id: "doping",
      title: "Doping",
      lines: [
        {
          say: "Doping means that we add a little of another element, maybe one atom in ten million. Then the silicon is called extrinsic.",
          cue: "donor:added,atoms",
        },
        {
          say: "Phosphorus has five outer electrons. Four go into bonds, and the fifth is almost free. It is a donor, and this is n type.",
          cue: "donor:added,extra",
        },
        {
          say: "Boron has only three. One bond misses an electron, so there is a hole. It is an acceptor, and this is p type.",
          cue: "acceptor:added,hole",
        },
        {
          say: "In n type, electrons are the majority, and holes the minority. In p type it is the other way round. Both stay neutral.",
          cue: "types:5",
        },
      ],
      stop: {
        question:
          "Silicon is doped with aluminium, which has three outer electrons. What do you get?",
        choices: [
          "p type, with holes as majority carriers",
          "n type, because aluminium is a metal",
          "p type, with a positive charge",
          "Intrinsic silicon with more bonds",
        ],
        answer: 0,
        because:
          "Three electrons fill only three bonds, so each atom gives a hole. The crystal stays neutral, because each atom brings as many protons as electrons.",
      },
    },
    {
      id: "levels",
      title: "What it does to the bands",
      lines: [
        {
          say: "In the band picture, the fifth electron sits on a donor level, just below the conduction band. A little warmth lifts it up.",
          cue: "levels:donor",
          formula: "0.05\\text{ eV instead of } 1.1\\text{ eV}",
        },
        {
          say: "Boron makes an acceptor level, just above the valence band. Electrons jump up into it, and leave holes behind.",
          cue: "levels:acceptor",
        },
        {
          say: "So one atom in ten million is enough. It gives more than a hundred thousand times as many carriers.",
          cue: "levels:donor,acceptor",
          formula:
            "5 \\times 10^{15} \\gg 1.5 \\times 10^{10}\\ \\text{per cm}^3",
        },
        {
          say: "Order matters too. In a single crystal the atoms stand in one pattern, so electrons move fast. Good chips need that.",
          cue: "order:crystal",
          formula: "",
        },
        {
          say: "In amorphous silicon the pattern is broken, and electrons are slow. But it can be laid on a sheet that bends, for a display.",
          cue: "order:loose",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw the three band pictures, with the gap beside each.",
          cue: "write:1",
        },
        {
          say: "Define intrinsic: pure, and heat makes electrons and holes in pairs.",
          cue: "write:2",
        },
        {
          say: "Extrinsic means doped. Five outer electrons make n type.",
          cue: "write:3",
        },
        {
          say: "Three outer electrons make p type.",
          cue: "write:4",
        },
        {
          say: "Then draw the donor level near the upper band, and the acceptor level near the lower one.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const share = rand.of([1, 2, 5, 10]);
    const made = 50 / share;
    const many = share === 1 ? "one million" : `${share} million`;
    return [
      sort(
        rand,
        "Conductor, semiconductor or insulator?",
        {
          Conductor: ["Copper", "Its bands overlap"],
          Semiconductor: ["Germanium", "Its gap is 1.4 eV"],
          Insulator: ["Mica", "Its gap is 7 eV"],
        },
        "No gap, a gap of about 1 eV, or a gap above 5 eV: that decides it.",
      ),
      sort(
        rand,
        "Which belongs to n type, and which to p type?",
        {
          "n type": [
            "Doped with arsenic",
            "A level just below the conduction band",
            "Holes are the minority",
          ],
          "p type": [
            "Doped with gallium",
            "A level just above the valence band",
            "Holes are the majority",
          ],
        },
        "Five outer electrons give a donor and free electrons. Three give an acceptor and holes.",
      ),
      number(
        `Silicon has $5 \\times 10^{22}$ atoms in one cubic centimetre. One atom in ${many} is replaced by phosphorus, and each gives one free electron. How many are that? Answer in units of $10^{15}$ per cm³.`,
        made,
        "× 10¹⁵ per cm³",
        `$\\dfrac{5 \\times 10^{22}}{${share} \\times 10^6} = ${tidy(made)} \\times 10^{15}$. Pure silicon has only $1.5 \\times 10^{10}$ at room temperature.`,
      ),
      choice(
        rand,
        "A hole moves to the left through a crystal. What really moved?",
        [
          "Bound electrons, to the right, from bond to bond",
          "Protons, to the left, from atom to atom",
          "Free electrons, to the left, in the conduction band",
          "The silicon atoms, a little to the left",
        ],
        "An electron jumps from the bond on the left into the hole. So the electron goes right, and the empty place goes left.",
      ),
      choice(
        rand,
        "n type silicon has many free electrons. Why does it have no charge?",
        [
          "Each donor atom brings as many protons as electrons",
          "There are as many holes as free electrons",
          "The holes carry a bigger charge than the electrons",
          "The free electrons leave through the surface",
        ],
        "A phosphorus atom is neutral before it goes in. When its fifth electron walks away, a positive ion stays, and together they are still zero.",
      ),
      order(
        rand,
        "Phosphorus is added to silicon. Put what happens in order.",
        [
          "A phosphorus atom takes the place of a silicon atom",
          "Four of its outer electrons go into bonds",
          "The fifth is left over, on the donor level",
          "Warmth lifts it into the conduction band",
        ],
        "The step from the donor level is only about 0.05 eV, so at room temperature almost every donor has given its electron away.",
      ),
      choice(
        rand,
        "Why is a fast processor made from single crystal silicon, and not from amorphous silicon?",
        [
          "In a regular pattern, electrons move much faster",
          "A single crystal is cheaper and easier to bend",
          "Amorphous silicon can’t be doped at all",
          "A single crystal has no gap between its bands",
        ],
        "Broken bonds and disorder catch and scatter electrons. Amorphous silicon is slower, but it is cheap and can be laid on plastic.",
      ),
    ];
  },
  written: [
    (rand) => {
      const giver = rand.of(["arsenic", "antimony"]);
      const taker = rand.of(["gallium", "indium"]);
      return {
        ask: `One piece of silicon is doped with ${giver}, another one with ${taker}. Explain with band diagrams what changes, and why both conduct better than before.`,
        guide: [
          [
            1,
            `A drawing of the bonds with ${giver}: 5 outer electrons, so one is left over`,
          ],
          [
            1,
            `A drawing of the bonds with ${taker}: 3 outer electrons, so one place stays empty`,
          ],
          [
            1,
            "Band diagram of n type: the donor level about 0.05 eV below the conduction band",
          ],
          [
            1,
            "Band diagram of p type: the acceptor level just above the valence band",
          ],
          [
            1,
            "The step is much smaller than 1.1 eV, so at room temperature almost every added atom gives a carrier",
          ],
          [
            1,
            "Many more carriers, so a higher conductivity: by electrons in n type, by holes in p type",
          ],
        ],
      };
    },
    () => ({
      ask: "What is the difference between an intrinsic and an extrinsic semiconductor? Explain the electron current and the hole current.",
      guide: [
        [
          1,
          "Intrinsic: very pure, with $n = p = n_i$, and its carriers come from heat",
        ],
        [1, "Extrinsic: doped, so one kind of carrier is in the majority"],
        [
          1,
          "Electron current: free electrons in the conduction band move to the plus side",
        ],
        [
          1,
          "Hole current: electrons jump from bond to bond, so the holes move to the minus side. Both currents add up",
        ],
      ],
    }),
  ],
  past: {
    test: [
      "df087ec6-1c69-406e-aa89-e5798485aeb1",
      "271f45f6-3e90-4f93-8402-d2fc3f923313",
    ],
    final: [
      "7e6b1922-1a24-4705-ba0f-f4210f1e0021",
      "e2b8d845-cfed-4bd3-9ba5-9177f046af4b",
      "6e23e82a-f75e-417e-8d33-ab3183fe8625",
      "395e37d9-7e9e-456f-a07b-b6f1e6761220",
    ],
  },
};
export default lesson;
