import { box, dot, graph, line, placeIn, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  axes,
  fraction,
  odd,
  PI,
  pieces,
  tidy,
  waves,
  type Frame,
} from "./parts-fourier";

const bowls: Frame = {
  at: [40, 50, 590, 290],
  x: [-0.5 * PI, 3.5 * PI],
  y: [-0.5, 3],
};
const onBowls = placeIn(bowls);
const bowl = (x: number) => {
  const inside = x - 2 * PI * Math.floor(x / (2 * PI));
  return (PI - inside) ** 2 / 4;
};

const jump: Frame = {
  at: [40, 50, 590, 290],
  x: [-0.9 * PI, 1.1 * PI],
  y: [-0.6, 3.7],
};
const onJump = placeIn(jump);
/** The series of 0 up to zero, and then pi minus x. */
const jumpSum = (x: number) =>
  PI / 4 +
  waves(
    14,
    odd((n) => 2 / (PI * n * n)),
    (n) => 1 / n,
  )(x);

const ends: Frame = {
  at: [40, 50, 590, 280],
  x: [-1.3 * PI, 1.7 * PI],
  y: [-0.4, 4],
};
const onEnds = placeIn(ends);
/** Any function whose two ends are not equally high. */
const slope = (x: number) => 0.6 + 0.22 * (x + 1.9) ** 2 * 0.6;

/** How long the squares of the waves of a square wave are, out of 600. */
const share = (n: number) => (600 * 8) / (PI * n) ** 2;

const lesson: Lesson = {
  id: "fourier-sums",
  course: "Math 2127",
  title: "Sums of series and Parseval",
  topics: ["Fourier series"],
  asked:
    "In five of the nine finals from 2015 to 2024, and in the class tests of 2023 and 2026, for 6 or 7 marks. You find a series, and then deduce a sum such as that of all one over n squared from it.",
  recap: "write",
  stages: {
    bowls: {
      label:
        "A row of bowls. The function is pi squared over four at x equals zero, falls to zero at x equals pi, and rises again to two pi.",
      draw: [
        graph({ ...bowls, curves: [{ f: bowl, part: "f" }] }),
        dot(...onBowls(0, bowl(0)), { part: "zero", tone: "action" }),
        text(onBowls(0, 0)[0] + 24, onBowls(0, bowl(0))[1], "x = 0", {
          part: "zero",
          tone: "action",
          at: "start",
        }),
        dot(...onBowls(PI, 0), { part: "pi", tone: "action" }),
        text(onBowls(PI, 0)[0], onBowls(0, 0)[1] + 38, "x = π", {
          part: "pi",
          tone: "action",
        }),
        text(onBowls(2 * PI, 0)[0], onBowls(0, 0)[1] + 38, "2π"),
      ],
    },
    zero: {
      steps: [
        "$x = 0$: every cosine is 1",
        "${\\dfrac{\\pi^2}{4} = \\dfrac{\\pi^2}{12} + 1 + \\dfrac14 + \\dfrac19 + \\ldots}$",
        "The sum is ${\\dfrac{\\pi^2}{4} - \\dfrac{\\pi^2}{12} = \\dfrac{\\pi^2}{6}}$",
      ],
    },
    signs: {
      steps: [
        "$x = \\pi$: ${\\cos n\\pi = (-1)^n}$",
        "${0 = \\dfrac{\\pi^2}{12} - 1 + \\dfrac14 - \\dfrac19 + \\ldots}$",
        "So ${1 - \\dfrac14 + \\dfrac19 - \\ldots = \\dfrac{\\pi^2}{12}}$",
      ],
    },
    jump: {
      label:
        "A function that is zero on the left, jumps to pi at zero, and then falls in a straight line. The sum of its waves crosses the axis at half of the jump.",
      draw: [
        axes(jump),
        pieces(
          jump,
          [
            [-0.9 * PI, 0],
            [0, 0],
            [0, PI],
            [PI, 0],
            [1.1 * PI, 0],
          ],
          { part: "f", dashed: true },
        ),
        graph({
          ...jump,
          curves: [{ f: jumpSum, part: "sum", tone: "action" }],
        }),
        dot(...onJump(0, PI / 2), { part: "middle" }),
        text(onJump(0, 0)[0] - 26, onJump(0, PI / 2)[1], "π/2", {
          part: "middle",
          at: "end",
        }),
        text(onJump(0.5 * PI, 0)[0] + 50, onJump(0, 2.4)[1], "π − x", {
          part: "f",
        }),
      ],
    },
    middle: {
      steps: [
        "$x = 0$: all sines are 0, all cosines are 1",
        "Middle of the jump: ${\\dfrac{0 + \\pi}{2} = \\dfrac\\pi2}$",
        "${\\dfrac\\pi2 = \\dfrac\\pi4 + \\dfrac2\\pi\\left(1 + \\dfrac19 + \\dfrac1{25} + \\ldots\\right)}$",
        "So ${1 + \\dfrac19 + \\dfrac1{25} + \\ldots = \\dfrac{\\pi^2}{8}}$",
      ],
    },
    ends: {
      label:
        "A curve from minus pi to pi whose right end is higher than its left end. Its copy starts again at pi, so there is a jump at pi. A dot marks the middle.",
      draw: [
        axes(ends),
        graph({
          ...ends,
          curves: [
            { f: slope, from: -PI, to: PI, part: "f" },
            {
              f: (x) => slope(x + 2 * PI),
              to: -PI - 0.01,
              part: "copy",
              tone: "soft",
            },
            {
              f: (x) => slope(x - 2 * PI),
              from: PI + 0.01,
              part: "copy",
              tone: "soft",
            },
          ],
        }),
        line(...onEnds(PI, slope(-PI)), ...onEnds(PI, slope(PI)), {
          dashed: true,
          part: "copy",
        }),
        dot(...onEnds(PI, (slope(PI) + slope(-PI)) / 2), {
          part: "middle",
          tone: "action",
        }),
        text(
          onEnds(PI, 0)[0] + 24,
          onEnds(0, (slope(PI) + slope(-PI)) / 2)[1],
          "middle",
          { part: "middle", tone: "action", at: "start" },
        ),
        text(onEnds(-PI, 0)[0], onEnds(0, 0)[1] + 36, "−π"),
        text(onEnds(PI, 0)[0], onEnds(0, 0)[1] + 36, "π"),
      ],
    },
    power: {
      label:
        "Two bars of the same length. The upper one is the integral of f squared for a square wave. The lower one is cut into the squares of its waves: the first takes 81 percent, the third 9 percent, and the rest is small.",
      draw: [
        text(340, 62, "∫ f^2 dx / π", { part: "all" }),
        box(40, 90, 600, 70, [], { part: "all" }),
        text(200, 212, "b_1^2: 81%", { part: "first", tone: "action" }),
        box(40, 240, share(1), 70, [], { part: "first", tone: "action" }),
        box(40 + share(1), 240, share(3), 70, [], { part: "rest" }),
        box(40 + share(1) + share(3), 240, share(5), 70, [], { part: "rest" }),
        box(
          40 + share(1) + share(3) + share(5),
          240,
          600 - share(1) - share(3) - share(5),
          70,
          [],
          { part: "rest" },
        ),
        text(560, 350, "b_3^2, b_5^2, ...", { part: "rest" }),
      ],
    },
    parseval: {
      steps: [
        "Series times $f$, term by term, and integrate",
        "Left: ${\\dfrac1\\pi\\displaystyle\\int_0^{2\\pi}\\dfrac{(\\pi - x)^4}{16}\\,dx = \\dfrac{\\pi^4}{40}}$",
        "Right: ${\\dfrac{a_0^2}{2} = \\dfrac{\\pi^4}{72}}$ and ${a_n^2 = \\dfrac{1}{n^4}}$",
        "${\\sum\\dfrac{1}{n^4} = \\dfrac{\\pi^4}{40} - \\dfrac{\\pi^4}{72} = \\dfrac{\\pi^4}{90}}$",
      ],
    },
    pulse: {
      steps: [
        "0 up to $x = 0$, then 3: ${a_0 = 3}$, ${b_n = \\dfrac{6}{n\\pi}}$ for odd $n$",
        "${\\dfrac1\\pi\\displaystyle\\int f^2\\,dx = 9}$",
        "${9 = \\dfrac92 + \\dfrac{36}{\\pi^2}\\left(1 + \\dfrac19 + \\dfrac1{25} + \\ldots\\right)}$",
        "The sum is ${\\dfrac92 \\cdot \\dfrac{\\pi^2}{36} = \\dfrac{\\pi^2}{8}}$",
      ],
    },
    choose: {
      head: ["You want", "So use"],
      rows: [
        ["${1 + \\frac14 + \\frac19 + \\ldots}$", "$x = 0$"],
        ["${1 - \\frac14 + \\frac19 - \\ldots}$", "$x = \\pi$"],
        ["$a_n$ has $(-1)^n$", "0 and $\\pi$ change places"],
        ["$b_n$ has only $1/n$", "Parseval"],
        [
          "${1 + \\frac1{16} + \\frac1{81} + \\ldots}$",
          "Parseval, with $1/n^2$",
        ],
      ],
    },
    write: {
      steps: [
        "Find the series, with its first terms",
        "Choose $x$, and name it",
        "Jump at $x$? Take the middle, also at the ends",
        "Solve for the sum",
        "Only $1/n$ in it? Use Parseval",
      ],
    },
  },
  scenes: [
    {
      id: "bowls",
      title: "A sum hides in the series",
      lines: [
        {
          say: "This function repeats after two pi. Its Fourier series has only cosines, divided by n squared.",
          text: "This function repeats after $2\\pi$. Its Fourier series has only cosines, divided by $n^2$.",
          cue: "bowls:f",
          formula:
            "\\begin{gathered}\\tfrac14(\\pi - x)^2 =\\\\ \\tfrac{\\pi^2}{12} + \\cos x + \\tfrac{\\cos 2x}{4} + \\tfrac{\\cos 3x}{9} + \\ldots\\end{gathered}",
        },
        {
          say: "Both sides are equal for every x. So choose one that makes the right side simple.",
          text: "Both sides are equal for every $x$. So choose one that makes the right side simple.",
          cue: "bowls:f,zero,pi",
        },
        {
          say: "At x equals zero each cosine is one. Then the right side is a sum of plain fractions.",
          text: "At $x = 0$ each cosine is 1. Then the right side is a sum of plain fractions.",
          cue: "bowls:f,zero",
        },
        {
          say: "You know the left side. So you know the sum, without adding a single fraction.",
          cue: "zero:3",
        },
        {
          say: "At x equals pi, the cosines are minus one and one in turn. That gives the sum with changing signs.",
          text: "At $x = \\pi$, the cosines are $-1$ and 1 in turn. That gives the sum with changing signs.",
          cue: "signs:3",
        },
      ],
    },
    {
      id: "jump",
      title: "When there is a jump",
      lines: [
        {
          say: "This function jumps at zero. There the series does not give zero, and not pi. It gives the middle.",
          text: "This function jumps at 0. There the series does not give 0, and not $\\pi$. It gives the middle.",
          cue: "jump:f,sum,middle",
          formula:
            "\\begin{gathered}\\tfrac\\pi4 + \\tfrac2\\pi\\left(\\cos x + \\tfrac{\\cos 3x}{9} + \\ldots\\right)\\\\ + \\sin x + \\tfrac{\\sin 2x}{2} + \\ldots\\end{gathered}",
        },
        {
          say: "So put the middle on the left side. On the right all the sines vanish, and the odd fractions stay.",
          cue: "middle:4",
        },
        {
          say: "Be careful with the ends of the range. The function repeats, so an end can be a jump too.",
          cue: "ends:f,copy",
          formula: "",
        },
        {
          say: "Then take the middle of both ends.",
          cue: "ends:f,copy,middle",
          formula: "x = \\pi: \\quad \\dfrac{f(-\\pi) + f(\\pi)}{2}",
        },
      ],
      stop: {
        question:
          "$f(x) = x + 5$ for $-\\pi < x < \\pi$, and it repeats. What does its Fourier series give at $x = \\pi$?",
        say: "The function is x plus five, from minus pi to pi, and it repeats. What does its Fourier series give at x equals pi?",
        choices: ["$\\pi + 5$", "$5 - \\pi$", "0", "5"],
        answer: 3,
        because:
          "The left end has $-\\pi + 5$ and the right end $\\pi + 5$. The middle is 5.",
      },
    },
    {
      id: "parseval",
      title: "Parseval: add up squares",
      lines: [
        {
          say: "There is a second tool. Square the function and integrate it, and you get the squares of all its coefficients.",
          text: "There is a second tool. Square the function and integrate it, and you get the squares of all its coefficients.",
          cue: "power:all,first,rest",
          formula:
            "\\dfrac1\\pi\\int_{-\\pi}^{\\pi} f^2\\,dx = \\dfrac{a_0^2}{2} + \\sum (a_n^2 + b_n^2)",
        },
        {
          say: "This is Parseval's identity. To prove it, multiply the series by f, and integrate. Each term gives its own coefficient again.",
          text: "This is **Parseval's identity**. To prove it, multiply the series by $f$, and integrate. Each term gives its own coefficient again.",
          cue: "parseval:1",
          formula:
            "\\dfrac1\\pi\\int_{-\\pi}^{\\pi} f\\,a_n\\cos nx\\,dx = a_n \\cdot a_n",
        },
        {
          say: "Try it with the bowls. Their coefficients are one over n squared, so the squares are one over n to the fourth.",
          text: "Try it with the bowls. Their coefficients are $1/n^2$, so the squares are $1/n^4$.",
          cue: "parseval:3",
        },
        {
          say: "The mean value takes one part. The rest is the sum that you want.",
          cue: "parseval:4",
        },
        {
          say: "And look at a pulse. Its coefficients have only one over n. No x gives you a sum of squares, but Parseval does.",
          text: "And look at a pulse. Its coefficients have only $1/n$. No $x$ gives you a sum of squares, but Parseval does.",
          cue: "pulse:4",
          formula: "",
        },
      ],
      stop: {
        question:
          "A series has only sines, with $b_n = 4/n$. You need ${1 + \\frac14 + \\frac19 + \\ldots}$ What do you do?",
        say: "A series has only sines, and b n is four over n. You need the sum of all one over n squared. What do you do?",
        choices: [
          "Put in $x = 0$",
          "Put in $x = \\pi$",
          "Use Parseval's identity",
          "Differentiate the series",
        ],
        answer: 2,
        because:
          "At 0 and at $\\pi$ all sines are zero, so you would only find $0 = 0$. The squares are $16/n^2$, and that is the sum you want.",
      },
    },
    {
      id: "choose",
      title: "Which way?",
      lines: [
        {
          say: "Look at the sum that you have to show, and at the powers of n in your series.",
          text: "Look at the sum that you have to show, and at the powers of $n$ in your series.",
          cue: "choose:3",
        },
        {
          say: "The same power on both sides means that you choose an x. If the sum has twice the power, use Parseval.",
          text: "The same power on both sides means that you choose an $x$. If the sum has twice the power, use Parseval.",
          cue: "choose:5",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Most marks are for the series, so write it out before you use it.",
          cue: "write:1",
        },
        {
          say: "Then say which x you choose, and what f is there.",
          text: "Then say which $x$ you choose, and what $f$ is there.",
          cue: "write:2",
        },
        {
          say: "At a jump, write the middle, and write why.",
          cue: "write:3",
        },
        {
          say: "Solve for the sum. If your coefficients have only one over n, square them with Parseval.",
          text: "Solve for the sum. If your coefficients have only $1/n$, square them with Parseval.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const m = rand.of([1, 2, 5]);
    const k = rand.of([3, 6, 9]);
    const c = rand.of([4, 7, 9]);
    const slopeOf = rand.of([2, 3]);
    const [mean, first, second] = rand.of([
      [2, 3, 1],
      [1, 2, 4],
      [3, 2, 1],
    ]);
    const at = m + (k * PI * PI) / 6;
    const alternating = (k * PI * PI) / 12;
    return [
      number(
        `$f(x) = ${m} + ${k}\\left(\\cos x + \\dfrac{\\cos 2x}{4} + \\dfrac{\\cos 3x}{9} + \\ldots\\right)$ has no jump. Use $1 + \\frac14 + \\frac19 + \\ldots = \\frac{\\pi^2}{6}$. How big is $f(0)$? Give a decimal number.`,
        at,
        "",
        `At $x = 0$ every cosine is 1. So $f(0) = ${m} + ${k}\\cdot\\dfrac{\\pi^2}{6} = ${tidy(at, 2)}$.`,
      ),
      number(
        `How big is $${k}\\left(1 - \\dfrac14 + \\dfrac19 - \\dfrac1{16} + \\ldots\\right)$? Give a decimal number.`,
        alternating,
        "",
        `The sum with changing signs is $\\dfrac{\\pi^2}{12} = 0.822$. Times ${k} it is ${tidy(alternating, 2)}.`,
      ),
      number(
        `$f(x) = ${slopeOf}x + ${c}$ for $-2 < x < 2$, and it repeats after 4. What does its Fourier series give at $x = 2$?`,
        c,
        "",
        `The ends have $${c - 2 * slopeOf}$ and $${c + 2 * slopeOf}$. The series gives the middle, ${c}.`,
      ),
      number(
        `$f(x) = ${mean} + ${first}\\cos x + ${second === 1 ? "" : second}\\sin 2x$. Use Parseval: how big is $\\dfrac1\\pi\\displaystyle\\int_{-\\pi}^{\\pi} f^2\\,dx$?`,
        2 * mean * mean + first * first + second * second,
        "",
        `$a_0/2 = ${mean}$, so $a_0 = ${2 * mean}$ and $\\dfrac{a_0^2}{2} = ${2 * mean * mean}$. Together: $${2 * mean * mean} + ${first * first} + ${second * second} = ${2 * mean * mean + first * first + second * second}$.`,
      ),
      choice(
        rand,
        "$1 + \\frac14 + \\frac19 + \\frac1{16} + \\ldots = \\frac{\\pi^2}{6}$. Which part of it belongs to the odd numbers, $1 + \\frac19 + \\frac1{25} + \\ldots$?",
        [
          "$\\dfrac{\\pi^2}{8}$",
          "$\\dfrac{\\pi^2}{12}$",
          "$\\dfrac{\\pi^2}{24}$",
          "$\\dfrac{\\pi^2}{3}$",
        ],
        "The even ones are $\\frac14 + \\frac1{16} + \\ldots$, a quarter of the whole sum: $\\frac{\\pi^2}{24}$. The rest is $\\frac{\\pi^2}{6} - \\frac{\\pi^2}{24} = \\frac{\\pi^2}{8}$.",
      ),
      sort(
        rand,
        "Your series is known. How do you get the sum?",
        {
          "Choose an $x$": [
            "$a_n = 2/n^2$, and you want $\\sum 1/n^2$",
            "$a_n = (-1)^n/n^2$, and you want $\\sum 1/n^2$",
          ],
          "Use Parseval": [
            "$b_n = 3/n$, and you want $\\sum 1/n^2$",
            "$a_n = 1/n^2$, and you want $\\sum 1/n^4$",
          ],
        },
        "Parseval squares the coefficients, so it doubles the power of $n$. With the same power, a good $x$ is enough.",
      ),
      order(
        rand,
        "Prove Parseval's identity. What comes first?",
        [
          "Write $f$ as its Fourier series",
          "Multiply both sides by $f$",
          "Integrate over one period",
          "Put $\\pi a_n$ for $\\int f\\cos nx\\,dx$, and $\\pi b_n$ for the sines",
          "Divide by $\\pi$",
        ],
        "The integrals on the right side are the coefficients again. So each of them appears squared.",
      ),
    ];
  },
  written: [
    (rand) => {
      const c = rand.of([1, 2, 4]);
      const by = c === 1 ? "" : String(c);
      const twice = c === 1 ? "1 - (-1)^n" : `${c}[1 - (-1)^n]`;
      const frame: Frame = {
        at: [60, 70, 560, 250],
        x: [-PI, PI],
        y: [0, 1.35 * PI],
      };
      const on = placeIn(frame);
      return {
        ask: `Find the Fourier series of $f(x) = \\begin{cases} ${c === 1 ? "\\pi + x" : `${c}(\\pi + x)`}, & -\\pi < x < 0\\\\ ${by}\\pi, & 0 < x < \\pi\\end{cases}$. Deduce the sum $1 + \\dfrac{1}{3^2} + \\dfrac{1}{5^2} + \\ldots$ from it.`,
        guide: [
          [
            1,
            `$a_0 = \\dfrac1\\pi\\left(\\dfrac{${by}\\pi^2}{2} + ${by}\\pi^2\\right) = ${fraction(3 * c, 2, "\\pi")}$`,
          ],
          [
            2,
            `$a_n = \\dfrac{${twice}}{\\pi n^2}$: $\\dfrac{${2 * c}}{\\pi n^2}$ for odd $n$, 0 for even $n$. The part from 0 to $\\pi$ gives nothing`,
          ],
          [
            2,
            `$b_n = -\\dfrac{${c}}{n} + \\dfrac{${twice}}{n} = \\dfrac{${by}(-1)^{n+1}}{n}$`,
          ],
          [
            1,
            `$f = ${fraction(3 * c, 4, "\\pi")} + \\dfrac{${2 * c}}{\\pi}\\left(\\cos x + \\dfrac{\\cos 3x}{9} + \\ldots\\right) + ${by}\\left(\\sin x - \\dfrac{\\sin 2x}{2} + \\ldots\\right)$`,
          ],
          [
            1,
            `At $x = 0$ there is no jump, and $f = ${by}\\pi$. So $${by}\\pi = ${fraction(3 * c, 4, "\\pi")} + \\dfrac{${2 * c}}{\\pi}S$, and $S = \\dfrac{\\pi^2}{8}$`,
          ],
        ],
        figure: {
          label:
            "The function rises in a straight line from zero at minus pi to its top at zero, and stays there up to pi.",
          draw: [
            axes(frame),
            pieces(
              frame,
              [
                [-PI, 0],
                [0, PI],
                [PI, PI],
              ],
              { tone: "action" },
            ),
            text(on(-PI, 0)[0], 360, "−π"),
            text(on(PI, 0)[0], 360, "π"),
            text(on(0, PI)[0] + 24, on(0, PI)[1] - 32, `${by}π`, {
              at: "start",
            }),
          ],
        },
      };
    },
    (rand) => {
      const c = rand.of([2, 3, 5]);
      return {
        ask: `Expand $f(x) = ${c}x$, $-\\pi < x < \\pi$, in a Fourier series. Then use Parseval's identity to find $1 + \\dfrac{1}{2^2} + \\dfrac{1}{3^2} + \\ldots$`,
        guide: [
          [1, "$f$ is odd, so $a_0 = a_n = 0$"],
          [
            2,
            `$b_n = \\dfrac2\\pi\\displaystyle\\int_0^{\\pi} ${c}x\\sin nx\\,dx = \\dfrac{${2 * c}(-1)^{n+1}}{n}$`,
          ],
          [
            1,
            `$f = ${2 * c}\\left(\\sin x - \\dfrac{\\sin 2x}{2} + \\dfrac{\\sin 3x}{3} - \\ldots\\right)$`,
          ],
          [
            1,
            `Parseval: $\\dfrac1\\pi\\displaystyle\\int_{-\\pi}^{\\pi} ${c * c}x^2\\,dx = ${fraction(2 * c * c, 3, "\\pi^2")} = \\sum\\dfrac{${4 * c * c}}{n^2}$`,
          ],
          [1, "So $\\sum\\dfrac{1}{n^2} = \\dfrac{\\pi^2}{6}$"],
        ],
      };
    },
  ],
  past: {
    test: [
      "ff102f97-b829-438e-85a7-fc489364ee0f",
      "ba7f6e3d-8a42-4299-8e2d-c121740457af",
    ],
    final: [
      "bd908190-b12d-4d4a-8e04-bc571c13b5b7",
      "ff102f97-b829-438e-85a7-fc489364ee0f",
      "ba7f6e3d-8a42-4299-8e2d-c121740457af",
      "a8d21d04-69d6-4a4f-a735-3567befe2e14",
    ],
  },
};
export default lesson;
