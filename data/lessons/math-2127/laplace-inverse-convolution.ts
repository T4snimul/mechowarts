import { arrow, graph, line, path, placeIn, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { area, axes, type Frame } from "./parts-fourier";
import { times } from "./parts-laplace";

/** One function, and another one that is turned around and ends at t = 4. */
const slide: Frame = { at: [60, 60, 560, 270], x: [0, 6], y: [0, 1.5] };
const first = (u: number) => 1.2 * Math.sin(0.6 * u);
const turned = (u: number) => Math.exp(-0.6 * (4 - u));

const plane: Frame = { at: [70, 40, 520, 320], x: [0, 6], y: [0, 5] };
const onPlane = placeIn(plane);

const lesson: Lesson = {
  id: "laplace-inverse-convolution",
  course: "Math 2127",
  title: "Convolution and short ways back",
  topics: ["Inversion"],
  asked:
    "Three of the nine finals wanted the convolution theorem with its proof, each time for 6 marks. Five finals and the class tests of 2026 had an inverse that needs it, or one of the two short cuts.",
  recap: "write",
  stages: {
    slide: {
      label:
        "A curve F of u, and a second curve G that is turned around, so that it ends at t. The area under their product, from zero to t, is shaded.",
      draw: [
        axes({ ...slide, xName: "u", xMarks: [[4, "t"]] }),
        area(slide, (u) => first(u) * turned(u), [0, 4, 24], {
          part: "area",
          tone: "action",
        }),
        graph({
          ...slide,
          curves: [
            { f: first, part: "f", to: 4 },
            { f: turned, part: "g", to: 4, dashed: true },
          ],
        }).slice(-1),
        text(130, 105, "F(u)", { part: "f" }),
        text(480, 105, "G(t − u)", { part: "g", at: "start" }),
        text(470, 255, "product", {
          part: "area",
          tone: "action",
          at: "start",
        }),
      ],
    },
    region: {
      label:
        "The plane with t to the right and u upwards. The region lies below the line u equals t. An upright strip goes from zero up to the line. A level strip starts at the line and goes to infinity.",
      draw: [
        axes({ ...plane, xName: "t", yName: "u" }),
        path(
          Array.from({ length: 22 }, (_, i) => {
            const t = 0.25 + i * 0.25;
            const [x, y] = onPlane(t, Math.min(t, 4.7));
            return `M${x} ${onPlane(0, 0)[1]}V${y}`;
          }).join(""),
          { part: "all", tone: "soft" },
        ),
        line(...onPlane(0, 0), ...onPlane(4.9, 4.9), { part: "edge" }),
        text(400, 70, "u = t", { part: "edge", at: "end" }),
        arrow(...onPlane(3.5, 0), ...onPlane(3.5, 3.4), {
          part: "up",
          only: true,
          tone: "action",
        }),
        arrow(...onPlane(2, 2), ...onPlane(5.9, 2), {
          part: "over",
          only: true,
          tone: "action",
        }),
      ],
    },
    proof: {
      steps: [
        "${\\displaystyle\\int_0^\\infty\\! e^{-st}\\!\\int_0^t F(u)\\,G(t-u)\\,du\\,dt}$",
        "${\\displaystyle\\int_0^\\infty\\! F(u)\\!\\int_u^\\infty e^{-st}G(t-u)\\,dt\\,du}$",
        "$v = t - u$: the inner one is $e^{-su}g(s)$",
        "${g(s)\\displaystyle\\int_0^\\infty e^{-su}F(u)\\,du = f(s)\\,g(s)}$",
      ],
    },
    sines: {
      steps: [
        "${\\dfrac{s}{s^2+9} \\to \\cos 3t}$, $\\;{\\dfrac{1}{s^2+9} \\to \\dfrac{\\sin 3t}{3}}$",
        "${\\dfrac13\\displaystyle\\int_0^t \\cos 3u\\,\\sin 3(t-u)\\,du}$",
        "${= \\dfrac16\\displaystyle\\int_0^t \\big[\\sin 3t + \\sin(3t-6u)\\big]\\,du}$",
        "The second part gives 0: ${F(t) = \\dfrac{t\\sin 3t}{6}}$",
      ],
    },
    often: {
      head: ["$f(s)$", "$F(t)$"],
      rows: [
        ["$\\dfrac{s}{(s^2+a^2)^2}$", "$\\dfrac{t\\sin at}{2a}$"],
        ["$\\dfrac{1}{(s^2+a^2)^2}$", "$\\dfrac{\\sin at - at\\cos at}{2a^3}$"],
      ],
    },
    overS: {
      steps: [
        "${\\dfrac{1}{s^2+4} \\to \\dfrac12\\sin 2t}$",
        "${\\dfrac{1}{s(s^2+4)} \\to \\displaystyle\\int_0^t \\dfrac{\\sin 2u}{2}\\,du}$ ${= (1 - \\cos 2t)/4}$",
        "${\\dfrac{1}{s^2(s^2+4)} \\to \\displaystyle\\int_0^t \\dfrac{1 - \\cos 2u}{4}\\,du}$",
        "${= \\dfrac t4 - \\dfrac{\\sin 2t}{8}}$",
      ],
    },
    logs: {
      steps: [
        "${f(s) = \\ln\\dfrac{s+3}{s+1}}$ ${= \\ln(s+3) - \\ln(s+1)}$",
        "${f'(s) = \\dfrac{1}{s+3} - \\dfrac{1}{s+1}}$",
        "${-t\\,F(t) = e^{-3t} - e^{-t}}$",
        "${F(t) = \\dfrac{e^{-t} - e^{-3t}}{t}}$",
      ],
    },
    write: {
      steps: [
        "${L\\{F*G\\} = f\\,g}$, with ${F*G = \\int_0^t F(u)\\,G(t-u)\\,du}$",
        "Proof: double integral, swap the order, ${v = t-u}$",
        "Two factors that you know: convolution",
        "$1/s$ in front: integrate from 0 to $t$",
        "$\\ln$ or $\\tan^{-1}$: differentiate, then divide by $-t$",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "A product in s",
      lines: [
        {
          say: "Sometimes f is a product of two transforms that you know. You can't just multiply the functions of time.",
          text: "Sometimes $f$ is a product of two transforms that you know. You can't just multiply the functions of time.",
          cue: "slide:f,g",
          formula:
            "\\dfrac1s\\cdot\\dfrac1s = \\dfrac{1}{s^2} \\to t \\;\\ne\\; 1\\cdot 1",
        },
        {
          say: "What belongs to a product is the convolution. Turn G around, so that it ends at t.",
          text: "What belongs to a product is the **convolution**. Turn $G$ around, so that it ends at $t$.",
          cue: "slide:g",
          formula: "F*G = \\textstyle\\int_0^t F(u)\\,G(t-u)\\,du",
        },
        {
          say: "Multiply it by F, and add up the product from zero to t. This gives one value, for this t.",
          text: "Multiply it by $F$, and add up the product from 0 to $t$. This gives one value, for this $t$.",
          cue: "slide:f,g,area",
        },
      ],
      stop: {
        question:
          "$\\dfrac1s \\to 1$ and $\\dfrac{1}{s-1} \\to e^t$. What is $L^{-1}\\left\\{\\dfrac{1}{s(s-1)}\\right\\}$?",
        say: "One over s belongs to one, and one over s minus one belongs to e to the t. What belongs to their product?",
        choices: ["$e^t$", "$e^t + 1$", "$t\\,e^t$", "$e^t - 1$"],
        answer: 3,
        because:
          "$\\displaystyle\\int_0^t e^u\\cdot 1\\,du = e^t - 1$. Partial fractions say the same: $\\dfrac{1}{s-1} - \\dfrac1s$.",
      },
    },
    {
      id: "proof",
      title: "The proof",
      lines: [
        {
          say: "The theorem is asked with its proof. Transform the convolution. That is a double integral.",
          cue: "proof:1",
          formula: "L\\{F*G\\} = f(s)\\,g(s)",
        },
        {
          say: "Draw its region. For each t, u runs from zero up to this line.",
          text: "Draw its region. For each $t$, $u$ runs from 0 up to this line.",
          cue: "region:all,edge,up",
          formula: "0 < u < t",
        },
        {
          say: "Now swap the order. For each u, t starts at the line and runs to infinity. The region is the same.",
          text: "Now swap the order. For each $u$, $t$ starts at the line and runs to $\\infty$. The region is the same.",
          cue: "region:all,edge,over",
          formula: "u < t < \\infty",
        },
        {
          say: "The inner integral is a delayed function. By the second shift, it is g times a factor.",
          text: "The inner integral is a delayed function. By the second shift, it is $e^{-su}g(s)$.",
          cue: "proof:3",
          formula: "",
        },
        {
          say: "g does not depend on u, so it comes out. The integral that is left is f.",
          text: "$g(s)$ does not depend on $u$, so it comes out. The integral that is left is $f(s)$.",
          cue: "proof:4",
        },
      ],
    },
    {
      id: "use",
      title: "Use it",
      lines: [
        {
          say: "Exams like a square below, as in this one. Split it into two factors from the table.",
          cue: "sines:1",
          formula: "\\dfrac{s}{(s^2+9)^2}",
        },
        {
          say: "Write the integral, and turn the product of sine and cosine into a sum.",
          cue: "sines:3",
        },
        {
          say: "Sine of three t has no u in it, so its integral is just t times it.",
          text: "$\\sin 3t$ has no $u$ in it, so its integral is just $t\\sin 3t$.",
          cue: "sines:4",
        },
        {
          say: "Know both of these. Without the s on top you get a difference.",
          text: "Know both of these. Without the $s$ on top you get a difference.",
          cue: "often",
          formula: "",
        },
      ],
    },
    {
      id: "short",
      title: "Two short cuts",
      lines: [
        {
          say: "If one factor is one over s, the convolution is only an integral from zero to t.",
          text: "If one factor is $\\dfrac1s$, the convolution is only an integral from 0 to $t$.",
          cue: "overS:2",
          formula:
            "\\dfrac{f(s)}{s} \\;\\to\\; \\displaystyle\\int_0^t F(u)\\,du",
        },
        {
          say: "With s squared below, do it twice.",
          text: "With $s^2$ below, do it twice.",
          cue: "overS:4",
        },
        {
          say: "A logarithm is not in the table, but its derivative is a fraction. And a derivative in s means minus t.",
          text: "A logarithm is not in the table, but its derivative is a fraction. And a derivative in $s$ means $-t$.",
          cue: "logs:2",
          formula: "f'(s) \\;\\to\\; -t\\,F(t)",
        },
        {
          say: "Go back to time, and divide by minus t. An inverse tangent works the same way.",
          text: "Go back to time, and divide by $-t$. An inverse tangent works the same way.",
          cue: "logs:4",
        },
      ],
      stop: {
        question: "What is $L^{-1}\\left\\{\\dfrac{1}{s(s^2+9)}\\right\\}$?",
        say: "What is the inverse transform of one, over s times s squared plus nine?",
        choices: [
          "$\\dfrac{1 - \\cos 3t}{9}$",
          "$\\dfrac{\\cos 3t}{9}$",
          "$\\dfrac{1 - \\cos 3t}{3}$",
          "$\\dfrac{\\sin 3t}{3t}$",
        ],
        answer: 0,
        because:
          "$\\dfrac{1}{s^2+9} \\to \\dfrac{\\sin 3t}{3}$, and $\\displaystyle\\int_0^t\\dfrac{\\sin 3u}{3}\\,du = \\dfrac{1 - \\cos 3t}{9}$. At $t = 0$ it has to be 0, so the second one can't be right.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "State the theorem with its integral.",
          cue: "write:1",
        },
        {
          say: "For the proof, draw the region, swap the order, and shift the inner integral.",
          cue: "write:2",
        },
        {
          say: "For an inverse, look at the form first. Two known factors mean convolution.",
          cue: "write:3",
        },
        {
          say: "One over s means integrate, and a logarithm means differentiate.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const p = rand.of([2, 3, 5]);
    const q = rand.of([4, 6]);
    const at = rand.of([1, 2]);
    const [a, b] = rand.of([
      [1, 3],
      [2, 5],
      [1, 5],
    ]);
    const w = rand.of([2, 4, 5]);
    const n = rand.of([1, 2, 3]);
    const size = rand.of([1, 3, 4]);
    const [c, d] = rand.of([
      [4, 1],
      [5, 2],
      [6, 3],
    ]);
    const area = (p * q * at * at) / 2;
    return [
      number(
        `$F(t) = ${p}$ and $G(t) = ${q}t$. How big is the convolution $F*G$ at $t = ${at}$?`,
        area,
        "",
        `$\\displaystyle\\int_0^t ${p}\\cdot ${q}(t-u)\\,du = ${(p * q) / 2}t^2$, so ${area}. In $s$: $\\dfrac{${p}}{s}\\cdot\\dfrac{${q}}{s^2} = \\dfrac{${p * q}}{s^3}$.`,
      ),
      choice(
        rand,
        `What is $L^{-1}\\left\\{\\dfrac{1}{(s + ${a})(s + ${b})}\\right\\}$?`,
        [
          `$\\dfrac{e^{-${times(a)}t} - e^{-${b}t}}{${b - a}}$`,
          `$e^{-${a + b}t}$`,
          `$e^{-${times(a)}t} - e^{-${b}t}$`,
          `$\\dfrac{e^{-${times(a)}t} + e^{-${b}t}}{${b - a}}$`,
        ],
        `$\\displaystyle\\int_0^t e^{-${times(a)}u}e^{-${b}(t-u)}\\,du = e^{-${b}t}\\displaystyle\\int_0^t e^{${b - a}u}\\,du$. $e^{-${a + b}t}$ is the plain product of both functions, and that is wrong.`,
      ),
      choice(
        rand,
        `What is $L^{-1}\\left\\{\\dfrac{s}{(s^2 + ${w * w})^2}\\right\\}$?`,
        [
          `$\\dfrac{t\\sin ${w}t}{${2 * w}}$`,
          `$\\dfrac{t\\cos ${w}t}{${2 * w}}$`,
          `$t\\sin ${w}t$`,
          `$\\dfrac{\\sin ${w}t\\,\\cos ${w}t}{${w}}$`,
        ],
        `$L\\{t\\sin ${w}t\\} = \\dfrac{${2 * w}s}{(s^2 + ${w * w})^2}$, so divide by ${2 * w}. $\\dfrac{\\sin ${w}t\\,\\cos ${w}t}{${w}}$ is only the product of both functions of time.`,
      ),
      number(
        `$F(t) = L^{-1}\\left\\{\\dfrac{${size * n * n}}{s(s^2 + ${n * n})}\\right\\}$. How big is $F$ at $t = \\pi${n === 1 ? "" : `/${n}`}$?`,
        2 * size,
        "",
        `$\\dfrac{${size * n * n}}{s^2 + ${n * n}} \\to ${times(size * n)}\\sin ${times(n)}t$. Integrated from 0 to $t$: $${times(size)}(1 - \\cos ${times(n)}t)$. There $\\cos\\pi = -1$, so $F = ${2 * size}$.`,
      ),
      choice(
        rand,
        `What is $L^{-1}\\left\\{\\ln\\dfrac{s + ${c}}{s + ${d}}\\right\\}$?`,
        [
          `$\\dfrac{e^{-${times(d)}t} - e^{-${c}t}}{t}$`,
          `$\\dfrac{e^{-${c}t} - e^{-${times(d)}t}}{t}$`,
          `$t\\,(e^{-${times(d)}t} - e^{-${c}t})$`,
          `$e^{-${c}t} - e^{-${times(d)}t}$`,
        ],
        `$f' = \\dfrac{1}{s + ${c}} - \\dfrac{1}{s + ${d}} \\to e^{-${c}t} - e^{-${times(d)}t}$. That is $-t\\,F(t)$, so divide by $-t$.`,
      ),
      sort(
        rand,
        "Which way back is the shortest?",
        {
          Convolution: [
            "$\\dfrac{1}{(s^2+4)^2}$",
            "$\\dfrac{s^2}{(s^2+1)(s^2+9)}$",
          ],
          "Integrate from 0 to $t$": ["$\\dfrac{1}{s(s^2+16)}$"],
          "Differentiate $f$ first": [
            "$\\ln\\dfrac{s+2}{s}$",
            "$\\tan^{-1}\\dfrac3s$",
          ],
        },
        "$\\dfrac1s$ alone in front is an integral. Functions that are not fractions become fractions when you differentiate them.",
      ),
      order(
        rand,
        "Prove $L\\{F*G\\} = f(s)\\,g(s)$. What comes first?",
        [
          "Write the double integral with $0 < u < t$",
          "Swap the order: $t$ runs from $u$ to $\\infty$",
          "Put $v = t - u$ in the inner integral",
          "Take $g(s)$ out",
          "What is left is $f(s)$",
        ],
        "First the order must change. Only then the inner integral has the whole of $G$ in it, and becomes $e^{-su}g(s)$.",
      ),
    ];
  },
  written: [
    (rand) => {
      const a = rand.of([2, 3, 4]);
      return {
        ask: `State and prove the convolution theorem. Use it to find $L^{-1}\\left\\{\\dfrac{1}{(s^2 + ${a * a})^2}\\right\\}$.`,
        guide: [
          [
            1,
            "If $L\\{F\\} = f(s)$ and $L\\{G\\} = g(s)$, then $L^{-1}\\{f(s)\\,g(s)\\} = \\displaystyle\\int_0^t F(u)\\,G(t-u)\\,du$",
          ],
          [
            1,
            "$L\\{F*G\\} = \\displaystyle\\int_0^\\infty e^{-st}\\int_0^t F(u)\\,G(t-u)\\,du\\,dt$, with a sketch of the region $0 < u < t$",
          ],
          [
            2,
            "Order changed: $\\displaystyle\\int_0^\\infty F(u)\\int_u^\\infty e^{-st}G(t-u)\\,dt\\,du$, and with $v = t-u$ this is $\\displaystyle\\int_0^\\infty e^{-su}F(u)\\,du\\cdot g(s) = f(s)\\,g(s)$",
          ],
          [
            1,
            `$\\dfrac{1}{${a * a}}\\displaystyle\\int_0^t \\sin ${a}u\\,\\sin ${a}(t-u)\\,du = \\dfrac{1}{${2 * a * a}}\\displaystyle\\int_0^t \\big[\\cos(${2 * a}u - ${a}t) - \\cos ${a}t\\big]\\,du$`,
          ],
          [1, `$= \\dfrac{\\sin ${a}t - ${a}t\\cos ${a}t}{${2 * a ** 3}}$`],
        ],
      };
    },
    (rand) => {
      const [a, b] = rand.of([
        [3, 2],
        [3, 1],
        [4, 1],
      ]);
      const k = rand.of([2, 5]);
      const by = a * a - b * b;
      return {
        ask: `Find (i) $L^{-1}\\left\\{\\dfrac{s^2}{(s^2 + ${a * a})(s^2 + ${b * b})}\\right\\}$ and (ii) $L^{-1}\\left\\{\\tan^{-1}\\dfrac{${k}}{s}\\right\\}$.`,
        guide: [
          [
            1,
            `(i) Two factors: $\\cos ${a}t$ and $\\cos ${times(b)}t$, so $\\displaystyle\\int_0^t \\cos ${a}u\\,\\cos ${times(b)}(t-u)\\,du$`,
          ],
          [
            1,
            `Write the product as half the sum of $\\cos(${times(a - b)}u + ${times(b)}t)$ and $\\cos(${a + b}u - ${times(b)}t)$`,
          ],
          [
            1,
            `$= \\dfrac{${a}\\sin ${a}t - ${times(b)}\\sin ${times(b)}t}{${by}}$`,
          ],
          [
            1,
            `(ii) $f'(s) = \\dfrac{-${k}}{s^2 + ${k * k}}$, which belongs to $-\\sin ${k}t$`,
          ],
          [
            1,
            `$-t\\,F(t) = -\\sin ${k}t$, so $F(t) = \\dfrac{\\sin ${k}t}{t}$`,
          ],
        ],
      };
    },
  ],
  past: {
    test: [
      "1508e338-6197-4341-83c7-f4118976923e",
      "1df2006b-50d2-4c6b-ab9d-a259e029733a",
    ],
    final: [
      "a8cc10c8-e7a8-45ff-8db7-330e9fdfde00",
      "e68978c1-423b-4236-b73f-c232097aa198",
      "0fed134b-0057-4de3-be4a-359ac0a431f6",
      "b8a408b8-2de5-401e-80be-32b9d0f3370a",
      "e45b2df6-cd80-498b-b7ca-54a982f2b83e",
      "543d3a6b-28bd-4885-9812-4bf32c4285b3",
    ],
  },
};
export default lesson;
