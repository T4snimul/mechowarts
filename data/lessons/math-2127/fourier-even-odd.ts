import { dot, graph, line, placeIn, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  area,
  axes,
  fraction,
  none,
  odd,
  PI,
  pieces,
  tidy,
  waves,
  type Frame,
} from "./parts-fourier";

const left: Frame = {
  at: [20, 90, 280, 230],
  x: [-PI, PI],
  y: [-1.15 * PI, 1.15 * PI],
};
const right: Frame = { ...left, at: [375, 90, 280, 230] };
const even = (x: number) => PI - Math.abs(x);
const self = (x: number) => x;

const tents: Frame = {
  at: [40, 50, 590, 280],
  x: [-1.2 * PI, 3.2 * PI],
  y: [-0.5, 3.7],
};
const onTents = placeIn(tents);
/** The mean value of the tents and some of their cosines. */
const tentSum = (count: number) => (x: number) =>
  PI / 2 +
  waves(
    count,
    odd((n) => 4 / (PI * n * n)),
    none,
  )(x);

const half: Frame = {
  at: [40, 60, 590, 290],
  x: [-PI, 2 * PI],
  y: [-1.35, 1.35],
};
const onHalf = placeIn(half);
/** The sine series of cos x, which only has even waves. */
const sineSum = waves(12, none, (n) =>
  n % 2 ? 0 : (4 * n) / (PI * (n * n - 1)),
);

const middle: Frame = { at: [60, 70, 550, 280], x: [0, PI], y: [-1.15, 1.15] };
const onMiddle = placeIn(middle);

const lesson: Lesson = {
  id: "fourier-even-odd",
  course: "Math 2127",
  title: "Even, odd and half range series",
  topics: ["Fourier series"],
  asked:
    "In seven of the nine finals from 2015 to 2024 and in the class test of 2023, for 5 to 8 marks. You prove the rule for even and odd functions, or find a series with only sines or only cosines.",
  recap: "write",
  stages: {
    halves: {
      label:
        "Left, an even function: a tent, the same on both sides of the axis. Right, an odd function: a line through zero. Its left half lies below the axis, and its right half above.",
      draw: [
        graph({ ...left, curves: [{ f: even, part: "even" }] }),
        area(left, even, [-PI, PI, 24], { part: "even", tone: "action" }),
        text(160, 34, "even", { part: "even" }),
        text(160, 375, "halves add up", { part: "even", tone: "action" }),
        graph({ ...right, curves: [{ f: self, part: "odd" }] }),
        area(right, self, [-PI, PI, 24], { part: "odd", tone: "action" }),
        text(515, 34, "odd", { part: "odd" }),
        text(515, 375, "halves cancel", { part: "odd", tone: "action" }),
      ],
    },
    proof: {
      steps: [
        "Split at zero: ${\\displaystyle\\int_{-\\pi}^{\\pi} = \\int_{-\\pi}^{0} + \\int_{0}^{\\pi}}$",
        "Left part, $x = -t$: ${\\displaystyle\\int_{0}^{\\pi} f(-t)\\cos nt\\,dt}$",
        "$f$ even: the same again, so ${a_n = \\dfrac2\\pi\\displaystyle\\int_0^{\\pi} f\\cos nx\\,dx}$",
        "Sine turns its sign, so the parts cancel: ${b_n = 0}$",
      ],
    },
    products: {
      head: ["", "$f\\cos nx$", "$f\\sin nx$"],
      rows: [
        ["$f$ even", "even: double it", "odd: 0"],
        ["$f$ odd", "odd: 0", "even: double it"],
      ],
    },
    tents: {
      label:
        "A row of tents, each pi high and two pi wide. The mean value and two cosines are almost an exact copy.",
      draw: [
        axes(tents),
        pieces(
          tents,
          [
            [-1.2 * PI, 0.2 * PI],
            [-PI, 0],
            [0, PI],
            [PI, 0],
            [2 * PI, PI],
            [3 * PI, 0],
            [3.2 * PI, 0.2 * PI],
          ],
          { part: "f", dashed: true },
        ),
        graph({
          ...tents,
          curves: [
            { f: tentSum(3), part: "three", only: true, tone: "action" },
          ],
        }),
        text(onTents(PI, 0)[0], onTents(0, 0)[1] + 36, "π"),
        text(onTents(2 * PI, 0)[0], onTents(0, 0)[1] + 36, "2π"),
        text(onTents(PI, 0)[0], 60, "π − |x|", { part: "f" }),
        text(340, 400, "mean, cos x and cos 3x", { part: "three", only: true }),
      ],
    },
    half: {
      label:
        "Cosine x between zero and pi. Turned around zero and repeated, it has a jump at zero and at pi.",
      draw: [
        axes(half),
        graph({
          ...half,
          curves: [
            ...[-1, 1].map((k) => ({
              f: (x: number) => -Math.cos(x),
              from: k * PI + (k < 0 ? 0 : 0.01),
              to: (k + 1) * PI - 0.01,
              part: "odd",
              only: true,
              tone: "action" as const,
            })),
            { f: Math.cos, from: 0, to: PI, part: "given" },
            { f: sineSum, part: "sum", only: true, tone: "action" },
          ],
        }),
        dot(...onHalf(0, 1), { part: "given" }),
        dot(...onHalf(PI, -1), { part: "given" }),
        text(onHalf(0.5 * PI, 0)[0] + 18, 88, "given", { part: "given" }),
        text(onHalf(PI, 0)[0] + 20, onHalf(0, 0)[1] + 28, "π"),
      ],
    },
    sine: {
      steps: [
        "${b_n = \\dfrac2\\pi\\displaystyle\\int_0^{\\pi} \\cos x\\,\\sin nx\\,dx}$",
        "Product into a sum, then integrate:",
        "${= \\dfrac1\\pi\\left[\\dfrac{1+(-1)^n}{n+1} + \\dfrac{1+(-1)^n}{n-1}\\right]}$",
        "Odd $n$: 0. Even $n$: ${\\dfrac{4n}{\\pi(n^2-1)}}$",
        "$n = 1$ on its own: ${\\textstyle\\int_0^{\\pi}\\cos x\\sin x\\,dx = 0}$",
      ],
    },
    middle: {
      label:
        "An arch from zero to pi, symmetric about pi over two. Dashed, the wave sine two x. It is above the axis on the left of the middle, and below it on the right.",
      draw: [
        graph({
          ...middle,
          curves: [
            { f: (x) => (4 * x * (PI - x)) / (PI * PI), part: "f" },
            {
              f: (x) => Math.sin(2 * x),
              part: "two",
              dashed: true,
              tone: "action",
            },
            { f: Math.sin, part: "one", only: true, tone: "action" },
            {
              f: (x) => Math.sin(3 * x) / 3,
              part: "one",
              only: true,
              tone: "action",
            },
          ],
        }),
        line(onMiddle(PI / 2, 0)[0], 60, onMiddle(PI / 2, 0)[0], 350, {
          tone: "soft",
          part: "line",
        }),
        text(onMiddle(PI / 2, 0)[0], 382, "π/2", { part: "line" }),
        text(onMiddle(PI, 0)[0], onMiddle(0, 0)[1] + 32, "π"),
        text(150, 45, "f(x)", { part: "f" }),
        text(200, 320, "sin 2x", { part: "two", tone: "action" }),
      ],
    },
    write: {
      steps: [
        "Test $f(-x)$, and say which coefficients are zero",
        "Double the integral from 0 to $\\pi$",
        "Half range: cosine series = even, sine series = odd",
        "${\\cos x\\sin nx}$: sum of two sines, and $n = 1$ apart",
        "Length $l$: ${\\dfrac{n\\pi x}{l}}$ and ${\\dfrac2l\\displaystyle\\int_0^l}$",
      ],
    },
  },
  scenes: [
    {
      id: "halves",
      title: "Two kinds of symmetry",
      lines: [
        {
          say: "A function is even when its left side is the mirror image of its right side. x squared and cosine x are even.",
          text: "A function is **even** when its left side is the mirror image of its right side. $x^2$ and $\\cos x$ are even.",
          cue: "halves:even",
          formula: "f(-x) = f(x)",
        },
        {
          say: "It is odd when the left side has the same size but the other sign, like x cubed or sine x.",
          text: "It is **odd** when the left side has the same size but the other sign, like $x^3$ or $\\sin x$.",
          cue: "halves:odd",
          formula: "f(-x) = -f(x)",
        },
        {
          say: "Now integrate from minus pi to pi. For an even function the halves are equal, and for an odd one they cancel.",
          text: "Now integrate from $-\\pi$ to $\\pi$. For an even function the halves are equal, and for an odd one they cancel.",
          cue: "halves:even,odd",
          formula: "",
        },
      ],
    },
    {
      id: "proof",
      title: "Half of the work is gone",
      lines: [
        {
          say: "Use this for a n. Split the integral at zero, and put minus t for x in the left part.",
          text: "Use this for $a_n$. Split the integral at zero, and put $-t$ for $x$ in the left part.",
          cue: "proof:2",
          formula: "a_n = \\dfrac1\\pi\\int_{-\\pi}^{\\pi} f\\cos nx\\,dx",
        },
        {
          say: "Cosine does not care about the sign. If f does not either, the left part equals the right one. So double the right one.",
          text: "Cosine does not care about the sign. If $f$ does not either, the left part equals the right one. So double the right one.",
          cue: "proof:3",
        },
        {
          say: "Sine changes its sign. So for b n the two parts cancel. An even function has no sine terms.",
          text: "Sine changes its sign. So for $b_n$ the two parts cancel. An even function has no sine terms.",
          cue: "proof:4",
          formula: "f \\text{ even} \\;\\Rightarrow\\; b_n = 0",
        },
        {
          say: "For an odd function it is the other way round. Only the sine terms are left, and the mean value is zero too.",
          cue: "products:2",
          formula: "f \\text{ odd} \\;\\Rightarrow\\; a_0 = a_n = 0",
        },
      ],
      stop: {
        question:
          "You expand $f(x) = x^2\\sin x$ for $-\\pi < x < \\pi$. Which coefficients do you calculate?",
        say: "You expand x squared times sine x, from minus pi to pi. Which coefficients do you calculate?",
        choices: [
          "$a_0$ and $a_n$",
          "Only $b_n$",
          "$a_0$, $a_n$ and $b_n$",
          "Only $a_n$",
        ],
        answer: 1,
        because:
          "Even times odd is odd: $(-x)^2\\sin(-x) = -x^2\\sin x$. So $a_0$ and all $a_n$ are zero. Write the reason, and skip these integrals.",
      },
    },
    {
      id: "tents",
      title: "An even function",
      lines: [
        {
          say: "This tent is even. So write b n equals zero, and double the integral from zero to pi.",
          text: "This tent is even. So write $b_n = 0$, and double the integral from 0 to $\\pi$.",
          cue: "tents:f",
          formula: "a_n = \\dfrac2\\pi\\int_0^{\\pi} (\\pi - x)\\cos nx\\,dx",
        },
        {
          say: "By parts, only odd waves are left, and they shrink with n squared. So two of them are almost enough.",
          text: "By parts, only odd waves are left, and they shrink with $n^2$. So two of them are almost enough.",
          cue: "tents:f,three",
          formula:
            "\\tfrac\\pi2 + \\tfrac4\\pi\\left(\\cos x + \\tfrac{\\cos 3x}{9} + \\ldots\\right)",
        },
        {
          say: "The tent has corners, but no jump. So you may differentiate its series term by term. You get the series of its slope, a square wave.",
          cue: "tents:f,three",
          formula:
            "f' = -\\dfrac4\\pi\\left(\\sin x + \\dfrac{\\sin 3x}{3} + \\ldots\\right)",
        },
        {
          say: "Is the range from minus l to l? Stretch the waves, and write l where pi was in front.",
          text: "Is the range from $-l$ to $l$? Stretch the waves, and write $l$ where $\\pi$ was in front.",
          cue: "tents:f",
          formula: "a_n = \\dfrac2l\\int_0^l f(x)\\cos\\dfrac{n\\pi x}{l}\\,dx",
        },
      ],
    },
    {
      id: "half",
      title: "Only half is given",
      lines: [
        {
          say: "Here only the part from zero to pi is given, and somebody wants a series of sines.",
          text: "Here only the part from 0 to $\\pi$ is given, and somebody wants a series of sines.",
          cue: "half:given",
          formula: "f(x) = \\cos x, \\quad 0 < x < \\pi",
        },
        {
          say: "Sines are odd. So let the function go on as an odd one, and use the formula for b n.",
          text: "Sines are odd. So let the function go on as an odd one, and use the formula for $b_n$.",
          cue: "half:given,odd",
          formula: "b_n = \\dfrac2\\pi\\int_0^{\\pi} f(x)\\sin nx\\,dx",
        },
        {
          say: "Turn the product into a sum of two sines. Then each one is easy to integrate.",
          cue: "sine:3",
          formula:
            "\\begin{gathered}2\\sin nx\\cos x =\\\\ \\sin(n+1)x + \\sin(n-1)x\\end{gathered}",
        },
        {
          say: "Odd n gives zero, and even n gives this. But do n equals one on its own, because you divided by n minus one.",
          text: "Odd $n$ gives zero, and even $n$ gives this. But do $n = 1$ on its own, because you divided by $n - 1$.",
          cue: "sine:5",
          formula: "",
        },
        {
          say: "Between zero and pi, the sum of sines is really cosine x. Outside, it follows the odd copy.",
          text: "Between 0 and $\\pi$, the sum of sines is really $\\cos x$. Outside, it follows the odd copy.",
          cue: "half:given,sum",
          formula:
            "\\dfrac8\\pi\\left(\\dfrac{\\sin 2x}{3} + \\dfrac{2\\sin 4x}{15} + \\ldots\\right)",
        },
      ],
      stop: {
        question:
          "$f(x) = \\sin x$ is given for $0 < x < \\pi$. You want a series of cosines. How do you start?",
        say: "The function sine x is given from zero to pi. You want a series of cosines. How do you start?",
        choices: [
          "$\\sin x$ is odd, so it is impossible",
          "$a_n = \\dfrac1\\pi\\displaystyle\\int_{-\\pi}^{\\pi}\\sin x\\cos nx\\,dx$",
          "$a_n = \\dfrac2\\pi\\displaystyle\\int_0^{\\pi}\\sin x\\cos nx\\,dx$",
          "$b_n = \\dfrac2\\pi\\displaystyle\\int_0^{\\pi}\\sin x\\sin nx\\,dx$",
        ],
        answer: 2,
        because:
          "Go on as an even function: that is $|\\sin x|$. The integral over the full range of $\\sin x\\cos nx$ would be zero, because there $\\sin x$ goes on as an odd function.",
      },
    },
    {
      id: "middle",
      title: "Symmetric about the middle",
      lines: [
        {
          say: "Look at a function that is symmetric about pi over two. Expand it in sines.",
          text: "Look at a function that is symmetric about $\\pi/2$. Expand it in sines.",
          cue: "middle:f,line",
          formula: "f(\\pi - x) = f(x)",
        },
        {
          say: "Sine two x is plus on the left, and the same with a minus on the right. So its integral with f is zero.",
          text: "$\\sin 2x$ is plus on the left, and the same with a minus on the right. So its integral with $f$ is zero.",
          cue: "middle:f,line,two",
          formula: "\\sin n(\\pi - x) = (-1)^{n+1}\\sin nx",
        },
        {
          say: "That holds for every even n. So only sine x, sine three x, sine five x and so on are left.",
          text: "That holds for every even $n$. So only $\\sin x$, $\\sin 3x$, $\\sin 5x$ and so on are left.",
          cue: "middle:f,line,one",
          formula: "f = b_1\\sin x + b_3\\sin 3x + \\ldots",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Test f of minus x first. Write which coefficients are zero, and why.",
          text: "Test $f(-x)$ first. Write which coefficients are zero, and why.",
          cue: "write:1",
        },
        {
          say: "Then double the integral over the right half.",
          cue: "write:2",
        },
        {
          say: "If half a range is given, the word cosine or sine tells you how it goes on.",
          cue: "write:3",
        },
        {
          say: "With a sine times a cosine, make a sum, and don't forget n equals one.",
          text: "With a sine times a cosine, make a sum, and don't forget $n = 1$.",
          cue: "write:4",
        },
        {
          say: "For another length, change these two things.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const c = rand.of([2, 3, 5]);
    const l = rand.of([2, 4, 6]);
    const n = rand.of([2, 4]);
    const m = rand.of([1, 2, 3, 4]);
    const b = (4 * n) / (PI * (n * n - 1));
    const arch = m % 2 ? 8 / (PI * m ** 3) : 0;
    return [
      sort(
        rand,
        "Is the function even, odd or neither?",
        {
          Even: ["$x^4 - 2$", "$\\cos 3x$", "$x\\sin 2x$"],
          Odd: ["$x^3 + x$", "$x^2\\sin x$"],
          Neither: ["$x^2 + x$", "$e^{2x}$"],
        },
        "Put in $-x$. $x^2 + x$ becomes $x^2 - x$, which is neither the same nor the opposite. Odd times odd is even.",
      ),
      number(
        `$f(x) = ${c}|x|$ for $-${l} < x < ${l}$. Its cosine series starts with $a_0/2$. How big is $a_0$?`,
        c * l,
        "",
        `$a_0 = \\dfrac{2}{${l}}\\displaystyle\\int_0^{${l}} ${c}x\\,dx = \\dfrac{2}{${l}} \\cdot \\dfrac{${c} \\cdot ${l * l}}{2} = ${c * l}$.`,
      ),
      number(
        `$\\cos x$ on $0 < x < \\pi$ is expanded in sines. How big is $b_${n}$? Give a decimal number.`,
        b,
        "",
        `$\\dfrac1\\pi\\displaystyle\\int_0^{\\pi}[\\sin ${n + 1}x + \\sin ${n - 1 === 1 ? "" : n - 1}x]\\,dx = \\dfrac1\\pi\\left(\\dfrac{2}{${n + 1}}${n === 2 ? " + 2" : ` + \\dfrac{2}{${n - 1}}`}\\right) = ${tidy(b, 3)}$.`,
      ),
      choice(
        rand,
        "$f(x)$ is given for $0 < x < 4$, and you want a series of cosines. What is $a_n$?",
        [
          "$\\dfrac12\\displaystyle\\int_0^4 f\\cos\\dfrac{n\\pi x}{4}\\,dx$",
          "$\\dfrac14\\displaystyle\\int_0^4 f\\cos\\dfrac{n\\pi x}{4}\\,dx$",
          "$\\dfrac12\\displaystyle\\int_0^4 f\\cos nx\\,dx$",
          "$\\dfrac2\\pi\\displaystyle\\int_0^4 f\\cos\\dfrac{n\\pi x}{4}\\,dx$",
        ],
        "$2/l$ with $l = 4$ is one half. And the waves need $n\\pi x/l$, so that they fit the length.",
      ),
      number(
        `The sine series of $x(\\pi - x)$ on $0 < x < \\pi$ has $b_n = \\dfrac{4[1 - (-1)^n]}{\\pi n^3}$. How big is $b_${m}$? Give a decimal number.`,
        arch,
        "",
        m % 2
          ? `$(-1)^{${m}} = -1$, so $b_${m} = \\dfrac{8}{${m === 1 ? "" : m ** 3}\\pi} = ${tidy(arch, 3)}$.`
          : `$(-1)^{${m}} = 1$, so $b_${m} = 0$. The function is symmetric about $\\pi/2$, so all even waves vanish.`,
      ),
      choice(
        rand,
        "A function on $0 < x < \\pi$ has $f(\\pi - x) = f(x)$. What is true for its sine series?",
        [
          "$b_2 = b_4 = b_6 = 0$",
          "$b_1 = b_3 = b_5 = 0$",
          "All $b_n$ are zero",
          "$b_1 = b_2 = b_3$",
        ],
        "The even waves have opposite halves about $\\pi/2$, so their integral with $f$ cancels. The odd waves are symmetric there, like $f$.",
      ),
      order(
        rand,
        "Prove that an even function has no sine terms. What comes first?",
        [
          "Write $b_n$ as an integral from $-\\pi$ to $\\pi$",
          "Split it at zero",
          "Put $x = -t$ in the left part",
          "Use $f(-t) = f(t)$ and $\\sin(-nt) = -\\sin nt$",
          "The two parts add up to zero",
        ],
        "Only the left part changes. After $x = -t$ it runs from 0 to $\\pi$, like the right part, but with a minus.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "When is a function even, and when is it odd? Give two examples of each. Show that the Fourier series of an even function on $-\\pi < x < \\pi$ has only cosines. What changes for an odd function?",
      guide: [
        [
          1,
          "Even: $f(-x) = f(x)$, such as $x^2$, $\\cos x$. Odd: $f(-x) = -f(x)$, such as $x^3$, $\\sin x$",
        ],
        [
          1,
          "$b_n = \\dfrac1\\pi\\displaystyle\\int_{-\\pi}^0 f(x)\\sin nx\\,dx + \\dfrac1\\pi\\int_0^{\\pi} f(x)\\sin nx\\,dx$",
        ],
        [
          2,
          "With $x = -t$ the first part is $-\\dfrac1\\pi\\displaystyle\\int_0^{\\pi} f(t)\\sin nt\\,dt$, so $b_n = 0$",
        ],
        [
          1,
          "In the same way $a_n = \\dfrac2\\pi\\displaystyle\\int_0^{\\pi} f(x)\\cos nx\\,dx$, and $f = \\dfrac{a_0}{2} + \\sum a_n\\cos nx$",
        ],
        [
          1,
          "Odd: the signs change, so $a_0 = a_n = 0$, $b_n = \\dfrac2\\pi\\displaystyle\\int_0^{\\pi} f(x)\\sin nx\\,dx$, and $f = \\sum b_n\\sin nx$",
        ],
      ],
    }),
    (rand) => {
      const l = rand.of([2, 3, 5]);
      const frame: Frame = {
        at: [70, 70, 540, 250],
        x: [-1, 1],
        y: [0, 1.25],
      };
      const on = placeIn(frame);
      return {
        ask: `Find the Fourier series of $f(x) = ${l} - |x|$ for $-${l} < x < ${l}$, with $f(x + ${2 * l}) = f(x)$.`,
        guide: [
          [1, `$f(-x) = f(x)$, so $b_n = 0$. Here $l = ${l}$`],
          [
            1,
            `$a_0 = \\dfrac{2}{${l}}\\displaystyle\\int_0^{${l}} (${l} - x)\\,dx = ${l}$`,
          ],
          [
            2,
            `$a_n = \\dfrac{2}{${l}}\\displaystyle\\int_0^{${l}} (${l} - x)\\cos\\dfrac{n\\pi x}{${l}}\\,dx = \\dfrac{${2 * l}[1 - (-1)^n]}{n^2\\pi^2}$, by parts`,
          ],
          [1, `Even $n$: 0. Odd $n$: $\\dfrac{${4 * l}}{n^2\\pi^2}$`],
          [
            1,
            `$f = ${fraction(l, 2)} + \\dfrac{${4 * l}}{\\pi^2}\\left(\\cos\\dfrac{\\pi x}{${l}} + \\dfrac19\\cos\\dfrac{3\\pi x}{${l}} + \\dfrac1{25}\\cos\\dfrac{5\\pi x}{${l}} + \\ldots\\right)$`,
          ],
        ],
        figure: {
          label: `A tent. It is ${l} high at zero, and falls to zero at minus ${l} and at ${l}.`,
          draw: [
            axes(frame),
            pieces(
              frame,
              [
                [-1, 0],
                [0, 1],
                [1, 0],
              ],
              { tone: "action" },
            ),
            text(on(-1, 0)[0], 360, `−${l}`),
            text(on(1, 0)[0], 360, `${l}`),
            text(on(0, 1)[0] + 40, on(0, 1)[1], `${l}`, { at: "start" }),
          ],
        },
      };
    },
  ],
  past: {
    test: ["43e3d1a5-975c-44bc-b62d-9a8b9383ea67"],
    final: [
      "43e3d1a5-975c-44bc-b62d-9a8b9383ea67",
      "8c2ce9e2-3e3a-4f08-be0e-1b7004ffd541",
      "4283aacc-5d81-4561-a339-063c662f158f",
      "af3a035b-64a2-4e76-94df-fc7755533de3",
      "df180761-09f4-41e4-bf38-c9efed2e4010",
      "f726a145-27d3-4bce-ba8c-140528a66aec",
    ],
  },
};
export default lesson;
