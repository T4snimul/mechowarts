import { dot, graph, line, placeIn, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { area, axes, tidy, type Frame } from "./parts-fourier";

const curve: Frame = { at: [80, 50, 530, 290], x: [0, 6], y: [0, 3.4] };
const motion = (t: number) =>
  1.6 + 1.4 * Math.sin(1.1 * t) * Math.exp(-0.12 * t);
const slope = (t: number) => (motion(t + 1e-4) - motion(t - 1e-4)) / 2e-4;
const place = placeIn(curve);
/** A short piece of the tangent at one time. */
const tangent = (t: number, wide: number, part: string) =>
  line(
    ...place(t - wide, motion(t) - wide * slope(t)),
    ...place(t + wide, motion(t) + wide * slope(t)),
    { part, tone: "action" },
  );

const above: Frame = { at: [80, 30, 520, 130], x: [0, 6], y: [0, 1.5] };
const below: Frame = { at: [80, 240, 520, 125], x: [0, 6], y: [0, 4] };
const flow = (u: number) =>
  1.1 * (1 - Math.exp(-1.5 * u)) * Math.exp(-0.18 * u);
/** The integral of `flow` from zero to t. */
const filled = (t: number) =>
  1.1 * ((1 - Math.exp(-0.18 * t)) / 0.18 - (1 - Math.exp(-1.68 * t)) / 1.68);
const upTo = (t: number, part: string) => [
  area(above, flow, [0, t, Math.round(t * 5)], {
    part,
    only: true,
    tone: "action",
  }),
  dot(...placeIn(below)(t, filled(t)), { part, only: true, tone: "action" }),
];

const lesson: Lesson = {
  id: "laplace-derivatives",
  course: "Math 2127",
  title: "Transforms of derivatives and integrals",
  topics: ["Laplace Transform of derivatives and integrals"],
  asked:
    "Five of the nine finals: prove the rule for the second derivative or for the integral, or use one of them, for 3 or 4 marks, or as a part of 6. No class test so far.",
  recap: "write",
  stages: {
    slope: {
      label:
        "A curve in time. It starts at a marked height, F of zero. A short line shows its slope at a later time.",
      draw: [
        graph({
          ...curve,
          xName: "t",
          curves: [{ f: motion, part: "f" }],
        }),
        dot(...place(0, motion(0)), { part: "start", tone: "action" }),
        text(62, place(0, motion(0))[1], "F(0)", {
          part: "start",
          tone: "action",
          at: "end",
        }),
        tangent(2.9, 0.6, "later"),
        text(230, 60, "F(t)", { part: "f" }),
        text(420, 205, "slope F′(t)", {
          part: "later",
          tone: "action",
          at: "start",
        }),
      ],
    },
    bracket: {
      label:
        "The product of F and e to the minus s t. It starts at the height F of zero, and it ends at zero.",
      draw: [
        graph({
          ...curve,
          xName: "t",
          curves: [
            {
              f: (t) => motion(t) * Math.exp(-0.8 * t),
              part: "both",
            },
          ],
        }),
        dot(...place(0, motion(0)), { part: "start", tone: "action" }),
        text(62, place(0, motion(0))[1], "F(0)", {
          part: "start",
          tone: "action",
          at: "end",
        }),
        text(280, 190, "e^{−st} F(t)", { part: "both", at: "start" }),
        text(560, 290, "0", { part: "end", tone: "action" }),
      ],
    },
    first: {
      steps: [
        "${L\\{F'(t)\\} = \\displaystyle\\int_0^\\infty e^{-st}F'(t)\\,dt}$",
        "${= \\Big[e^{-st}F\\Big]_0^\\infty + s\\displaystyle\\int_0^\\infty e^{-st}F\\,dt}$",
        "${= 0 - F(0) + s\\,f(s)}$",
        "$L\\{F'(t)\\} = s\\,f(s) - F(0)$",
      ],
    },
    second: {
      steps: [
        "Let ${G = F'}$. Then ${G' = F''}$",
        "$L\\{G'\\} = s\\,L\\{G\\} - G(0)$",
        "${= s\\,[\\,s\\,f(s) - F(0)\\,] - F'(0)}$",
        "${= s^2f(s) - s\\,F(0) - F'(0)}$",
      ],
    },
    rules: {
      head: ["In time", "In $s$"],
      rows: [
        ["$F'$", "$sf - F(0)$"],
        ["$F''$", "$s^2f - sF(0) - F'(0)$"],
        ["$F'''$", "$s^3f - s^2F(0)$ ${- sF'(0) - F''(0)}$"],
        ["${\\displaystyle\\int_0^t F(u)\\,du}$", "$f/s$"],
      ],
    },
    root: {
      steps: [
        "${F = \\sin\\sqrt t}$, so ${F(0) = 0}$ and ${F' = \\dfrac{\\cos\\sqrt t}{2\\sqrt t}}$",
        "Known: ${f(s) = \\dfrac{\\sqrt\\pi}{2s^{3/2}}\\,e^{-1/(4s)}}$",
        "${L\\{F'\\} = s\\,f(s) = \\dfrac{\\sqrt\\pi}{2s^{1/2}}\\,e^{-1/(4s)}}$",
        "${L\\left\\{\\dfrac{\\cos\\sqrt t}{\\sqrt t}\\right\\} = \\sqrt{\\dfrac{\\pi}{s}}\\;e^{-1/(4s)}}$",
      ],
    },
    fill: {
      label:
        "Above, a curve F of u, with the area from zero to t shaded. Below, that area against t. It grows as t moves to the right.",
      draw: [
        graph({
          ...above,
          xName: "u",
          curves: [{ f: flow, part: "f" }],
        }),
        graph({
          ...below,
          xName: "t",
          curves: [{ f: filled, part: "g" }],
        }),
        text(520, 50, "F(u)", { part: "f" }),
        text(420, 255, "G(t)", { part: "g early later", at: "end" }),
        upTo(1.6, "early"),
        upTo(4.2, "later"),
      ],
    },
    whole: {
      steps: [
        "${G(t) = \\displaystyle\\int_0^t F(u)\\,du}$",
        "So $G'(t) = F(t)$ and $G(0) = 0$",
        "$L\\{G'\\} = s\\,L\\{G\\} - 0 = f(s)$",
        "${L\\left\\{\\displaystyle\\int_0^t F(u)\\,du\\right\\} = \\dfrac{f(s)}{s}}$",
      ],
    },
    write: {
      steps: [
        "Write $L\\{F(t)\\} = f(s)$, and the definition for $F'$",
        "By parts. The bracket is ${0 - F(0)}$",
        "$F''$: use the first rule twice, with ${G = F'}$",
        "Integral: name it $G(t)$. Then $G' = F$, $G(0) = 0$",
        "Name the rule when you use it",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "No more derivatives",
      lines: [
        {
          say: "The laws of motion and of circuits hold derivatives. This rule is the reason why we use Laplace for them.",
          cue: "slope:f,later",
        },
        {
          say: "The transform turns a derivative into a multiplication by s. The value at the start comes along.",
          text: "The transform turns a derivative into a multiplication by $s$. The value at the start comes along.",
          cue: "slope:later,start",
          formula: "L\\{F'(t)\\} = s\\,f(s) - F(0)",
        },
      ],
    },
    {
      id: "first",
      title: "The proof",
      lines: [
        {
          say: "Write the definition with the derivative in it, and integrate by parts.",
          cue: "first:2",
          formula: "",
        },
        {
          say: "Look at the bracket. For a large s this product goes to zero at the far end. At the start it is F of zero.",
          text: "Look at the bracket. For a large $s$ this product goes to 0 at the far end. At the start it is $F(0)$.",
          cue: "bracket:both,start,end",
          formula: "\\Big[e^{-st}F(t)\\Big]_0^\\infty = 0 - F(0)",
        },
        {
          say: "What is left is s times the transform of F. That is the rule.",
          text: "What is left is $s$ times the transform of $F$. That is the rule.",
          cue: "first:4",
          formula: "",
        },
      ],
      stop: {
        question:
          "$F(t) = 2\\cos 3t$, so $f(s) = \\dfrac{2s}{s^2+9}$. What is $L\\{F'(t)\\}$?",
        say: "F is two times the cosine of three t. You see its transform. What is the transform of its derivative?",
        choices: [
          "$\\dfrac{2s^2}{s^2+9}$",
          "$\\dfrac{2s^2}{s^2+9} + 2$",
          "$\\dfrac{-18}{s^2+9}$",
          "$\\dfrac{18}{s^2+9}$",
        ],
        answer: 2,
        because:
          "$F(0) = 2$, so $\\dfrac{2s^2}{s^2+9} - 2 = \\dfrac{-18}{s^2+9}$. It fits: $F' = -6\\sin 3t$. The first choice forgets $F(0)$.",
      },
    },
    {
      id: "second",
      title: "Twice",
      lines: [
        {
          say: "Exams like the rule for the second derivative. Don't integrate twice. Use the first rule twice.",
          cue: "second:1",
          formula: "",
        },
        {
          say: "Call the derivative G. Then the second derivative of F is the first derivative of G.",
          text: "Call the derivative $G$. Then the second derivative of $F$ is the first derivative of $G$.",
          cue: "second:2",
        },
        {
          say: "Put in the first rule, and multiply out. Mind the s in front of F of zero.",
          text: "Put in the first rule, and multiply out. Mind the $s$ in front of $F(0)$.",
          cue: "second:4",
        },
        {
          say: "It goes on like this. Each step gives one more s, and one more starting value.",
          text: "It goes on like this. Each step gives one more $s$, and one more starting value.",
          cue: "rules:3",
        },
      ],
    },
    {
      id: "use",
      title: "A transform without an integral",
      lines: [
        {
          say: "The rule also finds new transforms. You know the sine of a root. Its derivative holds the cosine of a root.",
          cue: "root:1",
        },
        {
          say: "Sine of root zero is zero. So multiply the known transform by s, and you have it.",
          text: "$\\sin\\sqrt0 = 0$. So multiply the known transform by $s$, and you have it.",
          cue: "root:4",
        },
      ],
    },
    {
      id: "integral",
      title: "The integral",
      lines: [
        {
          say: "Now go the other way. Add up the area under F from zero to t. It is a new function of t.",
          text: "Now go the other way. Add up the area under $F$ from 0 to $t$. It is a new function of $t$.",
          cue: "fill:f,early",
        },
        {
          say: "As t moves on, the area grows. We call it G. At zero there is no area yet.",
          text: "As $t$ moves on, the area grows. We call it $G$. At $t = 0$ there is no area yet.",
          cue: "fill:f,g,later",
          formula: "G(t) = \\textstyle\\int_0^t F(u)\\,du",
        },
        {
          say: "The derivative of G is F. Put this into the first rule, and solve for the transform of G.",
          text: "The derivative of $G$ is $F$. Put this into the first rule, and solve for $L\\{G\\}$.",
          cue: "whole:3",
          formula: "",
        },
        {
          say: "So an integral from zero to t is a division by s.",
          text: "So an integral from 0 to $t$ is a division by $s$.",
          cue: "whole:4",
        },
        {
          say: "An example that exams like. This inner transform comes from the rule for dividing by t.",
          text: "An example that exams like. The inner transform comes from the rule for dividing by $t$.",
          cue: "whole:4",
          formula:
            "\\begin{gathered}L\\left\\{\\tfrac{\\sin 2t}{t}\\right\\} = \\tan^{-1}\\tfrac2s \\\\ L\\left\\{\\textstyle\\int_0^t \\tfrac{\\sin 2u}{u}\\,du\\right\\} = \\tfrac1s\\tan^{-1}\\tfrac2s\\end{gathered}",
        },
      ],
      stop: {
        question:
          "What is $L\\left\\{\\displaystyle\\int_0^t \\cos 2u\\,du\\right\\}$?",
        say: "What is the transform of the integral of the cosine of two u, from zero to t?",
        choices: [
          "$\\dfrac{1}{s^2+4}$",
          "$\\dfrac{s^2}{s^2+4}$",
          "$\\dfrac{s}{s^2+4} - 1$",
          "$\\dfrac{2}{s(s^2+4)}$",
        ],
        answer: 0,
        because:
          "Divide $\\dfrac{s}{s^2+4}$ by $s$. To check: the integral is $\\frac12\\sin 2t$, and its transform is $\\dfrac12\\cdot\\dfrac{2}{s^2+4}$.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Write the definition with the derivative in it, and integrate by parts. Say why the far end is zero.",
          cue: "write:2",
        },
        {
          say: "For the second derivative, use the first rule twice.",
          cue: "write:3",
        },
        {
          say: "For the integral, give it a name. Its derivative is F, and it starts at zero.",
          text: "For the integral, give it a name. Its derivative is $F$, and it starts at 0.",
          cue: "write:4",
        },
        {
          say: "These rules turn a differential equation into algebra.",
          cue: "rules",
        },
      ],
    },
  ],
  practice: (rand) => {
    const p = rand.of([2, 3, 5]);
    const q = rand.of([1, 4, 6]);
    const at = rand.of([2, 3]);
    const f = rand.of([4, 5, 6]);
    const first = rand.of([1, 2, 3]);
    const [value, over] = rand.of([
      [6, 4],
      [9, 6],
      [7, 2],
    ]);
    const a = rand.of([2, 3, 5]);
    const w = rand.of([2, 3, 4]);
    return [
      number(
        `$f(${at}) = ${f}$ and $F(0) = ${first}$. How big is the transform of $F'(t)$ at $s = ${at}$?`,
        at * f - first,
        "",
        `$s\\,f(s) - F(0) = ${at} \\cdot ${f} - ${first} = ${at * f - first}$.`,
      ),
      choice(
        rand,
        `$Y(0) = ${p}$ and $Y'(0) = -${q}$. What is $L\\{Y''\\}$?`,
        [
          `$s^2y - ${p}s + ${q}$`,
          `$s^2y - ${p}s - ${q}$`,
          `$s^2y + ${q === 1 ? "" : q}s - ${p}$`,
          `$s^2y - ${p} + ${q}$`,
        ],
        `$s^2y - s\\,Y(0) - Y'(0) = s^2y - ${p}s - (-${q})$. The $s$ stands in front of $Y(0)$.`,
      ),
      number(
        `$f(${over}) = ${value}$. How big is the transform of $\\displaystyle\\int_0^t F(u)\\,du$ at $s = ${over}$?`,
        value / over,
        "",
        `$f(s)/s = ${value}/${over} = ${tidy(value / over)}$.`,
      ),
      choice(
        rand,
        `What is $L\\left\\{\\displaystyle\\int_0^t e^{-${a}u}\\,du\\right\\}$?`,
        [
          `$\\dfrac{1}{s(s + ${a})}$`,
          `$\\dfrac{s}{s + ${a}}$`,
          `$\\dfrac{1}{${a}(s + ${a})}$`,
          `$\\dfrac{1}{s + ${a}} - 1$`,
        ],
        `$L\\{e^{-${a}t}\\} = \\dfrac{1}{s + ${a}}$, and the integral from 0 to $t$ divides it by $s$. Check: the integral is $\\dfrac{1 - e^{-${a}t}}{${a}}$.`,
      ),
      choice(
        rand,
        `$F(t) = \\sin^2 ${w}t$, so $F(0) = 0$ and $F'(t) = ${w}\\sin ${2 * w}t$. Use this to find $f(s)$.`,
        [
          `$\\dfrac{${2 * w * w}}{s(s^2 + ${4 * w * w})}$`,
          `$\\dfrac{${2 * w * w}s}{s^2 + ${4 * w * w}}$`,
          `$\\dfrac{${2 * w}}{s(s^2 + ${4 * w * w})}$`,
          `$\\dfrac{${w * w}}{(s^2 + ${w * w})^2}$`,
        ],
        `$s\\,f(s) - 0 = L\\{${w}\\sin ${2 * w}t\\} = \\dfrac{${w} \\cdot ${2 * w}}{s^2 + ${4 * w * w}}$. Then divide by $s$.`,
      ),
      sort(
        rand,
        "All values at $t = 0$ are zero. What happens to $f(s)$?",
        {
          "times $s$": ["$F'(t)$"],
          "times $s^2$": ["$F''(t)$"],
          "over $s$": ["$\\int_0^t F(u)\\,du$"],
          "over $s^2$": ["$\\int_0^t\\!\\int_0^v F(u)\\,du\\,dv$"],
        },
        "Each derivative is one more factor $s$, and each integral from 0 to $t$ takes one away.",
      ),
      order(
        rand,
        "Prove $L\\{F'(t)\\} = s\\,f(s) - F(0)$. What comes first?",
        [
          "Write $\\int_0^\\infty e^{-st}F'(t)\\,dt$",
          "Integrate by parts",
          "Put the limits into $e^{-st}F(t)$",
          "It is 0 at $\\infty$, and $F(0)$ at 0",
          "The integral that is left is $s\\,f(s)$",
        ],
        "The sign turns twice: the derivative of $e^{-st}$ is $-s\\,e^{-st}$, and by parts has a minus. So $+s$ stands in front.",
      ),
    ];
  },
  written: [
    (rand) => {
      const a = rand.of([3, 4, 5]);
      return {
        ask: `$L\\{F(t)\\} = f(s)$. Prove that $L\\{F''(t)\\} = s^2f(s) - s\\,F(0) - F'(0)$. Use it to find $L\\{\\cos ${a}t\\}$ without an integral.`,
        guide: [
          [
            1,
            "$L\\{F'\\} = \\displaystyle\\int_0^\\infty e^{-st}F'(t)\\,dt = \\Big[e^{-st}F(t)\\Big]_0^\\infty + s\\,f(s) = s\\,f(s) - F(0)$",
          ],
          [
            1,
            "With $G = F'$: $L\\{F''\\} = s\\,L\\{G\\} - G(0) = s\\,[s\\,f(s) - F(0)] - F'(0)$",
          ],
          [
            1,
            `$F = \\cos ${a}t$: $F(0) = 1$, $F'(0) = 0$ and $F'' = -${a * a}F$`,
          ],
          [
            1,
            `$-${a * a}f = s^2f - s$, so $f(s) = \\dfrac{s}{s^2 + ${a * a}}$`,
          ],
        ],
      };
    },
    (rand) => {
      const a = rand.of([1, 2]);
      const b = rand.of([3, 4]);
      const power = a === 1 ? "e^{-u}" : `e^{-${a}u}`;
      return {
        ask: `Prove that $L\\left\\{\\displaystyle\\int_0^t F(u)\\,du\\right\\} = \\dfrac{f(s)}{s}$. Then find $L\\left\\{\\displaystyle\\int_0^t ${power}\\sin ${b}u\\,du\\right\\}$.`,
        guide: [
          [
            1,
            "$G(t) = \\displaystyle\\int_0^t F(u)\\,du$, so $G'(t) = F(t)$ and $G(0) = 0$",
          ],
          [1, "$L\\{G'\\} = s\\,L\\{G\\} - G(0)$, so $f(s) = s\\,L\\{G\\}$"],
          [
            1,
            `First shift: $L\\{e^{-${a === 1 ? "" : a}t}\\sin ${b}t\\} = \\dfrac{${b}}{(s + ${a})^2 + ${b * b}}$`,
          ],
          [1, `Divided by $s$: $\\dfrac{${b}}{s\\,[(s + ${a})^2 + ${b * b}]}$`],
        ],
      };
    },
  ],
  past: {
    test: [],
    final: [
      "ded9f815-0b92-4cea-9122-ad622ad81b0b",
      "4320fd56-84c1-48e1-9a3f-8242b919ebe9",
      "f0a3b338-a73b-4f03-a502-82acb83ee633",
      "29134275-7e9a-4366-a816-5e5143c23859",
      "b9e44a8a-bc2d-475a-be45-a963f612e722",
      "c3b29ef6-8d9b-4465-a838-802f93acf53e",
    ],
  },
};
export default lesson;
