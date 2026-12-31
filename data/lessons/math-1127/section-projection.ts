import { arrow, line, text } from "@/lib/lessons/draw";
import { choice, number, order } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  axes3,
  join3,
  label3,
  mark3,
  type Point3,
  type Space,
} from "./parts-math1127-b";
import { tidy } from "./parts-math-a";

const space: Space = { at: [190, 285], unit: 46 };
const A: Point3 = [1, 2, 5];
const B: Point3 = [4, 8, 2];
const R: Point3 = [2, 4, 4];
const foot = ([x, y]: Point3): Point3 => [x, y, 0];

const lesson: Lesson = {
  id: "section-projection",
  course: "Math 1127",
  title: "Section formula and projection",
  topics: ["Section formula", "Projection"],
  asked:
    "The bank has no Math 1127 question yet. This is standard first-year depth: the point that divides a line in a given ratio, or the ratio in which a plane cuts it, for 3 to 5 marks.",
  recap: "write",
  stages: {
    section: {
      label:
        "The line from A down to B in space. The point R divides it, with one part from A to R and two parts from R to B. Dashed uprights lead from all three points to the floor.",
      draw: [
        axes3(space, [4.4, 9.2, 5.6], { part: "axes" }),
        join3(space, [A, R], { part: "first", tone: "action" }),
        join3(space, [R, B], { part: "second" }),
        [A, R, B].map((p) =>
          join3(space, [p, foot(p)], { part: "feet", dashed: true }),
        ),
        join3(space, [foot(A), foot(B)], { part: "feet" }),
        mark3(space, A, { part: "first second feet" }),
        mark3(space, B, { part: "first second feet" }),
        mark3(space, R, { part: "first second feet", tone: "action" }),
        label3(space, A, "A", -6, -26, { part: "first second feet" }),
        label3(space, B, "B", 22, -18, { part: "first second feet" }),
        label3(space, R, "R", -20, 14, {
          part: "first second feet",
          tone: "action",
        }),
        label3(space, [1.5, 3, 4.5], "m_1", 30, -18, {
          part: "first",
          tone: "action",
          only: true,
        }),
        label3(space, [3, 6, 3], "m_2", 30, -18, {
          part: "second",
          only: true,
        }),
      ],
    },
    proof: {
      steps: [
        "The uprights through $A$, $R$, $B$ cut similar triangles",
        "$\\dfrac{AR}{RB} = \\dfrac{x-x_1}{x_2-x} = \\dfrac{m_1}{m_2}$",
        "${m_2(x-x_1) = m_1(x_2-x)}$",
        "$x = \\dfrac{m_1x_2+m_2x_1}{m_1+m_2}$, and so for $y$ and $z$",
      ],
    },
    example: {
      steps: [
        "$A(1,2,5)$, $B(4,8,2)$, ratio ${1:2}$",
        "$x = \\dfrac{1\\cdot 4 + 2\\cdot 1}{3} = 2$",
        "$y = \\dfrac{1\\cdot 8 + 2\\cdot 2}{3} = 4$",
        "$z = \\dfrac{1\\cdot 2 + 2\\cdot 5}{3} = 4$",
        "$R(2,4,4)$, closer to $A$",
      ],
    },
    special: {
      head: ["Point", "Formula for $x$"],
      rows: [
        ["Outside, ${m_1:m_2}$", "$\\dfrac{m_1x_2-m_2x_1}{m_1-m_2}$"],
        ["Midpoint", "$\\dfrac{x_1+x_2}{2}$"],
        ["Centroid of a triangle", "$\\dfrac{x_1+x_2+x_3}{3}$"],
        ["Centroid of a tetrahedron", "$\\dfrac{x_1+x_2+x_3+x_4}{4}$"],
      ],
    },
    cut: {
      steps: [
        "$A(3,1,4)$ and $B(1,4,-2)$ are on two sides of the $xy$ plane",
        "Ratio ${\\lambda:1}$: ${z = \\dfrac{-2\\lambda+4}{\\lambda+1}}$",
        "In the plane ${z = 0}$, so ${\\lambda = 2}$",
        "Point: $\\left(\\dfrac{2\\cdot 1+3}{3},\\ \\dfrac{2\\cdot 4+1}{3},\\ 0\\right) = \\left(\\dfrac53, 3, 0\\right)$",
      ],
    },
    shadow: {
      label:
        "A slanted segment A B above a level line. From both ends an upright leads down to the line. The piece between the feet is the projection, A B times cosine theta.",
      draw: [
        line(40, 300, 640, 300, { part: "line" }),
        line(130, 210, 520, 70, { part: "ab" }),
        line(130, 210, 520, 210, { part: "angle", dashed: true }),
        line(130, 210, 130, 300, { part: "feet", dashed: true }),
        line(520, 70, 520, 300, { part: "feet", dashed: true }),
        line(130, 300, 520, 300, { part: "shadow", tone: "action" }),
        arrow(150, 330, 130, 330, { part: "shadow", tone: "action" }),
        arrow(500, 330, 520, 330, { part: "shadow", tone: "action" }),
        line(150, 330, 500, 330, { part: "shadow", tone: "action" }),
        text(104, 200, "A", { part: "ab" }),
        text(544, 60, "B", { part: "ab" }),
        text(250, 190, "θ", { part: "angle", tone: "action" }),
        text(325, 364, "AB cos θ", { part: "shadow", tone: "action" }),
        text(656, 300, "L", { part: "line" }),
      ],
    },
    project: {
      steps: [
        "$A(1,0,2)$, $B(4,2,3)$: differences $3, 2, 1$",
        "$L$ has direction ratios $1, 2, 2$. Length ${\\sqrt{1+4+4} = 3}$",
        "Direction cosines: ${l = \\dfrac13}$, ${m = \\dfrac23}$, ${n = \\dfrac23}$",
        "${3\\cdot\\dfrac13 + 2\\cdot\\dfrac23 + 1\\cdot\\dfrac23 = 3}$",
      ],
    },
    write: {
      steps: [
        "Inside: $x = \\dfrac{m_1x_2+m_2x_1}{m_1+m_2}$. Each $m$ goes with the point across",
        "Outside: put $-m_2$ for $m_2$",
        "A plane cuts $AB$: take ${\\lambda:1}$, and put the point into the plane",
        "Projection on $L$: $AB\\cos\\theta$ $= l(x_2-x_1)+m(y_2-y_1)+n(z_2-z_1)$",
      ],
    },
  },
  scenes: [
    {
      id: "section",
      title: "Divide a line",
      lines: [
        {
          say: "R lies on the way from A to B. It divides the line in the ratio m one to m two.",
          text: "$R$ lies on the way from $A$ to $B$. It divides the line in the ratio $m_1 : m_2$.",
          cue: "section:first,second,axes",
          formula: "AR : RB = m_1 : m_2",
        },
        {
          say: "Drop uprights from all three. On the floor and in the height we find the same ratio again.",
          text: "Drop uprights from all three points. On the floor and in the height we find the same ratio again.",
          cue: "section:feet,first,second",
        },
        {
          say: "So we can work with x alone, and solve for it.",
          text: "So we can work with $x$ alone, and solve for it.",
          cue: "proof:4",
          formula: "",
        },
        {
          say: "Notice how they cross: m one stands with B, and m two with A.",
          text: "Notice how they cross: $m_1$ stands with $B$, and $m_2$ with $A$.",
          cue: "section:first,second",
          formula: "x = \\dfrac{m_1x_2 + m_2x_1}{m_1+m_2}",
        },
        {
          say: "With one to two, R must be closer to A. Always check that.",
          text: "With $1:2$, $R$ must be closer to $A$. Always check that.",
          cue: "example:5",
          formula: "",
        },
      ],
      stop: {
        question:
          "$R$ divides $AB$ inside in the ratio $3:1$. $A$ has $x = 0$ and $B$ has $x = 8$. What is $x$ at $R$?",
        say: "R divides A B inside, in the ratio three to one. x is zero at A and eight at B. What is x at R?",
        choices: ["$2$", "$4$", "$12$", "$6$"],
        answer: 3,
        because:
          "$AR$ is three of the four parts: $\\dfrac{3\\cdot 8 + 1\\cdot 0}{4} = 6$. $R$ is closer to $B$. With 12 it would divide $AB$ outside.",
      },
    },
    {
      id: "special",
      title: "Special cases",
      lines: [
        {
          say: "R can also lie outside, beyond one end. Then m two gets a minus.",
          text: "$R$ can also lie outside, beyond one end. Then $m_2$ gets a minus.",
          cue: "special:1",
        },
        {
          say: "Equal parts give the midpoint. And the centroid of a triangle is just the mean of its corners.",
          cue: "special:3",
        },
        {
          say: "A useful question: where does a plane cut the line, and in which ratio?",
          text: "A useful question: where does a plane cut the line, and in which ratio?",
          cue: "cut:1",
        },
        {
          say: "Call the ratio lambda to one. Put the point into the plane, and solve for lambda.",
          text: "Call the ratio $\\lambda : 1$. Put the point into the plane, and solve for $\\lambda$.",
          cue: "cut:4",
        },
      ],
    },
    {
      id: "shadow",
      title: "Projection",
      lines: [
        {
          say: "Now let light shine straight onto a line L. The shadow of A B on it is the projection.",
          text: "Now let light shine straight onto a line $L$. The shadow of $AB$ on it is the **projection**.",
          cue: "shadow:ab,feet,shadow,line",
        },
        {
          say: "It is shorter than A B, by the cosine of the angle between them.",
          text: "It is shorter than $AB$, by the cosine of the angle between them.",
          cue: "shadow:ab,angle,shadow",
          formula: "AB\\cos\\theta",
        },
        {
          say: "In space we often don't know theta. Then use the direction cosines l, m, n of the line L.",
          text: "In space we often don't know $\\theta$. Then use the direction cosines $l, m, n$ of the line $L$.",
          cue: "shadow:line,shadow",
          formula: "l(x_2-x_1) + m(y_2-y_1) + n(z_2-z_1)",
        },
        {
          say: "Each difference gives its own small shadow, and the three are added. Here they give three.",
          text: "Each difference gives its own small shadow, and the three are added. Here they give 3.",
          cue: "project:4",
          formula: "",
        },
      ],
      stop: {
        question: "When is the projection of $AB$ on $L$ zero?",
        say: "When is the projection of A B on L zero?",
        choices: [
          "When $AB$ is parallel to $L$",
          "When $AB$ does not meet $L$",
          "When $AB$ is perpendicular to $L$",
          "Never, if $A$ and $B$ are different",
        ],
        answer: 2,
        because:
          "$\\cos 90° = 0$: both ends have the same foot. Parallel to $L$ the projection is as long as $AB$ itself.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Write the section formula with m one at the second point. Do the same for all three coordinates.",
          text: "Write the section formula with $m_1$ at the second point. Do the same for all three coordinates.",
          cue: "write:1",
          formula: "",
        },
        {
          say: "Outside, m two is negative.",
          text: "Outside, $m_2$ is negative.",
          cue: "write:2",
        },
        {
          say: "For a plane, find lambda first. Negative lambda means: the plane cuts outside A B.",
          text: "For a plane, find $\\lambda$ first. Negative $\\lambda$ means: the plane cuts outside $AB$.",
          cue: "write:3",
        },
        {
          say: "For a projection, use real direction cosines. Direction ratios must be divided by their length first.",
          cue: "write:4",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [m, n, a, b] = rand.of([
      [1, 2, 3, 9],
      [2, 3, 1, 11],
      [3, 1, 2, 10],
      [1, 4, 5, 15],
    ]);
    const [p, q, c, d] = rand.of([
      [3, 1, 2, 6],
      [2, 1, 1, 5],
      [3, 2, 4, 6],
    ]);
    const [high, low] = rand.of([
      [6, -2],
      [4, -1],
      [6, -4],
    ]);
    const three = rand.of([
      [1, 4, 7],
      [2, 3, 10],
      [-1, 5, 2],
    ]);
    const [u, v, w] = rand.of([
      [3, 1, 2],
      [4, 1, 3],
      [2, 5, 3],
    ]);
    const s = rand.of([8, 10, 14]);
    const other = rand.of([2, 5]);
    return [
      number(
        `$x$ is ${a} at $A$ and ${b} at $B$. $R$ divides $AB$ inside in the ratio $${m}:${n}$. What is $x$ at $R$?`,
        (m * b + n * a) / (m + n),
        "",
        `$\\dfrac{${m}\\cdot ${b} + ${n}\\cdot ${a}}{${m + n}} = ${(m * b + n * a) / (m + n)}$. $R$ is closer to $${m < n ? "A" : "B"}$, as it should be.`,
      ),
      number(
        `$x$ is ${c} at $A$ and ${d} at $B$. $R$ divides $AB$ outside in the ratio $${p}:${q}$. What is $x$ at $R$?`,
        (p * d - q * c) / (p - q),
        "",
        `$\\dfrac{${p}\\cdot ${d} - ${q}\\cdot ${c}}{${p} - ${q}} = ${(p * d - q * c) / (p - q)}$. It lies beyond $B$.`,
      ),
      number(
        `$A(1, ${other}, ${high})$ and $B(7, 3, ${low})$. The $xy$ plane cuts $AB$ in the ratio $\\lambda : 1$ from $A$. What is $\\lambda$?`,
        high / -low,
        "",
        `In the plane $z = 0$: $\\dfrac{${low === -1 ? "-" : low}\\lambda + ${high}}{\\lambda + 1} = 0$, so $\\lambda = ${low === -1 ? "" : `${high}/${-low} = `}${tidy(high / -low)}$. It is positive, so the plane cuts between $A$ and $B$.`,
      ),
      number(
        `The corners of a triangle have the $z$ values ${three.map((one) => tidy(one)).join(", ")}. What is $z$ at its centroid?`,
        three.reduce((all, one) => all + one, 0) / 3,
        "",
        `It is the mean: $\\dfrac{${three.reduce((all, one) => all + one, 0)}}{3} = ${tidy(three.reduce((all, one) => all + one, 0) / 3)}$.`,
      ),
      number(
        `$AB$ is ${s} long and makes $60°$ with a line. How long is its projection on the line?`,
        s / 2,
        "",
        `$AB\\cos 60° = ${s}\\cdot 0.5 = ${s / 2}$.`,
      ),
      number(
        `From $A$ to $B$ the differences are $${u}, ${v}, ${w}$. A line has the direction ratios $1, 2, 2$. What is the projection of $AB$ on it? Two decimals.`,
        (u + 2 * v + 2 * w) / 3,
        "",
        `The direction cosines are $\\frac13, \\frac23, \\frac23$. So $\\dfrac{${u} + ${2 * v} + ${2 * w}}{3} = ${tidy((u + 2 * v + 2 * w) / 3)}$.`,
      ),
      choice(
        rand,
        "$R$ divides the line from $A(x_1, y_1, z_1)$ to $B(x_2, y_2, z_2)$ inside in the ratio $m_1:m_2$. What is $y$ at $R$?",
        [
          "$\\dfrac{m_1y_2+m_2y_1}{m_1+m_2}$",
          "$\\dfrac{m_1y_1+m_2y_2}{m_1+m_2}$",
          "$\\dfrac{m_1y_2-m_2y_1}{m_1-m_2}$",
          "$\\dfrac{y_1+y_2}{m_1+m_2}$",
        ],
        "The numbers cross: $m_1$, the part next to $A$, stands with $B$. Try $m_1 = 0$: then $R$ is $A$. The one with the minus divides outside.",
      ),
      order(
        rand,
        "Find where the line $AB$ cuts a plane, with the section formula. What comes first?",
        [
          "Take the ratio $\\lambda : 1$",
          "Write the three coordinates of the point with $\\lambda$",
          "Put them into the equation of the plane",
          "Solve for $\\lambda$",
          "Put $\\lambda$ back to get the point",
        ],
        "The plane gives one equation for the one unknown $\\lambda$. Only then can the point be found.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Derive the coordinates of the point that divides the line from $A(x_1, y_1, z_1)$ to $B(x_2, y_2, z_2)$ inside in the ratio $m_1:m_2$. What changes when it divides outside?",
      guide: [
        [
          1,
          "Sketch: $A$, $R$, $B$ and their perpendiculars to the $xy$ plane, with $R(x, y, z)$",
        ],
        [
          2,
          "The perpendiculars are parallel, so similar triangles give $\\dfrac{z-z_1}{z_2-z} = \\dfrac{AR}{RB} = \\dfrac{m_1}{m_2}$",
        ],
        [1, "Solve: $z = \\dfrac{m_1z_2+m_2z_1}{m_1+m_2}$"],
        [1, "With the other two planes, $x$ and $y$ in the same way"],
        [
          1,
          "Outside: $RB$ points the other way, so put $-m_2$ for $m_2$: $z = \\dfrac{m_1z_2-m_2z_1}{m_1-m_2}$",
        ],
      ],
    }),
    (rand) => {
      const [A1, B1, ratio, l, y, z] = rand.of([
        [[2, 1, 4], [-4, 7, 1], "1:2", "\\dfrac12", 3, 3],
        [[6, 1, -1], [-2, 5, 3], "3:1", "3", 4, 2],
        [[3, 2, 5], [-3, 6, 1], "1:1", "1", 4, 3],
      ] as const);
      return {
        ask: `In which ratio does the $yz$ plane divide the line from $A(${A1.map((one) => tidy(one)).join(", ")})$ to $B(${B1.map((one) => tidy(one)).join(", ")})$? Find the point too.`,
        guide: [
          [1, "Let the ratio be $\\lambda:1$. In the $yz$ plane $x = 0$"],
          [
            1,
            `$x = \\dfrac{${tidy(B1[0])}\\lambda + ${A1[0]}}{\\lambda+1} = 0$, so $\\lambda = ${l}$: the ratio is $${ratio}$, inside`,
          ],
          [
            2,
            `Put $\\lambda$ into $y = \\dfrac{${B1[1]}\\lambda + ${A1[1]}}{\\lambda+1} = ${y}$ and $z = \\dfrac{${B1[2] === 1 ? "" : B1[2]}\\lambda ${A1[2] < 0 ? "- " + -A1[2] : "+ " + A1[2]}}{\\lambda+1} = ${z}$`,
          ],
          [1, `The point is $(0, ${y}, ${z})$`],
        ],
      };
    },
  ],
  past: { test: [], final: [] },
};

export default lesson;
