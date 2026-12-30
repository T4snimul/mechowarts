import { graph, placeIn, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { axes, PI, pieces, sinc, tidy, type Frame } from "./parts-fourier";

const before: Frame = {
  at: [20, 90, 240, 220],
  x: [-2.6, 2.6],
  y: [-0.35, 1.3],
};
const after: Frame = {
  at: [340, 90, 310, 220],
  x: [-10, 10],
  y: [-0.6, 2.23],
};
const onBefore = placeIn(before);
const onAfter = placeIn(after);

const thinLeft: Frame = { at: [20, 70, 240, 250], x: [-1.6, 1.6], y: [0, 3.9] };
const flatRight: Frame = {
  at: [340, 70, 310, 250],
  x: [-10, 10],
  y: [-0.3, 1.4],
};
/** Pulses with the area 1. Each is 2a wide and 1/2a high. */
const thin = (a: number, part: string) => [
  pieces(
    thinLeft,
    [
      [-1.6, 0],
      [-a, 0],
      [-a, 0.5 / a],
      [a, 0.5 / a],
      [a, 0],
      [1.6, 0],
    ],
    { part, only: true, tone: "action" },
  ),
  graph({
    ...flatRight,
    curves: [{ f: (w) => sinc(a * w), part, only: true, tone: "action" }],
  }),
];

const lesson: Lesson = {
  id: "fourier-transform-pair",
  course: "Math 2127",
  title: "Finding a Fourier transform",
  topics: ["Fourier Transform"],
  asked:
    "In five of the nine finals from 2015 to 2024, for 4 to 12 marks, but in no class test so far. You transform a short function, and use the way back to find an integral. Parseval's identity, which three of them ask for, is in the lesson on convolution.",
  recap: "write",
  stages: {
    pulse: {
      label:
        "Left, a pulse that is 1 high, from minus one to one. Right, its transform. It is 2 high at zero, falls to zero at pi, and then swings a little.",
      draw: [
        axes(before),
        pieces(
          before,
          [
            [-2.6, 0],
            [-1, 0],
            [-1, 1],
            [1, 1],
            [1, 0],
            [2.6, 0],
          ],
          { part: "f", tone: "action" },
        ),
        text(80, 50, "f(x)", { part: "f" }),
        text(onBefore(-1, 0)[0], onBefore(0, 0)[1] + 32, "−1", { part: "f" }),
        text(onBefore(1, 0)[0], onBefore(0, 0)[1] + 32, "1", { part: "f" }),
        graph({
          ...after,
          curves: [{ f: (w) => 2 * sinc(w), part: "F", tone: "action" }],
        }),
        text(410, 50, "F(ω)", { part: "F" }),
        text(onAfter(0, 0)[0] + 22, onAfter(0, 2.1)[1], "2", {
          part: "F top",
          at: "start",
        }),
        text(onAfter(PI, 0)[0] + 22, onAfter(0, 0)[1] - 34, "π", {
          part: "F zero",
        }),
      ],
    },
    pair: {
      steps: [
        "There: ${F(\\omega) = \\displaystyle\\int_{-\\infty}^{\\infty} f(x)\\,e^{-i\\omega x}\\,dx}$",
        "Back: ${f(x) = \\dfrac{1}{2\\pi}\\displaystyle\\int_{-\\infty}^{\\infty} F(\\omega)\\,e^{i\\omega x}\\,d\\omega}$",
        "Some books put ${\\dfrac{1}{\\sqrt{2\\pi}}}$ in both, or ${e^{+i\\omega x}}$ on the way there",
      ],
    },
    calculate: {
      steps: [
        "Outside $f = 0$, so ${F = \\displaystyle\\int_{-a}^{a} e^{-i\\omega x}\\,dx}$",
        "${= \\left[\\dfrac{e^{-i\\omega x}}{-i\\omega}\\right]_{-a}^{a} = \\dfrac{e^{ia\\omega} - e^{-ia\\omega}}{i\\omega}}$",
        "${e^{i\\theta} - e^{-i\\theta} = 2i\\sin\\theta}$",
        "${F(\\omega) = \\dfrac{2\\sin a\\omega}{\\omega}}$",
      ],
    },
    thin: {
      label:
        "Left, three pulses with the same area. Each is thinner and higher than the one before. Right, their transforms. The thinner the pulse, the flatter its transform. Its height at zero stays one.",
      draw: [
        axes(thinLeft),
        axes(flatRight),
        thin(1, "wide"),
        thin(0.4, "middle"),
        thin(0.14, "thin"),
        text(75, 34, "f(x)"),
        text(410, 34, "F(ω)"),
        text(330, 375, "a = 1", { part: "wide", only: true }),
        text(330, 375, "a = 0.4", { part: "middle", only: true }),
        text(330, 375, "a = 0.14", { part: "thin", only: true }),
      ],
    },
    back: {
      steps: [
        "${1 = f(0) = \\dfrac{1}{2\\pi}\\displaystyle\\int_{-\\infty}^{\\infty}\\dfrac{2\\sin a\\omega}{\\omega}\\,d\\omega}$",
        "The inside is even: twice the half from 0",
        "${\\displaystyle\\int_0^{\\infty}\\dfrac{\\sin a\\omega}{\\omega}\\,d\\omega = \\dfrac\\pi2}$ for every $a > 0$",
      ],
    },
    even: {
      steps: [
        "${e^{-i\\omega x} = \\cos\\omega x - i\\sin\\omega x}$",
        "$f$ even: ${F = 2\\displaystyle\\int_0^{\\infty} f(x)\\cos\\omega x\\,dx}$",
        "Tent: ${2\\displaystyle\\int_0^1 (1 - x)\\cos\\omega x\\,dx}$",
        "By parts: ${F = \\dfrac{2(1 - \\cos\\omega)}{\\omega^2}}$",
      ],
    },
    table: {
      head: ["$f(x)$", "$F(\\omega)$"],
      rows: [
        ["1 for $|x| < a$", "$\\dfrac{2\\sin a\\omega}{\\omega}$"],
        [
          "$1 - |x|$ for $|x| < 1$",
          "$\\dfrac{2(1 - \\cos\\omega)}{\\omega^2}$",
        ],
        ["$e^{-a|x|}$", "$\\dfrac{2a}{a^2 + \\omega^2}$"],
        ["$\\delta(x)$", "1"],
      ],
    },
    write: {
      steps: [
        "Write the definition, there and back",
        "Keep only the range where $f$ is not zero",
        "$f$ even? Double the cosine integral",
        "Two powers of $e$ make a sine or a cosine",
        "Hence an integral? Go back, and choose $x$",
      ],
    },
  },
  scenes: [
    {
      id: "pulse",
      title: "Which waves are in it?",
      lines: [
        {
          say: "This pulse happens only once. You can still build it from waves, but you need all of them, fast and slow.",
          cue: "pulse:f",
        },
        {
          say: "The Fourier transform says how much of each wave is inside. Omega is the speed of the wave.",
          text: "The **Fourier transform** says how much of each wave is inside. $\\omega$ is the speed of the wave.",
          cue: "pulse:F",
        },
        {
          say: "Here the slow waves are strong, and the fast ones are weak. At omega equals zero you just get the area of the pulse.",
          text: "Here the slow waves are strong, and the fast ones are weak. At $\\omega = 0$ you just get the area of the pulse.",
          cue: "pulse:f,F,top",
          formula: "F(0) = \\int_{-\\infty}^{\\infty} f(x)\\,dx",
        },
      ],
    },
    {
      id: "pair",
      title: "There and back",
      lines: [
        {
          say: "Multiply f by this power of e, and integrate over the whole axis. That is the way there.",
          text: "Multiply $f$ by this power of $e$, and integrate over the whole axis. That is the way there.",
          cue: "pair:1",
        },
        {
          say: "On the way back the sign in the power changes, and one over two pi stands in front.",
          text: "On the way back the sign in the power changes, and $1/2\\pi$ stands in front.",
          cue: "pair:2",
        },
        {
          say: "This is how our class notes do it. Other books share the two pi between both. So write your definition first, and stay with it.",
          text: "This is how our class notes do it. Other books share the $2\\pi$ between both. So write your definition first, and stay with it.",
          cue: "pair:3",
        },
      ],
    },
    {
      id: "calculate",
      title: "Transform a pulse",
      lines: [
        {
          say: "Take the pulse from minus a to a. Everywhere else f is zero, so the integral runs only there.",
          text: "Take the pulse from $-a$ to $a$. Everywhere else $f$ is zero, so the integral runs only there.",
          cue: "calculate:1",
        },
        {
          say: "Integrate the power of e, and put in both limits.",
          text: "Integrate the power of $e$, and put in both limits.",
          cue: "calculate:2",
        },
        {
          say: "The difference of the two powers is a sine. The i cancels, and this is the result.",
          text: "The difference of the two powers is a sine. The $i$ cancels, and this is the result.",
          cue: "calculate:4",
        },
        {
          say: "Is f even? Then there is a shorter way. The sine part gives zero, so double the cosine integral.",
          text: "Is $f$ even? Then there is a shorter way. The sine part gives zero, so double the cosine integral.",
          cue: "even:2",
        },
        {
          say: "Here is a tent. By parts, you have it in two lines.",
          text: "Here is a tent, $1 - |x|$. By parts, you have it in two lines.",
          cue: "even:4",
        },
      ],
      stop: {
        question: "A pulse is 4 high, from $-3$ to 3. How big is $F(0)$?",
        say: "A pulse is four high, from minus three to three. How big is its transform at omega equals zero?",
        choices: ["4", "0", "12", "24"],
        answer: 3,
        because:
          "$F(0)$ is the area: $4 \\times 6 = 24$. From the formula: $\\dfrac{8\\sin 3\\omega}{\\omega} \\to 8 \\times 3$ when $\\omega \\to 0$.",
      },
    },
    {
      id: "thin",
      title: "A pulse that gets thinner",
      lines: [
        {
          say: "Now make the pulse thinner, and higher, so that its area stays one.",
          cue: "thin:wide",
          formula: "f = \\dfrac{1}{2a}, \\quad |x| < a",
        },
        {
          say: "Its transform gets wider and flatter. A short pulse needs more of the fast waves.",
          cue: "thin:middle",
          formula: "F(\\omega) = \\dfrac{\\sin a\\omega}{a\\omega}",
        },
        {
          say: "Let a go to zero. The pulse becomes endlessly high and thin. We call it the delta function.",
          text: "Let $a$ go to 0. The pulse becomes endlessly high and thin. We call it the **delta function**, $\\delta(x)$.",
          cue: "thin:thin",
          formula: "\\lim_{a \\to 0}\\dfrac{\\sin a\\omega}{a\\omega} = 1",
        },
        {
          say: "Its transform is one, for every omega. So a sudden knock holds all waves, equally strong.",
          text: "Its transform is 1, for every $\\omega$. So a sudden knock holds all waves, equally strong.",
          cue: "thin:thin",
          formula: "\\delta(x) \\;\\longrightarrow\\; 1",
        },
      ],
    },
    {
      id: "back",
      title: "An integral from the way back",
      lines: [
        {
          say: "Questions go on with the word hence. Then use the way back, and put in a good x.",
          text: 'Questions go on with the word "hence". Then use the way back, and put in a good $x$.',
          cue: "pair:2",
        },
        {
          say: "Take the pulse and x equals zero. The left side is one, and the power of e is one too.",
          text: "Take the pulse and $x = 0$. The left side is 1, and the power of $e$ is 1 too.",
          cue: "back:1",
        },
        {
          say: "So this integral is pi over two. It does not even depend on a.",
          text: "So this integral is $\\pi/2$. It does not even depend on $a$.",
          cue: "back:3",
        },
      ],
      stop: {
        question:
          "A tent has $f = 1 - |x|$ and $F = \\dfrac{2(1 - \\cos\\omega)}{\\omega^2}$. How big is $\\displaystyle\\int_{-\\infty}^{\\infty} F(\\omega)\\,d\\omega$?",
        say: "You know the tent and its transform. How big is the integral of the transform over all omega?",
        choices: ["1", "$2\\pi$", "$\\dfrac{1}{2\\pi}$", "0"],
        answer: 1,
        because:
          "Go back at $x = 0$: $f(0) = 1 = \\dfrac{1}{2\\pi}\\displaystyle\\int F\\,d\\omega$. So the integral is $2\\pi$.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Write both definitions first. Then nobody can take marks for another two pi.",
          text: "Write both definitions first. Then nobody can take marks for another $2\\pi$.",
          cue: "write:1",
        },
        {
          say: "Keep only the range where f is not zero, and say if it is even.",
          text: "Keep only the range where $f$ is not zero, and say if it is even.",
          cue: "write:3",
        },
        {
          say: "Simplify the powers of e to a sine or a cosine.",
          text: "Simplify the powers of $e$ to a sine or a cosine.",
          cue: "write:4",
        },
        {
          say: "For an integral, go back, and choose the x that fits.",
          text: "For an integral, go back, and choose the $x$ that fits.",
          cue: "write:5",
        },
        {
          say: "These four pairs are worth knowing.",
          cue: "table",
        },
      ],
    },
  ],
  practice: (rand) => {
    const h = rand.of([2, 3, 5]);
    const a = rand.of([2, 4]);
    const c = rand.of([4, 6, 10]);
    const k = rand.of([2, 3, 5]);
    const zero = rand.of([0.5, 2, 4]);
    return [
      number(
        `$f(x) = ${h}$ for $|x| < ${a}$, and 0 outside. How big is $F(0)$?`,
        2 * a * h,
        "",
        `$F(0)$ is the area of $f$: $${h} \\times ${2 * a} = ${2 * a * h}$.`,
      ),
      number(
        `The transform of a pulse from $-${zero}$ to ${zero} is $\\dfrac{2\\sin ${zero}\\omega}{\\omega}$. At which positive $\\omega$ is its first zero? Give a decimal number.`,
        PI / zero,
        "",
        `$\\sin ${zero}\\omega = 0$ first at $${zero}\\omega = \\pi$, so $\\omega = ${tidy(PI / zero, 2)}$. At $\\omega = 0$ the value is $${2 * zero}$, and not zero.`,
      ),
      choice(
        rand,
        `What is the Fourier transform of $e^{-${k}|x|}$?`,
        [
          `$\\dfrac{${2 * k}}{${k * k} + \\omega^2}$`,
          `$\\dfrac{${k}}{${k * k} + \\omega^2}$`,
          `$\\dfrac{2\\omega}{${k * k} + \\omega^2}$`,
          `$\\dfrac{${2 * k}}{${k} + \\omega^2}$`,
        ],
        `$f$ is even, so $F = 2\\displaystyle\\int_0^{\\infty} e^{-${k}x}\\cos\\omega x\\,dx = 2 \\cdot \\dfrac{${k}}{${k * k} + \\omega^2}$. Without the 2 you have only one half of the axis.`,
      ),
      number(
        `How big is $\\displaystyle\\int_0^{\\infty}\\dfrac{${c}\\sin ${a}\\omega}{\\omega}\\,d\\omega$? Give a decimal number.`,
        (c * PI) / 2,
        "",
        `$\\displaystyle\\int_0^{\\infty}\\dfrac{\\sin a\\omega}{\\omega}\\,d\\omega = \\dfrac\\pi2$ for every $a > 0$. Times ${c} it is $${tidy((c * PI) / 2, 2)}$.`,
      ),
      choice(
        rand,
        "A pulse always has the area 1. It gets thinner and thinner. What happens to its transform?",
        [
          "It becomes 1 for every $\\omega$",
          "It becomes a thin and high pulse too",
          "It becomes 0 for every $\\omega$",
          "It stays as it is",
        ],
        "$\\dfrac{\\sin a\\omega}{a\\omega} \\to 1$ when $a \\to 0$. The delta function holds every wave in the same amount.",
      ),
      sort(
        rand,
        "Does the transform have an imaginary part?",
        {
          "It is real": [
            "A pulse from $-1$ to 1",
            "$e^{-|x|}$",
            "$1 - |x|$ for $|x| < 1$",
          ],
          "It has one": [
            "A pulse from 0 to 2",
            "$e^{-x}$ for $x > 0$, and 0 before",
          ],
        },
        "$-i\\sin\\omega x$ makes the imaginary part. It vanishes only when $f$ is even.",
      ),
      order(
        rand,
        "Transform a pulse from $-a$ to $a$. What comes first?",
        [
          "Write $F = \\int f(x)\\,e^{-i\\omega x}\\,dx$ over the whole axis",
          "Keep only the part from $-a$ to $a$",
          "Integrate the power of $e$, and put in the limits",
          "Use $e^{i\\theta} - e^{-i\\theta} = 2i\\sin\\theta$",
        ],
        "The result is $\\dfrac{2\\sin a\\omega}{\\omega}$. The value at $\\omega = 0$ is the limit, $2a$.",
      ),
    ];
  },
  written: [
    (rand) => {
      const a = rand.of([2, 3]);
      return {
        ask: `Find the Fourier transform of $f(x) = \\begin{cases} ${a * a} - x^2, & |x| < ${a}\\\\ 0, & |x| > ${a}\\end{cases}$. Hence find $\\displaystyle\\int_0^{\\infty}\\dfrac{\\sin ${a}\\omega - ${a}\\omega\\cos ${a}\\omega}{\\omega^3}\\,d\\omega$.`,
        guide: [
          [
            1,
            `$F(\\omega) = \\displaystyle\\int_{-\\infty}^{\\infty} f(x)\\,e^{-i\\omega x}\\,dx$. $f$ is even, so $F = 2\\displaystyle\\int_0^{${a}} (${a * a} - x^2)\\cos\\omega x\\,dx$`,
          ],
          [
            2,
            `By parts twice: $2\\left[(${a * a} - x^2)\\dfrac{\\sin\\omega x}{\\omega} - 2x\\dfrac{\\cos\\omega x}{\\omega^2} + 2\\dfrac{\\sin\\omega x}{\\omega^3}\\right]_0^{${a}}$`,
          ],
          [
            1,
            `$F(\\omega) = \\dfrac{4(\\sin ${a}\\omega - ${a}\\omega\\cos ${a}\\omega)}{\\omega^3}$`,
          ],
          [
            1,
            `Back at $x = 0$: $${a * a} = f(0) = \\dfrac{1}{2\\pi}\\displaystyle\\int_{-\\infty}^{\\infty} F\\,d\\omega = \\dfrac1\\pi\\int_0^{\\infty} F\\,d\\omega$, because $F$ is even`,
          ],
          [
            1,
            `So the integral is $\\dfrac{${a * a}\\pi}{4}${a === 2 ? " = \\pi" : ""}$`,
          ],
        ],
      };
    },
    (rand) => {
      const k = rand.of([2, 3, 4]);
      const c = rand.of([1, 2]);
      const by = c === 1 ? "" : String(c);
      return {
        ask: `$f(x) = e^{-${k}x}$ for $0 < x < ${c}$, and $f(x) = 0$ outside. Find its Fourier transform. What does it become when the end of the range goes from ${c} to infinity?`,
        guide: [
          [
            1,
            "$F(\\omega) = \\displaystyle\\int_{-\\infty}^{\\infty} f(x)\\,e^{-i\\omega x}\\,dx$",
          ],
          [1, `$= \\displaystyle\\int_0^{${c}} e^{-(${k} + i\\omega)x}\\,dx$`],
          [
            1,
            `$= \\left[\\dfrac{e^{-(${k} + i\\omega)x}}{-(${k} + i\\omega)}\\right]_0^{${c}} = \\dfrac{1 - e^{-${by}(${k} + i\\omega)}}{${k} + i\\omega}$`,
          ],
          [
            1,
            `The power dies away, because $|e^{-(${k} + i\\omega)x}| = e^{-${k}x}$. So $F = \\dfrac{1}{${k} + i\\omega}$`,
          ],
        ],
      };
    },
  ],
  past: {
    test: [],
    final: [
      "0b6fb1a1-c7ce-4131-b82a-81d220074770",
      "927ed002-42ae-4b44-b4b4-13b95ab2e457",
      "b20c46ed-a3aa-42c6-a3ce-ddb43b5c21a4",
    ],
  },
};
export default lesson;
