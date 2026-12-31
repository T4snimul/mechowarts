import { arrow, capacitor, graph, line, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { tidy } from "./parts-phy-a";

const EPS0 = 8.85e-12;

/** Signs on and between two plates. */
const signRow = (
  y: number,
  plus: boolean,
  from: number,
  to: number,
  step: number,
) =>
  Array.from({ length: Math.floor((to - from) / step) + 1 }, (_, i) => {
    const x = from + i * step;
    return path(`M${x - 7} ${y}h14` + (plus ? `M${x} ${y - 7}v14` : ""));
  });

const signs = (y: number, plus: boolean, part: string) =>
  signRow(y, plus, 220, 460, 80).map(([one]) => ({ ...one, part }));

/** Two parallel plates in air, with field arrows. */
const plates = [
  line(180, 140, 500, 140, { part: "plates" }),
  line(180, 300, 500, 300, { part: "plates" }),
  signs(116, true, "charge"),
  signs(324, false, "charge"),
  arrow(250, 162, 250, 278, { part: "field", tone: "action" }),
  arrow(340, 162, 340, 278, { part: "field", tone: "action" }),
  arrow(430, 162, 430, 278, { part: "field", tone: "action" }),
  path("M150 144V296M142 156L150 144L158 156M142 284L150 296L158 284", {
    part: "plates",
  }),
  text(124, 220, "d", { part: "plates", at: "end" }),
  text(522, 140, "A", { part: "plates", at: "start" }),
];

/** The same plates with a dielectric slab that fills the gap. */
const slab = [
  line(180, 130, 500, 130, { part: "plates" }),
  line(180, 310, 500, 310, { part: "plates" }),
  signs(106, true, "plates"),
  signs(334, false, "plates"),
  path("M190 138H490V302H190z", { part: "slab", tone: "action" }),
  // The dipoles leave minus beside the plus plate, and plus beside the minus.
  signs(160, false, "slab"),
  signs(280, true, "slab"),
  arrow(260, 150, 260, 292, { part: "field", tone: "action" }),
  arrow(420, 150, 420, 292, { part: "field", tone: "action" }),
  text(340, 220, "K", { part: "slab", tone: "action" }),
];

/** Two capacitors in parallel at the left, and in series at the right. */
const pair = [
  capacitor(60, 140, 200, "", { part: "parallel" }),
  capacitor(60, 260, 200, "", { part: "parallel" }),
  text(160, 98, "C_1", { part: "parallel" }),
  text(160, 218, "C_2", { part: "parallel" }),
  path("M60 140V260M260 140V260M20 200H60M260 200H300", { part: "parallel" }),
  text(160, 340, "parallel", { part: "parallel" }),
  capacitor(370, 200, 145, "", { part: "series" }),
  capacitor(515, 200, 145, "", { part: "series" }),
  text(443, 158, "C_1", { part: "series" }),
  text(588, 158, "C_2", { part: "series" }),
  text(515, 340, "series", { part: "series" }),
];

/** A straight line of voltage against charge, for the stored energy. */
const chart = [
  graph({
    at: [110, 60, 460, 280],
    x: [0, 4],
    y: [0, 4],
    xName: "Q",
    yName: "V",
    curves: [{ f: (x) => x, to: 3.5, part: "line", tone: "action" }],
  }),
  line(512.5, 95, 512.5, 340, { part: "line", dashed: true }),
  text(290, 150, "slope 1/C", { part: "line", tone: "action" }),
  text(420, 280, "energy", { part: "line" }),
];

const lesson: Lesson = {
  id: "capacitance-dielectrics",
  course: "Phy 1127",
  title: "Capacitance and dielectrics",
  topics: ["Capacitance", "Dielectrics"],
  asked:
    "The bank has no question of this course. From the syllabus, expect capacitance, the parallel plate formula and one dielectric case, for 3 to 5 marks.",
  recap: "write",
  stages: {
    plates: {
      label:
        "Two horizontal plates with plus signs above the top plate and minus signs below the bottom one. Three field arrows point down between them. The gap is d and the area is A.",
      draw: plates,
    },
    slab: {
      label:
        "The same two plates with a slab labelled K filling the gap between them. The slab has minus signs beside the positive plate and plus signs beside the negative plate.",
      draw: slab,
    },
    pair: {
      label:
        "Two circuits. At the left C1 and C2 are in parallel, with both ends joined. At the right they are in series, one after the other.",
      draw: pair,
    },
    chart: {
      label:
        "A graph of voltage V against charge Q. It is a straight line through the origin whose slope is one over C. The triangle below the line is the energy.",
      draw: chart,
    },
    cases: {
      head: ["Quantity", "Battery stays on", "Battery removed"],
      rows: [
        ["Capacitance", "$C = KC_0$", "$C = KC_0$"],
        ["Voltage", "stays $V_0$", "$V_0/K$"],
        ["Charge", "$KQ_0$", "stays $Q_0$"],
        ["Energy", "$KU_0$", "$U_0/K$"],
      ],
    },
    write: {
      steps: [
        "Sketch the plates and name $C$, $Q$ and $V$",
        "Use $C = \\varepsilon_0 A/d$, times $K$ for a dielectric",
        "Decide what is fixed: $V$ with the battery, $Q$ without it",
        "Then use $Q = CV$ and $U = \\tfrac{1}{2}CV^2$",
        "State the unit and check the size is sensible",
      ],
    },
  },
  scenes: [
    {
      id: "capacitor",
      title: "Capacitance",
      lines: [
        {
          say: "A capacitor is two conductors with equal and opposite charges. The charge Q and the voltage V between them go together.",
          cue: "plates:plates,charge",
          formula: "C = \\dfrac{Q}{V}",
        },
        {
          say: "The ratio is the capacitance. One farad is one coulomb per volt, which is a very large capacitance.",
          cue: "plates:plates",
          formula: "1\\text{ F} = 1\\text{ C/V}",
        },
        {
          say: "For parallel plates, capacitance grows with the plate area and falls when the gap is wider.",
          cue: "plates:plates,field",
          formula: "C = \\varepsilon_0\\dfrac{A}{d}",
        },
        {
          say: "One square metre of plate with a one millimetre gap gives about nine nanofarads in air.",
          cue: "plates:plates",
          formula: "",
        },
      ],
      stop: {
        question:
          "A 4.0 μF capacitor is connected to a 250 V supply. How much charge does it store?",
        say: "A four microfarad capacitor is connected to a two hundred and fifty volt supply. How much charge does it store?",
        choices: ["1.0 mC", "0.25 mC", "62.5 μC", "1.0 μC"],
        answer: 0,
        because:
          "$Q = CV = 4.0 \\times 10^{-6} \\times 250 = 1.0 \\times 10^{-3}$ C $= 1.0$ mC.",
      },
    },
    {
      id: "dielectric",
      title: "Dielectrics",
      lines: [
        {
          say: "Place an insulator between the plates. Its molecules stretch into dipoles and their charges partly cancel the field.",
          cue: "slab:slab",
          formula: "K = \\dfrac{C}{C_0}",
        },
        {
          say: "The dielectric constant K is greater than one. The capacitance rises to K times its value in air.",
          cue: "slab:slab,field",
          formula: "C = K\\varepsilon_0\\dfrac{A}{d}",
        },
        {
          say: "With the battery connected, V stays the same. So the charge rises to K times, and the stored energy rises too.",
          cue: "cases:3",
          formula: "Q = KQ_0",
        },
        {
          say: "With the battery removed, Q stays the same. The voltage falls to V nought over K, and the energy falls by the same factor.",
          cue: "cases:4",
          formula: "V = \\dfrac{V_0}{K}",
        },
        {
          say: "A dielectric also raises the breakdown voltage, so a capacitor can work at a higher field.",
          cue: "slab:field",
          formula: "E = \\dfrac{V}{d}",
        },
      ],
      stop: {
        question:
          "An isolated 2.0 μF air capacitor is charged to 100 V. A dielectric of $K = 4$ fills it. What is the new voltage?",
        say: "An isolated two microfarad air capacitor is charged to one hundred volts. A dielectric of constant four fills it. What is the new voltage?",
        choices: ["25 V", "100 V", "400 V", "50 V"],
        answer: 0,
        because:
          "$Q$ is fixed, so $V = Q/C$. The capacitance rises to $K$ times, so the voltage falls to $100/4 = 25$ V.",
      },
    },
    {
      id: "energy",
      title: "Energy and combinations",
      lines: [
        {
          say: "Charging a capacitor stores energy. It is half the charge times the voltage, or half C V squared.",
          cue: "chart:line",
          formula: "U = \\tfrac{1}{2}QV = \\tfrac{1}{2}CV^2",
        },
        {
          say: "The factor of one half comes from the triangle under the line. The first charge costs little, and the last is pushed against the full voltage.",
          cue: "chart:line",
          formula: "U = \\dfrac{Q^2}{2C}",
        },
        {
          say: "In a vacuum the energy per cubic metre is half epsilon nought times the field squared.",
          cue: "plates:field",
          formula: "u = \\tfrac{1}{2}\\varepsilon_0 E^2",
        },
        {
          say: "Capacitors in parallel add their capacitances, because each gets the full voltage.",
          cue: "pair:parallel",
          formula: "C_p = C_1 + C_2",
        },
        {
          say: "In series they carry the same charge, so the reciprocals add and the total is smaller than the smallest.",
          cue: "pair:series",
          formula: "\\dfrac{1}{C_s} = \\dfrac{1}{C_1} + \\dfrac{1}{C_2}",
        },
      ],
      stop: {
        question:
          "How much energy is stored in a 20 μF capacitor charged to 100 V?",
        say: "How much energy is stored in a twenty microfarad capacitor charged to one hundred volts?",
        choices: ["0.10 J", "0.20 J", "0.05 J", "1.0 J"],
        answer: 0,
        because:
          "$U = \\tfrac{1}{2}CV^2 = \\tfrac{1}{2} \\times 20 \\times 10^{-6} \\times 100^2 = 0.10$ J. Without the half it would wrongly be 0.20 J.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "In an exam, draw the plates and write what is given: capacitance, charge or voltage.",
          cue: "write:1",
        },
        {
          say: "For parallel plates, use epsilon nought A over d. Multiply by K if a dielectric fills the gap.",
          cue: "write:2",
        },
        {
          say: "Say what is held fixed. A battery keeps the voltage fixed, and a disconnected capacitor keeps the charge fixed.",
          cue: "write:3",
        },
        {
          say: "Then use Q equals C V and the energy formula, half C V squared.",
          cue: "write:4",
        },
        {
          say: "Give the answer with its unit, and check that the order of size is sensible.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const A = rand.of([100, 200, 300, 400]);
    const d = rand.of([0.5, 1, 2]);
    const Cpf = (0.885 * A) / d;
    const C = rand.of([2, 4, 5, 10]);
    const V = rand.of([100, 200, 250]);
    const Q = C * V;
    const V0 = rand.of([100, 200, 300, 400]);
    const K = rand.of([2, 4, 5]);
    return [
      number(
        `A parallel plate capacitor has plates of area ${A} cm² separated by ${d} mm of air. What is its capacitance, in pF?`,
        tidy(Cpf, 3),
        "pF",
        `$C = \\varepsilon_0 A/d = 8.85 \\times 10^{-12} \\times ${A} \\times 10^{-4}/(${d} \\times 10^{-3}) = ${tidy(Cpf, 3)}$ pF.`,
      ),
      number(
        `A ${C} μF capacitor is charged to ${V} V. How much charge does it hold, in μC?`,
        Q,
        "μC",
        `$Q = CV = ${C} \\times 10^{-6} \\times ${V} = ${Q}$ μC.`,
      ),
      number(
        `How much energy is stored in a ${C} μF capacitor charged to ${V} V, in mJ?`,
        tidy(0.5 * C * V * V * 1e-3, 3),
        "mJ",
        `$U = \\tfrac{1}{2}CV^2 = \\tfrac{1}{2} \\times ${C} \\times 10^{-6} \\times ${V}^2 = ${tidy(0.5 * C * V * V * 1e-3, 3)}$ mJ.`,
      ),
      number(
        `An isolated capacitor is charged to ${V0} V. A dielectric of constant ${K} fills the space between its plates. What is the new voltage, in V?`,
        tidy(V0 / K, 2),
        "V",
        `Charge is fixed, so $V = Q/C$ and $C$ rises by $K$: $V' = ${V0}/${K} = ${tidy(V0 / K, 2)}$ V.`,
      ),
      choice(
        rand,
        "A capacitor stays connected to a battery while a dielectric is slid between its plates. Which quantity stays the same?",
        [
          "The voltage across the plates",
          "The charge on the plates",
          "The capacitance",
          "The stored energy",
        ],
        "A battery holds the voltage fixed. Capacitance rises to $K$ times, so charge and energy both rise by the same factor.",
      ),
      order(
        rand,
        "A dielectric fills a parallel plate capacitor that stays on a battery. Each step uses the result of the one before. Put the steps to find its energy in order.",
        [
          "Find the capacitance in air from the area and the gap",
          "Multiply it by K, because of the dielectric",
          "Multiply by the battery voltage to get the charge",
          "Multiply by half of the voltage to get the energy",
        ],
        "$C_0 = \\varepsilon_0 A/d$, then $C = KC_0$, then $Q = CV$, and at last $U = \\tfrac{1}{2}QV$.",
      ),
      sort(
        rand,
        "A dielectric is inserted. Battery still connected, or battery removed?",
        {
          "Battery connected": ["Voltage stays the same", "Energy rises"],
          "Battery removed": ["Charge stays the same", "Energy falls"],
        },
        "The battery fixes $V$ and lets $Q$ change. Once removed, $Q$ is trapped and $V$ can fall.",
      ),
    ];
  },
  written: [
    (rand) => {
      const A = rand.of([100, 200, 250, 400]);
      const d = rand.of([1, 1.5, 2]);
      const K = rand.of([2, 3, 4, 5]);
      const V = rand.of([100, 200, 250]);
      const C0 = (EPS0 * A * 1e-4) / (d * 1e-3);
      const C = K * C0;
      const Q = C * V;
      const U = 0.5 * C * V * V;
      return {
        ask: `A parallel plate capacitor has plates of area ${A} cm² and separation ${d} mm. It is filled with a dielectric of constant ${K} and connected to a ${V} V battery. Find its capacitance, the charge on each plate, and the energy stored. What happens to the charge and voltage if the battery is then disconnected and the dielectric is removed?`,
        guide: [
          [
            1,
            `Air value: $C_0 = \\varepsilon_0 A/d = ${tidy(C0 * 1e12, 1)}$ pF`,
          ],
          [1, `With dielectric: $C = KC_0 = ${tidy(C * 1e12, 1)}$ pF`],
          [1, `Charge: $Q = CV = ${tidy(Q * 1e9, 2)}$ nC`],
          [1, `Energy: $U = \\tfrac{1}{2}CV^2 = ${tidy(U * 1e6, 2)}$ μJ`],
          [1, "After disconnection the charge stays the same"],
          [
            1,
            `Without the dielectric $C$ falls by ${K} times, so $V = Q/C$ rises by ${K} times to ${V * K} V`,
          ],
        ],
      };
    },
    () => ({
      ask: "Define capacitance and write the formula for a parallel plate capacitor. Explain what a dielectric does to the capacitance, voltage, charge and energy when the battery stays connected and when it is removed.",
      guide: [
        [
          1,
          "Capacitance is the charge per unit voltage: $C = Q/V$, measured in farads",
        ],
        [
          1,
          "Parallel plates: $C = \\varepsilon_0 A/d$; with a dielectric that fills the gap, $C = K\\varepsilon_0 A/d$",
        ],
        [
          1,
          "A dielectric polarises and weakens the field inside, so $K > 1$ and $C$ increases",
        ],
        [
          1,
          "Battery connected: $V$ fixed, $C$ rises by $K$, so $Q = CV$ and $U = \\tfrac{1}{2}CV^2$ both rise by $K$",
        ],
        [
          1,
          "Battery removed: $Q$ fixed, $C$ rises by $K$, so $V = Q/C$ and $U = Q^2/2C$ both fall by $K$",
        ],
        [
          1,
          "Energy stored: $U = \\tfrac{1}{2}QV = \\tfrac{1}{2}CV^2 = Q^2/(2C)$",
        ],
      ],
    }),
  ],
  past: { test: [], final: [] },
};
export default lesson;
