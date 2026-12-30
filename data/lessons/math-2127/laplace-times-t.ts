import { dot, graph, line, placeIn, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { area, axes, tidy, type Frame } from "./parts-fourier";
import { times } from "./parts-laplace";

/** The transform of sin t, and that of t sin t. */
const f = (s: number) => 1 / (s * s + 1);
const less = (s: number) => (2 * s) / (s * s + 1) ** 2;
const left: Frame = { at: [40, 90, 260, 230], x: [0, 4], y: [0, 1.25] };
const right: Frame = { at: [390, 90, 250, 230], x: [0, 4], y: [0, 0.8] };
const onLeft = placeIn(left);
/** The slope of f at one s, and the point that it gives on the right. */
const slope = (s: number, wide: number, part: string) => {
  const look = { part, only: true, tone: "action" as const };
  return [
    line(
      ...onLeft(
        Math.max(0, s - wide),
        f(s) + less(s) * (s - Math.max(0, s - wide)),
      ),
      ...onLeft(s + wide, f(s) - less(s) * wide),
      look,
    ),
    dot(...onLeft(s, f(s)), look),
    dot(...placeIn(right)(s, less(s)), look),
  ];
};

const tail: Frame = { at: [70, 60, 540, 280], x: [0, 6], y: [0, 1.2] };

const lesson: Lesson = {
  id: "laplace-times-t",
  course: "Math 2127",
  title: "Multiplying and dividing by t",
  topics: ["Differentiation and Integration of transforms"],
  asked:
    "Six of the nine finals, for 4 to 6 marks, and the class tests of 2026: prove one of the two rules, or use it on a sine or on a difference of two exponentials.",
  recap: "write",
  stages: {
    slope: {
      label:
        "Left, the transform f of s falls from one to zero. Right, the transform of t times F. Where the left curve is flat, the right one is zero. Where the left curve is steepest, the right one is highest.",
      draw: [
        graph({
          ...left,
          xName: "s",
          curves: [{ f, part: "f" }],
        }),
        graph({
          ...right,
          xName: "s",
          curves: [{ f: less, part: "times" }],
        }),
        text(200, 130, "f(s)", { part: "f" }),
        text(560, 130, "−f′(s)", { part: "times" }),
        slope(0, 0.8, "flat"),
        slope(0.577, 0.5, "steep"),
      ],
    },
    timesProof: {
      steps: [
        "${f(s) = \\displaystyle\\int_0^\\infty e^{-st}F(t)\\,dt}$",
        "${\\dfrac{df}{ds} = \\displaystyle\\int_0^\\infty (-t)\\,e^{-st}F(t)\\,dt}$",
        "So ${L\\{t\\,F(t)\\} = -f'(s)}$",
        "Once more: ${L\\{t^2F(t)\\} = (-1)^2f''(s)}$",
        "${L\\{t^nF(t)\\} = (-1)^n\\dfrac{d^nf}{ds^n}}$",
      ],
    },
    twice: {
      steps: [
        "${f(s) = \\dfrac{2}{s^2+4}}$",
        "${f'(s) = \\dfrac{-4s}{(s^2+4)^2}}$",
        "${f''(s) = \\dfrac{-4(s^2+4) + 16s^2}{(s^2+4)^3}}$",
        "${L\\{t^2\\sin 2t\\} = \\dfrac{12s^2 - 16}{(s^2+4)^3}}$",
      ],
    },
    tail: {
      label:
        "The curve f of u falls and comes close to zero. The area under it, from s to infinity, is shaded.",
      draw: [
        axes({ ...tail, xName: "u", xMarks: [[1, "s"]] }),
        area(tail, f, [1, 6, 36], { part: "area", tone: "action" }),
        graph({ ...tail, curves: [{ f, part: "f" }] }).slice(-1),
        text(190, 110, "f(u)", { part: "f" }),
        text(300, 190, "this area", {
          part: "area",
          tone: "action",
          at: "start",
        }),
      ],
    },
    overProof: {
      steps: [
        "Let ${G(t) = \\dfrac{F(t)}{t}}$. Then ${t\\,G(t) = F(t)}$",
        "By the first rule: ${-g'(s) = f(s)}$",
        "From $s$ to $\\infty$: ${g(s) - g(\\infty) = \\displaystyle\\int_s^\\infty f(u)\\,du}$",
        "$g(\\infty) = 0$, so ${L\\left\\{\\dfrac{F(t)}{t}\\right\\} = \\displaystyle\\int_s^\\infty f(u)\\,du}$",
      ],
    },
    sine: {
      steps: [
        "$F = \\sin 3t$, so ${f(u) = \\dfrac{3}{u^2+9}}$",
        "${\\displaystyle\\int_s^\\infty\\dfrac{3\\,du}{u^2+9} = \\Big[\\tan^{-1}\\dfrac u3\\Big]_s^\\infty}$",
        "${= \\dfrac\\pi2 - \\tan^{-1}\\dfrac s3 = \\tan^{-1}\\dfrac3s}$",
      ],
    },
    powers: {
      steps: [
        "${F = e^{-2t} - e^{-5t}}$, so ${f = \\dfrac{1}{u+2} - \\dfrac{1}{u+5}}$",
        "${\\Big[\\ln\\dfrac{u+2}{u+5}\\Big]_s^\\infty = \\ln 1 - \\ln\\dfrac{s+2}{s+5}}$",
        "${L\\left\\{\\dfrac{F}{t}\\right\\} = \\ln\\dfrac{s+5}{s+2}}$",
      ],
    },
    write: {
      head: ["In time", "In $s$"],
      rows: [
        ["$t\\,F(t)$", "$-f'(s)$"],
        ["$t^nF(t)$", "$(-1)^n f^{(n)}(s)$"],
        ["$\\dfrac{F(t)}{t}$", "${\\displaystyle\\int_s^\\infty f(u)\\,du}$"],
        ["$\\dfrac{\\sin at}{t}$", "$\\tan^{-1}\\dfrac as$"],
        ["$\\dfrac{e^{-at} - e^{-bt}}{t}$", "$\\ln\\dfrac{s+b}{s+a}$"],
      ],
    },
  },
  scenes: [
    {
      id: "slope",
      title: "Times t is a slope",
      lines: [
        {
          say: "This is the transform of some function F. What happens when you multiply F by t?",
          text: "This is the transform of some function $F$. What happens when you multiply $F$ by $t$?",
          cue: "slope:f",
          formula: "L\\{t\\,F(t)\\} = \\;?",
        },
        {
          say: "Look at the slope of this curve. Where it is flat, the new transform is zero.",
          cue: "slope:f,flat",
        },
        {
          say: "Where it falls fastest, the new transform is highest. So the answer is the slope, with a minus.",
          cue: "slope:f,times,steep",
          formula: "L\\{t\\,F(t)\\} = -f'(s)",
        },
      ],
    },
    {
      id: "times",
      title: "Proof and use",
      lines: [
        {
          say: "Differentiate the definition by s to prove it. Only the power of e holds an s, and it brings down minus t.",
          text: "Differentiate the definition by $s$ to prove it. Only $e^{-st}$ holds an $s$, and it brings down $-t$.",
          cue: "timesProof:3",
          formula: "",
        },
        {
          say: "Differentiate again, and you get t squared. Every step changes the sign once more.",
          text: "Differentiate again, and you get $t^2$. Every step changes the sign once more.",
          cue: "timesProof:5",
        },
        {
          say: "An example with t squared and a sine. Write the transform of the sine, and differentiate it two times.",
          text: "An example: $t^2\\sin 2t$. Write the transform of the sine, and differentiate it two times.",
          cue: "twice:3",
        },
        {
          say: "Put it over one bottom. Minus one squared is plus one, so this is the answer.",
          text: "Put it over one bottom. $(-1)^2 = 1$, so this is the answer.",
          cue: "twice:4",
        },
      ],
      stop: {
        question:
          "$L\\{\\cos 3t\\} = \\dfrac{s}{s^2+9}$. What is $L\\{t\\cos 3t\\}$?",
        say: "You see the transform of the cosine of three t. What is the transform of t times that cosine?",
        choices: [
          "$\\dfrac{s^2-9}{(s^2+9)^2}$",
          "$\\dfrac{9-s^2}{(s^2+9)^2}$",
          "$\\dfrac{6s}{(s^2+9)^2}$",
          "$\\dfrac{1}{2s}$",
        ],
        answer: 0,
        because:
          "$f' = \\dfrac{(s^2+9) - s\\cdot 2s}{(s^2+9)^2} = \\dfrac{9-s^2}{(s^2+9)^2}$, and the rule has a minus. $6s$ on top belongs to $t\\sin 3t$.",
      },
    },
    {
      id: "over",
      title: "Divide by t",
      lines: [
        {
          say: "Dividing by t is the opposite. So you integrate the transform, from s up to infinity.",
          text: "Dividing by $t$ is the opposite. So you integrate the transform, from $s$ up to $\\infty$.",
          cue: "tail:f,area",
          formula:
            "L\\left\\{\\dfrac{F(t)}{t}\\right\\} = \\displaystyle\\int_s^\\infty f(u)\\,du",
        },
        {
          say: "The proof uses the first rule. Call the quotient G. Then t times G is F.",
          text: "The proof uses the first rule. Call the quotient $G$. Then $t$ times $G$ is $F$.",
          cue: "overProof:2",
          formula: "",
        },
        {
          say: "Integrate from s to infinity. A transform is zero at infinity, so only g of s is left.",
          text: "Integrate from $s$ to $\\infty$. A transform is 0 at infinity, so only $g(s)$ is left.",
          cue: "overProof:4",
        },
        {
          say: "The rule asks that F over t has a limit at zero. Sine t over t has one. Cosine t over t has none.",
          text: "The rule asks that $F(t)/t$ has a limit at $t = 0$. $\\dfrac{\\sin t}{t}$ has one. $\\dfrac{\\cos t}{t}$ has none.",
          cue: "overProof:4",
        },
      ],
    },
    {
      id: "examples",
      title: "Two that exams like",
      lines: [
        {
          say: "The first one is sine three t over t. The integral is an inverse tangent.",
          text: "The first one is $\\dfrac{\\sin 3t}{t}$. The integral is an inverse tangent.",
          cue: "sine:2",
        },
        {
          say: "Put in both limits. Then turn the fraction over, and it gets short.",
          cue: "sine:3",
        },
        {
          say: "The second one is a difference of two powers of e. Here the integral is a logarithm.",
          text: "The second one is a difference of two powers of $e$. Here the integral is a logarithm.",
          cue: "powers:1",
        },
        {
          say: "Join both logarithms first. Alone each one is infinite, but the fraction goes to one, and its logarithm is zero.",
          text: "Join both logarithms first. Alone each one is infinite, but the fraction goes to 1, and $\\ln 1 = 0$.",
          cue: "powers:3",
        },
      ],
      stop: {
        question: "What is $L\\left\\{\\dfrac{e^{-t} - e^{-4t}}{t}\\right\\}$?",
        say: "Look at this difference of two powers, over t. What is its transform?",
        choices: [
          "$\\ln\\dfrac{s+1}{s+4}$",
          "$\\dfrac{1}{(s+1)^2} - \\dfrac{1}{(s+4)^2}$",
          "$\\ln\\dfrac{s+4}{s+1}$",
          "$\\dfrac{3}{s(s+1)(s+4)}$",
        ],
        answer: 2,
        because:
          "$\\Big[\\ln\\dfrac{u+1}{u+4}\\Big]_s^\\infty = 0 - \\ln\\dfrac{s+1}{s+4}$. Check: the function is positive, so its transform is positive too. The first choice is negative.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "For t times F, differentiate the definition, and mind the minus.",
          text: "For $t\\,F(t)$, differentiate the definition, and mind the minus.",
          cue: "write:1",
        },
        {
          say: "For t to the n, differentiate n times, and give it the sign.",
          text: "For $t^nF(t)$, differentiate $n$ times, and give it the sign.",
          cue: "write:2",
        },
        {
          say: "For F over t, integrate from s to infinity. Say that the limit at zero exists.",
          text: "For $F(t)/t$, integrate from $s$ to $\\infty$. Say that the limit at $t = 0$ exists.",
          cue: "write:3",
        },
        {
          say: "Know these last two results. They come back when you evaluate integrals.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [a, s] = rand.of([
      [1, 1],
      [2, 1],
      [1, 2],
      [2, 4],
    ]);
    const k = rand.of([2, 3, 5]);
    const [p, q, at] = rand.of([
      [1, 5, 1],
      [2, 6, 2],
      [1, 3, 2],
    ]);
    const [w, of] = rand.of([
      [3, 3],
      [1, 2],
      [2, 1],
    ]);
    const n = rand.of([3, 4]);
    const both = (2 * a * s) / (s * s + a * a) ** 2;
    const log = Math.log((at + q) / (at + p));
    const angle = Math.atan(w / of);
    return [
      number(
        `$L\\{\\sin ${times(a)}t\\} = \\dfrac{${a}}{s^2 + ${a * a}}$. How big is the transform of $t\\sin ${times(a)}t$ at $s = ${s}$?`,
        both,
        "",
        `$-f'(s) = \\dfrac{${times(2 * a)}s}{(s^2 + ${a * a})^2}$. At $s = ${s}$: $\\dfrac{${2 * a * s}}{${(s * s + a * a) ** 2}} = ${tidy(both, 3)}$.`,
      ),
      choice(
        rand,
        `What is $L\\{t^2e^{${k}t}\\}$, from $f(s) = \\dfrac{1}{s - ${k}}$?`,
        [
          `$\\dfrac{2}{(s - ${k})^3}$`,
          `$\\dfrac{-2}{(s - ${k})^3}$`,
          `$\\dfrac{1}{(s - ${k})^3}$`,
          `$\\dfrac{2}{(s - ${k})^2}$`,
        ],
        `$f' = \\dfrac{-1}{(s - ${k})^2}$ and $f'' = \\dfrac{2}{(s - ${k})^3}$. With $(-1)^2$ the sign stays.`,
      ),
      number(
        `How big is $L\\left\\{\\dfrac{e^{-${times(p)}t} - e^{-${q}t}}{t}\\right\\}$ at $s = ${at}$?`,
        log,
        "",
        `$\\ln\\dfrac{s + ${q}}{s + ${p}} = \\ln\\dfrac{${at + q}}{${at + p}} = ${tidy(log, 3)}$.`,
      ),
      number(
        `How big is $L\\left\\{\\dfrac{\\sin ${times(w)}t}{t}\\right\\}$ at $s = ${of}$? Work in radians.`,
        angle,
        "",
        `$\\displaystyle\\int_s^\\infty\\dfrac{${w === 1 ? "" : `${w}\\,`}du}{u^2 + ${w * w}} = \\tan^{-1}\\dfrac{${w}}{s}$. At $s = ${of}$ that is $\\tan^{-1}${tidy(w / of)} = ${tidy(angle, 3)}$.`,
      ),
      choice(
        rand,
        `What is $L\\{t^${n}F(t)\\}$?`,
        n === 3
          ? ["$-f'''(s)$", "$f'''(s)$", "$[-f(s)]^3$", "$\\dfrac{f(s)}{s^3}$"]
          : [
              "$f^{(4)}(s)$",
              "$-f^{(4)}(s)$",
              "$[f(s)]^4$",
              "$\\dfrac{f(s)}{s^4}$",
            ],
        `Each factor $t$ is one derivative with a minus. $(-1)^${n} = ${n === 3 ? "-1" : "1"}$.`,
      ),
      order(
        rand,
        "Prove the rule for $L\\{F(t)/t\\}$. What comes first?",
        [
          "Call $F(t)/t = G(t)$, so $F = t\\,G$",
          "Transform both sides: $f(s) = -g'(s)$",
          "Integrate from $s$ to $\\infty$",
          "Use $g(\\infty) = 0$",
          "$g(s) = \\int_s^\\infty f(u)\\,du$",
        ],
        "The rule for $t\\,G(t)$ is proved already. So the rule for the quotient is only one integration away.",
      ),
      sort(
        rand,
        "What do you do with the transform of the sine or of the power?",
        {
          Differentiate: ["$t\\sin 4t$", "$t^2e^{-t}$"],
          "Integrate from $s$ to $\\infty$": [
            "$\\dfrac{\\sin 4t}{t}$",
            "$\\dfrac{1 - e^{-t}}{t}$",
          ],
          "Divide by $s$": ["$\\int_0^t \\sin 4u\\,du$"],
        },
        "A factor $t$ is a derivative in $s$, a division by $t$ is an integral in $s$. An integral in time is only a division by $s$.",
      ),
    ];
  },
  written: [
    (rand) => {
      const a = rand.of([3, 4, 5]);
      return {
        ask: `$L\\{F(t)\\} = f(s)$. Show that $L\\{t\\,F(t)\\} = -f'(s)$, and find $L\\{t^2\\cos ${a}t\\}$.`,
        guide: [
          [
            1,
            "$f(s) = \\displaystyle\\int_0^\\infty e^{-st}F(t)\\,dt$, and differentiate under the integral",
          ],
          [
            1,
            "$f'(s) = -\\displaystyle\\int_0^\\infty e^{-st}\\,t\\,F(t)\\,dt = -L\\{t\\,F(t)\\}$",
          ],
          [
            1,
            `Used twice: $L\\{t^2\\cos ${a}t\\} = \\dfrac{d^2}{ds^2}\\left(\\dfrac{s}{s^2 + ${a * a}}\\right)$`,
          ],
          [
            1,
            `First derivative: $\\dfrac{${a * a} - s^2}{(s^2 + ${a * a})^2}$`,
          ],
          [
            1,
            `Second one: $\\dfrac{2s^3 - ${6 * a * a}s}{(s^2 + ${a * a})^3}$`,
          ],
        ],
      };
    },
    (rand) => {
      const [a, b] = rand.of([
        [1, 3],
        [2, 4],
        [2, 5],
      ]);
      return {
        ask: `Prove that $L\\left\\{\\dfrac{F(t)}{t}\\right\\} = \\displaystyle\\int_s^\\infty f(u)\\,du$. Then find $L\\left\\{\\dfrac{\\cos ${times(a)}t - \\cos ${b}t}{t}\\right\\}$.`,
        guide: [
          [1, "$G(t) = F(t)/t$, so $F = t\\,G$ and $f(s) = -g'(s)$"],
          [
            1,
            "$\\displaystyle\\int_s^\\infty f(u)\\,du = g(s) - g(\\infty) = g(s)$, because a transform is 0 at infinity",
          ],
          [
            1,
            `$f(u) = \\dfrac{u}{u^2 + ${a * a}} - \\dfrac{u}{u^2 + ${b * b}}$`,
          ],
          [
            1,
            `$\\left[\\dfrac12\\ln\\dfrac{u^2 + ${a * a}}{u^2 + ${b * b}}\\right]_s^\\infty = \\dfrac12\\ln\\dfrac{s^2 + ${b * b}}{s^2 + ${a * a}}$`,
          ],
        ],
      };
    },
  ],
  past: {
    test: [
      "c19b136a-559d-4d0d-a570-38c3fe6b3be7",
      "9bfa9924-a340-4899-a6f4-43264cdfac48",
      "dbd74f49-d644-455b-ac20-95e19ea605df",
      "fb6b5893-6c34-40b0-bc76-40a29d877056",
    ],
    final: [
      "c19b136a-559d-4d0d-a570-38c3fe6b3be7",
      "10011953-f2b3-400d-ab72-a71e21a4a292",
      "dbd74f49-d644-455b-ac20-95e19ea605df",
      "4320fd56-84c1-48e1-9a3f-8242b919ebe9",
      "29134275-7e9a-4366-a816-5e5143c23859",
      "8cb50611-ff8f-4445-b996-fa27568fe0bb",
    ],
  },
};
export default lesson;
