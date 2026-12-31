import {
  arrow,
  box,
  circle,
  dot,
  graph,
  line,
  path,
  placeIn,
  text,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { num, released, sum, times, type Frame } from "./parts-math1227-c";

const motion: Frame = { at: [70, 40, 540, 330], x: [0, 5], y: [-0.85, 1.15] };
const ring: Frame = { at: [70, 40, 540, 330], x: [0, 3.4], y: [-3, 3] };

const lesson: Lesson = {
  id: "ode-constant-coefficients",
  course: "Math 1227",
  title: "Constant coefficients: roots tell the solution",
  topics: [
    "Second order differential equations with constant coefficients",
    "General linear differential equations with constant coefficients",
  ],
  asked:
    "Every final from 2014 to 2023 has linear equations with constant coefficients, and each answer starts with the roots. One final gave 5 marks for an equation with zero on the right and start values, and one gave 6 marks for the pendulum.",
  recap: "write",
  stages: {
    mass: {
      label:
        "A mass between a wall on the left and free space on the right. A spring and a damper join it to the wall. The distance y is measured from its place of rest.",
      draw: [
        path("M60 90V330", { part: "wall" }),
        path([110, 160, 210, 260, 310].map((y) => `M60 ${y}l-26 22`).join(""), {
          part: "wall",
        }),
        path(
          "M60 150H110l12 -24l24 48l24 -48l24 48l24 -48l24 48l24 -48l12 24H350",
          { part: "spring" },
        ),
        path("M60 270H190M190 240V300M170 236H260M170 304H260M260 236V304", {
          part: "damper",
        }),
        path("M260 270H350", { part: "damper" }),
        box(350, 120, 130, 195, "m", { part: "mass" }),
        line(20, 316, 660, 316, { part: "wall", tone: "soft" }),
        arrow(415, 80, 540, 80, { part: "way", tone: "action" }),
        path("M415 66v28", { part: "way", tone: "action" }),
        text(562, 80, "y", { part: "way", tone: "action", at: "start" }),
        text(200, 100, "spring k", { part: "spring" }),
        text(215, 204, "damper b", { part: "damper" }),
      ],
    },
    motions: {
      label:
        "Three motions after the mass is let go. With little damping it swings and dies out. With more damping it only creeps back to zero, without swinging.",
      draw: [
        graph({
          ...motion,
          xName: "x",
          yName: "y",
          curves: [
            { f: released(1.2, 9), part: "complex", tone: "action" },
            { f: released(6, 9), part: "double" },
            { f: released(14, 9), part: "real", dashed: true },
          ],
        }),
        text(400, 150, "real roots", { part: "real", at: "start" }),
        text(245, 325, "complex", {
          part: "complex",
          tone: "action",
          at: "start",
        }),
        line(250, 82, ...placeIn(motion)(0.75, released(6, 9)(0.75)), {
          part: "double",
          tone: "soft",
        }),
        text(260, 62, "double root", { part: "double", at: "start" }),
      ],
    },
    guess: {
      steps: [
        "Try ${y = e^{mx}}$. Then ${y' = me^{mx}}$ and ${y'' = m^2e^{mx}}$",
        "${(m^2 + bm + k)\\,e^{mx} = 0}$",
        "$e^{mx}$ is never zero, so ${m^2 + bm + k = 0}$",
      ],
    },
    cases: {
      head: ["Roots", "Solution"],
      rows: [
        ["$m_1, m_2$", "$c_1e^{m_1x} + c_2e^{m_2x}$"],
        ["$m, m$", "$(c_1 + c_2x)\\,e^{mx}$"],
        ["$a \\pm ib$", "$e^{ax}(c_1\\cos bx + c_2\\sin bx)$"],
        ["$m, m, m$", "$(c_1 + c_2x + c_3x^2)\\,e^{mx}$"],
        [
          "$a \\pm ib$ twice",
          "$e^{ax}[(c_1 + c_2x)\\cos bx$ ${+\\,(c_3 + c_4x)\\sin bx]}$",
        ],
      ],
    },
    example: {
      steps: [
        "${m^2 + 2m + 10 = 0}$, so ${m = -1 \\pm 3i}$",
        "${y = e^{-x}(c_1\\cos 3x + c_2\\sin 3x)}$",
        "$y(0) = 2$ gives ${c_1 = 2}$",
        "$y'(0) = -c_1 + 3c_2 = 4$ gives ${c_2 = 2}$",
      ],
    },
    ring: {
      label:
        "The solution of the example. It starts at two, rises, and swings between two dashed curves that both go to zero.",
      draw: [
        graph({
          ...ring,
          xName: "x",
          yName: "y",
          yMarks: [2],
          curves: [
            {
              f: (x) => Math.sqrt(8) * Math.exp(-x),
              dashed: true,
              tone: "soft",
              part: "hull",
            },
            {
              f: (x) => -Math.sqrt(8) * Math.exp(-x),
              dashed: true,
              tone: "soft",
              part: "hull",
            },
            {
              f: (x) => 2 * Math.exp(-x) * (Math.cos(3 * x) + Math.sin(3 * x)),
              tone: "action",
              part: "curve",
            },
          ],
        }),
        dot(...placeIn(ring)(0, 2), { part: "curve", tone: "action" }),
      ],
    },
    cubic: {
      steps: [
        "${m^3 - 3m^2 + 4 = 0}$",
        "Try small numbers: ${m = -1}$ fits",
        "Divide by $m + 1$: ${(m + 1)(m^2 - 4m + 4) = 0}$",
        "Roots ${-1, 2, 2}$",
        "${y = c_1e^{-x} + (c_2 + c_3x)\\,e^{2x}}$",
      ],
    },
    pendulum: {
      label:
        "A pendulum: a mass on a string of length l, turned by the angle theta out of the dashed vertical line. Its weight m g pulls down, and a part of it, m g sine theta, pulls it back along its path.",
      draw: [
        path("M250 30H430", { part: "string" }),
        path("M270 30l14 -16M310 30l14 -16M350 30l14 -16M390 30l14 -16", {
          part: "string",
        }),
        line(340, 30, 340, 370, { part: "angle", dashed: true, tone: "soft" }),
        line(340, 30, 476, 263, { part: "string" }),
        circle(490, 287, 27, [], { part: "string" }),
        path("M340 130A100 100 0 0 0 390 116", { part: "angle" }),
        text(374, 158, "θ", { part: "angle" }),
        text(432, 138, "l", { part: "string" }),
        arrow(490, 314, 490, 392, { part: "weight" }),
        text(510, 370, "mg", { part: "weight", at: "start" }),
        arrow(464, 302, 402, 338, { part: "back", tone: "action" }),
        text(326, 330, "mg sin θ", {
          part: "back",
          tone: "action",
          at: "end",
        }),
      ],
    },
    write: {
      steps: [
        "Write the auxiliary equation: $m$ for $D$, $m^2$ for $D^2$",
        "Find **all** its roots, as many as the order",
        "Write the solution for these roots",
        "A root that comes again gets an $x$",
        "Start values: find $y'$ too, then solve for the constants",
      ],
    },
  },
  scenes: [
    {
      id: "mass",
      title: "A mass on a spring",
      lines: [
        {
          say: "Pull this mass, and let it go. The spring pulls it back, and the damper brakes it.",
          cue: "mass:mass,spring,damper,way",
        },
        {
          say: "Newton's law gives a second order equation. Every term has y or one of its derivatives, with a constant in front.",
          text: "Newton's law gives a second order equation. Every term has $y$ or one of its derivatives, with a constant in front.",
          cue: "mass:mass,way",
          formula: "y'' + by' + ky = 0",
        },
        {
          say: "It can swing for a while, or creep back slowly. The same equation makes both. Only the numbers decide.",
          cue: "motions:complex,real",
        },
      ],
    },
    {
      id: "roots",
      title: "From D to m",
      lines: [
        {
          say: "Which function stays the same when you differentiate it, up to a factor? A power of e.",
          text: "Which function stays the same when you differentiate it, up to a factor? A power of $e$.",
          cue: "guess:1",
          formula: "y'' + by' + ky = 0",
        },
        {
          say: "Put it in. The power of e is never zero, so m has to solve a simple quadratic equation.",
          text: "Put it in. The power of $e$ is never zero, so $m$ has to solve a simple quadratic equation.",
          cue: "guess:3",
        },
        {
          say: "This is the auxiliary equation. You can write it at once: put m for the operator D.",
          text: "This is the **auxiliary equation**. You can write it at once: put $m$ for the operator $D = \\dfrac{d}{dx}$.",
          cue: "guess:3",
          formula: "m^2 + bm + k = 0",
        },
      ],
    },
    {
      id: "cases",
      title: "Three cases",
      lines: [
        {
          say: "Two different real roots give two powers of e. The mass creeps back without swinging.",
          text: "Two different real roots give two powers of $e$. If both are negative, the mass creeps back without swinging.",
          cue: "cases:1",
          formula: "",
        },
        {
          say: "A double root gives only one power of e. The second solution is the same one times x.",
          text: "A double root gives only one power of $e$. The second solution is the same one times $x$.",
          cue: "cases:2",
        },
        {
          say: "Complex roots give a wave. The real part a says how it dies out or grows. The part b says how fast it swings.",
          text: "Complex roots give a wave. The real part $a$ says how it dies out or grows. The part $b$ says how fast it swings.",
          cue: "cases:3",
          formula: "e^{ibx} = \\cos bx + i\\sin bx",
        },
        {
          say: "Here you see all three. Only the damping is different.",
          cue: "motions:complex,double,real",
          formula: "",
        },
      ],
      stop: {
        question: "What is the general solution of $y'' + 6y' + 9y = 0$?",
        say: "Look at this equation. What is its general solution?",
        choices: [
          "$c_1e^{-3x} + c_2e^{-3x}$",
          "$(c_1 + c_2x)\\,e^{-3x}$",
          "$(c_1 + c_2x)\\,e^{3x}$",
          "$c_1\\cos 3x + c_2\\sin 3x$",
        ],
        answer: 1,
        because:
          "$(m + 3)^2 = 0$ gives $-3$ twice. $c_1e^{-3x} + c_2e^{-3x}$ is really only one constant, so the $x$ is needed.",
      },
    },
    {
      id: "example",
      title: "With start values",
      lines: [
        {
          say: "Solve the quadratic. The root of a negative number makes the roots complex.",
          cue: "example:1",
          formula: "y'' + 2y' + 10y = 0",
        },
        {
          say: "Write the solution, and use the first start value. Then differentiate, and use the second.",
          text: "Write the solution, and use $y(0) = 2$. Then differentiate, and use $y'(0) = 4$.",
          cue: "example:4",
        },
        {
          say: "The curve starts at two, and swings inside two curves that die out.",
          cue: "ring:curve,hull",
          formula: "y = 2e^{-x}(\\cos 3x + \\sin 3x)",
        },
      ],
    },
    {
      id: "higher",
      title: "Higher order, and a pendulum",
      lines: [
        {
          say: "With a third order equation, guess one root. Try plus and minus one, then two.",
          text: "With a third order equation, guess one root. Try $\\pm1$, then $\\pm2$.",
          cue: "cubic:2",
          formula: "(D^3 - 3D^2 + 4)\\,y = 0",
        },
        {
          say: "Divide by it, and solve the quadratic that is left. Three roots give three constants.",
          cue: "cubic:5",
        },
        {
          say: "A pendulum is the same story. Along its path, only a part of the weight pulls it back.",
          cue: "pendulum:string,angle,weight,back",
          formula: "ml\\,\\theta'' = -mg\\sin\\theta",
        },
        {
          say: "For small angles the sine is nearly the angle itself. The roots are imaginary, so it swings for ever.",
          text: "For small angles $\\sin\\theta \\approx \\theta$. The roots are imaginary, so it swings for ever.",
          cue: "pendulum:string,angle",
          formula:
            "\\theta'' + \\dfrac gl\\theta \\approx 0,\\quad T \\approx 2\\pi\\sqrt{\\dfrac lg}",
        },
      ],
      stop: {
        question:
          "The roots are $2$, $3i$ and $-3i$. What is the general solution?",
        say: "The roots are two, three i, and minus three i. What is the general solution?",
        choices: [
          "$c_1e^{2x} + c_2\\cos 3x + c_3\\sin 3x$",
          "$e^{2x}(c_1\\cos 3x + c_2\\sin 3x)$",
          "$c_1e^{2x} + c_2e^{3x} + c_3e^{-3x}$",
          "$c_1e^{2x} + c_2\\cos 3x$",
        ],
        answer: 0,
        because:
          "The pair $\\pm3i$ has the real part 0, so its wave has $e^{0x} = 1$ in front. The root 2 stands for itself. Three roots, three constants.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Write the auxiliary equation, and find all its roots.",
          cue: "write:2",
          formula: "",
        },
        {
          say: "Give each root its term. When a root comes again, multiply by x.",
          text: "Give each root its term. When a root comes again, multiply by $x$.",
          cue: "write:4",
        },
        {
          say: "Start values come last. You need the derivative for the second one.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [a, b] = rand.of([
      [1, 2],
      [2, 3],
      [3, 4],
      [1, 5],
    ]);
    const k = rand.of([4, 9, 16, 25]);
    const [p, q] = rand.of([
      [1, 2],
      [-1, 2],
      [-2, 1],
      [-3, -1],
    ]);
    const [c1, c2] = rand.of([
      [2, 3],
      [4, -1],
      [1, 5],
    ]);
    const [r, s] = rand.of([
      [1, 3],
      [2, 1],
      [-2, 3],
      [3, -1],
    ]);
    const l = rand.of([0.5, 0.8, 1.2]);
    const period = 2 * Math.PI * Math.sqrt(l / 9.8);
    return [
      sort(
        rand,
        "What kind of roots does the auxiliary equation have?",
        {
          "Two real roots": ["$y'' - 5y' + 4y = 0$", "$y'' - 9y = 0$"],
          "One double root": ["$y'' - 8y' + 16y = 0$"],
          "Complex roots": ["$y'' + 9y = 0$", "$y'' + 2y' + 5y = 0$"],
        },
        "Look at $b^2 - 4k$: positive, zero or negative. For $y'' + 9y = 0$ it is $-36$.",
      ),
      choice(
        rand,
        `What is the general solution of $${sum([1, "y''"], [-2 * a, "y'"], [a * a + b * b, "y"])} = 0$?`,
        [
          `$e^{${times(a)}x}(c_1\\cos ${b}x + c_2\\sin ${b}x)$`,
          `$e^{${times(b)}x}(c_1\\cos ${times(a)}x + c_2\\sin ${times(a)}x)$`,
          `$e^{-${times(a)}x}(c_1\\cos ${b}x + c_2\\sin ${b}x)$`,
          `$c_1e^{${times(a)}x} + c_2e^{${b}x}$`,
        ],
        `$m = ${a} \\pm \\sqrt{${a * a} - ${a * a + b * b}} = ${a} \\pm ${b}i$. The real part goes into $e$, and the imaginary part into the wave.`,
      ),
      number(
        `A mass moves by $y'' + by' + ${k}y = 0$. What is the smallest $b > 0$ for which it does not swing any more?`,
        2 * Math.sqrt(k),
        "",
        `The roots stop being complex when $b^2 = 4\\cdot ${k}$, so $b = ${2 * Math.sqrt(k)}$. There they are equal.`,
      ),
      number(
        `$${sum([1, "y''"], [-(p + q), "y'"], [p * q, "y"])} = 0$, with $y(0) = ${c1 + c2}$ and $y'(0) = ${p * c1 + q * c2}$. In $y = c_1e^{${times(p)}x} + c_2e^{${times(q)}x}$, how big is $c_2$?`,
        c2,
        "",
        `$c_1 + c_2 = ${c1 + c2}$ and $${sum([p, "c_1"], [q, "c_2"])} = ${p * c1 + q * c2}$. That gives $c_1 = ${c1}$ and $c_2 = ${c2}$.`,
      ),
      choice(
        rand,
        `The auxiliary equation is $${r < 0 ? `(m + ${-r})` : `(m - ${r})`}^2${s < 0 ? `(m + ${-s})` : `(m - ${s})`} = 0$. What is the general solution?`,
        [
          `$(c_1 + c_2x)\\,e^{${times(r)}x} + c_3e^{${times(s)}x}$`,
          `$(c_1 + c_2x)\\,e^{${times(s)}x} + c_3e^{${times(r)}x}$`,
          `$c_1e^{${times(r)}x} + c_2e^{${times(s)}x}$`,
          `$(c_1 + c_2x)\\,e^{${times(-r)}x} + c_3e^{${times(-s)}x}$`,
        ],
        `The root ${num(r).replace("-", "−")} is double, so it gets $c_1 + c_2x$. The root ${num(s).replace("-", "−")} is single.`,
      ),
      number(
        `How long is one full swing of a pendulum of ${l} m, for small angles? Take $g = 9.8$ m/s², and give two decimals.`,
        period,
        "s",
        `$T \\approx 2\\pi\\sqrt{\\dfrac lg} = 2\\pi\\sqrt{\\dfrac{${l}}{9.8}} \\approx ${num(period)}$ s.`,
      ),
      order(
        rand,
        "Solve $y'' - y' - 6y = 0$ with $y(0) = 5$ and $y'(0) = 0$. What comes first?",
        [
          "Write $m^2 - m - 6 = 0$",
          "Find the roots $3$ and $-2$",
          "Write $y = c_1e^{3x} + c_2e^{-2x}$",
          "Differentiate: $y' = 3c_1e^{3x} - 2c_2e^{-2x}$",
          "From both start values: $c_1 = 2$ and $c_2 = 3$",
        ],
        "The constants come last, because both start values are needed for them.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [a, b, c1, c2] = rand.of([
        [2, 3, 1, 2],
        [-1, 2, 3, 1],
        [1, 4, 2, -1],
        [-2, 5, 2, 1],
      ]);
      return {
        ask: `Solve $${sum([1, "y''"], [-2 * a, "y'"], [a * a + b * b, "y"])} = 0$ with $y(0) = ${c1}$ and $y'(0) = ${a * c1 + b * c2}$.`,
        guide: [
          [
            1,
            `Auxiliary equation: $${sum([1, "m^2"], [-2 * a, "m"], [a * a + b * b, ""])} = 0$`,
          ],
          [1, `$m = ${a} \\pm ${b}i$`],
          [1, `$y = e^{${times(a)}x}(c_1\\cos ${b}x + c_2\\sin ${b}x)$`],
          [
            1,
            `$y(0) = c_1 = ${c1}$, and $y'(0) = ${sum([a, "c_1"], [b, "c_2"])} = ${a * c1 + b * c2}$ gives $c_2 = ${c2}$`,
          ],
          [
            1,
            `$y = e^{${times(a)}x}(${sum([c1, `\\cos ${b}x`], [c2, `\\sin ${b}x`])})$`,
          ],
        ],
      };
    },
    (rand) => {
      const l = rand.of([0.6, 0.9, 1.5]);
      const w = Math.sqrt(9.8 / l);
      return {
        ask: `A small mass $m$ hangs on a light string of length $l$. Derive the equation for its angle $\\theta$, and solve it for small swings. It is let go at the angle $\\theta_0$. How long is one full swing for $l = ${l}$ m? Take $g = 9.8$ m/s².`,
        guide: [
          [
            1,
            "Figure with the string, the angle $\\theta$, the weight $mg$ and its part $mg\\sin\\theta$ along the path",
          ],
          [
            1,
            "Newton along the path $s = l\\theta$: $ml\\,\\theta'' = -mg\\sin\\theta$",
          ],
          [
            1,
            "Small angles: $\\sin\\theta \\approx \\theta$, so $\\theta'' + \\dfrac gl\\theta = 0$",
          ],
          [
            1,
            "$m^2 = -\\dfrac gl$, so $\\theta = c_1\\cos\\omega t + c_2\\sin\\omega t$ with $\\omega = \\sqrt{g/l}$",
          ],
          [
            1,
            "$\\theta(0) = \\theta_0$ and $\\theta'(0) = 0$ give $\\theta = \\theta_0\\cos\\omega t$",
          ],
          [
            1,
            `$\\omega = \\sqrt{9.8/${l}} \\approx ${num(w)}$ rad/s, so $T = \\dfrac{2\\pi}{\\omega} \\approx ${num((2 * Math.PI) / w)}$ s`,
          ],
        ],
      };
    },
  ],
  past: {
    test: [],
    final: [
      "928f3e43-f879-4e11-aecb-d935b472f35e",
      "242345b0-21e6-4382-b03f-f89fd0242a20",
      "2d9a2d4d-cb37-430c-ad76-ba42d638df93",
      "35e409aa-e5d0-4474-af14-a5c72c81a7ff",
      "7573886f-1c8c-46b0-a1d9-06fcc652d7b4",
    ],
  },
};
export default lesson;
