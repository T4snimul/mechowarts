import {
  area,
  axes,
  PI,
  pieces,
  tidy,
  type Frame,
} from "@/data/lessons/math-2127/parts-fourier";
import { damped, poles } from "@/data/lessons/math-2127/parts-laplace";
import { dot, graph, line, placeIn, text } from "../draw";
import type { Play } from "../types";

/** A power of e in front of a letter, as it is written in a sentence. */
const exponent = (value: number, letter: string) =>
  value === 0
    ? "1"
    : `e^(${value === 1 ? "" : value === -1 ? "−" : tidy(value)}${letter})`;

const finite: Play = {
  knobs: [
    { id: "s", name: "s", from: 0.5, to: 5, step: 0.1, start: 3 },
    { id: "a", name: "Growth a", from: 0, to: 2, step: 0.5, start: 0.5 },
  ],
  goals: [
    {
      ask: "$F(t) = e^{t/2}$, so keep $a = 0.5$. For which $s$ is the area exactly 1?",
      hint: "The area is $\\dfrac{1}{s-a}$.",
      done: ({ s, a }) => a === 0.5 && Math.abs(s - 1.5) < 0.06,
    },
    {
      ask: "Now let $F$ grow as fast as $e^{2t}$, and make the area 1 again.",
      hint: "What does $s - a$ have to be?",
      done: ({ s, a }) => a === 2 && Math.abs(s - 3) < 0.06,
    },
    {
      ask: "Find a setting where there is no transform at all.",
      hint: "The product only dies out when $s$ is bigger than $a$.",
      done: ({ s, a }) => s <= a,
    },
  ],
  show: ({ s, a }) => {
    const frame: Frame = { at: [70, 50, 540, 300], x: [0, 5], y: [0, 3] };
    const grow = (t: number) => Math.exp(a * t);
    const product = (t: number) => Math.exp((a - s) * t);
    const exists = s > a + 1e-9;
    /** Up to where the product still is on the sheet. */
    const end = exists ? 5 : Math.min(5, Math.log(3) / Math.max(a - s, 0.01));
    return {
      label: `The dashed function e to the ${tidy(a)} t, and its product with e to the minus ${tidy(s)} t. ${exists ? `The area under the product is ${tidy(1 / (s - a))}.` : "The product does not die out, so the area has no end."}`,
      draw: [
        area(frame, product, [0, end, Math.max(4, Math.round(end * 7))], {
          tone: "soft",
        }),
        graph({
          ...frame,
          xName: "t",
          yMarks: [1],
          curves: [
            { f: grow, dashed: true },
            { f: product, tone: "action" },
          ],
        }),
      ],
      read: [
        ["F(t)", exponent(a, "t")],
        ["Under the area", exponent(Number((a - s).toFixed(2)), "t")],
        ["Area", exists ? tidy(1 / (s - a)) : "no end"],
      ],
    };
  },
};

/** What stands in a bracket when t is moved, such as t − 2. */
const late = (by: number) => (by === 0 ? "t" : `(t − ${tidy(by)})`);
const switched: Play = {
  knobs: [
    {
      id: "c",
      name: "Shift the curve by",
      from: 0,
      to: 3,
      step: 0.5,
      start: 0,
    },
    { id: "a", name: "Switch on at", from: 0, to: 3, step: 0.5, start: 0.5 },
  ],
  goals: [
    {
      ask: "The curve is a shifted $t^2$. Build the function with the transform $\\dfrac{2e^{-2s}}{s^3}$.",
      hint: "$e^{-2s}$ needs both: the curve moves to 2, and it is switched on at 2.",
      done: ({ c, a }) => c === 2 && a === 2,
    },
    {
      ask: "Now build $t^2\\,u(t-1)$. Is it only $\\dfrac{2e^{-s}}{s^3}$?",
      hint: "There is only $t^2$, so the curve is not shifted. Look at the jump.",
      done: ({ c, a }) => c === 0 && a === 1,
    },
    {
      ask: "Switch on at 3, with a jump of exactly 4.",
      hint: "The jump is $(3-c)^2$.",
      done: ({ c, a }) => a === 3 && c === 1,
    },
  ],
  show: ({ c, a }) => {
    const frame: Frame = { at: [60, 50, 560, 290], x: [0, 5], y: [0, 9.4] };
    const f = (t: number) => (t - c) ** 2;
    const place = placeIn(frame);
    const d = a - c;
    const inner = [
      "2/s³",
      d ? `${d < 0 ? "−" : "+"} ${tidy(Math.abs(2 * d))}/s²` : "",
      d ? `+ ${tidy(d * d)}/s` : "",
    ]
      .filter(Boolean)
      .join(" ");
    return {
      label: `The curve t squared, shifted by ${tidy(c)}, and switched on at ${tidy(a)}. It jumps by ${tidy(d * d)} there.`,
      draw: [
        graph({
          ...frame,
          xName: "t",
          xMarks: [1, 2, 3, 4],
          yMarks: [4],
          curves: [
            { f, dashed: true, tone: "soft" },
            { f, from: a, tone: "action" },
          ],
        }),
        a > 0
          ? pieces(
              frame,
              [
                [0, 0],
                [a, 0],
                [a, Math.min(f(a), 9.4)],
              ],
              { tone: "action" },
            )
          : [],
        dot(...place(a, Math.min(f(a), 9.4)), { tone: "action" }),
      ],
      read: [
        ["Function", `${late(c)}²${a > 0 ? ` u(t − ${tidy(a)})` : ""}`],
        ["Jump", tidy(d * d)],
        ["Transform", a > 0 ? `${exponent(-a, "s")} (${inner})` : inner],
      ],
    };
  },
};

/** The transform of a pulse with the area 1 that starts at t0. */
const blowAt = (s: number, width: number, t0: number) =>
  (Math.exp(-s * t0) * (1 - Math.exp(-s * width))) / (s * width);
const blow: Play = {
  knobs: [
    { id: "w", name: "Width ε", from: 0.05, to: 1.5, step: 0.05, start: 1 },
    { id: "t0", name: "It starts at", from: 0, to: 2, step: 0.1, start: 0 },
  ],
  goals: [
    {
      ask: "The area is always 1. Make the pulse so short that $f(2)$ is above 0.9.",
      hint: "An impulse at $t = 0$ has the transform 1 for every $s$.",
      done: ({ w, t0 }) => blowAt(2, w, t0) > 0.9,
    },
    {
      ask: "Keep it as short as it can be, and let it come later, so that $f(2)$ is close to $e^{-2}$.",
      hint: "$L\\{\\delta(t-a)\\} = e^{-as}$, here with $s = 2$.",
      done: ({ w, t0 }) =>
        w < 0.06 && Math.abs(blowAt(2, w, t0) - Math.exp(-2)) < 0.012,
    },
  ],
  show: ({ w, t0 }) => {
    const left: Frame = { at: [40, 60, 270, 280], x: [0, 3.6], y: [0, 21] };
    const right: Frame = { at: [400, 60, 230, 280], x: [0, 4], y: [0, 1.15] };
    const high = 1 / w;
    const f = (s: number) => (s < 1e-6 ? 1 : blowAt(s, w, t0));
    return {
      label: `A pulse that starts at ${tidy(t0)}, is ${tidy(w)} wide and ${tidy(high)} high. On the right its transform, which is ${tidy(f(2))} at s = 2.`,
      draw: [
        axes({ ...left, xName: "t", xMarks: [1, 2, 3] }),
        pieces(
          left,
          [
            [t0, 0],
            [t0, high],
            [t0 + w, high],
            [t0 + w, 0],
          ],
          { tone: "action" },
        ),
        text(200, 40, "area 1"),
        graph({
          ...right,
          xName: "s",
          xMarks: [2],
          yMarks: [1],
          curves: [{ f, tone: "action" }],
        }),
        dot(...placeIn(right)(2, f(2)), { tone: "action" }),
        text(540, 40, "f(s)"),
      ],
      read: [
        ["Height", tidy(high)],
        ["f(2)", tidy(f(2), 3)],
      ],
    };
  },
};

const crosses: Play = {
  knobs: [
    { id: "x", name: "Real part", from: -2, to: 1, step: 0.5, start: -0.5 },
    { id: "y", name: "Up and down", from: 0, to: 5, step: 0.5, start: 1 },
  ],
  goals: [
    {
      ask: "Put the poles of $\\dfrac{1}{s^2+2s+10}$ on the plane.",
      hint: "Complete the square: $(s+1)^2 + 3^2$.",
      done: ({ x, y }) => x === -1 && y === 3,
    },
    {
      ask: "Now a swing that neither grows nor dies out.",
      hint: "$e^{0t} = 1$",
      done: ({ x, y }) => x === 0 && y > 0,
    },
    {
      ask: "Make $F(t) = t\\,e^{-2t}$.",
      hint: "That is a double pole. Both crosses lie on each other.",
      done: ({ x, y }) => x === -2 && y === 0,
    },
  ],
  show: ({ x, y }) => {
    const plane: Frame = {
      at: [20, 50, 260, 310],
      x: [-2.6, 1.6],
      y: [-5.6, 5.6],
    };
    const f = (t: number) =>
      Math.exp(x * t) * (y === 0 ? t : Math.sin(y * t) / y);
    const top = Math.max(
      0.12,
      ...Array.from({ length: 81 }, (_, i) => Math.abs(f(i / 20))),
    );
    const time: Frame = {
      at: [360, 70, 280, 270],
      x: [0, 4],
      y: [-1.15 * top, 1.15 * top],
    };
    const square = `(s ${x > 0 ? "−" : "+"} ${tidy(Math.abs(x))})²`;
    const below = `${x === 0 ? "s²" : square}${y === 0 ? "" : ` + ${tidy(y * y)}`}`;
    const wave =
      y === 0 ? "t" : y === 1 ? "sin t" : `${tidy(1 / y)} sin ${tidy(y)}t`;
    return {
      label: `Poles at ${tidy(x)} plus and minus ${tidy(y)} i, and the function of time that belongs to them. It ${x < 0 ? "dies out" : x > 0 || y === 0 ? "grows" : "swings with the same height"}.`,
      draw: [
        axes(plane),
        poles(
          plane,
          y === 0
            ? [[x, 0]]
            : [
                [x, y],
                [x, -y],
              ],
          {
            tone: "action",
          },
        ),
        text(85, 26, "poles in s"),
        graph({ ...time, xName: "t", curves: [{ f, tone: "action" }] }),
        text(470, 30, "F(t)"),
      ],
      read: [
        [
          "f(s)",
          `1 / ${y === 0 && x !== 0 ? below : y === 0 ? "s²" : `(${below})`}`,
        ],
        ["F(t)", x === 0 ? wave : `${exponent(x, "t")} · ${wave}`],
      ],
    };
  },
};

/** The convolution of sin 2t with itself. */
const both = (t: number) => (Math.sin(2 * t) - 2 * t * Math.cos(2 * t)) / 4;
const flip: Play = {
  knobs: [{ id: "t", name: "t", from: 0.1, to: 3.2, step: 0.05, start: 0.7 }],
  goals: [
    {
      ask: "$F$ and $G$ are both $\\sin 2t$. Slide $t$ until the area under the product is as large as it can be.",
      hint: "Then both waves lie on each other, and the product is never negative.",
      done: ({ t }) => Math.abs(t - PI / 2) < 0.06,
    },
    {
      ask: "Go on until the area is zero again.",
      hint: "The part above the axis and the part below it have to be equal.",
      done: ({ t }) => Math.abs(both(t)) < 0.08 && t > 2,
    },
    {
      ask: "Now make it as negative as you can.",
      hint: "One wave has to be exactly the other one upside down.",
      done: ({ t }) => Math.abs(t - PI) < 0.06,
    },
  ],
  show: ({ t }) => {
    const above: Frame = {
      at: [50, 30, 580, 170],
      x: [0, 3.4],
      y: [-1.1, 1.1],
    };
    const below: Frame = { at: [50, 250, 580, 130], x: [0, 3.4], y: [-1.7, 1] };
    const f = (u: number) => Math.sin(2 * u);
    const g = (u: number) => Math.sin(2 * (t - u));
    return {
      label: `Two waves from zero to t = ${tidy(t)}. One of them is turned around. The area under their product is ${tidy(both(t))}. Below, this area for every t.`,
      draw: [
        area(
          above,
          (u) => f(u) * g(u),
          [0, t, Math.max(3, Math.round(t * 12))],
          { tone: "action" },
        ),
        graph({
          ...above,
          xName: "u",
          curves: [
            { f, to: t },
            { f: g, to: t, dashed: true },
          ],
        }),
        graph({ ...below, xName: "t", curves: [{ f: both }] }),
        dot(...placeIn(below)(t, both(t)), { tone: "action" }),
        text(130, 252, "area", { small: true }),
      ],
      read: [
        ["t", tidy(t)],
        ["Area = (F∗G)(t)", tidy(both(t))],
      ],
    };
  },
};

const damper: Play = {
  knobs: [{ id: "b", name: "Damping β", from: 0, to: 8, step: 0.25, start: 1 }],
  goals: [
    {
      ask: "A mass of 1 kg on a spring of 4 N/m is pulled to 1 and let go. Find the smallest damping without a swing.",
      hint: "Critical damping: $\\beta^2 = 4mK$.",
      done: ({ b }) => b === 4,
    },
    {
      ask: "Let it swing forever.",
      hint: "What takes the energy out?",
      done: ({ b }) => b === 0,
    },
    {
      ask: "More damping is not faster. Damp it so strongly that it is still above 0.2 after 3 seconds.",
      hint: "One of the two real roots comes close to zero.",
      done: ({ b }) => damped(b, 4)(3) > 0.2 && b > 4,
    },
  ],
  show: ({ b }) => {
    const plane: Frame = { at: [20, 60, 240, 290], x: [-8, 1.6], y: [-3, 3] };
    const time: Frame = { at: [340, 60, 300, 290], x: [0, 6], y: [-1.1, 1.2] };
    const rest = 4 - (b * b) / 4;
    const root = Math.sqrt(Math.abs(rest));
    const places: [number, number][] =
      rest > 0
        ? [
            [-b / 2, root],
            [-b / 2, -root],
          ]
        : [
            [-b / 2 + root, 0],
            [-b / 2 - root, 0],
          ];
    const x = damped(b, 4);
    const roots =
      rest > 0
        ? `${b ? `${tidy(-b / 2)} ` : ""}± ${tidy(root)}i`
        : rest === 0
          ? "−2, twice"
          : `${tidy(-b / 2 + root)} and ${tidy(-b / 2 - root)}`;
    return {
      label: `Left the roots ${roots}. Right the way back to zero with the damping ${tidy(b)}. After 3 seconds it is at ${tidy(x(3))}.`,
      draw: [
        axes(plane),
        poles(plane, places, { tone: "action" }),
        text(90, 36, "roots in s"),
        graph({
          ...time,
          xName: "t",
          xMarks: [3],
          yMarks: [1],
          curves: [{ f: x, tone: "action" }],
        }),
        dot(...placeIn(time)(3, x(3)), { tone: "action" }),
        line(...placeIn(time)(3, 0), ...placeIn(time)(3, x(3)), {
          tone: "soft",
          dashed: true,
        }),
        text(470, 36, "X(t)"),
      ],
      read: [
        ["Roots", roots],
        ["X(3 s)", tidy(x(3))],
        ["Motion", rest > 0 ? "swings" : rest === 0 ? "critical" : "creeps"],
      ],
    };
  },
};

/** By the id of the lesson. */
export const plays: Record<string, Play> = {
  "laplace-definition": finite,
  "laplace-shifting": switched,
  "laplace-impulse-periodic": blow,
  "laplace-inverse": crosses,
  "laplace-inverse-convolution": flip,
  "laplace-initial-value": damper,
};
