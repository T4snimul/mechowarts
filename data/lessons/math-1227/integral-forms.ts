import {
  arrow,
  box,
  circle,
  dot,
  line,
  path,
  placeIn,
  text,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  arrow3,
  camera,
  cut,
  evenFrame,
  field,
  joined,
  small_arrow,
  type P3,
} from "./parts-math1227-b";

/** A small cube around the point P, with the normals of the faces we see. */
const eye = camera(35, 26, 170, [330, 300]);
const side = (points: P3[], part = "cube") =>
  joined(points.map(eye), { part }, true);
const cube = [
  side([
    [0, 0, 1],
    [1, 0, 1],
    [1, 1, 1],
    [0, 1, 1],
  ]),
  side([
    [1, 0, 0],
    [1, 1, 0],
    [1, 1, 1],
    [1, 0, 1],
  ]),
  side([
    [0, 1, 0],
    [1, 1, 0],
    [1, 1, 1],
    [0, 1, 1],
  ]),
  (
    [
      [
        [0.5, 0.5, 1],
        [0.5, 0.5, 1.6],
      ],
      [
        [0.5, 1, 0.5],
        [0.5, 1.75, 0.5],
      ],
      [
        [1, 0.5, 0.5],
        [2, 0.5, 0.5],
      ],
    ] as [P3, P3][]
  ).map(([a, b]) => [
    dot(...eye(a), { part: "normals", tone: "action" }),
    arrow3(eye, a, b, { part: "normals", tone: "action" }),
  ]),
  text(eye([0.5, 0.5, 1.6])[0] + 20, eye([0.5, 0.5, 1.6])[1] + 4, "n", {
    part: "normals",
    tone: "action",
    at: "start",
  }),
  text(490, 384, "ΔV", { part: "cube", at: "start" }),
];

/** A block under water. The pressure pushes on it from all sides. */
const push = (y: number) => 26 + (y - 60) * 0.24;
const pressure = [
  path("M60 60H620", { part: "water", tone: "soft" }),
  path("M90 76h60M200 76h60M420 76h60M530 76h60", {
    part: "water",
    tone: "soft",
  }),
  box(260, 150, 160, 150, "", { part: "block" }),
  [180, 225, 270].map((y) => [
    small_arrow(260 - push(y) - 4, y, 256, y, { part: "sides" }),
    small_arrow(420 + push(y) + 4, y, 424, y, { part: "sides" }),
  ]),
  [290, 340, 390].map((x) => [
    small_arrow(x, 146 - push(150), x, 146, { part: "top" }),
    small_arrow(
      x,
      304 + push(300),
      x,
      304,
      { part: "bottom", tone: "action" },
      14,
    ),
  ]),
  text(120, 225, "p", { part: "sides" }),
  arrow(570, 270, 570, 150, { part: "net", tone: "action" }),
  text(570, 304, "total", { part: "net", tone: "action" }),
];

/** One small loop in a field that turns. */
const frame = evenFrame(340, 205, 82, [-3, 3], [-2.4, 2.4]);
const at = placeIn(frame);
const loop = [
  field(frame, (x, y) => [-y, x], [-2.7, -1.6, 1.6, 2.7], [-1.9, 0, 1.9], 0.3, {
    part: "field",
    tone: "soft",
  }),
  field(frame, (x, y) => [-y, x], [0], [-1.9, 1.9], 0.3, {
    part: "field",
    tone: "soft",
  }),
  circle(340, 205, 82, [], { part: "loop", tone: "action" }),
  [0, 1, 2, 3].map((k) => {
    const t = (k * Math.PI) / 2 + 0.7;
    return small_arrow(
      ...at(Math.cos(t), Math.sin(t)),
      ...at(Math.cos(t) - 0.42 * Math.sin(t), Math.sin(t) + 0.42 * Math.cos(t)),
      { part: "loop", tone: "action" },
      14,
    );
  }),
  line(340, 205, 422, 205, { part: "size", dashed: true }),
  dot(340, 205, { part: "size" }),
  text(382, 184, "a", { part: "size" }),
];

const lesson: Lesson = {
  id: "integral-forms",
  course: "Math 1227",
  title: "Gradient, divergence and curl as integrals",
  topics: ["Integral forms of gradient", "Divergence and curl"],
  asked:
    "No paper of the bank asks for the integral forms themselves, so they stay short here. The two proofs at the end came in the final of 2018, for 4 marks.",
  recap: "write",
  stages: {
    cube: {
      label:
        "A small cube with the volume delta V. On each of the three faces that we see stands an arrow n, straight out of the cube.",
      draw: cube,
    },
    pressure: {
      label:
        "A block under water. Arrows of the pressure push on all sides. They are longer at the bottom than at the top. In total the water pushes the block up.",
      draw: pressure,
    },
    loop: {
      label:
        "A circle with the radius a in a flow that turns counterclockwise. The circle is followed in the same direction.",
      draw: loop,
    },
    forms: {
      head: ["On the skin, collect", "Per volume it gives"],
      rows: [
        ["$\\phi\\,\\hat n\\,dS$", "$\\nabla\\phi$, a vector"],
        ["$\\vec F\\cdot\\hat n\\,dS$", "$\\nabla\\cdot\\vec F$, a number"],
        ["$\\hat n\\times\\vec F\\,dS$", "$\\nabla\\times\\vec F$, a vector"],
      ],
    },
    test: {
      steps: [
        "A cube with the side $h$, from $x$ to $x+h$",
        "Right face: ${+(x+h)^2\\cdot h^2}$",
        "Left face: ${-x^2\\cdot h^2}$. The others: 0",
        "Total: ${(2xh+h^2)\\,h^2}$. Divide by $h^3$: ${2x+h}$",
        "Let $h\\to0$: ${2x = \\nabla\\cdot\\vec F}$",
      ],
    },
    turn: {
      steps: [
        "$\\vec F = -y\\,\\hat i + x\\,\\hat j$ runs along the circle, with the size $a$",
        "$\\oint\\vec F\\cdot d\\vec r = a\\cdot2\\pi a = 2\\pi a^2$",
        "Divide by the area: $\\dfrac{2\\pi a^2}{\\pi a^2} = 2$",
        "Check: $\\nabla\\times\\vec F = 2\\hat k$",
      ],
    },
    curlGrad: {
      steps: [
        "The $\\hat i$ part: $\\dfrac{\\partial}{\\partial y}\\dfrac{\\partial\\phi}{\\partial z} - \\dfrac{\\partial}{\\partial z}\\dfrac{\\partial\\phi}{\\partial y} = 0$",
        "The $\\hat j$ and $\\hat k$ parts in the same way",
        "So $\\nabla\\times(\\nabla\\phi) = \\vec 0$",
      ],
    },
    divCurl: {
      steps: [
        "$\\dfrac{\\partial}{\\partial x}\\left(\\dfrac{\\partial A_3}{\\partial y} - \\dfrac{\\partial A_2}{\\partial z}\\right)$",
        "$+\\dfrac{\\partial}{\\partial y}\\left(\\dfrac{\\partial A_1}{\\partial z} - \\dfrac{\\partial A_3}{\\partial x}\\right)$",
        "$+\\dfrac{\\partial}{\\partial z}\\left(\\dfrac{\\partial A_2}{\\partial x} - \\dfrac{\\partial A_1}{\\partial y}\\right)$",
        "Each mixed derivative stands there twice, once with $+$ and once with $-$",
      ],
    },
    write: {
      steps: [
        "$\\nabla\\phi = \\lim\\dfrac{1}{\\Delta V}\\oiint\\phi\\,\\hat n\\,dS$",
        "$\\nabla\\cdot\\vec F = \\lim\\dfrac{1}{\\Delta V}\\oiint\\vec F\\cdot\\hat n\\,dS$",
        "$\\nabla\\times\\vec F = \\lim\\dfrac{1}{\\Delta V}\\oiint\\hat n\\times\\vec F\\,dS$",
        "$\\nabla\\times(\\nabla\\phi) = \\vec 0$, $\\;\\nabla\\cdot(\\nabla\\times\\vec A) = 0$",
      ],
    },
  },
  scenes: [
    {
      id: "skin",
      title: "Without any axes",
      lines: [
        {
          say: "We found the divergence with x, y and z. But water does not know our axes. So there must be a way without them.",
          text: "We found the divergence with $x$, $y$ and $z$. But water does not know our axes. So there must be a way without them.",
          cue: "cube:cube",
        },
        {
          say: "Take a small volume around a point. Add up the flow through its skin, with the normal pointing out.",
          cue: "cube:cube,normals",
        },
        {
          say: "Divide by the volume, and let the volume shrink to the point. This is the divergence.",
          cue: "cube:cube,normals",
          formula:
            "\\nabla\\cdot\\vec F = \\lim\\limits_{\\Delta V\\to0}\\dfrac{1}{\\Delta V}\\oiint\\vec F\\cdot\\hat n\\,dS",
        },
      ],
    },
    {
      id: "test",
      title: "Does it agree?",
      lines: [
        {
          say: "Test it with a field along x. Only the left and the right face of a small cube count.",
          text: "Test it with a field along $x$. Only the left and the right face of a small cube count.",
          cue: "test:3",
          formula: "\\vec F = x^2\\,\\hat i",
        },
        {
          say: "Divide by the volume. When the cube shrinks, two x is left. That is what the derivative gives too.",
          text: "Divide by the volume. When the cube shrinks, $2x$ is left. That is what the derivative gives too.",
          cue: "test:5",
        },
      ],
      stop: {
        question:
          "A tiny cube has the volume $0.001$. The flux of $\\vec F$ out of it is $0.004$. About how big is $\\nabla\\cdot\\vec F$ there?",
        say: "A tiny cube has this volume, and this flux goes out of it. About how big is the divergence there?",
        choices: ["$4$", "$0.004$", "$0.000004$", "$0.25$"],
        answer: 0,
        because:
          "Divergence is flux for each unit of volume: $0.004 / 0.001 = 4$. The flux itself gets smaller with the cube, but this ratio does not.",
      },
    },
    {
      id: "all",
      title: "The other two",
      lines: [
        {
          say: "The gradient has the same form. Think of a block under water. The pressure pushes harder at the bottom.",
          cue: "pressure:water,block,sides,top,bottom",
          formula:
            "\\nabla\\phi = \\lim\\limits_{\\Delta V\\to0}\\dfrac{1}{\\Delta V}\\oiint\\phi\\,\\hat n\\,dS",
        },
        {
          say: "So the pushes do not cancel. What is left for each unit of volume is minus the gradient of the pressure.",
          text: "So the pushes do not cancel. What is left for each unit of volume is $-\\nabla p$.",
          cue: "pressure:block,bottom,top,net",
        },
        {
          say: "For the curl, take the cross product of the normal and the field. All three follow one pattern.",
          cue: "forms",
          formula: "",
        },
        {
          say: "There is a second form for the curl. Go once around a small loop, and divide by its area.",
          cue: "loop:loop,field",
          formula:
            "\\hat n\\cdot(\\nabla\\times\\vec F) = \\lim\\limits_{\\Delta S\\to0}\\dfrac{1}{\\Delta S}\\oint\\vec F\\cdot d\\vec r",
        },
        {
          say: "In this flow a circle gives two pi a squared. Divide by its area, and two is left: the curl.",
          text: "In this flow a circle gives $2\\pi a^2$. Divide by its area, and 2 is left: the curl.",
          cue: "turn",
        },
      ],
    },
    {
      id: "zero",
      title: "Two that are always zero",
      lines: [
        {
          say: "Now two short proofs. First, a gradient never has curl.",
          cue: "curlGrad:0",
          formula: "\\nabla\\times(\\nabla\\phi) = \\vec 0",
        },
        {
          say: "Each part is a difference of mixed derivatives. When they are continuous, their order does not matter, so each part is zero.",
          cue: "curlGrad:3",
        },
        {
          say: "Second, a curl never has divergence. Write out the curl of A, and differentiate each part.",
          text: "Second, a curl never has divergence. Write out the curl of $\\vec A$, and differentiate each part.",
          cue: "divCurl:3",
          formula: "\\nabla\\cdot(\\nabla\\times\\vec A) = 0",
        },
        {
          say: "Six terms come out. They cancel in three pairs.",
          cue: "divCurl:4",
        },
      ],
      stop: {
        question: "Which of these is **not** always zero?",
        say: "Which of these is not always zero?",
        choices: [
          "$\\nabla\\cdot(\\nabla\\times\\vec A)$",
          "$\\nabla\\times(\\nabla\\phi)$",
          "$\\nabla\\cdot(\\nabla\\phi)$",
          "$\\oint\\nabla\\phi\\cdot d\\vec r$",
        ],
        answer: 2,
        because:
          "$\\nabla\\cdot(\\nabla\\phi) = \\nabla^2\\phi$. For $\\phi = x^2$ it is 2. The others are zero: two by the proofs, and the loop because it ends where it began.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Collect on the skin of a small volume, divide by the volume, and take the limit.",
          cue: "write:0",
        },
        {
          say: "Phi times n gives the gradient. F dot n gives the divergence. N cross F gives the curl.",
          text: "$\\phi\\,\\hat n$ gives the gradient, $\\vec F\\cdot\\hat n$ the divergence, and $\\hat n\\times\\vec F$ the curl.",
          cue: "write:3",
        },
        {
          say: "For the two proofs, write out the parts, and say that mixed derivatives are equal when they are continuous.",
          cue: "write:4",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [h, volume] = rand.of([
      [0.1, 0.001],
      [0.2, 0.008],
      [0.5, 0.125],
    ]);
    const div = rand.of([3, 6, -2, -4]);
    const area = rand.of([0.02, 0.04, 0.05]);
    const curl = rand.of([3, 5, 7]);
    const [slope, size] = rand.of([
      [3, 4],
      [5, 2],
      [2, 7],
    ]);
    return [
      number(
        `The flux of $\\vec F$ out of a tiny cube with the side ${h} is ${cut(div * volume, 4)}. About how big is $\\nabla\\cdot\\vec F$ there?`,
        div,
        "",
        `The volume is $${h}^3 = ${volume}$. Flux per volume: $${cut(div * volume, 4)} / ${volume} = ${div}$.${div < 0 ? " It is negative: more flows in than out." : ""}`,
      ),
      number(
        `Around a tiny loop in the $xy$ plane with the area ${area}, $\\oint\\vec F\\cdot d\\vec r = ${cut(curl * area, 3)}$, counterclockwise. About how big is the $z$ part of $\\nabla\\times\\vec F$?`,
        curl,
        "",
        `Circulation per area: $${cut(curl * area, 3)} / ${area} = ${curl}$. The normal of the loop is $\\hat k$.`,
      ),
      number(
        `$\\phi = ${slope}x$. A solid has the volume ${size}. How big is the $x$ part of $\\oiint\\phi\\,\\hat n\\,dS$ over its whole surface?`,
        slope * size,
        "",
        `Per volume the integral gives $\\nabla\\phi = ${slope}\\hat i$. This is the same everywhere, so the whole solid gives $${slope}\\cdot${size} = ${slope * size}$.`,
      ),
      choice(
        rand,
        "What do you collect on the skin of a small volume to get $\\nabla\\times\\vec F$?",
        [
          "$\\hat n\\times\\vec F\\,dS$",
          "$\\vec F\\times\\hat n\\,dS$",
          "$\\vec F\\cdot\\hat n\\,dS$",
          "$\\phi\\,\\hat n\\,dS$",
        ],
        "$\\hat n$ stands where $\\nabla$ stands, in the same order. $\\vec F\\times\\hat n$ would give minus the curl.",
      ),
      sort(
        rand,
        "What is it, for any smooth $\\phi$ and $\\vec A$?",
        {
          "Always zero": [
            "$\\nabla\\times(\\nabla\\phi)$",
            "$\\nabla\\cdot(\\nabla\\times\\vec A)$",
          ],
          "Not always zero": [
            "$\\nabla\\cdot(\\nabla\\phi)$",
            "$\\nabla(\\nabla\\cdot\\vec A)$",
          ],
          "Makes no sense": [
            "$\\nabla\\times(\\nabla\\cdot\\vec A)$",
            "$\\nabla\\cdot(\\nabla\\cdot\\vec A)$",
          ],
        },
        "$\\nabla\\cdot\\vec A$ is a number at each point. A number has a gradient, but no curl and no divergence.",
      ),
      order(
        rand,
        "Find the divergence of $F_1(x)\\,\\hat i$ from a small box. What comes first?",
        [
          "Take the flux through the two faces across the $x$ axis",
          "Subtract: $F_1(x+\\Delta x) - F_1(x)$, times the area $\\Delta y\\,\\Delta z$",
          "Divide by $\\Delta V = \\Delta x\\,\\Delta y\\,\\Delta z$",
          "Let $\\Delta x\\to0$, and $dF_1/dx$ is left",
        ],
        "The area cancels, and the definition of the derivative is left.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Prove for a scalar $\\phi$ and a vector $\\vec A$ with continuous second derivatives: (i) $\\operatorname{curl}(\\operatorname{grad}\\phi) = \\vec 0$, (ii) $\\operatorname{div}(\\operatorname{curl}\\vec A) = 0$.",
      guide: [
        [
          1,
          "(i) Write the determinant with $\\partial\\phi/\\partial x$, $\\partial\\phi/\\partial y$, $\\partial\\phi/\\partial z$ in its last row",
        ],
        [
          1,
          "$\\left(\\dfrac{\\partial^2\\phi}{\\partial y\\partial z} - \\dfrac{\\partial^2\\phi}{\\partial z\\partial y}\\right)\\hat i + \\dots = \\vec 0$, because the order of continuous mixed derivatives does not matter",
        ],
        [
          1,
          "(ii) $\\dfrac{\\partial}{\\partial x}\\left(\\dfrac{\\partial A_3}{\\partial y} - \\dfrac{\\partial A_2}{\\partial z}\\right) + \\dfrac{\\partial}{\\partial y}\\left(\\dfrac{\\partial A_1}{\\partial z} - \\dfrac{\\partial A_3}{\\partial x}\\right) + \\dfrac{\\partial}{\\partial z}\\left(\\dfrac{\\partial A_2}{\\partial x} - \\dfrac{\\partial A_1}{\\partial y}\\right)$",
        ],
        [1, "The six terms cancel in pairs, so the sum is 0"],
      ],
    }),
  ],
  past: {
    test: [],
    final: ["49742ebb-d99e-4d77-a387-4ac4489c310b"],
  },
};
export default lesson;
