import { arrow, dot, line, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { hat, poly2, tidy, type V2, type V3 } from "./parts-math-a";

const at = (x: number): V2 => [x, 350 - 0.0012 * (x - 120) ** 2];
const pathPoints = Array.from({ length: 36 }, (_, i) => at(80 + i * 14));
const P: V2 = at(360);
const tHat: V2 = [0.8665, -0.4991];
const nHat: V2 = [-0.4991, -0.8665];
const add2 = (p: V2, q: V2): V2 => [p[0] + q[0], p[1] + q[1]];
const scale2 = (p: V2, k: number): V2 => [p[0] * k, p[1] * k];
const rStart: V2 = [70, 370];
const vTip = add2(P, scale2(tHat, 120));
const aTip: V2 = [327, 192];

const curve = [
  poly2(pathPoints, { part: "path" }),
  arrow(...rStart, ...P, { part: "position" }),
  dot(...P, { part: "point" }),
  arrow(...P, ...vTip, { part: "velocity" }),
  arrow(...P, ...aTip, { part: "accel" }),
  text(52, 386, "O", { part: "position" }),
  text(205, 302, "r", { part: "position" }),
  text(380, 306, "P", { part: "point" }),
  text(480, 212, "v", { part: "velocity", at: "start" }),
  text(318, 182, "a", { part: "accel", at: "end" }),
];

const Ttip = add2(P, scale2(tHat, 120));
const Ntip = add2(P, scale2(nHat, 105));
const Btip = add2(P, [12, -82]);
const square: V2[] = [
  add2(P, scale2(tHat, 20)),
  add2(add2(P, scale2(tHat, 20)), scale2(nHat, 20)),
  add2(P, scale2(nHat, 20)),
];

const frame = [
  poly2(
    Array.from({ length: 32 }, (_, i) => at(140 + i * 13.5)),
    { part: "path" },
  ),
  arrow(...P, ...Ttip, { part: "tangent" }),
  arrow(...P, ...Ntip, { part: "normal" }),
  arrow(...P, ...Btip, { part: "binormal", tone: "action" }),
  poly2(square, { part: "tangent normal" }),
  dot(...P, { part: "point" }),
  text(480, 212, "T", { part: "tangent", at: "start" }),
  text(292, 180, "N", { part: "normal", at: "end" }),
  text(386, 184, "B", { part: "binormal", tone: "action", at: "start" }),
  text(380, 310, "P", { part: "point" }),
];

const cStart: V2 = [110, 330];
const cSpeed: V2 = [470, 270];
const cAccel: V2 = [390, 150];
const cTan: V2 = [411.6, 279.7];
const cNorm: V2 = [88.4, 200.3];

const components = [
  arrow(...cStart, ...cSpeed, { part: "speed", tone: "soft" }),
  arrow(...cStart, ...cAccel, { part: "accel" }),
  line(...cTan, ...cAccel, { part: "accel", dashed: true }),
  line(...cNorm, ...cAccel, { part: "accel", dashed: true }),
  arrow(...cStart, ...cTan, { part: "tangential", tone: "action" }),
  arrow(...cStart, ...cNorm, { part: "normal", tone: "action" }),
  dot(...cStart, { part: "point" }),
  text(486, 264, "v", { part: "speed", at: "start" }),
  text(404, 140, "a", { part: "accel", at: "start" }),
  text(270, 330, "a_T", { part: "tangential", tone: "action" }),
  text(70, 262, "a_N", { part: "normal", tone: "action", at: "end" }),
  text(94, 346, "P", { part: "point", at: "end" }),
];

const lesson: Lesson = {
  id: "vector-derivatives",
  course: "Math 1227",
  title: "Differentiating vectors",
  topics: [
    "Differentiation and integration of vectors together with elementary application",
  ],
  asked:
    "The class tests of 2020 and 2022 to 2025 ask for the unit tangent and the principal normal, for curvature and torsion, and for the two parts of the acceleration. The finals of 2018, 2019 and 2023 ask for velocity and acceleration, the unit tangent or the curvature, for 3 or 4 marks.",
  recap: "write",
  stages: {
    curve: {
      label:
        "A curved path in space. From an origin O a position arrow r reaches a point P on the path, and from P the velocity arrow v runs along the tangent while the acceleration arrow a points inside the bend.",
      draw: curve,
    },
    frame: {
      label:
        "At a point P of the path, the unit tangent T, the principal normal N and the binormal B stand at right angles to each other, with a small square marking the right angle between T and N.",
      draw: frame,
    },
    components: {
      label:
        "At a point P the velocity arrow v and acceleration arrow a start together. The acceleration is the sum of the tangential arrow along v and the perpendicular normal arrow, shown by a dashed parallelogram.",
      draw: components,
    },
    write: {
      steps: [
        "Differentiate each component for velocity, and again for acceleration",
        "Use the formula named in the question",
        "Put the time in and simplify each component",
        "For the parts of acceleration take dot and cross products with velocity",
        "State clearly whether the answer is a vector or a number",
      ],
    },
  },
  scenes: [
    {
      id: "motion",
      title: "A moving point",
      lines: [
        {
          say: "A moving point has a position vector r of t. Differentiate each component once for velocity and again for acceleration.",
          text: "A moving point has a position vector $\\vec r(t)$. Differentiate each component once for velocity and again for acceleration.",
          cue: "curve:point,position,path",
          formula: "\\vec r(t)=x(t)\\hat i+y(t)\\hat j+z(t)\\hat k",
        },
        {
          say: "The velocity vector runs along the tangent to the path. Its length is the speed, and its derivative points where the velocity turns.",
          cue: "curve:point,velocity,accel",
          formula:
            "\\vec v=\\dfrac{d\\vec r}{dt},\\quad \\vec a=\\dfrac{d\\vec v}{dt}",
        },
        {
          say: "Integration works the same way, component by component, with one constant vector for the whole curve.",
          cue: "curve:point,position",
          formula: "\\vec r(t)=\\int\\vec v(t)\\,dt+\\vec C",
        },
      ],
    },
    {
      id: "tangent",
      title: "Tangent, normal and curvature",
      lines: [
        {
          say: "Divide the velocity by its length and you get the unit tangent. It points along the path and has length one.",
          cue: "frame:point,tangent,path",
          formula: "\\vec T=\\dfrac{\\vec r'}{|\\vec r'|}",
        },
        {
          say: "Curvature tells how fast the tangent turns. It is the length of the change of T divided by the change of arc length.",
          cue: "frame:point,tangent,normal,path",
          formula: "\\kappa=\\dfrac{|\\vec T'|}{|\\vec r'|}",
        },
        {
          say: "For a curve given as r of t, curvature is also the length of r prime cross r double prime over the cube of the speed.",
          text: "For a curve given as $\\vec r(t)$, curvature is also $\\dfrac{|\\vec r'\\times\\vec r''|}{|\\vec r'|^3}$.",
          cue: "frame:point,tangent,normal",
          formula: "\\kappa=\\dfrac{|\\vec r'\\times\\vec r''|}{|\\vec r'|^3}",
        },
        {
          say: "The principal normal points in the direction in which T turns. It is the unit vector along the change of T.",
          cue: "frame:point,normal,tangent",
          formula: "\\vec N=\\dfrac{\\vec T'}{|\\vec T'|}",
        },
      ],
      stop: {
        question:
          "At a point a curve has $\\vec r'=\\hat i+2\\hat j+2\\hat k$. What is its unit tangent there?",
        say: "At a point a curve has r dash equals i plus two j plus two k. What is its unit tangent there?",
        choices: [
          "$\\dfrac{\\hat i+2\\hat j+2\\hat k}{3}$",
          "$\\dfrac{\\hat i+2\\hat j+2\\hat k}{5}$",
          "$\\hat i+2\\hat j+2\\hat k$",
          "$\\dfrac{2\\hat i+\\hat j+2\\hat k}{3}$",
        ],
        answer: 0,
        because:
          "The length of $\\hat i+2\\hat j+2\\hat k$ is $\\sqrt{1+4+4}=3$, so dividing by $3$ gives a unit vector.",
      },
    },
    {
      id: "parts",
      title: "Acceleration along and across",
      lines: [
        {
          say: "Acceleration splits into two parts. The tangential part changes the speed, and the normal part turns the path.",
          cue: "components:point,speed,accel,tangential,normal",
          formula: "\\vec a=\\vec a_T+\\vec a_N",
        },
        {
          say: "The tangential part is the rate of change of speed. It is the dot product of velocity and acceleration divided by the speed.",
          cue: "components:point,speed,accel,tangential",
          formula: "a_T=\\dfrac{\\vec v\\cdot\\vec a}{|\\vec v|}",
        },
        {
          say: "The normal part is the length of the cross product of velocity and acceleration divided by the speed.",
          cue: "components:point,speed,accel,normal",
          formula: "a_N=\\dfrac{|\\vec v\\times\\vec a|}{|\\vec v|}",
        },
        {
          say: "The two parts are perpendicular, so the square of the total acceleration is the sum of their squares.",
          cue: "components:point,accel,tangential,normal",
          formula: "|\\vec a|^2=a_T^2+a_N^2",
        },
      ],
      stop: {
        question:
          "A particle moves round a circle of radius $2$ with constant speed $3$. What is the magnitude of its acceleration?",
        say: "A particle moves round a circle of radius two with constant speed three. What is the magnitude of its acceleration?",
        choices: ["4.5", "0", "18", "3"],
        answer: 0,
        because:
          "The tangential part is zero because the speed is constant. The normal part is $v^2/r=9/2=4.5$.",
      },
    },
    {
      id: "frame",
      title: "The moving frame",
      lines: [
        {
          say: "Every point of a curve carries three unit vectors. T is along the tangent, N points to the centre of the bend, and B is perpendicular to both.",
          cue: "frame:point,tangent,normal,binormal,path",
          formula: "\\vec B=\\vec T\\times\\vec N",
        },
        {
          say: "As you move along the curve by arc length, T turns towards N, and the size of that turn is the curvature.",
          cue: "frame:point,tangent,normal",
          formula: "\\dfrac{d\\vec T}{ds}=\\kappa\\vec N",
        },
        {
          say: "The binormal tilts by the torsion. A curve that lies in one plane has zero torsion.",
          cue: "frame:point,binormal",
          formula:
            "\\tau=\\dfrac{\\vec r'\\cdot(\\vec r''\\times\\vec r''')}{|\\vec r'\\times\\vec r''|^2}",
        },
        {
          say: "These are the Frenet formulas. T turns to N, N turns in the plane of T and B, and B turns to N.",
          cue: "frame:point,tangent,normal,binormal",
          formula:
            "\\begin{gathered}\\tfrac{d\\vec T}{ds}=\\kappa\\vec N,\\ \\ \\tfrac{d\\vec B}{ds}=-\\tau\\vec N\\\\\\tfrac{d\\vec N}{ds}=-\\kappa\\vec T+\\tau\\vec B\\end{gathered}",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Differentiate component by component, and write the values at the time the question gives.",
          cue: "write:1",
          formula: "",
        },
        {
          say: "Use the formula the question names: unit tangent, principal normal, curvature or torsion.",
          cue: "write:2",
        },
        {
          say: "For the two parts of acceleration, take the dot and cross products with velocity.",
          cue: "write:4",
        },
        {
          say: "Finish with a clear statement of the vector at the given time, or of the number with its unit.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const speedSet = rand.of([
      {
        r: "t^3\\hat i+t^2\\hat j+3t\\hat k",
        v: [12, 4, 3] as V3,
        t: 2,
      },
      {
        r: "2t\\hat i+t^2\\hat j+t^3\\hat k",
        v: [2, 2, 3] as V3,
        t: 1,
      },
      {
        r: "t^2\\hat i+4t\\hat j+t^3\\hat k",
        v: [2, 4, 3] as V3,
        t: 1,
      },
      {
        r: "3t^2\\hat i+t^3\\hat j+2t\\hat k",
        v: [12, 12, 2] as V3,
        t: 2,
      },
    ]);
    const speed = Math.hypot(...speedSet.v);
    const helix = rand.of([
      { a: 1, b: 1 },
      { a: 2, b: 2 },
      { a: 1, b: 2 },
      { a: 3, b: 1 },
      { a: 2, b: 1 },
    ]);
    const kappa = helix.a / (helix.a ** 2 + helix.b ** 2);
    const atSet = rand.of([
      { v: [3, 4, 0] as V3, a: [2, 2, 0] as V3 },
      { v: [1, 2, 2] as V3, a: [3, 3, 3] as V3 },
      { v: [0, 3, 4] as V3, a: [5, 3, 4] as V3 },
      { v: [3, 4, 0] as V3, a: [0, 5, 0] as V3 },
    ]);
    const aT =
      (atSet.v[0] * atSet.a[0] +
        atSet.v[1] * atSet.a[1] +
        atSet.v[2] * atSet.a[2]) /
      Math.hypot(...atSet.v);
    const intSet = rand.of([
      { p: 2, q: 3, x0: 1, y0: 2, T: 2 },
      { p: 4, q: 2, x0: 0, y0: 1, T: 3 },
      { p: 6, q: 1, x0: 2, y0: -1, T: 2 },
      { p: 2, q: 5, x0: -1, y0: 3, T: 4 },
    ]);
    const xAt = intSet.x0 + (intSet.p * intSet.T ** 2) / 2;
    // Nobody writes 1t.
    const one = (n: number) => (n === 1 ? "" : String(n));
    const v = (p: V3) => `(${p.map((n) => tidy(n)).join(", ")})`;
    return [
      number(
        `A particle moves along $\\vec r(t)=${speedSet.r}$. Find its speed at $t=${speedSet.t}$. Give your answer to two decimal places.`,
        Number(speed.toFixed(2)),
        "units per time",
        `The velocity is $${hat(speedSet.v)}$, whose length is $${tidy(speed)}$.`,
      ),
      number(
        `Find the curvature of the helix $\\vec r(t)=${one(helix.a)}\\cos t\\,\\hat i+${one(helix.a)}\\sin t\\,\\hat j+${one(helix.b)}t\\,\\hat k$.`,
        kappa,
        "",
        `Here $|\\vec r'\\times\\vec r''|=a\\sqrt{a^2+b^2}$ and $|\\vec r'|=\\sqrt{a^2+b^2}$, so $\\kappa=\\dfrac{a}{a^2+b^2}=\\dfrac{${helix.a}}{${helix.a ** 2 + helix.b ** 2}}=${tidy(kappa, 3)}$.`,
      ),
      number(
        `At a certain time a particle has velocity $\\vec v=${hat(atSet.v)}$ and acceleration $\\vec a=${hat(atSet.a)}$. Find the tangential component $a_T$ of its acceleration.`,
        Number(aT.toFixed(2)),
        "",
        `$a_T=\\dfrac{\\vec v\\cdot\\vec a}{|\\vec v|}=\\dfrac{${tidy(atSet.v[0] * atSet.a[0] + atSet.v[1] * atSet.a[1] + atSet.v[2] * atSet.a[2])}}{${tidy(Math.hypot(...atSet.v))}}=${tidy(aT)}$.`,
      ),
      number(
        `A particle has velocity $\\vec v(t)=${one(intSet.p)}t\\,\\hat i+${one(intSet.q)}t^2\\,\\hat j$ and starts at the point $${v([intSet.x0, intSet.y0, 0])}$. Find its x coordinate at $t=${intSet.T}$.`,
        xAt,
        "",
        `Integrate the x component: $x(t)=${one(intSet.p / 2)}t^2${intSet.x0 ? (intSet.x0 < 0 ? intSet.x0 : `+${intSet.x0}`) : ""}$, so at $t=${intSet.T}$ it is $${tidy(xAt)}$.`,
      ),
      choice(
        rand,
        "What does the torsion of a curve measure?",
        [
          "How the binormal turns as you move along the curve",
          "How fast the tangent turns along the curve",
          "The speed of a particle moving on the curve",
          "The angle between the tangent and the normal",
        ],
        "Curvature says how T turns, and torsion says how the binormal B turns out of the plane of T and N.",
      ),
      sort(
        rand,
        "Sort each quantity as a scalar or a vector.",
        {
          Scalar: [
            "$|\\vec v|$",
            "curvature $\\kappa$",
            "torsion $\\tau$",
            "$|\\vec r'\\times\\vec r''|$",
          ],
          Vector: [
            "velocity $\\vec v$",
            "acceleration $\\vec a$",
            "unit tangent $\\vec T$",
            "principal normal $\\vec N$",
          ],
        },
        "Speed, curvature, torsion and a length are numbers. Velocity, acceleration and the unit vectors T and N have direction.",
      ),
      order(
        rand,
        "Put the steps in order to find the tangential and normal parts of acceleration.",
        [
          "Differentiate $\\vec r$ twice to get $\\vec v$ and $\\vec a$",
          "Find the speed $|\\vec v|$",
          "Divide $\\vec v\\cdot\\vec a$ and $|\\vec v\\times\\vec a|$ by the speed",
          "Check that $|\\vec a|^2=a_T^2+a_N^2$",
        ],
        "Both parts are divided by the speed, so it comes first. The dot product gives the part along the velocity and the cross product gives the part across it.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Find the unit tangent and the principal normal of the curve $x=2t$, $y=t^2$, $z=\\dfrac{t^3}{3}$. What is its curvature?",
      guide: [
        [
          1,
          "$\\vec r'=2\\hat i+2t\\hat j+t^2\\hat k$, with the length $\\sqrt{4+4t^2+t^4}=t^2+2$",
        ],
        [1, "$\\vec T=\\dfrac{2\\hat i+2t\\hat j+t^2\\hat k}{t^2+2}$"],
        [
          1,
          "$\\vec T'=\\dfrac{-4t\\hat i+(4-2t^2)\\hat j+4t\\hat k}{(t^2+2)^2}$, with the length $\\dfrac{2}{t^2+2}$",
        ],
        [
          1,
          "$\\vec N=\\dfrac{\\vec T'}{|\\vec T'|}=\\dfrac{-2t\\hat i+(2-t^2)\\hat j+2t\\hat k}{t^2+2}$",
        ],
        [1, "$\\kappa=\\dfrac{|\\vec T'|}{|\\vec r'|}=\\dfrac{2}{(t^2+2)^2}$"],
      ],
    }),
    () => ({
      ask: "A particle moves along $\\vec r(t)=t^2\\hat i+2t\\hat j+t^3\\hat k$. Find its velocity and acceleration, and the tangential and normal components of its acceleration at $t=1$.",
      guide: [
        [
          1,
          "Differentiate: $\\vec v=2t\\hat i+2\\hat j+3t^2\\hat k$, so $\\vec v(1)=2\\hat i+2\\hat j+3\\hat k$ with length $\\sqrt{17}$.",
        ],
        [1, "$\\vec a=2\\hat i+6t\\hat k$, so $\\vec a(1)=2\\hat i+6\\hat k$."],
        [
          1,
          "$a_T=\\dfrac{\\vec v\\cdot\\vec a}{|\\vec v|}=\\dfrac{4+18}{\\sqrt{17}}=\\dfrac{22}{\\sqrt{17}}$.",
        ],
        [
          1,
          "$\\vec v\\times\\vec a=12\\hat i-6\\hat j-4\\hat k$, whose length is $14$.",
        ],
        [
          1,
          "$a_N=\\dfrac{14}{\\sqrt{17}}$. Check: $a_T^2+a_N^2=40=|\\vec a|^2$.",
        ],
      ],
    }),
    () => ({
      ask: "A particle moves with acceleration $\\vec a(t)=6t\\hat i-4\\hat j$, initial velocity $\\vec v(0)=2\\hat i+\\hat k$ and initial position $\\vec r(0)=\\hat j$. Find its velocity, its position vector, and its speed at $t=1$.",
      guide: [
        [
          1,
          "Integrate $\\vec a$: $\\vec v(t)=(3t^2+2)\\hat i-4t\\hat j+\\hat k$.",
        ],
        [1, "The constant vector is $\\vec v(0)=2\\hat i+\\hat k$."],
        [
          1,
          "Integrate again: $\\vec r(t)=(t^3+2t)\\hat i+(1-2t^2)\\hat j+t\\hat k$.",
        ],
        [1, "The constant vector is $\\vec r(0)=\\hat j$."],
        [
          1,
          "At $t=1$, $\\vec v=5\\hat i-4\\hat j+\\hat k$, so the speed is $\\sqrt{25+16+1}=\\sqrt{42}$.",
        ],
      ],
    }),
  ],
  past: {
    test: [
      "001011df-95a7-4afa-ad76-42dae45cb74b",
      "124c1218-d2bb-4d72-be7f-03fdb2d5f174",
      "2984b8b9-2eea-4369-91c8-bf13598bc596",
      "fdb55944-618b-4f85-9f79-e7f17c64cc80",
    ],
    final: [
      "45c72bdd-d8e8-4492-b01f-3b0b3d2fa4e8",
      "8878d074-fc40-470e-8f0b-98ca18e9d3b5",
      "88ffd948-9c54-43fe-9b3d-abac5e49b7d7",
    ],
  },
};
export default lesson;
