import { arrow, placeIn, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  adjoint,
  cofactor,
  det3,
  evenFrame,
  mat,
  product,
  sum,
} from "./parts-math1227-b";

const plane = evenFrame(120, 372, 64, [-0.5, 5.4], [0, 5.2]);
const at = placeIn(plane);
const arrows = [
  arrow(...at(-0.4, 0), ...at(5.6, 0), { part: "axes", tone: "soft" }),
  arrow(...at(0, 0), ...at(0, 5.4), { part: "axes", tone: "soft" }),
  arrow(...at(0, 0), ...at(4, 2), { part: "turned", tone: "action" }),
  arrow(...at(0, 0), ...at(1, 0), { part: "turned" }),
  arrow(...at(0, 0), ...at(5, 5), { part: "same", tone: "action" }),
  arrow(...at(0, 0), ...at(1, 1), { part: "same" }),
  text(at(1, 0)[0], 400, "w", { part: "turned" }),
  text(at(4, 2)[0] + 18, at(4, 2)[1], "Aw", {
    part: "turned",
    tone: "action",
    at: "start",
  }),
  text(at(0.7, 1.2)[0], at(0.7, 1.35)[1], "v", { part: "same" }),
  text(at(5, 5)[0] + 18, at(5, 5)[1] + 8, "Av = 5v", {
    part: "same",
    tone: "action",
    at: "start",
  }),
];

const trace = (m: number[][]) => m[0][0] + m[1][1] + m[2][2];
/** The sum of the three minors around the diagonal. */
const pairs = (m: number[][]) =>
  cofactor(m, 0, 0) + cofactor(m, 1, 1) + cofactor(m, 2, 2);
const cubic = (m: number[][]) =>
  sum([
    [1, "\\lambda^3"],
    [-trace(m), "\\lambda^2"],
    [pairs(m), "\\lambda"],
    [-det3(m), ""],
  ]);

const lesson: Lesson = {
  id: "cayley-hamilton",
  course: "Math 1227",
  title: "Eigenvalues, eigenvectors and Cayley-Hamilton",
  topics: ["Matrix polynomial"],
  asked:
    "One question in the final of 2016 and in every final from 2018 to 2024, for 4 to 6 marks. Seven ask for eigenvalues and eigenvectors, and that of 2019 asks to verify the theorem of Cayley and Hamilton.",
  recap: "write",
  stages: {
    arrows: {
      label:
        "Two arrows and what the matrix makes of them. The arrow w along the x axis turns away. The arrow v keeps its direction and becomes five times as long.",
      draw: arrows,
    },
    why: {
      steps: [
        "$A\\vec v = \\lambda\\vec v$ means $(A - \\lambda I)\\vec v = \\vec 0$",
        "If $A - \\lambda I$ had an inverse, only $\\vec v = \\vec 0$ would be left",
        "So it has none: $|A - \\lambda I| = 0$",
      ],
    },
    two: {
      steps: [
        "$\\begin{vmatrix}4-\\lambda&1\\\\2&3-\\lambda\\end{vmatrix} = 0$",
        "$(4-\\lambda)(3-\\lambda) - 2 = 0$",
        "$\\lambda^2 - 7\\lambda + 10 = 0$",
        "$(\\lambda-2)(\\lambda-5) = 0$, so $\\lambda = 2$ and $5$",
      ],
    },
    cubic: {
      steps: [
        "Trace: $1 + 2 + 3 = 6$",
        "Minors around the diagonal: $2 + 5 + 4 = 11$",
        "Determinant: $|A| = 6$",
        "$\\lambda^3 - 6\\lambda^2 + 11\\lambda - 6 = 0$",
        "Try small numbers: $\\lambda = 1, 2, 3$",
      ],
    },
    vectors: {
      head: [
        "$\\lambda$",
        "$(A-\\lambda I)\\vec v = \\vec 0$ says",
        "$\\vec v$",
      ],
      rows: [
        ["1", "$y+z=0$, $\\;x = y+z$", "$(0,\\,1,\\,-1)$"],
        ["2", "$z = 0$, $\\;x = y$", "$(1,\\,1,\\,0)$"],
        ["3", "$y = z$, $\\;x = y$", "$(1,\\,1,\\,1)$"],
      ],
    },
    twice: {
      steps: [
        "$\\begin{bmatrix}2&1&1\\\\1&2&1\\\\1&1&2\\end{bmatrix}$ has $\\lambda = 1, 1, 4$",
        "For $\\lambda = 1$ all three rows say $x + y + z = 0$",
        "Choose two: $\\begin{bmatrix}1\\\\-1\\\\0\\end{bmatrix}$ and $\\begin{bmatrix}1\\\\0\\\\-1\\end{bmatrix}$",
      ],
    },
    theorem: {
      steps: [
        "$A^2 = \\begin{bmatrix}18&7\\\\14&11\\end{bmatrix}$, $\\;7A = \\begin{bmatrix}28&7\\\\14&21\\end{bmatrix}$",
        "$A^2 - 7A = \\begin{bmatrix}-10&0\\\\0&-10\\end{bmatrix}$",
        "Add $10I$: $\\;A^2 - 7A + 10I = O$",
      ],
    },
    inverse: {
      steps: [
        "Multiply by $A^{-1}$: $\\;A - 7I + 10A^{-1} = O$",
        "$A^{-1} = \\frac{1}{10}(7I - A)$",
        "$= \\dfrac{1}{10}\\begin{bmatrix}3&-1\\\\-2&4\\end{bmatrix}$",
      ],
    },
    write: {
      steps: [
        "$A\\vec v = \\lambda\\vec v$, $\\;\\vec v \\ne \\vec 0$, so $|A - \\lambda I| = 0$",
        "Solve it. Check: the sum of all $\\lambda$ is the trace, their product is $|A|$",
        "For each $\\lambda$ solve $(A - \\lambda I)\\vec v = \\vec 0$",
        "Cayley-Hamilton: put $A$ for $\\lambda$, and $I$ beside the constant. The result is $O$",
        "Multiply by $A^{-1}$ to find the inverse",
      ],
    },
  },
  scenes: [
    {
      id: "arrows",
      title: "Arrows that do not turn",
      lines: [
        {
          say: "A matrix moves arrows. Most of them turn, like w here.",
          text: "A matrix moves arrows. Most of them turn, like $\\vec w$ here.",
          cue: "arrows:axes,turned",
          formula: "A = \\begin{bmatrix}4&1\\\\2&3\\end{bmatrix}",
        },
        {
          say: "But some keep their line. This one only becomes five times as long.",
          cue: "arrows:axes,same",
        },
        {
          say: "Such an arrow is an eigenvector, and the factor is its eigenvalue, lambda. The zero vector does not count.",
          text: "Such an arrow is an **eigenvector**, and the factor is its **eigenvalue** $\\lambda$. The zero vector does not count.",
          cue: "arrows:axes,same",
          formula: "A\\vec v = \\lambda\\vec v, \\quad \\vec v \\ne \\vec 0",
        },
      ],
    },
    {
      id: "values",
      title: "Find the eigenvalues",
      lines: [
        {
          say: "Bring everything to one side. A vector other than zero can only solve this when the matrix has no inverse.",
          cue: "why",
          formula: "|A - \\lambda I| = 0",
        },
        {
          say: "So the determinant has to be zero. This is the characteristic equation. Its roots are the eigenvalues.",
          text: "So the determinant has to be zero. This is the **characteristic equation**. Its roots are the eigenvalues.",
          cue: "two:4",
        },
        {
          say: "With three rows it is a cubic. You can write it from the trace, the three minors around the diagonal, and the determinant.",
          cue: "cubic:4",
          formula: "A = \\begin{bmatrix}1&1&1\\\\0&2&1\\\\-2&2&3\\end{bmatrix}",
        },
        {
          say: "In exams its roots are mostly small whole numbers. They divide the last term, so try those.",
          cue: "cubic:5",
        },
      ],
      stop: {
        question:
          "A matrix with 2 rows has the trace 9 and the determinant 20. What are its eigenvalues?",
        say: "A matrix with two rows has the trace nine and the determinant twenty. What are its eigenvalues?",
        choices: ["4 and 5", "9 and 20", "2 and 10", "$-4$ and $-5$"],
        answer: 0,
        because:
          "Their sum is the trace and their product is the determinant: $4 + 5 = 9$, $\\;4\\cdot5 = 20$. The equation is $\\lambda^2 - 9\\lambda + 20 = 0$.",
      },
    },
    {
      id: "vectors",
      title: "Find the eigenvectors",
      lines: [
        {
          say: "Now take one eigenvalue at a time. Subtract it on the diagonal, and solve the equations.",
          cue: "vectors:1",
          formula: "(A - \\lambda I)\\vec v = \\vec 0",
        },
        {
          say: "One unknown always stays free. So choose a simple number for it. Every multiple is an eigenvector as well.",
          cue: "vectors:3",
        },
        {
          say: "Check each one: A times v must give lambda times v. It takes ten seconds.",
          text: "Check each one: $A\\vec v$ must give $\\lambda\\vec v$. It takes ten seconds.",
          cue: "vectors",
          formula:
            "A\\begin{bmatrix}1\\\\1\\\\1\\end{bmatrix} = \\begin{bmatrix}3\\\\3\\\\3\\end{bmatrix}",
        },
        {
          say: "A root can come twice. Then maybe only one equation is left, and you choose two different vectors.",
          cue: "twice",
          formula: "",
        },
      ],
      stop: {
        question:
          "Which one is an eigenvector of $\\begin{bmatrix}4&1\\\\2&3\\end{bmatrix}$ for $\\lambda = 2$?",
        say: "Which one is an eigenvector of this matrix for lambda equals two?",
        choices: [
          "$\\begin{bmatrix}1\\\\1\\end{bmatrix}$",
          "$\\begin{bmatrix}1\\\\-2\\end{bmatrix}$",
          "$\\begin{bmatrix}2\\\\1\\end{bmatrix}$",
          "$\\begin{bmatrix}0\\\\0\\end{bmatrix}$",
        ],
        answer: 1,
        because:
          "$A\\begin{bmatrix}1\\\\-2\\end{bmatrix} = \\begin{bmatrix}4-2\\\\2-6\\end{bmatrix} = \\begin{bmatrix}2\\\\-4\\end{bmatrix}$, twice the vector. The first one belongs to $\\lambda = 5$. The zero vector is never an eigenvector.",
      },
    },
    {
      id: "theorem",
      title: "Cayley-Hamilton",
      lines: [
        {
          say: "You can put a matrix into a polynomial. The constant then goes with the identity. This is a matrix polynomial.",
          text: "You can put a matrix into a polynomial. The constant then goes with the identity. This is a **matrix polynomial**.",
          cue: "theorem:0",
          formula: "p(A) = A^2 - 7A + 10I",
        },
        {
          say: "Now the theorem: every square matrix satisfies its own characteristic equation.",
          cue: "theorem:0",
          formula: "A^2 - 7A + 10I = O",
        },
        {
          say: "To verify it, work out the powers, and put them in. The zero matrix has to come out.",
          cue: "theorem:3",
        },
        {
          say: "It also gives the inverse. Multiply the equation by the inverse of A, and solve for it.",
          text: "It also gives the inverse. Multiply the equation by $A^{-1}$, and solve for it.",
          cue: "inverse",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Write the definition, and the characteristic equation.",
          cue: "write:1",
        },
        {
          say: "Solve it, and check with the trace and the determinant.",
          cue: "write:2",
        },
        {
          say: "Find one vector for each eigenvalue.",
          cue: "write:3",
        },
        {
          say: "For the theorem, put the matrix in place of lambda, and show that the zero matrix comes out.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    // Eigenvalues p and q, from the vectors (1,1) and (1,-1) or (1,-2).
    const two = rand.of([
      {
        M: [
          [5, 2],
          [4, 3],
        ],
        small: 1,
        big: 7,
        v: [1, 1],
        w: [1, -2],
      },
      {
        M: [
          [1, 2],
          [4, 3],
        ],
        small: -1,
        big: 5,
        v: [1, 2],
        w: [1, -1],
      },
      {
        M: [
          [6, 1],
          [3, 4],
        ],
        small: 3,
        big: 7,
        v: [1, 1],
        w: [1, -3],
      },
      {
        M: [
          [2, 2],
          [1, 3],
        ],
        small: 1,
        big: 4,
        v: [1, 1],
        w: [2, -1],
      },
    ]);
    const { M, small, big, v, w } = two;
    const t = M[0][0] + M[1][1];
    const d = M[0][0] * M[1][1] - M[0][1] * M[1][0];
    const column = ([a, b]: number[]) => `$${mat([[a], [b]])}$`;
    const law = (a: number, b: number, name = "\\lambda") =>
      sum([
        [1, `${name}^2`],
        [a, name],
        [b, name === "A" ? "I" : ""],
      ]);

    const [k1, k2, k3] = rand.of([
      [2, 3, 7],
      [1, 4, 6],
      [-1, 2, 5],
    ]);
    const [tr, dt] = rand.of([
      [5, 3],
      [6, 2],
      [4, 7],
    ]);
    return [
      number(
        `What is the bigger eigenvalue of $${mat(M)}$?`,
        big,
        "",
        `$${law(-t, d)} = 0$ has the roots ${small} and ${big}. Check: ${small} + ${big} = ${t}, the trace.`,
      ),
      choice(
        rand,
        `Which one is an eigenvector of $${mat(M)}$ for $\\lambda = ${big}$?`,
        [
          column(v),
          column(w),
          column([v[0] + 1, v[1] - 1]),
          column([v[0], -v[1] - 3]),
        ],
        `$A\\vec v = ${mat(product(M, [[v[0]], [v[1]]]))} = ${big}${mat([[v[0]], [v[1]]])}$. ${column(w)} belongs to the other eigenvalue, ${small}.`,
      ),
      number(
        `A matrix with three rows has the trace ${k1 + k2 + k3}. Two of its eigenvalues are ${k1} and ${k2}. What is the third?`,
        k3,
        "",
        `The sum of all eigenvalues is the trace: $${k1 + k2 + k3} ${k1 < 0 ? "+" : "-"} ${Math.abs(k1)} - ${k2} = ${k3}$.`,
      ),
      choice(
        rand,
        `$A$ has two rows, the trace ${tr} and $|A| = ${dt}$. What does the theorem of Cayley and Hamilton say?`,
        [
          `$${law(-tr, dt, "A")} = O$`,
          `$${law(tr, dt, "A")} = O$`,
          `$${law(-dt, tr, "A")} = O$`,
          `$${law(-tr, -dt, "A")} = O$`,
        ],
        `The characteristic equation is $\\lambda^2 - (\\text{trace})\\lambda + |A| = 0$. Put $A$ for $\\lambda$, and $I$ beside the constant.`,
      ),
      choice(
        rand,
        `$${law(-tr, dt, "A")} = O$. What is $A^{-1}$?`,
        [
          `$\\frac{1}{${dt}}(${tr}I - A)$`,
          `$\\frac{1}{${dt}}(A - ${tr}I)$`,
          `$\\frac{1}{${tr}}(${dt}I - A)$`,
          `$${tr}I - A$`,
        ],
        `Multiply by $A^{-1}$: $A - ${tr}I + ${dt}A^{-1} = O$. Solve for $A^{-1}$: the sign of both terms turns.`,
      ),
      sort(
        rand,
        "$A$ has the eigenvector $\\vec v$ with $\\lambda = 3$. True or false?",
        {
          True: [
            "$2\\vec v$ is an eigenvector with $\\lambda = 3$",
            "$A^2\\vec v = 9\\vec v$",
            "$|A - 3I| = 0$",
          ],
          False: [
            "$2\\vec v$ is an eigenvector with $\\lambda = 6$",
            "$|A| = 3$ for sure",
          ],
        },
        "$A(2\\vec v) = 2A\\vec v = 3(2\\vec v)$: the factor stays 3. $|A|$ is the product of all eigenvalues, not of one.",
      ),
      order(
        rand,
        "Find eigenvalues and eigenvectors. What comes first?",
        [
          "Write the matrix $A - \\lambda I$",
          "Set its determinant to zero",
          "Solve this equation for $\\lambda$",
          "Put one $\\lambda$ in and solve $(A - \\lambda I)\\vec v = \\vec 0$",
          "Check that $A\\vec v = \\lambda\\vec v$",
        ],
        "The vectors come after the values, because $\\lambda$ stands in their equations.",
      ),
    ];
  },
  written: [
    (rand) => {
      const { M, values, vectors, says } = rand.of([
        {
          M: [
            [3, -1, 1],
            [2, 1, 2],
            [0, 1, 2],
          ],
          values: [1, 2, 3],
          vectors: [
            [1, 1, -1],
            [1, 0, -1],
            [0, 1, 1],
          ],
          says: [
            "$x + z = 0$, $y + z = 0$",
            "$y = 0$, $x + z = 0$",
            "$y = z$, $x = 0$",
          ],
        },
        {
          M: [
            [2, 1, -1],
            [2, 3, 1],
            [2, 2, 2],
          ],
          values: [1, 2, 4],
          vectors: [
            [1, -1, 0],
            [1, -1, -1],
            [0, 1, 1],
          ],
          says: [
            "$x + y = 0$, $z = 0$",
            "$y = z$, $x + y = 0$",
            "$x = 0$, $y = z$",
          ],
        },
        {
          M: [
            [3, 1, 1],
            [2, 3, 2],
            [-2, -1, 0],
          ],
          values: [1, 2, 3],
          vectors: [
            [0, 1, -1],
            [1, 0, -1],
            [1, 1, -1],
          ],
          says: [
            "$x = 0$, $y + z = 0$",
            "$y = 0$, $x + z = 0$",
            "$x = y$, $y + z = 0$",
          ],
        },
      ]);
      return {
        ask: `Define eigenvalue and eigenvector. Find the eigenvalues and the corresponding eigenvectors of $A = ${mat(M)}$.`,
        guide: [
          [
            1,
            "If $A\\vec v = \\lambda\\vec v$ with $\\vec v \\ne \\vec 0$, then $\\lambda$ is an eigenvalue of $A$, and $\\vec v$ an eigenvector that belongs to it",
          ],
          [1, `$|A - \\lambda I| = 0$ gives $${cubic(M)} = 0$`],
          [
            1,
            `$${values.map((v) => `(\\lambda-${v})`).join("")} = 0$, so $\\lambda = ${values.join(", ")}$`,
          ],
          [
            2,
            values
              .map(
                (value, i) =>
                  `$\\lambda = ${value}$: ${says[i]}, so $${mat(vectors[i].map((v) => [v]))}$`,
              )
              .join(". ") + ". Any multiple is right too",
          ],
        ],
      };
    },
    (rand) => {
      const M = rand.of([
        [
          [1, 1, 1],
          [0, 2, 1],
          [-2, 2, 3],
        ],
        [
          [1, 3, 3],
          [-1, 3, 1],
          [1, 1, 3],
        ],
        [
          [2, 1, 2],
          [2, 3, -2],
          [1, 1, 3],
        ],
      ]);
      const M2 = product(M, M);
      const M3 = product(M2, M);
      const law = sum([
        [1, "A^3"],
        [-trace(M), "A^2"],
        [pairs(M), "A"],
        [-det3(M), "I"],
      ]);
      return {
        ask: `State the theorem of Cayley and Hamilton. Verify it for $A = ${mat(M)}$, and use it to find $A^{-1}$.`,
        guide: [
          [1, "Every square matrix satisfies its own characteristic equation"],
          [1, `$|A - \\lambda I| = 0$ gives $${cubic(M)} = 0$`],
          [2, `$A^2 = ${mat(M2)}$, $\\;A^3 = ${mat(M3)}$`],
          [1, `Put in, element by element: $${law} = O$. Verified`],
          [
            1,
            `Multiply by $A^{-1}$: $A^{-1} = \\frac{1}{${det3(M)}}(${sum([
              [1, "A^2"],
              [-trace(M), "A"],
              [pairs(M), "I"],
            ])}) = \\dfrac{1}{${det3(M)}}${mat(adjoint(M))}$`,
          ],
        ],
      };
    },
  ],
  past: {
    test: [],
    final: [
      "0a632563-728a-49c9-bb11-0d150ba48279",
      "1ae0081a-d8a6-4a04-ab8f-fd3979f619c7",
      "23402673-faaf-4044-80a5-64b0f3213aa4",
      "61d3132c-1eee-42b5-9bcc-3bf8456df46e",
      "b3980da0-23d0-4568-b605-ea42a46e5ee6",
      "e35755ba-0572-47ee-849d-73757715cc25",
    ],
  },
};
export default lesson;
