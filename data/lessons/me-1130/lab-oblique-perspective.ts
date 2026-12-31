import { dot, line, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  arc,
  block,
  cos,
  cut,
  eyeAt,
  oblique,
  prism,
  rod,
  sin,
  thin,
  tidy,
  toward,
  view,
  type Eye,
  type Place,
  type Point,
  type Solid,
} from "./parts-me1130-lab";

/** A bearing of 80 by 60 by 80 with a round top and a hole. */
const bearing: Solid = [
  block(0, 80, 0, 60, 0, 40),
  rod([40, 0, 40], [0, 1, 0], 40, 60),
  cut(rod([40, -1, 40], [0, 1, 0], 18, 62)),
];
const bearingAt = (at: Point, eye: Eye, part: string, scale = 2): Draw =>
  view(bearing, eye, { at, scale, part, hidden: false }).draw;

const kinds: Draw = [
  bearingAt([40, 316], oblique(45, 1), "cavalier"),
  bearingAt([396, 316], oblique(45, 0.5), "cabinet"),
  // The length of the depth, beside the lower right edge.
  text(268, 292, "60", { part: "cavalier", at: "start", tone: "action" }),
  text(594, 306, "30", { part: "cabinet", at: "start", tone: "action" }),
  text(140, 372, "cavalier", { part: "cavalier" }),
  text(490, 372, "cabinet", { part: "cabinet" }),
];

const build: Draw = [
  view([bearing[0], bearing[1], bearing[2]], "front", {
    at: [60, 340],
    scale: 2.6,
    part: "front",
    hidden: false,
  }).draw,
  line(268, 340, 420, 340, { part: "angle", dashed: true }),
  thin([[268, 340], toward([268, 340], 45, 156)], {
    part: "angle",
    tone: "action",
  }),
  thin(
    [toward([268, 340], 45, 156), [268 + 156 * cos(45), 236 - 156 * sin(45)]],
    { part: "back", tone: "action" },
  ),
  thin(
    [
      toward([164, 236], 135, 104),
      toward(toward([164, 236], 135, 104), 45, 156),
    ],
    { part: "lines", tone: "action" },
  ),
  arc([268, 340], 64, 1, 44, { part: "angle" }),
  text(...toward([268, 340], 20, 104), "45°", { part: "angle" }),
  dot(164, 236, { part: "back" }),
  thin([[164, 236], toward([164, 236], 45, 156)], {
    part: "back",
    tone: "action",
  }),
  dot(...toward([164, 236], 45, 156), { part: "back", tone: "action" }),
  arc(toward([164, 236], 45, 156), 104, 0, 135, {
    part: "back",
    tone: "action",
  }),
  text(450, 250, "same circle,", { part: "back", at: "start" }),
  text(450, 286, "moved back", { part: "back", at: "start" }),
];

/** One vanishing point: the eye stands 260 in front of the sheet. */
const eye1: Place = [230, -260, 170];
const box1: Solid = [block(0, 120, 0, 90, 0, 90)];
const put1 = { at: [70, 390] as Point, scale: 1.35 };
const seen1 = view(box1, eyeAt(eye1), {
  ...put1,
  part: "solid",
  hidden: false,
});
const van: Point = [70 + 230 * 1.35, 390 - 170 * 1.35];
const one: Draw = [
  seen1.draw,
  line(20, van[1], 660, van[1], { part: "horizon" }),
  text(84, van[1] - 26, "horizon", { part: "horizon" }),
  dot(...van, { part: "point", tone: "action" }),
  text(van[0], van[1] - 46, "vanishing point", {
    part: "point",
    tone: "action",
  }),
  (
    [
      [0, 0, 90],
      [120, 0, 90],
      [120, 0, 0],
    ] as Place[]
  ).map((p) => line(...seen1.at(...p), ...van, { part: "rays", dashed: true })),
];

/** Two vanishing points: the block is turned by 35 degrees. */
const eye2: Place = [10, -300, 155];
const turnedBox: Solid = [
  prism(
    "z",
    [
      [0, 0],
      [130 * cos(35), 130 * sin(35)],
      [130 * cos(35) - 90 * sin(35), 130 * sin(35) + 90 * cos(35)],
      [-90 * sin(35), 90 * cos(35)],
    ],
    0,
    110,
  ),
];
const put2 = { at: [222, 366] as Point, scale: 0.95 };
const seen2 = view(turnedBox, eyeAt(eye2), {
  ...put2,
  part: "solid",
  hidden: false,
});
const far = (angle: number): Point => [
  222 + (eye2[0] + (300 * cos(angle)) / sin(angle)) * 0.95,
  366 - eye2[2] * 0.95,
];
const [left, right] = [far(125), far(35)];
const two: Draw = [
  seen2.draw,
  line(10, left[1], 670, left[1], { part: "horizon" }),
  dot(...left, { part: "point", tone: "action" }),
  dot(...right, { part: "point", tone: "action" }),
  text(left[0] + 6, left[1] - 28, "V_1", { part: "point", tone: "action" }),
  text(right[0] - 6, right[1] - 28, "V_2", { part: "point", tone: "action" }),
  [0, 110].map((z) => [
    line(...seen2.at(0, 0, z), ...left, { part: "rays", dashed: true }),
    line(...seen2.at(0, 0, z), ...right, { part: "rays", dashed: true }),
  ]),
];

const lesson: Lesson = {
  id: "lab-oblique-perspective",
  course: "ME 1130",
  title: "Oblique drawing and perspective",
  topics: ["Oblique projection", "Perspective views"],
  asked:
    "Two topics of the syllabus, with a handout on oblique drawing and a lecture on perspective. The fifth experiment of the manual compares them with the other projections. We have no list of the viva.",
  recap: "board",
  stages: {
    kinds: {
      label:
        "A bearing with a round top and a hole, twice. The front looks the same in both. In the cavalier drawing the depth of 60 is drawn full, and the part looks too deep. In the cabinet drawing it is drawn as 30.",
      draw: kinds,
    },
    build: {
      label:
        "The front of the bearing in its true shape. From its corner and along its round top, lines run off at 45 degrees. The centre of the round top moves back along the same angle, and the same circle is drawn there again.",
      draw: build,
    },
    one: {
      label:
        "A block with its front flat to the sheet. Lines from its corners run to one vanishing point on the horizon. The back edge is shorter than the front edge.",
      draw: one,
    },
    two: {
      label:
        "A block that stands with one edge to the front. Its left sides run to a vanishing point far left on the horizon, its right sides to one on the right. Upright edges stay upright.",
      draw: two,
    },
    table: {
      head: ["Vanishing points", "The part stands", "Example"],
      rows: [
        ["one", "with a face to you", "a corridor"],
        ["two", "with an edge to you", "a house at a corner"],
        ["three", "with a corner to you", "a tower from below"],
      ],
    },
    board: {
      points: [
        "Oblique: front in true shape, depth at 30° or 45°",
        "Cavalier: full depth. Cabinet: half depth",
        "Put round faces to the front",
        "Perspective: parallel edges meet on the horizon",
        "The horizon is as high as the eye",
        "What is further away gets smaller",
      ],
    },
  },
  scenes: [
    {
      id: "kinds",
      title: "Keep the front as it is",
      lines: [
        {
          say: "This bearing has a round front. In oblique drawing you simply draw this front in its true shape.",
          cue: "kinds:cavalier,cabinet",
        },
        {
          say: "Then the depth runs off to the side, at an angle of forty five or thirty degrees.",
          text: "Then the depth runs off to the side, at an angle of 45° or 30°.",
          cue: "kinds:cavalier",
        },
        {
          say: "In a cavalier drawing the depth keeps its full length. That is easy to measure, but it looks too deep.",
          cue: "kinds:cavalier",
        },
        {
          say: "In a cabinet drawing you take half of it. Now it looks right.",
          cue: "kinds:cabinet",
        },
      ],
      stop: {
        question:
          "A part is 50 mm deep. How long is its depth line in a cabinet drawing at full scale?",
        say: "You know how deep a part is. How long is its depth line in a cabinet drawing at full scale?",
        choices: ["50 mm", "35 mm", "25 mm", "100 mm"],
        answer: 2,
        because:
          "Cabinet means half the depth. The number at the dimension is still 50.",
      },
    },
    {
      id: "build",
      title: "How to draw it",
      lines: [
        {
          say: "First the front, just like a front view. Circles stay circles, so your compass does the work.",
          cue: "build:front",
        },
        {
          say: "Then the depth lines, all parallel and all at the same angle.",
          cue: "build:angle,lines",
        },
        {
          say: "For the round back, move the centre along the same angle. Then draw the same circle again.",
          cue: "build:back",
        },
        {
          say: "So turn a part with its round side to the front. On its other sides, circles would become ellipses.",
          cue: "build:front,back",
        },
      ],
    },
    {
      id: "one",
      title: "Perspective, as the eye sees it",
      lines: [
        {
          say: "Look along a straight road. Its edges are parallel, but they seem to meet far away.",
          cue: "one:horizon,point",
        },
        {
          say: "The point where they meet is the vanishing point. It lies on the horizon, which is as high as your eye.",
          cue: "one:point,horizon",
        },
        {
          say: "Here the front of a block is flat to you. All edges that run away go to one point.",
          cue: "one:solid,rays,point",
        },
        {
          say: "So the back is smaller than the front. That looks real, but you can't measure it.",
          cue: "one:solid",
        },
      ],
      stop: {
        question: "What decides how high the horizon is in the drawing?",
        choices: [
          "The height of the part",
          "The height of the eye",
          "The number of vanishing points",
          "The size of the sheet",
        ],
        answer: 1,
        because:
          "Stand on a chair, and the horizon rises with you. Then you see more of the top of things.",
      },
    },
    {
      id: "two",
      title: "Two points, and three",
      lines: [
        {
          say: "Turn the block, so that one edge comes to the front. Now its sides run to two points, left and right.",
          cue: "two:solid,rays,point",
        },
        {
          say: "Both points lie on the same horizon, and upright edges stay upright. Pictures of houses are drawn like this.",
          cue: "two:horizon,point,solid",
        },
        {
          say: "Look up at a tower, and even the upright edges come together. That is the third point.",
          cue: "table:3",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Tell cavalier from cabinet, and say why round faces go to the front.",
          cue: "board:3",
        },
        {
          say: "For perspective, explain the horizon and the vanishing points, with an example for each kind.",
          cue: "board:5",
        },
        {
          say: "And say why the workshop can't use it: its lengths are not true.",
          cue: "board:6",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [w, d] = rand.of([
      [80, 40],
      [60, 60],
      [100, 30],
      [90, 70],
    ] as const);
    const wide = tidy(w + d * cos(45), 1);
    const [size, near, deep] = rand.of([
      [120, 300, 100],
      [90, 400, 100],
      [100, 300, 200],
      [80, 600, 200],
    ] as const);
    const back = tidy((size * near) / (near + deep), 1);
    return [
      number(
        `A drawer is ${d} mm deep. How long do you draw its depth lines in a cabinet drawing at full scale?`,
        d / 2,
        "mm",
        `Half the depth: $${d}/2 = ${d / 2}$ mm. In a cavalier drawing it would be ${d} mm.`,
        0.5,
      ),
      number(
        `A block is ${w} mm wide and ${d} mm deep. You make a cavalier drawing with the depth at 45°. How wide is the whole drawing, from the left end to the right end? Give one decimal.`,
        wide,
        "mm",
        `The slanted line reaches $${d}\\cos 45° = ${tidy(d * cos(45), 1)}$ mm to the side: $${w} + ${tidy(d * cos(45), 1)} = ${wide}$ mm.`,
        1,
      ),
      choice(
        rand,
        "A wheel has holes and a hub, all round, on one side. How do you lay it for an oblique drawing?",
        [
          "With its round side parallel to the sheet",
          "With its round side to the right",
          "With its round side on top",
          "With its axis upright",
        ],
        "Only faces parallel to the sheet keep their shape. There all circles can be drawn with the compass.",
      ),
      number(
        `Your eye is ${near} mm in front of a box. Its front face is ${size} mm wide and stands on the sheet of glass. The back face is as wide, but ${deep} mm further away. How wide is the back face in the perspective? Give one decimal.`,
        back,
        "mm",
        `Similar triangles: $${size} \\times \\dfrac{${near}}{${near} + ${deep}} = ${back}$ mm.`,
        1,
      ),
      sort(
        rand,
        "Oblique or perspective?",
        {
          Oblique: [
            "Parallel edges stay parallel",
            "The back face is as big as the front",
          ],
          Perspective: [
            "Edges run to a point on the horizon",
            "Equal posts get shorter with distance",
          ],
        },
        "Oblique uses parallel rays. In perspective all rays meet in the eye.",
      ),
      order(
        rand,
        "Draw a block in one-point perspective. Put the steps in order.",
        [
          "Draw the front face and the horizon",
          "Mark the vanishing point on the horizon",
          "Join the corners of the front with the point",
          "Draw the back edges between these lines",
        ],
        "The back edges end on the lines to the vanishing point, so these come first.",
      ),
      choice(
        rand,
        "You stand on the street and see the corner of a house. How many vanishing points do you need?",
        [
          "Two, one for each wall",
          "One, for the whole house",
          "Three, one for each edge",
          "None, the walls are flat",
        ],
        "Each set of parallel level edges has its own point. The upright edges stay upright while you look straight ahead.",
      ),
    ];
  },
  viva: [
    {
      ask: "What is an oblique projection?",
      say: "The front is parallel to the sheet and keeps its true shape. The rays are parallel, but they hit the sheet at a slant.",
    },
    {
      ask: "What is the difference between cavalier and cabinet?",
      say: "Cavalier draws the depth in full length, cabinet in half. Cabinet looks more natural.",
    },
    {
      ask: "At which angle do the depth lines run?",
      say: "Mostly at forty five degrees, sometimes at thirty. All of them are parallel.",
    },
    {
      ask: "Why is oblique good for round parts?",
      say: "Circles on the front stay circles, so I can use a compass. In isometric every circle becomes an ellipse.",
    },
    {
      ask: "What is a vanishing point?",
      say: "The point where parallel edges seem to meet when they run away from me.",
    },
    {
      ask: "What is the horizon line?",
      say: "A level line at the height of my eye. The vanishing points of all level edges lie on it.",
    },
    {
      ask: "Which kinds of perspective are there?",
      say: "With one, two and three vanishing points. A corridor, the corner of a house, and a tower seen from below are examples.",
    },
    {
      ask: "When do you see the top of a box?",
      say: "When my eye is higher than the box, so when its top is below the horizon.",
    },
    {
      ask: "What does foreshortening mean?",
      say: "Something looks shorter than it is, because it is far away or because it is tilted to me.",
    },
    {
      ask: "Where is perspective used, and where not?",
      say: "In architecture, product design and games, because it looks real. Not in the workshop, because nobody can measure it.",
    },
  ],
};
export default lesson;
