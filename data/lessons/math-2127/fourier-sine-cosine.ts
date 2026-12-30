import { arrow, graph, line, placeIn, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { PI, tidy, type Frame } from "./parts-fourier";

const small = (left: number, top: number): Frame => ({
  at: [left, top, 240, 110],
  x: [0, 6],
  y: [0, 1.15],
});
const wide: Frame = { at: [40, 60, 590, 290], x: [-2.5, 2.5], y: [-1.2, 1.2] };
const onWide = placeIn(wide);
const given: Frame = { at: [50, 110, 210, 200], x: [0, 4], y: [-0.3, 1.25] };
const onGiven = placeIn(given);
const found: Frame = { at: [370, 110, 270, 200], x: [0, 11], y: [-0.3, 1.25] };

const lesson: Lesson = {
  id: "fourier-sine-cosine",
  course: "Math 2127",
  title: "Sine and cosine transforms",
  topics: ["Fourier sine and cosine transforms"],
  asked:
    "In the finals of 2019, 2021 and 2022, for 5 or 6 marks, but in no class test so far. You transform a power of e or a fraction such as x over x squared plus one, or solve an integral equation.",
  recap: "write",
  stages: {
    wide: {
      label:
        "A curve that dies away, given only on the right side of the axis. On the left it goes on as a mirror image for the cosine transform, or turned around for the sine transform.",
      draw: [
        graph({
          ...wide,
          curves: [
            { f: (x) => Math.exp(-2 * x), from: 0, part: "given" },
            {
              f: (x) => Math.exp(2 * x),
              to: 0,
              part: "cosine",
              only: true,
              tone: "action",
            },
            {
              f: (x) => -Math.exp(2 * x),
              to: 0,
              part: "sine",
              only: true,
              tone: "action",
            },
          ],
        }),
        text(onWide(0.95, 0)[0], onWide(0, 0.55)[1], "f(x)", { part: "given" }),
        text(onWide(-1.45, 0)[0], onWide(0, 0.55)[1], "cosines", {
          part: "cosine",
          only: true,
          tone: "action",
        }),
        text(onWide(-1.45, 0)[0], onWide(0, -0.55)[1], "sines", {
          part: "sine",
          only: true,
          tone: "action",
        }),
      ],
    },
    pair: {
      steps: [
        "${F_c(\\omega) = \\displaystyle\\int_0^{\\infty} f(x)\\cos\\omega x\\,dx}$",
        "${F_s(\\omega) = \\displaystyle\\int_0^{\\infty} f(x)\\sin\\omega x\\,dx}$",
        "Back: ${f(x) = \\dfrac2\\pi\\displaystyle\\int_0^{\\infty} F_c\\cos\\omega x\\,d\\omega}$",
        "The same way back with $F_s$ and $\\sin$",
        "Other books: ${\\sqrt{2/\\pi}}$ in all of them",
      ],
    },
    power: {
      steps: [
        "By parts twice, with $f = e^{-2x}$",
        "${F_c = \\dfrac{2}{4 + \\omega^2}}$, ${F_s = \\dfrac{\\omega}{4 + \\omega^2}}$",
        "Back: ${e^{-2x} = \\dfrac2\\pi\\displaystyle\\int_0^{\\infty}\\dfrac{2\\cos\\omega x}{4 + \\omega^2}\\,d\\omega}$",
        "${\\displaystyle\\int_0^{\\infty}\\dfrac{\\cos\\omega x}{4 + \\omega^2}\\,d\\omega = \\dfrac\\pi4\\,e^{-2x}}$",
      ],
    },
    swap: {
      label:
        "Two rows. In the first, a power of e goes to a bell. In the second, the bell goes to a power of e. It is the same pair, read the other way round.",
      draw: [
        graph({
          ...small(40, 60),
          xName: "x",
          curves: [{ f: (x) => Math.exp(-0.8 * x), part: "first" }],
        }),
        text(200, 80, "e^{−2x}", { part: "first" }),
        arrow(310, 120, 370, 120, { part: "first", tone: "action" }),
        graph({
          ...small(400, 60),
          xName: "ω",
          curves: [
            {
              f: (w) => 1 / (1 + (w / 1.8) ** 2),
              part: "first",
              tone: "action",
            },
          ],
        }),
        text(560, 80, "bell", { part: "first" }),
        graph({
          ...small(40, 260),
          xName: "x",
          curves: [{ f: (x) => 1 / (1 + (x / 1.8) ** 2), part: "second" }],
        }),
        text(200, 280, "bell", { part: "second" }),
        arrow(310, 320, 370, 320, { part: "second", tone: "action" }),
        graph({
          ...small(400, 260),
          xName: "ω",
          curves: [
            { f: (w) => Math.exp(-0.8 * w), part: "second", tone: "action" },
          ],
        }),
        text(560, 280, "e^{−2ω}", { part: "second" }),
      ],
    },
    names: {
      steps: [
        "Swap the names $x$ and $\\omega$ in the last line",
        "${\\displaystyle\\int_0^{\\infty}\\dfrac{\\cos\\omega x}{x^2 + 4}\\,dx = \\dfrac\\pi4\\,e^{-2\\omega}}$",
        "Differentiate both sides by $\\omega$",
        "${\\displaystyle\\int_0^{\\infty}\\dfrac{x\\sin\\omega x}{x^2 + 4}\\,dx = \\dfrac\\pi2\\,e^{-2\\omega}}$",
      ],
    },
    equation: {
      label:
        "Left, the given right side: one for omega below two, and zero after that. Right, the function f that belongs to it. It rises to a top, and then swings and dies away.",
      draw: [
        graph({
          ...given,
          xName: "ω",
          xMarks: [[2, "2"]],
          curves: [
            { f: () => 1, from: 0, to: 2, part: "known" },
            { f: () => 0, from: 2, to: 4, part: "known" },
          ],
        }),
        line(...onGiven(2, 0), ...onGiven(2, 1), {
          part: "known",
          dashed: true,
        }),
        text(155, 60, "F_s(ω)", { part: "known" }),
        arrow(275, 200, 340, 200, { part: "f", tone: "action" }),
        graph({
          ...found,
          xName: "x",
          curves: [
            {
              f: (x) => (x < 1e-6 ? 0 : (2 * (1 - Math.cos(2 * x))) / (PI * x)),
              part: "f",
              tone: "action",
            },
          ],
        }),
        text(520, 60, "f(x)", { part: "f", tone: "action" }),
      ],
    },
    write: {
      steps: [
        "Write the pair: cosine or sine, as the question says",
        "${e^{-kx}}$: ${\\dfrac{k}{k^2 + \\omega^2}}$ and ${\\dfrac{\\omega}{k^2 + \\omega^2}}$",
        "Hence an integral: go back, with $\\dfrac2\\pi$",
        "${\\dfrac{1}{x^2 + k^2}}$: swap $x$ and $\\omega$",
        "$f$ inside the integral: only go back",
      ],
    },
  },
  scenes: [
    {
      id: "wide",
      title: "Only half of the axis",
      lines: [
        {
          say: "Many functions live only on the right side. Time starts at zero, and a long rod starts at its end.",
          cue: "wide:given",
        },
        {
          say: "Then you don't need both kinds of waves. Mirror the function, and cosines are enough.",
          cue: "wide:given,cosine",
        },
        {
          say: "Or turn it around, and sines are enough. You may choose.",
          cue: "wide:given,sine",
        },
      ],
    },
    {
      id: "pair",
      title: "Two pairs",
      lines: [
        {
          say: "The cosine transform multiplies f by a cosine, and integrates from zero on. The sine transform does the same with a sine.",
          text: "The cosine transform multiplies $f$ by a cosine, and integrates from 0 on. The sine transform does the same with a sine.",
          cue: "pair:2",
        },
        {
          say: "The way back has the same wave, and two over pi in front.",
          text: "The way back has the same wave, and $2/\\pi$ in front.",
          cue: "pair:4",
        },
        {
          say: "Other books put a root of two over pi in both directions. Our notes keep it all on the way back.",
          text: "Other books put $\\sqrt{2/\\pi}$ in both directions. Our notes keep it all on the way back.",
          cue: "pair:5",
        },
      ],
    },
    {
      id: "power",
      title: "Start with a power of e",
      lines: [
        {
          say: "Take e to the minus two x. Integrate by parts twice, and the same integral comes back. So you can solve for it.",
          text: "Take $e^{-2x}$. Integrate by parts twice, and the same integral comes back. So you can solve for it.",
          cue: "power:1",
          formula: "\\int_0^{\\infty} e^{-2x}\\cos\\omega x\\,dx",
        },
        {
          say: "The cosine gives the number two on top. The sine gives omega on top.",
          text: "The cosine gives the number 2 on top. The sine gives $\\omega$ on top.",
          cue: "power:2",
        },
        {
          say: "Now go back. You must find the same function again.",
          cue: "power:3",
          formula: "",
        },
        {
          say: "Divide by the numbers in front, and one more integral is solved.",
          cue: "power:4",
        },
      ],
      stop: {
        question: "What is the sine transform of $e^{-5x}$, for $x > 0$?",
        say: "What is the sine transform of e to the minus five x, for x above zero?",
        choices: [
          "$\\dfrac{5}{25 + \\omega^2}$",
          "$\\dfrac{\\omega}{5 + \\omega^2}$",
          "$\\dfrac{\\omega}{25 + \\omega^2}$",
          "$\\dfrac{2\\omega}{25 + \\omega^2}$",
        ],
        answer: 2,
        because:
          "The sine puts $\\omega$ on top, and below stands $5^2 + \\omega^2$. With 5 on top it would be the cosine transform.",
      },
    },
    {
      id: "swap",
      title: "The same pair, backwards",
      lines: [
        {
          say: "Now transform one over x squared plus four. By parts will not help you here.",
          text: "Now transform $\\dfrac{1}{x^2 + 4}$. By parts will not help you here.",
          cue: "swap:second",
        },
        {
          say: "But you have seen this bell already. It was the transform of a power of e.",
          text: "But you have seen this bell already. It was the transform of a power of $e$.",
          cue: "swap:first,second",
        },
        {
          say: "So swap the names x and omega in what you found. Under an integral the names don't matter.",
          text: "So swap the names $x$ and $\\omega$ in what you found. Under an integral the names don't matter.",
          cue: "names:2",
        },
        {
          say: "Differentiate by omega, and an x comes out. That is the sine transform of x over x squared plus four.",
          text: "Differentiate by $\\omega$, and an $x$ comes out. That is the sine transform of $\\dfrac{x}{x^2 + 4}$.",
          cue: "names:4",
        },
      ],
      stop: {
        question:
          "$\\displaystyle\\int_0^{\\infty}\\dfrac{\\cos\\omega x}{x^2 + 9}\\,dx = \\dfrac\\pi6\\,e^{-3\\omega}$. What do you get for $\\displaystyle\\int_0^{\\infty}\\dfrac{x\\sin\\omega x}{x^2 + 9}\\,dx$?",
        say: "You know the cosine transform of one over x squared plus nine. What is the sine transform of x over x squared plus nine?",
        choices: [
          "$\\dfrac\\pi6\\,e^{-3\\omega}$",
          "$\\dfrac\\pi2\\,e^{-3\\omega}$",
          "$-\\dfrac\\pi2\\,e^{-3\\omega}$",
          "$\\dfrac{\\pi}{18}\\,e^{-3\\omega}$",
        ],
        answer: 1,
        because:
          "Differentiate by $\\omega$. Left: $-\\displaystyle\\int\\dfrac{x\\sin\\omega x}{x^2 + 9}\\,dx$. Right: $-3 \\cdot \\dfrac\\pi6\\,e^{-3\\omega}$. Both minus signs go away.",
      },
    },
    {
      id: "equation",
      title: "When f is what you look for",
      lines: [
        {
          say: "In an integral equation, f stands under the integral, and you want to get it out.",
          text: "In an integral equation, $f$ stands under the integral, and you want to get it out.",
          cue: "equation:known",
          formula:
            "\\int_0^{\\infty}\\! f(x)\\sin\\omega x\\,dx = \\begin{cases}1, & \\omega < 2\\\\ 0, & \\omega > 2\\end{cases}",
        },
        {
          say: "Look at the left side. It is just the sine transform of f. So the right side is F s, and it is known.",
          text: "Look at the left side. It is just the sine transform of $f$. So the right side is $F_s$, and it is known.",
          cue: "equation:known",
        },
        {
          say: "You only have to go back. The integral stops at two, because F s is zero after that.",
          text: "You only have to go back. The integral stops at 2, because $F_s$ is zero after that.",
          cue: "equation:known,f",
          formula: "f(x) = \\dfrac2\\pi\\int_0^2 \\sin\\omega x\\,d\\omega",
        },
        {
          say: "Integrate over omega, so x stays as it is, and comes below.",
          text: "Integrate over $\\omega$, so $x$ stays as it is, and comes below.",
          cue: "equation:f",
          formula: "f(x) = \\dfrac{2(1 - \\cos 2x)}{\\pi x}",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Write the pair first, there and back.",
          cue: "write:1",
        },
        {
          say: "Transform the power of e by parts. If you need an integral, go back.",
          text: "Transform the power of $e$ by parts. If you need an integral, go back.",
          cue: "write:3",
        },
        {
          say: "For a fraction with x squared, start from the power of e, and swap the names.",
          text: "For a fraction with $x^2$, start from the power of $e$, and swap the names.",
          cue: "write:4",
        },
        {
          say: "And if f is under the integral, just go back.",
          text: "And if $f$ is under the integral, just go back.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [k, w] = rand.of([
      [2, 1],
      [1, 3],
      [3, 1],
      [4, 2],
    ]);
    const a = rand.of([2, 3]);
    const speed = rand.of([0.2, 0.5]);
    const h = rand.of([3, 4, 6]);
    const long = rand.of([2, 5]);
    const c = rand.of([2, 5, 7]);
    const q = rand.of([4, 5, 6]);
    const cosine = k / (k * k + w * w);
    const bell = (PI / (2 * a)) * Math.exp(-a * speed);
    const power = k === 1 ? "e^{-x}" : `e^{-${k}x}`;
    return [
      number(
        `$f(x) = ${power}$ for $x > 0$. How big is its cosine transform $F_c(\\omega) = \\displaystyle\\int_0^{\\infty} f(x)\\cos\\omega x\\,dx$ at $\\omega = ${w}$?`,
        cosine,
        "",
        `$F_c = \\dfrac{k}{k^2 + \\omega^2} = \\dfrac{${k}}{${k * k} + ${w * w}} = ${tidy(cosine, 3)}$.`,
      ),
      number(
        `$\\displaystyle\\int_0^{\\infty}\\dfrac{\\cos\\omega x}{x^2 + a^2}\\,dx = \\dfrac{\\pi}{2a}\\,e^{-a\\omega}$. How big is $\\displaystyle\\int_0^{\\infty}\\dfrac{\\cos ${speed}x}{x^2 + ${a * a}}\\,dx$? Give three decimals.`,
        bell,
        "",
        `$a = ${a}$ and $\\omega = ${speed}$: $\\dfrac{\\pi}{${2 * a}}\\,e^{-${tidy(a * speed)}} = ${tidy(bell, 3)}$.`,
      ),
      choice(
        rand,
        `What is the sine transform of $\\dfrac{x}{x^2 + ${q * q}}$?`,
        [
          `$\\dfrac\\pi2\\,e^{-${q}\\omega}$`,
          `$\\dfrac{\\pi}{${2 * q}}\\,e^{-${q}\\omega}$`,
          `$\\dfrac{\\omega}{\\omega^2 + ${q * q}}$`,
          `$\\dfrac\\pi2\\,e^{-${q * q}\\omega}$`,
        ],
        `The cosine transform of $\\dfrac{1}{x^2 + ${q * q}}$ is $\\dfrac{\\pi}{${2 * q}}\\,e^{-${q}\\omega}$. Differentiating by $\\omega$ brings a factor ${q}, and it cancels the ${q} below.`,
      ),
      number(
        `$f(x) = ${h}$ for $0 < x < ${long}$, and 0 after that. How big is its cosine transform at $\\omega = 0$?`,
        h * long,
        "",
        `$\\cos 0 = 1$, so $F_c(0)$ is the area: $${h} \\times ${long} = ${h * long}$. The sine transform is 0 there.`,
      ),
      choice(
        rand,
        `$\\displaystyle\\int_0^{\\infty} f(x)\\cos\\omega x\\,dx = ${c}e^{-\\omega}$. What is $f(x)$, for $x > 0$?`,
        [
          `$\\dfrac{${2 * c}}{\\pi(1 + x^2)}$`,
          `$\\dfrac{${c}}{1 + x^2}$`,
          `$\\dfrac{${2 * c}x}{\\pi(1 + x^2)}$`,
          `$\\dfrac{${2 * c}}{\\pi}\\,e^{-x}$`,
        ],
        `Go back with cosine: $f = \\dfrac2\\pi\\displaystyle\\int_0^{\\infty} ${c}e^{-\\omega}\\cos\\omega x\\,d\\omega = \\dfrac{${2 * c}}{\\pi} \\cdot \\dfrac{1}{1 + x^2}$.`,
      ),
      sort(
        rand,
        "Cosine or sine transform?",
        {
          Cosine: [
            "$\\dfrac{3}{9 + \\omega^2}$, from $e^{-3x}$",
            "$f$ goes on to the left as a mirror image",
          ],
          Sine: [
            "$\\dfrac{\\omega}{9 + \\omega^2}$, from $e^{-3x}$",
            "It is 0 at $\\omega = 0$ for every $f$",
          ],
        },
        "$\\sin 0 = 0$, so the sine transform is 0 at $\\omega = 0$. The cosine transform has the area of $f$ there.",
      ),
      order(
        rand,
        "You find the cosine transform of $\\dfrac{1}{x^2 + 9}$ without a table. What comes first?",
        [
          "Take $f = e^{-3x}$, and find its cosine transform",
          "Write the way back, with $\\dfrac2\\pi$",
          "Solve for the integral with $\\dfrac{\\cos\\omega x}{9 + \\omega^2}$",
          "Swap the names $x$ and $\\omega$",
        ],
        "The result is $\\dfrac\\pi6\\,e^{-3\\omega}$. The swap works because the way back is an integral of the same kind.",
      ),
    ];
  },
  written: [
    (rand) => {
      const a = rand.of([3, 4, 5]);
      return {
        ask: `Find the Fourier cosine transform of $e^{-${a}x}$, $x > 0$. Use it to find the cosine transform of $\\dfrac{1}{x^2 + ${a * a}}$, and then the sine transform of $\\dfrac{x}{x^2 + ${a * a}}$.`,
        guide: [
          [
            1,
            "$F_c(\\omega) = \\displaystyle\\int_0^{\\infty} f(x)\\cos\\omega x\\,dx$ and $f(x) = \\dfrac2\\pi\\displaystyle\\int_0^{\\infty} F_c\\cos\\omega x\\,d\\omega$",
          ],
          [
            2,
            `By parts: $\\displaystyle\\int_0^{\\infty} e^{-${a}x}\\cos\\omega x\\,dx = \\left[\\dfrac{e^{-${a}x}(\\omega\\sin\\omega x - ${a}\\cos\\omega x)}{${a * a} + \\omega^2}\\right]_0^{\\infty} = \\dfrac{${a}}{${a * a} + \\omega^2}$`,
          ],
          [
            1,
            `Back: $\\displaystyle\\int_0^{\\infty}\\dfrac{\\cos\\omega x}{${a * a} + \\omega^2}\\,d\\omega = \\dfrac{\\pi}{${2 * a}}\\,e^{-${a}x}$`,
          ],
          [
            1,
            `Swap $x$ and $\\omega$: the cosine transform is $\\dfrac{\\pi}{${2 * a}}\\,e^{-${a}\\omega}$`,
          ],
          [
            1,
            `Differentiate by $\\omega$: the sine transform is $\\dfrac\\pi2\\,e^{-${a}\\omega}$, for $\\omega > 0$`,
          ],
        ],
      };
    },
    (rand) => {
      const a = rand.of([2, 3, 5]);
      return {
        ask: `Solve the integral equation $\\displaystyle\\int_0^{\\infty} f(x)\\sin\\omega x\\,dx = \\begin{cases} \\omega, & 0 < \\omega < ${a}\\\\ 0, & \\omega > ${a}\\end{cases}$`,
        guide: [
          [1, "The left side is the sine transform of $f$, so $F_s$ is given"],
          [
            1,
            `Back: $f(x) = \\dfrac2\\pi\\displaystyle\\int_0^{\\infty} F_s\\sin\\omega x\\,d\\omega = \\dfrac2\\pi\\int_0^{${a}} \\omega\\sin\\omega x\\,d\\omega$`,
          ],
          [
            2,
            `By parts, over $\\omega$: $\\left[-\\dfrac{\\omega\\cos\\omega x}{x} + \\dfrac{\\sin\\omega x}{x^2}\\right]_0^{${a}}$`,
          ],
          [1, `$f(x) = \\dfrac{2(\\sin ${a}x - ${a}x\\cos ${a}x)}{\\pi x^2}$`],
        ],
      };
    },
  ],
  past: {
    test: [],
    final: [
      "4255ad81-27b1-4acd-9594-a0a159f7e9a6",
      "1370f794-81fa-479e-9f91-365f2b39c2bf",
      "f40f855e-28f2-4788-a80a-ac7c7c507307",
    ],
  },
};
export default lesson;
