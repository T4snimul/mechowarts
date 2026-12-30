import { arrow, dot, graph, placeIn, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  area,
  axes,
  fraction,
  odd,
  PI,
  pieces,
  tidy,
  waves,
  type Frame,
} from "./parts-fourier";

const again: Frame = {
  at: [30, 70, 610, 280],
  x: [-0.5 * PI, 4.6 * PI],
  y: [-1.7, 1.7],
};
const wave = (x: number) => Math.sin(x) + 0.4 * Math.sin(2 * x);
/** Where this wave is highest. */
const top = 1.0921;
const [leftTop, high] = placeIn(again)(top, wave(top));
const [rightTop] = placeIn(again)(top + 2 * PI, 0);

const ramps: Frame = {
  at: [40, 50, 590, 290],
  x: [-PI, 3 * PI],
  y: [-0.9, 3.9],
};
const onRamps = placeIn(ramps);
/** The series of 0 up to zero, and then pi minus x. */
const sum = (count: number) => (x: number) =>
  PI / 4 +
  waves(
    count,
    odd((n) => 2 / (PI * n * n)),
    (n) => 1 / n,
  )(x);

const product: Frame = {
  at: [20, 110, 280, 210],
  x: [0, 2 * PI],
  y: [-1.1, 1.1],
};
const square: Frame = { ...product, at: [370, 110, 280, 210] };
const different = (x: number) => Math.sin(x) * Math.sin(2 * x);
const same = (x: number) => Math.sin(2 * x) ** 2;

const lesson: Lesson = {
  id: "fourier-coefficients",
  course: "Math 2127",
  title: "Periodic functions and Fourier coefficients",
  topics: ["Periodic functions", "Fourier series"],
  chapter: "Fourier Transform",
  asked:
    "Every final from 2015 to 2024 has a Fourier series in it. You derive the three formulas for 6 marks, expand a function in two pieces for 5, or say what a series is and why it is useful for 2 or 3.",
  recap: "write",
  stages: {
    again: {
      label:
        "A wave that repeats. Two of its tops are marked. The step from one to the next is the period T.",
      draw: [
        graph({
          ...again,
          curves: [
            { f: wave, part: "all" },
            {
              f: wave,
              from: top,
              to: top + 2 * PI,
              part: "one",
              tone: "action",
            },
          ],
        }),
        dot(leftTop, high, { part: "one" }),
        dot(rightTop, high, { part: "one" }),
        arrow(leftTop + 40, high, leftTop + 12, high, { part: "one" }),
        arrow(leftTop + 40, high, rightTop - 12, high, { part: "one" }),
        text((leftTop + rightTop) / 2, high - 32, "T", { part: "one" }),
      ],
    },
    build: {
      label:
        "A function with a jump in every period: zero, then a jump to pi, then a straight line down to zero. Sums of one, three and twelve waves come closer and closer to it.",
      draw: [
        axes(ramps),
        pieces(
          ramps,
          [
            [-PI, 0],
            [0, 0],
            [0, PI],
            [PI, 0],
            [2 * PI, 0],
            [2 * PI, PI],
            [3 * PI, 0],
          ],
          { part: "f", dashed: true },
        ),
        graph({
          ...ramps,
          curves: [
            { f: sum(1), part: "one", only: true, tone: "action" },
            { f: sum(3), part: "three", only: true, tone: "action" },
            {
              f: sum(12),
              to: PI,
              part: "many",
              only: true,
              tone: "action",
            },
            {
              f: sum(12),
              from: PI,
              part: "many",
              only: true,
              tone: "action",
            },
          ],
        }),
        dot(...onRamps(0, PI / 2), { part: "middle", only: true }),
        text(onRamps(0, 0)[0] - 40, onRamps(0, PI / 2)[1], "π/2", {
          part: "middle",
          only: true,
        }),
        text(onRamps(PI, 0)[0], onRamps(0, 0)[1] + 40, "π"),
        text(onRamps(2 * PI, 0)[0], onRamps(0, 0)[1] + 40, "2π"),
        text(onRamps(PI, 0)[0] + 10, 60, "f(x)", { part: "f" }),
        text(340, 400, "mean + 1 wave", { part: "one", only: true }),
        text(340, 400, "mean + 3 waves", { part: "three", only: true }),
        text(340, 400, "mean + 12 waves", { part: "many", only: true }),
      ],
    },
    cancel: {
      label:
        "Left, sine x times sine two x over one period. The areas above and below are the same. Right, sine two x times itself. All of its area is above the axis.",
      draw: [
        graph({ ...product, curves: [{ f: different, part: "zero" }] }),
        area(product, different, [0, 2 * PI, 36], {
          part: "zero",
          tone: "action",
        }),
        text(160, 50, "sin x · sin 2x", { part: "zero" }),
        text(160, 380, "area 0", { part: "zero", tone: "action" }),
        graph({ ...square, curves: [{ f: same, part: "same" }] }),
        area(square, same, [0, 2 * PI, 36], { part: "same", tone: "action" }),
        text(510, 50, "sin 2x · sin 2x", { part: "same" }),
        text(510, 380, "area π", { part: "same", tone: "action" }),
      ],
    },
    derive: {
      steps: [
        "${f = \\tfrac{a_0}{2} + \\sum (a_n\\cos nx + b_n\\sin nx)}$",
        "Integrate: ${\\displaystyle\\int f\\,dx = \\dfrac{a_0}{2} \\cdot 2\\pi}$",
        "Times $\\cos nx$: ${\\displaystyle\\int f\\cos nx\\,dx = a_n\\pi}$",
        "Times $\\sin nx$: ${\\displaystyle\\int f\\sin nx\\,dx = b_n\\pi}$",
      ],
    },
    numbers: {
      steps: [
        "${a_0 = \\dfrac1\\pi\\displaystyle\\int_0^{\\pi} (\\pi - x)\\,dx = \\dfrac\\pi2}$",
        "${a_n = \\tfrac1\\pi\\left[(\\pi - x)\\tfrac{\\sin nx}{n} - \\tfrac{\\cos nx}{n^2}\\right]_0^{\\pi}}$",
        "${= \\dfrac{1 - (-1)^n}{\\pi n^2}}$. Odd $n$: ${\\dfrac{2}{\\pi n^2}}$, even $n$: 0",
        "${b_n = \\tfrac1\\pi\\left[-(\\pi - x)\\tfrac{\\cos nx}{n} - \\tfrac{\\sin nx}{n^2}\\right]_0^{\\pi}}$",
        "${= \\dfrac1\\pi \\cdot \\dfrac{\\pi}{n} = \\dfrac1n}$",
      ],
    },
    rules: {
      points: [
        "$f$ has a value in $-l < x < l$, and repeats: $f(x + 2l) = f(x)$",
        "$f$ and $f'$ are piecewise continuous: smooth, but for a few finite jumps",
      ],
    },
    uses: {
      points: [
        "Vibration: its waves show which part of a machine is worn",
        "Circuits and motors: find the answer to each wave, and add them",
        "Filters: take out the waves that are only noise",
        "It works for jumps, where a Taylor series fails",
      ],
    },
    write: {
      steps: [
        "Write the series with $a_0/2$, and the three integrals",
        "Split them where $f$ changes",
        "By parts, then ${\\cos n\\pi = (-1)^n}$ and ${\\sin n\\pi = 0}$",
        "Odd and even $n$ apart, if you need it",
        "Write three terms of each kind",
      ],
    },
  },
  scenes: [
    {
      id: "again",
      title: "Something that repeats",
      lines: [
        {
          say: "A function is periodic when it repeats itself. Go one step T along the axis, and everything looks the same again.",
          text: "A function is **periodic** when it repeats itself. Go one step $T$ along the axis, and everything looks the same again.",
          cue: "again:all,one",
          formula: "f(x + T) = f(x)",
        },
        {
          say: "The smallest such step is the period. It is two pi for sine x, and only pi for tangent x.",
          text: "The smallest such step is the period. It is $2\\pi$ for $\\sin x$, and only $\\pi$ for $\\tan x$.",
          cue: "again:one",
        },
        {
          say: "Sine n x is n times as fast. But after two pi it is back too, so all these waves fit into the same period.",
          text: "$\\sin nx$ is $n$ times as fast. But after $2\\pi$ it is back too, so all these waves fit into the same period.",
          cue: "again:all",
          formula: "\\sin nx: \\quad T = \\dfrac{2\\pi}{n}",
        },
      ],
    },
    {
      id: "build",
      title: "Add up waves",
      lines: [
        {
          say: "This function jumps once in every period. Still, you can build it from smooth waves.",
          cue: "build:f",
        },
        {
          say: "Start with its mean height, and add one cosine and one sine of the same period. That is a rough copy.",
          cue: "build:f,one",
        },
        {
          say: "Add waves that are two and three times as fast, and it comes closer.",
          cue: "build:f,three",
        },
        {
          say: "With all of them you have the Fourier series. The numbers a n and b n say how much of each wave you need.",
          text: "With all of them you have the **Fourier series**. The numbers $a_n$ and $b_n$ say how much of each wave you need.",
          cue: "build:f,many",
          formula:
            "\\dfrac{a_0}{2} + \\textstyle\\sum (a_n\\cos nx + b_n\\sin nx)",
        },
      ],
    },
    {
      id: "derive",
      title: "Where the formulas come from",
      lines: [
        {
          say: "How do you find these numbers? Multiply two different waves, and integrate over a period. The areas cancel, and you get zero.",
          cue: "cancel:zero",
          formula: "\\int_{-\\pi}^{\\pi} \\sin mx\\,\\sin nx\\,dx = 0",
        },
        {
          say: "Multiply a wave by itself, and nothing can cancel. The integral is pi.",
          text: "Multiply a wave by itself, and nothing can cancel. The integral is $\\pi$.",
          cue: "cancel:same",
          formula: "\\int_{-\\pi}^{\\pi} \\sin^2 nx\\,dx = \\pi",
        },
        {
          say: "Now integrate the whole series from minus pi to pi. Every wave gives zero, so only the first number is left.",
          text: "Now integrate the whole series from $-\\pi$ to $\\pi$. Every wave gives zero, so only the first number is left.",
          cue: "derive:2",
          formula: "a_0 = \\dfrac1\\pi\\int_{-\\pi}^{\\pi} f(x)\\,dx",
        },
        {
          say: "Next, multiply the series by cosine n x first, and then integrate. All other waves vanish, and a n is left.",
          text: "Next, multiply the series by $\\cos nx$ first, and then integrate. All other waves vanish, and $a_n$ is left.",
          cue: "derive:3",
          formula: "a_n = \\dfrac1\\pi\\int_{-\\pi}^{\\pi} f(x)\\cos nx\\,dx",
        },
        {
          say: "With sine n x you get b n in the same way.",
          text: "With $\\sin nx$ you get $b_n$ in the same way.",
          cue: "derive:4",
          formula: "b_n = \\dfrac1\\pi\\int_{-\\pi}^{\\pi} f(x)\\sin nx\\,dx",
        },
      ],
      stop: {
        question:
          "You multiply the whole series by $\\sin 4x$, and integrate from $-\\pi$ to $\\pi$. What is left on the right side?",
        say: "You multiply the whole series by sine four x, and integrate from minus pi to pi. What is left on the right side?",
        choices: ["$b_4$", "$\\pi b_4$", "$\\pi(a_4 + b_4)$", "Zero"],
        answer: 1,
        because:
          "Only $\\sin 4x$ meets itself, and $\\int \\sin^2 4x\\,dx = \\pi$. The cosine with the same $n$ vanishes too: $\\int \\cos 4x\\sin 4x\\,dx = 0$.",
      },
    },
    {
      id: "example",
      title: "One function, step by step",
      lines: [
        {
          say: "Take the function from before. It is zero first, so each integral starts at zero, and not at minus pi.",
          text: "Take the function from before. It is zero first, so each integral starts at 0, and not at $-\\pi$.",
          cue: "build:f",
          formula:
            "f = \\begin{cases} 0, & -\\pi < x < 0\\\\ \\pi - x, & 0 < x < \\pi\\end{cases}",
        },
        {
          say: "First a nought. It is twice the mean height, and that is why the series starts with its half.",
          text: "First $a_0$. It is twice the mean height, and that is why the series starts with its half.",
          cue: "numbers:1",
        },
        {
          say: "Then a n, by parts. Sine n pi is zero, and cosine n pi is plus or minus one. So only odd waves stay.",
          text: "Then $a_n$, by parts. $\\sin n\\pi$ is zero, and $\\cos n\\pi$ is plus or minus 1. So only odd waves stay.",
          cue: "numbers:3",
        },
        {
          say: "Then b n in the same way. Here every n gives something.",
          text: "Then $b_n$ in the same way. Here every $n$ gives something.",
          cue: "numbers:5",
        },
        {
          say: "Put the numbers in, and write the first terms. This is what earns the last mark.",
          cue: "build:f,many",
          formula:
            "\\begin{gathered}\\tfrac\\pi4 + \\tfrac2\\pi\\left(\\cos x + \\tfrac{\\cos 3x}{9} + \\ldots\\right)\\\\ + \\sin x + \\tfrac{\\sin 2x}{2} + \\tfrac{\\sin 3x}{3} + \\ldots\\end{gathered}",
        },
      ],
      stop: {
        question:
          "At $x = 0$ this function jumps from 0 to $\\pi$. What does its series give there?",
        say: "At x equals zero this function jumps from zero to pi. What does its series give there?",
        choices: ["$\\pi$", "0", "$\\pi/2$", "Nothing, it diverges"],
        answer: 2,
        because:
          "At a jump the series gives the middle of the two sides: $(0 + \\pi)/2$.",
      },
    },
    {
      id: "rules",
      title: "When it works, and what for",
      lines: [
        {
          say: "Two conditions are enough. They are Dirichlet's conditions. The function repeats, and it has only a few finite jumps.",
          cue: "rules:2",
        },
        {
          say: "Then the series gives f at every smooth point, and the middle value at a jump.",
          text: "Then the series gives $f$ at every smooth point, and the middle value at a jump.",
          cue: "build:f,many,middle",
        },
        {
          say: "Why do engineers like it? A machine or a circuit answers each wave alone. So you solve easy problems, and add them.",
          cue: "uses:4",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Write the series and its three integrals first. They earn marks in every question.",
          cue: "write:1",
        },
        {
          say: "Split each integral where the function changes.",
          cue: "write:2",
        },
        {
          say: "Integrate by parts, and clean up with these two values.",
          cue: "write:3",
        },
        {
          say: "Then write the first terms, and not only the sum sign.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [p, q] = rand.of([
      [1, 4],
      [-2, 4],
      [3, 5],
      [-1, 5],
    ]);
    const n = rand.of([1, 3, 5]);
    const m = rand.of([2, 3, 4, 5]);
    const [low, high] = rand.of([
      [-4, 10],
      [1, 7],
      [-5, 1],
      [2, 6],
    ]);
    const pulse = `$f(x) = ${p}$ for $-\\pi < x < 0$, and $f(x) = ${q}$ for $0 < x < \\pi$.`;
    const b = (2 * (q - p)) / (n * PI);
    return [
      sort(
        rand,
        "What is the period?",
        {
          "$2\\pi$": ["$\\sin x$", "$\\cos x + \\sin 3x$"],
          "$\\pi$": ["$\\sin 2x$", "$\\tan x$", "$|\\sin x|$"],
          "Not periodic": ["$x^2$", "$e^{-x}$"],
        },
        "$\\sin 2x$ is twice as fast as $\\sin x$. The bars of $|\\sin x|$ turn its lower half up, so it repeats after $\\pi$. A sum repeats when all its waves are back.",
      ),
      number(
        `${pulse} The series starts with $a_0/2$. How big is $a_0$?`,
        p + q,
        "",
        `$a_0 = \\dfrac1\\pi(${p}\\cdot\\pi + ${q}\\cdot\\pi) = ${p + q}$. The mean height is its half, $${tidy((p + q) / 2)}$.`,
      ),
      number(
        `${pulse} How big is $b_${n}$? Give a decimal number.`,
        b,
        "",
        `$b_n = \\dfrac{(${q} - ${p < 0 ? `(${p})` : p})(1 - \\cos n\\pi)}{n\\pi}$. For $n = ${n}$ it is $\\dfrac{${2 * (q - p)}}{${n === 1 ? "" : n}\\pi} = ${tidy(b, 3)}$.`,
      ),
      choice(
        rand,
        `How big is $\\displaystyle\\int_{-\\pi}^{\\pi} \\cos ${m}x\\,\\cos ${m + 1}x\\,dx$?`,
        ["0", "$\\pi$", "$2\\pi$", `$\\dfrac{1}{${m * (m + 1)}}$`],
        "Two different waves, multiplied and integrated over a full period, always give zero. All three formulas rest on this.",
      ),
      number(
        `A periodic function jumps from $${low}$ to $${high}$ at $x = 2$. What does its Fourier series give at $x = 2$?`,
        (low + high) / 2,
        "",
        `It gives the middle: $\\dfrac{${low} + ${high}}{2} = ${(low + high) / 2}$.`,
      ),
      order(
        rand,
        "You derive the formula for $a_n$. What comes first?",
        [
          "Write $f$ as the series with $a_0/2$, $a_n$ and $b_n$",
          "Multiply every term by $\\cos nx$",
          "Integrate from $-\\pi$ to $\\pi$",
          "Drop all the integrals that are zero",
          "Divide by $\\pi$",
        ],
        "What is left before the last step is $\\int f\\cos nx\\,dx = \\pi a_n$.",
      ),
      choice(
        rand,
        "Which function breaks Dirichlet's conditions on $-\\pi < x < \\pi$?",
        ["$1/x^2$", "$|x|$", "$e^x$", "A square wave"],
        "$1/x^2$ grows without end at $x = 0$, and its integral does not exist. Corners and finite jumps are allowed.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "What is a Fourier series? Derive the formulas for its three coefficients, for a function of period $2\\pi$ on $-\\pi < x < \\pi$.",
      guide: [
        [
          1,
          "$f(x) = \\dfrac{a_0}{2} + \\sum\\limits_{n=1}^{\\infty}(a_n\\cos nx + b_n\\sin nx)$: a periodic function as a sum of sines and cosines",
        ],
        [
          1,
          "The integrals over a period: $\\int\\cos mx\\cos nx\\,dx = \\int\\sin mx\\sin nx\\,dx = 0$ for $m \\ne n$, and $\\pi$ for $m = n$. $\\int\\sin mx\\cos nx\\,dx = 0$ always",
        ],
        [
          1,
          "Integrate the series: $\\int f\\,dx = \\pi a_0$, so $a_0 = \\dfrac1\\pi\\displaystyle\\int_{-\\pi}^{\\pi} f\\,dx$",
        ],
        [
          2,
          "Multiply by $\\cos nx$ and integrate: only $a_n\\int\\cos^2 nx\\,dx = \\pi a_n$ is left, so $a_n = \\dfrac1\\pi\\displaystyle\\int_{-\\pi}^{\\pi} f\\cos nx\\,dx$",
        ],
        [
          1,
          "The same with $\\sin nx$: $b_n = \\dfrac1\\pi\\displaystyle\\int_{-\\pi}^{\\pi} f\\sin nx\\,dx$",
        ],
      ],
    }),
    (rand) => {
      const c = rand.of([2, 3, 4]);
      const frame: Frame = {
        at: [60, 60, 560, 270],
        x: [-PI, PI],
        y: [0, 1.25 * PI],
      };
      const on = placeIn(frame);
      return {
        ask: `Find the Fourier series of $f(x) = \\begin{cases} ${c}(x + \\pi), & -\\pi < x < 0\\\\ 0, & 0 < x < \\pi\\end{cases}$ with $f(x + 2\\pi) = f(x)$.`,
        guide: [
          [
            1,
            `$a_0 = \\dfrac{${c}}{\\pi}\\displaystyle\\int_{-\\pi}^0 (x + \\pi)\\,dx = ${fraction(c, 2, "\\pi")}$`,
          ],
          [
            2,
            `$a_n = \\dfrac{${c}}{\\pi}\\left[(x + \\pi)\\dfrac{\\sin nx}{n} + \\dfrac{\\cos nx}{n^2}\\right]_{-\\pi}^0 = \\dfrac{${c}[1 - (-1)^n]}{\\pi n^2}$: $\\dfrac{${2 * c}}{\\pi n^2}$ for odd $n$, 0 for even $n$`,
          ],
          [
            1,
            `$b_n = \\dfrac{${c}}{\\pi}\\left[-(x + \\pi)\\dfrac{\\cos nx}{n} + \\dfrac{\\sin nx}{n^2}\\right]_{-\\pi}^0 = -\\dfrac{${c}}{n}$`,
          ],
          [
            1,
            `$f = ${fraction(c, 4, "\\pi")} + \\dfrac{${2 * c}}{\\pi}\\left(\\cos x + \\dfrac{\\cos 3x}{9} + \\ldots\\right) - ${c}\\left(\\sin x + \\dfrac{\\sin 2x}{2} + \\dfrac{\\sin 3x}{3} + \\ldots\\right)$`,
          ],
        ],
        figure: {
          label:
            "The function rises in a straight line from zero at minus pi to its top at zero. Then it is zero up to pi.",
          draw: [
            axes(frame),
            pieces(
              frame,
              [
                [-PI, 0],
                [0, PI],
                [0, 0],
                [PI, 0],
              ],
              { tone: "action" },
            ),
            text(on(-PI, 0)[0], 370, "−π"),
            text(on(PI, 0)[0], 370, "π"),
            text(on(0, PI)[0] + 24, on(0, PI)[1], `${c}π`, { at: "start" }),
          ],
        },
      };
    },
  ],
  past: {
    test: ["56126a24-6574-4ead-a429-9088a4746941"],
    final: [
      "1a16290c-3572-4768-a4bd-2be2483de275",
      "48448740-1d78-434e-a730-4e261bc4fafb",
      "469e1c5a-0a4d-469d-9bdd-7df2268451ba",
      "8a186ed2-6cf3-4f8c-8442-41f272a10f44",
      "f61f977f-0169-4a75-a727-5d378c95f200",
      "98a91207-1b9e-40a9-809b-dd43b2189fd6",
    ],
  },
};
export default lesson;
