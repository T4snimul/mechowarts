import { arrow, line, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  across,
  block,
  bracket,
  bracketSize,
  centre,
  chainLine,
  cut,
  rod,
  symbol,
  thick,
  three,
  upright,
  view,
  type Point,
  type Solid,
} from "./parts-me1130-lab";

const small = three(bracket, bracketSize, {
  x: 400,
  y: 320,
  scale: 1,
  gap: 36,
});
const idea: Draw = [
  view(bracket, "iso", {
    at: [40, 220],
    scale: 1.35,
    part: "object",
    hidden: false,
  }).draw,
  text(180, 392, "the part", { part: "object" }),
  arrow(318, 200, 372, 200, { part: "views", tone: "action" }),
  small.draw,
  centre(small.top.at(85, 35, 0), 24, { part: "top" }),
  chainLine(small.front.at(85, 0, -8), small.front.at(85, 0, 38), {
    part: "front",
  }),
  chainLine(small.right.at(0, 35, -8), small.right.at(0, 35, 38), {
    part: "right",
  }),
  text(510, 392, "its drawing", { part: "views" }),
];

/** An A4 sheet, 297 by 210 mm, 1.95 units for each. The part is drawn at 1:2. */
const onSheet = three(bracket, bracketSize, {
  x: 208,
  y: 250,
  scale: 1.95 / 2,
  gap: 34,
  tag: "s",
});
const frame: Point[] = [
  [89, 26],
  [610, 26],
  [610, 394],
  [89, 394],
  [89, 26],
];
const sheet: Draw = [
  path("M50 6H630V414H50z", { part: "paper" }),
  frame.slice(1).map((to, i) => thick([frame[i], to], { part: "frame" })),
  onSheet.draw,
  centre(onSheet.top.at(85, 35, 0), 23, { part: "tops" }),
  chainLine(onSheet.front.at(85, 0, -8), onSheet.front.at(85, 0, 38), {
    part: "fronts",
  }),
  chainLine(onSheet.right.at(0, 35, -8), onSheet.right.at(0, 35, 38), {
    part: "rights",
  }),
  across(208, 325, 294, "120", { from: 250, part: "sizes" }),
  upright(172, 250, 150, "80", { from: 208, part: "sizes" }),
  line(360, 312, 360, 394, { part: "title" }),
  line(360, 312, 610, 312, { part: "title" }),
  line(360, 353, 610, 353, { part: "title" }),
  line(520, 312, 520, 394, { part: "title" }),
  text(440, 333, "Bracket", { part: "title", small: true }),
  text(565, 333, "1:2", { part: "title scale", small: true }),
  text(440, 374, "Name, roll", { part: "title", small: true }),
  symbol(565, 374, false, { part: "title sign" }, 0.42),
];

/** A plate with a hole, and a pin with a head that goes into it. */
const plate: Solid = [
  block(0, 90, 0, 70, 0, 24),
  cut(rod([45, 35, -1], [0, 0, 1], 13, 26)),
];
const pin = (z: number): Solid => [
  rod([0, 0, z], [0, 0, 1], 13, 44),
  rod([0, 0, z + 44], [0, 0, 1], 24, 12),
];
const together: Solid = [
  block(0, 90, 0, 70, 0, 24),
  rod([45, 35, -20], [0, 0, 1], 13, 44),
  rod([45, 35, 24], [0, 0, 1], 24, 12),
];
const kinds: Draw = [
  view(plate, "iso", {
    at: [26, 290],
    scale: 1.2,
    part: "detail",
    hidden: false,
  }).draw,
  view(pin(0), "iso", {
    at: [290, 300],
    scale: 1.2,
    part: "detail",
    hidden: false,
  }).draw,
  view(together, "iso", {
    at: [440, 250],
    scale: 1.35,
    part: "whole",
    hidden: false,
  }).draw,
  text(180, 392, "detail: each part", { part: "detail" }),
  text(548, 392, "assembly", { part: "whole" }),
  text(120, 150, "plate", { part: "detail" }),
  text(290, 150, "pin", { part: "detail" }),
];

const lesson: Lesson = {
  id: "lab-principles",
  course: "ME 1130",
  title: "What an engineering drawing tells",
  topics: ["Introduction", "Basic principles of engineering drawing"],
  asked:
    "The first experiment of the lab manual: principles and standards of drawing, with a description of the title block in the report. We have no list of the viva, so our questions follow from the manual and the slides.",
  recap: "board",
  stages: {
    idea: {
      label:
        "Left, a bracket in space: a foot with a hole and a wall. Right, its drawing: the top view above the front view, and the view from the right beside it. Dashed lines show the hole where it is hidden.",
      draw: idea,
    },
    sheet: {
      label:
        "A sheet with a wider margin on the left and a thick frame. Three views of the bracket stand in it, with the sizes 120 and 80. The title block is in the lower right corner: name of the part, scale one to two, name and roll of the student, and the sign of third angle projection.",
      draw: sheet,
    },
    tells: {
      head: ["The workshop asks", "The drawing answers with"],
      rows: [
        ["Which shape?", "views, made of lines"],
        ["How big?", "dimensions in mm"],
        ["Which material, which surface?", "notes"],
        ["How big is it on paper?", "the scale"],
        ["Who drew what?", "the title block"],
      ],
    },
    kinds: {
      label:
        "Left, a plate with a hole and a pin with a head, apart from each other. Right, both put together: the head of the pin lies on the plate.",
      draw: kinds,
    },
    rules: {
      head: ["Short name", "Whose standard"],
      rows: [
        ["BIS", "India, used in our lab manual"],
        ["ISO", "international"],
        ["ANSI", "United States"],
        ["JIS", "Japan"],
      ],
    },
    board: {
      points: [
        "Lines tell the shape, words and numbers the rest",
        "Title block: bottom right, at most 185 × 65 mm",
        "In it: title, number, scale, sign, names",
        "Detail drawing: one part. Assembly: all together",
        "Standards: everybody reads it the same way",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "Why words are not enough",
      lines: [
        {
          say: "Try to describe this part on the phone, so that somebody can make it. You will talk for a long time.",
          cue: "idea:object",
        },
        {
          say: "A drawing says it at a glance. It shows the same part flat, from three sides.",
          cue: "idea:views,front,top,right",
        },
        {
          say: "So drawing is a language. Its letters are lines, and the whole world of engineers can read it.",
          cue: "idea",
        },
      ],
    },
    {
      id: "sheet",
      title: "What stands on a sheet",
      lines: [
        {
          say: "Look at a finished sheet. A thick frame goes around it. On the left the margin is wider, for the file.",
          cue: "sheet:paper,frame",
        },
        {
          say: "Inside stand the views. They tell the shape.",
          cue: "sheet:fronts,tops,rights,hiddens",
        },
        {
          say: "Numbers tell the size. They always mean the real part, in millimetres.",
          cue: "sheet:sizes",
        },
        {
          say: "In the lower right corner is the title block. A folded sheet still shows this corner.",
          cue: "sheet:title,scale,sign",
        },
        {
          say: "It holds the name of the part, the scale, who drew it, and a small sign for the kind of projection.",
          cue: "sheet:title,scale,sign",
        },
      ],
      stop: {
        question: "Where on the sheet do you look for the scale of a drawing?",
        choices: [
          "In the upper left corner",
          "In the title block, bottom right",
          "Beside every dimension",
          "Nowhere, you measure it",
        ],
        answer: 1,
        because:
          "Scale, title, names and the sign of the projection all stand together in the title block. You never measure a drawing.",
      },
    },
    {
      id: "tells",
      title: "Two languages on one sheet",
      lines: [
        {
          say: "The workshop has a few questions, and the drawing has to answer all of them. The first is the shape, and lines answer it.",
          cue: "tells:1",
        },
        {
          say: "Lines alone can't say how long an edge is. That needs numbers.",
          cue: "tells:2",
        },
        {
          say: "Material and surface can't be drawn at all, so short notes tell them.",
          cue: "tells:3",
        },
        {
          say: "Books call this graphic language and word language. A good sheet needs both.",
          cue: "tells",
        },
      ],
    },
    {
      id: "kinds",
      title: "One part, or all together",
      lines: [
        {
          say: "A detail drawing shows a single part with everything you need to make it.",
          cue: "kinds:detail",
        },
        {
          say: "An assembly drawing shows how the parts fit together. It has few sizes, but a list of all parts.",
          cue: "kinds:whole",
        },
      ],
      stop: {
        question:
          "You have to drill the hole of the plate. Which drawing do you take to the machine?",
        choices: [
          "The assembly drawing",
          "The detail drawing of the plate",
          "The detail drawing of the pin",
          "The list of parts",
        ],
        answer: 1,
        because:
          "Only the detail drawing of the plate gives the diameter and the place of the hole.",
      },
    },
    {
      id: "rules",
      title: "Everybody follows the same rules",
      lines: [
        {
          say: "What if everybody chose their own dashes and arrows? Then no one could read the sheet of another person.",
          cue: "rules:0",
        },
        {
          say: "So there are standards. Our manual follows the Indian one, called B I S. The one for the whole world is I S O.",
          cue: "rules:2",
        },
        {
          say: "America and Japan have their own. Most rules are the same, but the place of the views can differ.",
          cue: "rules:4",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Say what a drawing tells: shape by lines, and everything else by words and numbers.",
          cue: "board:1",
        },
        {
          say: "Know the title block, its place, and what is in it.",
          cue: "board:3",
        },
        {
          say: "And tell a detail drawing from an assembly, and why we need standards.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [name, wide, high] = rand.of([
      ["A4", 297, 210],
      ["A3", 420, 297],
      ["A2", 594, 420],
    ] as const);
    const parts = rand.of([4, 5, 7, 9]);
    return [
      choice(
        rand,
        "Which of these can lines alone not tell?",
        [
          "Which steel the part is made of",
          "That the part has a hole",
          "That an edge is hidden",
          "That a corner is round",
        ],
        "Shape and hidden edges are drawn. A material has no shape, so it needs a note.",
      ),
      number(
        `An ${name} sheet lies ${wide} mm wide and ${high} mm high. The frame leaves 20 mm on the left for the file, and 10 mm on the other sides. How wide is the space inside the frame?`,
        wide - 30,
        "mm",
        `The margins take $20 + 10 = 30$ mm from the width: $${wide} - 30 = ${wide - 30}$ mm.`,
        0.3,
      ),
      sort(
        rand,
        "Graphic language or word language?",
        {
          Graphic: ["A dashed line", "A front view"],
          Word: ["The number 45 at an edge", "The note “mild steel”"],
        },
        "Views and lines show the shape. Numbers and notes add what can’t be drawn.",
      ),
      choice(
        rand,
        "Which of these does not belong in the title block?",
        [
          "The diameter of a hole",
          "The scale",
          "The sign of the projection",
          "The name of the person who checked it",
        ],
        "Sizes stand at the views, where the feature is seen. The block tells about the sheet as a whole.",
      ),
      number(
        `A machine has ${parts} different parts. Each gets a detail drawing on its own sheet, and one more sheet shows them all together. How many sheets are there?`,
        parts + 1,
        "sheets",
        `${parts} detail drawings and 1 assembly drawing make ${parts + 1} sheets.`,
        0.1,
      ),
      order(
        rand,
        "Put the start of a new sheet in order.",
        [
          "Clean the board and the instruments",
          "Fix the paper on the board",
          "Draw the frame and the title block",
          "Plan the space for each view",
          "Draw the views",
          "Add the dimensions",
        ],
        "The frame shows how much room is left for the views, and sizes need finished views.",
      ),
      choice(
        rand,
        "Why do drawings follow a standard?",
        [
          "So that everybody reads the same sheet in the same way",
          "So that the drawing needs no dimensions",
          "So that parts become cheaper to buy",
          "So that every part fits on one sheet",
        ],
        "A line type or a sign only means something when the reader knows the same rule.",
      ),
    ];
  },
  viva: [
    {
      ask: "What is an engineering drawing?",
      say: "A drawing that gives all the information needed to make a part: its shape, its sizes, its material and how it is finished.",
    },
    {
      ask: "Why is it called a language?",
      say: "Because it carries a thought from one person to another. Lines are its letters, and the standards are its grammar.",
    },
    {
      ask: "What is graphic language, and what is word language?",
      say: "Graphic language is the lines, and they tell the shape. Word language is numbers and notes, and they tell size, place and material.",
    },
    {
      ask: "What does a title block hold?",
      say: "The title, the number of the drawing, the scale, the sign of the projection, the name of the firm, and who drew and checked it.",
    },
    {
      ask: "Where is the title block, and how big?",
      say: "In the lower right corner inside the frame. The Indian standard allows at most 185 by 65 millimetres.",
    },
    {
      ask: "Why is the left margin wider?",
      say: "The sheet is punched or bound there, so nothing of the drawing gets lost in the file.",
    },
    {
      ask: "What is the difference between a detail and an assembly drawing?",
      say: "A detail drawing gives one part with all its sizes. An assembly drawing shows how all parts sit together, with a list of them.",
    },
    {
      ask: "Name some standards for drawing.",
      say: "ISO for the whole world, BIS in India, ANSI in the United States and JIS in Japan.",
    },
    {
      ask: "Why do you still learn it by hand, when there is CAD?",
      say: "The program draws lines, but I have to know which lines a view needs. By hand I learn to see the part in my head.",
    },
    {
      ask: "In which unit are the sizes?",
      say: "In millimetres. The unit isn’t written at each number, only once in a note on the sheet.",
    },
  ],
};
export default lesson;
