import { arrow, circle, dot, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { dot3, hat, poly2, sub, tidy, type V2, type V3 } from "./parts-math-a";

const curveY = (x: number) => 330 - 0.0009 * (x - 70) ** 2;
const curvePts = Array.from(
  { length: 26 },
  (_, i) => [70 + i * 19.6, curveY(70 + i * 19.6)] as V2,
);
const sAt: V2 = [330, curveY(330)];
const pathStage = [
  poly2(curvePts, { part: "path", tone: "ink" }),
  arrow(...sAt, sAt[0] + 44, sAt[1] - 21, { part: "step", tone: "action" }),
  arrow(sAt[0], sAt[1], sAt[0] + 30, sAt[1] - 56, { part: "field" }),
  dot(70, 330, { part: "ends" }),
  dot(560, curveY(560), { part: "ends" }),
  text(56, 344, "A", { part: "ends", at: "end" }),
  text(574, 100, "B", { part: "ends", at: "start" }),
  text(178, 296, "C", { part: "path" }),
  text(396, 256, "dr", { part: "step", tone: "action", at: "start" }),
  text(376, 206, "F", { part: "field", at: "start" }),
];

const hillStage = [
  path("M90 300C180 100 500 100 590 300", {
    part: "path1",
    tone: "action",
  }),
  path("M90 300C180 430 500 430 590 300", { part: "path2" }),
  dot(90, 300, { part: "ends" }),
  dot(590, 300, { part: "ends" }),
  text(74, 316, "A", { part: "ends", at: "end" }),
  text(606, 316, "B", { part: "ends", at: "start" }),
  text(340, 126, "C_1", { part: "path1", tone: "action" }),
  text(340, 368, "C_2", { part: "path2" }),
];

const circleStage = [
  circle(300, 210, 110, [], { part: "circle" }),
  arrow(377.8, 132.2, 352.3, 106.7, {
    part: "ccw",
    tone: "action",
  }),
  arrow(300, 210, 395.3, 265, { part: "radius" }),
  dot(300, 210, { part: "center" }),
  text(300, 350, "C", { part: "circle" }),
  text(284, 226, "O", { part: "center", at: "end" }),
  text(350, 256, "a", { part: "radius" }),
];

const lesson: Lesson = {
  id: "line-integrals",
  course: "Math 1227",
  title: "Line integrals",
  topics: ["Line"],
  asked:
    "In the class tests of 2020 and 2025, and in the finals of 2014, 2017 and 2021 to 2024, for 4 or 5 marks. They ask for the integral of a field along a parabola, a part of a circle, two straight pieces or a space curve, and once for the definition.",
  recap: "write",
  stages: {
    path: {
      label:
        "A curved path C from A to B. At a marked point a small step dr runs along the path and a field arrow F starts from the same point.",
      draw: pathStage,
    },
    eval: {
      steps: [
        "Write the curve $\\vec r(t)$ and the limits $t=a$ to $t=b$",
        "Find $\\vec r'(t)$",
        "Substitute into $\\vec F$ and take the dot product",
        "Integrate each term from $a$ to $b$",
      ],
    },
    hill: {
      label:
        "Two paths from A to B: an upper path C1 in teal and a lower path C2.",
      draw: hillStage,
    },
    circle: {
      label:
        "A circle of radius a round its centre O, with an arrow showing the counterclockwise direction along C.",
      draw: circleStage,
    },
    write: {
      steps: [
        "Parameterize the curve and state the limits of $t$",
        "Write $d\\vec r=\\vec r'(t)\\,dt$ and put $x,y,z$ in terms of $t$",
        "Take the dot product, integrate and substitute the limits",
        "For a closed curve, follow the direction stated",
        "If the field is a gradient, use $\\phi(B)-\\phi(A)$",
      ],
    },
  },
  scenes: [
    {
      id: "add",
      title: "Adding up along a curve",
      lines: [
        {
          say: "A line integral adds up a field along a curve. Cut the curve into small steps dr, multiply each by the field there and add.",
          cue: "path:path,step,field",
          formula:
            "\\int_C\\vec F\\cdot d\\vec r=\\lim\\sum\\vec F\\cdot\\Delta\\vec r",
        },
        {
          say: "Each small step has parts dx, dy and dz, so the integral is Fx dx plus Fy dy plus Fz dz along the curve.",
          text: "Each small step has parts $dx,dy,dz$, so the integral is $F_x\\,dx+F_y\\,dy+F_z\\,dz$ along the curve.",
          cue: "path:path,step",
          formula: "\\int_C(F_x\\,dx+F_y\\,dy+F_z\\,dz)",
        },
        {
          say: "For work, the dot product keeps only the part of the force along the step. The direction of travel decides the sign.",
          cue: "path:path,step,field,ends",
          formula: "W=\\int_C\\vec F\\cdot d\\vec r",
        },
        {
          say: "There is also a scalar line integral. It adds the value of a scalar at each point times the small length ds.",
          cue: "path:path",
          formula: "\\int_C\\phi\\,ds",
        },
      ],
    },
    {
      id: "evaluate",
      title: "From a formula to an integral",
      lines: [
        {
          say: "To evaluate the integral, describe the curve by a parameter t from a to b, and state those limits first.",
          cue: "eval:1",
          formula: "\\vec r=\\vec r(t),\\quad a\\le t\\le b",
        },
        {
          say: "Replace dr by r prime dt. The integral becomes an ordinary integral of a scalar function from a to b.",
          cue: "eval:3",
          formula:
            "\\int_C\\vec F\\cdot d\\vec r=\\int_a^b\\vec F(\\vec r(t))\\cdot\\vec r'(t)\\,dt",
        },
        {
          say: "For a straight segment, r is the start plus t times the vector from the start to the end, with t from zero to one.",
          cue: "eval:1",
          formula: "\\vec r=\\vec A+t(\\vec B-\\vec A),\\quad 0\\le t\\le 1",
        },
        {
          say: "If the path has two pieces, integrate each piece and add the two numbers.",
          cue: "eval:4",
        },
      ],
      stop: {
        question:
          "A curve is $\\vec r(t)=t\\hat i+t^2\\hat j$ from $t=0$ to $t=1$, and $\\vec F=2\\hat i+3\\hat j$. Find $\\int_C\\vec F\\cdot d\\vec r$.",
        say: "A curve is r equals t i plus t squared j from t equals zero to t equals one, and F equals two i plus three j. Find the line integral of F dot dr.",
        choices: ["5", "3", "4", "0"],
        answer: 0,
        because:
          "$\\vec r'=\\hat i+2t\\hat j$, so $\\vec F\\cdot\\vec r'=2+6t$ and the integral is $2+3=5$.",
      },
    },
    {
      id: "exact",
      title: "Gradient fields",
      lines: [
        {
          say: "If the field is a gradient, the integral depends only on the two ends. It is the scalar at B minus the scalar at A.",
          cue: "hill:path1,ends",
          formula: "\\int_A^B\\nabla\\phi\\cdot d\\vec r=\\phi(B)-\\phi(A)",
        },
        {
          say: "Any two paths from A to B then give the same work, and a loop from A back to A gives zero.",
          cue: "hill:path1,path2,ends",
          formula: "\\oint_C\\nabla\\phi\\cdot d\\vec r=0",
        },
        {
          say: "For instance, the gradient of x squared plus y squared is two x i plus two y j, and its work depends only on the ends.",
          cue: "hill:path1,ends",
          formula: "\\nabla(x^2+y^2)=2x\\hat i+2y\\hat j",
        },
        {
          say: "This is why such a field is called conservative. Check for a potential first; it can save the whole integration.",
          cue: "hill:path1,path2,ends",
        },
      ],
    },
    {
      id: "loop",
      title: "Closed curves",
      lines: [
        {
          say: "For a closed curve the start and the end are the same point. Going round the other way changes the sign of the integral.",
          cue: "circle:circle,ccw,center",
          formula:
            "\\oint_C\\vec F\\cdot d\\vec r=-\\oint_{-C}\\vec F\\cdot d\\vec r",
        },
        {
          say: "A circle of radius a is a cos t i plus a sin t j. As t runs from zero to two pi it goes round once in the positive direction.",
          cue: "circle:circle,ccw,radius",
          formula:
            "\\begin{gathered}\\vec r=a\\cos t\\,\\hat i+a\\sin t\\,\\hat j\\\\0\\le t\\le 2\\pi\\end{gathered}",
        },
      ],
      stop: {
        question:
          "The field $\\vec F=2x\\hat i+2y\\hat j$ is the gradient of $\\phi=x^2+y^2$. What is $\\oint\\vec F\\cdot d\\vec r$ around a closed circle?",
        say: "The field F equals two x i plus two y j is the gradient of phi equals x squared plus y squared. What is the line integral of F dot dr around a closed circle?",
        choices: ["$0$", "$2\\pi$", "$\\pi$", "It depends on the radius"],
        answer: 0,
        because:
          "A gradient field gives $\\phi(B)-\\phi(A)$, and on a closed curve $B$ is the same point as $A$.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Parameterize the curve and state the limits of t.",
          cue: "write:1",
          formula: "",
        },
        {
          say: "Write dr as r prime dt, put x, y and z in terms of t, and take the dot product.",
          cue: "write:2",
        },
        {
          say: "Integrate from a to b. For a closed curve, follow the direction the question gives.",
          cue: "write:4",
        },
        {
          say: "If the field is a gradient, skip the integral and use phi of B minus phi of A.",
          cue: "write:5",
          formula: "\\int_A^B\\nabla\\phi\\cdot d\\vec r=\\phi(B)-\\phi(A)",
        },
      ],
    },
  ],
  practice: (rand) => {
    const segSet = rand.of([
      { F: [2, 3, -1] as V3, A: [0, 0, 0] as V3, B: [2, 1, 3] as V3 },
      { F: [3, -1, 2] as V3, A: [1, 0, 1] as V3, B: [3, 2, 0] as V3 },
      { F: [1, 4, 1] as V3, A: [0, 1, 0] as V3, B: [2, 3, 2] as V3 },
      { F: [-2, 1, 3] as V3, A: [2, 2, 1] as V3, B: [1, 0, 2] as V3 },
    ]);
    const d = sub(segSet.B, segSet.A);
    const W = dot3(segSet.F, d);
    const TX = rand.of([1, 2, 3]);
    const parabola = TX ** 3;
    const rad = rand.of([1, 2, 3]);
    // Nobody writes 1 cos t.
    const size = rad === 1 ? "" : rad;
    const circleWork = 2 * Math.PI * rad ** 2;
    const potSet = rand.of([
      { A: [1, 1, 0] as V3, B: [2, 3, 1] as V3 },
      { A: [0, 2, 1] as V3, B: [3, 1, 2] as V3 },
      { A: [1, -1, 2] as V3, B: [2, 2, 3] as V3 },
      { A: [2, 1, 1] as V3, B: [1, 3, 0] as V3 },
    ]);
    const phi = (p: V3) => p[0] ** 2 * p[1] + p[1] * p[2];
    const potential = phi(potSet.B) - phi(potSet.A);
    const pt = (p: V3) => `(${p.map((n) => tidy(n)).join(", ")})`;
    return [
      number(
        `Find the work done by the force $\\vec F=${hat(segSet.F)}$ along the straight segment from $${pt(segSet.A)}$ to $${pt(segSet.B)}$.`,
        W,
        "",
        `The displacement is $${hat(d)}$, so $W=\\vec F\\cdot\\vec d=${tidy(W)}$.`,
      ),
      number(
        `Evaluate $\\int_C(y\\,dx+x\\,dy)$ along the parabola $y=x^2$ in the plane from $(0,0)$ to $(${TX},${TX ** 2})$.`,
        parabola,
        "",
        `With $x=t$ and $y=t^2$, the integrand is $t^2+2t^2=3t^2$, and $\\int_0^{${TX}}3t^2\\,dt=${parabola}$.`,
      ),
      number(
        `Find the work done by $\\vec F=-y\\hat i+x\\hat j$ once around the circle $x^2+y^2=${rad ** 2}$ in the positive direction. Give your answer to two decimal places.`,
        Number(circleWork.toFixed(2)),
        "",
        `With $\\vec r=${size}\\cos t\\,\\hat i+${size}\\sin t\\,\\hat j$, the dot product is always $${rad ** 2}$, so $W=2\\pi\\cdot${rad ** 2}\\approx${tidy(circleWork)}$.`,
      ),
      number(
        `A scalar field is $\\phi=x^2y+yz$. Find $\\int_A^B\\nabla\\phi\\cdot d\\vec r$ from $A=${pt(potSet.A)}$ to $B=${pt(potSet.B)}$.`,
        potential,
        "",
        `The field is a gradient, so the integral is $\\phi(B)-\\phi(A)=${phi(potSet.B)}-${phi(potSet.A) < 0 ? `(${phi(potSet.A)})` : phi(potSet.A)}=${tidy(potential)}$.`,
      ),
      choice(
        rand,
        "Which integral is zero around every closed loop?",
        [
          "$\\oint\\nabla\\phi\\cdot d\\vec r$",
          "$\\oint x\\,dy$",
          "$\\oint(-y\\,dx+x\\,dy)$",
          "$\\oint y\\,dx$",
        ],
        "A gradient field gives $\\phi(B)-\\phi(A)$; on a closed loop the two ends coincide.",
      ),
      sort(
        rand,
        "Sort each integral as depending only on the ends or on the path.",
        {
          "Ends only": [
            "$\\int_A^B\\nabla\\phi\\cdot d\\vec r$",
            "$\\oint_C\\nabla\\phi\\cdot d\\vec r$",
            "$\\int(2x\\,dx+2y\\,dy)$",
          ],
          "Path matters": [
            "$\\oint(-y\\,dx+x\\,dy)$",
            "$\\int_C y\\,dx$ around a closed loop",
            "$\\int_C\\vec F\\cdot d\\vec r$ with $\\nabla\\times\\vec F\\ne\\vec 0$",
          ],
        },
        "A gradient field depends only on the end values of its potential. Other fields can give different totals on different paths.",
      ),
      order(
        rand,
        "Put the steps in order to evaluate a line integral along a curve.",
        [
          "Parameterize the curve and write the limits of $t$",
          "Find $\\vec r'(t)$, and write $\\vec F$ with $t$",
          "Take the dot product $\\vec F\\cdot\\vec r'$",
          "Integrate from the start to the end and substitute the limits",
        ],
        "Each step turns the line integral into a plain integral in one variable.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Evaluate $\\int_C\\vec F\\cdot d\\vec r$ for $\\vec F=(3x^2+2y)\\hat i-x\\hat j$ along the parabola $y=x^2$ from $(0,0)$ to $(2,4)$.",
      guide: [
        [
          1,
          "Take $x$ as the parameter: $\\vec r=x\\hat i+x^2\\hat j$, so $d\\vec r=(\\hat i+2x\\hat j)\\,dx$.",
        ],
        [
          1,
          "On the curve, $\\vec F=(3x^2+2x^2)\\hat i-x\\hat j=5x^2\\hat i-x\\hat j$.",
        ],
        [1, "Then $\\vec F\\cdot d\\vec r=(5x^2-2x^2)\\,dx=3x^2\\,dx$."],
        [1, "$\\int_0^2 3x^2\\,dx=\\left[x^3\\right]_0^2=8$."],
      ],
    }),
    () => ({
      ask: "Evaluate $\\int_C\\vec F\\cdot d\\vec r$ for $\\vec F=y\\hat i-x\\hat j$ once around the circle $x^2+y^2=4$ in the positive direction.",
      guide: [
        [
          1,
          "Take $\\vec r=2\\cos t\\,\\hat i+2\\sin t\\,\\hat j$ with $t$ from $0$ to $2\\pi$.",
        ],
        [
          1,
          "$d\\vec r=(-2\\sin t\\,\\hat i+2\\cos t\\,\\hat j)\\,dt$ and $\\vec F=2\\sin t\\,\\hat i-2\\cos t\\,\\hat j$.",
        ],
        [1, "$\\vec F\\cdot d\\vec r=(-4\\sin^2t-4\\cos^2t)\\,dt=-4\\,dt$."],
        [1, "The integral is $\\int_0^{2\\pi}-4\\,dt=-8\\pi$."],
      ],
    }),
  ],
  past: {
    test: [
      "3f3e458d-8ef1-445a-91f2-4b718c965179",
      "ad881037-15af-408f-a315-fd9d55f105fd",
    ],
    final: [
      "208f78c0-f92d-4dfc-88dc-8903744b0312",
      "868e38e1-9bd8-48a1-b847-f9d7bd000543",
      "c0edd61e-5854-4e4d-9510-22885afa95bf",
      "cd708dd5-0563-431d-8a80-67b13eba933f",
      "e58c6c84-ba11-433f-a6cc-260949e042f0",
    ],
  },
};
export default lesson;
