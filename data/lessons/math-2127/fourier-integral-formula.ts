import { dot, graph, line, placeIn, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  axes,
  PI,
  pieces,
  sinc,
  sineIntegral,
  tidy,
  type Frame,
} from "./parts-fourier";

const above: Frame = { at: [40, 40, 600, 105], x: [-9, 9], y: [0, 1.25] };
const onAbove = placeIn(above);
const below: Frame = { at: [40, 230, 600, 125], x: [0, 9.6], y: [0, 1.15] };
const onBelow = placeIn(below);
/** How much of each wave is in a tent that is 1 high and 2 wide. */
const amount = (u: number) => sinc(u / 2) ** 2;
const tent = (at: number, part: string) =>
  pieces(
    above,
    [
      [at - 1, 0],
      [at, 1],
      [at + 1, 0],
    ],
    { part, only: part !== "f" },
  );
/** The bars of the series when the tent comes back after `period`. */
const bars = (period: number, part: string) =>
  Array.from({ length: 13 }, (_, n) => (2 * PI * n) / period)
    .filter((u) => u < 9.5)
    .map((u) =>
      line(...onBelow(u, 0), ...onBelow(u, amount(u)), {
        part,
        only: true,
        tone: "action",
      }),
    );

const both: Frame = { at: [40, 60, 590, 290], x: [-1.5, 1.5], y: [-1.2, 1.2] };
const onBoth = placeIn(both);
const pulse: Frame = {
  at: [40, 60, 590, 270],
  x: [-2.6, 2.6],
  y: [-0.25, 1.35],
};
const onPulse = placeIn(pulse);
/** The Fourier integral of the pulse when it stops at the wave `last`. */
const upTo = (last: number) => (x: number) =>
  (sineIntegral(last * (1 + x)) + sineIntegral(last * (1 - x))) / PI;

const lesson: Lesson = {
  id: "fourier-integral-formula",
  course: "Math 2127",
  title: "The Fourier integral",
  topics: ["Fourier Integral formula"],
  asked:
    "In the finals of 2015, 2017 and 2019, for 5 or 6 marks, but in no class test so far. You write a power of e as a Fourier integral, and then show the value of an integral with it.",
  recap: "write",
  stages: {
    grow: {
      label:
        "Above, a tent, and copies of it. Below, one bar for each wave in the row of tents. When the copies are further away, the bars come closer together. For a single tent they become a curve.",
      draw: [
        axes(above),
        tent(0, "f"),
        [-8, -4, 4, 8].map((at) => tent(at, "near")),
        [-8, 8].map((at) => tent(at, "far")),
        text(onAbove(0, 0)[0] + 50, 44, "f(x)", { part: "f", at: "start" }),
        graph({
          ...below,
          xName: "u",
          curves: [{ f: amount, part: "curve", only: true, tone: "action" }],
        }),
        bars(4, "near"),
        bars(8, "far"),
        text(460, 258, "how much of each wave", { small: true }),
      ],
    },
    theorem: {
      steps: [
        "Split it: $\\cos u(x - t)$ is ${\\cos ux\\cos ut}$ ${+ \\sin ux\\sin ut}$",
        "$f$ even: the sine part cancels, and the cosine part doubles",
        "$f$ odd: the cosine part cancels, and the sine part doubles",
      ],
    },
    both: {
      label:
        "A curve that dies away on the right side of the axis. On the left it goes on as a mirror image, which is even, or turned around, which is odd. The odd one jumps at zero.",
      draw: [
        graph({
          ...both,
          curves: [
            { f: (x) => Math.exp(-3 * x), from: 0, part: "given" },
            {
              f: (x) => Math.exp(3 * x),
              to: 0,
              part: "even",
              only: true,
              tone: "action",
            },
            {
              f: (x) => -Math.exp(3 * x),
              to: 0,
              part: "odd",
              only: true,
              tone: "action",
            },
          ],
        }),
        text(onBoth(0.62, 0)[0], onBoth(0, 0.55)[1], "e^{−3x}", {
          part: "given",
        }),
        text(onBoth(-0.8, 0)[0], onBoth(0, 0.55)[1], "even", {
          part: "even",
          only: true,
          tone: "action",
        }),
        text(onBoth(-0.8, 0)[0], onBoth(0, -0.55)[1], "odd", {
          part: "odd",
          only: true,
          tone: "action",
        }),
        dot(...onBoth(0, 0), { part: "middle", only: true }),
      ],
    },
    cosines: {
      steps: [
        "Inside: ${\\displaystyle\\int_0^{\\infty} e^{-3t}\\cos ut\\,dt = \\dfrac{3}{9 + u^2}}$",
        "${e^{-3x} = \\dfrac2\\pi\\displaystyle\\int_0^{\\infty}\\dfrac{3\\cos ux}{9 + u^2}\\,du}$",
        "${\\displaystyle\\int_0^{\\infty}\\dfrac{\\cos ux}{9 + u^2}\\,du = \\dfrac\\pi6\\,e^{-3x}}$",
      ],
    },
    sines: {
      steps: [
        "Inside: ${\\displaystyle\\int_0^{\\infty} e^{-3t}\\sin ut\\,dt = \\dfrac{u}{9 + u^2}}$",
        "${e^{-3x} = \\dfrac2\\pi\\displaystyle\\int_0^{\\infty}\\dfrac{u\\sin ux}{9 + u^2}\\,du}$",
        "${\\displaystyle\\int_0^{\\infty}\\dfrac{u\\sin ux}{9 + u^2}\\,du = \\dfrac\\pi2\\,e^{-3x}}$",
      ],
    },
    pulse: {
      label:
        "A pulse from minus one to one. With waves up to four, the integral is a round hill. With waves up to twenty it is close to the pulse. At the edges it always goes through one half.",
      draw: [
        axes(pulse),
        pieces(
          pulse,
          [
            [-2.6, 0],
            [-1, 0],
            [-1, 1],
            [1, 1],
            [1, 0],
            [2.6, 0],
          ],
          { part: "f", dashed: true },
        ),
        graph({
          ...pulse,
          curves: [
            { f: upTo(4), part: "few", only: true, tone: "action" },
            {
              f: upTo(20),
              to: 0,
              part: "many",
              only: true,
              tone: "action",
            },
            {
              f: upTo(20),
              from: 0,
              part: "many",
              only: true,
              tone: "action",
            },
          ],
        }),
        dot(...onPulse(-1, 0.5), { part: "edge", only: true }),
        dot(...onPulse(1, 0.5), { part: "edge", only: true }),
        text(onPulse(1, 0)[0] + 24, onPulse(0, 0.5)[1], "½", {
          part: "edge",
          only: true,
          at: "start",
        }),
        text(onPulse(-1, 0)[0], 340, "−1"),
        text(onPulse(1, 0)[0], 340, "1"),
        text(340, 395, "waves up to u = 4", { part: "few", only: true }),
        text(340, 395, "waves up to u = 20", { part: "many", only: true }),
      ],
    },
    write: {
      steps: [
        "Dirichlet's conditions, and $\\int |f|\\,dx$ is finite",
        "The formula: cosines for even, sines for odd",
        "Inside: ${\\dfrac{k}{k^2 + u^2}}$ or ${\\dfrac{u}{k^2 + u^2}}$",
        "Put it in, and solve for the integral you want",
        "Say for which $x$ it holds",
      ],
    },
  },
  scenes: [
    {
      id: "grow",
      title: "A function that never repeats",
      lines: [
        {
          say: "A Fourier series needs a function that repeats. But this tent stands here only once.",
          cue: "grow:f",
        },
        {
          say: "So pretend that it comes back, again and again. Now it has a series. Each bar below is one wave of it.",
          cue: "grow:f,near",
        },
        {
          say: "Move the copies further away. The period gets longer, and the waves come closer together.",
          cue: "grow:f,far",
        },
        {
          say: "When the copies are gone, every wave takes part. The number u says how fast it is, and the sum becomes an integral.",
          text: "When the copies are gone, every wave takes part. The number $u$ says how fast it is, and the sum becomes an integral.",
          cue: "grow:f,curve",
        },
      ],
    },
    {
      id: "theorem",
      title: "The formula",
      lines: [
        {
          say: "This is the Fourier integral. The inner part asks how much of each wave is in f, and the outer part adds all the waves.",
          text: "This is the **Fourier integral**. The inner part asks how much of each wave is in $f$, and the outer part adds all the waves.",
          cue: "grow:f,curve",
          formula:
            "\\begin{gathered}f(x) = \\\\ \\tfrac1\\pi\\textstyle\\int_0^{\\infty}\\int_{-\\infty}^{\\infty} f(t)\\cos u(x-t)\\,dt\\,du\\end{gathered}",
        },
        {
          say: "It holds if f meets Dirichlet's conditions on every finite range, and the area under the size of f is finite.",
          text: "It holds if $f$ meets Dirichlet's conditions on every finite range, and the area under $|f|$ is finite.",
          cue: "grow:f",
          formula: "\\int_{-\\infty}^{\\infty} |f(x)|\\,dx \\text{ is finite}",
        },
        {
          say: "Split the cosine of the difference. If f is even, the sine part cancels, and only cosines are left.",
          text: "Split the cosine of the difference. If $f$ is even, the sine part cancels, and only cosines are left.",
          cue: "theorem:2",
          formula:
            "\\dfrac2\\pi\\int_0^{\\infty}\\!\\cos ux\\int_0^{\\infty}\\! f(t)\\cos ut\\,dt\\,du",
        },
        {
          say: "If f is odd, only sines are left. You will use these two forms most.",
          text: "If $f$ is odd, only sines are left. You will use these two forms most.",
          cue: "theorem:3",
          formula:
            "\\dfrac2\\pi\\int_0^{\\infty}\\!\\sin ux\\int_0^{\\infty}\\! f(t)\\sin ut\\,dt\\,du",
        },
      ],
    },
    {
      id: "cosines",
      title: "Go on as an even function",
      lines: [
        {
          say: "Take e to the minus three x, for x above zero. The left side is your choice. First make it even.",
          text: "Take $e^{-3x}$, for $x > 0$. The left side is your choice. First make it even.",
          cue: "both:given,even",
        },
        {
          say: "Do the inner integral first. At infinity it is zero, and at zero only the cosine counts.",
          cue: "cosines:1",
          formula:
            "\\left[\\dfrac{e^{-3t}(u\\sin ut - 3\\cos ut)}{9 + u^2}\\right]_0^{\\infty}",
        },
        {
          say: "Put it into the cosine form. The left side is f itself.",
          text: "Put it into the cosine form. The left side is $f$ itself.",
          cue: "cosines:2",
          formula: "",
        },
        {
          say: "Now solve for the integral. It is hard to find in any direct way, and you have it for free.",
          cue: "cosines:3",
        },
      ],
      stop: {
        question:
          "You have to show that $\\displaystyle\\int_0^{\\infty}\\dfrac{u\\sin ux}{25 + u^2}\\,du = \\dfrac\\pi2 e^{-5x}$ for $x > 0$. How do you begin?",
        say: "Look at this integral with u times sine u x. How do you begin to prove its value?",
        choices: [
          "$f = e^{-5x}$, continued as an odd function",
          "$f = e^{-5x}$, continued as an even function",
          "$f = e^{-25x}$, continued as an odd function",
          "$f = 0$ for $x < 0$",
        ],
        answer: 0,
        because:
          "There is a sine in the integral, so you need the sine form, and $f$ has to be odd. The 25 is $5^2$, as in $\\dfrac{u}{k^2 + u^2}$.",
      },
    },
    {
      id: "sines",
      title: "Go on as an odd function",
      lines: [
        {
          say: "Turn the same curve around zero, and it is odd.",
          cue: "both:given,odd",
        },
        {
          say: "The inner integral now has a sine, and gives u on top in place of three.",
          text: "The inner integral now has a sine, and gives $u$ on top in place of 3.",
          cue: "sines:1",
        },
        {
          say: "Solve again. You get a second integral, from the same function.",
          cue: "sines:3",
        },
        {
          say: "It holds only for x above zero. At zero the odd curve jumps, and the integral gives the middle, which is zero.",
          text: "It holds only for $x > 0$. At 0 the odd curve jumps, and the integral gives the middle, which is 0.",
          cue: "both:given,odd,middle",
        },
      ],
    },
    {
      id: "pulse",
      title: "The integral of a pulse",
      lines: [
        {
          say: "Now a pulse, one high, from minus one to one. It is even, so take the cosine form.",
          text: "Now a pulse, 1 high, from $-1$ to 1. It is even, so take the cosine form.",
          cue: "pulse:f",
          formula: "\\int_0^1 \\cos ut\\,dt = \\dfrac{\\sin u}{u}",
        },
        {
          say: "Add only the waves up to four, and you get a round hill.",
          cue: "pulse:f,few",
          formula: "\\dfrac2\\pi\\int_0^{4}\\dfrac{\\sin u\\cos ux}{u}\\,du",
        },
        {
          say: "Go further, and it becomes the pulse.",
          cue: "pulse:f,many",
          formula:
            "\\dfrac2\\pi\\int_0^{\\infty}\\dfrac{\\sin u\\cos ux}{u}\\,du",
        },
        {
          say: "So this integral is one inside, zero outside, and one half exactly at the edges.",
          cue: "pulse:f,many,edge",
        },
        {
          say: "Put in x equals zero. Then you find a famous one.",
          text: "Put in $x = 0$. Then you find a famous one.",
          cue: "pulse:f,many",
          formula: "\\int_0^{\\infty}\\dfrac{\\sin u}{u}\\,du = \\dfrac\\pi2",
        },
      ],
      stop: {
        question:
          "How big is $\\dfrac2\\pi\\displaystyle\\int_0^{\\infty}\\dfrac{\\sin u\\cos ux}{u}\\,du$ at $x = 3$?",
        say: "The pulse stands from minus one to one. How big is its Fourier integral at x equals three?",
        choices: ["1", "$\\dfrac12$", "0", "$\\dfrac\\pi2$"],
        answer: 2,
        because:
          "The integral gives back the pulse, and $x = 3$ lies outside of it. No integration is needed.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "State the conditions and the formula first. Then say that f is even or odd.",
          text: "State the conditions and the formula first. Then say that $f$ is even or odd.",
          cue: "write:2",
        },
        {
          say: "Do the inner integral by parts. These two results come again and again.",
          cue: "write:3",
        },
        {
          say: "Put it in, and bring the two over pi to the other side.",
          text: "Put it in, and bring the $2/\\pi$ to the other side.",
          cue: "write:4",
        },
        {
          say: "Last, say for which x it holds.",
          text: "Last, say for which $x$ it holds.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [k, u] = rand.of([
      [2, 4],
      [1, 3],
      [3, 1],
      [2, 1],
    ]);
    const m = rand.of([1, 2]);
    const x = rand.of([0.5, 1]);
    const c = rand.of([3, 5, 8]);
    const edge = rand.of([2, 4]);
    const q = rand.of([3, 5, 7]);
    const inner = u / (k * k + u * u);
    const outer = (PI / (2 * m)) * Math.exp(-m * x);
    const power = m === 1 ? "e^{-x}" : `e^{-${m}x}`;
    return [
      number(
        `How big is $\\displaystyle\\int_0^{\\infty} e^{-${k === 1 ? "" : k}t}\\sin ${u === 1 ? "" : u}t\\,dt$?`,
        inner,
        "",
        `It is $\\dfrac{u}{k^2 + u^2}$ with $k = ${k}$ and $u = ${u}$: $\\dfrac{${u}}{${k * k} + ${u * u}} = ${tidy(inner, 3)}$.`,
      ),
      number(
        `The Fourier integral of $${power}$ shows that $\\displaystyle\\int_0^{\\infty}\\dfrac{\\cos ux}{${m * m} + u^2}\\,du = \\dfrac{\\pi}{${2 * m}}${power}$. How big is this integral at $x = ${x}$? Give three decimals.`,
        outer,
        "",
        `$\\dfrac{\\pi}{${2 * m}}e^{-${m * x}} = ${tidy(outer, 3)}$.`,
      ),
      sort(
        rand,
        "Which form of the Fourier integral do you use?",
        {
          Cosines: [
            "$f(x) = f(-x)$",
            "$\\displaystyle\\int_0^{\\infty}\\dfrac{\\cos ux}{4 + u^2}\\,du$ is asked",
            "A pulse from $-2$ to 2",
          ],
          Sines: [
            "$f(-x) = -f(x)$",
            "$\\displaystyle\\int_0^{\\infty}\\dfrac{u\\sin ux}{4 + u^2}\\,du$ is asked",
          ],
        },
        "The wave in the integral has the same symmetry as the function: cosines for even, sines for odd.",
      ),
      choice(
        rand,
        "Which function has no Fourier integral?",
        [
          "$f(x) = 1$ for every $x$",
          "$f(x) = e^{-|x|}$",
          "$f(x) = \\dfrac{1}{1 + x^2}$",
          "$f(x) = 1$ for $|x| < 9$, and 0 outside",
        ],
        "$\\int |f|\\,dx$ has to be finite. Under the constant 1, the area grows without end.",
      ),
      number(
        `$f(x) = ${c}$ for $|x| < ${edge}$, and $f(x) = 0$ outside. What does its Fourier integral give at $x = ${edge}$?`,
        c / 2,
        "",
        `$x = ${edge}$ is a jump from ${c} to 0. The integral gives the middle, ${c / 2}.`,
      ),
      choice(
        rand,
        `$\\displaystyle\\int_0^{\\infty}\\dfrac{\\sin u}{u}\\,du = \\dfrac\\pi2$. How big is $\\displaystyle\\int_0^{\\infty}\\dfrac{\\sin ${q}u}{u}\\,du$?`,
        [
          "$\\dfrac\\pi2$",
          `$\\dfrac{${q}\\pi}{2}$`,
          `$\\dfrac{\\pi}{${2 * q}}$`,
          "0",
        ],
        `Put $v = ${q}u$. Then $\\dfrac{du}{u} = \\dfrac{dv}{v}$, so nothing changes.`,
      ),
      order(
        rand,
        "You find $\\displaystyle\\int_0^{\\infty}\\dfrac{\\cos ux}{k^2 + u^2}\\,du$ with a Fourier integral. What comes first?",
        [
          "Take $f = e^{-kx}$ for $x > 0$, and make it even",
          "Write the cosine form of the Fourier integral",
          "Work out $\\int_0^{\\infty} e^{-kt}\\cos ut\\,dt$",
          "Put it in: $e^{-kx}$ is now an integral over $u$",
          "Multiply by $\\dfrac{\\pi}{2k}$",
        ],
        "The left side stays $e^{-kx}$ all the time. So in the last step you can solve for the integral.",
      ),
    ];
  },
  written: [
    (rand) => {
      const k = rand.of([2, 4, 5]);
      return {
        ask: `Let $f(x) = e^{-${k}x}$ for $x > 0$, and $f(-x) = -f(x)$. Find the Fourier integral of $f$, and use it to find $\\displaystyle\\int_0^{\\infty}\\dfrac{u\\sin ux}{${k * k} + u^2}\\,du$ for $x > 0$. What does the Fourier integral give at $x = 0$?`,
        guide: [
          [
            1,
            "$f$ is odd, so $f(x) = \\dfrac2\\pi\\displaystyle\\int_0^{\\infty}\\sin ux\\int_0^{\\infty} f(t)\\sin ut\\,dt\\,du$",
          ],
          [
            2,
            `$\\displaystyle\\int_0^{\\infty} e^{-${k}t}\\sin ut\\,dt = \\left[\\dfrac{e^{-${k}t}(-${k}\\sin ut - u\\cos ut)}{${k * k} + u^2}\\right]_0^{\\infty} = \\dfrac{u}{${k * k} + u^2}$`,
          ],
          [
            1,
            `$e^{-${k}x} = \\dfrac2\\pi\\displaystyle\\int_0^{\\infty}\\dfrac{u\\sin ux}{${k * k} + u^2}\\,du$ for $x > 0$`,
          ],
          [1, `The integral is $\\dfrac\\pi2 e^{-${k}x}$`],
          [
            1,
            "At $x = 0$ the function jumps from $-1$ to 1. The integral gives the middle, 0",
          ],
        ],
      };
    },
    (rand) => {
      const a = rand.of([2, 3, 4]);
      return {
        ask: `Find the Fourier integral of $f(x) = \\begin{cases} 1, & |x| < ${a}\\\\ 0, & |x| > ${a}\\end{cases}$. Then write down $\\displaystyle\\int_0^{\\infty}\\dfrac{\\sin ${a}u\\cos ux}{u}\\,du$ for every $x$.`,
        guide: [
          [
            1,
            "$f$ is even: $f(x) = \\dfrac2\\pi\\displaystyle\\int_0^{\\infty}\\cos ux\\int_0^{\\infty} f(t)\\cos ut\\,dt\\,du$",
          ],
          [
            1,
            `$\\displaystyle\\int_0^{${a}}\\cos ut\\,dt = \\dfrac{\\sin ${a}u}{u}$`,
          ],
          [
            1,
            `$f(x) = \\dfrac2\\pi\\displaystyle\\int_0^{\\infty}\\dfrac{\\sin ${a}u\\cos ux}{u}\\,du$`,
          ],
          [1, `$|x| < ${a}$: $\\dfrac\\pi2$. $|x| > ${a}$: 0`],
          [
            1,
            `$|x| = ${a}$: a jump, so $\\dfrac\\pi4$, from the middle $\\dfrac12$`,
          ],
        ],
      };
    },
  ],
  past: {
    test: [],
    final: [
      "03786ecd-8139-4087-9d79-48b482ed087f",
      "4b66e1e7-8f86-4fb2-b871-25687613f0a2",
      "4c436259-1f10-42b8-a27d-48173c1f7940",
    ],
  },
};
export default lesson;
