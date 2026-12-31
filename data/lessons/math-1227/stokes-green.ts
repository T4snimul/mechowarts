import { box, dot, graph, path, placeIn, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  arrow3,
  camera,
  curve3,
  joined,
  small_arrow,
  sum,
  tex,
  type P2,
  type P3,
} from "./parts-math1227-b";

/** Six small loops. Inside, each edge is walked twice, once each way. */
const [cw, ch] = [140, 130];
const loops = [
  [0, 1, 2].map((i) =>
    [0, 1].map((j) => {
      const [x, y] = [130 + i * cw, 75 + j * ch];
      const [l, r, t, b] = [x + 14, x + cw - 14, y + 14, y + ch - 14];
      return [
        box(x, y, cw, ch, [], { part: "cells", tone: "soft" }),
        // Counterclockwise: right along the bottom, up on the right.
        small_arrow(l + 14, b, r - 14, b, {
          part: j === 0 ? "inner" : "outer",
        }),
        small_arrow(r, b - 14, r, t + 14, { part: i < 2 ? "inner" : "outer" }),
        small_arrow(r - 14, t, l + 14, t, {
          part: j === 1 ? "inner" : "outer",
        }),
        small_arrow(l, t + 14, l, b - 14, { part: i > 0 ? "inner" : "outer" }),
      ];
    }),
  ),
  path("M116 61h448v288h-448z", { part: "edge", tone: "action" }),
  path(
    "M328 339l16 10l-16 10M574 211l-10 -16l-10 16M352 51l-16 10l16 10M106 199l10 16l10 -16",
    {
      part: "edge",
      tone: "action",
    },
  ),
  text(582, 90, "C", { part: "edge", tone: "action", at: "start" }),
];

/** Between the parabola y = x^2 and the line y = 2x. */
const plane = {
  at: [190, 40, 300, 320] as [number, number, number, number],
  x: [0, 2.5] as P2,
  y: [0, 4.6] as P2,
};
const at = placeIn(plane);
const region = [
  graph({ ...plane, xName: "x", yName: "y", xMarks: [2], yMarks: [4] }),
  [0.3, 0.6, 0.9, 1.2, 1.5, 1.8].map((x) =>
    joined([at(x, x * x), at(x, 2 * x)], { part: "R", tone: "soft" }),
  ),
  joined(
    Array.from({ length: 41 }, (_, i) => at(i / 20, (i / 20) ** 2)),
    { part: "c1", tone: "action" },
  ),
  joined([at(2, 4), at(0, 0)], { part: "c2", tone: "action" }),
  small_arrow(
    ...at(1.3, 1.69),
    ...at(1.42, 2.0164),
    { part: "c1", tone: "action" },
    18,
  ),
  small_arrow(...at(1.1, 2.2), ...at(1, 2), { part: "c2", tone: "action" }, 18),
  text(...at(1.75, 1.75), "y = x^2", {
    part: "c1",
    tone: "action",
    at: "start",
  }),
  text(at(1.55, 0)[0] - 18, at(0, 3.4)[1], "y = 2x", {
    part: "c2",
    tone: "action",
    at: "end",
  }),
];

/** Half a sphere over the circle C, with normals and the way round. */
const eye = camera(35, 26, 78, [320, 275]);
const cap = (up: number, t: number): P3 => [
  2 * Math.cos(up) * Math.cos(t),
  2 * Math.cos(up) * Math.sin(t),
  2 * Math.sin(up),
];
const out = (up: number, t: number, look: object) => {
  const a = cap(up, t);
  return [
    dot(...eye(a), look),
    arrow3(eye, a, a.map((v) => v * 1.45) as P3, look),
  ];
};
const front = (35 * Math.PI) / 180;
const half = [
  curve3(
    eye,
    (t) => cap(0, t),
    0,
    2 * Math.PI,
    { part: "C", tone: "action" },
    64,
  ),
  [0.5, 1].map((up) =>
    curve3(eye, (t) => cap(up, t), 0, 2 * Math.PI, { part: "S", tone: "soft" }),
  ),
  // The outline of the ball, as the eye sees it.
  curve3(
    eye,
    (t) => {
      const [s, c] = [
        Math.sin((26 * Math.PI) / 180),
        Math.cos((26 * Math.PI) / 180),
      ];
      const [a, b] = [2 * Math.cos(t), 2 * Math.sin(t)];
      return [
        -a * Math.sin(front) - b * s * Math.cos(front),
        a * Math.cos(front) - b * s * Math.sin(front),
        b * c,
      ];
    },
    0,
    Math.PI,
    { part: "S" },
  ),
  out(Math.PI / 2, 0, { part: "n", tone: "action" }),
  out(0.6, front + 1.25, { part: "n", tone: "action" }),
  [-0.35, 0.55].map((d) =>
    arrow3(eye, cap(0, front + d), cap(0, front + d + 0.16), {
      part: "C",
      tone: "action",
    }),
  ),
  text(eye([0, 0, 2.9])[0] + 20, eye([0, 0, 2.9])[1] + 8, "n", {
    part: "n",
    tone: "action",
    at: "start",
  }),
  text(110, 150, "S", { part: "S" }),
  text(150, 350, "C", { part: "C", tone: "action" }),
];

const lesson: Lesson = {
  id: "stokes-green",
  course: "Math 1227",
  title: "The theorems of Green and Stokes",
  topics: ["Stokes theorem", "Green theorem and Gauss theorem"],
  asked:
    "In the finals of 2016, 2018 and 2021 to 2024, for 5 or 6 marks. Four of them ask to verify one of the theorems for a given field, two ask to state and prove the theorem of Stokes.",
  recap: "write",
  stages: {
    loops: {
      label:
        "A region cut into six cells. Around each cell run four arrows, counterclockwise. At each inner edge two arrows go in opposite directions. A teal line follows the outer edge.",
      draw: loops,
    },
    region: {
      label:
        "The region between the parabola y equals x squared and the line y equals two x, from the origin to the point two, four. The way goes up along the parabola and back along the line.",
      draw: region,
    },
    half: {
      label:
        "Half a sphere S over the circle C. Two normals point out of it. The circle is followed counterclockwise, as seen from above.",
      draw: half,
    },
    green: {
      steps: [
        "$N_x - M_y = 2x - x = x$",
        "$\\int_0^2 x\\,(2x-x^2)\\,dx = \\frac{16}{3} - 4 = \\frac43$",
        "Up, $y = x^2$, $dy = 2x\\,dx$: $\\int_0^2(x^3+2x^3)\\,dx = 12$",
        "Back, $y = 2x$, $dy = 2\\,dx$: $\\int_2^0(2x^2+2x^2)\\,dx = -\\frac{32}{3}$",
        "$12 - \\frac{32}{3} = \\frac43$. Both sides are equal",
      ],
    },
    proof: {
      steps: [
        "$\\nabla\\times(F_1\\hat i) = \\frac{\\partial F_1}{\\partial z}\\hat j - \\frac{\\partial F_1}{\\partial y}\\hat k$",
        "On $z = f(x,y)$: $\\hat n\\perp\\hat j + f_y\\hat k$, so $\\hat n\\cdot\\hat j = -f_y\\,\\hat n\\cdot\\hat k$",
        "With $G(x,y) = F_1(x,y,f)$ it becomes $-\\iint_R\\frac{\\partial G}{\\partial y}\\,dx\\,dy$",
        "Green: this is $\\oint G\\,dx = \\oint_C F_1\\,dx$",
        "The same for $F_2\\hat j$ and $F_3\\hat k$. Add all three",
      ],
    },
    stokes: {
      steps: [
        "$\\nabla\\times\\vec F = -z\\,\\hat j + 3\\hat k$, $\\;\\hat n = \\frac12(x\\hat i + y\\hat j + z\\hat k)$",
        "$dS = \\dfrac{dx\\,dy}{\\hat n\\cdot\\hat k} = \\dfrac{2}{z}\\,dx\\,dy$",
        "$\\iint_R(3-y)\\,dx\\,dy = 3\\cdot4\\pi = 12\\pi$",
        "On $C$: $x = 2\\cos t$, $y = 2\\sin t$, $z = 0$",
        "$\\int_0^{2\\pi}(8\\sin^2t + 4\\cos^2t)\\,dt = 12\\pi$",
      ],
    },
    write: {
      steps: [
        "Sketch the region or surface, and mark the direction of $C$",
        "Green: $\\oint M\\,dx + N\\,dy = \\iint_R(N_x-M_y)\\,dx\\,dy$",
        "Stokes: $\\oint_C\\vec F\\cdot d\\vec r = \\iint_S(\\nabla\\times\\vec F)\\cdot\\hat n\\,dS$",
        "Line side: each piece of $C$ with its own limits",
        "Compare both sides, and say that they are equal",
      ],
    },
  },
  scenes: [
    {
      id: "loops",
      title: "Many small loops",
      lines: [
        {
          say: "Curl is the way around a small loop, for each unit of area. Now fill a whole region with small loops.",
          cue: "loops:cells,inner,outer",
        },
        {
          say: "At an inner edge, two loops run in opposite directions. So these parts cancel.",
          cue: "loops:cells,inner",
        },
        {
          say: "Only the outer edge is left. So the curl inside gives the integral around the edge.",
          cue: "loops:outer,edge",
        },
        {
          say: "In the plane this is the theorem of Green. C runs counterclockwise, with the region on its left.",
          text: "In the plane this is the theorem of Green. $C$ runs counterclockwise, with the region on its left.",
          cue: "loops:edge",
          formula:
            "\\begin{gathered}\\textstyle\\oint_C M\\,dx + N\\,dy\\\\= \\textstyle\\iint_R\\left(\\tfrac{\\partial N}{\\partial x} - \\tfrac{\\partial M}{\\partial y}\\right)dx\\,dy\\end{gathered}",
        },
      ],
    },
    {
      id: "green",
      title: "Verify Green's theorem",
      lines: [
        {
          say: "Take the region between a parabola and a line. First find where they meet: at zero, and at x equals two.",
          text: "Take the region between a parabola and a line. First find where they meet: at $x = 0$ and at $x = 2$.",
          cue: "region",
          formula: "\\oint_C xy\\,dx + x^2\\,dy",
        },
        {
          say: "The area side: subtract the derivatives, and integrate from the parabola up to the line.",
          cue: "green:2",
        },
        {
          say: "The line side has two pieces. Counterclockwise means: out along the lower curve, and back along the upper one.",
          cue: "region:c1,c2",
        },
        {
          say: "On each piece, write y and dy in terms of x. On the way back, x runs from two to zero.",
          text: "On each piece, write $y$ and $dy$ in terms of $x$. On the way back, $x$ runs from 2 to 0.",
          cue: "green:4",
        },
        {
          say: "Add both pieces. It is the same number as before.",
          cue: "green:5",
        },
      ],
      stop: {
        question:
          "$C$ runs counterclockwise around a region with the area 5. What is $\\oint_C x\\,dy - y\\,dx$?",
        say: "C runs counterclockwise around a region with the area five. What is this integral?",
        choices: ["$10$", "$5$", "$0$", "$-10$"],
        answer: 0,
        because:
          "Here $M = -y$ and $N = x$, so $N_x - M_y = 1 + 1 = 2$. Twice the area is 10. That is why $\\frac12\\oint x\\,dy - y\\,dx$ gives an area.",
      },
    },
    {
      id: "stokes",
      title: "Lift it into space",
      lines: [
        {
          say: "Now bend the region into a surface in space. It is open, and its edge is a closed curve C.",
          text: "Now bend the region into a surface in space. It is open, and its edge is a closed curve $C$.",
          cue: "half:S,C",
          formula:
            "\\oint_C\\vec F\\cdot d\\vec r = \\iint_S(\\nabla\\times\\vec F)\\cdot\\hat n\\,dS",
        },
        {
          say: "The directions belong together. When the fingers of the right hand follow C, the thumb shows the normal.",
          text: "The directions belong together. When the fingers of the right hand follow $C$, the thumb shows $\\hat n$.",
          cue: "half:C,n",
        },
        {
          say: "To prove it, take only the first part of F. A step along the surface lies at a right angle to n. That removes the j term.",
          text: "To prove it, take only $F_1$. A step along the surface lies at a right angle to $\\hat n$. That removes the $\\hat j$ term.",
          cue: "proof:2",
        },
        {
          say: "What is left is an integral over the flat shadow R. There Green turns it into the integral around the edge.",
          text: "What is left is an integral over the flat shadow $R$. There Green turns it into the integral around the edge.",
          cue: "proof:5",
        },
      ],
      stop: {
        question:
          "Two surfaces have the same edge $C$: half a sphere and a flat disk. Which has the bigger flux of $\\nabla\\times\\vec F$?",
        say: "Two surfaces have the same edge: half a sphere and a flat disk. Which has the bigger flux of the curl?",
        choices: [
          "The half sphere, it is bigger",
          "The disk, it is flat",
          "Neither: both equal $\\oint_C\\vec F\\cdot d\\vec r$",
          "It depends on the radius",
        ],
        answer: 2,
        because:
          "With normals on the same side, both have the same edge and the same direction around it. So you may take the disk when you only need the value.",
      },
    },
    {
      id: "verify",
      title: "Verify Stokes' theorem",
      lines: [
        {
          say: "Here is one on half a sphere with the radius two. The normal is the position vector, divided by two.",
          cue: "stokes:1",
          formula: "\\vec F = -2y\\,\\hat i + x\\,\\hat j + xz\\,\\hat k",
        },
        {
          say: "Project the surface on the x y plane. The dot product with k gives d S. Then z cancels.",
          text: "Project the surface on the $xy$ plane. $\\hat n\\cdot\\hat k$ gives $dS$. Then $z$ cancels.",
          cue: "stokes:3",
        },
        {
          say: "Minus y gives zero over a full circle, because of its symmetry. So three times the area is left.",
          text: "$-y$ gives zero over a full circle, because of its symmetry. So three times the area is left.",
          cue: "stokes:3",
        },
        {
          say: "On the edge z is zero. Go around once, and it is twelve pi again.",
          text: "On the edge $z = 0$. Go around once, and it is $12\\pi$ again.",
          cue: "stokes:5",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Sketch it first, and mark the direction. A wrong direction changes the sign.",
          cue: "write:1",
        },
        {
          say: "Green is for a flat region. Stokes is for an open surface, and Gauss for a closed one.",
          cue: "write:3",
        },
        {
          say: "Do both sides, piece by piece, and compare them.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [a, b] = rand.of([
      [2, 5],
      [1, 4],
      [3, 1],
      [5, 3],
    ]);
    const [w, h] = rand.of([
      [2, 3],
      [4, 2],
      [3, 5],
    ]);
    const m = rand.of([3, 4, 6]);
    const [c, R] = rand.of([
      [3, 2],
      [2, 3],
      [5, 1],
    ]);
    const k = rand.of([3, 4, 5]);
    return [
      number(
        `$C$ runs counterclockwise around a rectangle with the sides ${w} and ${h}. How big is $\\oint_C ${sum([[a, "y"]])}\\,dx + ${sum([[b, "x"]])}\\,dy$?`,
        (b - a) * w * h,
        "",
        `$N_x - M_y = ${b} - ${a} = ${b - a}$. Times the area $${w * h}$: ${(b - a) * w * h}.`,
      ),
      number(
        `$C$ runs counterclockwise around the region between $y = x^2$ and $y = ${m}x$. Use Green's theorem for $\\oint_C xy\\,dx + x^2\\,dy$. Round to two decimals.`,
        m ** 4 / 12,
        "",
        `$N_x - M_y = 2x - x = x$. The curves meet at $x = 0$ and $x = ${m}$, so $\\int_0^{${m}}x(${m}x - x^2)\\,dx = ${tex(m ** 4 / 3)} - ${tex(m ** 4 / 4)} = ${tex(m ** 4 / 12)}$.`,
      ),
      number(
        `$\\vec F = -y\\,\\hat i + ${sum([[c - 1, "x"]])}\\,\\hat j$. $S$ is an open surface over the $xy$ plane. Its edge is the circle $x^2+y^2 = ${R * R}$ in that plane, and its normal points up. The flux of $\\nabla\\times\\vec F$ through $S$ is $N\\pi$. What is $N$?`,
        c * R * R,
        "",
        `$\\nabla\\times\\vec F = (${c - 1} + 1)\\hat k = ${c}\\hat k$. The flat disk has the same edge, so the flux is $${c}\\cdot${R === 1 ? "" : R * R}\\pi$.`,
      ),
      choice(
        rand,
        `Seen from above, $C$ runs **clockwise** around a circle in the $xy$ plane with the area ${k}. $\\nabla\\times\\vec F = 2\\hat k$ everywhere. How big is $\\oint_C\\vec F\\cdot d\\vec r$?`,
        [`$${-2 * k}$`, `$${2 * k}$`, "$0$", `$${-k}$`],
        `Clockwise belongs to the normal $-\\hat k$. So $2\\hat k\\cdot(-\\hat k)\\cdot${k} = ${-2 * k}$.`,
      ),
      sort(
        rand,
        "Which theorem fits best?",
        {
          Green: [
            "$\\oint M\\,dx + N\\,dy$ around a flat region",
            "The area of a region from a walk along its edge",
          ],
          Stokes: [
            "$\\oint\\vec F\\cdot d\\vec r$ around a triangle in space",
            "The flux of $\\nabla\\times\\vec F$ through an open bowl",
          ],
          Gauss: [
            "The flux of $\\vec F$ out of a cube",
            "$\\iiint\\nabla\\cdot\\vec F\\,dV$ over a cylinder",
          ],
        },
        "Look at the edge. A closed surface has none, so it needs Gauss. An open surface has the edge $C$.",
      ),
      order(
        rand,
        "Verify Green's theorem for a region between two curves. What comes first?",
        [
          "Find where the two curves meet",
          "Mark the counterclockwise direction on each piece of $C$",
          "Integrate along each piece and add them",
          "Compare the sum with the double integral over the region",
        ],
        "The points where they meet are the limits of every integral that follows.",
      ),
    ];
  },
  written: [
    (rand) => {
      const m = rand.of([2, 3]);
      const p = m ** 5;
      return {
        ask: `Verify Green's theorem in the plane for $\\oint_C (y^2 + x)\\,dx + 3xy\\,dy$, where $C$ is the boundary of the region between $y = x^2$ and $y = ${m}x$.`,
        guide: [
          [
            1,
            `The curves meet at $(0,0)$ and $(${m},${m * m})$. Sketch with the counterclockwise direction: up along the parabola, back along the line`,
          ],
          [
            1,
            `$y = x^2$: $\\int_0^{${m}}(x^4 + x + 6x^4)\\,dx = \\frac{7\\cdot${p}}{5} + \\frac{${m * m}}{2} = ${tex((7 * p) / 5 + (m * m) / 2)}$`,
          ],
          [
            1,
            `$y = ${m}x$: $\\int_{${m}}^0(${m * m}x^2 + x + ${3 * m * m}x^2)\\,dx = -${tex((4 * p) / 3 + (m * m) / 2)}$. The sum is $${tex(p / 15)}$`,
          ],
          [
            2,
            `$N_x - M_y = 3y - 2y = y$, and $\\int_0^{${m}}\\int_{x^2}^{${m}x}y\\,dy\\,dx = \\frac12\\int_0^{${m}}(${m * m}x^2 - x^4)\\,dx = ${tex(p / 15)}$. Both are equal, so the theorem is verified`,
          ],
        ],
      };
    },
    (rand) => {
      const R = rand.of([1, 2, 3]);
      const q = R * R;
      const r = R === 1 ? "" : String(R);
      return {
        ask: `Verify Stokes' theorem for $\\vec F = (z - y)\\hat i + 2x\\,\\hat j + xy\\,\\hat k$, where $S$ is the part of $z = ${q} - x^2 - y^2$ above the $xy$ plane, with its normal pointing up.`,
        guide: [
          [
            1,
            "$\\nabla\\times\\vec F = x\\,\\hat i + (1 - y)\\hat j + 3\\hat k$",
          ],
          [
            1,
            "$\\hat n\\,dS = (2x\\,\\hat i + 2y\\,\\hat j + \\hat k)\\,dx\\,dy$, so the integrand is $2x^2 + 2y - 2y^2 + 3$",
          ],
          [
            1,
            `Over the disk $x^2+y^2\\le${q}$ the first three terms give 0 by symmetry. Left: $3\\cdot${sum([[q, "\\pi"]])} = ${3 * q}\\pi$`,
          ],
          [
            1,
            `$C$: $x = ${r}\\cos t$, $y = ${r}\\sin t$, $z = 0$, counterclockwise. $\\oint -y\\,dx + 2x\\,dy = \\int_0^{2\\pi}${q === 1 ? "" : q}(\\sin^2t + 2\\cos^2t)\\,dt$`,
          ],
          [1, `$= ${q === 1 ? "" : q}(\\pi + 2\\pi) = ${3 * q}\\pi$. Verified`],
        ],
      };
    },
    () => ({
      ask: "State the theorem of Stokes and prove it for a surface that can be written as $z = f(x,y)$, and in the same way for the other two axes.",
      guide: [
        [
          1,
          "$S$ is open and has the closed edge $C$, $\\vec F$ has continuous derivatives, $\\hat n$ fits the direction of $C$ by the right hand rule: $\\oint_C\\vec F\\cdot d\\vec r = \\iint_S(\\nabla\\times\\vec F)\\cdot\\hat n\\,dS$",
        ],
        [
          1,
          "$\\nabla\\times(F_1\\hat i)\\cdot\\hat n = \\dfrac{\\partial F_1}{\\partial z}\\hat n\\cdot\\hat j - \\dfrac{\\partial F_1}{\\partial y}\\hat n\\cdot\\hat k$",
        ],
        [
          1,
          "$\\partial\\vec r/\\partial y = \\hat j + f_y\\hat k$ is a tangent, so $\\hat n\\cdot\\hat j = -f_y\\,\\hat n\\cdot\\hat k$",
        ],
        [
          1,
          "With $G(x,y) = F_1(x,y,f)$: $G_y = \\dfrac{\\partial F_1}{\\partial y} + \\dfrac{\\partial F_1}{\\partial z}f_y$. With $\\hat n\\cdot\\hat k\\,dS = dx\\,dy$ the integral is $-\\iint_R G_y\\,dx\\,dy$",
        ],
        [
          1,
          "Green's theorem in the plane: $-\\iint_R G_y\\,dx\\,dy = \\oint G\\,dx = \\oint_C F_1\\,dx$",
        ],
        [
          1,
          "The same for $F_2\\hat j$ and $F_3\\hat k$. Add the three results",
        ],
      ],
      figure: {
        label:
          "The open surface S with its edge C, its normals and the direction around C.",
        draw: half,
      },
    }),
  ],
  past: {
    test: [],
    final: [
      "b73c0105-89bf-4738-9113-8f2a62974fac",
      "d02d54fc-2f50-442e-a0d3-ace7a1e6ab79",
      "e8b8b7ac-023c-4ecd-b383-8937044d5e2f",
      "b7027732-e7ad-4867-bed9-1342dadee73e",
      "ac34230c-5bc1-4fbd-a0b6-5d45570da042",
    ],
  },
};
export default lesson;
