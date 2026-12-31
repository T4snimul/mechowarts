import {
  arrow,
  circle,
  coil,
  dot,
  graph,
  ground,
  path,
  resistor,
  text,
} from "@/lib/lessons/draw";
import { choice, number, order } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { battery, tidy } from "./parts-eee-a";

/** Two sources feeding one node above a four ohm resistor. */
const circuit = [
  path("M90 130V90H150M260 90H360M360 300H90V230", { part: "left" }),
  battery(90, 130, 100, "12 V", { down: true, part: "source" }),
  resistor(150, 90, 110, "2 Ω", { part: "r1" }),
  resistor(360, 90, 210, "4 Ω", { down: true, part: "r2", other: true }),
  path("M360 90H540V160M540 220V300", { part: "right" }),
  path("M360 300H540", { part: "bottom" }),
  circle(540, 190, 30, [], { part: "isrc", tone: "action" }),
  arrow(540, 212, 540, 168, { part: "isrc", tone: "action" }),
  dot(360, 90, { part: "node", tone: "action" }),
  text(588, 190, "3 A", { part: "isrc", at: "start" }),
  text(405, 55, "V", { part: "node", tone: "action" }),
  ground(220, 300, { part: "bottom" }),
];

/** Only the twelve volt source acts; the current source is open. */
const alone = [
  path("M90 130V90H150M260 90H360M360 300H90V230", { part: "circuit" }),
  battery(90, 130, 100, "12 V", { down: true, part: "source" }),
  resistor(150, 90, 110, "2 Ω", { part: "r1" }),
  resistor(360, 90, 210, "4 Ω", { down: true, part: "r2", other: true }),
  dot(360, 90, { part: "node", tone: "action" }),
  text(405, 55, "V", { part: "node", tone: "action" }),
  arrow(280, 90, 335, 90, { part: "flow", tone: "action" }),
  text(308, 56, "2 A", { part: "flow", tone: "action" }),
  ground(220, 300, { part: "bottom" }),
  path("M360 90H440M360 300H440", {
    part: "gap",
    dashed: true,
    tone: "soft",
  }),
  circle(440, 90, 6, [], { part: "gap" }),
  circle(440, 300, 6, [], { part: "gap" }),
  text(500, 190, "open", { part: "gap" }),
];

/** Only the current source acts; the voltage source is shorted. */
const other = [
  path("M90 90H150M260 90H360M360 300H90", { part: "circuit" }),
  path("M90 90V300", { part: "circuit short", tone: "action" }),
  resistor(150, 90, 110, "2 Ω", { part: "r1" }),
  resistor(360, 90, 210, "4 Ω", { down: true, part: "r2", other: true }),
  path("M360 90H540V160M540 220V300", { part: "right" }),
  path("M360 300H540", { part: "bottom" }),
  circle(540, 190, 30, [], { part: "isrc", tone: "action" }),
  arrow(540, 212, 540, 168, { part: "isrc", tone: "action" }),
  dot(360, 90, { part: "node", tone: "action" }),
  text(405, 55, "V", { part: "node", tone: "action" }),
  text(588, 190, "3 A", { part: "isrc", at: "start" }),
  text(110, 195, "short", { part: "short", at: "start" }),
  ground(450, 300, { part: "bottom" }),
];

/** One loop with two sine sources of different frequencies. */
const mixed = [
  path("M120 170V90H210M330 90H400M520 90H560V170M560 230V300H120V230", {
    part: "loop",
  }),
  circle(120, 200, 30, "~", { part: "slow" }),
  text(162, 180, "26 cos 5t V", { part: "slow", at: "start" }),
  circle(560, 200, 30, "~", { part: "fast", tone: "action" }),
  text(518, 220, "45 cos 9t V", { part: "fast", at: "end", tone: "action" }),
  resistor(210, 90, 120, "12 Ω", { part: "r" }),
  coil(400, 90, 120, "1 H", { part: "coil" }),
  text(96, 158, "+", { part: "slow" }),
  text(584, 242, "+", { part: "fast", tone: "action" }),
  arrow(340, 90, 390, 90, { part: "i" }),
  text(365, 55, "i", { part: "i" }),
  ground(340, 300, { part: "loop" }),
];

const slow = (t: number) => 2 * Math.cos(5 * t - Math.atan2(5, 12));
const fast = (t: number) => 3 * Math.cos(9 * t - Math.atan2(9, 12));

/** The two currents, and their sum, which is no sine wave. */
const wave = graph({
  x: [0, 3],
  y: [-5.5, 5.5],
  xName: "t (s)",
  yName: "i (A)",
  yMarks: [-5, 5],
  curves: [
    { f: slow, to: 2.65, part: "slow" },
    { f: fast, to: 2.65, part: "fast", dashed: true },
    { f: (t) => slow(t) + fast(t), to: 2.65, part: "sum", tone: "action" },
  ],
});

const lesson: Lesson = {
  id: "superposition",
  course: "EEE 1287",
  title: "Superposition: one source at a time",
  topics: ["Superposition principle"],
  asked:
    "In all nine finals, mostly for 4 or 5 marks: state the theorem and use it to find one voltage or current. In 2018 the two sources had different frequencies. Class tests give 4 to 10 marks, and one asked for the limitations.",
  recap: "write",
  stages: {
    circuit: {
      label:
        "A twelve volt source feeds a two ohm resistor to node V. Four ohms goes from the node to the bottom wire, and a three amp current source feeds the node from the right.",
      draw: circuit,
    },
    alone: {
      label:
        "The same circuit with the three amp source removed and its two terminals left open. Only the twelve volt source drives the two ohm and four ohm resistors in series.",
      draw: alone,
    },
    other: {
      label:
        "The same circuit with the twelve volt source replaced by a plain wire, a short circuit. The three amp source feeds two ohms and four ohms in parallel.",
      draw: other,
    },
    mixed: {
      label:
        "One loop with a source of 26 cos 5t volts, a twelve ohm resistor, a coil of one henry and a second source of 45 cos 9t volts.",
      draw: mixed,
    },
    wave: {
      label:
        "The current against time. The slow part and the fast part are sine waves, but their sum is a wave of uneven peaks.",
      draw: wave,
    },
    write: {
      steps: [
        "State that the circuit is linear: the effects of the sources add up",
        "Keep one source, and turn off the others",
        "Voltage source off: replace it by a short. Current source off: replace it by an open",
        "Find the voltage or current from that source alone",
        "Add the responses with their signs, and check with one full solution",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "One at a time",
      lines: [
        {
          say: "A circuit is linear when twice the source gives twice the current, and when the effects of two sources simply add up. Circuits of resistors, coils and capacitors are linear.",
          cue: "circuit:left,node,r2",
        },
        {
          say: "This is the superposition principle. Turn on one independent source at a time, find its contribution, and then add the contributions with their signs.",
          cue: "circuit:source,isrc",
          formula: "v_{total} = v_1 + v_2",
        },
        {
          say: "A source that is turned off does nothing. A voltage source with no voltage is a wire, a short. A current source with no current is a gap, an open.",
          cue: "circuit:source,isrc",
        },
        {
          say: "A dependent source is not turned off. It stays in the circuit and is written in terms of the voltage or current it depends on.",
          cue: "circuit:node",
        },
      ],
      stop: {
        question:
          "To find the contribution of the 12 V source alone, what do you do with the 3 A current source?",
        say: "To find the contribution of the twelve volt source alone, what do you do with the three amp current source?",
        choices: [
          "Replace it by an open circuit",
          "Replace it by a short circuit",
          "Leave it in the circuit",
          "Double its value",
        ],
        answer: 0,
        because:
          "Turning off a current source means setting its current to zero, which is an open circuit. A voltage source turned off becomes a short.",
      },
    },
    {
      id: "voltage",
      title: "The voltage source alone",
      lines: [
        {
          say: "First keep only the twelve volt source, and open the three amp branch. Now two ohms and four ohms are simply in series.",
          cue: "alone:circuit,gap",
          formula: "",
        },
        {
          say: "The same current runs through both, twelve volts over six ohms, which is two amperes.",
          cue: "alone:r1,r2,flow",
          formula: "i_1 = \\dfrac{12}{2 + 4} = 2\\text{ A}",
        },
        {
          say: "So the node voltage from this source alone is two amperes times four ohms, eight volts.",
          cue: "alone:node,r2",
          formula: "v_1 = 2 \\times 4 = 8\\text{ V}",
        },
      ],
      stop: {
        question:
          "With the 12 V source alone, how much current flows through the 4 Ω resistor?",
        say: "With the twelve volt source alone, how much current flows through the four ohm resistor?",
        choices: ["2 A", "3 A", "1 A", "0.5 A"],
        answer: 0,
        because:
          "The two resistors are in series, so $i = 12/(2 + 4) = 2$ A through both.",
      },
    },
    {
      id: "current",
      title: "The current source alone",
      lines: [
        {
          say: "Now turn off the twelve volt source and replace it by a short. The two ohm and four ohm resistors are side by side between the node and ground.",
          cue: "other:circuit,short",
        },
        {
          say: "Their parallel value is two times four over six, which is four thirds of an ohm.",
          cue: "other:r1,r2",
          formula: "2 \\parallel 4 = \\dfrac{8}{6} = \\dfrac{4}{3}\\text{ Ω}",
        },
        {
          say: "The three amperes all pass through that pair, so the node voltage from this source alone is four volts.",
          cue: "other:isrc,node",
          formula: "v_2 = 3 \\times \\dfrac{4}{3} = 4\\text{ V}",
        },
      ],
      stop: {
        question:
          "With the 12 V source shorted, how much current from the 3 A source goes through the 2 Ω resistor?",
        say: "With the twelve volt source shorted, how much current from the three amp source goes through the two ohm resistor?",
        choices: ["1 A", "2 A", "3 A", "1.5 A"],
        answer: 1,
        because:
          "The current divides the other way: $3 \\times \\dfrac{4}{2 + 4} = 2$ A. The smaller two ohm resistor takes the larger share.",
      },
    },
    {
      id: "add",
      title: "Add them up",
      lines: [
        {
          say: "Both contributions point the same way, so add them. The node voltage is eight plus four, twelve volts.",
          cue: "circuit:node",
          formula: "v = 8 + 4 = 12\\text{ V}",
        },
        {
          say: "Then the current down through the four ohm resistor is twelve over four, three amperes. A single nodal equation gives the same answer.",
          cue: "circuit:r2",
          formula: "i = \\dfrac{12}{4} = 3\\text{ A}",
        },
        {
          say: "Power does not superpose. Power goes with the square of the current, so you must add the currents first and then square.",
          cue: "circuit:r2",
          formula: "P = I^2R \\neq I_1^2R + I_2^2R",
        },
        {
          say: "Superposition also needs a linear circuit. A diode or a transistor is not linear, so there the principle fails.",
          cue: "circuit",
        },
      ],
      stop: {
        question:
          "Through a 4 Ω resistor, two sources alone give 2 A and 1 A in the same direction. What power does the resistor take in total?",
        say: "Through a four ohm resistor, two sources alone give two amperes and one ampere in the same direction. What power does the resistor take in total?",
        choices: ["20 W", "36 W", "16 W", "12 W"],
        answer: 1,
        because:
          "Add the currents first: $2 + 1 = 3$ A. Then $P = 3^2 \\times 4 = 36$ W. Adding the powers would wrongly give 20 W.",
      },
    },
    {
      id: "frequencies",
      title: "Two frequencies",
      lines: [
        {
          say: "Now two sources with different frequencies. One turns at five radians per second, the other at nine.",
          cue: "mixed:slow,fast",
          formula: "",
        },
        {
          say: "The reactance of a coil grows with the frequency. So the coil is five ohms for one source and nine ohms for the other, and no single phasor circuit fits both.",
          cue: "mixed:coil",
          formula: "X_L = \\omega L = 5\\text{ Ω or }9\\text{ Ω}",
        },
        {
          say: "Superposition solves it. Keep the slow source, and short the fast one. The impedance is thirteen ohms, so the peak current is two amperes.",
          cue: "mixed:slow,r,coil,i",
          formula:
            "I_1 = \\dfrac{26}{12 + j5} = 2\\angle{-22.6^\\circ}\\text{ A}",
        },
        {
          say: "Then keep the fast source alone. Now the impedance is fifteen ohms, and the peak current is three amperes.",
          cue: "mixed:fast,r,coil,i",
          formula:
            "I_2 = \\dfrac{45}{12 + j9} = 3\\angle{-36.9^\\circ}\\text{ A}",
        },
        {
          say: "Never add these two phasors, because they turn at different speeds. Write each current as a function of time first, and then add.",
          cue: "wave:slow,fast,sum",
          formula:
            "i = 2\\cos(5t - 22.6^\\circ) + 3\\cos(9t - 36.9^\\circ)\\text{ A}",
        },
      ],
      stop: {
        question:
          "Two sources have different frequencies. In which form may you add their contributions?",
        say: "Two sources have different frequencies. In which form may you add their contributions?",
        choices: [
          "As phasors",
          "As functions of time",
          "As peak values",
          "As impedances",
        ],
        answer: 1,
        because:
          "A phasor only makes sense together with its frequency. Phasors of different frequencies turn at different speeds, so go back to functions of time before you add.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "State that the circuit is linear, then say which source you keep and how the others are turned off.",
          cue: "write:1",
        },
        {
          say: "Redraw the circuit for each source. That small drawing earns marks and stops mistakes.",
          cue: "write:3",
        },
        {
          say: "Find each contribution with series and parallel rules, keeping its sign.",
          cue: "write:4",
        },
        {
          say: "Add the contributions, and check the result against one direct solution.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const v = rand.of([12, 18, 24]);
    const r1 = rand.of([2, 4]);
    const r2 = rand.of([4, 6]);
    const i = rand.of([2, 3, 4]);
    const v1 = (v * r2) / (r1 + r2);
    const v2 = (i * r1 * r2) / (r1 + r2);
    const total = v1 + v2;
    const branch = v / (r1 + r2);
    const share = (i * r1) / (r1 + r2);
    const [ohms, first, second] = rand.of([
      [12, 5, 9],
      [12, 9, 16],
      [24, 7, 10],
      [8, 6, 15],
    ]);
    const peak = rand.of([2, 3, 4]);
    const whole = Math.hypot(ohms, second);
    return [
      number(
        `A source of ${v} V feeds ${r1} Ω to a node, ${r2} Ω goes from the node to ground, and a source of ${i} A feeds the node. Using superposition, what is the node voltage, in V?`,
        total,
        "V",
        `Voltage source alone: $${v} \\times \\dfrac{${r2}}{${r1} + ${r2}} = ${tidy(v1)}$ V. Current source alone: $${i} \\times \\dfrac{${r1} \\times ${r2}}{${r1} + ${r2}} = ${tidy(v2)}$ V. Total $= ${tidy(total)}$ V.`,
      ),
      number(
        `A source of ${v} V feeds ${r1} Ω to a node, ${r2} Ω goes from the node to ground, and a source of ${i} A feeds the node. The ${i} A source is turned off. What current flows in the ${r2} Ω resistor, in A?`,
        branch,
        "A",
        `A current source that is off is an open circuit, so the resistors are in series: $i = ${v}/(${r1} + ${r2}) = ${tidy(branch)}$ A.`,
      ),
      number(
        `A source of ${v} V feeds ${r1} Ω to a node, ${r2} Ω goes from the node to ground, and a source of ${i} A feeds the node. The ${v} V source is turned off. What current flows in the ${r2} Ω resistor, in A?`,
        share,
        "A",
        `The ${v} V source becomes a short, so both resistors lie side by side. The current divides, with the other resistor on top: $i = ${i} \\times \\dfrac{${r1}}{${r1} + ${r2}} = ${tidy(share)}$ A.`,
      ),
      choice(
        rand,
        "Which change turns off a voltage source when you use superposition?",
        [
          "Replace it by a short circuit",
          "Replace it by an open circuit",
          "Replace it by a current source of the same value",
          "Leave it in the circuit",
        ],
        "Zero voltage between two terminals is a wire, a short. Zero current is an open.",
      ),
      choice(
        rand,
        "Which circuit does superposition not apply to?",
        [
          "A circuit with a diode",
          "A circuit with two voltage sources",
          "A circuit with a dependent source",
          "A circuit with three resistors",
        ],
        "Superposition needs linear elements. A diode has a nonlinear curve, so its response is not the sum of the separate responses.",
      ),
      order(
        rand,
        "Put the steps of a superposition solution in order.",
        [
          "Keep one independent source and turn off the others",
          "Redraw the simplified circuit",
          "Find that source's contribution to the wanted quantity",
          "Repeat for every source and add the contributions",
        ],
        "Doing one source at a time turns the circuit into simple series and parallel parts. Keep the signs when adding.",
      ),
      number(
        `A resistor of ${ohms} Ω and a coil of 1 H are in series with two sources, $20\\cos ${first}t$ V and $${tidy(peak * whole)}\\cos ${second}t$ V. What is the peak of the part of the current that has the frequency ${second} rad/s, in A?`,
        peak,
        "A",
        `Only the source with ${second} rad/s counts. There the coil has $X_L = ${second} \\times 1 = ${second}$ Ω, so $|Z| = \\sqrt{${ohms}^2 + ${second}^2} = ${tidy(whole)}$ Ω and the peak is $${tidy(peak * whole)}/${tidy(whole)} = ${peak}$ A.`,
      ),
    ];
  },
  written: [
    (rand) => {
      const v = rand.of([12, 18]);
      const r1 = rand.of([2, 3]);
      const r2 = rand.of([4, 6]);
      const i = rand.of([2, 3]);
      const v1 = (v * r2) / (r1 + r2);
      const v2 = (i * r1 * r2) / (r1 + r2);
      return {
        ask: `A source of ${v} V feeds a node through ${r1} Ω. A resistor of ${r2} Ω goes from the node to ground, and a current source of ${i} A also feeds the node. Draw the circuit and use superposition to find the node voltage and the current in the ${r2} Ω resistor. Show how you turn off each source.`,
        guide: [
          [1, "The circuit drawn with both sources and the node marked"],
          [1, "With the current source open, the resistors are in series"],
          [
            1,
            `Contribution of the voltage source: $v_1 = ${v} \\times \\dfrac{${r2}}{${r1} + ${r2}} = ${tidy(v1)}$ V`,
          ],
          [
            1,
            "With the voltage source shorted, the two resistors are in parallel",
          ],
          [
            1,
            `Contribution of the current source: $v_2 = ${i} \\times \\dfrac{${r1} \\times ${r2}}{${r1} + ${r2}} = ${tidy(v2)}$ V, so $v = ${tidy(v1 + v2)}$ V and the current in ${r2} Ω is $v/${r2} = ${tidy((v1 + v2) / r2)}$ A`,
          ],
        ],
      };
    },
    () => ({
      ask: "State the superposition theorem. Explain how each kind of independent source is turned off, how a dependent source is treated, and why power cannot be found by superposition.",
      guide: [
        [
          1,
          "In a linear circuit with several independent sources, the response is the sum of the responses to each source acting alone",
        ],
        [
          1,
          "A voltage source turned off is replaced by a short circuit; a current source turned off by an open circuit",
        ],
        [
          1,
          "A dependent source stays in the circuit and is expressed through its controlling variable in each case",
        ],
        [1, "Keep the signs of each contribution as you add them"],
        [
          1,
          "Power is not linear: $P = I^2R$ or $V^2/R$, so the currents or voltages must be added before squaring",
        ],
      ],
    }),
  ],
  past: {
    test: [
      "3b54b35b-3450-4ba3-89df-d860d9828dbf",
      "69f94a07-3b81-4d3d-b882-bdd8043789e2",
      "e098d56a-b110-4150-80ba-5e5176a60cc4",
    ],
    final: [
      "0167c2ea-7cb9-4d48-9660-8611d808a163",
      "3b28e1ce-da71-40d1-a2fe-a9eb57b96872",
      "510874d3-b997-495a-8be2-dd3cf313a2d8",
      "66559816-fe95-4d83-8d3b-07ce405a67d1",
      "688a99c8-dff2-4b9b-98bf-2b88d1611abe",
      "cdcca68f-1cfe-44ef-af9a-709c7d8c0e8a",
    ],
  },
};
export default lesson;
