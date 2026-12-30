import { arrow, box, graph, placeIn, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  axes,
  haar,
  haarShape,
  knock,
  PI,
  pieces,
  tidy,
  type Frame,
} from "./parts-fourier";

const slowFirst: Frame = { at: [30, 70, 260, 110], x: [0, 10], y: [-1.2, 1.2] };
const fastFirst: Frame = { ...slowFirst, at: [30, 270, 260, 110] };
/** Two slow turns, and then eight fast ones in the same time. */
const turns = (t: number) =>
  t < 5 ? Math.sin(0.8 * PI * t) : Math.sin(3.2 * PI * (t - 5));
/** How much of the wave with the speed w is in them. */
const size = (w: number) => {
  let [c, s] = [0, 0];
  for (let i = 0; i < 400; i++) {
    const t = (i + 0.5) / 40;
    c += turns(t) * Math.cos(w * t);
    s += turns(t) * Math.sin(w * t);
  }
  return Math.hypot(c, s) / 40;
};

const mother: Frame = { at: [40, 70, 590, 270], x: [-0.6, 7], y: [-1.7, 1.7] };
const onMother = placeIn(mother);

const above: Frame = { at: [40, 45, 590, 140], x: [0, 10], y: [-1.1, 1.4] };
const onAbove = placeIn(above);
const below: Frame = { at: [40, 260, 590, 120], x: [0, 9.2], y: [-0.4, 0.4] };
const onBelow = placeIn({ ...below, x: [0, 10] });
const stretch = 0.7;

/** Where the boxes of the pairs start, and the middle of each pair. */
const PAIRS = [270, 350, 480, 560];
const MIDDLES = [350, 560];

const lesson: Lesson = {
  id: "wavelet-transform",
  course: "Math 2127",
  title: "The wavelet transform",
  topics: ["Brief Introduction of Z-Transform and Wavelet Transform"],
  asked:
    "No paper in our bank asked for wavelets so far. The syllabus wants only an introduction. So know the idea, the definition and one use, for 3 to 5 marks.",
  recap: "write",
  stages: {
    order: {
      label:
        "Left, two signals. The upper one swings slowly and then fast, the lower one fast and then slowly. Right, the size of their spectrum, which is the same for both: one top for the slow wave, and one for the fast wave.",
      draw: [
        graph({ ...slowFirst, curves: [{ f: turns, part: "first" }] }),
        text(160, 30, "slow, fast", { part: "first" }),
        graph({
          ...fastFirst,
          curves: [{ f: (t) => turns(10 - t), part: "second" }],
        }),
        text(160, 235, "fast, slow", { part: "second" }),
        graph({
          at: [370, 110, 270, 190],
          x: [0, 14],
          y: [0, 3],
          xName: "ω",
          curves: [{ f: size, part: "size", tone: "action" }],
        }),
        text(505, 60, "|F(ω)| of both", { part: "size", tone: "action" }),
      ],
    },
    haar: {
      label:
        "The Haar wavelet: one from zero to one half, and minus one from one half to one. To the right of it a copy of half the width, which is higher, and a copy of twice the width, which is lower.",
      draw: [
        axes({ ...mother, xName: "x" }),
        pieces(mother, haarShape(1, 0), { part: "mother" }),
        pieces(mother, haarShape(0.5, 2.2), { part: "copies", tone: "action" }),
        pieces(mother, haarShape(2, 4), { part: "copies", tone: "action" }),
        text(onMother(0.68, 0)[0], onMother(0, 1.4)[1], "ψ(x)", {
          part: "mother",
        }),
        text(onMother(0.75, 0)[0], onMother(0, -1.35)[1], "a = 1", {
          part: "mother",
          small: true,
        }),
        text(onMother(2.6, 0)[0], onMother(0, 1.72)[1], "a = ½", {
          part: "copies",
          tone: "action",
          small: true,
        }),
        text(onMother(5, 0)[0], onMother(0, 1.1)[1], "a = 2", {
          part: "copies",
          tone: "action",
          small: true,
        }),
      ],
    },
    slide: {
      label:
        "Above, a slow wave with a short knock at one place, and a small Haar wavelet that slides along it. Below, the result for each place: almost zero, but large around the knock.",
      draw: [
        graph({ ...above, curves: [{ f: knock, part: "signal" }] }),
        pieces(above, haarShape(stretch, 2.4), {
          part: "wavelet",
          tone: "action",
        }),
        text(onAbove(7.75, 0)[0], onAbove(0, 1.1)[1], "knock", {
          part: "signal",
        }),
        graph({
          ...below,
          at: [40, 260, 543, 120],
          curves: [
            {
              f: (b) => haar(knock, stretch, b),
              part: "result",
              tone: "action",
            },
          ],
        }),
        text(onBelow(2.6, 0)[0], onBelow(0, 0.24)[1], "W for each b", {
          part: "result",
          tone: "action",
        }),
      ],
    },
    hand: {
      label:
        "Four numbers in a row: nine, seven, three, five. Below them the means of the pairs, eight and four, and half of the differences, one and minus one.",
      draw: [
        ["9", "7", "3", "5"].map((name, i) =>
          box(PAIRS[i], 45, 80, 70, name, { part: "top" }),
        ),
        text(20, 80, "pairs", { part: "top", at: "start" }),
        ["8", "4"].map((name, i) => [
          arrow(MIDDLES[i], 118, MIDDLES[i], 166, { part: "means" }),
          box(MIDDLES[i] - 40, 170, 80, 70, name, { part: "means" }),
        ]),
        text(20, 205, "means", { part: "means", at: "start" }),
        ["1", "−1"].map((name, i) =>
          box(MIDDLES[i] - 40, 295, 80, 70, name, {
            part: "differences",
            tone: "action",
          }),
        ),
        text(20, 330, "half differences", {
          part: "differences",
          tone: "action",
          at: "start",
        }),
      ],
    },
    zoom: {
      head: ["", "Small $a$", "Large $a$"],
      rows: [
        ["Wavelet", "short and high", "long and low"],
        ["It finds", "fast details", "slow parts"],
        ["Place", "well known", "only roughly"],
      ],
    },
    compare: {
      head: ["", "Fourier", "Wavelet"],
      rows: [
        ["Made of", "waves without an end", "short waves"],
        ["Tells you", "which waves", "which, and when"],
        ["Best for", "a steady hum", "knocks and edges"],
      ],
    },
    uses: {
      points: [
        "Machines: find the moment when a gear knocks",
        "Pictures: leave out the small differences, and the file gets small",
        "Noise: take out small values, and go back",
      ],
    },
    write: {
      steps: [
        "Fourier shows which waves, but not when",
        "A wavelet is short, and its area is 0",
        "${W(a,b) = \\tfrac{1}{\\sqrt a}\\displaystyle\\int f(x)\\,\\psi\\left(\\tfrac{x - b}{a}\\right)dx}$",
        "$b$ is the place, $a$ is the width: small $a$ for fast details",
        "Name one use",
      ],
    },
  },
  scenes: [
    {
      id: "when",
      title: "Which waves, but when?",
      lines: [
        {
          say: "This signal swings slowly at first, and then fast.",
          cue: "order:first",
        },
        {
          say: "Here you have the same two waves in the other order. It sounds different.",
          cue: "order:first,second",
        },
        {
          say: "But the size of the Fourier transform is the same for both. It shows which waves are there, and not when.",
          cue: "order:first,second,size",
        },
      ],
    },
    {
      id: "short",
      title: "A wave that is short",
      lines: [
        {
          say: "So take a wave that is short. This is the simplest one, the Haar wavelet: one step up and one step down.",
          text: "So take a wave that is short. This is the simplest one, the **Haar wavelet**: one step up and one step down.",
          cue: "haar:mother",
          formula: "\\int_{-\\infty}^{\\infty} \\psi(x)\\,dx = 0",
        },
        {
          say: "Shift it by b, and stretch it by a. The root in front keeps its energy the same.",
          text: "Shift it by $b$, and stretch it by $a$. The root in front keeps its energy the same.",
          cue: "haar:mother,copies",
          formula:
            "\\dfrac{1}{\\sqrt a}\\,\\psi\\left(\\dfrac{x - b}{a}\\right)",
        },
        {
          say: "Multiply it by your signal, and integrate. This number says how well both fit at this place.",
          cue: "slide:signal,wavelet",
          formula:
            "W(a,b) = \\tfrac{1}{\\sqrt a}\\int f(x)\\,\\psi\\left(\\tfrac{x - b}{a}\\right)dx",
        },
        {
          say: "Now slide it along. A slow wave gives almost nothing. But at the knock the result jumps, so you see when it was.",
          cue: "slide:signal,wavelet,result",
        },
      ],
      stop: {
        question: "The signal is constant, $f(x) = 5$. How big is $W(a,b)$?",
        say: "The signal is five all the time. What does the wavelet transform give?",
        choices: ["5", "$5\\sqrt a$", "0", "It depends on $b$"],
        answer: 2,
        because:
          "The wavelet has the area 0. What the first half adds, the second half takes away. It only answers to changes.",
      },
    },
    {
      id: "zoom",
      title: "Near or far",
      lines: [
        {
          say: "A small a makes the wavelet short. It finds fast details, and tells you well where they are.",
          text: "A small $a$ makes the wavelet short. It finds fast details, and tells you well where they are.",
          cue: "zoom:3",
          formula: "",
        },
        {
          say: "A large a makes it long. It finds the slow parts, but the place is only roughly known. You use many values of a.",
          text: "A large $a$ makes it long. It finds the slow parts, but the place is only roughly known. You use many values of $a$.",
          cue: "zoom:3",
        },
      ],
    },
    {
      id: "hand",
      title: "By hand",
      lines: [
        {
          say: "For a list of numbers, the Haar wavelet is easy. Take pairs, and write down their means.",
          cue: "hand:top,means",
          formula: "\\dfrac{9 + 7}{2} = 8, \\quad \\dfrac{3 + 5}{2} = 4",
        },
        {
          say: "Then write half of each difference. Nothing is lost: add it to the mean, or take it away, and you are back.",
          cue: "hand:top,means,differences",
          formula: "8 + 1 = 9, \\quad 8 - 1 = 7",
        },
        {
          say: "Do the same with the means again. Each round looks at slower changes.",
          cue: "hand:means",
          formula: "\\dfrac{8 + 4}{2} = 6, \\quad \\dfrac{8 - 4}{2} = 2",
        },
      ],
      stop: {
        question:
          "A pair is 10 and 4. What are its mean and half of its difference?",
        say: "A pair is ten and four. What are its mean, and half of its difference?",
        choices: ["7 and 3", "7 and 6", "14 and 6", "3 and 7"],
        answer: 0,
        because:
          "$\\dfrac{10 + 4}{2} = 7$ and $\\dfrac{10 - 4}{2} = 3$. Test it: $7 + 3 = 10$ and $7 - 3 = 4$.",
      },
    },
    {
      id: "uses",
      title: "What it is good for",
      lines: [
        {
          say: "Put both side by side. The Fourier transform is best for things that stay the same.",
          cue: "compare:3",
          formula: "",
        },
        {
          say: "Wavelets are best for things that happen once, like a knock in a machine.",
          cue: "uses:1",
        },
        {
          say: "In a picture most differences are almost zero. Leave them out, and you hardly see it.",
          cue: "uses:3",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Start with what the Fourier transform can't tell you.",
          cue: "write:1",
        },
        {
          say: "Then say what a wavelet is, and write the definition.",
          cue: "write:3",
        },
        {
          say: "Explain a and b in words, and name a use.",
          text: "Explain $a$ and $b$ in words, and name a use.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [p, q] = rand.of([
      [12, 4],
      [9, 3],
      [15, 5],
    ]);
    const [mean, half] = rand.of([
      [6, 2],
      [9, -4],
      [11, 5],
    ]);
    const [c, d] = rand.of([
      [6, 2],
      [3, 9],
      [8, 1],
    ]);
    const [a, b] = rand.of([
      [2, 5],
      [3, 4],
      [4, 1],
    ]);
    return [
      number(
        `One Haar step on the pair ${p} and ${q}: how big is half of the difference?`,
        (p - q) / 2,
        "",
        `$\\dfrac{${p} - ${q}}{2} = ${(p - q) / 2}$, and the mean is ${(p + q) / 2}.`,
      ),
      number(
        `A pair has the mean ${mean}, and half of its difference is $${half}$. What was the second number?`,
        mean - half,
        "",
        `The first number is mean plus half difference, ${mean + half}. The second one is mean minus half difference, ${mean - half}.`,
      ),
      number(
        `$f = ${c}$ for $0 \\le x < \\frac12$, and $f = ${d}$ for $\\frac12 \\le x < 1$. How big is $W(1,0)$ with the Haar wavelet?`,
        (c - d) / 2,
        "",
        `$\\displaystyle\\int_0^{1/2} ${c}\\,dx - \\int_{1/2}^{1} ${d}\\,dx = ${tidy(c / 2)} - ${tidy(d / 2)} = ${tidy((c - d) / 2)}$.`,
      ),
      number(
        `$\\psi(x)$ is zero outside $0 \\le x < 1$. At which $x$ does $\\psi\\left(\\dfrac{x - ${b}}{${a}}\\right)$ end?`,
        a + b,
        "",
        `It ends where $\\dfrac{x - ${b}}{${a}} = 1$, so $x = ${b} + ${a} = ${a + b}$. It starts at $b = ${b}$, and is $a = ${a}$ wide.`,
      ),
      choice(
        rand,
        "Which function can be a wavelet?",
        [
          "1 from 0 to 1, $-1$ from 1 to 2, and 0 outside",
          "1 from 0 to 2, and 0 outside",
          "$\\sin x$ on the whole axis",
          "$e^{-|x|}$",
        ],
        "A wavelet has the area 0 and dies away. The block and $e^{-|x|}$ have an area, and $\\sin x$ never ends.",
      ),
      sort(
        rand,
        "Which transform fits better?",
        {
          Fourier: [
            "The steady hum of a transformer",
            "The speed of a fan that always turns alike",
          ],
          Wavelet: [
            "The moment when a gear tooth breaks",
            "Edges in a picture",
            "A short click in a recording",
          ],
        },
        "For something that stays the same, waves without an end are right. For something short, you also want to know when.",
      ),
      order(
        rand,
        "You want one value $W(a,b)$. What comes first?",
        [
          "Choose a wavelet $\\psi$",
          "Stretch it by $a$",
          "Shift it by $b$",
          "Multiply it by the signal",
          "Integrate",
        ],
        "$\\psi\\left(\\dfrac xa\\right)$ is the stretched one. Then $x - b$ moves it to its place, and the integral is the value.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "What does a wavelet transform tell you that a Fourier transform does not? Define it, explain its two variables, and name one use.",
      guide: [
        [
          1,
          "The Fourier transform integrates over all of $x$, so $|F|$ shows which waves are there, but not when. A wavelet is short, so it also shows when",
        ],
        [
          1,
          "$W(a,b) = \\dfrac{1}{\\sqrt a}\\displaystyle\\int_{-\\infty}^{\\infty} f(x)\\,\\psi\\left(\\dfrac{x-b}{a}\\right)dx$, for a complex $\\psi$ with $\\overline{\\psi}$",
        ],
        [1, "$\\int\\psi\\,dx = 0$, and $\\psi$ dies away (finite energy)"],
        [
          1,
          "$b$ shifts it to a place. $a$ stretches it: small for fast details, large for slow parts",
        ],
        [1, "One use, such as faults in machines, pictures or noise"],
      ],
    }),
    (rand) => {
      const m = rand.of([2, 3]);
      const root = rand.of([2, 4]);
      const a = root * root;
      const first = (m * (a / 2) ** 2) / 2;
      const second = (m * a * a) / 2 - first;
      return {
        ask: `The Haar wavelet is $\\psi = 1$ for $0 \\le x < \\frac12$, $\\psi = -1$ for $\\frac12 \\le x < 1$, and 0 outside. Find $W(${a}, 0)$ of the signal $f(x) = ${m}x$.`,
        guide: [
          [
            1,
            `$W(${a},0) = \\dfrac{1}{\\sqrt{${a}}}\\displaystyle\\int f(x)\\,\\psi\\left(\\dfrac{x}{${a}}\\right)dx$`,
          ],
          [
            1,
            `The stretched wavelet is 1 for $0 \\le x < ${a / 2}$, and $-1$ for $${a / 2} \\le x < ${a}$`,
          ],
          [
            1,
            `$\\displaystyle\\int_0^{${a / 2}} ${m}x\\,dx = ${first}$ and $\\displaystyle\\int_{${a / 2}}^{${a}} ${m}x\\,dx = ${second}$`,
          ],
          [
            1,
            `$W = \\dfrac{${first} - ${second}}{${root}} = ${(first - second) / root}$. It is negative, as the signal grows`,
          ],
        ],
      };
    },
  ],
  past: { test: [], final: [] },
};
export default lesson;
