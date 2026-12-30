import { arrow, box, circle, line, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { arc, tidy } from "../me-2155/parts-statics";
import { cross, open, tooth } from "./parts-lab-me";

const teeth = Array.from({ length: 12 }, (_, i) => 90 - i * 30);

const lesson: Lesson = {
  id: "cad-autocad-commands",
  course: "ME 2130",
  title: "AutoCAD commands, and a gear drawn with them",
  topics: ["Practice of various commands in AutoCAD"],
  asked:
    "A topic of the syllabus. The slides of the course build a spur gear and a floor plan with these commands, and you type their short names all the time.",
  recap: "board",
  stages: {
    draw: {
      head: ["Draw", "Short", "What for"],
      rows: [
        ["`LINE`", "`L`", "single lines"],
        ["`PLINE`", "`PL`", "lines as one object"],
        ["`CIRCLE`", "`C`", "centre and radius"],
        ["`ARC`", "`A`", "a part of a circle"],
        ["`RECTANG`", "`REC`", "two corners"],
        ["`HATCH`", "`H`", "fills an area"],
      ],
    },
    modify: {
      head: ["Modify", "Short", "What it does"],
      rows: [
        ["`OFFSET`", "`O`", "copy at a distance"],
        ["`TRIM`", "`TR`", "cuts at an edge"],
        ["`EXTEND`", "`EX`", "grows to an edge"],
        ["`MIRROR`", "`MI`", "the other half"],
        ["`ARRAY`", "`AR`", "many copies in order"],
        ["`EXPLODE`", "`X`", "splits an object"],
      ],
    },
    corners: {
      label:
        "Three corners. The first is sharp. The second is rounded by an arc with the radius r. The third is cut off by a straight line, with a on both sides.",
      draw: [
        open(
          [
            [30, 300],
            [30, 110],
            [180, 110],
          ],
          { part: "sharp" },
        ),
        text(105, 350, "sharp", { part: "sharp" }),
        path("M260 300V170A60 60 0 0 1 320 110H410", { part: "fillet" }),
        path("M260 170V110H320", { part: "fillet", dashed: true }),
        line(320, 170, 278, 128, { part: "fillet", tone: "action" }),
        text(332, 188, "r", { part: "fillet", tone: "action" }),
        text(335, 350, "fillet", { part: "fillet" }),
        path("M490 300V170L550 110H640", { part: "chamfer" }),
        path("M490 170V110H550", { part: "chamfer", dashed: true }),
        text(520, 86, "a", { part: "chamfer", tone: "action" }),
        text(470, 140, "a", {
          part: "chamfer",
          tone: "action",
          at: "end",
        }),
        text(565, 350, "chamfer", { part: "chamfer" }),
      ],
    },
    select: {
      label:
        "Two ways to select. Left, a window pulled from left to right with a full outline. It takes only the square that lies fully inside. Right, a crossing pulled from right to left with a dashed outline. It also takes the circle that it only touches.",
      draw: [
        box(30, 70, 220, 200, [], { part: "window" }),
        box(60, 150, 60, 60, [], { part: "window", tone: "action" }),
        circle(250, 180, 50, [], { part: "window" }),
        arrow(50, 104, 160, 104, { part: "window" }),
        text(165, 320, "window", { part: "window" }),
        box(380, 70, 220, 200, [], { part: "crossing", dashed: true }),
        box(410, 150, 60, 60, [], { part: "crossing", tone: "action" }),
        circle(600, 180, 50, [], { part: "crossing", tone: "action" }),
        arrow(580, 104, 470, 104, { part: "crossing" }),
        text(515, 320, "crossing", { part: "crossing" }),
      ],
    },
    gear: {
      label:
        "A gear with twelve teeth. One tooth at the top is teal, the others are copies around the centre. In the middle is a round hole with a slot for a key.",
      draw: [
        teeth.map((angle, i) => [
          tooth(
            340,
            205,
            [130, 172],
            angle,
            12,
            i ? { part: "copies" } : { part: "tooth", tone: "action" },
          ),
          arc(340, 205, 130, angle - 8.1, angle - 21.9, { part: "circle" }),
          arc(340, 205, 130, angle + 8.1, angle - 8.1, {
            part: "circle",
            dashed: true,
          }),
        ]),
        path("M329 166.5V150H351V166.5A40 40 0 1 1 329 166.5", {
          part: "hole",
        }),
        cross(340, 205, 62, { part: "middle" }),
        text(80, 205, "12 ×", { part: "copies" }),
        text(80, 245, "30°", { part: "copies" }),
      ],
    },
    board: {
      points: [
        "`L` `C` `REC` draw, `TR` `O` `MI` modify",
        "Window: only what is fully inside",
        "Crossing: also what it touches",
        "`F` rounds a corner, `CHA` cuts it off",
        "Array: $360°$ over the number of copies",
      ],
    },
  },
  scenes: [
    {
      id: "draw",
      title: "Short names save time",
      lines: [
        {
          say: "Every command has a full name and a short one. You type it, press enter, and read what the command line asks.",
          cue: "draw:1",
        },
        {
          say: "Press enter once more, and the last command starts again.",
          cue: "draw:1",
        },
        {
          say: "A polyline is drawn like a line, but all its parts stay one object. That helps you later, when you offset or extrude it.",
          cue: "draw:2",
        },
        {
          say: "Circle, arc, rectangle and hatch: with these, you draw most of a machine part.",
          cue: "draw:6",
        },
      ],
      stop: {
        question: "What do you type for a circle, and what for a copy?",
        choices: [
          "`C` and `CO`",
          "`CI` and `C`",
          "`CR` and `C`",
          "`CO` and `C`",
        ],
        answer: 0,
        because:
          "The circle has the single letter, because it is needed so often. `CO` copies.",
      },
    },
    {
      id: "modify",
      title: "Change what is there",
      lines: [
        {
          say: "Good drawings are mostly made by changing things, and only a little by drawing them.",
          cue: "modify:1",
        },
        {
          say: "Offset makes a parallel copy, such as the inner side of a wall. Trim then cuts off what sticks out.",
          cue: "modify:2",
        },
        {
          say: "Is a part the same on both sides? Draw one half, and mirror it.",
          cue: "modify:4",
        },
        {
          say: "A fillet rounds a corner with a radius. A chamfer cuts it off straight.",
          cue: "corners:fillet,chamfer",
        },
        {
          say: "A fillet with radius zero makes a sharp corner again. That is a quick way to join two lines.",
          cue: "corners:sharp",
        },
      ],
    },
    {
      id: "select",
      title: "Left or right makes a difference",
      lines: [
        {
          say: "Pull a box from left to right, and you get a window. It selects only what lies fully inside.",
          cue: "select:window",
        },
        {
          say: "Pull it from right to left, and you get a crossing. It also takes everything that it touches.",
          cue: "select:crossing",
        },
      ],
      stop: {
        question:
          "You want to erase many short lines, but keep a long line that runs out of your box. How do you pull the box?",
        choices: [
          "From left to right",
          "From right to left",
          "From top to bottom only",
          "The way doesn't matter",
        ],
        answer: 0,
        because:
          "A window takes only what is fully inside. The long line leaves the box, so it stays.",
      },
    },
    {
      id: "gear",
      title: "Draw a gear in five steps",
      lines: [
        {
          say: "Start with circles around one centre, and the hole with its slot for the key.",
          cue: "gear:circle,hole,middle",
        },
        {
          say: "Draw one tooth at the top. Make one side of it, and mirror it for the other.",
          cue: "gear:tooth",
        },
        {
          say: "Now array it around the centre. Twelve teeth on a full circle stand thirty degrees apart.",
          text: "Now array it around the centre. 12 teeth on a full circle stand 30° apart.",
          cue: "gear:copies,tooth",
          formula: "\\dfrac{360°}{12} = 30°",
        },
        {
          say: "Last, trim the circle under each tooth, so that one clean outline is left.",
          cue: "gear:circle,copies,tooth",
          formula: "",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "They may name a task. Then you say the command and its short name.",
          cue: "board:1",
        },
        {
          say: "Know window and crossing, and the difference between fillet and chamfer.",
          cue: "board:4",
        },
        {
          say: "And explain how you would draw a gear without drawing each tooth.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const count = rand.of([8, 15, 18, 24]);
    const [holes, fill] = rand.of([
      [5, 120],
      [4, 90],
      [7, 180],
    ] as const);
    const [w, h, off] = rand.of([
      [200, 120, 15],
      [160, 90, 8],
      [300, 180, 12],
    ] as const);
    return [
      number(
        `You want ${count} equal teeth on a full circle. How many degrees are there from one tooth to the next?`,
        360 / count,
        "°",
        `$360°/${count} = ${360 / count}°$.`,
      ),
      number(
        `${holes} holes should fill an angle of ${fill}°, with the first hole at its start and the last one at its end. How many degrees are there between two holes?`,
        fill / (holes - 1),
        "°",
        `${holes} holes have ${holes - 1} gaps between them: $${fill}°/${holes - 1} = ${tidy(fill / (holes - 1), 1)}°$. Only on a full circle there are as many gaps as holes.`,
        1,
      ),
      number(
        `A rectangle of ${w} by ${h} mm is one polyline. You offset it by ${off} mm to the inside. How wide is the new rectangle?`,
        w - 2 * off,
        "mm",
        `It moves in on both sides: $${w} - 2 \\times ${off} = ${w - 2 * off}$ mm. The height becomes ${h - 2 * off} mm.`,
        0.5,
      ),
      sort(
        rand,
        "What do these short names do?",
        {
          "Draw something new": ["`L`", "`REC`", "`PL`"],
          "Change what is there": ["`TR`", "`MI`", "`F`"],
        },
        "`L`, `REC` and `PL` draw lines, rectangles and polylines. `TR` trims, `MI` mirrors and `F` rounds a corner.",
      ),
      choice(
        rand,
        "Two lines should meet in a sharp corner, but both are a bit too short. What is the quickest way?",
        [
          "`FILLET` with a radius of 0",
          "`OFFSET` with a distance of 0",
          "`CHAMFER` with a distance of 10",
          "`EXPLODE` both lines",
        ],
        "A fillet makes both lines meet, and joins them with an arc. With radius 0 there is no arc.",
      ),
      choice(
        rand,
        "You drew an outline with `LINE`, and want to offset all of it at once. What do you do first?",
        [
          "Join the lines into one polyline",
          "Explode the outline",
          "Trim the outline",
          "Scale the outline by two",
        ],
        "Offset works on one object at a time. `JOIN` or `PEDIT` makes one polyline of the lines.",
      ),
      order(
        rand,
        "Put the steps for a gear in order.",
        [
          "Draw the circles around one centre",
          "Draw one side of a tooth at the top",
          "Mirror it to get the whole tooth",
          "Array the tooth around the centre",
          "Trim the circle under the teeth",
        ],
        "You only draw what is new. Copies come from mirror and array, and trim cleans up at the end.",
      ),
    ];
  },
  viva: [
    {
      ask: "What is the difference between a line and a polyline?",
      say: "Each piece of a line is an object of its own. A polyline is one object with many pieces, and it can have a width and arcs.",
    },
    {
      ask: "What does offset do?",
      say: "It makes a parallel copy at a given distance. A circle becomes a bigger or a smaller circle with the same centre.",
    },
    {
      ask: "What is the difference between trim and extend?",
      say: "Trim cuts a line off at an edge. Extend makes it longer, until it reaches the edge.",
    },
    {
      ask: "What is the difference between fillet and chamfer?",
      say: "A fillet rounds a corner with an arc. A chamfer cuts it off with a straight line.",
    },
    {
      ask: "What is a window, and what is a crossing?",
      say: "A window goes from left to right and takes only what is fully inside. A crossing goes from right to left and also takes what it touches.",
    },
    {
      ask: "Which kinds of array are there?",
      say: "Rectangular in rows and columns, polar around a centre, and along a path.",
    },
    {
      ask: "What does explode do?",
      say: "It splits an object into its pieces, such as a polyline into lines or a block into its parts.",
    },
    {
      ask: "How do you make a solid out of a flat outline?",
      say: "Join it into one closed polyline, and use extrude. Press pull does it with any closed area.",
    },
    {
      ask: "How do you make a hole in a solid?",
      say: "Extrude a circle to a cylinder, and take it away from the solid with subtract.",
    },
    {
      ask: "How do you undo a mistake?",
      say: "With U, or control and Z. Escape only stops the command that is running.",
    },
    {
      ask: "Your drawing is nowhere on the screen. What do you do?",
      say: "I type Z for zoom, and then E for extents. It shows everything that is in the drawing.",
    },
  ],
};
export default lesson;
