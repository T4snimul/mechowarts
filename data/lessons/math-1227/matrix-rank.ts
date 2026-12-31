import { dot, line, text, type Draw } from "@/lib/lessons/draw";
import { number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { change, inB, mat, matrix } from "./parts-math1227-b";

const A = [
  [1, 2, 1, 3],
  [2, 5, 0, 4],
  [3, 7, 1, 7],
];
const A1 = [
  [1, 2, 1, 3],
  [0, 1, -2, -2],
  [0, 1, -2, -2],
];
const A2 = [
  [1, 2, 1, 3],
  [0, 1, -2, -2],
  [0, 0, 0, 0],
];

const S = [
  [1, 1, 2, 1],
  [2, 3, 1, 7],
  [3, 1, -1, 6],
];
const S1 = [
  [1, 1, 2, 1],
  [0, 1, -3, 5],
  [0, -2, -7, 3],
];
const S2 = [
  [1, 1, 2, 1],
  [0, 1, -3, 5],
  [0, 0, -13, 13],
];

/** Two lines on a small sheet: crossing, side by side, or one on the other. */
const pair = (
  x: number,
  part: string,
  first: [number, number, number, number],
  second: [number, number, number, number],
  words: string[],
): Draw => {
  const put = ([a, b, c, d]: number[]) =>
    [x + a, 200 - b, x + c, 200 - d] as [number, number, number, number];
  return [
    line(...put(first), { part }),
    line(...put(second), { part, tone: "action", dashed: part === "same" }),
    words.map((one, i) => text(x + 90, 290 + i * 34, one, { part })),
  ];
};
const lines = [
  pair(20, "one", [0, 20, 180, 130], [20, 140, 160, -10], ["one point"]),
  dot(107, 126, { part: "one" }),
  pair(250, "none", [0, 0, 180, 80], [0, 60, 180, 140], ["no point"]),
  pair(480, "same", [0, 20, 180, 120], [0, 20, 180, 120], ["all points"]),
];

const lesson: Lesson = {
  id: "matrix-rank",
  course: "Math 1227",
  title: "Rank, and when a system has a solution",
  topics: ["Rank and elementary transformations of matrices"],
  asked:
    "In the finals of 2015 to 2019 and 2022 to 2024, for 4 to 6 marks. Most ask to test a system of three equations and to solve it. A class test of 2025 gave 10 marks for it, twice.",
  recap: "write",
  stages: {
    A: {
      label:
        "A matrix with three rows and four columns. The third row is the sum of the first two.",
      draw: [matrix(340, 200, A, { id: "A", cw: 100, rh: 80 })],
    },
    stepOne: {
      label:
        "Two times the first row is taken from the second, and three times from the third. Both now begin with zero, and they are equal.",
      draw: change(A, A1, ["R_2 − 2R_1", "R_3 − 3R_1"], { cw: 58 }),
    },
    stepTwo: {
      label:
        "The second row is taken from the third. A row of zeros is left at the bottom.",
      draw: change(A1, A2, ["R_3 − R_2"], { cw: 58 }),
    },
    lines: {
      label:
        "Three pairs of lines. The first pair crosses in one point. The second pair runs side by side. The third pair lies on one line.",
      draw: lines,
    },
    systemOne: {
      label:
        "The system with its right side behind a line. Zeros are made in the first column.",
      draw: change(S, S1, ["R_2 − 2R_1", "R_3 − 3R_1"], { bar: 3, cw: 60 }),
    },
    systemTwo: {
      label:
        "A zero is made in the second column. The last row is minus 13 and 13.",
      draw: change(S1, S2, ["R_3 + 2R_2"], { bar: 3, cw: 60 }),
    },
    lambda: {
      label:
        "The last form of a system with lambda and mu. The last row holds two zeros, lambda minus 5, and mu minus 10.",
      draw: [
        matrix(
          340,
          200,
          [
            [1, 1, 1, 4],
            [0, 1, 2, 3],
            [0, 0, "λ − 5", "μ − 10"],
          ],
          {
            id: "L",
            cw: 116,
            rh: 70,
            bar: 3,
            teal: (i, j) => i === 2 && j > 1,
          },
        ),
      ],
    },
    meaning: {
      steps: [
        "Every minor of the order $r+1$ is zero",
        "At least one minor of the order $r$ is not zero",
        "Then the rank is $r$. We write $\\rho(A) = r$",
      ],
    },
    allowed: {
      points: [
        "Swap two rows: $R_1 \\leftrightarrow R_2$",
        "Multiply a row by a number that is not 0",
        "Add a multiple of one row to another: $R_2 - 2R_1$",
      ],
    },
    cases: {
      head: ["Ranks, $n$ unknowns", "Solutions"],
      rows: [
        ["$\\rho(A) \\ne \\rho(A|B)$", "none: inconsistent"],
        ["$\\rho(A) = \\rho(A|B) = n$", "exactly one"],
        ["$\\rho(A) = \\rho(A|B) < n$", "infinitely many"],
      ],
    },
    back: {
      steps: [
        "Row 3: $-13z = 13$, so $z = -1$",
        "Row 2: $y - 3z = 5$, so $y = 2$",
        "Row 1: $x + y + 2z = 1$, so $x = 1$",
        "Check in the third equation: $3 + 2 + 1 = 6$",
      ],
    },
    three: {
      head: ["$\\lambda$ and $\\mu$", "Last row", "Solutions"],
      rows: [
        ["$\\lambda \\ne 5$", "gives $z$", "one"],
        [
          "$\\lambda = 5$, $\\mu \\ne 10$",
          "$0 = \\mu - 10$, impossible",
          "none",
        ],
        ["$\\lambda = 5$, $\\mu = 10$", "$0 = 0$", "infinitely many"],
      ],
    },
    write: {
      steps: [
        "Write $[A\\,|\\,B]$",
        "Make zeros below the diagonal. Note each step beside the matrix",
        "Count the rows that are not zero: $\\rho(A)$ and $\\rho(A|B)$",
        "Equal: consistent. Not equal: no solution",
        "Solve from the last row to the first, and check",
      ],
    },
  },
  scenes: [
    {
      id: "rank",
      title: "Rows that say something new",
      lines: [
        {
          say: "Look at the third row. It is the first plus the second, so it says nothing new.",
          cue: "A:Ar3",
        },
        {
          say: "Only two rows count here. This number is the rank. It tells how many rows are independent.",
          text: "Only two rows count here. This number is the **rank**. It tells how many rows are independent.",
          cue: "A:Ar1,Ar2",
          formula: "\\rho(A) = 2",
        },
        {
          say: "Exams want the definition with minors. A minor is the determinant of a smaller square cut out of the matrix.",
          cue: "meaning",
          formula: "",
        },
      ],
    },
    {
      id: "echelon",
      title: "Find it with row operations",
      lines: [
        {
          say: "Three steps are allowed. None of them changes the rank.",
          cue: "allowed",
        },
        {
          say: "Use the one at the top left to make zeros below it.",
          cue: "stepOne",
        },
        {
          say: "Then use the second row to clear the second column. Here the whole third row becomes zero.",
          cue: "stepTwo",
        },
        {
          say: "The zeros at the start of the rows now grow from row to row. This is the echelon form. Count the rows that are not zero.",
          text: "The zeros at the start of the rows now grow from row to row. This is the **echelon form**. Count the rows that are not zero.",
          cue: "stepTwo:tor1,tor2",
          formula: "\\rho(A) = 2",
        },
      ],
      stop: {
        question:
          "What is the rank of $\\begin{bmatrix}1&2&3\\\\0&4&5\\\\0&8&10\\end{bmatrix}$?",
        say: "What is the rank of this matrix?",
        choices: ["1", "2", "3", "0"],
        answer: 1,
        because:
          "It is not in echelon form yet. $R_3 - 2R_2$ gives a row of zeros, so two rows are left.",
      },
    },
    {
      id: "system",
      title: "Does it have a solution?",
      lines: [
        {
          say: "Two equations with two unknowns are two lines. They cross once, or never, or lie on each other.",
          cue: "lines:one,none,same",
          formula: "",
        },
        {
          say: "The rank tells these cases apart, for any number of unknowns. Write the right side behind the matrix, as one more column.",
          text: "The rank tells these cases apart, for any number of unknowns. Write the right side behind the matrix, as one more column: $[A\\,|\\,B]$.",
          cue: "cases",
        },
        {
          say: "Here is a system of three equations. Clear the first column.",
          cue: "systemOne",
          formula:
            "\\begin{aligned}x+y+2z&=1\\\\2x+3y+z&=7\\\\3x+y-z&=6\\end{aligned}",
        },
        {
          say: "Then the second one. Both ranks are three, and there are three unknowns. So there is exactly one solution.",
          cue: "systemTwo",
          formula: "\\rho(A) = \\rho(A|B) = 3 = n",
        },
        {
          say: "Go back from the last row to the first, one unknown at a time.",
          cue: "back",
          formula: "x = 1,\\; y = 2,\\; z = -1",
        },
      ],
      stop: {
        question:
          "The last row of $[A\\,|\\,B]$ is $[\\,0\\;\\;0\\;\\;0\\;|\\;4\\,]$. What does it mean?",
        say: "The last row is zero, zero, zero, and four behind the line. What does it mean?",
        choices: [
          "$z = 4$",
          "Infinitely many solutions",
          "No solution",
          "$z = 0$",
        ],
        answer: 2,
        because:
          "It says $0x + 0y + 0z = 4$, and that is impossible. $\\rho(A|B)$ is one more than $\\rho(A)$.",
      },
    },
    {
      id: "lambda",
      title: "With lambda and mu",
      lines: [
        {
          say: "Often two numbers are open. Reduce as before, and keep lambda and mu in the last row.",
          text: "Often two numbers are open. Reduce as before, and keep $\\lambda$ and $\\mu$ in the last row.",
          cue: "lambda:Lr3",
          formula:
            "\\begin{aligned}x+y+z&=4\\\\x+2y+3z&=7\\\\x+3y+\\lambda z&=\\mu\\end{aligned}",
        },
        {
          say: "Now ask when the last row is zero. When lambda is not five, there is one solution, whatever mu is.",
          text: "Now ask when the last row is zero. When $\\lambda \\ne 5$, there is one solution, whatever $\\mu$ is.",
          cue: "three:1",
          formula: "",
        },
        {
          say: "When lambda is five, the right side decides: no solution, or infinitely many.",
          text: "When $\\lambda = 5$, the right side decides: no solution, or infinitely many.",
          cue: "three:3",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Write the matrix with its right side, and note each row operation beside it.",
          cue: "write:2",
        },
        {
          say: "Count the rows that are not zero, with and without the last column.",
          cue: "write:3",
        },
        {
          say: "Compare both ranks with the number of unknowns, and say what follows. Then solve from below.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    // Rows two and three are made from row one and two others.
    const [p, q] = rand.of([
      [2, 1],
      [3, 2],
      [2, 3],
    ]);
    const full = rand.of([0, 1]);
    const top = rand.of([
      [1, 2, -1, 3],
      [1, 3, 2, 1],
      [1, -1, 4, 2],
    ]);
    const next = rand.of([
      [0, 1, 2, -1],
      [0, 1, -3, 2],
    ]);
    const last = [0, 0, full, 2 * full];
    const M = [
      top,
      top.map((v, i) => p * v + next[i]),
      top.map((v, i) => q * v + 2 * next[i] + last[i]),
    ];

    const [k1, k2, k3] = rand.of([
      [1, 2, 4],
      [2, 3, 6],
      [1, 3, 5],
    ]);
    const m = rand.of([2, 3]);

    // x + y + z = a, x + 2y + 3z = b, x + 4y + lambda z = c
    const step = rand.of([2, 3, 4]);

    const unknowns = rand.of([3, 4, 5]);
    const rank = rand.of([1, 2]);

    const [x, y, z] = rand.of([
      [2, 1, 3],
      [1, 4, 2],
      [3, 2, -1],
    ]);
    const e2 = rand.of([
      [2, -1],
      [3, 2],
    ]);
    return [
      number(
        `What is the rank of $${mat(M)}$?`,
        2 + full,
        "",
        `$R_2 - ${p}R_1$ and $R_3 - ${q === 1 ? "" : q}R_1$ give $${mat([top, next, next.map((v, i) => 2 * v + last[i])])}$. Then $R_3 - 2R_2$ gives $[${last.join("\\;\\;")}]$. So ${full ? "three rows are left" : "only two rows are left"}.`,
      ),
      number(
        `For which $k$ has $\\begin{bmatrix}${k1}&${k2}&${k3}\\\\${m * k1}&${m * k2}&k\\end{bmatrix}$ the rank 1?`,
        m * k3,
        "",
        `$R_2 - ${m}R_1 = [0\\;\\;0\\;\\;k - ${m * k3}]$. This row must be zero, so $k = ${m * k3}$.`,
      ),
      number(
        `$x + y + z = 2$, $\\;x + 2y + 3z = 5$, $\\;x + ${step + 1}y + \\lambda z = 9$. For which $\\lambda$ is there **not** exactly one solution?`,
        2 * step + 1,
        "",
        `$R_2 - R_1 = [0\\;\\;1\\;\\;2\\;|\\;3]$ and $R_3 - R_1 = [0\\;\\;${step}\\;\\;\\lambda-1\\;|\\;7]$. Then $R_3 - ${step}R_2$ has $\\lambda - 1 - ${2 * step}$ under $z$. It is zero for $\\lambda = ${2 * step + 1}$.`,
      ),
      number(
        `A consistent system has ${unknowns} unknowns, and both ranks are ${rank}. How many unknowns can you choose freely?`,
        unknowns - rank,
        "",
        `The rank tells how many unknowns are fixed by the others. So $n - \\rho = ${unknowns} - ${rank} = ${unknowns - rank}$ are free, and there are infinitely many solutions.`,
      ),
      number(
        `The rows of $[A\\,|\\,B]$ are $[1\\;\\;1\\;\\;1\\;|\\;${x + y + z}]$, $[0\\;\\;1\\;\\;${e2[0]}\\;|\\;${y + e2[0] * z}]$ and $[0\\;\\;0\\;\\;${e2[1]}\\;|\\;${e2[1] * z}]$. What is $x$?`,
        x,
        "",
        `From below: $z = ${z}$, $\\;y = ${y + e2[0] * z} ${e2[0] < 0 ? "+" : "-"} ${Math.abs(e2[0])}\\cdot${inB(z)} = ${y}$, $\\;x = ${x + y + z} - ${y} - ${inB(z)} = ${x}$.`,
      ),
      sort(
        rand,
        "A system has 3 unknowns. How many solutions?",
        {
          One: ["$\\rho(A) = 3$, $\\;\\rho(A|B) = 3$"],
          None: [
            "$\\rho(A) = 2$, $\\;\\rho(A|B) = 3$",
            "$\\rho(A) = 1$, $\\;\\rho(A|B) = 2$",
          ],
          "Infinitely many": [
            "$\\rho(A) = 2$, $\\;\\rho(A|B) = 2$",
            "$\\rho(A) = 1$, $\\;\\rho(A|B) = 1$",
          ],
        },
        "First compare both ranks. Different ranks mean a row $0 = c$. Equal ranks below 3 leave unknowns free.",
      ),
      order(
        rand,
        "Test a system with the rank, and solve it. What comes first?",
        [
          "Write the augmented matrix $[A\\,|\\,B]$",
          "Reduce it to echelon form with row operations",
          "Compare $\\rho(A)$ and $\\rho(A|B)$",
          "Compare the rank with the number of unknowns",
          "Solve from the last row to the first",
        ],
        "If the two ranks differ, you can stop there: there is nothing to solve.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [x, y, z] = rand.of([
        [2, 1, -1],
        [1, -2, 3],
        [3, 1, 2],
      ]);
      const M = [
        [1, 2, 1],
        [2, 3, -1],
        [1, 1, 3],
      ];
      const right = M.map(([a, b, c]) => a * x + b * y + c * z);
      const s2 = right[1] - 2 * right[0];
      const s3 = right[2] - right[0];
      return {
        ask: `Use the rank to test whether this system is consistent, and solve it if you can: $x + 2y + z = ${right[0]}$, $\\;2x + 3y - z = ${right[1]}$, $\\;x + y + 3z = ${right[2]}$.`,
        guide: [
          [
            1,
            `$[A\\,|\\,B] = \\left[\\begin{array}{ccc|c}1&2&1&${right[0]}\\\\2&3&-1&${right[1]}\\\\1&1&3&${right[2]}\\end{array}\\right]$`,
          ],
          [
            1,
            `$R_2 - 2R_1$, $R_3 - R_1$: $\\left[\\begin{array}{ccc|c}1&2&1&${right[0]}\\\\0&-1&-3&${s2}\\\\0&-1&2&${s3}\\end{array}\\right]$`,
          ],
          [
            1,
            `$R_3 - R_2$: the last row becomes $[0\\;\\;0\\;\\;5\\;|\\;${s3 - s2}]$`,
          ],
          [
            1,
            "$\\rho(A) = \\rho(A|B) = 3$, the number of unknowns. So it is consistent, with exactly one solution",
          ],
          [
            2,
            `$z = ${z}$, then $-y - 3z = ${s2}$ gives $y = ${y}$, and $x = ${right[0]} - 2y - z = ${x}$`,
          ],
        ],
      };
    },
    (rand) => {
      const [a, b, t] = rand.of([
        [5, 9, 3],
        [3, 8, 2],
        [6, 10, 4],
      ]);
      const lambda = 2 * t + 1;
      const mu = a + t * (b - a);
      return {
        ask: `For which $\\lambda$ and $\\mu$ has the system $x + y + z = ${a}$, $\\;x + 2y + 3z = ${b}$, $\\;x + ${t + 1}y + \\lambda z = \\mu$ (i) no solution, (ii) exactly one, (iii) infinitely many?`,
        guide: [
          [
            1,
            `$R_2 - R_1$ and $R_3 - R_1$: $[0\\;\\;1\\;\\;2\\;|\\;${b - a}]$ and $[0\\;\\;${t}\\;\\;\\lambda-1\\;|\\;\\mu-${a}]$`,
          ],
          [
            1,
            `$R_3 - ${t}R_2$: $[0\\;\\;0\\;\\;\\lambda-${lambda}\\;|\\;\\mu-${mu}]$`,
          ],
          [
            1,
            `(i) $\\lambda = ${lambda}$, $\\mu \\ne ${mu}$: $\\rho(A) = 2$, $\\rho(A|B) = 3$`,
          ],
          [1, `(ii) $\\lambda \\ne ${lambda}$, any $\\mu$: both ranks are 3`],
          [
            1,
            `(iii) $\\lambda = ${lambda}$, $\\mu = ${mu}$: both ranks are 2, less than the 3 unknowns`,
          ],
        ],
      };
    },
  ],
  past: {
    test: [
      "a8bb2f6f-98f2-4f57-ba71-e2ec453df456",
      "3d618d17-b9dd-4c1a-a256-a9905341141a",
    ],
    final: [
      "12ccace4-2497-45f1-8f97-10345d734f33",
      "10c382fe-85d1-4598-aab3-68fd7fb2ca3c",
      "4b6b0ad9-107c-493e-91cf-46ca0f2cce7b",
      "e387664e-c01f-4859-8bd5-b002bb2b32df",
      "cd79b861-7ad6-4e39-86e6-dae49b7e8390",
      "7a2faf7f-7ee6-4af2-83fb-ad3ddde3f316",
    ],
  },
};
export default lesson;
