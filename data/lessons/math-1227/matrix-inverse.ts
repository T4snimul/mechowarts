import { arrow, dot, line, placeIn, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  adjoint,
  cofactor,
  det3,
  evenFrame,
  inB,
  joined,
  mat,
  matrix,
  small_arrow,
  sum,
  turned,
  type P2,
  type Rows,
} from "./parts-math1227-b";

/** The unit square, dashed, and what a matrix makes of it. */
const panel = (cx: number, m: number[][], part: string) => {
  const at = placeIn(evenFrame(cx, 290, 95, [-0.2, 3], [-0.2, 2.4]));
  const go = ([x, y]: P2) =>
    at(m[0][0] * x + m[0][1] * y, m[1][0] * x + m[1][1] * y);
  return [
    joined(
      [at(0, 0), at(1, 0), at(1, 1), at(0, 1)],
      { part, tone: "soft", dashed: true },
      true,
    ),
    joined(
      [go([0, 0]), go([1, 0]), go([1, 1]), go([0, 1])],
      { part, tone: "action" },
      true,
    ),
    dot(...at(0, 0), { part }),
  ];
};
const flat = [
  panel(
    60,
    [
      [1.8, 0.6],
      [0.4, 1.4],
    ],
    "good",
  ),
  panel(
    390,
    [
      [1.6, 1],
      [0.8, 0.5],
    ],
    "flat",
  ),
  text(165, 350, "|A| ≠ 0", { part: "good" }),
  text(500, 350, "|A| = 0", { part: "flat" }),
];

const A = [
  [1, 2, 0],
  [0, 1, 1],
  [2, 1, 3],
];
const cross = [
  matrix(190, 190, A, {
    id: "A",
    cw: 76,
    rh: 70,
    teal: (i, j) => i !== 0 && j !== 1,
  }),
  line(88, 120, 292, 120, { part: "strike", tone: "soft" }),
  line(190, 96, 190, 284, { part: "strike", tone: "soft" }),
  matrix(
    500,
    190,
    [
      ["+", "−", "+"],
      ["−", "+", "−"],
      ["+", "−", "+"],
    ],
    { id: "s", cw: 76, rh: 70 },
  ),
  text(190, 340, "A"),
  text(500, 340, "signs", { part: "s" }),
];
const cof = turned(adjoint(A));
const flipped = [
  matrix(170, 190, cof, { id: "C", cw: 76, rh: 70 }),
  arrow(306, 190, 374, 190),
  matrix(510, 190, adjoint(A), { id: "J", cw: 76, rh: 70, teal: () => true }),
  text(170, 340, "cofactors", { part: "C" }),
  text(510, 340, "adj A", { part: "J", tone: "action" }),
];

/** [A | I] above, what was done, and the result below. */
const below = (before: Rows, after: Rows, ops: string) => [
  matrix(340, 84, before, { id: "from", cw: 66, rh: 48, bar: 3 }),
  small_arrow(180, 180, 180, 242, { part: "ops" }, 14),
  text(210, 211, ops, { part: "ops", at: "start" }),
  matrix(340, 338, after, {
    id: "to",
    cw: 66,
    rh: 48,
    bar: 3,
    teal: (i, j) => before[i][j] !== after[i][j],
  }),
];
const first = [
  [1, 1, 0, 1, 0, 0],
  [1, 2, 1, 0, 1, 0],
  [0, 1, 2, 0, 0, 1],
];
const second = [
  [1, 1, 0, 1, 0, 0],
  [0, 1, 1, -1, 1, 0],
  [0, 0, 1, 1, -1, 1],
];
const third = [
  [1, 0, 0, 3, -2, 1],
  [0, 1, 0, -2, 2, -1],
  [0, 0, 1, 1, -1, 1],
];

const lesson: Lesson = {
  id: "matrix-inverse",
  course: "Math 1227",
  title: "Adjoint and inverse of a matrix",
  topics: ["Adjoint and inverse of a matrix"],
  asked:
    "In every final from 2014 to 2021 and in 2024, for 3 to 6 marks. In the class tests of 2022, 2023 and 2024 an inverse with its check brought 10 marks.",
  recap: "write",
  stages: {
    flat: {
      label:
        "Two dashed squares. One matrix makes a tilted box of its square. The other one presses its square flat, to a single line.",
      draw: flat,
    },
    cross: {
      label:
        "A matrix with the first row and the second column struck out. Four numbers are left. Beside it a board of signs, plus and minus in turn.",
      draw: cross,
    },
    flipped: {
      label: "The matrix of the cofactors, and its transpose: the adjoint.",
      draw: flipped,
    },
    stepOne: {
      label:
        "The matrix and the identity side by side. After R2 minus R1 and R3 minus R2 there are zeros below the diagonal on the left.",
      draw: below(first, second, "R_2 − R_1, then R_3 − R_2"),
    },
    stepTwo: {
      label:
        "After R2 minus R3 and R1 minus R2 the identity stands on the left, and the inverse on the right.",
      draw: below(second, third, "R_2 − R_3, then R_1 − R_2"),
    },
    result: {
      steps: [
        "$|A| = 1\\cdot2 + 2\\cdot2 + 0\\cdot(-2) = 6$",
        "$A^{-1} = \\dfrac16\\begin{bmatrix}2&-6&2\\\\2&3&-1\\\\-2&3&1\\end{bmatrix}$",
        "Check: $A\\,(\\text{adj}\\,A) = \\begin{bmatrix}6&0&0\\\\0&6&0\\\\0&0&6\\end{bmatrix}$",
      ],
    },
    exists: {
      steps: [
        "If $AB = I$, then $|A|\\,|B| = 1$. So $|A| \\ne 0$",
        "If $|A| \\ne 0$, take $B = \\dfrac{1}{|A|}\\,\\text{adj}\\,A$",
        "$A\\,(\\text{adj}\\,A) = (\\text{adj}\\,A)\\,A = |A|\\,I$, so $AB = BA = I$",
      ],
    },
    proofs: {
      steps: [
        "Only one: if $AB = I$ and $CA = I$, then",
        "$C = CI = C(AB) = (CA)B = IB = B$",
        "Product: $(AB)(B^{-1}A^{-1}) = AIA^{-1} = I$",
        "So $(AB)^{-1} = B^{-1}A^{-1}$",
      ],
    },
    write: {
      steps: [
        "$|A|$ first. If it is 0, there is no inverse",
        "Nine cofactors with their signs",
        "Transpose them: that is adj $A$",
        "$A^{-1} = \\dfrac{\\text{adj}\\,A}{|A|}$. Check $AA^{-1} = I$",
        "Or: $[A\\,|\\,I]$ to $[I\\,|\\,A^{-1}]$, with rows only",
      ],
    },
  },
  scenes: [
    {
      id: "undo",
      title: "A way back",
      lines: [
        {
          say: "A matrix moves the points of the plane. Its inverse brings each point back.",
          cue: "flat:good",
          formula: "AA^{-1} = A^{-1}A = I",
        },
        {
          say: "This matrix presses the whole square onto a line. Many points land in one place, so there is no way back.",
          cue: "flat:flat",
          formula: "",
        },
        {
          say: "Its determinant is zero. We call it singular. A has an inverse exactly when its determinant is not zero.",
          text: "Its determinant is zero. We call it **singular**. $A$ has an inverse exactly when $|A| \\ne 0$.",
          cue: "flat:good,flat",
        },
        {
          say: "For two rows it is short: swap the diagonal, change the other two signs, and divide by the determinant.",
          cue: "flat:good",
          formula:
            "\\begin{bmatrix}a&b\\\\c&d\\end{bmatrix}^{-1} = \\dfrac{1}{ad-bc}\\begin{bmatrix}d&-b\\\\-c&a\\end{bmatrix}",
        },
      ],
    },
    {
      id: "adjoint",
      title: "With the adjoint",
      lines: [
        {
          say: "For three rows, find the cofactors. Strike out the row and the column of an element. The small determinant is left.",
          cue: "cross:A,strike",
        },
        {
          say: "Give it the sign of its place. Here it is minus: minus the bracket zero minus two, so plus two.",
          text: "Give it the sign of its place. Here it is minus, so the cofactor is $+2$.",
          cue: "cross:strike,A21,A23,A31,A33,s12",
          formula: "A_{12} = -(0\\cdot3 - 1\\cdot2) = 2",
        },
        {
          say: "Do it nine times. Then transpose the cofactors. This is the adjoint. Many forget to transpose.",
          cue: "flipped:C,J",
          formula: "\\text{adj}\\,A = [A_{ij}]^T",
        },
        {
          say: "The determinant is the first row times its own cofactors. Divide the adjoint by it.",
          cue: "result:2",
          formula: "A^{-1} = \\dfrac{\\text{adj}\\,A}{|A|}",
        },
        {
          say: "Always check. A times the adjoint has to give the determinant on the diagonal, and zeros beside it.",
          text: "Always check. $A$ times the adjoint has to give the determinant on the diagonal, and zeros beside it.",
          cue: "result:3",
        },
      ],
      stop: {
        question:
          "What is the inverse of $\\begin{bmatrix}3&5\\\\1&2\\end{bmatrix}$?",
        say: "What is the inverse of this matrix?",
        choices: [
          "$\\begin{bmatrix}2&-5\\\\-1&3\\end{bmatrix}$",
          "$\\begin{bmatrix}2&-1\\\\-5&3\\end{bmatrix}$",
          "$\\begin{bmatrix}-3&5\\\\1&-2\\end{bmatrix}$",
          "$\\begin{bmatrix}\\frac13&\\frac15\\\\1&\\frac12\\end{bmatrix}$",
        ],
        answer: 0,
        because:
          "$|A| = 6 - 5 = 1$. Swap 3 and 2, and change the signs of 5 and 1. In the second one the cofactors are not transposed.",
      },
    },
    {
      id: "rows",
      title: "With row operations",
      lines: [
        {
          say: "The other way needs no cofactors. Write the identity beside the matrix.",
          cue: "stepOne:from",
          formula: "[A\\,|\\,I] \\;\\to\\; [I\\,|\\,A^{-1}]",
        },
        {
          say: "Now work with whole rows. First make zeros below the diagonal.",
          cue: "stepOne:ops,to",
        },
        {
          say: "Then make zeros above it, from the bottom to the top.",
          cue: "stepTwo:ops,to",
        },
        {
          say: "The identity has moved to the left. What stands on the right is the inverse.",
          cue: "stepTwo:to",
        },
      ],
      stop: {
        question: "$AX = B$, and $A$ has an inverse. What is $X$?",
        say: "A times X equals B, and A has an inverse. What is X?",
        choices: ["$BA^{-1}$", "$A^{-1}B$", "$B/|A|$", "$AB^{-1}$"],
        answer: 1,
        because:
          "Multiply both sides by $A^{-1}$ from the left: $A^{-1}AX = A^{-1}B$. From the right it would not meet $A$.",
      },
    },
    {
      id: "proofs",
      title: "Three short proofs",
      lines: [
        {
          say: "When does an inverse exist? If there is one, the product of the determinants is one, so none of them is zero.",
          cue: "exists:1",
          formula: "",
        },
        {
          say: "The other way round, if the determinant is not zero, the adjoint gives the inverse at once.",
          cue: "exists:3",
        },
        {
          say: "There is only one inverse. Put A B in place of the identity, and move the brackets.",
          text: "There is only one inverse. Put $AB$ in place of the identity, and move the brackets.",
          cue: "proofs:2",
        },
        {
          say: "And the inverse of a product turns the order around, like socks and shoes: what goes on last comes off first.",
          cue: "proofs:4",
          formula: "(AB)^{-1} = B^{-1}A^{-1}",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Start with the determinant. If it is zero, say so and stop.",
          cue: "write:1",
        },
        {
          say: "Then the nine cofactors, the transpose, and the division.",
          cue: "write:4",
          formula: "A^{-1} = \\dfrac{\\text{adj}\\,A}{|A|}",
        },
        {
          say: "When the question says elementary transformations, use rows on A and I together.",
          text: "When the question says elementary transformations, use rows on $[A\\,|\\,I]$ together.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const two = rand.of([
      [
        [5, 2],
        [7, 3],
      ],
      [
        [4, 7],
        [1, 2],
      ],
      [
        [3, 4],
        [5, 7],
      ],
    ]);
    const [[a, b], [c, d]] = two;
    const three = rand.of([
      [
        [1, 2, 3],
        [2, 0, 1],
        [1, 1, 4],
      ],
      [
        [2, 1, 1],
        [0, 3, 2],
        [1, 4, 1],
      ],
      [
        [1, 0, 2],
        [3, 1, 1],
        [2, 4, 1],
      ],
    ]);
    const [i, j] = rand.of([
      [0, 1],
      [1, 0],
      [1, 2],
      [2, 1],
    ]);
    const rowsLeft = [0, 1, 2].filter((k) => k !== i);
    const colsLeft = [0, 1, 2].filter((k) => k !== j);
    const small = rowsLeft.map((r) => colsLeft.map((s) => three[r][s]));
    const minor = small[0][0] * small[1][1] - small[0][1] * small[1][0];

    const [p, q, r] = rand.of([
      [2, 3, 6],
      [4, 2, 6],
      [5, 2, 4],
    ]);
    const det = rand.of([2, 4, 5]);
    const c21 = det * rand.of([3, -2]);
    const c12 = det * rand.of([1, 4]);
    return [
      choice(
        rand,
        `What is the inverse of $${mat(two)}$?`,
        [
          `$${mat([
            [d, -b],
            [-c, a],
          ])}$`,
          `$${mat([
            [d, b],
            [c, a],
          ])}$`,
          `$${mat([
            [-a, b],
            [c, -d],
          ])}$`,
          `$${mat([
            [a, -b],
            [-c, d],
          ])}$`,
        ],
        `$|A| = ${a * d} - ${b * c} = 1$. The diagonal is swapped, and the other two change their signs.`,
      ),
      number(
        `$A = ${mat(three)}$. What is the cofactor $A_{${i + 1}${j + 1}}$?`,
        cofactor(three, i, j),
        "",
        `Strike out row ${i + 1} and column ${j + 1}: $${small[0][0]}\\cdot${small[1][1]} - ${small[0][1]}\\cdot${small[1][0]} = ${minor}$. The sign of this place is $-$, so $A_{${i + 1}${j + 1}} = ${cofactor(three, i, j)}$.`,
      ),
      number(
        `For which $k$ has $\\begin{bmatrix}k&${p}\\\\${q}&${r}\\end{bmatrix}$ no inverse? Round to two decimals if needed.`,
        (p * q) / r,
        "",
        `The determinant must be zero: $${r}k - ${p * q} = 0$, so $k = ${Number(((p * q) / r).toFixed(2))}$.`,
      ),
      number(
        `$|A| = ${det}$, and two cofactors are $A_{12} = ${c12}$ and $A_{21} = ${c21}$. What stands in row 1, column 2 of $A^{-1}$?`,
        c21 / det,
        "",
        `The cofactors are transposed, so row 1, column 2 holds $A_{21}$: $${c21} / ${det} = ${c21 / det}$. $A_{12}$ goes to row 2, column 1.`,
      ),
      sort(
        rand,
        "You reduce $[A\\,|\\,I]$ to find $A^{-1}$. Is this step allowed?",
        {
          Allowed: [
            "Swap $R_1$ and $R_3$",
            "$R_2 - 4R_1$",
            "Multiply $R_3$ by $\\frac12$",
          ],
          "Not allowed": [
            "Multiply $R_2$ by 0",
            "$C_2 - C_1$",
            "Swap two columns of $A$",
          ],
        },
        "Each row step multiplies both sides from the left by the same matrix. A column step breaks this, and a row of zeros can't be undone.",
      ),
      choice(
        rand,
        "$A$, $B$ and $C$ have inverses. What is $(ABC)^{-1}$?",
        [
          "$C^{-1}B^{-1}A^{-1}$",
          "$A^{-1}B^{-1}C^{-1}$",
          "$B^{-1}A^{-1}C^{-1}$",
          "$CBA$",
        ],
        "$ABC\\,C^{-1}B^{-1}A^{-1}$: the inner pairs vanish one after the other. That only works in the turned order.",
      ),
      order(
        rand,
        "Find $A^{-1}$ with the adjoint. What comes first?",
        [
          "Find $|A|$ and see that it is not zero",
          "Find the nine cofactors",
          "Transpose the matrix of the cofactors",
          "Divide each element by $|A|$",
          "Multiply $A$ by the result to check it",
        ],
        "If the determinant were zero, the other steps would be for nothing.",
      ),
    ];
  },
  written: [
    (rand) => {
      const M = rand.of([
        [
          [2, 1, 1],
          [1, 0, 2],
          [1, 3, 1],
        ],
        [
          [1, 2, -1],
          [3, 1, 0],
          [2, 1, 1],
        ],
        [
          [1, 1, 2],
          [2, 1, 3],
          [1, 3, 2],
        ],
      ]);
      const det = det3(M);
      const adj = adjoint(M);
      const cofs = turned(adj);
      return {
        ask: `Find the adjoint of $A = ${mat(M)}$, and with it $A^{-1}$. Check your result.`,
        guide: [
          [
            2,
            `The cofactors, row by row: $${cofs.map((row) => row.join(",\\;")).join("$; $")}$`,
          ],
          [1, `Transposed: adj $A = ${mat(adj)}$`],
          [
            1,
            `$|A| = ${M[0].map((v, k) => `${inB(v)}\\cdot${inB(cofs[0][k])}`).join(" + ")} = ${det}$`,
          ],
          [
            1,
            `$A^{-1} = ${det === 1 ? "" : `${det < 0 ? "-" : ""}\\dfrac{1}{${Math.abs(det)}}`}${mat(adj)}$`,
          ],
          [
            1,
            `Check: $A\\,(\\text{adj}\\,A) = ${sum([[det, "I"]])}$, so $AA^{-1} = I$`,
          ],
        ],
      };
    },
    () => ({
      ask: "(i) Prove that a square matrix $A$ has an inverse if and only if $|A| \\ne 0$. (ii) Prove that it has only one. (iii) Prove that the adjoint of a symmetric matrix is symmetric.",
      guide: [
        [
          1,
          "(i) If $B$ is the inverse, then $AB = I$, so $|A|\\,|B| = |I| = 1$, and $|A| \\ne 0$",
        ],
        [
          2,
          "If $|A| \\ne 0$, then $A\\,(\\text{adj}\\,A) = (\\text{adj}\\,A)\\,A = |A|\\,I$ shows that $B = \\frac{1}{|A|}\\,\\text{adj}\\,A$ gives $AB = BA = I$",
        ],
        [
          1,
          "(ii) If $B$ and $C$ are both inverses, then $C = CI = C(AB) = (CA)B = IB = B$",
        ],
        [
          2,
          "(iii) Strike out row $i$ and column $j$, or row $j$ and column $i$. When $A^T = A$, what is left is one matrix and its transpose, with the same determinant. The sign $(-1)^{i+j}$ is the same too. So $A_{ij} = A_{ji}$, and the adjoint is symmetric",
        ],
      ],
    }),
  ],
  past: {
    test: [
      "3bbc8880-100d-4bd4-a47b-6521d1e23e91",
      "d57750b0-1487-4450-9b71-0556f0565bb4",
      "49d1936a-1aa8-4af2-b74e-e62a3888df88",
      "b3bc4f0c-2814-4672-b233-8532612d4ebc",
    ],
    final: [
      "a8746254-1968-425d-b78b-f3e483c94baa",
      "47217de6-66a8-49b2-be3d-477e8e69b88f",
      "b0aa8ef5-196a-48d4-bc51-6065562227ab",
      "25a920e6-faab-411b-bfaa-2f77b0414092",
      "91f2b8e9-8907-41bb-a08c-67a969dd5770",
      "93875e29-edb3-4082-95b7-c7af8f10ba1d",
    ],
  },
};
export default lesson;
