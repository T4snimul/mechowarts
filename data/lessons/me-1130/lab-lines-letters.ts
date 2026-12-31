import { line, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  across,
  block,
  centre,
  chainLine,
  cos,
  cut,
  join,
  rod,
  sin,
  strokes,
  tan,
  thick,
  three,
  tidy,
  tip,
  type Point,
  type Solid,
} from "./parts-me1130-lab";

const row = (i: number) => 26 + i * 62;
const zigzag: Point[] = [
  [30, row(6)],
  [140, row(6)],
  [152, row(6) - 16],
  [168, row(6) + 16],
  [180, row(6)],
  [300, row(6)],
];
const lines: Draw = [
  thick(
    [
      [30, row(0)],
      [300, row(0)],
    ],
    { part: "1" },
  ),
  path(`M30 ${row(1)}H300`, { part: "2", dashed: true }),
  chainLine([30, row(2)], [300, row(2)], { part: "3" }),
  across(30, 300, row(3), "", { part: "4" }),
  chainLine([54, row(4)], [276, row(4)], { part: "5" }),
  cutEnd(54, row(4), 1),
  cutEnd(276, row(4), -1),
  path(
    Array.from(
      { length: 11 },
      (_, i) => `M${46 + i * 24} ${row(5) + 18}l36 -36`,
    ).join(""),
    { part: "6" },
  ),
  join(zigzag, { part: "7" }),
  [
    "visible edge",
    "hidden edge",
    "centre line",
    "dimension",
    "cutting plane",
    "hatching",
    "break",
  ].map((name, i) =>
    text(340, row(i), name, { at: "start", part: String(i + 1) }),
  ),
];
/** The thick end of a cutting plane, with the arrow of the view. */
function cutEnd(x: number, y: number, way: 1 | -1): Draw {
  return [
    thick(
      [
        [x - way * 24, y],
        [x + way * 6, y],
      ],
      { part: "5" },
    ),
    line(x - way * 24, y, x - way * 24, y - 26, { part: "5" }),
    tip([x - way * 24, y - 30], 90, { part: "5" }),
  ];
}

/** A foot with a collar on it, drilled through. */
const collar: Solid = [
  block(0, 130, 0, 80, 0, 30),
  rod([65, 40, 30], [0, 0, 1], 30, 35),
  cut(rod([65, 40, -1], [0, 0, 1], 15, 80)),
];
const used = three(collar, [130, 80, 65], {
  x: 110,
  y: 330,
  scale: 1.7,
  gap: 50,
});
const inUse: Draw = [
  used.front.draw,
  used.top.draw,
  centre(used.top.at(65, 40, 0), 64, { part: "axis" }),
  chainLine(used.front.at(65, 0, -5), used.front.at(65, 0, 74), {
    part: "axis",
  }),
  across(110, 331, 392, "130", { from: 330, part: "size" }),
  text(384, 60, "top view", { at: "start", part: "top" }),
  text(384, 250, "front view", { at: "start", part: "front" }),
];

const wrongRight = (x: number, good: boolean): Draw => {
  const part = good ? "good" : "bad";
  // A slot that comes in from below, hidden behind the front face.
  const [l, r, t, b] = [x + 70, x + 170, 150, 270];
  const dash = (points: Point[]) => {
    const [[ax, ay], [bx, by]] = points;
    const long = Math.hypot(bx - ax, by - ay);
    const [u, v] = [(bx - ax) / long, (by - ay) / long];
    // Good ones start and end with a dash, wrong ones with a gap.
    const count = Math.round(long / 24);
    const on = long / (count + 0.6 * (count - 1));
    let d = "";
    for (let i = 0; i < count; i++) {
      const s = i * on * 1.6;
      if (good)
        d += `M${ax + u * s} ${ay + v * s}L${ax + u * (s + on)} ${ay + v * (s + on)}`;
      else if (i < count - 1)
        d += `M${ax + u * (s + on)} ${ay + v * (s + on)}L${ax + u * (s + 1.7 * on)} ${ay + v * (s + 1.7 * on)}`;
    }
    return path(d, { part });
  };
  return [
    (
      [
        [x, 80],
        [x + 240, 80],
        [x + 240, b],
        [x, b],
        [x, 80],
      ] as Point[]
    )
      .slice(1)
      .map((to, i, all) => thick([i ? all[i - 1] : [x, 80], to], { part })),
    dash([
      [l, b],
      [l, t],
    ]),
    dash([
      [l, t],
      [r, t],
    ]),
    dash([
      [r, t],
      [r, b],
    ]),
    text(x + 120, 330, good ? "right" : "wrong", {
      part,
      tone: good ? "action" : "ink",
    }),
  ];
};

/** A visible edge that goes on as a hidden one: here a gap is right. */
const carryOn: Draw = [
  thick(
    [
      [170, 392],
      [330, 392],
    ],
    { part: "carry" },
  ),
  [344, 380, 416, 452, 488].map((x) =>
    line(x, 392, x + 24, 392, { part: "carry" }),
  ),
  text(337, 368, "gap", { part: "carry", tone: "action" }),
];

const guides = (y: number, h: number): Draw =>
  line(30, y, 520, y, { part: "guides", tone: "soft" }).concat(
    line(30, y - h, 520, y - h, { part: "guides", tone: "soft" }),
  );
const letterDraw: Draw = [
  guides(160, 126),
  strokes("RUET", 50, 160, 126, 72, 36, { part: "upright" }),
  guides(370, 126),
  strokes("RUET", 50, 370, 126, 72, 36, { part: "leaning", lean: 75 }),
  line(556, 34, 556, 160, { part: "height", tone: "action" }),
  tip([556, 34], 90, { part: "height", tone: "action" }),
  tip([556, 160], 270, { part: "height", tone: "action" }),
  text(580, 97, "h", { at: "start", part: "height", tone: "action" }),
  text(580, 340, "75°", { at: "start", part: "leaning" }),
  line(530, 370, 640, 370, { part: "leaning" }),
  line(530, 370, 530 + 130 * cos(75), 370 - 130 * sin(75), {
    part: "leaning",
  }),
];

/** An E of two strokes in a field of 7 by 4 squares, 46 wide each. */
const u = 46;
const doubleE: Draw = [
  Array.from({ length: 8 }, (_, i) =>
    line(120, 40 + i * u, 120 + 4 * u, 40 + i * u, {
      tone: "soft",
      part: "field",
    }),
  ),
  Array.from({ length: 5 }, (_, i) =>
    line(120 + i * u, 40, 120 + i * u, 40 + 7 * u, {
      tone: "soft",
      part: "field",
    }),
  ),
  (
    [
      [0, 0],
      [4, 0],
      [4, 1],
      [1, 1],
      [1, 3],
      [3, 3],
      [3, 4],
      [1, 4],
      [1, 6],
      [4, 6],
      [4, 7],
      [0, 7],
      [0, 0],
    ] as Point[]
  )
    .map(([a, b]): Point => [120 + a * u, 40 + b * u])
    .map((to, i, all) =>
      i ? thick([all[i - 1], to], { part: "double" }) : [],
    ),
  text(80, 201, "7", { part: "field" }),
  text(212, 392, "4", { part: "field" }),
  strokes("E", 440, 362, 322, 184, 0, { part: "single" }),
];

const lesson: Lesson = {
  id: "lab-lines-letters",
  course: "ME 1130",
  title: "Lines and letters by hand",
  topics: ["Lettering", "Lines and letters as per BIS conventions"],
  asked:
    "The third experiment of the lab manual, and the first sheets that the 24 series handed in: one on lines, one on single stroke and one on double stroke letters. The report wants each line with its meaning, a sketch and where it is used.",
  recap: "board",
  stages: {
    lines: {
      label:
        "Seven lines with their names. A thick one for visible edges, short dashes for hidden edges, long and short dashes for centre lines, a thin one with two arrow heads for dimensions, a chain line with thick ends and arrows for the cutting plane, slanted thin lines for hatching, and a thin line with a zigzag for a break.",
      draw: lines,
    },
    use: {
      label:
        "Two views of a foot with a round collar and a hole. From above you see the outline and two circles with centre lines. From the front you see the outline, the hole as two dashed lines, the axis as a chain line, and the size 130 below.",
      draw: inUse,
    },
    dashes: {
      label:
        "A block with a hidden slot, twice. On the left the dashes touch the outline and meet in the corners. On the right there are gaps at the outline and in the corners, which is wrong. Below, a thick edge carries on as dashes after a small gap.",
      draw: [wrongRight(50, true), wrongRight(390, false), carryOn],
    },
    letters: {
      label:
        "The letters RUET in single strokes between two guide lines, once upright and once leaning at 75 degrees. The height h is marked.",
      draw: letterDraw,
    },
    double: {
      label:
        "Left, the letter E made of double strokes in a field of seven squares by four. Each stem is one square thick. Right, the same letter of single strokes.",
      draw: doubleE,
    },
    sizes: {
      head: ["Height h", "For"],
      rows: [
        ["10 mm", "drawing number, letters at a cut"],
        ["7 mm", "title of the drawing"],
        ["3.5 mm", "sizes, notes, sub-titles"],
      ],
    },
    board: {
      points: [
        "Thick: what you see. Thin: nearly all the rest",
        "Dashes touch the edge and meet in corners",
        "Letters: capitals, between guide lines",
        "h is the height of a capital letter",
        "Type A: line $h/14$. Type B: line $h/10$",
        "Leaning letters: 75° to the horizontal",
      ],
    },
  },
  scenes: [
    {
      id: "lines",
      title: "Seven lines",
      lines: [
        {
          say: "Every line on a sheet has one meaning. The thick one is an edge that you see.",
          cue: "lines:1",
        },
        {
          say: "Short dashes are an edge behind something. Long and short in turn mark the middle of something round.",
          cue: "lines:2,3",
        },
        {
          say: "The next ones are helpers. One carries a size, and one shows where we cut the part in our mind.",
          cue: "lines:4,5",
        },
        {
          say: "Thin slanted lines fill the cut face. And a zigzag says that a long piece was left out.",
          cue: "lines:6,7",
        },
        {
          say: "Here they are at work. The hole is a full circle from above, but only dashes from the front.",
          cue: "use:front,top,hidden,axis",
        },
      ],
      stop: {
        question:
          "In the front view, a hole that goes down through the part shows two dashed lines. What runs between them?",
        choices: [
          "A thick line",
          "A chain line, for its axis",
          "Hatching",
          "Nothing at all",
        ],
        answer: 1,
        because:
          "Everything round gets its centre line in both views: a cross from above, and one line from the side.",
      },
    },
    {
      id: "dashes",
      title: "Dashes that say the right thing",
      lines: [
        {
          say: "Hidden lines are where most sheets lose marks. Begin and end them with a dash that touches the edge.",
          cue: "dashes:good",
        },
        {
          say: "In a corner, two dashes meet. A gap there leaves the reader guessing where the edge ends.",
          cue: "dashes:good,bad",
        },
        {
          say: "There is one exception. When the dashes carry on from a thick edge, leave a small gap first.",
          cue: "dashes:carry",
        },
      ],
    },
    {
      id: "letters",
      title: "Letters from single strokes",
      lines: [
        {
          say: "Now the letters. They have to be easy to read, all alike, and quick to draw. So no ornaments.",
          cue: "letters:upright",
        },
        {
          say: "First draw two thin guide lines. Their distance is the height of the capital letters.",
          cue: "letters:guides,height",
        },
        {
          say: "Single stroke means that each stem is as thick as one stroke of the pencil. You may lift it between strokes.",
          cue: "letters:upright",
        },
        {
          say: "They can also lean to the right, at seventy five degrees. Never mix both on one sheet.",
          text: "They can also lean to the right, at 75°. Never mix both on one sheet.",
          cue: "letters:leaning",
        },
      ],
      stop: {
        question: "What does single stroke lettering mean?",
        choices: [
          "You write the letter without lifting the pencil",
          "Each letter has only one line",
          "The letters are written in one word",
          "Each stem is as thick as one stroke",
        ],
        answer: 3,
        because:
          "It is about the thickness. An E needs four strokes, and you lift the pencil between them.",
      },
    },
    {
      id: "double",
      title: "Double strokes, and how big",
      lines: [
        {
          say: "For big titles, each stem gets two lines with an even gap. That is double stroke.",
          cue: "double:double",
        },
        {
          say: "Draw a field of small squares first. Here the letter is seven high and four wide, and each stem is one square.",
          cue: "double:field,double",
        },
        {
          say: "On a real sheet, letters come in fixed heights. Titles are big, sizes and notes are small.",
          cue: "sizes:3",
        },
        {
          say: "The thickness follows from the height. In type B, the line is a tenth of it.",
          cue: "sizes:3",
          formula:
            "\\text{type A: } \\tfrac{h}{14} \\quad \\text{type B: } \\tfrac{h}{10}",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Draw each line, name it, and say where you use it.",
          cue: "board:2",
        },
        {
          say: "Explain single and double stroke, and why you need guide lines.",
          cue: "board:4",
        },
        {
          say: "And know what the height of a letter decides.",
          cue: "board:6",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [high, wide, h] = rand.of([
      [7, 4, 42],
      [7, 5, 28],
      [8, 5, 48],
      [5, 3, 30],
    ] as const);
    const [size, type] = rand.of([
      [14, "A"],
      [7, "A"],
      [10, "B"],
      [5, "B"],
    ] as const);
    const part = type === "A" ? 14 : 10;
    const lean = rand.of([20, 40, 50]);
    const over = tidy(lean / tan(75), 1);
    return [
      number(
        `You write capitals ${h} mm high with a ratio of height to width of ${high}:${wide}. How wide is a letter?`,
        (h * wide) / high,
        "mm",
        `$${h} \\times ${wide}/${high} = ${(h * wide) / high}$ mm.`,
        1,
      ),
      number(
        `Letters of type ${type} are ${size} mm high. How thick are their lines?`,
        size / part,
        "mm",
        `Type ${type} divides the height by ${part}: $${size}/${part} = ${size / part}$ mm.`,
        2,
      ),
      sort(
        rand,
        "Thick or thin?",
        {
          Thick: ["The outline of a part", "The ends of a cutting plane"],
          Thin: ["Hatching", "A dimension line", "A centre line"],
        },
        "Only what the eye should find first is thick. All helpers are thin.",
      ),
      choice(
        rand,
        "A long shaft doesn't fit on the sheet, and its middle is all the same. What do you draw?",
        [
          "Both ends, with break lines between them",
          "The whole shaft, but thinner",
          "Only its left half",
          "The middle with dashed lines",
        ],
        "The break says that a piece was left out. The dimension still gives the full length.",
      ),
      order(
        rand,
        "Put the work on a line of letters in order.",
        [
          "Choose the height of the letters",
          "Draw two thin guide lines",
          "Mark the width of each letter",
          "Write the letters with a softer pencil",
        ],
        "The height decides where the guide lines go and how wide the letters are.",
      ),
      number(
        `A leaning letter is ${lean} mm high and stands at 75°. How far to the right of its foot is its top? Use $\\tan 75° = 3.73$ and give one decimal.`,
        over,
        "mm",
        `$${lean}/\\tan 75° = ${lean}/3.73 = ${over.toFixed(1)}$ mm.`,
        3,
      ),
      choice(
        rand,
        "A thick edge and a hidden edge lie on the same place in a view. Which one do you draw?",
        [
          "Only the thick one",
          "Only the dashes",
          "Both, a little apart",
          "A chain line instead",
        ],
        "What you see comes first, then hidden edges, then centre lines.",
      ),
    ];
  },
  viva: [
    {
      ask: "Which lines did you draw, and what do they mean?",
      say: "Thick for visible edges, dashes for hidden ones, chain lines for axes, and thin lines for sizes, leaders and hatching.",
    },
    {
      ask: "What is a cutting plane line?",
      say: "A chain line with thick ends. It shows where the part is cut in the mind, and its arrows show from where you look at the cut.",
    },
    {
      ask: "What is a phantom line?",
      say: "A thin line of one long and two short dashes. It shows another position of a moving part, or a part next to it.",
    },
    {
      ask: "What is the difference between a long and a short break line?",
      say: "The long one is thin and straight with zigzags. The short one is a thick wavy line, drawn by hand.",
    },
    {
      ask: "Which line wins when two lie on each other?",
      say: "The visible one, then the hidden one, then the centre line.",
    },
    {
      ask: "How does a hidden line start?",
      say: "With a dash that touches the edge. Only when it carries on from a thick line do I leave a gap.",
    },
    {
      ask: "What is Gothic lettering?",
      say: "Letters with the same thickness everywhere, in single or double strokes. Roman letters have thick and thin stems.",
    },
    {
      ask: "Single stroke or double stroke: what is the difference?",
      say: "In a single stroke, the stem is as thick as the pencil line. In a double stroke, two lines with an even gap make the stem.",
    },
    {
      ask: "Why guide lines?",
      say: "They keep all letters equally high. I draw them very thin with a hard pencil.",
    },
    {
      ask: "At which angle do inclined letters stand?",
      say: "At seventy five degrees to the horizontal, leaning to the right.",
    },
    {
      ask: "What do type A and type B mean?",
      say: "In type A the line is a fourteenth of the height, in type B a tenth. So B is a bit thicker.",
    },
  ],
};
export default lesson;
