import { circle, line, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  axes3,
  curve3,
  join3,
  label3,
  mark3,
  net,
  type Point3,
  type Space,
} from "./parts-math1127-b";

const space: Space = { at: [205, 280], unit: 80 };
const hill = (x: number, y: number) => 3 - 0.25 * x * x - 0.16 * y * y;
const [A, B] = [1.2, 1.5];
const top: Point3 = [A, B, hill(A, B)];
const alongX = -0.5 * A;
const alongY = -0.32 * B;

const lesson: Lesson = {
  id: "higher-order-partial",
  course: "Math 1127",
  title: "Partial derivatives and higher order",
  topics: [
    "Derivatives of higher order and their commutatively",
    "Partial differentiation.",
  ],
  asked:
    "The bank has no Math 1127 question yet. This is standard first-year depth: find or verify partial derivatives for 3 to 5 marks, or use Leibniz's theorem for 5 to 7.",
  recap: "write",
  stages: {
    hill: {
      label:
        "A curved surface above the x y plane, like a part of a hill. Through one point run two cuts: one with y held fixed, one with x held fixed. Each cut has its own tangent.",
      draw: [
        axes3(space, [2.75, 4.1, 3.4]),
        net(space, hill, [0, 0.6, 1.2, 1.8, 2.4], [0, 0.75, 1.5, 2.25, 3], {
          part: "surface",
          tone: "soft",
        }),
        curve3(space, (t) => [t, B, hill(t, B)], 0, 2.4, {
          part: "cutx",
          tone: "action",
        }),
        join3(
          space,
          [
            [A - 1, B, top[2] - alongX],
            [A + 1.1, B, top[2] + 1.1 * alongX],
          ],
          { part: "cutx" },
        ),
        curve3(space, (t) => [A, t, hill(A, t)], 0, 3, {
          part: "cuty",
          tone: "action",
        }),
        join3(
          space,
          [
            [A, B - 1.2, top[2] - 1.2 * alongY],
            [A, B + 1.2, top[2] + 1.2 * alongY],
          ],
          { part: "cuty" },
        ),
        mark3(space, top, { part: "cutx cuty surface" }),
        label3(space, [2.4, B, 0], "y fixed", 150, 0, {
          part: "cutx",
          tone: "action",
          only: true,
        }),
        label3(space, [2.4, B, 0], "x fixed", 150, 0, {
          part: "cuty",
          tone: "action",
          only: true,
        }),
      ],
    },
    partial: {
      steps: [
        "$f = x^3y + 2xy^2$",
        "$y$ is a constant: $\\dfrac{\\partial f}{\\partial x} = 3x^2y + 2y^2$",
        "$x$ is a constant: $\\dfrac{\\partial f}{\\partial y} = x^3 + 4xy$",
        "At $(1, 2)$: ${f_x = 6 + 8 = 14}$ and ${f_y = 1 + 8 = 9}$",
      ],
    },
    tree: {
      label:
        "A tree of derivatives. f splits into f x and f y. These split into f x x, f x y, f y x and f y y. The two in the middle are equal.",
      draw: [
        line(316, 70, 196, 160, { part: "one" }),
        line(364, 70, 484, 160, { part: "one" }),
        line(156, 212, 92, 302, { part: "same" }),
        line(188, 212, 238, 302, { part: "mixed" }),
        line(492, 212, 442, 302, { part: "mixed" }),
        line(524, 212, 588, 302, { part: "same" }),
        circle(340, 50, 32, "f", { part: "one" }),
        circle(172, 184, 32, "f_x", { part: "one" }),
        circle(508, 184, 32, "f_y", { part: "one" }),
        circle(76, 334, 36, "f_{xx}", { part: "same" }),
        circle(254, 334, 36, "f_{xy}", { part: "mixed", tone: "action" }),
        circle(426, 334, 36, "f_{yx}", { part: "mixed", tone: "action" }),
        circle(604, 334, 36, "f_{yy}", { part: "same" }),
        text(340, 334, "=", { part: "equal", tone: "action", only: true }),
      ],
    },
    mixed: {
      steps: [
        "${f_x = 3x^2y + 2y^2}$ and ${f_y = x^3 + 4xy}$",
        "$\\dfrac{\\partial}{\\partial y}(f_x) = 3x^2 + 4y$",
        "$\\dfrac{\\partial}{\\partial x}(f_y) = 3x^2 + 4y$",
        "The same. The other two: ${f_{xx} = 6xy}$ and ${f_{yy} = 4x}$",
      ],
    },
    pattern: {
      head: ["$y$", "$n$-th derivative $y_n$"],
      rows: [
        ["$e^{ax}$", "$a^n e^{ax}$"],
        ["$\\sin ax$", "$a^n\\sin\\left(ax + \\dfrac{n\\pi}{2}\\right)$"],
        ["$\\cos ax$", "$a^n\\cos\\left(ax + \\dfrac{n\\pi}{2}\\right)$"],
        ["$\\dfrac{1}{ax+b}$", "$\\dfrac{(-1)^n\\,n!\\,a^n}{(ax+b)^{n+1}}$"],
      ],
    },
    leibniz: {
      steps: [
        "$y = x^2e^{2x}$. Take ${u = e^{2x}}$, ${v = x^2}$",
        "${v_1 = 2x}$, ${v_2 = 2}$, ${v_3 = 0}$: only three terms",
        "$y_n = 2^ne^{2x}\\cdot x^2 + n\\,2^{n-1}e^{2x}\\cdot 2x$ $+ \\dfrac{n(n-1)}{2}2^{n-2}e^{2x}\\cdot 2$",
        "$y_n = 2^{n-2}e^{2x}\\left(4x^2 + 4nx + n^2 - n\\right)$",
      ],
    },
    write: {
      steps: [
        "$\\dfrac{\\partial f}{\\partial x}$: differentiate by $x$, and treat $y$ as a number",
        "$\\dfrac{\\partial^2f}{\\partial x\\,\\partial y} = \\dfrac{\\partial}{\\partial x}\\left(\\dfrac{\\partial f}{\\partial y}\\right)$",
        "$f_{xy} = f_{yx}$ when both are continuous",
        "Leibniz: $(uv)_n = u_nv + nu_{n-1}v_1$ $+ \\dfrac{n(n-1)}{2!}u_{n-2}v_2 + \\cdots + uv_n$",
      ],
    },
  },
  scenes: [
    {
      id: "hill",
      title: "Slope on a hill",
      lines: [
        {
          say: "You stand on a hill. How steep is it? That depends on the direction in which you walk.",
          cue: "hill:surface",
        },
        {
          say: "Hold y still and walk along x. You follow one cut through the hill, and that cut has an ordinary slope.",
          text: "Hold $y$ still and walk along $x$. You follow one cut through the hill, and that cut has an ordinary slope.",
          cue: "hill:cutx",
          formula: "\\dfrac{\\partial f}{\\partial x} = f_x",
        },
        {
          say: "Now hold x still and walk along y. It is another cut, with another slope.",
          text: "Now hold $x$ still and walk along $y$. It is another cut, with another slope.",
          cue: "hill:cuty",
          formula: "\\dfrac{\\partial f}{\\partial y} = f_y",
        },
        {
          say: "These two slopes are the partial derivatives. There is no new rule: treat the other letter as a number.",
          text: "These two slopes are the **partial derivatives**. There is no new rule: treat the other letter as a number.",
          cue: "partial:3",
          formula: "",
        },
        {
          say: "Then put the point in.",
          cue: "partial:4",
        },
      ],
      stop: {
        question:
          "$f = x^2\\sin y$. What is $\\dfrac{\\partial f}{\\partial y}$?",
        say: "f is x squared times sine y. What is the partial derivative by y?",
        choices: [
          "$2x\\cos y$",
          "$2x\\sin y$",
          "$x^2\\cos y$",
          "$2x\\sin y + x^2\\cos y$",
        ],
        answer: 2,
        because:
          "Only $y$ moves, so $x^2$ is just a number in front. The product rule is not needed.",
      },
    },
    {
      id: "again",
      title: "A second time",
      lines: [
        {
          say: "A partial derivative is again a function of x and y. So you can differentiate it again.",
          text: "A partial derivative is again a function of $x$ and $y$. So you can differentiate it again.",
          cue: "tree:one",
        },
        {
          say: "That gives four second derivatives: two with the same letter twice, and two mixed ones.",
          cue: "tree:same,mixed",
        },
        {
          say: "Look at our example. By x and then y, or by y and then x: the result is the same.",
          text: "Look at our example. By $x$ and then $y$, or by $y$ and then $x$: the result is the same.",
          cue: "mixed:3",
        },
        {
          say: "That is no accident. When both mixed derivatives are continuous, the order does not matter. They commute.",
          text: "That is no accident. When both mixed derivatives are continuous, the order does not matter. They **commute**.",
          cue: "tree:mixed,equal",
          formula: "f_{xy} = f_{yx}",
        },
      ],
      stop: {
        question: "$f = x^2y^3$. What is $f_{xy}$ at $(1, 1)$?",
        say: "f is x squared times y cubed. What is the mixed second derivative at the point one, one?",
        choices: ["$2$", "$5$", "$6$", "$3$"],
        answer: 2,
        because:
          "$f_x = 2xy^3$. By $y$: $6xy^2$. At $(1, 1)$ this is 6. The other order, $3x^2y^2$ first, also gives $6xy^2$.",
      },
    },
    {
      id: "nth",
      title: "The n-th derivative",
      lines: [
        {
          say: "Exams also ask for the nth derivative of a function of x. Differentiate three times and look for the pattern.",
          text: "Exams can also ask for the $n$-th derivative of a function of $x$. Differentiate three times and look for the pattern.",
          cue: "pattern:1",
          formula: "",
        },
        {
          say: "For sine, each derivative moves the angle by a quarter turn. So we add n times pi over two.",
          text: "For sine, each derivative moves the angle by a quarter turn. So we add $n\\pi/2$.",
          cue: "pattern:3",
        },
        {
          say: "For a product there is Leibniz's theorem. It has the same numbers in front as the binomial theorem.",
          cue: "leibniz:1",
          formula: "(uv)_n = u_nv + nu_{n-1}v_1 + \\cdots",
        },
        {
          say: "Take as v the factor that dies out. The square of x is zero after three steps, so only three terms remain.",
          text: "Take as $v$ the factor that dies out. $x^2$ is zero after three steps, so only three terms remain.",
          cue: "leibniz:2",
        },
        {
          say: "Then take the common factor out.",
          cue: "leibniz:4",
          formula: "",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Say which letter you hold constant. Then differentiate as usual.",
          cue: "write:1",
          formula: "",
        },
        {
          say: "Read a mixed derivative from the right: here y comes first, then x.",
          text: "Read a mixed derivative from the right: here $y$ comes first, then $x$.",
          cue: "write:2",
        },
        {
          say: "To verify that they commute, work out both, and show that they are equal.",
          cue: "write:3",
        },
        {
          say: "For the nth derivative of a product, write Leibniz's theorem before you use it.",
          text: "For the $n$-th derivative of a product, write Leibniz's theorem before you use it.",
          cue: "write:4",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [a, b] = rand.of([
      [1, 2],
      [2, 1],
      [2, 3],
    ]);
    const k = rand.of([2, 4, 5]);
    const c = rand.of([3, 4, 7]);
    const w = rand.of([2, 3, 4]);
    const n = rand.of([5, 6, 8, 10]);
    const [r, order4] = rand.of([
      [2, 5],
      [3, 4],
      [2, 6],
    ]);
    return [
      number(
        `$f = x^3y + ${k}xy^2$. What is $\\dfrac{\\partial f}{\\partial x}$ at $(${a}, ${b})$?`,
        3 * a * a * b + k * b * b,
        "",
        `$f_x = 3x^2y + ${k}y^2 = ${3 * a * a * b} + ${k * b * b} = ${3 * a * a * b + k * b * b}$. Here $y$ is a constant.`,
      ),
      number(
        `$f = x^2y^3 + ${c}xy$. What is the mixed derivative $f_{xy}$ at $(${a}, ${b})$?`,
        6 * a * b * b + c,
        "",
        `$f_x = 2xy^3 + ${c}y$, and by $y$: $6xy^2 + ${c} = ${6 * a * b * b} + ${c} = ${6 * a * b * b + c}$.`,
      ),
      choice(
        rand,
        `$f = x\\,e^{${w}xy}$. What is $\\dfrac{\\partial f}{\\partial y}$?`,
        [
          `$${w}x^2e^{${w}xy}$`,
          `$(1 + ${w}xy)\\,e^{${w}xy}$`,
          `$${w}x\\,e^{${w}xy}$`,
          `$x^2e^{${w}xy}$`,
        ],
        `$x$ is a number in front. The power gives a factor $${w}x$, so $x\\cdot ${w}x\\,e^{${w}xy}$. The answer with $1 + ${w}xy$ is $f_x$.`,
      ),
      number(
        `$y = e^{${r}x}$. What is its derivative of order ${order4} at $x = 0$?`,
        r ** order4,
        "",
        `$y_n = ${r}^n e^{${r}x}$. At $x = 0$ the power of $e$ is 1, so the answer is $${r}^${order4} = ${r ** order4}$.`,
      ),
      number(
        `$y = x^2e^x$. Use Leibniz's theorem: what is its derivative of order ${n} at $x = 0$?`,
        n * (n - 1),
        "",
        `$y_n = e^x\\left(x^2 + 2nx + n(n-1)\\right)$. At $x = 0$ only the last term is left: $${n}\\cdot ${n - 1} = ${n * (n - 1)}$.`,
      ),
      sort(
        rand,
        "Is the mixed derivative $f_{xy}$ zero everywhere?",
        {
          "$f_{xy} = 0$": ["$x^3 + y^2$", "$\\sin x$", "$x + \\ln y$"],
          "$f_{xy} \\ne 0$": ["$x^2y$", "$e^{xy}$"],
        },
        "A sum of a function of $x$ alone and one of $y$ alone loses everything after the two steps. A product keeps something.",
      ),
      order(
        rand,
        "Find the $n$-th derivative of $x^2\\sin 3x$. What comes first?",
        [
          "Choose $v = x^2$, because it dies out",
          "Write $v_1 = 2x$, $v_2 = 2$, $v_3 = 0$",
          "Write the three terms of Leibniz's theorem",
          "Put $3^n$, $3^{n-1}$ and $3^{n-2}$ with their sines in",
        ],
        "The choice of $v$ decides how many terms there are. Then write the theorem, and put the known $n$-th derivatives of the sine in at the end.",
      ),
    ];
  },
  written: [
    (rand) => {
      const k = rand.of([2, 3, 5]);
      return {
        ask: `$f = ${k}\\tan^{-1}\\dfrac{y}{x}$. Verify that $\\dfrac{\\partial^2f}{\\partial x\\,\\partial y} = \\dfrac{\\partial^2f}{\\partial y\\,\\partial x}$.`,
        guide: [
          [1, `$f_x = -\\dfrac{${k}y}{x^2 + y^2}$`],
          [1, `$f_y = \\dfrac{${k}x}{x^2 + y^2}$`],
          [
            1,
            `$\\dfrac{\\partial}{\\partial y}(f_x) = -${k}\\,\\dfrac{(x^2+y^2) - 2y^2}{(x^2+y^2)^2} = \\dfrac{${k}(y^2 - x^2)}{(x^2+y^2)^2}$`,
          ],
          [
            1,
            `$\\dfrac{\\partial}{\\partial x}(f_y) = ${k}\\,\\dfrac{(x^2+y^2) - 2x^2}{(x^2+y^2)^2} = \\dfrac{${k}(y^2 - x^2)}{(x^2+y^2)^2}$, the same`,
          ],
        ],
      };
    },
    (rand) => {
      const m = rand.of([3, 4, 5]);
      return {
        ask: `$y = \\sin(${m}\\sin^{-1}x)$. Show that $(1 - x^2)y_2 - xy_1 + ${m * m}y = 0$, and use Leibniz's theorem to show that $(1 - x^2)y_{n+2} - (2n+1)xy_{n+1} + (${m * m} - n^2)y_n = 0$.`,
        guide: [
          [
            1,
            `$y_1 = \\dfrac{${m}\\cos(${m}\\sin^{-1}x)}{\\sqrt{1-x^2}}$, so $(1-x^2)y_1^2 = ${m * m}(1 - y^2)$`,
          ],
          [
            2,
            `Differentiate: $2(1-x^2)y_1y_2 - 2xy_1^2 = -${2 * m * m}yy_1$. Divide by $2y_1$ for the first result`,
          ],
          [1, "Leibniz, first term: $(1-x^2)y_{n+2} - 2nxy_{n+1} - n(n-1)y_n$"],
          [1, "Second term: $-(xy_{n+1} + ny_n)$"],
          [
            1,
            `Add with $${m * m}y_n$: $-n(n-1) - n = -n^2$, which gives the second result`,
          ],
        ],
      };
    },
  ],
  past: { test: [], final: [] },
};

export default lesson;
