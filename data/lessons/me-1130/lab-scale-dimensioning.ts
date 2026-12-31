import { line, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  across,
  bracket,
  bracketSize,
  centre,
  chainLine,
  strokes,
  thick,
  three,
  tip,
  upright,
  type Point,
} from "./parts-me1130-lab";

const outline = (points: Point[], part?: string): Draw =>
  points.map((to, i) =>
    thick([to, points[(i + 1) % points.length]], part ? { part } : {}),
  );
const plate = (
  x: number,
  y: number,
  w: number,
  h: number,
  part?: string,
): Draw =>
  outline(
    [
      [x, y],
      [x + w, y],
      [x + w, y + h],
      [x, y + h],
    ],
    part,
  );

/** The same key of 40 by 20 at three scales. */
const key = (x: number, size: number, words: string, part: string): Draw => [
  plate(x, 210 - 20 * size, 40 * size, 20 * size, part),
  across(x, x + 40 * size, 270, "40", { from: 210, part }),
  text(x + 20 * size, 340, words, { part, tone: "action" }),
];
const scales: Draw = [
  key(24, 1.75, "1:2", "half"),
  key(160, 3.5, "1:1", "full"),
  key(366, 7, "2:1", "twice"),
];

const anatomy: Draw = [
  outline(
    [
      [150, 60],
      [450, 60],
      [450, 230],
      [150, 230],
    ],
    "part",
  ),
  // One circle in the plate, for the leader.
  thick(
    Array.from({ length: 73 }, (_, i) => [
      370 + 36 * Math.cos((i * Math.PI) / 36),
      145 + 36 * Math.sin((i * Math.PI) / 36),
    ]),
    { part: "part" },
  ),
  centre([370, 145], 52, { part: "part" }),
  path("M150 246V346M450 246V346", { part: "extension" }),
  line(156, 336, 444, 336, { part: "line" }),
  tip([150, 336], 180, { part: "heads" }),
  tip([450, 336], 0, { part: "heads" }),
  text(300, 312, "75", { part: "number", tone: "action" }),
  path("M388 114L436 20H460", { part: "leader" }),
  tip([388, 113.8], 243, { part: "leader" }),
  text(472, 20, "Ø18", { at: "start", part: "leader", tone: "action" }),
  text(484, 262, "gap", { at: "start", part: "extension gap" }),
  line(476, 260, 458, 239, { part: "gap" }),
  text(300, 384, "dimension line", { part: "line" }),
];

const sized = three(bracket, bracketSize, {
  x: 170,
  y: 296,
  scale: 1.4,
  gap: 36,
});
const whole: Draw = [
  sized.front.draw,
  sized.top.draw,
  centre(sized.top.at(85, 35, 0), 36, { part: "top" }),
  chainLine(sized.front.at(85, 0, -5), sized.front.at(85, 0, 36), {
    part: "front",
  }),
  across(170, 240, 343, "50", { from: 296, part: "small" }),
  across(170, 338, 389, "120", { from: 296, part: "total" }),
  upright(184, 296, 112, "80", { from: 170, part: "total" }),
  upright(254, 296, 386, "30", {
    from: [338, 338],
    out: "other",
    part: "small",
  }),
  upright(50, 148, 484, "70", { from: 338, part: "total" }),
  across(170, 289, 22, "85", { from: [50, 58], part: "place" }),
  upright(99, 148, 386, "35", {
    from: [322, 338],
    out: "other",
    part: "place",
  }),
  path("M304 84L352 20H372", { part: "hole" }),
  tip([303.8, 84.2], 233, { part: "hole" }),
  text(384, 20, "Ø30", { at: "start", part: "hole", tone: "action" }),
];

/** A plate with a step: the same three sizes in two ways. */
const step = (x: number, good: boolean): Draw => {
  const part = good ? "good" : "bad";
  const shape = outline(
    [
      [x, 60],
      [x + 70, 60],
      [x + 70, 130],
      [x + 210, 130],
      [x + 210, 220],
      [x, 220],
    ],
    part,
  );
  return [
    shape,
    good
      ? [
          across(x, x + 70, 264, "18", { from: 220, part }),
          across(x, x + 210, 318, "54", { from: 220, part }),
        ]
      : [
          across(x, x + 210, 264, "54", { from: 220, part }),
          across(x, x + 70, 318, "18", { from: 220, part }),
        ],
    text(x + 105, 376, good ? "right" : "wrong", {
      part,
      tone: good ? "action" : "ink",
    }),
  ];
};

/** Digits that are turned, so that they can be read from the right side. */
const reading: Draw = [
  plate(110, 50, 170, 110, "aligned"),
  line(110, 176, 110, 234, { part: "aligned" }),
  line(280, 176, 280, 234, { part: "aligned" }),
  line(116, 224, 274, 224, { part: "aligned" }),
  tip([110, 224], 180, { part: "aligned" }),
  tip([280, 224], 0, { part: "aligned" }),
  strokes("40", 172, 213, 24, 15, 8, { part: "aligned" }),
  path("M94 50H34M94 160H34M44 56V154", { part: "aligned" }),
  tip([44, 50], 90, { part: "aligned turned" }),
  tip([44, 160], 270, { part: "aligned turned" }),
  strokes("25", 34, 124, 24, 15, 8, { part: "aligned turned", turn: 90 }),
  text(190, 300, "aligned", { part: "aligned", tone: "action" }),
  plate(470, 50, 170, 110, "level"),
  across(470, 640, 224, "", { from: 160, part: "level" }),
  strokes("40", 536, 213, 24, 15, 8, { part: "level" }),
  upright(50, 160, 412, "", { from: 470, part: "level" }),
  strokes("25", 393, 117, 24, 15, 8, { part: "level" }),
  text(550, 300, "unidirectional", { part: "level", tone: "action" }),
];

const lesson: Lesson = {
  id: "lab-scale-dimensioning",
  course: "ME 1130",
  title: "Scale and dimensioning rules",
  topics: ["Size description", "Scale", "Dimensioning rules"],
  asked:
    "The fourth experiment of the lab manual. The report wants all rules of dimensioning, with sketches, and where you use which scale. We have no list of the viva, so our questions follow from the manual and the slides.",
  recap: "board",
  stages: {
    scales: {
      label:
        "The same rectangular key three times: at half size, at full size and at twice its size. The number at its dimension is 40 each time.",
      draw: scales,
    },
    table: {
      head: ["Scale", "On paper", "Used for"],
      rows: [
        ["1:1", "as it is", "whenever it fits"],
        ["1:2, 1:10, 1:50", "smaller", "frames, buildings"],
        ["2:1, 5:1, 10:1", "bigger", "parts of a watch"],
      ],
    },
    anatomy: {
      label:
        "A plate with its width of 75. Two thin extension lines start a small gap below the plate. Between them runs the dimension line with an arrow head at each end and the number on it. A leader points at the hole and says diameter 18.",
      draw: anatomy,
    },
    whole: {
      label:
        "Front and top view of a bracket with all its sizes: 120 wide, 80 high, 70 deep, the wall 50 and the foot 30. The hole has a diameter of 30. Its centre is 85 from the left edge and 35 from the front edge.",
      draw: whole,
    },
    order: {
      label:
        "A plate with a step, twice. On the left the small size 18 stands close to the plate and the total 54 further out. On the right they are swapped, so an extension line of the small one crosses the line of the total.",
      draw: [step(80, true), step(400, false)],
    },
    reading: {
      label:
        "A plate of 40 by 25, twice. On the left, aligned: the 25 is turned and is read from the right side. On the right, unidirectional: the 25 stands upright in a gap of its line.",
      draw: reading,
    },
    board: {
      points: [
        "Scale = size on paper : real size",
        "The number is always the real size",
        "Enough sizes, but each one only once",
        "Outside the view: small ones near, the total further out",
        "Never on a hidden line",
        "Aligned or unidirectional, never both",
      ],
    },
  },
  scenes: [
    {
      id: "scale",
      title: "A scale is a promise",
      lines: [
        {
          say: "A house doesn't fit on a sheet, and the wheel of a watch would be a dot. So we draw to a scale.",
          cue: "table",
        },
        {
          say: "The first number belongs to the paper, the second to the part. One to two means half as big on paper.",
          text: "The first number belongs to the paper, the second to the part. 1:2 means half as big on paper.",
          cue: "scales:half,full",
          formula:
            "\\text{scale} = \\dfrac{\\text{size on paper}}{\\text{real size}}",
        },
        {
          say: "Two to one is an enlargement. The part looks twice as big.",
          text: "2:1 is an enlargement. The part looks twice as big.",
          cue: "scales:twice",
        },
        {
          say: "Now look at the numbers. They stay forty, because they tell the workshop the real size.",
          text: "Now look at the numbers. They stay 40, because they tell the workshop the real size.",
          cue: "scales",
        },
      ],
      stop: {
        question:
          "A bolt of 30 mm is drawn at 5:1. How long is it on paper, and which number stands there?",
        say: "A short bolt is drawn at five to one. How long is it on paper, and which number stands there?",
        choices: [
          "150 mm long, number 30",
          "150 mm long, number 150",
          "6 mm long, number 30",
          "30 mm long, number 150",
        ],
        answer: 0,
        because:
          "The paper gets five times the length, 150 mm. The number is the real size.",
      },
    },
    {
      id: "anatomy",
      title: "The pieces of a dimension",
      lines: [
        {
          say: "Two thin lines come out of the part. These extension lines show from where to where it goes.",
          cue: "anatomy:extension",
        },
        {
          say: "They start with a small gap of about one millimetre, so that nobody takes them for an edge.",
          cue: "anatomy:gap",
        },
        {
          say: "Between them runs the dimension line, with a head at each end. A head is three times as long as wide.",
          cue: "anatomy:line,heads",
        },
        {
          say: "The number stands on the middle of the line. We leave out the unit, because all sizes are in millimetres.",
          cue: "anatomy:number",
        },
        {
          say: "A leader is a slanted line with a note. It points at a hole and gives its diameter.",
          cue: "anatomy:leader",
        },
      ],
    },
    {
      id: "whole",
      title: "Size, and place",
      lines: [
        {
          say: "A part needs two kinds of numbers. Size: how wide, how high, how deep.",
          cue: "whole:total,small,hole",
        },
        {
          say: "And place: where is the hole? Always go to its centre, because the drill is set there.",
          cue: "whole:place",
        },
        {
          say: "Give the diameter where the hole is a circle, never at its dashed lines.",
          cue: "whole:hole,top",
        },
      ],
      stop: {
        question: "Which size of a hole is a place, and not a size?",
        choices: [
          "Its diameter",
          "Its depth",
          "The distance of its centre from an edge",
          "Its radius",
        ],
        answer: 2,
        because:
          "Diameter and depth tell what the hole is like. The distance tells where it is.",
      },
    },
    {
      id: "rules",
      title: "Where to put them",
      lines: [
        {
          say: "Put sizes outside the view. The small one stands close, the total further out. Then no lines cross.",
          cue: "order:good",
        },
        {
          say: "Swap them, and an extension line cuts through a dimension line. That is the usual mistake.",
          cue: "order:bad",
        },
        {
          say: "Keep the first line about ten millimetres away from the view, and the next ones at least six from each other.",
          cue: "order:good",
        },
        {
          say: "There are two ways to turn the numbers. Aligned ones follow their line. You read them from below and from the right.",
          cue: "reading:aligned",
        },
        {
          say: "Unidirectional ones all stand upright. Choose one way for the whole sheet.",
          cue: "reading:level",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Explain a scale with an example, and say that the number never changes with it.",
          cue: "board:2",
        },
        {
          say: "Give the rules: each size once, outside the view, small ones close to it, and never at a hidden line.",
          cue: "board:5",
        },
        {
          say: "And show both ways of placing the numbers.",
          cue: "board:6",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [real, up, down] = rand.of([
      [450, 1, 5],
      [24, 5, 1],
      [280, 1, 2],
      [1200, 1, 10],
    ] as const);
    const [paper, a, b] = rand.of([
      [36, 1, 5],
      [80, 2, 1],
      [48, 1, 10],
      [65, 1, 2],
    ] as const);
    const [long, fit, step] = rand.of([
      [900, 190, "1:5"],
      [350, 190, "1:2"],
      [1700, 190, "1:10"],
    ] as const);
    const others = ["1:1", "1:2", "1:5", "1:10"].filter((one) => one !== step);
    const [first, second, total] = rand.of([
      [25, 40, 90],
      [18, 32, 75],
      [30, 45, 110],
    ] as const);
    return [
      number(
        `A bar is ${real} mm long. How long do you draw it at a scale of ${up}:${down}?`,
        (real * up) / down,
        "mm",
        `$${real} \\times ${up}/${down} = ${(real * up) / down}$ mm. The number at the dimension stays ${real}.`,
        0.5,
      ),
      number(
        `On a sheet with the scale ${a}:${b}, an edge measures ${paper} mm on the paper. How long is the real edge?`,
        (paper * b) / a,
        "mm",
        `Real size = size on paper times ${b}/${a}: $${paper} \\times ${b}/${a} = ${(paper * b) / a}$ mm.`,
        0.5,
      ),
      choice(
        rand,
        `A plate is ${long} mm long, and you have ${fit} mm of room for it. Which scale makes it as big as possible and still fits?`,
        [step, ...others],
        `At ${step} it is ${long / Number(step.slice(2))} mm long. The next bigger scale would be too long for ${fit} mm.`,
      ),
      number(
        `A stepped bar has three steps one after the other. The first is ${first} mm long, the second ${second} mm, and the whole bar ${total} mm. How long is the last step, which has no dimension?`,
        total - first - second,
        "mm",
        `$${total} - ${first} - ${second} = ${total - first - second}$ mm. A dimension there would be one too many.`,
        0.5,
      ),
      sort(
        rand,
        "Size or place?",
        {
          Size: ["The diameter of a hole", "The thickness of a plate"],
          Place: [
            "From an edge to the centre of a hole",
            "From the centre of one hole to the next",
          ],
        },
        "Size tells what a feature is like. Place tells where it sits on the part.",
      ),
      order(
        rand,
        "Put the work on one dimension in order.",
        [
          "Find the view that shows the length best",
          "Draw two extension lines there, with a small gap",
          "Draw the dimension line between them",
          "Finish it with arrow heads and the number",
        ],
        "The extension lines say where the dimension line ends. Heads and number need that line.",
      ),
      choice(
        rand,
        "A hole is dashed in the front view and a circle in the top view. Where does its diameter go?",
        [
          "To the circle in the top view",
          "To the dashes in the front view",
          "To both views",
          "Only into the title block",
        ],
        "Sizes stand where the shape is seen. Giving it twice is a mistake too.",
      ),
    ];
  },
  viva: [
    {
      ask: "What is a scale?",
      say: "The ratio of a length on the drawing to the same length on the real part.",
    },
    {
      ask: "Your drawing is at 1:2. Which number do you write at an edge of 60 mm?",
      say: "Sixty. The line on the paper is thirty millimetres long, but the number is always the real size.",
    },
    {
      ask: "Give an example of a reduction and of an enlargement.",
      say: "One to fifty for the plan of a house is a reduction. Five to one for a small gear is an enlargement.",
    },
    {
      ask: "What are the parts of a dimension?",
      say: "Two extension lines, a dimension line with two arrow heads, and the number. For notes there is also a leader.",
    },
    {
      ask: "Why is there a gap before the extension line?",
      say: "So that it isn’t taken for an edge of the part.",
    },
    {
      ask: "How big is an arrow head?",
      say: "About three times as long as it is wide, some three millimetres long, and the same on the whole sheet.",
    },
    {
      ask: "What is the difference between aligned and unidirectional?",
      say: "Aligned numbers are turned with their line, so I read them from below and from the right. Unidirectional numbers all stand upright.",
    },
    {
      ask: "Why do you leave out one step in a row of steps?",
      say: "The total already fixes it. If I gave all of them, small errors would add up and contradict the total.",
    },
    {
      ask: "Diameter or radius?",
      say: "Diameter for full circles, with its sign before the number. Radius for arcs, with a capital R before it.",
    },
    {
      ask: "May a centre line be a dimension line?",
      say: "No, and an edge may not either. But a centre line can be extended and work as an extension line for the place of a hole.",
    },
    {
      ask: "Can you read a size from the drawing with a ruler?",
      say: "No. Paper shrinks, and copies change their size. Only the numbers count.",
    },
  ],
};
export default lesson;
