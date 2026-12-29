import { arrow, circle, dot, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  cut,
  edge,
  hatch,
  liquid,
  melt,
  oval,
  rect,
  sand,
  tag,
  turn,
  type Point,
} from "./parts";

/** One of the two screws, seen from above. */
const screw = (y: number) =>
  path(
    `M14 ${y - 6}H52M14 ${y + 6}H52M52 ${y - 17}H330L342 ${y}L330 ${y + 17}H52z${Array.from({ length: 12 }, (_, i) => `M${62 + i * 22} ${y + 17}l14 -34`).join("")}`,
    { part: "screws" },
  );
/** From polymer to pellets, without a stop. */
const plant: Draw = [
  path("M44 142H72M116 142H182M218 142H286M314 142H356V238H44V142", {
    part: "screws",
  }),
  screw(170),
  screw(210),
  path("M72 142V112L46 66H142L116 112V142", { part: "polymer" }),
  sand(
    [
      [
        [52, 70],
        [136, 70],
        [112, 112],
        [112, 138],
        [76, 138],
        [76, 112],
      ],
    ],
    { part: "polymer", tone: "action", gap: 13 },
  ),
  arrow(200, 98, 200, 140, { part: "fibres", tone: "action" }),
  path("M182 142V112M218 142V112", { part: "fibres" }),
  arrow(300, 140, 300, 98, { part: "gas" }),
  path("M286 142V122M314 142V122", { part: "gas" }),
  cut([rect(356, 150, 20, 80)], { part: "strands" }),
  path(
    [-14, 0, 14]
      .map(
        (off) =>
          `M376 ${190 + off}C400 ${190 + off} 396 ${286 + off} 426 ${286 + off}H524C552 ${286 + off} 540 ${205 + off / 3} 576 ${205 + off / 3}H590`,
      )
      .join(""),
    { part: "strands", tone: "action" },
  ),
  liquid(406, 256, 138, 66, { part: "water" }),
  path("M400 240V330H550V240", { part: "water" }),
  circle(600, 178, 18, [], { part: "cutter" }),
  circle(600, 232, 18, [], { part: "cutter" }),
  path("M622 205l34 -22v44z", { part: "cutter", fill: true }),
  [
    [622, 262],
    [640, 276],
    [614, 288],
    [634, 302],
    [604, 318],
    [622, 324],
    [642, 320],
    [656, 326],
    [588, 326],
  ].map(([x, y]) => dot(x, y, { part: "pellets", tone: "action" })),
  path("M574 290V336H670V290", { part: "pellets" }),
  text(94, 34, "polymer", { part: "polymer" }),
  text(200, 74, "fibres", { part: "fibres", tone: "action" }),
  text(300, 74, "gas", { part: "gas" }),
  text(200, 274, "twin screws", { part: "screws" }),
  text(450, 200, "strands", { part: "strands", tone: "action" }),
  text(475, 364, "water", { part: "water" }),
  text(612, 128, "cutter", { part: "cutter" }),
  text(618, 370, "pellets", { part: "pellets", tone: "action" }),
];

/** Long chains, with something between them. */
const chains = (x: number, part: string) =>
  path(
    [92, 140, 188, 236]
      .map((y) => `M${x + 8} ${y}${"q15 -20 30 0t30 0t30 0t30 0t30 0t30 0"}`)
      .join(""),
    { part },
  );
const inside: Draw = [
  chains(14, "soft"),
  chains(244, "chalk"),
  chains(474, "fibre"),
  [116, 164, 212].map((y, row) =>
    [0, 1, 2, 3, 4].map((i) =>
      dot(42 + i * 34 + (row % 2) * 12, y, { part: "soft", tone: "action" }),
    ),
  ),
  [
    [276, 116],
    [340, 114],
    [402, 118],
    [306, 164],
    [370, 164],
    [420, 162],
    [274, 212],
    [336, 212],
    [398, 212],
  ].map(([x, y]) =>
    path(
      `M${x - 13} ${y + 5}L${x - 7} ${y - 11}L${x + 8} ${y - 9}L${x + 13} ${y + 3}L${x + 2} ${y + 12}z`,
      {
        part: "chalk",
        tone: "action",
        fill: true,
      },
    ),
  ),
  [
    [486, 108, 566, 124],
    [586, 120, 666, 108],
    [500, 172, 590, 156],
    [604, 156, 660, 170],
    [488, 204, 560, 220],
    [580, 220, 664, 204],
  ].map(([x1, y1, x2, y2]) =>
    path(`M${x1} ${y1 - 3}L${x2} ${y2 - 3}V${y2 + 3}L${x1} ${y1 + 3}z`, {
      part: "fibre",
      tone: "action",
      fill: true,
    }),
  ),
  text(112, 286, "plasticiser", { part: "soft" }),
  text(342, 286, "chalk", { part: "chalk" }),
  text(572, 286, "glass fibre", { part: "fibre" }),
  text(112, 328, "soft", { part: "soft", tone: "action" }),
  text(342, 328, "stiff", { part: "chalk", tone: "action" }),
  text(572, 328, "strong", { part: "fibre", tone: "action" }),
  text(340, 46, "between the chains"),
];

const arc = (x: number, y: number, from: number, to: number): Point[] =>
  Array.from({ length: 25 }, (_, i) => {
    const angle = ((from + ((to - from) * i) / 24) * Math.PI) / 180;
    return [x + 68 * Math.cos(angle), y + 68 * Math.sin(angle)];
  });
/** The hollow of an internal mixer: two round rooms that are open above. */
const hollow = [
  ...arc(445, 226, -72.9, -317.4),
  ...arc(545, 226, 137.4, -107.1),
];
const rotor = (x: number, lean: number): Point[] =>
  oval(0, 0, 60, 22).map(([a, b]) => {
    const turned = (lean * Math.PI) / 180;
    return [
      x + a * Math.cos(turned) - b * Math.sin(turned),
      226 + a * Math.sin(turned) + b * Math.cos(turned),
    ];
  });
const mixers: Draw = [
  path("M46 96H254M60 96V270Q60 310 100 310H200Q240 310 240 270V96", {
    part: "dry",
  }),
  sand(
    [
      [
        [66, 170],
        [100, 196],
        [150, 206],
        [200, 196],
        [234, 170],
        [234, 270],
        [200, 304],
        [100, 304],
        [66, 270],
      ],
    ],
    { part: "dry", tone: "action" },
  ),
  path("M144 336V280H88L76 262M156 336V280H212L224 262", { part: "dry" }),
  turn(150, 150, 40, 200, 340, { part: "dry" }),
  text(150, 372, "dry blend", { part: "dry" }),
  cut(
    [
      [
        [465, 136],
        ...hollow,
        [525, 136],
        [650, 136],
        [650, 316],
        [340, 316],
        [340, 136],
      ],
    ],
    { part: "closed" },
  ),
  hatch(
    [[[467, 160], ...hollow, [523, 160]], rotor(445, 50), rotor(545, -50)],
    { part: "closed", tone: "action", gap: 11, back: true },
  ),
  edge([rotor(445, 50), rotor(545, -50)], { part: "closed" }),
  turn(445, 226, 14, 330, 210, { part: "closed" }),
  turn(545, 226, 14, 210, 330, { part: "closed" }),
  path("M468 62H522V156L495 168L468 156z", { part: "closed" }),
  arrow(495, 74, 495, 138, { part: "closed", tone: "action" }),
  text(566, 92, "ram", { part: "closed" }),
  tag(396, 92, "rotors", [410, 110, 432, 206], { part: "closed" }),
  text(495, 360, "internal mixer", { part: "closed" }),
];

/** The band of plastic that goes around the slow roll. */
const band = [oval(238, 206, 104), oval(238, 206, 92)];
const mill: Draw = [
  hatch(band, { part: "melt", tone: "action", gap: 9 }),
  circle(238, 206, 104, [], { part: "melt", tone: "action" }),
  circle(238, 206, 90, "slow", { part: "slow" }),
  circle(434, 206, 90, "fast", { part: "fast" }),
  turn(238, 206, 58, 215, 325, { part: "slow" }),
  turn(434, 206, 58, 325, 215, { part: "fast" }),
  melt(
    [
      [300, 134],
      [316, 116],
      [340, 108],
      [362, 118],
      [372, 140],
      [348, 178],
      [343, 206],
      [340, 206],
      [328, 170],
    ],
    { part: "melt" },
  ),
  text(338, 74, "melt", { part: "melt", tone: "action" }),
  tag(338, 356, "narrow gap", [338, 334, 338, 212], { part: "gap" }),
];

const lesson: Lesson = {
  id: "compounding",
  course: "ME 2255",
  title: "Compounding: mixing a plastic before moulding",
  topics: ["Compounding"],
  asked:
    "No paper in our bank asked for it so far. It is in the syllabus next to the moulding processes, so know what it is, five additives, and one machine, for 3 to 5 marks.",
  recap: "write",
  stages: {
    plant: {
      label:
        "A twin screw extruder. Polymer falls from a hopper into the barrel with two screws. Glass fibres come in further on, and gas leaves through a vent. The melt comes out as strands, runs through water, and is cut into pellets.",
      draw: plant,
    },
    inside: {
      label:
        "Three plastics made large. On the left, small drops of plasticiser lie between the chains. In the middle, grains of chalk. On the right, straight glass fibres.",
      draw: inside,
    },
    added: {
      head: ["Added", "Such as", "Gives"],
      rows: [
        ["Plasticiser", "oil", "softness"],
        ["Filler, fibre", "chalk, glass", "stiffness"],
        ["Stabiliser", "metal salts", "long life"],
        ["Lubricant", "wax", "flow"],
        ["Colourant", "pigment", "colour"],
        ["Flame retardant", "$\\mathrm{Al(OH)_3}$", "less fire"],
      ],
    },
    recipe: {
      head: ["Soft PVC", "phr", "Share"],
      rows: [
        ["PVC resin", "100", "50%"],
        ["Plasticiser", "50", "25%"],
        ["Chalk", "40", "20%"],
        ["Stabiliser", "6", "3%"],
        ["Wax and colour", "4", "2%"],
        ["Total", "200", "100%"],
      ],
    },
    mixers: {
      label:
        "On the left a pot with a fast blade that stirs dry powder. On the right an internal mixer, cut open: two rotors knead the melt in a closed chamber, and a ram presses it down.",
      draw: mixers,
    },
    mill: {
      label:
        "A two roll mill from the end. Two rolls turn towards each other, one slowly and one fast. The melt is drawn through the narrow gap, and a band of it goes around the slow roll.",
      draw: mill,
    },
    write: {
      points: [
        "Polymer and additives, mixed in the melt, before moulding",
        "Five additives, each with its job",
        "Share $= \\dfrac{\\text{phr of it}}{\\text{phr of all}} \\times 100\\%$",
        "In batches: internal mixer, two roll mill",
        "Without a stop: twin screws, strands, water, pellets",
      ],
    },
  },
  scenes: [
    {
      id: "why",
      title: "Why mix at all?",
      lines: [
        {
          say: "Raw P V C is a hard, white powder that breaks down when you heat it. That alone makes no cable cover.",
          text: "Raw PVC is a hard, white powder that breaks down when you heat it. That alone makes no cable cover.",
          cue: "plant:polymer",
        },
        {
          say: "So other substances, called additives, are mixed in first. This mixing before the moulding is compounding.",
          cue: "plant:polymer,fibres,screws",
        },
        {
          say: "Out come pellets: equal grains, with the whole mixture in each. Any moulding machine can melt them.",
          cue: "plant:cutter,pellets",
        },
      ],
    },
    {
      id: "added",
      title: "What goes in",
      lines: [
        {
          say: "A plasticiser is an oily liquid. It goes between the long chains and lets them slide, so the plastic gets soft.",
          cue: "inside:soft",
        },
        {
          say: "A filler, such as chalk powder, makes it stiffer and cheaper.",
          cue: "inside:chalk",
        },
        {
          say: "Glass fibres carry the load, like the steel in concrete. This is reinforcement.",
          cue: "inside:fibre",
        },
        {
          say: "A stabiliser protects it from heat and sunlight. A lubricant helps the melt to flow.",
          cue: "added:4",
        },
        {
          say: "A colourant gives the colour, and a flame retardant makes it hard to burn.",
          cue: "added:6",
        },
      ],
      stop: {
        question:
          "A garden chair stands in the sun. After one summer it is pale and cracks. What was missing in the compound?",
        choices: ["A filler", "A stabiliser", "A lubricant", "A plasticiser"],
        answer: 1,
        because:
          "Sunlight breaks the long chains. A stabiliser against light stops this. A plasticiser would only make the chair soft.",
      },
    },
    {
      id: "recipe",
      title: "Read a recipe",
      lines: [
        {
          say: "A recipe counts in p h r, parts per hundred of resin. Resin is the raw polymer, so it always gets one hundred.",
          text: "A recipe counts in phr, parts per hundred of resin. Resin is the raw polymer, so it always gets 100.",
          cue: "recipe:1",
        },
        {
          say: "Here fifty parts of plasticiser, forty of chalk, and ten others come on top. The total is two hundred.",
          cue: "recipe:6",
        },
        {
          say: "For the share in percent, divide by this total. So a quarter of the cover is plasticiser.",
          cue: "recipe:2",
          formula:
            "\\text{share} = \\frac{\\text{phr of it}}{\\text{phr of all}} \\times 100\\%",
        },
      ],
      stop: {
        question:
          "A compound has 100 parts of resin and 25 phr of chalk, and nothing else. How much of it is chalk?",
        say: "A compound has a hundred parts of resin and twenty five p h r of chalk, and nothing else. How much of it is chalk?",
        choices: ["25%", "75%", "20%", "80%"],
        answer: 2,
        because:
          "All parts together are 125. So $25/125 = 20\\%$. With 25% you forget that the chalk is part of the total too.",
      },
    },
    {
      id: "mix",
      title: "How it is mixed",
      lines: [
        {
          say: "First, a fast blade stirs powder and additives to a dry blend. But nothing is joined yet.",
          cue: "mixers:dry",
        },
        {
          say: "Real mixing needs a melt. In an internal mixer, two rotors knead it in a hot chamber, closed by a ram.",
          cue: "mixers:closed",
        },
        {
          say: "A two roll mill is open. One roll is faster, so the melt in the gap is sheared: its layers slide, and lumps break up.",
          cue: "mill:melt,slow,fast,gap",
        },
        {
          say: "Both work in batches. A twin screw extruder never stops. Its two screws push, melt and mix at once.",
          cue: "plant:polymer,screws",
        },
        {
          say: "Fibres come in later, at the side, so that fewer of them break. A vent lets out gas.",
          cue: "plant:fibres,gas",
        },
        {
          say: "The melt leaves as strands. Water cools them, and a cutter makes pellets.",
          cue: "plant:strands,water,cutter,pellets",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define it first: a polymer is mixed with additives in the melt, before it is moulded.",
          cue: "write:1",
        },
        {
          say: "Name five additives, each with its job and an example.",
          cue: "write:2",
        },
        {
          say: "Sketch the twin screw line, and name the two machines that work in batches.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [soft, chalk, rest] = rand.of([
      [40, 50, 10],
      [60, 30, 10],
      [50, 90, 10],
      [30, 15, 5],
    ] as const);
    const all = 100 + soft + chalk + rest;
    const filler = rand.of([25, 60]);
    const batch = rand.of([160, 320, 400]);
    return [
      number(
        `A cable compound has 100 parts of PVC, ${soft} phr of plasticiser, ${chalk} phr of chalk and ${rest} phr of other additives. What is the share of the plasticiser, in percent?`,
        (soft / all) * 100,
        "%",
        `All parts: $100 + ${soft} + ${chalk} + ${rest} = ${all}$. So $${soft}/${all} = ${Number(((soft / all) * 100).toFixed(1))}\\%$.`,
      ),
      number(
        `You need ${batch} kg of a compound from polypropylene with ${filler} phr of chalk, and nothing else. How much chalk do you weigh?`,
        (batch * filler) / (100 + filler),
        "kg",
        `All parts are ${100 + filler}, and ${filler} of them are chalk: $${batch} \\times ${filler}/${100 + filler} = ${(batch * filler) / (100 + filler)}$ kg.`,
      ),
      sort(
        rand,
        "What is each additive for?",
        {
          "Soft or strong": ["Plasticiser", "Glass fibre"],
          Protection: ["Stabiliser", "Flame retardant"],
          "Easy moulding": ["Lubricant"],
        },
        "Some additives change the strength, some protect the plastic later, and some only help the machine.",
      ),
      order(
        rand,
        "Glass fibre pellets are made on a twin screw extruder. Put the steps in order.",
        [
          "The polymer falls from the hopper into the barrel",
          "The screws melt the polymer",
          "Glass fibres come in at the side",
          "The melt leaves the die as strands",
          "Water cools the strands",
          "A cutter makes pellets",
        ],
        "The polymer has to be melted before the fibres come, and the strands have to be hard before they are cut.",
      ),
      choice(
        rand,
        "Why do glass fibres enter the extruder at the side, and not with the polymer?",
        [
          "Hard grains and long mixing would break them",
          "They would melt too early in the barrel",
          "They are too light for the hopper",
          "They must stay dry until the die",
        ],
        "Long fibres carry more load. In the melt they slide, while hard grains would grind them to dust.",
      ),
      choice(
        rand,
        "Why do the rolls of a two roll mill turn at different speeds?",
        [
          "The melt is sheared in the gap, and lumps break up",
          "The melt then cools down faster",
          "The mill can run without a stop",
          "The gap between the rolls gets wider",
        ],
        "One side of the melt is pulled along faster than the other. So its layers slide over each other, and the additives spread.",
      ),
      sort(
        rand,
        "In batches, or without a stop?",
        {
          "In batches": ["Internal mixer", "Two roll mill", "Pot with a blade"],
          "Without a stop": ["Twin screw extruder"],
        },
        "The first three are filled, mix, and are emptied. In the extruder the material flows from one end to the other.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "What is compounding of plastics? Explain the functions of five additives, with examples.",
      guide: [
        [
          1,
          "A polymer is mixed with additives in the melt before it is moulded, mostly into pellets",
        ],
        [
          1,
          "Plasticiser, an oily liquid: soft. Filler, such as chalk: stiffer and cheaper",
        ],
        [1, "Reinforcement, such as glass fibre: stronger"],
        [
          1,
          "Stabiliser: against heat and sunlight. Lubricant: flows better. Colourant and flame retardant also count",
        ],
      ],
      figure: { label: "Three additives between the chains.", draw: inside },
    }),
    (rand) => {
      const [soft, chalk] = rand.of([
        [50, 90],
        [60, 30],
        [40, 50],
      ] as const);
      const all = 110 + soft + chalk;
      return {
        ask: `A compound has 100 parts of PVC, ${soft} phr of plasticiser, ${chalk} phr of chalk and 10 phr of other additives. Explain phr, find the shares of PVC and plasticiser in percent, and sketch a machine that makes the pellets.`,
        guide: [
          [1, "phr is parts per hundred parts of resin, by weight"],
          [
            1,
            `All parts are ${all}: PVC $100/${all} = ${10000 / all}\\%$, plasticiser $${soft}/${all} = ${(soft * 100) / all}\\%$`,
          ],
          [
            2,
            "Sketch: hopper, barrel with twin screws, die, strands, water, cutter",
          ],
        ],
        figure: { label: "A twin screw extruder with its line.", draw: plant },
      };
    },
  ],
  past: { test: [], final: [] },
};
export default lesson;
