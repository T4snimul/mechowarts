import { arrow, line, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { box3, hat, project3, triple, type V3 } from "./parts-math-a";

const origin: [number, number] = [305, 265];
const s = 130;
const A3: V3 = [1.5, 0, 0];
const B3: V3 = [0, 1.5, 0];
const C3: V3 = [0, 0, 1.5];

const span = [
  path("M150 330L370 290L500 110L280 150Z", { part: "plane", tone: "soft" }),
  arrow(150, 330, 370, 290, { part: "a" }),
  arrow(150, 330, 280, 150, { part: "b" }),
  arrow(150, 330, 500, 110, { part: "c", tone: "action" }),
  text(275, 336, "A", { part: "a" }),
  text(185, 233, "B", { part: "b" }),
  text(522, 98, "C", { part: "c", tone: "action" }),
  text(430, 250, "one plane", { part: "plane", small: true, at: "start" }),
];

const space = [
  box3(
    [0, 0, 0],
    A3,
    B3,
    C3,
    { part: "box", dashed: true, tone: "soft" },
    origin,
    s,
  ),
  arrow(...project3([0, 0, 0], origin, s), ...project3(A3, origin, s), {
    part: "a",
  }),
  arrow(...project3([0, 0, 0], origin, s), ...project3(B3, origin, s), {
    part: "b",
  }),
  arrow(...project3([0, 0, 0], origin, s), ...project3(C3, origin, s), {
    part: "c",
    tone: "action",
  }),
  text(174, 350, "A", { part: "a" }),
  text(508, 279, "B", { part: "b" }),
  text(305, 46, "C", { part: "c", tone: "action" }),
];

const collinear = [
  line(200, 110, 600, 250, { part: "line", tone: "soft" }),
  arrow(130, 350, 260, 131, { part: "a" }),
  arrow(130, 350, 400, 180, { part: "b" }),
  arrow(130, 350, 540, 229, { part: "c", tone: "action" }),
  text(108, 364, "O", { part: "line" }),
  text(270, 103, "A", { part: "a" }),
  text(410, 152, "B", { part: "b" }),
  text(550, 201, "C", { part: "c", tone: "action" }),
];

const view = [
  path("M90 300H430L592 150H252Z", { part: "plane", tone: "soft" }),
  text(260, 324, "plane of A and B", { part: "plane", small: true }),
  arrow(230, 270, 380, 270, { part: "a" }),
  arrow(230, 270, 300, 205, { part: "b" }),
  arrow(230, 270, 450, 205, { part: "c", tone: "action" }),
  path("M380 270L450 205H300", { part: "c", tone: "soft", dashed: true }),
  text(404, 270, "A", { part: "a" }),
  text(292, 182, "B", { part: "b" }),
  text(472, 202, "C", { part: "c", tone: "action" }),
  arrow(230, 270, 200, 62, { part: "out", tone: "action" }),
  text(222, 66, "D", { part: "out", tone: "action" }),
];

const lesson: Lesson = {
  id: "vector-independence",
  course: "Math 1227",
  title: "Dependent and independent vectors",
  topics: ["Linear dependent and independent vectors"],
  asked:
    "In the class tests of 2020 and 2022 to 2025, and in six finals from 2014 to 2023, for 4 or 5 marks: test three or four vectors, find a relation, and often show that the terminal points are collinear.",
  recap: "write",
  stages: {
    span: {
      label:
        "Two arrows A and B span a flat plane. The third arrow C equals A plus B, so it lies in the same plane.",
      draw: span,
    },
    space: {
      label:
        "Three arrows A, B and C from one corner open up a box. Their scalar triple product is the volume of the box.",
      draw: space,
    },
    collinear: {
      label:
        "Position vectors A, B and C from an origin O, with their tips on a single straight line.",
      draw: collinear,
    },
    view: {
      label:
        "The arrows A and B in a plane, and C, which is A plus B, in the same plane. A fourth arrow, D, points out of the plane, so A and B cannot build it.",
      draw: view,
    },
    method: {
      steps: [
        "Write the vectors in components",
        "Three vectors: find the determinant $\\vec A\\cdot(\\vec B\\times\\vec C)$",
        "Not zero: independent. Zero: dependent",
        "Find the weights $x,y,z$ in $x\\vec A+y\\vec B+z\\vec C=\\vec 0$",
        "Four vectors: the same with ${w\\vec D}$ too. It is always possible",
        "Collinear tips: the weights add to zero",
      ],
    },
    write: {
      steps: [
        "Write the definition: ${x\\vec A+y\\vec B+z\\vec C=\\vec 0}$ only when ${x=y=z=0}$",
        "Put the components in a determinant and find its value",
        "Say what the value means: zero is dependent, not zero is independent",
        "Find the weights and check all three components",
        "Terminal points: show that the three weights add to zero",
      ],
    },
  },
  scenes: [
    {
      id: "span",
      title: "A plane or a space",
      lines: [
        {
          say: "Take two arrows that point in different directions. Add them with any numbers in front, and you can reach every arrow in the flat plane they span.",
          text: "Take two arrows that point in different directions. Add them with any numbers in front, and you can reach every arrow in the flat plane they **span**.",
          cue: "span:plane,a,b,c",
        },
        {
          say: "Here C is A plus B. It adds nothing new. All three lie in one plane, and C can be made from A and B.",
          text: "Here $\\vec C=\\vec A+\\vec B$. It adds nothing new. All three lie in one plane, and $\\vec C$ can be made from $\\vec A$ and $\\vec B$.",
          cue: "span:a,b,c",
          formula: "\\vec C = \\vec A + \\vec B",
        },
        {
          say: "Now take three arrows that do not lie in one plane. They open a box with a real volume. None of them can be built from the other two.",
          cue: "space:a,b,c,box",
          formula: "",
        },
      ],
    },
    {
      id: "test",
      title: "The determinant test",
      lines: [
        {
          say: "For three vectors, put their components in the rows of a determinant. The determinant is the box volume with a sign, and it equals A dot B cross C.",
          text: "For three vectors, put their components in the rows of a determinant. The determinant is the box volume with a sign, and it equals $\\vec A\\cdot(\\vec B\\times\\vec C)$.",
          cue: "space:box",
          formula:
            "\\vec A\\cdot(\\vec B\\times\\vec C)=\\begin{vmatrix}\\vec A\\\\\\vec B\\\\\\vec C\\end{vmatrix}",
        },
        {
          say: "If the value is not zero, the vectors are linearly independent. The only way to combine them into zero is to put zero in front of all three.",
          text: "If the value is not zero, the vectors are **linearly independent**. The only way to combine them into zero is to put zero in front of all three.",
          cue: "space:box",
          formula:
            "\\begin{gathered}x\\vec A+y\\vec B+z\\vec C=\\vec 0\\\\\\text{only for }x=y=z=0\\end{gathered}",
        },
        {
          say: "If it is zero, they are dependent. One of them lies in the plane of the other two, or all three stand on one line.",
          cue: "span:plane,a,b,c",
          formula: "\\vec A\\cdot(\\vec B\\times\\vec C)=0",
        },
        {
          say: "Space has only three directions. So any four vectors are dependent. To find a relation with four, solve the equations from their components.",
          text: "Space has only three directions. So any four vectors are dependent. To find a relation with four, solve the equations from their components.",
          cue: "space:box",
          formula: "x\\vec A+y\\vec B+z\\vec C+w\\vec D=\\vec 0",
        },
      ],
      stop: {
        question:
          "Three vectors have scalar triple product zero, and no two of them are parallel. What can you say about them?",
        choices: [
          "One is a linear combination of the other two",
          "They are linearly independent",
          "They are mutually perpendicular",
          "They span the whole of space",
        ],
        answer: 0,
        because:
          "Zero triple product means zero volume for the box, so the three arrows lie in one plane and one of them is a combination of the other two.",
      },
    },
    {
      id: "collinear",
      title: "Tips on one line",
      lines: [
        {
          say: "A question may begin with three position vectors from the origin and say that their tips lie on one line. Then the relation has a special shape.",
          cue: "collinear:line,a,b,c",
        },
        {
          say: "Suppose a A plus b B plus c C is zero, and also a plus b plus c is zero. Then C is a weighted average of A and B, so C sits on the line through them.",
          text: "Suppose $a\\vec A+b\\vec B+c\\vec C=\\vec 0$, and also $a+b+c=0$. Then $\\vec C$ is a weighted average of $\\vec A$ and $\\vec B$, so C sits on the line through them.",
          cue: "collinear:line,a,b,c",
          formula:
            "\\begin{gathered}a\\vec A+b\\vec B+c\\vec C=\\vec 0\\\\a+b+c=0\\end{gathered}",
        },
        {
          say: "So one thing is left to check. When the weights of the relation add to zero, the three terminal points are collinear.",
          cue: "collinear:a,b,c",
        },
      ],
      stop: {
        question:
          "A relation between three position vectors is $2\\vec A-3\\vec B+\\vec C=\\vec 0$. Are the terminal points of $\\vec A$, $\\vec B$ and $\\vec C$ collinear?",
        say: "A relation between three position vectors is two A minus three B plus C equals zero. Are the terminal points of A, B and C collinear?",
        choices: [
          "Yes, because $2-3+1=0$",
          "No, because one weight is negative",
          "Only if the vectors are unit vectors",
          "Yes, because the vectors are dependent",
        ],
        answer: 0,
        because:
          "A relation whose weights add to zero is a weighted average, so one terminal point lies on the line through the other two. Dependence alone does not put the tips on one line.",
      },
    },
    {
      id: "view",
      title: "What dependence means",
      lines: [
        {
          say: "A dependent set has a spare arrow. One arrow can be drawn using the others, so it stays in the same plane or line.",
          cue: "view:plane,a,b,c",
        },
        {
          say: "An independent set cannot be squeezed into a smaller space. Each new arrow points out of the plane of the earlier ones.",
          text: "An independent set cannot be squeezed into a smaller space. Each new arrow points out of the plane of the earlier ones.",
          cue: "view:plane,a,b,out",
          formula: "\\vec A\\cdot(\\vec B\\times\\vec C)\\ne 0",
        },
      ],
    },
    {
      id: "method",
      title: "The method on paper",
      lines: [
        {
          say: "To test three vectors, compute the determinant of their components first.",
          cue: "method:2",
        },
        {
          say: "If it is zero, write the combination with unknown weights and solve two of the component equations.",
          cue: "method:4",
          formula: "x\\vec A+y\\vec B+z\\vec C=\\vec 0",
        },
        {
          say: "Check the last component with your weights. For four vectors, use the same idea with four unknowns.",
          cue: "method:5",
        },
        {
          say: "If the question mentions collinear terminal points, finish by adding the weights and showing zero.",
          cue: "method:6",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Start with the definition, then put the components in a determinant.",
          cue: "write:2",
          formula: "",
        },
        {
          say: "State its value and say what it means before you solve for a relation.",
          cue: "write:3",
        },
        {
          say: "Write the relation and check it in every component.",
          cue: "write:4",
        },
        {
          say: "For collinear tips, show that the three weights add to zero.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const set = rand.of([
      {
        A: [1, 2, 0] as V3,
        B: [0, 1, 2] as V3,
        C: [2, 0, 1] as V3,
      },
      {
        A: [2, 1, -1] as V3,
        B: [1, 0, 2] as V3,
        C: [0, 1, 1] as V3,
      },
      {
        A: [1, -1, 2] as V3,
        B: [2, 1, 0] as V3,
        C: [0, 1, 1] as V3,
      },
      {
        A: [3, 0, 1] as V3,
        B: [1, 2, -1] as V3,
        C: [0, 1, 2] as V3,
      },
    ]);
    const det = triple(set.A, set.B, set.C);
    const lam = rand.of([
      {
        A: [1, 1, 1] as V3,
        B: [1, 2, 3] as V3,
        c: [2, 3] as [number, number],
        ans: 4,
        expr: "\\lambda-4",
      },
      {
        A: [1, 2, 0] as V3,
        B: [0, 1, 1] as V3,
        c: [2, 5] as [number, number],
        ans: 1,
        expr: "\\lambda-1",
      },
      {
        A: [2, 1, 0] as V3,
        B: [1, 0, 1] as V3,
        c: [1, 2] as [number, number],
        ans: -3,
        expr: "-3-\\lambda",
      },
      {
        A: [1, 1, 2] as V3,
        B: [2, 0, 1] as V3,
        c: [3, 1] as [number, number],
        ans: 3,
        expr: "6-2\\lambda",
      },
    ]);
    const v = (p: V3) => `(${p.join(",")})`;
    return [
      number(
        `For $\\vec A = ${hat(set.A)}$, $\\vec B = ${hat(set.B)}$ and $\\vec C = ${hat(set.C)}$, find $\\vec A\\cdot(\\vec B\\times\\vec C)$.`,
        det,
        "",
        `The determinant of the three rows is $${det}$. It is the volume of the box with a sign.`,
      ),
      number(
        `For what value of $\\lambda$ are $\\vec A = ${hat(lam.A)}$, $\\vec B = ${hat(lam.B)}$ and $\\vec C = ${hat([...lam.c, 0])}+\\lambda\\hat k$ linearly dependent?`,
        lam.ans,
        "",
        `$\\vec A\\cdot(\\vec B\\times\\vec C) = ${lam.expr}$. Set it to zero to get $\\lambda = ${lam.ans}$.`,
      ),
      choice(
        rand,
        "Which set of three vectors is linearly dependent?",
        [
          `$${v([1, 0, 0])},\\ ${v([0, 1, 0])},\\ ${v([1, 1, 0])}$`,
          `$${v([1, 0, 0])},\\ ${v([0, 1, 0])},\\ ${v([0, 0, 1])}$`,
          `$${v([1, 1, 0])},\\ ${v([0, 1, 1])},\\ ${v([1, 0, 1])}$`,
          `$${v([1, 2, 0])},\\ ${v([0, 1, 0])},\\ ${v([1, 0, 1])}$`,
        ],
        "The first set has $\\vec C = \\vec A + \\vec B$, so its determinant is zero. The determinants of the other three sets are not zero.",
      ),
      sort(
        rand,
        "Sort these sets of three vectors as independent or dependent.",
        {
          Independent: [
            `$${v([1, 0, 0])},\\ ${v([0, 1, 0])},\\ ${v([0, 0, 1])}$`,
            `$${v([1, 1, 0])},\\ ${v([0, 1, 1])},\\ ${v([1, 0, 1])}$`,
            `$${v([1, 2, 0])},\\ ${v([0, 1, 0])},\\ ${v([1, 0, 1])}$`,
          ],
          Dependent: [
            `$${v([1, 2, 3])},\\ ${v([2, 4, 6])},\\ ${v([1, 0, 0])}$`,
            `$${v([1, 1, 1])},\\ ${v([1, 2, 3])},\\ ${v([2, 3, 4])}$`,
            `$${v([1, 0, 0])},\\ ${v([0, 1, 0])},\\ ${v([1, 1, 0])}$`,
          ],
        },
        "A set is dependent when one vector is a multiple or a sum of the others, which makes the determinant zero.",
      ),
      order(
        rand,
        "You test three vectors for dependence and find their relation. Put the steps in order.",
        [
          "Find $\\vec A\\cdot(\\vec B\\times\\vec C)$ from the components",
          "If it is not zero, stop: they are independent",
          "If it is zero, write $x\\vec A+y\\vec B+z\\vec C=\\vec 0$",
          "Set one coefficient to 1 and solve two component equations",
          "Check the third component and state the relation",
        ],
        "A zero determinant leaves one free choice of coefficient; the remaining component is the check.",
      ),
    ];
  },
  written: [
    (rand) => {
      const one = rand.of([
        {
          A: [1, 0, 1] as V3,
          B: [1, 3, -2] as V3,
          C: [1, 1, 0] as V3,
          rel: "2\\vec A+\\vec B-3\\vec C=\\vec 0",
          weights: "2,\\ 1,\\ -3",
        },
        {
          A: [1, 1, 2] as V3,
          B: [1, 3, 0] as V3,
          C: [1, 0, 3] as V3,
          rel: "3\\vec A-\\vec B-2\\vec C=\\vec 0",
          weights: "3,\\ -1,\\ -2",
        },
        {
          A: [1, 3, -2] as V3,
          B: [1, 0, 1] as V3,
          C: [1, 1, 0] as V3,
          rel: "\\vec A+2\\vec B-3\\vec C=\\vec 0",
          weights: "1,\\ 2,\\ -3",
        },
        {
          A: [1, 1, 0] as V3,
          B: [1, 2, 1] as V3,
          C: [1, 4, 3] as V3,
          rel: "2\\vec A-3\\vec B+\\vec C=\\vec 0",
          weights: "2,\\ -3,\\ 1",
        },
      ]);
      return {
        ask: `Show that $\\vec A = ${hat(one.A)}$, $\\vec B = ${hat(one.B)}$ and $\\vec C = ${hat(one.C)}$ are linearly dependent. Find a relation between them and hence show that their terminal points are collinear.`,
        guide: [
          [
            1,
            `The determinant of the three rows is $\\vec A\\cdot(\\vec B\\times\\vec C)=0$, so they are dependent.`,
          ],
          [
            2,
            `Find the weights: $${one.rel}$. Check it in all three components.`,
          ],
          [1, `The weights are $${one.weights}$, and their sum is zero.`],
          [
            1,
            `A relation with weights that add to zero is a weighted average of two position vectors, so one terminal point lies on the line through the other two. Hence the three terminal points are collinear.`,
          ],
        ],
      };
    },
    (rand) => {
      const lam = rand.of([
        {
          A: [1, 1, 1] as V3,
          B: [1, 2, 3] as V3,
          c: [2, 3] as [number, number],
          ans: 4,
          expr: "\\lambda-4",
          rel: "\\vec A+\\vec B-\\vec C=\\vec 0",
        },
        {
          A: [1, 2, 0] as V3,
          B: [0, 1, 1] as V3,
          c: [2, 5] as [number, number],
          ans: 1,
          expr: "\\lambda-1",
          rel: "2\\vec A+\\vec B-\\vec C=\\vec 0",
        },
        {
          A: [2, 1, 0] as V3,
          B: [1, 0, 1] as V3,
          c: [1, 2] as [number, number],
          ans: -3,
          expr: "-3-\\lambda",
          rel: "2\\vec A-3\\vec B-\\vec C=\\vec 0",
        },
        {
          A: [1, 1, 2] as V3,
          B: [2, 0, 1] as V3,
          c: [3, 1] as [number, number],
          ans: 3,
          expr: "6-2\\lambda",
          rel: "\\vec A+\\vec B-\\vec C=\\vec 0",
        },
      ]);
      return {
        ask: `For what value of $\\lambda$ are $\\vec A = ${hat(lam.A)}$, $\\vec B = ${hat(lam.B)}$ and $\\vec C = ${hat([...lam.c, 0])}+\\lambda\\hat k$ linearly dependent? For that value of $\\lambda$, find a relation between them.`,
        guide: [
          [
            1,
            `Three vectors are dependent when $\\vec A\\cdot(\\vec B\\times\\vec C)=0$.`,
          ],
          [
            2,
            `Compute the determinant: $\\vec A\\cdot(\\vec B\\times\\vec C)=${lam.expr}$. Hence $\\lambda = ${lam.ans}$.`,
          ],
          [
            1,
            `Substitute $\\lambda = ${lam.ans}$ into $\\vec C$ and look for weights.`,
          ],
          [
            1,
            `One relation is $${lam.rel}$. Check it in all three components.`,
          ],
        ],
      };
    },
  ],
  past: {
    test: [
      "a2e25aa3-6396-4713-b5b1-f92eff99b506",
      "c72a1f75-c45f-409b-8490-e4c29d3a5f80",
      "e0c2c21e-962d-42a7-9139-d99e203ea0e0",
    ],
    final: [
      "34c61586-1f8a-4b4a-8932-18e6218622e9",
      "788ee6be-b120-40af-92bb-8f835a399406",
      "ac7a549b-c2fa-4398-8dda-d8e5424a73d2",
    ],
  },
};
export default lesson;
