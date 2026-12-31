import { arrow, line, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  block,
  centre,
  chainLine,
  cut,
  layout,
  rod,
  three,
  view,
  type Place,
  type Point,
  type Solid,
} from "./parts-me1130-lab";

/**
 * A foot of 100 by 60 by 25 with a wall of 30. The foot has a slot that is
 * open on the right, and the wall has a hole that runs from left to right.
 */
const size: Place = [100, 60, 70];
const part: Solid = [
  block(0, 100, 0, 60, 0, 25),
  block(0, 30, 0, 60, 25, 70),
  cut(block(70, 101, 20, 40, -1, 26)),
  cut(rod([-1, 30, 48], [1, 0, 0], 11, 32)),
];
const at = { x: 60, y: 330, scale: 1.6, gap: 56 };
const views = three(part, size, at);
const { top, right } = views;
const axesOf = ({ front, top, right }: typeof views): Draw => [
  chainLine(front.at(-6, 0, 48), front.at(36, 0, 48), { part: "front axis" }),
  chainLine(top.at(-6, 30, 0), top.at(36, 30, 0), { part: "top axis" }),
  centre(right.at(0, 30, 48), 28, { part: "right axis" }),
];
const axes = axesOf(views);
/** The same views, bigger. */
const big = three(part, size, { x: 130, y: 366, scale: 2, gap: 50 });
const iso = view(part, "iso", {
  at: [444, 188],
  scale: 1.3,
  part: "solid",
  hidden: false,
});
const names: Draw = [
  text(140, 366, "front", { part: "front" }),
  text(324, 366, "right", { part: "right" }),
  text(250, 60, "top", { part: "top", at: "start" }),
];

const places = layout(size, at.x, at.y, at.scale, at.gap);
/** The rectangle that each view just fits in. */
const box = (name: keyof typeof places, w: number, h: number): Draw => {
  const [x, y] = places[name].at;
  return path(`M${x} ${y}h${w * 1.6}v${-h * 1.6}h${-w * 1.6}z`, {
    part: name,
  });
};
const corner: Point = [right.at(0, 0, 0)[0], top.at(0, 0, 0)[1]];
const boxes: Draw = [
  box("front", 100, 70),
  box("top", 100, 60),
  box("right", 60, 70),
  text(140, 276, "front", { part: "front" }),
  text(140, 114, "top", { part: "top" }),
  text(324, 276, "right", { part: "right" }),
  text(140, 366, "width", { part: "width", tone: "action" }),
  arrow(88, 366, 62, 366, { part: "width", tone: "action" }),
  arrow(192, 366, 218, 366, { part: "width", tone: "action" }),
  text(440, 276, "height", { part: "height", tone: "action", at: "start" }),
  arrow(424, 262, 424, 220, { part: "height", tone: "action" }),
  arrow(424, 290, 424, 328, { part: "height", tone: "action" }),
  text(324, 366, "depth", { part: "depth", tone: "action" }),
  text(244, 114, "depth", { part: "depth", tone: "action", at: "start" }),
];

/** Lines from the slot and the edges in the top view to the right view. */
const miter: Draw = [
  views.draw,
  line(...corner, corner[0] + 112, corner[1] - 112, {
    part: "line",
    tone: "action",
  }),
  text(corner[0] + 128, corner[1] - 56, "45°", {
    part: "line",
    tone: "action",
    at: "start",
  }),
  [0, 20, 40, 60].map((y): Draw => {
    const [x0, y0] = top.at(100, y, 0);
    const x = corner[0] + y * 1.6;
    const down = right.at(0, y, y % 60 ? 25 : 70)[1];
    return [
      path(`M${x0 + 8} ${y0}H${x}V${down - 8}`, {
        part: "carry",
        tone: "action",
      }),
    ];
  }),
];

const lesson: Lesson = {
  id: "lab-orthographic",
  course: "ME 1130",
  title: "From an isometric picture to three views",
  topics: [
    "Orthographic projection",
    "Orthographic drawing of an object from isometric drawing",
  ],
  asked:
    "The last experiment of the lab manual, and the homework of the 19 and 20 series: you get isometric pictures with an arrow at the front, and draw front, top and right side view in third angle.",
  recap: "board",
  stages: {
    start: {
      label:
        "Left, an isometric picture of a part: a foot with a slot that is open on the right, and a wall with a round hole. An arrow points at its front. Right and below, its front view, top view and right view.",
      draw: [
        iso.draw,
        arrow(446, 330, 486, 306, { part: "from", tone: "action" }),
        text(430, 350, "front", { part: "from", tone: "action", at: "middle" }),
        views.draw,
        axes,
        names,
      ],
    },
    boxes: {
      label:
        "Three empty rectangles. The top one stands above the front one and is as wide. The right one stands beside the front one and is as high. Top and right share the depth.",
      draw: boxes,
    },
    miter: {
      label:
        "The three views, with a line at 45 degrees in the empty corner between the top and the right view. Thin lines run from the edges of the slot in the top view to that line, turn there, and go down to the right view.",
      draw: miter,
    },
    views: {
      label:
        "The three views in full. In the front view the hole and the end of the slot are dashed. In the top view the slot is a thick notch and the hole is dashed. In the right view the hole is a circle, and the slot shows as two upright lines in the foot.",
      draw: [
        big.draw,
        axesOf(big),
        text(230, 402, "front", { part: "front" }),
        text(440, 402, "right", { part: "right" }),
        text(356, 80, "top", { part: "top", at: "start" }),
      ],
    },
    steps: {
      steps: [
        "Choose the front, find width, depth, height",
        "Three thin boxes with equal gaps",
        "Centre lines, then circles",
        "Edges, each one carried to the other views",
        "Hidden edges as dashes",
        "Make edges thick, add the sizes",
      ],
    },
    board: {
      points: [
        "Front: the side that shows the most",
        "Front and top share the width",
        "Front and right share the height",
        "Top and right share the depth, turned at 45°",
        "Every hole: circle in one view, dashes in the others",
      ],
    },
  },
  scenes: [
    {
      id: "look",
      title: "Read the picture first",
      lines: [
        {
          say: "You get a picture like this, with an arrow at its front. Before you draw, walk around it in your mind.",
          cue: "start:solid,from",
        },
        {
          say: "There is a foot with a wall on it. The foot has a slot on the right. A hole runs through the wall.",
          cue: "start:solid",
        },
        {
          say: "Three views will tell all of that: from the front, from above, and from the right.",
          cue: "start:front,top,right",
        },
      ],
    },
    {
      id: "boxes",
      title: "Three boxes",
      lines: [
        {
          say: "Start with thin boxes for the whole part. The front view takes width and height.",
          cue: "boxes:front,width,height",
        },
        {
          say: "The top view stands exactly above it, so both have the same width.",
          cue: "boxes:front,top,width",
        },
        {
          say: "The right view stands beside it, with the same height. Top and right share the depth.",
          cue: "boxes:right,top,depth",
        },
      ],
      stop: {
        question:
          "A part is 90 wide, 40 deep and 65 high. How big is the box of its right view?",
        say: "You know how wide, how deep and how high a part is. Which box does its right view need?",
        choices: [
          "90 wide, 65 high",
          "90 wide, 40 high",
          "40 wide, 65 high",
          "65 wide, 90 high",
        ],
        answer: 2,
        because:
          "From the right you don’t see the width. You see the depth from left to right, and the height.",
      },
    },
    {
      id: "miter",
      title: "Carry the depth around the corner",
      lines: [
        {
          say: "Widths and heights go straight from one view to the next. Only the depth has to turn a corner.",
          cue: "miter:top,right",
        },
        {
          say: "Draw a line at forty five degrees where the edges of both views meet. It works like a mirror.",
          text: "Draw a line at 45° where the edges of both views meet. It works like a mirror.",
          cue: "miter:line",
        },
        {
          say: "Go from the top view to this line, and then straight down. The slot now has its right place.",
          cue: "miter:carry,line",
        },
        {
          say: "Notice which way it runs. The front edge of the part is always the one nearest to the front view.",
          cue: "miter:top,right,front",
        },
      ],
    },
    {
      id: "views",
      title: "What is seen, what is dashed",
      lines: [
        {
          say: "Now go view by view. From the front, the hole and the end of the slot lie inside. So they are dashed.",
          cue: "views:front",
        },
        {
          say: "From above, the slot is open, so its three edges are thick. The hole is dashed.",
          cue: "views:top",
        },
        {
          say: "From the right, the hole is a full circle. The slot shows as two upright lines in the foot.",
          cue: "views:right",
        },
        {
          say: "Each feature has to appear in all three views. Count them, and you won't forget a line.",
          cue: "views:hidden,axis",
        },
      ],
      stop: {
        question:
          "The hole runs from left to right. In which view is it a circle?",
        choices: [
          "In the front view",
          "In the right view",
          "In the top view",
          "In all three",
        ],
        answer: 1,
        because:
          "You see a circle only when you look along the hole. From the other two sides it is two dashed lines.",
      },
    },
    {
      id: "steps",
      title: "The order on paper",
      lines: [
        {
          say: "Draw everything thin first. Boxes, then centre lines, then circles, because arcs are easier to meet with a line.",
          cue: "steps:3",
        },
        {
          say: "Then the edges, and each one in all views at once. Hidden edges come next.",
          cue: "steps:5",
        },
        {
          say: "Only at the end make the visible edges thick, and write the sizes.",
          cue: "steps:6",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Say why you chose this front, and which views share which size.",
          cue: "board:4",
        },
        {
          say: "Show the line at forty five degrees, and explain what it does.",
          text: "Show the line at 45°, and explain what it does.",
          cue: "board:4",
        },
        {
          say: "Then point at any dashed line, and find the same edge in another view.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [w, d, h, gap] = rand.of([
      [80, 50, 60, 30],
      [110, 40, 70, 25],
      [60, 60, 45, 20],
    ] as const);
    const [x, y] = rand.of([
      [35, 15],
      [70, 22],
      [48, 30],
    ] as const);
    const [way, shows, others] = rand.of([
      ["from left to right", "The right view", "The front view"],
      ["from the front to the back", "The front view", "The right view"],
    ] as const);
    return [
      number(
        `A part is ${w} mm wide, ${d} mm deep and ${h} mm high. You draw it at 1:1 in third angle, with ${gap} mm between the views. How wide is the whole drawing, front and right view together?`,
        w + gap + d,
        "mm",
        `Front view, gap, right view: $${w} + ${gap} + ${d} = ${w + gap + d}$ mm. The right view is as wide as the part is deep.`,
        0.5,
      ),
      number(
        `In the top view, a small hole lies ${x} mm from the left edge and ${y} mm above the lower edge. How far is its axis from the left edge of the right view, in third angle?`,
        y,
        "mm",
        `The lower edge of the top view and the left edge of the right view are the same: the front of the part. So the depth of ${y} mm carries over, and the ${x} mm are a width.`,
        0.5,
      ),
      choice(
        rand,
        `A hole runs ${way}. Which view shows it as a circle?`,
        [shows, others, "The top view", "None of them"],
        "You see the circle only when you look along the axis of the hole.",
      ),
      sort(
        rand,
        "Which size do these two views share?",
        {
          Width: ["Front and top view"],
          Height: ["Front and right view"],
          Depth: ["Top and right view"],
        },
        "The front view knows no depth, the top view no height, and the right view no width.",
      ),
      order(
        rand,
        "Put the work in order.",
        [
          "Find width, depth and height",
          "Draw three thin boxes",
          "Draw centre lines and circles",
          "Draw the edges in all views",
          "Make the visible edges thick",
          "Add the dimensions",
        ],
        "Thick lines come late, because a thin one is easy to correct.",
      ),
      choice(
        rand,
        "An edge lies behind the front face, and in the front view it falls exactly on a visible edge. What do you draw?",
        [
          "Only the thick line",
          "A dashed line on the thick one",
          "A dashed line beside it",
          "A chain line",
        ],
        "Two lines in one place can’t both be drawn. The visible edge wins.",
      ),
      choice(
        rand,
        "How do you choose the front view?",
        [
          "The side that shows the shape best, with few hidden edges",
          "Always the longest side",
          "The side with the most hidden edges",
          "The side that is on the right in the picture",
        ],
        "The front view is read first. If an arrow marks the front in the picture, you take that side.",
      ),
    ];
  },
  viva: [
    {
      ask: "What is an orthographic drawing?",
      say: "A set of flat views of one part. Each is drawn as if you looked at it from far away, square to the sheet.",
    },
    {
      ask: "How many views do you need?",
      say: "As many as the shape needs. Three are usual, and a simple plate or a shaft can do with fewer.",
    },
    {
      ask: "Which size is missing in the top view?",
      say: "The height. The top view only shows width and depth.",
    },
    {
      ask: "Why do the views have to stand in line?",
      say: "Then an edge has the same place in both, and I can find it by going straight up or across.",
    },
    {
      ask: "What is the miter line for?",
      say: "It carries the depth from the top view to the side view. At forty five degrees, both distances are equal.",
    },
    {
      ask: "Where is the front of the part in the right view?",
      say: "In third angle, on the left, next to the front view.",
    },
    {
      ask: "When does a face look smaller than it is?",
      say: "When it is tilted to the direction in which I look. Then I need an auxiliary view for its true shape.",
    },
    {
      ask: "Where a round face runs smoothly into a flat one, is there a line?",
      say: "No. A line needs an edge, and in a smooth passage there is none.",
    },
    {
      ask: "Why do you draw circles before straight lines?",
      say: "It is easier to let a line end on an arc than to fit an arc to a line.",
    },
    {
      ask: "How do you check your sheet?",
      say: "I take each hole, slot and step, and look for it in all three views. Then I compare the outer sizes.",
    },
  ],
};
export default lesson;
