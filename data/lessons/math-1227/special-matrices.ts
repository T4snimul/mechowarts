import { arrow, path, placeIn, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  cut,
  evenFrame,
  mat,
  matrix,
  tex,
  traced,
  turned,
} from "./parts-math1227-b";

const A23 = [
  [1, 5, 2],
  [4, 0, 7],
];
const flip = [
  matrix(180, 200, A23, { id: "A", cw: 66, rh: 62 }),
  arrow(320, 200, 400, 200),
  matrix(510, 200, turned(A23), { id: "T", cw: 66, rh: 62, teal: () => true }),
  text(180, 350, "A", { part: "A" }),
  text(510, 350, "A^T", { part: "T", tone: "action" }),
];

const whole = [
  [2, 5, 1],
  [3, 4, 0],
  [7, 2, 6],
];
const part = (sign: number) =>
  whole.map((row, i) => row.map((v, j) => (v + sign * whole[j][i]) / 2 + 0));
const halves = [
  matrix(100, 190, whole, { id: "A", cw: 52, rh: 56 }),
  text(220, 190, "="),
  matrix(340, 190, part(1), { id: "S", cw: 52, rh: 56 }),
  text(460, 190, "+"),
  matrix(580, 190, part(-1), {
    id: "K",
    cw: 52,
    rh: 56,
    teal: () => true,
  }),
  text(340, 320, "symmetric", { part: "S" }),
  text(580, 320, "skew", { part: "K", tone: "action" }),
];

const hermitian = [
  matrix(
    180,
    190,
    [
      ["2", "3 + i"],
      ["3 − i", "5"],
    ],
    { id: "H", cw: 110, rh: 80, teal: (i, j) => i !== j },
  ),
  matrix(
    510,
    190,
    [
      ["2i", "3 + i"],
      ["−3 + i", "0"],
    ],
    { id: "K", cw: 120, rh: 80, teal: (i, j) => i !== j },
  ),
  text(180, 320, "Hermitian", { part: "H" }),
  text(510, 320, "skew-Hermitian", { part: "K" }),
];

const angle = 0.6;
const round = evenFrame(330, 235, 160, [-1.3, 1.3], [-0.6, 1.2]);
const at = placeIn(round);
const axes = [
  arrow(...at(0, 0), ...at(1, 0), { part: "old", tone: "soft" }),
  arrow(...at(0, 0), ...at(0, 1), { part: "old", tone: "soft" }),
  arrow(...at(0, 0), ...at(Math.cos(angle), Math.sin(angle)), {
    part: "c1",
    tone: "action",
  }),
  arrow(...at(0, 0), ...at(-Math.sin(angle), Math.cos(angle)), {
    part: "c2",
    tone: "action",
  }),
  traced(round, (t) => [0.4 * Math.cos(t), 0.4 * Math.sin(t)], 0, angle, {
    part: "c1 old",
  }),
  path(
    `M${at(0.14 * Math.cos(angle), 0.14 * Math.sin(angle)).join(" ")}L${at(0.14 * (Math.cos(angle) - Math.sin(angle)), 0.14 * (Math.cos(angle) + Math.sin(angle))).join(" ")}L${at(-0.14 * Math.sin(angle), 0.14 * Math.cos(angle)).join(" ")}`,
    { part: "c1 c2" },
  ),
  text(...at(0.53, 0.15), "θ", { part: "c1 old" }),
  text(at(0.86, 0)[0], at(0, 0.62)[1], "(cos θ, sin θ)", {
    part: "c1",
    tone: "action",
    at: "start",
    small: true,
  }),
  text(at(-0.6, 0)[0], at(0, 0.94)[1], "(−sin θ, cos θ)", {
    part: "c2",
    tone: "action",
    at: "end",
    small: true,
  }),
];

const lesson: Lesson = {
  id: "special-matrices",
  course: "Math 1227",
  title: "Transpose: symmetric, Hermitian, orthogonal",
  topics: ["Transpose"],
  asked:
    "In the finals of 2015, 2016, 2018 and every year from 2020 to 2024, for 2 to 5 marks, often as two parts of one question. Class tests of 2022 and 2023 asked it too.",
  recap: "write",
  stages: {
    flip: {
      label:
        "A matrix with two rows and three columns, and its transpose with three rows and two columns. The first row has become the first column.",
      draw: flip,
    },
    halves: {
      label:
        "A square matrix as the sum of two. The first is the same on both sides of its diagonal. The second has opposite signs there, and zeros on the diagonal.",
      draw: halves,
    },
    hermitian: {
      label:
        "Two complex matrices. In the Hermitian one the diagonal is real, and the other two elements are conjugates. In the skew-Hermitian one the diagonal holds two i and zero.",
      draw: hermitian,
    },
    axes: {
      label:
        "The two unit arrows of the axes, turned by theta. They still have the length one and a right angle between them.",
      draw: axes,
    },
    reverse: {
      steps: [
        "Element $(i,k)$ of $(AB)^T$ is element $(k,i)$ of $AB$",
        "$= \\sum_j a_{kj}b_{ji} = \\sum_j b_{ji}a_{kj}$",
        "Row $i$ of $B^T$ holds the $b_{ji}$, column $k$ of $A^T$ the $a_{kj}$",
        "So it is element $(i,k)$ of $B^TA^T$",
      ],
    },
    unique: {
      steps: [
        "Suppose $A = P + Q$ with $P^T = P$ and $Q^T = -Q$",
        "Then $A^T = P - Q$",
        "Add: $P = \\frac12(A+A^T)$",
        "Subtract: $Q = \\frac12(A-A^T)$",
        "Both are fixed by $A$, so there is only one way",
      ],
    },
    names: {
      head: ["Name", "Condition"],
      rows: [
        ["symmetric, skew-symmetric", "$A^T = A$, $\\;A^T = -A$"],
        ["Hermitian, skew-Hermitian", "$A^* = A$, $\\;A^* = -A$"],
        ["orthogonal (real)", "$A^TA = I$"],
        ["unitary (complex)", "$A^*A = I$"],
        ["idempotent", "$A^2 = A$"],
      ],
    },
    rotation: {
      steps: [
        "$A = \\begin{bmatrix}\\cos\\theta&-\\sin\\theta\\\\ \\sin\\theta&\\cos\\theta\\end{bmatrix}$",
        "Diagonal of $A^TA$: $\\cos^2\\theta + \\sin^2\\theta = 1$",
        "Beside it: $-\\cos\\theta\\sin\\theta + \\sin\\theta\\cos\\theta = 0$",
        "So $A^TA = I$",
      ],
    },
    product: {
      steps: [
        "Given: $A^TA = I$ and $B^TB = I$",
        "$(AB)^T(AB) = B^TA^TAB$",
        "$= B^TIB = B^TB = I$",
        "So $AB$ is orthogonal",
      ],
    },
    write: {
      steps: [
        "$(AB)^T = B^TA^T$: the order turns around",
        "$A = \\frac12(A+A^T) + \\frac12(A-A^T)$",
        "$A^* = \\bar A^T$: conjugate and transpose",
        "Orthogonal: show $A^TA = I$",
        "A proof about a kind of matrix starts from its condition",
      ],
    },
  },
  scenes: [
    {
      id: "flip",
      title: "Rows become columns",
      lines: [
        {
          say: "To transpose a matrix, write its rows as columns. The first row becomes the first column.",
          cue: "flip:Ar1,Tc1",
        },
        {
          say: "Then the second row. So the order two by three becomes three by two.",
          cue: "flip:Ar2,Tc2",
          formula: "(A^T)_{ij} = a_{ji}",
        },
        {
          say: "The transpose of a product turns the order around. The proof compares one element of both sides.",
          cue: "reverse",
          formula: "(AB)^T = B^TA^T",
        },
      ],
    },
    {
      id: "halves",
      title: "Symmetric and skew-symmetric",
      lines: [
        {
          say: "A square matrix is symmetric when it equals its transpose. The diagonal works like a mirror.",
          text: "A square matrix is **symmetric** when it equals its transpose. The diagonal works like a mirror.",
          cue: "halves:S",
          formula: "A^T = A",
        },
        {
          say: "It is skew-symmetric when the mirror also changes the sign. A number on the diagonal is then minus itself, so it is zero.",
          text: "It is **skew-symmetric** when the mirror also changes the sign. A number on the diagonal is then minus itself, so it is zero.",
          cue: "halves:K",
          formula: "A^T = -A",
        },
        {
          say: "Every square matrix is the sum of one of each. Take half the sum, and half the difference, with its transpose.",
          cue: "halves:A,S,K",
          formula: "A = \\frac12(A+A^T) + \\frac12(A-A^T)",
        },
        {
          say: "Look at five and three. Their mean, four, goes to both places. Half of their difference is plus one here, and minus one there.",
          text: "Look at 5 and 3. Their mean, 4, goes to both places. Half of their difference is $+1$ here, and $-1$ there.",
          cue: "halves:A12,A21,S12,S21,K12,K21",
        },
        {
          say: "Why is there only one way? Take any such sum, transpose it, and solve for the two parts.",
          cue: "unique",
        },
      ],
      stop: {
        question:
          "$A = \\begin{bmatrix}1&8\\\\2&5\\end{bmatrix}$. What is its skew-symmetric part?",
        say: "What is the skew-symmetric part of this matrix?",
        choices: [
          "$\\begin{bmatrix}0&3\\\\-3&0\\end{bmatrix}$",
          "$\\begin{bmatrix}1&5\\\\5&5\\end{bmatrix}$",
          "$\\begin{bmatrix}0&6\\\\-6&0\\end{bmatrix}$",
          "$\\begin{bmatrix}1&3\\\\-3&5\\end{bmatrix}$",
        ],
        answer: 0,
        because:
          "$\\frac12(8-2) = 3$, and the diagonal is always 0. The second one is the symmetric part. In the third one the half is missing.",
      },
    },
    {
      id: "complex",
      title: "With complex numbers",
      lines: [
        {
          say: "With complex numbers, transpose and also take the conjugate. This is the conjugate transpose, A star.",
          text: "With complex numbers, transpose and also take the conjugate. This is the conjugate transpose, $A^*$.",
          cue: "hermitian:H",
          formula: "A^* = \\bar A^T",
        },
        {
          say: "Hermitian means that A star equals A. So a number on the diagonal is its own conjugate, and that makes it real.",
          text: "**Hermitian** means $A^* = A$. So a number on the diagonal is its own conjugate, and that makes it real.",
          cue: "hermitian:H11,H22",
          formula: "\\bar a_{ii} = a_{ii}",
        },
        {
          say: "Skew-Hermitian has a minus. There the real part of the diagonal must be zero.",
          text: "**Skew-Hermitian** means $A^* = -A$. There the real part of the diagonal must be zero.",
          cue: "hermitian:K11,K22",
          formula: "\\bar a_{ii} = -a_{ii}",
        },
        {
          say: "The Hermitian part of a matrix is found as before, with A star in place of the transpose.",
          text: "The Hermitian part of a matrix is found as before, with $A^*$ in place of $A^T$.",
          cue: "hermitian:H",
          formula: "\\frac12(A + A^*)",
        },
      ],
    },
    {
      id: "orthogonal",
      title: "Orthogonal",
      lines: [
        {
          say: "Turn the two unit arrows of the axes. They keep their length, and the right angle between them.",
          cue: "axes:old,c1,c2",
        },
        {
          say: "Write them as columns of a matrix. Then A transposed times A is the identity. Such a matrix is orthogonal.",
          text: "Write them as columns of a matrix. Then $A^TA$ is the identity. Such a matrix is **orthogonal**.",
          cue: "rotation",
          formula: "A^TA = I, \\quad A^{-1} = A^T",
        },
        {
          say: "The product of two orthogonal matrices is orthogonal too. The order turns around, and the inner pair becomes the identity.",
          cue: "product",
        },
        {
          say: "Learn these names with their conditions. They are asked as definitions.",
          cue: "names",
          formula: "",
        },
      ],
      stop: {
        question: "$A$ and $B$ are symmetric. When is $AB$ symmetric too?",
        say: "A and B are symmetric. When is A times B symmetric too?",
        choices: [
          "Always",
          "Never",
          "Exactly when $AB = BA$",
          "Only when $A = B$",
        ],
        answer: 2,
        because:
          "$(AB)^T = B^TA^T = BA$. So $(AB)^T = AB$ means $BA = AB$: they commute. $A = B$ is only one example of that.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "The transpose of a product turns the order around.",
          cue: "write:1",
        },
        {
          say: "Split a matrix into half the sum and half the difference, and check that they add up.",
          cue: "write:2",
        },
        {
          say: "For complex matrices, use the conjugate transpose.",
          cue: "write:3",
        },
        {
          say: "Start each proof from the condition in the definition.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const M = rand.of([
      [
        [3, 7, 2],
        [1, 5, 9],
        [6, 3, 4],
      ],
      [
        [2, 9, 4],
        [3, 1, 8],
        [6, 2, 5],
      ],
      [
        [4, 1, 5],
        [7, 2, 3],
        [9, 1, 6],
      ],
    ]);
    const [i, j] = rand.of([
      [0, 1],
      [0, 2],
      [1, 2],
    ]);
    const [p, q] = rand.of([
      [1, 0],
      [2, 0],
      [2, 1],
    ]);
    const [a, b, c] = rand.of([
      [3, 4, 5],
      [5, 12, 13],
      [8, 15, 17],
    ]);
    const [u, v] = rand.of([
      [4, 2],
      [6, 4],
      [2, 8],
    ]);
    return [
      number(
        `$S$ is the symmetric part of $${mat(M)}$. What stands in row ${i + 1}, column ${j + 1} of $S$?`,
        (M[i][j] + M[j][i]) / 2,
        "",
        `The mean of the two mirror places: $\\frac12(${M[i][j]} + ${M[j][i]}) = ${(M[i][j] + M[j][i]) / 2}$.`,
      ),
      number(
        `$K$ is the skew-symmetric part of $${mat(M)}$. What stands in row ${p + 1}, column ${q + 1} of $K$?`,
        (M[p][q] - M[q][p]) / 2,
        "",
        `$\\frac12(a_{${p + 1}${q + 1}} - a_{${q + 1}${p + 1}}) = \\frac12(${M[p][q]} - ${M[q][p]}) = ${(M[p][q] - M[q][p]) / 2}$. Mind which one comes first.`,
      ),
      number(
        `$\\dfrac{1}{${c}}\\begin{bmatrix}${a}&${b}\\\\-${b}&x\\end{bmatrix}$ is orthogonal. What is $x$?`,
        a,
        "",
        `The rows must be at a right angle: $${a}\\cdot(-${b}) + ${b}x = 0$, so $x = ${a}$. Then each row has the length $\\frac{1}{${c}}\\sqrt{${a * a} + ${b * b}} = 1$.`,
      ),
      choice(
        rand,
        `$A = \\begin{bmatrix}2&${u}+3i\\\\${v}-i&5\\end{bmatrix}$. What stands in row 1, column 2 of its Hermitian part?`,
        [
          `$${(u + v) / 2} + 2i$`,
          `$${(u + v) / 2} + i$`,
          `$${(u - v) / 2} + i$`,
          `$${u + v} + 4i$`,
        ],
        `$\\frac12(a_{12} + \\bar a_{21}) = \\frac12(${u} + 3i + ${v} + i) = ${(u + v) / 2} + 2i$. Don't forget the conjugate, or $+i$ becomes $-i$.`,
      ),
      sort(
        rand,
        "Which kind is it?",
        {
          Symmetric: [
            "$\\begin{bmatrix}1&4\\\\4&0\\end{bmatrix}$",
            "$\\begin{bmatrix}3&-2\\\\-2&7\\end{bmatrix}$",
          ],
          "Skew-symmetric": ["$\\begin{bmatrix}0&5\\\\-5&0\\end{bmatrix}$"],
          Neither: [
            "$\\begin{bmatrix}1&5\\\\-5&1\\end{bmatrix}$",
            "$\\begin{bmatrix}2&3\\\\1&2\\end{bmatrix}$",
          ],
        },
        "$\\begin{bmatrix}1&5\\\\-5&1\\end{bmatrix}$ has opposite signs across the diagonal, but its diagonal is not zero. So it is not skew-symmetric.",
      ),
      choice(
        rand,
        "Which number can stand on the diagonal of a skew-Hermitian matrix?",
        [`$${v}i$`, `$${v}$`, `$${u}+${v}i$`, `$-${v}$`],
        "$\\bar a_{ii} = -a_{ii}$ means that the real part is zero. So only 0 or a purely imaginary number is possible.",
      ),
      order(
        rand,
        "Prove that $AB$ is orthogonal when $A$ and $B$ are. What comes first?",
        [
          "Write $(AB)^T(AB)$",
          "Turn the order around: $B^TA^TAB$",
          "Replace $A^TA$ by $I$",
          "$B^TB = I$ is left",
        ],
        "The inner pair $A^TA$ only stands together after the order has turned around.",
      ),
    ];
  },
  written: [
    (rand) => {
      const M = rand.of([
        [
          [3, 1, 6],
          [5, 2, 4],
          [2, 8, 1],
        ],
        [
          [1, 6, 3],
          [2, 5, 7],
          [9, 1, 4],
        ],
        [
          [4, 3, 8],
          [9, 0, 2],
          [2, 6, 7],
        ],
      ]);
      const mixed = (s: number) =>
        M.map((row, i) => row.map((v, j) => cut(v + s * M[j][i])));
      const half = (s: number) => mixed(s).map((row) => row.map((v) => v / 2));
      return {
        ask: `Show that every square matrix can be written in exactly one way as the sum of a symmetric and a skew-symmetric matrix. Then do it for $A = ${mat(M)}$.`,
        guide: [
          [
            1,
            "$P = \\frac12(A+A^T)$ has $P^T = P$. $Q = \\frac12(A-A^T)$ has $Q^T = -Q$. And $P + Q = A$",
          ],
          [
            1,
            "Only one way: if $A = R + S$ with $R^T = R$, $S^T = -S$, then $A^T = R - S$. So $R = \\frac12(A+A^T) = P$ and $S = Q$",
          ],
          [1, `$A^T = ${mat(turned(M))}$, $\\;A + A^T = ${mat(mixed(1))}$`],
          [1, `$A = ${mat(half(1))} + ${mat(half(-1))}$`],
        ],
      };
    },
    () => ({
      ask: `What is an orthogonal matrix? Show that the product of two orthogonal matrices of the same order is orthogonal. Find $a$ and $b$ so that $\\frac13\\begin{bmatrix}1&2&2\\\\2&1&-2\\\\a&b&1\\end{bmatrix}$ is orthogonal.`,
      guide: [
        [1, "A real square matrix with $A^TA = I$, so $A^{-1} = A^T$"],
        [1, "$(AB)^T(AB) = B^T(A^TA)B = B^TB = I$, so $AB$ is orthogonal"],
        [
          1,
          "The rows must be at right angles: $a + 2b + 2 = 0$ and $2a + b - 2 = 0$",
        ],
        [
          1,
          `$a = 2$, $b = -2$. Check: the last row has the length $\\frac13\\sqrt{4+4+1} = ${tex(1)}$`,
        ],
      ],
    }),
  ],
  past: {
    test: [
      "2b732fdf-bd28-438a-94d8-f7f56a5152b1",
      "7f33a1f9-7a76-4e80-bd60-1c24a7e8e5a9",
    ],
    final: [
      "c4aa2bb3-180f-4f9f-81b6-0f52cfb35329",
      "aeadc453-09f5-459a-9e81-d07b427b8115",
      "c8ef4c4d-5594-4290-8347-8ffc0b58407e",
      "b06edb2f-b563-459d-8e67-b98f1c647fdc",
      "37899816-e6d8-4c21-a77e-b648adab3405",
      "1bdffb5c-7940-42b2-a1fa-4ee07acd8d66",
    ],
  },
};
export default lesson;
