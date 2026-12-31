import { graph, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { PI, tidy, type Frame } from "./parts-math-a";
import { hatch } from "./parts-math1127-b";

const quarter: Frame = {
  at: [70, 40, 520, 300],
  x: [0, 1.72],
  y: [0, 1.12],
  xMarks: [[PI / 2, "π/2"]],
  yMarks: [1],
};
const power = (n: number) => (x: number) => Math.sin(x) ** n;

/** (n-1)(n-3)... down to 2 or 1, and 1 when nothing is left. */
const steps = (n: number): number => (n < 2 ? 1 : n * steps(n - 2));
/** The integral of sin^m x cos^n x from 0 to a quarter turn. */
const wallis = (m: number, n: number) =>
  ((steps(m - 1) * steps(n - 1)) / steps(m + n)) *
  (m % 2 || n % 2 ? 1 : PI / 2);
const tanOf = (n: number): number =>
  n === 0 ? PI / 4 : n === 1 ? Math.LN2 / 2 : 1 / (n - 1) - tanOf(n - 2);

const lesson: Lesson = {
  id: "reduction-formulae",
  course: "Math 1127",
  title: "Reduction formulae for definite integrals",
  topics: ["Evaluation of definite integrals -reduction formulae."],
  asked:
    "The bank has no Math 1127 question yet. This is standard first-year depth: derive a reduction formula and use it for one value, for 5 to 7 marks.",
  recap: "write",
  stages: {
    powers: {
      label:
        "Sine and its sixth power from zero to pi over two. Both rise from zero to one. The sixth power rises later, and the area below it is smaller.",
      draw: [
        graph({
          ...quarter,
          curves: [
            { f: power(1), to: PI / 2, part: "one" },
            { f: power(6), to: PI / 2, part: "six", tone: "action" },
          ],
        }),
        hatch(quarter, power(6), 0.3, PI / 2, {
          part: "six",
          gap: 14,
        }),
        text(168, 184, "sin x", { part: "one", at: "end" }),
        text(560, 270, "sin^6 x", { part: "six", tone: "action", at: "start" }),
      ],
    },
    derive: {
      steps: [
        "Split: $I_n = \\displaystyle\\int_0^{\\pi/2}\\sin^{n-1}x\\cdot\\sin x\\,dx$",
        "By parts: $\\left[-\\cos x\\sin^{n-1}x\\right]_0^{\\pi/2}$ $+\\,(n-1)\\displaystyle\\int\\sin^{n-2}x\\cos^2x\\,dx$",
        "The bracket is 0. Put ${\\cos^2x = 1 - \\sin^2x}$",
        "${I_n = (n-1)I_{n-2} - (n-1)I_n}$",
        "${nI_n = (n-1)I_{n-2}}$",
      ],
    },
    ladder: {
      steps: [
        "${I_6 = \\dfrac56\\,I_4}$",
        "${I_4 = \\dfrac34\\,I_2}$",
        "${I_2 = \\dfrac12\\,I_0}$, and ${I_0 = \\displaystyle\\int_0^{\\pi/2}dx = \\dfrac{\\pi}{2}}$",
        "${I_6 = \\dfrac56\\cdot\\dfrac34\\cdot\\dfrac12\\cdot\\dfrac{\\pi}{2} = \\dfrac{5\\pi}{32}}$",
      ],
    },
    ends: {
      head: ["$n$", "The ladder ends at", "Example"],
      rows: [
        [
          "even",
          "$I_0 = \\dfrac{\\pi}{2}$",
          "$I_4 =$ ${\\dfrac34\\cdot\\dfrac12\\cdot\\dfrac{\\pi}{2}}$",
        ],
        ["odd", "$I_1 = 1$", "$I_5 =$ ${\\dfrac45\\cdot\\dfrac23\\cdot 1}$"],
      ],
    },
    product: {
      steps: [
        "$\\displaystyle\\int_0^{\\pi/2}\\sin^4x\\cos^2x\\,dx$",
        "On top: $(4-1)(4-3)\\cdot(2-1) = 3\\cdot 1\\cdot 1$",
        "Below: $4 + 2 = 6$, then $6\\cdot 4\\cdot 2$",
        "Both powers even: times $\\dfrac{\\pi}{2}$",
        "$\\dfrac{3}{48}\\cdot\\dfrac{\\pi}{2} = \\dfrac{\\pi}{32}$",
      ],
    },
    others: {
      head: ["Integral", "Reduction"],
      rows: [
        [
          "${\\displaystyle\\int_0^{\\pi/4}\\tan^nx\\,dx}$",
          "$I_n =$ ${\\dfrac{1}{n-1} - I_{n-2}}$",
        ],
        [
          "${\\displaystyle\\int_0^{\\infty}x^ne^{-x}dx}$",
          "${I_n = n\\,I_{n-1}}$, so $n!$",
        ],
        [
          "${\\displaystyle\\int_0^1x^m\\sqrt{1-x^2}\\,dx}$",
          "put ${x = \\sin\\theta}$ first",
        ],
      ],
    },
    write: {
      steps: [
        "Name it $I_n$, split one factor off, integrate by parts",
        "${I_n = \\frac{n-1}{n}I_{n-2}}$, for $\\sin^nx$ and $\\cos^nx$ from 0 to $\\pi/2$",
        "Even $n$ ends with $\\pi/2$, odd $n$ with 1",
        "$\\sin^mx\\cos^nx$: on top ${(m-1)(m-3)\\cdots}$ times ${(n-1)(n-3)\\cdots}$, below ${(m+n)(m+n-2)\\cdots}$",
        "Both even: also times $\\pi/2$",
      ],
    },
  },
  scenes: [
    {
      id: "powers",
      title: "A high power",
      lines: [
        {
          say: "How would you integrate the sixth power of sine? Directly it is long work.",
          cue: "powers:six",
          formula: "I_6 = \\int_0^{\\pi/2}\\sin^6x\\,dx",
        },
        {
          say: "Compare it with sine itself. The higher the power, the smaller the area.",
          text: "Compare it with sine itself. The higher the power, the smaller the area.",
          cue: "powers:one,six",
        },
        {
          say: "A reduction formula tells how one area follows from a lower one. So you go down like on a ladder, until it is easy.",
          text: "A **reduction formula** tells how one area follows from a lower one. So you go down like on a ladder, until it is easy.",
          cue: "powers:one,six",
          formula: "I_n = \\dfrac{n-1}{n}\\,I_{n-2}",
        },
      ],
    },
    {
      id: "derive",
      title: "Where it comes from",
      lines: [
        {
          say: "Split one sine off, because you can integrate it alone.",
          cue: "derive:1",
          formula: "",
        },
        {
          say: "Now integrate by parts. The bracket is zero at both ends.",
          cue: "derive:2",
        },
        {
          say: "Write cosine squared as one minus sine squared. Then the integral you look for comes back on the right side.",
          text: "Write $\\cos^2x = 1 - \\sin^2x$. Then the integral you look for comes back on the right side.",
          cue: "derive:4",
        },
        {
          say: "Bring it to the left, and divide by n. Done.",
          text: "Bring it to the left, and divide by $n$. Done.",
          cue: "derive:5",
          formula: "I_n = \\dfrac{n-1}{n}\\,I_{n-2}",
        },
      ],
      stop: {
        question: "Why does the integral $I_n$ appear on the right side again?",
        say: "Why does the integral I n appear on the right side again?",
        choices: [
          "Because $\\cos x\\sin^{n-1}x$ is zero at both ends",
          "Because $\\cos^2x$ was replaced by $1 - \\sin^2x$",
          "Because $n$ is even",
          "Because the limits are 0 and $\\frac{\\pi}{2}$",
        ],
        answer: 1,
        because:
          "$\\sin^{n-2}x\\,(1-\\sin^2x) = \\sin^{n-2}x - \\sin^nx$. The second part is $I_n$ itself.",
      },
    },
    {
      id: "ladder",
      title: "Go down the ladder",
      lines: [
        {
          say: "Now our sixth power. Go down by two each time: six, four, two, zero.",
          cue: "ladder:2",
          formula: "",
        },
        {
          say: "At zero, only the width is left: pi over two.",
          text: "At $I_0$, only the width is left: $\\pi/2$.",
          cue: "ladder:3",
        },
        {
          say: "Multiply all of it.",
          cue: "ladder:4",
          formula: "I_6 = \\dfrac{5\\pi}{32} = 0.491",
        },
        {
          say: "An odd power ends at the first power, and that area is one. So there is no pi in the answer.",
          text: "An odd power ends at $I_1$, and that area is 1. So there is no $\\pi$ in the answer.",
          cue: "ends:2",
          formula: "I_5 = \\dfrac{8}{15}",
        },
      ],
    },
    {
      id: "product",
      title: "Sine times cosine",
      lines: [
        {
          say: "For a product of powers, the same steps give one long fraction.",
          cue: "product:1",
          formula: "",
        },
        {
          say: "On top, go down by two from each power minus one. Below, go down by two from the sum.",
          cue: "product:3",
        },
        {
          say: "Only when both powers are even, multiply by pi over two.",
          text: "Only when both powers are even, multiply by $\\pi/2$.",
          cue: "product:5",
        },
        {
          say: "Other integrals have their own ladder. For the tangent, each step also has the term one over n minus one.",
          text: "Other integrals have their own ladder. For $\\tan^nx$, each step also has a term $\\frac{1}{n-1}$.",
          cue: "others:3",
        },
      ],
      stop: {
        question:
          "What is $\\displaystyle\\int_0^{\\pi/2}\\sin^3x\\cos^2x\\,dx$?",
        say: "What is the integral of sine cubed times cosine squared, from zero to pi over two?",
        choices: [
          "$\\dfrac{2}{15}\\cdot\\dfrac{\\pi}{2}$",
          "$\\dfrac{1}{15}$",
          "$\\dfrac{2}{15}$",
          "$\\dfrac{3}{15}$",
        ],
        answer: 2,
        because:
          "On top $2\\cdot 1$, below $5\\cdot 3\\cdot 1$. One power is odd, so there is no $\\pi/2$.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Give the integral a name with n. Split one factor off, and integrate by parts.",
          text: "Give the integral a name with $n$. Split one factor off, and integrate by parts.",
          cue: "write:1",
          formula: "",
        },
        {
          say: "Then the formula, and the ladder down to zero or one.",
          text: "Then the formula, and the ladder down to $I_0$ or $I_1$.",
          cue: "write:3",
        },
        {
          say: "Check before you write pi: are all powers even?",
          text: "Check before you write $\\pi$: are all powers even?",
          cue: "write:5",
        },
        {
          say: "If the limits are zero and one, with a root, put x equal to sine theta first.",
          text: "If the limits are 0 and 1, with $\\sqrt{1-x^2}$, put $x = \\sin\\theta$ first.",
          cue: "others:3",
        },
      ],
    },
  ],
  practice: (rand) => {
    const n = rand.of([4, 5, 7, 8]);
    const [p, q, frac] = rand.of([
      [4, 3, "\\dfrac{(3\\cdot 1)(2)}{7\\cdot 5\\cdot 3\\cdot 1}"],
      [2, 2, "\\dfrac{(1)(1)}{4\\cdot 2}\\cdot\\dfrac{\\pi}{2}"],
      [3, 3, "\\dfrac{(2)(2)}{6\\cdot 4\\cdot 2}"],
      [
        6,
        2,
        "\\dfrac{(5\\cdot 3\\cdot 1)(1)}{8\\cdot 6\\cdot 4\\cdot 2}\\cdot\\dfrac{\\pi}{2}",
      ],
    ] as const);
    const k = rand.of([8, 10, 5]);
    const t = rand.of([2, 3, 4]);
    const m = rand.of([2, 3, 4]);
    const e = rand.of([3, 4, 5]);
    const down = [];
    for (let i = n; i > 1; i -= 2) down.push(`\\dfrac{${i - 1}}{${i}}`);
    return [
      number(
        `What is $\\displaystyle\\int_0^{\\pi/2}\\sin^{${n}}x\\,dx$? Three decimals.`,
        wallis(n, 0),
        "",
        `$${down.join("\\cdot")}\\cdot ${n % 2 ? "1" : "\\dfrac{\\pi}{2}"} = ${tidy(wallis(n, 0), 3)}$. The power is ${n % 2 ? "odd, so it ends with 1" : "even, so it ends with $\\pi/2$"}.`,
        1,
      ),
      number(
        `What is $\\displaystyle\\int_0^{\\pi/2}\\sin^${p}x\\cos^${q}x\\,dx$? Three decimals.`,
        wallis(p, q),
        "",
        `$${frac} = ${tidy(wallis(p, q), 3)}$.`,
      ),
      number(
        `$I_n = \\displaystyle\\int_0^{\\pi/2}\\cos^nx\\,dx$. What is $\\dfrac{I_{${k}}}{I_{${k - 2}}}$?`,
        (k - 1) / k,
        "",
        `$I_n = \\dfrac{n-1}{n}I_{n-2}$ holds for the cosine too. So the ratio is $\\dfrac{${k - 1}}{${k}} = ${tidy((k - 1) / k, 3)}$.`,
      ),
      number(
        `Use $I_n = \\dfrac{1}{n-1} - I_{n-2}$ for $I_n = \\displaystyle\\int_0^{\\pi/4}\\tan^nx\\,dx$. What is $I_${t}$? Three decimals.`,
        tanOf(t),
        "",
        t === 2
          ? `$I_0 = \\pi/4$, so $I_2 = 1 - \\dfrac{\\pi}{4} = ${tidy(tanOf(2), 3)}$.`
          : t === 3
            ? `$I_1 = \\ln\\sqrt2 = 0.347$, so $I_3 = \\dfrac12 - 0.347 = ${tidy(tanOf(3), 3)}$.`
            : `$I_2 = 1 - \\dfrac{\\pi}{4} = 0.215$, so $I_4 = \\dfrac13 - 0.215 = ${tidy(tanOf(4), 3)}$.`,
      ),
      number(
        `Put $x = \\sin\\theta$. What is $\\displaystyle\\int_0^1 x^${m}\\sqrt{1-x^2}\\,dx$? Three decimals.`,
        wallis(m, 2),
        "",
        `$dx = \\cos\\theta\\,d\\theta$, so it is $\\displaystyle\\int_0^{\\pi/2}\\sin^${m}\\theta\\cos^2\\theta\\,d\\theta = ${tidy(wallis(m, 2), 3)}$. ${m % 2 ? `$${m}$ is odd, so there is no $\\pi$.` : "Both powers are even, so there is a factor $\\pi/2$."}`,
      ),
      choice(
        rand,
        `What is $\\displaystyle\\int_0^{\\infty}x^${e}e^{-x}\\,dx$?`,
        [
          `$${steps(e) * steps(e - 1)}$`,
          `$${steps(e - 1) * steps(e - 2)}$`,
          `$${e * e}$`,
          `$${steps(e + 1) * steps(e)}$`,
        ],
        `$I_n = nI_{n-1}$ and $I_0 = 1$. So $I_${e} = ${e}! = ${steps(e) * steps(e - 1)}$.`,
      ),
      sort(
        rand,
        "From 0 to $\\pi/2$: does the answer have a $\\pi$ in it?",
        {
          "With $\\pi$": ["$\\sin^8x$", "$\\sin^2x\\cos^4x$", "$\\cos^2x$"],
          "Without $\\pi$": ["$\\sin^7x$", "$\\sin^2x\\cos^3x$"],
        },
        "Only when all powers are even does the ladder end at $I_0 = \\pi/2$.",
      ),
      order(
        rand,
        "Derive the reduction formula for $\\sin^nx$ from 0 to $\\pi/2$. What comes first?",
        [
          "Write $\\sin^nx = \\sin^{n-1}x\\cdot\\sin x$",
          "Integrate by parts; the bracket is zero",
          "Replace $\\cos^2x$ by $1 - \\sin^2x$",
          "Bring the $I_n$ on the right to the left side",
          "Divide by $n$",
        ],
        "$\\cos^2x$ only appears after the integration by parts, and $I_n$ comes back only after it is replaced.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [n, chain, value] = rand.of([
        [
          6,
          "\\dfrac56\\cdot\\dfrac34\\cdot\\dfrac12\\cdot\\dfrac{\\pi}{2}",
          "\\dfrac{5\\pi}{32}",
        ],
        [
          7,
          "\\dfrac67\\cdot\\dfrac45\\cdot\\dfrac23\\cdot 1",
          "\\dfrac{16}{35}",
        ],
        [
          8,
          "\\dfrac78\\cdot\\dfrac56\\cdot\\dfrac34\\cdot\\dfrac12\\cdot\\dfrac{\\pi}{2}",
          "\\dfrac{35\\pi}{256}",
        ],
      ] as const);
      return {
        ask: `$I_n = \\displaystyle\\int_0^{\\pi/2}\\cos^nx\\,dx$. Show that $I_n = \\dfrac{n-1}{n}I_{n-2}$ for $n \\ge 2$, and find $I_${n}$.`,
        guide: [
          [
            1,
            "$I_n = \\displaystyle\\int_0^{\\pi/2}\\cos^{n-1}x\\cdot\\cos x\\,dx$",
          ],
          [
            1,
            "$= \\left[\\sin x\\cos^{n-1}x\\right]_0^{\\pi/2} + (n-1)\\displaystyle\\int_0^{\\pi/2}\\cos^{n-2}x\\sin^2x\\,dx$",
          ],
          [1, "The bracket is 0, and $\\sin^2x = 1 - \\cos^2x$"],
          [
            1,
            "$I_n = (n-1)I_{n-2} - (n-1)I_n$, so $I_n = \\dfrac{n-1}{n}I_{n-2}$",
          ],
          [2, `$I_${n} = ${chain} = ${value}$`],
        ],
      };
    },
    (rand) => {
      const [n, line, value] = rand.of([
        [
          4,
          "I_4 = \\dfrac13 - I_2 = \\dfrac13 - 1 + \\dfrac{\\pi}{4}",
          "\\dfrac{\\pi}{4} - \\dfrac23",
        ],
        [
          5,
          "I_5 = \\dfrac14 - I_3 = \\dfrac14 - \\dfrac12 + \\dfrac12\\ln2",
          "\\dfrac12\\ln2 - \\dfrac14",
        ],
        [
          6,
          "I_6 = \\dfrac15 - I_4 = \\dfrac15 - \\dfrac13 + 1 - \\dfrac{\\pi}{4}",
          "\\dfrac{13}{15} - \\dfrac{\\pi}{4}",
        ],
      ] as const);
      return {
        ask: `$I_n = \\displaystyle\\int_0^{\\pi/4}\\tan^nx\\,dx$. Show that $I_n + I_{n-2} = \\dfrac{1}{n-1}$, and find $I_${n}$.`,
        guide: [
          [
            1,
            "$I_n + I_{n-2} = \\displaystyle\\int_0^{\\pi/4}\\tan^{n-2}x\\,(\\tan^2x + 1)\\,dx$",
          ],
          [1, "$= \\displaystyle\\int_0^{\\pi/4}\\tan^{n-2}x\\sec^2x\\,dx$"],
          [
            1,
            "Put $u = \\tan x$: $\\displaystyle\\int_0^1 u^{n-2}\\,du = \\dfrac{1}{n-1}$",
          ],
          [
            1,
            n === 5
              ? "Lowest one: $I_1 = \\displaystyle\\int_0^{\\pi/4}\\tan x\\,dx = \\dfrac12\\ln2$"
              : "Lowest one: $I_0 = \\dfrac{\\pi}{4}$",
          ],
          [1, `$${line} = ${value}$`],
        ],
      };
    },
  ],
  past: { test: [], final: [] },
};

export default lesson;
