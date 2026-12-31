import { arrow, dot, placeIn, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  evenFrame,
  inB,
  joined,
  mat,
  matrix,
  product,
  sum,
  type P2,
} from "./parts-math1227-b";

const size = [
  matrix(
    360,
    225,
    [
      ["a_{11}", "a_{12}", "a_{13}"],
      ["a_{21}", "a_{22}", "a_{23}"],
    ],
    { cw: 110, rh: 90 },
  ),
  text(360, 90, "n = 3 columns", { part: "n" }),
  text(150, 225, "m = 2", { part: "m", at: "end" }),
];

const A = [
  [1, 2, 0],
  [3, -1, 2],
];
const B = [
  [2, 1],
  [0, 4],
  [5, -1],
];
const multiply = [
  matrix(112, 200, A, { id: "A", cw: 58, rh: 56 }),
  matrix(330, 200, B, { id: "B", cw: 58, rh: 56 }),
  text(436, 200, "="),
  matrix(560, 200, product(A, B), {
    id: "C",
    cw: 72,
    rh: 56,
    teal: () => true,
  }),
  text(112, 330, "2 × 3", { part: "sizes" }),
  text(330, 330, "3 × 2", { part: "sizes" }),
  text(560, 330, "2 × 2", { part: "sizes", tone: "action" }),
];

/** The unit square after a matrix. One side is teal, to see how it turned. */
const panel = (cx: number, m: number[][], part: string) => {
  const frame = evenFrame(cx, 280, 92, [-2.1, 1.3], [-0.2, 2.2]);
  const at = placeIn(frame);
  const go = ([x, y]: P2) =>
    at(m[0][0] * x + m[0][1] * y, m[1][0] * x + m[1][1] * y);
  return [
    joined(
      [at(0, 0), at(1, 0), at(1, 1), at(0, 1)],
      { part, tone: "soft", dashed: true },
      true,
    ),
    joined([go([0, 0]), go([1, 0]), go([1, 1]), go([0, 1])], { part }, true),
    arrow(...go([0, 0]), ...go([1, 0]), { part, tone: "action" }),
    dot(...at(0, 0), { part }),
  ];
};
const stretch = [
  [2, 0],
  [0, 1],
];
const turn = [
  [0, -1],
  [1, 0],
];
const twoWays = [
  panel(180, product(turn, stretch), "RS"),
  panel(545, product(stretch, turn), "SR"),
  text(180, 344, "stretch, turn", { part: "RS" }),
  text(180, 386, "RS", { part: "RS" }),
  text(520, 344, "turn, stretch", { part: "SR" }),
  text(520, 386, "SR", { part: "SR" }),
];

const lesson: Lesson = {
  id: "matrix-algebra",
  course: "Math 1227",
  title: "Matrix algebra: adding and multiplying",
  topics: ["Algebra of matrices"],
  asked:
    "In the finals of 2014 to 2017 and 2023, for 3 or 4 marks: definitions, an unknown in a matrix equation, the proof of a rule, or a power of a matrix by induction. No class test asked it.",
  recap: "write",
  stages: {
    size: {
      label:
        "A matrix with two rows and three columns. Each element has two small numbers: first its row, then its column.",
      draw: size,
    },
    multiply: {
      label:
        "A matrix with two rows and three columns, times one with three rows and two columns, gives one with two rows and two columns: 2, 9 and 16, minus 3.",
      draw: multiply,
    },
    twoWays: {
      label:
        "A dashed square, twice. Stretched to the right and then turned, it becomes a tall box. Turned and then stretched, it becomes a wide box.",
      draw: twoWays,
    },
    kinds: {
      head: ["Name", "Means", "Example"],
      rows: [
        ["square", "$m = n$", "$\\begin{bmatrix}1&2\\\\3&4\\end{bmatrix}$"],
        [
          "diagonal",
          "0 off the diagonal",
          "$\\begin{bmatrix}3&0\\\\0&5\\end{bmatrix}$",
        ],
        [
          "identity $I$",
          "diagonal, all 1",
          "$\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}$",
        ],
        [
          "upper triangular",
          "0 below the diagonal",
          "$\\begin{bmatrix}1&2\\\\0&4\\end{bmatrix}$",
        ],
      ],
    },
    distribute: {
      steps: [
        "$A$ is $m\\times n$. $B$ and $C$ are $n\\times p$",
        "Element $(i,k)$ of $A(B+C)$: $\\sum_j a_{ij}(b_{jk}+c_{jk})$",
        "$= \\sum_j a_{ij}b_{jk} + \\sum_j a_{ij}c_{jk}$",
        "Element $(i,k)$ of $AB$, plus that of $AC$. So $A(B+C) = AB+AC$",
      ],
    },
    unknown: {
      steps: [
        "Row times matrix: $\\begin{bmatrix}x-1&2x-6\\end{bmatrix}$",
        "Times the column: $x(x-1) + (2x-6)$",
        "$x^2 + x - 6 = 0$",
        "$(x-2)(x+3) = 0$, so $x = 2$ or $x = -3$",
      ],
    },
    jacobian: {
      steps: [
        "$T(u,v) = (u^2+v,\\;uv)$",
        "$J = \\begin{bmatrix}\\frac{\\partial x}{\\partial u}&\\frac{\\partial x}{\\partial v}\\\\ \\frac{\\partial y}{\\partial u}&\\frac{\\partial y}{\\partial v}\\end{bmatrix} = \\begin{bmatrix}2u&1\\\\v&u\\end{bmatrix}$",
        "A point with the velocity $\\vec u\\,'$ gets the velocity $J\\,\\vec u\\,'$",
      ],
    },
    power: {
      steps: [
        "$n = 1$: the formula gives $A$. True",
        "Take it as true for $n = k$",
        "$A^{k+1} = \\begin{bmatrix}1+3k&-9k\\\\k&1-3k\\end{bmatrix}\\begin{bmatrix}4&-9\\\\1&-2\\end{bmatrix}$",
        "First element: $4(1+3k) - 9k = 1 + 3(k+1)$. The others in the same way",
        "So it is true for $k+1$, and for every $n$",
      ],
    },
    write: {
      steps: [
        "Sizes first: $(m\\times n)(n\\times p) = m\\times p$",
        "Element $(i,k)$ = row $i$ of $A$ times column $k$ of $B$",
        "Keep the order: $AB\\ne BA$ in general",
        "Equal matrices: compare each element",
        "Proofs: write element $(i,k)$ of both sides. Powers: induction",
      ],
    },
  },
  scenes: [
    {
      id: "size",
      title: "A table with rules",
      lines: [
        {
          say: "A matrix is a table of numbers in rows and columns. Its order tells the rows first, then the columns.",
          text: "A **matrix** is a table of numbers in rows and columns. Its order $m\\times n$ tells the rows first, then the columns.",
          cue: "size:A,m,n",
        },
        {
          say: "Each element has two small numbers in the same order: its row, and its column.",
          cue: "size:A23",
          formula: "A = [a_{ij}]",
        },
        {
          say: "Add matrices of the same order element by element. Two matrices are equal only when each element agrees.",
          cue: "size:A",
          formula: "[a_{ij}] + [b_{ij}] = [a_{ij}+b_{ij}]",
        },
        {
          say: "These four names are asked as definitions. Give an example with each.",
          cue: "kinds",
          formula: "",
        },
      ],
    },
    {
      id: "multiply",
      title: "Row times column",
      lines: [
        {
          say: "To multiply, take a row of the first and a column of the second. Multiply them pair by pair, and add.",
          cue: "multiply:Ar1,Bc1,C11",
          formula: "1\\cdot2 + 2\\cdot0 + 0\\cdot5 = 2",
        },
        {
          say: "The same row with the second column gives the next element.",
          cue: "multiply:Ar1,Bc2,C12",
          formula: "1\\cdot1 + 2\\cdot4 + 0\\cdot(-1) = 9",
        },
        {
          say: "Then the second row. Go on until each row has met each column.",
          cue: "multiply:Ar2,Bc1,C21",
          formula: "3\\cdot2 + (-1)\\cdot0 + 2\\cdot5 = 16",
        },
        {
          say: "So a row must be as long as a column. The inner numbers of the orders have to agree, and the outer ones give the order of the result.",
          cue: "multiply:sizes",
          formula: "c_{ik} = \\sum_j a_{ij}b_{jk}",
        },
      ],
      stop: {
        question:
          "$A$ is $2\\times3$ and $B$ is $4\\times2$. Which product exists?",
        say: "A has two rows and three columns. B has four rows and two columns. Which product exists?",
        choices: [
          "$AB$, it is $2\\times2$",
          "$BA$, it is $4\\times3$",
          "Both",
          "None",
        ],
        answer: 1,
        because:
          "$BA$: $(4\\times2)(2\\times3)$. The inner numbers agree, and the outer ones give $4\\times3$. For $AB$ the 3 and the 4 don't agree.",
      },
    },
    {
      id: "order",
      title: "The order matters",
      lines: [
        {
          say: "A matrix can move the plane. S stretches along x, and R turns by a quarter.",
          text: "A matrix can move the plane. $S$ stretches along $x$ by 2, and $R$ turns by a quarter.",
          cue: "twoWays",
          formula:
            "S = \\begin{bmatrix}2&0\\\\0&1\\end{bmatrix}\\quad R = \\begin{bmatrix}0&-1\\\\1&0\\end{bmatrix}",
        },
        {
          say: "First stretch, then turn: a tall box. First turn, then stretch: a wide box. So A B and B A differ in general.",
          text: "First stretch, then turn: a tall box. First turn, then stretch: a wide box. So $AB$ and $BA$ differ in general.",
          cue: "twoWays:RS,SR",
          formula: "RS \\ne SR",
        },
        {
          say: "The other rules hold as for numbers. To prove one, write one element of the left side, and split its sum.",
          cue: "distribute",
          formula: "A(B+C) = AB + AC",
        },
        {
          say: "When a map is curved, the matrix of its partial derivatives does this work close to a point. It is called the Jacobian.",
          cue: "jacobian",
          formula: "",
        },
      ],
    },
    {
      id: "solve",
      title: "Unknowns and powers",
      lines: [
        {
          say: "Here x is unknown. Multiply from the left, two matrices at a time.",
          text: "Here $x$ is unknown. Multiply from the left, two matrices at a time.",
          cue: "unknown:1",
          formula:
            "\\begin{bmatrix}x&1\\end{bmatrix}\\begin{bmatrix}1&2\\\\-1&-6\\end{bmatrix}\\begin{bmatrix}x\\\\1\\end{bmatrix} = [0]",
        },
        {
          say: "A single element is left, and it has to be zero. That is a normal equation for x.",
          text: "A single element is left, and it has to be zero. That is a normal equation for $x$.",
          cue: "unknown:4",
        },
        {
          say: "For a power with n, use induction. Test n equals one, and suppose that it is true for k.",
          text: "For a power with $n$, use induction. Test $n = 1$, and suppose that it is true for $k$.",
          cue: "power:2",
          formula:
            "\\begin{bmatrix}4&-9\\\\1&-2\\end{bmatrix}^n = \\begin{bmatrix}1+3n&-9n\\\\n&1-3n\\end{bmatrix}",
        },
        {
          say: "Multiply once more by A. When the result has k plus one in every place of k, it is proved.",
          text: "Multiply once more by $A$. When the result has $k+1$ in every place of $k$, it is proved.",
          cue: "power:5",
        },
      ],
      stop: {
        question: "$AB = O$, the zero matrix. What follows?",
        say: "A times B is the zero matrix. What follows?",
        choices: [
          "$A = O$ or $B = O$",
          "$BA = O$ as well",
          "Neither has to be zero",
          "$A = B$",
        ],
        answer: 2,
        because:
          "$\\begin{bmatrix}1&0\\\\0&0\\end{bmatrix}\\begin{bmatrix}0&0\\\\1&0\\end{bmatrix} = O$, and none of them is zero. In the other order the product is not even zero.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Write the orders down first. Then take each row times each column.",
          cue: "write:2",
        },
        {
          say: "Never change the order of a product.",
          cue: "write:3",
        },
        {
          say: "For a proof, compare one general element of both sides. For a power, use induction.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [P, Q] = rand.of([
      [
        [
          [2, 1],
          [3, -2],
        ],
        [
          [4, 5],
          [-1, 3],
        ],
      ],
      [
        [
          [1, -3],
          [2, 4],
        ],
        [
          [3, 2],
          [1, 5],
        ],
      ],
      [
        [
          [5, 2],
          [-1, 3],
        ],
        [
          [2, 1],
          [4, -2],
        ],
      ],
    ]);
    const PQ = product(P, Q);
    const [i, j] = rand.of([
      [0, 1],
      [1, 0],
      [1, 1],
    ]);
    const [m, n, p] = rand.of([
      [2, 3, 4],
      [3, 1, 2],
      [4, 2, 5],
    ]);
    const x = rand.of([2, 4, -3]);
    const y = rand.of([3, 5, -2]);
    const a = rand.of([3, 5, 7]);
    const k = rand.of([2, 3, 5]);
    // (x - r)(x + s) = 0
    const [r, s] = rand.of([
      [2, 3],
      [3, 5],
      [4, 5],
      [2, 5],
    ]);
    return [
      number(
        `$AB$ with $A = ${mat(P)}$ and $B = ${mat(Q)}$. What stands in row ${i + 1}, column ${j + 1}?`,
        PQ[i][j],
        "",
        `Row ${i + 1} of $A$ times column ${j + 1} of $B$: $${P[i].map((v, t) => `${inB(v)}\\cdot${inB(Q[t][j])}`).join(" + ")} = ${PQ[i][j]}$.`,
      ),
      choice(
        rand,
        `$A$ is $${m}\\times${n}$ and $B$ is $${n}\\times${p}$. What is the order of $AB$?`,
        [
          `$${m}\\times${p}$`,
          `$${p}\\times${m}$`,
          `$${n}\\times${n}$`,
          "$AB$ does not exist",
        ],
        `The inner numbers agree, both are ${n}. The outer ones are left: $${m}\\times${p}$.`,
      ),
      number(
        `$\\begin{bmatrix}x+${a}&x+2y\\end{bmatrix} = \\begin{bmatrix}${x + a}&${x + 2 * y}\\end{bmatrix}$. What is $y$?`,
        y,
        "",
        `First elements: $x = ${x}$. Second elements: $2y = ${x + 2 * y} - ${inB(x)} = ${2 * y}$, so $y = ${y}$.`,
      ),
      number(
        `$\\begin{bmatrix}x&1\\end{bmatrix}\\begin{bmatrix}1&0\\\\${s - r}&${-r * s}\\end{bmatrix}\\begin{bmatrix}x\\\\1\\end{bmatrix} = [0]$, and $x > 0$. What is $x$?`,
        r,
        "",
        `The product is $x^2 + ${sum([[s - r, "x"]])} - ${r * s} = (x - ${r})(x + ${s})$. The positive solution is ${r}.`,
      ),
      choice(
        rand,
        `$A = \\begin{bmatrix}1&${k}\\\\0&1\\end{bmatrix}$. What is $A^n$?`,
        [
          `$\\begin{bmatrix}1&${k}n\\\\0&1\\end{bmatrix}$`,
          `$\\begin{bmatrix}1&${k}^n\\\\0&1\\end{bmatrix}$`,
          `$\\begin{bmatrix}n&${k}n\\\\0&n\\end{bmatrix}$`,
          `$\\begin{bmatrix}1&${k}+n\\\\0&1\\end{bmatrix}$`,
        ],
        `$A^2 = \\begin{bmatrix}1&${2 * k}\\\\0&1\\end{bmatrix}$: each step adds ${k}. Powers are not taken element by element.`,
      ),
      sort(
        rand,
        "All products exist. Does the rule hold for all matrices?",
        {
          Always: ["$A + B = B + A$", "$(AB)C = A(BC)$", "$A(B+C) = AB + AC$"],
          "Not always": [
            "$AB = BA$",
            "$(A+B)^2 = A^2 + 2AB + B^2$",
            "$AB = AC$ gives $B = C$",
          ],
        },
        "$(A+B)^2 = A^2 + AB + BA + B^2$. It only becomes $2AB$ when $A$ and $B$ commute. You may not cancel $A$, unless it has an inverse.",
      ),
      order(
        rand,
        "Prove a formula for $A^n$ by induction. What comes first?",
        [
          "Show that the formula holds for $n = 1$",
          "Suppose that it holds for $n = k$",
          "Multiply $A^k$ by $A$ and simplify each element",
          "See that the formula with $k+1$ comes out, so it holds for every $n$",
        ],
        "The first step starts the chain, and the third one carries it from each number to the next.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Prove that $A(B + C) = AB + AC$, where $A$ is of the order $m\\times n$, and $B$ and $C$ are of the order $n\\times p$.",
      guide: [
        [
          1,
          "$A = [a_{ij}]$, $B = [b_{jk}]$, $C = [c_{jk}]$, so $B + C = [b_{jk} + c_{jk}]$",
        ],
        [
          1,
          "Element $(i,k)$ of $A(B+C)$ is $\\sum_{j=1}^n a_{ij}(b_{jk} + c_{jk})$",
        ],
        [1, "$= \\sum_{j=1}^n a_{ij}b_{jk} + \\sum_{j=1}^n a_{ij}c_{jk}$"],
        [
          1,
          "This is element $(i,k)$ of $AB$ plus element $(i,k)$ of $AC$. Both sides are $m\\times p$ and agree in each element, so they are equal",
        ],
      ],
    }),
    (rand) => {
      const [a, b] = rand.of([
        [2, 1],
        [1, 2],
        [2, 3],
        [3, 2],
      ]);
      const [d, u, l] = [a * b, a * a, b * b];
      const M = [
        [1 + d, -u],
        [l, 1 - d],
      ];
      const at = (n: string) =>
        `\\begin{bmatrix}1+${sum([[d, n]])}&-${sum([[u, n]])}\\\\${sum([[l, n]])}&1-${sum([[d, n]])}\\end{bmatrix}`;
      return {
        ask: `$A = ${mat(M)}$. Prove that $A^n = ${at("n")}$ for every positive integer $n$.`,
        guide: [
          [1, `$n = 1$: the formula gives $${mat(M)} = A$. True`],
          [
            1,
            `Suppose $A^k = ${at("k")}$. Then $A^{k+1} = A^kA$. The first row is $${M[0][0]}(1+${sum([[d, "k"]])}) - ${sum([[u * l, "k"]])} = ${1 + d} + ${sum([[d, "k"]])}$ and $-${sum([[u, `(1+${sum([[d, "k"]])})`]])} ${1 - d < 0 ? "+" : "-"} ${sum([[u * Math.abs(1 - d), "k"]])} = -${sum([[u, "(k+1)"]])}$`,
          ],
          [
            1,
            `The second row in the same way: $${sum([[l, "(k+1)"]])}$ and $1-${d}(k+1)$. That is the formula with $k+1$, so it holds for every $n$`,
          ],
        ],
      };
    },
  ],
  past: {
    test: [],
    final: [
      "63572b0d-110e-423f-b921-ed3af33d2602",
      "448c8fae-c1da-4f96-bc97-deb7a5638770",
      "5815a65b-d47e-4e8f-a40d-c919e6c96610",
      "ad5530fd-f8a8-4917-a1c4-33d3eef463c7",
      "408e814e-d947-457a-9287-2c028276e1da",
      "9a58f682-3068-4ad7-bacf-5b8d712cfd53",
    ],
  },
};
export default lesson;
