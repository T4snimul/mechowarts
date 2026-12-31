import { arrow, graph, line, placeIn, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { type Frame, join, mark, tidy } from "./parts-math-a";

const near: Frame = {
  at: [60, 40, 540, 300],
  x: [0, 2.1],
  y: [0, 8],
};
const three = (x: number) => 1 + x + (x * x) / 2;
const X = 1.8;
const [gapX, gapTop] = placeIn(near)(X, Math.exp(X));
const [, gapLow] = placeIn(near)(X, three(X));
/** Where the third derivative of e^x closes the gap at X exactly. */
const C = Math.log(((Math.exp(X) - three(X)) * 6) / X ** 3);
const factorial = (n: number): number => (n < 2 ? 1 : n * factorial(n - 1));

const lesson: Lesson = {
  id: "remainders",
  course: "Math 1127",
  title: "Lagrange and Cauchy forms of the remainder",
  topics: ["Cauchy's and Lagrange’s forms of remainder"],
  asked:
    "The bank has no Math 1127 question yet. The syllabus names both forms, so this goes as deep as a part of 5 to 7 marks: state them, prove them, and use one.",
  recap: "write",
  stages: {
    gap: {
      label:
        "The curve e to the x, and the polynomial of its first three terms below it. At x the upright gap between them is the remainder.",
      draw: [
        graph({
          ...near,
          xMarks: [[X, "x"]],
          curves: [
            { f: Math.exp, part: "curve" },
            { f: three, part: "poly", dashed: true, to: X },
          ],
        }),
        line(gapX, gapTop, gapX, gapLow, { part: "gap", tone: "action" }),
        mark(near, X, Math.exp(X), { part: "gap", tone: "action" }),
        mark(near, X, three(X), { part: "gap", tone: "action" }),
        text(gapX + 22, (gapTop + gapLow) / 2 + 4, "R_3", {
          part: "gap",
          tone: "action",
          at: "start",
        }),
        text(420, 96, "e^x", { part: "curve", at: "end" }),
        text(400, 300, "first 3 terms", { part: "poly", at: "start" }),
      ],
    },
    between: {
      label:
        "A derivative of e to the x, from zero to x. At one place in between, theta x, it has just the height that closes the gap.",
      draw: [
        graph({
          ...near,
          xMarks: [
            [C, "θx"],
            [X, "x"],
          ],
          curves: [{ f: Math.exp, part: "curve", to: X }],
        }),
        join(
          near,
          [
            [C, 0],
            [C, Math.exp(C)],
          ],
          { part: "point", tone: "action" },
        ),
        mark(near, C, Math.exp(C), { part: "point", tone: "action" }),
        text(210, 200, "f^{(n)}(θx)", { part: "point", tone: "action" }),
        text(420, 110, "f^{(n)}(t)", { part: "curve", at: "end" }),
        arrow(60, 402, placeIn(near)(X, 0)[0], 402, {
          part: "range",
          tone: "action",
          only: true,
        }),
      ],
    },
    proof: {
      steps: [
        "With $b = a + h$: $\\phi(t) = f(b) - T(t) - A(b-t)^p$. $T(t)$ is the first $n$ Taylor terms of $f(b)$, taken about $t$",
        "$\\phi(b) = 0$. Choose $A$ so that $\\phi(a) = 0$. Then $R_n = Ah^p$",
        "$\\phi'(t) = -\\dfrac{(b-t)^{n-1}}{(n-1)!}f^{(n)}(t)$ $+\\, pA(b-t)^{p-1}$",
        "Rolle: ${\\phi'(a+\\theta h) = 0}$. There ${b - t = h(1-\\theta)}$",
        "$R_n = \\dfrac{h^n(1-\\theta)^{n-p}}{p\\,(n-1)!}f^{(n)}(a+\\theta h)$",
      ],
    },
    compare: {
      head: ["", "Lagrange", "Cauchy"],
      rows: [
        ["Take", "$p = n$", "$p = 1$"],
        ["Below", "$n!$", "$(n-1)!$"],
        ["Extra factor", "none", "$(1-\\theta)^{n-1}$"],
        ["Best for", "$e^x$, $\\sin x$, $\\cos x$", "$\\ln(1+x)$, $(1+x)^m$"],
      ],
    },
    bound: {
      steps: [
        "Error of $e = 1 + 1 + \\dfrac{1}{2!} + \\cdots$, $n$ terms",
        "Lagrange with $x = 1$: $R_n = \\dfrac{e^\\theta}{n!}$",
        "$\\theta < 1$, so ${e^\\theta < e < 3}$ and ${R_n < \\dfrac{3}{n!}}$",
        "$n = 6$: $\\dfrac{3}{720} = 0.0042$, too big",
        "$n = 7$: $\\dfrac{3}{5040} = 0.0006$, good",
      ],
    },
    write: {
      steps: [
        "$f(a+h) = f(a) + hf'(a) + \\cdots$ $+ \\dfrac{h^{n-1}}{(n-1)!}f^{(n-1)}(a) + R_n$",
        "Lagrange: $R_n = \\dfrac{h^n}{n!}f^{(n)}(a+\\theta h)$",
        "Cauchy: $R_n = \\dfrac{h^n(1-\\theta)^{n-1}}{(n-1)!}f^{(n)}(a+\\theta h)$",
        "Always: $0 < \\theta < 1$",
        "Infinite series only if $R_n \\to 0$ as $n \\to \\infty$",
      ],
    },
  },
  scenes: [
    {
      id: "gap",
      title: "The gap",
      lines: [
        {
          say: "Here is e to the x. Below it is the polynomial made of its first three terms.",
          text: "Here is $e^x$. Below it is the polynomial made of its first three terms.",
          cue: "gap:curve,poly",
          formula: "e^x \\approx 1 + x + \\dfrac{x^2}{2!}",
        },
        {
          say: "Near zero they agree. Further out, a gap opens. This gap is the remainder.",
          text: "Near zero they agree. Further out, a gap opens. This gap is the **remainder**.",
          cue: "gap:gap",
          formula: "f(x) = \\text{first } n \\text{ terms} + R_n",
        },
        {
          say: "We can't write the gap as one more plain term. But we can say how big it is, and that is what the two forms do.",
          cue: "gap:gap,poly",
        },
      ],
    },
    {
      id: "lagrange",
      title: "Lagrange's form",
      lines: [
        {
          say: "Lagrange's form looks like the next term of the series, with one change.",
          cue: "between:curve",
          formula: "R_n = \\dfrac{x^n}{n!}\\,f^{(n)}(\\theta x)",
        },
        {
          say: "The derivative is not taken at zero, but at some point between zero and x.",
          text: "The derivative is not taken at $0$, but at some point between $0$ and $x$.",
          cue: "between:point",
        },
        {
          say: "We call that point theta x. Theta is a fraction between zero and one, and it is different for each x and n.",
          text: "We call that point $\\theta x$. $\\theta$ is a fraction between 0 and 1, and it is different for each $x$ and $n$.",
          cue: "between:point,range",
          formula: "0 < \\theta < 1",
        },
        {
          say: "With n equal to one, this is just the mean value theorem.",
          text: "With $n = 1$, this is just the mean value theorem.",
          cue: "between:point,curve",
          formula: "f(x) = f(0) + x f'(\\theta x)",
        },
      ],
      stop: {
        question:
          "You stop the Maclaurin series after the term with $x^3$. Which derivative stands in Lagrange's remainder?",
        say: "You stop the Maclaurin series after the term with x cubed. Which derivative stands in Lagrange's remainder?",
        choices: [
          "The third, at $0$",
          "The third, at $\\theta x$",
          "The fourth, at $\\theta x$",
          "The fourth, at $0$",
        ],
        answer: 2,
        because:
          "The remainder takes the place of the next term, here the one with $x^4$. Its derivative is taken at $\\theta x$, somewhere between $0$ and $x$.",
      },
    },
    {
      id: "proof",
      title: "One proof for both",
      lines: [
        {
          say: "Both forms come from one proof with Rolle's theorem. We build a function phi that is zero at both ends.",
          text: "Both forms come from one proof with Rolle's theorem. We build a function $\\phi$ that is zero at both ends.",
          cue: "proof:2",
          formula: "",
        },
        {
          say: "When we differentiate, the terms cancel in pairs. Only two are left.",
          cue: "proof:3",
        },
        {
          say: "Rolle says the slope of phi is zero somewhere in between. That gives A, and so the remainder.",
          text: "Rolle says the slope of $\\phi$ is zero somewhere in between. That gives $A$, and so the remainder.",
          cue: "proof:5",
        },
        {
          say: "The power p was free to choose. Take p equal to n for Lagrange, and p equal to one for Cauchy.",
          text: "The power $p$ was free to choose. Take $p = n$ for Lagrange, and $p = 1$ for Cauchy.",
          cue: "compare:3",
        },
      ],
    },
    {
      id: "use",
      title: "Use it",
      lines: [
        {
          say: "Now a use. How many terms give the number e with an error below one thousandth?",
          text: "Now a use. How many terms give the number $e$ with an error below $0.001$?",
          cue: "bound:1",
        },
        {
          say: "We don't know theta. But e to the theta is less than three, and that is enough.",
          text: "We don't know $\\theta$. But $e^\\theta$ is less than 3, and that is enough.",
          cue: "bound:3",
        },
        {
          say: "Six terms are not enough. Seven terms are.",
          cue: "bound:5",
        },
        {
          say: "For the logarithm with negative x, Lagrange's form proves too little. Then use Cauchy's.",
          text: "For $\\ln(1+x)$ with negative $x$, Lagrange's form proves too little. Then use Cauchy's.",
          cue: "compare:4",
        },
      ],
      stop: {
        question:
          "In Lagrange's remainder of $\\sin x$, what is the largest size that $f^{(n)}(\\theta x)$ can have?",
        say: "In Lagrange's remainder of sine x, what is the largest size that the derivative can have?",
        choices: ["$n!$", "$1$", "$x$", "$e^x$"],
        answer: 1,
        because:
          "Every derivative of $\\sin x$ is a sine or a cosine, up to a sign, so its size is at most 1. That gives $|R_n| \\le |x|^n/n!$.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "First write the finite series up to the power n minus one, plus the remainder.",
          text: "First write the finite series up to the power $n - 1$, plus the remainder.",
          cue: "write:1",
        },
        {
          say: "Lagrange has n factorial below, like the next term.",
          text: "Lagrange has $n!$ below, like the next term.",
          cue: "write:2",
        },
        {
          say: "Cauchy has n minus one factorial, and the extra factor with one minus theta.",
          text: "Cauchy has $(n-1)!$, and the extra factor with $1 - \\theta$.",
          cue: "write:3",
        },
        {
          say: "Say that theta lies between zero and one. Many forget it and lose a mark.",
          text: "Say that $\\theta$ lies between 0 and 1. Many forget it and lose a mark.",
          cue: "write:4",
        },
        {
          say: "The infinite series is allowed only when the remainder goes to zero.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const k = rand.of([2, 3, 4]);
    const [x, n] = rand.of([
      [2, 6],
      [2, 7],
      [1.5, 5],
      [1, 4],
    ]);
    const [limit, need] = rand.of([
      [0.01, 6],
      [0.001, 7],
      [0.0001, 8],
    ]);
    const a = rand.of([2, 3, 5]);
    const size = x ** n / factorial(n);
    return [
      choice(
        rand,
        "Which one is Cauchy's form of the remainder after $n$ terms?",
        [
          "$\\dfrac{h^n(1-\\theta)^{n-1}}{(n-1)!}f^{(n)}(a+\\theta h)$",
          "$\\dfrac{h^n}{n!}f^{(n)}(a+\\theta h)$",
          "$\\dfrac{h^n(1-\\theta)^{n-1}}{n!}f^{(n)}(a+\\theta h)$",
          "$\\dfrac{h^{n-1}(1-\\theta)^{n}}{(n-1)!}f^{(n-1)}(a+\\theta h)$",
        ],
        "Cauchy is the case $p = 1$: below stands $(n-1)!$, and the factor is $(1-\\theta)^{n-1}$. The one with only $n!$ below is Lagrange's.",
      ),
      number(
        `$f(x) = x^${k + 1}$. Find $\\theta$ so that $f(x) = \\dfrac{x^${k}}{${k}!}f^{(${k})}(\\theta x)$ for $x \\ne 0$. Two decimals.`,
        1 / (k + 1),
        "",
        `$f^{(${k})}(x) = ${factorial(k + 1)}\\,x$, so the right side is $\\dfrac{x^${k}}{${factorial(k)}} \\cdot ${factorial(k + 1)}\\,\\theta x = ${k + 1}\\theta x^${k + 1}$. So $\\theta = 1/${k + 1} = ${tidy(1 / (k + 1))}$.`,
      ),
      number(
        `$\\sin x$ is replaced by its Maclaurin terms below $x^${n}$. Lagrange's form of $R_${n}$ gives an upper limit for the error at $x = ${x}$. What is it? Three decimals.`,
        size,
        "",
        `Every derivative of $\\sin x$ has a size of at most 1. So $|R_${n}| \\le \\dfrac{${x}^${n}}{${n}!} = \\dfrac{${tidy(x ** n, 3)}}{${factorial(n)}} = ${tidy(size, 3)}$.`,
        3,
      ),
      number(
        `For $e = 1 + 1 + \\dfrac{1}{2!} + \\cdots$ use $R_n < \\dfrac{3}{n!}$. What is the smallest number of terms $n$ that makes this limit less than $${tidy(limit, 4)}$?`,
        need,
        "terms",
        `$3/${need - 1}! = ${tidy(3 / factorial(need - 1), 5)}$ is still too big. $3/${need}! = ${tidy(3 / factorial(need), 6)}$ is small enough.`,
      ),
      choice(
        rand,
        `What is Lagrange's remainder $R_n$ of $e^{${a}x}$ in the Maclaurin series?`,
        [
          `$\\dfrac{${a}^n x^n}{n!}e^{${a}\\theta x}$`,
          `$\\dfrac{x^n}{n!}e^{${a}\\theta x}$`,
          `$\\dfrac{${a}^n x^n}{n!}$`,
          `$\\dfrac{${a}^n x^n}{(n-1)!}e^{${a}\\theta x}$`,
        ],
        `The $n$-th derivative is $${a}^n e^{${a}x}$. Take it at $\\theta x$, not at 0, and multiply by $x^n/n!$.`,
      ),
      sort(
        rand,
        "Which form of the remainder does each belong to?",
        {
          Lagrange: ["$n!$ below", "Choice $p = n$"],
          Cauchy: ["$(n-1)!$ below", "Factor $(1-\\theta)^{n-1}$"],
          Both: ["$0 < \\theta < 1$", "$f^{(n)}(a + \\theta h)$"],
        },
        "Both use the $n$-th derivative at a point in between. They differ in the factorial and in the factor with $1 - \\theta$.",
      ),
      order(
        rand,
        "Prove the form of the remainder. What comes first?",
        [
          "Build $\\phi(t)$ with a constant $A$, chosen so that $\\phi(a) = \\phi(b) = 0$",
          "Differentiate $\\phi$; all but two terms cancel",
          "By Rolle's theorem, put these two terms equal to zero at $a + \\theta h$",
          "Solve for $A$ and put it in $R_n = Ah^p$",
        ],
        "Rolle's theorem needs equal values at both ends, so $\\phi$ is built for that. The derivative is needed before you can put it to zero, and only then can you solve for $A$.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "State Taylor's theorem in finite form with Lagrange's remainder after $n$ terms, and prove it.",
      guide: [
        [
          1,
          "If $f, f', \\dots, f^{(n-1)}$ are continuous on $[a, a+h]$ and $f^{(n)}$ exists inside, then $f(a+h) = f(a) + hf'(a) + \\cdots + \\dfrac{h^{n-1}}{(n-1)!}f^{(n-1)}(a) + \\dfrac{h^n}{n!}f^{(n)}(a+\\theta h)$",
        ],
        [1, "where $0 < \\theta < 1$"],
        [
          2,
          "With $b = a + h$: $\\phi(t) = f(b) - f(t) - (b-t)f'(t) - \\cdots - \\dfrac{(b-t)^{n-1}}{(n-1)!}f^{(n-1)}(t) - A(b-t)^n$, where $A$ is chosen so that $\\phi(a) = 0$. Also $\\phi(b) = 0$",
        ],
        [
          1,
          "$\\phi'(t) = -\\dfrac{(b-t)^{n-1}}{(n-1)!}f^{(n)}(t) + nA(b-t)^{n-1}$",
        ],
        [
          1,
          "By Rolle's theorem $\\phi'(a+\\theta h) = 0$, so $A = \\dfrac{f^{(n)}(a+\\theta h)}{n!}$",
        ],
        [1, "$\\phi(a) = 0$ with this $A$ is the theorem"],
      ],
    }),
    (rand) => {
      const a = rand.of([2, 3, 4]);
      return {
        ask: `Write the remainder after $n$ terms of the Maclaurin series of $f(x) = e^{${a}x}$ in (i) Lagrange's and (ii) Cauchy's form. Then show that $R_n \\to 0$ for every $x$.`,
        guide: [
          [1, `$f^{(n)}(x) = ${a}^n e^{${a}x}$`],
          [
            1,
            `(i) $R_n = \\dfrac{(${a}x)^n}{n!}e^{${a}\\theta x}$, $0 < \\theta < 1$`,
          ],
          [
            1,
            `(ii) $R_n = \\dfrac{(${a}x)^n(1-\\theta)^{n-1}}{(n-1)!}e^{${a}\\theta x}$, $0 < \\theta < 1$`,
          ],
          [
            2,
            `In (i), $e^{${a}\\theta x} \\le e^{${a}|x|}$, which does not depend on $n$, and $\\dfrac{|${a}x|^n}{n!} \\to 0$. So $R_n \\to 0$`,
          ],
        ],
      };
    },
  ],
  past: { test: [], final: [] },
};

export default lesson;
