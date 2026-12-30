import { box, circle, line, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { shape, span } from "../me-2155/parts-statics";
import {
  axis,
  cross,
  edge,
  isoAt,
  isoCircle,
  loop,
  open,
  plate,
  ring,
  type Point,
} from "./parts-lab-me";

// An angle bracket of 120 by 60 by 80, with walls of 20 and a hole of 24.
const put = isoAt(500, 104, 1);
const bracket: Draw = [
  loop(
    (
      [
        [0, 0],
        [120, 0],
        [120, 20],
        [20, 20],
        [20, 80],
        [0, 80],
      ] as Point[]
    ).map(([x, z]) => put(x, 60, z)),
    { part: "solid" },
  ),
  open([put(120, 60, 0), put(120, 0, 0), put(120, 0, 20), put(120, 60, 20)], {
    part: "solid",
  }),
  open([put(120, 0, 20), put(20, 0, 20), put(20, 0, 80), put(20, 60, 80)], {
    part: "solid",
  }),
  open([put(20, 60, 20), put(20, 0, 20)], { part: "solid" }),
  open([put(20, 0, 80), put(0, 0, 80), put(0, 60, 80)], { part: "solid" }),
  isoCircle(put, [80, 30, 20], 12, { part: "solid" }),
];

/** The sign for the way the views are placed: a cut cone and its end. */
const sign = (x: number, ends: number, part: string): Draw => [
  shape(
    [
      [x, 303],
      [x + 80, 286],
      [x + 80, 354],
      [x, 337],
    ],
    { part },
  ),
  axis(x - 12, 320, x + 92, 320, { part }),
  circle(ends, 320, 17, [], { part }),
  circle(ends, 320, 34, [], { part }),
  cross(ends, 320, 46, { part }),
];

const lesson: Lesson = {
  id: "cad-machine-part",
  course: "ME 2130",
  title: "Draw and dimension a machine part",
  topics: ["Drawing and dimensioning of a Machine Part using AutoCAD"],
  asked:
    "The exercise sheets of the lab show a part, and you draw its front, top and side view with all sizes. In the reports of the earlier series, the views mostly stand in third angle projection.",
  recap: "board",
  stages: {
    views: {
      label:
        "An angle bracket in space at the upper right, and its three views. The front view is a thick L. The top view stands above it, with a circle and a line. The view from the right stands beside the front view, with dashed lines for the hole.",
      draw: [
        plate(40, 24, 240, 120, { part: "top" }),
        edge(
          [
            [80, 24],
            [80, 144],
          ],
          { part: "top" },
        ),
        ring(200, 84, 24, { part: "top hole" }),
        cross(200, 84, 38, { part: "top hole" }),
        edge(
          [
            [40, 190],
            [80, 190],
            [80, 310],
            [280, 310],
            [280, 350],
            [40, 350],
            [40, 190],
          ],
          { part: "front" },
        ),
        line(176, 313, 176, 347, { part: "front hole", dashed: true }),
        line(224, 313, 224, 347, { part: "front hole", dashed: true }),
        axis(200, 296, 200, 364, { part: "front hole" }),
        plate(340, 190, 120, 160, { part: "right" }),
        edge(
          [
            [340, 310],
            [460, 310],
          ],
          { part: "right" },
        ),
        line(376, 313, 376, 347, { part: "right hole", dashed: true }),
        line(424, 313, 424, 347, { part: "right hole", dashed: true }),
        axis(400, 296, 400, 364, { part: "right hole" }),
        bracket,
        text(320, 84, "top", { part: "top" }),
        text(160, 390, "front", { part: "front" }),
        text(400, 390, "right", { part: "right" }),
      ],
    },
    angle: {
      label:
        "Left, third angle: the top view above the front view, and the right view at its right. Right, first angle: the top view below the front view, and the right view at its left. Below each stands its sign, a cut cone with its end view.",
      draw: [
        text(140, 28, "third angle", { part: "third" }),
        box(40, 60, 100, 60, "top", { part: "third" }),
        box(40, 134, 100, 60, "front", { part: "third" }),
        box(154, 134, 100, 60, "right", { part: "third" }),
        sign(160, 88, "third sign"),
        text(510, 28, "first angle", { part: "first" }),
        box(510, 60, 100, 60, "front", { part: "first" }),
        box(510, 134, 100, 60, "top", { part: "first" }),
        box(396, 60, 100, 60, "right", { part: "first" }),
        sign(410, 572, "first sign"),
        text(340, 240, "their signs", { part: "sign" }),
      ],
    },
    sizes: {
      label:
        "A plate with two holes and round corners. Its sizes stand outside: 120 wide, 70 high, the first hole 30 from the left edge, and 60 to the second. Both are 35 above the lower edge. Two holes of 20 diameter, and corners with a radius of 10.",
      draw: [
        edge(
          [
            [150, 60],
            [450, 60],
          ],
          { part: "plate" },
        ),
        edge(
          [
            [150, 270],
            [450, 270],
          ],
          { part: "plate" },
        ),
        edge(
          [
            [120, 90],
            [120, 240],
          ],
          { part: "plate" },
        ),
        edge(
          [
            [480, 90],
            [480, 240],
          ],
          { part: "plate" },
        ),
        ring(150, 90, 30, { part: "plate" }, 90, 180),
        ring(450, 90, 30, { part: "plate" }, 0, 90),
        ring(150, 240, 30, { part: "plate" }, 180, 270),
        ring(450, 240, 30, { part: "plate" }, 270, 360),
        ring(210, 165, 30, { part: "plate holes" }),
        ring(390, 165, 30, { part: "plate holes" }),
        cross(210, 165, 44, { part: "holes" }),
        cross(390, 165, 44, { part: "holes" }),
        line(120, 250, 120, 384, { part: "outer ends" }),
        line(480, 250, 480, 384, { part: "outer" }),
        line(210, 214, 210, 324, { part: "place ends" }),
        line(390, 214, 390, 324, { part: "place" }),
        span(120, 316, 210, 316, "30", { part: "place", other: true }),
        span(210, 316, 390, 316, "60", { part: "place", other: true }),
        line(166, 165, 66, 165, { part: "place" }),
        line(120, 270, 66, 270, { part: "place" }),
        span(76, 165, 76, 270, "35", { part: "place", other: true }),
        span(120, 376, 480, 376, "120", { part: "outer", other: true }),
        line(456, 60, 556, 60, { part: "outer" }),
        line(456, 270, 556, 270, { part: "outer" }),
        span(546, 60, 546, 270, "70", { part: "outer" }),
        line(411, 144, 520, 30, { part: "round", tone: "action" }),
        text(532, 24, "2 × Ø20", {
          part: "round",
          tone: "action",
          at: "start",
        }),
        line(129, 69, 94, 34, { part: "round", tone: "action" }),
        text(82, 26, "R10", { part: "round", tone: "action", at: "end" }),
      ],
    },
    steps: {
      steps: [
        "Set units with `UN`, make layers",
        "Draw the front view at full size",
        "Pull thin lines up and to the right",
        "Draw top and side view on them",
        "Add centre lines and hidden lines",
        "Dimension: `DLI`, `DDI`, `DRA`",
      ],
    },
    board: {
      points: [
        "Third angle: top view is above",
        "Give each size once",
        "`Ø` for a full circle, `R` for an arc",
        "Small sizes inside, the total outside",
        "The number is always the real size",
      ],
    },
  },
  scenes: [
    {
      id: "views",
      title: "Three views of one part",
      lines: [
        {
          say: "Here is a bracket with a hole. One picture can't show all its sizes, so we draw it from three sides.",
          cue: "views:solid",
        },
        {
          say: "Take the side that tells most as the front view. Here it is the one that looks like an L.",
          cue: "views:front",
        },
        {
          say: "From above, you see the hole as a circle, and the edge of the upright wall as a line.",
          cue: "views:top",
        },
        {
          say: "From the right, the hole is hidden. All views stand in line, so a width in one is the same width in the next.",
          cue: "views:right",
        },
      ],
    },
    {
      id: "angle",
      title: "Third angle or first angle",
      lines: [
        {
          say: "Where does each view go? In third angle, each view stands on the side from which you look.",
          cue: "angle:third",
        },
        {
          say: "So the top view is above the front view. Most sheets of our lab are drawn like this.",
          cue: "angle:third",
        },
        {
          say: "In first angle it is the other way round. The top view then stands below. Many European drawings do that.",
          cue: "angle:first",
        },
        {
          say: "The sign on the sheet tells which one it is. In third angle, the circles stand at the small end of the cone.",
          cue: "angle:sign",
        },
      ],
      stop: {
        question:
          "On a drawing, the view from above stands below the front view. Which projection is it?",
        choices: [
          "Third angle",
          "First angle",
          "Isometric",
          "It must be a mistake",
        ],
        answer: 1,
        because:
          "In first angle, the part lies between you and the paper. What you see from above lands below.",
      },
    },
    {
      id: "sizes",
      title: "Sizes that a workshop can use",
      lines: [
        {
          say: "The person at the machine should never have to calculate or measure. So give every size, and give it only once.",
          cue: "sizes:plate,outer,place",
        },
        {
          say: "Put the sizes outside the part. The small ones stand close to it, and the total stands further out.",
          cue: "sizes:place,outer",
        },
        {
          say: "Place a hole by its centre, never by its edge. That is where the drill goes.",
          cue: "sizes:place,holes",
        },
        {
          say: "A full circle gets its diameter, because a drill is sold by it. A round corner gets its radius.",
          cue: "sizes:round,holes",
        },
        {
          say: "The numbers are the real sizes in millimetres, no matter how big the drawing is printed.",
          cue: "sizes:outer,place,round",
        },
      ],
      stop: {
        question:
          "A shaft is 40 mm long. You print it at a scale of 2:1. Which number stands at the dimension?",
        say: "You print a short shaft at twice its size. Which number stands at the dimension?",
        choices: ["80", "20", "40", "40 × 2"],
        answer: 2,
        because:
          "The line on the paper is 80 mm long, but the number is the real size of the part.",
      },
    },
    {
      id: "steps",
      title: "In AutoCAD",
      lines: [
        {
          say: "Draw at full size. The scale only comes in when you print.",
          cue: "steps:2",
        },
        {
          say: "Use thin lines from one view to the next. Then the views fit, and you measure each size only once.",
          cue: "steps:4",
        },
        {
          say: "Dimensions come last, on their own layer. They measure the part by themselves, so a wrong number means a wrong line.",
          cue: "steps:6",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Say which projection your sheet has, and how one can see it.",
          cue: "board:1",
        },
        {
          say: "Give the rules for sizes, and the difference between diameter and radius.",
          cue: "board:4",
        },
        {
          say: "And if they ask about the scale: it changes the paper, never the numbers.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [real, up] = rand.of([
      [35, 2],
      [60, 1.5],
      [24, 5],
    ] as const);
    const [long, down] = rand.of([
      [320, 2],
      [450, 5],
      [180, 2],
    ] as const);
    const [first, gap, count, last] = rand.of([
      [15, 30, 4, 15],
      [20, 25, 5, 20],
      [12, 40, 3, 18],
    ] as const);
    const whole = first + gap * (count - 1) + last;
    return [
      number(
        `An edge is ${real} mm long. How long is it on paper at a scale of ${up}:1?`,
        real * up,
        "mm",
        `$${real} \\times ${up} = ${real * up}$ mm. The number at the dimension stays ${real}.`,
        0.5,
      ),
      number(
        `A shaft is ${long} mm long. How long is it on paper at a scale of 1:${down}?`,
        long / down,
        "mm",
        `$${long}/${down} = ${long / down}$ mm.`,
        0.5,
      ),
      number(
        `A bar has ${count} holes in a row, ${gap} mm apart. The first is ${first} mm from the left end, and the last ${last} mm from the right end. How long is the bar?`,
        whole,
        "mm",
        `${count} holes have ${count - 1} gaps: $${first} + ${count - 1} \\times ${gap} + ${last} = ${whole}$ mm.`,
        0.5,
      ),
      choice(
        rand,
        "Your sheet is in third angle projection. Where does the view from the right stand?",
        [
          "To the right of the front view",
          "To the left of the front view",
          "Below the front view",
          "Above the top view",
        ],
        "In third angle, each view stands on the side from which you look. In first angle it would be at the left.",
      ),
      sort(
        rand,
        "Diameter or radius: which size do you give?",
        {
          Diameter: ["A drilled hole", "A round shaft"],
          Radius: [
            "A rounded corner of a plate",
            "The half round end of a slot",
          ],
        },
        "Full circles get their diameter, as drills and bars do. Arcs of a half circle or less get their radius.",
      ),
      choice(
        rand,
        "How do you give the place of a hole in a plate?",
        [
          "By its centre, from two edges",
          "By its rim, from two edges",
          "By its centre, from one edge only",
          "Only by its diameter",
        ],
        "The drill is set on the centre, and the centre needs an x and a y. The diameter says nothing about the place.",
      ),
      order(
        rand,
        "Put the work on a sheet with three views in order.",
        [
          "Set the units and make the layers",
          "Draw the front view",
          "Pull thin lines to the other views",
          "Draw the top view and the side view",
          "Add the dimensions",
          "Set the scale and print",
        ],
        "The other views grow out of the front view. Dimensions need finished views, and the scale only matters on paper.",
      ),
    ];
  },
  viva: [
    {
      ask: "Which projection do you use, and how can one see it?",
      say: "Third angle. The top view stands above the front view, and the sign on the sheet shows it too.",
    },
    {
      ask: "What is the difference between first and third angle?",
      say: "In first angle, the part lies between you and the paper, so the top view lands below. In third angle, the paper lies between, so it stands above.",
    },
    {
      ask: "How do you choose the front view?",
      say: "I take the side that shows the shape best and has the fewest hidden edges.",
    },
    {
      ask: "How many views does a part need?",
      say: "As many as its shape needs, and no more. A round shaft often needs only one, because of its diameter sign.",
    },
    {
      ask: "Why is each size given only once?",
      say: "If it stands twice, somebody changes one and forgets the other. Then nobody knows which one is right.",
    },
    {
      ask: "Why do you give the diameter of a hole and not its radius?",
      say: "Drills are sold by diameter, and a caliper measures it directly.",
    },
    {
      ask: "What does a scale of two to one mean?",
      say: "The drawing is twice as big as the part. The first number belongs to the paper, the second to the part.",
    },
    {
      ask: "What is an extension line?",
      say: "A thin line from an edge out to the dimension. It starts with a small gap, so that nobody takes it for a part of the outline.",
    },
    {
      ask: "Which commands do you use for dimensions?",
      say: "Linear for straight sizes, diameter for holes and radius for arcs. There is also one for angles.",
    },
    {
      ask: "What do you do when the numbers are too small to read?",
      say: "I change the dimension style or its overall scale. I don't type a number over it.",
    },
    {
      ask: "Can you put a size on a hidden line?",
      say: "Better not. I look for another view where the edge can be seen, or I draw a section.",
    },
  ],
};
export default lesson;
