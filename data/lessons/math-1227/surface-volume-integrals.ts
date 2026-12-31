import { arrow, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { box3, tidy } from "./parts-math-a";
import { sum } from "./parts-math1227-c";

const surfaceStage = [
  path("M110 330Q250 270 380 290L570 130Q440 110 300 170Z", {
    part: "sheet",
    tone: "soft",
  }),
  path("M322 241L366 233L380 211L336 219Z", {
    part: "patch",
    tone: "action",
    fill: true,
  }),
  arrow(351, 226, 405, 86, { part: "normal", tone: "action" }),
  text(210, 272, "S", { part: "sheet" }),
  text(402, 248, "dS", { part: "patch", tone: "action", small: true }),
  text(420, 78, "n", { part: "normal", tone: "action", at: "start" }),
];

const corner: [number, number] = [320, 262];
const volumeStage = [
  box3(
    [0, 0, 0],
    [1.8, 0, 0],
    [0, 1.4, 0],
    [0, 0, 1.5],
    { part: "box" },
    corner,
    140,
  ),
  box3(
    [1.08, 0.56, 0.675],
    [0.63, 0, 0],
    [0, 0.49, 0],
    [0, 0, 0.525],
    { part: "element", tone: "action" },
    corner,
    140,
  ),
  text(214, 230, "V", { part: "box" }),
  text(390, 200, "dV", { part: "element", tone: "action", at: "start" }),
];

const flatStage = [
  path("M150 300L450 270L560 180L260 210Z", { part: "sheet", tone: "soft" }),
  arrow(250, 262, 230, 142, { part: "normal", tone: "action" }),
  arrow(350, 242, 330, 122, { part: "normal", tone: "action" }),
  arrow(450, 220, 430, 100, { part: "normal", tone: "action" }),
  text(404, 250, "S", { part: "sheet" }),
  text(448, 92, "n", { part: "normal", tone: "action", at: "start" }),
];

const lesson: Lesson = {
  id: "surface-volume-integrals",
  course: "Math 1227",
  title: "Surface and volume integrals",
  topics: ["Surface and volume integrals"],
  asked:
    "The class tests of 2022 and 2025 ask for the flux of the position vector through a disk. The finals of 2014, 2017 and 2019 to 2024 ask for surface integrals of a field or of a scalar times the normal, and for volume integrals, for 5 or 6 marks.",
  recap: "write",
  stages: {
    surface: {
      label:
        "A curved sheet S with a small patch dS and an arrow n normal to the sheet at that patch.",
      draw: surfaceStage,
    },
    eval: {
      steps: [
        "Find the normal times area, $\\hat n\\,dS$",
        "Put the surface into the field",
        "Take the dot product",
        "Integrate over the region in the plane",
        "No $z$ in its equation: the surface stands upright. Then use $x$ and $z$, with ${dS=\\dfrac{dx\\,dz}{|\\hat n\\cdot\\hat j|}}$",
      ],
    },
    volume: {
      label: "A solid V in the form of a box, and inside it a small box dV.",
      draw: volumeStage,
    },
    flat: {
      label:
        "A flat sheet S with three normal arrows n, all pointing the same way.",
      draw: flatStage,
    },
    write: {
      steps: [
        "Say which integral is asked for: surface, flux or volume",
        "Find $\\hat n\\,dS$ or the limits of the solid",
        "Put the surface or solid into the field",
        "Integrate component by component",
        "Check the sign of the normal and the units",
      ],
    },
  },
  scenes: [
    {
      id: "over",
      title: "Spread over a surface",
      lines: [
        {
          say: "A surface integral adds up a field over a sheet. Cut the sheet into small patches and multiply each by the normal there.",
          cue: "surface:sheet,patch,normal",
          formula: "\\iint_S\\vec F\\cdot\\hat n\\,dS",
        },
        {
          say: "The dot product keeps the part of the field that crosses the sheet. The total is called the flux.",
          cue: "surface:sheet,patch,normal",
          formula: "\\Phi=\\iint_S\\vec F\\cdot\\hat n\\,dS",
        },
        {
          say: "If the integrand is a scalar times the normal, the answer is a vector. Add the vector from each patch.",
          cue: "surface:sheet,patch",
          formula: "\\iint_S\\phi\\,\\hat n\\,dS",
        },
      ],
    },
    {
      id: "shadow",
      title: "Evaluating a surface integral",
      lines: [
        {
          say: "On a surface z equals f of x and y, the normal times dS is minus fx i minus fy j plus k, times dx dy, pointing up.",
          text: "On a surface $z=f(x,y)$, the upward normal times $dS$ is $(-f_x\\hat i-f_y\\hat j+\\hat k)\\,dx\\,dy$.",
          cue: "eval:1",
          formula: "\\hat n\\,dS=(-f_x\\hat i-f_y\\hat j+\\hat k)\\,dx\\,dy",
        },
        {
          say: "The integral becomes a double integral over the shadow R of the surface on the xy plane.",
          cue: "eval:4",
          formula: "\\iint_R\\vec F\\cdot(-f_x,-f_y,1)\\,dx\\,dy",
        },
        {
          say: "For a surface given by parameters u and v, take the cross product of r sub u and r sub v for the normal times dS.",
          cue: "eval:1",
          formula: "\\hat n\\,dS=(\\vec r_u\\times\\vec r_v)\\,du\\,dv",
        },
        {
          say: "Check the direction of the normal. The question often says away from the origin or upward, and that fixes the sign.",
          cue: "eval:5",
        },
      ],
      stop: {
        question:
          "A surface $z=x+y$ lies over the unit square $0\\le x\\le1$, $0\\le y\\le1$, and $\\vec F=\\hat k$. What is the upward flux through it?",
        say: "A surface z equals x plus y lies over the unit square in the x y plane, and F equals k. What is the upward flux through it?",
        choices: ["$1$", "$\\sqrt3$", "$\\sqrt2$", "$0$"],
        answer: 0,
        because:
          "Here $\\hat n\\,dS=(-\\hat i-\\hat j+\\hat k)\\,dx\\,dy$, so $\\vec F\\cdot\\hat n\\,dS=dx\\,dy$ and the unit square has area $1$.",
      },
    },
    {
      id: "solid",
      title: "Adding up through a solid",
      lines: [
        {
          say: "A volume integral adds a quantity at every point inside a solid. Cut the solid into small cubes dV and add.",
          cue: "volume:box,element",
          formula: "\\iiint_V\\phi\\,dV",
        },
        {
          say: "If the integrand is a vector, integrate each component separately over the same limits.",
          cue: "volume:box,element",
          formula: "\\iiint_V\\vec F\\,dV",
        },
        {
          say: "The limits come from the boundary. Often z runs from one surface to another, then y and x follow.",
          cue: "volume:box",
          formula:
            "\\iiint_V\\vec F\\,dV=\\int\\!\\!\\int\\left[\\int_{z_1}^{z_2}\\vec F\\,dz\\right]dy\\,dx",
        },
      ],
    },
    {
      id: "flat",
      title: "Flat sheets and signs",
      lines: [
        {
          say: "For a flat sheet the normal is the same everywhere, so the flux is the normal part of the field times the area.",
          cue: "flat:sheet,normal",
          formula: "\\iint_S\\vec F\\cdot\\hat n\\,dS=(\\vec F\\cdot\\hat n)A",
        },
        {
          say: "In particular, a field that runs along the sheet crosses nothing, and its flux is zero.",
          cue: "flat:sheet,normal",
          formula: "\\vec F\\cdot\\hat n=0\\ \\Rightarrow\\ \\Phi=0",
        },
        {
          say: "For a plane ax plus by plus cz equals d, the normal is along a i plus b j plus c k. The question chooses its sign.",
          text: "For a plane $ax+by+cz=d$, the normal is along $a\\hat i+b\\hat j+c\\hat k$. The question chooses its sign.",
          cue: "flat:sheet,normal",
          formula: "\\vec n\\parallel a\\hat i+b\\hat j+c\\hat k",
        },
        {
          say: "Check the direction at the end. Flipping the normal flips the sign of a flux integral.",
          cue: "flat:sheet,normal",
          formula: "\\hat n\\to-\\hat n\\ \\Rightarrow\\ \\Phi\\to-\\Phi",
        },
      ],
      stop: {
        question:
          "A flat disk of area $5$ lies in the $xy$ plane with normal $\\hat k$, and $\\vec F=3\\hat k$. What is the flux through the disk?",
        say: "A flat disk of area five lies in the x y plane with normal k, and F equals three k. What is the flux through the disk?",
        choices: ["$15$", "$0$", "$5$", "$8$"],
        answer: 0,
        because: "$\\vec F\\cdot\\hat n=3$, so the flux is $3\\times5=15$.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Say which integral the question asks for: surface, flux or volume.",
          cue: "write:1",
          formula: "",
        },
        {
          say: "Find n dS for a surface, or the limits for a solid, before substituting.",
          cue: "write:2",
        },
        {
          say: "Put the surface or the solid into the field, then integrate component by component.",
          cue: "write:4",
        },
        {
          say: "Check the sign of the normal and state the answer.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const disk = rand.of([
      { c: 4, a: 3, b: 2 },
      { c: 5, a: 2, b: 4 },
      { c: 3, a: 5, b: 2 },
      { c: 6, a: 2, b: 3 },
    ]);
    const flatFlux = disk.c * disk.a * disk.b;
    const rDisk = rand.of([
      { h: 2, R: 3 },
      { h: 3, R: 2 },
      { h: 4, R: 1 },
      { h: 1, R: 4 },
    ]);
    const rFlux = rDisk.h * Math.PI * rDisk.R ** 2;
    const boxSet = rand.of([
      { p: 1, q: 1, r: 0, a: 2, b: 2, c: 1 },
      { p: 2, q: 1, r: 0, a: 2, b: 1, c: 2 },
      { p: 1, q: 0, r: 2, a: 2, b: 2, c: 2 },
      { p: 0, q: 1, r: 1, a: 2, b: 2, c: 2 },
    ]);
    const boxValue =
      boxSet.p * (boxSet.a ** 2 / 2) * boxSet.b * boxSet.c +
      boxSet.q * boxSet.a * (boxSet.b ** 2 / 2) * boxSet.c +
      boxSet.r * boxSet.a * boxSet.b * (boxSet.c ** 2 / 2);
    const scalarFlux = rand.of([
      { q: 2, a: 3, b: 4 },
      { q: 3, a: 2, b: 5 },
      { q: 4, a: 3, b: 2 },
      { q: 5, a: 2, b: 2 },
    ]);
    const scalarZ = scalarFlux.q * scalarFlux.a * scalarFlux.b;
    return [
      number(
        `A constant field $\\vec F=${disk.c}\\hat k$ crosses a flat rectangle of sides $${disk.a}$ and $${disk.b}$ lying in a horizontal plane, with normal $\\hat k$. Find the flux.`,
        flatFlux,
        "",
        `The field is along the normal everywhere, so the flux is $${disk.c}\\times${disk.a}\\times${disk.b}=${tidy(flatFlux)}$.`,
      ),
      number(
        `Find the flux of $\\vec r=x\\hat i+y\\hat j+z\\hat k$ through the disk $z=${rDisk.h}$, $x^2+y^2\\le${rDisk.R ** 2}$, with normal $\\hat k$. Give your answer to two decimal places.`,
        Number(rFlux.toFixed(2)),
        "",
        `On the disk $\\vec r\\cdot\\hat k=z=${rDisk.h}$, so the flux is $${rDisk.h}\\cdot\\pi\\cdot${rDisk.R ** 2}=${rDisk.h * rDisk.R ** 2}\\pi\\approx${tidy(rFlux)}$.`,
      ),
      number(
        `Evaluate $\\iiint_V(${sum([boxSet.p, "x"], [boxSet.q, "y"], [boxSet.r, "z"])})\\,dV$ over the box $0\\le x\\le${boxSet.a}$, $0\\le y\\le${boxSet.b}$, $0\\le z\\le${boxSet.c}$.`,
        boxValue,
        "",
        `Integrate each term over its own interval and multiply by the other two lengths: the result is $${tidy(boxValue)}$.`,
      ),
      number(
        `A flat rectangle $0\\le x\\le${scalarFlux.a}$, $0\\le y\\le${scalarFlux.b}$ lies in the plane $z=3$ with normal $\\hat k$, and $\\phi=${scalarFlux.q}$. Find the z component of $\\iint_S\\phi\\,\\hat n\\,dS$.`,
        scalarZ,
        "",
        `The normal is $\\hat k$, so the answer along $z$ is $\\phi$ times the area: $${scalarFlux.q}\\times${scalarFlux.a}\\times${scalarFlux.b}=${tidy(scalarZ)}$.`,
      ),
      choice(
        rand,
        "For a surface $z=f(x,y)$ with the normal pointing upward, what is $\\hat n\\,dS$?",
        [
          "$(-f_x\\hat i-f_y\\hat j+\\hat k)\\,dx\\,dy$",
          "$(f_x\\hat i+f_y\\hat j+\\hat k)\\,dx\\,dy$",
          "$\\hat k\\,dx\\,dy$",
          "$(-f_x\\hat i-f_y\\hat j)\\,dx\\,dy$",
        ],
        "A tangent step along $x$ is $\\hat i+f_x\\hat k$ and along $y$ is $\\hat j+f_y\\hat k$; their cross product gives $(-f_x,-f_y,1)\\,dx\\,dy$.",
      ),
      sort(
        rand,
        "Sort each integral as giving a scalar or a vector.",
        {
          Scalar: [
            "$\\iint_S\\vec F\\cdot\\hat n\\,dS$",
            "$\\iiint_V\\phi\\,dV$",
            "$\\iint_S\\phi\\,dS$",
          ],
          Vector: [
            "$\\iint_S\\phi\\,\\hat n\\,dS$",
            "$\\iiint_V\\vec F\\,dV$",
            "$\\iint_S\\vec F\\times\\hat n\\,dS$",
          ],
        },
        "A dot product or a scalar integrand leaves a number. A scalar times the normal, or a vector integrand, leaves a vector.",
      ),
      order(
        rand,
        "Put the steps in order to find the upward flux through $z=f(x,y)$.",
        [
          "Write the surface as $z=f(x,y)$, and find its shadow $R$",
          "Write $\\hat n\\,dS$ and $\\vec F$ with $x$ and $y$ only",
          "Take their dot product",
          "Integrate it over $R$",
        ],
        "The dot product needs both $\\hat n\\,dS$ and $\\vec F$ on the surface. Only then is there something to integrate.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Evaluate $\\iint_S\\vec F\\cdot\\hat n\\,dS$ for $\\vec F=2x\\hat i-y\\hat j+z\\hat k$ over the part of the plane $x+y+z=4$ in the first octant, with $\\hat n$ pointing away from the origin.",
      guide: [
        [
          1,
          "Write $z=4-x-y$, so the upward normal times area is $(\\hat i+\\hat j+\\hat k)\\,dx\\,dy$, which points away from the origin. The shadow is $x\\ge0$, $y\\ge0$, $x+y\\le4$.",
        ],
        [1, "On the plane $\\vec F=2x\\hat i-y\\hat j+(4-x-y)\\hat k$."],
        [1, "$\\vec F\\cdot(1,1,1)=2x-y+4-x-y=4+x-2y$."],
        [
          1,
          "Integrate over the triangle: $\\dfrac{32}{3}-2\\cdot\\dfrac{32}{3}+4\\cdot8=\\dfrac{64}{3}$.",
        ],
        [1, "Hence the flux is $\\dfrac{64}{3}$."],
      ],
    }),
    () => ({
      ask: "Evaluate $\\iiint_V 2x\\,dV$, where $V$ is bounded by $z=9-x^2$, $z=0$, $y=0$, $y=2$ and $x=0$ on the side of positive $x$.",
      guide: [
        [
          1,
          "The limits are $0\\le x\\le3$, $0\\le y\\le2$, $0\\le z\\le9-x^2$.",
        ],
        [
          1,
          "$\\displaystyle\\iiint_V 2x\\,dV=\\int_0^3\\!\\!\\int_0^2\\!\\!\\int_0^{9-x^2}2x\\,dz\\,dy\\,dx$.",
        ],
        [
          1,
          "The $y$ integral gives a factor $2$, and the $z$ integral gives $\\int_0^3 2x(9-x^2)\\,dx$.",
        ],
        [
          1,
          "$\\int_0^3(18x-2x^3)\\,dx=\\left[9x^2-\\dfrac{x^4}{2}\\right]_0^3=81-40.5=40.5$.",
        ],
        [1, "Multiply by $2$: the integral is $81$."],
      ],
    }),
  ],
  past: {
    test: ["37305f2b-ef07-4711-932b-be1f74f384ed"],
    final: [
      "ab5fab2c-ad8c-443d-b7c4-eeeb4c889845",
      "5cf5fff4-f742-45fd-98d9-01ee155b486c",
      "6188ed77-e6a4-467d-bfad-66bde26af564",
      "b41b4c8a-2ff2-4c23-9e46-9ebe6ebbe59c",
      "dbb2d11e-6bf9-4edc-b4a5-3acaa7f9442a",
      "f64a9770-6df2-48cd-943a-7008a532ceb1",
    ],
  },
};
export default lesson;
