import { arrow, box, graph, line, placeIn, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { plus, tidy, type Frame } from "./parts-pde";

const PI = Math.PI;
const E = Math.exp;

/** A bar that was 60 everywhere, `time` after its ends went into ice. */
const cooling = (time: number) => (x: number) =>
  [1, 3, 5, 7, 9, 11].reduce(
    (sum, n) => sum + (240 / PI / n) * Math.sin(n * x) * E(-n * n * time),
    0,
  );
/** 60 sin x + 20 sin 3x at the start. */
const two = (time: number) => (x: number) =>
  60 * Math.sin(x) * E(-time) + 20 * Math.sin(3 * x) * E(-9 * time);
/** From 30 everywhere to the straight line between 30 and 90. */
const settle = (time: number) => (x: number) =>
  [1, 2, 3, 4, 5, 6].reduce(
    (sum, n) =>
      sum +
      ((120 * (-1) ** n) / (n * PI)) *
        Math.sin((n * PI * x) / 2) *
        E(-n * n * time),
    30 + 30 * x,
  );

const bar: Frame = { at: [90, 60, 490, 220], x: [0, PI], y: [0, 70] };
const onBar = placeIn(bar);
const waves: Frame = { at: [70, 50, 540, 290], x: [0, PI], y: [0, 70] };
const onWaves = placeIn(waves);
const rod: Frame = { at: [90, 40, 520, 300], x: [0, 2], y: [0, 100] };
const onRod = placeIn(rod);

const lesson: Lesson = {
  id: "heat-flow",
  course: "Math 2127",
  title: "Heat flow and its steady state",
  topics: ["Heat equation", "Steady-state configuration for heat flow"],
  asked:
    "In the finals of 2022 and 2023, for 5 marks: a bar with both ends at zero. In the class test of 2026 you find the steady state of a rod. In 2022 the paper wrote $h^2$ for $c^2$.",
  recap: "write",
  stages: {
    bar: {
      label:
        "A hot bar with both ends in ice, and over it the temperature along the bar. At the start it is the same everywhere. Later it is a hill, and much later a low hill. Heat runs from the middle to both ends.",
      draw: [
        graph({
          ...bar,
          yName: "u",
          curves: [
            { f: cooling(0.45), part: "later", tone: "action" },
            { f: cooling(1.2), part: "last", tone: "action" },
          ],
        }),
        line(...onBar(0, 60), ...onBar(PI, 60), { part: "start" }),
        text(onBar(PI / 2, 0)[0], onBar(0, 60)[1] - 22, "start", {
          part: "start",
        }),
        text(onBar(PI / 2, 0)[0], onBar(0, 48.4)[1] + 26, "later", {
          part: "later",
          tone: "action",
        }),
        text(onBar(PI / 2, 0)[0], onBar(0, 23)[1] + 26, "much later", {
          part: "last",
          tone: "action",
        }),
        box(90, 325, 490, 44, [], { part: "bar" }),
        text(48, 347, "0°", { part: "bar" }),
        text(624, 347, "0°", { part: "bar" }),
        arrow(300, 347, 130, 347, { part: "flow", tone: "action" }),
        arrow(370, 347, 540, 347, { part: "flow", tone: "action" }),
      ],
    },
    separate: {
      steps: [
        "Try ${u = X(x)\\,T(t)}$",
        "${\\dfrac{X''}{X} = \\dfrac{T'}{c^2\\,T} = -p^2}$",
        "${X = c_1\\cos px + c_2\\sin px}$",
        "${T' = -c^2p^2\\,T}$",
        "${T = c_3\\,e^{-c^2p^2t}}$",
      ],
    },
    example: {
      steps: [
        "${u = 0}$ at ${x = 0}$: ${c_1 = 0}$",
        "${u = 0}$ at ${x = \\pi}$: ${p = n}$",
        "${u = \\displaystyle\\sum b_n\\sin nx\\;e^{-c^2n^2t}}$",
        "Start: ${60\\sin x + 20\\sin 3x}$",
        "So ${b_1 = 60}$, ${b_3 = 20}$, the rest 0",
        "${u = 60\\sin x\\;e^{-c^2t}}$ ${+\\; 20\\sin 3x\\;e^{-9c^2t}}$",
      ],
    },
    waves: {
      label:
        "The temperature along the bar at three times. The start has two hills with a dip between them. Soon it is one flat hill, and the middle is warmer than before. Later there is a single low arch.",
      draw: [
        graph({
          ...waves,
          yName: "u",
          curves: [
            { f: two(0), part: "start" },
            { f: two(0.1), part: "soon", tone: "action" },
            { f: two(0.9), part: "later", tone: "action", dashed: true },
          ],
        }),
        text(onWaves(0.72, 0)[0], onWaves(0, 57)[1] - 24, "start", {
          part: "start",
        }),
        text(onWaves(PI / 2, 0)[0], onWaves(0, 46.2)[1] - 24, "soon", {
          part: "soon",
          tone: "action",
        }),
        text(onWaves(PI / 2, 0)[0], onWaves(0, 24.4)[1] + 28, "later", {
          part: "later",
          tone: "action",
        }),
        text(onWaves(0, 0)[0], 370, "0"),
        text(onWaves(PI, 0)[0], 370, "π"),
      ],
    },
    rod: {
      label:
        "The temperature along a rod that is two long. Its left end is held at 30 degrees, and its right end at 90. At the start it is 30 everywhere. Later the curve hangs below a straight line. In the steady state it is this straight line.",
      draw: [
        graph({
          ...rod,
          yName: "u",
          yMarks: [30, 90],
          xMarks: [[2, "2"]],
          curves: [
            { f: settle(0.5), part: "later", tone: "action", dashed: true },
            { f: (x) => 30 + 30 * x, part: "line", tone: "action" },
          ],
        }),
        line(...onRod(0, 30), ...onRod(2, 30), { part: "start" }),
        text(onRod(1, 0)[0], onRod(0, 30)[1] + 24, "start", { part: "start" }),
        text(onRod(1.72, 0)[0], onRod(0, 49)[1], "later", {
          part: "later",
          tone: "action",
        }),
        text(onRod(0.86, 0)[0], onRod(0, 72)[1], "steady", {
          part: "line",
          tone: "action",
        }),
      ],
    },
    straight: {
      steps: [
        "Steady: ${\\dfrac{\\partial u}{\\partial t} = 0}$",
        "So ${\\dfrac{d^2u}{dx^2} = 0}$",
        "Integrate twice: ${u = Ax + B}$",
        "${u(0) = 30}$: ${B = 30}$",
        "${u(2) = 90}$: ${2A + 30 = 90}$, ${A = 30}$",
        "${u = 30x + 30}$",
      ],
    },
    rest: {
      steps: [
        "${u = u_s(x) + v(x, t)}$",
        "${u_s = 30x + 30}$ keeps the ends",
        "So ${v = 0}$ at both ends",
        "Start: ${v = 30 - (30x + 30) = -30x}$",
        "$v$: sines, and powers of $e$ that die out",
      ],
    },
    write: {
      steps: [
        "${\\dfrac{\\partial u}{\\partial t} = c^2\\,\\dfrac{\\partial^2 u}{\\partial x^2}}$",
        "${u = XT}$, with ${-p^2}$ so that $u$ dies out",
        "Ends: ${c_1 = 0}$, ${p = \\dfrac{n\\pi}{l}}$. Start: $b_n$",
        "${u = \\sum b_n\\sin\\dfrac{n\\pi x}{l}\\,e^{-c^2n^2\\pi^2t/l^2}}$",
        "Steady: ${u_t = 0}$, so ${u = Ax + B}$",
      ],
    },
  },
  scenes: [
    {
      id: "bar",
      title: "A bar cools down",
      lines: [
        {
          say: "A hot bar has both ends in ice. Its temperature is u, at the place x and the time t.",
          text: "A hot bar has both ends in ice. Its temperature is $u$, at the place $x$ and the time $t$.",
          cue: "bar:bar,start",
        },
        {
          say: "Heat runs from warm to cold, and more of it where the curve is steeper. So the corners cool first.",
          cue: "bar:bar,flow,start,later",
        },
        {
          say: "Where the curve is bent like a hill, more heat leaves than comes. So the speed of cooling is c squared times the bend.",
          text: "Where the curve is bent like a hill, more heat leaves than comes. So the speed of cooling is $c^2$ times the bend.",
          cue: "bar:bar,flow,later,last",
          formula:
            "\\dfrac{\\partial u}{\\partial t} = c^2\\,\\dfrac{\\partial^2 u}{\\partial x^2}",
        },
        {
          say: "Here c squared is the diffusivity of the material. It is large for copper and small for wood. Only one derivative in time, so nothing swings.",
          text: "Here $c^2$ is the **diffusivity** of the material. It is large for copper and small for wood. Only one derivative in time, so nothing swings.",
          cue: "bar:later,last",
        },
      ],
    },
    {
      id: "separate",
      title: "Separate the variables",
      lines: [
        {
          say: "Start like the string: a product of X and T, and both sides equal to a constant.",
          text: "Start like the string: a product of $X$ and $T$, and both sides equal to a constant.",
          cue: "separate:2",
          formula: "",
        },
        {
          say: "In x you get the same sines and cosines. In time you get something new: a power of e that falls.",
          text: "In $x$ you get the same sines and cosines. In time you get something new: a power of $e$ that falls.",
          cue: "separate:5",
        },
        {
          say: "Why minus p squared? With a plus, the bar would get hotter and hotter by itself. An exam gives this as: u goes to zero after a long time.",
          text: "Why $-p^2$? With a plus, the bar would get hotter and hotter by itself. An exam gives this as: $u = 0$ when ${t \\to \\infty}$.",
          cue: "separate:5",
        },
      ],
      stop: {
        question:
          "Which one solves $\\dfrac{\\partial u}{\\partial t} = 4\\,\\dfrac{\\partial^2 u}{\\partial x^2}$, with $u = 0$ at $x = 0$ and $x = \\pi$?",
        say: "Look at this bar, with both ends at zero. Which one solves it?",
        choices: [
          "$\\sin 3x\\;e^{-36t}$",
          "$\\sin 3x\\;e^{-12t}$",
          "$\\sin 3x\\cos 6t$",
          "$\\cos 3x\\;e^{-36t}$",
        ],
        answer: 0,
        because:
          "$c^2p^2 = 4 \\cdot 9 = 36$. The cosine of $x$ solves the equation too, but it is not zero at the ends. The cosine of $t$ belongs to a string.",
      },
    },
    {
      id: "ends",
      title: "Ends, then the start",
      lines: [
        {
          say: "Take a bar from zero to pi, with cold ends. As for the string, only sines with whole arches are left.",
          text: "Take a bar from 0 to $\\pi$, with cold ends. As for the string, only sines with whole arches are left.",
          cue: "example:3",
        },
        {
          say: "At the start the powers of e are one. So the start is a sine series, and you find b n as always.",
          text: "At the start the powers of $e$ are 1. So the start is a sine series, and you find $b_n$ as always.",
          cue: "example:4",
        },
        {
          say: "Is the start already a sum of sines? Then read off the numbers. Each sine gets its own power of e.",
          text: "Is the start already a sum of sines? Then read off the numbers. Each sine gets its own power of $e$.",
          cue: "example:6",
        },
        {
          say: "Look at the middle. It gets warmer first, because its neighbours are hotter. The wave with three arches dies nine times as fast.",
          cue: "waves:start,soon",
          formula: "e^{-9c^2t}",
        },
        {
          say: "Soon only the first arch is left, and it sinks slowly.",
          cue: "waves:later",
          formula: "60\\sin x\\;e^{-c^2t}",
        },
      ],
    },
    {
      id: "steady",
      title: "The steady state",
      lines: [
        {
          say: "Now hold the ends at two different temperatures, and wait. In the end nothing changes any more. This is the steady state.",
          text: "Now hold the ends at two different temperatures, and wait. In the end nothing changes any more. This is the **steady state**.",
          cue: "rod:start,later,line",
          formula: "\\dfrac{\\partial u}{\\partial t} = 0",
        },
        {
          say: "So the bend is zero, and the temperature is a straight line. The two ends give A and B.",
          text: "So the bend is zero, and the temperature is a straight line. The two ends give $A$ and $B$.",
          cue: "straight:6",
          formula: "",
        },
        {
          say: "And on the way there? Split u into the steady line, and a rest that dies out. The rest has cold ends, so you know how to solve it.",
          text: "And on the way there? Split $u$ into the steady line $u_s$, and a rest $v$ that dies out. The rest has cold ends, so you know how to solve it.",
          cue: "rest:5",
        },
        {
          say: "In a plate, the steady state has two directions. Then it is Laplace's equation.",
          cue: "rod:line",
          formula:
            "\\dfrac{\\partial^2 u}{\\partial x^2} + \\dfrac{\\partial^2 u}{\\partial y^2} = 0",
        },
      ],
      stop: {
        question:
          "You take a rod with ten times the $c^2$, and hold its ends at the same temperatures. What changes in the steady state?",
        say: "You take a rod that conducts better, with the same ends. What changes in the steady state?",
        choices: [
          "It gets ten times as warm",
          "The line gets steeper",
          "Nothing, but it is reached sooner",
          "The line turns into a sine",
        ],
        answer: 2,
        because:
          "$0 = c^2\\,\\dfrac{d^2u}{dx^2}$ gives a straight line for every $c$. Only the powers $e^{-c^2p^2t}$ know $c$, and they die out faster.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Write the heat equation, and say what u and c squared are.",
          text: "Write the heat equation, and say what $u$ and $c^2$ are.",
          cue: "write:1",
          formula: "",
        },
        {
          say: "Separate, and say why the constant is negative. Then use the ends, and last the start.",
          cue: "write:4",
        },
        {
          say: "For the steady state, the time derivative is zero. Two integrations and two ends, and you are done.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [long, left, right, x] = rand.of([
      [2, 20, 80, 0.5],
      [4, 10, 90, 1],
      [5, 90, 40, 2],
      [3, 40, 10, 1],
    ]);
    const slope = (right - left) / long;
    const high = rand.of([50, 80, 100]);
    const n = rand.of([2, 3]);
    const time = rand.of([0.1, 0.2]);
    const top = high * E(-0.5 * n * n * time);
    const [metal, c2, digits] = rand.of([
      ["copper", 1.1e-4, "1.1 \\cdot 10^{-4}"],
      ["steel", 1.2e-5, "1.2 \\cdot 10^{-5}"],
      ["brass", 3.4e-5, "3.4 \\cdot 10^{-5}"],
    ] as [string, number, string][]);
    const length = rand.of([0.2, 0.3, 0.5]);
    const half = (Math.LN2 * length * length) / (c2 * PI * PI);
    const [cold, warm, all] = rand.of([
      [20, 60, 50],
      [10, 50, 40],
      [30, 90, 60],
    ]);
    const rise = (warm - cold) / 2;
    const c = rand.of([2, 3, 5]);
    const m = rand.of([2, 4]);
    return [
      number(
        `The ends of a rod, $x = 0$ and $x = ${long}$ m, are held at ${left} °C and ${right} °C. How warm is it at $x = ${x}$ m in the steady state?`,
        left + slope * x,
        "°C",
        `$u = Ax + B$ with $B = ${left}$ and $A = \\dfrac{${right} - ${left}}{${long}} = ${slope}$. So $u = ${left} ${plus(slope)} \\cdot ${x} = ${tidy(left + slope * x)}$ °C.`,
      ),
      choice(
        rand,
        `Which one solves $\\dfrac{\\partial u}{\\partial t} = ${c}\\,\\dfrac{\\partial^2 u}{\\partial x^2}$, with $u = 0$ at $x = 0$ and $x = \\pi$?`,
        [
          `$\\sin ${m}x\\;e^{-${c * m * m}t}$`,
          `$\\sin ${m}x\\;e^{-${c * m}t}$`,
          `$\\sin ${m}x\\;e^{${c * m * m}t}$`,
          `$\\cos ${m}x\\;e^{-${c * m * m}t}$`,
        ],
        `Two derivatives by $x$ bring $-${m * m}$, so in time you need $-${c} \\cdot ${m * m} = -${c * m * m}$. Zero at the ends needs a sine.`,
      ),
      number(
        `A bar from 0 to $\\pi$ has cold ends, $u = 0$, and starts as $${high}\\sin ${n}x$ °C. With $c^2 = 0.5$, how warm is its hottest place at $t = ${time}$?`,
        top,
        "°C",
        `$u = ${high}\\sin ${n}x\\;e^{-0.5 \\cdot ${n * n}t}$. The sine is at most 1, so it is $${high}\\,e^{${tidy(-0.5 * n * n * time)}} = ${tidy(top, 1)}$ °C.`,
      ),
      sort(
        rand,
        "With $c = 1$: what does each one describe?",
        {
          "A string": ["$\\sin 2x\\cos 2t$", "$\\sin(x - t)$"],
          "A cooling bar": ["$e^{-4t}\\sin 2x$", "$e^{-9t}\\sin 3x$"],
          "A steady bar": ["$3 + 2x$", "$40 - 5x$"],
        },
        "A string swings in time, a bar dies out in time, and in the steady state there is no time at all.",
      ),
      choice(
        rand,
        `A bar of the length 2 is ${all} °C everywhere. Then its ends $x = 0$ and $x = 2$ are held at ${cold} °C and ${warm} °C. You write $u = u_s + v$, with the steady line $u_s$. How does $v$ start?`,
        [
          `$${all - cold} - ${rise}x$`,
          `$${cold} + ${rise}x$`,
          `$${all}$`,
          `$${all + cold} + ${rise}x$`,
        ],
        `$u_s = ${cold} + ${rise}x$, and $v(x, 0) = ${all} - u_s = ${all - cold} - ${rise}x$.`,
      ),
      number(
        `A ${metal} bar is ${length} m long, with $c^2 = ${digits}$ m²/s and cold ends. After how many seconds is its first arch half as high?`,
        half,
        "s",
        `$e^{-c^2\\pi^2t/l^2} = \\dfrac12$ gives $t = \\dfrac{l^2\\ln 2}{c^2\\pi^2} = ${tidy(half, half < 100 ? 1 : 0)}$ s.`,
      ),
      order(
        rand,
        "Solve a bar with cold ends. What comes first?",
        [
          "Put in $u = X(x)\\,T(t)$",
          "Set both sides equal to $-p^2$",
          "Solve for $X$ and $T$",
          "Use the ends to get $p = \\dfrac{n\\pi}{l}$",
          "Use the start to get $b_n$",
        ],
        "The ends hold for all times, so they choose the sines. The start only says how much of each there is.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [a, b, n] = rand.of([
        [40, 15, 2],
        [90, 25, 4],
        [70, 30, 5],
      ]);
      return {
        ask: `The ends $x = 0$ and $x = \\pi$ of a bar are kept at 0 °C. At $t = 0$ its temperature is $${a}\\sin x + ${b}\\sin ${n}x$. Solve $\\dfrac{\\partial u}{\\partial t} = c^2\\,\\dfrac{\\partial^2 u}{\\partial x^2}$ by separation of variables. Which part dies out first?`,
        guide: [
          [
            1,
            "$u = XT$ gives $\\dfrac{X''}{X} = \\dfrac{T'}{c^2\\,T} = -p^2$. It is negative, because $u$ has to die out",
          ],
          [1, "$u = (c_1\\cos px + c_2\\sin px)\\,e^{-c^2p^2t}$"],
          [
            1,
            "$u(0, t) = 0$ gives $c_1 = 0$, and $u(\\pi, t) = 0$ gives $p = n$",
          ],
          [
            1,
            `$u = \\displaystyle\\sum b_n\\sin nx\\;e^{-c^2n^2t}$, and the start gives $b_1 = ${a}$, $b_${n} = ${b}$`,
          ],
          [
            1,
            `$u = ${a}\\sin x\\;e^{-c^2t} + ${b}\\sin ${n}x\\;e^{-${n * n}c^2t}$. The second part dies out first`,
          ],
        ],
      };
    },
    (rand) => {
      const [a, b] = rand.of([
        [20, 80],
        [10, 50],
        [25, 100],
      ]);
      const d = b - a;
      return {
        ask: `A rod from $x = 0$ to $x = l$ is ${a} °C everywhere. From $t = 0$ on, its end $x = l$ is held at ${b} °C, and the other end at ${a} °C. Find the steady state, and then $u(x, t)$.`,
        guide: [
          [
            1,
            "Steady: $\\dfrac{\\partial u}{\\partial t} = 0$, so $\\dfrac{d^2u}{dx^2} = 0$ and $u_s = Ax + B$",
          ],
          [
            1,
            `$B = ${a}$ and $Al + B = ${b}$, so $u_s = ${a} + \\dfrac{${d}x}{l}$`,
          ],
          [
            1,
            `$u = u_s + v$. $v$ is zero at both ends, and $v(x, 0) = -\\dfrac{${d}x}{l}$`,
          ],
          [
            1,
            "$v = \\displaystyle\\sum b_n\\sin\\dfrac{n\\pi x}{l}\\;e^{-c^2n^2\\pi^2t/l^2}$",
          ],
          [
            1,
            `$b_n = \\dfrac2l\\displaystyle\\int_0^l\\left(-\\dfrac{${d}x}{l}\\right)\\sin\\dfrac{n\\pi x}{l}\\,dx = \\dfrac{${2 * d}(-1)^n}{n\\pi}$`,
          ],
          [
            1,
            `$u = ${a} + \\dfrac{${d}x}{l} + \\dfrac{${2 * d}}{\\pi}\\displaystyle\\sum\\dfrac{(-1)^n}{n}\\sin\\dfrac{n\\pi x}{l}\\;e^{-c^2n^2\\pi^2t/l^2}$`,
          ],
        ],
      };
    },
  ],
  past: {
    test: ["3a0a1bc8-9b99-4050-8653-e1048d08939f"],
    final: [
      "0f0d10e0-b7de-44f7-8fd5-214568ed2f0e",
      "5a91f26c-08aa-4215-b383-e209ed410553",
    ],
  },
};
export default lesson;
