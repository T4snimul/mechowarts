import { arrow, box, circle, graph, placeIn, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { fraction, moved, plus, tidy, times, type Frame } from "./parts-pde";

const hump = (y: number) => 1.1 * Math.exp(-1.3 * y * y);
const frame: Frame = { at: [30, 95, 610, 215], x: [-6.6, 6.6], y: [0, 1.25] };
const on = placeIn(frame);

/** m1 and m2 are the roots: D^2 - (m1 + m2) DD' + m1 m2 D'^2. */
const operator = (m1: number, m2: number) =>
  `D^2 ${plus(-m1 - m2, "DD'")} ${plus(m1 * m2, "D'^2")}`;

const lesson: Lesson = {
  id: "pde-higher-order",
  course: "Math 2127",
  title: "Linear PDEs of higher order",
  topics: ["Linear equation of higher order"],
  asked:
    "In four of the nine finals in our bank, 2019, 2022, 2023 and 2024, for 5 or 6 marks, and in the class test of 2026 for 10. The left side is always of this kind. The right side is a power of $e$, a power of $x$, a root, or $y\\cos x$.",
  recap: "write",
  stages: {
    main: {
      steps: [
        "${r - s - 12t = e^{5x + y}}$",
        "${(D^2 - DD' - 12D'^2)z = e^{5x + y}}$",
        "${m^2 - m - 12 = 0}$, so ${m = 4}$ or ${-3}$",
        "C.F. ${= \\varphi_1(y + 4x) + \\varphi_2(y - 3x)}$",
        "${F(5, 1) = 25 - 5 - 12 = 8}$",
        "P.I. ${= \\dfrac18\\,e^{5x + y}}$",
      ],
    },
    parts: {
      label:
        "Two ways lead to z. With zero on the right side you get the complementary function, C.F. With f on the right side you get the particular integral, P.I. Both are added.",
      draw: [
        box(20, 55, 190, 90, ["right side", "0"], { part: "own" }),
        arrow(214, 100, 286, 100, { part: "own" }),
        box(290, 55, 150, 90, "C.F.", { part: "own", tone: "action" }),
        box(20, 265, 190, 90, ["right side", "f(x, y)"], { part: "forced" }),
        arrow(214, 310, 286, 310, { part: "forced" }),
        box(290, 265, 150, 90, "P.I.", { part: "forced", tone: "action" }),
        arrow(440, 120, 512, 184, { part: "sum" }),
        arrow(440, 290, 512, 226, { part: "sum" }),
        circle(536, 205, 28, "+", { part: "sum" }),
        arrow(566, 205, 618, 205, { part: "sum" }),
        text(646, 205, "z", { part: "sum" }),
      ],
    },
    moves: {
      label:
        "A hump over the axis y, for x equal to zero. One step further in x, a hump with m equal to four has moved four to the left, and one with m equal to minus three has moved three to the right.",
      draw: [
        graph({
          ...frame,
          xName: "y",
          xMarks: [
            [-4, "−4"],
            [3, "3"],
          ],
          curves: [
            { f: hump, from: -2, to: 2, part: "start" },
            {
              f: (y) => hump(y + 4),
              from: -6,
              to: -2,
              part: "left",
              tone: "action",
            },
            {
              f: (y) => hump(y - 3),
              from: 1,
              to: 5,
              part: "right",
              tone: "action",
            },
          ],
        }),
        text(on(0, 0)[0] + 72, on(0, 1.05)[1], "x = 0", { part: "start" }),
        text(on(-4, 0)[0], 70, "x = 1, m = 4", {
          part: "left",
          tone: "action",
        }),
        text(on(3.6, 0)[0], 70, "x = 1, m = −3", {
          part: "right",
          tone: "action",
        }),
        arrow(...on(-1.1, 0.55), ...on(-2.9, 0.55), {
          part: "left",
          tone: "action",
        }),
        arrow(...on(1, 0.55), ...on(2.05, 0.55), {
          part: "right",
          tone: "action",
        }),
      ],
    },
    factors: {
      head: ["Factor of F", "Part of the C.F."],
      rows: [
        ["${D - mD'}$", "${\\varphi(y + mx)}$"],
        [
          "${(D - mD')^2}$",
          "${\\varphi_1(y + mx)}$ ${+\\; x\\,\\varphi_2(y + mx)}$",
        ],
        ["$D$", "$\\varphi(y)$"],
        ["$D'$", "$\\varphi(x)$"],
        ["${D - mD' - c}$", "${e^{cx}\\varphi(y + mx)}$"],
      ],
    },
    right: {
      head: ["Right side", "P.I."],
      rows: [
        ["${e^{ax + by}}$", "${\\dfrac{1}{F(a, b)}\\,e^{ax + by}}$"],
        ["$f(v)$, ${v = ax + by}$", "Over ${F(a, b)}$, integrate $n$ times"],
        ["${x^m y^n}$", "Series in ${D'/D}$"],
        ["${F(a, b) = 0}$", "An $x$ comes in front"],
        ["${y\\cos x}$", "Factor by factor"],
      ],
    },
    series: {
      steps: [
        "P.I. ${= \\dfrac{1}{D^2 - DD' - 12D'^2}\\,xy}$",
        "${= \\dfrac{1}{D^2}\\left(1 + \\dfrac{D'}{D} + \\dots\\right)xy}$",
        "${= \\dfrac{1}{D^2}\\left(xy + \\dfrac{x^2}{2}\\right)}$",
        "${= \\dfrac{x^3y}{6} + \\dfrac{x^4}{24}}$",
      ],
    },
    other: {
      steps: [
        "${\\dfrac{1}{D - 2D'}\\,y\\,e^x}$, with ${m = 2}$",
        "Put ${y = c - 2x}$",
        "${\\displaystyle\\int (c - 2x)e^x\\,dx = (c - 2x + 2)e^x}$",
        "Back with ${c = y + 2x}$: ${(y + 2)e^x}$",
      ],
    },
    fail: {
      steps: [
        "${(D^2 - DD' - 12D'^2)z = e^{4x + y}}$",
        "${F(4, 1) = 16 - 4 - 12 = 0}$",
        "${F = (D + 3D')(D - 4D')}$",
        "${D + 3D'}$ gives ${4 + 3 = 7}$",
        "${D - 4D'}$ gives $x$: P.I. ${= \\dfrac x7\\,e^{4x + y}}$",
      ],
    },
    write: {
      steps: [
        "${F(D, D')z = f(x, y)}$",
        "$m$ for $D$, 1 for $D'$. The roots",
        "The C.F., with $x$ for a double root",
        "The P.I. for each part of the right side",
        "${z = }$ C.F. ${+}$ P.I.",
      ],
    },
  },
  scenes: [
    {
      id: "parts",
      title: "Two parts make z",
      lines: [
        {
          say: "Here every derivative has the order two. With D for the derivative by x, and D prime for the one by y, it gets short.",
          text: "Here every derivative has the order 2. With $D$ for the derivative by $x$, and $D'$ for the one by $y$, it gets short.",
          cue: "main:2",
          formula:
            "D = \\dfrac{\\partial}{\\partial x}, \\quad D' = \\dfrac{\\partial}{\\partial y}",
        },
        {
          say: "The solution has two parts. The complementary function fits when the right side is zero. An engineer calls it the natural response.",
          text: "The solution has two parts. The **complementary function** (C.F.) fits when the right side is 0. An engineer calls it the natural response.",
          cue: "parts:own",
          formula: "z = \\text{C.F.} + \\text{P.I.}",
        },
        {
          say: "The particular integral answers the right side. That is the forced response. Add both.",
          text: "The **particular integral** (P.I.) answers the right side. That is the forced response. Add both.",
          cue: "parts:forced,sum",
        },
      ],
    },
    {
      id: "own",
      title: "The complementary function",
      lines: [
        {
          say: "For the first part, try a shape that only moves. One step in x, and it stands m further to the left.",
          text: "For the first part, try a shape that only moves. One step in $x$, and it stands $m$ further to the left.",
          cue: "moves:start,left",
          formula: "z = \\varphi(y + mx)",
        },
        {
          say: "Each D brings a factor m, and each D prime only a one. So write m for D, and one for D prime. This is the auxiliary equation.",
          text: "Each $D$ brings a factor $m$, and each $D'$ only a 1. So write $m$ for $D$, and 1 for $D'$. This is the **auxiliary equation**.",
          cue: "main:3",
          formula: "",
        },
        {
          say: "Its roots say how the shapes move. Which shapes they are is free, so the two functions are arbitrary.",
          cue: "moves:left,right",
          formula: "\\varphi_1(y + 4x) + \\varphi_2(y - 3x)",
        },
        {
          say: "If a root comes twice, you still need two different parts. So the second one gets an x in front.",
          text: "If a root comes twice, you still need two different parts. So the second one gets an $x$ in front.",
          cue: "factors:2",
          formula: "",
        },
        {
          say: "Not all terms have the same order? Then look for factors with a number c. They bring a power of e.",
          text: "Not all terms have the same order? Then look for factors with a number $c$. They bring a power of $e$.",
          cue: "factors:5",
        },
      ],
      stop: {
        question:
          "What is the general solution of $(D^2 - 6DD' + 9D'^2)z = 0$?",
        say: "Look at this equation. What is its general solution?",
        choices: [
          "$\\varphi_1(y + 3x) + \\varphi_2(y + 3x)$",
          "$\\varphi_1(y + 3x) + \\varphi_2(y - 3x)$",
          "$\\varphi_1(y - 3x) + x\\,\\varphi_2(y - 3x)$",
          "$\\varphi_1(y + 3x) + x\\,\\varphi_2(y + 3x)$",
        ],
        answer: 3,
        because:
          "$m^2 - 6m + 9 = (m - 3)^2$, so the root 3 comes twice. Two functions of the same $y + 3x$ would be only one function, so one of them needs an $x$.",
      },
    },
    {
      id: "forced",
      title: "The particular integral",
      lines: [
        {
          say: "Now the right side. For a power of e, put its two numbers into F, and divide by the result.",
          text: "Now the right side. For a power of $e$, put its two numbers into $F$, and divide by the result.",
          cue: "main:6",
          formula: "\\dfrac{1}{F(a, b)}\\,e^{ax + by}",
        },
        {
          say: "Sines and roots of a x plus b y work the same way. But then you integrate too, as often as the order says.",
          text: "Sines and roots of $ax + by$ work the same way. But then you integrate too, as often as the order says.",
          cue: "right:2",
          formula: "\\dfrac{1}{F(a, b)}\\iint f(v)\\,dv\\,dv",
        },
        {
          say: "For powers of x and y, take D squared out and write a series. One over D means: integrate by x.",
          text: "For powers of $x$ and $y$, take $D^2$ out and write a series. $1/D$ means: integrate by $x$.",
          cue: "series:2",
          formula: "",
        },
        {
          say: "D prime makes x out of x y, and zero out of x. So the series ends soon.",
          text: "$D'$ makes $x$ out of $xy$, and 0 out of $x$. So the series ends soon.",
          cue: "series:4",
        },
        {
          say: "For the rest, such as y times cosine x, take one factor after the other. Put c minus m x for y, integrate by x, and put y back.",
          text: "For the rest, such as $y\\cos x$, take one factor after the other. Put $c - mx$ for $y$, integrate by $x$, and put $y$ back.",
          cue: "other:4",
        },
      ],
    },
    {
      id: "fail",
      title: "When F is zero",
      lines: [
        {
          say: "Sometimes F of a and b is zero. Then the right side is already a part of the complementary function, and you can't divide.",
          text: "Sometimes $F(a, b) = 0$. Then the right side is already a part of the C.F., and you can't divide.",
          cue: "fail:2",
          formula: "",
        },
        {
          say: "So split F into its factors. Use the harmless one as before. Here it gives a seven.",
          text: "So split $F$ into its factors. Use the harmless one as before. Here it gives a 7.",
          cue: "fail:4",
        },
        {
          say: "The factor that is zero gives an x. If it comes twice, it gives x squared over two.",
          text: "The factor that is zero gives an $x$. If it comes twice, it gives $x^2/2$.",
          cue: "fail:5",
          formula: "\\dfrac{1}{(bD - aD')^n}\\,f = \\dfrac{x^n}{b^n\\,n!}\\,f",
        },
      ],
      stop: {
        question: "What is the P.I. of $(D^2 - D'^2)z = e^{x + y}$?",
        say: "Look at this equation. What is its particular integral?",
        choices: [
          "$\\dfrac x2\\,e^{x + y}$",
          "$\\dfrac{x^2}{2}\\,e^{x + y}$",
          "$\\dfrac12\\,e^{x + y}$",
          "There is none, because $F = 0$",
        ],
        answer: 0,
        because:
          "$F = (D + D')(D - D')$. The first factor gives $1 + 1 = 2$. The second one is zero, and it comes only once, so it gives $x$.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Write the equation with D and D prime. For r, s and t it is D squared, D D prime, and D prime squared.",
          text: "Write the equation with $D$ and $D'$. For $r$, $s$ and $t$ it is $D^2$, $DD'$ and $D'^2$.",
          cue: "write:1",
        },
        {
          say: "Then the auxiliary equation, its roots, and the complementary function.",
          cue: "write:3",
        },
        {
          say: "Take each part of the right side on its own. Check first that F is not zero.",
          text: "Take each part of the right side on its own. Check first that $F$ is not zero.",
          cue: "write:4",
        },
        {
          say: "Add everything, and say that the functions are arbitrary.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [m1, m2] = rand.of([
      [5, -2],
      [4, 1],
      [6, -1],
      [3, -5],
    ]);
    const k = rand.of([2, 4, 5]);
    const [a, b, f] = rand.of([
      [2, 1, 5],
      [4, 2, 20],
      [1, -1, -4],
    ]);
    const [c, d] = rand.of([
      [2, 1],
      [3, 1],
      [1, 3],
      [1, 2],
    ]);
    const size = c * c + d * d;
    const inside = `${times(c, "x")} ${plus(d, "y")}`;
    const [zero, other] = rand.of([
      [3, 1],
      [5, 1],
      [4, -1],
      [2, -2],
    ]);
    return [
      number(
        `Write the auxiliary equation of $r ${plus(-m1 - m2, "s")} ${plus(m1 * m2, "t")} = 0$. How big is its larger root $m$?`,
        m1,
        "",
        `$m^2 ${plus(-m1 - m2, "m")} ${plus(m1 * m2)} = 0$ is $(m ${plus(-m1)})(m ${plus(-m2)}) = 0$. The roots are ${m1} and $${m2}$.`,
      ),
      choice(
        rand,
        `What is the general solution of $(D ${plus(-k, "D'")})^2 z = 0$?`,
        [
          `$\\varphi_1${moved(k)} + x\\,\\varphi_2${moved(k)}$`,
          `$\\varphi_1${moved(k)} + \\varphi_2${moved(k)}$`,
          `$\\varphi_1${moved(-k)} + x\\,\\varphi_2${moved(-k)}$`,
          `$\\varphi_1${moved(k)} + \\varphi_2${moved(-k)}$`,
        ],
        `The factor $D ${plus(-k, "D'")}$ has the root $m = ${k}$, and gives functions of $y + ${k}x$. It comes twice, so the second one gets an $x$.`,
      ),
      number(
        `The P.I. of $(D^2 + 2DD' - 3D'^2)z = e^{${times(a, "x")} ${plus(b, "y")}}$ is $C\\,e^{${times(a, "x")} ${plus(b, "y")}}$. How big is $C$?`,
        1 / f,
        "",
        `$F(${a}, ${b}) = ${a * a} ${plus(2 * a * b)} - ${3 * b * b} = ${f}$, so $C = \\dfrac{1}{${f}} = ${tidy(1 / f)}$.`,
      ),
      choice(
        rand,
        `What is the P.I. of $(D^2 + D'^2)z = \\sin(${inside})$?`,
        [
          `$-\\dfrac{1}{${size}}\\sin(${inside})$`,
          `$\\dfrac{1}{${size}}\\sin(${inside})$`,
          `$-\\dfrac{1}{${size}}\\cos(${inside})$`,
          `$-\\dfrac{1}{${c + d}}\\sin(${inside})$`,
        ],
        `$F(${c}, ${d}) = ${c * c} + ${d * d} = ${size}$. Integrating a sine twice gives minus the sine.`,
      ),
      number(
        `The P.I. of $(D ${plus(-zero, "D'")})(D ${plus(-other, "D'")})z = e^{${zero}x + y}$ is $K\\,x\\,e^{${zero}x + y}$. How big is $K$?`,
        1 / (zero - other),
        "",
        `$D ${plus(-zero, "D'")}$ is zero here, and gives the $x$. The other factor gives $${zero} ${plus(-other)} = ${zero - other}$, so $K = \\dfrac{1}{${zero - other}} = ${tidy(1 / (zero - other), 3)}$.`,
      ),
      sort(
        rand,
        "$F = D^2 - 4D'^2$. For which right sides can you simply divide by $F(a, b)$?",
        {
          "Divide by $F(a, b)$": [
            "$e^{x + y}$",
            "$\\cos(x + 3y)$",
            "$e^{4x - y}$",
          ],
          "$F(a, b) = 0$": ["$e^{2x + y}$", "$\\sin(2x - y)$"],
        },
        "$F(a, b) = a^2 - 4b^2$ is zero when $a = 2b$ or $a = -2b$.",
      ),
      order(
        rand,
        "Solve a linear PDE of higher order. What comes first?",
        [
          "Write it as $F(D, D')z = f(x, y)$",
          "Put $m$ for $D$ and 1 for $D'$",
          "Write the C.F. from the roots",
          "Check if $F(a, b)$ is zero",
          "Find the P.I. and add it",
        ],
        "The roots also tell you when a right side is dangerous: it is, when it is part of the C.F.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [m1, m2] = rand.of([
        [2, -3],
        [3, -1],
        [2, 5],
        [-1, -2],
      ]);
      const k = rand.of([6, 12, 18]);
      const f = (1 - m1) * (1 - m2);
      const e = `${f < 0 ? "-" : ""}\\dfrac{1}{${Math.abs(f)}}\\,e^{x + y}`;
      const cube = times(k / 6, "x^3");
      return {
        ask: `$r ${plus(-m1 - m2, "s")} ${plus(m1 * m2, "t")} = e^{x + y} + ${k}x$, with $r = \\dfrac{\\partial^2 z}{\\partial x^2}$, $s = \\dfrac{\\partial^2 z}{\\partial x\\,\\partial y}$, $t = \\dfrac{\\partial^2 z}{\\partial y^2}$. Find the complementary function, the particular integral for each part of the right side, and the general solution.`,
        guide: [
          [1, `$(${operator(m1, m2)})z = e^{x + y} + ${k}x$`],
          [
            1,
            `$m^2 ${plus(-m1 - m2, "m")} ${plus(m1 * m2)} = 0$, so $m = ${m1}, ${m2}$`,
          ],
          [
            1,
            `C.F. $= \\varphi_1${moved(m1)} + \\varphi_2${moved(m2)}$, with arbitrary functions`,
          ],
          [1, `$F(1, 1) = ${f}$, so the first P.I. is $${e}$`],
          [
            1,
            `$\\dfrac{1}{D^2}\\left(1 + \\dots\\right)${k}x = \\dfrac{1}{D^2}\\,${k}x$, because $D'x = 0$`,
          ],
          [1, `So the second P.I. is $${cube}$`],
          [
            1,
            `$z = \\varphi_1${moved(m1)} + \\varphi_2${moved(m2)} ${f < 0 ? "" : "+"} ${e} + ${cube}$`,
          ],
        ],
      };
    },
    (rand) => {
      const a = rand.of([2, 3, 4]);
      const f = a * a + a - 2;
      return {
        ask: `Solve $(D^2 + DD' - 2D'^2)z = \\sqrt{${a}x + y}$, where $D = \\dfrac{\\partial}{\\partial x}$ and $D' = \\dfrac{\\partial}{\\partial y}$.`,
        guide: [
          [1, "$m^2 + m - 2 = 0$, so $m = 1, -2$"],
          [
            1,
            "C.F. $= \\varphi_1(y + x) + \\varphi_2(y - 2x)$, with arbitrary functions",
          ],
          [
            1,
            `$v = ${a}x + y$ and $F(${a}, 1) = ${a * a} + ${a} - 2 = ${f}$, which is not 0`,
          ],
          [
            1,
            `P.I. $= \\dfrac{1}{${f}}\\displaystyle\\iint\\sqrt v\\,dv\\,dv = \\dfrac{1}{${f}} \\cdot \\dfrac{4}{15}\\,v^{5/2}$`,
          ],
          [
            1,
            `$z = \\varphi_1(y + x) + \\varphi_2(y - 2x) + ${fraction(4, 15 * f)}(${a}x + y)^{5/2}$`,
          ],
        ],
      };
    },
  ],
  past: {
    test: ["4c7de6b6-cd58-4e5b-925d-28d2bb247963"],
    final: [
      "376fc47c-452b-4e0d-a8c2-18085bc8514e",
      "60b445f7-80e4-46fe-b08b-5290dcfa85db",
      "f32c2fbe-24bf-4e0a-afb1-c4e24e68e58f",
      "768e8a90-1269-455e-9ed0-bde3cc255f92",
      "1f6f3b9f-7ee4-494b-8559-4097364d42bf",
    ],
  },
};
export default lesson;
