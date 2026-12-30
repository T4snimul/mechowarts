import {
  haar,
  haarShape,
  knock,
  PI,
  pieces,
  sinc,
  sticks,
  tidy,
  wrappedRod,
  type Frame,
} from "@/data/lessons/math-2127/parts-fourier";
import { arrow, box, circle, dot, graph, line, placeIn, text } from "../draw";
import type { Play } from "../types";

/** What the pulse of 0 and 2 really has. */
const [B1, B3] = [4 / PI, 4 / (3 * PI)];
/** The mean square of what is missing. The last part are all waves above 3. */
const missing = (mean: number, b1: number, b3: number) =>
  (mean - 1) ** 2 +
  ((b1 - B1) ** 2 + (b3 - B3) ** 2) / 2 +
  (1 - (B1 ** 2 + B3 ** 2) / 2);

const coefficients: Play = {
  knobs: [
    { id: "mean", name: "Mean, a₀/2", from: 0, to: 2, step: 0.1, start: 0.3 },
    { id: "b1", name: "b₁", from: 0, to: 1.6, step: 0.05, start: 0 },
    { id: "b3", name: "b₃", from: -0.6, to: 0.6, step: 0.05, start: 0 },
  ],
  goals: [
    {
      ask: "The dashed pulse is 0, and then 2. Give your copy the right mean height.",
      hint: "Half of the period it is 0, and the other half it is 2.",
      done: ({ mean }) => Math.abs(mean - 1) < 0.06,
    },
    {
      ask: "Add the slowest wave. Which $b_1$ makes the error as small as it can be?",
      hint: "$b_1 = \\dfrac1\\pi\\displaystyle\\int_0^{\\pi} 2\\sin x\\,dx$",
      done: ({ mean, b1 }) =>
        Math.abs(mean - 1) < 0.06 && Math.abs(b1 - B1) < 0.06,
    },
    {
      ask: "Bring the error below 0.105 with the third wave.",
      hint: "The coefficients of a pulse fall like $1/n$. So $b_3$ is a third of $b_1$.",
      done: ({ mean, b1, b3 }) => missing(mean, b1, b3) < 0.105,
    },
  ],
  show: ({ mean, b1, b3 }) => {
    const frame: Frame = {
      at: [40, 50, 590, 300],
      x: [-PI, 2 * PI],
      y: [-2.2, 4.2],
    };
    const error = missing(mean, b1, b3);
    return {
      label: `A pulse of 0 and 2, and a copy of it with the mean ${tidy(mean)}, b1 = ${tidy(b1)} and b3 = ${tidy(b3)}. The error is ${tidy(error, 3)}.`,
      draw: [
        graph({
          ...frame,
          xMarks: [
            [-PI, "−π"],
            [PI, "π"],
            [2 * PI, "2π"],
          ],
          curves: [
            {
              f: (x) => mean + b1 * Math.sin(x) + b3 * Math.sin(3 * x),
              tone: "action",
            },
          ],
        }),
        pieces(
          frame,
          [
            [-PI, 0],
            [0, 0],
            [0, 2],
            [PI, 2],
            [PI, 0],
            [2 * PI, 0],
          ],
          { dashed: true },
        ),
      ],
      read: [
        ["Error", tidy(error, 3)],
        [
          "Your copy",
          `${tidy(mean)} + ${tidy(b1)} sin x ${b3 < 0 ? "−" : "+"} ${tidy(Math.abs(b3))} sin 3x`,
        ],
      ],
    };
  },
};

/** The n-th sine wave in a string of length π that is pulled up at `x`. */
const pluck = (n: number, x: number) =>
  (2 * Math.sin(n * x)) / (n * n * x * (PI - x));

const pluckedString: Play = {
  knobs: [
    {
      id: "p",
      name: "You pull it at",
      unit: "%",
      from: 5,
      to: 95,
      step: 1,
      start: 15,
    },
  ],
  goals: [
    {
      ask: "Pull the string so that waves 2, 4 and 6 all vanish.",
      hint: "Which shape is symmetric about the middle?",
      done: ({ p }) => Math.abs(p - 50) < 1.5,
    },
    {
      ask: "Make the third wave vanish.",
      hint: "Pull it where $\\sin 3x$ is zero.",
      done: ({ p }) => Math.abs(p - 33.3) < 1.5 || Math.abs(p - 66.7) < 1.5,
    },
    {
      ask: "Make the fourth wave vanish, but not the second one.",
      hint: "$\\sin 4x$ is zero at a quarter, at the half and at three quarters.",
      done: ({ p }) => Math.abs(p - 25) < 1.5 || Math.abs(p - 75) < 1.5,
    },
  ],
  show: ({ p }) => {
    const string: Frame = { at: [40, 40, 590, 120], x: [0, 1], y: [0, 1.2] };
    const bars: Frame = { at: [40, 230, 590, 130], x: [0, 7], y: [0, 1.1] };
    const part = (n: number) =>
      Math.abs(pluck(n, (p / 100) * PI) / pluck(1, (p / 100) * PI));
    const percent = (n: number) => `${tidy(part(n) * 100, 1)}% of wave 1`;
    return {
      label: `A string that is pulled up at ${p} percent of its length. Below, how strong its first six sine waves are.`,
      draw: [
        graph(string),
        pieces(
          string,
          [
            [0, 0],
            [p / 100, 1],
            [1, 0],
          ],
          { tone: "action" },
        ),
        dot(...placeIn(string)(p / 100, 1), { tone: "action" }),
        graph({
          ...bars,
          xName: "n",
          xMarks: [1, 2, 3, 4, 5, 6],
        }),
        sticks(
          bars,
          [1, 2, 3, 4, 5, 6].map((n) => [n, part(n)]),
          { tone: "action" },
        ),
      ],
      read: [
        ["Wave 2", percent(2)],
        ["Wave 3", percent(3)],
        ["Wave 4", percent(4)],
      ],
    };
  },
};

const pulse: Play = {
  knobs: [
    {
      id: "a",
      name: "Half width a",
      from: 0.1,
      to: 2,
      step: 0.05,
      start: 1,
    },
  ],
  goals: [
    {
      ask: "The pulse always has the area 1. Move the first zero of its spectrum to $\\omega = 2\\pi$.",
      hint: "$\\sin a\\omega = 0$ for the first time at $a\\omega = \\pi$.",
      done: ({ a }) => Math.abs(a - 0.5) < 0.03,
    },
    {
      ask: "Make the spectrum so wide that it is still above 0.85 at $\\omega = 6$.",
      hint: "Fast waves need a pulse that is short.",
      done: ({ a }) => sinc(6 * a) > 0.85,
    },
    {
      ask: "Now make the spectrum narrow: its first zero has to be below $\\omega = 2$.",
      hint: "The zero is at $\\pi/a$.",
      done: ({ a }) => PI / a < 2,
    },
  ],
  show: ({ a }) => {
    const left: Frame = { at: [30, 70, 230, 280], x: [-2.3, 2.3], y: [0, 5.4] };
    const right: Frame = {
      at: [340, 70, 300, 280],
      x: [-14, 14],
      y: [-0.35, 1.15],
    };
    const high = 1 / (2 * a);
    const place = placeIn(right);
    return {
      label: `A pulse from minus ${tidy(a)} to ${tidy(a)} that is ${tidy(high)} high, and its spectrum with the first zero at ${tidy(PI / a)}.`,
      draw: [
        graph({ ...left, xName: "x" }),
        pieces(
          left,
          [
            [-2.3, 0],
            [-a, 0],
            [-a, high],
            [a, high],
            [a, 0],
            [2.3, 0],
          ],
          { tone: "action" },
        ),
        text(215, 50, "f(x)"),
        graph({
          ...right,
          xName: "ω",
          curves: [{ f: (w) => sinc(a * w), tone: "action" }],
        }),
        text(570, 50, "F(ω)"),
        PI / a < 14 ? dot(...place(PI / a, 0)) : [],
      ],
      read: [
        ["Height", tidy(high)],
        ["First zero", "ω = " + tidy(PI / a)],
        ["F at ω = 6", tidy(sinc(6 * a))],
      ],
    };
  },
};

const rules: Play = {
  knobs: [
    { id: "a", name: "Squeeze a", from: 0.5, to: 2.5, step: 0.5, start: 1 },
    { id: "s", name: "Shift s", from: -2, to: 2, step: 0.5, start: 0 },
    { id: "w", name: "Wave w", from: 0, to: 8, step: 1, start: 0 },
  ],
  goals: [
    {
      ask: "Make the spectrum twice as wide as it is now.",
      hint: "Its width grows with $a$, and its height is $1/a$.",
      done: ({ a }) => Math.abs(a - 2) < 0.1,
    },
    {
      ask: "Move the function two steps to the right, and watch the size of the spectrum.",
      hint: "A shift gives a factor of size 1.",
      done: ({ s }) => Math.abs(s - 2) < 0.1,
    },
    {
      ask: "Bring the top of the spectrum to $\\omega = 6$.",
      hint: "Multiply $f$ by $e^{iwx}$.",
      done: ({ w }) => Math.abs(w - 6) < 0.1,
    },
  ],
  show: ({ a, s, w }) => {
    const tent = (x: number) => Math.max(0, 1 - Math.abs(a * (x - s)));
    const range = { from: s - 1 / a, to: s + 1 / a };
    return {
      label: `A tent squeezed by ${tidy(a)}, shifted by ${tidy(s)}, and multiplied by a wave of the speed ${w}. Beside it the size of its spectrum, with the top ${tidy(1 / a)} at ${w}.`,
      draw: [
        graph({
          at: [20, 70, 280, 280],
          x: [-4.2, 4.2],
          y: [-1.2, 1.2],
          xName: "x",
          curves: [
            ...(w
              ? [
                  { f: tent, dashed: true, ...range },
                  { f: (x: number) => -tent(x), dashed: true, ...range },
                ]
              : []),
            {
              f: (x) => tent(x) * Math.cos(w * x),
              tone: "action",
              ...range,
            },
          ],
        }),
        text(160, 390, w ? "real part" : "f(x)", { tone: "action" }),
        graph({
          at: [370, 110, 270, 200],
          x: [-14, 20],
          y: [0, 2.1],
          xName: "ω",
          yMarks: [1],
          curves: [
            { f: (o) => sinc((o - w) / (2 * a)) ** 2 / a, tone: "action" },
          ],
        }),
        text(590, 60, "size |F|", { tone: "action" }),
      ],
      read: [
        ["Top", `${tidy(1 / a)} at ω = ${w}`],
        [
          "Zeros beside it",
          `ω = ${tidy(w - 2 * PI * a, 1)} and ${tidy(w + 2 * PI * a, 1)}`,
        ],
      ],
    };
  },
};

/** The rod of length 3 that starts with U = x, when both ends are in ice. */
const icedRod = (x: number, t: number) => {
  let sum = 0;
  for (let n = 1; n < 80; n++)
    sum +=
      ((n % 2 ? 1 : -1) / n) *
      Math.exp((-n * n * PI * PI * t) / 9) *
      Math.sin((n * PI * x) / 3);
  return (6 / PI) * sum;
};
const rodAt = (wrapped: number, t: number) => (x: number) =>
  t < 0.01 ? x : wrapped ? wrappedRod(x, t) : icedRod(x, t);
/** The hottest place, and how warm it is there. */
const hottest = (wrapped: number, t: number) => {
  let best = [0, -1];
  for (let i = 0; i <= 150; i++) {
    const value = rodAt(wrapped, t)(i / 50);
    if (value > best[1]) best = [i / 50, value];
  }
  return best;
};

const heat: Play = {
  knobs: [
    {
      id: "wrapped",
      name: "Ends (0 in ice, 1 wrapped)",
      from: 0,
      to: 1,
      step: 1,
      start: 0,
    },
    { id: "t", name: "Time t", from: 0, to: 3, step: 0.05, start: 0 },
  ],
  goals: [
    {
      ask: "Both ends are in ice. Wait until the hottest place is almost in the middle, below $x = 1.6$.",
      hint: "Fast waves die first. Then only $\\sin\\dfrac{\\pi x}{3}$ is left.",
      done: ({ wrapped, t }) => !wrapped && hottest(0, t)[0] < 1.6,
    },
    {
      ask: "Wait on, until no place is warmer than 0.5.",
      hint: "The first wave is $\\dfrac6\\pi e^{-\\pi^2 t/9}$ high.",
      done: ({ wrapped, t }) => !wrapped && hottest(0, t)[1] < 0.5,
    },
    {
      ask: "Now wrap both ends. When is the rod almost even, with less than 0.2 between its ends?",
      hint: "It goes to the mean, 1.5, and never to 0.",
      done: ({ wrapped, t }) =>
        wrapped === 1 && rodAt(1, t)(3) - rodAt(1, t)(0) < 0.2,
    },
  ],
  show: ({ wrapped, t }) => {
    const frame: Frame = { at: [110, 130, 460, 230], x: [0, 3], y: [0, 3.3] };
    const [x, value] = hottest(wrapped, t);
    const end = (left: number) =>
      wrapped
        ? box(left + (left < 300 ? 40 : 0), 25, 50, 60, [], { dashed: true })
        : box(left, 25, 90, 60, "ice");
    return {
      label: `A rod of length 3 with both ends ${wrapped ? "wrapped" : "in ice"} at the time ${tidy(t)}. It is hottest at ${tidy(x)}, with ${tidy(value)}.`,
      draw: [
        end(20),
        box(110, 35, 460, 40),
        end(570),
        graph({
          ...frame,
          xMarks: [[3, "3"]],
          yMarks: [[1.5, "1.5"]],
          curves: [
            { f: (one) => one, dashed: true },
            { f: rodAt(wrapped, t), tone: "action" },
          ],
        }),
        dot(...placeIn(frame)(x, value), { tone: "action" }),
      ],
      read: [
        ["Hottest", `${tidy(value)} at x = ${tidy(x)}`],
        [
          "Ends",
          `${tidy(rodAt(wrapped, t)(0))} and ${tidy(t < 0.01 || wrapped ? rodAt(wrapped, t)(3) : 0)}`,
        ],
      ],
    };
  },
};

const poles: Play = {
  knobs: [
    { id: "c", name: "c", from: 0.5, to: 1.1, step: 0.05, start: 0.7 },
    {
      id: "angle",
      name: "Angle α",
      unit: "°",
      from: 0,
      to: 180,
      step: 15,
      start: 60,
    },
  ],
  goals: [
    {
      ask: "The list is $c^k\\cos\\alpha k$. Make it swing without getting smaller or larger.",
      hint: "Then the two crosses lie on the circle $|z| = 1$.",
      done: ({ c, angle }) => Math.abs(c - 1) < 0.02 && angle > 0,
    },
    {
      ask: "Make it repeat after 8 samples, and not earlier.",
      hint: "Eight steps of $\\alpha$ have to be full turns.",
      done: ({ c, angle }) =>
        Math.abs(c - 1) < 0.02 && (angle === 45 || angle === 135),
    },
    {
      ask: "Make a list that grows. Where does its Z-transform exist?",
      hint: "Bring the crosses out of the circle.",
      done: ({ c }) => c > 1.02,
    },
  ],
  show: ({ c, angle }) => {
    const turn = (angle * PI) / 180;
    const [cx, cy, unit] = [160, 215, 110];
    const cross = (up: number) => {
      const x = cx + unit * c * Math.cos(turn);
      const y = cy - unit * c * Math.sin(turn) * up;
      const look = { tone: "action" as const };
      return [
        line(x - 9, y - 9, x + 9, y + 9, look),
        line(x - 9, y + 9, x + 9, y - 9, look),
      ];
    };
    const top = Math.max(1.2, 1.1 * c ** 12);
    const samples: Frame = {
      at: [370, 80, 270, 270],
      x: [-0.5, 12.5],
      y: [-top, top],
    };
    return {
      label: `The plane of z with two crosses at the distance ${tidy(c)} from zero and at plus and minus ${angle} degrees. Beside it the first samples, which ${c < 0.99 ? "die away" : c > 1.01 ? "grow" : "keep their size"}.`,
      draw: [
        arrow(10, cy, 315, cy),
        arrow(cx, 380, cx, 45),
        circle(cx, cy, unit, [], { tone: "soft" }),
        text(cx + unit + 16, cy + 26, "1", { small: true }),
        cross(1),
        cross(-1),
        text(60, 50, "z", { small: true }),
        graph({ ...samples, xName: "k", yMarks: [1] }),
        sticks(
          samples,
          Array.from({ length: 13 }, (_, k) => [
            k,
            c ** k * Math.cos(turn * k),
          ]),
          { tone: "action" },
        ),
      ],
      read: [
        ["Exists for", `|z| > ${tidy(c)}`],
        [
          "f(1), f(2)",
          `${tidy(c * Math.cos(turn))}, ${tidy(c * c * Math.cos(2 * turn))}`,
        ],
      ],
    };
  },
};

const slide: Play = {
  knobs: [
    { id: "b", name: "Place b", from: 0, to: 6.4, step: 0.1, start: 1 },
    { id: "a", name: "Width a", from: 0.3, to: 4, step: 0.1, start: 0.7 },
  ],
  goals: [
    {
      ask: "Find the knock: keep the width below 1, and bring $W$ above 0.2 or below $-0.2$.",
      hint: "Put one half of the wavelet on the knock.",
      done: ({ a, b }) => a < 1.01 && Math.abs(haar(knock, a, b)) > 0.2,
    },
    {
      ask: "Now look for the slow wave. Bring $W$ above 0.45 with a wide wavelet.",
      hint: "One half has to lie on the hill, and the other half in the valley.",
      done: ({ a, b }) => haar(knock, a, b) > 0.45,
    },
  ],
  show: ({ a, b }) => {
    const above: Frame = { at: [40, 45, 590, 150], x: [0, 10.5], y: [-2, 2] };
    const below: Frame = {
      at: [40, 265, 590, 110],
      x: [0, 10.5],
      y: [-0.7, 0.7],
    };
    const value = haar(knock, a, b);
    return {
      label: `A slow wave with a knock, and a Haar wavelet of the width ${tidy(a)} that starts at ${tidy(b)}. The transform is ${tidy(value)}.`,
      draw: [
        graph({ ...above, xName: "x", curves: [{ f: knock }] }),
        pieces(above, haarShape(a, b), { tone: "action" }),
        graph({
          ...below,
          curves: [
            { f: (x) => haar(knock, a, x), from: 0, to: 6.4, tone: "action" },
          ],
        }),
        dot(...placeIn(below)(b, value)),
        text(540, 265, "W for each b"),
      ],
      read: [
        ["W(a, b)", tidy(value)],
        ["Wavelet", `from ${tidy(b)} to ${tidy(a + b)}`],
      ],
    };
  },
};

export const plays: Record<string, Play> = {
  "fourier-coefficients": coefficients,
  "fourier-even-odd": pluckedString,
  "fourier-transform-pair": pulse,
  "fourier-properties": rules,
  "fourier-boundary": heat,
  "z-transform": poles,
  "wavelet-transform": slide,
};
