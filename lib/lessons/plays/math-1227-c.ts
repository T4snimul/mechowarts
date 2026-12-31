import {
  along,
  axes,
  drop,
  field,
  level,
  partial,
  released,
  slope,
  tidy,
  trace,
  type Frame,
} from "@/data/lessons/math-1227/parts-math1227-c";
import { dot, graph, line, path, placeIn } from "../draw";
import type { Play } from "../types";

const near = (one: number, other: number, room: number) =>
  Math.abs(one - other) <= room;

const TEA: Frame = { at: [80, 50, 530, 300], x: [0, 40], y: [0, 100] };
const teaAt = (start: number, k: number, t: number) =>
  30 + (start - 30) * Math.exp(-k * t);
const tea: Play = {
  knobs: [
    {
      id: "start",
      name: "Start",
      unit: "°C",
      from: 0,
      to: 100,
      step: 5,
      start: 90,
    },
    {
      id: "k",
      name: "k",
      unit: "per min",
      from: 0.01,
      to: 0.15,
      step: 0.01,
      start: 0.02,
    },
  ],
  goals: [
    {
      ask: "The tea starts at 90 °C. Find the $k$ for which it has 60 °C after 10 minutes.",
      hint: "From 60 above the room to 30 above it: that is one half. So $e^{-10k} = \\frac12$.",
      done: ({ start, k }) => start === 90 && near(teaAt(90, k, 10), 60, 1.5),
    },
    {
      ask: "Now a drink from the fridge, at 10 °C. With which $k$ has it 20 °C after 10 minutes?",
      hint: "It is 20 below the room, and shall be 10 below it. That is one half again.",
      done: ({ start, k }) => start === 10 && near(teaAt(10, k, 10), 20, 0.5),
    },
    {
      ask: "Find the start for which nothing ever changes.",
      hint: "The rate is $-k(T - 30)$. When is it zero?",
      done: ({ start }) => start === 30,
    },
  ],
  show: ({ start, k }) => {
    const half = Math.LN2 / k;
    const after = teaAt(start, k, 10);
    return {
      label: `The slopes of dT/dt = −${tidy(k)}(T − 30), and the curve that starts at ${start} degrees. After 10 minutes it is at ${tidy(after, 1)} degrees.`,
      draw: [
        field(TEA, (_, T) => -k * (T - 30), [14, 9], { tone: "soft" }),
        graph({
          ...TEA,
          xName: "t",
          yName: "T",
          xMarks: [10, 20, 30],
          yMarks: [30, 60, 90],
          curves: [{ f: (t) => teaAt(start, k, t), tone: "action" }],
        }),
        dot(...placeIn(TEA)(10, after), { tone: "action" }),
      ],
      read: [
        ["After 10 min", `${tidy(after, 1)} °C`],
        ["Difference halves in", `${tidy(half, 1)} min`],
      ],
    };
  },
};

const RAYS: Frame = { at: [70, 40, 540, 330], x: [0, 5.2], y: [0, 3.178] };
const rays: Play = {
  knobs: [
    {
      id: "v",
      name: "Ray y = vx, with v",
      from: 0.3,
      to: 3,
      step: 0.1,
      start: 2,
    },
    { id: "C", name: "Circle C", from: 1, to: 5, step: 0.5, start: 3 },
  ],
  goals: [
    {
      ask: "$\\dfrac{dy}{dx} = \\dfrac{y^2 - x^2}{2xy}$. Turn the ray until all slopes on it are zero.",
      hint: "On the ray the slope is $\\dfrac{v^2 - 1}{2v}$.",
      done: ({ v }) => near(v, 1, 0.01),
    },
    {
      ask: "Now find the ray with the slope $-0.75$, and then try other circles. Does the slope change?",
      hint: "$\\dfrac{v^2 - 1}{2v} = -\\dfrac34$ gives $v = \\dfrac12$.",
      done: ({ v }) => near(v, 0.5, 0.01),
    },
    {
      ask: "Which circle $x^2 + y^2 = Cx$ goes through the point $(1, 2)$?",
      hint: "Put the point in: $1 + 4 = C$.",
      done: ({ C }) => C === 5,
    },
  ],
  show: ({ v, C }) => {
    const steep = (v * v - 1) / (2 * v);
    const x = C / (1 + v * v);
    const place = placeIn(RAYS);
    const end = Math.min(5.1, 3.1 / v);
    const marks = [0.2, 0.4, 0.6, 0.8, 0.97];
    return {
      label: `The ray y = ${tidy(v)}x with slope strokes, all with the slope ${tidy(steep)}, and the half circle for C = ${tidy(C)}, which crosses the ray at x = ${tidy(x)}.`,
      draw: [
        axes({
          ...RAYS,
          xName: "x",
          yName: "y",
          xMarks: [1, 2, 3, 4],
          yMarks: [1, 2],
        }),
        line(70, 370, ...place(end, v * end), { dashed: true, tone: "soft" }),
        path(
          marks
            .map((t) => slope(RAYS, [t * end, v * t * end], steep, 22))
            .join(""),
        ),
        trace(
          RAYS,
          along(0, Math.PI, (t) => [
            (C / 2) * (1 - Math.cos(t)),
            (C / 2) * Math.sin(t),
          ]),
          { tone: "action" },
        ),
        dot(...place(x, v * x), { tone: "action" }),
      ],
      read: [
        ["Slope on the ray", tidy(steep)],
        ["They cross at", `(${tidy(x)}, ${tidy(v * x)})`],
      ],
    };
  },
};

const MAP: Frame = { at: [40, 30, 600, 360], x: [-6, 6], y: [-3.6, 3.6] };
const height = (x: number, y: number) => x * x + x * y + y * y;
const contours: Play = {
  knobs: [
    { id: "x", name: "x", from: -2, to: 2, step: 0.5, start: 2 },
    { id: "y", name: "y", from: -2, to: 2, step: 0.5, start: 0 },
  ],
  goals: [
    {
      ask: "$(2x + y)\\,dx + (x + 2y)\\,dy = 0$. Find a point, not the origin, where the solution curve is level.",
      hint: "The slope is $-\\dfrac MN$, so $M = 2x + y$ has to be zero.",
      done: ({ x, y }) => 2 * x + y === 0 && x !== 0,
    },
    {
      ask: "Now a point where the curve is vertical.",
      hint: "This time $N = x + 2y$ has to be zero.",
      done: ({ x, y }) => x + 2 * y === 0 && y !== 0,
    },
    {
      ask: "Find a point on the curve $u = 3$ where the slope is $-1$.",
      hint: "The slope is $-1$ when $M = N$. That gives $y = x$.",
      done: ({ x, y }) => x === y && Math.abs(x) === 1,
    },
  ],
  show: ({ x, y }) => {
    const M = 2 * x + y;
    const N = x + 2 * y;
    const u = height(x, y);
    const place = placeIn(MAP)(x, y);
    const size = Math.hypot(M, N);
    // Along the curve dx : dy = N : -M, and one unit is as long on both axes.
    const [dx, dy] = size ? [(N / size) * 62, (M / size) * 62] : [0, 0];
    return {
      label: size
        ? `The contour lines of u, and the point ${tidy(x)}, ${tidy(y)} on the line u = ${tidy(u)}, with its tangent.`
        : "The contour lines of u. The point is the origin, where u is zero and there is no curve.",
      draw: [
        axes({ ...MAP, xName: "x", yName: "y" }),
        [1, 6, 12].map((c) => level(MAP, height, c, { tone: "soft" })),
        size ? level(MAP, height, u, { tone: "action" }) : [],
        size
          ? line(place[0] - dx, place[1] - dy, place[0] + dx, place[1] + dy)
          : [],
        dot(...place, { tone: "action" }),
      ],
      read: [
        ["M", tidy(M)],
        ["N", tidy(N)],
        ["u", tidy(u)],
        ["Slope", N ? tidy(-M / N) : M ? "vertical" : "none"],
      ],
    };
  },
};

const RISE: Frame = { at: [80, 50, 530, 300], x: [0, 3], y: [0, 6.6] };
const coilCurrent: Play = {
  knobs: [
    { id: "R", name: "R", unit: "Ω", from: 2, to: 12, step: 1, start: 6 },
    { id: "L", name: "L", unit: "H", from: 0.5, to: 6, step: 0.5, start: 1 },
  ],
  goals: [
    {
      ask: "The battery has 12 V. Make the current end at 3 A.",
      hint: "At the end nothing changes, so the coil has no voltage: $i = \\dfrac ER$.",
      done: ({ R }) => R === 4,
    },
    {
      ask: "Keep the 3 A, and let the current reach 63% of it after 0.5 s.",
      hint: "That time is $\\dfrac LR$.",
      done: ({ R, L }) => R === 4 && L === 2,
    },
    {
      ask: "Now 6 A at the end, and again 0.5 s.",
      hint: "First choose $R$, and then $L = 0.5R$.",
      done: ({ R, L }) => R === 2 && L === 1,
    },
  ],
  show: ({ R, L }) => {
    const end = 12 / R;
    const tau = L / R;
    const now = end * (1 - Math.exp(-1));
    return {
      label: `The current of a coil of ${tidy(L)} H and a resistor of ${R} Ω at 12 V. It comes close to ${tidy(end)} A, and reaches 63 percent of that after ${tidy(tau)} s.`,
      draw: [
        drop(RISE, tau, now),
        graph({
          ...RISE,
          xName: "t",
          yName: "i",
          xMarks: [1, 2],
          yMarks: [3, 6],
          curves: [
            { f: () => end, dashed: true, tone: "soft" },
            { f: (t) => end * (1 - Math.exp(-t / tau)), tone: "action" },
          ],
        }),
        dot(...placeIn(RISE)(tau, now), { tone: "action" }),
      ],
      read: [
        ["End", `${tidy(end)} A`],
        ["63% after", `${tidy(tau, 3)} s`],
      ],
    };
  },
};

const MOVE: Frame = { at: [70, 40, 540, 330], x: [0, 8], y: [-1.15, 1.15] };
const roots: Play = {
  knobs: [
    { id: "b", name: "Damping b", from: 0, to: 10, step: 1, start: 1 },
    { id: "k", name: "Spring k", from: 1, to: 16, step: 1, start: 9 },
  ],
  goals: [
    {
      ask: "$y'' + by' + 9y = 0$. Find the smallest damping without any swinging.",
      hint: "The roots have to be equal: $b^2 = 4k$.",
      done: ({ b, k }) => k === 9 && b === 6,
    },
    {
      ask: "Make the roots $-1 \\pm 2i$.",
      hint: "The real part is $-\\dfrac b2$. The product of the roots is $k$, and $(-1)^2 + 2^2 = 5$.",
      done: ({ b, k }) => b === 2 && k === 5,
    },
    {
      ask: "Let the mass swing for ever, with $y = \\cos 2x$.",
      hint: "No damping, and the roots $\\pm2i$.",
      done: ({ b, k }) => b === 0 && k === 4,
    },
  ],
  show: ({ b, k }) => {
    const rest = b * b - 4 * k;
    const root = Math.sqrt(Math.abs(rest)) / 2;
    const real = b ? tidy(-b / 2) : "";
    const both =
      rest > 0
        ? `${tidy(-b / 2 + root)} and ${tidy(-b / 2 - root)}`
        : rest === 0
          ? `${real} twice`
          : `${real ? real + " " : ""}± ${root === 1 ? "" : tidy(root)}i`;
    const kind =
      rest > 0
        ? "creeps back"
        : rest === 0
          ? "just stops swinging"
          : b
            ? "swings and dies out"
            : "swings for ever";
    return {
      label: `The motion for b = ${b} and k = ${k}, after the mass is let go at one. The roots are ${both}. It ${kind}.`,
      draw: [
        graph({
          ...MOVE,
          xName: "x",
          yName: "y",
          yMarks: [1],
          curves: [{ f: released(b, k), tone: "action" }],
        }),
      ],
      read: [
        ["Roots", both],
        ["b² − 4k", tidy(rest)],
        ["The mass", kind],
      ],
    };
  },
};

const PUSH: Frame = { at: [80, 50, 520, 300], x: [0, 4.2], y: [0, 3] };
const swing = (w: number, b: number) => 1 / Math.hypot(4 - w * w, b * w);
const resonance: Play = {
  knobs: [
    { id: "w", name: "Push ω", from: 0.2, to: 4, step: 0.1, start: 1 },
    { id: "b", name: "Damping b", from: 0, to: 3, step: 0.1, start: 0.6 },
  ],
  goals: [
    {
      ask: "$y'' + by' + 4y = \\sin\\omega x$. Keep $b$ below 1, and find the push that swings it the most.",
      hint: "By itself the system swings with $\\sqrt4 = 2$.",
      done: ({ w, b }) => b > 0 && b < 1 && near(w, 2, 0.11),
    },
    {
      ask: "Take the damping away at $\\omega = 2$. What happens to $y_p$?",
      hint: "Then $D^2 + 4$ is zero, and the rule gives an $x$.",
      done: ({ w, b }) => near(w, 2, 0.01) && b === 0,
    },
    {
      ask: "Still at $\\omega = 2$: choose a damping that keeps the swing below 0.2.",
      hint: "At $\\omega = 2$ the size is $\\dfrac{1}{2b}$.",
      done: ({ w, b }) => near(w, 2, 0.01) && b > 2.5,
    },
  ],
  show: ({ w, b }) => {
    const free = b === 0;
    const size = swing(w, b);
    const endless = free && near(w, 2, 0.001);
    return {
      label: endless
        ? "How big the swing gets for each push. At omega two, without damping, it grows without end."
        : `How big the swing gets for each push. For omega ${tidy(w)} and damping ${tidy(b)} it is ${tidy(size, 3)}.`,
      draw: [
        graph({
          ...PUSH,
          xName: "ω",
          yName: "size of y_p",
          xMarks: [1, 2, 3],
          yMarks: [1, 2],
          curves: [{ f: (x) => swing(x, b) }],
        }),
        endless
          ? line(...placeIn(PUSH)(2, 0), ...placeIn(PUSH)(2, 3), {
              tone: "action",
              dashed: true,
            })
          : [
              line(
                ...placeIn(PUSH)(w, 0),
                ...placeIn(PUSH)(w, Math.min(size, 3)),
                { tone: "action" },
              ),
              size <= 3
                ? dot(...placeIn(PUSH)(w, size), { tone: "action" })
                : [],
            ],
      ],
      read: [
        [
          "Below stands",
          `${tidy(4 - w * w)}${free ? "" : ` + ${b === 1 ? "" : tidy(b)}D`}`,
        ],
        ["Size", endless ? "grows without end" : tidy(size, 3)],
      ],
    };
  },
};

const PATH: Frame = { at: [80, 40, 500, 330], x: [0, 8.8], y: [0, 8.8] };
const tanks: Play = {
  knobs: [
    {
      id: "x",
      name: "Salt in the first",
      unit: "g",
      from: 0,
      to: 8,
      step: 1,
      start: 8,
    },
    {
      id: "y",
      name: "Salt in the second",
      unit: "g",
      from: 0,
      to: 8,
      step: 1,
      start: 0,
    },
  ],
  goals: [
    {
      ask: "$x' = -4x + y$, $y' = 4x - 4y$. Find a start from which the path is a straight line into zero.",
      hint: "Follow an eigenvector: $(1, 2)$ belongs to $-2$.",
      done: ({ x, y }) => x > 0 && y === 2 * x,
    },
    {
      ask: "Find a start where the second tank neither gains nor loses salt at first.",
      hint: "Then $y' = 4x - 4y$ is zero.",
      done: ({ x, y }) => x > 0 && x === y,
    },
    {
      ask: "And one where the first tank neither gains nor loses at first.",
      hint: "$x' = 0$ means $y = 4x$.",
      done: ({ x, y }) => x > 0 && y === 4 * x,
    },
  ],
  show: ({ x, y }) => {
    const slow = (2 * x + y) / 4;
    const fast = (2 * x - y) / 4;
    const speed = (value: number) =>
      value > 0
        ? `+${tidy(value)} g/min`
        : value < 0
          ? `${tidy(value)} g/min`
          : "0 g/min";
    return {
      label: `The path of the salt in both tanks from ${x} and ${y} grams into zero.`,
      draw: [
        axes({
          ...PATH,
          xName: "x",
          yName: "y",
          xMarks: [4, 8],
          yMarks: [4, 8],
        }),
        trace(
          PATH,
          [
            [0, 0],
            [4.3, 8.6],
          ],
          { tone: "soft", dashed: true },
        ),
        trace(
          PATH,
          along(
            0,
            3,
            (t) => [
              slow * Math.exp(-2 * t) + fast * Math.exp(-6 * t),
              2 * slow * Math.exp(-2 * t) - 2 * fast * Math.exp(-6 * t),
            ],
            200,
          ),
          { tone: "action" },
        ),
        dot(...placeIn(PATH)(x, y), { tone: "action" }),
      ],
      read: [
        ["c₁, with e^(−2t)", tidy(slow)],
        ["c₂, with e^(−6t)", tidy(fast)],
        ["First tank", speed(-4 * x + y)],
        ["Second tank", speed(4 * x - 4 * y)],
      ],
    };
  },
};

const SERIES: Frame = { at: [80, 50, 520, 310], x: [0, 3.2], y: [-1.1, 1.25] };
const exact = partial(60);
const series: Play = {
  knobs: [
    { id: "n", name: "Terms", from: 1, to: 14, step: 1, start: 2 },
    { id: "x", name: "x", from: 0, to: 3, step: 0.1, start: 1 },
  ],
  goals: [
    {
      ask: "Stay at $x = 1$. How many terms make the error smaller than 0.01?",
      hint: "The error is about as big as the first term that is left out: $\\frac13$, $\\frac1{15}$, $\\frac1{105}$.",
      done: ({ n, x }) =>
        near(x, 1, 0.001) && Math.abs(partial(n)(x) - exact(x)) < 0.01,
    },
    {
      ask: "Go to $x = 2.5$, and get below 0.01 again.",
      hint: "Far away from zero the powers of $x$ are big. You need many more terms.",
      done: ({ n, x }) =>
        near(x, 2.5, 0.001) && Math.abs(partial(n)(x) - exact(x)) < 0.01,
    },
    {
      ask: "You only have three terms. How far can $x$ go before the error passes 0.1? Stop just before that.",
      hint: "The first missing term is $\\dfrac{x^6}{15}$.",
      done: ({ n, x }) =>
        n === 3 &&
        Math.abs(partial(3)(x) - exact(x)) <= 0.1 &&
        Math.abs(partial(3)(x + 0.1) - exact(x + 0.1)) > 0.1,
    },
  ],
  show: ({ n, x }) => {
    const own = partial(n);
    const error = Math.abs(own(x) - exact(x));
    const place = placeIn(SERIES);
    const value = own(x);
    const seen = value >= -1.1 && value <= 1.25;
    return {
      label: `The solution of y'' + xy' + 2y = 0 with a dashed polynomial of ${n} ${n === 1 ? "term" : "terms"}. At x = ${tidy(x)} the error is ${error < 0.00005 ? "below 0.0001" : tidy(error, 4)}.`,
      draw: [
        graph({
          ...SERIES,
          xName: "x",
          yName: "y",
          yMarks: [1],
          curves: [
            { f: exact, tone: "action" },
            { f: own, dashed: true },
          ],
        }),
        line(
          ...place(x, exact(x)),
          place(x, 0)[0],
          seen ? place(x, value)[1] : value > 0 ? 50 : 360,
        ),
        dot(...place(x, exact(x)), { tone: "action" }),
        seen ? dot(...place(x, value)) : [],
      ],
      read: [
        ["Solution", tidy(exact(x), 4)],
        ["Polynomial", tidy(value, 4)],
        ["Error", error < 0.00005 ? "below 0.0001" : tidy(error, 4)],
      ],
    };
  },
};

export const plays: Record<string, Play> = {
  "ode-first-ideas": tea,
  "ode-homogeneous": rays,
  "ode-exact": contours,
  "ode-linear-bernoulli": coilCurrent,
  "ode-constant-coefficients": roots,
  "ode-particular-integral": resonance,
  "ode-systems": tanks,
  "ode-series": series,
};
