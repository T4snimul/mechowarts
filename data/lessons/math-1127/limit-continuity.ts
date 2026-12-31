import { graph } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { type Frame, mark, ring, tidy } from "./parts-math-a";

const jump: Frame = {
  at: [90, 40, 520, 310],
  x: [-0.2, 2.4],
  y: [0, 4.8],
  xMarks: [1],
  yMarks: [1, 3],
};

const sharp: Frame = {
  at: [90, 50, 500, 300],
  x: [-2.2, 2.2],
  y: [-0.4, 2.6],
};

const lesson: Lesson = {
  id: "limit-continuity",
  course: "Math 1127",
  title: "Limits, continuity and differentiability",
  topics: [
    "Differential Calculus: Limit",
    "Continuity and differentiability of functions of single and several variables",
  ],
  asked:
    "The bank holds no Math 1127 questions, so this is pitched to the syllabus: a short 3 to 7 mark test of a limit, a jump, or a corner.",
  recap: "write",
  stages: {
    jump: {
      label:
        "A curve that comes from the left to height 1 with a hole, then from the right at height 3.",
      draw: [
        graph({
          ...jump,
          xName: "x",
          curves: [
            { f: (x) => x * x, from: 0, to: 1, part: "left", tone: "action" },
            {
              f: (x) => x + 2,
              from: 1,
              to: 2.4,
              part: "right",
              tone: "action",
            },
          ],
        }),
        ring(jump, 1, 1, { part: "left" }),
        mark(jump, 1, 3, { part: "right" }),
      ],
    },
    sharp: {
      label:
        "The graph of y equals the absolute value of x, two straight arms meeting in a sharp corner at the origin.",
      draw: [
        graph({
          ...sharp,
          curves: [
            {
              f: (x) => -x,
              from: -2,
              to: 0,
              part: "left",
              tone: "action",
            },
            { f: (x) => x, from: 0, to: 2, part: "right", tone: "action" },
          ],
        }),
        mark(sharp, 0, 0, { part: "point" }),
      ],
    },
    paths: {
      points: [
        "In two variables, $(x,y)\\to(a,b)$ must give one value along every path",
        "Along $y = mx$: $\\dfrac{xy}{x^2+y^2}\\to\\dfrac{m}{1+m^2}$, which changes with $m$",
        "Two paths with different answers prove that there is no limit. Equal answers prove nothing yet",
        "Partial derivatives look only along the axes, so they may exist even when $f$ is not continuous",
      ],
    },
    write: {
      steps: [
        "One formula: substitute. For $0/0$, factor and cancel first",
        "For continuity at $a$: find $f(a)$, the left limit and the right limit",
        "Continuous when all three are equal",
        "For differentiability, form $\\dfrac{f(a+h)-f(a)}{h}$ from both sides",
        "Differentiable when both limits agree",
        "Several variables: two paths with different answers mean no limit",
      ],
    },
  },
  scenes: [
    {
      id: "approach",
      title: "What a limit means",
      lines: [
        {
          say: "A limit asks what a function is heading towards, not what it is at that point. Slide x in from the left and from the right.",
          cue: "jump",
          formula: "\\lim_{x \\to a} f(x) = L",
        },
        {
          say: "In this picture the curve from the left comes to height one, with a hole there. From the right it starts at height three.",
          cue: "jump:left,right",
        },
        {
          say: "The left limit is one and the right limit is three. They differ, so the limit at x equals one does not exist.",
          text: "The left limit is $1$ and the right limit is $3$. They differ, so the limit at $x = 1$ does not exist.",
          cue: "jump:right",
          formula: "\\lim_{x\\to a^-} f(x) \\ne \\lim_{x\\to a^+} f(x)",
        },
      ],
    },
    {
      id: "continuous",
      title: "Continuity",
      lines: [
        {
          say: "For continuity, the function must also have a value at a, and that value must equal the height the curve approaches.",
          cue: "jump",
          formula: "\\lim_{x \\to a} f(x) = f(a)",
        },
        {
          say: "All three must agree: the left limit, the right limit, and the value at a.",
          cue: "jump:left,right",
          formula: "\\text{left limit} = \\text{right limit} = f(a)",
        },
        {
          say: "Here the limits are one and three, so no value at one can join the curve. This is a jump.",
          cue: "jump:left,right",
          formula: "1 \\ne 3",
        },
      ],
      stop: {
        question:
          "A function has $f(2) = 5$, and both its left and right limits at $x = 2$ are $5$. What is true at $x = 2$?",
        say: "A function has f of two equal to five, and both its left and right limits at x equals two are five. What is true at x equals two?",
        choices: [
          "It is continuous",
          "It has a removable gap",
          "It has a jump",
          "It is not defined",
        ],
        answer: 0,
        because:
          "The value and both one-sided limits agree, so the curve has no gap and no jump at 2.",
      },
    },
    {
      id: "sharp",
      title: "Differentiability",
      lines: [
        {
          say: "Differentiability is about slope. The derivative at a is the limit of the slope of a secant as h goes to zero.",
          cue: "sharp:left,right",
          formula: "f'(a) = \\lim_{h \\to 0} \\dfrac{f(a+h)-f(a)}{h}",
        },
        {
          say: "The graph of the absolute value of x has a corner at zero. It is continuous there, so the curve never jumps.",
          cue: "sharp:left,right",
          formula: "f(x) = |x|",
        },
        {
          say: "From the left the slope is minus one, and from the right it is plus one. The one-sided slopes differ, so there is no derivative at zero.",
          cue: "sharp:left,right,point",
        },
        {
          say: "Differentiability is stronger. If a function has a derivative at a point, it is continuous there.",
          cue: "sharp:point",
          formula: "\\text{differentiable} \\Rightarrow \\text{continuous}",
        },
      ],
      stop: {
        question:
          "Which function is continuous at $x = 0$ but not differentiable at $x = 0$?",
        say: "Which function is continuous at x equals zero but not differentiable at x equals zero?",
        choices: ["$|x|$", "$x^2$", "$\\sin x$", "$1/x$"],
        answer: 0,
        because:
          "$|x|$ has a corner at $0$, with slopes $-1$ and $1$. $1/x$ is not even defined at $0$, so it is not continuous there.",
      },
    },
    {
      id: "two",
      title: "Several variables",
      lines: [
        {
          say: "For two variables the point approaches along any path in the plane, and every path must give the same number.",
          cue: "paths:1",
          formula: "\\lim_{(x,y)\\to(a,b)} f(x,y) = L",
        },
        {
          say: "Test the axes or a straight line through the point. Two different answers prove that the limit does not exist.",
          cue: "paths:2",
          formula: "y = mx",
        },
        {
          say: "Partial derivatives look only along the axes. They may exist even when the whole function is not continuous, so test paths.",
          cue: "paths:4",
          formula: "\\lim_{(x,y)\\to(a,b)} f(x,y) = f(a,b)",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "For one formula, put the number in. If that gives zero over zero, factor and cancel, then put it in again.",
          cue: "write:1",
        },
        {
          say: "To test continuity at a point, find the left limit, the right limit and the value there.",
          cue: "write:2",
        },
        {
          say: "They must all agree. If the limit fails, look for a jump or test paths.",
          cue: "write:3",
        },
        {
          say: "For differentiability, take the difference quotient from each side and compare.",
          cue: "write:4",
        },
        {
          say: "A corner or a jump has no derivative. A smooth curve has one, and is automatically continuous.",
          cue: "write:5",
        },
        {
          say: "Finally, for several variables, test two paths first. Different answers mean there is no limit.",
          cue: "write:6",
        },
      ],
    },
  ],
  practice: (rand) => {
    const a = rand.of([2, 3, 4, 5]);
    const p = rand.of([1, 3, 5, 7]);
    const q = (5 + p) / 2;
    const m = rand.of([1, 2, 3, -1]);
    // One is not written in front of a letter.
    const slope = m === 1 ? "" : m === -1 ? "-" : String(m);
    const square = m * m === 1 ? "" : String(m * m);
    return [
      number(
        `Find $\\displaystyle\\lim_{x \\to ${a}} \\dfrac{x^2 - ${a * a}}{x - ${a}}$.`,
        2 * a,
        "",
        `Factor the top: $\\dfrac{(x - ${a})(x + ${a})}{x - ${a}} = x + ${a}$, which tends to $${2 * a}$ as $x \\to ${a}$.`,
      ),
      number(
        `The function is $f(x) = x^2 + ${p}$ for $x < 2$, and $f(x) = qx - 1$ for $x \\ge 2$. What must $q$ be for $f$ to be continuous at $x = 2$?`,
        q,
        "",
        `The left limit is $2^2 + ${p} = ${4 + p}$. The right limit is $2q - 1$. Setting them equal gives $2q = ${5 + p}$, so $q = ${tidy(q)}$.`,
      ),
      number(
        `For $f(x,y) = \\dfrac{xy}{x^2+y^2}$, approach $(0,0)$ along $y = ${slope}x$. What number does $f$ tend to? Give a decimal.`,
        m / (1 + m * m),
        "",
        `Put $y = ${slope}x$: $f = \\dfrac{${slope}x^2}{x^2 + ${square}x^2} = \\dfrac{${m}}{${1 + m * m}} = ${tidy(m / (1 + m * m), 3)}$.`,
      ),
      choice(
        rand,
        "Which of these is continuous at $x = 0$ but has no derivative there?",
        ["$x + |x|$", "$x\\,|x|$", "$\\sin x$", "$\\dfrac{|x|}{x}$"],
        "$x + |x|$ has slope $0$ on the left and $2$ on the right, so it has a corner. $x\\,|x|$ has slope $0$ from both sides, $\\sin x$ is smooth, and $\\dfrac{|x|}{x}$ is not even continuous at $0$.",
      ),
      choice(
        rand,
        "What is $\\displaystyle\\lim_{(x,y)\\to(0,0)} \\dfrac{xy}{x^2+y^2}$?",
        ["It does not exist", "$0$", "$\\dfrac{1}{2}$", "$1$"],
        "Along $y = 0$ the value is $0$, while along $y = x$ it is $1/2$. Since the paths disagree, there is no limit.",
      ),
      sort(
        rand,
        "Sort each function by how it behaves at the point given.",
        {
          Continuous: ["$|x|$ at $0$", "$x^2$ at $1$", "$\\sin x$ at $0$"],
          "Removable gap": ["$\\dfrac{x^2-1}{x-1}$ at $1$"],
          Jump: ["$\\dfrac{x}{|x|}$ at $0$"],
          Infinite: ["$\\dfrac{1}{x}$ at $0$"],
        },
        "$|x|$, $x^2$ and $\\sin x$ are continuous. $\\dfrac{x^2-1}{x-1}$ has a hole at $1$, $\\dfrac{x}{|x|}$ jumps from $-1$ to $1$ at $0$, and $\\dfrac{1}{x}$ blows up at $0$.",
      ),
      order(
        rand,
        "You test whether a piecewise function is differentiable at its join. Put the steps in order.",
        [
          "Check that the left and right limits both equal the value at the join",
          "Form the difference quotient on each side of the join",
          "Take the limit of each quotient as $h \\to 0$",
          "Compare the two one-sided derivatives and conclude",
        ],
        "If the limits do not match, the function is not even continuous, so there is no derivative to compare.",
      ),
    ];
  },
  written: [
    (rand) => {
      const c = rand.of([3, 4, 5]);
      return {
        ask: `Test the continuity and differentiability of $f(x) = \\begin{cases} x^2, & x \\le 1\\\\ ${c}x - ${c - 1}, & x > 1 \\end{cases}$ at $x = 1$.`,
        guide: [
          [
            1,
            "$f(1) = 1$, and both one-sided limits are $1$, so $f$ is continuous at $x = 1$",
          ],
          [
            1,
            "From the left: $\\lim_{h\\to 0^-} \\dfrac{(1+h)^2 - 1}{h} = \\lim_{h\\to 0^-} (2 + h) = 2$",
          ],
          [
            2,
            `From the right: $\\lim_{h\\to 0^+} \\dfrac{${c}(1+h) - ${c - 1} - 1}{h} = ${c}$`,
          ],
          [
            1,
            `The one-sided derivatives are $2$ and $${c}$, which differ, so $f$ is not differentiable at $x = 1$`,
          ],
        ],
      };
    },
  ],
  past: { test: [], final: [] },
};

export default lesson;
