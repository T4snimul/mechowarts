import { dot, graph, placeIn, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { times, type Frame } from "./parts-math1227-c";

const wide: Frame = { at: [80, 40, 520, 330], x: [0, 0.78], y: [-2.4, 3.4] };
/** y'' + 4y = 8 sec 2x: what the two constants become, and the solution. */
const u1 = (x: number) => 2 * Math.log(Math.cos(2 * x));
const u2 = (x: number) => 4 * x;
const solution = (x: number) =>
  u1(x) * Math.cos(2 * x) + u2(x) * Math.sin(2 * x);
/** The curve that keeps the constants of one place. */
const frozen = (at: number) => (x: number) =>
  u1(at) * Math.cos(2 * x) + u2(at) * Math.sin(2 * x);
const point = placeIn(wide);

const lesson: Lesson = {
  id: "variation-parameters",
  course: "Math 1227",
  title: "Variation of parameters",
  topics: ["Method of variation of parameters"],
  asked:
    "Seven finals from 2015 to 2023, nearly always for 6 marks. Two had a tangent on the right, two were of third order, and three had powers of x or other functions in front of the derivatives.",
  recap: "write",
  stages: {
    when: {
      head: ["Right side", "Rule for $\\dfrac{1}{F(D)}$?"],
      rows: [
        ["$e^{ax}$, $\\sin ax$, $x^n$", "yes"],
        ["$\\tan x$, $\\sec x$, $\\operatorname{cosec}x$", "no"],
        ["$\\dfrac{e^x}{x}$, $\\ln x$", "no"],
        ["$x^2y'' + xy' - y = \\ldots$", "no, $x^2$ is no constant"],
      ],
    },
    vary: {
      label:
        "What the two constants become for the example. The function u two rises like a straight line. The function u one falls, faster and faster.",
      draw: [
        graph({
          ...wide,
          xName: "x",
          xMarks: [[0.5, "0.5"]],
          curves: [
            { f: u1, part: "one" },
            { f: u2, part: "two", tone: "action" },
          ],
        }),
        text(330, 100, "u_2(x)", { part: "two", tone: "action", at: "end" }),
        text(395, 330, "u_1(x)", { part: "one", at: "end" }),
      ],
    },
    touch: {
      label:
        "The solution of the example, and two dashed curves with fixed constants. Each dashed curve touches the solution at one point, and has the same slope there.",
      draw: [
        graph({
          ...wide,
          xName: "x",
          yName: "y",
          curves: [
            { f: frozen(0.3), part: "frozen", dashed: true },
            { f: frozen(0.55), part: "frozen", dashed: true },
            { f: solution, part: "solution", tone: "action" },
          ],
        }),
        [0.3, 0.55].map((x) =>
          dot(...point(x, solution(x)), { part: "frozen", tone: "action" }),
        ),
        text(470, 70, "y_p", { part: "solution", tone: "action", at: "end" }),
      ],
    },
    conditions: {
      steps: [
        "${y_p = u_1(x)\\,y_1 + u_2(x)\\,y_2}$",
        "Ask for ${u_1'y_1 + u_2'y_2 = 0}$",
        "Put $y_p$ in. What is left: ${u_1'y_1' + u_2'y_2' = R}$",
        "${u_1' = -\\dfrac{y_2R}{W}}$ and ${u_2' = \\dfrac{y_1R}{W}}$",
        "Integrate both",
      ],
    },
    example: {
      steps: [
        "${y_1 = \\cos 2x}$, ${y_2 = \\sin 2x}$, ${W = 2}$",
        "${u_1' = -\\dfrac{\\sin 2x\\cdot R}{2} = -4\\tan 2x}$",
        "${u_2' = \\dfrac{\\cos 2x\\cdot R}{2} = 4}$",
        "${u_1 = 2\\ln\\cos 2x}$ and ${u_2 = 4x}$",
        "${y_p = 2\\cos 2x\\,\\ln\\cos 2x + 4x\\sin 2x}$",
      ],
    },
    find: {
      head: ["When", "$y_1$"],
      rows: [
        ["$1 + P + Q = 0$", "$e^x$"],
        ["$1 - P + Q = 0$", "$e^{-x}$"],
        ["$P + xQ = 0$", "$x$"],
        ["Euler's equation", "$x^m$"],
      ],
    },
    powers: {
      steps: [
        "Divide by $x^2$: ${y'' - \\dfrac2x y' + \\dfrac{2}{x^2}y = x\\,e^x}$",
        "${y_1 = x}$, ${y_2 = x^2}$, ${W = 2x^2 - x^2 = x^2}$",
        "${u_1' = -x\\,e^x}$ and ${u_2' = e^x}$",
        "${u_1 = (1 - x)\\,e^x}$ and ${u_2 = e^x}$",
        "${y_p = (x - x^2)e^x + x^2e^x = x\\,e^x}$",
      ],
    },
    third: {
      steps: [
        "${u_1'y_1 + u_2'y_2 + u_3'y_3 = 0}$",
        "${u_1'y_1' + u_2'y_2' + u_3'y_3' = 0}$",
        "${u_1'y_1'' + u_2'y_2'' + u_3'y_3'' = R}$",
        "Solve these three for ${u_1'}$, ${u_2'}$, ${u_3'}$",
      ],
    },
    write: {
      steps: [
        "Make the factor of $y''$ one. Only now read $R$",
        "Find $y_1$ and $y_2$, and ${W = y_1y_2' - y_2y_1'}$",
        "${u_1' = -\\dfrac{y_2R}{W}}$ and ${u_2' = \\dfrac{y_1R}{W}}$",
        "Integrate, and write ${y_p = u_1y_1 + u_2y_2}$",
        "${y = c_1y_1 + c_2y_2 + y_p}$",
      ],
    },
  },
  scenes: [
    {
      id: "why",
      title: "When the rules fail",
      lines: [
        {
          say: "The short rules for the particular integral know powers of e, sines and polynomials. A secant is none of them.",
          text: "The short rules for the particular integral know powers of $e$, sines and polynomials. A secant is none of them.",
          cue: "when:2",
          formula: "y'' + 4y = 8\\sec 2x",
        },
        {
          say: "They also need constants in front of the derivatives. Here is a method that needs neither.",
          cue: "when:4",
        },
        {
          say: "You know the solution with zero on the right. It has two constants. Now let them change with x.",
          text: "You know the solution with zero on the right. It has two constants. Now let them change with $x$.",
          cue: "vary:one,two",
          formula: "y_p = u_1(x)\\cos 2x + u_2(x)\\sin 2x",
        },
      ],
    },
    {
      id: "conditions",
      title: "Two conditions",
      lines: [
        {
          say: "Two unknown functions need two conditions. The equation is one, and the other we may choose.",
          cue: "conditions:1",
          formula: "",
        },
        {
          say: "Choose this one. At each point, the curve then touches one with fixed constants, so both have the same slope.",
          cue: "touch:frozen,solution",
          formula: "u_1'y_1 + u_2'y_2 = 0",
        },
        {
          say: "Now put it all into the equation. Nearly everything cancels, and this second condition is left.",
          cue: "conditions:3",
          formula: "",
        },
        {
          say: "These are two simple equations. Below stands the Wronskian, W.",
          text: "These are two simple equations. Below stands the **Wronskian** $W$.",
          cue: "conditions:4",
          formula:
            "W = \\begin{vmatrix}y_1 & y_2\\\\y_1' & y_2'\\end{vmatrix} = y_1y_2' - y_2y_1'",
        },
      ],
      stop: {
        question: "$y_1 = e^x$ and $y_2 = e^{3x}$. What is the Wronskian?",
        say: "The two solutions are e to the x, and e to the three x. What is the Wronskian?",
        choices: ["$2e^{4x}$", "$4e^{4x}$", "$2e^{2x}$", "$-2e^{4x}$"],
        answer: 0,
        because:
          "$W = e^x\\cdot 3e^{3x} - e^{3x}\\cdot e^x = 2e^{4x}$. When you multiply, the exponents add up.",
      },
    },
    {
      id: "example",
      title: "One example",
      lines: [
        {
          say: "With zero on the right, the roots are plus and minus two i. That gives a cosine and a sine, and W is two.",
          text: "With zero on the right, the roots are $\\pm2i$. That gives a cosine and a sine, and $W = 2$.",
          cue: "example:1",
          formula: "y'' + 4y = 8\\sec 2x",
        },
        {
          say: "Put them into the two formulas. For the first function use the second solution, and a minus sign.",
          text: "Put them into the two formulas. For $u_1'$ use $y_2$, and a minus sign.",
          cue: "example:3",
        },
        {
          say: "Integrate without new constants, and put the parts together.",
          cue: "example:5",
        },
        {
          say: "Add the complementary function, and the answer is complete.",
          cue: "touch:solution",
          formula: "y = c_1\\cos 2x + c_2\\sin 2x + y_p",
        },
      ],
    },
    {
      id: "variable",
      title: "Other coefficients",
      lines: [
        {
          say: "Here x squared stands in front. Divide by it first, because R belongs to an equation with a plain y double prime.",
          text: "Here $x^2$ stands in front. Divide by it first, because $R$ belongs to an equation with a plain $y''$.",
          cue: "powers:1",
          formula: "x^2y'' - 2xy' + 2y = x^3e^x",
        },
        {
          say: "Two solutions are x and x squared. The rest is as before.",
          text: "Two solutions are $x$ and $x^2$. The rest is as before.",
          cue: "powers:5",
        },
        {
          say: "How do you find a first solution? These quick tests often help. P and Q stand in front of y prime and y.",
          text: "How do you find a first solution? These quick tests often help.",
          cue: "find",
          formula: "y'' + Py' + Qy = 0",
        },
        {
          say: "This formula makes a second solution out of the first.",
          cue: "find",
          formula:
            "y_2 = y_1\\displaystyle\\int\\dfrac{e^{-\\int P\\,dx}}{y_1^2}\\,dx",
        },
        {
          say: "With third order there are three functions, and three conditions. Only the last one has R.",
          text: "With third order there are three functions, and three conditions. Only the last one has $R$.",
          cue: "third",
          formula: "",
        },
      ],
      stop: {
        question: "What is $R$ for $x\\,y'' - y' = x^3$?",
        say: "Look at this equation. What is R?",
        choices: ["$x^2$", "$x^3$", "$x^4$", "$x$"],
        answer: 0,
        because:
          "Divide by $x$, so that $y''$ stands alone: $y'' - \\dfrac1x y' = x^2$. With $x^3$ the whole answer would be wrong by a factor $x$ under the integral.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "First make y double prime stand alone, and read R.",
          text: "First make $y''$ stand alone, and read $R$.",
          cue: "write:1",
          formula: "",
        },
        {
          say: "Then the two solutions, and the Wronskian.",
          cue: "write:2",
        },
        {
          say: "Then both derivatives, both integrals, and the whole solution.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [a, b] = rand.of([
      [1, 3],
      [-1, 2],
      [2, 5],
      [-2, 1],
    ]);
    const k = rand.of([2, 3, 5]);
    const [n, top] = rand.of([
      [2, 6],
      [3, 12],
      [2, 10],
      [4, 12],
    ]);
    const c = rand.of([2, 3, 4]);
    return [
      number(
        `$y_1 = e^{${times(a)}x}$ and $y_2 = e^{${times(b)}x}$. How big is the Wronskian at $x = 0$?`,
        b - a,
        "",
        `$W = y_1y_2' - y_2y_1' = (${b} - ${a < 0 ? `(${a})` : a})\\,e^{${times(a + b)}x}$. At $x = 0$ it is ${b - a}.`,
      ),
      choice(
        rand,
        `You solve $x^2y'' + xy' - 4y = ${k}x^3$ by variation of parameters. What is $R$?`,
        [`$${k}x$`, `$${k}x^3$`, `$${k}x^2$`, `$\\dfrac{${k}}{x}$`],
        `Divide by $x^2$, so that $y''$ has the factor 1: $R = \\dfrac{${k}x^3}{x^2} = ${k}x$.`,
      ),
      number(
        `$y'' + ${n * n}y = ${top}\\sec ${n}x$, with $y_1 = \\cos ${n}x$ and $y_2 = \\sin ${n}x$. Here $u_2'$ is a constant. How big is it?`,
        top / n,
        "",
        `$W = ${n}$, so $u_2' = \\dfrac{y_1R}{W} = \\dfrac{\\cos ${n}x\\cdot ${top}\\sec ${n}x}{${n}} = ${top / n}$.`,
      ),
      choice(
        rand,
        `What is $y_p$ for $y'' + y = ${c}\\operatorname{cosec}x$?`,
        [
          `$${c}(\\sin x\\,\\ln\\sin x - x\\cos x)$`,
          `$${c}(\\sin x\\,\\ln\\sin x + x\\cos x)$`,
          `$${c}(\\cos x\\,\\ln\\sin x - x\\sin x)$`,
          `$${c}(\\sin x\\,\\ln\\cos x - x\\cos x)$`,
        ],
        `$W = 1$. $u_1' = -\\sin x\\cdot ${c}\\operatorname{cosec}x = -${c}$ and $u_2' = ${c}\\cot x$. So $u_1 = -${c}x$ and $u_2 = ${c}\\ln\\sin x$.`,
      ),
      sort(
        rand,
        "Which equations can be solved with the short rules for $\\dfrac{1}{F(D)}$, and which need variation of parameters?",
        {
          "Short rules": ["$y'' + 4y = \\sin x$", "$y'' - y = x^2e^x$"],
          "Variation of parameters": [
            "$y'' + 9y = \\sec 3x$",
            "$y'' - 2y' + y = \\dfrac{e^x}{x}$",
            "$x^2y'' - 2y = x\\sin x$",
          ],
        },
        "The short rules need constant coefficients, and a power of $e$, a sine, a cosine or a polynomial, or a product of them.",
      ),
      choice(
        rand,
        `Which function solves $xy'' - (x + ${c})y' + ${c}y = 0$?`,
        ["$e^x$", "$x$", "$e^{-x}$", "$\\dfrac1x$"],
        `With $y = e^x$ all derivatives are equal, and $x - (x + ${c}) + ${c} = 0$. This is the test $1 + P + Q = 0$.`,
      ),
      order(
        rand,
        "Put the steps of the method in order.",
        [
          "Divide, so that $y''$ has the factor 1",
          "Put zero on the right of this new equation, and find $y_1$ and $y_2$",
          "Find the Wronskian",
          "Find $u_1'$ and $u_2'$",
          "Integrate, and write $u_1y_1 + u_2y_2$",
        ],
        "$W$ needs both solutions, and the derivatives need $W$ and $R$.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [n, k] = rand.of([
        [2, 4],
        [2, 8],
        [3, 9],
      ]);
      const l = k / n;
      const m = k / (n * n);
      return {
        ask: `Use the method of variation of parameters to solve $\\dfrac{d^2y}{dx^2} + ${n * n}y = ${k}\\operatorname{cosec}${n}x$.`,
        guide: [
          [1, `$y_c = c_1\\cos ${n}x + c_2\\sin ${n}x$`],
          [
            1,
            `$y_p = u_1\\cos ${n}x + u_2\\sin ${n}x$, and $W = ${n}\\cos^2${n}x + ${n}\\sin^2${n}x = ${n}$`,
          ],
          [
            1,
            `$u_1' = -\\dfrac{\\sin ${n}x\\cdot ${k}\\operatorname{cosec}${n}x}{${n}} = -${l}$, so $u_1 = -${l}x$`,
          ],
          [
            1,
            `$u_2' = \\dfrac{\\cos ${n}x\\cdot ${k}\\operatorname{cosec}${n}x}{${n}} = ${l}\\cot ${n}x$`,
          ],
          [1, `$u_2 = ${times(m)}\\ln\\sin ${n}x$`],
          [
            1,
            `$y = c_1\\cos ${n}x + c_2\\sin ${n}x - ${l}x\\cos ${n}x + ${times(m)}\\sin ${n}x\\,\\ln\\sin ${n}x$`,
          ],
        ],
      };
    },
    (rand) => {
      const a = rand.of([2, 3]);
      return {
        ask: `Show that $x$ and $x^2$ solve $x^2y'' - 2xy' + 2y = 0$. Then solve $x^2y'' - 2xy' + 2y = ${a * a}x^3e^{${a}x}$ by variation of parameters.`,
        guide: [
          [
            1,
            "$y = x$: $0 - 2x + 2x = 0$. $y = x^2$: $2x^2 - 4x^2 + 2x^2 = 0$",
          ],
          [1, `Divide by $x^2$: $R = ${a * a}x\\,e^{${a}x}$`],
          [1, "$W = x\\cdot 2x - x^2\\cdot 1 = x^2$"],
          [
            1,
            `$u_1' = -${a * a}x\\,e^{${a}x}$, so $u_1 = (1 - ${a}x)\\,e^{${a}x}$`,
          ],
          [1, `$u_2' = ${a * a}e^{${a}x}$, so $u_2 = ${a}e^{${a}x}$`],
          [
            1,
            `$y_p = x(1 - ${a}x)e^{${a}x} + ${a}x^2e^{${a}x} = x\\,e^{${a}x}$, and $y = c_1x + c_2x^2 + x\\,e^{${a}x}$`,
          ],
        ],
      };
    },
  ],
  past: {
    test: [],
    final: [
      "8de3fe54-97d6-4ffd-9c28-0290ade622ff",
      "250c69c0-ee35-4a21-9c74-a2f83172dd65",
      "3deedcd9-75c9-41e4-a28d-1f5ad3bd7755",
      "ba57f424-a17e-4575-a5c2-e3adb2d2d757",
      "da83b5c6-c070-4c11-b7da-ad88362cb5d2",
      "1d15fb2c-f3de-4f43-a9f1-4db5837b64db",
    ],
  },
};
export default lesson;
