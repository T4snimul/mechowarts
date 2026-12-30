import { graph, line, text, type Curve } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { axes, tidy, type Frame } from "./parts-fourier";
import { poles, times } from "./parts-laplace";

const plane: Frame = { at: [20, 60, 270, 300], x: [-3, 1.5], y: [-4.2, 4.2] };
const time: Frame = { at: [380, 90, 260, 240], x: [0, 5], y: [-1.1, 1.2] };
/** Poles on the left, and what they mean in time on the right. */
const pair = (
  part: string,
  places: [number, number][],
  f: Curve["f"],
  name: string,
) => {
  const look = { part, only: true, tone: "action" as const };
  return [
    poles(plane, places, look),
    graph({ ...time, curves: [{ f, ...look }] }).slice(-1),
    text(520, 45, name, look),
  ];
};

const lesson: Lesson = {
  id: "laplace-inverse",
  course: "Math 2127",
  title: "Inverse by partial fractions",
  topics: ["Inversion"],
  asked:
    "Seven of the nine finals and the class tests of 2026 asked for inverse transforms, for 3 to 6 marks. For most of their parts, partial fractions or only the table are enough.",
  recap: "write",
  stages: {
    poles: {
      label:
        "Left, the plane of s with crosses where f of s is infinite. Right, the function of time that belongs to them. A real pole on the left dies out, a pair of poles swings, and a double pole first rises and then dies out.",
      draw: [
        axes(plane),
        axes({ ...time, xName: "t" }),
        text(102, 45, "poles in s"),
        pair("real", [[-1, 0]], (t) => Math.exp(-t), "e^{−t}"),
        pair(
          "swing",
          [
            [-0.5, 3],
            [-0.5, -3],
          ],
          (t) => Math.exp(-0.5 * t) * Math.cos(3 * t),
          "e^{−t/2} cos 3t",
        ),
        pair(
          "forever",
          [
            [0, 3],
            [0, -3],
          ],
          (t) => Math.cos(3 * t),
          "cos 3t",
        ),
        pair("double", [[-1, 0]], (t) => 2 * t * Math.exp(-t), "2t e^{−t}"),
        text(140, 260, "twice", { part: "double", only: true, tone: "action" }),
        line(200, 60, 200, 360, { part: "forever", only: true, tone: "soft" }),
      ],
    },
    back: {
      head: ["$f(s)$", "$F(t)$"],
      rows: [
        ["$1/(s-a)$", "$e^{at}$"],
        ["$1/s^n$", "$t^{n-1}/(n-1)!$"],
        ["$1/(s-a)^2$", "$t\\,e^{at}$"],
        ["$1/(s^2+a^2)$", "$\\frac1a\\sin at$"],
        ["$s/(s^2+a^2)$", "$\\cos at$"],
      ],
    },
    cover: {
      steps: [
        "${\\dfrac{5s+1}{(s-1)(s+2)} = \\dfrac{A}{s-1} + \\dfrac{B}{s+2}}$",
        "Cover ${s-1}$, put ${s = 1}$: ${A = \\dfrac{6}{3} = 2}$",
        "Cover ${s+2}$, put ${s = -2}$: ${B = \\dfrac{-9}{-3} = 3}$",
        "$F(t) = 2e^t + 3e^{-2t}$",
      ],
    },
    double: {
      steps: [
        "${\\dfrac{4}{s^2(s+2)} = \\dfrac As + \\dfrac{B}{s^2} + \\dfrac{C}{s+2}}$",
        "Cover $s^2$: $B = 2$. Cover ${s+2}$: ${C = \\dfrac44 = 1}$",
        "Compare $s^2$ on both sides: ${A + C = 0}$, so ${A = -1}$",
        "$F(t) = -1 + 2t + e^{-2t}$",
      ],
    },
    square: {
      steps: [
        "${\\dfrac{10}{s(s^2+2s+5)}}$ ${= \\tfrac As + \\tfrac{Bs+C}{s^2+2s+5}}$",
        "${A = 2}$, then ${A + B = 0}$ and ${2A + C = 0}$",
        "${\\dfrac2s - \\dfrac{2(s+1) + 2}{(s+1)^2 + 2^2}}$",
        "$F(t) = 2 - e^{-t}(2\\cos 2t + \\sin 2t)$",
      ],
    },
    write: {
      steps: [
        "Factor the bottom. Is the top of a lower degree?",
        "${s-a}$ gives ${\\dfrac{A}{s-a}}$",
        "${(s-a)^2}$ gives ${\\dfrac{A}{s-a} + \\dfrac{B}{(s-a)^2}}$",
        "No real roots: ${\\dfrac{Bs+C}{(s+p)^2+q^2}}$",
        "Go back term by term, and check with ${t = 0}$",
      ],
    },
  },
  scenes: [
    {
      id: "poles",
      title: "What a pole tells you",
      lines: [
        {
          say: "You have little f of s, and look for the function of time. First ask where f is infinite. These places are its poles.",
          text: "You have $f(s)$, and look for the function of time. First ask where $f$ is infinite. These places are its **poles**.",
          cue: "poles:real",
          formula: "L^{-1}\\{f(s)\\} = F(t)",
        },
        {
          say: "Each pole gives a power of e. A pole at minus one gives one that dies out.",
          text: "Each pole gives a power of $e$. A pole at $-1$ gives one that dies out.",
          cue: "poles:real",
          formula: "\\dfrac{1}{s+1} \\;\\to\\; e^{-t}",
        },
        {
          say: "A pair of poles, above and below, gives a swing.",
          cue: "poles:swing",
          formula: "\\dfrac{s + \\frac12}{(s+\\frac12)^2 + 9}",
        },
        {
          say: "On the upright axis the pair has no real part. So the swing never dies out.",
          cue: "poles:forever",
          formula: "\\dfrac{s}{s^2 + 9} \\;\\to\\; \\cos 3t",
        },
        {
          say: "A double pole gives an extra factor t.",
          text: "A double pole gives an extra factor $t$.",
          cue: "poles:double",
          formula: "\\dfrac{2}{(s+1)^2} \\;\\to\\; 2t\\,e^{-t}",
        },
        {
          say: "So the way back is this: split f into one part for each pole, and read the table backwards.",
          text: "So the way back is this: split $f$ into one part for each pole, and read the table backwards.",
          cue: "back",
          formula: "",
        },
      ],
      stop: {
        question: "What is $L^{-1}\\left\\{\\dfrac{6}{s^2+9}\\right\\}$?",
        say: "What is the inverse transform of six, over s squared plus nine?",
        choices: ["$6\\sin 3t$", "$2\\sin 3t$", "$2\\cos 3t$", "$6e^{-3t}$"],
        answer: 1,
        because:
          "$a = 3$, and the sine needs a 3 on top. $6 = 2\\cdot 3$, so a 2 stays in front.",
      },
    },
    {
      id: "simple",
      title: "Simple poles",
      lines: [
        {
          say: "Here are two different poles, at one and at minus two. So there are two parts.",
          cue: "cover:1",
        },
        {
          say: "To find A, cover its bracket with a finger, and put s equal to one in the rest.",
          text: "To find $A$, cover its bracket with a finger, and put $s = 1$ in the rest.",
          cue: "cover:2",
        },
        {
          say: "Do the same for B, with minus two.",
          text: "Do the same for $B$, with $s = -2$.",
          cue: "cover:3",
        },
        {
          say: "Each part is one line of the table.",
          cue: "cover:4",
        },
      ],
    },
    {
      id: "double",
      title: "A double pole",
      lines: [
        {
          say: "With s squared below, there are two parts for this pole. One has s, and one has s squared. Many forget the first.",
          text: "With $s^2$ below, there are two parts for this pole. One has $s$, and one has $s^2$. Many forget the first.",
          cue: "double:1",
        },
        {
          say: "Covering finds B and C, but not A.",
          text: "Covering finds $B$ and $C$, but not $A$.",
          cue: "double:2",
        },
        {
          say: "For A, compare the terms with s squared. The left side has none, so they add up to zero.",
          text: "For $A$, compare the terms with $s^2$. The left side has none, so they add up to 0.",
          cue: "double:4",
        },
      ],
    },
    {
      id: "square",
      title: "No real roots",
      lines: [
        {
          say: "Some brackets have no real roots. Then two unknowns stand on top, B s plus C.",
          text: "Some brackets have no real roots. Then two unknowns stand on top, $Bs + C$.",
          cue: "square:1",
        },
        {
          say: "Find A by covering, and compare the powers of s for the others.",
          text: "Find $A$ by covering, and compare the powers of $s$ for the others.",
          cue: "square:2",
        },
        {
          say: "Now complete the square, and build the same bracket on top. That is the first shift, backwards.",
          cue: "square:3",
        },
        {
          say: "Put in zero for t. Two minus two is zero, and this fits, because s times f goes to zero for a large s.",
          text: "Check with $t = 0$: it gives $2 - 2 = 0$. That fits, because $s\\,f(s) \\to 0$ for a large $s$.",
          cue: "square:4",
          formula: "F(0) = \\lim_{s\\to\\infty} s\\,f(s)",
        },
      ],
      stop: {
        question: "How do you split $\\dfrac{1}{(s+1)^2(s^2+4)}$?",
        say: "How do you split this fraction into parts?",
        choices: [
          "$\\dfrac{A}{(s+1)^2} + \\dfrac{B}{s^2+4}$",
          "$\\dfrac{A}{s+1} + \\dfrac{B}{(s+1)^2} + \\dfrac{C}{s^2+4}$",
          "$\\dfrac{A}{s+1} + \\dfrac{B}{(s+1)^2} + \\dfrac{Cs+D}{s^2+4}$",
          "$\\dfrac{A}{s+1} + \\dfrac{B}{s+2} + \\dfrac{C}{s-2}$",
        ],
        answer: 2,
        because:
          "The double pole needs two parts. $s^2+4$ has no real roots, so it needs $Cs+D$ on top. The bottom has degree 4, so there are 4 unknowns.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Factor the bottom first, and write the right form. It earns a mark even when a number goes wrong later.",
          cue: "write:1",
        },
        {
          say: "A simple pole has one part, and a double pole has two.",
          cue: "write:3",
        },
        {
          say: "Without real roots, complete the square.",
          cue: "write:4",
        },
        {
          say: "Then go back term by term, and check the value at the start.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const A = rand.of([2, 3, 4]);
    const B = rand.of([1, 5]);
    const [a, b] = rand.of([
      [1, 2],
      [2, 1],
      [1, 4],
    ]);
    const w = rand.of([2, 3, 4]);
    const [c, k] = rand.of([
      [12, 3],
      [10, 2],
      [20, 4],
    ]);
    const m = rand.of([3, 4, 6]);
    const p = rand.of([1, 2]);
    const constant = A * b - B * a;
    const top =
      constant === 0
        ? `${A + B}s`
        : `${A + B}s ${constant < 0 ? "-" : "+"} ${Math.abs(constant)}`;
    return [
      number(
        `$\\dfrac{${top}}{(s - ${a})(s + ${b})} = \\dfrac{A}{s - ${a}} + \\dfrac{B}{s + ${b}}$. How big is $A$?`,
        A,
        "",
        `Cover $s - ${a}$ and put $s = ${a}$: $\\dfrac{${(A + B) * a + constant}}{${a + b}} = ${A}$.`,
      ),
      choice(
        rand,
        `What is $L^{-1}\\left\\{\\dfrac{s + ${w}}{s^2 + ${w * w}}\\right\\}$?`,
        [
          `$\\cos ${w}t + \\sin ${w}t$`,
          `$\\cos ${w}t + ${w}\\sin ${w}t$`,
          `$e^{-${w}t}$`,
          `$\\sin ${w}t + \\dfrac{1}{${w}}\\cos ${w}t$`,
        ],
        `Split it: $\\dfrac{s}{s^2 + ${w * w}}$ is a cosine. $\\dfrac{${w}}{s^2 + ${w * w}}$ is a sine that already has its ${w} on top.`,
      ),
      number(
        `$f(s) = \\dfrac{${c}}{s(s + ${k})}$. Which value does $F(t)$ come close to after a long time?`,
        c / k,
        "",
        `$\\dfrac{A}{s}$ with $A = ${c}/${k} = ${c / k}$, and $\\dfrac{-${c / k}}{s + ${k}}$. So $F(t) = ${c / k} - ${c / k}e^{-${k}t}$, and the power dies out.`,
      ),
      number(
        `$f(s) = \\dfrac{${m}}{(s + ${p})^2}$. How big is $F(1)$?`,
        m * Math.exp(-p),
        "",
        `A double pole: $F(t) = ${m}t\\,e^{-${times(p)}t}$. At $t = 1$ that is $${m}e^{-${p}} = ${tidy(m * Math.exp(-p), 3)}$.`,
      ),
      sort(
        rand,
        "What does $F(t)$ do after a long time?",
        {
          "It dies out": [
            "$\\dfrac{1}{(s+2)(s+5)}$",
            "$\\dfrac{s}{s^2+2s+10}$",
          ],
          "It swings forever": ["$\\dfrac{4}{s^2+16}$"],
          "It grows": ["$\\dfrac{1}{s^2}$", "$\\dfrac{2}{(s-1)(s+3)}$"],
        },
        "Poles with a negative real part die out. A single pair on the upright axis swings forever. A pole on the right grows, and a double pole at 0 grows like $t$.",
      ),
      order(
        rand,
        "Find $L^{-1}$ of a fraction with $s(s^2+2s+5)$ below. What comes first?",
        [
          "Write $\\dfrac As + \\dfrac{Bs+C}{s^2+2s+5}$",
          "Cover $s$ and find $A$",
          "Compare the powers of $s$ to get $B$ and $C$",
          "Complete the square, and build $s+1$ on top",
          "Read each part from the table",
        ],
        "$A$ is the easy one, and the comparison then needs it. The square comes last, because it depends on $B$ and $C$.",
      ),
      choice(
        rand,
        `What is $L^{-1}\\left\\{\\dfrac{s + ${w}}{s^2}\\right\\}$?`,
        [`$1 + ${w}t$`, `$t + ${w}$`, `$1 + ${w}t^2$`, `$e^{-${w}t}$`],
        `$\\dfrac{s}{s^2} = \\dfrac1s$ gives 1, and $\\dfrac{${w}}{s^2}$ gives $${w}t$. When the bottom is one term, just divide.`,
      ),
    ];
  },
  written: [
    (rand) => {
      const [A, B, a, b] = rand.of([
        [2, 1, 3, 1],
        [1, 3, 2, 4],
        [3, 2, 1, 5],
      ]);
      const constant = A * b - B * a;
      const top = `${A + B}s ${constant < 0 ? "-" : "+"} ${Math.abs(constant)}`;
      const k = rand.of([3, 5]);
      return {
        ask: `Find (i) $L^{-1}\\left\\{\\dfrac{${top}}{s^2 ${b - a < 0 ? "-" : "+"} ${times(Math.abs(b - a))}s - ${a * b}}\\right\\}$ and (ii) $L^{-1}\\left\\{\\dfrac{${k * k}}{s^2(s + ${k})}\\right\\}$.`,
        guide: [
          [
            1,
            `(i) $\\dfrac{A}{s - ${a}} + \\dfrac{B}{s + ${b}}$, because the bottom is $(s - ${a})(s + ${b})$`,
          ],
          [
            2,
            `$A = ${A}$ and $B = ${B}$, so $F(t) = ${times(A)}e^{${times(a)}t} + ${times(B)}e^{-${times(b)}t}$`,
          ],
          [1, `(ii) $\\dfrac As + \\dfrac{B}{s^2} + \\dfrac{C}{s + ${k}}$`],
          [1, `$B = ${k}$, $C = 1$, and $A + C = 0$ gives $A = -1$`],
          [1, `$F(t) = -1 + ${k}t + e^{-${k}t}$. Check: $F(0) = 0$`],
        ],
      };
    },
    (rand) => {
      const [p, q] = rand.of([
        [1, 3],
        [2, 1],
        [3, 4],
      ]);
      const n = p * p + q * q;
      return {
        ask: `What is an inverse Laplace transform? Find $L^{-1}\\left\\{\\dfrac{${n}}{s(s^2 + ${2 * p}s + ${n})}\\right\\}$.`,
        guide: [
          [
            1,
            "If $L\\{F(t)\\} = f(s)$, then $F(t) = L^{-1}\\{f(s)\\}$: the function of time that belongs to a given $f(s)$",
          ],
          [
            1,
            `$\\dfrac As + \\dfrac{Bs + C}{s^2 + ${2 * p}s + ${n}}$, with $A = 1$`,
          ],
          [1, `$A + B = 0$ and $${2 * p}A + C = 0$: $B = -1$, $C = -${2 * p}$`],
          [
            1,
            `$\\dfrac1s - \\dfrac{(s + ${p}) + ${p}}{(s + ${p})^2 + ${q * q}}$`,
          ],
          [
            1,
            `$F(t) = 1 - e^{-${times(p)}t}\\left(\\cos ${times(q)}t + ${q === 1 ? times(p) : `\\dfrac{${p}}{${q}}`}\\sin ${times(q)}t\\right)$`,
          ],
        ],
      };
    },
  ],
  past: {
    test: ["fb6b5893-6c34-40b0-bc76-40a29d877056"],
    final: [
      "3eaaa2be-a771-4686-8306-70e2009da8ca",
      "e5496b96-ae10-4383-bed7-04a1e4b9fc0d",
      "e68978c1-423b-4236-b73f-c232097aa198",
      "0268947c-7417-4eb7-a1e0-a6650bc2aea0",
      "0fed134b-0057-4de3-be4a-359ac0a431f6",
      "543d3a6b-28bd-4885-9812-4bf32c4285b3",
    ],
  },
};
export default lesson;
