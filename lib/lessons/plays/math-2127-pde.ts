import {
  threads,
  tidy,
  type Frame,
  type Place,
} from "@/data/lessons/math-2127/parts-pde";
import { dot, graph, line, placeIn, text } from "../draw";
import type { Play } from "../types";

const PI = Math.PI;
const near = (a: number, b: number, room: number) => Math.abs(a - b) < room;
/** A sum such as `3x − y + 4`. Terms with a zero are left out. */
const sum = (...terms: [factor: number, name: string][]) =>
  terms
    .filter(([factor]) => tidy(factor) !== "0")
    .map(([factor, name], i) => {
      const size = tidy(Math.abs(factor));
      const sign = factor < 0 ? "−" : i ? "+" : "";
      return (
        sign + (i ? " " : "") + (name && size === "1" ? name : size + name)
      );
    })
    .join(" ") || "0";

/** The arch z = 4 - y^2 at x = 0, carried on by p + mq = k. */
const surface = (m: number, k: number, x: number, y: number) =>
  k * x + 4 - (y - m * x) ** 2;
const A: Place = [3, -1, 5];

const lagrange: Play = {
  knobs: [
    { id: "m", name: "m", from: -0.5, to: 0.7, step: 0.1, start: 0 },
    { id: "k", name: "k", from: 0, to: 1, step: 0.1, start: 0 },
  ],
  goals: [
    {
      ask: "The equation is $p + mq = k$. The top of the arch starts over $y = 0$. Let it end over $y = 1.5$ at $x = 3$.",
      hint: "$\\dfrac{dx}{1} = \\dfrac{dy}{m}$, so $y$ changes by $m$ for each step in $x$.",
      done: ({ m }) => near(m, 0.5, 0.06),
    },
    {
      ask: "The top starts at $z = 4$. Let it end at $z = 5.5$ at $x = 3$.",
      hint: "$\\dfrac{dx}{1} = \\dfrac{dz}{k}$, so $z$ grows by $k$ for each step in $x$.",
      done: ({ k }) => near(k, 0.5, 0.06),
    },
    {
      ask: "Find an equation whose surface goes through $A = (3, -1, 5)$.",
      hint: "The arch gives $z - kx = 4 - (y - mx)^2$. Put in the point $A$.",
      done: ({ m, k }) => near(surface(m, k, A[0], A[1]), A[2], 0.15),
    },
  ],
  show: ({ m, k }) => {
    const shift = m === 0 ? "y" : `(${sum([1, "y"], [-m, "x"])})`;
    return {
      label: `An arch at the wall x = 0, and the threads that leave it. For each step in x, y changes by ${tidy(m)} and z by ${tidy(k)}.`,
      draw: threads(m, k, {
        unit: 62,
        zero: [400, 250],
        to: 3,
        points: [["A", A]],
      }),
      read: [
        ["Equation", `${sum([1, "p"], [m, "q"])} = ${tidy(k)}`],
        ["Surface", `z = ${sum([k, "x"], [4, ""])} − ${shift}²`],
        ["Top at x = 3", `y = ${tidy(3 * m)}, z = ${tidy(4 + 3 * k)}`],
        ["At x = 3, y = −1", `z = ${tidy(surface(m, k, A[0], A[1]))}`],
      ],
    };
  },
};

/** The number a of each line z = ax - a^2 through the point (2, h). */
const through = (h: number) =>
  h > 1 ? [] : h === 1 ? [1] : [1 - Math.sqrt(1 - h), 1 + Math.sqrt(1 - h)];

const standardForms: Play = {
  knobs: [
    { id: "a", name: "a", from: -2, to: 2.5, step: 0.1, start: 0 },
    {
      id: "h",
      name: "Height of P",
      from: -2,
      to: 2,
      step: 0.25,
      start: -1.25,
    },
  ],
  goals: [
    {
      ask: "Each $a$ gives a line $z = ax - a^2$. Let it touch the curve at $x = 3$.",
      hint: "The derivative by $a$ is zero there: $0 = x - 2a$.",
      done: ({ a }) => near(a, 1.5, 0.06),
    },
    {
      ask: "Now send a line through the point $P$, at $x = 2$.",
      hint: "$h = 2a - a^2$ is a quadratic for $a$. Often it has two answers.",
      done: ({ a, h }) => near(2 * a - a * a, h, 0.1),
    },
    {
      ask: "Move $P$ until only one line goes through it, and take this line.",
      hint: "Below the curve there are two lines, and above it none. So where is $P$?",
      done: ({ a, h }) => near(h, 1, 0.05) && near(a, 1, 0.06),
    },
  ],
  show: ({ a, h }) => {
    const cut: Frame = {
      at: [50, 40, 570, 340],
      x: [-4.5, 6.5],
      y: [-3, 6.6],
    };
    const on = placeIn(cut);
    const all = through(h);
    return {
      label: `The parabola z = x squared over 4, a line with a = ${tidy(a)} that touches it at x = ${tidy(2 * a)}, and a point P at x = 2 and z = ${tidy(h)}.`,
      draw: [
        graph({
          ...cut,
          xName: "x",
          yName: "z",
          curves: [
            { f: (x) => (x * x) / 4 },
            { f: (x) => a * x - a * a, tone: "action" },
          ],
        }),
        dot(...on(2 * a, a * a), { tone: "action" }),
        dot(...on(2, h)),
        h < 1
          ? text(on(2, h)[0] + 24, on(2, h)[1] + 18, "P")
          : text(on(2, h)[0] - 24, on(2, h)[1] - 16, "P"),
      ],
      read: [
        ["Line", `z = ${sum([a, "x"], [-a * a, ""])}`],
        ["Touches at", `x = ${tidy(2 * a)}`],
        [
          "Lines through P",
          all.length === 0
            ? "none"
            : all.length === 1
              ? "one, a = 1"
              : `two, a = ${tidy(all[0])} and ${tidy(all[1])}`,
        ],
      ],
    };
  },
};

const stringEquation: Play = {
  knobs: [
    { id: "b", name: "Mode 2, b₂", from: 0, to: 0.8, step: 0.05, start: 0.4 },
    {
      id: "t",
      name: "Time",
      unit: "periods",
      from: 0,
      to: 1,
      step: 0.025,
      start: 0,
    },
  ],
  goals: [
    {
      ask: "Take the second mode away, and find a time when the string is flat.",
      hint: "$\\sin x\\cos ct$ is flat when the cosine is zero.",
      done: ({ b, t }) => b < 0.03 && near(Math.abs(t - 0.5), 0.25, 0.02),
    },
    {
      ask: "Give $b_2$ at least 0.3. Find a time when you see only the second mode.",
      hint: "The first mode has to be flat then.",
      done: ({ b, t }) => b > 0.28 && near(Math.abs(t - 0.5), 0.25, 0.02),
    },
    {
      ask: "Keep $b_2$ at 0.3 or more. When does the string have its first shape again?",
      hint: "The second mode is back after half a period. Is the first one back too?",
      done: ({ b, t }) => b > 0.28 && t > 0.985,
    },
  ],
  show: ({ b, t }) => {
    const string: Frame = {
      at: [50, 40, 570, 340],
      x: [0, PI],
      y: [-1.7, 1.7],
    };
    const on = placeIn(string);
    const [one, two] = [Math.cos(2 * PI * t), b * Math.cos(4 * PI * t)];
    return {
      label: `A string after ${tidy(t, 3)} periods. Its first mode stands at ${tidy(one)}, and its second mode at ${tidy(two)}. The dashed curve is the start.`,
      draw: [
        graph({
          ...string,
          curves: [
            {
              f: (x) => Math.sin(x) + b * Math.sin(2 * x),
              dashed: true,
              tone: "soft",
            },
            {
              f: (x) => one * Math.sin(x) + two * Math.sin(2 * x),
              tone: "action",
            },
          ],
        }),
        dot(...on(0, 0)),
        dot(...on(PI, 0)),
      ],
      read: [
        ["First mode, sin x", tidy(one)],
        ["Second mode, sin 2x", tidy(two)],
      ],
    };
  },
};

const START = 60;
/** The waves of what is missing to the steady line, for a bar from 0 to 1. */
const missing = (left: number, right: number, time: number) => (x: number) =>
  Array.from({ length: 40 }, (_, i) => i + 1).reduce(
    (sum, n) =>
      sum +
      (2 / (n * PI)) *
        (START - left - (START - right) * (-1) ** n) *
        Math.sin(n * PI * x) *
        Math.exp(-n * n * PI * PI * time),
    0,
  );
/** The largest distance to the steady line. */
const away = (left: number, right: number, time: number) => {
  if (time === 0)
    return Math.max(Math.abs(START - left), Math.abs(START - right));
  const rest = missing(left, right, time);
  return Math.max(
    ...Array.from({ length: 51 }, (_, i) => Math.abs(rest(i / 50))),
  );
};

const heatFlow: Play = {
  knobs: [
    {
      id: "left",
      name: "Left end",
      unit: "°C",
      from: 0,
      to: 100,
      step: 10,
      start: 0,
    },
    {
      id: "right",
      name: "Right end",
      unit: "°C",
      from: 0,
      to: 100,
      step: 10,
      start: 0,
    },
    {
      id: "time",
      name: "Time, c²t/l²",
      from: 0,
      to: 0.6,
      step: 0.01,
      start: 0.02,
    },
  ],
  goals: [
    {
      ask: "The bar was 60 °C everywhere. Hold its left end at 20 °C. Which right end gives 50 °C in the middle in the steady state?",
      hint: "The steady state is a straight line. Its middle is the mean of both ends.",
      done: ({ left, right }) => left === 20 && right === 80,
    },
    {
      ask: "Keep two ends that differ by 20 °C or more. Wait until the bar is nowhere more than 1 °C away from its steady line.",
      hint: "The first wave dies like $e^{-\\pi^2c^2t/l^2}$.",
      done: ({ left, right, time }) =>
        Math.abs(left - right) >= 20 && away(left, right, time) < 1,
    },
    {
      ask: "Find two different ends for which the middle stays at 60 °C all the time.",
      hint: "One end has to be as much too warm as the other one is too cold.",
      done: ({ left, right }) => left + right === 120 && left !== right,
    },
  ],
  show: ({ left, right, time }) => {
    const bar: Frame = {
      at: [80, 40, 530, 330],
      x: [0, 1],
      y: [0, 105],
      yMarks: [50, 100],
    };
    const on = placeIn(bar);
    const steady = (x: number) => left + (right - left) * x;
    const rest = missing(left, right, time);
    const now = (x: number) => (time === 0 ? START : steady(x) + rest(x));
    return {
      label: `The temperature along a bar with ${left} degrees at its left end and ${right} degrees at its right end. In the middle it is ${tidy(now(0.5), 1)} degrees now. The dashed line is the steady state.`,
      draw: [
        graph({ ...bar, yName: "u", curves: [{ f: now, tone: "action" }] }),
        line(...on(0, left), ...on(1, right), { dashed: true }),
        dot(...on(0.5, now(0.5)), { tone: "action" }),
      ],
      read: [
        ["Middle now", `${tidy(now(0.5), 1)} °C`],
        ["Middle, steady", `${tidy(steady(0.5), 1)} °C`],
        ["Farthest from steady", `${tidy(away(left, right, time), 1)} °C`],
      ],
    };
  },
};

export const plays: Record<string, Play> = {
  "pde-lagrange": lagrange,
  "pde-standard-forms": standardForms,
  "string-equation": stringEquation,
  "heat-flow": heatFlow,
};
