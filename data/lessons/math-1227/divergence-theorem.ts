import { box, dot, line, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  arrow3,
  camera,
  curve3,
  line3,
  small_arrow,
  sum,
  tex,
  type P3,
} from "./parts-math1227-b";

/** A block of six cells. Inside, each wall belongs to two of them. */
const [cw, ch] = [140, 120];
const cells = [
  [0, 1, 2].map((i) =>
    [0, 1].map((j) =>
      box(130 + i * cw, 85 + j * ch, cw, ch, [], { part: "cells" }),
    ),
  ),
  [1, 2].map((i) =>
    [0, 1].map((j) => {
      const [x, y] = [130 + i * cw, 85 + (j + 0.5) * ch];
      return [
        small_arrow(x, y - 12, x + 34, y - 12, { part: "inner" }),
        small_arrow(x, y + 12, x - 34, y + 12, { part: "inner" }),
      ];
    }),
  ),
  [0, 1, 2].map((i) => {
    const x = 130 + (i + 0.5) * cw;
    return [
      small_arrow(x - 12, 85 + ch, x - 12, 85 + ch - 34, { part: "inner" }),
      small_arrow(x + 12, 85 + ch, x + 12, 85 + ch + 34, { part: "inner" }),
      small_arrow(x, 85, x, 35, { part: "skin", tone: "action" }, 14),
      small_arrow(
        x,
        85 + 2 * ch,
        x,
        135 + 2 * ch,
        { part: "skin", tone: "action" },
        14,
      ),
    ];
  }),
  [0, 1].map((j) => {
    const y = 85 + (j + 0.5) * ch;
    return [
      small_arrow(130, y, 80, y, { part: "skin", tone: "action" }, 14),
      small_arrow(
        130 + 3 * cw,
        y,
        180 + 3 * cw,
        y,
        { part: "skin", tone: "action" },
        14,
      ),
    ];
  }),
];

/** A closed surface over its shadow R, with one thin column through it. */
const [cx, cy, rx, ry] = [320, 160, 180, 96];
const onEgg = (x: number, up: number) =>
  cy - up * ry * Math.sqrt(1 - ((x - cx) / rx) ** 2);
const [xa, xb] = [375, 399];
const egg = [
  path(`M${cx - rx} ${cy}A${rx} ${ry} 0 0 1 ${cx + rx} ${cy}`, {
    part: "upper",
  }),
  path(`M${cx - rx} ${cy}A${rx} ${ry} 0 0 0 ${cx + rx} ${cy}`, {
    part: "lower",
  }),
  path(`M${cx - rx} ${cy}A${rx} 30 0 0 0 ${cx + rx} ${cy}`, {
    part: "upper lower",
    tone: "soft",
  }),
  path(`M${cx - rx} ${cy}A${rx} 30 0 0 1 ${cx + rx} ${cy}`, {
    part: "upper lower",
    tone: "soft",
    dashed: true,
  }),
  path(
    `M${cx - rx} 362A${rx} 28 0 1 0 ${cx + rx} 362A${rx} 28 0 1 0 ${cx - rx} 362z`,
    { part: "R" },
  ),
  line(cx - rx, cy, cx - rx, 362, { part: "R", tone: "soft", dashed: true }),
  line(cx + rx, cy, cx + rx, 362, { part: "R", tone: "soft", dashed: true }),
  [xa, xb].map((x) =>
    line(x, onEgg(x, 1), x, 362, { part: "column", tone: "action" }),
  ),
  small_arrow(387, onEgg(387, 1), 419, 8, { part: "n2", tone: "action" }, 14),
  small_arrow(
    387,
    onEgg(387, -1),
    419,
    320,
    { part: "n1", tone: "action" },
    14,
  ),
  text(436, 12, "n_2", { part: "n2", tone: "action", at: "start" }),
  text(436, 304, "n_1", { part: "n1", tone: "action", at: "start" }),
  text(166, 66, "S_2", { part: "upper", at: "end" }),
  text(126, 226, "S_1", { part: "lower", at: "end" }),
  text(250, 362, "R", { part: "R" }),
];

/** The cylinder x^2 + y^2 = 9 from z = 0 to z = 2. */
const eye = camera(35, 24, 58, [330, 285]);
const ring = (z: number, from: number, to: number, look: object) =>
  curve3(eye, (t) => [3 * Math.cos(t), 3 * Math.sin(t), z], from, to, look);
const edge = (35 * Math.PI) / 180;
const rim = (t: number, z: number): P3 => [3 * Math.cos(t), 3 * Math.sin(t), z];
const sideAt = 1.15;
const cylinder = [
  ring(2, 0, 2 * Math.PI, { part: "top side" }),
  ring(0, edge - Math.PI / 2, edge + Math.PI / 2, { part: "bottom side" }),
  ring(0, edge + Math.PI / 2, edge + (3 * Math.PI) / 2, {
    part: "bottom",
    tone: "soft",
    dashed: true,
  }),
  [edge - Math.PI / 2, edge + Math.PI / 2].map((t) =>
    line3(eye, rim(t, 0), rim(t, 2), { part: "side" }),
  ),
  dot(...eye([0, 0, 2]), { part: "top", tone: "action" }),
  arrow3(eye, [0, 0, 2], [0, 0, 4.6], { part: "top", tone: "action" }),
  dot(...eye(rim(sideAt, 1)), { part: "side", tone: "action" }),
  arrow3(eye, rim(sideAt, 1), [5 * Math.cos(sideAt), 5 * Math.sin(sideAt), 1], {
    part: "side",
    tone: "action",
  }),
  dot(...eye([0, 0, 0]), { part: "bottom", tone: "action" }),
  arrow3(eye, [0, 0, 0], [0, 0, -2], { part: "bottom", tone: "action" }),
  text(eye([0, 0, 4.6])[0] + 18, eye([0, 0, 4.6])[1] + 8, "k", {
    part: "top",
    tone: "action",
    at: "start",
  }),
  text(eye([0, 0, -2])[0] + 18, eye([0, 0, -2])[1] + 4, "−k", {
    part: "bottom",
    tone: "action",
    at: "start",
  }),
  text(
    eye([5 * Math.cos(sideAt), 5 * Math.sin(sideAt), 1])[0] + 14,
    eye([5 * Math.cos(sideAt), 5 * Math.sin(sideAt), 1])[1],
    "n",
    { part: "side", tone: "action", at: "start" },
  ),
];

const lesson: Lesson = {
  id: "divergence-theorem",
  course: "Math 1227",
  title: "The divergence theorem of Gauss",
  topics: ["Divergence theorem", "Green theorem and Gauss theorem"],
  asked:
    "In the finals of 2014, 2016 to 2018, 2020 to 2022 and 2024, for 5 or 6 marks, and once for 12. They ask to state and prove it, to use it on a cube or a cylinder, or to verify it.",
  recap: "write",
  stages: {
    cells: {
      label:
        "A block cut into six cells. At each inner wall two arrows point in opposite directions. Only the arrows on the outside of the block have no partner.",
      draw: cells,
    },
    egg: {
      label:
        "A closed surface like an egg above its shadow R. A thin column goes up through it. It enters through the lower part S1, where the normal n1 points down, and leaves through the upper part S2, where the normal n2 points up.",
      draw: egg,
    },
    cylinder: {
      label:
        "A cylinder with its three outward normals: k on the top, minus k on the bottom, and n straight out of the curved side.",
      draw: cylinder,
    },
    proof: {
      steps: [
        "$\\iiint_V\\frac{\\partial F_3}{\\partial z}dV = \\iint_R\\big[F_3\\big]_{z=f_1}^{z=f_2}dx\\,dy$",
        "On $S_2$: $\\;dx\\,dy = \\hat k\\cdot\\hat n_2\\,dS_2$",
        "On $S_1$: $\\;dx\\,dy = -\\hat k\\cdot\\hat n_1\\,dS_1$",
        "Both together: $\\oiint_SF_3\\,\\hat k\\cdot\\hat n\\,dS$",
        "The same for $F_1\\hat i$ and $F_2\\hat j$. Add all three",
      ],
    },
    volume: {
      steps: [
        "$\\nabla\\cdot\\vec F = 2 + 1 + 2z = 3 + 2z$",
        "$\\int_0^2(3+2z)\\,dz = 6 + 4 = 10$",
        "Times the area $\\pi\\cdot3^2$ of the base: $90\\pi$",
      ],
    },
    faces: {
      head: ["Part", "$\\vec F\\cdot\\hat n$", "Flux"],
      rows: [
        ["bottom, $z=0$", "$-z^2 = 0$", "$0$"],
        ["top, $z=2$", "$z^2 = 4$", "$4\\cdot9\\pi = 36\\pi$"],
        ["side", "$\\frac13(2x^2+y^2)$", "$54\\pi$"],
        ["total", "", "$90\\pi$"],
      ],
    },
    side: {
      steps: [
        "$\\nabla(x^2+y^2) = 2x\\,\\hat i + 2y\\,\\hat j$, so $\\hat n = \\frac13(x\\,\\hat i + y\\,\\hat j)$",
        "$x = 3\\cos\\theta$, $\\;y = 3\\sin\\theta$, $\\;dS = 3\\,d\\theta\\,dz$",
        "$\\displaystyle\\int_0^2\\!\\int_0^{2\\pi}(18\\cos^2\\theta + 9\\sin^2\\theta)\\,d\\theta\\,dz$",
        "$= 2\\,(18\\pi + 9\\pi) = 54\\pi$",
      ],
    },
    write: {
      steps: [
        "State it: $V$, its closed surface $S$, $\\hat n$ outward, continuous derivatives",
        "$\\nabla\\cdot\\vec F$, then the triple integral",
        "Split $S$ into parts, each with its outward $\\hat n$",
        "Flat part: put in $z = $ constant. Side: $dS = a\\,d\\theta\\,dz$",
        "Add, and compare both sides",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "Only the skin counts",
      lines: [
        {
          say: "Divergence tells how much flows out of one small box. Now fill a whole solid with such boxes.",
          cue: "cells:cells",
        },
        {
          say: "At an inner wall, what leaves one box enters the next. So these two cancel.",
          cue: "cells:cells,inner",
        },
        {
          say: "Only the outer walls have no neighbour. So all the divergence inside is the flux through the skin.",
          cue: "cells:cells,skin",
        },
        {
          say: "This is the theorem of Gauss. S is closed, and its normal points out.",
          text: "This is the theorem of Gauss. $S$ is closed, and its normal points out.",
          cue: "cells:skin",
          formula:
            "\\iiint_V\\nabla\\cdot\\vec F\\,dV = \\oiint_S\\vec F\\cdot\\hat n\\,dS",
        },
      ],
      stop: {
        question:
          "How much flux of $\\vec r = x\\hat i + y\\hat j + z\\hat k$ leaves a sphere with the radius 2?",
        say: "How much flux of the position vector r leaves a sphere with the radius two?",
        choices: ["$32\\pi$", "$\\frac{32}{3}\\pi$", "$16\\pi$", "$0$"],
        answer: 0,
        because:
          "$\\nabla\\cdot\\vec r = 3$, so the flux is $3\\cdot\\frac43\\pi\\cdot2^3 = 32\\pi$. Check: on the sphere $\\vec r\\cdot\\hat n = 2$, and $2\\cdot16\\pi$ is the same.",
      },
    },
    {
      id: "proof",
      title: "The proof",
      lines: [
        {
          say: "For the proof, cut the surface into a lower part and an upper part. R is their shadow in the x y plane.",
          text: "For the proof, cut the surface into a lower part $S_1$ and an upper part $S_2$. $R$ is their shadow in the $xy$ plane.",
          cue: "egg:upper,lower,R",
          formula: "f_1(x,y) \\le z \\le f_2(x,y)",
        },
        {
          say: "Take only the last part of F, and integrate up along a thin column. Its value at the top, minus its value at the bottom, is left.",
          text: "Take only $F_3$, and integrate up along a thin column. Its value at the top, minus its value at the bottom, is left.",
          cue: "egg:column,upper,lower",
        },
        {
          say: "At the top the normal looks up. At the bottom it looks down, so its dot product with k is negative.",
          text: "At the top the normal looks up. At the bottom it looks down, so $\\hat k\\cdot\\hat n_1$ is negative.",
          cue: "egg:n1,n2,column",
        },
        {
          say: "This sign turns the minus into a plus. So both parts join to the flux through the whole surface.",
          cue: "proof:4",
          formula: "",
        },
        {
          say: "Do the same along x and y, and add the three results. That is the proof.",
          text: "Do the same along $x$ and $y$, and add the three results. That is the proof.",
          cue: "proof:5",
        },
      ],
    },
    {
      id: "verify",
      title: "Verify it on a cylinder",
      lines: [
        {
          say: "To verify means: work out both sides. Here the solid is a cylinder with the radius three and the height two.",
          cue: "cylinder",
          formula: "\\vec F = 2x\\,\\hat i + y\\,\\hat j + z^2\\,\\hat k",
        },
        {
          say: "The volume side is short. Find the divergence, integrate over z, and multiply by the area of the base.",
          text: "The volume side is short. Find the divergence, integrate over $z$, and multiply by the area of the base.",
          cue: "volume",
        },
        {
          say: "For the surface, take the three parts one by one. On the bottom the normal is minus k, on the top it is k.",
          text: "For the surface, take the three parts one by one. On the bottom the normal is $-\\hat k$, on the top it is $\\hat k$.",
          cue: "cylinder:top,bottom",
        },
        {
          say: "On the side, the normal comes from the gradient of x squared plus y squared. It points away from the axis.",
          text: "On the side, the normal comes from the gradient of $x^2+y^2$. It points away from the axis.",
          cue: "cylinder:side",
        },
        {
          say: "Go around with the angle theta. The integral of cosine squared over a full turn is pi, and so is that of sine squared.",
          text: "Go around with the angle $\\theta$. Over a full turn $\\int\\cos^2\\theta\\,d\\theta = \\int\\sin^2\\theta\\,d\\theta = \\pi$.",
          cue: "side",
        },
        {
          say: "Add the three parts. It is ninety pi again, so the theorem holds.",
          text: "Add the three parts. It is $90\\pi$ again, so the theorem holds.",
          cue: "faces",
        },
      ],
      stop: {
        question:
          "On the face $x = 0$ of a box, what is the outward normal, and so $\\vec F\\cdot\\hat n$?",
        say: "On the face x equals zero of a box, what is the outward normal, and so F dot n?",
        choices: [
          "$\\hat i$, so $F_1$",
          "$-\\hat i$, so $-F_1$",
          "$\\hat k$, so $F_3$",
          "$-\\hat i$, so $F_1$",
        ],
        answer: 1,
        because:
          "The box lies on the side $x > 0$, so out of it means towards smaller $x$: $\\hat n = -\\hat i$. Then $\\vec F\\cdot\\hat n = -F_1$, at $x = 0$.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "State the theorem with all its conditions. The surface is closed, and the normal points out.",
          cue: "write:1",
        },
        {
          say: "When you may choose, take the volume side. It is one integral instead of three or six.",
          cue: "write:2",
        },
        {
          say: "To verify, split the surface, and give each part its own normal.",
          cue: "write:4",
        },
        {
          say: "Add the parts, and say that both sides are equal.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [p, q, r] = rand.of<P3>([
      [2, 3, -1],
      [4, -1, 2],
      [1, 5, -3],
      [3, 2, 1],
    ]);
    const a = rand.of([2, 3]);
    const [s, R, h] = rand.of<P3>([
      [3, 2, 1],
      [2, 1, 4],
      [1, 3, 2],
      [4, 2, 2],
    ]);
    const tube = (s * h + h * h) * R * R;
    const [m, rad] = rand.of([
      [2, 3],
      [5, 3],
      [3, 1],
    ]);
    const ball = ((4 * m) / 3) * rad ** 3;
    // F = x^2 i + n y j + yz k over a cube of side c
    const n = rand.of([1, 2, 4]);
    const c = rand.of([1, 2]);
    const whole = c ** 4 + n * c ** 3 + c ** 4 / 2;
    return [
      number(
        `Find the flux of $\\vec F = ${sum([[p, "x"]])}\\,\\hat i ${q < 0 ? "-" : "+"} ${sum([[Math.abs(q), "y"]])}\\,\\hat j ${r < 0 ? "-" : "+"} ${sum([[Math.abs(r), "z"]])}\\,\\hat k$ out of a cube with the side ${a}.`,
        (p + q + r) * a ** 3,
        "",
        `$\\nabla\\cdot\\vec F = ${sum([
          [p, ""],
          [q, ""],
          [r, ""],
        ])} = ${p + q + r}$ everywhere, and the volume is $${a}^3 = ${a ** 3}$. So the flux is ${(p + q + r) * a ** 3}.`,
      ),
      number(
        `$\\vec F = ${sum([[s, "x"]])}\\,\\hat i + z^2\\,\\hat k$. The flux out of the cylinder $x^2+y^2 = ${R * R}$ between $z = 0$ and $z = ${h}$ is $N\\pi$. What is $N$?`,
        tube,
        "",
        `$\\nabla\\cdot\\vec F = ${s} + 2z$, and $\\int_0^{${h}}(${s} + 2z)\\,dz = ${s * h} + ${h * h} = ${s * h + h * h}$. Times the area $${sum([[R * R, "\\pi"]])}$: $N = ${tube}$.`,
      ),
      number(
        `$\\vec F = (${sum([[m, "x"]])} + z)\\hat i + (x - y)\\hat j + (y + z)\\hat k$. Its flux out of a sphere with the radius ${rad} is $N\\pi$. What is $N$?`,
        ball,
        "",
        `$\\nabla\\cdot\\vec F = ${m} - 1 + 1 = ${m}$. The volume is $\\frac43\\pi\\cdot${rad ** 3}$, so $N = ${tex(ball)}$.`,
      ),
      number(
        `Find the flux of $\\vec F = x^2\\hat i + ${sum([[n, "y"]])}\\,\\hat j + yz\\,\\hat k$ out of the cube with all of $x$, $y$, $z$ between 0 and ${c}.`,
        whole,
        "",
        `$\\nabla\\cdot\\vec F = 2x + ${n} + y$. Over the cube: $\\int 2x\\,dV = ${c ** 4}$, $\\int ${n}\\,dV = ${n * c ** 3}$, $\\int y\\,dV = ${c ** 4 / 2}$. The sum is ${whole}.`,
      ),
      choice(
        rand,
        `What is the outward unit normal on the curved side of $x^2 + y^2 = ${R * R + 1}$?`,
        [
          `$\\dfrac{x\\,\\hat i + y\\,\\hat j}{\\sqrt{${R * R + 1}}}$`,
          `$\\dfrac{x\\,\\hat i + y\\,\\hat j}{${R * R + 1}}$`,
          "$2x\\,\\hat i + 2y\\,\\hat j$",
          `$\\dfrac{x\\,\\hat i + y\\,\\hat j + z\\,\\hat k}{\\sqrt{${R * R + 1}}}$`,
        ],
        `The gradient $2x\\,\\hat i + 2y\\,\\hat j$ has the length $2\\sqrt{x^2+y^2} = 2\\sqrt{${R * R + 1}}$ there. Divide by it. The side stands upright, so there is no $\\hat k$ part.`,
      ),
      sort(
        rand,
        "$\\vec F = x\\,\\hat i + y^2\\,\\hat j$ and the cube with $x$, $y$, $z$ between 0 and 1. Is the flux through this face zero?",
        {
          Zero: ["$x = 0$", "$y = 0$", "$z = 0$", "$z = 1$"],
          "Not zero": ["$x = 1$", "$y = 1$"],
        },
        "On $x = 0$ and $y = 0$ the field has no part across the face. It has no $\\hat k$ part at all, so nothing crosses the top or the bottom.",
      ),
      order(
        rand,
        "Prove the theorem for the $F_3$ part. What comes first?",
        [
          "Integrate $\\partial F_3/\\partial z$ over $z$, from $f_1$ to $f_2$",
          "Write $F_3$ at the top minus $F_3$ at the bottom, over $R$",
          "Replace $dx\\,dy$ by $\\hat k\\cdot\\hat n\\,dS$, with a minus below",
          "Join both parts to the integral over the closed surface",
        ],
        "The $z$ integral comes first, because then only values on the surface are left.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "State and prove the divergence theorem of Gauss for a solid that every line parallel to an axis cuts in at most two points.",
      guide: [
        [
          1,
          "$V$ is bounded by the closed surface $S$, $\\vec F$ has continuous derivatives, $\\hat n$ points out: $\\iiint_V\\nabla\\cdot\\vec F\\,dV = \\oiint_S\\vec F\\cdot\\hat n\\,dS$",
        ],
        [
          1,
          "Lower part $S_1$: $z = f_1(x,y)$, upper part $S_2$: $z = f_2(x,y)$, projection $R$, with a sketch",
        ],
        [
          1,
          "$\\iiint_V\\dfrac{\\partial F_3}{\\partial z}dV = \\iint_R[F_3(x,y,f_2) - F_3(x,y,f_1)]\\,dx\\,dy$",
        ],
        [
          2,
          "$dx\\,dy = \\hat k\\cdot\\hat n_2\\,dS_2$ above and $-\\hat k\\cdot\\hat n_1\\,dS_1$ below, so it equals $\\oiint_S F_3\\,\\hat k\\cdot\\hat n\\,dS$",
        ],
        [
          1,
          "In the same way for $F_1\\hat i$ and $F_2\\hat j$, by projection on the other two planes. Add the three equations",
        ],
      ],
      figure: {
        label:
          "The closed surface with its two parts, the column and the shadow R.",
        draw: egg,
      },
    }),
    (rand) => {
      const [R, h] = rand.of([
        [2, 1],
        [1, 3],
        [3, 1],
      ]);
      const top = h * h * R * R;
      const wall = 4 * R * R * h;
      return {
        ask: `Verify the divergence theorem for $\\vec F = 3x\\,\\hat i + y\\,\\hat j + z^2\\,\\hat k$ over the region bounded by $x^2 + y^2 = ${R * R}$, $z = 0$ and $z = ${h}$.`,
        guide: [
          [
            1,
            `$\\nabla\\cdot\\vec F = 4 + 2z$, and $\\int_0^{${h}}(4+2z)\\,dz = ${4 * h + h * h}$. Times $${sum([[R * R, "\\pi"]])}$: the volume integral is $${sum([[(4 * h + h * h) * R * R, "\\pi"]])}$`,
          ],
          [
            1,
            `Bottom, $\\hat n = -\\hat k$: $-z^2 = 0$. Top, $\\hat n = \\hat k$: $${h * h}\\cdot${sum([[R * R, "\\pi"]])} = ${sum([[top, "\\pi"]])}$`,
          ],
          [
            1,
            `Side: $\\hat n = ${R === 1 ? "x\\,\\hat i + y\\,\\hat j" : `\\frac{1}{${R}}(x\\,\\hat i + y\\,\\hat j)`}$, so $\\vec F\\cdot\\hat n = ${R === 1 ? "3x^2+y^2" : `\\frac{1}{${R}}(3x^2+y^2)`}$`,
          ],
          [
            1,
            `$x = ${R === 1 ? "" : R}\\cos\\theta$, $y = ${R === 1 ? "" : R}\\sin\\theta$, $dS = ${R === 1 ? "" : R}\\,d\\theta\\,dz$: $\\int_0^{${h}}\\int_0^{2\\pi}${R === 1 ? "" : R * R}(3\\cos^2\\theta + \\sin^2\\theta)\\,d\\theta\\,dz = ${sum([[wall, "\\pi"]])}$`,
          ],
          [
            1,
            `$${sum([[top, "\\pi"]])} + ${sum([[wall, "\\pi"]])} = ${sum([[top + wall, "\\pi"]])}$, the same as the volume integral. Verified`,
          ],
        ],
      };
    },
  ],
  past: {
    test: [],
    final: [
      "3b8cfe25-a1ad-472d-a4b8-fb89a8d29108",
      "1b9aeff4-13c5-40b6-8da2-5f2e4d6e5f9e",
      "540e5944-2d7f-46b4-b9f1-21708ad5b2eb",
      "0fd2c4f7-19c1-4dc9-b66f-5c21b9fd18fa",
      "d92d9ed7-812a-4924-b832-10789d1ffda7",
    ],
  },
};
export default lesson;
