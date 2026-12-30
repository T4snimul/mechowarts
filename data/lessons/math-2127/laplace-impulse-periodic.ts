import { arrow, dot, graph, placeIn, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { area, axes, pieces, tidy, type Frame } from "./parts-fourier";

const blow: Frame = { at: [80, 50, 520, 290], x: [0, 2.4], y: [0, 4.6] };
const onBlow = placeIn(blow);
/** A pulse that starts at zero and has the area one. */
const pulse = (width: number, part: string) => {
  const look = { part, only: true, tone: "action" as const };
  return [
    pieces(
      blow,
      [
        [0, 1 / width],
        [width, 1 / width],
        [width, 0],
      ],
      look,
    ),
    area(blow, () => 1 / width, [0, width, Math.round(width * 22)], look),
  ];
};

const sift: Frame = { at: [70, 60, 540, 280], x: [0, 6], y: [0, 3.2] };
const smooth = (t: number) => 1.4 + 0.9 * Math.sin(0.9 * t - 0.4);
const onSift = placeIn(sift);

const train: Frame = { at: [50, 90, 580, 220], x: [0, 9.6], y: [0, 2.6] };
/** One period of a wave that repeats after three. */
const wave = (t: number) => {
  const u = ((t % 3) + 3) % 3;
  return 0.3 + 1.9 * Math.sin((Math.PI * u) / 3) * (0.45 + 0.35 * u);
};
const onOff: Frame = { at: [60, 90, 560, 220], x: [0, 6.6], y: [0, 4] };

const lesson: Lesson = {
  id: "laplace-impulse-periodic",
  course: "Math 2127",
  title: "The impulse and periodic functions",
  topics: ["Dirac delta-function", "Periodic functions"],
  chapter: "Laplace Transform",
  asked:
    "The proof for periodic functions came in three of the nine finals and in one class test, always for 5 marks. No paper in our bank asked for the impulse so far, so know its transform, and what it does in an integral.",
  recap: "write",
  stages: {
    pulses: {
      label:
        "A pulse that starts at zero. First it is one wide and one high. Then it is half as wide and twice as high, and then a quarter as wide and four high. Its area is always one.",
      draw: [
        axes({ ...blow, xName: "t", yMarks: [1, 2, 4] }),
        pulse(1, "wide"),
        pulse(0.5, "half"),
        pulse(0.25, "short"),
        text(420, 110, "area = 1", { part: "wide half short" }),
        text(...onBlow(1, -0.45), "ε", {
          part: "wide",
          only: true,
          tone: "action",
        }),
        text(...onBlow(0.5, -0.45), "ε", {
          part: "half",
          only: true,
          tone: "action",
        }),
        text(...onBlow(0.25, -0.45), "ε", {
          part: "short",
          only: true,
          tone: "action",
        }),
      ],
    },
    impulse: {
      steps: [
        "${\\dfrac1\\varepsilon\\displaystyle\\int_0^\\varepsilon e^{-st}\\,dt = \\dfrac{1 - e^{-\\varepsilon s}}{\\varepsilon s}}$",
        "${e^{-\\varepsilon s} = 1 - \\varepsilon s + \\dfrac{(\\varepsilon s)^2}{2} - \\cdots}$",
        "With ${\\varepsilon \\to 0}$: ${L\\{\\delta(t)\\} = 1}$",
        "Second shift: ${L\\{\\delta(t-a)\\} = e^{-as}}$",
      ],
    },
    sift: {
      label:
        "A smooth curve F of t. At the time a stands an arrow, the impulse. It meets the curve at the height F of a.",
      draw: [
        graph({
          ...sift,
          xName: "t",
          xMarks: [[3, "a"]],
          curves: [{ f: smooth, part: "f" }],
        }),
        arrow(...onSift(3, 0), ...onSift(3, 3), {
          part: "spike",
          tone: "action",
        }),
        dot(...onSift(3, smooth(3)), { part: "hit", tone: "action" }),
        text(360, 90, "δ(t − a)", {
          part: "spike",
          tone: "action",
          at: "start",
        }),
        text(322, 205, "F(a)", { part: "hit", tone: "action", at: "end" }),
        text(125, 258, "F(t)", { part: "f" }),
      ],
    },
    train: {
      label:
        "A wave of one hump that comes again and again. The first one, from zero to T, is marked.",
      draw: [
        axes({
          ...train,
          xName: "t",
          xMarks: [
            [3, "T"],
            [6, "2T"],
          ],
        }),
        graph({
          ...train,
          curves: [
            { f: wave, to: 2.999, part: "one", tone: "action" },
            { f: wave, from: 3, to: 5.999, part: "rest" },
            { f: wave, from: 6, to: 8.999, part: "rest" },
          ],
        }).slice(-1),
        area(train, wave, [0, 3, 16], { part: "one", tone: "soft" }),
        area(train, wave, [3, 6, 16], {
          part: "rest",
          tone: "soft",
          only: true,
        }),
        text(152, 66, "one period", { part: "one", tone: "action" }),
        text(420, 66, "e^{−sT} times it", { part: "rest", only: true }),
      ],
    },
    proof: {
      steps: [
        "${\\displaystyle\\int_0^\\infty = \\int_0^T + \\int_T^{2T} + \\int_{2T}^{3T} + \\cdots}$",
        "In the second one put $t = u + T$, and use ${F(u+T) = F(u)}$",
        "It is ${e^{-sT}\\displaystyle\\int_0^T e^{-su}F(u)\\,du}$",
        "All: ${(1 + e^{-sT} + e^{-2sT} + \\cdots)\\displaystyle\\int_0^T}$",
        "Geometric series: ${\\dfrac{1}{1 - e^{-sT}}}$",
      ],
    },
    square: {
      label:
        "A wave that is on and off. It is three from zero to one, zero from one to two, and then it repeats.",
      draw: [
        axes({ ...onOff, xName: "t", xMarks: [1, 2, 3, 4], yMarks: [3] }),
        area(onOff, () => 3, [0, 1, 7], { part: "one", tone: "soft" }),
        pieces(
          onOff,
          [
            [0, 3],
            [1, 3],
            [1, 0],
            [2, 0],
          ],
          { part: "one", tone: "action" },
        ),
        pieces(
          onOff,
          [
            [2, 0],
            [2, 3],
            [3, 3],
            [3, 0],
            [4, 0],
            [4, 3],
            [5, 3],
            [5, 0],
            [6, 0],
          ],
          { part: "rest" },
        ),
      ],
    },
    example: {
      steps: [
        "Period $T = 2$. $F = 3$ only for ${0 < t < 1}$",
        "${\\displaystyle\\int_0^1 3e^{-st}\\,dt = \\dfrac{3(1 - e^{-s})}{s}}$",
        "${1 - e^{-2s} = (1 - e^{-s})(1 + e^{-s})}$",
        "${f(s) = \\dfrac{3}{s\\,(1 + e^{-s})}}$",
      ],
    },
    write: {
      steps: [
        "Periodic: ${F(t+T) = F(t)}$ for all $t$",
        "Cut the integral into periods, and shift each one back",
        "Add the geometric series: ${\\dfrac{1}{1 - e^{-sT}}}$",
        "Problem: draw it, find $T$, integrate one period only",
        "$\\delta(t-a) \\to e^{-as}$",
      ],
    },
  },
  scenes: [
    {
      id: "blow",
      title: "A blow with a hammer",
      lines: [
        {
          say: "A hammer pushes only for a moment, but very hard. How can we write that as a function?",
          cue: "pulses:wide",
        },
        {
          say: "Take a pulse with the area one. Make it half as wide, and twice as high.",
          text: "Take a pulse with the area 1. Make it half as wide, and twice as high.",
          cue: "pulses:half",
        },
        {
          say: "Go on. It gets shorter and higher, but the area stays one. In the limit this is the Dirac delta function.",
          text: "Go on. It gets shorter and higher, but the area stays 1. In the limit this is the **Dirac delta function**.",
          cue: "pulses:short",
          formula: "\\textstyle\\int_0^\\infty \\delta(t)\\,dt = 1",
        },
        {
          say: "Transform the pulse, and let the width go to zero. What is left is one.",
          text: "Transform the pulse, and let the width go to 0. What is left is 1.",
          cue: "impulse:3",
          formula: "",
        },
        {
          say: "A blow that comes at the time a gets the factor of a delay.",
          text: "A blow that comes at the time $a$ gets the factor of a delay.",
          cue: "impulse:4",
        },
      ],
    },
    {
      id: "sift",
      title: "It picks one value",
      lines: [
        {
          say: "Now multiply the impulse by another function. It is zero everywhere else, so only the value at a counts.",
          text: "Now multiply the impulse by another function. It is 0 everywhere else, so only the value at $a$ counts.",
          cue: "sift:f,spike,hit",
          formula: "\\textstyle\\int_0^\\infty F(t)\\,\\delta(t-a)\\,dt = F(a)",
        },
        {
          say: "Check it with our transform. Put in e to the minus s t, and you get its value at a.",
          text: "Check it with our transform. Put in $F(t) = e^{-st}$, and you get its value at $a$.",
          cue: "sift:spike,hit",
          formula:
            "\\textstyle\\int_0^\\infty e^{-st}\\,\\delta(t-a)\\,dt = e^{-as}",
        },
      ],
      stop: {
        question:
          "How big is $\\displaystyle\\int_0^\\infty t^2\\,\\delta(t-3)\\,dt$?",
        say: "How big is this integral, of t squared times an impulse at three?",
        choices: ["$1$", "$3$", "$9$", "$e^{-3s}$"],
        answer: 2,
        because:
          "The impulse picks the value of $t^2$ at $t = 3$. The answer $e^{-3s}$ would need the factor $e^{-st}$ in the integral.",
      },
    },
    {
      id: "periodic",
      title: "A function that repeats",
      lines: [
        {
          say: "A periodic function repeats itself after the time capital T. That time is the period.",
          text: "A **periodic function** repeats itself after the time $T$. That time is the **period**.",
          cue: "train:one,rest",
          formula: "F(t + T) = F(t)",
        },
        {
          say: "So one piece tells you everything. Then the transform should need only this piece.",
          cue: "train:one",
        },
        {
          say: "And so it is. Integrate over one period, and divide by one minus e to the minus s T.",
          text: "And so it is. Integrate over one period, and divide by $1 - e^{-sT}$.",
          cue: "train:one",
          formula:
            "L\\{F(t)\\} = \\dfrac{\\int_0^T e^{-st}F(t)\\,dt}{1 - e^{-sT}}",
        },
      ],
    },
    {
      id: "proof",
      title: "The proof",
      lines: [
        {
          say: "This is the proof that exams want. Cut the integral into periods.",
          cue: "proof:1",
          formula: "",
        },
        {
          say: "Shift the second period back to the start. The function is the same there. Only a factor comes out.",
          cue: "train:one,rest",
          formula: "e^{-s(u+T)} = e^{-sT}\\cdot e^{-su}",
        },
        {
          say: "The third one gives this factor twice, and so on. Every period leaves the same integral.",
          cue: "proof:4",
          formula: "",
        },
        {
          say: "The factors are a geometric series. Its ratio is smaller than one, so you know the sum.",
          text: "The factors are a geometric series. Its ratio $e^{-sT}$ is smaller than 1, so you know the sum.",
          cue: "proof:5",
        },
      ],
      stop: {
        question:
          "A wave has the period 4. What stands below the fraction in its transform?",
        say: "A wave has the period four. What stands below the fraction in its transform?",
        choices: [
          "$1 + e^{-4s}$",
          "$1 - e^{4s}$",
          "$1 - e^{-s/4}$",
          "$1 - e^{-4s}$",
        ],
        answer: 3,
        because:
          "The sum $1 + x + x^2 + \\cdots$ is $\\dfrac{1}{1 - x}$, with a minus, and here $x = e^{-sT} = e^{-4s}$.",
      },
    },
    {
      id: "example",
      title: "On and off",
      lines: [
        {
          say: "A voltage is on for one second, and off for one second. Draw it first, and read off the period. It is two.",
          text: "A voltage is on for 1 s, and off for 1 s. Draw it first, and read off the period. It is 2.",
          cue: "square:one,rest",
        },
        {
          say: "Integrate one period. The second half gives nothing.",
          cue: "example:2",
        },
        {
          say: "Below, split the difference of two squares. One bracket cancels.",
          cue: "example:4",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define periodic first. Then cut the integral into periods, and shift each one back.",
          cue: "write:2",
        },
        {
          say: "The geometric series gives the fraction.",
          cue: "write:3",
        },
        {
          say: "In a problem, draw the wave, and integrate over one period only.",
          cue: "write:4",
        },
        {
          say: "And an impulse at a gives just e to the minus a s.",
          text: "And an impulse at $a$ gives just $e^{-as}$.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const at = rand.of([2, 3, 4]);
    const add = rand.of([1, 5]);
    const hit = rand.of([5, 8]);
    const late = rand.of([2, 3]);
    const high = rand.of([4, 6, 10]);
    const wide = rand.of([0.1, 0.2, 0.5]);
    const [one, period] = rand.of([
      [0.6, 1],
      [0.9, 2],
      [0.4, 0.5],
    ]);
    const share = one / (1 - Math.exp(-period));
    const alternating = high * Math.tanh(0.5);
    return [
      number(
        `How big is $\\displaystyle\\int_0^\\infty (t^2 + ${add})\\,\\delta(t - ${at})\\,dt$?`,
        at * at + add,
        "",
        `The impulse picks the value at $t = ${at}$: $${at}^2 + ${add} = ${at * at + add}$.`,
      ),
      number(
        `An impulse is a pulse with the area 1. This one is ${wide} s wide. How high is it?`,
        1 / wide,
        "",
        `Width times height is 1, so the height is $1/${wide} = ${tidy(1 / wide)}$.`,
      ),
      choice(
        rand,
        `What is $L\\{${hit}\\,\\delta(t - ${late})\\}$?`,
        [
          `$${hit}e^{-${late}s}$`,
          `$\\dfrac{${hit}e^{-${late}s}}{s}$`,
          `$\\dfrac{${hit}}{s + ${late}}$`,
          `$${hit}e^{-${late}t}$`,
        ],
        `$L\\{\\delta(t - a)\\} = e^{-as}$, and the factor stays. With $1/s$ it would be a step $${hit}\\,u(t - ${late})$.`,
      ),
      number(
        `$F(t)$ has the period ${period}. At $s = 1$, $\\displaystyle\\int_0^{${period}} e^{-st}F(t)\\,dt = ${one}$. How big is $f(1)$?`,
        share,
        "",
        `$\\dfrac{${one}}{1 - e^{-${period}}} = \\dfrac{${one}}{${tidy(1 - Math.exp(-period), 4)}} = ${tidy(share, 3)}$. The later periods add the rest.`,
      ),
      number(
        `A wave is ${high} for $0 < t < 1$ and $-${high}$ for $1 < t < 2$, and so on, with the period 2. How big is its transform at $s = 1$?`,
        alternating,
        "",
        `One period: $${high}\\,\\dfrac{(1 - e^{-s})^2}{s}$. Divided by $1 - e^{-2s}$: $\\dfrac{${high}(1 - e^{-s})}{s(1 + e^{-s})}$. At $s = 1$ that is ${tidy(alternating, 3)}.`,
      ),
      order(
        rand,
        "Prove the rule for a function with the period $T$. What comes first?",
        [
          "Write the integral from 0 to $\\infty$",
          "Cut it at $T$, $2T$, $3T$ and so on",
          "In the second piece put $t = u + T$",
          "Use $F(u + T) = F(u)$, and take out $e^{-sT}$",
          "Add up $1 + e^{-sT} + e^{-2sT} + \\cdots$",
        ],
        "Each piece is the first one times one more factor $e^{-sT}$. That makes the series geometric.",
      ),
      sort(
        rand,
        "Does $1 - e^{-sT}$ stand below in the transform?",
        {
          "Yes, it repeats": ["$|\\sin t|$", "A square wave that never ends"],
          "No, it does not": [
            "One single pulse",
            "$\\delta(t - 1)$",
            "$e^{-t}\\sin t$",
          ],
        },
        "Only what repeats forever is the sum of all periods. $e^{-t}\\sin t$ gets smaller with each swing, so $F(t + T) \\ne F(t)$.",
      ),
    ];
  },
  written: [
    (rand) => {
      const high = rand.of([2, 5]);
      const w = rand.of([2, 3]);
      return {
        ask: `Define a periodic function. $F(t)$ has the period $T$. Prove that $L\\{F(t)\\} = \\dfrac{\\int_0^T e^{-st}F(t)\\,dt}{1 - e^{-sT}}$. Use it for the half wave: $F(t) = ${high}\\sin ${w}t$ for $0 < t < \\dfrac{\\pi}{${w}}$, zero until $${w === 2 ? "\\pi" : "\\dfrac{2\\pi}{3}"}$, and then it repeats.`,
        guide: [
          [
            1,
            "$F(t + T) = F(t)$ for all $t$. The smallest such $T > 0$ is the period",
          ],
          [
            2,
            "Pieces from $nT$ to $(n+1)T$, with $t = u + nT$: each one is $e^{-nsT}\\displaystyle\\int_0^T e^{-su}F(u)\\,du$",
          ],
          [
            1,
            "$1 + e^{-sT} + e^{-2sT} + \\cdots = \\dfrac{1}{1 - e^{-sT}}$, because $e^{-sT} < 1$",
          ],
          [
            1,
            `$\\displaystyle\\int_0^{\\pi/${w}} e^{-st}\\,${high}\\sin ${w}t\\,dt = \\dfrac{${high * w}\\,(1 + e^{-\\pi s/${w}})}{s^2 + ${w * w}}$`,
          ],
          [
            1,
            `Divided by $1 - e^{-2\\pi s/${w}} = (1 - e^{-\\pi s/${w}})(1 + e^{-\\pi s/${w}})$: $f(s) = \\dfrac{${high * w}}{(s^2 + ${w * w})(1 - e^{-\\pi s/${w}})}$`,
          ],
        ],
      };
    },
  ],
  past: {
    test: ["db8fa7d4-dada-46b0-a720-db81f1a25eb6"],
    final: ["db8fa7d4-dada-46b0-a720-db81f1a25eb6"],
  },
};
export default lesson;
