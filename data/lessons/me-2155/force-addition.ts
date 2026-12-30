import { arrow, circle, dot, line, path, text } from "@/lib/lessons/draw";
import { choice, number, order } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  arc,
  axes,
  bar,
  cos,
  force,
  name,
  sin,
  surface,
  tidy,
} from "./parts-statics";

/** P and Q at A, with R as the diagonal. */
const parallelogram = [
  dot(120, 330),
  text(100, 356, "A"),
  force(120, 330, 10, 260, { part: "p" }),
  text(270, 336, "P", { part: "p" }),
  force(120, 330, 60, 190, { part: "q" }),
  text(144, 232, "Q", { part: "q", at: "end" }),
  line(376, 285, 471, 120, { part: "sides", dashed: true }),
  line(215, 165, 471, 120, { part: "sides", dashed: true }),
  arrow(120, 330, 470, 121, { part: "r", tone: "action" }),
  text(500, 104, "R", { part: "r", tone: "action" }),
  arc(120, 330, 62, 10, 60, { part: "angle" }),
  name(120, 330, 46, 90, "θ", { part: "angle" }),
];

/** The same P and Q, tip to tail. */
const triangle = [
  dot(120, 330),
  text(100, 356, "A"),
  force(120, 330, 10, 260, { part: "p" }),
  text(240, 342, "P", { part: "p" }),
  arrow(376, 285, 470, 122, { part: "q" }),
  text(454, 184, "Q", { part: "q", at: "start" }),
  arrow(120, 330, 468, 121, { part: "r", tone: "action" }),
  text(270, 206, "R", { part: "r", tone: "action", at: "end" }),
  force(120, 330, 60, 190, { part: "other", dashed: true, only: true }),
  line(376, 285, 520, 260, { part: "angle", dashed: true }),
  arc(376, 285, 50, 10, 60, { part: "angle" }),
  text(446, 246, "θ", { part: "angle", at: "start" }),
  arc(376, 285, 34, 60, 190, { part: "inside", tone: "action" }),
  name(376, 285, 128, 54, "B", { part: "inside", tone: "action" }),
];

/** A post in the ground, pulled out by two ropes. */
const post = [
  surface(120, 330, 305, 330),
  surface(375, 330, 560, 330),
  path("M310 400V306H370V400"),
  circle(340, 294, 11),
  line(340, 280, 340, 20, { part: "angles", dashed: true }),
  force(340, 283, 130, 150, { part: "p" }),
  text(222, 154, "300 N", { part: "p", at: "end" }),
  force(340, 283, 60, 193, { part: "t", tone: "action" }),
  text(454, 116, "T", { part: "t", tone: "action", at: "start" }),
  arc(340, 283, 70, 90, 130, { part: "angles" }),
  text(307, 194, "40°", { part: "angles" }),
  arc(340, 283, 84, 60, 90, { part: "angles" }),
  text(373, 160, "30°", { part: "angles" }),
];

/** Its forces, tip to tail. R has to be vertical. */
const closed = [
  arrow(360, 390, 264, 275, { part: "p" }),
  text(284, 346, "300 N", { part: "p", at: "end" }),
  arrow(264, 275, 359, 110, { part: "t", tone: "action" }),
  text(290, 184, "T", { part: "t", tone: "action", at: "end" }),
  arrow(360, 390, 360, 108, { part: "r" }),
  text(380, 240, "R", { part: "r", at: "start" }),
  arc(360, 390, 62, 90, 130, { part: "angles" }),
  text(327, 302, "40°", { part: "angles" }),
  arc(360, 108, 76, 240, 270, { part: "angles" }),
  text(327, 233, "30°", { part: "angles" }),
  arc(264, 275, 22, -50, 60, { part: "angles" }),
  text(244, 275, "110°", { part: "angles", at: "end" }),
];

const least = [
  arrow(420, 380, 266, 196, { part: "p" }),
  text(320, 306, "300 N", { part: "p", at: "end" }),
  line(420, 380, 420, 20, { part: "r", dashed: true }),
  text(442, 330, "line of R", { part: "r", at: "start" }),
  line(266, 196, 420, 60, { part: "others", dashed: true }),
  line(266, 196, 420, 290, { part: "others", dashed: true }),
  arrow(266, 196, 418, 196, { part: "t", tone: "action" }),
  path("M402 196v-18h18", { part: "t", tone: "action" }),
  text(442, 196, "shortest T", { part: "t", tone: "action", at: "start" }),
];

/** Three forces on a bolt, with the components of the first one. */
const bolt = [
  axes(300, 210, 290, 160, { part: "axes", tone: "soft" }),
  circle(300, 210, 12),
  force(300, 210, 30, 230, { part: "one" }),
  text(512, 84, "200 N", { part: "one", at: "start" }),
  force(300, 210, 135, 130, { part: "two" }),
  text(190, 104, "100 N", { part: "two", at: "end" }),
  force(300, 210, 270, 120, { part: "three" }),
  text(322, 320, "80 N", { part: "three", at: "start" }),
  arc(300, 210, 78, 0, 30, { part: "one" }),
  text(414, 180, "30°", { part: "one" }),
  arc(300, 210, 42, 135, 180, { part: "two" }),
  text(222, 188, "45°", { part: "two" }),
  line(499, 95, 499, 210, { part: "parts", tone: "action", dashed: true }),
  arrow(300, 210, 497, 210, { part: "parts", tone: "action" }),
  text(400, 240, "200 cos 30°", { part: "parts", tone: "action" }),
];

/** A force on a sloping member, split along it and across it. */
const along = [
  bar(90, 356, 500, 119, 20),
  dot(299, 235),
  force(299, 235, 75, 205, { part: "p" }),
  text(372, 40, "P", { part: "p", at: "start" }),
  force(299, 235, 30, 145, { part: "with", tone: "action" }),
  text(440, 206, "P cos φ", { part: "with", tone: "action", at: "start" }),
  force(299, 235, 120, 145, { part: "across", tone: "action" }),
  text(212, 100, "P sin φ", { part: "across", tone: "action", at: "end" }),
  line(425, 162, 352, 37, { part: "with across", dashed: true }),
  line(226, 109, 352, 37, { part: "with across", dashed: true }),
  arc(299, 235, 62, 30, 75, { part: "p" }),
  name(299, 235, 54, 90, "φ", { part: "p" }),
];

const lesson: Lesson = {
  id: "force-addition",
  course: "ME 2155",
  title: "Adding forces: triangle, parallelogram and components",
  topics: ["Parallelogram and triangular Law of forces"],
  asked:
    "In every final since 2015, for 3 to 6 marks, and in the first class tests. Most often the resultant must have a given direction. Finals of 2023 and 2024 also asked for the triangle law in words.",
  recap: "write",
  stages: {
    parallelogram: {
      label:
        "Two forces P and Q start at A. They are two sides of a parallelogram. The diagonal from A is their resultant R.",
      draw: parallelogram,
    },
    triangle: {
      label:
        "Q is drawn from the tip of P. The line from the start of P to the tip of Q is the resultant R.",
      draw: triangle,
    },
    post: {
      label:
        "A post in the ground is pulled by two ropes. One pulls with 300 newtons, 40 degrees to the left of the vertical. The other pulls with T, 30 degrees to the right.",
      draw: post,
    },
    closed: {
      label:
        "The triangle of the two pulls. Its third side is the vertical resultant. Its angles are 40, 30 and 110 degrees.",
      draw: closed,
    },
    least: {
      label:
        "From the tip of the force of 300 newtons, many lines reach the vertical line of the resultant. The shortest one meets it at a right angle.",
      draw: least,
    },
    bolt: {
      label:
        "Three forces on a bolt with x and y axes: 200 newtons at 30 degrees above x, 100 newtons at 45 degrees above the negative x axis, and 80 newtons straight down.",
      draw: bolt,
    },
    table: {
      head: ["Force", "$x$ (N)", "$y$ (N)"],
      rows: [
        ["200 N", "173.2", "100"],
        ["100 N", "−70.7", "70.7"],
        ["80 N", "0", "−80"],
        ["Sum", "102.5", "90.7"],
      ],
    },
    along: {
      label:
        "A force P on a sloping member. One component lies along the member, and the other one is perpendicular to it.",
      draw: along,
    },
    write: {
      steps: [
        "Draw the forces tip to tail, with their angles",
        "Two forces: law of sines or cosines",
        "Three or more: a table of $x$ and $y$",
        "$R = \\sqrt{R_x^2 + R_y^2}$, $\\tan\\theta = R_y/R_x$",
        "Smallest force: at 90° to the line of $R$",
      ],
    },
  },
  scenes: [
    {
      id: "one",
      title: "Two forces make one",
      lines: [
        {
          say: "Two ropes pull at the same hook. One single rope could do the same job. Its pull is called the resultant.",
          cue: "parallelogram:p,q",
        },
        {
          say: "Draw both forces as the sides of a parallelogram. The diagonal from their common point is the resultant. This is the parallelogram law.",
          cue: "parallelogram:sides,r",
          formula: "\\vec R = \\vec P + \\vec Q",
        },
        {
          say: "Now look at the side across from Q. It is as long as Q, and it has the same direction. So we may move Q there.",
          cue: "parallelogram:q,sides",
        },
        {
          say: "That is the triangle law. Draw one force from the tip of the other. The closing side, from start to end, is the resultant.",
          cue: "triangle:p,q,r,other",
        },
      ],
    },
    {
      id: "triangle",
      title: "The triangle gives numbers",
      lines: [
        {
          say: "A triangle has its own rules. When you know two forces and the angle between them, use the law of cosines.",
          cue: "triangle:p,q,r,inside",
          formula: "R^2 = P^2 + Q^2 - 2PQ\\cos B",
        },
        {
          say: "Be careful here. B is the angle inside the triangle. It is one hundred and eighty degrees, minus the angle between the two forces.",
          cue: "triangle:angle,inside",
          formula: "B = 180^\\circ - \\theta",
        },
        {
          say: "When you know one force and all the angles, use the law of sines. Each side belongs to the angle across from it.",
          cue: "triangle",
          formula:
            "\\dfrac{P}{\\sin p} = \\dfrac{Q}{\\sin q} = \\dfrac{R}{\\sin B}",
        },
      ],
      stop: {
        question:
          "Two forces make an angle of 60° with each other. Which angle do you use in the law of cosines?",
        say: "Two forces make an angle of sixty degrees with each other. Which angle do you use in the law of cosines?",
        choices: ["60°", "120°", "30°", "90°"],
        answer: 1,
        because:
          "Moved tip to tail, the forces meet at $180^\\circ - 60^\\circ = 120^\\circ$. With 60° you would get the difference of the forces.",
      },
    },
    {
      id: "direction",
      title: "A wanted direction",
      lines: [
        {
          say: "The exam likes this one. Two ropes pull a post out of the ground. One pulls with three hundred newtons. How strong must the other one pull?",
          cue: "post:p,t,angles",
        },
        {
          say: "The post must come straight up. So the resultant has to be vertical, and we know its direction before we know its size.",
          cue: "closed:r,p,t",
        },
        {
          say: "Write the angles into the triangle. Forty and thirty degrees are given, so the last one is one hundred and ten.",
          cue: "closed:angles",
        },
        {
          say: "The law of sines gives the second rope, and then the resultant.",
          cue: "closed:t,r",
          formula:
            "\\dfrac{T}{\\sin 40^\\circ} = \\dfrac{300}{\\sin 30^\\circ} = \\dfrac{R}{\\sin 110^\\circ}",
        },
        {
          say: "So T is three hundred and eighty-six newtons, and the post feels five hundred and sixty-four.",
          text: "So $T$ is 386 N, and the post feels 564 N.",
          cue: "closed",
          formula: "T = 386\\ \\text{N}, \\quad R = 564\\ \\text{N}",
        },
        {
          say: "What if T may choose its angle, and should be as small as possible? Then take the shortest way to the line of R: at a right angle.",
          cue: "least:t,others,r",
          formula: "T_{min} = 300\\sin 40^\\circ = 193\\ \\text{N}",
        },
      ],
      stop: {
        question:
          "The resultant has to be vertical. In which direction is the second force as small as possible?",
        choices: [
          "Vertical, along the resultant",
          "At a right angle to the first force",
          "Horizontal, at a right angle to the resultant",
          "Opposite to the first force",
        ],
        answer: 2,
        because:
          "The second force only has to cancel the horizontal part of the first one. A horizontal force does this with nothing wasted.",
      },
    },
    {
      id: "many",
      title: "Three forces or more",
      lines: [
        {
          say: "With three forces, triangles get slow. Split each force into an x part and a y part, and give each part its sign.",
          cue: "bolt:one,parts,axes",
          formula: "F_x = F\\cos\\theta, \\quad F_y = F\\sin\\theta",
        },
        {
          say: "To the left is minus, and down is minus. Then add each column.",
          cue: "table:4",
          formula: "R_x = \\sum F_x, \\quad R_y = \\sum F_y",
        },
        {
          say: "Pythagoras gives the size, and the tangent gives the direction.",
          cue: "table",
          formula: "R = 136.9\\ \\text{N}, \\quad \\theta = 41.5^\\circ",
        },
        {
          say: "Must the resultant lie along a boom? Then put one axis along the boom. The parts across it have to add up to zero.",
          cue: "along:with,across",
          formula: "\\sum F_\\perp = 0",
        },
        {
          say: "Other questions give the part across a member, and ask for the whole force P. Then divide by the sine.",
          cue: "along:across,p",
          formula: "P = \\dfrac{P_\\perp}{\\sin\\varphi}",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw the forces tip to tail, with every angle. This sketch earns marks, and it shows you which law fits.",
          cue: "write:1",
        },
        {
          say: "For two forces, use the law of sines or the law of cosines.",
          cue: "write:2",
        },
        {
          say: "For three or more, make a table with the x and y parts, and watch the signs.",
          cue: "write:3",
        },
        {
          say: "Then give the size and the direction. An answer without its direction is only half an answer.",
          cue: "write:4",
        },
        {
          say: "And remember: the smallest force stands at a right angle to the line of the resultant.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const p = rand.of([30, 50, 80]);
    const q = rand.of([40, 60, 90]);
    const between = rand.of([60, 90, 120]);
    const r = Math.sqrt(p * p + q * q + 2 * p * q * cos(between));
    const pull = rand.of([200, 250, 400]);
    const a = rand.of([35, 40, 50]);
    const b = rand.of([20, 25, 30]);
    const other = (pull * sin(a)) / sin(b);
    const size = rand.of([120, 180, 260]);
    const lean = rand.of([25, 30, 40]);
    const across = rand.of([300, 450, 600]);
    const phi = rand.of([35, 50, 65]);
    return [
      number(
        `Forces of ${p} N and ${q} N act at one point, with an angle of ${between}° between them. How big is their resultant?`,
        r,
        "N",
        `$R^2 = ${p}^2 + ${q}^2 - 2 \\times ${p} \\times ${q} \\times \\cos ${180 - between}^\\circ$, so $R = ${tidy(r)}$ N.`,
      ),
      number(
        `Two ropes lift a box. The first pulls with ${pull} N, ${a}° to the left of the vertical. The second pulls ${b}° to the right of the vertical. How hard must it pull, so that the resultant is vertical?`,
        other,
        "N",
        `The horizontal parts cancel: $T \\sin ${b}^\\circ = ${pull} \\sin ${a}^\\circ$, so $T = ${tidy(other)}$ N. The law of sines gives the same.`,
      ),
      choice(
        rand,
        `A force of ${size} N points up and to the left, ${lean}° above the negative x axis. What is its x component?`,
        [
          `$-${size}\\cos ${lean}^\\circ$`,
          `$+${size}\\cos ${lean}^\\circ$`,
          `$-${size}\\sin ${lean}^\\circ$`,
          `$-${size}\\tan ${lean}^\\circ$`,
        ],
        `The angle is measured from the x axis, so the x part has the cosine. It points to the left, so it is negative: ${tidy(-size * cos(lean))} N.`,
      ),
      order(
        rand,
        "Find the resultant of five forces on a bolt. Put the steps in order.",
        [
          "Draw the axes and the angle of each force",
          "Split each force into x and y, with signs",
          "Add all x parts, and add all y parts",
          "Find the size with Pythagoras",
          "Find the angle, and say from which axis",
        ],
        "The signs come before the sums. Look at the signs of both sums to see in which quarter the resultant lies.",
      ),
      number(
        `The part of a force P across a lever has to be ${across} N. P makes ${phi}° with the lever. How big must P be?`,
        across / sin(phi),
        "N",
        `The part across the lever is $P\\sin ${phi}^\\circ$. So $P = ${across}/\\sin ${phi}^\\circ = ${tidy(across / sin(phi))}$ N.`,
      ),
      choice(
        rand,
        "A force F is known, and the resultant has to lie along a given line. A second force can have any direction. When is it smallest?",
        [
          "When it is at a right angle to that line",
          "When it is at a right angle to F",
          "When it points along that line",
          "When it points against F",
        ],
        "In the triangle, the second force goes from the tip of F to that line. The shortest way there is the perpendicular.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "State the triangle law of forces and prove it. Why is it important in engineering mechanics?",
      guide: [
        [
          2,
          "If two forces at a point are drawn tip to tail, as two sides of a triangle, the third side, from the start of the first to the tip of the second, is their resultant in size and direction",
        ],
        [
          1,
          "Drawing: the parallelogram with sides P and Q from A, and its diagonal R",
        ],
        [
          1,
          "Proof: by the parallelogram law, the diagonal is R. The side opposite Q is equal and parallel to Q, so it is Q moved to the tip of P. P, this side and the diagonal make the triangle",
        ],
        [
          1,
          "Use: it finds resultants and unknown forces with the laws of sines and cosines, such as in ropes, hooks and cranes. If the triangle closes, the point is in equilibrium",
        ],
      ],
      figure: {
        label: "Two forces P and Q at A, and their resultant R.",
        draw: parallelogram,
      },
    }),
    (rand) => {
      const pull = rand.of([400, 500, 650]);
      const a = rand.of([35, 45, 50]);
      const b = rand.of([25, 30, 40]);
      const t = (pull * sin(a)) / sin(b);
      const r = (pull * sin(a + b)) / sin(b);
      return {
        ask: `A sign hangs under a ring. Two cables pull the ring. Cable 1 has a tension of ${pull} N and leans ${a}° to the left of the vertical. Cable 2 leans ${b}° to the right. Their resultant has to be vertical. Find by trigonometry (i) the tension in cable 2, (ii) the resultant, (iii) the smallest tension in cable 2 that would do, if it could have any direction.`,
        guide: [
          [1, "The triangle of forces with a vertical side R"],
          [
            1,
            `Its third angle: $180^\\circ - ${a}^\\circ - ${b}^\\circ = ${180 - a - b}^\\circ$`,
          ],
          [
            1.5,
            `$T_2 = \\dfrac{${pull}\\sin ${a}^\\circ}{\\sin ${b}^\\circ} = ${tidy(t)}$ N`,
          ],
          [
            1.5,
            `$R = \\dfrac{${pull}\\sin ${180 - a - b}^\\circ}{\\sin ${b}^\\circ} = ${tidy(r)}$ N, upwards`,
          ],
          [
            1,
            `Smallest: horizontal, $T_2 = ${pull}\\sin ${a}^\\circ = ${tidy(pull * sin(a))}$ N`,
          ],
        ],
      };
    },
  ],
  past: {
    test: [
      "ea3c59b7-90b6-462f-8ab1-ca7a81be6859",
      "b13982dd-9a85-48d7-9f6e-dd0a1697776e",
      "dc7a263f-ab76-4f4d-a210-144dfaec2a79",
    ],
    final: [
      "c1135268-a922-4141-8e41-f907bf47dccb",
      "761af499-1a91-4f7d-8e87-7466ed970708",
      "941df4eb-09ff-4614-8867-378348a57863",
      "87dbad6b-4741-4e66-b19d-b29b935d5e16",
      "1cf9f16c-3554-4a49-bdf6-e50723dd453f",
      "e9afdb0a-5413-427d-a380-044c1767c10c",
    ],
  },
};
export default lesson;
