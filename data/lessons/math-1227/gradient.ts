import {
  arrow,
  dot,
  graph,
  line,
  path,
  placeIn,
  text,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  arrow3,
  camera,
  curve3,
  cut,
  evenFrame,
  ijk,
  inB,
  joined,
  small_arrow,
  sum,
  tex,
  traced,
  type P2,
  type P3,
} from "./parts-math1227-b";

const dot3 = (a: P3, b: P3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const size = (a: P3) => Math.sqrt(dot3(a, a));

/** A hill with the height 20 - x^2 - 2y^2, seen from above. */
const hill = evenFrame(340, 205, 68, [-4.4, 4.4], [-2.8, 2.8]);
const onHill = placeIn(hill);
const slope = (x: number, y: number): P2 => [-2 * x, -4 * y];
const level =
  (r2: number) =>
  (t: number): P2 => [
    Math.sqrt(r2) * Math.cos(t),
    Math.sqrt(r2 / 2) * Math.sin(t),
  ];
const climb = (t: number, part: string) => {
  const [x, y] = level(11)(t);
  const [u, v] = slope(x, y);
  return small_arrow(
    ...onHill(x, y),
    ...onHill(x + u * 0.17, y + v * 0.17),
    { part, tone: "action" },
    14,
  );
};
const map = [
  [2.6, 6.8, 11, 14.8].map((r2) =>
    traced(hill, level(r2), 0, 2 * Math.PI, { part: "levels" }),
  ),
  climb(0, "arrows flat"),
  climb(Math.PI, "arrows flat"),
  climb(Math.PI / 2, "arrows steep"),
  climb(-Math.PI / 2, "arrows steep"),
  climb(0.8, "arrows"),
  climb(Math.PI - 0.8, "arrows"),
  climb(Math.PI + 0.8, "arrows"),
  climb(-0.8, "arrows"),
  dot(...onHill(0, 0), { part: "top" }),
  text(374, 205, "top", { part: "top", at: "start", small: true }),
];

/** A dome, a point on it, the plane that touches it there and the normal. */
const eye = camera(28, 24, 88, [320, 300]);
const dome = (x: number, y: number): P3 => [x, y, 2.3 - (x * x + y * y) / 3];
const P = dome(0.35, 1.3);
const N: P3 = [(2 * 0.35) / 3, (2 * 1.3) / 3, 1];
const n = N.map((v) => v / size(N)) as P3;
const T1: P3 = [-n[1], n[0], 0].map((v) => v / Math.hypot(n[0], n[1])) as P3;
const T2: P3 = [
  n[1] * T1[2] - n[2] * T1[1],
  n[2] * T1[0] - n[0] * T1[2],
  n[0] * T1[1] - n[1] * T1[0],
];
const onPlane = (a: number, b: number): P3 =>
  P.map((v, i) => v + a * T1[i] + b * T2[i]) as P3;
const touching = [
  [0.7, 1.4, 2.1].map((r) =>
    curve3(eye, (t) => dome(r * Math.cos(t), r * Math.sin(t)), 0, 2 * Math.PI, {
      part: "surface",
      tone: "soft",
    }),
  ),
  [0, 1, 2, 3, 4, 5, 6, 7].map((k) =>
    curve3(
      eye,
      (r) =>
        dome(r * Math.cos((k * Math.PI) / 4), r * Math.sin((k * Math.PI) / 4)),
      0,
      2.1,
      { part: "surface", tone: "soft" },
    ),
  ),
  joined(
    [
      onPlane(-0.85, -0.7),
      onPlane(0.85, -0.7),
      onPlane(0.85, 0.7),
      onPlane(-0.85, 0.7),
    ].map(eye),
    { part: "plane" },
    true,
  ),
  arrow3(eye, P, P.map((v, i) => v + 1.5 * n[i]) as P3, {
    part: "normal",
    tone: "action",
  }),
  dot(...eye(P), { part: "normal plane" }),
  text(
    eye(P.map((v, i) => v + 1.5 * n[i]) as P3)[0] + 20,
    eye(P.map((v, i) => v + 1.5 * n[i]) as P3)[1] - 4,
    "∇φ",
    { part: "normal", tone: "action", at: "start" },
  ),
  text(130, 120, "φ = c", { part: "surface" }),
];

/** The gradient and a direction u. The shadow of one on the other. */
const [px, py] = [150, 330];
const shadow = [
  arrow(px, py, px + 300, py - 250, { part: "gradient" }),
  text(px + 316, py - 262, "∇φ", { part: "gradient", at: "start" }),
  line(px, py, px + 470, py, { part: "u", tone: "soft", dashed: true }),
  arrow(px, py, px + 120, py, { part: "u" }),
  text(px + 80, py + 34, "u", { part: "u" }),
  line(px + 300, py - 250, px + 300, py, {
    part: "shadow",
    tone: "soft",
    dashed: true,
  }),
  path(`M${px} ${py + 62}v10h300v-10`, { part: "shadow", tone: "action" }),
  text(px + 180, py + 50, "slope", {
    part: "shadow",
    tone: "action",
    at: "start",
  }),
  path(
    `M${px + 62} ${py}A62 62 0 0 0 ${px + 62 * Math.cos(Math.atan2(250, 300))} ${py - 62 * Math.sin(Math.atan2(250, 300))}`,
    { part: "angle" },
  ),
  text(px + 86, py - 28, "θ", { part: "angle" }),
];

/** Two surfaces cut across: they meet at P under the angle of the normals. */
const cutFrame = evenFrame(330, 270, 60, [-5, 5], [-2.4, 4]);
const cutAt = placeIn(cutFrame);
const s1 = 0.18;
const s2 = 1.19;
const normal = (s: number, long: number): P2 => [
  (-s * long) / Math.hypot(s, 1),
  long / Math.hypot(s, 1),
];
const meet = [
  graph({
    ...cutFrame,
    curves: [
      { f: (x) => s1 * x + 0.06 * x * x, from: -3.6, to: 3.6, part: "first" },
      { f: (x) => s2 * x - 0.12 * x * x, from: -1.7, to: 3.4, part: "second" },
    ],
  }).slice(-1),
  small_arrow(
    ...cutAt(0, 0),
    ...cutAt(...normal(s1, 3)),
    { part: "n1", tone: "action" },
    14,
  ),
  small_arrow(
    ...cutAt(0, 0),
    ...cutAt(...normal(s2, 3)),
    { part: "n2", tone: "action" },
    14,
  ),
  traced(
    cutFrame,
    (t) => [1.35 * Math.cos(t), 1.35 * Math.sin(t)],
    Math.PI / 2 + Math.atan(s1),
    Math.PI / 2 + Math.atan(s2),
    { part: "n1 n2" },
  ),
  dot(...cutAt(0, 0)),
  text(cutAt(...normal(s1, 3))[0], cutAt(...normal(s1, 3))[1] - 24, "∇f", {
    part: "n1",
    tone: "action",
  }),
  text(cutAt(...normal(s2, 3))[0] - 14, cutAt(...normal(s2, 3))[1] - 12, "∇g", {
    part: "n2",
    tone: "action",
    at: "end",
  }),
  text(cutAt(-0.95, 1.75)[0], cutAt(-0.95, 1.75)[1], "θ", { part: "n1 n2" }),
  text(cutAt(3.6, 0)[0] + 16, cutAt(0, 1.4)[1], "f = c", {
    part: "first",
    at: "start",
  }),
  text(cutAt(-1.7, 0)[0] - 10, cutAt(0, -1.5)[1], "g = d", {
    part: "second",
    at: "end",
  }),
];

const lesson: Lesson = {
  id: "gradient",
  course: "Math 1227",
  title: "The gradient: slope, normal and tangent plane",
  topics: ["Gradient of a scalar function"],
  asked:
    "One question in the finals of 2015 to 2018 and 2021 to 2023, for 3 to 5 marks. The directional derivative comes most often. Tangent planes, the angle between two surfaces and the meaning of the gradient came once each.",
  recap: "write",
  stages: {
    map: {
      label:
        "A hill seen from above. Curves of equal height lie around the top. Arrows cross them at right angles and point to the top. They are longest where the curves are closest.",
      draw: map,
    },
    shadow: {
      label:
        "The gradient and a direction u start at one point, with the angle theta between them. The shadow of the gradient on the line of u is the slope in that direction.",
      draw: shadow,
    },
    touching: {
      label:
        "A dome with a point on it. A flat plane touches the dome there, and the gradient stands at a right angle on both.",
      draw: touching,
    },
    meet: {
      label:
        "Two surfaces cut across. They meet at a point, and there each has its own normal. The angle between the normals is theta.",
      draw: meet,
    },
    slope: {
      steps: [
        "$\\nabla\\phi = 2xy\\,\\hat i + (x^2+z^2)\\hat j + 2yz\\,\\hat k$",
        "At $(2,1,-1)$: $\\nabla\\phi = 4\\hat i + 5\\hat j - 2\\hat k$",
        "$|\\vec a| = \\sqrt{1+4+4} = 3$, so $\\hat u = \\frac13(\\hat i + 2\\hat j - 2\\hat k)$",
        "$\\nabla\\phi\\cdot\\hat u = \\frac13(4 + 10 + 4) = 6$",
        "Greatest slope: $|\\nabla\\phi| = \\sqrt{16+25+4} = \\sqrt{45}$",
      ],
    },
    plane: {
      steps: [
        "Write the surface as $f = xy + z^2 = 3$",
        "$\\nabla f = y\\,\\hat i + x\\,\\hat j + 2z\\,\\hat k$",
        "At $(2,1,1)$: $\\hat i + 2\\hat j + 2\\hat k$",
        "Plane: $1(x-2) + 2(y-1) + 2(z-1) = 0$",
        "Line: $\\dfrac{x-2}{1} = \\dfrac{y-1}{2} = \\dfrac{z-1}{2}$",
      ],
    },
    write: {
      steps: [
        "$\\nabla\\phi$ from three partial derivatives, then the point",
        "Slope along $\\vec a$: divide by $|\\vec a|$, then dot",
        "Greatest slope: $|\\nabla\\phi|$, along $\\nabla\\phi$",
        "Tangent plane: $\\nabla f\\cdot(\\vec r - \\vec r_0) = 0$",
        "Angle of two surfaces: the angle of their gradients",
      ],
    },
  },
  scenes: [
    {
      id: "map",
      title: "The steepest way up",
      lines: [
        {
          say: "This is a hill seen from above. Along each curve the height stays the same.",
          cue: "map:levels,top",
        },
        {
          say: "Stand on a curve. The steepest way up crosses it at a right angle. The gradient is an arrow in that direction.",
          cue: "map:levels,arrows",
        },
        {
          say: "Where the curves lie close together the hill is steep, and the arrow is long. So its length is the greatest slope.",
          cue: "map:levels,steep",
        },
        {
          say: "To find it, take the three partial derivatives. They are its parts along x, y and z.",
          text: "To find it, take the three partial derivatives. They are its parts along $x$, $y$ and $z$.",
          cue: "map:arrows",
          formula:
            "\\nabla\\phi = \\dfrac{\\partial\\phi}{\\partial x}\\hat i + \\dfrac{\\partial\\phi}{\\partial y}\\hat j + \\dfrac{\\partial\\phi}{\\partial z}\\hat k",
        },
      ],
    },
    {
      id: "slope",
      title: "The slope in any direction",
      lines: [
        {
          say: "What if you walk in another direction, u? Then only the part of the gradient along u counts.",
          text: "What if you walk in another direction, $\\hat u$? Then only the part of the gradient along $\\hat u$ counts.",
          cue: "shadow:gradient,u,shadow",
        },
        {
          say: "This is the directional derivative. Its u must have the length one.",
          text: "This is the **directional derivative**. Its $\\hat u$ must have the length 1.",
          cue: "shadow:u,shadow,angle",
          formula: "\\nabla\\phi\\cdot\\hat u = |\\nabla\\phi|\\cos\\theta",
        },
        {
          say: "Here is one with numbers. Find the gradient, and put in the point.",
          cue: "slope:2",
          formula: "\\phi = x^2y + yz^2",
        },
        {
          say: "The direction is given as i plus two j minus two k. Its length is three, so divide by three first.",
          text: "The direction is given as $\\vec a = \\hat i + 2\\hat j - 2\\hat k$. Its length is 3, so divide by 3 first.",
          cue: "slope:3",
        },
        {
          say: "The dot product gives six. In the direction of the gradient itself the slope would be a little more.",
          text: "The dot product gives 6. In the direction of the gradient itself the slope would be a little more, about 6.7.",
          cue: "slope:5",
        },
      ],
      stop: {
        question:
          "At a point $\\nabla\\phi = 3\\hat i + 4\\hat j$. What is the slope in the direction $3\\hat i + 4\\hat j$?",
        say: "At a point the gradient is three i plus four j. What is the slope in the same direction?",
        choices: ["$25$", "$5$", "$7$", "$1$"],
        answer: 1,
        because:
          "First make the direction a unit vector: $\\frac15(3\\hat i + 4\\hat j)$. Then $\\frac15(9 + 16) = 5$, which is $|\\nabla\\phi|$. Who forgets to divide gets 25.",
      },
    },
    {
      id: "normal",
      title: "Normal to a surface",
      lines: [
        {
          say: "In space, all points with one value of phi make a surface.",
          text: "In space, all points with one value of $\\phi$ make a surface.",
          cue: "touching:surface",
          formula: "\\phi(x,y,z) = c",
        },
        {
          say: "Move a little along it. Phi does not change, so the gradient has no part along your step.",
          text: "Move a little along it. $\\phi$ does not change, so the gradient has no part along your step.",
          cue: "touching:surface,plane",
          formula: "d\\phi = \\nabla\\phi\\cdot d\\vec r = 0",
        },
        {
          say: "So the gradient is normal to the surface. That is its meaning in geometry.",
          cue: "touching:surface,normal",
        },
        {
          say: "With a normal and a point, you can write the tangent plane and the normal line.",
          cue: "plane:3",
          formula: "",
        },
        {
          say: "The numbers of the normal stand in front of the brackets in the plane, and below in the line.",
          cue: "plane:5",
        },
      ],
    },
    {
      id: "angle",
      title: "Two surfaces",
      lines: [
        {
          say: "Two surfaces meet at a point. The angle between them is the angle between their normals.",
          cue: "meet:first,second,n1,n2",
          formula:
            "\\cos\\theta = \\dfrac{|\\nabla f\\cdot\\nabla g|}{|\\nabla f|\\,|\\nabla g|}",
        },
        {
          say: "So find both gradients at the common point, and use the dot product. The bars give the acute angle.",
          cue: "meet:n1,n2",
        },
      ],
      stop: {
        question:
          "Which vector is normal to the sphere $x^2+y^2+z^2 = 14$ at $(1,2,3)$?",
        say: "Which vector is normal to this sphere at the point one, two, three?",
        choices: [
          "$\\hat i + 2\\hat j + 3\\hat k$",
          "$3\\hat i - \\hat k$",
          "$2\\hat i + 2\\hat j + 2\\hat k$",
          "$14\\,\\hat k$",
        ],
        answer: 0,
        because:
          "$\\nabla f = 2x\\hat i + 2y\\hat j + 2z\\hat k = 2\\hat i + 4\\hat j + 6\\hat k$, which is along $\\hat i + 2\\hat j + 3\\hat k$. On a sphere it is the radius. $3\\hat i - \\hat k$ is at a right angle to it, so it lies in the tangent plane.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Find the gradient first, and put in the point.",
          cue: "write:1",
        },
        {
          say: "For a slope, make the direction a unit vector, and take the dot product.",
          cue: "write:2",
        },
        {
          say: "The greatest slope is the length of the gradient, in its own direction.",
          cue: "write:3",
        },
        {
          say: "For planes and angles, the gradient is the normal of the surface.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    // phi = p x^2 y + q y z
    const one = rand.of<{ p: number; q: number; at: P3; a: P3 }>([
      { p: 1, q: 2, at: [1, 2, 3], a: [2, 2, 1] },
      { p: 2, q: 1, at: [1, 3, -2], a: [2, 1, 2] },
      { p: 1, q: 3, at: [2, 1, 1], a: [2, -2, 1] },
      { p: 3, q: 1, at: [1, 1, 4], a: [2, 3, 6] },
    ]);
    const [x, y, z] = one.at;
    const grad: P3 = [2 * one.p * x * y, one.p * x * x + one.q * z, one.q * y];
    const along = dot3(grad, one.a) / size(one.a);
    const phi = sum([
      [one.p, "x^2y"],
      [one.q, "yz"],
    ]);

    const [a, b, c] = rand.of<P3>([
      [1, 2, 2],
      [2, 3, 6],
      [4, 1, 8],
      [2, 6, 9],
    ]);
    const steep = size([a, b, c]);

    // The surface x^2 + k y z = c at (x0, y0, z0)
    const s = rand.of<{ k: number; at: P3 }>([
      { k: 1, at: [1, 2, 3] },
      { k: 1, at: [2, 1, 3] },
      { k: 2, at: [1, 1, 2] },
      { k: 1, at: [3, 1, 2] },
    ]);
    const [x0, y0, z0] = s.at;
    const n0: P3 = [2 * x0, s.k * z0, s.k * y0];
    const plane = (v: P3, right: number) =>
      `$${sum([
        [v[0], "x"],
        [v[1], "y"],
        [v[2], "z"],
      ])} = ${tex(right)}$`;
    const right = dot3(n0, s.at);

    const two = rand.of<{ f: P3; g: P3 }>([
      { f: [1, 2, 2], g: [2, 1, 2] },
      { f: [1, 2, 2], g: [2, -1, 2] },
      { f: [2, 1, 2], g: [3, 0, 4] },
      { f: [2, 3, 6], g: [1, 2, 2] },
    ]);
    const cos = Math.abs(dot3(two.f, two.g)) / size(two.f) / size(two.g);
    const angle = (Math.acos(cos) * 180) / Math.PI;

    return [
      number(
        `Find the directional derivative of $\\phi = ${phi}$ at $(${one.at.join(", ")})$ in the direction $${ijk(one.a)}$. Round to two decimals.`,
        cut(along),
        "",
        `$\\nabla\\phi = ${ijk(grad)}$ at the point, and $|\\vec a| = ${size(one.a)}$. So $\\frac{1}{${size(one.a)}}(${grad.map((g, i) => `${inB(g)}\\cdot${inB(one.a[i])}`).join(" + ")}) = ${tex(along)}$.`,
      ),
      number(
        `The height is $\\phi = ${sum([
          [a, "x"],
          [b, "y"],
          [c, "z"],
        ])}$. What is its greatest rate of change?`,
        steep,
        "",
        `It is the length of the gradient: $\\sqrt{${a * a} + ${b * b} + ${c * c}} = ${steep}$.`,
      ),
      choice(
        rand,
        `What is the tangent plane of $x^2 + ${sum([[s.k, "yz"]])} = ${x0 * x0 + s.k * y0 * z0}$ at $(${s.at.join(", ")})$?`,
        [
          plane(n0, right),
          plane(n0, right + 2),
          plane([n0[0], n0[2], n0[1]], n0[0] * x0 + n0[2] * y0 + n0[1] * z0),
          plane([n0[0], -n0[1], n0[2]], n0[0] * x0 - n0[1] * y0 + n0[2] * z0),
        ],
        `$\\nabla f = 2x\\,\\hat i + ${sum([[s.k, "z"]])}\\,\\hat j + ${sum([[s.k, "y"]])}\\,\\hat k = ${ijk(n0)}$ at the point. This is the normal, and the point itself must fit: ${n0.map((v, i) => `$${v}\\cdot${s.at[i]}$`).join(" + ")} $= ${right}$.`,
      ),
      number(
        `At a common point two surfaces have $\\nabla f = ${ijk(two.f)}$ and $\\nabla g = ${ijk(two.g)}$. Find the acute angle between the surfaces, to one decimal.`,
        cut(angle, 1),
        "°",
        `$\\cos\\theta = \\dfrac{${Math.abs(dot3(two.f, two.g))}}{${size(two.f)}\\cdot${size(two.g)}} = ${tex(cos, 4)}$, so $\\theta = ${tex(angle, 1)}°$.`,
      ),
      sort(
        rand,
        "At a point $\\nabla\\phi = 3\\hat i + 4\\hat j$. What does $\\phi$ do when you walk this way?",
        {
          "It grows": ["$\\hat i + \\hat j$", "$2\\hat i - \\hat j$"],
          "It stays": ["$4\\hat i - 3\\hat j$", "$-4\\hat i + 3\\hat j$"],
          "It falls": ["$-\\hat i$", "$3\\hat i - 4\\hat j$"],
        },
        "Look at the sign of the dot product with $3\\hat i + 4\\hat j$. It is zero at a right angle. For $3\\hat i - 4\\hat j$ it is $9 - 16 = -7$.",
      ),
      order(
        rand,
        "Find the directional derivative of $\\phi$ at $P$ along $\\vec a$. What comes first?",
        [
          "Take the three partial derivatives of $\\phi$",
          "Put the numbers of $P$ into $\\nabla\\phi$",
          "Divide $\\vec a$ by its length and take the dot product",
        ],
        "First differentiate, then put in the point. The other way round there is nothing left to differentiate.",
      ),
    ];
  },
  written: [
    (rand) => {
      const k = rand.of([1, 2, 3]);
      const g: P3 = [4 + k, 4, k + 1];
      return {
        ask: `$\\phi = xy^2 + ${sum([[k, "xz"]])} + z$ at the point $(1, 2, 1)$. (i) Find its directional derivative in the direction $2\\hat i + \\hat j - 2\\hat k$. (ii) In which direction is it greatest, and how big is it then?`,
        guide: [
          [
            1,
            `$\\nabla\\phi = (y^2 + ${sum([[k, "z"]])})\\hat i + 2xy\\,\\hat j + (${sum([[k, "x"]])} + 1)\\hat k$`,
          ],
          [1, `At $(1,2,1)$: $${ijk(g)}$`],
          [1, "$\\hat u = \\frac13(2\\hat i + \\hat j - 2\\hat k)$"],
          [
            1,
            `$\\nabla\\phi\\cdot\\hat u = \\frac13(${2 * g[0]} + 4 - ${2 * (k + 1)}) = ${tex((2 * g[0] + 4 - 2 * (k + 1)) / 3)}$`,
          ],
          [
            1,
            `Greatest along $\\nabla\\phi$ itself, with $|\\nabla\\phi| = \\sqrt{${(4 + k) ** 2 + 16 + (k + 1) ** 2}} = ${tex(Math.hypot(4 + k, 4, k + 1))}$`,
          ],
        ],
      };
    },
    (rand) => {
      const [x0, y0] = rand.of([
        [1, 2],
        [2, 1],
        [3, 2],
      ]);
      const v: P3 = [2 * x0, 6 * y0, -1];
      const z0 = x0 * x0 + 3 * y0 * y0;
      return {
        ask: `Find the equations of the tangent plane and the normal line of the surface $z = x^2 + 3y^2$ at $(${x0}, ${y0}, ${z0})$.`,
        guide: [
          [1, "Write it as $f = x^2 + 3y^2 - z = 0$"],
          [
            1,
            `$\\nabla f = 2x\\,\\hat i + 6y\\,\\hat j - \\hat k = ${ijk(v)}$ at the point`,
          ],
          [
            1,
            `Plane: $${v[0]}(x - ${x0}) + ${v[1]}(y - ${y0}) - (z - ${z0}) = 0$, so $${sum(
              [
                [v[0], "x"],
                [v[1], "y"],
                [-1, "z"],
              ],
            )} = ${v[0] * x0 + v[1] * y0 - z0}$`,
          ],
          [
            1,
            `Line: $\\dfrac{x - ${x0}}{${v[0]}} = \\dfrac{y - ${y0}}{${v[1]}} = \\dfrac{z - ${z0}}{-1}$`,
          ],
        ],
      };
    },
  ],
  past: {
    test: [],
    final: [
      "cf94ff62-d448-417c-8da4-6320af14b2ed",
      "6ca6e472-d55d-4217-9baf-d03868ada35a",
      "0bd12cc7-81f1-4339-a627-4049924c5231",
      "ffa79c8b-a103-40a9-af1a-dd4d40cef5b1",
      "8ee0fca9-78db-47ae-96ec-22932f1bf654",
      "39de4d34-5e85-4a58-84ab-764b0123a3ce",
    ],
  },
};
export default lesson;
