import { dot, line, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  arc,
  block,
  prism,
  thick,
  thin,
  tidy,
  toward,
  view,
  type Place,
  type Point,
  type Solid,
} from "./parts-me1130-lab";

const cube: Solid = [block(0, 100, 0, 70, 0, 80)];
const box = view(cube, "iso", {
  at: [180, 260],
  scale: 1.6,
  part: "box",
  hidden: false,
});
const low = box.at(100, 0, 0);
const near = box.at(100, 0, 80);
const axes: Draw = [
  box.draw,
  line(low[0] - 210, low[1], low[0] + 210, low[1], { part: "level" }),
  arc(low, 108, 1, 29, { part: "thirty" }),
  arc(low, 108, 151, 179, { part: "thirty" }),
  text(...toward(low, 14, 150), "30°", { part: "thirty" }),
  text(...toward(low, 166, 150), "30°", { part: "thirty" }),
  arc(near, 40, 32, 148, { part: "third", tone: "action" }),
  arc(near, 40, -88, 28, { part: "third", tone: "action" }),
  arc(near, 40, 152, 268, { part: "third", tone: "action" }),
  text(near[0], near[1] - 62, "120°", { part: "third", tone: "action" }),
];

/** A part of 100 by 60 by 70 with a slope that starts at 40 and ends at 75. */
const slope: Solid = [
  prism(
    "y",
    [
      [0, 0],
      [75, 0],
      [75, 25],
      [40, 70],
      [0, 70],
    ],
    0,
    60,
  ),
  block(0, 100, 0, 60, 0, 25),
];
const frameOf = (at: Point, part: string): Draw =>
  view([block(0, 100, 0, 60, 0, 70)], "iso", {
    at,
    scale: 1.55,
    part,
    hidden: false,
    half: 1.5,
  }).draw;
const [oneAt, twoAt]: Point[] = [
  [40, 214],
  [396, 214],
];
const solid = view(slope, "iso", {
  at: twoAt,
  scale: 1.55,
  part: "solid",
  hidden: false,
});
const onBox = view([block(0, 100, 0, 60, 0, 70)], "iso", {
  at: oneAt,
  scale: 1.55,
});
const spot = (p: Place) => onBox.at(...p);
const method: Draw = [
  frameOf(oneAt, "frame"),
  thin(
    [
      [0, 0, 70],
      [40, 0, 70],
      [75, 0, 25],
      [100, 0, 25],
    ].map((p) => spot(p as Place)),
    { part: "marks", tone: "action" },
  ),
  dot(...spot([40, 0, 70]), { part: "marks slope", tone: "action" }),
  dot(...spot([75, 0, 25]), { part: "marks slope", tone: "action" }),
  solid.draw,
  thick([solid.at(40, 0, 70), solid.at(75, 0, 25)], {
    part: "slope",
    tone: "action",
  }),
  thick([solid.at(40, 60, 70), solid.at(75, 60, 25)], {
    part: "slope",
    tone: "action",
  }),
  text(150, 392, "box and marks", { part: "frame marks" }),
  text(530, 392, "finished", { part: "solid" }),
];

/** Lengths of 45 degrees, let down onto the line of 30 degrees. */
const A: Point = [90, 376];
const ticks = [1, 2, 3, 4, 5].map((i) => {
  const [x, y] = toward(A, 45, i * 98);
  return { x, y, down: A[1] - (x - A[0]) * Math.tan(Math.PI / 6) };
});
const scale: Draw = [
  line(...A, 600, 376, { part: "base" }),
  thin([A, toward(A, 45, 510)], { part: "true" }),
  thin([A, toward(A, 30, 440)], { part: "short", tone: "action" }),
  ticks.map(({ x, y, down }) => [
    line(x, y, x, down, { part: "down", dashed: true }),
    dot(x, y, { part: "true" }),
    dot(x, down, { part: "short", tone: "action" }),
  ]),
  text(196, 130, "true length", { part: "true" }),
  text(486, 196, "isometric", { part: "short", tone: "action", at: "start" }),
  text(560, 346, "30°, 45°", { part: "base" }),
];

/** The four centres on a rhombus with a side of 230. */
const [cx, cy, half] = [340, 200, 115];
const wide = 230 * Math.cos(Math.PI / 6);
const [T, B]: Point[] = [
  [cx, cy - half],
  [cx, cy + half],
];
const [L, R]: Point[] = [
  [cx - wide, cy],
  [cx + wide, cy],
];
const middle = (a: Point, b: Point): Point => [
  (a[0] + b[0]) / 2,
  (a[1] + b[1]) / 2,
];
const [TL, TR, BL, BR] = [
  middle(T, L),
  middle(T, R),
  middle(B, L),
  middle(B, R),
];
const small = wide / 3;
const [SL, SR]: Point[] = [
  [cx - small, cy],
  [cx + small, cy],
];
const span = (from: number, to: number, at: Point, r: number) =>
  thick(
    Array.from({ length: 31 }, (_, i) =>
      toward(at, from + ((to - from) * i) / 30, r),
    ),
    { part: at === T || at === B ? "big" : "small", tone: "action" },
  );
const four: Draw = [
  thin([T, R, B, L, T], { part: "rhombus" }),
  [TL, TR].map((p) => line(...B, ...p, { part: "lines", dashed: true })),
  [BL, BR].map((p) => line(...T, ...p, { part: "lines", dashed: true })),
  span(60, 120, B, wide),
  span(240, 300, T, wide),
  span(120, 240, SL, (2 * small) / 2),
  span(-60, 60, SR, (2 * small) / 2),
  dot(...T, { part: "lines centres" }),
  dot(...B, { part: "lines centres" }),
  dot(...SL, { part: "lines centres" }),
  dot(...SR, { part: "lines centres" }),
  text(cx, T[1] - 28, "1", { part: "centres" }),
  text(cx, B[1] + 28, "2", { part: "centres" }),
  text(cx - small + 34, cy, "3", { part: "centres" }),
  text(cx + small - 34, cy, "4", { part: "centres" }),
];

const lesson: Lesson = {
  id: "lab-isometric",
  course: "ME 1130",
  title: "Isometric drawing",
  topics: ["Isometric drawing", "Isometric projection"],
  asked:
    "The 24 series handed in a sheet on isometric drawing, its principles and where it is used. The slides cover the axes, the isometric scale, and pictures made from given views. We have no list of the viva.",
  recap: "board",
  stages: {
    axes: {
      label:
        "A block in isometric. From its lowest corner, two edges rise at 30 degrees to the left and to the right. At the near upper corner three edges meet, with 120 degrees between each two.",
      draw: axes,
    },
    method: {
      label:
        "Left, the box of a part with marks on its front face: 40 along the top, and 75 along, 25 high. Right, the finished part with a slope between those two marks.",
      draw: method,
    },
    steps: {
      steps: [
        "Draw the box with width, depth and height",
        "Measure along the three axes only",
        "Mark both ends of each slanted edge, then join them",
        "Cut away what is not part of it",
        "Rub out the box, leave hidden edges away",
      ],
    },
    scale: {
      label:
        "Two lines from one point, at 45 and at 30 degrees. Equal steps of true length on the upper line are let down onto the lower one. There the steps are shorter: these are isometric lengths.",
      draw: scale,
    },
    circle: {
      label:
        "A rhombus with a side as long as the diameter. From its two wide corners, dashed lines go to the middles of the opposite sides. They cross at two more centres. Two big arcs and two small arcs make an oval that touches all four sides.",
      draw: four,
    },
    board: {
      points: [
        "Three axes, 120° between them",
        "Upright stays upright, the others go at 30°",
        "Measure only along the axes",
        "Projection: lengths × 0.82. Drawing: true lengths",
        "Circle: rhombus, four centres, four arcs",
        "No hidden edges",
      ],
    },
  },
  scenes: [
    {
      id: "axes",
      title: "Three axes, all treated alike",
      lines: [
        {
          say: "Hold a box so that one corner points at you, and its three edges look shorter by the same share. That is isometric.",
          cue: "axes:box",
        },
        {
          say: "On paper, these three edges have one hundred and twenty degrees between them.",
          text: "On paper, these three edges have 120° between them.",
          cue: "axes:third,box",
        },
        {
          say: "Upright edges stay upright. Width and depth rise at thirty degrees, one to each side. Your set square has that angle.",
          text: "Upright edges stay upright. Width and depth rise at 30°, one to each side. Your set square has that angle.",
          cue: "axes:thirty,level,box",
        },
        {
          say: "A line that runs along one of these axes is an isometric line. Only along such lines can you measure.",
          cue: "axes:box",
        },
      ],
      stop: {
        question:
          "How many of the edges of a box are drawn at 30° to the horizontal?",
        say: "A box has twelve edges. How many of them are drawn at thirty degrees to the horizontal?",
        choices: ["All 12", "4 of 12", "8 of 12", "6 of 12"],
        answer: 2,
        because:
          "4 edges run along the width and 4 along the depth, and all 8 are at 30°. The other 4 are upright.",
      },
    },
    {
      id: "method",
      title: "From the box to the part",
      lines: [
        {
          say: "Start with the box that the part just fits in. Then mark each corner on it, along the axes.",
          cue: "method:frame,marks",
        },
        {
          say: "A slanted edge can't be measured directly, because its length in the picture is not true.",
          cue: "method:slope",
        },
        {
          say: "So find both of its ends with the box, and join them. The same goes for every angle.",
          cue: "method:slope,marks",
        },
        {
          say: "Hidden edges are left out here. The picture should be easy to read.",
          cue: "steps:5",
        },
      ],
      stop: {
        question:
          "In a real part, an edge slopes at 45°. How do you draw it in isometric?",
        say: "In a real part, an edge slopes at forty five degrees. How do you draw it in isometric?",
        choices: [
          "At 45° on the paper",
          "At 30° on the paper",
          "At 75° on the paper",
          "Through its two ends, found along the axes",
        ],
        answer: 3,
        because:
          "Angles change in the picture. Only lengths along the three axes can be measured.",
      },
    },
    {
      id: "scale",
      title: "Projection or drawing",
      lines: [
        {
          say: "A tilted edge looks shorter than it is. In a true projection, all three axes shrink to about eighty two percent.",
          text: "A tilted edge looks shorter than it is. In a true projection, all three axes shrink to about 82%.",
          cue: "scale:true,short",
          formula: "\\dfrac{\\cos 45°}{\\cos 30°} \\approx 0.816",
        },
        {
          say: "This scale gives you the short length. Mark the true one on the upper line, and go straight down.",
          cue: "scale:down,true,short",
        },
        {
          say: "Most people skip that, and draw true lengths. This is an isometric drawing. It is a bit bigger, with the same shape.",
          cue: "scale:true",
          formula: "",
        },
      ],
    },
    {
      id: "circle",
      title: "A circle becomes an oval",
      lines: [
        {
          say: "A circle fits in a square, and here the square is a rhombus. The circle touches the middle of each side.",
          cue: "circle:rhombus",
        },
        {
          say: "From the two wide corners, draw lines to the middles of the opposite sides. Now you have four centres.",
          cue: "circle:lines,centres,rhombus",
        },
        {
          say: "Two big arcs from the corners, two small ones from the crossings. It is very close to the true ellipse.",
          cue: "circle:big,small,centres",
        },
        {
          say: "On the front and on the side it works the same way. Only the rhombus is turned.",
          cue: "circle:rhombus,big,small",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Draw the axes with their angles, and say what an isometric line is.",
          cue: "board:3",
        },
        {
          say: "Explain the difference between isometric projection and isometric drawing.",
          cue: "board:4",
        },
        {
          say: "Then show the four centres of a circle, and why slanted edges need their two ends.",
          cue: "board:6",
        },
      ],
    },
  ],
  practice: (rand) => {
    const real = rand.of([50, 80, 120, 150]);
    const short = tidy(real * 0.816, 1);
    const seen = rand.of([40.8, 57.1, 81.6]);
    const [w, d] = rand.of([
      [60, 40],
      [100, 60],
      [80, 80],
    ] as const);
    const across = tidy((w + d) * Math.cos(Math.PI / 6), 1);
    return [
      number(
        `An edge along an axis is ${real} mm long. How long is it in a true isometric projection at full scale? Use 0.816 and give one decimal.`,
        short,
        "mm",
        `$${real} \\times 0.816 = ${short}$ mm. In an isometric drawing it stays ${real} mm.`,
        1,
      ),
      number(
        `In a true isometric projection at full scale, an edge along an axis measures ${seen} mm. How long is the real edge, to the nearest mm?`,
        Math.round(seen / 0.816),
        "mm",
        `$${seen}/0.816 \\approx ${Math.round(seen / 0.816)}$ mm.`,
        1.5,
      ),
      number(
        `A box is ${w} mm wide and ${d} mm deep. How wide is its isometric drawing from the left end to the right end, with true lengths along the axes? Give one decimal.`,
        across,
        "mm",
        `Both edges run at 30°, so each reaches its length times $\\cos 30°$ to the side: $(${w} + ${d}) \\times 0.866 = ${across}$ mm.`,
        1,
      ),
      sort(
        rand,
        "Isometric line or not? Think of a cube.",
        {
          "Isometric line": ["An upright edge", "An edge of the width"],
          "Not isometric": [
            "The diagonal of a face",
            "The line from one corner through the cube to the far one",
          ],
        },
        "Isometric lines run parallel to one of the three axes. Only they can be measured.",
      ),
      order(
        rand,
        "Draw a circle on the top face of a box. Put the steps in order.",
        [
          "Draw the square around it as a rhombus",
          "Mark the middle of each side",
          "Join the wide corners with the opposite middles",
          "Draw the two big arcs",
          "Close the oval with the two small arcs",
        ],
        "The lines from the wide corners cross at the centres of the small arcs, so they come before any arc.",
      ),
      choice(
        rand,
        "What is the difference between an isometric projection and an isometric drawing?",
        [
          "The drawing uses true lengths, so it is bigger",
          "The drawing has other angles between its axes",
          "The projection shows hidden edges",
          "The projection has a vanishing point",
        ],
        "Only the size differs. The projection is 0.816 times as big, and both have the same shape.",
      ),
      choice(
        rand,
        "Which faces of a cube become a rhombus in isometric?",
        [
          "All three that you see",
          "Only the top",
          "Only the two at the sides",
          "None, they stay squares",
        ],
        "All three are tilted in the same way, so all three look alike.",
      ),
    ];
  },
  viva: [
    {
      ask: "What does isometric mean?",
      say: "Equal measure. All three axes are shortened by the same amount.",
    },
    {
      ask: "Which angles do the axes have?",
      say: "One hundred and twenty degrees between each two. On paper, one is upright and the others rise at thirty degrees.",
    },
    {
      ask: "What is an isometric line, and what is an isometric plane?",
      say: "A line parallel to one of the axes, and a plane parallel to one of the three faces.",
    },
    {
      ask: "How big is the isometric scale, and where does it come from?",
      say: "About 0.82, or nine elevenths. It is the cosine of forty five degrees over the cosine of thirty.",
    },
    {
      ask: "What is the difference between isometric projection and drawing?",
      say: "The projection uses the shortened lengths. The drawing takes the true ones, so it is about twenty two percent bigger.",
    },
    {
      ask: "Why can’t you measure a slanted edge?",
      say: "It isn’t parallel to an axis, so it shrinks by another amount. I find its ends along the axes.",
    },
    {
      ask: "How do you draw a circle?",
      say: "With a rhombus around it and four centres: two at its wide corners, and two where the lines to the middles cross.",
    },
    {
      ask: "Do you show hidden edges?",
      say: "No, unless the part can’t be understood without them.",
    },
    {
      ask: "Oblique or isometric for a part with one round face?",
      say: "Oblique, because the round face keeps its shape. When it is round on several sides, isometric is better.",
    },
    {
      ask: "How do you get an isometric picture from three views?",
      say: "I draw a box from width, depth and height, copy each view onto its face, and cut away what is missing.",
    },
  ],
};
export default lesson;
