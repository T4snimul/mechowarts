import { graph, path, placeIn, text } from "@/lib/lessons/draw";
import { choice, number, order } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { type Frame, tidy } from "./parts-math-a";
import { hatch } from "./parts-math1127-b";

const area: Frame = { at: [60, 40, 560, 300], x: [0, 4.6], y: [0, 12] };
const f = (x: number) => x * x - 2 * x + 3;
const [A, B, X, H] = [1, 4, 2.9, 0.4];
const place = placeIn(area);

/** Six boxes under the curve, each as high as its left end. */
const boxes = Array.from({ length: 6 }, (_, i) => {
  const x = A + i * 0.5;
  const [left, top] = place(x, f(x));
  const [right, low] = place(x + 0.5, 0);
  return path(`M${left} ${low}V${top}H${right}V${low}`, {
    part: "boxes",
    tone: "action",
  });
});

const below: Frame = { at: [60, 40, 560, 300], x: [0, 3.7], y: [-1.6, 3.4] };
const dip = (x: number) => x * x - 4 * x + 3;

const lesson: Lesson = {
  id: "fundamental-theorem",
  course: "Math 1127",
  title: "The fundamental theorem of integral calculus",
  topics: ["Integral Calculus: Fundamental theorem of integral calculus"],
  asked:
    "The bank has no Math 1127 question yet. This is standard first-year depth: state and prove the theorem for 4 to 6 marks, or turn the limit of a sum into an integral for 3 to 4.",
  recap: "write",
  stages: {
    area: {
      label:
        "A curve between a and b. The area below it is cut into narrow boxes.",
      draw: [
        graph({
          ...area,
          xMarks: [
            [A, "a"],
            [B, "b"],
          ],
          curves: [{ f, part: "curve", from: 0.1, to: 4.15 }],
        }),
        boxes,
        text(placeIn(area)(3.6, 0)[0], 60, "f(x)", { part: "curve" }),
      ],
    },
    grow: {
      label:
        "The area under the curve from a to x. When x moves on by h, one thin strip of the height f of x is added.",
      draw: [
        graph({
          ...area,
          xMarks: [
            [A, "a"],
            [X, "x"],
          ],
          curves: [{ f, part: "curve", from: 0.1, to: 4.15 }],
        }),
        hatch(area, f, A, X, { part: "old" }),
        hatch(area, f, X, X + H, {
          part: "strip",
          tone: "action",
          gap: 6,
        }),
        text(placeIn(area)(1.9, 0)[0], 205, "A(x)", { part: "old" }),
        text(placeIn(area)(X + H, 0)[0] + 16, 260, "h · f(x)", {
          part: "strip",
          tone: "action",
          at: "start",
        }),
      ],
    },
    proof: {
      steps: [
        "Let $A(x) = \\displaystyle\\int_a^x f(t)\\,dt$, with $f$ continuous",
        "$A(x+h) - A(x) = \\displaystyle\\int_x^{x+h} f(t)\\,dt$",
        "$= h\\,f(x+\\theta h)$, with $0 < \\theta < 1$",
        "Divide by $h$, and let $h \\to 0$: ${A'(x) = f(x)}$",
      ],
    },
    second: {
      steps: [
        "$F' = f$ and $A' = f$, so ${A(x) = F(x) + C}$",
        "$A(a) = 0$, so ${C = -F(a)}$",
        "$A(b) = F(b) - F(a)$",
      ],
    },
    example: {
      steps: [
        "$\\displaystyle\\int_1^4 (x^2 - 2x + 3)\\,dx$",
        "$F = \\dfrac{x^3}{3} - x^2 + 3x$",
        "${F(4) = \\dfrac{64}{3} - 16 + 12 = \\dfrac{52}{3}}$",
        "${F(1) = \\dfrac13 - 1 + 3 = \\dfrac73}$",
        "${F(4) - F(1) = \\dfrac{45}{3} = 15}$",
      ],
    },
    below: {
      label:
        "A curve that is above the axis up to x equals one, and below it from one to three. Both pieces have the same size, four thirds.",
      draw: [
        graph({
          ...below,
          xMarks: [[1, "1"]],
          curves: [{ f: dip, part: "curve", to: 3.6 }],
        }),
        hatch(below, dip, 0, 1, { part: "plus", tone: "action" }),
        hatch(below, dip, 1, 3, { part: "minus" }),
        text(placeIn(below)(0.75, 0)[0], 120, "+4/3", {
          part: "plus",
          tone: "action",
          at: "start",
        }),
        text(placeIn(below)(2, 0)[0], 340, "−4/3", { part: "minus" }),
        text(placeIn(below)(3, 0)[0] + 6, 268, "3", {
          small: true,
          at: "start",
        }),
      ],
    },
    traps: {
      head: ["You see", "Remember"],
      rows: [
        [
          "$\\dfrac{d}{dx}\\displaystyle\\int_a^{g(x)} f(t)\\,dt$",
          "$f(g(x))\\cdot g'(x)$",
        ],
        ["An area, and $f$ goes below 0", "Split at the zeros of $f$"],
        [
          "$\\displaystyle\\int_{-1}^{1}\\dfrac{dx}{x^2}$",
          "$f$ breaks at 0: not allowed",
        ],
      ],
    },
    sum: {
      steps: [
        "$\\lim\\limits_{n\\to\\infty}\\displaystyle\\sum_{r=1}^{n}\\dfrac{n}{n^2+r^2}$",
        "Take $\\dfrac1n$ out: $\\dfrac1n\\displaystyle\\sum\\dfrac{1}{1+(r/n)^2}$",
        "$\\dfrac rn \\to x$, $\\dfrac1n \\to dx$, limits 0 and 1",
        "$\\displaystyle\\int_0^1\\dfrac{dx}{1+x^2} = \\tan^{-1}1 = \\dfrac{\\pi}{4}$",
      ],
    },
    write: {
      steps: [
        "$\\dfrac{d}{dx}\\displaystyle\\int_a^x f(t)\\,dt = f(x)$, for continuous $f$",
        "If ${F' = f}$: $\\displaystyle\\int_a^b f\\,dx = F(b) - F(a)$",
        "Proof: strip $= h\\,f(x+\\theta h)$, divide by $h$, let $h \\to 0$",
        "Area: split at the zeros, and add the sizes",
        "$\\lim\\dfrac1n\\displaystyle\\sum_{r=1}^{n} f\\!\\left(\\dfrac rn\\right) = \\int_0^1 f(x)\\,dx$",
      ],
    },
  },
  scenes: [
    {
      id: "sum",
      title: "An area as a sum",
      lines: [
        {
          say: "How big is the area under this curve, from a to b?",
          text: "How big is the area under this curve, from $a$ to $b$?",
          cue: "area:curve",
          formula: "",
        },
        {
          say: "Cut it into narrow boxes and add them. With more and narrower boxes, the error goes to zero.",
          cue: "area:curve,boxes",
        },
        {
          say: "This limit of a sum is the definite integral. The long S is a sum, and d x is the width of a box.",
          text: "This limit of a sum is the **definite integral**. The long S is a sum, and $dx$ is the width of a box.",
          cue: "area:boxes",
          formula:
            "\\int_a^b f(x)\\,dx = \\lim_{h\\to0} h\\sum_{r=0}^{n-1} f(a+rh)",
        },
        {
          say: "But nobody wants to add a thousand boxes. The fundamental theorem gives a short way.",
          cue: "area:curve",
        },
      ],
    },
    {
      id: "grow",
      title: "Let the area grow",
      lines: [
        {
          say: "Here is the trick. Let the right end x move, and watch the area grow.",
          text: "Here is the trick. Let the right end $x$ move, and watch the area grow.",
          cue: "grow:curve,old",
          formula: "A(x) = \\int_a^x f(t)\\,dt",
        },
        {
          say: "A small step h adds one thin strip. Its height is f of x, so the strip is about h times f of x.",
          text: "A small step $h$ adds one thin strip. Its height is $f(x)$, so the strip is about $h\\cdot f(x)$.",
          cue: "grow:strip,curve",
        },
        {
          say: "So the area grows at the rate f of x. The derivative of the area is the curve itself.",
          text: "So the area grows at the rate $f(x)$. The derivative of the area is the curve itself.",
          cue: "grow:old,strip",
          formula: "A'(x) = f(x)",
        },
        {
          say: "For the proof, write the strip exactly, with a height somewhere inside it. Then divide by h, and let h go to zero.",
          text: "For the proof, write the strip exactly, with a height somewhere inside it. Then divide by $h$, and let $h \\to 0$.",
          cue: "proof:4",
          formula: "",
        },
      ],
      stop: {
        question:
          "What is $\\dfrac{d}{dx}\\displaystyle\\int_2^x \\sqrt{1+t^4}\\,dt$?",
        say: "What is the derivative of this integral by its upper limit x?",
        choices: [
          "$\\dfrac{2x^3}{\\sqrt{1+x^4}}$",
          "$\\sqrt{1+x^4} - \\sqrt{17}$",
          "$\\sqrt{1+x^4}$",
          "$\\sqrt{1+t^4}$",
        ],
        answer: 2,
        because:
          "The derivative of the area is the function itself, at the upper limit $x$. The lower limit is a constant and gives nothing.",
      },
    },
    {
      id: "second",
      title: "The short way",
      lines: [
        {
          say: "Now take any function F whose derivative is f. It differs from the area only by a constant.",
          text: "Now take any function $F$ whose derivative is $f$. It differs from the area only by a constant.",
          cue: "second:1",
        },
        {
          say: "At the start point, a, the area is zero. That gives the constant, and the result.",
          text: "At $a$ the area is zero. That gives the constant, and the result.",
          cue: "second:3",
          formula: "\\int_a^b f(x)\\,dx = F(b) - F(a)",
        },
        {
          say: "Our curve from one to four: find F, put four in, put one in, and subtract.",
          text: "Our curve from 1 to 4: find $F$, put 4 in, put 1 in, and subtract.",
          cue: "example:5",
        },
      ],
    },
    {
      id: "traps",
      title: "Three traps",
      lines: [
        {
          say: "Below the axis an integral counts as negative. Here the two pieces cancel, and the integral is zero.",
          text: "Below the axis an integral counts as negative. Here the two pieces cancel, and the integral from 0 to 3 is zero.",
          cue: "below:plus,minus",
          formula: "\\int_0^3 (x^2-4x+3)\\,dx = 0",
        },
        {
          say: "The area is not zero. For an area, split at the zeros, and add the sizes.",
          text: "The area is not zero. For an area, split at the zeros, and add the sizes: $\\dfrac43 + \\dfrac43$.",
          cue: "below:plus,minus,curve",
        },
        {
          say: "If the upper limit is a function of x, the chain rule brings one more factor. And f must not break between the limits.",
          text: "If the upper limit is a function of $x$, the chain rule brings one more factor. And $f$ must not break between the limits.",
          cue: "traps:3",
          formula: "",
        },
        {
          say: "The definition works backwards too. Some limits of sums become easy integrals.",
          cue: "sum:4",
        },
      ],
      stop: {
        question:
          "What is $\\dfrac{d}{dx}\\displaystyle\\int_0^{x^2}\\cos t\\,dt$?",
        say: "Now the upper limit is x squared. What is the derivative by x?",
        choices: [
          "$2x\\cos(x^2)$",
          "$\\cos(x^2)$",
          "$-\\sin(x^2)$",
          "$2x\\cos x$",
        ],
        answer: 0,
        because:
          "Put the upper limit into $\\cos t$, and multiply by the derivative of $x^2$. Check: the integral is $\\sin(x^2)$.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "First part: the derivative of the area is f. Say that f is continuous.",
          text: "First part: the derivative of the area is $f$. Say that $f$ is continuous.",
          cue: "write:1",
          formula: "",
        },
        {
          say: "Second part: the integral is F at the top minus F at the bottom.",
          text: "Second part: the integral is $F$ at the top minus $F$ at the bottom.",
          cue: "write:2",
        },
        {
          say: "The proof needs only the thin strip.",
          cue: "write:3",
        },
        {
          say: "For a limit of a sum, take one over n out, and make everything else depend on r over n.",
          text: "For a limit of a sum, take $1/n$ out, and make everything else depend on $r/n$.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [a, b] = rand.of([
      [1, 3],
      [0, 2],
      [2, 3],
    ]);
    const c = rand.of([2, 4, 5]);
    const x = rand.of([1, 2, 3]);
    const k = rand.of([1, 2, 5]);
    const p = rand.of([2, 3, 4]);
    const w = rand.of([1, 2, 3]);
    const whole = b ** 3 - a ** 3 + c * (b - a);
    return [
      number(
        `What is $\\displaystyle\\int_${a}^${b}(3x^2 + ${c})\\,dx$?`,
        whole,
        "",
        `$F = x^3 + ${c}x$. $F(${b}) - F(${a}) = ${b ** 3 + c * b} - ${a ** 3 + c * a} = ${whole}$.`,
      ),
      number(
        `$G(x) = \\displaystyle\\int_0^{x^2}(t + ${k})\\,dt$. What is $G'(${x})$?`,
        2 * x * (x * x + k),
        "",
        `$G'(x) = (x^2 + ${k})\\cdot 2x$. At $x = ${x}$: $${x * x + k}\\cdot ${2 * x} = ${2 * x * (x * x + k)}$.`,
      ),
      choice(
        rand,
        "$G(x) = \\displaystyle\\int_x^5 f(t)\\,dt$, with $f$ continuous. What is $G'(x)$?",
        ["$-f(x)$", "$f(x)$", "$f(5) - f(x)$", "$-f'(x)$"],
        "Turn the limits round first: $G(x) = -\\displaystyle\\int_5^x f(t)\\,dt$. When $x$ grows, the area gets smaller.",
      ),
      number(
        `The curve $y = x^2 - ${w * w}$ and the $x$ axis enclose two pieces between $x = 0$ and $x = ${2 * w}$. What is their total area?`,
        2 * w ** 3,
        "",
        `The zero is at $x = ${w}$. From 0 to ${w} the integral is $-${tidy((2 * w ** 3) / 3)}$, from ${w} to ${2 * w} it is $${tidy((4 * w ** 3) / 3)}$. The sizes add up to ${2 * w ** 3}.`,
      ),
      number(
        `What is $\\lim\\limits_{n\\to\\infty}\\dfrac{1^${p} + 2^${p} + \\cdots + n^${p}}{n^${p + 1}}$? Three decimals.`,
        1 / (p + 1),
        "",
        `It is $\\dfrac1n\\displaystyle\\sum\\left(\\dfrac rn\\right)^${p}$, so the limit is $\\displaystyle\\int_0^1 x^${p}\\,dx = \\dfrac{1}{${p + 1}} = ${tidy(1 / (p + 1), 3)}$.`,
      ),
      choice(
        rand,
        "Someone writes $\\displaystyle\\int_{-1}^{1}\\dfrac{dx}{x^2} = \\left[-\\dfrac1x\\right]_{-1}^{1} = -2$. What is wrong?",
        [
          "$1/x^2$ is not continuous at $x = 0$",
          "The antiderivative should be $\\dfrac1x$",
          "The limits have to change places",
          "Nothing, an integral may be negative",
        ],
        "The theorem needs a continuous $f$ on the whole interval. $1/x^2$ is positive everywhere and grows without limit at 0, so $-2$ makes no sense.",
      ),
      order(
        rand,
        "Prove that $A(x) = \\int_a^x f(t)\\,dt$ has the derivative $f(x)$. What comes first?",
        [
          "Write $A(x+h) - A(x)$ as an integral from $x$ to $x+h$",
          "Replace it by $h\\,f(x+\\theta h)$",
          "Divide by $h$",
          "Let $h \\to 0$, and use that $f$ is continuous",
        ],
        "The difference has to be written as height times width before you can divide by the width $h$. The limit comes last.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "State and prove the fundamental theorem of integral calculus.",
      guide: [
        [
          1,
          "If $f$ is continuous on $[a,b]$ and $F'(x) = f(x)$ there, then $\\displaystyle\\int_a^b f(x)\\,dx = F(b) - F(a)$",
        ],
        [
          1,
          "Let $A(x) = \\displaystyle\\int_a^x f(t)\\,dt$. Then $A(x+h) - A(x) = \\displaystyle\\int_x^{x+h} f(t)\\,dt$",
        ],
        [
          1,
          "By the mean value theorem for integrals this is $h\\,f(x+\\theta h)$, with $0 < \\theta < 1$",
        ],
        [
          1,
          "Divide by $h$ and let $h \\to 0$: $A'(x) = f(x)$, because $f$ is continuous",
        ],
        [
          1,
          "$A' = F'$, so $A(x) = F(x) + C$, and $A(a) = 0$ gives $C = -F(a)$",
        ],
        [1, "$x = b$ gives the result"],
      ],
    }),
    (rand) => {
      const k = rand.of([2, 3, 4]);
      const answer = Math.atan(k) / k;
      return {
        ask: `Evaluate $\\lim\\limits_{n\\to\\infty}\\displaystyle\\sum_{r=1}^{n}\\dfrac{n}{n^2 + ${k * k}r^2}$ as a definite integral.`,
        guide: [
          [
            1,
            `Take $\\dfrac1n$ out: $\\dfrac1n\\displaystyle\\sum_{r=1}^{n}\\dfrac{1}{1 + ${k * k}(r/n)^2}$`,
          ],
          [
            1,
            `$r/n \\to x$ and $1/n \\to dx$: $\\displaystyle\\int_0^1\\dfrac{dx}{1 + ${k * k}x^2}$`,
          ],
          [1, `$= \\left[\\dfrac{1}{${k}}\\tan^{-1}${k}x\\right]_0^1$`],
          [1, `$= \\dfrac{1}{${k}}\\tan^{-1}${k} \\approx ${tidy(answer, 3)}$`],
        ],
      };
    },
  ],
  past: { test: [], final: [] },
};

export default lesson;
