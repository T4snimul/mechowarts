import { dot, graph, placeIn, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { area, axes, sinc, tidy, type Frame } from "./parts-fourier";
import { times } from "./parts-laplace";

/** The transform of sin t. */
const f = (s: number) => 1 / (s * s + 1);
const left: Frame = { at: [40, 90, 260, 230], x: [0, 5], y: [-0.15, 0.62] };
const right: Frame = { at: [400, 90, 240, 230], x: [0, 4], y: [0, 1.2] };
/** The area for one s, and the point that it is on the right. */
const at = (s: number, part: string) => {
  const look = { part, only: true, tone: "action" as const };
  const under = (t: number) => Math.exp(-s * t) * Math.sin(t);
  return [
    graph({ ...left, curves: [{ f: under, ...look }] }).slice(-1),
    area(left, under, [0, 5, 28], look),
    dot(...placeIn(right)(s, f(s)), look),
  ];
};
const swing: Frame = { at: [60, 60, 560, 270], x: [0, 16], y: [-0.35, 1.1] };

const lesson: Lesson = {
  id: "laplace-real-integrals",
  course: "Math 2127",
  title: "Integrals by Laplace transform",
  topics: ["Evaluation of integrals by Laplace Transformation"],
  asked:
    "Five of the nine finals, for 4 to 6 marks, and the class tests of 2023 and 2026. Mostly a sine over t, a difference of exponentials over t, or a factor t.",
  recap: "write",
  stages: {
    point: {
      label:
        "Left, the area under e to the minus s t times the sine of t. Right, the transform against s, with a point. The height of the point is the area on the left.",
      draw: [
        axes({ ...left, xName: "t" }),
        graph({
          ...right,
          xName: "s",
          curves: [{ f, part: "f" }],
        }),
        at(2, "two"),
        at(1, "one"),
        text(190, 60, "e^{−st} sin t", { part: "one two", tone: "action" }),
        text(560, 130, "f(s)", { part: "f" }),
        text(...placeIn(right)(1, -0.14), "1", {
          part: "one",
          only: true,
          small: true,
        }),
        text(...placeIn(right)(2, -0.14), "2", {
          part: "two",
          only: true,
          small: true,
        }),
      ],
    },
    top: {
      steps: [
        "${\\displaystyle\\int_0^\\infty t\\,e^{-t}\\sin 2t\\,dt}$",
        "Compare: ${F(t) = t\\sin 2t}$ and ${s = 1}$",
        "${L\\{t\\sin 2t\\} = -\\dfrac{d}{ds}\\,\\dfrac{2}{s^2+4}}$ ${= \\dfrac{4s}{(s^2+4)^2}}$",
        "Put in ${s = 1}$: ${\\dfrac{4}{25} = 0.16}$",
      ],
    },
    below: {
      steps: [
        "${\\displaystyle\\int_0^\\infty \\dfrac{e^{-2t}\\sin 2t}{t}\\,dt}$",
        "Compare: ${F(t) = \\dfrac{\\sin 2t}{t}}$ and ${s = 2}$",
        "${f(s) = \\displaystyle\\int_s^\\infty\\dfrac{2\\,du}{u^2+4} = \\tan^{-1}\\dfrac2s}$",
        "Put in ${s = 2}$: ${\\tan^{-1}1 = \\dfrac\\pi4}$",
      ],
    },
    bare: {
      label:
        "The curve sine t over t. It starts at one, and swings around zero with smaller and smaller waves. The area is shaded.",
      draw: [
        area(swing, sinc, [0, 15.6, 70], { part: "area", tone: "soft" }),
        graph({
          ...swing,
          xName: "t",
          yMarks: [1],
          curves: [{ f: sinc, part: "curve", tone: "action" }],
        }),
        text(260, 130, "(sin t)/t", {
          part: "curve",
          tone: "action",
          at: "start",
        }),
        text(400, 190, "area = π/2", { part: "area", at: "start" }),
      ],
    },
    zero: {
      steps: [
        "${\\displaystyle\\int_0^\\infty e^{-st}\\,\\dfrac{\\sin t}{t}\\,dt = \\dfrac\\pi2 - \\tan^{-1}s}$",
        "Let ${s \\to 0}$: ${\\displaystyle\\int_0^\\infty \\dfrac{\\sin t}{t}\\,dt = \\dfrac\\pi2}$",
        "${L\\left\\{\\dfrac{e^{-2t} - e^{-6t}}{t}\\right\\} = \\ln\\dfrac{s+6}{s+2}}$",
        "Let ${s \\to 0}$: it is ${\\ln\\dfrac62 = \\ln 3}$",
      ],
    },
    look: {
      head: ["Integral of", "$F(t)$", "$s$"],
      rows: [
        ["$e^{-4t}\\cos t$", "$\\cos t$", "4"],
        ["$t\\,e^{-t}\\sin 2t$", "$t\\sin 2t$", "1"],
        ["$e^{-2t}\\,\\dfrac{\\sin 2t}{t}$", "$\\dfrac{\\sin 2t}{t}$", "2"],
        ["$e^{-t}\\sin\\sqrt t$", "$\\sin\\sqrt t$", "1"],
        ["$\\dfrac{\\sin t}{t}$", "$\\dfrac{\\sin t}{t}$", "$\\to 0$"],
      ],
    },
    write: {
      steps: [
        "Write ${\\int_0^\\infty e^{-st}F(t)\\,dt = f(s)}$",
        "Read off $F(t)$ and $s$. The minus is already in $e^{-st}$",
        "Find $f(s)$: $t$ on top, differentiate. $t$ below, integrate",
        "Only then put in the number for $s$",
        "No power of $e$: let ${s \\to 0}$, and say so",
      ],
    },
  },
  scenes: [
    {
      id: "point",
      title: "It is a transform already",
      lines: [
        {
          say: "Here is an integral that looks hard. But look again. It is a Laplace transform, with a number in place of s.",
          text: "Here is an integral that looks hard. But look again. It is a Laplace transform, with a number in place of $s$.",
          cue: "point:one",
          formula: "\\textstyle\\int_0^\\infty e^{-t}\\sin t\\,dt",
        },
        {
          say: "Each s gives one area. So the transform at one is exactly this integral.",
          text: "Each $s$ gives one area. So the transform at $s = 1$ is exactly this integral.",
          cue: "point:one,f",
          formula: "f(1) = \\dfrac{1}{1^2 + 1} = \\dfrac12",
        },
        {
          say: "With another number in the power, you just read another point.",
          cue: "point:two,f",
          formula:
            "\\textstyle\\int_0^\\infty e^{-2t}\\sin t\\,dt = f(2) = \\tfrac15",
        },
        {
          say: "So the work is this: find F and s, find the transform, and put the number in at the end.",
          text: "So the work is this: find $F$ and $s$, find the transform, and put the number in at the end.",
          cue: "look",
          formula: "",
        },
      ],
      stop: {
        question:
          "$\\displaystyle\\int_0^\\infty t^2e^{-5t}\\cos t\\,dt$: what are $F(t)$ and $s$?",
        say: "Look at this integral. What are F of t and s?",
        choices: [
          "$F = t^2\\cos t$, $s = -5$",
          "$F = t^2\\cos t$, $s = 5$",
          "$F = \\cos t$, $s = 5$",
          "$F = t^2$, $s = 5$",
        ],
        answer: 1,
        because:
          "$e^{-st}$ holds the minus already, so $s = 5$. Everything else is $F(t)$, also the $t^2$.",
      },
    },
    {
      id: "top",
      title: "A factor t on top",
      lines: [
        {
          say: "An example with a factor t. The power says that s is one.",
          text: "An example with a factor $t$. The power says that $s = 1$.",
          cue: "top:2",
        },
        {
          say: "A factor t means minus the derivative of the transform.",
          text: "A factor $t$ means minus the derivative of the transform.",
          cue: "top:3",
        },
        {
          say: "Now put in the number. Don't do it before the derivative, because a number has no derivative left.",
          text: "Now put in the number. Don't do it before the derivative: the derivative of a number is 0.",
          cue: "top:4",
        },
      ],
    },
    {
      id: "below",
      title: "A factor t below",
      lines: [
        {
          say: "With t below, integrate the transform from s to infinity.",
          text: "With $t$ below, integrate the transform from $s$ to $\\infty$.",
          cue: "below:2",
        },
        {
          say: "A sine over t always gives an inverse tangent.",
          text: "A sine over $t$ always gives an inverse tangent.",
          cue: "below:3",
        },
        {
          say: "Put in two, and you have a quarter of pi.",
          text: "Put in $s = 2$, and you have $\\dfrac\\pi4$.",
          cue: "below:4",
        },
      ],
    },
    {
      id: "bare",
      title: "No power of e",
      lines: [
        {
          say: "This is the most famous one. It has no power of e at all.",
          text: "This is the most famous one. It has no power of $e$ at all.",
          cue: "bare:curve,area",
          formula: "\\textstyle\\int_0^\\infty \\dfrac{\\sin t}{t}\\,dt",
        },
        {
          say: "So bring one in. Then let s go to zero, and it is gone again.",
          text: "So bring one in. Then let $s \\to 0$, and it is gone again.",
          cue: "zero:1",
        },
        {
          say: "What is left is half of pi.",
          text: "What is left is $\\dfrac\\pi2$.",
          cue: "zero:2",
        },
        {
          say: "For a difference of exponentials do the same. Only the ratio of the two numbers counts.",
          cue: "zero:4",
          formula:
            "\\displaystyle\\int_0^\\infty\\dfrac{e^{-at} - e^{-bt}}{t}\\,dt = \\ln\\dfrac ba",
        },
        {
          say: "One paper wanted the sine from this formula. Put in minus i and i, and the top becomes a sine.",
          text: "One paper wanted the sine from this formula. Put in $a = -i$ and $b = i$, and the top becomes a sine.",
          cue: "bare:curve,area",
          formula:
            "\\begin{gathered}e^{it} - e^{-it} = 2i\\sin t \\\\ \\ln\\tfrac{i}{-i} = \\ln(-1) = i\\pi\\end{gathered}",
        },
      ],
      stop: {
        question:
          "How big is $\\displaystyle\\int_0^\\infty\\dfrac{\\sin 5t}{t}\\,dt$?",
        say: "Now the sine has five t in it. How big is this integral?",
        choices: [
          "$\\dfrac{5\\pi}{2}$",
          "$\\dfrac{\\pi}{10}$",
          "$\\tan^{-1}5$",
          "$\\dfrac{\\pi}{2}$",
        ],
        answer: 3,
        because:
          "$f(s) = \\tan^{-1}\\dfrac5s$, and with $s \\to 0$ it goes to $\\dfrac\\pi2$, for every positive number in the sine. $\\tan^{-1}5$ belongs to $s = 1$.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Write the definition, and compare. State F and s.",
          text: "Write the definition, and compare. State $F$ and $s$.",
          cue: "write:2",
        },
        {
          say: "Then find the transform for a general s.",
          text: "Then find the transform for a general $s$.",
          cue: "write:3",
        },
        {
          say: "Put the number in at the very end.",
          cue: "write:4",
        },
        {
          say: "If there is no power of e, let s go to zero, and write that you do so.",
          text: "If there is no power of $e$, let $s \\to 0$, and write that you do so.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [s, w] = rand.of([
      [3, 1],
      [4, 2],
      [1, 2],
    ]);
    const [p, q] = rand.of([
      [1, 1],
      [1, 2],
      [2, 1],
      [5, 4],
    ]);
    const [a, b] = rand.of([
      [1, 2],
      [2, 10],
      [1, 4],
    ]);
    const k = rand.of([3, 4, 7]);
    const at = rand.of([1, 2]);
    const n = rand.of([2, 3]);
    const cosine = (s * s - w * w) / (s * s + w * w) ** 2;
    const angle = Math.atan(q / p);
    const log = Math.log(b / a);
    const root = (Math.sqrt(Math.PI) / 2 / at ** 1.5) * Math.exp(-1 / (4 * at));
    return [
      number(
        `How big is $\\displaystyle\\int_0^\\infty t\\,e^{-${times(s)}t}\\cos ${times(w)}t\\,dt$?`,
        cosine,
        "",
        `$L\\{t\\cos ${times(w)}t\\} = \\dfrac{s^2 - ${w * w}}{(s^2 + ${w * w})^2}$. At $s = ${s}$: $\\dfrac{${s * s - w * w}}{${(s * s + w * w) ** 2}} = ${tidy(cosine, 4)}$.`,
      ),
      number(
        `How big is $\\displaystyle\\int_0^\\infty \\dfrac{e^{-${times(p)}t}\\sin ${times(q)}t}{t}\\,dt$? Work in radians.`,
        angle,
        "",
        `$L\\left\\{\\dfrac{\\sin ${times(q)}t}{t}\\right\\} = \\tan^{-1}\\dfrac{${q}}{s}$. At $s = ${p}$ that is $\\tan^{-1}${tidy(q / p)} = ${tidy(angle, 3)}$.`,
      ),
      number(
        `How big is $\\displaystyle\\int_0^\\infty \\dfrac{e^{-${times(a)}t} - e^{-${b}t}}{t}\\,dt$?`,
        log,
        "",
        `$\\ln\\dfrac{s + ${b}}{s + ${a}}$ with $s \\to 0$ is $\\ln ${b / a} = ${tidy(log, 3)}$.`,
      ),
      choice(
        rand,
        `$\\displaystyle\\int_0^\\infty \\dfrac{\\sin t}{t}\\,dt = \\dfrac\\pi2$. How big is $\\displaystyle\\int_0^\\infty \\dfrac{\\sin ${k}t}{t}\\,dt$?`,
        [
          "$\\dfrac\\pi2$",
          `$\\dfrac{${k}\\pi}{2}$`,
          `$\\dfrac{\\pi}{${2 * k}}$`,
          "$0$",
        ],
        `$\\tan^{-1}\\dfrac{${k}}{s}$ goes to $\\dfrac\\pi2$ for $s \\to 0$. Or put $x = ${k}t$: the ${k} cancels between $dt$ and $t$.`,
      ),
      number(
        `$L\\{\\sin\\sqrt t\\} = \\dfrac{\\sqrt\\pi}{2s^{3/2}}\\,e^{-1/(4s)}$. How big is $\\displaystyle\\int_0^\\infty e^{-${times(at)}t}\\sin\\sqrt t\\,dt$?`,
        root,
        "",
        `The integral is this transform at $s = ${at}$: ${tidy(root, 3)}. Nothing has to be integrated.`,
      ),
      sort(
        rand,
        "How do you get the transform that you need?",
        {
          "From the table": ["$\\int_0^\\infty e^{-3t}\\cos 2t\\,dt$"],
          "Differentiate $f(s)$": [
            `$\\int_0^\\infty t^${n}e^{-t}\\sin t\\,dt$`,
            "$\\int_0^\\infty t\\,e^{-2t}\\cos 5t\\,dt$",
          ],
          "Integrate $f(u)$ from $s$": [
            "$\\int_0^\\infty \\frac{e^{-t}\\sin 3t}{t}\\,dt$",
            "$\\int_0^\\infty \\frac{1 - \\cos t}{t}\\,e^{-t}\\,dt$",
          ],
        },
        "Look where the $t$ stands. On top it is a derivative in $s$, below it is an integral in $s$.",
      ),
      order(
        rand,
        "Evaluate $\\int_0^\\infty t\\,e^{-3t}\\sin t\\,dt$. What comes first?",
        [
          "Compare: $F(t) = t\\sin t$ and $s = 3$",
          "Write $L\\{\\sin t\\} = 1/(s^2 + 1)$",
          "Differentiate by $s$, with a minus",
          "Put in $s = 3$",
        ],
        "$\\dfrac{2s}{(s^2+1)^2}$ at $s = 3$ is $\\dfrac{6}{100} = 0.06$. With the 3 put in too early, there is nothing left to differentiate.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [p, q] = rand.of([
        [3, 3],
        [1, 2],
        [2, 5],
      ]);
      const s = rand.of([1, 2, 3]);
      const value = (6 * s * s - 2) / (s * s + 1) ** 3;
      return {
        ask: `Evaluate with the Laplace transform: (i) $\\displaystyle\\int_0^\\infty\\dfrac{e^{-${times(p)}t}\\sin ${q}t}{t}\\,dt$, (ii) $\\displaystyle\\int_0^\\infty t^2e^{-${times(s)}t}\\sin t\\,dt$.`,
        guide: [
          [
            1,
            `(i) $\\displaystyle\\int_0^\\infty e^{-st}\\,\\dfrac{\\sin ${q}t}{t}\\,dt = \\displaystyle\\int_s^\\infty\\dfrac{${q}\\,du}{u^2 + ${q * q}}$`,
          ],
          [
            1,
            `$= \\dfrac\\pi2 - \\tan^{-1}\\dfrac{s}{${q}} = \\tan^{-1}\\dfrac{${q}}{s}$`,
          ],
          [
            1,
            `With $s = ${p}$: $\\tan^{-1}${p === q ? 1 : `\\dfrac{${q}}{${p}}`.replace("\\dfrac{2}{1}", "2")} = ${tidy(Math.atan(q / p), 3)}$${p === q ? ", which is $\\pi/4$" : ""}`,
          ],
          [
            1,
            "(ii) $L\\{t^2\\sin t\\} = \\dfrac{d^2}{ds^2}\\,\\dfrac{1}{s^2+1}$",
          ],
          [1, "$= \\dfrac{6s^2 - 2}{(s^2+1)^3}$"],
          [
            1,
            `With $s = ${s}$: $\\dfrac{${6 * s * s - 2}}{${(s * s + 1) ** 3}} = ${tidy(value, 3)}$`,
          ],
        ],
      };
    },
    (rand) => {
      const [a, b] = rand.of([
        [2, 6],
        [3, 6],
        [1, 5],
      ]);
      return {
        ask: `Show that $\\displaystyle\\int_0^\\infty\\dfrac{\\cos ${times(a)}t - \\cos ${b}t}{t}\\,dt = \\ln ${b / a}$.`,
        guide: [
          [
            1,
            `$L\\{\\cos ${times(a)}t - \\cos ${b}t\\} = \\dfrac{s}{s^2 + ${a * a}} - \\dfrac{s}{s^2 + ${b * b}}$`,
          ],
          [
            1,
            "Divided by $t$: integrate this from $s$ to $\\infty$. The function has a limit at $t = 0$, it is 0",
          ],
          [
            1,
            `$\\dfrac12\\ln\\dfrac{s^2 + ${b * b}}{s^2 + ${a * a}}$, because the logarithm of the fraction is 0 at $\\infty$`,
          ],
          [
            1,
            `$s \\to 0$: $\\dfrac12\\ln\\dfrac{${b * b}}{${a * a}} = \\ln\\dfrac{${b}}{${a}}$${a === 1 ? "" : `, which is $\\ln ${b / a}$`}`,
          ],
        ],
      };
    },
  ],
  past: {
    test: [
      "aefe45a0-8d3a-43eb-b1b9-ad329c1a3992",
      "f1bd8ee7-70d6-4b05-841a-c86e1287d2bd",
      "6296b06f-b580-4361-a5c6-27bcd0426369",
    ],
    final: [
      "43b7b8b3-0205-4a8d-9d1b-5d5f5412a8c0",
      "7d7df3b3-f9e0-460e-a804-8463b6489604",
      "98bec7d4-4f9e-454d-bd4e-a36866c9558d",
      "081b1965-d731-4125-971c-828ceaac97f5",
      "8fbabb85-5f3e-4af6-a8d2-ce0b5dcf7807",
      "e45b2df6-cd80-498b-b7ca-54a982f2b83e",
    ],
  },
};
export default lesson;
