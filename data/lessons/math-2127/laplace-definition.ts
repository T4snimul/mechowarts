import { dot, graph, placeIn, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { area, axes, pieces, type Frame } from "./parts-fourier";

/** A function that grows, and its transform 2/s + 0.7/s². */
const grow = (t: number) => 2 + 0.7 * t;
const turned = (s: number) => 2 / s + 0.7 / (s * s);
const time: Frame = { at: [70, 50, 540, 290], x: [0, 6], y: [0, 5] };
const left: Frame = { at: [40, 90, 250, 220], x: [0, 5], y: [0, 2.4] };
const right: Frame = { at: [400, 90, 230, 220], x: [0, 3.4], y: [0, 6] };
const onRight = placeIn(right);
/** The area for one s, and the point that it gives on the right. */
const value = (s: number, part: string) => {
  const look = { part, only: true, tone: "action" as const };
  return [
    graph({
      ...left,
      curves: [{ f: (t) => grow(t) * Math.exp(-s * t), ...look }],
    }).slice(-1),
    area(left, (t) => grow(t) * Math.exp(-s * t), [0, 5, 26], look),
    dot(...onRight(s, turned(s)), look),
  ];
};

const slow: Frame = { at: [70, 50, 540, 300], x: [0, 4], y: [0, 8] };

const lesson: Lesson = {
  id: "laplace-definition",
  course: "Math 2127",
  title: "What a Laplace transform is",
  topics: [
    "Definition of Laplace Transform",
    "Linear properties",
    "Condition for existence of Laplace Transform",
  ],
  asked:
    "Five of the nine finals and two class tests ask for the definition, mostly in front of a proof. Three finals ask for a transform from the definition or from a series, for 3 to 5 marks a part.",
  recap: "write",
  stages: {
    area: {
      label:
        "A function that grows in time, and a dashed curve e to the minus s t that dies out. Their product goes down to zero. The area under it is shaded.",
      draw: [
        axes({ ...time, xName: "t" }),
        area(time, (t) => grow(t) * Math.exp(-t), [0, 5.6, 34], {
          part: "area",
          tone: "soft",
          only: true,
        }),
        graph({
          ...time,
          curves: [
            { f: grow, to: 4.1, part: "grow" },
            { f: (t) => Math.exp(-t), part: "tame", dashed: true },
            {
              f: (t) => grow(t) * Math.exp(-t),
              part: "both",
              tone: "action",
              only: true,
            },
          ],
        }).slice(-1),
        text(240, 95, "F(t)", { part: "grow" }),
        text(180, 270, "e^{−st}", { part: "tame", at: "start", only: true }),
        text(260, 240, "e^{−st} F(t)", {
          part: "both area",
          tone: "action",
          at: "start",
          only: true,
        }),
      ],
    },
    value: {
      label:
        "Left, the curve under which the area is measured. Right, the transform against s. A small s gives a large area and a high point, a large s gives a small area and a low point.",
      draw: [
        axes({ ...left, xName: "t" }),
        graph({
          ...right,
          xName: "s",
          curves: [{ f: turned, from: 0.55, part: "curve" }],
        }),
        text(165, 45, "area", { part: "small large" }),
        text(560, 130, "f(s)", { part: "curve small large" }),
        value(0.8, "small"),
        value(2, "large"),
      ],
    },
    power: {
      steps: [
        "${L\\{e^{at}\\} = \\displaystyle\\int_0^\\infty e^{-st}e^{at}\\,dt}$",
        "${= \\displaystyle\\int_0^\\infty e^{-(s-a)t}\\,dt}$",
        "${= \\left[\\dfrac{e^{-(s-a)t}}{-(s-a)}\\right]_0^\\infty}$",
        "${= \\dfrac{1}{s-a}}$, only if $s > a$",
      ],
    },
    wave: {
      steps: [
        "Put $ia$ in place of $a$: ${L\\{e^{iat}\\} = \\dfrac{1}{s - ia}}$",
        "${= \\dfrac{s + ia}{s^2 + a^2}}$",
        "$e^{iat} = \\cos at + i\\sin at$",
        "Real: ${L\\{\\cos at\\} = \\dfrac{s}{s^2+a^2}}$",
        "Imaginary: ${L\\{\\sin at\\} = \\dfrac{a}{s^2+a^2}}$",
      ],
    },
    pairs: {
      head: ["$F(t)$", "$f(s)$"],
      rows: [
        ["$1$", "$1/s$"],
        ["$t^n$", "$n!/s^{n+1}$"],
        ["$e^{at}$", "$1/(s-a)$"],
        ["$\\sin at$", "$a/(s^2+a^2)$"],
        ["$\\cos at$", "$s/(s^2+a^2)$"],
        [
          "$\\sinh at,\\;\\cosh at$",
          "$\\dfrac{a}{s^2-a^2},\\;\\dfrac{s}{s^2-a^2}$",
        ],
      ],
    },
    root: {
      steps: [
        "${\\sin\\sqrt t = t^{1/2} - \\dfrac{t^{3/2}}{3!} + \\dfrac{t^{5/2}}{5!} - \\cdots}$",
        "${L\\{t^n\\} = \\dfrac{\\Gamma(n+1)}{s^{n+1}}}$, ${\\;\\Gamma\\!\\left(\\tfrac32\\right) = \\dfrac{\\sqrt\\pi}{2}}$",
        "${\\dfrac{\\sqrt\\pi}{2s^{3/2}}\\left[1 - \\dfrac{1}{4s} + \\dfrac{1}{2!(4s)^2} - \\cdots\\right]}$",
        "${= \\dfrac{\\sqrt\\pi}{2s^{3/2}}\\;e^{-1/(4s)}}$",
      ],
    },
    exist: {
      label:
        "A function with one jump stays below a dashed exponential curve. A second curve, e to the t squared, soon rises above it.",
      draw: [
        axes({ ...slow, xName: "t" }),
        graph({
          ...slow,
          curves: [
            { f: (t) => 2.6 * Math.exp(0.25 * t), part: "roof", dashed: true },
            {
              f: (t) => 1.4 + 0.5 * Math.sin(3 * t),
              to: 1.8,
              part: "tame",
              tone: "action",
            },
            {
              f: (t) => 3 + 0.12 * t * t + 0.5 * Math.sin(3 * t),
              from: 1.8,
              part: "tame",
              tone: "action",
            },
            { f: (t) => Math.exp(t * t), part: "wild", only: true },
          ],
        }).slice(-1),
        pieces(
          slow,
          [
            [1.8, 1.4 + 0.5 * Math.sin(5.4)],
            [1.8, 3 + 0.12 * 3.24 + 0.5 * Math.sin(5.4)],
          ],
          { part: "tame", tone: "soft", dashed: true },
        ),
        text(450, 60, "M e^{γt}", { part: "roof", at: "end" }),
        text(480, 295, "F(t)", { part: "tame", tone: "action" }),
        text(230, 90, "e^{t²}", { part: "wild", only: true, at: "end" }),
      ],
    },
    enough: {
      points: [
        "Only finitely many jumps in ${0 \\le t \\le N}$: piecewise continuous",
        "$|F(t)| \\le Me^{\\gamma t}$ for all ${t > N}$: exponential order $\\gamma$",
        "Then $f(s)$ exists for all ${s > \\gamma}$",
        "Enough, but not needed: ${L\\{1/\\sqrt t\\} = \\sqrt{\\pi/s}}$",
      ],
    },
    write: {
      steps: [
        "${f(s) = \\displaystyle\\int_0^\\infty e^{-st}F(t)\\,dt}$",
        "Put in $F$, and join the powers of $e$",
        "Integrate, put in both limits, and say for which $s$",
        "Sums: transform each term, keep the factors",
        "Under a root: series, term by term",
      ],
    },
  },
  scenes: [
    {
      id: "area",
      title: "An area that stays finite",
      lines: [
        {
          say: "Take a function of time that keeps growing. The area under it has no end.",
          cue: "area:grow",
        },
        {
          say: "Now multiply it by this curve, which dies out.",
          cue: "area:grow,tame",
          formula: "e^{-st}\\,F(t)",
        },
        {
          say: "The product goes down to zero, and the area under it is finite.",
          cue: "area:both,area",
        },
        {
          say: "This area is the Laplace transform of F.",
          text: "This area is the **Laplace transform** of $F$.",
          cue: "area:both,area",
          formula: "L\\{F(t)\\} = \\textstyle\\int_0^\\infty e^{-st}F(t)\\,dt",
        },
        {
          say: "The time is gone, and s is left. For a small s the area is large.",
          text: "The time is gone, and $s$ is left. For a small $s$ the area is large.",
          cue: "value:small",
        },
        {
          say: "For a large s it is small. So the transform is a new function, little f of s.",
          text: "For a large $s$ it is small. So the transform is a new function, $f(s)$.",
          cue: "value:large,curve",
        },
      ],
    },
    {
      id: "hand",
      title: "From the definition",
      lines: [
        {
          say: "The most useful one is a power of e. Join the two powers, and integrate.",
          text: "The most useful one is a power of $e$. Join the two powers, and integrate.",
          cue: "power:3",
          formula: "",
        },
        {
          say: "At infinity the power is zero, but only when s is bigger than a. Write this condition too.",
          text: "At infinity the power is zero, but only when $s > a$. Write this condition too.",
          cue: "power:4",
        },
        {
          say: "With a equal to zero, you get the transform of one. It is one over s.",
          text: "With $a = 0$ you get the transform of 1. It is $1/s$.",
          cue: "power:4",
          formula: "L\\{1\\} = \\dfrac1s",
        },
        {
          say: "Now sine and cosine in one go. Put i a in place of a, and make the bottom real.",
          text: "Now sine and cosine in one go. Put $ia$ in place of $a$, and make the bottom real.",
          cue: "wave:2",
          formula: "",
        },
        {
          say: "The real part belongs to the cosine, and the other part to the sine.",
          cue: "wave:5",
        },
      ],
      stop: {
        question: "What is $L\\{e^{-4t}\\}$, and where does it exist?",
        say: "What is the transform of e to the minus four t, and where does it exist?",
        choices: [
          "$\\dfrac{1}{s-4}$ for $s > 4$",
          "$\\dfrac{1}{s+4}$ for $s > 4$",
          "$\\dfrac{1}{s+4}$ for $s > -4$",
          "$\\dfrac{4}{s+4}$ for $s > 0$",
        ],
        answer: 2,
        because:
          "Here $a = -4$. So $s - a = s + 4$, and the power $e^{-(s+4)t}$ dies out as soon as $s + 4 > 0$.",
      },
    },
    {
      id: "linear",
      title: "Linear, and a table",
      lines: [
        {
          say: "An integral of a sum is a sum of integrals. So transform each term, and keep the factors. That is linearity.",
          text: "An integral of a sum is a sum of integrals. So transform each term, and keep the factors. That is **linearity**.",
          cue: "pairs:0",
          formula: "L\\{c_1F_1 + c_2F_2\\} = c_1f_1 + c_2f_2",
        },
        {
          say: "With it, these few pairs are enough. Learn them by heart.",
          cue: "pairs",
        },
        {
          say: "A square of a sine is not in the table. First write it as a sum.",
          cue: "pairs:5",
          formula:
            "\\begin{gathered}\\sin^2 3t = \\tfrac12 - \\tfrac12\\cos 6t \\\\ \\to\\; \\tfrac{1}{2s} - \\tfrac{s}{2(s^2+36)}\\end{gathered}",
        },
      ],
    },
    {
      id: "series",
      title: "With a series",
      lines: [
        {
          say: "What about the sine of a root? Write its series, and transform it term by term.",
          cue: "root:1",
          formula: "L\\{\\sin\\sqrt t\\} = \\;?",
        },
        {
          say: "The powers are not whole numbers now. So the factorial becomes a gamma function.",
          cue: "root:2",
        },
        {
          say: "Take out the first term. What is left in the bracket is the series of a power of e.",
          text: "Take out the first term. What is left in the bracket is the series of a power of $e$.",
          cue: "root:4",
        },
        {
          say: "The Bessel function of order zero goes the same way. Its series becomes a binomial series.",
          cue: "root:4",
          formula:
            "\\begin{gathered}J_0(t) = 1 - \\tfrac{t^2}{2^2} + \\tfrac{t^4}{2^2 4^2} - \\cdots \\\\ L\\{J_0(t)\\} = \\tfrac{1}{\\sqrt{s^2+1}}\\end{gathered}",
        },
      ],
    },
    {
      id: "exist",
      title: "When it exists",
      lines: [
        {
          say: "Not every function has a transform. It may have jumps, but only finitely many in each finite interval. That is piecewise continuous.",
          cue: "exist:tame",
        },
        {
          say: "And it must stay below some exponential curve. Then we say it is of exponential order.",
          cue: "exist:roof,tame",
          formula: "|F(t)| \\le Me^{\\gamma t}",
        },
        {
          say: "e to the t squared passes every such curve. So it has no transform.",
          text: "$e^{t^2}$ passes every such curve. So it has no transform.",
          cue: "exist:wild,roof",
        },
        {
          say: "These conditions are enough, but not needed. One over root t has no limit at zero, and still has a transform.",
          text: "These conditions are enough, but not needed. $1/\\sqrt t$ has no limit at 0, and still has a transform.",
          cue: "enough",
          formula: "",
        },
      ],
      stop: {
        question: "Which function has **no** Laplace transform?",
        say: "Which function has no Laplace transform?",
        choices: ["$e^{50t}$", "$t^{50}$", "$e^{t^2}$", "$1/\\sqrt t$"],
        answer: 2,
        because:
          "$e^{t^2 - st}$ grows for every $s$, because $t^2$ beats $st$ in the end. For $e^{50t}$ just take $s > 50$.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Write the definition first. It earns marks, even when the question only wants a proof.",
          cue: "write:1",
        },
        {
          say: "Put the function in, integrate, and say for which s it holds.",
          text: "Put the function in, integrate, and say for which $s$ it holds.",
          cue: "write:3",
        },
        {
          say: "Break a sum into terms that are in the table. For a root, use a series.",
          cue: "write:5",
        },
        {
          say: "If the paper does not ask for the definition, take these pairs from the table at once.",
          cue: "pairs",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [c, d, a] = rand.of([
      [6, 4, 2],
      [3, 10, 5],
      [8, 9, 3],
    ]);
    const s = rand.of([1, 2, 4]);
    const n = rand.of([2, 3]);
    const factorial = n === 2 ? 2 : 6;
    const k = rand.of([2, 3, 4]);
    const g = rand.of([3, 5, 7]);
    const [w, at] = rand.of([
      [3, 1],
      [4, 2],
      [1, 3],
    ]);
    const tidy = (x: number) => String(Number(x.toFixed(4)));
    const sum = (3 * at + w) / (at * at + w * w);
    return [
      number(
        `$f(s) = L\\{${c}t + ${d}e^{-${a}t}\\}$. How big is $f(${s})$?`,
        c / s ** 2 + d / (s + a),
        "",
        `$f(s) = \\dfrac{${c}}{s^2} + \\dfrac{${d}}{s + ${a}}$. At $s = ${s}$ that is $${tidy(c / s ** 2)} + ${tidy(d / (s + a))} = ${tidy(c / s ** 2 + d / (s + a))}$.`,
      ),
      number(
        `$f(s) = L\\{3\\cos ${w === 1 ? "" : w}t + \\sin ${w === 1 ? "" : w}t\\}$. How big is $f(${at})$?`,
        sum,
        "",
        `$f(s) = \\dfrac{3s + ${w}}{s^2 + ${w * w}}$. At $s = ${at}$ that is $\\dfrac{${3 * at + w}}{${at * at + w * w}} = ${tidy(sum)}$.`,
      ),
      choice(
        rand,
        `What is $L\\{t^${n}\\}$?`,
        [
          `$\\dfrac{${factorial}}{s^${n + 1}}$`,
          `$\\dfrac{${factorial}}{s^${n}}$`,
          `$\\dfrac{1}{s^${n + 1}}$`,
          `$\\dfrac{${n + 1}}{s^${n + 1}}$`,
        ],
        `$L\\{t^n\\} = n!/s^{n+1}$. The power below is one higher than the power of $t$, and $${n}! = ${factorial}$.`,
      ),
      choice(
        rand,
        `What is $L\\{\\cos^2 ${k}t\\}$?`,
        [
          `$\\dfrac{1}{2s} + \\dfrac{s}{2(s^2 + ${4 * k * k})}$`,
          `$\\dfrac{s^2}{(s^2 + ${k * k})^2}$`,
          `$\\dfrac{1}{2s} + \\dfrac{s}{2(s^2 + ${k * k})}$`,
          `$\\dfrac{1}{2s} - \\dfrac{s}{2(s^2 + ${4 * k * k})}$`,
        ],
        `$\\cos^2 ${k}t = \\frac12 + \\frac12\\cos ${2 * k}t$. The transform of a product is not the product of the transforms.`,
      ),
      sort(
        rand,
        "Do the two conditions for the transform hold?",
        {
          "They hold": ["$t^{20}$", `$e^{${g}t}$`, "$\\sin 5t$"],
          "They fail": ["$e^{t^2}$", "$\\tan t$"],
        },
        "$e^{t^2}$ grows faster than every $e^{\\gamma t}$. $\\tan t$ is infinite at $\\pi/2$, so it is not piecewise continuous. $t^{20}$ grows, but slower than an exponential.",
      ),
      order(
        rand,
        `Find $L\\{e^{${g}t}\\}$ from the definition. What comes first?`,
        [
          `Write $\\int_0^\\infty e^{-st}e^{${g}t}\\,dt$`,
          `Join the powers: $e^{-(s-${g})t}$`,
          `Integrate: divide by $-(s-${g})$`,
          `Put in the limits, with $s > ${g}$`,
          `The result is $1/(s-${g})$`,
        ],
        `At $t = \\infty$ the power is 0, and at $t = 0$ it is 1. So $0 - \\dfrac{1}{-(s-${g})} = \\dfrac{1}{s-${g}}$.`,
      ),
      number(
        `The transform of $F(t) = e^{${g}t} + e^{-${k}t}$ exists for all $s > \\gamma$. How big is the smallest such $\\gamma$?`,
        g,
        "",
        `$1/(s-${g})$ needs $s > ${g}$, and $1/(s+${k})$ needs $s > -${k}$. Both together need $s > ${g}$.`,
      ),
    ];
  },
  written: [
    (rand) => {
      const a = rand.of([3, 4, 5]);
      const c = rand.of([2, 6]);
      return {
        ask: `Define the Laplace transform of $F(t)$. From the definition, find the transform of $${c} + \\sin ${a}t$.`,
        guide: [
          [
            1,
            "$L\\{F(t)\\} = \\displaystyle\\int_0^\\infty e^{-st}F(t)\\,dt = f(s)$, for each $s$ where it converges",
          ],
          [
            1,
            `$\\displaystyle\\int_0^\\infty ${c}e^{-st}\\,dt = ${c}\\left[\\dfrac{e^{-st}}{-s}\\right]_0^\\infty = \\dfrac{${c}}{s}$, for $s > 0$`,
          ],
          [
            1,
            `$\\displaystyle\\int_0^\\infty e^{-st}\\sin ${a}t\\,dt = \\left[\\dfrac{e^{-st}(-s\\sin ${a}t - ${a}\\cos ${a}t)}{s^2 + ${a * a}}\\right]_0^\\infty$, by parts twice`,
          ],
          [
            1,
            `At $\\infty$ it is 0, at 0 it is $-\\dfrac{${a}}{s^2 + ${a * a}}$. Together: $\\dfrac{${c}}{s} + \\dfrac{${a}}{s^2 + ${a * a}}$`,
          ],
        ],
      };
    },
    (rand) => {
      const a = rand.of([2, 3]);
      return {
        ask: `Show with a series that $L\\{\\sin ${a}\\sqrt t\\} = \\dfrac{${a}\\sqrt\\pi}{2s^{3/2}}\\,e^{-${a * a}/(4s)}$.`,
        guide: [
          [
            1,
            `$\\sin ${a}\\sqrt t = ${a}t^{1/2} - \\dfrac{${a ** 3}\\,t^{3/2}}{3!} + \\dfrac{${a ** 5}\\,t^{5/2}}{5!} - \\cdots$`,
          ],
          [
            1,
            "$L\\{t^n\\} = \\dfrac{\\Gamma(n+1)}{s^{n+1}}$, with $\\Gamma\\left(\\frac32\\right) = \\frac{\\sqrt\\pi}{2}$, $\\Gamma\\left(\\frac52\\right) = \\frac{3\\sqrt\\pi}{4}$, $\\Gamma\\left(\\frac72\\right) = \\frac{15\\sqrt\\pi}{8}$",
          ],
          [
            1,
            `$= \\dfrac{${a}\\sqrt\\pi}{2s^{3/2}}\\left[1 - \\dfrac{${a * a}}{4s} + \\dfrac{1}{2!}\\left(\\dfrac{${a * a}}{4s}\\right)^2 - \\cdots\\right]$`,
          ],
          [
            1,
            `The bracket is the series of $e^{-x}$ with $x = \\dfrac{${a * a}}{4s}$`,
          ],
        ],
      };
    },
  ],
  past: {
    test: ["4dba650d-9620-4c1c-ae38-f314f3c647de"],
    final: [
      "99e656ec-4f47-4d70-a6c6-6afa2123a541",
      "c3b29ef6-8d9b-4465-a838-802f93acf53e",
      "d74b7290-1f3b-45d1-a7c6-c081155b0580",
      "e465656d-930b-4e30-938c-82836a28f484",
      "991df5e1-9d0f-454c-9831-6aaf4d7e53d1",
    ],
  },
};
export default lesson;
