import { box, dot, graph, line, placeIn, text } from "@/lib/lessons/draw";
import { choice, number, order } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { PI, tidy, type Frame } from "./parts-fourier";
import { times } from "./parts-laplace";

const two: Frame = { at: [80, 50, 520, 290], x: [0, 0.75], y: [-1, 20] };
const ends: Frame = { at: [70, 60, 540, 270], x: [0, 1.1], y: [0, 6.2] };
const onEnds = placeIn(ends);
/** The solution for one slope at the start. The right one is six. */
const shot = (c: number) => (t: number) =>
  2 - 2 * Math.cos(2 * t) + (c / 2) * Math.sin(2 * t);
const rod: Frame = { at: [90, 40, 500, 240], x: [0, 2], y: [-4.6, 4.6] };
const heat = (t: number) => (x: number) =>
  4 * Math.exp(-3 * PI * PI * t) * Math.sin(PI * x);

const lesson: Lesson = {
  id: "laplace-boundary-value",
  course: "Math 2127",
  title: "Boundary values, systems and the heat equation",
  topics: ["Solution of boundary value problems"],
  asked:
    "Four of the nine finals and a class test of 2026, for 6 marks each in the finals. Three finals had the heat equation with a sine at the start, one a system, and one an equation of first order.",
  recap: "write",
  stages: {
    two: {
      label:
        "Two curves in time. X starts at five and Y at one. Both grow, and come closer to each other.",
      draw: [
        graph({
          ...two,
          xName: "t",
          yMarks: [1, 5],
          curves: [
            {
              f: (t) => 3 * Math.exp(3 * t) + 2 * Math.exp(-t),
              part: "x",
              tone: "action",
            },
            {
              f: (t) => 3 * Math.exp(3 * t) - 2 * Math.exp(-t),
              part: "y",
            },
          ],
        }),
        text(290, 130, "X(t)", { part: "x", tone: "action", at: "end" }),
        text(440, 250, "Y(t)", { part: "y", at: "start" }),
      ],
    },
    system: {
      steps: [
        "${(s-1)\\,x - 2y = 5}$ ${-2x + (s-1)\\,y = 1}$",
        "Below: ${(s-1)^2 - 4 = (s-3)(s+1)}$",
        "${x = \\dfrac{5(s-1) + 2}{(s-3)(s+1)}}$ ${= \\tfrac{3}{s-3} + \\tfrac{2}{s+1}}$",
        "$X = 3e^{3t} + 2e^{-t}$, and in the same way $Y = 3e^{3t} - 2e^{-t}$",
      ],
    },
    ends: {
      label:
        "Curves that all start at zero, with different slopes. Only one of them reaches the height five at the far end.",
      draw: [
        graph({
          ...ends,
          xName: "t",
          xMarks: [[PI / 4, "π/4"]],
          yMarks: [5],
          curves: [
            { f: shot(1), to: PI / 4, part: "wrong", dashed: true },
            { f: shot(3.5), to: PI / 4, part: "wrong", dashed: true },
            { f: shot(6), to: PI / 4, part: "right", tone: "action" },
          ],
        }),
        dot(...onEnds(0, 0), { part: "start" }),
        dot(...onEnds(PI / 4, 5), { part: "goal", tone: "action" }),
        line(...onEnds(PI / 4, 0), ...onEnds(PI / 4, 5), {
          part: "goal",
          tone: "soft",
          dashed: true,
        }),
        text(190, 130, "slope c", { part: "right wrong" }),
      ],
    },
    rod: {
      label:
        "A thin rod with ice at both ends. Above it the temperature: at the start one hump above zero and one below. Later the same shape, but lower.",
      draw: [
        graph({
          ...rod,
          xName: "x",
          curves: [
            { f: heat(0), part: "start", tone: "action" },
            { f: heat(0.02), part: "later" },
            { f: heat(0.05), part: "later" },
          ],
        }),
        box(90, 330, 500, 34, [], { part: "rod" }),
        text(74, 347, "0", { part: "ends", tone: "action", at: "end" }),
        text(606, 347, "0", { part: "ends", tone: "action", at: "start" }),
        text(340, 390, "rod", { part: "rod" }),
        text(320, 55, "t = 0", { part: "start", tone: "action", at: "start" }),
        text(400, 110, "later", { part: "later", at: "start" }),
      ],
    },
    parts: {
      head: ["In $x$ and $t$", "In $x$ and $s$"],
      rows: [
        ["$U(x,t)$", "$u(x,s)$"],
        ["${U_t = \\dfrac{\\partial U}{\\partial t}}$", "$s\\,u - U(x,0)$"],
        [
          "${U_{xx} = \\dfrac{\\partial^2U}{\\partial x^2}}$",
          "$\\dfrac{d^2u}{dx^2}$",
        ],
        ["$U(0,t) = 0$", "$u(0,s) = 0$"],
      ],
    },
    heat: {
      steps: [
        "${3\\dfrac{d^2u}{dx^2} - s\\,u = -4\\sin\\pi x}$",
        "${u = c_1e^{kx} + c_2e^{-kx} + \\dfrac{4\\sin\\pi x}{s + 3\\pi^2}}$, with $k = \\sqrt{s/3}$",
        "$u = 0$ at ${x = 0}$ and ${x = 2}$, so ${c_1 = c_2 = 0}$",
        "$U(x,t) = 4e^{-3\\pi^2t}\\sin\\pi x$",
      ],
    },
    first: {
      steps: [
        "${\\dfrac{du}{dx} - (3s+2)\\,u = -15e^{-4x}}$",
        "${u = \\dfrac{5e^{-4x}}{s+2} + c\\,e^{(3s+2)x}}$",
        "Bounded for ${x \\to \\infty}$, so ${c = 0}$",
        "$U(x,t) = 5e^{-4x}e^{-2t}$",
      ],
    },
    write: {
      steps: [
        "Transform by $t$. Only $U(x,0)$ goes in here",
        "Transform the conditions at the ends too",
        "Solve the equation in $x$: general part and one solution",
        "Ends, or bounded: find the constants",
        "Go back to $t$, and check $U(x,0)$",
      ],
    },
  },
  scenes: [
    {
      id: "system",
      title: "Two unknown functions",
      lines: [
        {
          say: "Two functions, and each one needs the other. X starts at five, and Y at one.",
          text: "Two functions, and each one needs the other. $X(0) = 5$ and $Y(0) = 1$.",
          cue: "two:x,y",
          formula: "X' = X + 2Y,\\quad Y' = 2X + Y",
        },
        {
          say: "Transform both lines, and sort them. Now you have two plain equations with two unknowns.",
          cue: "system:1",
        },
        {
          say: "Solve them with determinants. Both answers have the same bottom.",
          cue: "system:2",
        },
        {
          say: "Then split into parts, and go back. Check at zero: three and two is five, and three minus two is one.",
          text: "Then split into parts, and go back. Check $t = 0$: $3 + 2 = 5$ and $3 - 2 = 1$.",
          cue: "system:4",
        },
      ],
      stop: {
        question: "$\\dfrac{dX}{dt} = 4Y$ and $X(0) = 3$. What is it in $s$?",
        say: "The derivative of X is four Y, and X starts at three. What is this equation in s?",
        choices: [
          "$s\\,x + 3 = 4y$",
          "$s\\,x = 4y$",
          "$s\\,x - 3 = 4y$",
          "$s\\,(x - 3) = 4y$",
        ],
        answer: 2,
        because:
          "$L\\{X'\\} = s\\,x - X(0)$. Each line brings only the starting value of its own derivative.",
      },
    },
    {
      id: "ends",
      title: "A value at the other end",
      lines: [
        {
          say: "Here you know the value at two places, but not the slope at the start. That is a boundary value problem.",
          text: "Here you know the value at two places, but not the slope at the start. That is a **boundary value problem**.",
          cue: "ends:start,goal",
          formula:
            "\\begin{gathered}Y'' + 4Y = 8 \\\\ Y(0) = 0,\\; Y\\left(\\tfrac\\pi4\\right) = 5\\end{gathered}",
        },
        {
          say: "So call the slope c, and solve as before.",
          text: "So call the slope $c$, and solve as before.",
          cue: "ends:start,wrong",
          formula: "Y = 2 - 2\\cos 2t + \\dfrac c2\\sin 2t",
        },
        {
          say: "Every c gives one curve. The second value picks the right one.",
          text: "Every $c$ gives one curve. The second value picks the right one.",
          cue: "ends:right,goal",
          formula: "2 + \\dfrac c2 = 5 \\;\\Rightarrow\\; c = 6",
        },
      ],
    },
    {
      id: "heat",
      title: "The heat equation",
      lines: [
        {
          say: "Now the one that exams ask most. A rod has ice at both ends. It is warm and cold like a sine at the start.",
          cue: "rod:rod,ends,start",
          formula:
            "\\dfrac{\\partial U}{\\partial t} = 3\\,\\dfrac{\\partial^2U}{\\partial x^2}",
        },
        {
          say: "Transform by t only. The derivative by t becomes algebra, and x stays as it is.",
          text: "Transform by $t$ only. The derivative by $t$ becomes algebra, and $x$ stays as it is.",
          cue: "parts",
          formula: "",
        },
        {
          say: "What is left is a plain differential equation in x. The start of the rod stands on its right side.",
          text: "What is left is a plain differential equation in $x$. The start $U(x,0) = 4\\sin\\pi x$ stands on its right side.",
          cue: "heat:1",
        },
        {
          say: "Its solution has a general part with two constants, and one part with the sine.",
          cue: "heat:2",
        },
        {
          say: "The ends are at zero, and the sine is zero there already. So both constants have to be zero.",
          cue: "heat:3",
        },
        {
          say: "Go back to time. The shape stays, and only its height dies out.",
          cue: "rod:start,later",
          formula: "U = 4e^{-3\\pi^2t}\\sin\\pi x",
        },
      ],
      stop: {
        question:
          "$U_t = U_{xx}$ for $0 < x < 1$, with both ends at 0 and $U(x,0) = 7\\sin 3\\pi x$. How does it die out?",
        say: "The rod is one long, its ends are at zero, and it starts with three half waves of a sine. How does it die out?",
        choices: [
          "$e^{-3\\pi^2t}$",
          "$e^{-9\\pi^2t}$",
          "$e^{-3\\pi t}$",
          "$e^{-7\\pi^2t}$",
        ],
        answer: 1,
        because:
          "Two derivatives of $\\sin 3\\pi x$ give $-(3\\pi)^2 = -9\\pi^2$. So $u = \\dfrac{7\\sin 3\\pi x}{s + 9\\pi^2}$. The 7 is only the height.",
      },
    },
    {
      id: "first",
      title: "First order, and bounded",
      lines: [
        {
          say: "One paper had an equation of first order. There is only one end, but the solution has to stay bounded.",
          cue: "first:0",
          formula:
            "\\begin{gathered}U_x = 3U_t + 2U \\\\ U(x,0) = 5e^{-4x}\\end{gathered}",
        },
        {
          say: "Transform by t, and solve the linear equation in x with an integrating factor.",
          text: "Transform by $t$, and solve the linear equation in $x$ with an integrating factor.",
          cue: "first:2",
        },
        {
          say: "The second part grows without end for a large x. It must not be there, so c is zero.",
          text: "The second part grows without end for a large $x$. It must not be there, so $c = 0$.",
          cue: "first:3",
        },
        {
          say: "Then the way back is one line of the table.",
          cue: "first:4",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Transform by t, and put in the start.",
          text: "Transform by $t$, and put in the start.",
          cue: "write:1",
        },
        {
          say: "Transform the conditions at the ends as well. Many forget this, and it earns a mark.",
          cue: "write:2",
        },
        {
          say: "Solve in x, and find the constants from the ends.",
          text: "Solve in $x$, and find the constants from the ends.",
          cue: "write:4",
        },
        {
          say: "Go back to time, and check that the start comes out.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const n = rand.of([2, 3, 4]);
    const k = rand.of([2, 5]);
    const high = rand.of([10, 20, 50]);
    const w = rand.of([2, 3]);
    const [p, goal] = rand.of([
      [1, 4],
      [3, 2],
      [2, 5],
    ]);
    const [A, B] = rand.of([
      [4, 1],
      [3, 2],
      [5, 3],
    ]);
    const left = high * Math.exp(-PI * PI * 0.1);
    return [
      number(
        `$U_t = ${k}U_{xx}$ for $0 < x < 1$, both ends are at 0, and $U(x,0) = \\sin ${n}\\pi x$. Then $U = e^{-c\\pi^2t}\\sin ${n}\\pi x$. How big is $c$?`,
        k * n * n,
        "",
        `$U_{xx}$ gives $-(${n}\\pi)^2$, times ${k}: $c = ${k} \\cdot ${n}^2 = ${k * n * n}$. The number ${n} counts twice.`,
      ),
      number(
        `$U_t = U_{xx}$ for $0 < x < 1$, both ends are at 0, and $U(x,0) = ${high}\\sin\\pi x$. How warm is the middle at $t = 0.1$?`,
        left,
        "",
        `$U = ${high}e^{-\\pi^2t}\\sin\\pi x$. In the middle the sine is 1: $${high}e^{-0.987} = ${tidy(left, 2)}$.`,
      ),
      choice(
        rand,
        `$U_t = ${k}U_{xx}$ and $U(x,0) = ${high}\\sin\\pi x$. What is the equation for $u(x,s)$?`,
        [
          `$${k}u'' - s\\,u = -${high}\\sin\\pi x$`,
          `$${k}u'' - s\\,u = 0$`,
          `$${k}u'' + s\\,u = ${high}\\sin\\pi x$`,
          `$${k}s^2u - s\\,u = -${high}\\sin\\pi x$`,
        ],
        `$s\\,u - U(x,0) = ${k}u''$. Only the derivative by $t$ becomes algebra. $u''$ stays a derivative by $x$.`,
      ),
      choice(
        rand,
        `$u(x,s) = \\dfrac{${high}e^{-${times(w)}x}}{s + 1} + c\\,e^{(2s+${w})x}$ has to stay bounded for $x > 0$. What follows?`,
        [
          "$c = 0$",
          `$c = -\\dfrac{${high}}{s + 1}$`,
          "$c = 1$",
          `$c = -${high}$`,
        ],
        `For a positive $s$ the factor $2s + ${w}$ is positive too, so this part grows without end. Only $c = 0$ keeps $u$ bounded.`,
      ),
      number(
        `$Y'' + ${w * w}Y = 0$, $Y(0) = ${p}$ and $Y\\left(\\dfrac{\\pi}{${2 * w}}\\right) = ${goal}$. Call $Y'(0) = c$. How big is $c$?`,
        w * goal,
        "",
        `$Y = ${times(p)}\\cos ${w}t + \\dfrac{c}{${w}}\\sin ${w}t$. At $t = \\pi/${2 * w}$ the cosine is 0 and the sine is 1: $\\dfrac{c}{${w}} = ${goal}$, so $c = ${w * goal}$.`,
      ),
      number(
        `$X' = X + 2Y$, $Y' = 2X + Y$, $X(0) = ${A + B}$ and $Y(0) = ${A - B}$. Then $X = A\\,e^{3t} + B\\,e^{-t}$. How big is $A$?`,
        A,
        "",
        `$x = \\dfrac{${A + B}(s-1) + ${2 * (A - B)}}{(s-3)(s+1)}$. Cover $s - 3$ and put $s = 3$: $\\dfrac{${2 * (A + B) + 2 * (A - B)}}{4} = ${A}$.`,
      ),
      order(
        rand,
        "Solve the heat equation on a rod with Laplace. What comes first?",
        [
          "Transform by $t$, and put in $U(x,0)$",
          "Transform the conditions at both ends",
          "Solve the equation in $x$, with $c_1$ and $c_2$",
          "Find $c_1$ and $c_2$ from the ends",
          "Transform back to $t$",
        ],
        "The conditions at the ends hold for all $t$, so they can be transformed too. Without them $c_1$ and $c_2$ stay open.",
      ),
    ];
  },
  written: [
    (rand) => {
      const k = rand.of([4, 5]);
      const long = rand.of([3, 4]);
      const high = rand.of([6, 8]);
      return {
        ask: `Solve with the Laplace transform: $\\dfrac{\\partial U}{\\partial t} = ${k}\\,\\dfrac{\\partial^2U}{\\partial x^2}$ for $0 < x < ${long}$, $t > 0$, with $U(0,t) = U(${long},t) = 0$ and $U(x,0) = ${high}\\sin 2\\pi x$.`,
        guide: [
          [
            1,
            `$s\\,u - ${high}\\sin 2\\pi x = ${k}\\,\\dfrac{d^2u}{dx^2}$, with $u = L\\{U(x,t)\\}$`,
          ],
          [1, `$u(0,s) = 0$ and $u(${long},s) = 0$`],
          [
            1,
            `General part: $c_1e^{\\sqrt{s/${k}}\\,x} + c_2e^{-\\sqrt{s/${k}}\\,x}$`,
          ],
          [
            1,
            `One solution $A\\sin 2\\pi x$: $sA + ${4 * k}\\pi^2A = ${high}$, so $A = \\dfrac{${high}}{s + ${4 * k}\\pi^2}$`,
          ],
          [
            1,
            `The sine is 0 at both ends, so $c_1 + c_2 = 0$ and $c_1e^{${long}\\sqrt{s/${k}}} + c_2e^{-${long}\\sqrt{s/${k}}} = 0$. Both are 0`,
          ],
          [1, `$U(x,t) = ${high}e^{-${4 * k}\\pi^2t}\\sin 2\\pi x$`],
        ],
      };
    },
    (rand) => {
      const [p, q] = rand.of([
        [2, 1],
        [1, 3],
        [4, 3],
      ]);
      const x0 = p + q;
      const y0 = p - q;
      return {
        ask: `Solve the system with the Laplace transform: $\\dfrac{dX}{dt} = 3X + Y$, $\\dfrac{dY}{dt} = X + 3Y$, with $X(0) = ${x0}$ and $Y(0) = ${y0}$.`,
        guide: [
          [1, `$(s-3)\\,x - y = ${x0}$ and $-x + (s-3)\\,y = ${y0}$`],
          [1, "Determinant: $(s-3)^2 - 1 = (s-2)(s-4)$"],
          [
            1,
            `$x = \\dfrac{${times(x0)}(s-3) ${y0 < 0 ? "-" : "+"} ${Math.abs(y0)}}{(s-2)(s-4)}$ and $y = \\dfrac{${y0 === 1 ? "" : y0 === -1 ? "-" : y0}(s-3) + ${x0}}{(s-2)(s-4)}$`,
          ],
          [
            2,
            `$x = \\dfrac{${p}}{s-4} + \\dfrac{${q}}{s-2}$ and $y = \\dfrac{${p}}{s-4} - \\dfrac{${q}}{s-2}$`,
          ],
          [
            1,
            `$X = ${times(p)}e^{4t} + ${times(q)}e^{2t}$, $Y = ${times(p)}e^{4t} - ${times(q)}e^{2t}$`,
          ],
        ],
      };
    },
  ],
  past: {
    test: ["d7ef5bdb-42ef-486f-a534-44a948882e46"],
    final: [
      "d7ef5bdb-42ef-486f-a534-44a948882e46",
      "1d9e99cc-b8e3-4d3f-9a40-e96fb227349e",
      "ee0d3d57-3932-4188-86e0-cb6e6ced2d81",
      "d7b4330f-869a-42c7-bee0-223c65a3ef96",
    ],
  },
};
export default lesson;
