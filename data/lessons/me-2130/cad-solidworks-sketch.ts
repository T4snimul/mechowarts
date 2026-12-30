import {
  arrow,
  box,
  dot,
  line,
  path,
  text,
  type Draw,
  type Look,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { shape, span } from "../me-2155/parts-statics";
import { isoAt, loop } from "./parts-lab-me";

const put = isoAt(340, 230, 1);
/** The small sign of a relation: a line that lies or stands. */
const sign = (x: number, y: number, lies: boolean, look: Look): Draw => [
  box(x - 13, y - 13, 26, 26, [], look),
  path(lies ? `M${x - 7} ${y}h14` : `M${x} ${y - 7}v14`, look),
];

const lesson: Lesson = {
  id: "cad-solidworks-sketch",
  course: "ME 2130",
  title: "SolidWorks: from a loose sketch to a defined one",
  topics: [
    "Solid Works: Introduction",
    "Practice of various commands in Solid works",
  ],
  asked:
    "The first labs of the course are done in SolidWorks. Every part there begins with a sketch on a plane, and a sketch that still moves makes trouble later.",
  recap: "board",
  stages: {
    files: {
      head: ["File", "Ending", "Holds"],
      rows: [
        ["Part", "`.SLDPRT`", "one solid thing"],
        ["Assembly", "`.SLDASM`", "many parts"],
        ["Drawing", "`.SLDDRW`", "views with sizes"],
      ],
    },
    planes: {
      label:
        "Three planes that cross in the origin: the front plane, the top plane and the right plane.",
      draw: [
        loop(
          [put(-95, -95, 0), put(95, -95, 0), put(95, 95, 0), put(-95, 95, 0)],
          {
            part: "top",
          },
        ),
        loop(
          [put(-95, 0, -95), put(95, 0, -95), put(95, 0, 95), put(-95, 0, 95)],
          {
            part: "front",
            tone: "action",
          },
        ),
        loop(
          [put(0, -95, -95), put(0, 95, -95), put(0, 95, 95), put(0, -95, 95)],
          {
            part: "right",
          },
        ),
        dot(...put(0, 0, 0), { part: "origin" }),
        text(150, 78, "front", { part: "front", tone: "action" }),
        text(536, 78, "right", { part: "right" }),
        text(560, 240, "top", { part: "top" }),
      ],
    },
    before: {
      label:
        "Four lines that almost form a rectangle. No side is quite straight, and arrows at its corners show that each of them can still move.",
      draw: [
        shape(
          [
            [170, 120],
            [452, 96],
            [478, 296],
            [150, 312],
          ],
          { part: "loose", tone: "action" },
        ),
        [
          [170, 120, -1, -1],
          [452, 96, 1, -1],
          [478, 296, 1, 1],
          [150, 312, -1, 1],
        ].map(([x, y, a, b]) => [
          arrow(x + a * 10, y, x + a * 62, y, { part: "moves" }),
          arrow(x, y + b * 10, x, y + b * 62, { part: "moves" }),
        ]),
      ],
    },
    after: {
      label:
        "The same rectangle, now straight. Small signs show that two sides lie and two stand. Its lower left corner sits on the origin, and its width of 60 and its height of 40 are given. The diagonal would be 72.",
      draw: [
        box(190, 90, 300, 200, [], { part: "shape" }),
        sign(340, 116, true, { part: "signs", tone: "action" }),
        sign(340, 264, true, { part: "signs", tone: "action" }),
        sign(216, 190, false, { part: "signs", tone: "action" }),
        sign(464, 190, false, { part: "signs", tone: "action" }),
        line(160, 290, 220, 290, { part: "origin" }),
        line(190, 260, 190, 320, { part: "origin" }),
        dot(190, 290, { part: "origin" }),
        line(190, 290, 490, 90, {
          part: "diagonal",
          tone: "action",
          dashed: true,
          only: true,
        }),
        text(286, 176, "72", { part: "diagonal", tone: "action", only: true }),
        text(170, 336, "origin", { part: "origin", at: "end" }),
        span(190, 350, 490, 350, "60", { part: "sizes" }),
        span(530, 90, 530, 290, "40", { part: "sizes" }),
      ],
    },
    freedom: {
      head: ["What you add", "Takes", "Left"],
      rows: [
        ["four corners, all free", "", "8"],
        ["2 sides lie, 2 sides stand", "4", "4"],
        ["one corner on the origin", "2", "2"],
        ["width and height", "2", "0"],
      ],
    },
    tools: {
      head: ["Tool", "What it does"],
      rows: [
        ["Smart Dimension", "gives any size"],
        ["Add Relation", "parallel, equal, tangent"],
        ["Trim Entities", "cuts what is too long"],
        ["Mirror Entities", "copies the other half"],
        ["Convert Entities", "copies edges of the part"],
      ],
    },
    board: {
      points: [
        "Files: part, assembly, drawing",
        "Plane, sketch, define, make it solid",
        "Blue can still move, black is defined",
        "Red or yellow: one size too many",
        "First relations, then sizes",
      ],
    },
  },
  scenes: [
    {
      id: "start",
      title: "Three files, three planes",
      lines: [
        {
          say: "AutoCAD draws lines. SolidWorks builds a part from features, and remembers how you made it.",
          cue: "files:1",
        },
        {
          say: "There are three kinds of files. A part is one thing, an assembly puts parts together, and a drawing shows them with sizes.",
          cue: "files:3",
        },
        {
          say: "Before you start, look at the units in the corner below. We work in millimetres.",
          cue: "files:3",
        },
        {
          say: "A new part has three planes that cross in the origin. Choose one, and sketch on it.",
          cue: "planes:front,top,right,origin",
        },
      ],
    },
    {
      id: "loose",
      title: "A sketch that still moves",
      lines: [
        {
          say: "Draw a rectangle roughly. It looks fine, but no side has a size, and no corner has a fixed place.",
          cue: "before:loose",
        },
        {
          say: "Pull at a corner, and it moves. Each corner can go in x and in y, so four corners have eight freedoms.",
          cue: "before:moves,loose",
        },
        {
          say: "SolidWorks shows such lines in blue. The sketch is under defined.",
          cue: "before:loose",
        },
      ],
    },
    {
      id: "defined",
      title: "Take away the freedom",
      lines: [
        {
          say: "Now add relations. Two sides lie flat, and two stand upright. That takes four freedoms away.",
          cue: "after:signs,shape",
        },
        {
          say: "Put one corner on the origin. That takes two more, and the rectangle can't slide any longer.",
          cue: "after:origin,shape",
        },
        {
          say: "Two sizes are left: the width and the height. Give them with smart dimension.",
          cue: "after:sizes,shape",
        },
        {
          say: "Now nothing can move. All lines turn black, and the sketch is fully defined.",
          cue: "freedom:4",
        },
      ],
      stop: {
        question:
          "Your rectangle has all its relations and both sizes, but it is still blue. What is missing?",
        choices: [
          "A third size",
          "Its place: it isn't tied to the origin",
          "A fillet at each corner",
          "Its thickness",
        ],
        answer: 1,
        because:
          "Its shape is fixed, but all of it can still slide on the plane. Two freedoms are left.",
      },
    },
    {
      id: "much",
      title: "One size too many",
      lines: [
        {
          say: "What if you also give the diagonal? The width and the height already fix it. Now two sizes fight.",
          cue: "after:diagonal,sizes",
        },
        {
          say: "SolidWorks warns you with red or yellow. The sketch is over defined. Delete one size, or make it driven, so that it only shows a value.",
          cue: "after:diagonal",
        },
      ],
      stop: {
        question: "Which colour does a line have that can still move?",
        choices: ["Black", "Red", "Blue", "Yellow"],
        answer: 2,
        because:
          "Blue means under defined. Black is fully defined, and red or yellow say that something contradicts.",
      },
    },
    {
      id: "tools",
      title: "Tools you need every time",
      lines: [
        {
          say: "Smart dimension gives every size: a length, a distance, an angle or a diameter. It depends on what you click.",
          cue: "tools:1",
        },
        {
          say: "Relations say how lines belong together, such as parallel, equal or tangent. They keep your idea when a size changes.",
          cue: "tools:2",
        },
        {
          say: "Trim cuts off what is too long. Mirror saves you half of the work. Convert takes over the edges of the solid.",
          cue: "tools:5",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Say what under defined, fully defined and over defined mean, and show it on your sketch.",
          cue: "board:4",
        },
        {
          say: "And explain why you start with relations. Then you need fewer sizes, and the shape stays right when one of them changes.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [name, corners] = rand.of([
      ["triangle", 3],
      ["shape with four corners", 4],
      ["shape with five corners", 5],
    ] as const);
    const [relations, sizes] = rand.of([
      [4, 1],
      [3, 2],
      [4, 0],
    ] as const);
    const [w, change] = rand.of([
      [60, 90],
      [80, 50],
      [40, 100],
    ] as const);
    return [
      number(
        `You sketch a ${name} from straight lines, without any relation. How many freedoms do its corners have?`,
        2 * corners,
        "",
        `Every corner can move in x and in y: $2 \\times ${corners} = ${2 * corners}$.`,
        0.1,
      ),
      number(
        `A closed shape of four lines has 8 freedoms. You add ${relations} relations and ${sizes === 0 ? "no size" : sizes === 1 ? "1 size" : `${sizes} sizes`}, and each of them takes one freedom. How many are left?`,
        8 - relations - sizes,
        "",
        `$8 - ${relations} - ${sizes} = ${8 - relations - sizes}$. The sketch is defined at 0.`,
        0.1,
      ),
      number(
        `A hole is tied to the middle of a plate that is ${w} mm wide. You change the width to ${change} mm. How far is the hole from the left edge now?`,
        change / 2,
        "mm",
        `The relation holds, so the hole stays in the middle: $${change}/2 = ${change / 2}$ mm. With a fixed distance it would have stayed at ${w / 2} mm.`,
        0.5,
      ),
      sort(
        rand,
        "What does SolidWorks say to these sketches of a rectangle?",
        {
          "Under defined": [
            "Both sizes, but not tied to the origin",
            "Tied to the origin, but without a height",
          ],
          "Fully defined": ["Tied to the origin, with width and height"],
          "Over defined": [
            "Tied to the origin, with width, height and diagonal",
          ],
        },
        "As long as something can move, it is under defined. A size that is already fixed by others is one too many.",
      ),
      choice(
        rand,
        "Two holes should always have the same size. What is the best way?",
        [
          "Give one a diameter, and make both equal",
          "Give both the same diameter",
          "Draw the second one by eye",
          "Give both a radius and a diameter",
        ],
        "With an equal relation you change one number, and both follow. With two sizes, you may forget one.",
      ),
      order(
        rand,
        "Put the way to a simple part in order.",
        [
          "Open a new part, and check the units",
          "Choose a plane, and start a sketch",
          "Draw the shape roughly",
          "Add relations, and tie it to the origin",
          "Give the sizes until it is black",
          "Extrude it to a solid",
        ],
        "Relations come before sizes, so that the shape doesn't jump away when you type the first number.",
      ),
    ];
  },
  viva: [
    {
      ask: "What is the difference between AutoCAD and SolidWorks?",
      say: "AutoCAD is mostly for flat drawings made of lines. SolidWorks builds solid parts from features, and changes them through their sizes.",
    },
    {
      ask: "Which file types does SolidWorks have?",
      say: "Part, assembly and drawing. An assembly only points to its parts, so you have to send the parts with it.",
    },
    {
      ask: "What does fully defined mean?",
      say: "Every line of the sketch has a fixed size and place. Nothing can move, and all lines are black.",
    },
    {
      ask: "Can you extrude a sketch that is not fully defined?",
      say: "Yes, if it is closed. But it can change by accident later, so it is better to define it first.",
    },
    {
      ask: "What does over defined mean?",
      say: "There is a size or relation too many, and it conflicts with the others. You delete it, or make it driven.",
    },
    {
      ask: "What is a relation?",
      say: "A rule between parts of a sketch, such as horizontal, parallel, equal, tangent or concentric.",
    },
    {
      ask: "Why do you tie a sketch to the origin?",
      say: "It gives the sketch a fixed place. And if it lies symmetrical to the planes, mirror and assembly get easier.",
    },
    {
      ask: "What is a driven dimension?",
      say: "It only shows a value and doesn't control the shape. It stands in grey.",
    },
    {
      ask: "What is parametric design?",
      say: "Sizes and relations control the shape. When you change a number, the part is built again with it.",
    },
    {
      ask: "On which plane do you start?",
      say: "On the one that gives the best view of the main shape. Then the standard views and the drawing come out right.",
    },
  ],
};
export default lesson;
