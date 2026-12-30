import { box, graph, placeIn, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  longRod,
  PI,
  shortRod,
  tidy,
  wrappedRod,
  type Frame,
} from "./parts-fourier";

const long: Frame = { at: [110, 150, 520, 210], x: [0, 3], y: [0, 1.1] };
const onLong = placeIn(long);
const short: Frame = { at: [110, 150, 460, 210], x: [0, 3], y: [0, 7] };
const onShort = placeIn(short);
const wrapped: Frame = { ...short, y: [0, 3.5] };
const onWrapped = placeIn(wrapped);

const lesson: Lesson = {
  id: "fourier-boundary",
  course: "Math 2127",
  title: "Heat in a rod",
  topics: ["Application to boundary value problems"],
  asked:
    "In six of the nine finals in our bank, for 5 to 8 marks. It was always the heat equation: for a long rod that starts with a power of e or a warm piece, or for a short rod with both ends cold or both ends wrapped.",
  recap: "write",
  stages: {
    rod: {
      label:
        "A long rod with its left end in ice. Below it, the temperature along the rod. At the start it falls from one like a power of e. Later it is zero at the ice, has a low top further inside, and gets flatter.",
      draw: [
        box(20, 45, 90, 60, "ice", { part: "ice" }),
        box(110, 55, 520, 40, [], { part: "ice" }),
        text(370, 25, "rod", { part: "ice", small: true }),
        graph({
          ...long,
          xName: "x",
          curves: [
            { f: (x) => Math.exp(-2 * x), part: "start" },
            { f: (x) => longRod(x, 0.02), part: "later", tone: "action" },
            { f: (x) => longRod(x, 0.12), part: "later", tone: "action" },
          ],
        }),
        text(onLong(0.42, 0)[0], onLong(0, 0.85)[1], "at the start", {
          part: "start",
          at: "start",
        }),
        text(onLong(0.95, 0)[0], onLong(0, 0.4)[1], "later", {
          part: "later",
          tone: "action",
          at: "start",
        }),
        text(60, 150, "U", { part: "ice" }),
      ],
    },
    plan: {
      steps: [
        "Transform in $x$: $U(x,t)$ becomes $u(\\omega,t)$",
        "Solve what is left, only in $t$",
        "Go back from $u$ to $U$",
      ],
    },
    pick: {
      head: ["You know", "So use"],
      rows: [
        ["$x > 0$, $U(0,t)$", "sine transform"],
        ["$x > 0$, $U_x(0,t)$", "cosine transform"],
        ["$0 < x < l$, $U$ at both ends", "finite sine"],
        ["$0 < x < l$, $U_x$ at both ends", "finite cosine"],
      ],
    },
    parts: {
      steps: [
        "${\\displaystyle\\int_0^{\\infty} U_{xx}\\sin\\omega x\\,dx}$. Far away $U$ and $U_x$ are 0",
        "${= -\\omega\\displaystyle\\int_0^{\\infty} U_x\\cos\\omega x\\,dx}$",
        "Again: ${= -\\omega\\big[U\\cos\\omega x\\big]_0^{\\infty} - \\omega^2 u_s}$",
        "${= \\omega\\,U(0,t) - \\omega^2 u_s}$",
      ],
    },
    solve: {
      steps: [
        "Start: ${u_s(\\omega,0) = \\displaystyle\\int_0^{\\infty} e^{-2x}\\sin\\omega x\\,dx}$ ${= \\dfrac{\\omega}{4 + \\omega^2}}$",
        "$U(0,t) = 0$, so ${\\dfrac{du_s}{dt} = -3\\omega^2 u_s}$",
        "${u_s = \\dfrac{\\omega}{4 + \\omega^2}\\,e^{-3\\omega^2 t}}$",
        "${U = \\dfrac2\\pi\\displaystyle\\int_0^{\\infty}\\dfrac{\\omega\\,e^{-3\\omega^2 t}}{4 + \\omega^2}\\sin\\omega x\\,d\\omega}$",
      ],
    },
    short: {
      label:
        "A short rod with ice at both ends. Below it, the temperature. At the start it is six everywhere. A little later only the ends are colder. Then it looks like half a sine wave, and sinks.",
      draw: [
        box(20, 45, 90, 60, "ice", { part: "ice" }),
        box(110, 55, 460, 40, [], { part: "ice" }),
        box(570, 45, 90, 60, "ice", { part: "ice" }),
        graph({
          ...short,
          xMarks: [[3, "3"]],
          curves: [
            { f: () => 6, part: "start" },
            { f: (x) => shortRod(x, 0.03), part: "later", tone: "action" },
            { f: (x) => shortRod(x, 0.4), part: "later", tone: "action" },
            { f: (x) => shortRod(x, 1.2), part: "later", tone: "action" },
          ],
        }),
        text(onShort(1.5, 0)[0], onShort(0, 6.7)[1], "at the start: 6", {
          part: "start",
        }),
        text(onShort(1.5, 0)[0], onShort(0, 0.9)[1], "later", {
          part: "later",
          tone: "action",
        }),
      ],
    },
    finite: {
      steps: [
        "Start: ${\\displaystyle\\int_0^3 6\\sin\\dfrac{n\\pi x}{3}\\,dx}$ ${= \\dfrac{18}{n\\pi}\\left(1 - (-1)^n\\right)}$",
        "In $t$: ${\\dfrac{du_s}{dt} = -\\dfrac{n^2\\pi^2}{9}\\,u_s}$",
        "Back: ${U = \\dfrac23\\displaystyle\\sum_{n=1}^{\\infty} u_s\\sin\\dfrac{n\\pi x}{3}}$",
        "${U = \\dfrac{24}{\\pi}\\displaystyle\\sum_{n\\text{ odd}}\\dfrac1n\\,e^{-n^2\\pi^2 t/9}\\sin\\dfrac{n\\pi x}{3}}$",
      ],
    },
    wrapped: {
      label:
        "A short rod with both ends wrapped. At the start the temperature rises evenly from zero to three. Later the line gets flatter, and at last it is one and a half everywhere.",
      draw: [
        box(60, 45, 50, 60, [], { part: "wool", dashed: true }),
        box(110, 55, 460, 40, [], { part: "wool" }),
        box(570, 45, 50, 60, [], { part: "wool", dashed: true }),
        text(340, 25, "both ends wrapped", { part: "wool", small: true }),
        graph({
          ...wrapped,
          xMarks: [[3, "3"]],
          curves: [
            { f: (x) => x, part: "start" },
            { f: (x) => wrappedRod(x, 0.25), part: "later", tone: "action" },
            { f: () => 1.5, part: "later", tone: "action", dashed: true },
          ],
        }),
        text(onWrapped(2.15, 0)[0], onWrapped(0, 2.85)[1], "at the start", {
          part: "start",
          at: "end",
        }),
        text(onWrapped(0.55, 0)[0], onWrapped(0, 1.8)[1], "the mean", {
          part: "later",
          tone: "action",
        }),
      ],
    },
    rules: {
      head: ["Transform", "$U_{xx}$ becomes"],
      rows: [
        ["sine", "${\\omega\\,U(0,t) - \\omega^2 u_s}$"],
        ["cosine", "${-U_x(0,t) - \\omega^2 u_c}$"],
        ["finite sine, $U = 0$", "$-\\dfrac{n^2\\pi^2}{l^2}\\,u_s$"],
        ["finite cosine, $U_x = 0$", "$-\\dfrac{n^2\\pi^2}{l^2}\\,u_c$"],
      ],
    },
    write: {
      steps: [
        "Say which transform, and why: value or slope, one end or two",
        "Transform the equation, with $U_{xx}$ by parts",
        "Transform the start, and solve in $t$",
        "Go back, with ${\\dfrac2\\pi\\displaystyle\\int}$ or ${\\dfrac2l\\sum}$. Finite cosine: add ${\\dfrac{u_c(0,t)}{l}}$",
      ],
    },
  },
  scenes: [
    {
      id: "rod",
      title: "A rod that cools down",
      lines: [
        {
          say: "A long rod is warm near its end. Now you hold this end in ice. How warm is it later, at each place?",
          cue: "rod:ice,start",
          formula: "U(x,0) = e^{-2x}, \\quad U(0,t) = 0",
        },
        {
          say: "The heat runs into the ice, and also deeper into the rod. So the curve gets lower and flatter.",
          cue: "rod:ice,later",
        },
        {
          say: "This is the equation for it. It is hard, because it has a derivative in time and another one in x.",
          text: "This is the equation for it. It is hard, because it has a derivative in $t$ and another one in $x$.",
          cue: "rod:start,later",
          formula:
            "\\dfrac{\\partial U}{\\partial t} = 3\\,\\dfrac{\\partial^2 U}{\\partial x^2}",
        },
        {
          say: "A Fourier transform takes the derivative in x away. Then only time is left, and that is easy.",
          text: "A Fourier transform takes the derivative in $x$ away. Then only time is left, and that is easy.",
          cue: "plan:3",
        },
        {
          say: "Which transform? Look at what you know at the end of the rod: the value, or the slope.",
          cue: "pick:2",
          formula: "",
        },
      ],
    },
    {
      id: "twice",
      title: "Where the end comes in",
      lines: [
        {
          say: "Here is the reason. Transform the second derivative with a sine, and integrate by parts.",
          cue: "parts:2",
        },
        {
          say: "Do it once more, and the value at the end comes out. So you must know it.",
          cue: "parts:4",
          formula: "U_{xx} \\;\\to\\; \\omega\\,U(0,t) - \\omega^2 u_s",
        },
        {
          say: "With a cosine, the slope at the end comes out instead.",
          cue: "pick:2",
          formula: "U_{xx} \\;\\to\\; -U_x(0,t) - \\omega^2 u_c",
        },
      ],
      stop: {
        question:
          "The end of a long rod is wrapped, so no heat gets out: $U_x(0,t) = 0$. Which transform do you take?",
        say: "The end of a long rod is wrapped, so that no heat gets out. Which transform do you take?",
        choices: [
          "The sine transform",
          "The finite sine transform",
          "The cosine transform",
          "Both work equally well",
        ],
        answer: 2,
        because:
          "You know the slope at the end, and the cosine asks for it. The sine transform would ask for $U(0,t)$, and nobody told you that.",
      },
    },
    {
      id: "solve",
      title: "The long rod",
      lines: [
        {
          say: "Back to the rod in ice. We take the sine transform, and start with time zero.",
          cue: "solve:1",
          formula: "U_t = 3U_{xx}, \\quad U(x,0) = e^{-2x}",
        },
        {
          say: "The ice gives zero, so this short equation is left. omega is just a number in it.",
          text: "The ice gives zero, so this short equation is left. $\\omega$ is just a number in it.",
          cue: "solve:2",
        },
        {
          say: "Its solution dies away. Fast waves die first, and that is why the curve gets smooth.",
          cue: "solve:3",
        },
        {
          say: "Go back with two over pi. You can leave the integral like this. It is the answer.",
          text: "Go back with $2/\\pi$. You can leave the integral like this. It is the answer.",
          cue: "solve:4",
        },
      ],
    },
    {
      id: "short",
      title: "A rod with two ends",
      lines: [
        {
          say: "This rod is short, and both ends are in ice. Only waves that are zero at both ends fit.",
          cue: "short:ice,start",
          formula: "U_t = U_{xx}, \\quad U(x,0) = 6",
        },
        {
          say: "So take the finite sine transform. It has a whole number n where omega was.",
          text: "So take the **finite** sine transform. It has a whole number $n$ where $\\omega$ was.",
          cue: "pick:3",
          formula: "u_s(n,t) = \\int_0^3 U\\sin\\dfrac{n\\pi x}{3}\\,dx",
        },
        {
          say: "The steps are the same. Transform the start, and let each wave die away in time.",
          cue: "finite:2",
        },
        {
          say: "On the way back you add up, with two over the length in front. Only odd waves are left.",
          cue: "finite:4",
        },
        {
          say: "After a while only the first wave is left. The rod cools like half a sine.",
          cue: "short:ice,later",
          formula: "e^{-\\pi^2 t/9}\\sin\\dfrac{\\pi x}{3}",
        },
        {
          say: "Now wrap both ends instead. The slope is zero there, so take cosines. No heat is lost, and the rod ends at its mean.",
          cue: "wrapped:wool,start,later",
          formula: "U_x(0,t) = U_x(3,t) = 0",
        },
      ],
      stop: {
        question:
          "Both ends of a rod are wrapped, and it starts with $U = 7$ everywhere. What is $U$ later?",
        say: "Both ends of a rod are wrapped, and it starts with seven everywhere. What is the temperature later?",
        choices: [
          "It falls to 0",
          "Half a sine wave that is 7 high",
          "3.5 everywhere",
          "7 everywhere, at any time",
        ],
        answer: 3,
        because:
          "No heat gets out, and inside there is no difference that could make it flow. In the finite cosine transform only $n = 0$ is not zero, and this part does not die away.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Say which transform you take, and why.",
          cue: "write:1",
        },
        {
          say: "Transform the equation, and show the integration by parts. That earns marks.",
          cue: "write:2",
        },
        {
          say: "Transform the start too. Then solve in time, and go back.",
          cue: "write:4",
        },
        {
          say: "These four lines do most of the work. Learn them.",
          cue: "rules",
        },
      ],
    },
  ],
  practice: (rand) => {
    const k = rand.of([2, 4, 5]);
    const w = rand.of([2, 3]);
    const [c, l] = rand.of([
      [5, 2],
      [10, 3],
      [4, 5],
    ]);
    const [m, long] = rand.of([
      [2, 5],
      [3, 4],
      [4, 3],
    ]);
    const end = rand.of([5, 8, 20]);
    const wave = rand.of([2, 3]);
    const high = rand.of([4, 9]);
    return [
      sort(
        rand,
        "Which transform fits?",
        {
          Sine: ["Long rod, its end is kept at 20 degrees"],
          Cosine: ["Long rod, its end is wrapped"],
          "Finite sine": [
            "Rod of length 2, both ends in ice",
            "Rod of length 5, both ends kept at 30 degrees",
          ],
          "Finite cosine": ["Rod of length 4, both ends wrapped"],
        },
        "A known value asks for sines, and a known slope for cosines. Two ends make it finite.",
      ),
      number(
        `$U_t = ${k}U_{xx}$ for $x > 0$, with $U(0,t) = 0$. The sine transform dies away like $e^{-ct}$. How big is $c$ at $\\omega = ${w}$?`,
        k * w * w,
        "",
        `$\\dfrac{du_s}{dt} = -${k}\\omega^2 u_s$, so $c = ${k} \\cdot ${w}^2 = ${k * w * w}$.`,
      ),
      number(
        `A rod with $0 < x < ${l}$ starts with $U = ${c}$ everywhere. How big is its finite sine transform for $n = 1$ at $t = 0$?`,
        (2 * c * l) / PI,
        "",
        `$\\displaystyle\\int_0^{${l}} ${c}\\sin\\dfrac{\\pi x}{${l}}\\,dx = \\dfrac{${c} \\cdot ${l}}{\\pi}(1 - \\cos\\pi) = \\dfrac{${2 * c * l}}{\\pi} = ${tidy((2 * c * l) / PI)}$.`,
      ),
      number(
        `A rod with $0 < x < ${long}$ is wrapped at both ends, and starts with $U = ${m}x$. Which temperature does it have after a very long time?`,
        (m * long) / 2,
        "",
        `Only the mean is left: $\\dfrac{1}{${long}}\\displaystyle\\int_0^{${long}} ${m}x\\,dx = ${tidy((m * long) / 2)}$.`,
      ),
      choice(
        rand,
        `$U_t = U_{xx}$ for $x > 0$, but now the end is kept at $U(0,t) = ${end}$. Which equation do you get for the sine transform $u_s$?`,
        [
          `$\\dfrac{du_s}{dt} = ${end}\\omega - \\omega^2 u_s$`,
          "$\\dfrac{du_s}{dt} = -\\omega^2 u_s$",
          `$\\dfrac{du_s}{dt} = ${end} - \\omega^2 u_s$`,
          `$\\dfrac{du_s}{dt} = -${end}\\omega - \\omega^2 u_s$`,
        ],
        `By parts, $U_{xx}$ becomes $\\omega\\,U(0,t) - \\omega^2 u_s$, and $U(0,t) = ${end}$. It is no longer zero.`,
      ),
      choice(
        rand,
        `A rod with $0 < x < 1$ has both ends in ice, $U_t = U_{xx}$, and $U(x,0) = ${high}\\sin ${wave}\\pi x$. What is $U(x,t)$?`,
        [
          `$${high}e^{-${wave * wave}\\pi^2 t}\\sin ${wave}\\pi x$`,
          `$${high}e^{-${wave}\\pi t}\\sin ${wave}\\pi x$`,
          `$${high}e^{-\\pi^2 t}\\sin ${wave}\\pi x$`,
          `$${high}e^{-${wave * wave}\\pi^2 t}\\sin \\pi x$`,
        ],
        `The start is one single wave, $n = ${wave}$. It keeps its shape, and dies away with $n^2\\pi^2 = ${wave * wave}\\pi^2$. No sum is needed.`,
      ),
      order(
        rand,
        "Solve the heat equation for a long rod. What comes first?",
        [
          "Choose the sine or the cosine transform",
          "Transform both sides of the equation",
          "Put in what you know at $x = 0$",
          "Solve the equation in $t$",
          "Find its constant from $U(x,0)$",
          "Go back to $U(x,t)$",
        ],
        "The end of the rod goes in with the second derivative. The start gives the constant.",
      ),
    ];
  },
  written: [
    (rand) => {
      const k = rand.of([4, 5]);
      const a = rand.of([3, 4]);
      return {
        ask: `A very long rod lies along $x > 0$, with $\\dfrac{\\partial U}{\\partial t} = ${k}\\dfrac{\\partial^2 U}{\\partial x^2}$. Its end stays at $U(0,t) = 0$, and it starts with $U(x,0) = e^{-${a}x}$. Find $U(x,t)$ with a Fourier transform.`,
        guide: [
          [
            1,
            "$U(0,t)$ is known, so the sine transform: $u_s(\\omega,t) = \\displaystyle\\int_0^{\\infty} U\\sin\\omega x\\,dx$",
          ],
          [
            1,
            "By parts twice, with $U$ and $U_x$ zero far away: $U_{xx} \\to \\omega\\,U(0,t) - \\omega^2 u_s = -\\omega^2 u_s$",
          ],
          [
            1,
            `$\\dfrac{du_s}{dt} = -${k}\\omega^2 u_s$, so $u_s = C(\\omega)\\,e^{-${k}\\omega^2 t}$`,
          ],
          [
            1,
            `$C = u_s(\\omega,0) = \\displaystyle\\int_0^{\\infty} e^{-${a}x}\\sin\\omega x\\,dx = \\dfrac{\\omega}{${a * a} + \\omega^2}$`,
          ],
          [
            1,
            `$U(x,t) = \\dfrac2\\pi\\displaystyle\\int_0^{\\infty}\\dfrac{\\omega\\,e^{-${k}\\omega^2 t}}{${a * a} + \\omega^2}\\sin\\omega x\\,d\\omega$`,
          ],
        ],
      };
    },
    (rand) => {
      const l = rand.of([2, 4, 5]);
      const m = rand.of([2, 3]);
      return {
        ask: `A rod with $0 < x < ${l}$ is wrapped at both ends, so $U_x(0,t) = U_x(${l},t) = 0$. It starts with $U(x,0) = ${m}x$, and $U_t = U_{xx}$. Find $U(x,t)$. What is left after a long time?`,
        guide: [
          [
            1,
            `The slopes are known, so the finite cosine transform: $u_c(n,t) = \\displaystyle\\int_0^{${l}} U\\cos\\dfrac{n\\pi x}{${l}}\\,dx$`,
          ],
          [
            1,
            `By parts, $\\dfrac{du_c}{dt} = -\\dfrac{n^2\\pi^2}{${l * l}}\\,u_c$, so $u_c = u_c(n,0)\\,e^{-n^2\\pi^2 t/${l * l}}$`,
          ],
          [
            1,
            `$n = 0$: $u_c(0,0) = \\displaystyle\\int_0^{${l}} ${m}x\\,dx = ${(m * l * l) / 2}$`,
          ],
          [
            1,
            `$n \\ge 1$: $u_c(n,0) = \\dfrac{${m * l * l}}{n^2\\pi^2}\\left((-1)^n - 1\\right)$, which is 0 for even $n$`,
          ],
          [
            1,
            `Back with $\\dfrac{u_c(0,t)}{${l}} + \\dfrac{2}{${l}}\\sum$: $U = ${(m * l) / 2} - \\dfrac{${4 * m * l}}{\\pi^2}\\displaystyle\\sum_{n\\text{ odd}}\\dfrac{1}{n^2}\\,e^{-n^2\\pi^2 t/${l * l}}\\cos\\dfrac{n\\pi x}{${l}}$`,
          ],
          [1, `After a long time only the mean is left: $U = ${(m * l) / 2}$`],
        ],
      };
    },
  ],
  past: {
    test: [],
    final: [
      "0ae0d8e8-7c41-47e3-8403-6487378b37ee",
      "1fa192c5-24e5-4ac1-9010-fb3143e6144e",
      "440d4579-5f67-43bd-b001-87794f027c9d",
      "b29e9bc0-b0d6-4de2-9a2b-1ff825bc06c1",
      "bb2fa1e5-4c25-4c7b-a21f-60b7c3287cb6",
    ],
  },
};
export default lesson;
