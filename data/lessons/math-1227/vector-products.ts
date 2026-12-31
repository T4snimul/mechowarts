import { arrow, dot, line, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  add,
  arrow3,
  box3,
  cross3,
  dot3,
  hat,
  line3,
  norm3,
  sub,
  tidy,
  triple,
  type V3,
} from "./parts-math-a";

const O: [number, number] = [110, 330];
const Atip: [number, number] = [330, 330];
const Btip: [number, number] = [225, 166];

const pair = [
  path("M110 330L330 330L445 166L225 166Z", { part: "area", tone: "soft" }),
  arrow(...O, ...Atip, { part: "a" }),
  arrow(...O, ...Btip, { part: "b" }),
  line(225, 166, 225, 352, {
    part: "projection",
    dashed: true,
    tone: "action",
  }),
  line(110, 352, 225, 352, { part: "projection", tone: "action" }),
  path("M158 330A48 48 0 0 0 137.5 290.7", { part: "angle" }),
  text(348, 346, "A", { part: "a" }),
  text(204, 150, "B", { part: "b" }),
  text(172, 302, "θ", { part: "angle", small: true }),
  text(168, 376, "B cos θ", {
    part: "projection",
    tone: "action",
    small: true,
  }),
  text(322, 246, "area", { part: "area", small: true }),
];

const boxOrigin: [number, number] = [270, 262];
const boxScale = 118;
const a3: V3 = [1.5, 0, 0];
const b3: V3 = [0, 1.4, 0];
const c3: V3 = [0, 0, 1.5];
const box = [
  box3([0, 0, 0], a3, b3, c3, { part: "box" }, boxOrigin, boxScale),
  arrow3([0, 0, 0], a3, { part: "a tet" }, boxOrigin, boxScale),
  arrow3([0, 0, 0], b3, { part: "b tet" }, boxOrigin, boxScale),
  arrow3([0, 0, 0], c3, { part: "c tet", tone: "action" }, boxOrigin, boxScale),
  line3(a3, b3, { part: "tet" }, boxOrigin, boxScale),
  line3(b3, c3, { part: "tet" }, boxOrigin, boxScale),
  line3(c3, a3, { part: "tet" }, boxOrigin, boxScale),
  text(150, 346, "A", { part: "a tet" }),
  text(446, 282, "B", { part: "b tet" }),
  text(270, 60, "C", { part: "c tet", tone: "action" }),
  text(442, 180, "volume", { part: "box", small: true, at: "start" }),
];

const work = [
  arrow(140, 290, 328, 158, { part: "work", tone: "action", only: true }),
  arrow(140, 290, 408, 290, { part: "work", only: true }),
  line(328, 158, 328, 290, {
    part: "work",
    dashed: true,
    tone: "soft",
    only: true,
  }),
  text(344, 150, "F", { part: "work", tone: "action", only: true }),
  text(430, 290, "d", { part: "work", only: true }),
];

const moment = [
  dot(170, 290, { part: "moment", only: true }),
  arrow(170, 290, 330, 210, { part: "moment", only: true }),
  arrow(330, 210, 444, 286, {
    part: "moment",
    tone: "action",
    only: true,
  }),
  text(144, 300, "O", { part: "moment", only: true }),
  text(236, 232, "r", { part: "moment", only: true }),
  text(464, 302, "F", { part: "moment", tone: "action", only: true }),
];

const angle = [
  arrow(100, 320, 480, 320, { part: "angle", only: true }),
  arrow(100, 320, 100, 100, { part: "angle", only: true }),
  arrow(100, 320, 380, 180, {
    part: "angle",
    tone: "action",
    only: true,
  }),
  path("M160 320A60 60 0 0 0 153.6 293.2", { part: "angle", only: true }),
  text(494, 320, "x", { part: "angle", only: true }),
  text(100, 80, "y", { part: "angle", only: true }),
  text(396, 172, "A", {
    part: "angle",
    tone: "action",
    only: true,
  }),
  text(178, 300, "α", { part: "angle", small: true, only: true }),
];

const plane = [
  path("M170 260L410 210L540 320L300 370Z", {
    part: "plane",
    tone: "soft",
    only: true,
  }),
  dot(360, 285, { part: "point", only: true }),
  arrow(360, 285, 330, 120, {
    part: "normal",
    tone: "action",
    only: true,
  }),
  text(250, 272, "plane", { part: "plane", small: true, only: true }),
  text(384, 298, "P", { part: "point", only: true }),
  text(326, 102, "N", {
    part: "normal",
    tone: "action",
    only: true,
  }),
];

const lesson: Lesson = {
  id: "vector-products",
  course: "Math 1227",
  title: "Dot, cross and triple products",
  topics: ["Product of vectors"],
  asked:
    "The class tests of 2020 and 2022 to 2025 ask for the volume of a tetrahedron, a perpendicular vector and the moment of a force. The finals of 2014, 2016, 2020, 2022 and 2024 ask for angles with the axes, a perpendicular vector, a volume, work and a plane, for 3 or 4 marks.",
  recap: "write",
  stages: {
    pair: {
      label:
        "Two arrows A and B from one point. The area of the parallelogram between them is the length of the cross product. A dashed line drops from the tip of B onto A, and cuts off the length B cosine theta.",
      draw: pair,
    },
    parts: {
      points: [
        "$\\vec A\\cdot\\vec B=A_xB_x+A_yB_y+A_zB_z$",
        "$\\vec A\\times\\vec B=\\begin{vmatrix}\\hat i&\\hat j&\\hat k\\\\A_x&A_y&A_z\\\\B_x&B_y&B_z\\end{vmatrix}$",
        "$\\cos\\theta=\\dfrac{\\vec A\\cdot\\vec B}{AB}$",
      ],
    },
    box: {
      label:
        "A box with three edges A, B and C from one corner, and the tetrahedron formed by joining the three tips of those edges.",
      draw: box,
    },
    uses: {
      label:
        "Four small drawings: force and displacement for work, position and force for a moment, a vector making an angle with an axis, and a plane with a normal.",
      draw: [...work, ...moment, ...angle, ...plane],
    },
    write: {
      steps: [
        "Choose the product: dot for work and angle, cross for moment and perpendicular",
        "Put the components into the product or the determinant",
        "Simplify to one number or one vector",
        "For volume take the modulus of the triple product; divide by six for a tetrahedron",
        "For a plane write $\\vec N\\cdot(\\vec r-\\vec p)=0$",
      ],
    },
  },
  scenes: [
    {
      id: "pair",
      title: "Two ways to multiply",
      lines: [
        {
          say: "There are two useful ways to multiply two arrows. The dot product tells how much one arrow lies along the other.",
          text: "There are two useful ways to multiply two arrows. The **dot product** tells how much one arrow lies along the other.",
          cue: "pair:projection,a,b",
          formula: "\\vec A\\cdot\\vec B=AB\\cos\\theta",
        },
        {
          say: "The cross product gives the area of the parallelogram they enclose, and points straight out of that plane.",
          text: "The **cross product** gives the area of the parallelogram they enclose, and points straight out of that plane.",
          cue: "pair:area,a,b,angle",
          formula: "|\\vec A\\times\\vec B|=AB\\sin\\theta",
        },
        {
          say: "So the dot product is an ordinary number and the cross product is a vector. Learn which question asks for which.",
          cue: "pair:area,projection,angle",
          formula:
            "\\vec A\\cdot\\vec B\\ \\text{scalar},\\quad \\vec A\\times\\vec B\\ \\text{vector}",
        },
        {
          say: "Both products depend only on the two lengths and the angle between the arrows.",
          cue: "pair:angle,a,b",
        },
      ],
    },
    {
      id: "parts",
      title: "Products in components",
      lines: [
        {
          say: "In components, multiply matching parts and add them for the dot product. The answer is an ordinary number.",
          cue: "parts:1",
          formula: "\\vec A\\cdot\\vec B=A_xB_x+A_yB_y+A_zB_z",
        },
        {
          say: "For the cross product, put the two vectors below i, j and k in a determinant. Then expand along the top row.",
          cue: "parts:2",
        },
        {
          say: "The angle between them follows from the dot product. Divide it by the product of their lengths and take the inverse cosine.",
          cue: "parts:3",
          formula: "\\cos\\theta=\\dfrac{\\vec A\\cdot\\vec B}{AB}",
        },
      ],
      stop: {
        question:
          "For $\\vec A=\\hat i+2\\hat j$ and $\\vec B=2\\hat i+\\hat j$, what is $\\cos\\theta$?",
        say: "For A equals i plus two j, and B equals two i plus j, what is cosine theta?",
        choices: ["$\\dfrac45$", "$\\dfrac35$", "$0$", "$1$"],
        answer: 0,
        because:
          "The dot product is $2+2=4$ and both lengths are $\\sqrt5$, so the cosine is $4/5$.",
      },
    },
    {
      id: "triple",
      title: "Volume of a box",
      lines: [
        {
          say: "For three arrows, the scalar triple product is A dot B cross C. Its modulus is the volume of the box they span.",
          text: "For three arrows, the **scalar triple product** is $\\vec A\\cdot(\\vec B\\times\\vec C)$. Its modulus is the volume of the box they span.",
          cue: "box:box,a,b,c",
          formula: "V=|\\vec A\\cdot(\\vec B\\times\\vec C)|",
        },
        {
          say: "The sign tells whether the arrows are right handed or left handed. If the value is zero, all three arrows lie in one plane.",
          cue: "box:box",
        },
        {
          say: "A tetrahedron built on three edges is one sixth of that box.",
          cue: "box:tet",
          formula:
            "V_{\\text{tet}}=\\dfrac16|\\vec A\\cdot(\\vec B\\times\\vec C)|",
        },
      ],
    },
    {
      id: "uses",
      title: "Where they are used",
      lines: [
        {
          say: "Work is the dot product of force and displacement. Only the part of the force along the path does work.",
          cue: "uses:work",
          formula: "W=\\vec F\\cdot\\vec d",
        },
        {
          say: "The moment of a force about a point is r cross F. Here r goes from that point to the place where the force acts.",
          text: "The moment of a force about a point is $\\vec r\\times\\vec F$. Here $\\vec r$ goes from that point to the place where the force acts.",
          cue: "uses:moment",
          formula: "\\vec M=\\vec r\\times\\vec F",
        },
        {
          say: "The cosine of the angle a vector makes with the x axis is its x component over its length. The same holds for the y and z axes.",
          cue: "uses:angle",
          formula: "\\cos\\alpha=\\dfrac{A_x}{A}",
        },
        {
          say: "A plane through a point P with normal N holds every point r where N dot r minus p is zero.",
          cue: "uses:plane,point,normal",
          formula: "\\vec N\\cdot(\\vec r-\\vec p)=0",
        },
      ],
      stop: {
        question:
          "A force $\\vec F=2\\hat i+\\hat j$ acts at the point with position vector $\\vec r=\\hat i-3\\hat j$. What is its moment about the origin?",
        say: "A force of two i plus j acts at the point with position vector i minus three j. What is its moment about the origin?",
        choices: ["$7\\hat k$", "$-7\\hat k$", "$5\\hat k$", "$-5\\hat k$"],
        answer: 0,
        because:
          "$\\vec r\\times\\vec F=(r_xF_y-r_yF_x)\\hat k=(1\\cdot1-(-3)\\cdot2)\\hat k=7\\hat k$.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Choose the product the question needs: dot for work or angle, cross for moment or a perpendicular vector.",
          cue: "write:1",
          formula: "",
        },
        {
          say: "Put the components in and simplify to one number or one vector.",
          cue: "write:3",
        },
        {
          say: "For a volume, take the modulus of the triple product. Divide by six for a tetrahedron.",
          cue: "write:4",
        },
        {
          say: "For a plane, write N dot r minus p equals zero and substitute the point.",
          cue: "write:5",
          formula: "\\vec N\\cdot(\\vec r-\\vec p)=0",
        },
      ],
    },
  ],
  practice: (rand) => {
    const workSet = rand.of([
      {
        F: [3, -1, 2] as V3,
        Q: [1, 0, 2] as V3,
        R: [4, 2, 0] as V3,
      },
      {
        F: [2, 4, -1] as V3,
        Q: [0, 1, 1] as V3,
        R: [3, 1, 3] as V3,
      },
      {
        F: [1, -2, 3] as V3,
        Q: [2, 3, -1] as V3,
        R: [0, 1, 2] as V3,
      },
      {
        F: [4, 1, -2] as V3,
        Q: [1, 2, 0] as V3,
        R: [2, 4, -3] as V3,
      },
    ]);
    const d = sub(workSet.R, workSet.Q);
    const W = dot3(workSet.F, d);
    const areaSet = rand.of([
      { A: [2, 1, 0] as V3, B: [1, 2, 0] as V3 },
      { A: [3, 1, 0] as V3, B: [1, 2, 0] as V3 },
      { A: [1, 2, 2] as V3, B: [2, 1, -2] as V3 },
      { A: [1, 2, 0] as V3, B: [2, 0, 0] as V3 },
    ]);
    const area = Math.round(norm3(cross3(areaSet.A, areaSet.B)));
    const momentSet = rand.of([
      { r: [2, -1, 3] as V3, F: [4, 1, 2] as V3 },
      { r: [1, 3, 0] as V3, F: [2, -1, 3] as V3 },
      { r: [-2, 1, 0] as V3, F: [3, 5, 1] as V3 },
      { r: [3, -2, 1] as V3, F: [-1, 4, 2] as V3 },
    ]);
    const Mz =
      momentSet.r[0] * momentSet.F[1] - momentSet.r[1] * momentSet.F[0];
    const perpSet = rand.of([
      { A: [1, 2, 0] as V3, B: [0, 1, 2] as V3 },
      { A: [2, 0, 1] as V3, B: [1, 1, 0] as V3 },
    ]);
    const perp = cross3(perpSet.A, perpSet.B);
    const trio = (v: V3) => `(${v.map((n) => tidy(n)).join(", ")})`;
    const tetSet = rand.of([
      { A: [1, 2, 2] as V3, B: [2, 1, -2] as V3, C: [2, 0, 1] as V3 },
      { A: [1, 1, 0] as V3, B: [1, -1, 0] as V3, C: [1, 2, 3] as V3 },
      { A: [2, 0, 0] as V3, B: [1, 3, 0] as V3, C: [1, 1, 2] as V3 },
      { A: [1, 1, 1] as V3, B: [2, 0, 1] as V3, C: [2, 1, 0] as V3 },
    ]);
    const tripleValue = triple(tetSet.A, tetSet.B, tetSet.C);
    const volume = Math.abs(tripleValue) / 6;
    return [
      number(
        `A constant force $\\vec F=${hat(workSet.F)}$ moves a particle from $${trio(workSet.Q)}$ to $${trio(workSet.R)}$. Find the work done.`,
        W,
        "",
        `The displacement is $\\vec d=${hat(d)}$, so $W=\\vec F\\cdot\\vec d=${tidy(W)}$.`,
      ),
      number(
        `Find the area of the parallelogram whose edges are $\\vec A=${hat(areaSet.A)}$ and $\\vec B=${hat(areaSet.B)}$.`,
        area,
        "square units",
        `$|\\vec A\\times\\vec B|=${area}$, which is the area of the parallelogram.`,
      ),
      number(
        `A force $\\vec F=${hat(momentSet.F)}$ acts at the point with position vector $\\vec r=${hat(momentSet.r)}$. Find the z component of its moment $\\vec r\\times\\vec F$ about the origin.`,
        Mz,
        "",
        `The z component is $r_xF_y-r_yF_x=${tidy(Mz)}$.`,
      ),
      choice(
        rand,
        `Which vector is perpendicular to both $\\vec A=${hat(perpSet.A)}$ and $\\vec B=${hat(perpSet.B)}$?`,
        [
          `$${hat(perp)}$`,
          `$${hat(add(perpSet.A, perpSet.B))}$`,
          `$${hat(sub(perpSet.A, perpSet.B))}$`,
          `$${hat(add(perp, perpSet.A))}$`,
        ],
        `The cross product $\\vec A\\times\\vec B=${hat(perp)}$ is perpendicular to both vectors.`,
      ),
      sort(
        rand,
        "Sort each product as a scalar or a vector.",
        {
          Scalar: [
            "$\\vec A\\cdot\\vec B$",
            "$\\vec A\\cdot(\\vec B\\times\\vec C)$",
            "$|\\vec A\\times\\vec B|$",
            "$\\vec A\\cdot\\vec B+\\vec B\\cdot\\vec C$",
          ],
          Vector: [
            "$\\vec A\\times\\vec B$",
            "$(\\vec A\\times\\vec B)\\times\\vec C$",
            "$(\\vec A\\cdot\\vec B)\\vec C$",
            "$\\vec A\\times(\\vec B+\\vec C)$",
          ],
        },
        "A dot product is a number, even when one side is a vector cross product. A cross product of vectors is a vector.",
      ),
      order(
        rand,
        "You need a vector of length 5 perpendicular to two given vectors. Put the steps in order.",
        [
          "Find $\\vec A\\times\\vec B$ from the components",
          "Divide it by its own length to get a unit vector",
          "Multiply the unit vector by 5",
          "Check this answer: its dot products with $\\vec A$ and $\\vec B$ are zero",
        ],
        "The cross product gives the direction; dividing by its length and multiplying by 5 fixes the size.",
      ),
      number(
        `Find the volume of the tetrahedron whose edges from one vertex are $\\vec A=${hat(tetSet.A)}$, $\\vec B=${hat(tetSet.B)}$ and $\\vec C=${hat(tetSet.C)}$.`,
        volume,
        "cubic units",
        `The triple product is $${tidy(tripleValue)}$, so the volume is $\\dfrac{${Math.abs(tripleValue)}}6=${tidy(volume)}$.`,
      ),
    ];
  },
  written: [
    () => ({
      ask: "Find a unit vector perpendicular to both $\\vec A=\\hat i+2\\hat j+2\\hat k$ and $\\vec B=2\\hat i+\\hat j-2\\hat k$. Also find the area of the triangle whose two sides are $\\vec A$ and $\\vec B$.",
      guide: [
        [
          1,
          "Write the cross product with a determinant, or use the component formula.",
        ],
        [
          1,
          "$\\vec A\\times\\vec B=-6\\hat i+6\\hat j-3\\hat k$, whose length is $9$.",
        ],
        [
          1,
          "Divide by $9$: the unit vector is $\\dfrac{-2\\hat i+2\\hat j-\\hat k}{3}$ (or its negative).",
        ],
        [
          1,
          "Triangle area $=\\dfrac12|\\vec A\\times\\vec B|=\\dfrac92$ square units.",
        ],
      ],
    }),
    () => ({
      ask: "Find the equation of the plane perpendicular to $\\vec A=3\\hat i-\\hat j+2\\hat k$ and passing through the point $(1, 2, -1)$.",
      guide: [
        [
          1,
          "The normal is $\\vec N=3\\hat i-\\hat j+2\\hat k$. Write $\\vec N\\cdot(\\vec r-\\vec p)=0$.",
        ],
        [1, "Put $(x,y,z)$ and $(1,2,-1)$: $3(x-1)-(y-2)+2(z+1)=0$."],
        [1, "Simplify to $3x-y+2z+1=0$."],
      ],
    }),
  ],
  past: {
    test: [
      "59fa2f9b-202d-44f9-ac9b-58a99b92ab65",
      "0e430c8b-1646-4070-8dc8-51a1e0cc0ce6",
      "a9c0f198-6ecf-44b9-b555-ff7f390ccfe2",
      "f9000533-baa1-48cd-a3c4-79e2ca83b366",
    ],
    final: [
      "21611d51-167a-4328-a979-cb518568f752",
      "3243d6cb-d52c-499b-9886-f16492d292aa",
      "62559e7e-5356-4089-a82b-7177ea29e8fa",
      "7e0c7ac4-861a-4683-96bf-7bf12607be31",
      "80713279-6b20-4126-a7fc-14d0b30ed1ae",
    ],
  },
};
export default lesson;
