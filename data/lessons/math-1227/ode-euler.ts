import { dot, graph, line, placeIn, text } from "@/lib/lessons/draw";
import { choice, number, order } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { num, sum, times, type Frame } from "./parts-math1227-c";

/** Its tops stand at 1, 4 and 16. */
const speed = (2 * Math.PI) / Math.log(4);
const inX: Frame = { at: [40, 80, 280, 250], x: [0, 18], y: [-1.15, 1.3] };
const inZ: Frame = {
  at: [370, 80, 270, 250],
  x: [-0.75, 3.7],
  y: [-1.15, 1.3],
};
const run: Frame = { at: [80, 40, 520, 330], x: [0, 2.5], y: [-0.6, 5.2] };

const lesson: Lesson = {
  id: "ode-euler",
  course: "Math 1227",
  title: "Euler's equation",
  topics: ["Euler's equations"],
  asked:
    "Three finals, 2020, 2021 and 2024, for 5 or 6 marks. Two had conditions for the constants, and one was of third order. A fourth final wanted it together with variation of parameters.",
  recap: "write",
  stages: {
    stretch: {
      label:
        "Left, a wave against x. Its tops are at one, four and sixteen, further and further apart. Right, the same wave against the logarithm of x. Now all tops have the same distance.",
      draw: [
        graph({
          ...inX,
          xName: "x",
          yName: "y",
          curves: [
            {
              f: (x) => (x > 0.35 ? Math.cos(speed * Math.log(x)) : NaN),
              part: "x",
            },
          ],
        }),
        graph({
          ...inZ,
          xName: "z",
          yName: "y",
          curves: [
            { f: (z) => Math.cos(speed * z), part: "z", tone: "action" },
          ],
        }),
        [4, 16].map((x) => [
          line(...placeIn(inX)(x, 0), ...placeIn(inX)(x, 1), {
            part: "x",
            dashed: true,
            tone: "soft",
          }),
          text(placeIn(inX)(x, 0)[0], 88, String(x), {
            part: "x",
            small: true,
          }),
          line(
            ...placeIn(inZ)(Math.log(x), 0),
            ...placeIn(inZ)(Math.log(x), 1),
            { part: "z", dashed: true, tone: "soft" },
          ),
          text(placeIn(inZ)(Math.log(x), 0)[0], 88, `ln ${x}`, {
            part: "z",
            small: true,
          }),
        ]),
        text(190, 385, "against x", { part: "x" }),
        text(505, 385, "against ln x", { part: "z", tone: "action" }),
      ],
    },
    change: {
      steps: [
        "${x = e^z}$, so ${z = \\ln x}$ and ${\\dfrac{dz}{dx} = \\dfrac1x}$",
        "${\\dfrac{dy}{dx} = \\dfrac1x\\,\\dfrac{dy}{dz}}$",
        "${\\dfrac{d^2y}{dx^2} = \\dfrac{1}{x^2}\\left(\\dfrac{d^2y}{dz^2} - \\dfrac{dy}{dz}\\right)}$",
      ],
    },
    replace: {
      head: ["In $x$", "In $z$, with $\\theta = \\dfrac{d}{dz}$"],
      rows: [
        ["$xD$", "$\\theta$"],
        ["$x^2D^2$", "$\\theta(\\theta - 1)$"],
        ["$x^3D^3$", "$\\theta(\\theta - 1)(\\theta - 2)$"],
      ],
    },
    cases: {
      head: ["Roots", "Solution"],
      rows: [
        ["$m_1, m_2$", "$c_1x^{m_1} + c_2x^{m_2}$"],
        ["$m, m$", "$(c_1 + c_2\\ln x)\\,x^m$"],
        ["$a \\pm ib$", "$x^a[c_1\\cos(b\\ln x)$ ${+\\,c_2\\sin(b\\ln x)]}$"],
      ],
    },
    example: {
      steps: [
        "${\\theta(\\theta - 1) + 2\\theta - 6 = \\theta^2 + \\theta - 6}$",
        "Roots $2, -3$: ${y_c = c_1x^2 + c_2x^{-3}}$",
        "The right side is $5e^{2z}$, and $\\theta = 2$ gives zero",
        "${y_p = \\dfrac{5z\\,e^{2z}}{2\\cdot 2 + 1} = z\\,e^{2z} = x^2\\ln x}$",
        "${y = c_1x^2 + \\dfrac{c_2}{x^3} + x^2\\ln x}$",
      ],
    },
    run: {
      label:
        "Solutions of the example for x above zero. The one through the point one, one with the slope minus two is marked. It falls a little and then rises.",
      draw: [
        graph({
          ...run,
          xName: "x",
          yName: "y",
          xMarks: [1, 2],
          yMarks: [1],
          curves: [
            ...[
              [0.6, 0],
              [0, 0],
              [0.2, 3],
              [1, 0],
            ].map(([c, d]) => ({
              f: (x: number) =>
                x > 0 ? c * x * x + d / x ** 3 + x * x * Math.log(x) : NaN,
              part: "all",
            })),
            {
              f: (x: number) =>
                x > 0 ? 1 / x ** 3 + x * x * Math.log(x) : NaN,
              part: "one",
              tone: "action" as const,
            },
          ],
        }),
        dot(...placeIn(run)(1, 1), { part: "one", tone: "action" }),
      ],
    },
    write: {
      steps: [
        "Say it: power of $x$ and order fit in each term",
        "Put ${x = e^z}$, and $\\theta$ for $xD$",
        "Auxiliary equation, roots, $y_c$ in $z$",
        "Right side in $z$ too, and then $y_p$",
        "Go back: ${e^{mz} = x^m}$ and ${z = \\ln x}$",
      ],
    },
  },
  scenes: [
    {
      id: "stretch",
      title: "The right way to measure x",
      lines: [
        {
          say: "Here x squared stands with the second derivative, and x with the first. The power always fits the order.",
          text: "Here $x^2$ stands with the second derivative, and $x$ with the first. The power always fits the order.",
          cue: "stretch",
          formula: "x^2y'' + p\\,xy' + q\\,y = X",
        },
        {
          say: "Such an equation is Euler's equation. Its waves get longer and longer, as x grows.",
          text: "Such an equation is **Euler's equation**. Its waves get longer and longer, as $x$ grows.",
          cue: "stretch:x",
        },
        {
          say: "Draw the same wave against the logarithm of x, and it is an ordinary one.",
          text: "Draw the same wave against $\\ln x$, and it is an ordinary one.",
          cue: "stretch:z",
          formula: "z = \\ln x,\\quad x = e^z",
        },
        {
          say: "So with z in place of x, the equation gets constant coefficients. Those you can solve.",
          text: "So with $z$ in place of $x$, the equation gets constant coefficients. Those you can solve.",
          cue: "stretch:x,z",
        },
      ],
    },
    {
      id: "change",
      title: "From x to z",
      lines: [
        {
          say: "Use the chain rule. One derivative by x is one over x, times the derivative by z.",
          text: "Use the chain rule. One derivative by $x$ is $\\dfrac1x$ times the derivative by $z$.",
          cue: "change:2",
          formula: "",
        },
        {
          say: "Differentiate again. Now the product rule adds a second term, with a minus sign.",
          cue: "change:3",
        },
        {
          say: "So the powers of x cancel. We call the derivative by z theta, and get this table.",
          text: "So the powers of $x$ cancel. We call the derivative by $z$ theta, $\\theta$, and get this table.",
          cue: "replace:2",
        },
        {
          say: "The third order goes on in the same way.",
          cue: "replace:3",
        },
      ],
      stop: {
        question: "What is the auxiliary equation of $x^2y'' + 4xy' + 2y = 0$?",
        say: "Look at this equation. What is its auxiliary equation?",
        choices: [
          "$m^2 + 3m + 2 = 0$",
          "$m^2 + 4m + 2 = 0$",
          "$m^2 + 5m + 2 = 0$",
          "$m^2 + 4m + 3 = 0$",
        ],
        answer: 0,
        because:
          "$m(m - 1) + 4m + 2 = m^2 + 3m + 2$. The $-m$ from the second derivative is forgotten most often.",
      },
    },
    {
      id: "cases",
      title: "The same three cases",
      lines: [
        {
          say: "Solve it in z, and go back. Then e to the m z is x to the power m.",
          text: "Solve it in $z$, and go back. Then $e^{mz}$ is $x^m$.",
          cue: "cases:1",
        },
        {
          say: "A double root gets a z, and z is the logarithm of x.",
          text: "A double root gets a $z$, and $z = \\ln x$.",
          cue: "cases:2",
        },
        {
          say: "Complex roots give the wave that you saw, with the logarithm inside the sine and the cosine.",
          cue: "cases:3",
        },
      ],
      stop: {
        question:
          "Both roots are 3. What is the solution of the equation in $x$?",
        say: "Both roots are three. What is the solution of the Euler equation, written in x?",
        choices: [
          "$(c_1 + c_2\\ln x)\\,x^3$",
          "$(c_1 + c_2x)\\,x^3$",
          "$(c_1 + c_2x)\\,e^{3x}$",
          "$c_1x^3 + c_2x^{-3}$",
        ],
        answer: 0,
        because:
          "In $z$ it is $(c_1 + c_2z)\\,e^{3z}$. Then $z = \\ln x$ and $e^{3z} = x^3$.",
      },
    },
    {
      id: "example",
      title: "One example",
      lines: [
        {
          say: "Replace x D by theta, and find the roots.",
          text: "Replace $xD$ by $\\theta$, and find the roots.",
          cue: "example:2",
          formula: "x^2y'' + 2xy' - 6y = 5x^2",
        },
        {
          say: "The right side has to change too. x squared is e to the two z, and two is already a root.",
          text: "The right side has to change too. $x^2$ is $e^{2z}$, and 2 is already a root.",
          cue: "example:3",
        },
        {
          say: "So use the rule with the extra factor. Here this factor is z.",
          text: "So use the rule with the extra factor. Here this factor is $z$.",
          cue: "example:4",
        },
        {
          say: "Back in x, the extra factor is a logarithm.",
          text: "Back in $x$, the extra factor is a logarithm.",
          cue: "example:5",
        },
        {
          say: "Conditions come last. With the value one and the slope minus two at x equal to one, only the second constant is left.",
          text: "Conditions come last. $y(1) = 1$ and $y'(1) = -2$ give ${c_1 = 0}$ and ${c_2 = 1}$.",
          cue: "run:one",
          formula: "y = \\dfrac{1}{x^3} + x^2\\ln x",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Write the substitution, and replace each term with theta.",
          text: "Write the substitution, and replace each term with $\\theta$.",
          cue: "write:2",
          formula: "",
        },
        {
          say: "Solve everything in z, the right side too.",
          text: "Solve everything in $z$, the right side too.",
          cue: "write:4",
        },
        {
          say: "Then go back to x, and use the conditions.",
          text: "Then go back to $x$, and use the conditions.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const p = rand.of([3, 5, 6]);
    const q = rand.of([1, 2, 4]);
    const [r, s] = rand.of([
      [3, 1],
      [4, -1],
      [2, -5],
      [5, 2],
    ]);
    const d = rand.of([2, 3, -2]);
    const [a, b] = rand.of([
      [1, 2],
      [2, 3],
      [1, 3],
    ]);
    const [f, g, n, k] = rand.of([
      [1, -1, 3, 16],
      [1, 1, 2, 15],
      [1, -4, 3, 10],
      [2, -2, 2, 12],
    ]);
    const below = n * n + (f - 1) * n + g;
    const euler = (one: number, zero: number) =>
      sum([1, "x^2y''"], [one, "xy'"], [zero, "y"]);
    return [
      choice(
        rand,
        `Put $x = e^z$ into $${euler(p, q)} = 0$. What is the auxiliary equation?`,
        [
          `$${sum([1, "m^2"], [p - 1, "m"], [q, ""])} = 0$`,
          `$${sum([1, "m^2"], [p, "m"], [q, ""])} = 0$`,
          `$${sum([1, "m^2"], [p + 1, "m"], [q, ""])} = 0$`,
          `$${sum([1, "m^2"], [-(p - 1), "m"], [q, ""])} = 0$`,
        ],
        `$x^2D^2$ becomes $m(m - 1) = m^2 - m$, and $${p}xD$ becomes $${p}m$. Together: $${sum([1, "m^2"], [p - 1, "m"], [q, ""])}$.`,
      ),
      number(
        `$y = x^m$ solves $${euler(1 - r - s, r * s)} = 0$ for two values of $m$. What is the bigger one?`,
        Math.max(r, s),
        "",
        `$m(m - 1) ${1 - r - s < 0 ? "-" : "+"} ${times(Math.abs(1 - r - s))}m ${r * s < 0 ? "-" : "+"} ${Math.abs(r * s)} = 0$ has the roots ${num(r)} and ${num(s).replace("-", "−")}.`,
      ),
      choice(
        rand,
        `What is the general solution of $${euler(1 - 2 * d, d * d)} = 0$ for $x > 0$?`,
        [
          `$(c_1 + c_2\\ln x)\\,x^{${d}}$`,
          `$(c_1 + c_2x)\\,x^{${d}}$`,
          `$(c_1 + c_2\\ln x)\\,e^{${d}x}$`,
          `$c_1x^{${d}} + c_2x^{${-d}}$`,
        ],
        `The auxiliary equation is $${sum([1, "m^2"], [-2 * d, "m"], [d * d, ""])} = 0$, with ${num(d).replace("-", "−")} twice. In $z$: $(c_1 + c_2z)\\,e^{${d}z}$.`,
      ),
      choice(
        rand,
        `The roots of an Euler equation are $${a} \\pm ${b}i$. What is the solution for $x > 0$?`,
        [
          `$${a === 1 ? "x" : `x^${a}`}[c_1\\cos(${b}\\ln x) + c_2\\sin(${b}\\ln x)]$`,
          `$${a === 1 ? "x" : `x^${a}`}[c_1\\cos ${b}x + c_2\\sin ${b}x]$`,
          `$e^{${times(a)}x}[c_1\\cos(${b}\\ln x) + c_2\\sin(${b}\\ln x)]$`,
          `$x^${b}[c_1\\cos(${times(a)}\\ln x) + c_2\\sin(${times(a)}\\ln x)]$`,
        ],
        `In $z$ it is $e^{${times(a)}z}(c_1\\cos ${b}z + c_2\\sin ${b}z)$. Now put $z = \\ln x$ everywhere.`,
      ),
      number(
        `$${euler(f, g)} = ${k}x^${n}$, and $y_p = A\\,x^${n}$. How big is $A$?`,
        k / below,
        "",
        `The right side is $${k}e^{${n}z}$. Put $\\theta = ${n}$ into $${sum([1, "\\theta^2"], [f - 1, "\\theta"], [g, ""])}$: ${below}. So $A = \\dfrac{${k}}{${below}} = ${k / below}$.`,
      ),
      order(
        rand,
        "Solve $x^2y'' + xy' - y = \\ln x$. What comes first?",
        [
          "Put $x = e^z$, with $xD = \\theta$ and $x^2D^2 = \\theta(\\theta - 1)$",
          "Write $(\\theta^2 - 1)\\,y = z$",
          "Find $y_c = c_1e^z + c_2e^{-z}$",
          "Find $y_p = -z$ and add it",
          "Go back: $y = c_1x + \\dfrac{c_2}{x} - \\ln x$",
        ],
        "Everything is solved in $z$. The way back to $x$ is the last step.",
      ),
    ];
  },
  written: [
    (rand) => {
      const r = rand.of([1, 3, -1]);
      const k = rand.of([1, 2, 3]);
      const [c1, c2] = rand.of([
        [2, 1],
        [1, 3],
        [3, -1],
      ]);
      const slopeAt1 = r * c1 + c2;
      const power = r === 1 ? "x" : `x^{${r}}`;
      return {
        ask: `Solve $${sum([1, "x^2y''"], [1 - 2 * r, "xy'"], [r * r, "y"])} = ${2 * k}${power}$ with $y(1) = ${c1}$ and $y'(1) = ${slopeAt1}$.`,
        guide: [
          [
            1,
            `$x = e^z$ and $\\theta = \\dfrac{d}{dz}$: $(${sum([1, "\\theta^2"], [-2 * r, "\\theta"], [r * r, ""])})\\,y = ${2 * k}e^{${times(r)}z}$`,
          ],
          [
            1,
            `The root ${num(r).replace("-", "−")} is double: $y_c = (c_1 + c_2z)\\,e^{${times(r)}z}$`,
          ],
          [
            1,
            `$y_p = \\dfrac{1}{(\\theta ${r < 0 ? "+" : "-"} ${Math.abs(r)})^2}\\,${2 * k}e^{${times(r)}z} = ${times(k)}z^2e^{${times(r)}z}$`,
          ],
          [
            1,
            `$y = ${power}\\left(c_1 + c_2\\ln x + ${times(k)}(\\ln x)^2\\right)$`,
          ],
          [
            1,
            `$y(1) = c_1 = ${c1}$ and $y'(1) = ${sum([r, "c_1"], [1, "c_2"])} = ${slopeAt1}$ give $c_2 = ${c2}$`,
          ],
        ],
      };
    },
    (rand) => {
      const b = rand.of([2, 3, 4]);
      const n = rand.of([1, 2]);
      const k = n * n + b * b;
      return {
        ask: `With $x = e^z$, show that $x\\dfrac{dy}{dx} = \\dfrac{dy}{dz}$ and $x^2\\dfrac{d^2y}{dx^2} = \\dfrac{d^2y}{dz^2} - \\dfrac{dy}{dz}$. Then solve $x^2\\dfrac{d^2y}{dx^2} + x\\dfrac{dy}{dx} + ${b * b}y = ${k}${n === 1 ? "x" : "x^2"}$.`,
        guide: [
          [
            1,
            "$\\dfrac{dz}{dx} = \\dfrac1x$, so $\\dfrac{dy}{dx} = \\dfrac1x\\dfrac{dy}{dz}$",
          ],
          [
            1,
            "$\\dfrac{d^2y}{dx^2} = -\\dfrac{1}{x^2}\\dfrac{dy}{dz} + \\dfrac{1}{x^2}\\dfrac{d^2y}{dz^2}$. Multiply by $x^2$",
          ],
          [
            1,
            `$\\dfrac{d^2y}{dz^2} + ${b * b}y = ${k}e^{${times(n)}z}$, with the roots $\\pm${b}i$`,
          ],
          [
            1,
            `$y_p = \\dfrac{${k}e^{${times(n)}z}}{${n * n} + ${b * b}} = e^{${times(n)}z}$`,
          ],
          [
            1,
            `$y = c_1\\cos(${b}\\ln x) + c_2\\sin(${b}\\ln x) + ${n === 1 ? "x" : "x^2"}$`,
          ],
        ],
      };
    },
  ],
  past: {
    test: [],
    final: [
      "edf51b95-2ca9-4304-871c-2a18933453be",
      "007a8047-ea77-4104-b958-2eac453e294b",
      "cc759b34-31ae-4131-bac8-c29fbc60c9b8",
      "3deedcd9-75c9-41e4-a28d-1f5ad3bd7755",
    ],
  },
};
export default lesson;
