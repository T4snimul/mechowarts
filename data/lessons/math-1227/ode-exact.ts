import { arrow, dot, placeIn, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { axes, level, sum, times, type Frame } from "./parts-math1227-c";

/** One unit is as long on both axes. */
const map: Frame = { at: [40, 30, 600, 360], x: [-6, 6], y: [-3.6, 3.6] };
const hill = (x: number, y: number) => x * x + x * y + y * y;
const spot = placeIn(map);
/** A place on the long axis of the ovals, up and to the left. */
const upLeft = (t: number) => spot(-t * Math.SQRT1_2, t * Math.SQRT1_2);

const sheet: Frame = { at: [80, 40, 520, 330], x: [-3.2, 2.3], y: [-3, 2.6] };
const solved = (x: number, y: number) => x * x * y + 3 * x + 2 * y * y;

const lesson: Lesson = {
  id: "ode-exact",
  course: "Math 1227",
  title: "Exact equations and integrating factors",
  topics: ["First order differential equations-exact"],
  asked:
    "Eight of the eleven finals from 2014 to 2024, for 3 to 5 marks, and three class tests. The definition is asked often. The proof of the condition came twice. Some equations need an integrating factor first.",
  recap: "write",
  stages: {
    map: {
      label:
        "A map with three oval contour lines, for the heights one, four and nine. A point walks along the line of height nine.",
      draw: [
        axes({ ...map, xName: "x", yName: "y" }),
        level(map, hill, 1, { part: "lines" }),
        level(map, hill, 4, { part: "lines" }),
        level(map, hill, 9, { part: "lines walk", tone: "action" }),
        text(...upLeft(0.95), "1", { part: "lines", small: true }),
        text(...upLeft(2.2), "4", { part: "lines", small: true }),
        text(...upLeft(3.55), "9", {
          part: "lines walk",
          small: true,
          tone: "action",
        }),
        dot(...spot(Math.sqrt(3), Math.sqrt(3)), {
          part: "walk",
          tone: "action",
        }),
        arrow(
          ...spot(Math.sqrt(3), Math.sqrt(3)),
          ...spot(Math.sqrt(3) + 1.1, Math.sqrt(3) - 1.1),
          { part: "walk", tone: "action" },
        ),
        text(480, 120, "u = 9", { part: "walk", tone: "action", at: "start" }),
      ],
    },
    need: {
      steps: [
        "Exact: ${M = \\dfrac{\\partial u}{\\partial x}}$ and ${N = \\dfrac{\\partial u}{\\partial y}}$ for some $u(x, y)$",
        "${\\dfrac{\\partial M}{\\partial y} = \\dfrac{\\partial^2u}{\\partial y\\,\\partial x}}$ and ${\\dfrac{\\partial N}{\\partial x} = \\dfrac{\\partial^2u}{\\partial x\\,\\partial y}}$",
        "The order does not matter, so ${\\dfrac{\\partial M}{\\partial y} = \\dfrac{\\partial N}{\\partial x}}$",
      ],
    },
    enough: {
      steps: [
        "Let ${M_y = N_x}$. Take ${V = \\int M\\,dx}$, with $y$ fixed",
        "${\\dfrac{\\partial}{\\partial x}(N - V_y) = N_x - M_y = 0}$",
        "So ${N - V_y = g(y)}$, without $x$",
        "${u = V + \\int g\\,dy}$ has ${u_x = M}$ and ${u_y = N}$",
      ],
    },
    example: {
      steps: [
        "${M_y = 2x}$ and ${N_x = 2x}$: exact",
        "$y$ fixed: ${\\int(2xy + 3)\\,dx = x^2y + 3x}$",
        "In $N$ only $4y$ has no $x$: ${\\int 4y\\,dy = 2y^2}$",
        "${x^2y + 3x + 2y^2 = c}$",
      ],
    },
    curves: {
      label:
        "Solution curves of the example. The curve for c equal to two goes through the point one on the y axis, and turns back at the right.",
      draw: [
        axes({ ...sheet, xName: "x", yName: "y" }),
        [-6, -1, 9].map((c) => level(sheet, solved, c, { part: "family" })),
        level(sheet, solved, 2, { part: "one", tone: "action" }),
        dot(...placeIn(sheet)(0, 1), { part: "one", tone: "action" }),
        text(
          placeIn(sheet)(0, 1)[0] + 16,
          placeIn(sheet)(0, 1)[1] - 30,
          "(0, 1)",
          {
            part: "one",
            tone: "action",
            at: "start",
          },
        ),
      ],
    },
    factors: {
      head: ["When", "Factor"],
      rows: [
        ["$\\dfrac{M_y - N_x}{N} = f(x)$ only", "$e^{\\int f(x)\\,dx}$"],
        ["$\\dfrac{N_x - M_y}{M} = g(y)$ only", "$e^{\\int g(y)\\,dy}$"],
        ["$M$, $N$ homogeneous, same degree", "$\\dfrac{1}{Mx + Ny}$"],
        ["$y\\,f(xy)\\,dx + x\\,g(xy)\\,dy = 0$", "$\\dfrac{1}{Mx - Ny}$"],
      ],
    },
    fix: {
      steps: [
        "${M_y = 3x + 4y}$, ${N_x = 2x + 2y}$: not exact",
        "${\\dfrac{M_y - N_x}{N} = \\dfrac{x + 2y}{x(x + 2y)} = \\dfrac1x}$",
        "Factor: ${e^{\\int dx/x} = e^{\\ln x} = x}$",
        "${(3x^2y + 2xy^2)\\,dx}$ ${+\\,(x^3 + 2x^2y)\\,dy = 0}$",
        "${x^3y + x^2y^2 = c}$",
      ],
    },
    write: {
      steps: [
        "Name $M$ and $N$, and find $M_y$ and $N_x$",
        'Equal: write "so it is exact"',
        "Not equal: look for an integrating factor, and multiply",
        "$\\int M\\,dx$ with $y$ fixed, plus $\\int$ of the terms of $N$ without $x$",
        "Set it equal to $c$. Use the start value",
      ],
    },
  },
  scenes: [
    {
      id: "map",
      title: "Walk at one height",
      lines: [
        {
          say: "Think of a map of a hill. Each line joins points of the same height, u.",
          text: "Think of a map of a hill. Each line joins points of the same height, $u$.",
          cue: "map:lines",
        },
        {
          say: "Walk along one line. Your height doesn't change, so the total change d u is zero.",
          text: "Walk along one line. Your height doesn't change, so the total change $du$ is zero.",
          cue: "map:walk",
          formula:
            "du = \\dfrac{\\partial u}{\\partial x}dx + \\dfrac{\\partial u}{\\partial y}dy = 0",
        },
        {
          say: "An equation of this form is exact when its left side is the change d u of some function u.",
          text: "An equation of this form is **exact** when its left side is the change $du$ of some function $u$.",
          cue: "map:lines",
          formula: "M\\,dx + N\\,dy = 0",
        },
        {
          say: "Then the solution is simple. It is the family of lines u equals c.",
          text: "Then the solution is simple. It is the family of lines $u = c$.",
          cue: "map:lines",
          formula: "u(x, y) = c",
        },
      ],
    },
    {
      id: "proof",
      title: "The test, and its proof",
      lines: [
        {
          say: "How do you see it without knowing u? If it is exact, M and N are the two slopes of u.",
          text: "How do you see it without knowing $u$? If it is exact, $M$ and $N$ are the two slopes of $u$.",
          cue: "need:1",
          formula: "",
        },
        {
          say: "Differentiate M by y, and N by x. Both give the mixed second derivative, so they are equal.",
          text: "Differentiate $M$ by $y$, and $N$ by $x$. Both give the mixed second derivative, so they are equal.",
          cue: "need:3",
        },
        {
          say: "Is it also enough? Suppose they are equal. Integrate M by x, and call the result V.",
          text: "Is it also enough? Suppose they are equal. Integrate $M$ by $x$, and call the result $V$.",
          cue: "enough:1",
        },
        {
          say: "What is missing in N doesn't depend on x. So a function of y repairs it, and u exists.",
          text: "What is missing in $N$ doesn't depend on $x$. So a function of $y$ repairs it, and $u$ exists.",
          cue: "enough:4",
        },
      ],
      stop: {
        question: "Is $(3x^2 + y^2)\\,dx + 2xy\\,dy = 0$ exact?",
        say: "Look at this equation. Is it exact?",
        choices: [
          "Yes, because $\\dfrac{\\partial M}{\\partial y} = \\dfrac{\\partial N}{\\partial x} = 2y$",
          "No, because $\\dfrac{\\partial M}{\\partial x} = 6x$ and $\\dfrac{\\partial N}{\\partial y} = 2x$",
          "No, because $M$ and $N$ are different",
          "Yes, because every term has degree 2",
        ],
        answer: 0,
        because:
          "Differentiate $M$, which stands at $dx$, by $y$. Differentiate $N$ by $x$. The same degree only makes it homogeneous.",
      },
    },
    {
      id: "example",
      title: "One example",
      lines: [
        {
          say: "Test it first. Both derivatives are two x, so it is exact.",
          text: "Test it first. Both derivatives are $2x$, so it is exact.",
          cue: "example:1",
          formula: "(2xy + 3)\\,dx + (x^2 + 4y)\\,dy = 0",
        },
        {
          say: "Integrate M by x, and treat y as a constant.",
          text: "Integrate $M$ by $x$, and treat $y$ as a constant.",
          cue: "example:2",
        },
        {
          say: "From N take only the terms without x, and integrate them by y. The term x squared is already in.",
          text: "From $N$ take only the terms without $x$, and integrate them by $y$. The term $x^2$ is already in.",
          cue: "example:3",
        },
        {
          say: "The sum is constant. If y is one at x zero, then c is two.",
          text: "The sum is constant. If $y(0) = 1$, then $c = 2$.",
          cue: "curves:one",
          formula: "x^2y + 3x + 2y^2 = 2",
        },
      ],
    },
    {
      id: "factor",
      title: "Make it exact",
      lines: [
        {
          say: "Often the test fails. Then one factor may repair the equation: an integrating factor.",
          text: "Often the test fails. Then one factor may repair the equation: an **integrating factor**.",
          cue: "fix:1",
          formula:
            "\\begin{gathered}(3xy + 2y^2)\\,dx\\\\+\\,(x^2 + 2xy)\\,dy = 0\\end{gathered}",
        },
        {
          say: "Subtract the two derivatives, and divide by N. Here only x is left.",
          text: "Subtract the two derivatives, and divide by $N$. Here only $x$ is left.",
          cue: "fix:2",
        },
        {
          say: "Then the factor is e to the integral of that. Here it is simply x.",
          text: "Then the factor is $e$ to the integral of that. Here it is simply $x$.",
          cue: "fix:3",
        },
        {
          say: "Multiply every term. Now it is exact, and you solve it as before.",
          cue: "fix:5",
        },
        {
          say: "If y is left when you divide by M, turn the difference round. Two more forms are worth knowing.",
          text: "If only $y$ is left when you divide by $M$, turn the difference round. Two more forms are worth knowing.",
          cue: "factors",
          formula: "",
        },
      ],
      stop: {
        question:
          "$\\dfrac{M_y - N_x}{N} = \\dfrac2x$. What is the integrating factor?",
        say: "The difference of the derivatives, over N, is two over x. What is the integrating factor?",
        choices: ["$x^2$", "$2\\ln x$", "$e^{2/x}$", "$\\dfrac{1}{x^2}$"],
        answer: 0,
        because:
          "$\\int\\dfrac2x\\,dx = 2\\ln x$, and $e^{2\\ln x} = x^2$. The factor is $e$ to the integral, not the integral itself.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Find both derivatives and compare them. Write down that it is exact.",
          cue: "write:2",
        },
        {
          say: "If it isn't, find a factor and multiply.",
          cue: "write:3",
        },
        {
          say: "Integrate M by x, add the terms of N without x, and set it equal to c.",
          text: "Integrate $M$ by $x$, add the terms of $N$ without $x$, and set it equal to $c$.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const n = rand.of([3, 6, 9]);
    const [p, q] = rand.of([
      [3, 2],
      [5, 4],
      [2, 3],
    ]);
    const [k, a, b] = rand.of([
      [4, 1, 2],
      [3, 2, 1],
      [5, 1, 3],
    ]);
    const c = a * b * b + a * a + k * b;
    const m = rand.of([3, 4, 5]);
    return [
      sort(
        rand,
        "Test each equation. Is it exact?",
        {
          Exact: [
            "$2xy\\,dx + (x^2 + 1)\\,dy = 0$",
            "$\\cos y\\,dx - x\\sin y\\,dy = 0$",
            "$(e^x + y)\\,dx + x\\,dy = 0$",
          ],
          "Not exact": [
            "$2y\\,dx + x\\,dy = 0$",
            "$xy\\,dx + (x^2 + y^2)\\,dy = 0$",
          ],
        },
        "Compare $\\dfrac{\\partial M}{\\partial y}$ with $\\dfrac{\\partial N}{\\partial x}$. For the last one they are $x$ and $2x$.",
      ),
      number(
        `For which $A$ is $(Axy^3 + 2)\\,dx + (${n}x^2y^2 + y)\\,dy = 0$ exact?`,
        (2 * n) / 3,
        "",
        `$\\dfrac{\\partial M}{\\partial y} = 3Axy^2$ and $\\dfrac{\\partial N}{\\partial x} = ${2 * n}xy^2$. So $3A = ${2 * n}$.`,
      ),
      choice(
        rand,
        `Solve $(2xy + ${p})\\,dx + (x^2 + ${2 * q}y)\\,dy = 0$.`,
        [
          `$x^2y + ${p}x + ${q}y^2 = c$`,
          `$2x^2y + ${p}x + ${q}y^2 = c$`,
          `$x^2y + ${p}x = c$`,
          `$x^2y + ${p}x + ${2 * q}y = c$`,
        ],
        `$\\int M\\,dx = x^2y + ${p}x$. From $N$ comes only $\\int ${2 * q}y\\,dy = ${q}y^2$. The term $x^2$ of $N$ is already in $x^2y$, so it is not added again.`,
      ),
      number(
        `$(y^2 + 2x)\\,dx + (2xy + ${k})\\,dy = 0$ has the solution $xy^2 + x^2 + ${k}y = c$. How big is $c$ when $y(${a}) = ${b}$?`,
        c,
        "",
        `Put the point in: $${a}\\cdot ${b * b} + ${a * a} + ${k}\\cdot ${b} = ${c}$.`,
      ),
      choice(
        rand,
        `Which factor makes $${m}y\\,dx + x\\,dy = 0$ exact?`,
        [
          `$x^${m - 1}$`,
          `$x^${m}$`,
          `$\\dfrac{1}{x^${m - 1}}$`,
          `$e^{${m - 1}x}$`,
        ],
        `$\\dfrac{M_y - N_x}{N} = \\dfrac{${m} - 1}{x}$, and $e^{${m - 1}\\ln x} = x^${m - 1}$. The equation becomes $d(x^${m}y) = 0$.`,
      ),
      order(
        rand,
        "You get an equation $M\\,dx + N\\,dy = 0$ that turns out not to be exact. What comes first?",
        [
          "Find $M_y$ and $N_x$, and see that they differ",
          "Divide their difference by $N$, and see that only $x$ is left",
          "Find the integrating factor $e^{\\int f(x)\\,dx}$",
          "Multiply the equation by it",
          "Integrate the new $M$ by $x$, and add the terms of the new $N$ without $x$",
        ],
        "The solution comes from the new $M$ and $N$, after the multiplication.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [p, q] = rand.of([
        [3, 2],
        [2, 3],
        [4, 1],
      ]);
      const start = rand.of([1, 2]);
      return {
        ask: `What is an exact differential equation? Show that $\\dfrac{\\partial M}{\\partial y} = \\dfrac{\\partial N}{\\partial x}$ is necessary and sufficient for $M\\,dx + N\\,dy = 0$ to be exact. Then solve $(y^2 + ${2 * p}x)\\,dx + (2xy + ${3 * q}y^2)\\,dy = 0$ with $y(0) = ${start}$.`,
        guide: [
          [
            1,
            "Exact: there is a function $u(x, y)$ with $du = M\\,dx + N\\,dy$",
          ],
          [1, "Necessary: $M = u_x$ and $N = u_y$, so $M_y = u_{xy} = N_x$"],
          [
            2,
            "Sufficient: with $V = \\int M\\,dx$ the rest $N - V_y$ has no $x$, because its derivative by $x$ is $N_x - M_y = 0$. Call it $g(y)$. Then $u = V + \\int g\\,dy$ has $u_x = M$ and $u_y = N$",
          ],
          [1, "$M_y = 2y = N_x$, so the equation is exact"],
          [
            1,
            `$xy^2 + ${times(p)}x^2 + ${times(q)}y^3 = c$, and $y(0) = ${start}$ gives $c = ${q * start ** 3}$`,
          ],
        ],
      };
    },
    (rand) => {
      const [p, q] = rand.of([
        [1, 3],
        [2, 1],
        [1, 2],
        [2, 3],
      ]);
      return {
        ask: `Find an integrating factor of $(${sum([3 * p, "xy"], [2 * q, "y^2"])})\\,dx + (${sum([p, "x^2"], [2 * q, "xy"])})\\,dy = 0$, and solve it.`,
        guide: [
          [
            1,
            `$M_y = ${sum([3 * p, "x"], [4 * q, "y"])}$ and $N_x = ${sum([2 * p, "x"], [2 * q, "y"])}$, so it is not exact`,
          ],
          [
            1,
            `$\\dfrac{M_y - N_x}{N} = \\dfrac{${sum([p, "x"], [2 * q, "y"])}}{x(${sum([p, "x"], [2 * q, "y"])})} = \\dfrac1x$, and the factor is $e^{\\ln x} = x$`,
          ],
          [
            1,
            `$(${sum([3 * p, "x^2y"], [2 * q, "xy^2"])})\\,dx + (${sum([p, "x^3"], [2 * q, "x^2y"])})\\,dy = 0$ is exact`,
          ],
          [1, `$${sum([p, "x^3y"], [q, "x^2y^2"])} = c$`],
        ],
      };
    },
  ],
  past: {
    test: [
      "0b868270-de06-48b9-aac4-eabfc94d2590",
      "1449c7cd-e403-424a-83b0-fd352883c90d",
      "d1c97b9d-a3ab-46bc-89f5-1fb3afdc85ae",
    ],
    final: [
      "d23659c0-5aae-41da-ab48-ec22611a1679",
      "5d82495f-8e0c-490f-afa3-fdca65ac25dc",
      "c99aac27-2303-4e46-9c10-78bf5d183bc9",
      "3bbe96cf-8c9e-4df1-b7c1-d0c0b4e36b95",
      "e139b3c8-7930-4b5a-83d0-77fe8689a81a",
      "92369601-ddf0-4938-8397-aee11317134f",
    ],
  },
};
export default lesson;
