import { graph, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { PI, sinc, tidy, type Frame } from "./parts-fourier";

const before: Frame = { at: [20, 90, 270, 210], x: [-2, 4], y: [0, 1.25] };
const after: Frame = { at: [360, 90, 290, 210], x: [-14, 14], y: [0, 1.25] };
const tent = (x: number) => Math.max(0, 1 - Math.abs(x));
/** The transform of the tent. */
const bell = (w: number) => sinc(w / 2) ** 2;

const lesson: Lesson = {
  id: "fourier-properties",
  course: "Math 2127",
  title: "Scaling and shifting",
  topics: [
    "Linearity",
    "Scaling",
    "Frequency shifting and time shifting properties",
  ],
  asked:
    "No paper in our bank asked for these properties by name so far. They are in the syllabus, so know the four rules, prove one of them, and use them on a known transform, for 3 to 5 marks.",
  recap: "write",
  stages: {
    scale: {
      label:
        "Left, a tent, and the same tent squeezed to half its width. Right, their transforms. The transform of the narrow tent is twice as wide and half as high.",
      draw: [
        graph({
          ...before,
          xName: "x",
          curves: [
            { f: tent, part: "f" },
            { f: (x) => tent(2 * x), part: "narrow", tone: "action" },
          ],
        }),
        graph({
          ...after,
          xName: "ω",
          curves: [
            { f: bell, part: "f" },
            { f: (w) => bell(w / 2) / 2, part: "narrow", tone: "action" },
          ],
        }),
        text(230, 130, "f(x)", { part: "f" }),
        text(150, 385, "f(2x)", { part: "narrow", tone: "action" }),
        text(600, 130, "F(ω)", { part: "f" }),
        text(500, 385, "½ F(ω/2)", { part: "narrow", tone: "action" }),
      ],
    },
    late: {
      label:
        "Left, a tent at zero, and the same tent two steps later. Right, the size of the transform. It is the same curve for both.",
      draw: [
        graph({
          ...before,
          xName: "x",
          curves: [
            { f: tent, part: "f" },
            { f: (x) => tent(x - 2), part: "late", tone: "action" },
          ],
        }),
        graph({
          ...after,
          xName: "ω",
          curves: [{ f: bell, part: "size", tone: "action" }],
        }),
        text(180, 50, "f(x)", { part: "f" }),
        text(180, 385, "f(x − 2)", { part: "late", tone: "action" }),
        text(590, 130, "size", { part: "size" }),
      ],
    },
    move: {
      label:
        "Left, a fast cosine inside a tent. Right, its transform. The bell of the tent now stands twice, half as high, at minus eight and at eight.",
      draw: [
        graph({
          ...before,
          at: [20, 90, 270, 210],
          x: [-1.5, 1.5],
          y: [-1.25, 1.25],
          xName: "x",
          curves: [
            { f: tent, part: "f", dashed: true, from: -1, to: 1 },
            { f: (x) => -tent(x), part: "f", dashed: true, from: -1, to: 1 },
            {
              f: (x) => tent(x) * Math.cos(8 * x),
              part: "both",
              tone: "action",
              from: -1,
              to: 1,
            },
          ],
        }),
        graph({
          ...after,
          xName: "ω",
          curves: [
            { f: bell, part: "f", dashed: true },
            {
              f: (w) => (bell(w - 8) + bell(w + 8)) / 2,
              part: "both",
              tone: "action",
            },
          ],
        }),
        text(155, 385, "f(x) cos ax", { part: "both", tone: "action" }),
        text(390, 385, "−a", { part: "both", tone: "action" }),
        text(588, 385, "a", { part: "both", tone: "action" }),
      ],
    },
    scaling: {
      steps: [
        "${\\displaystyle\\int f(ax)\\,e^{-i\\omega x}\\,dx}$, and put $y = ax$",
        "Then $dx = dy/a$ and ${\\omega x = \\dfrac{\\omega}{a}\\,y}$",
        "${= \\dfrac1a\\displaystyle\\int f(y)\\,e^{-i(\\omega/a)y}\\,dy}$",
        "${= \\dfrac1a F\\left(\\dfrac\\omega a\\right)}$. For $a < 0$ the limits swap, so write $|a|$",
      ],
    },
    shifting: {
      steps: [
        "${\\displaystyle\\int f(x-a)\\,e^{-i\\omega x}\\,dx}$, and put ${y = x - a}$",
        "${e^{-i\\omega(y+a)} = e^{-ia\\omega}\\,e^{-i\\omega y}}$",
        "The first factor has no $y$, so it comes out",
        "${= e^{-ia\\omega}F(\\omega)}$",
      ],
    },
    rules: {
      head: ["Function", "Transform"],
      rows: [
        ["$af + bg$", "$aF + bG$"],
        ["$f(ax)$", "$\\dfrac{1}{|a|}F\\left(\\dfrac{\\omega}{a}\\right)$"],
        ["$f(x - a)$", "$e^{-ia\\omega}F(\\omega)$"],
        ["$e^{iax}f(x)$", "$F(\\omega - a)$"],
        ["$f(x)\\cos ax$", "$\\frac12[F(\\omega-a) + F(\\omega+a)]$"],
      ],
    },
    use: {
      steps: [
        "Known: ${e^{-|x|} \\to \\dfrac{2}{1 + \\omega^2}}$",
        "$a = 2$: ${e^{-2|x|} \\to \\dfrac{1}{2} \\cdot \\dfrac{2}{1 + \\omega^2/4} = \\dfrac{4}{4 + \\omega^2}}$",
        "Shift by 4: ${e^{-2|x-4|} \\to \\dfrac{4e^{-4i\\omega}}{4 + \\omega^2}}$",
        "Times 5: ${\\dfrac{20e^{-4i\\omega}}{4 + \\omega^2}}$",
      ],
    },
    write: {
      steps: [
        "Write the definition of $F$ with the new function",
        "Give the bracket the name $y$, and change $dx$",
        "Split the power of $e$, and take out what has no $y$",
        "Name the rule that you used",
      ],
    },
  },
  scenes: [
    {
      id: "scale",
      title: "Squeeze it",
      lines: [
        {
          say: "You know the transform of this tent. What if the tent is only half as wide? You don't have to integrate again.",
          cue: "scale:f",
        },
        {
          say: "Squeeze the function, and its transform gets wider. Things that happen fast need fast waves.",
          cue: "scale:f,narrow",
        },
        {
          say: "It also gets lower, because a narrow tent has less area.",
          cue: "scale:narrow",
        },
        {
          say: "To prove it, put y for a x in the definition. The factor a moves from x over to omega.",
          text: "To prove it, put $y$ for $ax$ in the definition. The factor $a$ moves from $x$ over to $\\omega$.",
          cue: "scaling:4",
          formula:
            "f(ax)\\;\\to\\; \\dfrac{1}{|a|}F\\left(\\dfrac{\\omega}{a}\\right)",
        },
      ],
      stop: {
        question:
          "$f$ has $F(0) = 10$. How big is the transform of $f(5x)$ at $\\omega = 0$?",
        say: "The transform of f is ten at omega equals zero. How big is the transform of f of five x there?",
        choices: ["50", "10", "2", "0"],
        answer: 2,
        because:
          "$\\dfrac15F\\left(\\dfrac05\\right) = \\dfrac{10}{5} = 2$. The value at zero is the area, and the function is now five times as narrow.",
      },
    },
    {
      id: "late",
      title: "Move the function",
      lines: [
        {
          say: "Now let the same thing happen later. x minus two moves the tent two steps to the right.",
          text: "Now let the same thing happen later. ${x - 2}$ moves the tent two steps to the right.",
          cue: "late:f,late",
          formula: "f(x - a)",
        },
        {
          say: "It is made of the same waves, and as much of each. So the size of the transform does not change.",
          cue: "late:f,late,size",
        },
        {
          say: "Only the start of each wave is different. That is what this factor does. Its size is one.",
          text: "Only the start of each wave is different. That is what this factor does. Its size is 1.",
          cue: "late:late,size",
          formula: "f(x - a) \\;\\to\\; e^{-ia\\omega}F(\\omega)",
        },
        {
          say: "The proof is the same trick. Name the bracket y, and split the power of e.",
          text: "The proof is the same trick. Name the bracket $y$, and split the power of $e$.",
          cue: "shifting:4",
        },
      ],
    },
    {
      id: "move",
      title: "Move the spectrum",
      lines: [
        {
          say: "It also works on the other side. Multiply f by a power of e with an i, and the whole transform moves.",
          text: "It also works on the other side. Multiply $f$ by $e^{iax}$, and the whole transform moves.",
          cue: "rules:4",
          formula: "\\int f(x)\\,e^{iax}e^{-i\\omega x}\\,dx = F(\\omega - a)",
        },
        {
          say: "A cosine is two such powers, each with one half. So the bell appears twice, on both sides.",
          cue: "move:f,both",
          formula: "\\cos ax = \\tfrac12\\left(e^{iax} + e^{-iax}\\right)",
        },
        {
          say: "Radio works like this. It multiplies the voice by a fast wave, and so moves it to its own place.",
          cue: "move:both",
        },
        {
          say: "And one more rule. The transform is linear. Sums and factors just go through.",
          text: "And one more rule. The transform is **linear**. Sums and factors just go through.",
          cue: "rules:1",
          formula: "af + bg \\;\\to\\; aF + bG",
        },
      ],
      stop: {
        question:
          "$e^{-|x|}$ has the transform $\\dfrac{2}{1 + \\omega^2}$. What is the transform of $e^{-|x-3|}$?",
        say: "You know the transform of e to the minus size of x. Now the function stands three steps to the right. What is its transform?",
        choices: [
          "$\\dfrac{2}{1 + (\\omega - 3)^2}$",
          "$\\dfrac{2e^{-3i\\omega}}{1 + \\omega^2}$",
          "$\\dfrac{2}{1 + \\omega^2} - 3$",
          "$\\dfrac{2e^{-3}}{1 + \\omega^2}$",
        ],
        answer: 1,
        because:
          "A shift of $x$ by 3 gives the factor $e^{-3i\\omega}$. The first choice belongs to $e^{3ix}e^{-|x|}$, where the spectrum moves.",
      },
    },
    {
      id: "use",
      title: "All rules at once",
      lines: [
        {
          say: "Here is a harder one. Don't integrate. Look for a function that you know inside of it.",
          cue: "use:1",
          formula: "5e^{-2|x - 4|}",
        },
        {
          say: "First squeeze it by two. Then shift it by four. Do it in this order, as the bracket is built.",
          cue: "use:3",
        },
        {
          say: "The factor five goes through, and you are done.",
          cue: "use:4",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "For a proof, start with the definition, and put in the new function.",
          cue: "write:1",
        },
        {
          say: "Give the bracket a new name, and split the power of e.",
          text: "Give the bracket a new name, and split the power of $e$.",
          cue: "write:3",
        },
        {
          say: "In a problem, name the rule that you use.",
          cue: "write:4",
        },
        {
          say: "These are all the rules. Squeeze here means stretch there, and a shift on one side is a power of e on the other.",
          text: "These are all the rules. Squeeze here means stretch there, and a shift on one side is a power of $e$ on the other.",
          cue: "rules",
        },
      ],
    },
  ],
  practice: (rand) => {
    const a = rand.of([2, 3, 4]);
    const area = rand.of([12, 24, 36]);
    const [p, q] = rand.of([
      [3, 2],
      [2, 4],
      [4, 3],
    ]);
    const c = rand.of([2, 4, 5]);
    const size = rand.of([3, 7]);
    const k = rand.of([6, 9]);
    return [
      number(
        `$f$ has $F(0) = ${area}$. How big is the transform of $f(${a}x)$ at $\\omega = 0$?`,
        area / a,
        "",
        `$\\dfrac1a F\\left(\\dfrac\\omega a\\right)$ at $\\omega = 0$ is $\\dfrac{${area}}{${a}} = ${area / a}$.`,
      ),
      number(
        `The transform of a pulse $f(x)$ from $-1$ to 1 has its first zero at $\\omega = \\pi$. Where is the first positive zero for $f(${a}x)$? Give a decimal number.`,
        a * PI,
        "",
        `$F\\left(\\dfrac{\\omega}{${a}}\\right) = 0$ first at $\\dfrac{\\omega}{${a}} = \\pi$, so $\\omega = ${a}\\pi = ${tidy(a * PI, 2)}$. The pulse is ${a} times as narrow, so the spectrum is ${a} times as wide.`,
      ),
      number(
        `At $\\omega = 2$ the transform of $f(x)$ has the size $|F| = ${size}$. Which size does the transform of $f(x - ${c})$ have there?`,
        size,
        "",
        `$|e^{-${c}i\\omega}| = 1$. A shift changes only the angle, so the size stays ${size}.`,
      ),
      number(
        `$F(1) = ${p}$ and $G(1) = ${q}$. How big is the transform of $5f - 2g$ at $\\omega = 1$?`,
        5 * p - 2 * q,
        "",
        `The transform is linear: $5 \\cdot ${p} - 2 \\cdot ${q} = ${5 * p - 2 * q}$.`,
      ),
      choice(
        rand,
        `$F(\\omega)$ is a bell with its top at $\\omega = 0$. Where are the tops of the transform of $f(x)\\cos ${k}x$?`,
        [
          `At $-${k}$ and $${k}$, each half as high`,
          `Only at $${k}$, just as high`,
          "At 0, but half as high",
          `At $-${k}$ and $${k}$, each just as high`,
        ],
        `$\\cos ${k}x$ is half of $e^{${k}ix}$ and half of $e^{-${k}ix}$. Each half moves the bell to its own side.`,
      ),
      sort(
        rand,
        "What happens to the size $|F|$ of the spectrum?",
        {
          "It stays as it is": ["$f(x - 4)$", "$f(x + 1)$"],
          "It moves": ["$e^{4ix}f(x)$", "$e^{-ix}f(x)$"],
          "It gets wider": ["$f(4x)$"],
        },
        "A bracket with a shift changes only the angle. A power of $e$ with $i$ moves the spectrum. A factor at $x$ squeezes the function.",
      ),
      order(
        rand,
        "Prove the rule for $f(x - a)$. What comes first?",
        [
          "Write $\\int f(x - a)\\,e^{-i\\omega x}\\,dx$",
          "Put $y = x - a$, so $x = y + a$",
          "Split $e^{-i\\omega(y + a)}$ into two powers",
          "Take $e^{-ia\\omega}$ out of the integral",
          "The rest is $F(\\omega)$",
        ],
        "$e^{-ia\\omega}$ does not depend on $y$, so it may stand in front.",
      ),
    ];
  },
  written: [
    (rand) => {
      const a = rand.of([2, 3, 4]);
      const b = rand.of([1, 5]);
      return {
        ask: `$F(\\omega)$ is the Fourier transform of $f(x)$. Prove what the transform of $f(x - a)$ is. Then use it to write down the transform of $e^{-${a}|x - ${b}|}$.`,
        guide: [
          [
            1,
            "$\\displaystyle\\int_{-\\infty}^{\\infty} f(x - a)\\,e^{-i\\omega x}\\,dx$, and $y = x - a$",
          ],
          [
            1,
            "$= \\displaystyle\\int_{-\\infty}^{\\infty} f(y)\\,e^{-i\\omega(y + a)}\\,dy = e^{-ia\\omega}F(\\omega)$",
          ],
          [
            2,
            `$e^{-${a}|x|}$ is even: $2\\displaystyle\\int_0^{\\infty} e^{-${a}x}\\cos\\omega x\\,dx = \\dfrac{${2 * a}}{${a * a} + \\omega^2}$`,
          ],
          [
            1,
            `Shifted by ${b}: $\\dfrac{${2 * a}\\,e^{-${b === 1 ? "" : b}i\\omega}}{${a * a} + \\omega^2}$`,
          ],
        ],
      };
    },
    (rand) => {
      const h = rand.of([3, 5]);
      const b = rand.of([2, 4]);
      return {
        ask: `The tent $f(x) = 1 - |x|$, $|x| < 1$, has the transform $F(\\omega) = \\dfrac{2(1 - \\cos\\omega)}{\\omega^2}$. Without a new integral, find the transform of a tent that is ${h} high and reaches from $-${b}$ to ${b}.`,
        guide: [
          [1, `The new tent is $${h}f\\left(\\dfrac{x}{${b}}\\right)$`],
          [
            1,
            `Scaling with $a = \\dfrac{1}{${b}}$: $f\\left(\\dfrac{x}{${b}}\\right) \\to ${b}F(${b}\\omega)$. The factor ${h} goes through`,
          ],
          [
            1,
            `$${h * b} \\cdot \\dfrac{2(1 - \\cos ${b}\\omega)}{${b * b}\\omega^2} = \\dfrac{${h}(1 - \\cos ${b}\\omega)}{${b === 2 ? "" : b / 2}\\omega^2}$`,
          ],
          [
            1,
            `Check: at $\\omega \\to 0$ it is ${h * b}, the area of the tent`,
          ],
        ],
      };
    },
  ],
  past: { test: [], final: [] },
};
export default lesson;
