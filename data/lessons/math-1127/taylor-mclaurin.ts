import { graph } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { type Frame, mark, PI, tidy } from "./parts-math-a";

const about: Frame = {
  at: [70, 40, 540, 300],
  x: [0, 2.2],
  y: [0, 9.5],
  xMarks: [1, 2],
};

const cos: Frame = {
  at: [70, 40, 540, 300],
  x: [-PI, PI],
  y: [-1.6, 1.6],
};

const lesson: Lesson = {
  id: "taylor-mclaurin",
  course: "Math 1127",
  title: "Taylor's theorem and Maclaurin series",
  topics: [
    "Taylor's theorem in finite and infinite forms",
    "McLaren’s series in finite and infinite forms",
  ],
  asked:
    "The bank holds no Math 1127 questions, so this is pitched to the syllabus: a 4 to 7 mark expansion up to a given power, or the general term of a standard series.",
  recap: "write",
  stages: {
    about: {
      label:
        "The curve e to the x near x equals one, with its tangent line and its quadratic Taylor polynomial drawn at a equals one.",
      draw: [
        graph({
          ...about,
          curves: [
            { f: Math.exp, from: 0, to: 2.2, part: "curve" },
            {
              f: (x) => Math.E * x,
              from: 0,
              to: 2.2,
              part: "one",
              tone: "action",
              only: true,
            },
            {
              f: (x) => Math.E * (1 + (x - 1) + (x - 1) ** 2 / 2),
              from: 0,
              to: 2.2,
              part: "two",
              tone: "action",
              only: true,
            },
          ],
        }),
        mark(about, 1, Math.E, { part: "curve" }),
      ],
    },
    cos: {
      label:
        "The cosine curve from minus pi to pi, with its Maclaurin polynomials of degree two and degree four.",
      draw: [
        graph({
          ...cos,
          curves: [
            { f: Math.cos, part: "exact" },
            {
              f: (x) => 1 - (x * x) / 2,
              part: "two",
              tone: "action",
              only: true,
            },
            {
              f: (x) => 1 - (x * x) / 2 + x ** 4 / 24,
              part: "four",
              tone: "action",
              only: true,
            },
          ],
        }),
      ],
    },
    known: {
      steps: [
        "$e^x = 1 + x + \\dfrac{x^2}{2!} + \\dfrac{x^3}{3!} + \\cdots$",
        "$\\sin x = x - \\dfrac{x^3}{3!} + \\dfrac{x^5}{5!} - \\cdots$",
        "$\\cos x = 1 - \\dfrac{x^2}{2!} + \\dfrac{x^4}{4!} - \\cdots$",
        "$\\ln(1+x) = x - \\dfrac{x^2}{2} + \\dfrac{x^3}{3} - \\cdots$, for $-1 < x \\le 1$",
        "$(1+x)^m = 1 + mx + \\dfrac{m(m-1)}{2!}x^2 + \\cdots$, for $|x| < 1$",
      ],
    },
    write: {
      steps: [
        "Differentiate $f$ again and again: $f'$, $f''$, and so on",
        "Evaluate each derivative at $a$",
        "Divide the $n$-th derivative by $n!$ and multiply by $(x-a)^n$",
        "For Maclaurin put $a = 0$; use symmetry and known series",
        "Finite form ends with $R_n$; infinite form needs $R_n \\to 0$, then write the general term and $\\cdots$",
      ],
    },
  },
  scenes: [
    {
      id: "about",
      title: "Taylor expansion about a point",
      lines: [
        {
          say: "A Taylor polynomial copies a function near one point a. It matches the height, the slope, and as many further derivatives as you choose.",
          cue: "about:curve",
          formula:
            "f(x) = f(a) + (x-a)f'(a) + \\dfrac{(x-a)^2}{2!}f''(a) + \\cdots",
        },
        {
          say: "The tangent line matches the value and the slope. You can see it touches the curve at a.",
          cue: "about:curve,one",
          formula: "f(a) + (x-a)f'(a)",
        },
        {
          say: "The quadratic term also matches the second derivative. Its coefficient carries a two factorial underneath, because differentiating x squared twice gives two.",
          cue: "about:curve,two",
          formula: "\\dfrac{(x-a)^2}{2!}f''(a)",
        },
        {
          say: "In general the coefficient of x minus a to the n is the nth derivative at a divided by n factorial.",
          cue: "about:curve,two",
          formula: "\\dfrac{f^{(n)}(a)}{n!}",
        },
        {
          say: "If the sum goes on forever it is the Taylor series. If you stop after some term, you must add a remainder.",
          cue: "about:curve",
          formula: "\\text{finite: } P_{n-1}(x) + R_n(x)",
        },
      ],
      stop: {
        question:
          "In the Taylor expansion of $f$ about $a$, what is the coefficient of $(x-a)^3$?",
        say: "In the Taylor expansion of f about a, what is the coefficient of x minus a cubed?",
        choices: [
          "$\\dfrac{f'''(a)}{3!}$",
          "$f'''(a)$",
          "$\\dfrac{f''(a)}{3!}$",
          "$3f'''(a)$",
        ],
        answer: 0,
        because:
          "The general coefficient of $(x-a)^n$ is $f^{(n)}(a)/n!$. For $n = 3$ this is $f'''(a)/3!$.",
      },
    },
    {
      id: "mac",
      title: "Maclaurin series at zero",
      lines: [
        {
          say: "Put a equal to zero and you have the Maclaurin series. It is the Taylor series about zero, in powers of x.",
          cue: "cos:exact",
          formula: "f(x) = f(0) + x f'(0) + \\dfrac{x^2}{2!}f''(0) + \\cdots",
        },
        {
          say: "Here is cosine, with its polynomial of degree two. The two stay close only near zero.",
          cue: "cos:exact,two",
          formula:
            "\\cos x = 1 - \\dfrac{x^2}{2!} + \\dfrac{x^4}{4!} - \\cdots",
        },
        {
          say: "Add the x to the fourth over four factorial term, and the match stretches much further along the axis.",
          cue: "cos:exact,four",
        },
        {
          say: "The series is infinite when it goes on forever. In finite form you stop at some term and add a remainder.",
          cue: "cos:exact,four",
          formula: "f(x) = P_{n-1}(x) + R_n(x)",
        },
      ],
      stop: {
        question:
          "The Maclaurin series of $\\sin x$ begins $x - \\dfrac{x^3}{3!}$. What is the next term?",
        say: "The Maclaurin series of sine x begins x minus x cubed over three factorial. What is the next term?",
        choices: [
          "$\\dfrac{x^5}{5!}$",
          "$-\\dfrac{x^5}{5!}$",
          "$\\dfrac{x^4}{4!}$",
          "$-\\dfrac{x^4}{4!}$",
        ],
        answer: 0,
        because:
          "Sine has only odd powers, and the signs alternate $+, -, +$. So the next term is $+x^5/5!$.",
      },
    },
    {
      id: "known",
      title: "A short list to know",
      lines: [
        {
          say: "Learn a short list of series. Many questions only need one of these, or a small change in it.",
          cue: "known:1",
        },
        {
          say: "In the exponential series every power appears. Sine has only odd powers, and cosine has only even powers.",
          cue: "known:3",
        },
        {
          say: "For the logarithm the denominators are plain powers, not factorials. The series works only between minus one and one.",
          cue: "known:4",
        },
        {
          say: "The binomial series has a coefficient for every power. Put a small number in place of x for a quick approximation.",
          cue: "known:5",
        },
      ],
      stop: {
        question: "What is the Maclaurin series of $e^{-x}$?",
        say: "What is the Maclaurin series of e to the power minus x?",
        choices: [
          "$1 - x + \\dfrac{x^2}{2!} - \\dfrac{x^3}{3!} + \\cdots$",
          "$1 + x + \\dfrac{x^2}{2!} + \\dfrac{x^3}{3!} + \\cdots$",
          "$1 - x - \\dfrac{x^2}{2!} - \\dfrac{x^3}{3!} + \\cdots$",
          "$1 - x + \\dfrac{x^2}{2} - \\dfrac{x^3}{3} + \\cdots$",
        ],
        answer: 0,
        because:
          "Replace $x$ by $-x$ in the series for $e^x$. Odd powers change sign, even powers stay positive.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "For an expansion about a, find the derivatives in order and evaluate each one at a.",
          cue: "write:2",
          formula: "",
        },
        {
          say: "Then divide each by the matching factorial and multiply by the power of x minus a.",
          cue: "write:3",
        },
        {
          say: "For Maclaurin, a is zero. Odd functions keep only odd powers, even functions only even powers.",
          cue: "write:4",
        },
        {
          say: "A known series with a substitution is faster and safer than many derivatives.",
          cue: "write:4",
        },
        {
          say: "In finite form write the next term as a remainder. In infinite form write the general term and three dots.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const a = rand.of([2, 3, 4, 5]);
    const k = rand.of([2, 3, 4]);
    const c = rand.of([2, 3, 4, 5]);
    const x = rand.of([0.1, 0.2, 0.3]);
    const estimate = 1 + x + (x * x) / 2;
    return [
      number(
        `In the Maclaurin series of $e^{${a}x}$, what is the coefficient of $x^2$?`,
        (a * a) / 2,
        "",
        `The coefficient is $\\dfrac{${a}^2}{2!} = ${tidy((a * a) / 2)}$. In general it is $\\dfrac{a^n}{n!}$.`,
      ),
      number(
        `In the Maclaurin series of $\\sin(${k}x)$, what is the coefficient of $x^3$? Give a decimal.`,
        -(k ** 3) / 6,
        "",
        `The $x^3$ coefficient is $-\\dfrac{${k}^3}{3!} = ${tidy(-(k ** 3) / 6, 3)}$.`,
      ),
      number(
        `In the Taylor series of $x^3$ about $x = ${c}$, what is the coefficient of $(x - ${c})^2$?`,
        3 * c,
        "",
        `$f''(x) = 6x$, so $f''(${c}) = ${6 * c}$. The coefficient is $\\dfrac{f''(${c})}{2!} = \\dfrac{${6 * c}}{2} = ${3 * c}$.`,
      ),
      number(
        `Use $1 + x + \\dfrac{x^2}{2}$ to estimate $e^{${x}}$. Give the estimate.`,
        estimate,
        "",
        `Put $x = ${x}$: $1 + ${x} + \\dfrac{${tidy(x * x, 2)}}{2} = ${tidy(estimate, 4)}$.`,
        // Stopping after the second term has to be wrong.
        0.1,
      ),
      choice(
        rand,
        "Which is the Maclaurin series of $\\ln(1+x)$?",
        [
          "$x - \\dfrac{x^2}{2} + \\dfrac{x^3}{3} - \\cdots$",
          "$x + \\dfrac{x^2}{2} + \\dfrac{x^3}{3} + \\cdots$",
          "$x - \\dfrac{x^2}{2!} + \\dfrac{x^3}{3!} - \\cdots$",
          "$x - x^2 + x^3 - \\cdots$",
        ],
        "The signs alternate and the denominators are plain powers, so the series is $x - x^2/2 + x^3/3 - \\cdots$.",
      ),
      sort(
        rand,
        "Sort each Maclaurin series by which powers of $x$ appear.",
        {
          "Odd powers only": ["$\\sin x$"],
          "Even powers only": ["$\\cos x$"],
          "All powers": ["$e^x$", "$\\ln(1+x)$", "$\\sqrt{1+x}$"],
        },
        "$\\sin x$ has only odd powers and $\\cos x$ only even ones. $e^x$, $\\ln(1+x)$ and $\\sqrt{1+x}$ have powers of both kinds.",
      ),
      order(
        rand,
        "You find the Maclaurin series of $\\ln(1+x)$ up to $x^3$. Put the steps in order.",
        [
          "Differentiate $f(x) = \\ln(1+x)$ repeatedly",
          "Evaluate $f(0), f'(0), f''(0), f'''(0)$",
          "Put the values into $f(0) + x f'(0) + \\dfrac{x^2}{2!}f''(0) + \\dfrac{x^3}{3!}f'''(0)$",
          "Simplify the coefficients to get $x - \\dfrac{x^2}{2} + \\dfrac{x^3}{3}$",
        ],
        "The coefficients come from the derivatives at zero, and only then can you put them in and simplify.",
      ),
    ];
  },
  written: [
    (rand) => {
      const a = rand.of([2, 3]);
      return {
        ask: `Expand $e^{${a}x}$ in powers of $x$ up to the term $x^3$ using Maclaurin's theorem, and write the general term.`,
        guide: [
          [
            1,
            `$f(x) = e^{${a}x}$, so $f^{(n)}(x) = ${a}^n e^{${a}x}$ and $f^{(n)}(0) = ${a}^n$`,
          ],
          [
            1,
            `The coefficients are $1, ${a}, \\dfrac{${a * a}}{2!}, \\dfrac{${a ** 3}}{3!}$`,
          ],
          [
            2,
            `$e^{${a}x} = 1 + ${a}x + \\dfrac{${a * a}}{2!}x^2 + \\dfrac{${a ** 3}}{3!}x^3 + \\cdots$`,
          ],
          [1, `The general term is $\\dfrac{${a}^n}{n!}x^n$`],
        ],
      };
    },
  ],
  past: { test: [], final: [] },
};

export default lesson;
