import { line, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  block,
  cut,
  prism,
  rod,
  thick,
  three,
  view,
  type Place,
  type Point,
  type Solid,
} from "./parts-me1130-lab";

/**
 * A foot of 90 by 60 by 20 with a tower on its left. The front of the tower
 * leans back, from a depth of 15 at the foot to 40 at the top.
 */
const size: Place = [90, 60, 60];
const part: Solid = [
  block(0, 90, 0, 60, 0, 20),
  prism(
    "x",
    [
      [15, 20],
      [60, 20],
      [60, 60],
      [40, 60],
    ],
    0,
    45,
  ),
];
const place = { x: 50, y: 350, scale: 1.8, gap: 60 };
const { front, top, right } = three(part, size, place);
const names: Draw = [
  text(131, 386, "front", { part: "front" }),
  text(230, 60, "top", { part: "top", at: "start" }),
];
const [rx, ry] = right.at(0, 0, 0);
const empty: Draw = [
  path(`M${rx} ${ry}h108v-108h-108z`, { part: "asked", dashed: true }),
  text(rx + 54, ry - 54, "?", { part: "asked", tone: "action" }),
];
const corner: Point = [rx, top.at(0, 0, 0)[1]];

/** The two level edges in the top view, and where they can lie in height. */
const edge = (y: number, z: number, part: string): Draw => {
  const [tx, ty] = top.at(90, y, 0);
  const x = corner[0] + y * 1.8;
  const [ex, ey] = right.at(0, y, z);
  const [fx, fy] = front.at(90, 0, z);
  return [
    path(`M${tx + 8} ${ty}H${x}V${ey - 10}`, { part, tone: "action" }),
    line(fx + 8, fy, ex - 10, fy, { part, tone: "action" }),
    path(`M${ex - 6} ${ey}a6 6 0 1 0 12 0a6 6 0 1 0 -12 0z`, {
      part,
      tone: "action",
      fill: true,
    }),
  ];
};
const solve: Draw = [
  front.draw,
  top.draw,
  path(`M${rx} ${ry}h108v-108h-108z`, { part: "box" }),
  line(...corner, corner[0] + 124, corner[1] - 124, { part: "box" }),
  thick([top.at(0, 15, 0), top.at(45, 15, 0)], {
    part: "low",
    tone: "action",
  }),
  thick([top.at(0, 40, 0), top.at(45, 40, 0)], {
    part: "high",
    tone: "action",
  }),
  edge(15, 20, "low"),
  edge(40, 60, "high"),
  thick([right.at(0, 15, 20), right.at(0, 40, 60)], {
    part: "join",
    tone: "action",
  }),
  text(500, 200, "same depth,", { part: "low high", at: "start" }),
  text(500, 236, "same height", { part: "low high", at: "start" }),
];
const found: Draw = [
  front.draw,
  top.draw,
  right.draw,
  names,
  text(rx + 54, 386, "right", { part: "right" }),
  view(part, "iso", {
    at: [462, 190],
    scale: 1.25,
    part: "solid",
    hidden: false,
  }).draw,
];

/** Three parts of 80 by 60 by 60 with the same front view and top view. */
const slab = block(0, 80, 0, 60, 0, 60);
const twins: Record<"step" | "slope" | "hollow", Solid> = {
  step: [slab, cut(block(-1, 81, -1, 30, 30, 61))],
  slope: [
    slab,
    cut(
      prism(
        "x",
        [
          [-1, 29],
          [31, 61],
          [-1, 61],
        ],
        -1,
        81,
      ),
    ),
  ],
  hollow: [slab, cut(rod([-1, 0, 60], [1, 0, 0], 30, 82))],
};
const same = three(twins.step, [80, 60, 60], {
  x: 24,
  y: 350,
  scale: 1.5,
  gap: 60,
  tag: "2",
});
const twinDraw: Draw = [
  same.front.draw,
  same.top.draw,
  text(84, 386, "front", { part: "front2" }),
  text(84, 82, "top", { part: "top2" }),
  (Object.keys(twins) as (keyof typeof twins)[]).map((name, i) => {
    const x = 228 + i * 152;
    return [
      view(twins[name], "right", { at: [x, 350], scale: 1.5, part: name }).draw,
      view(twins[name], "iso", {
        at: [x - 12, 158],
        scale: 0.95,
        part: name,
        hidden: false,
      }).draw,
      text(x + 45, 386, name, { part: name, tone: "action" }),
    ];
  }),
];

const lesson: Lesson = {
  id: "lab-missing-views",
  course: "ME 1130",
  title: "Two views given, find the third",
  topics: ["Reading two views and drawing the third"],
  asked:
    "The slides have two exercises of this kind: copy the given views, and draw the top view that is missing. It is the skill of drawing three views, used backwards. We have no list of the viva.",
  recap: "board",
  stages: {
    given: {
      label:
        "The front view of a part: a wide foot with a tower on its left. Above it the top view, with two level lines across the tower. The place of the right view is empty, with a question mark.",
      draw: [front.draw, top.draw, names, empty],
    },
    faces: {
      head: ["A flat face", "Edge in", "Too small in"],
      rows: [
        ["parallel to one view", "two views", "none"],
        ["slanted to one side", "one view", "two views"],
        ["slanted to all sides", "no view", "three views"],
      ],
    },
    solve: {
      label:
        "The same two views. The front line of the tower goes from the top view to the 45 degree line and down, and its height comes over from the front view. Where both meet lies a point. The upper line gives a second point. Joined, they make a slope.",
      draw: solve,
    },
    found: {
      label:
        "All three views of the part, and its isometric picture. The right view shows the foot, and a tower whose front leans back.",
      draw: found,
    },
    twins: {
      label:
        "A front view and a top view, each a rectangle with one line across the middle. Beside them three right views that all fit: a step, a slope and a hollow curve, each with its isometric picture.",
      draw: twinDraw,
    },
    steps: {
      steps: [
        "Draw the box of the missing view",
        "Take one line, and find it in both views",
        "Carry over its depth and its height: one point",
        "Do it for every corner, then join them",
        "Check for hidden edges",
        "Sketch the part in isometric, and compare",
      ],
    },
    board: {
      points: [
        "A point has the same width in front and top view",
        "One field in a view is one face",
        "A line is an edge, or a face seen from its edge",
        "Two views give each point of the third",
        "Two views can fit several parts",
      ],
    },
  },
  scenes: [
    {
      id: "given",
      title: "A puzzle with rules",
      lines: [
        {
          say: "You get two views, and the third is missing. This is reading, and it shows if you really see the part.",
          cue: "given:front,top,asked",
        },
        {
          say: "Never guess the whole part at once. Look at one field, such as the lower one in the front view.",
          cue: "given:front",
        },
        {
          say: "Each closed field is one face. Two fields side by side never lie in one plane, or there would be no line.",
          cue: "given:top",
        },
      ],
    },
    {
      id: "faces",
      title: "What a line can mean",
      lines: [
        {
          say: "Every face shows up in every view, either as a field or as a line.",
          cue: "faces:1",
        },
        {
          say: "A face slanted to one side is a line in just one view. In the other two it is a field that is too small.",
          cue: "faces:2",
        },
        {
          say: "So a field that has no line above it, in the other view, is a hint. Something there is slanted or round.",
          cue: "faces:2",
        },
      ],
      stop: {
        question:
          "A face is a field in the front view and also a field in the top view. What do you know?",
        choices: [
          "It is upright",
          "It is level",
          "It is hidden",
          "It is slanted or curved",
        ],
        answer: 3,
        because:
          "An upright face would be a line from above, and a level one would be a line from the front.",
      },
    },
    {
      id: "solve",
      title: "Point by point",
      lines: [
        {
          say: "Draw the box of the right view first. It takes its height from the front, and its depth from the top.",
          cue: "solve:box",
        },
        {
          say: "Now take the lower line on the tower. Its depth goes around the corner, and its height is the top of the foot.",
          cue: "solve:low",
        },
        {
          say: "The upper line lies at the top of the tower. That gives a second point.",
          cue: "solve:high",
        },
        {
          say: "Between them there is one field in both views, and no other line. So join the points. It is a slope.",
          cue: "solve:join,low,high",
        },
        {
          say: "All other corners work in the same way. The foot has the whole depth, so its line runs across the box.",
          cue: "found:right,top,front",
        },
        {
          say: "At the end, check it with a quick isometric sketch.",
          cue: "found:right,solid",
        },
      ],
    },
    {
      id: "twins",
      title: "When two views are not enough",
      lines: [
        {
          say: "Look at these two views. Both are a rectangle with one line in the middle. What part is it?",
          cue: "twins:front2,top2",
        },
        {
          say: "It can be a step. It can be a slope. It can even be a hollow curve. All three have exactly these views.",
          cue: "twins:step,slope,hollow",
        },
        {
          say: "So the view that tells the shape must never be missing on a sheet. Here that is the one from the side.",
          cue: "twins:step,slope,hollow",
        },
      ],
      stop: {
        question: "Which view should you never leave out when you draw a part?",
        choices: [
          "The top view",
          "The one that shows its typical shape",
          "The right side view",
          "The one with the most dashed lines",
        ],
        answer: 1,
        because:
          "For an L shaped part it is the view with the L. The other views fit many different parts.",
      },
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Explain your way: one line, its depth, its height, and then a point.",
          cue: "steps:4",
        },
        {
          say: "Say what a field is, and what a line can be.",
          cue: "board:3",
        },
        {
          say: "And if a second answer fits too, draw it. Two right answers show that you can see.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [x, y, z] = rand.of([
      [25, 15, 40],
      [60, 35, 20],
      [45, 10, 55],
    ] as const);
    const [w, d, h] = rand.of([
      [90, 50, 70],
      [120, 40, 60],
      [75, 60, 45],
    ] as const);
    const wide = rand.of([20, 30, 40]);
    return [
      number(
        `Third angle. A corner lies ${x} mm from the left and ${z} mm above the lower edge in the front view. In the top view it lies ${y} mm above the lower edge. How far from the left edge of the right view does it lie?`,
        y,
        "mm",
        `The right view shows the depth from left to right, and the depth stands in the top view: ${y} mm. Its height is ${z} mm.`,
        0.5,
      ),
      number(
        `The front view of a part is ${w} mm wide and ${h} mm high, its right view is ${d} mm wide. How many square millimetres has the rectangle around the missing top view?`,
        w * d,
        "mm²",
        `The top view is as wide as the front view and as deep as the right view is wide: $${w} \\times ${d} = ${w * d}$ mm².`,
        0.5,
      ),
      choice(
        rand,
        `In the front view, two dashed upright lines stand ${wide} mm apart, with a chain line between them. In the top view there is a circle of ${wide} mm at the same place. What is it?`,
        [
          "A hole that runs up and down",
          "A round pin that stands on the part",
          "A hole that runs from front to back",
          "A square slot",
        ],
        "Dashed means it is inside, and the circle from above shows the direction. A pin on the part would have thick lines in front.",
      ),
      sort(
        rand,
        "Front view: a rectangle with a level line in the middle. Top view: the same. Which side views fit?",
        {
          Fits: ["An L shaped step", "A corner cut off by a slope"],
          "Does not fit": [
            "A plain square",
            "A square with a round hole in it",
          ],
        },
        "A plain square would give no line in the other views, and a hole from side to side would be dashed there.",
      ),
      order(
        rand,
        "Find the third view. Put the steps in order.",
        [
          "Draw the box of the missing view",
          "Find one edge in both given views",
          "Carry over its depth and height",
          "Join the points you found",
          "Check it with an isometric sketch",
        ],
        "The box fixes the place, then single points, and the shape comes at the end.",
      ),
      choice(
        rand,
        "Two fields lie next to each other in the top view, with a thick line between them. What must be true?",
        [
          "They are not in the same plane",
          "They have the same height",
          "One of them is a hole",
          "Both are slanted",
        ],
        "The line is an edge. If both fields were one flat face, there would be nothing to draw.",
      ),
      choice(
        rand,
        "A dashed line in the front view has no dashed or thick partner in your top view. What does that mean?",
        [
          "Your top view is missing a line",
          "The front view is wrong",
          "Hidden edges are never shown twice",
          "The part has a round face",
        ],
        "Every slot, hole or step shows up in each view in some way. If it has no partner, you forgot it.",
      ),
    ];
  },
  viva: [
    {
      ask: "Two views are given. How do you start the third?",
      say: "With its box. The height comes from the front view, and the depth from the top or the side view.",
    },
    {
      ask: "What can a thick line in a view mean?",
      say: "An edge where two faces meet, a flat face seen from its edge, or the border of a round face.",
    },
    {
      ask: "What does a closed field mean?",
      say: "One face, flat or curved. Next to it the face changes, otherwise there would be no line.",
    },
    {
      ask: "How do you recognise a slanted face?",
      say: "It is a slanted line in one view, and a field in the two others.",
    },
    {
      ask: "Are two views always enough?",
      say: "No. A step and a slope can look the same from the front and from above. Only the side view tells them apart.",
    },
    {
      ask: "When are two views enough?",
      say: "For simple round parts, or when one of the views shows the typical shape and the other its thickness.",
    },
    {
      ask: "How do you find a hidden edge?",
      say: "I look for a line in one view that has no visible partner in the other. It must be behind something.",
    },
    {
      ask: "How do you check your answer?",
      say: "I sketch the part in isometric and draw its two given views again. They must be the same.",
    },
    {
      ask: "Why is a circle in one view so helpful?",
      say: "It tells the direction of a hole or a shaft. In the other views I then look for two parallel lines with an axis.",
    },
  ],
};
export default lesson;
