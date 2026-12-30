import { dot, graph, placeIn, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { area, axes, PI, pieces, tidy, type Frame } from "./parts-fourier";

const gauss = (x: number) => Math.exp((-x * x) / 2);
const leftBell: Frame = { at: [30, 90, 270, 210], x: [-4, 4], y: [0, 1.25] };
const rightBell: Frame = { ...leftBell, at: [370, 90, 270, 210] };

const above: Frame = {
  at: [40, 40, 600, 115],
  x: [-3.6, 3.6],
  y: [0, 1.3],
};
const onAbove = placeIn(above);
const below: Frame = {
  at: [40, 240, 600, 130],
  x: [-3.6, 3.6],
  y: [0, 2.5],
};
const onBelow = placeIn(below);
const overlap = (x: number) => Math.max(0, 2 - Math.abs(x));
const pulse = (at: number, look: object) =>
  pieces(
    above,
    [
      [at - 1, 0],
      [at - 1, 1],
      [at + 1, 1],
      [at + 1, 0],
    ],
    look,
  );
/** The second pulse at one place, and what it gives there. */
const place = (x: number, part: string) => {
  const look = { part, only: true, tone: "action" as const };
  return [
    pulse(x, look),
    overlap(x)
      ? area(
          above,
          () => 1,
          [Math.max(-1, x - 1), Math.min(1, x + 1), 14],
          look,
        )
      : [],
    dot(...onBelow(x, overlap(x)), look),
  ];
};

const lesson: Lesson = {
  id: "fourier-convolution",
  course: "Math 2127",
  title: "Self-reciprocity, convolution and Parseval",
  topics: ["Self-reciprocity of Fourier Transform", "Convolution theorem"],
  asked:
    "Parseval's identity, which follows from the convolution theorem, came in the finals of 2015, 2016 and 2024, for 4 to 7 marks. The first two topics are in the syllabus, but no paper in our bank asked for them with the Fourier transform.",
  recap: "write",
  stages: {
    bells: {
      label:
        "Left, a bell curve that is 1 high. Right, its transform. It is the same bell, only the scale of the height is different.",
      draw: [
        graph({
          ...leftBell,
          xName: "x",
          curves: [{ f: gauss, part: "f" }],
        }),
        text(100, 50, "e^{−x²/2}", { part: "f" }),
        text(195, 115, "1", { part: "f" }),
        graph({
          ...rightBell,
          xName: "ω",
          curves: [{ f: gauss, part: "F", tone: "action" }],
        }),
        text(420, 50, "F(ω)", { part: "F" }),
        text(530, 115, "√(2π)", { part: "F", at: "start" }),
      ],
    },
    same: {
      steps: [
        "${F = \\displaystyle\\int_{-\\infty}^{\\infty} e^{-x^2/2}\\cos\\omega x\\,dx}$",
        "${F' = -\\displaystyle\\int x\\,e^{-x^2/2}\\sin\\omega x\\,dx}$",
        "By parts: $F' = -\\omega F$",
        "So ${F = \\sqrt{2\\pi}\\,e^{-\\omega^2/2}}$, with ${F(0) = \\sqrt{2\\pi}}$",
      ],
    },
    slide: {
      label:
        "Above, a pulse from minus one to one that stands still, and a second one that slides over it. The part where both overlap is shaded. Below, the size of that part for each place: a tent from minus two to two, two high.",
      draw: [
        axes(above),
        pulse(0, { part: "fixed" }),
        place(-2.5, "apart"),
        place(-1, "half"),
        place(0, "full"),
        text(onAbove(1, 0)[0] + 60, 60, "f", { part: "fixed" }),
        graph({ ...below, curves: [{ f: overlap, part: "sum" }] }),
        text(onBelow(1.6, 0)[0] + 20, 268, "f * g", { part: "sum" }),
        text(onBelow(-2, 0)[0], 398, "−2", { part: "sum" }),
        text(onBelow(2, 0)[0], 398, "2", { part: "sum" }),
      ],
    },
    proof: {
      steps: [
        "${F G = \\displaystyle\\iint f(t)\\,g(y)\\,e^{-i\\omega(t+y)}\\,dt\\,dy}$",
        "Put $x = t + y$. For a fixed $t$, ${dy = dx}$",
        "${= \\displaystyle\\int\\left[\\int f(t)\\,g(x-t)\\,dt\\right]e^{-i\\omega x}\\,dx}$",
        "The bracket is $f * g$, so this is its transform",
      ],
    },
    parseval: {
      steps: [
        "Go back from $FG$: ${f * g = \\dfrac{1}{2\\pi}\\displaystyle\\int F G\\,e^{i\\omega x}\\,d\\omega}$",
        "Take $g(x) = f(-x)$. For a real $f$: ${F G = |F|^2}$",
        "Put $x = 0$. The left side is $\\int f(t)^2\\,dt$",
      ],
    },
    pulse: {
      steps: [
        "$f = 1$ for $|x| < 1$: ${F = \\dfrac{2\\sin\\omega}{\\omega}}$",
        "${\\displaystyle\\int f^2\\,dx = 2}$",
        "${2 = \\dfrac{1}{2\\pi}\\displaystyle\\int_{-\\infty}^{\\infty}\\dfrac{4\\sin^2\\omega}{\\omega^2}\\,d\\omega}$",
        "${\\displaystyle\\int_0^{\\infty}\\dfrac{\\sin^2\\omega}{\\omega^2}\\,d\\omega = \\dfrac\\pi2}$",
      ],
    },
    two: {
      steps: [
        "$e^{-|x|}$, $e^{-2|x|}$: ${\\dfrac{2}{1 + \\omega^2}}$, ${\\dfrac{4}{4 + \\omega^2}}$",
        "${\\displaystyle\\int f g\\,dx = 2\\int_0^{\\infty} e^{-3x}\\,dx = \\dfrac23}$",
        "${\\dfrac23 = \\dfrac{8}{\\pi}\\displaystyle\\int_0^{\\infty}\\dfrac{d\\omega}{(1+\\omega^2)(4+\\omega^2)}}$",
        "The integral is ${\\dfrac{\\pi}{12}}$",
      ],
    },
    write: {
      steps: [
        "Write the definitions of $F$ and $f * g$",
        "Double integral, ${x = t + y}$, read off the bracket",
        "Parseval: ${\\displaystyle\\int f^2\\,dx = \\dfrac{1}{2\\pi}\\int |F|^2\\,d\\omega}$",
        "Fraction squared? Find its $f$ in the table of pairs",
        "Solve for the integral, and halve it if it starts at 0",
      ],
    },
  },
  scenes: [
    {
      id: "bells",
      title: "A curve that stays itself",
      lines: [
        {
          say: "Most functions change their shape when you transform them. This bell does not.",
          cue: "bells:f,F",
          formula: "e^{-x^2/2} \\;\\to\\; \\sqrt{2\\pi}\\,e^{-\\omega^2/2}",
        },
        {
          say: "Such a function is called self reciprocal. Its transform is the same function, apart from a constant.",
          text: "Such a function is called **self-reciprocal**. Its transform is the same function, apart from a constant.",
          cue: "bells:f,F",
        },
        {
          say: "To prove it, differentiate F by omega, and integrate by parts. You get a small equation for F.",
          text: "To prove it, differentiate $F$ by $\\omega$, and integrate by parts. You get a small equation for $F$.",
          cue: "same:3",
          formula: "",
        },
        {
          say: "Its solution is the bell again. With the root of two pi in both directions, as some books do it, even the constant is one.",
          text: "Its solution is the bell again. With $1/\\sqrt{2\\pi}$ in both directions, as some books do it, even the constant is 1.",
          cue: "same:4",
        },
      ],
    },
    {
      id: "slide",
      title: "Slide one over the other",
      lines: [
        {
          say: "The convolution of f and g is a new function. Turn g around, slide it over f, and at each place add up the product.",
          text: "The **convolution** of $f$ and $g$ is a new function. Turn $g$ around, slide it over $f$, and at each place add up the product.",
          cue: "slide:fixed,apart",
          formula: "f * g = \\int_{-\\infty}^{\\infty} f(t)\\,g(x - t)\\,dt",
        },
        {
          say: "Here both are pulses. As long as they don't touch, the product is zero.",
          cue: "slide:fixed,apart,sum",
        },
        {
          say: "Then they overlap, and the value grows with the shaded part.",
          cue: "slide:fixed,half,sum",
        },
        {
          say: "It is highest when they lie on each other. So two pulses give a tent.",
          cue: "slide:fixed,full,sum",
        },
      ],
    },
    {
      id: "proof",
      title: "Why it is worth it",
      lines: [
        {
          say: "Sliding is hard work. But the transform of a convolution is just the product of the two transforms.",
          cue: "slide:fixed,full,sum",
          formula: "f * g \\;\\to\\; F(\\omega)\\,G(\\omega)",
        },
        {
          say: "Start the proof from the product. Two integrals become one double integral, and the powers of e join.",
          text: "Start the proof from the product. Two integrals become one double integral, and the powers of $e$ join.",
          cue: "proof:1",
        },
        {
          say: "Give the sum of t and y a new name, x. Then the convolution stands in the bracket.",
          text: "Give the sum $t + y$ a new name, $x$. Then the convolution stands in the bracket.",
          cue: "proof:4",
        },
      ],
      stop: {
        question:
          "A pulse from $-1$ to 1 has $F = \\dfrac{2\\sin\\omega}{\\omega}$. What is the transform of the tent $2 - |x|$ for $|x| < 2$?",
        say: "You know the transform of a pulse from minus one to one. What is the transform of the tent that two such pulses make?",
        choices: [
          "$\\dfrac{4\\sin\\omega}{\\omega}$",
          "$\\dfrac{2\\sin 2\\omega}{\\omega}$",
          "$\\dfrac{2\\sin^2\\omega}{\\omega^2}$",
          "$\\dfrac{4\\sin^2\\omega}{\\omega^2}$",
        ],
        answer: 3,
        because:
          "The tent is the pulse convolved with itself. So multiply $F$ by itself, with its 2. Check: at $\\omega = 0$ it is 4, the area of the tent.",
      },
    },
    {
      id: "parseval",
      title: "Parseval's identity",
      lines: [
        {
          say: "Now convolve f with its own mirror image, and look at x equals zero.",
          text: "Now convolve $f$ with its own mirror image, and look at $x = 0$.",
          cue: "parseval:2",
        },
        {
          say: "On the left you find the integral of f squared. On the right, the square of the size of F.",
          text: "On the left you find the integral of $f^2$. On the right, the square of the size of $F$.",
          cue: "parseval:3",
          formula:
            "\\int_{-\\infty}^{\\infty} f^2\\,dx = \\dfrac{1}{2\\pi}\\int_{-\\infty}^{\\infty} |F|^2\\,d\\omega",
        },
        {
          say: "Use it when the integral has a square. This one belongs to a pulse, and the other side is easy.",
          cue: "pulse:4",
        },
        {
          say: "It also works for two different functions. Then products stand on both sides.",
          cue: "two:2",
          formula:
            "\\int_{-\\infty}^{\\infty} f g\\,dx = \\dfrac{1}{2\\pi}\\int_{-\\infty}^{\\infty} F\\,\\overline{G}\\,d\\omega",
        },
        {
          say: "So a product of two fractions belongs to two powers of e. You only integrate one simple power.",
          text: "So a product of two fractions belongs to two powers of $e$. You only integrate one simple power.",
          cue: "two:4",
        },
      ],
      stop: {
        question:
          "You need $\\displaystyle\\int_0^{\\infty}\\dfrac{\\omega^2\\,d\\omega}{(9 + \\omega^2)^2}$. Which transform do you put into Parseval's identity?",
        say: "You need the integral of omega squared over the square of nine plus omega squared. Which transform do you put into Parseval's identity?",
        choices: [
          "The cosine transform of $e^{-3x}$",
          "The transform of a pulse from $-3$ to 3",
          "The sine transform of $e^{-3x}$",
          "The sine transform of $e^{-9x}$",
        ],
        answer: 2,
        because:
          "The sine transform of $e^{-3x}$ is $\\dfrac{\\omega}{9 + \\omega^2}$, and its square is what you see. On half the axis the identity reads $\\dfrac2\\pi\\displaystyle\\int_0^{\\infty} F_s^2\\,d\\omega = \\int_0^{\\infty} f^2\\,dx$.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Write both definitions first.",
          cue: "write:1",
        },
        {
          say: "To prove the theorem, make a double integral, change the variable, and name the bracket.",
          cue: "write:2",
        },
        {
          say: "For Parseval, take the mirror image, and put in zero.",
          cue: "write:3",
        },
        {
          say: "To find an integral, look for the function that belongs to the fraction.",
          cue: "write:4",
        },
        {
          say: "Then solve for it. If it runs only from zero, it is half of the whole.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [a, b] = rand.of([
      [1, 3],
      [2, 3],
      [1, 4],
    ]);
    const k = rand.of([2, 3, 5]);
    const [h, g] = rand.of([
      [2, 3],
      [4, 1],
      [3, 5],
    ]);
    const [near, far] = rand.of([
      [1, 3],
      [2, 5],
      [1, 4],
    ]);
    const product = PI / (2 * a * b * (a + b));
    const squared = PI / (4 * k);
    return [
      number(
        `$f = ${h}$ for $|x| < ${near}$, and $g = ${g}$ for $|x| < ${far}$. Both are 0 outside. How big is $f * g$ at $x = 0$?`,
        h * g * 2 * near,
        "",
        `At $x = 0$ the narrow pulse lies inside the wide one. So the product is $${h * g}$ over a length of $${2 * near}$: $${h * g * 2 * near}$.`,
      ),
      number(
        `$f$ is 0 outside $-${near} < x < ${near}$, and $g$ is 0 outside $-${far} < x < ${far}$. For which $x$ above 0 is $f * g$ surely 0? It is every $x$ greater than...`,
        near + far,
        "",
        `They touch until the shift is $${near} + ${far} = ${near + far}$. A convolution is as wide as both together.`,
      ),
      choice(
        rand,
        "Which function has a transform of exactly the same shape and width?",
        ["$e^{-x^2/2}$", "$e^{-x^2}$", "$e^{-|x|}$", "A pulse from $-1$ to 1"],
        "$e^{-x^2}$ gives a bell too, but $e^{-\\omega^2/4}$ is wider. $e^{-|x|}$ gives $\\dfrac{2}{1 + \\omega^2}$, and a pulse gives a sine over $\\omega$.",
      ),
      number(
        `$e^{-a|x|}$ has the transform $\\dfrac{2a}{a^2 + \\omega^2}$. Use Parseval to find $\\displaystyle\\int_0^{\\infty}\\dfrac{d\\omega}{(${a * a} + \\omega^2)(${b * b} + \\omega^2)}$. Give three decimals.`,
        product,
        "",
        `Left: $2\\displaystyle\\int_0^{\\infty} e^{-${a + b}x}\\,dx = \\dfrac{2}{${a + b}}$. Right: $\\dfrac{1}{2\\pi} \\cdot ${2 * a} \\cdot ${2 * b} \\cdot 2I$. So $I = \\dfrac{\\pi}{${2 * a * b * (a + b)}} = ${tidy(product, 4)}$.`,
      ),
      number(
        `The sine transform of $e^{-${k}x}$ is $\\dfrac{\\omega}{${k * k} + \\omega^2}$, and $\\dfrac2\\pi\\displaystyle\\int_0^{\\infty} F_s^2\\,d\\omega = \\int_0^{\\infty} f^2\\,dx$. How big is $\\displaystyle\\int_0^{\\infty}\\dfrac{\\omega^2\\,d\\omega}{(${k * k} + \\omega^2)^2}$? Give three decimals.`,
        squared,
        "",
        `Right side: $\\displaystyle\\int_0^{\\infty} e^{-${2 * k}x}\\,dx = \\dfrac{1}{${2 * k}}$. So the integral is $\\dfrac\\pi2 \\cdot \\dfrac{1}{${2 * k}} = \\dfrac{\\pi}{${4 * k}} = ${tidy(squared, 3)}$.`,
      ),
      sort(
        rand,
        "Which one helps you?",
        {
          "Convolution theorem": [
            "You need the transform of a tent",
            "$F$ is a product, and you need $f(x)$",
          ],
          "Parseval's identity": [
            "You need $\\displaystyle\\int_0^{\\infty}\\dfrac{d\\omega}{(1 + \\omega^2)^2}$",
            "You need $\\displaystyle\\int_0^{\\infty}\\dfrac{\\sin^2 3\\omega}{\\omega^2}\\,d\\omega$",
          ],
        },
        "The convolution theorem gives a function. Parseval's identity gives a number: the integral of a square.",
      ),
      order(
        rand,
        "Prove the convolution theorem. What comes first?",
        [
          "Write $F(\\omega)$ and $G(\\omega)$ as integrals over $t$ and $y$",
          "Multiply them into one double integral",
          "Put $x = t + y$",
          "Collect everything with $t$ in a bracket",
          "See $f * g$ in it, so $FG$ is its transform",
        ],
        "The new name $x$ turns $g(y)$ into $g(x - t)$, and that is the form in the definition.",
      ),
    ];
  },
  written: [
    (rand) => {
      const a = rand.of([2, 3, 5]);
      return {
        ask: `Show that $\\displaystyle\\int_{-\\infty}^{\\infty} f(x)^2\\,dx = \\dfrac{1}{2\\pi}\\int_{-\\infty}^{\\infty} |F(\\omega)|^2\\,d\\omega$ for a real function $f$ with the Fourier transform $F$. Use it with $f = 1$ for $|x| < ${a}$ and $f = 0$ outside, to find $\\displaystyle\\int_0^{\\infty}\\dfrac{\\sin^2 ${a}\\omega}{\\omega^2}\\,d\\omega$.`,
        guide: [
          [
            1,
            "Put the way back into one factor: $\\int f \\cdot f\\,dx = \\int f(x)\\left[\\dfrac{1}{2\\pi}\\displaystyle\\int F(\\omega)\\,e^{i\\omega x}\\,d\\omega\\right]dx$",
          ],
          [
            2,
            "Swap the order: $\\dfrac{1}{2\\pi}\\displaystyle\\int F(\\omega)\\left[\\int f(x)\\,e^{i\\omega x}\\,dx\\right]d\\omega$. The bracket is $\\overline{F(\\omega)}$, so this is $\\dfrac{1}{2\\pi}\\displaystyle\\int |F|^2\\,d\\omega$",
          ],
          [1, `$F = \\dfrac{2\\sin ${a}\\omega}{\\omega}$`],
          [
            1,
            `$${2 * a} = \\dfrac{1}{2\\pi}\\displaystyle\\int_{-\\infty}^{\\infty}\\dfrac{4\\sin^2 ${a}\\omega}{\\omega^2}\\,d\\omega = \\dfrac4\\pi\\int_0^{\\infty}\\dfrac{\\sin^2 ${a}\\omega}{\\omega^2}\\,d\\omega$`,
          ],
          [
            1,
            `So the integral is $${a === 2 ? "\\pi" : `\\dfrac{${a}\\pi}{2}`}$`,
          ],
        ],
      };
    },
    () => ({
      ask: "Define the convolution of $f$ and $g$. State and prove the convolution theorem for the Fourier transform.",
      guide: [
        [
          1,
          "$f * g = \\displaystyle\\int_{-\\infty}^{\\infty} f(t)\\,g(x - t)\\,dt$",
        ],
        [
          1,
          "The transform of $f * g$ is $F(\\omega)\\,G(\\omega)$, with $F(\\omega) = \\displaystyle\\int_{-\\infty}^{\\infty} f(x)\\,e^{-i\\omega x}\\,dx$",
        ],
        [
          1,
          "$F G = \\displaystyle\\int\\int f(t)\\,g(y)\\,e^{-i\\omega(t + y)}\\,dt\\,dy$",
        ],
        [
          1,
          "$x = t + y$: $\\displaystyle\\int\\left[\\int f(t)\\,g(x - t)\\,dt\\right]e^{-i\\omega x}\\,dx$",
        ],
        [1, "The bracket is $f * g$, so this is its transform"],
      ],
    }),
  ],
  past: {
    test: [],
    final: [
      "38d40a53-54d5-4c3b-9d0c-292bbc00fa86",
      "8f3ca47e-f506-48a3-be34-75ff56bd1099",
      "a9bba2b6-be99-4858-9d40-76be7aca7a03",
    ],
  },
};
export default lesson;
