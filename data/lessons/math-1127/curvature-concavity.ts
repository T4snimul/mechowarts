import { graph, path, placeIn, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { type Frame, join, mark, tidy } from "./parts-math-a";
import { through } from "./parts-math1127-b";

// One step is as long up as it is to the right, or the circles are no circles.
const bowl: Frame = { at: [130, 30, 420, 324], x: [-3.4, 3.6], y: [0, 5.4] };
const half = (x: number) => (x * x) / 2;
const turn: Frame = { at: [90, 36, 480, 336], x: [0, 3], y: [0, 2.1] };
const wave: Frame = { at: [60, 40, 560, 320], x: [-2.2, 2.2], y: [-3, 3] };
const ess = (x: number) => 0.9 * (x ** 3 - 3 * x);

/** A full circle on a graph. */
const ring = (x: number, y: number, r: number): [number, number][] =>
  Array.from({ length: 73 }, (_, i) => [
    x + r * Math.cos((i * Math.PI) / 36),
    y + r * Math.sin((i * Math.PI) / 36),
  ]);

/** The small arc of the angle between the x axis and a tangent. */
function angle(x: number, slope: number, r: number, part: string) {
  const [px, py] = placeIn(turn)(x, 0);
  const a = Math.atan(slope);
  return path(
    `M${px + r} ${py}A${r} ${r} 0 0 0 ${px + r * Math.cos(a)} ${py - r * Math.sin(a)}`,
    { part, tone: "action" },
  );
}

const lesson: Lesson = {
  id: "curvature-concavity",
  course: "Math 1127",
  title: "Curvature and concavity",
  topics: ["Curvature", "Concavity and Convexity of curve"],
  asked:
    "The bank has no Math 1127 question yet. This is standard first-year depth: derive the radius of curvature or find it at a point, for 4 to 7 marks. Concavity would be a small part.",
  recap: "write",
  stages: {
    circles: {
      label:
        "The curve x squared over two with two circles that fit it. At the bottom the circle is small, with radius one. Further up, at x equals one, the circle is much bigger.",
      draw: [
        graph({ ...bowl, curves: [{ f: half, part: "curve" }] }),
        join(bowl, ring(0, 1, 1), { part: "small", tone: "action" }),
        join(bowl, ring(-1, 2.5, Math.sqrt(8)), {
          part: "big",
          tone: "action",
          dashed: true,
        }),
        mark(bowl, 0, 0, { part: "small" }),
        mark(bowl, 1, 0.5, { part: "big" }),
        join(
          bowl,
          [
            [-1, 2.5],
            [1, 0.5],
          ],
          { part: "radius", only: true },
        ),
        mark(bowl, -1, 2.5, { part: "radius", only: true }),
        text(...placeIn(bowl)(-1.35, 2.3), "C", { part: "radius", only: true }),
        text(...placeIn(bowl)(0.45, 1.85), "ρ", { part: "radius", only: true }),
        text(...placeIn(bowl)(1.55, 0.5), "P", { part: "big" }),
      ],
    },
    turn: {
      label:
        "Two points on a curve, with the arc delta s between them. Their tangents make the angles psi and psi plus delta psi with the x axis.",
      draw: [
        graph({
          ...turn,
          xName: "x",
          curves: [
            { f: half, part: "curve", to: 2.04 },
            {
              f: half,
              from: 0.6,
              to: 1.9,
              part: "arc",
              tone: "action",
              moves: true,
            },
          ],
        }),
        join(
          turn,
          [
            [0.3, 0],
            [1.5, 0.72],
          ],
          { part: "first" },
        ),
        join(
          turn,
          [
            [0.95, 0],
            [2.03, 2.05],
          ],
          { part: "second" },
        ),
        angle(0.3, 0.6, 46, "first"),
        angle(0.95, 1.9, 40, "second"),
        mark(turn, 0.6, 0.18, { part: "first arc" }),
        mark(turn, 1.9, 1.805, { part: "second arc" }),
        text(placeIn(turn)(0.3, 0)[0] + 74, 356, "ψ", {
          part: "first",
          tone: "action",
        }),
        text(placeIn(turn)(0.95, 0)[0] + 52, 352, "ψ + Δψ", {
          part: "second",
          tone: "action",
          at: "start",
        }),
        text(placeIn(turn)(1.2, 0)[0], 205, "Δs", {
          part: "arc",
          tone: "action",
          at: "end",
        }),
      ],
    },
    derive: {
      steps: [
        "$\\tan\\psi = y_1$",
        "Differentiate by $x$: $\\sec^2\\psi\\,\\dfrac{d\\psi}{ds}\\cdot\\dfrac{ds}{dx} = y_2$",
        "$\\dfrac{dx}{ds} = \\cos\\psi$, so $\\sec^3\\psi\\,\\dfrac{d\\psi}{ds} = y_2$",
        "$\\sec\\psi = (1+\\tan^2\\psi)^{1/2} = (1+y_1^2)^{1/2}$",
        "$\\rho = \\dfrac{ds}{d\\psi} = \\dfrac{(1+y_1^2)^{3/2}}{y_2}$",
      ],
    },
    example: {
      steps: [
        "${y = \\dfrac{x^2}{2}}$ at ${x = 1}$: ${y_1 = x = 1}$, ${y_2 = 1}$",
        "$\\rho = \\dfrac{(1+1)^{3/2}}{1} = 2\\sqrt2 = 2.83$",
        "Centre: ${X = x - \\dfrac{y_1(1+y_1^2)}{y_2}}$ $= 1 - 2 = -1$",
        "${Y = y + \\dfrac{1+y_1^2}{y_2} = \\dfrac12 + 2 = \\dfrac52}$",
      ],
    },
    forms: {
      head: ["Curve", "Radius of curvature $\\rho$"],
      rows: [
        ["$y = f(x)$", "$\\dfrac{(1+y_1^2)^{3/2}}{y_2}$"],
        ["$x(t)$, $y(t)$", "$\\dfrac{(x'^2+y'^2)^{3/2}}{x'y''-y'x''}$"],
        ["$r = f(\\theta)$", "$\\dfrac{(r^2+r_1^2)^{3/2}}{r^2+2r_1^2-rr_2}$"],
      ],
    },
    wave: {
      label:
        "An S shaped curve. On the left it bends down and lies below its tangent. On the right it bends up and lies above its tangent. In the middle it is straight for a moment.",
      draw: [
        graph({
          ...wave,
          curves: [
            { f: ess, to: 0, from: -2.1, part: "down" },
            { f: ess, from: 0, to: 2.1, part: "up" },
          ],
        }),
        through(wave, -1, 1.8, 0, 80, { part: "down", tone: "action" }),
        through(wave, 1, -1.8, 0, 80, { part: "up", tone: "action" }),
        mark(wave, 0, 0, { part: "middle", tone: "action" }),
        text(placeIn(wave)(-1, 0)[0], 75, "y'' < 0", {
          part: "down",
          tone: "action",
        }),
        text(placeIn(wave)(1, 0)[0], 325, "y'' > 0", {
          part: "up",
          tone: "action",
        }),
      ],
    },
    write: {
      steps: [
        "Curvature $\\kappa = \\dfrac{d\\psi}{ds}$, radius $\\rho = \\dfrac{1}{\\kappa}$",
        "$\\rho = \\dfrac{(1+y_1^2)^{3/2}}{y_2}$, taken at the point",
        "Upright tangent: swap $x$ and $y$",
        "Centre: on the normal, $\\rho$ away from the curve, on the inner side",
        "$y'' > 0$: concave up. $y'' < 0$: concave down",
      ],
    },
  },
  scenes: [
    {
      id: "circles",
      title: "Which circle fits?",
      lines: [
        {
          say: "Think of driving along this curve. How far do you have to turn the wheel?",
          cue: "circles:curve",
        },
        {
          say: "At the bottom the bend is sharp. The circle that fits best here is small.",
          cue: "circles:curve,small",
        },
        {
          say: "Further up the road is almost straight. The circle that fits is much bigger.",
          cue: "circles:curve,big",
        },
        {
          say: "The radius of this circle is the radius of curvature, rho. One over rho is the curvature.",
          text: "The radius of this circle is the **radius of curvature** $\\rho$. One over $\\rho$ is the **curvature** $\\kappa$.",
          cue: "circles:big,radius",
          formula: "\\kappa = \\dfrac{1}{\\rho}",
        },
      ],
    },
    {
      id: "turn",
      title: "The formula",
      lines: [
        {
          say: "Now exactly. Walk a short way, delta s, along the curve.",
          text: "Now exactly. Walk a short way, $\\Delta s$, along the curve.",
          cue: "turn:curve,arc",
        },
        {
          say: "The tangent turns by delta psi. Curvature is this turn for each unit of length.",
          text: "The tangent turns by $\\Delta\\psi$. Curvature is this turn for each unit of length.",
          cue: "turn:first,second,curve",
          formula: "\\kappa = \\dfrac{d\\psi}{ds}",
        },
        {
          say: "To get it from y, start with the slope: it is the tangent of psi. Then differentiate.",
          text: "To get it from $y$, start with the slope: $\\tan\\psi = y_1$. Then differentiate.",
          cue: "derive:2",
          formula: "",
        },
        {
          say: "With cosine psi for the change of x by s, three secants come together. That is where the power three halves comes from.",
          text: "With $\\cos\\psi = dx/ds$, three secants come together. That is where the power $3/2$ comes from.",
          cue: "derive:5",
        },
      ],
      stop: {
        question: "What is the radius of curvature of a straight line?",
        choices: ["Zero", "One", "It depends on the slope", "Infinite"],
        answer: 3,
        because:
          "A straight line never turns, so $\\kappa = 0$. Then $\\rho = 1/\\kappa$ is infinite: $y_2 = 0$ stands below.",
      },
    },
    {
      id: "example",
      title: "One example",
      lines: [
        {
          say: "Take our curve at x equals one. Both derivatives are one there.",
          text: "Take our curve at $x = 1$. Both derivatives are 1 there.",
          cue: "example:1",
        },
        {
          say: "So rho is two times root two. And there are formulas for the centre too.",
          text: "So $\\rho = 2\\sqrt2$. And there are formulas for the centre too.",
          cue: "example:4",
        },
        {
          say: "The centre lies on the normal, on the inner side of the bend.",
          cue: "circles:big,radius",
          formula: "(x+1)^2 + \\left(y-\\tfrac52\\right)^2 = 8",
        },
        {
          say: "For curves with a parameter, or in polar form, use these. In an answer, give the size without its sign.",
          cue: "forms:3",
          formula: "",
        },
      ],
    },
    {
      id: "concave",
      title: "Which way does it bend?",
      lines: [
        {
          say: "The sign of the second derivative tells the side. Negative: the curve lies below its tangent. It is concave down.",
          text: "The sign of $y''$ tells the side. Negative: the curve lies below its tangent. It is **concave down**.",
          cue: "wave:down",
        },
        {
          say: "Positive: it lies above its tangent. It is concave up. Some books say convex downwards for this.",
          text: "Positive: it lies above its tangent. It is **concave up**. Some books say convex downwards for this.",
          cue: "wave:up",
        },
        {
          say: "In between, the curvature is zero. This is the point of inflection.",
          cue: "wave:middle,down,up",
          formula: "y'' = 0 \\;\\Rightarrow\\; \\kappa = 0",
        },
      ],
      stop: {
        question: "Where is $y = x^3 - 3x^2$ concave up?",
        say: "Look at this curve. Where is it concave up?",
        choices: ["For $x > 1$", "For $x > 2$", "For $x < 1$", "For all $x$"],
        answer: 0,
        because:
          "$y'' = 6x - 6$ is positive for $x > 1$. The point $x = 2$ is only where $y' = 0$.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define curvature with psi and s. Rho is one over it.",
          text: "Define curvature with $\\psi$ and $s$. $\\rho$ is one over it.",
          cue: "write:1",
          formula: "",
        },
        {
          say: "Find both derivatives, put the point in, and only then use the formula.",
          cue: "write:2",
        },
        {
          say: "If the tangent is upright, swap x and y, and use the same formula.",
          text: "If the tangent is upright, swap $x$ and $y$, and use the same formula.",
          cue: "write:3",
        },
        {
          say: "For the circle of curvature you also need the centre. And the sign of the second derivative says which way it bends.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const c = rand.of([3, 4, 8]);
    const x = rand.of([1, 2, 3]);
    const rho = (1 + x * x) ** 1.5;
    const r = rand.of([2, 4, 5]);
    const [a, b] = rand.of([
      [4, 2],
      [5, 3],
      [8, 4],
    ]);
    const k = rand.of([1, 2, 3]);
    const px = rand.of([1, 2]);
    return [
      number(
        `What is the radius of curvature of $y = \\dfrac{x^2}{${c}}$ at $x = 0$?`,
        c / 2,
        "",
        `$y_1 = 0$ and $y_2 = 2/${c}$. So $\\rho = \\dfrac{1}{2/${c}} = ${tidy(c / 2)}$.`,
      ),
      number(
        `What is the radius of curvature of $y = \\dfrac{x^2}{2}$ at $x = ${x}$? Two decimals.`,
        rho,
        "",
        `$y_1 = ${x}$ and $y_2 = 1$. So $\\rho = (1 + ${x * x})^{3/2} = ${tidy(rho)}$.`,
      ),
      number(
        `What is the curvature of a circle with radius ${r}?`,
        1 / r,
        "",
        `A circle has $\\rho = r$ everywhere, so $\\kappa = 1/${r} = ${tidy(1 / r)}$.`,
      ),
      number(
        `An ellipse is $x = ${a}\\cos t$, $y = ${b}\\sin t$. What is its radius of curvature at $t = 0$?`,
        (b * b) / a,
        "",
        `At $t = 0$: $x' = 0$, $y' = ${b}$, $x'' = -${a}$, $y'' = 0$. So $\\rho = \\dfrac{${b}^3}{${a}\\cdot ${b}} = ${tidy((b * b) / a)}$.`,
      ),
      number(
        `The curve is $y = \\dfrac{x^2}{2}$. How high above the $x$ axis is its centre of curvature for $x = ${px}$?`,
        (px * px) / 2 + 1 + px * px,
        "",
        `$Y = y + \\dfrac{1+y_1^2}{y_2} = ${(px * px) / 2} + ${1 + px * px} = ${(px * px) / 2 + 1 + px * px}$.`,
      ),
      choice(
        rand,
        `Where is $y = x^3 - ${3 * k}x^2 + x$ concave down?`,
        [`For $x < ${k}$`, `For $x > ${k}$`, `For $x < ${2 * k}$`, "Nowhere"],
        `$y'' = 6x - ${6 * k}$ is negative for $x < ${k}$.`,
      ),
      sort(
        rand,
        "Is the curve concave up or down for all $x > 0$?",
        {
          "Concave up": ["$y = e^x$", "$y = \\dfrac1x$", "$y = x^3$"],
          "Concave down": ["$y = \\ln x$", "$y = \\sqrt{x}$"],
        },
        "Look at the sign of $y''$. For $\\ln x$ it is $-1/x^2$, and for $\\sqrt x$ it is $-\\frac14x^{-3/2}$.",
      ),
      order(
        rand,
        "Derive the formula for $\\rho$. What comes first?",
        [
          "Write $\\tan\\psi = y_1$",
          "Differentiate it by $x$, with $\\psi$ as a function of $s$",
          "Put $\\dfrac{ds}{dx} = \\sec\\psi$ in",
          "Write $\\sec^3\\psi$ as $(1+y_1^2)^{3/2}$",
        ],
        "The slope is where $\\psi$ and $y$ meet, so it comes first. The powers of the secant can only be replaced when all three are together.",
      ),
    ];
  },
  written: [
    (rand) => {
      const c = rand.of([2, 3, 5]);
      return {
        ask: `Define the radius of curvature, and derive $\\rho = \\dfrac{(1+y_1^2)^{3/2}}{y_2}$ for a curve $y = f(x)$. Then show that $\\rho = \\dfrac{y^2}{${c}}$ at every point of $y = ${c}\\cosh\\dfrac{x}{${c}}$.`,
        guide: [
          [
            1,
            "$\\rho = \\dfrac{ds}{d\\psi}$, where $\\psi$ is the angle of the tangent and $s$ the length of the arc",
          ],
          [
            1,
            "$\\tan\\psi = y_1$, so $\\sec^2\\psi\\,\\dfrac{d\\psi}{ds}\\dfrac{ds}{dx} = y_2$",
          ],
          [
            1,
            "$\\dfrac{ds}{dx} = \\sec\\psi$, so $\\dfrac{ds}{d\\psi} = \\dfrac{\\sec^3\\psi}{y_2}$",
          ],
          [1, "$\\sec^2\\psi = 1 + y_1^2$, which gives the formula"],
          [
            1,
            `$y_1 = \\sinh\\dfrac{x}{${c}}$ and $y_2 = \\dfrac{1}{${c}}\\cosh\\dfrac{x}{${c}}$`,
          ],
          [
            2,
            `$1 + y_1^2 = \\cosh^2\\dfrac{x}{${c}}$, so $\\rho = ${c}\\cosh^2\\dfrac{x}{${c}} = \\dfrac{y^2}{${c}}$`,
          ],
        ],
      };
    },
    (rand) => {
      const [curve, x, y, X, Y, twice, rho] = rand.of([
        ["x^2", 0.5, 0.25, -0.5, 1.25, 2, 1.41],
        ["2x^2", 0.25, 0.125, -0.25, 0.625, 4, 0.71],
        ["\\dfrac{x^2}{4}", 2, 1, -2, 5, 0.5, 5.66],
      ] as const);
      return {
        ask: `Find the radius, the centre and the equation of the circle of curvature of $y = ${curve}$ at $(${x}, ${y})$.`,
        guide: [
          [1, `At this point $y_1 = 1$ and $y_2 = ${twice}$`],
          [
            1,
            `$\\rho = \\dfrac{2^{3/2}}{${twice}} = ${rho}$, and $\\rho^2 = \\dfrac{8}{${twice}^2} = ${8 / (twice * twice)}$`,
          ],
          [
            2,
            `$X = ${x} - \\dfrac{2}{${twice}} = ${tidy(X, 3)}$ and $Y = ${y} + \\dfrac{2}{${twice}} = ${Y}$`,
          ],
          [1, `$(x + ${-X})^2 + (y - ${Y})^2 = ${8 / (twice * twice)}$`],
        ],
      };
    },
  ],
  past: { test: [], final: [] },
};

export default lesson;
