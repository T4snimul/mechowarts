import { circle, dot, line, text, type Draw } from "@/lib/lessons/draw";
import { number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  arc,
  cos,
  joinCircles,
  sin,
  tan,
  thick,
  thin,
  tidy,
  toward,
  type Point,
} from "./parts-me1130-lab";

const degrees = (radians: number) => (radians * 180) / Math.PI;
/** The way from one point to another, in degrees as on paper. */
const way = (a: Point, b: Point) =>
  degrees(Math.atan2(a[1] - b[1], b[0] - a[0]));

// An angle of 64 degrees, cut in half.
const V: Point = [90, 350];
const [A, B] = [toward(V, 0, 180), toward(V, 64, 180)];
const cross = toward(
  V,
  32,
  180 * cos(32) + Math.sqrt(150 ** 2 - (180 * sin(32)) ** 2),
);
const half: Draw = [
  thick([V, toward(V, 0, 440)], { part: "arms" }),
  thick([V, toward(V, 64, 380)], { part: "arms" }),
  arc(V, 180, -6, 70, { part: "one" }),
  dot(...A, { part: "one" }),
  dot(...B, { part: "one" }),
  arc(A, 150, way(A, cross) - 14, way(A, cross) + 14, { part: "two" }),
  arc(B, 150, way(B, cross) - 14, way(B, cross) + 14, { part: "two" }),
  line(...V, ...toward(V, 32, 440), { part: "line", tone: "action" }),
  text(A[0] + 24, 384, "A", { part: "one" }),
  text(B[0] + 32, B[1] - 14, "B", { part: "one" }),
  text(cross[0] + 44, cross[1] - 6, "C", { part: "two" }),
];

// A line in five equal parts.
const start: Point = [70, 90];
const end: Point = [590, 90];
const marks = [1, 2, 3, 4, 5].map((i) => toward(start, -28, i * 98));
const last = marks[4];
const divide: Draw = [
  thick([start, end], { part: "whole" }),
  text(44, 78, "A", { part: "whole" }),
  text(616, 78, "B", { part: "whole" }),
  thin([start, toward(start, -28, 530)], { part: "helper" }),
  marks.map((p) =>
    thin([toward(p, 62, 11), toward(p, 242, 11)], { part: "steps" }),
  ),
  text(last[0] + 4, last[1] + 44, "5 equal steps", {
    part: "steps",
    at: "end",
  }),
  thin([last, end], { part: "close", tone: "action" }),
  marks.slice(0, 4).map(([x, y], i) => {
    const to: Point = [start[0] + ((i + 1) * (end[0] - start[0])) / 5, 90];
    return [
      thin([[x, y], to], { part: "parallel", tone: "action" }),
      dot(...to, { part: "parallel", tone: "action" }),
    ];
  }),
];

// Six steps around a circle.
const O: Point = [240, 206];
const corners = [0, 60, 120, 180, 240, 300].map((angle) =>
  toward(O, angle, 160),
);
const hexagon: Draw = [
  circle(...O, 160, [], { part: "circle" }),
  dot(...O, { part: "circle" }),
  line(...O, ...corners[0], { part: "circle" }),
  text(320, 181, "R", { part: "circle" }),
  corners.map((p, i) =>
    arc(p, 160, 120 + i * 60 - 9, 120 + i * 60 + 9, { part: "steps" }),
  ),
  corners.map((p, i) =>
    thick([p, corners[(i + 1) % 6]], { part: "sides", tone: "action" }),
  ),
  text(560, 180, "side = R", { part: "sides", tone: "action" }),
  text(560, 230, "6 × 60°", { part: "steps" }),
];

// A corner of 70 degrees, rounded with a radius of 120.
const K: Point = [110, 366];
const R = 120;
const along = R / tan(35);
const C = toward(K, 35, R / sin(35));
const [T1, T2] = [toward(K, 0, along), toward(K, 70, along)];
const corner: Draw = [
  thin([K, T1], { part: "lines" }),
  thin([K, T2], { part: "lines" }),
  thick([T1, [600, 366]], { part: "lines" }),
  thick([T2, toward(K, 70, 370)], { part: "lines" }),
  line(...toward(C, 180, 150), ...toward(C, 0, 260), {
    part: "parallels",
    dashed: true,
  }),
  line(...toward(C, 250, 156), ...toward(C, 70, 200), {
    part: "parallels",
    dashed: true,
  }),
  dot(...C, { part: "centre" }),
  text(C[0] + 30, C[1] - 28, "C", { part: "centre" }),
  line(...C, ...T1, { part: "touch" }),
  line(...C, ...T2, { part: "touch" }),
  text(C[0] + 24, C[1] + 66, "R", { part: "touch parallels" }),
  text(T1[0] + 8, 398, "T_1", { part: "touch" }),
  text(T2[0] - 38, T2[1] - 12, "T_2", { part: "touch" }),
  thick(
    Array.from({ length: 25 }, (_, i) => toward(C, 160 + (110 * i) / 24, R)),
    { part: "arc", tone: "action" },
  ),
];

const joined = joinCircles([170, 260], 85, [510, 260], 60, 150, false);
const circles: Draw = [
  joined.draw,
  text(...toward([170, 260], 250, 50), "R_1", { part: "circles" }),
  text(...toward([510, 260], 290, 34), "R_2", { part: "circles" }),
];

const lesson: Lesson = {
  id: "lab-geometric-construction",
  course: "ME 1130",
  title: "Geometrical constructions with a compass",
  topics: ["Geometrical construction", "Graphical mathematics"],
  asked:
    "The 24 series handed in a sheet on geometric construction, its principles and where it is used. The slides cover halving, parallel and square lines, and arcs that touch lines or circles. We have no list of the viva.",
  recap: "board",
  stages: {
    half: {
      label:
        "An angle with its corner at the lower left. An arc cuts both arms at A and B. Two equal arcs around A and B cross at C. The line from the corner through C halves the angle.",
      draw: half,
    },
    divide: {
      label:
        "A level line from A to B. A slanted line starts at A and has five equal steps. The last step is joined with B, and parallel lines through the others divide A B into five equal parts.",
      draw: divide,
    },
    hexagon: {
      label:
        "A circle with radius R. Six arcs with the same radius mark six points on it. Joined, they make a hexagon with sides as long as R.",
      draw: hexagon,
    },
    corner: {
      label:
        "Two lines that would meet in a corner of 70 degrees. A dashed parallel runs at the distance R from each. They cross at C. From C, lines at right angles go to T1 and T2, and an arc with radius R joins these points.",
      draw: corner,
    },
    circles: {
      label:
        "Two circles with radii R1 and R2. The point C lies R1 plus R from the first centre and R2 plus R from the second. An arc around C with the radius R touches both circles, on the lines between the centres.",
      draw: circles,
    },
    board: {
      points: [
        "Halving: equal arcs from both sides",
        "Equal parts: steps on a slanted line, then parallels",
        "Hexagon: step the radius six times",
        "Arc between lines: parallels at R give its centre",
        "Arc between circles: $R_1 + R$ and $R_2 + R$",
      ],
    },
  },
  scenes: [
    {
      id: "half",
      title: "Halve an angle",
      lines: [
        {
          say: "A protractor is only as good as your eye. A compass can halve any angle exactly.",
          cue: "half:arms",
        },
        {
          say: "Draw an arc around the corner. It cuts both arms at the same distance, at A and B.",
          cue: "half:one",
        },
        {
          say: "Then two equal arcs around A and B. They cross at C, and the line through C is the half.",
          cue: "half:two,line",
        },
        {
          say: "Why? C is as far from A as from B. So nothing makes one side different from the other.",
          cue: "half:line,one,two",
        },
      ],
    },
    {
      id: "divide",
      title: "Divide a line without measuring",
      lines: [
        {
          say: "Five equal parts of an odd length? You don't need to calculate. Draw a slanted line from A.",
          cue: "divide:whole,helper",
        },
        {
          say: "Step off five equal lengths on it with the divider. Any length will do.",
          cue: "divide:steps,helper",
        },
        {
          say: "Join the last mark with B. Then draw parallels through the other marks with two set squares.",
          cue: "divide:close,parallel",
        },
        {
          say: "Parallel lines keep the ratio. So equal steps on one line become equal parts on the other.",
          cue: "divide:parallel,whole",
        },
      ],
      stop: {
        question:
          "You divide a line into seven equal parts. What do you join with its end B?",
        choices: [
          "The first mark",
          "The sixth mark",
          "The middle of the slanted line",
          "The seventh mark",
        ],
        answer: 3,
        because:
          "The last step has to land on B. All other parallels follow this line.",
      },
    },
    {
      id: "hexagon",
      title: "A hexagon in six steps",
      lines: [
        {
          say: "For a hexagon, keep the compass as wide as the radius, and step around the circle. After six steps you are back.",
          cue: "hexagon:circle,steps",
        },
        {
          say: "Each step makes a triangle with three equal sides. So the side is as long as the radius.",
          cue: "hexagon:sides,circle",
        },
      ],
    },
    {
      id: "arcs",
      title: "Round a corner",
      lines: [
        {
          say: "Cast parts have round corners. You know the radius, but where do you put the needle?",
          cue: "corner:lines,arc",
        },
        {
          say: "The centre has to be one radius away from both lines. So draw a parallel to each at this distance.",
          cue: "corner:parallels,centre",
        },
        {
          say: "They cross at the centre. From there, go square to each line. Those are the points where the arc starts and ends.",
          cue: "corner:touch,centre",
        },
        {
          say: "Between two circles it is the same idea. The centre is one radius away from each circle.",
          cue: "circles:circles,centre",
        },
        {
          say: "So add the radii: big compass arcs from both centres. Where they cross, put the needle.",
          cue: "circles:centre,swing",
          formula: "R_1 + R \\quad\\text{and}\\quad R_2 + R",
        },
        {
          say: "The arc touches each circle on the straight line between the two centres.",
          cue: "circles:arc,centre",
          formula: "",
        },
      ],
      stop: {
        question:
          "A circle has a radius of 40, and an arc of radius 25 should touch it from outside. How far apart are the two centres?",
        say: "An arc should touch a circle from outside. You know both radii. How far apart are the two centres?",
        choices: ["15", "65", "40", "32.5"],
        answer: 1,
        because:
          "From outside, the radii add up: $40 + 25 = 65$. If the arc went around the circle, you would subtract them.",
      },
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Do each construction with thin lines, and leave them on the sheet. They show how you found it.",
          cue: "board:3",
        },
        {
          say: "For every arc, say how you found its centre, and where it starts and ends.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [one, two, r] = rand.of([
      [30, 20, 45],
      [50, 25, 60],
      [40, 15, 35],
    ] as const);
    const [big, around, inside] = rand.of([
      [120, 45, 30],
      [90, 25, 40],
      [150, 60, 35],
    ] as const);
    const parts = rand.of([5, 6, 7, 9]);
    const key = rand.of([20, 32, 46]);
    const angle = rand.of([50, 76, 110, 134]);
    return [
      number(
        `Two circles have radii of ${one} mm and ${two} mm. An arc with a radius of ${r} mm touches both from outside. How far is its centre from the centre of the first circle, the one of ${one} mm?`,
        one + r,
        "mm",
        `From outside, the radii add up: $${one} + ${r} = ${one + r}$ mm. For the second circle it is ${two + r} mm.`,
        0.5,
      ),
      number(
        `An arc with a radius of ${big} mm goes around two circles with radii of ${around} mm and ${inside} mm, and touches both from inside. How far is its centre from the centre of the circle of ${around} mm?`,
        big - around,
        "mm",
        `The circle lies inside the arc, so subtract: $${big} - ${around} = ${big - around}$ mm.`,
        0.5,
      ),
      number(
        `You divide a line into ${parts} equal parts with a slanted line. How many parallels do you draw, without the line that goes to its end B?`,
        parts - 1,
        "lines",
        `${parts} parts need ${parts - 1} points between the ends, and each comes from one parallel.`,
        0.1,
      ),
      number(
        `The key for a nut is ${key} mm wide, from flat to flat. How long is one side of the hexagon? Give one decimal.`,
        tidy(key / Math.sqrt(3), 1),
        "mm",
        `From the middle to a flat is ${key / 2} mm. A side is $${key}/\\sqrt{3} = ${tidy(key / Math.sqrt(3), 1).toFixed(1)}$ mm.`,
        2,
      ),
      order(
        rand,
        "Halve an angle. Put the steps in order.",
        [
          "Draw an arc around the corner",
          "Mark A and B where it cuts the arms",
          "Draw equal arcs around A and B",
          "Join their crossing with the corner",
        ],
        "The first arc gives two points at the same distance. Only from them can equal arcs find the middle.",
      ),
      sort(
        rand,
        "An arc of radius $R$ touches a circle of radius $R_1$. Add or subtract the radii?",
        {
          "$R + R_1$": [
            "The arc and the circle lie side by side",
            "The arc fills the corner between two circles",
          ],
          "$R - R_1$": [
            "The circle lies inside the arc",
            "The arc goes around the whole circle",
          ],
        },
        "Outside each other, both radii lie one after the other. When one is inside, they start on the same side.",
      ),
      number(
        `Two lines meet at ${angle}°. You halve the angle with a compass, and then halve one of the halves. How big is that piece?`,
        angle / 4,
        "°",
        `$${angle}°/2 = ${angle / 2}°$, and half of that is ${angle / 4}°.`,
        0.5,
      ),
    ];
  },
  viva: [
    {
      ask: "What is a geometrical construction?",
      say: "A way to find points and lines exactly with compass, divider and straight edge, without calculating them.",
    },
    {
      ask: "How do you halve an angle?",
      say: "One arc around the corner, two equal arcs from the points on the arms, and a line from the corner to where they cross.",
    },
    {
      ask: "How do you divide a line into seven parts?",
      say: "I draw a slanted line from one end, step off seven equal lengths, join the last with the other end, and draw parallels.",
    },
    {
      ask: "Why does that work?",
      say: "The parallels make similar triangles. So the ratio on both lines is the same.",
    },
    {
      ask: "How do you draw a parallel with two set squares?",
      say: "I lay one along the line, hold the other against it, and slide the first one along it.",
    },
    {
      ask: "What must you know to draw a tangent arc?",
      say: "Its radius, its centre, and the two points where it starts and ends.",
    },
    {
      ask: "Where does an arc touch a straight line?",
      say: "Where the line from the centre meets it at a right angle.",
    },
    {
      ask: "Where does an arc touch another circle?",
      say: "On the straight line through both centres.",
    },
    {
      ask: "What is a fillet, and what is a round?",
      say: "A fillet is a rounded inner corner, a round is a rounded outer one. Both make a cast part stronger and easier to make.",
    },
    {
      ask: "Why is the side of a hexagon as long as its radius?",
      say: "Two radii and one side make a triangle. The angle at the centre is sixty degrees, so all three sides are equal.",
    },
    {
      ask: "How do you draw a line at a right angle through a point on it?",
      say: "Two equal arcs from the point mark the line on both sides. Then I halve the distance between those marks.",
    },
  ],
};
export default lesson;
