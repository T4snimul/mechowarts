import { graph, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { num, ratio, sum, times, type Frame } from "./parts-math1227-c";

const both: Frame = { at: [60, 40, 560, 330], x: [0, 11], y: [-4.2, 6] };
const forced = (x: number) => Math.cos(x) + 3 * Math.sin(x);
const from = (c: number, d: number) => (x: number) =>
  forced(x) + c * Math.exp(-x) + d * Math.exp(-2 * x);
const grows: Frame = { at: [60, 40, 560, 330], x: [0, 12], y: [-12, 12] };

const lesson: Lesson = {
  id: "ode-particular-integral",
  course: "Math 1227",
  title: "The particular integral",
  topics: [
    "Second order differential equations with constant coefficients",
    "General linear differential equations with constant coefficients",
  ],
  asked:
    "In every final from 2014 to 2023, for 3 to 6 marks each, and often three equations in one paper. On the right stands a power of e, a sine or cosine, a polynomial, or a product of them.",
  recap: "write",
  stages: {
    parts: {
      label:
        "Three solutions of the same equation from three different starts. After a short time all of them follow the dashed wave, which is the particular integral.",
      draw: [
        graph({
          ...both,
          xName: "x",
          yName: "y",
          curves: [
            { f: from(5, -1), part: "starts" },
            { f: from(-6, 2), part: "starts" },
            { f: from(1, 1), part: "starts" },
            { f: forced, part: "forced", tone: "action", dashed: true },
          ],
        }),
      ],
    },
    rules: {
      head: ["Right side", "What to do"],
      rows: [
        ["$e^{ax}$", "Put $D = a$"],
        ["$e^{ax}$, and $F(a) = 0$", "$\\dfrac{x\\,e^{ax}}{F'(a)}$"],
        ["$\\sin ax$, $\\cos ax$", "Put $D^2 = -a^2$"],
        ["$x^2$, $x^3$, ...", "A series in $D$"],
        ["$e^{ax}V(x)$", "$e^{ax}$ out, then ${D \\to D + a}$"],
      ],
    },
    sine: {
      steps: [
        "${\\dfrac{1}{D^2 + 3D + 2}\\,10\\cos x}$ with ${D^2 = -1}$",
        "${= \\dfrac{1}{1 + 3D}\\,10\\cos x}$",
        "${= \\dfrac{1 - 3D}{1 - 9D^2}\\,10\\cos x}$",
        "${= \\dfrac{1 - 3D}{10}\\,10\\cos x}$",
        "${= \\cos x + 3\\sin x}$",
      ],
    },
    grows: {
      label:
        "The curve x sine two x. It swings between two dashed lines, and grows without end.",
      draw: [
        graph({
          ...grows,
          xName: "x",
          yName: "y",
          curves: [
            { f: (x) => x, dashed: true, tone: "soft", part: "hull" },
            { f: (x) => -x, dashed: true, tone: "soft", part: "hull" },
            {
              f: (x) => x * Math.sin(2 * x),
              tone: "action",
              part: "curve",
            },
          ],
        }),
        text(150, 100, "x sin 2x", { part: "curve", tone: "action" }),
      ],
    },
    powers: {
      steps: [
        "${\\dfrac{1}{2 - 3D + D^2}\\,2x^2}$",
        "${= \\left[1 - \\dfrac{3D - D^2}{2}\\right]^{-1}x^2}$",
        "${= \\left(1 + \\dfrac{3D - D^2}{2} + \\dfrac{9D^2}{4}\\right)x^2}$",
        "${= x^2 + \\dfrac{6x - 2}{2} + \\dfrac{9\\cdot 2}{4}}$",
        "${= x^2 + 3x + \\dfrac72}$",
      ],
    },
    shift: {
      steps: [
        "${\\dfrac{1}{(D - 1)^2}\\,6x\\,e^x}$",
        "${= e^x\\,\\dfrac{1}{(D + 1 - 1)^2}\\,6x}$",
        "${= e^x\\,\\dfrac{1}{D^2}\\,6x}$, so integrate twice",
        "${= x^3e^x}$",
      ],
    },
    write: {
      steps: [
        "Roots first: the complementary function ${y_c}$",
        "${y_p = \\dfrac{1}{F(D)}X}$, one term of $X$ at a time",
        "Choose the rule by the right side",
        "Zero below: an extra $x$, and $F'$ below. Zero again: $x^2$ and $F''$",
        "${y = y_c + y_p}$, and only now the start values",
      ],
    },
  },
  scenes: [
    {
      id: "parts",
      title: "Two parts",
      lines: [
        {
          say: "Now something pushes from outside. It stands on the right side of the equation.",
          cue: "parts:starts",
          formula: "(D^2 + 3D + 2)\\,y = 10\\cos x",
        },
        {
          say: "Look at solutions with different starts. Soon they all follow the same wave.",
          cue: "parts:starts,forced",
        },
        {
          say: "This wave is the particular integral. It is one solution that fits the right side.",
          text: "This wave is the **particular integral** $y_p$. It is one solution that fits the right side.",
          cue: "parts:forced",
        },
        {
          say: "The rest comes from the roots, as if the right side were zero. It is the complementary function.",
          text: "The rest comes from the roots, as if the right side were zero. It is the **complementary function** $y_c$.",
          cue: "parts:starts",
          formula: "y = y_c + y_p",
        },
      ],
    },
    {
      id: "exponent",
      title: "A power of e",
      lines: [
        {
          say: "We write the operator under a fraction line. It asks: which function gives the right side, when F of D works on it?",
          text: "We write the operator under a fraction line. It asks: which function gives $X$, when $F(D)$ works on it?",
          cue: "rules:0",
          formula: "y_p = \\dfrac{1}{F(D)}\\,X",
        },
        {
          say: "For e to the a x, each D only gives a factor a. So put a for D.",
          text: "For $e^{ax}$, each $D$ only gives a factor $a$. So put $a$ for $D$.",
          cue: "rules:1",
          formula: "\\dfrac{1}{F(D)}\\,e^{ax} = \\dfrac{e^{ax}}{F(a)}",
        },
        {
          say: "If that is zero below, a is one of the roots. Then differentiate F, and multiply by x.",
          text: "If $F(a) = 0$, then $a$ is one of the roots. Differentiate $F$, and multiply by $x$.",
          cue: "rules:2",
          formula: "\\dfrac{x\\,e^{ax}}{F'(a)}",
        },
      ],
      stop: {
        question: "What is $y_p$ for $(D^2 + 3D + 2)\\,y = e^{-x}$?",
        say: "The operator is D squared plus three D plus two, and the right side is e to the minus x. What is the particular integral?",
        choices: [
          "$x\\,e^{-x}$",
          "$\\dfrac{e^{-x}}{6}$",
          "$e^{-x}$",
          "$\\dfrac{x\\,e^{-x}}{5}$",
        ],
        answer: 0,
        because:
          "$F(-1) = 1 - 3 + 2 = 0$, so the plain rule fails. $F'(D) = 2D + 3$ gives $F'(-1) = 1$, and so $x\\,e^{-x}$. With $+1$ in place of $-1$ you would get 6 and 5.",
      },
    },
    {
      id: "sine",
      title: "Sine and cosine",
      lines: [
        {
          say: "Differentiate a cosine twice, and it comes back with minus a squared. So put that for D squared.",
          text: "Differentiate $\\cos ax$ twice, and it comes back with $-a^2$. So put that for $D^2$.",
          cue: "sine:2",
          formula: "",
        },
        {
          say: "A single D may be left. Multiply above and below, so that only D squared is below. Put it in again.",
          text: "A single $D$ may be left. Multiply above and below, so that only $D^2$ is below. Put it in again.",
          cue: "sine:4",
        },
        {
          say: "Now let D work on the cosine. This is the wave from the beginning.",
          text: "Now let $D$ work on the cosine. This is the wave from the beginning.",
          cue: "sine:5",
        },
        {
          say: "What if D squared plus a squared stands below? Then the push has the rhythm of the system itself.",
          text: "What if $D^2 + a^2$ stands below? Then the push has the rhythm of the system itself.",
          cue: "grows:curve",
          formula: "(D^2 + 4)\\,y = 4\\cos 2x",
        },
        {
          say: "The swing grows and grows. That is resonance, and again the rule gets an x.",
          text: "The swing grows and grows. That is **resonance**, and again the rule gets an $x$.",
          cue: "grows:curve,hull",
          formula:
            "\\begin{gathered}\\tfrac{1}{D^2 + a^2}\\cos ax = \\tfrac{x}{2a}\\sin ax\\\\\\tfrac{1}{D^2 + a^2}\\sin ax = -\\tfrac{x}{2a}\\cos ax\\end{gathered}",
        },
      ],
      stop: {
        question: "What is $y_p$ for $(D^2 + 9)\\,y = \\sin 2x$?",
        say: "The operator is D squared plus nine, and the right side is the sine of two x. What is the particular integral?",
        choices: [
          "$\\dfrac{\\sin 2x}{5}$",
          "$\\dfrac{\\sin 2x}{13}$",
          "$-\\dfrac{x\\cos 2x}{4}$",
          "$\\dfrac{\\sin 2x}{11}$",
        ],
        answer: 0,
        because:
          "$D^2 = -4$, so below stands $-4 + 9 = 5$. There is no resonance, because the system itself swings with 3.",
      },
    },
    {
      id: "products",
      title: "Polynomials and products",
      lines: [
        {
          say: "For a polynomial, write one over F as a series in D. Stop early: the third derivative of x squared is zero.",
          text: "For a polynomial, write $1/F(D)$ as a series in $D$. Stop early: the third derivative of $x^2$ is zero.",
          cue: "powers:3",
          formula: "(D^2 - 3D + 2)\\,y = 2x^2",
        },
        {
          say: "Then differentiate, and add up.",
          cue: "powers:5",
        },
        {
          say: "In a product, take the power of e out first. Then each D becomes D plus a.",
          text: "In a product, take $e^{ax}$ out first. Then each $D$ becomes $D + a$.",
          cue: "shift:2",
          formula:
            "\\dfrac{1}{F(D)}\\,e^{ax}V = e^{ax}\\,\\dfrac{1}{F(D + a)}\\,V",
        },
        {
          say: "What is left is simpler. One over D squared just means: integrate twice.",
          text: "What is left is simpler. $\\dfrac{1}{D^2}$ just means: integrate twice.",
          cue: "shift:4",
        },
        {
          say: "For x times a sine, use the same rule. Write the sine as the imaginary part of a power of e.",
          text: "For $x\\sin ax$, use the same rule. Write $\\sin ax$ as the imaginary part of $e^{iax}$.",
          cue: "rules:5",
          formula: "x\\sin ax = \\operatorname{Im}\\left(x\\,e^{iax}\\right)",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Always start with the roots and the complementary function.",
          cue: "write:1",
          formula: "",
        },
        {
          say: "Take the terms on the right one by one, each with its own rule.",
          cue: "write:3",
        },
        {
          say: "Is it zero below? Then there is an extra x. At the end add both parts.",
          text: "Is it zero below? Then there is an extra $x$. At the end add both parts.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [p, q, a, k] = rand.of([
      [-5, 6, 4, 6],
      [1, -6, 3, 12],
      [2, 1, 1, 8],
      [3, 2, 2, 24],
    ]);
    const below = a * a + p * a + q;
    const [r, s] = rand.of([
      [2, -1],
      [3, 1],
      [-1, 3],
      [4, 2],
    ]);
    const n = rand.of([3, 4, 5]);
    const [w, f, top] = rand.of([
      [1, 2, 6],
      [9, 2, 10],
      [1, 3, 16],
      [16, 3, 21],
    ]);
    const g = rand.of([2, 4, 8]);
    const extra = (by: number) =>
      `$${by < 0 ? "-" : ""}\\dfrac{x\\,e^{${times(r)}x}}{${Math.abs(by)}}$`;
    return [
      number(
        `$(${sum([1, "D^2"], [p, "D"], [q, ""])})\\,y = ${k}e^{${times(a)}x}$, and $y_p = A\\,e^{${times(a)}x}$. How big is $A$?`,
        k / below,
        "",
        `Put $D = ${a}$: $${sum([a * a, ""], [p * a, ""], [q, ""])} = ${below}$. So $A = \\dfrac{${k}}{${below}} = ${k / below}$.`,
      ),
      choice(
        rand,
        `What is $y_p$ for $(${sum([1, "D^2"], [-(r + s), "D"], [r * s, ""])})\\,y = e^{${times(r)}x}$?`,
        [
          extra(r - s),
          `$x\\,e^{${times(r)}x}$`,
          extra(s - r),
          `$\\dfrac{x^2e^{${times(r)}x}}{2}$`,
        ],
        `$F(${r}) = 0$, so ${num(r).replace("-", "−")} is a root. $F'(D) = ${sum([2, "D"], [-(r + s), ""])}$ gives $F'(${r}) = ${r - s}$. The rule is $\\dfrac{x\\,e^{ax}}{F'(a)}$.`,
      ),
      choice(
        rand,
        `What is $y_p$ for $(D^2 + ${n * n})\\,y = \\cos ${n}x$?`,
        [
          `$\\dfrac{x}{${2 * n}}\\sin ${n}x$`,
          `$-\\dfrac{x}{${2 * n}}\\cos ${n}x$`,
          `$\\dfrac{x}{${n}}\\sin ${n}x$`,
          `$\\dfrac{1}{${2 * n * n}}\\cos ${n}x$`,
        ],
        `$D^2 = -${n * n}$ makes zero below: resonance. For a cosine the rule is $\\dfrac{x}{2a}\\sin ax$, with $a = ${n}$.`,
      ),
      number(
        `$(D^2 + ${w})\\,y = ${top}\\sin ${f}x$, and $y_p = A\\sin ${f}x$. How big is $A$?`,
        top / (w - f * f),
        "",
        `Put $D^2 = -${f * f}$: $${w} - ${f * f} = ${w - f * f}$. So $A = ${top / (w - f * f)}$.`,
      ),
      choice(
        rand,
        `What is $y_p$ for $(D^2 + ${g})\\,y = ${g}x^2$?`,
        [
          `$x^2 - ${ratio(2, g)}$`,
          "$x^2$",
          `$x^2 + ${ratio(2, g)}$`,
          `$x^2 - 2$`,
        ],
        `$\\left(1 + \\dfrac{D^2}{${g}}\\right)^{-1}x^2 = \\left(1 - \\dfrac{D^2}{${g}}\\right)x^2 = x^2 - \\dfrac{2}{${g}}$. Check: $2 + ${g}x^2 - 2 = ${g}x^2$.`,
      ),
      sort(
        rand,
        "The operator is $D^2 + 4D + 5$. What do you do first with each right side?",
        {
          "Put a number for $D$": ["$3e^{2x}$", "$e^{-x}$"],
          "Put a number for $D^2$": ["$\\sin 3x$", "$2\\cos x$"],
          "Expand in powers of $D$": ["$x^2 + 1$"],
          "Take out $e^{ax}$": ["$e^{2x}\\sin x$"],
        },
        "$e^{ax}$ gives $D = a$, a sine or cosine gives $D^2 = -a^2$, and a polynomial needs the series. In a product the power of $e$ comes out first.",
      ),
      order(
        rand,
        "Solve $(D^2 + 6D + 5)\\,y = 10x$ with two start values. Begin with $y_c$. What comes first?",
        [
          "Find the roots $-1$ and $-5$",
          "Write $y_c = c_1e^{-x} + c_2e^{-5x}$",
          "Find $y_p$ with a series in $D$",
          "Write $y = y_c + y_p$",
          "Find $c_1$ and $c_2$ from the start values",
        ],
        "The start values belong to the whole solution. If you use them on $y_c$ alone, the constants come out wrong.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [p, q, B] = rand.of([
        [2, 1, 10],
        [3, 1, 20],
        [3, 2, 10],
      ]);
      const A = rand.of([4, 6]);
      const S = p * q - 1;
      const T = p + q;
      const all = S * S + T * T;
      return {
        ask: `Solve $(D^2 - ${T}D + ${p * q})\\,y = ${A}e^{${p}x} + ${B}\\sin x$, where $D = \\dfrac{d}{dx}$.`,
        guide: [
          [
            1,
            `Roots ${q} and ${p}: $y_c = c_1e^{${times(q)}x} + c_2e^{${p}x}$`,
          ],
          [
            1,
            `$${A}e^{${p}x}$: $F(${p}) = 0$ and $F'(${p}) = ${p - q}$, so it gives $${times(A / (p - q))}x\\,e^{${p}x}$`,
          ],
          [
            1,
            `$${B}\\sin x$: with $D^2 = -1$ it is $\\dfrac{${B}}{${S} - ${T}D}\\sin x = \\dfrac{${B}(${S} + ${T}D)}{${S * S} + ${T * T}}\\sin x$`,
          ],
          [
            1,
            `$= ${sum([(B * S) / all, "\\sin x"], [(B * T) / all, "\\cos x"])}$`,
          ],
          [
            1,
            `$y = c_1e^{${times(q)}x} + c_2e^{${p}x} + ${times(A / (p - q))}x\\,e^{${p}x} + ${sum([(B * S) / all, "\\sin x"], [(B * T) / all, "\\cos x"])}$`,
          ],
        ],
      };
    },
    (rand) => {
      const [a, b] = rand.of([
        [1, 2],
        [2, 1],
        [-1, 3],
        [1, 3],
      ]);
      const e = `e^{${times(a)}x}`;
      const w = times(b);
      return {
        ask: `Solve $(${sum([1, "D^2"], [-2 * a, "D"], [a * a + b * b, ""])})\\,y = ${2 * b}${e}\\cos ${w}x$, where $D = \\dfrac{d}{dx}$. Say what is special about this right side.`,
        guide: [
          [
            1,
            `$m = ${a} \\pm ${b === 1 ? "" : b}i$, so $y_c = ${e}(c_1\\cos ${w}x + c_2\\sin ${w}x)$`,
          ],
          [
            1,
            `Take $${e}$ out: $y_p = ${e}\\dfrac{1}{(D ${a < 0 ? `- ${-a}` : `+ ${a}`})^2 ${a < 0 ? "+" : "-"} ${2 * Math.abs(a)}(D ${a < 0 ? `- ${-a}` : `+ ${a}`}) + ${a * a + b * b}}\\,${2 * b}\\cos ${w}x$`,
          ],
          [
            1,
            `$= ${e}\\dfrac{1}{D^2 + ${b * b}}\\,${2 * b}\\cos ${w}x$, and $D^2 = -${b * b}$ makes zero below`,
          ],
          [
            1,
            `$\\dfrac{1}{D^2 + a^2}\\cos ax = \\dfrac{x}{2a}\\sin ax$, so $y_p = x\\,${e}\\sin ${w}x$`,
          ],
          [
            1,
            "The right side is itself a part of $y_c$. This is resonance, so an extra $x$ appears. $y = y_c + y_p$",
          ],
        ],
      };
    },
  ],
  past: {
    test: [],
    final: [
      "0a069fe3-da17-436e-9830-850cf2dbe32a",
      "451970e5-9fcb-4e87-93b2-9d8990591ff1",
      "60e801df-ce70-41f3-9a1e-25181a05977a",
      "f2386c48-05c7-4ae0-a750-fea9ef2eb30b",
      "ebc81492-5e4a-4336-aa5a-fd2bc91f8cf7",
      "4886ace1-0ee8-4211-831e-01896b5778c0",
    ],
  },
};
export default lesson;
