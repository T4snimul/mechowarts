import { arrow, line, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  axis,
  cross,
  cut,
  edge,
  isoAt,
  isoBlock,
  isoCircle,
  phantom,
  plate,
  ring,
} from "./parts-lab-me";

const put = isoAt(510, 140, 1.1);

const lesson: Lesson = {
  id: "cad-line-types",
  course: "ME 2130",
  title: "The lines of a drawing and what they mean",
  topics: [
    "Types of lines and usage",
    "Understanding and drawing simple 2D objects.",
  ],
  asked:
    "The first topic of the syllabus. No sheet of the earlier series is only about it, but every drawing you hand in is judged by these lines.",
  recap: "board",
  stages: {
    lines: {
      label:
        "Six kinds of lines with their names. A thick line for a visible edge. Short dashes for a hidden edge. Long and short dashes for a centre line. A thin line with arrows for a dimension. Thin slanted lines for a cut. A long dash and two short ones for another position.",
      draw: [
        edge(
          [
            [20, 40],
            [300, 40],
          ],
          { part: "visible" },
        ),
        text(340, 40, "visible edge", { part: "visible", at: "start" }),
        line(20, 106, 300, 106, { part: "hidden", dashed: true }),
        text(340, 106, "hidden edge", { part: "hidden", at: "start" }),
        axis(20, 172, 300, 172, { part: "centre" }),
        text(340, 172, "centre line", { part: "centre", at: "start" }),
        arrow(160, 238, 20, 238, { part: "size" }),
        arrow(160, 238, 300, 238, { part: "size" }),
        line(20, 224, 20, 252, { part: "size" }),
        line(300, 224, 300, 252, { part: "size" }),
        text(340, 238, "dimension", { part: "size", at: "start" }),
        cut(20, 286, 280, 36, { part: "cut" }),
        text(340, 304, "cut surface", { part: "cut", at: "start" }),
        phantom(20, 372, 300, 372, { part: "phantom" }),
        text(340, 372, "other position", { part: "phantom", at: "start" }),
      ],
    },
    views: {
      label:
        "A block with a hole from top to bottom. Its top view shows a rectangle with a circle and two centre lines. The front view below it shows a rectangle, with two dashed lines for the hole and a centre line between them. At the right is the block in space.",
      draw: [
        plate(90, 40, 260, 120, { part: "outline top" }),
        ring(220, 100, 34, { part: "circle top" }),
        cross(220, 100, 52, { part: "middle top" }),
        plate(90, 230, 260, 100, { part: "outline front" }),
        line(186, 234, 186, 326, { part: "inside front", dashed: true }),
        line(254, 234, 254, 326, { part: "inside front", dashed: true }),
        axis(220, 212, 220, 348, { part: "middle front" }),
        text(66, 100, "top", { part: "top", at: "end" }),
        text(220, 384, "front", { part: "front" }),
        isoBlock(put, [0, 0, 0], [130, 60, 50], { part: "block" }),
        isoCircle(put, [65, 30, 50], 17, { part: "block hole" }),
      ],
    },
    overlap: {
      head: ["On the same place", "You draw"],
      rows: [
        ["visible edge, hidden edge", "the visible edge"],
        ["visible edge, centre line", "the visible edge"],
        ["hidden edge, centre line", "the hidden edge"],
      ],
    },
    layers: {
      head: ["Layer", "Line type", "Weight"],
      rows: [
        ["Edges", "`CONTINUOUS`", "0.50 mm"],
        ["Hidden", "`HIDDEN`", "0.25 mm"],
        ["Centre", "`CENTER`", "0.25 mm"],
        ["Dimensions", "`CONTINUOUS`", "0.25 mm"],
      ],
    },
    board: {
      points: [
        "Thick: edges you see. Thin: the rest",
        "Dashes for edges behind the surface",
        "Long and short dashes for axes",
        "Visible beats hidden, hidden beats centre",
        "One layer for each kind of line",
      ],
    },
  },
  scenes: [
    {
      id: "lines",
      title: "Six lines, six meanings",
      lines: [
        {
          say: "A drawing speaks with its lines. The way a line looks tells the workshop what it means.",
          cue: "lines:visible,hidden,centre",
        },
        {
          say: "An edge that you can see gets a thick line. All the other lines are thin, about half as wide.",
          cue: "lines:visible",
        },
        {
          say: "Short dashes show an edge that is hidden behind a surface, like a hole inside a block.",
          cue: "lines:hidden",
        },
        {
          say: "Long and short dashes in turn mark a centre line. Every hole, shaft and round part needs one.",
          cue: "lines:centre",
        },
        {
          say: "A thin line with arrows carries a size. Thin slanted lines fill a surface that was cut open.",
          cue: "lines:size,cut",
        },
        {
          say: "One long dash and two short ones show where a moving part can also be.",
          cue: "lines:phantom",
        },
      ],
      stop: {
        question: "Which line shows the axis of a shaft?",
        choices: [
          "A thick line",
          "Short dashes",
          "Long and short dashes",
          "A thin line with arrows",
        ],
        answer: 2,
        because:
          "An axis is no edge at all. Long and short dashes say: here is the middle of something round.",
      },
    },
    {
      id: "views",
      title: "One block, two views",
      lines: [
        {
          say: "Take a block with a hole from top to bottom. We want to draw it flat.",
          cue: "views:block,hole",
        },
        {
          say: "From above you see the outline and the circle, so both are thick. Two centre lines cross in the circle.",
          cue: "views:top",
        },
        {
          say: "From the front, the hole is inside. You can't see it, so its two sides become dashed lines.",
          cue: "views:front",
        },
        {
          say: "Both views stand exactly below each other. The dashed lines are as far apart as the circle is wide.",
          cue: "views:circle,inside,middle",
        },
      ],
    },
    {
      id: "overlap",
      title: "When two lines fall together",
      lines: [
        {
          say: "Sometimes two lines lie on the same place. You can only draw one of them, and the more important one wins.",
          cue: "overlap:1",
        },
        {
          say: "The visible edge always wins. A hidden edge wins against a centre line.",
          cue: "overlap:3",
        },
      ],
      stop: {
        question:
          "The bottom edge of a slot is hidden, and a visible edge lies exactly in front of it. What do you draw?",
        choices: [
          "Only the thick line",
          "Only the dashed line",
          "Both, a little apart",
          "A centre line",
        ],
        answer: 0,
        because:
          "What you see comes first. The hidden edge then shows up in another view.",
      },
    },
    {
      id: "layers",
      title: "How AutoCAD does it",
      lines: [
        {
          say: "In AutoCAD you don't set each line by hand. You make layers, like clear sheets on top of each other.",
          cue: "layers:1",
        },
        {
          say: "Each layer has a name, a colour, a line type and a weight. What you draw on it looks like the layer.",
          cue: "layers:4",
        },
        {
          say: "Type L A to open the list of layers. A dashed line type has to be loaded first.",
          text: "Type `LA` to open the list of layers. A dashed line type has to be loaded first.",
          cue: "layers:2",
        },
        {
          say: "Do your dashes look like one full line? Then their scale doesn't fit the drawing. Change it with L T scale.",
          text: "Do your dashes look like one full line? Then their scale doesn't fit the drawing. Change it with `LTSCALE`.",
          cue: "layers:3",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Name each line on your own sheet, and say why it looks like that.",
          cue: "board:3",
        },
        {
          say: "Know which line wins when two fall together.",
          cue: "board:4",
        },
        {
          say: "And say why you use layers: you can change, hide or lock all lines of one kind at once.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const thick = rand.of([0.5, 0.7, 1]);
    const [dash, gap, scale] = rand.of([
      [6, 3, 4],
      [8, 4, 5],
      [6, 2, 10],
    ] as const);
    const wide = rand.of([18, 24, 32]);
    return [
      sort(
        rand,
        "Which line does each of these get?",
        {
          "Thick line": ["The outline of a plate", "A hole seen from above"],
          Dashes: ["A hole seen from the side", "A slot on the back of a part"],
          "Long and short dashes": [
            "The axis of a shaft",
            "The middle of a hole",
          ],
        },
        "Seen edges are thick. Edges behind a surface are dashed. Axes and middles get long and short dashes.",
      ),
      choice(
        rand,
        "In the front view, a hidden edge lies exactly on a centre line. What do you draw?",
        [
          "The hidden edge",
          "The centre line",
          "Both, one over the other",
          "A thick line",
        ],
        "An edge says more about the shape than an axis does. So the dashes of the hidden edge win.",
      ),
      number(
        `The visible edges of a drawing are ${thick} mm wide. How wide are its thin lines, if they are half as wide?`,
        thick / 2,
        "mm",
        `$${thick}/2 = ${thick / 2}$ mm. The difference has to be clear on the paper.`,
      ),
      number(
        `A line type has dashes of ${dash} units and gaps of ${gap} units. You set \`LTSCALE\` to ${scale}. How long are one dash and one gap together now?`,
        (dash + gap) * scale,
        "units",
        `The scale stretches both: $(${dash} + ${gap}) \\times ${scale} = ${(dash + gap) * scale}$ units.`,
      ),
      number(
        `In the top view, a hole that goes straight down is ${wide} mm wide. How far apart are its two dashed lines in the front view?`,
        wide,
        "mm",
        "Both views show the same hole, so they show the same width.",
      ),
      choice(
        rand,
        "You draw a long line on the layer for hidden edges, and on the screen it looks like one full line. What is the most likely reason?",
        [
          "The scale of the line type doesn't fit the size of the drawing",
          "Hidden lines are only dashed on paper",
          "The layer has the wrong colour",
          "A line has to be short to be dashed",
        ],
        "The dashes are far too small or far too big to be seen. `LTSCALE` changes them all at once.",
      ),
      order(
        rand,
        "Put the steps for a layer with hidden edges in order.",
        [
          "Open the list of layers with `LA`",
          "Make a new layer and name it",
          "Load the line type `HIDDEN` and give it to the layer",
          "Make this layer the current one",
          "Draw the hidden edges",
        ],
        "New objects land on the current layer and take over its line type.",
      ),
    ];
  },
  viva: [
    {
      ask: "Why do we use different lines in one drawing?",
      say: "Each line has a fixed meaning. So everybody who reads the drawing sees what is an edge, what is hidden and what is only an axis.",
    },
    {
      ask: "How do you show an edge that you can't see?",
      say: "With a thin line of short dashes of equal length.",
    },
    {
      ask: "Where do you need centre lines?",
      say: "At every circle, hole and shaft, and in the middle of parts that are the same on both sides.",
    },
    {
      ask: "Which lines are thick?",
      say: "The visible edges and outlines. Hidden lines, centre lines, dimensions and hatching are thin, about half as wide.",
    },
    {
      ask: "What is hatching for?",
      say: "Thin slanted lines show a surface that was cut open in a section view. They usually stand at forty five degrees.",
    },
    {
      ask: "A visible and a hidden edge fall together. What do you draw?",
      say: "The visible edge. After it comes the hidden edge, and then the centre line.",
    },
    {
      ask: "What is a layer in AutoCAD?",
      say: "A named group for objects of one kind. It gives them a colour, a line type and a line weight, and you can hide or lock it.",
    },
    {
      ask: "What is the difference between freezing and locking a layer?",
      say: "A frozen layer is not shown and not calculated. A locked layer is still shown, but nobody can change it by accident.",
    },
    {
      ask: "Your dashed line looks continuous. What do you do?",
      say: "I change the scale of the line types with L T scale, until the dashes fit the size of the drawing.",
    },
    {
      ask: "What does a phantom line show?",
      say: "Another position of a moving part, or a neighbour that doesn't belong to the part. It has one long and two short dashes in turn.",
    },
  ],
};
export default lesson;
