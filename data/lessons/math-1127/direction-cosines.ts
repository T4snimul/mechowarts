import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  arc3,
  axes3,
  box3,
  join3,
  label3,
  mark3,
  type Point3,
  type Space,
} from "./parts-math1127-b";
import { tidy } from "./parts-math-a";

const space: Space = { at: [250, 276], unit: 76 };
const O: Point3 = [0, 0, 0];
const P: Point3 = [2.4, 2.1, 3.3];

const cube: Space = { at: [265, 238], unit: 210 };
const middle: Point3 = [0.5, 0.5, 0.5];

const degrees = (value: number) => (Math.acos(value) * 180) / Math.PI;
const dot = (a: readonly number[], b: readonly number[]) =>
  a.reduce((sum, one, i) => sum + one * b[i], 0);

const lesson: Lesson = {
  id: "direction-cosines",
  course: "Math 1127",
  title: "Direction cosines and the angle between lines",
  topics: ["Direction cosines"],
  asked:
    "The bank has no Math 1127 question yet. This is standard first-year depth: prove that the squares add up to one, or find the angle between two lines from their direction cosines, for 4 to 6 marks.",
  recap: "write",
  stages: {
    angles: {
      label:
        "The line O P in space. Alpha is its angle with the x axis, beta with the y axis, and gamma with the z axis.",
      draw: [
        axes3(space, [2.95, 4.6, 3.4]),
        join3(space, [O, P], { part: "line alpha beta gamma", tone: "action" }),
        mark3(space, P, { part: "line alpha beta gamma", tone: "action" }),
        label3(space, P, "P(x, y, z)", 22, -4, {
          part: "line alpha beta gamma",
          at: "start",
        }),
        arc3(space, [1, 0, 0], P, 1.4, { part: "alpha" }),
        arc3(space, [0, 1, 0], P, 1.6, { part: "beta" }),
        arc3(space, [0, 0, 1], P, 2, { part: "gamma" }),
        label3(space, O, "α", -50, -10, { part: "alpha" }),
        label3(space, O, "β", 106, -46, { part: "beta" }),
        label3(space, O, "γ", 22, -152, { part: "gamma" }),
        join3(space, [P, [P[0], 0, 0]], {
          part: "drop",
          dashed: true,
          only: true,
        }),
      ],
    },
    sum: {
      steps: [
        "${OP = r = \\sqrt{x^2+y^2+z^2}}$",
        "${l = \\cos\\alpha = \\dfrac{x}{r}}$, ${m = \\dfrac{y}{r}}$, ${n = \\dfrac{z}{r}}$",
        "$l^2+m^2+n^2 = \\dfrac{x^2+y^2+z^2}{r^2} = 1$",
      ],
    },
    ratios: {
      steps: [
        "$A(1,2,1)$ to $B(2,4,3)$: ratios ${1, 2, 2}$",
        "Length: ${\\sqrt{1+4+4} = 3}$",
        "Cosines: ${l = \\dfrac13}$, ${m = \\dfrac23}$, ${n = \\dfrac23}$",
        "Angles: ${70.5°}$, ${48.2°}$, ${48.2°}$",
      ],
    },
    cube: {
      label:
        "A cube with two of its diagonals. They cross in the middle of the cube at an angle of about seventy degrees.",
      draw: [
        box3(cube, [1, 1, 1], { part: "cube", tone: "soft" }),
        join3(cube, [O, [1, 1, 1]], { part: "one", tone: "action" }),
        join3(
          cube,
          [
            [0, 1, 0],
            [1, 0, 1],
          ],
          { part: "two", tone: "action" },
        ),
        mark3(cube, middle, { part: "one two cube" }),
      ],
    },
    cubeSteps: {
      steps: [
        "First diagonal: ratios ${1, 1, 1}$",
        "Second, from $(0,1,0)$ to $(1,0,1)$: ${1, -1, 1}$",
        "Both have the length ${\\sqrt3}$",
        "${\\cos\\theta = \\dfrac{1-1+1}{\\sqrt3\\cdot\\sqrt3} = \\dfrac13}$",
        "${\\theta = 70.5°}$",
      ],
    },
    test: {
      head: ["Two lines are", "when"],
      rows: [
        ["perpendicular", "$a_1a_2+b_1b_2$ ${+\\,c_1c_2 = 0}$"],
        [
          "parallel",
          "${\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} = \\dfrac{c_1}{c_2}}$",
        ],
      ],
    },
    pair: {
      steps: [
        "${l+m+n = 0}$ and ${6lm+6mn-nl = 0}$",
        "Put ${n = -(l+m)}$ in: ${l^2+lm-6m^2 = 0}$",
        "${(l-2m)(l+3m) = 0}$: two lines",
        "${l = 2m}$: ratios ${2, 1, -3}$. ${l = -3m}$: ${-3, 1, 2}$",
        "${\\cos\\theta = \\dfrac{|-6+1-6|}{\\sqrt{14}\\sqrt{14}} = \\dfrac{11}{14}}$, ${\\theta = 38.2°}$",
      ],
    },
    write: {
      steps: [
        "${l = \\cos\\alpha}$, ${m = \\cos\\beta}$, ${n = \\cos\\gamma}$, and ${l^2+m^2+n^2 = 1}$",
        "Ratios ${a, b, c}$: divide each by ${\\sqrt{a^2+b^2+c^2}}$",
        "$\\cos\\theta = l_1l_2+m_1m_2+n_1n_2$",
        "With ratios: $\\cos\\theta = \\dfrac{a_1a_2+b_1b_2+c_1c_2}{\\sqrt{\\sum a_1^2}\\,\\sqrt{\\sum a_2^2}}$",
      ],
    },
  },
  scenes: [
    {
      id: "angles",
      title: "Three angles",
      lines: [
        {
          say: "In a plane, one angle tells the direction of a line. In space we take its angles with all three axes.",
          cue: "angles:line",
        },
        {
          say: "Alpha with the x axis, beta with the y axis, gamma with the z axis.",
          text: "$\\alpha$ with the $x$ axis, $\\beta$ with the $y$ axis, $\\gamma$ with the $z$ axis.",
          cue: "angles:alpha,beta,gamma",
        },
        {
          say: "Their cosines are the direction cosines. We call them l, m and n.",
          text: "Their cosines are the **direction cosines**. We call them $l$, $m$ and $n$.",
          cue: "angles:alpha,beta,gamma",
          formula: "l = \\cos\\alpha,\\; m = \\cos\\beta,\\; n = \\cos\\gamma",
        },
        {
          say: "Drop a perpendicular from P to the x axis. In this right triangle, cosine alpha is x over r.",
          text: "Drop a perpendicular from $P$ to the $x$ axis. In this right triangle, $\\cos\\alpha = x/r$.",
          cue: "angles:alpha,drop",
          formula: "l = \\cos\\alpha = \\dfrac{x}{r}",
        },
        {
          say: "Square all three and add. The squares always make one. So the three angles are not free.",
          text: "Square all three and add. The squares always make 1. So the three angles are not free.",
          cue: "sum:3",
          formula: "l^2 + m^2 + n^2 = 1",
        },
      ],
      stop: {
        question:
          "A line makes $60°$ with the $x$ axis and $60°$ with the $y$ axis. What is $n^2$?",
        say: "A line makes sixty degrees with the x axis, and sixty degrees with the y axis. What is n squared?",
        choices: ["$\\dfrac14$", "$\\dfrac12$", "$\\dfrac34$", "$0$"],
        answer: 1,
        because:
          "$l^2 = m^2 = \\frac14$, so $n^2 = 1 - \\frac14 - \\frac14 = \\frac12$. Then $\\gamma$ is $45°$, or $135°$.",
      },
    },
    {
      id: "ratios",
      title: "Direction ratios",
      lines: [
        {
          say: "For the line through two points, take the differences. They are direction ratios: right in proportion, but not yet cosines.",
          text: "For the line through two points, take the differences. They are **direction ratios**: right in proportion, but not yet cosines.",
          cue: "ratios:1",
          formula: "",
        },
        {
          say: "Divide each by the length. Now the squares add up to one.",
          text: "Divide each by the length. Now the squares add up to 1.",
          cue: "ratios:4",
          formula: "l = \\dfrac{a}{\\sqrt{a^2+b^2+c^2}}",
        },
      ],
    },
    {
      id: "between",
      title: "The angle between two lines",
      lines: [
        {
          say: "Two diagonals of a cube cross in its middle. Do they meet at a right angle? It is easy to guess wrong.",
          cue: "cube:one,two,cube",
          formula: "",
        },
        {
          say: "Multiply the matching cosines of the two lines, and add. That is the cosine of the angle.",
          cue: "cube:one,two",
          formula: "\\cos\\theta = l_1l_2 + m_1m_2 + n_1n_2",
        },
        {
          say: "For the cube this gives one third. So the angle is about seventy degrees, and not ninety.",
          text: "For the cube this gives $\\frac13$. So the angle is $70.5°$, and not $90°$.",
          cue: "cubeSteps:5",
          formula: "",
        },
        {
          say: "If the sum is zero, the lines are perpendicular. If the ratios are equal, they are parallel.",
          cue: "test:2",
        },
      ],
      stop: {
        question:
          "Two lines have the direction ratios $1, 2, 3$ and $3, 0, -1$. How do they lie?",
        say: "Look at the direction ratios of these two lines. How do they lie?",
        choices: [
          "Parallel",
          "At $60°$",
          "Perpendicular",
          "It can't be known without the lengths",
        ],
        answer: 2,
        because:
          "$1\\cdot 3 + 2\\cdot 0 + 3\\cdot(-1) = 0$. A zero stays zero, whatever you divide by.",
      },
    },
    {
      id: "pair",
      title: "Lines hidden in equations",
      lines: [
        {
          say: "Sometimes the cosines are given by two equations. Take n from the first, and put it into the second.",
          text: "Sometimes the cosines are given by two equations. Take $n$ from the first, and put it into the second.",
          cue: "pair:2",
          formula: "",
        },
        {
          say: "You get a quadratic in l and m. Its two factors are two lines.",
          text: "You get a quadratic in $l$ and $m$. Its two factors are two lines.",
          cue: "pair:4",
        },
        {
          say: "Then find the angle as before.",
          cue: "pair:5",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define l, m, n as cosines, and remember that their squares make one.",
          text: "Define $l, m, n$ as cosines, and remember that their squares make 1.",
          cue: "write:1",
          formula: "",
        },
        {
          say: "Ratios must be divided by their length. Write this step, it is easy to forget.",
          cue: "write:2",
        },
        {
          say: "For the angle, multiply in pairs and add. For the acute angle, take the size of the result.",
          cue: "write:4",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [alpha, beta, gamma] = rand.of([
      [60, 45, 60],
      [45, 90, 45],
      [60, 60, 45],
      [90, 30, 60],
    ]);
    const [a, b, c, long] = rand.of([
      [2, 3, 6, 7],
      [1, 4, 8, 9],
      [2, 6, 9, 11],
    ]);
    const [u, v] = rand.of([
      [
        [1, 0, 1],
        [0, 1, 1],
      ],
      [
        [1, 2, 2],
        [2, 2, 1],
      ],
      [
        [2, 1, 2],
        [1, 2, 2],
      ],
      [
        [1, 1, 0],
        [1, 1, 2],
      ],
    ] as const);
    const cos = dot(u, v) / Math.sqrt(dot(u, u) * dot(v, v));
    const [p, q, s, t] = rand.of([
      [2, 1, 3, 4],
      [1, 3, 2, 2],
      [4, 1, 1, 2],
    ]);
    // p * s + q * t + 2k = 0
    const k = -(p * s + q * t) / 2;
    return [
      number(
        `A line makes $${alpha}°$ with the $x$ axis and $${beta}°$ with the $y$ axis. Which angle of at most $90°$ can it make with the $z$ axis?`,
        gamma,
        "°",
        `$\\cos^2\\gamma = 1 - \\cos^2${alpha}° - \\cos^2${beta}° = ${tidy(Math.cos((gamma * Math.PI) / 180) ** 2)}$, so $\\gamma = ${gamma}°$.`,
      ),
      number(
        `A line has the direction ratios $${a}, ${b}, ${c}$. What is its direction cosine $n$, taken positive? Three decimals.`,
        c / long,
        "",
        `The length is $\\sqrt{${a * a} + ${b * b} + ${c * c}} = ${long}$, so $n = ${c}/${long} = ${tidy(c / long, 3)}$.`,
      ),
      number(
        `What is the acute angle between two lines with the direction ratios $${u.join(", ")}$ and $${v.join(", ")}$? One decimal.`,
        degrees(cos),
        "°",
        `$\\cos\\theta = \\dfrac{${dot(u, v)}}{\\sqrt{${dot(u, u)}}\\sqrt{${dot(v, v)}}} = ${tidy(cos, 3)}$, so $\\theta = ${tidy(degrees(cos), 1)}°$.`,
      ),
      number(
        `Two lines with the direction ratios $${p}, ${q}, 2$ and $${s}, ${t}, k$ are perpendicular. What is $k$?`,
        k,
        "",
        `$${p}\\cdot ${s} + ${q}\\cdot ${t} + 2k = 0$, so $k = ${tidy(k)}$.`,
      ),
      choice(
        rand,
        "Which three numbers can be the direction cosines of a line?",
        [
          "$\\dfrac13, \\dfrac23, \\dfrac23$",
          "$\\dfrac13, \\dfrac13, \\dfrac13$",
          "$\\dfrac12, \\dfrac12, \\dfrac12$",
          "$1, 1, 0$",
        ],
        "Their squares must add up to 1: $\\frac19 + \\frac49 + \\frac49 = 1$. The others give $\\frac13$, $\\frac34$ and 2.",
      ),
      sort(
        rand,
        "How does each line lie to a line with the direction ratios $1, 2, -1$?",
        {
          Parallel: ["$2, 4, -2$", "$-3, -6, 3$"],
          Perpendicular: ["$1, 0, 1$", "$2, -1, 0$"],
          Neither: ["$1, 1, 1$"],
        },
        "Parallel: the same ratios, also with all signs changed. Perpendicular: the products add up to zero. For $1, 1, 1$ they add up to 2.",
      ),
      order(
        rand,
        "The cosines of two lines are given by a linear and a quadratic equation. Find the angle. What comes first?",
        [
          "Take $n$ from the linear equation",
          "Put it into the quadratic equation",
          "Factorise in $l$ and $m$",
          "Find $l:m:n$ for each factor",
          "Use the formula for $\\cos\\theta$",
        ],
        "With $n$ gone, only the ratio $l:m$ is unknown, and it has two values. Each one gives a line.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [a, b, long] = rand.of([
        [[1, 0, 2], [3, 3, 8], 7],
        [[2, 1, 1], [3, 5, 9], 9],
        [[0, 1, 3], [2, 4, 9], 7],
      ] as const);
      const d = b.map((one, i) => one - a[i]);
      return {
        ask: `Prove that $l^2 + m^2 + n^2 = 1$ for the direction cosines of a line. Then find them for the line from $(${a.join(", ")})$ to $(${b.join(", ")})$.`,
        guide: [
          [
            1,
            "Take $OP = r$ through the origin, parallel to the line, with $P(x, y, z)$",
          ],
          [
            1,
            "Perpendiculars from $P$ to the axes give $l = \\dfrac xr$, $m = \\dfrac yr$, $n = \\dfrac zr$",
          ],
          [
            1,
            "$l^2+m^2+n^2 = \\dfrac{x^2+y^2+z^2}{r^2} = 1$, because $r^2 = x^2+y^2+z^2$",
          ],
          [
            1,
            `Direction ratios: $${d.join(", ")}$, with the length $\\sqrt{${dot(d, d)}} = ${long}$`,
          ],
          [
            1,
            `$l = \\dfrac{${d[0]}}{${long}}$, $m = \\dfrac{${d[1]}}{${long}}$, $n = \\dfrac{${d[2]}}{${long}}$`,
          ],
        ],
      };
    },
    (rand) => {
      const k = rand.of([3, 4]);
      const p = k * (k + 1);
      const top = 2 * p - 1;
      const below = k * k + 1 + (k + 1) ** 2;
      return {
        ask: `The direction cosines of two lines satisfy $l + m + n = 0$ and $${p}lm + ${p}mn - nl = 0$. Find the acute angle between the lines.`,
        guide: [
          [1, `Put $n = -(l + m)$ into the second: $l^2 + lm - ${p}m^2 = 0$`],
          [1, `$(l - ${k}m)(l + ${k + 1}m) = 0$`],
          [
            2,
            `$l = ${k}m$ gives the ratios $${k}, 1, -${k + 1}$, and $l = -${k + 1}m$ gives $-${k + 1}, 1, ${k}$`,
          ],
          [
            1,
            `$\\cos\\theta = \\dfrac{|-${p} + 1 - ${p}|}{${below}} = \\dfrac{${top}}{${below}}$`,
          ],
          [1, `$\\theta = ${tidy(degrees(top / below), 1)}°$`],
        ],
      };
    },
  ],
  past: { test: [], final: [] },
};

export default lesson;
