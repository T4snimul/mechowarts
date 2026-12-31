import { box, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { curve3, mark3, net, type Space } from "./parts-math1127-b";
import { tidy } from "./parts-math-a";

const space: Space = { at: [340, 210], unit: 150 };
const saddle = (x: number, y: number) => 0.5 * (x * x - y * y);
const E = 1.3;
const lines = [-E, -E / 2, 0, E / 2, E];

const lesson: Lesson = {
  id: "euler-harmonic",
  course: "Math 1127",
  title: "Euler's theorem and harmonic functions",
  topics: ["Euler's theorem on homogeneous functions", "Harmonic functions"],
  asked:
    "The bank has no Math 1127 question yet. This is standard first-year depth: prove Euler's theorem and use it on an inverse function, or show that a function is harmonic, for 4 to 7 marks.",
  recap: "write",
  stages: {
    scale: {
      label:
        "Two rectangles. The small one has the sides x and y. The big one has both sides twice as long, and four times the area.",
      draw: [
        box(40, 190, 150, 100, "A", { part: "small" }),
        text(115, 322, "x", { part: "small" }),
        text(18, 240, "y", { part: "small" }),
        box(310, 90, 300, 200, "4A = 2^2 A", {
          part: "big",
          tone: "action",
        }),
        text(460, 322, "2x", { part: "big", tone: "action" }),
        text(280, 190, "2y", { part: "big", tone: "action" }),
      ],
    },
    degree: {
      head: ["$f$", "Degree $n$"],
      rows: [
        ["$x^3 + 2xy^2$", "$3$"],
        ["$\\dfrac{x^3+y^3}{x+y}$", "$3 - 1 = 2$"],
        ["$\\sqrt{x+y}$", "$\\tfrac12$"],
        ["$\\sin\\dfrac{y}{x}$", "$0$"],
        ["$x^2 + y$", "not homogeneous"],
      ],
    },
    proof: {
      steps: [
        "$f = x^n\\phi(v)$ with $v = \\dfrac{y}{x}$",
        "$f_x = nx^{n-1}\\phi(v) - x^{n-2}y\\,\\phi'(v)$",
        "$f_y = x^{n-1}\\phi'(v)$",
        "$xf_x + yf_y = nx^n\\phi(v) - x^{n-1}y\\phi'$ $+\\, x^{n-1}y\\phi'$",
        "${xf_x + yf_y = nf}$",
      ],
    },
    inside: {
      steps: [
        "$u = \\tan^{-1}\\dfrac{2x^3+y^3}{x+3y}$",
        "$\\tan u$ is homogeneous, degree ${3 - 1 = 2}$",
        "Euler for $\\tan u$: ${\\sec^2u\\,(xu_x + yu_y) = 2\\tan u}$",
        "$xu_x + yu_y = \\dfrac{2\\tan u}{\\sec^2u}$ $= 2\\sin u\\cos u$",
        "${xu_x + yu_y = \\sin 2u}$",
      ],
    },
    saddle: {
      label:
        "A saddle surface. Along x it bends upwards. Along y it bends downwards by the same amount.",
      draw: [
        net(space, saddle, lines, lines, { part: "net", tone: "soft" }),
        curve3(space, (t) => [t, 0, saddle(t, 0)], -E, E, {
          part: "up",
          tone: "action",
        }),
        curve3(space, (t) => [0, t, saddle(0, t)], -E, E, {
          part: "down",
          tone: "action",
        }),
        mark3(space, [0, 0, 0], { part: "up down net" }),
        text(340, 392, "along x: up", {
          part: "up",
          tone: "action",
          only: true,
        }),
        text(340, 392, "along y: down", {
          part: "down",
          tone: "action",
          only: true,
        }),
      ],
    },
    check: {
      steps: [
        "$u = \\ln(x^2+y^2)$",
        "$u_x = \\dfrac{2x}{x^2+y^2}$",
        "$u_{xx} = \\dfrac{2(x^2+y^2) - 4x^2}{(x^2+y^2)^2} = \\dfrac{2(y^2-x^2)}{(x^2+y^2)^2}$",
        "By symmetry: $u_{yy} = \\dfrac{2(x^2-y^2)}{(x^2+y^2)^2}$",
        "Sum: ${u_{xx} + u_{yy} = 0}$, harmonic",
      ],
    },
    write: {
      steps: [
        "Homogeneous of degree $n$: $f(tx,ty) = t^nf(x,y)$, or $f = x^n\\phi(y/x)$",
        "Euler: ${xf_x + yf_y = nf}$",
        "Second order: $x^2f_{xx} + 2xyf_{xy} + y^2f_{yy}$ $= n(n-1)f$",
        "Inverse function: free the inside first, then use Euler",
        "Harmonic: ${u_{xx} + u_{yy} = 0}$",
      ],
    },
  },
  scenes: [
    {
      id: "scale",
      title: "Make everything bigger",
      lines: [
        {
          say: "Take a rectangle with sides x and y. Its area is x times y.",
          text: "Take a rectangle with sides $x$ and $y$. Its area is $A = xy$.",
          cue: "scale:small",
        },
        {
          say: "Make both sides twice as long. The area gets two squared times bigger.",
          text: "Make both sides twice as long. The area gets $2^2$ times bigger.",
          cue: "scale:big",
        },
        {
          say: "A function that grows like this, by a pure power of the scale t, is called homogeneous. The power n is its degree.",
          text: "A function that grows like this, by a pure power of the scale $t$, is called **homogeneous**. The power $n$ is its **degree**.",
          cue: "scale:small,big",
          formula: "f(tx, ty) = t^n f(x, y)",
        },
        {
          say: "To find the degree, count the powers in each term. They must be the same in all terms.",
          cue: "degree:1",
        },
        {
          say: "Divide, and the degrees are subtracted. The last one here has two different degrees, so it is not homogeneous.",
          text: "Divide, and the degrees are subtracted. The last one here has degrees 2 and 1, so it is not homogeneous.",
          cue: "degree:5",
        },
      ],
    },
    {
      id: "euler",
      title: "Euler's theorem",
      lines: [
        {
          say: "For such a function, Euler found a short rule. It saves you from long derivatives.",
          text: "For such a function, Euler's theorem gives a short rule. It saves you from long derivatives.",
          cue: "degree:4",
          formula:
            "x\\dfrac{\\partial f}{\\partial x} + y\\dfrac{\\partial f}{\\partial y} = nf",
        },
        {
          say: "For the proof, take out x to the n. What is left depends only on y over x. Call that v.",
          text: "For the proof, take out $x^n$. What is left depends only on $y/x$. Call that $v$.",
          cue: "proof:1",
          formula: "",
        },
        {
          say: "Differentiate by x with the product rule, and by y with the chain rule.",
          text: "Differentiate by $x$ with the product rule, and by $y$ with the chain rule.",
          cue: "proof:3",
        },
        {
          say: "Multiply by x and by y, and add. The two terms with phi prime cancel, and n f remains.",
          text: "Multiply by $x$ and by $y$, and add. The two terms with $\\phi'$ cancel, and $nf$ remains.",
          cue: "proof:5",
        },
      ],
      stop: {
        question: "$f = \\dfrac{x^4 + y^4}{x - y}$. What is $xf_x + yf_y$?",
        say: "Look at this f. What is x times f x, plus y times f y?",
        choices: ["$4f$", "$3f$", "$5f$", "$f$"],
        answer: 1,
        because:
          "The top has degree 4 and the bottom degree 1. Divided, that is degree $4 - 1 = 3$, so the sum is $3f$.",
      },
    },
    {
      id: "inside",
      title: "Hidden in a function",
      lines: [
        {
          say: "Often the homogeneous part sits inside an inverse function. Then u itself is not homogeneous.",
          text: "Often the homogeneous part sits inside an inverse function. Then $u$ itself is not homogeneous.",
          cue: "inside:1",
        },
        {
          say: "So free the inside first. The tangent of u has degree two.",
          text: "So free the inside first. $\\tan u$ has degree 2.",
          cue: "inside:2",
        },
        {
          say: "Use Euler's theorem on the tangent of u, and divide by the derivative of the tangent.",
          text: "Use Euler's theorem on $\\tan u$, and divide by the derivative of the tangent.",
          cue: "inside:5",
        },
      ],
    },
    {
      id: "harmonic",
      title: "Harmonic functions",
      lines: [
        {
          say: "Now look at this saddle. Along x it bends up.",
          text: "Now look at this saddle. Along $x$ it bends up.",
          cue: "saddle:up,net",
          formula: "u = x^2 - y^2, \\quad u_{xx} = 2",
        },
        {
          say: "Along y it bends down, by exactly as much.",
          text: "Along $y$ it bends down, by exactly as much.",
          cue: "saddle:down,net",
          formula: "u_{yy} = -2",
        },
        {
          say: "When the two bends always cancel, the function is harmonic. Steady temperature in a plate behaves like this.",
          text: "When the two bends always cancel, the function is **harmonic**. Steady temperature in a plate behaves like this.",
          cue: "saddle:net",
          formula: "u_{xx} + u_{yy} = 0",
        },
        {
          say: "To show it, find both second derivatives, and add them.",
          cue: "check:5",
          formula: "",
        },
      ],
      stop: {
        question: "Which function is harmonic?",
        choices: ["$x^2 + y^2$", "$x^2y$", "$e^{x+y}$", "$e^x\\cos y$"],
        answer: 3,
        because:
          "$u_{xx} = e^x\\cos y$ and $u_{yy} = -e^x\\cos y$ cancel. The others give $4$, $2y$ and $2e^{x+y}$.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "First show that the function is homogeneous, and name its degree.",
          cue: "write:1",
          formula: "",
        },
        {
          say: "Then write Euler's theorem. There is also a form with second derivatives.",
          cue: "write:3",
        },
        {
          say: "With an inverse function, free the inside before you use it.",
          cue: "write:4",
        },
        {
          say: "For harmonic, the two second derivatives have to add up to zero.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const a = rand.of([2, 3, 4]);
    const [n, v] = rand.of([
      [3, 5],
      [4, 6],
      [3, 8],
      [5, 4],
    ]);
    const d = rand.of([2, 3, 4]);
    const m = rand.of([1, 2, 4]);
    const w = rand.of([2, 3, 5]);
    const pre = m === 1 ? "" : String(m);
    return [
      number(
        `What is the degree of the homogeneous function $\\dfrac{x^${a} + y^${a}}{\\sqrt{x} + \\sqrt{y}}$?`,
        a - 0.5,
        "",
        `The top has degree ${a}, the bottom $\\tfrac12$. Divided: $${a} - 0.5 = ${tidy(a - 0.5)}$.`,
      ),
      number(
        `$f$ is homogeneous of degree ${n}, and $f = ${v}$ at a point. What is $xf_x + yf_y$ at this point?`,
        n * v,
        "",
        `Euler's theorem: $nf = ${n}\\cdot ${v} = ${n * v}$. You don't need to know $f$ itself.`,
      ),
      number(
        `$f$ is homogeneous of degree ${n}, and $f = ${v}$ at a point. What is $x^2f_{xx} + 2xyf_{xy} + y^2f_{yy}$ there?`,
        n * (n - 1) * v,
        "",
        `The form of second order is $n(n-1)f = ${n}\\cdot ${n - 1}\\cdot ${v} = ${n * (n - 1) * v}$.`,
      ),
      choice(
        rand,
        `$u = \\sin^{-1}g$, and $g$ is homogeneous of degree ${d} in $x$ and $y$. What is $xu_x + yu_y$?`,
        [`$${d}\\tan u$`, `$${d}\\sin u$`, `$${d}u$`, `$${d}\\cot u$`],
        `Use Euler on $\\sin u = g$: $\\cos u\\,(xu_x + yu_y) = ${d}\\sin u$. Divide by $\\cos u$.`,
      ),
      number(
        `$u = ${pre}x^3 - kxy^2$ is harmonic. What is $k$?`,
        3 * m,
        "",
        `$u_{xx} = ${6 * m}x$ and $u_{yy} = -2kx$. Their sum is zero for $k = ${3 * m}$.`,
      ),
      choice(
        rand,
        `For which $k > 0$ is $u = e^{${w}x}\\sin ky$ harmonic?`,
        [`$k = ${w}$`, `$k = ${w * w}$`, "$k = 1$", `$k = ${w + 1}$`],
        `$u_{xx} = ${w * w}u$ and $u_{yy} = -k^2u$. So $k^2 = ${w * w}$ and $k = ${w}$.`,
      ),
      sort(
        rand,
        "Which of these are homogeneous?",
        {
          Homogeneous: [
            "$x^2 + 3xy$",
            "$\\dfrac{x-y}{x+y}$",
            "$\\sqrt{x^2+y^2}$",
          ],
          "Not homogeneous": ["$x^2 + y$", "$\\sin(xy)$", "$x + y + 1$"],
        },
        "All terms need the same degree. $\\dfrac{x-y}{x+y}$ has degree 0 and $\\sqrt{x^2+y^2}$ degree 1.",
      ),
      order(
        rand,
        "$u = \\sin^{-1}g$, with $g$ homogeneous. Find $xu_x + yu_y$. What comes first?",
        [
          "Write $\\sin u = g$, and find the degree $n$ of $g$",
          "Use Euler's theorem on $\\sin u$",
          "Replace $\\partial(\\sin u)/\\partial x$ by $\\cos u\\,u_x$",
          "Divide by $\\cos u$",
        ],
        "Euler's theorem may only be used on something homogeneous, so free $\\sin u$ and find its degree first. The chain rule then brings $u_x$ and $u_y$.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [a, d] = rand.of([
        [4, 3],
        [5, 4],
        [6, 5],
      ]);
      return {
        ask: `State and prove Euler's theorem for a homogeneous function of two variables. Then find $x\\dfrac{\\partial u}{\\partial x} + y\\dfrac{\\partial u}{\\partial y}$ for $u = \\ln\\dfrac{x^${a} + 3y^${a}}{2x - y}$.`,
        guide: [
          [1, "If $f$ is homogeneous of degree $n$, then $xf_x + yf_y = nf$"],
          [1, "Write $f = x^n\\phi(v)$ with $v = y/x$"],
          [
            2,
            "$f_x = nx^{n-1}\\phi - x^{n-2}y\\phi'$ and $f_y = x^{n-1}\\phi'$",
          ],
          [1, "Multiply by $x$ and $y$ and add: $nx^n\\phi = nf$"],
          [
            1,
            `$e^u$ is homogeneous of degree $${a} - 1 = ${d}$, so $e^u(xu_x + yu_y) = ${d}e^u$`,
          ],
          [1, `Answer: ${d}`],
        ],
      };
    },
    (rand) => {
      const a = rand.of([2, 3, 4]);
      const b = rand.of([2, 5]);
      return {
        ask: `What is a harmonic function? Show that $u = e^{${a}x}\\cos ${a}y + ${b}xy$ is harmonic.`,
        guide: [
          [
            1,
            "$u$ is harmonic when its second derivatives are continuous and $u_{xx} + u_{yy} = 0$",
          ],
          [
            1,
            `$u_x = ${a}e^{${a}x}\\cos ${a}y + ${b}y$, so $u_{xx} = ${a * a}e^{${a}x}\\cos ${a}y$`,
          ],
          [
            1,
            `$u_y = -${a}e^{${a}x}\\sin ${a}y + ${b}x$, so $u_{yy} = -${a * a}e^{${a}x}\\cos ${a}y$`,
          ],
          [1, "The sum is zero for all $x$ and $y$"],
        ],
      };
    },
  ],
  past: { test: [], final: [] },
};

export default lesson;
