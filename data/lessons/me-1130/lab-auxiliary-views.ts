import { arrow, line, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  arc,
  beside,
  centre,
  chainLine,
  cos,
  cut,
  prism,
  rod,
  sin,
  thick,
  thin,
  three,
  tidy,
  toward,
  view,
  type Place,
  type Point,
  type Solid,
} from "./parts-me1130-lab";

/**
 * A wedge of 110 by 50 by 66 with a face that falls at 30 degrees, from
 * x = 30 to x = 110. A round hole is drilled square into that face.
 */
const high = 20 + 80 * Math.tan(Math.PI / 6);
const size: Place = [110, 50, high];
const normal: Place = [0.5, 0, cos(30)];
const mid: Place = [70, 25, (20 + high) / 2];
const away = 110 * 0.5 + 20 * cos(30);
const wedge: Solid = [
  prism(
    "y",
    [
      [0, 0],
      [110, 0],
      [110, 20],
      [30, high],
      [0, high],
    ],
    0,
    50,
  ),
  cut(
    rod(
      [mid[0] + normal[0], 25, mid[2] + normal[2]],
      [-normal[0], 0, -normal[2]],
      13,
      17,
    ),
  ),
];

/** The axis of the hole in a front view, from its bottom to outside. */
const axis = (at: (x: number, y: number, z: number) => Point, part: string) => {
  const on = (t: number) =>
    at(mid[0] + t * normal[0], 0, mid[2] + t * normal[2]);
  return chainLine(on(-19), on(7), { part });
};

const set = three(wedge, size, { x: 40, y: 340, scale: 1.5, gap: 50 });
const wrong: Draw = [
  set.draw,
  axis(set.front.at, "front"),
  centre(set.top.at(...mid), 27, { part: "top" }),
  centre(set.right.at(...mid), 27, { part: "right" }),
  view(wedge, "iso", {
    at: [420, 196],
    scale: 1.45,
    part: "solid",
    hidden: false,
  }).draw,
  text(122, 376, "front", { part: "front" }),
  text(292, 376, "right", { part: "right" }),
  text(226, 86, "top", { part: "top", at: "start" }),
];

/** The front view, and square beside its slanted edge the true shape. */
const front = view(wedge, "front", {
  at: [70, 396],
  scale: 2,
  part: "front",
  hidden: "front inside",
});
const onFace = ([x, , z]: Place) =>
  Math.abs(x * normal[0] + z * normal[2] - away) > 0.02;
const aux = view(wedge, beside(30, away, 42), {
  at: [70, 396],
  scale: 2,
  part: "aux",
  hidden: false,
  skip: onFace,
});
const upper: Place = [30, 0, high];
const lower: Place = [110, 0, 20];
const rim = (way: number): Place => [
  mid[0] + way * 13 * cos(30),
  0,
  mid[2] - way * 13 * 0.5,
];
const hole = aux.at(...mid);
const out = (p: Point, angle: number, r: number) => toward(p, angle, r);
const truth: Draw = [
  front.draw,
  axis(front.at, "front"),
  thick([front.at(...upper), front.at(...lower)], {
    part: "face",
    tone: "action",
  }),
  aux.draw,
  [upper, lower, rim(1), rim(-1)].map((p, i) =>
    thin(
      [
        out(front.at(...p), 60, 10),
        out(aux.at(p[0], i < 2 ? 0 : 25, p[2]), 240, 10),
      ],
      { part: "rays", tone: "action" },
    ),
  ),
  chainLine(
    out(hole, 60, 42),
    out(hole, 240, 42),
    { part: "aux" },
    [30, 6, 8, 6],
  ),
  chainLine(
    out(hole, -30, 42),
    out(hole, 150, 42),
    { part: "aux" },
    [30, 6, 8, 6],
  ),
  text(404, 110, "true shape", { part: "aux", at: "start", tone: "action" }),
  text(76, 226, "edge", { part: "face", tone: "action" }),
  arrow(98, 246, 148, 272, { part: "face", tone: "action" }),
  text(180, 370, "front view", { part: "front" }),
];

/** One slanted length, seen from above and square on. */
const [low, top]: Point[] = [
  [500, 390],
  [500 - 260 * cos(35), 390 - 260 * sin(35)],
];
const [offLow, offTop] = [toward(low, 55, 110), toward(top, 55, 110)];
const lengths: Draw = [
  thick([top, low], { part: "slope" }, 4),
  line(top[0], top[1] - 14, top[0], 56, { part: "above", dashed: true }),
  line(low[0], low[1] - 14, low[0], 56, { part: "above", dashed: true }),
  thick(
    [
      [top[0], 40],
      [low[0], 40],
    ],
    { part: "above" },
    4,
  ),
  text(386, 4, "from above: shorter", { part: "above" }),
  thin([toward(top, 55, 14), toward(offTop, 235, 12)], {
    part: "square",
    dashed: true,
  }),
  thin([toward(low, 55, 14), toward(offLow, 235, 12)], {
    part: "square",
    dashed: true,
  }),
  thick([offTop, offLow], { part: "square", tone: "action" }, 4),
  text(...toward(toward(low, 145, 225), 235, 30), "L", { part: "slope" }),
  text(...toward(toward(offLow, 145, 172), 55, 30), "L", {
    part: "square",
    tone: "action",
  }),
  arc(low, 96, 146, 179, { part: "slope" }),
  text(...toward(low, 166, 182), "θ = 35°", { part: "slope" }),
  line(260, 390, 490, 390, { part: "slope", dashed: true }),
];

const lesson: Lesson = {
  id: "lab-auxiliary-views",
  course: "ME 1130",
  title: "Auxiliary views: the true shape of a slanted face",
  topics: ["Auxiliary views"],
  asked:
    "A topic of the syllabus. The lab manual and the slides that we have give it no experiment of its own, so this lesson teaches what every first course does: one slanted face, and its true shape.",
  recap: "board",
  stages: {
    wrong: {
      label:
        "A wedge with a slanted face and a round hole in it, in an isometric picture and in three views. In the front view the face is a line. In the top view and in the right view it is too short, and the round hole looks like an ellipse.",
      draw: wrong,
    },
    lengths: {
      label:
        "A slanted line of length L at 35 degrees. Seen from above it is shorter. Seen at a right angle it has its full length L.",
      draw: lengths,
    },
    truth: {
      label:
        "The front view of the wedge with its slanted edge. Lines leave this edge at a right angle and carry its length to a new view beside it. There the face has its true shape, and the hole is a circle.",
      draw: truth,
    },
    steps: {
      steps: [
        "Find the view where the face is only an edge",
        "Draw thin lines square to this edge",
        "Draw a new base line parallel to it",
        "Take the depths from the top or side view",
        "Join the points, and leave the rest away",
      ],
    },
    kinds: {
      head: ["The face is square to the", "Starts from", "New view keeps"],
      rows: [
        ["front plane", "front view", "the depth"],
        ["top plane", "top view", "the height"],
        ["side plane", "side view", "the width"],
      ],
    },
    board: {
      points: [
        "A slanted face looks too small in the usual views",
        "Seen length: $L\\cos\\theta$",
        "Look at a right angle to it: true shape",
        "Start where the face is an edge",
        "Draw the slanted face only, not the whole part",
      ],
    },
  },
  scenes: [
    {
      id: "wrong",
      title: "A view that lies",
      lines: [
        {
          say: "This wedge has a slanted face with a round hole. Look at its three views.",
          cue: "wrong:solid",
        },
        {
          say: "From above, the hole looks like an ellipse, and the face is too short. From the right it is the same.",
          cue: "wrong:top,right",
        },
        {
          say: "From the front, you only see the edge of the face. So no view tells its real shape.",
          cue: "wrong:front",
        },
      ],
      stop: {
        question: "Why is the round hole an ellipse in the top view?",
        choices: [
          "The drill was not straight",
          "You look at the face at a slant",
          "The hole is hidden from above",
          "The scale of the top view is smaller",
        ],
        answer: 1,
        because:
          "Along the slope everything looks shorter, and across it nothing changes. So a circle gets flat.",
      },
    },
    {
      id: "lengths",
      title: "How much gets lost",
      lines: [
        {
          say: "Take one slanted length, L. From above, you only see how far it reaches to the side.",
          cue: "lengths:slope,above",
        },
        {
          say: "That is L times the cosine of its angle. The steeper it stands, the less you see.",
          cue: "lengths:above,slope",
          formula: "\\text{seen} = L\\cos\\theta",
        },
        {
          say: "Now look at it at a right angle. Nothing is lost, and you see all of L.",
          cue: "lengths:square,slope",
        },
      ],
      stop: {
        question:
          "A face slopes at 60° and is 80 mm long. How long does it look from above?",
        say: "A face slopes at sixty degrees, and you know its length. How long does it look from above?",
        choices: ["80 mm", "69 mm", "40 mm", "160 mm"],
        answer: 2,
        because:
          "$80\\cos 60° = 40$ mm. From the side it looks $80\\sin 60° = 69$ mm high.",
      },
    },
    {
      id: "truth",
      title: "Draw a new view",
      lines: [
        {
          say: "So we add a view of our own, and look straight at the face. It is called an auxiliary view, a view that helps.",
          cue: "truth:aux",
        },
        {
          say: "Begin where the face is just an edge. Here that is the front view.",
          cue: "truth:front,face",
        },
        {
          say: "Draw thin lines away from this edge, at a right angle to it. They carry the true length.",
          cue: "truth:rays,face",
        },
        {
          say: "The width of the new view is the depth of the part. Take it from the top view with the divider.",
          cue: "truth:aux",
        },
        {
          say: "Now the hole is a circle again, and its place can be measured.",
          cue: "truth:aux",
        },
        {
          say: "Draw only the slanted face. The rest of the part would look wrong from here.",
          cue: "truth:aux,face",
        },
      ],
    },
    {
      id: "steps",
      title: "The steps, and other faces",
      lines: [
        {
          say: "Here is the method in order. The first step decides everything: find the view where the face is an edge.",
          cue: "steps:1",
        },
        {
          say: "Then come the square lines, the base line, the depths, and the shape.",
          cue: "steps:5",
        },
        {
          say: "If the face is an edge in the top view, start there. Then the new view keeps the heights.",
          cue: "kinds:2",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Say when you need an auxiliary view: when a face is parallel to none of the usual planes.",
          cue: "board:1",
        },
        {
          say: "Explain why the lines leave the edge at a right angle.",
          cue: "board:4",
        },
        {
          say: "And say which size comes from which view.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [angle, long] = rand.of([
      [30, 90],
      [45, 60],
      [60, 120],
      [20, 80],
    ] as const);
    const seen = tidy(long * cos(angle), 1);
    const [wide, up] = rand.of([
      [40, 30],
      [60, 45],
      [48, 36],
      [80, 60],
    ] as const);
    const d = rand.of([20, 32, 40]);
    const short = tidy(d * cos(60), 1);
    return [
      number(
        `A slanted face is ${long} mm long and stands at ${angle}° to the horizontal. How long does it look in the top view? Give one decimal.`,
        seen,
        "mm",
        `$${long}\\cos ${angle}° = ${seen}$ mm.`,
        1,
      ),
      number(
        `In the front view, the slanted edge of a face runs ${wide} mm to the side and ${up} mm down. How long is the face in its auxiliary view?`,
        Math.hypot(wide, up),
        "mm",
        `The edge in the front view has its true length: $\\sqrt{${wide}^2 + ${up}^2} = ${Math.hypot(wide, up)}$ mm.`,
        0.5,
      ),
      number(
        `A round hole of ${d} mm is drilled square into a face at 60° to the horizontal. In the top view it is an ellipse. How long is its short side?`,
        short,
        "mm",
        `Along the slope it shrinks by $\\cos 60°$: $${d} \\times 0.5 = ${short}$ mm. The long side stays ${d} mm.`,
        1,
      ),
      order(
        rand,
        "Draw the auxiliary view of a slanted face. Put the steps in order.",
        [
          "Find the view where the face is an edge",
          "Draw lines square to this edge, and a base line across them",
          "Mark the depths from the base line",
          "Join the points",
        ],
        "The square lines need the edge, and the depths are measured from the base line.",
      ),
      sort(
        rand,
        "A face falls to the right. It is an edge in the front view. Which views show its true width from front to back, and which its true length along the slope?",
        {
          "Depth only": ["The top view", "The right side view"],
          "Slope length only": ["The front view"],
          Both: ["The auxiliary view"],
        },
        "The front view knows no depth. From above and from the right the slope is shortened. Only the new view has both.",
      ),
      choice(
        rand,
        "The slanted face is an edge in the top view. Which size does the auxiliary view take from the front view?",
        ["The height", "The width", "The depth", "The angle of the slope"],
        "The new view starts at the top view, which has no height. So the height has to come from the front view.",
      ),
      choice(
        rand,
        "Why do you draw only the slanted face in an auxiliary view?",
        [
          "The other faces are shortened there, and only confuse",
          "The other faces are not visible from there",
          "The standard forbids a second view",
          "The scale is different there",
        ],
        "You see them, but at a slant. Their true shape already stands in the other views.",
      ),
    ];
  },
  viva: [
    {
      ask: "What is an auxiliary view?",
      say: "An extra view on a plane that is parallel to a slanted face. It shows the true shape of that face.",
    },
    {
      ask: "When do you need one?",
      say: "When a face is slanted and has a shape or a hole that has to be measured.",
    },
    {
      ask: "From which view do you start?",
      say: "From the one where the face is only an edge. There its length is true.",
    },
    {
      ask: "Why at a right angle to the edge?",
      say: "Because I want to look straight at the face. From any other direction it looks shorter.",
    },
    {
      ask: "Where does the depth come from?",
      say: "From the top view or the side view. The front view doesn’t have it.",
    },
    {
      ask: "What is the difference between a full and a partial auxiliary view?",
      say: "A full one shows the whole part from that direction. A partial one shows only the slanted face, and that is usual.",
    },
    {
      ask: "What is a primary and what is a secondary auxiliary view?",
      say: "A primary one is made from a front, top or side view. A secondary one is made from a primary one, for a face that is slanted to all three planes.",
    },
    {
      ask: "Does a circle on a slanted face always look like an ellipse?",
      say: "In a usual view yes, or like a line when the face is seen from its edge. In the auxiliary view it is a circle.",
    },
    {
      ask: "How much shorter does a face at 45° look?",
      say: "About seventy one percent of its length is left, the cosine of forty five degrees.",
    },
  ],
};
export default lesson;
