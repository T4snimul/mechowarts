import { line, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { change, mat, matrix } from "./parts-math1227-b";

const A = [
  [2, 1, 3, 4],
  [1, 1, 1, 2],
  [3, 1, 5, 6],
  [4, 3, 5, 8],
];
const swapped = [A[1], A[0], A[2], A[3]];
const rows = [
  [1, 1, 1, 2],
  [0, -1, 1, 0],
  [0, -2, 2, 0],
  [0, -1, 1, 0],
];
const columns = [[1, 0, 0, 0], ...rows.slice(1)];
const second = [
  [1, 0, 0, 0],
  [0, 1, -1, 0],
  [0, 0, 0, 0],
  [0, 0, 0, 0],
];
const done = [
  [1, 0, 0, 0],
  [0, 1, 0, 0],
  [0, 0, 0, 0],
  [0, 0, 0, 0],
];

const shape = [
  matrix(300, 210, done, {
    id: "N",
    cw: 84,
    rh: 74,
    teal: (i, j) => i < 2 && j < 2,
  }),
  line(300, 62, 300, 358, { part: "cut", tone: "soft", dashed: true }),
  line(132, 210, 468, 210, { part: "cut", tone: "soft", dashed: true }),
  text(520, 136, "I_2", {
    part: "cut N11 N12 N21 N22",
    tone: "action",
    at: "start",
  }),
];

/** Rows of a matrix with rank 2 or 3, whose steps have only ones to divide by. */
const make = (
  [a, b, c]: number[],
  [d, e]: number[],
  f: number,
  [k2, k3, k4]: number[],
  [m3, m4]: number[],
  third: number,
) => {
  const r1 = [1, a, b, c];
  const r2 = [0, 1, d, e];
  const r3 = [0, 0, third, third * f];
  const mix = (k: number, m: number, n: number) =>
    r1.map((v, i) => k * v + m * r2[i] + n * r3[i]);
  const M = [r1, mix(k2, 1, 0), mix(k3, m3, 1), mix(k4, m4, 0)];
  return {
    M,
    below: [r1, r2, mix(0, m3, 1), mix(0, m4, 0)],
    clear: [[1, 0, 0, 0], r2, mix(0, m3, 1), mix(0, m4, 0)],
    next: [[1, 0, 0, 0], [0, 1, 0, 0], r3, [0, 0, 0, 0]],
    end: [
      [1, 0, 0, 0],
      [0, 1, 0, 0],
      [0, 0, third, 0],
      [0, 0, 0, 0],
    ],
    rank: 2 + third,
  };
};
const times = (k: number, name: string) =>
  `${k < 0 ? "+" : "-"} ${Math.abs(k) === 1 ? "" : Math.abs(k)}${name}`;

const lesson: Lesson = {
  id: "normal-form",
  course: "Math 1227",
  title: "Normal form of a matrix",
  topics: ["Normal and canonical forms"],
  asked:
    "In the finals of 2014, 2018 to 2022 and 2024, for 5 or 6 marks, and in the class test of 2024 for 10. The question is always the same: reduce a matrix with four rows to normal form, and read off its rank.",
  recap: "write",
  stages: {
    shape: {
      label:
        "A matrix with four rows and columns in normal form. The block at the top left is the identity with two rows. All other elements are zero.",
      draw: shape,
    },
    one: {
      label:
        "The first two rows are swapped, so that a one stands at the top left.",
      draw: change(A, swapped, ["R_1 ↔ R_2"], { cw: 50 }),
    },
    two: {
      label:
        "Multiples of the first row are taken from the other three. The first column is now one, zero, zero, zero.",
      draw: change(swapped, rows, ["R_2 − 2R_1", "R_3 − 3R_1", "R_4 − 4R_1"], {
        cw: 50,
      }),
    },
    three: {
      label:
        "Multiples of the first column are taken from the other three. The first row is now one, zero, zero, zero.",
      draw: change(rows, columns, ["C_2 − C_1", "C_3 − C_1", "C_4 − 2C_1"], {
        cw: 50,
      }),
    },
    four: {
      label:
        "The second row clears the third and the fourth. Then its sign is changed. Two rows of zeros are left.",
      draw: change(columns, second, ["R_3 − 2R_2", "R_4 − R_2", "−1 · R_2"], {
        cw: 50,
      }),
    },
    five: {
      label:
        "The second column is added to the third. The identity with two rows is left, and zeros.",
      draw: change(second, done, ["C_3 + C_2"], { cw: 50 }),
    },
    forms: {
      points: [
        "$\\begin{bmatrix}I_r&O\\\\O&O\\end{bmatrix}$: zeros on the right and below",
        "$\\begin{bmatrix}I_r&O\\end{bmatrix}$: the rank is the number of rows",
        "$\\begin{bmatrix}I_r\\\\O\\end{bmatrix}$: the rank is the number of columns",
        "$I_r$: a square matrix with $|A| \\ne 0$",
      ],
    },
    meaning: {
      steps: [
        "At least one minor of the order $r$ is not zero",
        "Every minor of the order $r+1$ is zero",
        "Then the rank of the matrix is $r$",
      ],
    },
    compare: {
      head: ["", "Echelon form", "Normal form"],
      rows: [
        ["steps", "rows only", "rows and columns"],
        ["looks like", "stairs of zeros", "$I_r$ and zeros"],
        ["solves equations", "yes", "no"],
        ["rank", "rows left", "size of $I_r$"],
      ],
    },
    write: {
      steps: [
        "Get a 1 at the top left: swap, or divide",
        "Clear the column below it with **rows**",
        "Clear the row beside it with **columns**",
        "Go one step down the diagonal, and do the same",
        "Write $A \\sim \\begin{bmatrix}I_r&O\\\\O&O\\end{bmatrix}$, so $\\rho(A) = r$",
      ],
    },
  },
  scenes: [
    {
      id: "shape",
      title: "The simplest form",
      lines: [
        {
          say: "How simple can a matrix become? Ones along the start of the diagonal, and zeros everywhere else.",
          cue: "shape",
        },
        {
          say: "This is the normal form, also called canonical form. The size of the identity in it is the rank.",
          text: "This is the **normal form**, also called canonical form. The size of the identity in it is the rank.",
          cue: "shape:cut,N11,N12,N21,N22",
          formula:
            "A \\sim \\begin{bmatrix}I_r&O\\\\O&O\\end{bmatrix},\\quad \\rho(A) = r",
        },
        {
          say: "The question often starts with this definition. A minor is the determinant of a smaller square inside the matrix.",
          cue: "meaning",
          formula: "",
        },
        {
          say: "For the rank, you may use the three row operations, and the same three with columns. None of them changes it.",
          cue: "compare:2",
        },
      ],
    },
    {
      id: "first",
      title: "The first corner",
      lines: [
        {
          say: "Start with the top left corner. We want a one there. Here the second row has one, so swap.",
          cue: "one",
        },
        {
          say: "If there is no one, take one row from another, or divide. Subtracting often saves you from fractions.",
          cue: "one:from",
        },
        {
          say: "Use the first row to make zeros below the one.",
          cue: "two:ops,to",
        },
        {
          say: "Now columns. Use the first column to make zeros beside the one. Nothing else changes, because the rest of this column is zero.",
          cue: "three:ops,to",
        },
      ],
      stop: {
        question:
          "The first row is $[1\\;\\;0\\;\\;{-3}\\;\\;2]$, and the rest of column 1 is zero. How do you clear the $-3$?",
        say: "The first row is one, zero, minus three, two, and the rest of the first column is zero. How do you clear the minus three?",
        choices: [
          "$C_3 + 3C_1$",
          "$C_3 - 3C_1$",
          "$R_1 + 3R_3$",
          "$C_1 + 3C_3$",
        ],
        answer: 0,
        because:
          "$-3 + 3\\cdot1 = 0$, and the zeros below $C_1$ change nothing else. $C_1 + 3C_3$ changes the first column and leaves the $-3$.",
      },
    },
    {
      id: "second",
      title: "Down the diagonal",
      lines: [
        {
          say: "The first row and column are finished. Take the next place on the diagonal, and do the same.",
          cue: "four:from",
        },
        {
          say: "The second row clears the two rows below it. Then change its sign, so that a one stands on the diagonal.",
          cue: "four:ops,to",
        },
        {
          say: "Add the second column to the third. Then the second row is clear too.",
          cue: "five:ops,to",
        },
        {
          say: "Two ones are left, so the rank is two.",
          cue: "five:to",
          formula:
            "A \\sim \\begin{bmatrix}I_2&O\\\\O&O\\end{bmatrix},\\quad \\rho(A) = 2",
        },
      ],
    },
    {
      id: "forms",
      title: "Other shapes, and a warning",
      lines: [
        {
          say: "Depending on the matrix, the zeros on the right or below can be missing. So there are four shapes.",
          cue: "forms",
          formula: "",
        },
        {
          say: "Careful: when you solve equations or look for an inverse, use rows only. A column step would mix the unknowns.",
          cue: "compare",
        },
        {
          say: "Two matrices of the same order with the same rank have the same normal form. They are called equivalent.",
          text: "Two matrices of the same order with the same rank have the same normal form. They are called **equivalent**, $A \\sim B$.",
          cue: "compare:4",
        },
      ],
      stop: {
        question:
          "A $3\\times4$ matrix has the rank 3. What is its normal form?",
        say: "A matrix has three rows, four columns and the rank three. What is its normal form?",
        choices: [
          "$\\begin{bmatrix}I_3&O\\end{bmatrix}$",
          "$\\begin{bmatrix}I_3\\\\O\\end{bmatrix}$",
          "$I_3$",
          "$I_4$",
        ],
        answer: 0,
        because:
          "$I_3$ fills all three rows, and one column of zeros is left on the right. The operations never change the order $3\\times4$.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Get a one at the top left. A swap is better than fractions.",
          cue: "write:1",
        },
        {
          say: "Clear the column with rows, and the row with columns. Write each step beside the arrow.",
          cue: "write:3",
        },
        {
          say: "Go down the diagonal, until only ones and zeros are left. Then name the rank.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const full = rand.of([0, 1]);
    const some = make(
      rand.of([
        [2, -1, 3],
        [1, 3, -2],
      ]),
      rand.of([
        [2, -1],
        [-1, 3],
      ]),
      2,
      rand.of([
        [2, 1, 3],
        [3, 2, 1],
      ]),
      [2, -1],
      full,
    );
    const [m, n, r] = rand.of([
      [3, 4, 2],
      [4, 3, 2],
      [3, 5, 1],
    ]);
    const block = (rank: number, high = m, wide = n) =>
      `$${mat(
        Array.from({ length: high }, (_, i) =>
          Array.from({ length: wide }, (_, j) => (i === j && i < rank ? 1 : 0)),
        ),
      )}$`;
    const [a, b] = rand.of([
      [2, 6],
      [3, -12],
      [4, 20],
    ]);
    return [
      number(
        `Reduce $${mat(some.M)}$ to normal form $\\begin{bmatrix}I_r&O\\\\O&O\\end{bmatrix}$. What is $r$?`,
        some.rank,
        "",
        `Clear column 1 with $R_1$ and row 1 with $C_1$. $${mat(some.clear)}$ is left. Do the same at the second place: ${full ? "the third row is not zero yet, and it gives one more 1" : "rows 3 and 4 become zero"}. So $r = ${some.rank}$.`,
      ),
      choice(
        rand,
        `A $${m}\\times${n}$ matrix has the rank ${r}. What is its normal form?`,
        [block(r), block(r + 1), block(r, n, m), block(r === 1 ? 3 : 1)],
        `The order stays $${m}\\times${n}$, and the rank gives the number of ones: ${r}.`,
      ),
      number(
        `The first column is $[1, 0, 0]^T$, and the first row is $[1\\;\\;${a}\\;\\;${b}]$. You clear the last element with $C_3 + kC_1$. What is $k$?`,
        -b,
        "",
        `$${b} + k\\cdot1 = 0$, so $k = ${-b}$.`,
      ),
      sort(
        rand,
        "Where may you use this step?",
        {
          "For the rank and for equations": [
            "$R_1 \\leftrightarrow R_3$",
            "$R_2 - 5R_1$",
            "$\\frac13R_2$",
          ],
          "Only for the rank": ["$C_2 - C_1$", "$C_1 \\leftrightarrow C_4$"],
          Never: ["$0\\cdot R_3$"],
        },
        "Rows are equations, so row steps keep the solutions. Columns belong to the unknowns. A factor 0 can't be undone, and it can lower the rank.",
      ),
      choice(
        rand,
        "When are two matrices equivalent, $A \\sim B$?",
        [
          "Same order and same rank",
          "Same determinant",
          "Same number of zeros",
          "Same first row and column",
        ],
        "Then both have the same normal form, and elementary steps lead from one to the other.",
      ),
      order(
        rand,
        "Reduce a matrix to normal form. What comes first?",
        [
          "Swap rows, so that a 1 stands at the top left",
          "Make zeros below it with row operations",
          "Make zeros beside it with column operations",
          "Do the same at the next place of the diagonal",
          "Read the rank from the size of the identity",
        ],
        "When the column below the 1 is clear first, the column steps change nothing but the first row.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [k2, k3, k4] = rand.of([
        [2, 3, 1],
        [3, 1, 2],
        [2, -1, 4],
      ]);
      const [m3, m4] = [2, -1];
      const top = rand.of([
        [2, 1, -1],
        [-1, 2, 3],
        [3, -2, 1],
      ]);
      const [d, e] = rand.of([
        [2, 1],
        [-3, 2],
      ]);
      const s = make(top, [d, e], 2, [k2, k3, k4], [m3, m4], rand.of([0, 1]));
      return {
        ask: `Define the rank of a matrix. Reduce $A = ${mat(s.M)}$ to normal form, and find its rank.`,
        guide: [
          [
            1,
            "The rank is $r$ when at least one minor of the order $r$ is not zero, and every minor of the order $r+1$ is zero",
          ],
          [
            1,
            `$R_2 ${times(k2, "R_1")}$, $R_3 ${times(k3, "R_1")}$, $R_4 ${times(k4, "R_1")}$: $${mat(s.below)}$`,
          ],
          [
            1,
            `$C_2 ${times(top[0], "C_1")}$, $C_3 ${times(top[1], "C_1")}$, $C_4 ${times(top[2], "C_1")}$: $${mat(s.clear)}$`,
          ],
          [
            1,
            `$R_3 ${times(m3, "R_2")}$, $R_4 ${times(m4, "R_2")}$, $C_3 ${times(d, "C_2")}$, $C_4 ${times(e, "C_2")}$: $${mat(s.next)}$`,
          ],
          [
            1,
            s.rank === 3
              ? `$C_4 - 2C_3$: $${mat(s.end)} = \\begin{bmatrix}I_3&O\\\\O&O\\end{bmatrix}$, so $\\rho(A) = 3$`
              : "This is $\\begin{bmatrix}I_2&O\\\\O&O\\end{bmatrix}$, so $\\rho(A) = 2$",
          ],
        ],
      };
    },
  ],
  past: {
    test: ["7b7731bf-dfdc-4c96-bab0-099f1c632be1"],
    final: [
      "5dd08cd7-aabd-42a6-bc1d-d27305b8ff74",
      "8000b975-3afd-45c6-8c74-483e380a5b23",
      "0aaa473e-96e6-44fe-a7f5-0f62edf574e0",
      "1123de64-2c3e-4041-9a71-38390dceede8",
      "d37d8734-ddf5-44e4-8155-312c77278e38",
    ],
  },
};
export default lesson;
