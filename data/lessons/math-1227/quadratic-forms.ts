import { arrow, placeIn, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  evenFrame,
  joined,
  mat,
  matrix,
  sum,
  traced,
  type P2,
} from "./parts-math1227-b";

const table = [
  matrix(
    360,
    225,
    [
      [3, 4],
      [4, -5],
    ],
    { id: "A", cw: 130, rh: 100, teal: (i, j) => i !== j },
  ),
  text(295, 98, "x", { part: "names" }),
  text(425, 98, "y", { part: "names" }),
  text(190, 175, "x", { part: "names" }),
  text(190, 275, "y", { part: "names" }),
];

const three = [
  matrix(
    360,
    225,
    [
      [1, 2, -3],
      [2, 5, 1],
      [-3, 1, -1],
    ],
    { id: "A", cw: 100, rh: 84, teal: (i, j) => i !== j },
  ),
  ["x", "y", "z"].map((name, i) => [
    text(260 + i * 100, 66, name, { part: "names" }),
    text(170, 141 + i * 84, name, { part: "names" }),
  ]),
];

const sheet = (cx: number) => evenFrame(cx, 180, 50, [-2, 2], [-2, 2]);
/** One branch of xy-type curves x^2 - y^2 = c, or of y^2 - x^2 = c. */
const branch =
  (c: number, side: number, flip: boolean) =>
  (t: number): P2 => {
    const [a, b] = [
      side * Math.sqrt(c) * Math.cosh(t),
      Math.sqrt(c) * Math.sinh(t),
    ];
    return flip ? [b, a] : [a, b];
  };
const cross = (cx: number, part: string) => [
  arrow(cx - 104, 180, cx + 104, 180, { part, tone: "soft" }),
  arrow(cx, 284, cx, 76, { part, tone: "soft" }),
];
const shapes = [
  cross(115, "definite"),
  [0.5, 1.4, 2.7].map((c) =>
    traced(
      sheet(115),
      (t) => [
        Math.sqrt(c) * Math.cos(t) * 1.1,
        Math.sqrt(c) * Math.sin(t) * 0.75,
      ],
      0,
      2 * Math.PI,
      {
        part: "definite",
        tone: "action",
      },
    ),
  ),
  text(115, 326, "all signs +", { part: "definite" }),
  cross(340, "indefinite"),
  [0.4, 1.4].map((c) => {
    const end = Math.acosh(1.9 / Math.sqrt(c));
    return [false, true].map((flip) =>
      [1, -1].map((side) =>
        traced(sheet(340), branch(c, side, flip), -end, end, {
          part: "indefinite",
          tone: flip ? "soft" : "action",
        }),
      ),
    );
  }),
  text(340, 326, "+ and −", { part: "indefinite" }),
  cross(565, "semi"),
  [-1.6, -0.8, 0.8, 1.6].map((d) => {
    const at = placeIn(sheet(565));
    const from = Math.max(-1.9, -1.9 - d);
    const to = Math.min(1.9, 1.9 - d);
    return joined([at(from, from + d), at(to, to + d)], {
      part: "semi",
      tone: "action",
    });
  }),
  text(565, 326, "one is 0", { part: "semi" }),
];

const big = evenFrame(340, 205, 105, [-2, 2], [-1.8, 1.8]);
const at = placeIn(big);
const h = Math.SQRT1_2;
const turned = [
  arrow(...at(-2.3, 0), ...at(2.3, 0), { part: "old", tone: "soft" }),
  arrow(...at(0, -1.75), ...at(0, 1.75), { part: "old", tone: "soft" }),
  text(...at(2.3, -0.28), "x", { part: "old" }),
  text(...at(0.2, 1.75), "y", { part: "old" }),
  // 2x^2 + 2xy + 2y^2 = 3 is 3X^2 + Y^2 = 3.
  traced(
    big,
    (t) => {
      const [X, Y] = [Math.cos(t), Math.sqrt(3) * Math.sin(t)];
      return [h * (X - Y), h * (X + Y)];
    },
    0,
    2 * Math.PI,
    { part: "curve" },
    72,
  ),
  arrow(...at(-1.4 * h, -1.4 * h), ...at(1.9 * h, 1.9 * h), {
    part: "new",
    tone: "action",
  }),
  arrow(...at(1.95 * h, -1.95 * h), ...at(-2.25 * h, 2.25 * h), {
    part: "new",
    tone: "action",
  }),
  text(...at(1.62, 1.38), "X", { part: "new", tone: "action" }),
  text(...at(-1.82, 1.55), "Y", { part: "new", tone: "action" }),
];

const lesson: Lesson = {
  id: "quadratic-forms",
  course: "Math 1227",
  title: "Quadratic forms and their matrices",
  topics: ["Quadratic forms"],
  asked:
    "No paper of the question bank has asked for it yet, and it is a topic of the syllabus. So this lesson is short, as for 3 to 5 marks: from the form to its matrix, back again, and its sign.",
  recap: "write",
  stages: {
    table: {
      label:
        "A matrix with the names x and y above its columns and beside its rows. On the diagonal stand 3 and minus 5. Both other places hold 4.",
      draw: table,
    },
    three: {
      label:
        "A symmetric matrix with three rows. The names x, y and z stand above its columns and beside its rows.",
      draw: three,
    },
    shapes: {
      label:
        "Three maps of curves with equal values. The first shows ellipses around the middle, the second hyperbolas, and the third parallel lines.",
      draw: shapes,
    },
    turned: {
      label:
        "An ellipse that lies across the axes x and y. The new axes X and Y are turned by 45 degrees, and lie along the axes of the ellipse.",
      draw: turned,
    },
    signs: {
      head: ["$Q$ is", "Eigenvalues", "Corner determinants"],
      rows: [
        ["positive definite", "all $> 0$", "all $> 0$"],
        ["negative definite", "all $< 0$", "$-$, $+$, $-$, ..."],
        ["indefinite", "both signs", "any other pattern, when $|A| \\ne 0$"],
      ],
    },
    canonical: {
      steps: [
        "$A = \\begin{bmatrix}2&1\\\\1&2\\end{bmatrix}$",
        "$(2-\\lambda)^2 - 1 = 0$, so $\\lambda = 3$ and $1$",
        "Eigenvectors: $\\begin{bmatrix}1\\\\1\\end{bmatrix}$ and $\\begin{bmatrix}-1\\\\1\\end{bmatrix}$. Divide by $\\sqrt2$",
        "$X = \\frac{1}{\\sqrt2}(x+y)$, $\\;Y = \\frac{1}{\\sqrt2}(y-x)$",
        "$Q = 3X^2 + Y^2$: no mixed term",
      ],
    },
    write: {
      steps: [
        "$Q = \\vec x^{\\,T}A\\,\\vec x$ with $A^T = A$",
        "Squares go on the diagonal as they are",
        "Mixed terms: **half** goes to each of two places",
        "Back: double each number beside the diagonal",
        "Eigenvalues give the sign and $\\lambda_1X^2 + \\lambda_2Y^2 + \\dots$",
      ],
    },
  },
  scenes: [
    {
      id: "matrix",
      title: "From the form to a matrix",
      lines: [
        {
          say: "In a quadratic form every term has the degree two: squares, or products of two variables. No single x, and no constant.",
          text: "In a **quadratic form** every term has the degree two: squares, or products of two variables. No single $x$, and no constant.",
          cue: "table:names",
          formula: "Q = 3x^2 + 8xy - 5y^2",
        },
        {
          say: "Its matrix is a small table. The numbers of the squares go on the diagonal.",
          cue: "table:names,A11,A22",
        },
        {
          say: "The mixed term belongs to two places, x with y and y with x. So each of them gets one half.",
          text: "The mixed term belongs to two places, $x$ with $y$ and $y$ with $x$. So each of them gets one half.",
          cue: "table:names,A12,A21",
        },
        {
          say: "Now the form is a row, times the matrix, times a column. The matrix is always symmetric.",
          cue: "table:A",
          formula:
            "Q = \\begin{bmatrix}x&y\\end{bmatrix}\\begin{bmatrix}3&4\\\\4&-5\\end{bmatrix}\\begin{bmatrix}x\\\\y\\end{bmatrix}",
        },
      ],
    },
    {
      id: "three",
      title: "Three variables, and back",
      lines: [
        {
          say: "With three variables there are three mixed terms. Halve each one, and write it in its two places.",
          cue: "three:names,A12,A21,A13,A31,A23,A32",
          formula:
            "\\begin{aligned}Q = {}&x^2 + 5y^2 - z^2\\\\&{} + 4xy - 6xz + 2yz\\end{aligned}",
        },
        {
          say: "To go back, read the diagonal as it is, and double what stands beside it.",
          cue: "three:names,A",
        },
      ],
      stop: {
        question: "What is the matrix of $Q = x^2 - 6xy + 2y^2$?",
        say: "What is the matrix of this form?",
        choices: [
          "$\\begin{bmatrix}1&-6\\\\-6&2\\end{bmatrix}$",
          "$\\begin{bmatrix}1&-3\\\\-3&2\\end{bmatrix}$",
          "$\\begin{bmatrix}1&3\\\\-3&2\\end{bmatrix}$",
          "$\\begin{bmatrix}1&2\\\\-6&0\\end{bmatrix}$",
        ],
        answer: 1,
        because:
          "$-6xy$ is shared by two places, so each holds $-3$. The first one would give $-12xy$. In the third one the mixed terms cancel.",
      },
    },
    {
      id: "sign",
      title: "The sign of a form",
      lines: [
        {
          say: "Is Q always positive, whatever x and y are? Draw the curves on which it stays the same.",
          text: "Is $Q$ always positive, whatever $x$ and $y$ are? Draw the curves on which it stays the same.",
          cue: "shapes",
          formula: "",
        },
        {
          say: "Ellipses mean yes: it grows in every direction. We call the form positive definite.",
          text: "Ellipses with $Q > 0$ mean yes: it grows in every direction. We call the form **positive definite**.",
          cue: "shapes:definite",
          formula: "Q > 0 \\text{ except at } 0",
        },
        {
          say: "Hyperbolas mean that it grows in one direction and falls in another. Such a form is indefinite.",
          text: "Hyperbolas mean that it grows in one direction and falls in another. Such a form is **indefinite**.",
          cue: "shapes:indefinite",
          formula: "Q > 0 \\text{ and } Q < 0",
        },
        {
          say: "You can tell without a drawing. Look at the eigenvalues, or at the determinants that start in the top left corner.",
          cue: "signs",
          formula: "",
        },
      ],
      stop: {
        question: "$Q = x^2 + 6xy + 4y^2$. What kind of form is it?",
        say: "What kind of form is this?",
        choices: [
          "Positive definite, all its numbers are positive",
          "Negative definite",
          "Indefinite",
          "Not a quadratic form",
        ],
        answer: 2,
        because:
          "$A = \\begin{bmatrix}1&3\\\\3&4\\end{bmatrix}$ has $|A| = 4 - 9 = -5$. So one eigenvalue is negative. Try $x = -2$, $y = 1$: $Q = 4 - 12 + 4 = -4$.",
      },
    },
    {
      id: "canonical",
      title: "Without mixed terms",
      lines: [
        {
          say: "This ellipse lies across the axes. That comes from the mixed term.",
          cue: "turned:old,curve",
          formula: "Q = 2x^2 + 2xy + 2y^2",
        },
        {
          say: "Turn the axes, so that they lie along the ellipse. The eigenvectors of the matrix show the new directions.",
          cue: "turned:curve,new",
        },
        {
          say: "Then only squares are left, and the eigenvalues stand in front of them. This is the canonical form.",
          text: "Then only squares are left, and the eigenvalues stand in front of them. This is the **canonical form**.",
          cue: "canonical",
          formula: "Q = 3X^2 + Y^2",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Say what a quadratic form is, and that its matrix is symmetric.",
          cue: "write:1",
        },
        {
          say: "Squares go on the diagonal. Halve the mixed terms.",
          cue: "write:3",
        },
        {
          say: "Going back, double them.",
          cue: "write:4",
        },
        {
          say: "For the sign and the canonical form, find the eigenvalues.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [a, b, c] = rand.of([
      [2, 10, 7],
      [4, -6, 1],
      [5, 4, -3],
    ]);
    const [p, q, r] = rand.of([
      [8, -4, 2],
      [-2, 6, 10],
      [4, 12, -6],
    ]);
    const [x, y] = rand.of([
      [2, 1],
      [1, -1],
      [-1, 2],
    ]);
    const [m, k] = rand.of([
      [1, 3],
      [4, 6],
      [1, 5],
    ]);
    return [
      choice(
        rand,
        `What is the matrix of $Q = ${sum([
          [a, "x^2"],
          [b, "xy"],
          [c, "y^2"],
        ])}$?`,
        [
          [a, b / 2, b / 2, c],
          [a, b, b, c],
          [a, b, 0, -c],
          [c, b / 2, b / 2, a],
        ].map(
          ([e, f, g, h]) =>
            `$${mat([
              [e, f],
              [g, h],
            ])}$`,
        ),
        `$x^2$ and $y^2$ give the diagonal: ${a} and ${c}. The mixed term ${b} is halved: ${b / 2} stands in both other places.`,
      ),
      number(
        `$Q = x^2 + 3y^2 + 2z^2 ${p < 0 ? "-" : "+"} ${Math.abs(p)}xy ${q < 0 ? "-" : "+"} ${Math.abs(q)}xz ${r < 0 ? "-" : "+"} ${Math.abs(r)}yz$. What stands in row 2, column 3 of its symmetric matrix?`,
        r / 2,
        "",
        `Row 2 belongs to $y$, and column 3 to $z$. Half of ${r} is ${r / 2}.`,
      ),
      number(
        `$A = ${mat([
          [a, b / 2],
          [b / 2, c],
        ])}$ and $\\vec x = ${mat([[x], [y]])}$. How big is $\\vec x^{\\,T}A\\,\\vec x$?`,
        a * x * x + b * x * y + c * y * y,
        "",
        `$Q = ${sum([
          [a, "x^2"],
          [b, "xy"],
          [c, "y^2"],
        ])}$. With $x = ${x}$ and $y = ${y}$: $${sum([
          [a * x * x, ""],
          [b * x * y, ""],
          [c * y * y, ""],
        ])} = ${a * x * x + b * x * y + c * y * y}$.`,
      ),
      number(
        `$Q = ${sum([[m, "x^2"]])} + 2kxy + ${(k * k) / m}y^2$ with $k > 0$. Up to which $k$ is it positive definite?`,
        k,
        "",
        `$|A| = ${m}\\cdot${(k * k) / m} - k^2 = ${k * k} - k^2$ has to be positive, so $k < ${k}$.`,
      ),
      sort(
        rand,
        "Which kind is each form of $x$ and $y$?",
        {
          "Positive definite": ["$2x^2 + 5y^2$", "$x^2 + 2xy + 3y^2$"],
          "Negative definite": ["$-x^2 - 4y^2$"],
          Indefinite: ["$x^2 - y^2$", "$2xy$"],
        },
        "$x^2 + 2xy + 3y^2 = (x+y)^2 + 2y^2$, which is never negative. $2xy$ is positive for $x = y$ and negative for $x = -y$.",
      ),
      order(
        rand,
        "Bring a quadratic form to canonical form. What comes first?",
        [
          "Write its symmetric matrix $A$",
          "Solve $|A - \\lambda I| = 0$",
          "Find an eigenvector for each $\\lambda$, with the length 1",
          "Take them as the new axes",
          "Write $\\lambda_1X^2 + \\lambda_2Y^2$",
        ],
        "All of it rests on the matrix. The eigenvalues are the numbers in front of the new squares.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [a, b, c, d, e, f] = rand.of([
        [2, -1, 4, 6, -2, 8],
        [1, 3, -2, -4, 10, 6],
        [5, 1, 1, 2, -8, -4],
      ]);
      const [u, v, w] = rand.of([
        [3, -2, 4],
        [-1, 5, 2],
      ]);
      return {
        ask: `(i) Define a quadratic form. (ii) Write $Q = ${sum([
          [a, "x^2"],
          [b, "y^2"],
          [c, "z^2"],
          [d, "xy"],
          [e, "xz"],
          [f, "yz"],
        ])}$ as $\\vec x^{\\,T}A\\,\\vec x$ with a symmetric $A$. (iii) Write out the form with the matrix $${mat(
          [
            [2, u, v],
            [u, 1, w],
            [v, w, -3],
          ],
        )}$.`,
        guide: [
          [
            1,
            "A polynomial in some variables in which every term has the degree two: $Q = \\sum a_{ij}x_ix_j$",
          ],
          [
            2,
            `$A = ${mat([
              [a, d / 2, e / 2],
              [d / 2, b, f / 2],
              [e / 2, f / 2, c],
            ])}$: squares on the diagonal, half of each mixed term in two places`,
          ],
          [
            2,
            `$Q = ${sum([
              [2, "x^2"],
              [1, "y^2"],
              [-3, "z^2"],
              [2 * u, "xy"],
              [2 * v, "xz"],
              [2 * w, "yz"],
            ])}$: each number beside the diagonal counts twice`,
          ],
        ],
      };
    },
    (rand) => {
      const [s, t] = rand.of([
        [3, 2],
        [4, 1],
        [5, 3],
      ]);
      return {
        ask: `Reduce $Q = ${sum([
          [s, "x^2"],
          [2 * t, "xy"],
          [s, "y^2"],
        ])}$ to canonical form with the eigenvalues of its matrix. Is it positive definite?`,
        guide: [
          [
            1,
            `$A = ${mat([
              [s, t],
              [t, s],
            ])}$`,
          ],
          [
            1,
            `$(${s}-\\lambda)^2 - ${t * t} = 0$, so $\\lambda = ${s + t}$ and $${s - t}$`,
          ],
          [
            1,
            "Unit eigenvectors: $\\frac{1}{\\sqrt2}\\begin{bmatrix}1\\\\1\\end{bmatrix}$ and $\\frac{1}{\\sqrt2}\\begin{bmatrix}-1\\\\1\\end{bmatrix}$, so $X = \\frac{1}{\\sqrt2}(x+y)$, $Y = \\frac{1}{\\sqrt2}(y-x)$",
          ],
          [
            1,
            `$Q = ${sum([
              [s + t, "X^2"],
              [s - t, "Y^2"],
            ])}$. Both eigenvalues are positive, so it is positive definite`,
          ],
        ],
      };
    },
  ],
  past: { test: [], final: [] },
};
export default lesson;
