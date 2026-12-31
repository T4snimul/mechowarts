import { graph, line, path, placeIn, text } from "@/lib/lessons/draw";
import { choice, number, order } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { mark, tidy, type Frame } from "./parts-math-a";
import { hatch, humpFrame, hump, HUMP_MEAN } from "./parts-math1127-b";

const [left, top] = placeIn(humpFrame)(0, HUMP_MEAN);
const [right, floor] = placeIn(humpFrame)(4, 0);
/** Where the hump is as high as its mean value. */
const [c1, c2] = [2 - Math.sqrt(4 / 3), 2 + Math.sqrt(4 / 3)];

const square: Frame = { at: [110, 40, 460, 300], x: [0, 3.4], y: [0, 10] };
const [sl, st] = placeIn(square)(0, 3);
const [sr, sf] = placeIn(square)(3, 0);

const lesson: Lesson = {
  id: "integral-mean-value",
  course: "Math 1127",
  title: "Mean value theorems for integrals",
  topics: ["Mean value theorems"],
  asked:
    "The bank has no Math 1127 question yet. This is standard first-year depth: state and prove the first theorem, or use it to show between which limits an integral lies, for 4 to 6 marks.",
  recap: "write",
  stages: {
    hump: {
      label:
        "A curve like a hump over the interval from a to b. A rectangle over the same interval has the same area. Its height is the mean value of the function.",
      draw: [
        graph({
          ...humpFrame,
          xMarks: [
            [0.02, "a"],
            [4, "b"],
          ],
          curves: [{ f: hump, to: 4, part: "curve" }],
        }),
        hatch(humpFrame, hump, 0, 4, { part: "area", gap: 18 }),
        path(`M${left} ${floor}V${top}H${right}V${floor}`, {
          part: "box",
          tone: "action",
        }),
        text(right + 14, top, "level", {
          part: "box",
          tone: "action",
          at: "start",
        }),
        [c1, c2].map((c) => [
          mark(humpFrame, c, hump(c), { part: "point", tone: "action" }),
          line(
            placeIn(humpFrame)(c, 0)[0],
            floor,
            placeIn(humpFrame)(c, 0)[0],
            top,
            { part: "point", tone: "action", dashed: true },
          ),
        ]),
        text(placeIn(humpFrame)(c1, 0)[0], floor + 28, "ξ", {
          part: "point",
          tone: "action",
          only: true,
        }),
        text(placeIn(humpFrame)(c2, 0)[0], floor + 28, "ξ", {
          part: "point",
          tone: "action",
          only: true,
        }),
      ],
    },
    limits: {
      label:
        "The same hump between two level lines. The lower one is at the smallest value m, the upper one at the greatest value M.",
      draw: [
        graph({
          ...humpFrame,
          xMarks: [
            [0.02, "a"],
            [4, "b"],
          ],
          curves: [{ f: hump, to: 4, part: "curve" }],
        }),
        hatch(humpFrame, hump, 0, 4, { part: "curve", gap: 18 }),
        path(`M${left} ${placeIn(humpFrame)(0, 1)[1]}H${right}V${floor}`, {
          part: "low",
          tone: "action",
        }),
        path(`M${left} ${placeIn(humpFrame)(0, 5)[1]}H${right}V${floor}`, {
          part: "high",
          tone: "action",
        }),
        text(right + 16, placeIn(humpFrame)(0, 1)[1], "m", {
          part: "low",
          tone: "action",
          at: "start",
        }),
        text(right + 16, placeIn(humpFrame)(0, 5)[1], "M", {
          part: "high",
          tone: "action",
          at: "start",
        }),
      ],
    },
    proof: {
      steps: [
        "$f$ is continuous on $[a,b]$: it has a smallest value $m$ and a greatest $M$",
        "${m(b-a) \\le \\displaystyle\\int_a^b f\\,dx \\le M(b-a)}$",
        "So ${\\mu = \\dfrac{1}{b-a}\\displaystyle\\int_a^b f\\,dx}$ lies from $m$ to $M$",
        "A continuous $f$ takes every value in between: ${f(\\xi) = \\mu}$",
      ],
    },
    square: {
      label:
        "The curve x squared from zero to three. A rectangle of the height three has the same area. The curve has this height at x equals root three.",
      draw: [
        graph({
          ...square,
          xMarks: [[Math.sqrt(3), "√3"], 3],
          yMarks: [3, 9],
          curves: [{ f: (x) => x * x, to: 3.1, part: "curve" }],
        }),
        hatch(square, (x) => x * x, 0, 3, { part: "curve", gap: 18 }),
        path(`M${sl} ${st}H${sr}V${sf}`, { part: "box", tone: "action" }),
        mark(square, Math.sqrt(3), 3, { part: "box", tone: "action" }),
      ],
    },
    weight: {
      steps: [
        "$I = \\displaystyle\\int_0^1\\dfrac{x^2}{1+x}\\,dx$. Take ${\\varphi = x^2 \\ge 0}$, ${f = \\dfrac{1}{1+x}}$",
        "$\\displaystyle\\int_0^1 x^2\\,dx = \\dfrac13$, so ${I = \\dfrac{1}{3(1+\\xi)}}$",
        "$\\xi$ from 0 to 1: $\\dfrac16 \\le I \\le \\dfrac13$",
        "Check: exactly ${I = \\ln 2 - \\dfrac12 = 0.193}$",
      ],
    },
    forms: {
      points: [
        "First: ${\\int_a^b f\\,dx = (b-a)f(\\xi)}$, $f$ continuous",
        "With a weight: ${\\int_a^b f\\varphi\\,dx = f(\\xi)\\int_a^b\\varphi\\,dx}$, if also $\\varphi$ keeps its sign",
        "Second: $\\int_a^b f\\varphi\\,dx$ ${= \\varphi(a)\\int_a^\\xi f\\,dx + \\varphi(b)\\int_\\xi^b f\\,dx}$, if $\\varphi$ only rises or only falls",
      ],
    },
    write: {
      steps: [
        "${\\int_a^b f\\,dx = (b-a)\\,f(\\xi)}$, with ${a \\le \\xi \\le b}$ and $f$ continuous",
        "Mean value: ${\\dfrac{1}{b-a}\\displaystyle\\int_a^b f\\,dx}$",
        "Proof: between ${m(b-a)}$ and ${M(b-a)}$, then $f$ takes every value in between",
        "With a weight that keeps its sign: ${f(\\xi)\\int_a^b\\varphi\\,dx}$",
      ],
    },
  },
  scenes: [
    {
      id: "hump",
      title: "Level the hump",
      lines: [
        {
          say: "Think of this curve as a wave of water in a glass tank. The area is the amount of water.",
          cue: "hump:curve,area",
          formula: "\\int_a^b f(x)\\,dx",
        },
        {
          say: "Let the water become calm. The hump fills the low places, and the surface is level.",
          cue: "hump:curve,box",
        },
        {
          say: "The level is the mean value of f. The rectangle has the same area as the wave.",
          text: "The level is the **mean value** of $f$. The rectangle has the same area as the wave.",
          cue: "hump:area,box",
          formula: "\\mu = \\dfrac{1}{b-a}\\int_a^b f(x)\\,dx",
        },
        {
          say: "And somewhere the wave had exactly this height. We call that place xi. Here there are even two.",
          text: "And somewhere the wave had exactly this height. We call that place $\\xi$. Here there are even two.",
          cue: "hump:curve,box,point",
          formula: "\\int_a^b f(x)\\,dx = (b-a)\\,f(\\xi)",
        },
      ],
    },
    {
      id: "proof",
      title: "Why it is true",
      lines: [
        {
          say: "Take the lowest value m and the greatest value M on the interval.",
          text: "Take the lowest value $m$ and the greatest value $M$ on the interval.",
          cue: "limits:low,high,curve",
          formula: "",
        },
        {
          say: "The area is more than the low rectangle, and less than the high one.",
          cue: "limits:low,high,curve",
          formula: "m(b-a) \\le \\int_a^b f\\,dx \\le M(b-a)",
        },
        {
          say: "Divide by b minus a. So the mean value lies between m and M.",
          text: "Divide by $b - a$. So the mean value lies between $m$ and $M$.",
          cue: "proof:3",
          formula: "",
        },
        {
          say: "A continuous function can't jump over a value. So it takes the mean value at some xi.",
          text: "A continuous function can't jump over a value. So it takes the mean value at some $\\xi$.",
          cue: "proof:4",
        },
      ],
      stop: {
        question:
          "$f$ is continuous, with values from 2 to 5 on $[0, 4]$. What do you know about its integral from 0 to 4?",
        say: "f is continuous, with values from two to five on an interval of length four. What do you know about its integral?",
        choices: [
          "It is between $2$ and $5$",
          "It is exactly $14$",
          "It is between $0$ and $20$, but nothing more",
          "It is between $8$ and $20$",
        ],
        answer: 3,
        because:
          "Multiply the smallest and the greatest value by the length 4. The mean value is between 2 and 5, but it need not be the middle.",
      },
    },
    {
      id: "square",
      title: "One example",
      lines: [
        {
          say: "Take x squared from zero to three. The integral is nine.",
          text: "Take $x^2$ from 0 to 3. The integral is 9.",
          cue: "square:curve",
          formula: "\\int_0^3 x^2\\,dx = 9",
        },
        {
          say: "Divide by the length, three. The mean value is three.",
          text: "Divide by the length, 3. The mean value is 3.",
          cue: "square:box",
          formula: "\\mu = \\dfrac{9}{3} = 3",
        },
        {
          say: "Now solve f of xi equals three. That gives root three, and it lies in the interval.",
          text: "Now solve $f(\\xi) = 3$. That gives $\\xi = \\sqrt3$, and it lies in the interval.",
          cue: "square:curve,box",
          formula: "\\xi^2 = 3 \\Rightarrow \\xi = 1.73",
        },
      ],
      stop: {
        question: "What is the mean value of $f(x) = 2x$ on $[1, 5]$?",
        say: "What is the mean value of f of x equals two x, from one to five?",
        choices: ["$6$", "$24$", "$5$", "$8$"],
        answer: 0,
        because:
          "The integral is $5^2 - 1^2 = 24$. Divide by the length $4$: the mean value is 6. For a straight line this is the value in the middle, at $x = 3$.",
      },
    },
    {
      id: "weight",
      title: "With a weight",
      lines: [
        {
          say: "Often a second function stands beside f, like a weight. If it never changes its sign, f of xi may go in front.",
          text: "Often a second function $\\varphi$ stands beside $f$, like a weight. If it never changes its sign, $f(\\xi)$ may go in front.",
          cue: "forms:2",
          formula: "",
        },
        {
          say: "That is good for estimates. This integral is hard to guess. But x squared alone is easy.",
          text: "That is good for estimates. This integral is hard to guess. But $x^2$ alone is easy.",
          cue: "weight:2",
        },
        {
          say: "Xi is somewhere from zero to one. So the integral lies between one sixth and one third.",
          text: "$\\xi$ is somewhere from 0 to 1. So the integral lies between $\\frac16$ and $\\frac13$.",
          cue: "weight:4",
        },
        {
          say: "There is a second mean value theorem, for a weight that only rises or only falls. Learn its statement.",
          text: "There is a **second** mean value theorem, for a weight that only rises or only falls. Learn its statement.",
          cue: "forms:3",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "State the theorem with its condition: f is continuous on the closed interval.",
          text: "State the theorem with its condition: $f$ is continuous on the closed interval.",
          cue: "write:1",
          formula: "",
        },
        {
          say: "The mean value is the integral divided by the length.",
          cue: "write:2",
        },
        {
          say: "Prove it with the two rectangles, and with the values in between.",
          cue: "write:3",
        },
        {
          say: "For an estimate, keep the easy part as the weight, and take f at its smallest and greatest value.",
          text: "For an estimate, keep the easy part as the weight, and take $f$ at its smallest and greatest value.",
          cue: "write:4",
        },
      ],
    },
  ],
  practice: (rand) => {
    const a = rand.of([3, 6, 9]);
    const c = rand.of([1, 2, 5]);
    const len = rand.of([2, 4, 5]);
    const amp = rand.of([5, 10, 12]);
    const [b, body, biggest] = rand.of([
      [2, "1+x^3", 3],
      [1, "3+x^2", 2],
      [3, "7+x^2", 4],
    ] as const);
    const [p, q] = rand.of([
      [1, 5],
      [2, 8],
      [3, 7],
    ]);
    const n = rand.of([2, 3, 4]);
    return [
      number(
        `What is the mean value of $f(x) = x^2 + ${c}$ on $[0, ${a}]$?`,
        (a * a) / 3 + c,
        "",
        `The integral is $\\dfrac{${a}^3}{3} + ${c}\\cdot ${a} = ${a ** 3 / 3 + c * a}$. Divide by ${a}: ${(a * a) / 3 + c}.`,
      ),
      number(
        `Find $\\xi$ in the mean value theorem for $\\displaystyle\\int_0^${len} x^2\\,dx$. Two decimals.`,
        len / Math.sqrt(3),
        "",
        `The mean value is $${len}^2/3$, so $\\xi = ${len}/\\sqrt3 = ${tidy(len / Math.sqrt(3))}$.`,
      ),
      number(
        `What is the mean value of $${amp}\\sin x$ on $[0, \\pi]$? Two decimals.`,
        (2 * amp) / Math.PI,
        "",
        `The integral is $${amp}\\cdot 2 = ${2 * amp}$. Divide by the length $\\pi$: $${tidy((2 * amp) / Math.PI)}$.`,
      ),
      number(
        `The greatest value of the function gives an upper limit for $\\displaystyle\\int_0^${b}\\sqrt{${body}}\\,dx$. What is this limit?`,
        b * biggest,
        "",
        `The root grows with $x$, so its greatest value is at $x = ${b}$: $\\sqrt{${biggest * biggest}} = ${biggest}$. Times the length ${b}: ${b * biggest}.`,
      ),
      number(
        `$f$ is a straight line that is not level. Which $\\xi$ does the mean value theorem give on $[${p}, ${q}]$?`,
        (p + q) / 2,
        "",
        `For a straight line the mean value is the height in the middle, at $x = \\dfrac{${p} + ${q}}{2} = ${(p + q) / 2}$.`,
      ),
      choice(
        rand,
        "When is $\\displaystyle\\int_a^b f\\varphi\\,dx = f(\\xi)\\int_a^b\\varphi\\,dx$ sure to be right for some $\\xi$?",
        [
          "$f$ is continuous, and $\\varphi$ is integrable and keeps its sign",
          "$f$ and $\\varphi$ are any continuous functions",
          "$f$ keeps its sign, and $\\varphi$ is any function",
          "Only when $\\varphi$ is constant",
        ],
        "If $\\varphi$ changes its sign, its own integral can be zero while the left side is not, such as $f = \\varphi = x$ on $[-1, 1]$.",
      ),
      number(
        `With $\\varphi = x^${n}$ you can estimate $\\displaystyle\\int_0^1\\dfrac{x^${n}}{1+x}\\,dx$. What is the lower limit? Three decimals.`,
        1 / (2 * (n + 1)),
        "",
        `$\\displaystyle\\int_0^1 x^${n}\\,dx = \\dfrac{1}{${n + 1}}$, and $\\dfrac{1}{1+x}$ is at least $\\dfrac12$. So the limit is $\\dfrac{1}{${2 * (n + 1)}} = ${tidy(1 / (2 * (n + 1)), 3)}$.`,
      ),
      order(
        rand,
        "Prove the first mean value theorem. What comes first?",
        [
          "Take the smallest value $m$ and the greatest value $M$ of $f$",
          "Write $m(b-a) \\le \\int_a^b f\\,dx \\le M(b-a)$",
          "Divide by $b - a$",
          "Use that a continuous $f$ takes every value from $m$ to $M$",
        ],
        "The two limits need $m$ and $M$. Only after the division do you have a number from $m$ to $M$, which $f$ then has to take somewhere.",
      ),
    ];
  },
  written: [
    (rand) => {
      const a = rand.of([3, 6]);
      const c = rand.of([1, 4]);
      return {
        ask: `State and prove the first mean value theorem of integral calculus. Then find $\\xi$ for $f(x) = x^2 + ${c}$ on $[0, ${a}]$.`,
        guide: [
          [
            1,
            "If $f$ is continuous on $[a,b]$, there is a $\\xi$ in $[a,b]$ with $\\displaystyle\\int_a^b f(x)\\,dx = (b-a)f(\\xi)$",
          ],
          [
            2,
            "$f$ has a smallest value $m$ and a greatest value $M$, so $m(b-a) \\le \\displaystyle\\int_a^b f\\,dx \\le M(b-a)$",
          ],
          [
            1,
            "$\\dfrac{1}{b-a}\\displaystyle\\int_a^b f\\,dx$ lies from $m$ to $M$. A continuous $f$ takes this value at some $\\xi$",
          ],
          [
            1,
            `Here the integral is $${a ** 3 / 3 + c * a}$, so the mean value is $${(a * a) / 3 + c}$`,
          ],
          [
            1,
            `$\\xi^2 + ${c} = ${(a * a) / 3 + c}$, so $\\xi = \\sqrt{${(a * a) / 3}} = ${tidy(a / Math.sqrt(3))}$`,
          ],
        ],
      };
    },
    (rand) => {
      const n = rand.of([3, 4, 5]);
      const k = rand.of([2, 4]);
      return {
        ask: `Without finding the integral, show that $\\dfrac{1}{${(n + 1) * (k + 1)}} \\le \\displaystyle\\int_0^1\\dfrac{x^${n}}{${k}+x}\\,dx \\le \\dfrac{1}{${(n + 1) * k}}$.`,
        guide: [
          [
            1,
            `Take $\\varphi = x^${n}$, which is not negative on $[0,1]$, and $f = \\dfrac{1}{${k}+x}$, which is continuous`,
          ],
          [
            1,
            `So the integral is $f(\\xi)\\displaystyle\\int_0^1 x^${n}\\,dx = \\dfrac{f(\\xi)}{${n + 1}}$ with $0 \\le \\xi \\le 1$`,
          ],
          [
            1,
            `$f$ falls, so $\\dfrac{1}{${k + 1}} \\le f(\\xi) \\le \\dfrac{1}{${k}}$`,
          ],
          [1, `Multiply by $\\dfrac{1}{${n + 1}}$ to get both limits`],
        ],
      };
    },
  ],
  past: { test: [], final: [] },
};

export default lesson;
