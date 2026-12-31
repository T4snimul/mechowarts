import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  arrow3,
  axes3,
  join3,
  label3,
  mark3,
  type Point3,
  type Space,
} from "./parts-math1127-b";
import { tidy } from "./parts-math-a";

const space: Space = { at: [300, 215], unit: 40 };
const O: Point3 = [0, 0, 0];
// The plane x + 2y + 2z = 9 and the foot of the perpendicular from O.
const corners: Point3[] = [
  [9, 0, 0],
  [0, 4.5, 0],
  [0, 0, 4.5],
  [9, 0, 0],
];
const N: Point3 = [1, 2, 2];
const Q: Point3 = [2, 5, 2];
const H: Point3 = [1, 3, 1];

const dot = (a: readonly number[], b: readonly number[]) =>
  a.reduce((sum, one, i) => sum + one * b[i], 0);

const lesson: Lesson = {
  id: "planes-lines",
  course: "Math 1127",
  title: "Equations of planes and lines",
  topics: ["Equations of planes and lines."],
  asked:
    "The bank has no Math 1127 question yet. This is standard first-year depth: a plane through given points, the point where a line meets a plane, or the shortest distance between two lines, for 5 to 7 marks.",
  recap: "write",
  stages: {
    plane: {
      label:
        "A plane that cuts the x axis at nine, and the y axis and the z axis at four and a half. An arrow from the origin meets it at a right angle, at the point N.",
      draw: [
        axes3(space, [9.9, 6.6, 5.2]),
        join3(space, corners, { part: "plane" }),
        arrow3(space, O, N, { part: "normal", tone: "action" }),
        mark3(space, N, { part: "normal", tone: "action" }),
        label3(space, N, "N", 18, -20, { part: "normal", tone: "action" }),
        label3(space, [9, 0, 0], "9", 30, 16, { part: "cuts" }),
        label3(space, [0, 4.5, 0], "4.5", 16, 26, { part: "cuts" }),
        label3(space, [0, 0, 4.5], "4.5", -34, 0, { part: "cuts" }),
      ],
    },
    forms: {
      head: ["You know", "Equation of the plane"],
      rows: [
        ["the normal ${a,b,c}$", "${ax+by+cz+d = 0}$"],
        ["also a point", "${a(x-x_1)+b(y-y_1)}$ ${+\\,c(z-z_1) = 0}$"],
        ["the three cuts", "$\\dfrac xa+\\dfrac yb+\\dfrac zc = 1$"],
        ["distance $p$ from $O$", "${lx+my+nz = p}$"],
      ],
    },
    three: {
      steps: [
        "$A(1,1,1)$, $B(2,3,1)$, $C(1,2,3)$",
        "Through $A$: ${a(x-1)+b(y-1)}$ ${+\\,c(z-1) = 0}$",
        "Put $B$ in: ${a+2b = 0}$. Put $C$ in: ${b+2c = 0}$",
        "Take ${c = 1}$: ${b = -2}$, ${a = 4}$",
        "${4x-2y+z = 3}$. All three points fit",
      ],
    },
    line: {
      label:
        "The same plane, and a line that comes from the point Q outside and goes through it at the point H.",
      draw: [
        axes3(space, [9.9, 6.6, 5.2]),
        join3(space, corners, { part: "plane" }),
        join3(space, [[2.7, 6.4, 2.7], H], { part: "line", tone: "action" }),
        join3(space, [H, [0.1, 1.2, 0.1]], {
          part: "line",
          tone: "action",
          dashed: true,
        }),
        mark3(space, Q, { part: "line", tone: "action" }),
        mark3(space, H, { part: "hit", tone: "action" }),
        label3(space, Q, "Q(2, 5, 2)", -30, -42, { part: "line", at: "start" }),
        label3(space, H, "H", 4, -26, { part: "hit", tone: "action" }),
      ],
    },
    hit: {
      steps: [
        "Line: ${\\dfrac{x-2}{1} = \\dfrac{y-5}{2} = \\dfrac{z-2}{1} = r}$",
        "Any point on it: ${(2+r,\\ 5+2r,\\ 2+r)}$",
        "In the plane: ${(2+r)+2(5+2r)+2(2+r) = 9}$",
        "${16+7r = 9}$, so ${r = -1}$",
        "The point is $H(1,3,1)$",
      ],
    },
    away: {
      head: ["Distance", "Formula"],
      rows: [
        [
          "Point to plane",
          "$\\dfrac{|ax_1+by_1+cz_1+d|}{\\sqrt{a^2+b^2+c^2}}$",
        ],
        [
          "Between two skew lines",
          "the way between them, projected on the common perpendicular",
        ],
      ],
    },
    skew: {
      steps: [
        "Lines through ${(0,0,0)}$ and ${(3,1,2)}$, with ratios ${1,2,0}$ and ${0,2,1}$",
        "Common perpendicular $a,b,c$: ${a+2b = 0}$ and ${2b+c = 0}$",
        "Take ${b = -1}$: ${a = 2}$, ${c = 2}$. Length 3",
        "${\\dfrac{|2\\cdot 3-1\\cdot 1+2\\cdot 2|}{3} = \\dfrac93 = 3}$",
      ],
    },
    write: {
      steps: [
        "Normal ${a,b,c}$: ${ax+by+cz+d = 0}$",
        "With a point: ${a(x-x_1) + \\cdots = 0}$",
        "Line: ${\\dfrac{x-x_1}{l} = \\dfrac{y-y_1}{m} = \\dfrac{z-z_1}{n} = r}$",
        "Line meets plane: put ${(x_1+lr,\\, y_1+mr,\\, z_1+nr)}$ into the plane",
        "Point to plane: put it in, divide by the length of the normal",
      ],
    },
  },
  scenes: [
    {
      id: "plane",
      title: "A plane and its normal",
      lines: [
        {
          say: "How do you say which way a plane is turned? With the line that stands straight on it, its normal.",
          text: "How do you say which way a plane is turned? With the line that stands straight on it: its **normal**.",
          cue: "plane:plane,normal",
        },
        {
          say: "The numbers in front of x, y and z are the direction ratios of this normal.",
          text: "The numbers in front of $x$, $y$ and $z$ are the direction ratios of this normal.",
          cue: "plane:normal",
          formula: "x + 2y + 2z = 9",
        },
        {
          say: "To draw the plane, find where it cuts the axes. Put two letters to zero each time.",
          cue: "plane:plane,cuts",
          formula: "\\dfrac{x}{9} + \\dfrac{y}{4.5} + \\dfrac{z}{4.5} = 1",
        },
        {
          say: "Divide by the length of the normal, and the right side is the distance from the origin. Here it is three too.",
          text: "Divide by the length of the normal, 3, and the right side is the distance from the origin. Here it is 3 too.",
          cue: "plane:normal,plane",
          formula: "\\dfrac13x + \\dfrac23y + \\dfrac23z = 3",
        },
        {
          say: "So there are several forms. Choose the one that fits what you know.",
          cue: "forms:4",
          formula: "",
        },
      ],
      stop: {
        question: "Which plane is parallel to $x - 2y + 3z = 4$?",
        say: "Look at this plane. Which of the four is parallel to it?",
        choices: [
          "$x + 2y + 3z = 4$",
          "$2x - 4y + 6z = 5$",
          "$3x - 2y + z = 4$",
          "$x - 2y + 4z = 3$",
        ],
        answer: 1,
        because:
          "Parallel planes have the same normal. $2, -4, 6$ is twice $1, -2, 3$. The number on the right side only moves the plane.",
      },
    },
    {
      id: "three",
      title: "A plane through three points",
      lines: [
        {
          say: "Three points fix a plane. Start with the form through the first point. Then only a, b and c are missing.",
          text: "Three points fix a plane. Start with the form through the first point. Then only $a$, $b$ and $c$ are missing.",
          cue: "three:2",
          formula: "",
        },
        {
          say: "Put the other two points in. Only the proportion matters, so you may choose one of the numbers.",
          cue: "three:4",
        },
        {
          say: "At the end, test all three points in your equation.",
          text: "At the end, test all three points in your equation.",
          cue: "three:5",
        },
      ],
    },
    {
      id: "line",
      title: "A line meets the plane",
      lines: [
        {
          say: "A line needs a point and a direction. This is its symmetric form.",
          text: "A line needs a point and a direction. This is its **symmetric form**.",
          cue: "line:line",
          formula: "\\dfrac{x-x_1}{l} = \\dfrac{y-y_1}{m} = \\dfrac{z-z_1}{n}",
        },
        {
          say: "Call the common value r. Each r is one point of the line.",
          text: "Call the common value $r$. Each $r$ is one point of the line.",
          cue: "hit:2",
          formula: "",
        },
        {
          say: "Where does it go through the plane? Put the point into the equation of the plane, and solve for r.",
          text: "Where does it go through the plane? Put the point into the equation of the plane, and solve for $r$.",
          cue: "hit:4",
        },
        {
          say: "Put r back, and there is the point.",
          text: "Put $r$ back, and there is the point $H$.",
          cue: "line:line,hit,plane",
          formula: "H(1, 3, 1)",
        },
      ],
      stop: {
        question:
          "A line has the direction ratios $l, m, n$, and a plane has the normal $a, b, c$. When is the line parallel to the plane?",
        say: "A line has the direction ratios l, m, n, and a plane has the normal a, b, c. When is the line parallel to the plane?",
        choices: [
          "When $\\dfrac la = \\dfrac mb = \\dfrac nc$",
          "When $l + m + n = 0$",
          "When $l = a$, $m = b$, $n = c$",
          "When $al + bm + cn = 0$",
        ],
        answer: 3,
        because:
          "A line along the plane is perpendicular to the normal, so the products add up to zero. Equal ratios mean that the line stands straight on the plane.",
      },
    },
    {
      id: "away",
      title: "Distances",
      lines: [
        {
          say: "For the distance of a point from a plane, put the point into the equation, and divide by the length of the normal. Here for Q.",
          text: "For the distance of a point from a plane, put the point into the equation, and divide by the length of the normal. Here for $Q$.",
          cue: "away:1",
          formula: "\\dfrac{|2+2\\cdot 5+2\\cdot 2-9|}{3} = \\dfrac73",
        },
        {
          say: "Two lines in space can pass each other without meeting. The shortest way between them is perpendicular to both.",
          cue: "skew:2",
          formula: "",
        },
        {
          say: "Find this common perpendicular, and project the way from line to line onto it.",
          cue: "skew:4",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "For a plane, find its normal and one point.",
          cue: "write:2",
          formula: "",
        },
        {
          say: "For a line, find a point and its direction, and write the symmetric form.",
          cue: "write:3",
        },
        {
          say: "To cut them, use the point with r.",
          text: "To cut them, use the point with $r$.",
          cue: "write:4",
        },
        {
          say: "For distances, never forget to divide by the length of the normal.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [a, b, c, d] = rand.of([
      [2, 3, 4, 12],
      [3, 5, 2, 30],
      [4, 1, 2, 20],
    ]);
    const point = rand.of([
      [3, 4, 1],
      [4, 3, 2],
      [1, 0, 1],
    ]);
    const right = 2 * point[0] + point[1] + 2 * point[2] - 6;
    const [x, y, z, l, m, n, r] = rand.of([
      [1, 0, 2, 1, 2, 1, 2],
      [2, 1, 0, 1, 1, 3, 1],
      [0, 1, 1, 2, 1, 1, 3],
    ]);
    const sum = l + m + n;
    const total = x + y + z + r * sum;
    const [u, v] = rand.of([
      [
        [1, 0, 1],
        [0, 1, 1],
      ],
      [
        [2, 1, 2],
        [1, 2, 2],
      ],
      [
        [1, 2, 1],
        [1, 1, 0],
      ],
    ] as const);
    const cos = dot(u, v) / Math.sqrt(dot(u, u) * dot(v, v));
    const angle = (Math.acos(cos) * 180) / Math.PI;
    const way = rand.of([
      [1, 0, 2],
      [4, 2, 3],
      [2, 1, 6],
    ]);
    const short = (2 * way[0] - way[1] + 2 * way[2]) / 3;
    /** A coordinate of the line, without a zero in front or a one before r. */
    const along = (from: number, step: number) =>
      `${from ? `${from} + ` : ""}${step === 1 ? "" : step}r`;
    const plane = ([p, q, s]: readonly number[]) =>
      ["x", "y", "z"]
        .map((letter, i) => [[p, q, s][i], letter] as const)
        .filter(([value]) => value)
        .map(([value, letter]) => (value === 1 ? "" : value) + letter)
        .join(" + ");
    return [
      number(
        `Where does the plane $${plane([a, b, c])} = ${d}$ cut the $z$ axis? Give $z$.`,
        d / c,
        "",
        `On the $z$ axis $x = y = 0$. So $${c}z = ${d}$ and $z = ${d / c}$.`,
      ),
      number(
        `How far is the point $(${point.join(", ")})$ from the plane $2x + y + 2z = 6$? Two decimals.`,
        Math.abs(right) / 3,
        "",
        `$\\dfrac{|${2 * point[0]} + ${point[1]} + ${2 * point[2]} - 6|}{\\sqrt{4+1+4}} = \\dfrac{${Math.abs(right)}}{3} = ${tidy(Math.abs(right) / 3)}$.`,
      ),
      number(
        `The line $x = ${along(x, l)}$, $y = ${along(y, m)}$, $z = ${along(z, n)}$ meets the plane $x + y + z = ${total}$. What is $r$ there?`,
        r,
        "",
        `Put the point in: $${x + y + z} + ${sum}r = ${total}$, so $r = ${r}$.`,
      ),
      number(
        `What is the angle between the planes $${plane(u)} = 3$ and $${plane(v)} = 1$? One decimal.`,
        angle,
        "°",
        `It is the angle between the normals: $\\cos\\theta = \\dfrac{${dot(u, v)}}{\\sqrt{${dot(u, u)}}\\sqrt{${dot(v, v)}}} = ${tidy(cos, 3)}$, so $\\theta = ${tidy(angle, 1)}°$.`,
      ),
      number(
        `One line goes through $(0, 0, 0)$ with the direction ratios $1, 2, 0$. Another goes through $(${way.join(", ")})$ with $0, 2, 1$. What is the shortest distance between them? Two decimals.`,
        short,
        "",
        `$2, -1, 2$ is perpendicular to both, and its length is 3. Project the way between the points: $\\dfrac{${2 * way[0]} - ${way[1]} + ${2 * way[2]}}{3} = ${tidy(short)}$.`,
      ),
      choice(
        rand,
        "A plane goes through $(1, 2, 3)$ and is perpendicular to a line with the direction ratios $4, 5, 6$. What is its equation?",
        [
          "$4(x-1) + 5(y-2) + 6(z-3) = 0$",
          "$(x-4) + 2(y-5) + 3(z-6) = 0$",
          "$\\dfrac{x-1}{4} + \\dfrac{y-2}{5} + \\dfrac{z-3}{6} = 0$",
          "$4x + 5y + 6z = 0$",
        ],
        "The line is the normal, so $4, 5, 6$ stand in front. The last one has the right normal, but it goes through the origin and not through the point.",
      ),
      sort(
        rand,
        "How does a line with these direction ratios lie to the plane $2x + y + 2z = 6$?",
        {
          "Perpendicular to it": ["$2, 1, 2$", "$4, 2, 4$"],
          "Parallel to it": ["$1, 0, -1$", "$1, -2, 0$"],
          "At another angle": ["$1, 1, 1$"],
        },
        "The normal is $2, 1, 2$. The same ratios are perpendicular to the plane. A sum of products of zero means parallel to it.",
      ),
      order(
        rand,
        "Find where a line meets a plane. What comes first?",
        [
          "Write the line in symmetric form and call the value $r$",
          "Write a general point of the line with $r$",
          "Put it into the equation of the plane",
          "Solve for $r$",
          "Put $r$ back to get the point",
        ],
        "The general point has only one unknown, so the one equation of the plane is enough to find it.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [A, B, C, one, two, chosen, plane, top, root] = rand.of([
        [
          [1, 0, 2],
          [2, 1, 2],
          [1, 2, 3],
          "a + b = 0",
          "2b + c = 0",
          "a = 1, b = -1, c = 2",
          "x - y + 2z",
          5,
          6,
        ],
        [
          [2, 1, 1],
          [3, 1, 2],
          [2, 2, 3],
          "a + c = 0",
          "b + 2c = 0",
          "c = -1, b = 2, a = 1",
          "x + 2y - z",
          3,
          6,
        ],
        [
          [1, 2, 0],
          [1, 3, 1],
          [3, 2, 1],
          "b + c = 0",
          "2a + c = 0",
          "c = -2, b = 2, a = 1",
          "x + 2y - 2z",
          5,
          9,
        ],
      ] as const);
      return {
        ask: `Find the equation of the plane through $(${A.join(", ")})$, $(${B.join(", ")})$ and $(${C.join(", ")})$, and its distance from the origin.`,
        guide: [
          [
            1,
            `Through the first point: $a(x - ${A[0]}) + ${A[1] ? `b(y - ${A[1]})` : "by"} + ${A[2] ? `c(z - ${A[2]})` : "cz"} = 0$`,
          ],
          [2, `The other points give $${one}$ and $${two}$`],
          [1, `For example $${chosen}$`],
          [1, `The plane is $${plane} = ${top}$`],
          [
            1,
            `Distance from the origin: $\\dfrac{${top}}{\\sqrt{${root}}} = ${tidy(top / Math.sqrt(root))}$`,
          ],
        ],
      };
    },
    (rand) => {
      const [p, q, s] = rand.of([
        [5, 2, 2],
        [2, 0, 1],
        [4, 1, 1],
      ]);
      const short = (2 * p - q + 2 * s) / 3;
      return {
        ask: `Find the shortest distance between the lines $\\dfrac{x-1}{1} = \\dfrac{y-1}{2} = \\dfrac{z}{0}$ and $\\dfrac{x-${p + 1}}{0} = \\dfrac{y-${q + 1}}{2} = \\dfrac{z-${s}}{1}$. (A zero below means that this coordinate does not change.)`,
        guide: [
          [
            1,
            `The lines go through $(1, 1, 0)$ and $(${p + 1}, ${q + 1}, ${s})$`,
          ],
          [
            1,
            "Let $a, b, c$ be perpendicular to both: $a + 2b = 0$ and $2b + c = 0$",
          ],
          [
            1,
            "$a : b : c = 2 : -1 : 2$, and the length is $\\sqrt{4+1+4} = 3$",
          ],
          [1, `The way between the points is $${p}, ${q}, ${s}$`],
          [
            1,
            `Project it: $\\dfrac{|2\\cdot ${p} - ${q} + 2\\cdot ${s}|}{3} = ${tidy(short)}$`,
          ],
        ],
      };
    },
  ],
  past: { test: [], final: [] },
};

export default lesson;
