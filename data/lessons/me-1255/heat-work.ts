import {
  arrow,
  box,
  dot,
  graph,
  path,
  placeIn,
  text,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { frame, tidy } from "./parts-thermo-a";

const workPlot = {
  ...frame,
  x: [0, 10] as [number, number],
  y: [0, 12] as [number, number],
  xName: "V",
  yName: "p",
};
const wp = placeIn(workPlot);
const a = wp(2, 4);
const b = wp(6, 4);
const c = wp(2, 11);
const adiabat = (x: number) => 4 * (2 / x) ** 1.4;
const d = wp(9.2, adiabat(9.2));
const zeroY = wp(0, 0)[1];

/** Thin lines from a path down to the axis, for the area under it. */
const under = (to: number, f: (x: number) => number, part: string) =>
  path(
    Array.from({ length: Math.round((to - 2) / 0.4) + 1 }, (_, i) => {
      const [x, y] = wp(2 + 0.4 * i, f(2 + 0.4 * i));
      return `M${x} ${y}V${zeroY}`;
    }).join(""),
    { part, tone: "soft", only: true },
  );

const work = [
  under(6, () => 4, "area"),
  under(9.2, adiabat, "under"),
  graph({
    ...workPlot,
    curves: [
      { f: () => 4, from: 2, to: 6, part: "press", tone: "action" },
      { f: adiabat, from: 2, to: 9.2, part: "adiab" },
    ],
  }),
  path(`M${a[0]} ${a[1]}L${c[0]} ${c[1]}`, {
    part: "volume",
    tone: "action",
  }),
  dot(a[0], a[1], { part: "marks" }),
  dot(b[0], b[1], { part: "marks" }),
  dot(c[0], c[1], { part: "marks" }),
  dot(d[0], d[1], { part: "marks" }),
  text(a[0] - 18, a[1] + 4, "A", { part: "marks", at: "end" }),
  text(b[0] + 18, b[1] + 4, "B", { part: "marks", at: "start" }),
  text(c[0] - 18, c[1] + 4, "C", { part: "marks", at: "end" }),
  text(d[0], d[1] - 28, "D", { part: "marks" }),
  text(290, 214, "p const", { part: "press" }),
  text(206, 140, "V const", { part: "volume", at: "start" }),
  text(408, 288, "adiabatic", { part: "adiab", at: "start", small: true }),
];

const paddle = [
  box(250, 150, 180, 110, ["gas U"], { part: "gas" }),
  arrow(246, 190, 70, 190, { part: "qout", tone: "action" }),
  text(150, 158, "Q out", { part: "qout" }),
  arrow(620, 240, 434, 240, { part: "win", tone: "action" }),
  text(540, 208, "W in", { part: "win" }),
];

const flowDraw = [
  box(230, 150, 220, 120, ["control volume"], { part: "cv" }),
  arrow(60, 210, 226, 210, { part: "inlet", tone: "action" }),
  arrow(454, 210, 620, 210, { part: "outlet", tone: "action" }),
  arrow(340, 60, 340, 146, { part: "heat", tone: "action" }),
  arrow(340, 274, 340, 360, { part: "work", tone: "action" }),
  text(80, 180, "1", { part: "inlet" }),
  text(590, 180, "2", { part: "outlet" }),
  text(140, 242, "h_1", { part: "inlet" }),
  text(540, 242, "h_2", { part: "outlet" }),
  text(365, 100, "q", { part: "heat" }),
  text(365, 326, "w", { part: "work" }),
];

const lesson: Lesson = {
  id: "heat-work",
  course: "ME 1255",
  title: "Heat and work in non-flow and flow processes",
  topics: ["Heat and work transfer in flow and non-flow processes"],
  asked:
    "Finals ask 3 to 6 marks on work in a non-flow process and the first law for closed systems, often with a paddle wheel or a path diagram; no class test has asked it yet.",
  recap: "write",
  stages: {
    work: {
      label:
        "A pressure-volume graph with a constant pressure expansion A to B, a constant volume line A to C, an adiabatic curve A to D, and the area under the path that is named.",
      draw: work,
    },
    paddle: {
      label:
        "A gas losing heat Q out to the left while paddle work W in enters from the right.",
      draw: paddle,
    },
    flow: {
      label:
        "A control volume with fluid entering at station one with enthalpy h one, leaving at station two with h two, heat q entering from above and work w leaving below.",
      draw: flowDraw,
    },
    write: {
      steps: [
        "Identify the path: constant pressure, constant volume or a curve",
        "Find work as $p(V_2 - V_1)$ or the area under the p-V path",
        "For constant volume, the boundary work is zero",
        "Apply $Q - W = \\Delta U$ with heat in and work out positive",
        "For flow, use $q - w = \\Delta h + \\Delta KE + \\Delta PE$",
      ],
    },
  },
  scenes: [
    {
      id: "work",
      title: "Work in a non-flow process",
      lines: [
        {
          say: "In a non-flow process the mass stays inside the system. The gas does work when it moves the boundary against a pressure.",
          cue: "work:marks",
        },
        {
          say: "For a constant pressure process, work is pressure times the change in volume.",
          cue: "work:area,press",
          formula: "W = p(V_2 - V_1)",
        },
        {
          say: "For a constant volume process the boundary does not move, so the work is zero.",
          cue: "work:volume",
          formula: "W = 0",
        },
        {
          say: "For any other path, the work is the area under the curve on the p V diagram between the two volumes.",
          cue: "work:under,adiab",
          formula: "W = \\int p\\,dV",
        },
        {
          say: "If p times V to the power n stays constant, divide the fall in p V by n minus one. For an adiabatic process, n is gamma.",
          cue: "work:under,adiab",
          formula: "W = \\dfrac{p_1V_1 - p_2V_2}{n - 1}",
        },
        {
          say: "Heat and work are path functions. Their values depend on the path, while internal energy depends only on the end states.",
          cue: "work:marks,press,adiab",
          formula: "",
        },
      ],
      stop: {
        question:
          "A gas expands at constant pressure 200 kPa from 0.2 m³ to 0.5 m³. How much work does it do?",
        say: "A gas expands at constant pressure of two hundred kilopascals from zero point two cubic metres to zero point five cubic metres. How much work does it do?",
        choices: ["60 kJ", "40 kJ", "100 kJ", "Zero"],
        answer: 0,
        because: "$W = p(V_2 - V_1) = 200 \\times (0.5 - 0.2) = 60$ kJ.",
      },
    },
    {
      id: "nonflow",
      title: "First law for a closed system",
      lines: [
        {
          say: "Apply the first law to a non-flow process: heat added minus work done by the system equals the rise in internal energy.",
          cue: "paddle:gas",
          formula: "Q - W = \\Delta U",
        },
        {
          say: "In a rigid tank the walls do not move, so there is no boundary work. But heat added and paddle work both raise the internal energy.",
          cue: "paddle:gas,win",
        },
        {
          say: "When the gas loses heat while a paddle stirs it, subtract the heat lost and add the work done on it.",
          cue: "paddle:qout,win",
        },
        {
          say: "Watch the signs: work done on the gas is negative in the convention where work done by the gas is positive.",
          cue: "paddle:win",
        },
        {
          say: "For a cycle in a closed system, the net change in internal energy is zero.",
          cue: "paddle:gas",
          formula: "\\Delta U_{cycle} = 0",
        },
      ],
      stop: {
        question:
          "A rigid tank loses 350 kJ of heat while a paddle does 50 kJ of work on the fluid. What is the change in internal energy?",
        say: "A rigid tank loses three hundred and fifty kilojoules of heat while a paddle does fifty kilojoules of work on the fluid. What is the change in internal energy?",
        choices: ["−300 kJ", "−400 kJ", "300 kJ", "400 kJ"],
        answer: 0,
        because:
          "With heat in positive and work out positive, $Q = -350$ kJ and $W = -50$ kJ, so $\\Delta U = Q - W = -350 + 50 = -300$ kJ.",
      },
    },
    {
      id: "flow",
      title: "Flow processes and enthalpy",
      lines: [
        {
          say: "In a flow process mass crosses the boundary. The fluid entering carries internal energy and flow work to push it in.",
          cue: "flow:inlet,outlet",
        },
        {
          say: "Enthalpy combines internal energy and flow work: h equals u plus p times v.",
          cue: "flow:inlet,outlet",
          formula: "h = u + pv",
        },
        {
          say: "For steady flow, the first law for unit mass is q minus w equals change in enthalpy plus kinetic and potential energy.",
          cue: "flow:heat,work,outlet",
          formula: "q - w = \\Delta h + \\Delta KE + \\Delta PE",
        },
        {
          say: "The same energy balance applies to boilers, nozzles and turbines in the next lessons.",
          cue: "flow:cv",
        },
      ],
      stop: {
        question: "Which quantity is a property of a flowing fluid?",
        choices: [
          "Enthalpy",
          "Heat transferred to the fluid",
          "Work delivered by the fluid",
          "Paddle work done on the fluid",
        ],
        answer: 0,
        because:
          "Enthalpy $h = u + pv$ depends only on the state. Heat and work depend on the path of the process.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "First identify the path: constant pressure, constant volume, or a curve with a given law.",
          cue: "write:1",
        },
        {
          say: "Find the work from p times change in volume, or from the area under the p V path.",
          cue: "write:2",
          formula: "W = p(V_2 - V_1)",
        },
        {
          say: "Say clearly that for constant volume the boundary work is zero.",
          cue: "write:3",
        },
        {
          say: "Apply Q minus W equals delta U, with heat added and work done by the gas positive.",
          cue: "write:4",
          formula: "Q - W = \\Delta U",
        },
        {
          say: "For a flow process, write q minus w equals delta h plus the kinetic and potential terms.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const qin = rand.of([30, 40, 50]);
    const qloss = rand.of([5, 8, 10]);
    const win = rand.of([0.5, 1, 1.5]);
    const delta = qin - qloss + win;

    const p = rand.of([200, 250, 400]);
    const dv = rand.of([0.1, 0.2, 0.4]);
    const workOut = tidy(p * dv);

    // The end pressure belongs to the index, so the four numbers fit together.
    const [p1, v1, v2, n] = rand.of([
      [400, 0.3, 0.6, 1.2],
      [500, 0.2, 0.4, 1.25],
      [600, 0.25, 0.5, 1.3],
      [300, 0.2, 0.5, 1.4],
    ]);
    const p2 = tidy(p1 * (v1 / v2) ** n);
    const poly = (p1 * v1 - p2 * v2) / (n - 1);

    const qAcb = rand.of([90, 110, 140]);
    const wAcb = rand.of([40, 50, 60]);
    const wAdb = rand.of([15, 20, 25]);
    const rise = qAcb - wAcb;

    return [
      number(
        `A closed system receives ${qin} kJ of heat, loses ${qloss} kJ to the surroundings, and has ${win} kJ of paddle work done on it. What is the change in internal energy?`,
        delta,
        "kJ",
        `Net heat $Q = ${qin} - ${qloss} = ${tidy(qin - qloss, 2)}$ kJ; work done by the gas is negative, so $W = -${win}$ kJ. $\\Delta U = Q - W = ${tidy(delta, 2)}$ kJ.`,
      ),
      number(
        `A gas expands at constant pressure ${p} kPa from 0.2 m³ to ${tidy(0.2 + dv, 2)} m³. How much work does it do in kJ?`,
        workOut,
        "kJ",
        `$W = p \\Delta V = ${p} \\times ${dv} = ${workOut}$ kJ.`,
      ),
      number(
        `A gas expands polytropically from ${p1} kPa and ${v1} m³ to ${p2} kPa and ${v2} m³. The index is ${n}. Find the work done by the gas in kJ.`,
        poly,
        "kJ",
        `$W = \\dfrac{p_1V_1 - p_2V_2}{n - 1} = \\dfrac{${tidy(p1 * v1, 2)} - ${tidy(p2 * v2, 2)}}{${tidy(n - 1, 2)}} = ${tidy(poly, 1)}$ kJ.`,
      ),
      number(
        `A gas goes from state A to state B by path C. It takes in ${qAcb} kJ of heat and does ${wAcb} kJ of work. By path D between the same states it does only ${wAdb} kJ of work. How much heat does it take in by path D?`,
        rise + wAdb,
        "kJ",
        `Internal energy depends only on the states, so $\\Delta U = ${qAcb} - ${wAcb} = ${rise}$ kJ on both paths. By D, $Q = \\Delta U + W = ${rise} + ${wAdb} = ${rise + wAdb}$ kJ.`,
      ),
      choice(
        rand,
        "A gas is heated in a rigid closed tank. How much boundary work does it do?",
        [
          "Zero, because the volume does not change",
          "Equal to the heat added",
          "Pressure times the change in volume",
          "Equal to the change in internal energy",
        ],
        "Boundary work is $p \\Delta V$, and in a rigid tank $\\Delta V = 0$, so the work is zero.",
      ),
      sort(
        rand,
        "In $Q - W = \\Delta U$, what is the sign of W?",
        {
          Positive: [
            "Gas pushes a piston outward",
            "Gas expands at constant pressure",
          ],
          Negative: ["Paddle stirs the gas", "Gas is compressed by a piston"],
          Zero: ["Gas is heated in a rigid tank"],
        },
        "Work done by the system is positive, work done on it is negative, and with no volume change it is zero.",
      ),
      order(
        rand,
        "Find the work and energy change of a non-flow process. Put the steps in order.",
        [
          "Sketch the process on a p-V diagram",
          "Find the work as the area under the path",
          "Fix the sign of heat added or lost",
          "Apply $Q - W = \\Delta U$ to find the energy change",
        ],
        "The path gives the work, then the sign convention gives Q and W, and the first law gives $\\Delta U$.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "(a) Derive the expression for work done in a non-flow process and state the first law for a closed system. (b) A gas in a closed cylinder expands at constant pressure 300 kPa from 0.4 m³ to 0.8 m³ while 420 kJ of heat is supplied. Find the work done and the change in internal energy. (c) The gas is then heated at constant volume with 50 kJ of heat. Find the total change in internal energy from the start.",
      guide: [
        [
          1,
          "The gas moves a piston of area $A$ by $dx$: $dW = F\\,dx = pA\\,dx = p\\,dV$. So $W = \\int p\\,dV$, which is the area under the process on a p-V diagram",
        ],
        [
          1,
          "First law for a closed system: $Q - W = \\Delta U$, with heat in and work out positive",
        ],
        [
          1,
          "Expansion work $W = p(V_2 - V_1) = 300 \\times (0.8 - 0.4) = 120$ kJ",
        ],
        [1, "First step $\\Delta U_1 = Q - W = 420 - 120 = 300$ kJ"],
        [1, "Constant volume heating: $W = 0$, so $\\Delta U_2 = 50$ kJ"],
        [1, "Total change $\\Delta U = 300 + 50 = 350$ kJ"],
      ],
      figure: {
        label:
          "A pressure-volume graph with a constant pressure expansion A to B, a constant volume line A to C and an adiabatic curve A to D.",
        draw: work,
      },
    }),
    () => ({
      ask: "Distinguish between a non-flow process and a flow process. Write the first law for each, and explain why enthalpy is used for a flow process.",
      guide: [
        [
          1,
          "Non-flow: fixed mass inside a closed system; flow: mass crosses the boundary continuously",
        ],
        [
          1,
          "Non-flow first law: $Q - W = \\Delta U$, where work is boundary work $\\int p\\,dV$",
        ],
        [
          1,
          "In flow, the fluid entering and leaving carries flow work $pv$ as well as internal energy $u$; their sum is enthalpy $h = u + pv$",
        ],
        [
          1,
          "Flow first law for unit mass: $q - w = \\Delta h + \\Delta KE + \\Delta PE$",
        ],
      ],
    }),
  ],
  past: {
    test: [],
    final: [
      "1f62ebe0-b7bd-4ed0-bc50-5b0221ff120b",
      "2da63655-9d3f-440d-890a-40e76e6dd0bb",
      "44f5fe30-7016-4501-bcf0-363cace8053b",
      "6bb6d4a7-7fd3-449b-bb59-8728a048d6d7",
      "f8f9dda0-b3b1-48c2-875d-32a7d70d86ca",
    ],
  },
};
export default lesson;
