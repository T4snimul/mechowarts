import {
  arrow,
  dot,
  graph,
  line,
  path,
  placeIn,
  text,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  along,
  axes,
  num,
  ratio,
  sum,
  times,
  trace,
  type Frame,
} from "./parts-math1227-c";

const time: Frame = { at: [70, 40, 540, 330], x: [0, 1.7], y: [0, 8.6] };
const plane: Frame = { at: [80, 40, 500, 330], x: [0, 8.6], y: [0, 6.4] };

/** x' = -4x + y, y' = 4x - 4y, from any start. */
const tanks = (x: number, y: number) => {
  const slow = (2 * x + y) / 4;
  const fast = (2 * x - y) / 4;
  return (t: number): [number, number] => [
    slow * Math.exp(-2 * t) + fast * Math.exp(-6 * t),
    2 * slow * Math.exp(-2 * t) - 2 * fast * Math.exp(-6 * t),
  ];
};
const start = tanks(8, 0);
const route = (x: number, y: number) => along(0, 3, tanks(x, y), 200);

/** A tank with its water. */
const tank = (x: number, name: string, part: string) => [
  path(`M${x} 110V320H${x + 150}V110`, { part }),
  line(x + 4, 136, x + 146, 136, { part, tone: "soft" }),
  text(x + 75, 228, name, { part }),
];

const lesson: Lesson = {
  id: "ode-systems",
  course: "Math 1227",
  title: "Systems of differential equations",
  topics: ["System of differential equations"],
  asked:
    "It is in the syllabus, but no paper in our question bank asks for it. So this lesson is short, and as deep as a question of 3 to 5 marks.",
  recap: "write",
  stages: {
    tanks: {
      label:
        "Two tanks of ten litres. Thirty litres of clean water a minute flow into the first one. Forty flow from the first to the second, and ten flow back. Thirty leave the second.",
      draw: [
        tank(130, "x", "first"),
        tank(400, "y", "second"),
        arrow(24, 180, 124, 180, { part: "clean" }),
        text(72, 152, "30", { part: "clean", small: true }),
        arrow(284, 180, 394, 180, { part: "over", tone: "action" }),
        text(339, 152, "40", { part: "over", small: true, tone: "action" }),
        arrow(396, 280, 286, 280, { part: "back" }),
        text(341, 310, "10", { part: "back", small: true }),
        arrow(554, 230, 654, 230, { part: "out" }),
        text(604, 202, "30", { part: "out", small: true }),
        text(205, 72, "10 litres", { part: "first", small: true }),
        text(475, 72, "10 litres", { part: "second", small: true }),
        text(340, 385, "flows in litres a minute", { small: true }),
      ],
    },
    remove: {
      steps: [
        "${(D + 4)x - y = 0}$ and ${-4x + (D + 4)y = 0}$",
        "$D + 4$ on the first, and add: ${(D + 4)^2x - 4x = 0}$",
        "${(D^2 + 8D + 12)\\,x = 0}$, roots $-2, -6$",
        "${x = c_1e^{-2t} + c_2e^{-6t}}$",
        "${y = (D + 4)x = 2c_1e^{-2t} - 2c_2e^{-6t}}$",
      ],
    },
    time: {
      label:
        "The salt in both tanks against time. x starts at eight and falls. y starts at zero, rises to about three, and then falls too. Later y is twice as big as x.",
      draw: [
        graph({
          ...time,
          xName: "t",
          xMarks: [0.5, 1, 1.5],
          yMarks: [4, 8],
          curves: [
            { f: (t) => start(t)[0], part: "x" },
            { f: (t) => start(t)[1], part: "y", tone: "action" },
          ],
        }),
        text(130, 120, "x", { part: "x", at: "start" }),
        text(250, 235, "y", { part: "y", tone: "action", at: "start" }),
      ],
    },
    plane: {
      label:
        "Each start gives a path in the plane of x and y. All paths bend towards one straight line, y equals two x, and run along it into zero.",
      draw: [
        axes({ ...plane, xName: "x", yName: "y", xMarks: [4, 8], yMarks: [4] }),
        trace(
          plane,
          [
            [0, 0],
            [3.1, 6.2],
          ],
          { part: "line", tone: "action", dashed: true },
        ),
        [
          [8, 0],
          [8, 4],
          [0.8, 6],
          [4, 0],
        ].map(([x, y]) => [
          trace(plane, route(x, y), { part: "paths" }),
          dot(...placeIn(plane)(x, y), { part: "paths" }),
        ]),
        text(300, 62, "y = 2x", { part: "line", tone: "action", at: "start" }),
      ],
    },
    matrix: {
      steps: [
        "${X' = AX}$ with ${A = \\begin{pmatrix}-4 & 1\\\\4 & -4\\end{pmatrix}}$",
        "${|A - \\lambda I| = (\\lambda + 4)^2 - 4 = 0}$",
        "$\\lambda = -2$ with ${\\begin{pmatrix}1\\\\2\\end{pmatrix}}$, and ${\\lambda = -6}$ with ${\\begin{pmatrix}1\\\\-2\\end{pmatrix}}$",
        "${X = c_1\\begin{pmatrix}1\\\\2\\end{pmatrix}e^{-2t} + c_2\\begin{pmatrix}1\\\\-2\\end{pmatrix}e^{-6t}}$",
      ],
    },
    write: {
      steps: [
        "Write both equations with $D$, all unknowns on the left",
        "Remove one unknown, as in simple algebra",
        "Solve the equation that is left",
        "Get the other unknown from a **given** equation",
        "As many constants as the order of the equation in step 3",
      ],
    },
  },
  scenes: [
    {
      id: "tanks",
      title: "Two tanks",
      lines: [
        {
          say: "Two tanks hold salt water, and pumps move it round. Call the grams of salt in them x and y.",
          text: "Two tanks hold salt water, and pumps move it round. Call the grams of salt in them $x$ and $y$.",
          cue: "tanks:first,second,over,back",
        },
        {
          say: "Each minute, forty litres leave the first tank. That is four times what it holds, so it loses four x.",
          text: "Each minute, 40 litres leave the first tank. That is four times what it holds, so it loses $4x$.",
          cue: "tanks:first,over",
        },
        {
          say: "Ten litres come back from the second tank, and bring y with them. The clean water brings nothing.",
          text: "Ten litres come back from the second tank, and bring $y$ with them. The clean water brings nothing.",
          cue: "tanks:back,clean",
          formula: "x' = -4x + y",
        },
        {
          say: "In the second equation x and y stand together too. You can't solve one without the other. This is a system.",
          text: "In the second equation $x$ and $y$ stand together too. You can't solve one without the other. This is a **system**.",
          cue: "tanks:second,over,back,out",
          formula: "x' = -4x + y,\\quad y' = 4x - 4y",
        },
      ],
    },
    {
      id: "remove",
      title: "Remove one unknown",
      lines: [
        {
          say: "Write D for the derivative by t. Then you can treat D like a number, and remove y.",
          text: "Write $D$ for the derivative by $t$. Then you can treat $D$ like a number, and remove $y$.",
          cue: "remove:1",
          formula: "",
        },
        {
          say: "Let D plus four work on the first line, and add the second. Now y is gone.",
          text: "Let $D + 4$ work on the first line, and add the second. Now $y$ is gone.",
          cue: "remove:2",
        },
        {
          say: "What is left is an equation that you know. Find the roots, and write x.",
          text: "What is left is an equation that you know. Find the roots, and write $x$.",
          cue: "remove:4",
        },
        {
          say: "Now take y from the first line. Don't solve a new equation for it, because that would bring false constants.",
          text: "Now take $y$ from the first line. Don't solve a new equation for it, because that would bring false constants.",
          cue: "remove:5",
        },
      ],
      stop: {
        question: "$x' = y$ and $y' = -9x$. Which equation is left for $x$?",
        say: "The derivative of x is y, and the derivative of y is minus nine x. Which equation is left for x?",
        choices: [
          "$x'' + 9x = 0$",
          "$x'' - 9x = 0$",
          "$x' + 9x = 0$",
          "$x'' + 9x' = 0$",
        ],
        answer: 0,
        because:
          "Differentiate the first one: $x'' = y' = -9x$. So $x$ swings, with $x = c_1\\cos 3t + c_2\\sin 3t$, and $y = x'$.",
      },
    },
    {
      id: "time",
      title: "What the tanks do",
      lines: [
        {
          say: "Start with eight grams in the first tank only. That makes both constants four.",
          text: "Start with $x = 8$ and $y = 0$. That makes both constants 4.",
          cue: "time:x",
          formula: "x = 4e^{-2t} + 4e^{-6t}",
        },
        {
          say: "The second tank fills with salt at first, and later the clean water washes both out.",
          cue: "time:y",
          formula: "y = 8e^{-2t} - 8e^{-6t}",
        },
        {
          say: "Now draw y against x. From every start, the path soon runs along the same straight line.",
          text: "Now draw $y$ against $x$. From every start, the path soon runs along the same straight line.",
          cue: "plane:paths,line",
          formula: "",
        },
      ],
    },
    {
      id: "matrix",
      title: "The same with a matrix",
      lines: [
        {
          say: "Put the four numbers into a matrix A. Its eigenvalues are exactly our roots.",
          text: "Put the four numbers into a matrix $A$. Its eigenvalues are exactly our roots.",
          cue: "matrix:2",
        },
        {
          say: "Each eigenvalue has its eigenvector. The first one is one, two. It is the straight line in the picture.",
          text: "Each eigenvalue has its eigenvector. The first one is $(1, 2)$. It is the straight line in the picture.",
          cue: "matrix:3",
        },
        {
          say: "So you can write the whole solution at once. The part with the more negative number dies out first.",
          cue: "matrix:4",
        },
      ],
      stop: {
        question:
          "The eigenvalues of a system are $-1$ and $-5$. What is left after a long time?",
        say: "The eigenvalues of a system are minus one and minus five. Which part is left for the longest time?",
        choices: [
          "The part with $e^{-t}$",
          "The part with $e^{-5t}$",
          "Both, equally big",
          "None, both grow",
        ],
        answer: 0,
        because:
          "$e^{-5t}$ dies out much faster than $e^{-t}$. So the path ends up along the eigenvector of $-1$.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Write the system with D, and remove one unknown.",
          text: "Write the system with $D$, and remove one unknown.",
          cue: "write:2",
          formula: "",
        },
        {
          say: "Solve what is left, and put it into a given equation to get the other unknown.",
          cue: "write:4",
        },
        {
          say: "Then count your constants. Two first order equations have two.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [a, b] = rand.of([
      [1, 2],
      [-3, 1],
      [2, 3],
      [-1, 4],
    ]);
    const [p, q] = rand.of([
      [3, 2],
      [5, 6],
      [4, 13],
    ]);
    const [x0, y0] = rand.of([
      [6, 2],
      [9, 1],
      [5, 3],
    ]);
    const s = rand.of([2, 3, 5]);
    return [
      number(
        `$x' = ${sum([a, "x"], [b, "y"])}$ and $y' = ${sum([b, "x"], [a, "y"])}$. What is the bigger root of the equation for $x$?`,
        a + b,
        "",
        `Remove $y$: $(D ${a < 0 ? "+" : "-"} ${Math.abs(a)})^2x - ${b === 1 ? "" : b * b}x = 0$. So $m ${a < 0 ? "+" : "-"} ${Math.abs(a)} = \\pm${b}$, and the roots are $${a + b}$ and $${a - b}$.`,
      ),
      choice(
        rand,
        `$x' = y$ and $y' = -${q}x - ${p}y$. Which equation does $x$ solve?`,
        [
          `$x'' + ${p}x' + ${q}x = 0$`,
          `$x'' - ${p}x' - ${q}x = 0$`,
          `$x'' + ${q}x' + ${p}x = 0$`,
          `$x' + ${p + q}x = 0$`,
        ],
        `$x'' = y' = -${q}x - ${p}y$, and $y = x'$. So $x'' = -${p}x' - ${q}x$.`,
      ),
      number(
        `$x = c_1e^{3t} + c_2e^{-t}$ and $y = c_1e^{3t} - c_2e^{-t}$ solve a system. At $t = 0$: $x = ${x0}$ and $y = ${y0}$. How big is $c_1$?`,
        (x0 + y0) / 2,
        "",
        `$c_1 + c_2 = ${x0}$ and $c_1 - c_2 = ${y0}$. Add them: $2c_1 = ${x0 + y0}$.`,
      ),
      choice(
        rand,
        `You found $x = c_1e^{${s}t} + c_2e^{-${s}t}$, and the first equation is $x' = ${s}y$. What is $y$?`,
        [
          `$c_1e^{${s}t} - c_2e^{-${s}t}$`,
          `$c_3e^{${s}t} + c_4e^{-${s}t}$`,
          `$c_1e^{${s}t} + c_2e^{-${s}t}$`,
          `$${s * s}(c_1e^{${s}t} - c_2e^{-${s}t})$`,
        ],
        `$y = \\dfrac{x'}{${s}} = \\dfrac{${s}c_1e^{${s}t} - ${s}c_2e^{-${s}t}}{${s}}$. New constants $c_3$ and $c_4$ would be two too many.`,
      ),
      sort(
        rand,
        "These are the eigenvalues of some systems. What do the solutions do?",
        {
          "Die out": ["$-2$ and $-6$", "$-1 \\pm 3i$"],
          "Swing for ever": ["$\\pm2i$"],
          "Grow, for nearly every start": ["$1$ and $-4$", "$2$ and $5$"],
        },
        "One positive eigenvalue is enough to grow. The real part decides, and with a real part of zero the swing keeps its size.",
      ),
      order(
        rand,
        "Solve a system of two equations by removing $y$. What comes first?",
        [
          "Write both equations with $D$",
          "Combine them so that $y$ is gone",
          "Solve the equation for $x$",
          "Put $x$ into a given equation, and get $y$",
          "Find the constants from the start values",
        ],
        "The start values are for $x$ and for $y$, so both have to be known first.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [a, b, c, d, m, n] = rand.of([
        [1, 2, 3, 2, 4, -1],
        [4, -2, 1, 1, 2, 3],
        [3, 1, 2, 2, 4, 1],
      ]);
      const own = (value: number) =>
        `D ${value < 0 ? "+" : "-"} ${Math.abs(value)}`;
      const part = (top: number, name: string) => {
        const size = ratio(Math.abs(top), Math.abs(b));
        const sign = top * b < 0 ? "-" : "+";
        return [sign, (size === "1" ? "" : size) + name];
      };
      const [s1, t1] = part(m - a, `c_1e^{${times(m)}t}`);
      const [s2, t2] = part(n - a, `c_2e^{${times(n)}t}`);
      const y0 = (2 * (m - a) + 2 * (n - a)) / b;
      return {
        ask: `Solve the system $\\dfrac{dx}{dt} = ${sum([a, "x"], [b, "y"])}$ and $\\dfrac{dy}{dt} = ${sum([c, "x"], [d, "y"])}$, with $x = 4$ and $y = ${y0}$ at $t = 0$.`,
        guide: [
          [
            1,
            `$(${own(a)})x ${b < 0 ? "+" : "-"} ${times(Math.abs(b))}y = 0$ and $-${times(c)}x + (${own(d)})y = 0$`,
          ],
          [
            1,
            `Remove $y$: $[(${own(a)})(${own(d)}) ${b * c < 0 ? "+" : "-"} ${Math.abs(b * c)}]\\,x = 0$, so $(${sum([1, "D^2"], [-(a + d), "D"], [a * d - b * c, ""])})\\,x = 0$`,
          ],
          [
            1,
            `Roots ${num(m)} and ${num(n).replace("-", "−")}: $x = c_1e^{${times(m)}t} + c_2e^{${times(n)}t}$`,
          ],
          [
            1,
            `$y = ${b === 1 ? `x' - ${times(a)}x` : `\\dfrac{x' - ${times(a)}x}{${b}}`} =${s1 === "-" ? "-" : ""}${t1} ${s2} ${t2}$`,
          ],
          [1, `Both start values together give $c_1 = 2$ and $c_2 = 2$`],
        ],
      };
    },
  ],
  past: { test: [], final: [] },
};
export default lesson;
