import { graph } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { type Frame, mark, tidy } from "./parts-math-a";

const rolle: Frame = {
  at: [70, 40, 540, 300],
  x: [-0.5, 4.5],
  y: [0, 6.5],
  xMarks: [
    [0, "a"],
    [4, "b"],
  ],
};
const rolleCurve = (x: number) => 5 - (x - 2) ** 2;

const mean: Frame = {
  at: [70, 40, 540, 300],
  x: [-0.5, 4.5],
  y: [0, 6],
  xMarks: [
    [0, "a"],
    [2, "c"],
    [4, "b"],
  ],
};
const meanCurve = (x: number) => (x * x) / 4 + 1;

const lesson: Lesson = {
  id: "rolle-mean-value",
  course: "Math 1127",
  title: "Rolle's theorem and the mean value theorem",
  topics: ["Rolle's theorem", "Mean value theorem"],
  asked:
    "The bank holds no Math 1127 questions, so this is pitched to the syllabus: a 4 to 7 mark verification of one theorem on a given function and interval.",
  recap: "write",
  stages: {
    rolle: {
      label:
        "A hump shaped curve with equal heights at a and b. The chord joining the ends is horizontal, and the tangent at its top is parallel to it.",
      draw: [
        graph({
          ...rolle,
          curves: [
            { f: rolleCurve, from: 0, to: 4, part: "curve" },
            { f: () => 1, from: 0, to: 4, part: "chord", dashed: true },
            { f: () => 5, from: 1.1, to: 2.9, part: "tangent", tone: "action" },
          ],
        }),
        mark(rolle, 0, 1, { part: "ends" }),
        mark(rolle, 4, 1, { part: "ends" }),
        mark(rolle, 2, 5, { part: "tangent", tone: "action" }),
      ],
    },
    mean: {
      label:
        "A rising curve from a to b with the chord drawn between them. At c the tangent is parallel to the chord.",
      draw: [
        graph({
          ...mean,
          curves: [
            { f: meanCurve, from: 0, to: 4, part: "curve" },
            {
              f: (x) => x + 1,
              from: 0,
              to: 4,
              part: "chord",
              dashed: true,
            },
            {
              f: (x) => x,
              from: 0.3,
              to: 3.6,
              part: "tangent",
              tone: "action",
            },
          ],
        }),
        mark(mean, 0, 1, { part: "ends" }),
        mark(mean, 4, 5, { part: "ends" }),
        mark(mean, 2, 2, { part: "tangent", tone: "action" }),
      ],
    },
    check: {
      steps: [
        "Check the conditions: $f$ is continuous on $[0,3]$ and differentiable on $(0,3)$",
        "$f(0) = 0$, $f(3) = 27 - 27 + 6 = 6$, so the average slope is $\\dfrac{6-0}{3} = 2$",
        "$f'(x) = 3x^2 - 6x + 2$",
        "Solve $3x^2 - 6x + 2 = 2$: $3x(x - 2) = 0$, so $x = 0$ or $x = 2$",
        "$c = 2$ lies in $(0,3)$, while $0$ is an endpoint, so $c = 2$ is the answer",
      ],
    },
    uses: {
      points: [
        "$f'(x) > 0$ on an interval: $f$ increases there",
        "$f'(x) < 0$ on an interval: $f$ decreases there",
        "$f'(x) = 0$ on an interval: $f$ is constant there",
        "Between two roots of $f$, Rolle gives a root of $f'$",
      ],
    },
    write: {
      steps: [
        "Check $f$ is continuous on $[a,b]$ and differentiable on $(a,b)$",
        "Rolle: check $f(a) = f(b)$; mean value: compute $\\dfrac{f(b)-f(a)}{b-a}$",
        "Differentiate $f$ and solve $f'(c) = 0$ or $f'(c) =$ the average slope",
        "Keep only roots with $a < c < b$",
        "State that $c$ lies inside and the tangent is parallel to the chord (or horizontal)",
      ],
    },
  },
  scenes: [
    {
      id: "rolle",
      title: "Rolle's theorem",
      lines: [
        {
          say: "Look at a smooth curve between two points at the same height. Somewhere between them the tangent is flat.",
          cue: "rolle:curve,ends,chord",
          formula: "f(a) = f(b)",
        },
        {
          say: "That is Rolle's theorem. The function must be continuous on the closed interval, differentiable inside, and equal at the two ends.",
          cue: "rolle:curve,ends",
        },
        {
          say: "Then at least one c between a and b has zero slope, so the tangent there is horizontal.",
          cue: "rolle:tangent",
          formula: "f'(c) = 0",
        },
      ],
      stop: {
        question:
          "The function $f(x) = |x - 1|$ on $[0, 2]$ has $f(0) = f(2) = 1$. Why does Rolle's theorem not apply?",
        say: "The function f of x equals the absolute value of x minus one on the interval from zero to two has equal values at the ends. Why does Rolle's theorem not apply?",
        choices: [
          "It is not differentiable at $x = 1$",
          "It is not continuous on $[0, 2]$",
          "$f(0) \\ne f(2)$",
          "It is not defined at $x = 0$",
        ],
        answer: 0,
        because:
          "The corner at $x = 1$ lies inside the interval, so the derivative does not exist there. The function is continuous and its endpoint values are equal.",
      },
    },
    {
      id: "mean",
      title: "The mean value theorem",
      lines: [
        {
          say: "The mean value theorem tilts the same picture. Join the two endpoints of the curve with a straight chord.",
          cue: "mean:curve,ends,chord",
          formula: "\\text{average slope} = \\dfrac{f(b)-f(a)}{b-a}",
        },
        {
          say: "The average slope is the rise over the run: the change in f divided by the change in x.",
          cue: "mean:chord",
        },
        {
          say: "At some point inside, the tangent is parallel to the chord. The instantaneous slope equals that average slope.",
          cue: "mean:curve,tangent",
          formula: "f'(c) = \\dfrac{f(b)-f(a)}{b-a}",
        },
        {
          say: "In this graph the chord rises one for each step right, and the tangent at c has the same slope one.",
          cue: "mean:chord,tangent",
        },
      ],
      stop: {
        question:
          "For $f(x) = x^2$ on $[0, 4]$, which value of $c$ does the mean value theorem give?",
        say: "For f of x equals x squared on the interval from zero to four, which value of c does the mean value theorem give?",
        choices: ["$2$", "$1$", "$4$", "$\\sqrt{2}$"],
        answer: 0,
        because:
          "The average slope is $(16 - 0)/4 = 4$, and $f'(c) = 2c = 4$ gives $c = 2$, which lies inside $(0,4)$.",
      },
    },
    {
      id: "check",
      title: "Verifying the theorem",
      lines: [
        {
          say: "To verify the mean value theorem, check the two conditions first, then the average slope, then solve.",
          cue: "check:1",
        },
        {
          say: "For this cubic on the interval from zero to three, the average slope is two.",
          cue: "check:2",
          formula: "f(x) = x^3 - 3x^2 + 2x",
        },
        {
          say: "Its derivative is three x squared minus six x plus two. Setting it equal to two gives x equals zero or two.",
          cue: "check:4",
          formula: "3x^2 - 6x + 2 = 2",
        },
        {
          say: "Only two lies strictly inside the interval. Zero is an endpoint, so we discard it.",
          cue: "check:5",
          formula: "c = 2",
        },
      ],
    },
    {
      id: "uses",
      title: "What the slope tells you",
      lines: [
        {
          say: "The theorem also gives facts for a whole interval. If the slope is positive everywhere on it, the function rises.",
          cue: "uses:1",
        },
        {
          say: "If the slope is negative everywhere, the function falls. If the slope is zero everywhere, it is constant.",
          cue: "uses:3",
        },
        {
          say: "Between two roots of a function, Rolle then guarantees a root of its derivative.",
          cue: "uses:4",
        },
      ],
      stop: {
        question:
          "$f$ is continuous on $[2, 6]$ and $f'(x) = 0$ for every $x$ in $(2, 6)$. What can you say about $f$ on $[2, 6]$?",
        say: "The function f is continuous from two to six, and its derivative is zero everywhere in between. What can you say about f on that interval?",
        choices: [
          "It is constant",
          "It is increasing",
          "It has a maximum at $x = 3$",
          "It equals zero",
        ],
        answer: 0,
        because:
          "The average slope between any two points of the interval is zero, so all the values are equal.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Write the conditions first. A mark usually sits on them.",
          cue: "write:1",
          formula: "",
        },
        {
          say: "Then the endpoint values and the average slope.",
          cue: "write:2",
        },
        {
          say: "Differentiate, solve for c, and keep only the roots inside the open interval.",
          cue: "write:4",
        },
        {
          say: "Finish with one sentence: the tangent at c is parallel to the chord, or horizontal for Rolle.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [a, b] = rand.of([
      [0, 4],
      [1, 5],
      [2, 6],
      [1, 3],
      [2, 8],
      [0, 6],
    ]);
    const k = rand.of([1, 2, 3, 4]);
    const p = rand.of([2, 4, 6, 8]);
    const gap = rand.of([2, 4, 5]);
    const slope = rand.of([2, 3, 4]);
    const start = rand.of([1, 2, 3]);
    const end = start + slope * gap;
    return [
      number(
        `For $f(x) = x^2 + ${k === 1 ? "" : k}x - 1$ on $[${a}, ${b}]$, find the value of $c$ that the mean value theorem gives.`,
        (a + b) / 2,
        "",
        `The average slope is $\\dfrac{f(${b}) - f(${a})}{${b} - ${a}} = ${a + b + k}$, and $f'(x) = 2x + ${k}$. Solving $2c + ${k} = ${a + b + k}$ gives $c = ${tidy((a + b) / 2)}$.`,
      ),
      number(
        `For $f(x) = x^2 - ${p}x + 7$ on $[0, ${p}]$, Rolle's theorem gives a point $c$. Find $c$.`,
        p / 2,
        "",
        `Here $f(0) = f(${p}) = 7$, and $f'(x) = 2x - ${p} = 0$ gives $c = ${tidy(p / 2)}$, which lies inside $(0, ${p})$.`,
      ),
      number(
        `A smooth curve has $f(${start}) = ${start + 2}$ and $f(${start + gap}) = ${end + 2}$. By the mean value theorem, which slope must its tangent have at some point in between?`,
        slope,
        "",
        `It is the average slope, $\\dfrac{${end + 2} - ${start + 2}}{${start + gap} - ${start}} = \\dfrac{${end - start}}{${gap}} = ${slope}$.`,
      ),
      choice(
        rand,
        "For a straight line $f(x) = 2x + 1$ on $[1, 4]$, which $c$ does the mean value theorem give?",
        [
          "Any $c$ in $(1, 4)$",
          "Only $c = 1$",
          "Only $c = 2.5$",
          "No such $c$ exists",
        ],
        "The slope of the line is 2 everywhere, and the average slope is also 2, so every interior point works.",
      ),
      choice(
        rand,
        "Rolle's theorem needs $f$ to be differentiable on the open interval. Which function fails that on $[-1, 1]$?",
        ["$|x|$", "$x^2$", "$x^3$", "$\\cos x$"],
        "$|x|$ has a corner at $0$, so it has no derivative there. The other three are smooth on $[-1, 1]$.",
      ),
      sort(
        rand,
        "For these functions on $[0, 2]$, decide whether Rolle's theorem also applies.",
        {
          "Rolle also applies": ["$x^2 - 2x$", "$\\sin(\\pi x)$", "$x^3 - 4x$"],
          "Only mean value": ["$x^2$", "$e^x$", "$2x + 1$"],
        },
        "Rolle needs equal endpoint values. Each function here is continuous and differentiable; only $x^2 - 2x$, $\\sin(\\pi x)$ and $x^3 - 4x$ have $f(0) = f(2)$.",
      ),
      order(
        rand,
        "You verify the mean value theorem for a polynomial on $[a, b]$. Put the steps in order.",
        [
          "State that a polynomial is continuous on $[a,b]$ and differentiable on $(a,b)$",
          "Compute the average slope $\\dfrac{f(b)-f(a)}{b-a}$",
          "Differentiate $f$ and set $f'(c)$ equal to that slope",
          "Solve for $c$",
          "Keep only the values with $a < c < b$",
        ],
        "The conditions come first, then the average slope, then the equation for $c$, and finally the root inside the interval.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Verify Rolle's theorem for $f(x) = e^x \\sin x$ on $[0, \\pi]$.",
      guide: [
        [
          1,
          "$f(x) = e^x\\sin x$ is continuous on $[0,\\pi]$ and differentiable on $(0,\\pi)$",
        ],
        [1, "$f(0) = 0$ and $f(\\pi) = 0$, so Rolle's conditions hold"],
        [
          2,
          "$f'(x) = e^x(\\sin x + \\cos x)$. Setting it to zero gives $\\tan x = -1$",
        ],
        [
          1,
          "Inside $(0,\\pi)$ this gives $c = \\dfrac{3\\pi}{4}$, where the tangent is horizontal",
        ],
      ],
    }),
  ],
  past: { test: [], final: [] },
};

export default lesson;
