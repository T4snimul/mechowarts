import { arrow, dot, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { cut, edge, melt, rect, sand, tag, type Point } from "./parts";

/** The spindle stands here. All other places are distances from it. */
const AXIS = 340;

/** The same ring of the wall, cut on the left and on the right. */
const both = (ring: Point[]): Point[][] =>
  [-1, 1].map((side) => ring.map(([r, y]): Point => [AXIS + side * r, y]));

/** A wall of bricks that are laid across the joints below them. */
const bricks = (
  [from, to]: [number, number],
  [top, bottom]: [number, number],
  part: string,
): Draw => {
  const rows = Math.round((bottom - top) / 23);
  const high = (bottom - top) / rows;
  let joints = "";
  for (let row = 0; row < rows; row++)
    for (const side of [-1, 1]) {
      const x = AXIS + side * (from + (to - from) * (row % 2 ? 0.34 : 0.66));
      const y = top + row * high;
      joints += `M${x} ${y}v${high}`;
      if (row) joints += `M${AXIS + side * from} ${y}L${AXIS + side * to} ${y}`;
    }
  return [
    path(joints, { part, tone: "soft" }),
    edge(both(rect(from, top, to - from, bottom - top)), { part }),
  ];
};

const loam = (ring: Point[], part = "loam") =>
  both(ring).map((side) =>
    path(`M${side.map((point) => point.join(" ")).join("L")}z`, {
      part,
      tone: "soft",
      fill: true,
    }),
  );

const spindle = (foot: number): Draw => [
  path(`M332 ${foot}V8H348V${foot}`, { part: "spindle" }),
  path("M292 40A48 13 0 0 0 388 40M378 55L388 40L397 56", {
    part: "turn",
    tone: "action",
  }),
];

/** The heart of the lesson: a board turns in a ring of bricks. */
const sweeping: Draw = [
  loam([
    [185, 115],
    [210, 115],
    [210, 285],
    [235, 285],
    [235, 345],
    [12, 345],
    [12, 325],
    [210, 325],
    [210, 295],
    [185, 295],
  ]),
  bricks([210, 300], [115, 285], "bricks"),
  bricks([235, 300], [285, 345], "bricks"),
  cut([rect(20, 345, 640, 24)], { part: "plate" }),
  spindle(345),
  path("M322 76H358V106H322z", { part: "arm" }),
  path("M358 84H505V98H358", { part: "arm" }),
  path("M372 98H523V297H548V323H372z", { part: "board", tone: "action" }),
  dot(396, 91, { part: "arm" }),
  dot(482, 91, { part: "arm" }),
  text(446, 210, "sweep", { part: "board", tone: "action" }),
  tag(238, 210, "spindle", [294, 210, 338, 210], { part: "spindle" }),
  text(82, 88, "bricks", { part: "bricks" }),
  tag(596, 60, "loam", [566, 74, 538, 130], { part: "loam" }),
  text(340, 396, "iron plate", { part: "plate" }),
];

/** The core is made in the same way, with the board on its outside. */
const core: Draw = [
  loam([
    [115, 115],
    [140, 115],
    [140, 345],
    [115, 345],
  ]),
  bricks([55, 115], [115, 345], "bricks"),
  cut([rect(140, 345, 400, 24)], { part: "plate" }),
  spindle(345),
  path("M322 70H358V100H322z", { part: "arm" }),
  path("M358 78H590V92H358", { part: "arm" }),
  path("M482 92H610V335H482z", { part: "board", tone: "action" }),
  dot(506, 85, { part: "arm" }),
  dot(570, 85, { part: "arm" }),
  text(546, 210, "sweep", { part: "board", tone: "action" }),
  tag(95, 210, "core", [130, 210, 210, 210], { part: "loam" }),
];

/** What the liquid iron fills between wall and core. */
const gap: Point[] = [
  [106, 110],
  [140, 110],
  [140, 290],
  [162, 290],
  [162, 320],
  [106, 320],
];

const closed: Draw = [
  sand([rect(20, 110, 85, 250), rect(575, 110, 85, 250)], { part: "sand" }),
  loam([
    [140, 110],
    [160, 110],
    [160, 270],
    [182, 270],
    [182, 320],
    [162, 320],
    [162, 290],
    [140, 290],
  ]),
  loam(
    [
      [86, 110],
      [106, 110],
      [106, 340],
      [86, 340],
    ],
    "loam core",
  ),
  loam([
    [106, 320],
    [182, 320],
    [182, 340],
    [106, 340],
  ]),
  bricks([160, 235], [110, 270], "bricks"),
  bricks([182, 235], [270, 340], "bricks"),
  bricks([44, 86], [110, 340], "core"),
  cut([rect(95, 340, 490, 20)], { part: "plate" }),
  both(gap).map((side) => melt(side, { part: "metal" })),
  melt(
    [
      [195, 48],
      [251, 48],
      [230, 76],
      [230, 112],
      [216, 112],
      [216, 76],
    ],
    { part: "metal" },
  ),
  melt(rect(450, 66, 16, 46), { part: "metal" }),
  cut(
    [
      [
        [105, 76],
        [216, 76],
        [216, 110],
        [105, 110],
      ],
      [
        [230, 76],
        [296, 76],
        [296, 110],
        [230, 110],
      ],
      [
        [384, 76],
        [450, 76],
        [450, 110],
        [384, 110],
      ],
      [
        [466, 76],
        [575, 76],
        [575, 110],
        [466, 110],
      ],
    ],
    { part: "cover" },
  ),
  text(120, 30, "metal", { part: "metal", tone: "action" }),
  text(340, 215, "core", { part: "core" }),
  tag(575, 30, "cover", [545, 46, 520, 92], { part: "cover" }),
  tag(62, 396, "sand", [62, 378, 62, 330], { part: "sand" }),
];

/** A short stalk of straw in the loam. */
const straw = (x: number, y: number, lean: number) =>
  `M${x} ${y}q22 ${-10 - lean} 48 ${lean}`;

/** The wall from close by, from the bricks to the liquid metal. */
const wall: Draw = [
  cut([rect(40, 70, 150, 125), rect(40, 215, 150, 125)], { part: "bricks" }),
  sand([rect(190, 70, 170, 270)], { part: "loam" }),
  path("M190 70H410V340H190z", { part: "loam" }),
  sand([rect(360, 70, 50, 270)], { part: "loam fine", gap: 9 }),
  path("M360 70V340", { part: "loam fine", dashed: true }),
  path(
    straw(208, 120, 10) +
      straw(290, 160, -6) +
      straw(216, 205, -8) +
      straw(288, 248, 12) +
      straw(214, 292, 8) +
      straw(300, 318, -10),
    { part: "straw", tone: "action" },
  ),
  path("M410 70h12v270h-12z", { part: "blacking", fill: true }),
  melt(rect(422, 70, 220, 270), { part: "metal" }),
  arrow(400, 205, 52, 205, { part: "gas", tone: "action", only: true }),
  text(115, 40, "brick", { part: "bricks" }),
  text(275, 40, "loam", { part: "loam" }),
  text(532, 40, "metal", { part: "metal", tone: "action" }),
  tag(240, 392, "straw", [240, 374, 240, 296], {
    part: "straw",
    tone: "action",
  }),
  tag(480, 392, "blacking", [440, 374, 417, 330], { part: "blacking" }),
];

/** Half of the outline is enough, because the sweep turns it around. */
const round = (x: number, half: [string, string], name: string): Draw => {
  const [d, other] = half;
  return [
    path(`M${x} 40V320`, { part: name, dashed: true, tone: "soft" }),
    path(other, { part: name }),
    path(d, { part: name, tone: "action" }),
    text(x, 360, name, { part: name }),
  ];
};
const shapes: Draw = [
  round(
    120,
    [
      "M120 80H170V260H200V290H120",
      "M120 80H70V260H40V290H120M95 80V290M145 80V290",
    ],
    "cylinder",
  ),
  round(
    340,
    [
      "M340 90Q385 92 388 150Q392 230 432 270V290H340",
      "M340 90Q295 92 292 150Q288 230 248 270V290H340",
    ],
    "bell",
  ),
  round(
    562,
    [
      "M562 285Q650 280 652 130H670",
      "M562 285Q474 280 472 130H454M472 130H652",
    ],
    "pan",
  ),
];

const lesson: Lesson = {
  id: "loam-mould",
  course: "ME 2255",
  title: "Loam moulding: big round castings without a pattern",
  topics: ["Loam mold"],
  asked:
    "No paper in our bank asked for it so far. It is in the syllabus, so know the sketch, the steps and the uses for 3 to 5 marks.",
  recap: "write",
  stages: {
    sweep: {
      label:
        "A section through a loam mould while it is made. A spindle stands on an iron plate. An arm on it carries a board, the sweep. A ring of bricks stands around, and the board shapes the loam on its inside.",
      draw: sweeping,
    },
    wall: {
      label:
        "The wall of the mould from close by. From left to right: bricks with a gap, a thick layer of loam with straw in it, a thin fine layer, black coating, and liquid metal.",
      draw: wall,
    },
    core: {
      label:
        "The core on its own plate. It is a narrow ring of bricks with loam on its outside. The sweep turns around it.",
      draw: core,
    },
    closed: {
      label:
        "The finished mould in a pit. The core stands in the middle, a cover lies on top, and sand is rammed around the bricks. Metal fills the gap between wall and core.",
      draw: closed,
    },
    shapes: {
      label:
        "Three round castings with their axis: a cylinder with a flange, a bell, and a pan with a round bottom. Half of each outline is marked. It is the edge of the sweep.",
      draw: shapes,
    },
    compare: {
      head: ["", "Loam", "Green sand"],
      rows: [
        ["Sand", "wet paste", "damp"],
        ["Shape", "sweep", "pattern"],
        ["Wall", "bricks", "box"],
        ["Drying", "long", "none"],
        ["For", "one, big, round", "many, any shape"],
      ],
    },
    write: {
      points: [
        "Sketch: plate, bricks, sweep, loam",
        "Loam: sand, much clay, water, straw",
        "Build, plaster, sweep, coat, dry, close",
        "For cylinders, bells, kettles, pans",
        "Good: no pattern, any size, smooth",
        "Bad: slow, skilled, round shapes only",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "Big, round, and needed once",
      lines: [
        {
          say: "A large cylinder can be wider than you are tall. A pattern of that size costs a lot, and you may need it only once.",
          cue: "shapes:cylinder",
        },
        {
          say: "But it is round. So a board that turns around the axis can shape the whole wall. This board is the sweep.",
          cue: "sweep:board,spindle,turn",
        },
        {
          say: "The wall is made of loam: sand with a lot of clay, up to one half, and so much water that it becomes a paste.",
          cue: "wall:loam",
        },
        {
          say: "Short pieces of straw, or horse dung, bind it. Later it burns, and leaves small channels for the gas.",
          cue: "wall:straw,gas",
        },
      ],
    },
    {
      id: "sweep",
      title: "The turning board",
      lines: [
        {
          say: "Start with a heavy iron plate. In its middle stands a steel bar, the spindle.",
          cue: "sweep:plate,spindle",
        },
        {
          say: "Build a ring of bricks around it, a little wider than the casting. The bricks hold the soft loam.",
          cue: "sweep:bricks",
        },
        {
          say: "Spread loam on the bricks. An arm holds the sweep, and its edge has the outline of the casting.",
          cue: "sweep:loam,board,arm",
        },
        {
          say: "Swing it around, and it scrapes off what is too much. Do this again, until the wall is true.",
          cue: "sweep:turn,board,loam",
        },
        {
          say: "The last coat is thin and fine. It gives the casting a smooth face.",
          cue: "wall:fine",
        },
      ],
      stop: {
        question: "Which shape does the edge of the sweep have?",
        choices: [
          "The full circle of the casting, seen from above",
          "One half of the outline, from the axis outwards",
          "A straight line, because the wall is upright",
          "The outline of the bricks behind the loam",
        ],
        answer: 1,
        because:
          "The board turns around the axis, so half of the section is enough. A flange or a round bottom has to be cut into its edge.",
      },
    },
    {
      id: "close",
      title: "Core, drying and pouring",
      lines: [
        {
          say: "The hole of the cylinder needs a core. It is a second ring, and here the sweep turns on the outside.",
          cue: "core:board,loam,bricks",
        },
        {
          say: "Both walls get a coat of blacking, which is carbon powder in water. It keeps the metal from sticking.",
          cue: "wall:blacking",
        },
        {
          say: "Now dry them, with a fire or in an oven, often for days. Wet loam makes steam, and steam throws the metal out.",
          cue: "wall:loam,fine,metal",
        },
        {
          say: "Take the spindle out, set the core in the middle, and lay the cover on top. Metal will fill the gap.",
          cue: "closed:core,cover,metal",
        },
        {
          say: "The mould stands in a pit. Sand is rammed around it, because the heavy metal pushes the bricks outwards.",
          cue: "closed:sand,bricks,metal",
        },
      ],
      stop: {
        question:
          "A loam mould is poured one day too early. What is the danger?",
        say: "A mould of loam is poured one day too early. What is the danger?",
        choices: [
          "The metal freezes before the mould is full",
          "The straw can't burn, so the core stays hard",
          "Water turns to steam, and the metal is thrown out",
          "The casting shrinks more than it should",
        ],
        answer: 2,
        because:
          "Loam holds far more water than green sand. It has to be dried first, or the steam blows holes into the casting or bursts the mould.",
      },
    },
    {
      id: "worth",
      title: "When it is right",
      lines: [
        {
          say: "Use it for single, large, round castings: engine cylinders, bells, kettles, and pans with a round bottom.",
          cue: "shapes",
        },
        {
          say: "Against green sand, loam saves the pattern and the box. But it needs long drying and a skilled moulder.",
          cue: "compare",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw the sweep on its spindle, with plate, bricks and loam in section. Then say what loam is.",
          cue: "write:2",
        },
        {
          say: "Give the steps in order: build, plaster, sweep, coat, dry, close, and pour.",
          cue: "write:3",
        },
        {
          say: "Name three uses, two good sides, and two bad ones.",
          cue: "write:6",
        },
      ],
    },
  ],
  practice: (rand) => {
    const wide = rand.of([1200, 1600, 2000, 2400]);
    const edgeAt = (wide / 2) * 1.01;
    const [outer, thick] = rand.of([
      [808, 40],
      [909, 50],
      [1010, 60],
    ]);
    const back = rand.of([20, 25, 30]);
    return [
      order(
        rand,
        "A cylinder is cast in a loam mould. Put the work in order.",
        [
          "Set the plate and the spindle",
          "Build the ring of bricks",
          "Spread loam and turn the sweep",
          "Coat with blacking, then dry",
          "Set the core and the cover",
          "Ram sand around it and pour",
        ],
        "The bricks carry the loam, and the sweep gives the shape. Only a dry mould may be closed and poured.",
      ),
      number(
        `A cold iron cylinder must be ${wide} mm wide on the outside. The iron shrinks 10 mm for each metre. How far from the axis is the edge of the sweep for the outer wall?`,
        edgeAt,
        "mm",
        `The cold radius is ${wide / 2} mm. Add 1 %: $${wide / 2} \\times 1.01 = ${edgeAt.toFixed(0)}$ mm.`,
        0.3,
      ),
      number(
        `The sweep of the outer wall is set to a radius of ${outer} mm. The bricks begin ${outer + back} mm from the axis. The sweep of the core is set to ${outer - thick} mm. How thick is the liquid metal between wall and core?`,
        thick,
        "mm",
        `The metal fills the gap between the two swept faces: $${outer} - ${outer - thick} = ${thick}$ mm. The other ${back} mm are loam.`,
      ),
      sort(
        rand,
        "Loam mould or green sand mould?",
        {
          Loam: [
            "One bell of 3 tonnes",
            "Bricks hold the wall",
            "Dried for days before pouring",
          ],
          "Green sand": [
            "500 small pump covers",
            "Rammed around a pattern in a box",
          ],
        },
        "Loam is for a few large round castings. Green sand is quick and takes any shape, but it needs a pattern.",
      ),
      choice(
        rand,
        "A moulder leaves the straw out of the loam. What goes wrong?",
        [
          "Gas finds no way out, and the paste cracks more easily",
          "The loam no longer melts at the hot metal",
          "The sweep can't turn, because the paste is too soft",
          "The metal sticks to the face of the mould",
        ],
        "Straw holds the paste together. When it burns, it leaves channels for steam and gas. Blacking is what keeps the metal from sticking.",
      ),
      choice(
        rand,
        "Which part can't be made with a sweep alone?",
        [
          "A square machine bed",
          "A large kettle",
          "A bell",
          "A pipe with a flange",
        ],
        "A turning board makes only round shapes. The square bed needs a pattern.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Describe loam moulding with a neat sketch. For which castings is it used?",
      guide: [
        [
          2,
          "Section: iron plate, spindle, arm with sweep, ring of bricks, loam on its face",
        ],
        [1, "Loam: sand with much clay and water, straw or dung for the gas"],
        [
          1,
          "Steps: bricks, coarse loam, sweep, fine loam, blacking, drying, core and cover, pouring in a pit",
        ],
        [1, "Large round castings in small numbers: cylinders, bells, pans"],
      ],
      figure: {
        label: "The sweep turns on its spindle and shapes the wall of loam.",
        draw: sweeping,
      },
    }),
    () => ({
      ask: "Compare a loam mould with a green sand mould in four points.",
      guide: [
        [1, "Loam is a wet paste rich in clay, green sand is only damp"],
        [1, "A sweep gives the shape, instead of a full pattern"],
        [1, "Bricks hold the loam, a moulding box holds the green sand"],
        [
          1,
          "Loam needs long drying and suits single large round parts, green sand is poured at once and suits many parts",
        ],
      ],
    }),
  ],
  past: { test: [], final: [] },
};
export default lesson;
