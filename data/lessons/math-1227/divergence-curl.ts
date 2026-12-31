import { arrow, box, circle, path, placeIn, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  evenFrame,
  field,
  ijk,
  small_arrow,
  sum,
  type P3,
} from "./parts-math1227-b";

const grid = [-1.8, -0.6, 0.6, 1.8];
const left = evenFrame(165, 200, 72, [-2, 2], [-2, 2]);
const right = evenFrame(515, 200, 72, [-2, 2], [-2, 2]);
const onLeft = placeIn(left);

/** A small paddle wheel. It turns counterclockwise, or clockwise. */
const wheel = (x: number, y: number, part: string, clockwise = false) => {
  const d = clockwise ? 1 : -1;
  return [
    path(`M${x - 24} ${y}H${x + 24}M${x} ${y - 24}V${y + 24}`, { part }),
    circle(x, y, 7, [], { part }),
    path(
      `M${x - 30} ${y + d * 14}A33 33 0 1 ${clockwise ? 1 : 0} ${x + 33} ${y}`,
      {
        part,
        tone: "action",
      },
    ),
    path(`M${x + 24} ${y - d * 12}L${x + 33} ${y}L${x + 42} ${y - d * 12}`, {
      part,
      tone: "action",
    }),
  ];
};

const flows = [
  field(left, (x, y) => [x, y], grid, grid, 0.38, { part: "source" }),
  path("M79 114h172v172h-172z", { part: "source box", dashed: true }),
  [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ].map(([x, y]) =>
    small_arrow(
      ...onLeft(0.92 * x, 0.92 * y),
      ...onLeft(1.7 * x, 1.7 * y),
      {
        part: "source box",
        tone: "action",
      },
      14,
    ),
  ),
  text(165, 392, "spreads", { part: "source" }),
  field(right, (x, y) => [-y, x], grid, grid, 0.38, { part: "swirl" }),
  wheel(515, 200, "swirl wheel"),
  text(515, 392, "turns", { part: "swirl" }),
];

const faces = [
  box(240, 130, 200, 160),
  arrow(110, 210, 200, 210, { part: "in" }),
  text(150, 176, "V_1", { part: "in" }),
  arrow(480, 210, 640, 210, { part: "out", tone: "action" }),
  text(560, 176, "V_1 + change", { part: "out", tone: "action" }),
  path("M240 322v12h200v-12", { tone: "soft" }),
  text(340, 362, "Δx"),
];

const wide = evenFrame(340, 205, 72, [-4, 4], [-2, 2]);
const shear = [
  field(
    wide,
    (_, y) => [y, 0],
    [-3, -1, 1, 3],
    [-2.1, -1.4, -0.7, 0.7, 1.4, 2.1],
    0.72,
    { part: "flow" },
  ),
  wheel(340, 205, "wheel", true),
];

const around = evenFrame(340, 205, 72, [-4, 4], [-2.6, 2.6]);
const rays = [
  Array.from({ length: 12 }, (_, i) => (i * Math.PI) / 6).map((t) => [
    small_arrow(
      ...placeIn(around)(0.75 * Math.cos(t), 0.75 * Math.sin(t)),
      ...placeIn(around)(1.55 * Math.cos(t), 1.55 * Math.sin(t)),
      { part: "near", tone: "action" },
      14,
    ),
    small_arrow(
      ...placeIn(around)(2 * Math.cos(t), 2 * Math.sin(t)),
      ...placeIn(around)(2.35 * Math.cos(t), 2.35 * Math.sin(t)),
      { part: "far", tone: "action" },
    ),
  ]),
  circle(340, 205, 24, "O"),
];

const lesson: Lesson = {
  id: "divergence-curl",
  course: "Math 1227",
  title: "Divergence, curl and the potential",
  topics: [
    "Divergence and curl of a vector function and their physical significance",
  ],
  asked:
    "In every final from 2014 to 2024, except 2018 and 2023, for 3 to 6 marks, and in the class tests of 2020, 2022, 2023 and 2025. Most ask to show that a field is irrotational and to find its potential.",
  recap: "write",
  stages: {
    flows: {
      label:
        "Two flows. On the left all arrows point away from the middle, and they leave a small dashed box on every side. On the right the arrows run around the middle and turn a small wheel.",
      draw: flows,
    },
    faces: {
      label:
        "A small box in a flow. A short arrow goes in on the left with the speed V1, and a longer one leaves on the right with V1 plus its change.",
      draw: faces,
    },
    shear: {
      label:
        "Straight arrows. Above the middle they point to the right, below it to the left, and they are longer far from the middle. A small wheel in the middle turns clockwise.",
      draw: shear,
    },
    rays: {
      label:
        "Arrows point away from the origin on all sides. They are long near it and short far away.",
      draw: rays,
    },
    meaning: {
      head: ["", "$\\nabla\\cdot\\vec V$", "$\\nabla\\times\\vec V$"],
      rows: [
        ["is a", "number", "vector"],
        [
          "tells",
          "flow out of a small box, per volume",
          "axis and speed of turning",
        ],
        ["is zero", "solenoidal", "irrotational"],
      ],
    },
    spin: {
      steps: [
        "A body turns with $\\omega$ about the $z$ axis",
        "$\\vec v = -\\omega y\\,\\hat i + \\omega x\\,\\hat j$",
        "$\\nabla\\times\\vec v = \\left(\\dfrac{\\partial(\\omega x)}{\\partial x} - \\dfrac{\\partial(-\\omega y)}{\\partial y}\\right)\\hat k$",
        "$= 2\\omega\\,\\hat k$: twice the angular velocity",
      ],
    },
    potential: {
      steps: [
        "$\\hat i$: ${2z-2z}$, $\\;\\hat j$: ${0-0}$, $\\;\\hat k$: ${2y-2y}$. So $\\nabla\\times\\vec F = \\vec 0$",
        "$\\dfrac{\\partial\\phi}{\\partial x} = y^2$, so $\\phi = xy^2 + g(y,z)$",
        "$\\dfrac{\\partial\\phi}{\\partial y} = 2xy + z^2$, so $g = yz^2 + h(z)$",
        "$\\dfrac{\\partial\\phi}{\\partial z} = 2yz$, so $h'(z) = 0$",
        "$\\phi = xy^2 + yz^2 + C$",
      ],
    },
    radial: {
      steps: [
        "$\\frac{\\partial}{\\partial y}(zr^{-3}) = -\\frac{3yz}{r^5} = \\frac{\\partial}{\\partial z}(yr^{-3})$",
        "Also for the others: $\\nabla\\times\\vec E = \\vec 0$",
        "$\\nabla\\phi(r) = \\phi'(r)\\,\\frac{\\vec r}{r}$",
        "$\\vec E = -\\nabla\\phi$, so $\\phi' = -\\frac{1}{r^2}$ and $\\phi = \\frac1r + C$",
        "$\\phi(a) = 0$ gives $\\phi = \\frac1r - \\frac1a$",
      ],
    },
    write: {
      steps: [
        "$\\nabla\\cdot\\vec F$: a number. Zero means solenoidal",
        "$\\nabla\\times\\vec F$: the determinant. Zero means irrotational, conservative",
        "Potential: integrate over $x$, then find $g(y,z)$, then $h(z)$",
        "Work: $\\phi(B) - \\phi(A)$, on any path",
      ],
    },
  },
  scenes: [
    {
      id: "spread",
      title: "Divergence",
      lines: [
        {
          say: "Think of moving water. Each arrow is the velocity at its place. Two things can happen: the water spreads, or it turns.",
          cue: "flows",
        },
        {
          say: "Put a small box in the flow. Here more water leaves it than comes in. Then the divergence is positive.",
          cue: "flows:source,box",
        },
        {
          say: "Why derivatives? What enters on the left and leaves on the right differs only by the change of V one along x.",
          text: "Why derivatives? What enters on the left and leaves on the right differs only by the change of $V_1$ along $x$.",
          cue: "faces:in,out",
          formula:
            "\\dfrac{\\partial V_1}{\\partial x}\\,\\Delta x\\,\\Delta y\\,\\Delta z",
        },
        {
          say: "Add the same for y and z, and divide by the volume. That is the divergence: the flow out of a point, for each unit of volume.",
          text: "Add the same for $y$ and $z$, and divide by the volume. That is the divergence: the flow out of a point, for each unit of volume.",
          cue: "faces:out",
          formula:
            "\\nabla\\cdot\\vec V = \\dfrac{\\partial V_1}{\\partial x} + \\dfrac{\\partial V_2}{\\partial y} + \\dfrac{\\partial V_3}{\\partial z}",
        },
      ],
      stop: {
        question:
          "$\\vec V = (2x + y)\\hat i + (ay - z)\\hat j + 3z\\,\\hat k$ is solenoidal. What is $a$?",
        say: "This field is solenoidal, so its divergence is zero. What is the constant a?",
        choices: ["$-5$", "$5$", "$-6$", "$0$"],
        answer: 0,
        because:
          "$\\nabla\\cdot\\vec V = 2 + a + 3 = 0$, so $a = -5$. The terms $y$ and $-z$ don't count: $V_1$ is only differentiated by $x$, and $V_2$ only by $y$.",
      },
    },
    {
      id: "turn",
      title: "Curl",
      lines: [
        {
          say: "Now put a small wheel in the flow. If the water turns it, there is curl.",
          cue: "flows:swirl,wheel",
          formula:
            "\\nabla\\times\\vec V = \\begin{vmatrix}\\hat i&\\hat j&\\hat k\\\\ \\frac{\\partial}{\\partial x}&\\frac{\\partial}{\\partial y}&\\frac{\\partial}{\\partial z}\\\\ V_1&V_2&V_3\\end{vmatrix}",
        },
        {
          say: "Curl is a vector. It points along the axis of the wheel, by the right hand rule.",
          cue: "flows:wheel",
        },
        {
          say: "How long is it? Take a body that turns about the z axis. The curl of its velocity is twice the angular velocity.",
          text: "How long is it? Take a body that turns about the $z$ axis. The curl of its velocity is twice the angular velocity.",
          cue: "spin",
          formula: "\\nabla\\times\\vec v = 2\\vec\\omega",
        },
        {
          say: "Careful: straight arrows can have curl too. Here the upper water is faster to the right, so the wheel turns clockwise.",
          text: "Careful: straight arrows can have curl too. In $\\vec V = y\\,\\hat i$ the wheel turns clockwise, and the curl is $-\\hat k$.",
          cue: "shear:flow,wheel",
          formula: "\\nabla\\times(y\\,\\hat i) = -\\hat k",
        },
        {
          say: "So this is their meaning, side by side.",
          cue: "meaning",
          formula: "",
        },
      ],
    },
    {
      id: "potential",
      title: "No curl: a potential",
      lines: [
        {
          say: "When the curl is zero everywhere, the field is the gradient of some phi. We call it conservative, and phi is its potential.",
          text: "When the curl is zero everywhere, the field is the gradient of some $\\phi$. We call it **conservative**, and $\\phi$ is its **scalar potential**.",
          cue: "potential:1",
          formula: "\\vec F = y^2\\hat i + (2xy+z^2)\\hat j + 2yz\\hat k",
        },
        {
          say: "To find phi, integrate the first part over x. The constant may still depend on y and z.",
          text: "To find $\\phi$, integrate the first part over $x$. The constant may still depend on $y$ and $z$.",
          cue: "potential:2",
        },
        {
          say: "Differentiate by y, and compare with the second part. What is missing is g.",
          text: "Differentiate by $y$, and compare with the second part. What is missing gives $g$.",
          cue: "potential:3",
        },
        {
          say: "Do the same with z. Now phi is complete, up to a constant.",
          text: "Do the same with $z$. Now $\\phi$ is complete, up to a constant.",
          cue: "potential:5",
        },
        {
          say: "Then the work needs no path. It is phi at the end, minus phi at the start.",
          text: "Then the work needs no path. It is $\\phi$ at the end, minus $\\phi$ at the start.",
          cue: "potential:5",
          formula: "\\int_A^B\\vec F\\cdot d\\vec r = \\phi(B) - \\phi(A)",
        },
      ],
      stop: {
        question:
          "$\\vec F = \\nabla\\phi$ with $\\phi = x^2 + yz$. How much work is done from $(0,0,0)$ to $(1,2,3)$?",
        say: "F is the gradient of this phi. How much work is done from the origin to the point one, two, three?",
        choices: [
          "$7$",
          "$6$",
          "It depends on the path",
          "$2\\hat i + 3\\hat j + 2\\hat k$",
        ],
        answer: 0,
        because:
          "$\\phi(1,2,3) - \\phi(0,0,0) = 1 + 6 - 0 = 7$. A gradient field does the same work on every path. The last choice is $\\vec F$ at the end point.",
      },
    },
    {
      id: "radial",
      title: "Fields around a point",
      lines: [
        {
          say: "Exams like fields that point away from the origin. Their strength depends only on the distance r.",
          text: "Exams like fields that point away from the origin. Their strength depends only on the distance $r$.",
          cue: "rays:near,far",
          formula: "\\vec E = \\dfrac{\\vec r}{r^3}",
        },
        {
          say: "To differentiate a power of r, use that the derivative of r by x is x over r. The mixed derivatives are equal, so the curl is zero.",
          text: "To differentiate a power of $r$, use $\\partial r/\\partial x = x/r$. The mixed derivatives are equal, so the curl is zero.",
          cue: "radial:2",
          formula: "r = \\sqrt{x^2+y^2+z^2}",
        },
        {
          say: "For the potential, integrate over r alone. A condition such as phi of a is zero fixes the constant.",
          text: "For the potential, integrate over $r$ alone. A condition such as $\\phi(a) = 0$ fixes the constant.",
          cue: "radial:5",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Divergence is a number: how much flows out of a point.",
          cue: "write:1",
        },
        {
          say: "Curl is a vector: how the flow turns. If it is zero, say that the field is irrotational, and so conservative.",
          cue: "write:2",
        },
        {
          say: "Then build the potential, one variable after the other, and check its gradient.",
          cue: "write:3",
        },
        {
          say: "Work is the difference of the potential.",
          cue: "write:4",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [a, b, c] = rand.of<P3>([
      [1, 3, 2],
      [2, -1, 1],
      [3, 2, -1],
      [1, -4, 2],
    ]);
    const [x, y, z] = rand.of<P3>([
      [1, 2, 3],
      [2, 1, 2],
      [1, 3, 1],
    ]);
    const div = 2 * a * x * y + b * z + 2 * c * z;

    const [p, q, r] = rand.of<P3>([
      [2, 3, 5],
      [4, 1, 3],
      [5, 2, 1],
    ]);

    const k = rand.of([2, 3, 4, 5]);

    const [m, n] = rand.of([
      [2, 1],
      [1, 3],
      [3, 2],
    ]);
    const [bx, by, bz] = rand.of<P3>([
      [2, 1, 1],
      [1, 2, 3],
      [2, 3, 1],
    ]);
    const work = m * bx * bx * by + n * by * bz;

    const [s, t] = rand.of([
      [3, 4],
      [5, 2],
      [2, 7],
    ]);
    return [
      number(
        `Find the divergence of $\\vec F = ${sum([[a, "x^2y"]])}\\,\\hat i + (${sum([[b, "yz"]])})\\hat j + (${sum([[c, "z^2"]])})\\hat k$ at $(${x}, ${y}, ${z})$.`,
        div,
        "",
        `$\\nabla\\cdot\\vec F = ${sum([
          [2 * a, "xy"],
          [b, "z"],
          [2 * c, "z"],
        ])}$. At the point: $${sum([
          [2 * a * x * y, ""],
          [b * z, ""],
          [2 * c * z, ""],
        ])} = ${div}$.`,
      ),
      choice(
        rand,
        `What is the curl of $\\vec F = ${p}z\\,\\hat i + ${sum([[q, "x"]])}\\,\\hat j + ${sum([[r, "y"]])}\\,\\hat k$?`,
        [
          `$${ijk([r, p, q])}$`,
          `$${ijk([p, q, r])}$`,
          `$${ijk([-r, -p, -q])}$`,
          "$\\vec 0$",
        ],
        `$\\hat i$: $\\partial F_3/\\partial y - \\partial F_2/\\partial z = ${r} - 0$. $\\hat j$: $\\partial F_1/\\partial z - \\partial F_3/\\partial x = ${p} - 0$. $\\hat k$: $\\partial F_2/\\partial x - \\partial F_1/\\partial y = ${q} - 0$.`,
      ),
      number(
        `$\\vec F = (${s}y + 2x)\\hat i + (cx + ${t}z)\\hat j + ${t}y\\,\\hat k$ is irrotational. What is $c$?`,
        s,
        "",
        `The $\\hat k$ part of the curl is $\\partial F_2/\\partial x - \\partial F_1/\\partial y = c - ${s}$. It has to be zero. The other two parts are zero already.`,
      ),
      choice(
        rand,
        `Which $\\phi$ has the gradient $(2xy + ${k}z)\\hat i + x^2\\hat j + ${k}x\\,\\hat k$?`,
        [
          `$x^2y + ${k}xz$`,
          `$2x^2y + ${2 * k}xz$`,
          `$x^2y + ${k}xz + ${k}z^2$`,
          `$2xy + x^2 + ${k}xz$`,
        ],
        `Integrate the first part over $x$: $x^2y + ${k}xz + g(y,z)$. The other two parts add nothing new. Who adds all three integrals counts the same terms twice.`,
      ),
      number(
        `$\\vec F = \\nabla\\phi$ with $\\phi = ${sum([
          [m, "x^2y"],
          [n, "yz"],
        ])}$. Find the work from $(0,0,0)$ to $(${bx}, ${by}, ${bz})$.`,
        work,
        "",
        `$\\phi(B) - \\phi(A) = ${m * bx * bx * by} + ${n * by * bz} - 0 = ${work}$.`,
      ),
      sort(
        rand,
        "Is the curl of the field zero?",
        {
          Zero: [
            "$x\\,\\hat i + y\\,\\hat j$",
            "$yz\\,\\hat i + xz\\,\\hat j + xy\\,\\hat k$",
            "$z^2\\,\\hat k$",
          ],
          "Not zero": [
            "$-y\\,\\hat i + x\\,\\hat j$",
            "$y\\,\\hat i$",
            "$z\\,\\hat j$",
          ],
        },
        "$yz\\,\\hat i + xz\\,\\hat j + xy\\,\\hat k$ is the gradient of $xyz$. $y\\,\\hat i$ has straight arrows, but its curl is $-\\hat k$.",
      ),
      order(
        rand,
        "$\\vec F$ is conservative. Put the steps to its potential in order.",
        [
          "Integrate $F_1$ over $x$ and add $g(y,z)$",
          "Differentiate by $y$ and compare with $F_2$ to get $g$",
          "Differentiate by $z$ and compare with $F_3$ to get $h(z)$",
          "Check that $\\nabla\\phi$ gives $\\vec F$",
        ],
        "$g(y,z)$ holds what is left without $x$, and $h(z)$ what is left without $x$ and $y$.",
      ),
    ];
  },
  written: [
    (rand) => {
      const k = rand.of([1, 2, 3]);
      const phi = ([x, y, z]: P3) => k * x * x * z + y * z * z;
      const A: P3 = [1, 0, 2];
      const B: P3 = rand.of<P3>([
        [2, 1, 3],
        [3, 2, 1],
        [2, 4, 1],
      ]);
      const kx = sum([[2 * k, "xz"]]);
      const kk = sum([[k, "x^2"]]);
      return {
        ask: `Show that $\\vec F = ${kx}\\,\\hat i + z^2\\,\\hat j + (${kk} + 2yz)\\hat k$ is a conservative force field. Find its scalar potential, and the work done from $(${A.join(", ")})$ to $(${B.join(", ")})$.`,
        guide: [
          [
            2,
            `$\\nabla\\times\\vec F = (2z - 2z)\\hat i + (${2 * k}x - ${2 * k}x)\\hat j + (0 - 0)\\hat k = \\vec 0$, so it is conservative`,
          ],
          [
            1,
            `$\\partial\\phi/\\partial x = ${kx}$ gives $\\phi = ${sum([[k, "x^2z"]])} + g(y,z)$`,
          ],
          [
            1,
            "$\\partial\\phi/\\partial y = z^2$ gives $g = yz^2 + h(z)$, and $\\partial\\phi/\\partial z$ gives $h' = 0$",
          ],
          [1, `$\\phi = ${sum([[k, "x^2z"]])} + yz^2 + C$`],
          [
            1,
            `Work: $\\phi(B) - \\phi(A) = ${phi(B)} - ${phi(A)} = ${phi(B) - phi(A)}$`,
          ],
        ],
      };
    },
    () => ({
      ask: "A rigid body turns about an axis through the origin with the constant angular velocity $\\vec\\omega = \\omega_1\\hat i + \\omega_2\\hat j + \\omega_3\\hat k$. Find the curl of the velocity $\\vec v = \\vec\\omega\\times\\vec r$. Use the result to explain the physical meaning of the curl.",
      guide: [
        [
          1,
          "$\\vec v = (\\omega_2z - \\omega_3y)\\hat i + (\\omega_3x - \\omega_1z)\\hat j + (\\omega_1y - \\omega_2x)\\hat k$",
        ],
        [
          1,
          "$\\hat i$ part of the curl: $\\partial v_3/\\partial y - \\partial v_2/\\partial z = \\omega_1 + \\omega_1 = 2\\omega_1$",
        ],
        [1, "The same for the others: $\\nabla\\times\\vec v = 2\\vec\\omega$"],
        [
          1,
          "So the curl shows how a flow turns at a point: along the axis, twice as big as the angular velocity. If it is zero, a small wheel does not turn: the flow is irrotational.",
        ],
      ],
    }),
  ],
  past: {
    test: [
      "165ad70e-6729-418d-b53b-59bcadc970af",
      "dd914635-40aa-4a81-84ee-028d1c99f6e9",
      "4848814a-19ec-4a76-8cac-2393648f03f1",
      "e5ec7716-b284-4641-92dc-f7ecfa2f984c",
    ],
    final: [
      "23a23f1f-950e-482c-b325-54568154f3f0",
      "4848814a-19ec-4a76-8cac-2393648f03f1",
      "77a42897-7c87-44ce-8984-1f222de685cf",
      "4cba1481-2a60-4922-b971-f6c11f20e663",
      "f1aef46f-9d27-4e00-950f-63aff2b8296e",
      "058bd327-bb78-42a8-ac94-26fe24ac6f99",
    ],
  },
};
export default lesson;
