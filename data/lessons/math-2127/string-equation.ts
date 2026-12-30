import {
  arrow,
  dot,
  graph,
  line,
  path,
  placeIn,
  text,
  type Draw,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { tidy, type Frame } from "./parts-pde";

const PI = Math.PI;
const swing = (x: number) => Math.sin(x) + 0.25 * Math.sin(2 * x);
const string: Frame = { at: [60, 80, 560, 220], x: [0, PI], y: [0, 1.25] };
const on = placeIn(string);
const hill = (x: number) => Math.exp(-1.5 * x * x);
const rope: Frame = { at: [40, 80, 590, 220], x: [-6, 6], y: [0, 2.2] };
const onRope = placeIn(rope);

/** The string in its mode n, at both ends of its swing. */
const mode = (n: number): Draw => {
  const frame: Frame = {
    at: [40, 135 * n - 115, 480, 100],
    x: [0, PI],
    y: [-1, 1],
  };
  const place = placeIn(frame);
  const wave = (sign: number) =>
    "M" +
    Array.from({ length: 121 }, (_, i) =>
      place((i * PI) / 120, sign * Math.sin((n * i * PI) / 120)).join(" "),
    ).join("L");
  const part = `m${n}`;
  return [
    line(...place(0, 0), ...place(PI, 0), { part, tone: "soft" }),
    path(wave(1), { part, tone: "action" }),
    path(wave(-1), { part, tone: "action", dashed: true }),
    dot(...place(0, 0), { part }),
    dot(...place(PI, 0), { part }),
    text(600, place(0, 0)[1], `n = ${n}`, { part }),
  ];
};

const lesson: Lesson = {
  id: "string-equation",
  course: "Math 2127",
  title: "The vibrating string",
  topics: [
    "Partial differential equations governing transverse vibrations of elastic string its solution",
  ],
  asked:
    "In all four finals from 2021 to 2024, for 5 or 6 marks, and in the class test of 2026. You separate the variables, or show that a given function fits the equation. In 2024 it was a transmission line.",
  recap: "write",
  stages: {
    string: {
      label:
        "A string between two fixed ends, 0 and l, that is pulled up. At the place x it stands y over its rest line.",
      draw: [
        graph({
          ...string,
          yName: "y",
          curves: [{ f: swing, part: "curve" }],
        }),
        dot(...on(0, 0), { part: "ends" }),
        dot(...on(PI, 0), { part: "ends" }),
        text(on(0, 0)[0], 332, "0", { part: "ends" }),
        text(on(PI, 0)[0] - 8, 332, "l", { part: "ends" }),
        arrow(on(1.9, 0)[0], on(1.9, 0)[1] - 3, ...on(1.9, swing(1.9) - 0.03), {
          part: "point",
          tone: "action",
        }),
        text(on(1.9, 0)[0] - 18, on(0, 0.38)[1], "y(x, t)", {
          part: "point",
          tone: "action",
          at: "end",
        }),
        text(on(1.9, 0)[0], 332, "x", { part: "point", tone: "action" }),
      ],
    },
    piece: {
      label:
        "A short piece of the string, bent like a hill. The tension pulls at both of its ends, along the string. Both pulls point a little down, so together they pull the piece back.",
      draw: [
        path("M230 200Q340 125 450 200", { part: "piece" }),
        arrow(230, 200, 137, 263, { part: "pull" }),
        arrow(450, 200, 543, 263, { part: "pull" }),
        text(120, 295, "tension", { part: "pull" }),
        text(560, 295, "tension", { part: "pull" }),
        arrow(340, 180, 340, 290, { part: "back", tone: "action" }),
        text(340, 322, "back", { part: "back", tone: "action" }),
      ],
    },
    letters: {
      head: ["Letter", "Meaning"],
      rows: [
        ["$y$", "Displacement across the string"],
        ["$x$", "Place along the string"],
        ["$t$", "Time"],
        ["$c$", "Speed of the waves"],
        ["$c^2$", "Tension over mass per length"],
      ],
    },
    separate: {
      steps: [
        "Try ${y = X(x)\\,T(t)}$",
        "${X\\,T'' = c^2\\,X''\\,T}$",
        "${\\dfrac{X''}{X} = \\dfrac{T''}{c^2\\,T} = k}$",
        "${k = -p^2}$: ${X'' = -p^2X}$",
        "${X = c_1\\cos px + c_2\\sin px}$",
        "${T = c_3\\cos pct + c_4\\sin pct}$",
      ],
    },
    cases: {
      head: ["$k$", "$X$", "Fits?"],
      rows: [
        ["$p^2$", "${c_1e^{px} + c_2e^{-px}}$", "No"],
        ["$0$", "${c_1 x + c_2}$", "No"],
        ["$-p^2$", "${c_1\\cos px + c_2\\sin px}$", "Yes"],
      ],
    },
    ends: {
      steps: [
        "${y = 0}$ at ${x = 0}$: ${c_1 = 0}$",
        "${y = 0}$ at ${x = l}$: ${\\sin pl = 0}$",
        "So ${p = \\dfrac{n\\pi}{l}}$, ${n = 1, 2, 3, \\dots}$",
        "At rest for ${t = 0}$: ${c_4 = 0}$",
        "${y = \\displaystyle\\sum b_n\\sin\\dfrac{n\\pi x}{l}\\cos\\dfrac{n\\pi ct}{l}}$",
      ],
    },
    modes: {
      label:
        "The first three modes of a string. The first one is a single arch. The second one has two halves that swing against each other, and a point in the middle that rests. The third one has three parts.",
      draw: [mode(1), mode(2), mode(3)],
    },
    example: {
      steps: [
        "${y(x, 0) = x(\\pi - x)}$, ${l = \\pi}$",
        "${b_n = \\dfrac2\\pi\\displaystyle\\int_0^\\pi x(\\pi - x)\\sin nx\\,dx}$",
        "${b_n = \\dfrac{4}{\\pi n^3}\\left(1 - (-1)^n\\right)}$",
        "${b_1 = \\dfrac{8}{\\pi}}$, ${b_2 = 0}$, ${b_3 = \\dfrac{8}{27\\pi}}$",
        "${y = b_1\\sin x\\cos ct}$ ${+\\; b_3\\sin 3x\\cos 3ct + \\dots}$",
      ],
    },
    runs: {
      label:
        "A long string with a hill in the middle at the start. Later, two hills of half the height run apart, each with the speed c.",
      draw: [
        graph({
          ...rope,
          curves: [
            { f: (x) => 2 * hill(x), part: "start" },
            { f: (x) => hill(x + 3.3), part: "apart", tone: "action" },
            { f: (x) => hill(x - 3.3), part: "apart", tone: "action" },
          ],
        }),
        text(onRope(0, 0)[0] + 74, 90, "t = 0", { part: "start" }),
        text(onRope(-3.3, 0)[0], 148, "f(x + ct)", {
          part: "apart",
          tone: "action",
        }),
        text(onRope(3.3, 0)[0], 148, "f(x − ct)", {
          part: "apart",
          tone: "action",
        }),
        arrow(onRope(-2.6, 0)[0], 178, onRope(-4, 0)[0], 178, {
          part: "apart",
          tone: "action",
        }),
        arrow(onRope(2.6, 0)[0], 178, onRope(4, 0)[0], 178, {
          part: "apart",
          tone: "action",
        }),
        text(628, 330, "x"),
      ],
    },
    laplace: {
      steps: [
        "${z = f(x + iy) + f(x - iy)}$",
        "${z_{xx} = f''(x + iy) + f''(x - iy)}$",
        "${z_{yy} = i^2\\,z_{xx} = -z_{xx}}$",
        "So ${z_{xx} + z_{yy} = 0}$",
        "${iy = ct}$: ${u = f(x + ct) + f(x - ct)}$",
        "${u_{tt} = c^2\\,u_{xx}}$",
      ],
    },
    cable: {
      steps: [
        "${-v_x = L\\,i_t}$ and ${-i_x = C\\,v_t}$",
        "So ${v_{tt} = c^2\\,v_{xx}}$ with ${c^2 = \\dfrac{1}{LC}}$",
        "Grounded ends: ${v = 0}$ there",
        "$i$ constant at the start: ${v_t = 0}$",
        "Find $v$, then $i$ from ${i_t = -\\dfrac1L\\,v_x}$",
      ],
    },
    write: {
      steps: [
        "${\\dfrac{\\partial^2 y}{\\partial t^2} = c^2\\,\\dfrac{\\partial^2 y}{\\partial x^2}}$ and its letters",
        "${y = XT}$, and both sides equal to $k$",
        "All three cases of $k$, and why ${k = -p^2}$",
        "Ends first: ${c_1 = 0}$, ${p = \\dfrac{n\\pi}{l}}$",
        "Then the start: ${c_4 = 0}$ and $b_n$",
      ],
    },
  },
  scenes: [
    {
      id: "string",
      title: "What the equation says",
      lines: [
        {
          say: "A guitar string is fixed at both ends. At the place x and the time t, it stands y over its rest line.",
          text: "A guitar string is fixed at both ends. At the place $x$ and the time $t$, it stands $y$ over its rest line.",
          cue: "string:curve,ends,point",
        },
        {
          say: "Look at a short piece. The tension pulls at both of its ends, but the piece is bent. So something is left over that pulls it back.",
          cue: "piece:piece,pull,back",
        },
        {
          say: "The more it is bent, the harder it is pulled back. That is all the equation says: acceleration equals c squared times the bend.",
          text: "The more it is bent, the harder it is pulled back. That is all the equation says: acceleration equals $c^2$ times the bend.",
          cue: "piece:piece,back",
          formula:
            "\\dfrac{\\partial^2 y}{\\partial t^2} = c^2\\,\\dfrac{\\partial^2 y}{\\partial x^2}",
        },
        {
          say: "Know what each letter means. A tight, light string has fast waves.",
          text: "Know what each letter means. A tight, light string has fast waves.",
          cue: "letters:5",
        },
      ],
    },
    {
      id: "separate",
      title: "Separate the variables",
      lines: [
        {
          say: "Try a product: one function of x alone, times one function of t alone.",
          text: "Try a product: one function of $x$ alone, times one function of $t$ alone.",
          cue: "separate:2",
          formula: "",
        },
        {
          say: "Divide by both. Now the left side knows only x, and the right side only t. They are always equal, so both are the same constant, k.",
          text: "Divide by both. Now the left side knows only $x$, and the right side only $t$. They are always equal, so both are the same constant, $k$.",
          cue: "separate:3",
        },
        {
          say: "Three cases are possible: k is positive, zero, or negative. Write down all of them.",
          text: "Three cases are possible: $k$ is positive, zero, or negative. Write down all of them.",
          cue: "cases:3",
        },
        {
          say: "With the negative one you get sines and cosines, in x and in t.",
          text: "With ${k = -p^2}$ you get sines and cosines, in $x$ and in $t$.",
          cue: "separate:6",
        },
      ],
      stop: {
        question: "Why can $k$ not be positive here?",
        say: "Why can the constant not be positive here?",
        choices: [
          "The speed $c$ would be negative",
          "$e^{px}$ does not solve $X'' = p^2X$",
          "$c_1e^{px} + c_2e^{-px}$ is zero at both ends only if it is zero everywhere",
        ],
        answer: 2,
        because:
          "$X(0) = 0$ gives $c_2 = -c_1$. Then $X(l) = c_1(e^{pl} - e^{-pl}) = 0$ gives $c_1 = 0$. Nothing would move at all.",
      },
    },
    {
      id: "ends",
      title: "The ends choose the waves",
      lines: [
        {
          say: "Now use the ends. At zero, only the cosine is left, so c one is zero. At l, the sine has to be zero.",
          text: "Now use the ends. At ${x = 0}$ only the cosine is left, so ${c_1 = 0}$. At ${x = l}$ the sine has to be zero.",
          cue: "ends:2",
        },
        {
          say: "So a whole number of arches fits between the ends. These are the modes of the string.",
          text: "So a whole number of arches fits between the ends. These are the **modes** of the string.",
          cue: "modes:m1,m2,m3",
          formula: "p = \\dfrac{n\\pi}{l}",
        },
        {
          say: "The mode n swings n times as fast as the first one. The first one gives the tone that you hear.",
          text: "The mode $n$ swings $n$ times as fast as the first one. The first one gives the tone that you hear.",
          cue: "modes:m1,m2,m3",
          formula: "f_n = \\dfrac{n\\,c}{2l}",
        },
        {
          say: "Let go at rest means that y has no speed at the start. That removes the sine of t. Then add all modes.",
          text: "Let go at rest means ${\\dfrac{\\partial y}{\\partial t} = 0}$ at the start. That removes the sine of $t$. Then add all modes.",
          cue: "ends:5",
          formula: "",
        },
        {
          say: "At the start, the cosines are one. What is left is a half range sine series of the first shape. So you know how to find b n.",
          text: "At the start, the cosines are 1. What is left is a half range sine series of the first shape. So you know how to find $b_n$.",
          cue: "example:2",
        },
        {
          say: "Integrate by parts. For this start, only the odd modes are there, and each keeps its own cosine.",
          cue: "example:5",
        },
      ],
      stop: {
        question:
          "Ends 0 and $\\pi$, $c = 1$, at rest. Start: $5\\sin x + 2\\sin 3x$. What is $y$?",
        say: "This string starts at rest, with two sines. What is y?",
        choices: [
          "$(5\\sin x + 2\\sin 3x)\\cos t$",
          "$5\\sin x\\cos t + 2\\sin 3x\\cos 3t$",
          "$5\\sin x\\sin t + 2\\sin 3x\\sin 3t$",
          "$7\\sin 4x\\cos 4t$",
        ],
        answer: 1,
        because:
          "The start is already a sine series, with $b_1 = 5$ and $b_3 = 2$. Each mode swings with its own cosine. No integral is needed.",
      },
    },
    {
      id: "runs",
      title: "Two waves that run",
      lines: [
        {
          say: "There is a second way to see it. Any shape that runs with the speed c, to the left or to the right, fits the equation too.",
          text: "There is a second way to see it. Any shape that runs with the speed $c$, to the left or to the right, fits the equation too.",
          cue: "runs:start,apart",
          formula: "y = f(x + ct) + f(x - ct)",
        },
        {
          say: "An exam may start from Laplace's equation, with x plus i y. Differentiate twice by y, and i squared brings the minus.",
          text: "An exam may start from Laplace's equation, with ${x + iy}$. Differentiate twice by $y$, and $i^2$ brings the minus.",
          cue: "laplace:4",
          formula: "",
        },
        {
          say: "Then put c t for i y. Laplace's equation turns into the wave equation, and its solutions turn into waves.",
          text: "Then put $ct$ for $iy$. Laplace's equation turns into the wave equation, and its solutions turn into waves.",
          cue: "laplace:6",
        },
        {
          say: "A cable without resistance is a string too. Grounded ends are fixed ends, and a constant current means at rest.",
          cue: "cable:5",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "State the equation, and what y, x, t and c mean.",
          text: "State the equation, and what $y$, $x$, $t$ and $c$ mean.",
          cue: "write:1",
        },
        {
          say: "Separate, and show the three cases. Say in one sentence why the constant is negative.",
          cue: "write:3",
        },
        {
          say: "Use the ends before the start. The ends give p, and the start gives b n.",
          text: "Use the ends before the start. The ends give $p$, and the start gives $b_n$.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [l, speed] = rand.of([
      [0.5, 200],
      [0.8, 160],
      [0.6, 240],
      [0.4, 120],
    ]);
    const n = rand.of([2, 3]);
    const [pull, mass] = rand.of([
      [80, 0.2],
      [90, 0.1],
      [100, 0.04],
      [32, 0.02],
    ]);
    const [a, b] = rand.of([
      [3, 2],
      [4, 1],
      [6, 5],
    ]);
    const m = rand.of([2, 3, 4]);
    const c = rand.of([2, 3]);
    const second = b === 1 ? "" : b;
    const high = rand.of([0.1, 0.2, 0.5]);
    const [coil, plates] = rand.of([
      [0.25, 100],
      [0.2, 80],
      [0.4, 100],
      [0.36, 100],
    ]);
    // Microhenry times picofarad is 1e-18, so the root is in 1e9 m/s.
    const cable = 10 / Math.sqrt(coil * plates);
    return [
      number(
        `A string has the mass ${mass} kg per meter, and a tension of ${pull} N. How fast do its waves run?`,
        Math.sqrt(pull / mass),
        "m/s",
        `$c^2 = \\dfrac{\\text{tension}}{\\text{mass per length}} = \\dfrac{${pull}}{${mass}} = ${tidy(pull / mass)}$, so $c = ${tidy(Math.sqrt(pull / mass))}$ m/s.`,
      ),
      number(
        `A string is ${l} m long, and its waves run at ${speed} m/s. What is the frequency of its mode $n = ${n}$?`,
        (n * speed) / (2 * l),
        "Hz",
        `$f_n = \\dfrac{nc}{2l} = \\dfrac{${n} \\cdot ${speed}}{2 \\cdot ${l}} = ${tidy((n * speed) / (2 * l))}$ Hz.`,
      ),
      choice(
        rand,
        `A string with the ends 0 and $\\pi$ starts at rest, as $${a}\\sin x + ${second}\\sin ${m}x$. Its waves have $c = ${c}$. What is $y$?`,
        [
          `$${a}\\sin x\\cos ${c}t + ${second}\\sin ${m}x\\cos ${m * c}t$`,
          `$(${a}\\sin x + ${second}\\sin ${m}x)\\cos ${c}t$`,
          `$${a}\\sin x\\sin ${c}t + ${second}\\sin ${m}x\\sin ${m * c}t$`,
          `$${a}\\sin x\\cos t + ${second}\\sin ${m}x\\cos ${m}t$`,
        ],
        `Each mode keeps its own cosine, with $nct$ inside. At rest means no sine of $t$.`,
      ),
      sort(
        rand,
        "Which ones solve $\\dfrac{\\partial^2 y}{\\partial t^2} = 9\\,\\dfrac{\\partial^2 y}{\\partial x^2}$?",
        {
          Solves: ["$\\sin 2x\\cos 6t$", "$(x + 3t)^2$", "$\\cos(x - 3t)$"],
          "Does not": ["$\\sin 2x\\cos 2t$", "$e^{-9t}\\sin x$"],
        },
        "Here $c = 3$. Whatever depends on $x + 3t$ or $x - 3t$ fits, and so does $\\sin px\\cos 3pt$. $e^{-9t}\\sin x$ fits the heat equation.",
      ),
      number(
        `A string with the ends 0 and $\\pi$ starts at rest, as $${high}\\,x(\\pi - x)$. How big is $b_1$?`,
        (8 * high) / PI,
        "",
        `$b_1 = \\dfrac2\\pi\\displaystyle\\int_0^\\pi ${high}\\,x(\\pi - x)\\sin x\\,dx = \\dfrac2\\pi \\cdot ${high} \\cdot 4 = ${tidy((8 * high) / PI, 3)}$.`,
      ),
      number(
        `A cable without resistance has $L = ${coil}$ µH and $C = ${plates}$ pF per meter. How fast do its waves run, in $10^8$ m/s?`,
        cable,
        "",
        `$c = \\dfrac{1}{\\sqrt{LC}} = \\dfrac{1}{\\sqrt{${coil} \\cdot 10^{-6} \\cdot ${plates} \\cdot 10^{-12}}} = ${tidy(cable)} \\cdot 10^8$ m/s.`,
      ),
      order(
        rand,
        "Solve the string by separation of variables. What comes first?",
        [
          "Put in $y = X(x)\\,T(t)$",
          "Set both sides equal to $k$",
          "Reject $k > 0$ and $k = 0$",
          "Use the two ends to get $p = \\dfrac{n\\pi}{l}$",
          "Use the first shape to get $b_n$",
        ],
        "The ends hold for all times, so they choose the modes. The first shape only says how much of each mode there is.",
      ),
    ];
  },
  written: [
    (rand) => {
      const high = rand.of([2, 3, 5]);
      return {
        ask: `A string with the ends $x = 0$ and $x = l$ is held as $y = ${high}\\,x(l - x)$ and let go at rest. Solve $\\dfrac{\\partial^2 y}{\\partial t^2} = c^2\\,\\dfrac{\\partial^2 y}{\\partial x^2}$ by separation of variables.`,
        guide: [
          [
            1,
            "$y = XT$ gives $\\dfrac{X''}{X} = \\dfrac{T''}{c^2\\,T} = k$, a constant",
          ],
          [
            1,
            "For $k > 0$ and $k = 0$, the fixed ends allow only $y = 0$. So $k = -p^2$",
          ],
          [1, "$y = (c_1\\cos px + c_2\\sin px)(c_3\\cos pct + c_4\\sin pct)$"],
          [
            1,
            "The ends: $c_1 = 0$ and $\\sin pl = 0$, so $p = \\dfrac{n\\pi}{l}$. At rest: $c_4 = 0$",
          ],
          [
            1,
            `$b_n = \\dfrac2l\\displaystyle\\int_0^l ${high}\\,x(l - x)\\sin\\dfrac{n\\pi x}{l}\\,dx = \\dfrac{${4 * high}\\,l^2}{n^3\\pi^3}\\left(1 - (-1)^n\\right)$`,
          ],
          [
            1,
            `$y = \\dfrac{${8 * high}\\,l^2}{\\pi^3}\\displaystyle\\sum_{n\\ \\text{odd}} \\dfrac{1}{n^3}\\sin\\dfrac{n\\pi x}{l}\\cos\\dfrac{n\\pi ct}{l}$`,
          ],
        ],
      };
    },
    (rand) => {
      const k = rand.of([2, 3, 4]);
      const c = rand.of([2, 3, 5]);
      const a = rand.of([4, 6, 8]);
      return {
        ask: `Show that $y = ${a}\\sin ${k}x\\cos ${k * c}t$ satisfies $\\dfrac{\\partial^2 y}{\\partial t^2} = ${c * c}\\,\\dfrac{\\partial^2 y}{\\partial x^2}$. Then write it as $f(x + ct) + f(x - ct)$, and say what $c$ is.`,
        guide: [
          [1, `$\\dfrac{\\partial^2 y}{\\partial x^2} = -${k * k}\\,y$`],
          [
            1,
            `$\\dfrac{\\partial^2 y}{\\partial t^2} = -${k * k * c * c}\\,y$`,
          ],
          [
            1,
            `$-${k * k * c * c}\\,y = ${c * c} \\cdot (-${k * k}\\,y)$, so it fits`,
          ],
          [
            1,
            `$2\\sin A\\cos B = \\sin(A + B) + \\sin(A - B)$, so $y = ${a / 2}\\sin ${k}(x + ${c}t) + ${a / 2}\\sin ${k}(x - ${c}t)$`,
          ],
          [
            1,
            `So $f(v) = ${a / 2}\\sin ${k}v$ and $c = ${c}$: the same wave runs to the left and to the right`,
          ],
        ],
      };
    },
  ],
  past: {
    test: ["3a0a1bc8-9b99-4050-8653-e1048d08939f"],
    final: [
      "923317a3-6a5f-4998-afef-76ebd3de0a25",
      "5ff0e198-819e-4140-9d9d-686148528c6a",
      "508f17de-3067-4879-899d-829ddcf567e3",
      "b1ab86cf-4aa0-4961-bb1d-1adedf17d67e",
      "b01cda75-f6b9-4115-9ed1-a820c40a0975",
    ],
  },
};
export default lesson;
