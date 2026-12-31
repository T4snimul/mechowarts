import {
  dot,
  graph,
  line,
  path,
  placeIn,
  text,
  type Draw,
  type Graph,
} from "@/lib/lessons/draw";
import { choice, number, order } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { asAngle, load, threePhase, tidy, wave } from "./parts-eee1287-c";

const root = Math.sqrt(3);
const cos = (degrees: number) => Math.cos((degrees * Math.PI) / 180);

/** Power of each phase and of all three, for V and I of one and 30 degrees. */
const lag = 30;
const each = (x: number, k: number) => cos(lag) + cos(2 * x - lag - 240 * k);
const frame: Graph = { at: [70, 40, 540, 320], x: [0, 360], y: [-0.3, 3] };
const [, totalAt] = placeIn(frame)(0, 3 * cos(lag));
const power: Draw = [
  graph({
    ...frame,
    curves: [
      { f: (x) => each(x, 0), part: "each a" },
      { f: (x) => each(x, 1), part: "each", tone: "soft" },
      { f: (x) => each(x, 2), part: "each", tone: "soft" },
      { f: () => 3 * cos(lag), part: "total", tone: "action" },
    ],
  }),
  text(340, totalAt - 28, "all three together", {
    part: "total",
    tone: "action",
  }),
  text(50, totalAt + 0, "p", { part: "total", tone: "action" }),
  text(28, 160, "p_a", { part: "each a", at: "start", small: true }),
  text(600, 372, "t", { small: true }),
];

/** One phase of the circuit: the source, the line and a third of the load. */
const onePhase = (names: { line: string; load: string }): Draw => [
  wave([110, 330], [110, 90], { part: "source" }),
  text(76, 210, "V_{an}", { part: "source", at: "end" }),
  text(110, 60, "a", { part: "source" }),
  line(110, 90, 200, 90, { part: "line" }),
  load([200, 90], [400, 90], { part: "line" }),
  text(300, 50, names.line, { part: "line" }),
  line(400, 90, 540, 90, { part: "line" }),
  load([540, 90], [540, 330], { part: "load", tone: "action" }),
  text(566, 210, names.load, { part: "load", tone: "action", at: "start" }),
  line(110, 330, 540, 330, { part: "neutral", dashed: true }),
  text(325, 366, "neutral, no current", { part: "neutral", small: true }),
  dot(110, 330, { part: "neutral" }),
  dot(540, 330, { part: "neutral" }),
  path("M440 82l14 8l-14 8", { part: "line", tone: "action" }),
  text(448, 124, "I_a", { part: "line", tone: "action" }),
];

const steps = [
  "$V_{ab} = \\sqrt3\\,V_{an}$, and $30^\\circ$ ahead",
  "$I_{AB} = \\dfrac{V_{AB}}{Z_\\Delta}$",
  "$I_a = \\sqrt3\\,I_{AB}$, and $30^\\circ$ behind",
  "The others: turn by $-120^\\circ$ and $+120^\\circ$",
];

const lesson: Lesson = {
  id: "three-phase-solution",
  course: "EEE 1287",
  title: "Solving three phase circuits",
  topics: [
    "Solution of three phase circuits",
    "Balanced supply voltage and balanced load",
  ],
  asked:
    "In every final: the currents of a star source with a delta load for 4 or 5 marks, the proof that the total power is constant for up to 6, or an unbalanced load. Class tests give 8 to 10 marks for one circuit.",
  recap: "write",
  stages: {
    circuit: {
      label:
        "A star source feeds a delta load. The line currents Ia, Ib and Ic flow to the corners A, B and C.",
      draw: threePhase({ to: "delta", loads: ["Z_Δ", "Z_Δ", "Z_Δ"] }),
    },
    steps: { steps },
    onePhase: {
      label:
        "One phase alone: the source Van, the impedance of the line, and a third of the delta impedance. The neutral closes the circuit, drawn with dashes because it carries no current.",
      draw: onePhase({ line: "Z_{line}", load: "Z_Δ/3" }),
    },
    unbalanced: {
      label:
        "A star source feeds a delta with three different impedances, ZAB, ZBC and ZCA.",
      draw: threePhase({
        to: "delta",
        loads: ["Z_{AB}", "Z_{BC}", "Z_{CA}"],
      }),
    },
    power: {
      label:
        "The power of each phase goes up and down twice in one period. The three are a third of their period apart. Their sum is a flat line.",
      draw: power,
    },
    write: {
      steps: [
        ...steps.slice(0, 3),
        "With $Z_{line}$: make all stars, $Z_Y = \\dfrac{Z_\\Delta}{3}$, and solve phase a",
        "Unbalanced delta: each side alone, then $I_a = I_{AB} - I_{CA}$",
        "$p = 3V_pI_p\\cos\\theta$, without time in it",
      ],
    },
  },
  scenes: [
    {
      id: "delta",
      title: "Star source, delta load",
      lines: [
        {
          say: "This is the circuit that exams ask for most. It is balanced: three equal voltages a third of a turn apart, and three equal impedances.",
          cue: "circuit:source,load",
        },
        {
          say: "Take one hundred and thirty volts, and nine plus j twelve ohms on each side of the delta.",
          cue: "circuit:source,load",
          formula:
            "V_{an}=130\\angle0^\\circ,\\quad Z_\\Delta=15\\angle53.1^\\circ",
        },
        {
          say: "A side of the delta lies between two lines. So first find the line voltage.",
          cue: "steps:1",
          formula: "V_{ab}=225.2\\angle30^\\circ\\text{ V}",
        },
        {
          say: "Ohm's law gives the current in this side. Divide the sizes, and subtract the angles.",
          cue: "steps:2",
          formula:
            "\\dfrac{225.2\\angle30^\\circ}{15\\angle53.1^\\circ}=15\\angle{-23.1^\\circ}\\text{ A}",
        },
        {
          say: "The line current is root three times as big, and thirty degrees behind.",
          cue: "steps:3",
          formula: "I_a=26\\angle{-53.1^\\circ}\\text{ A}",
        },
        {
          say: "The other phases need no new work. Only turn the angle.",
          cue: "steps:4",
          formula: "I_b=26\\angle{-173^\\circ},\\; I_c=26\\angle67^\\circ",
        },
      ],
      stop: {
        question:
          "$V_{an} = 100\\angle0^\\circ$ V feeds a balanced delta. A student writes $I_{AB} = 100\\angle0^\\circ / Z_\\Delta$. What is wrong?",
        say: "V a n of one hundred volts feeds a balanced delta. A student divides V a n by the delta impedance to get I A B. What is wrong?",
        choices: [
          "The current has to be divided by three",
          "The delta gets the line voltage, not $V_{an}$",
          "Nothing, this is Ohm's law",
          "The impedance has to be turned by $30^\\circ$",
        ],
        answer: 1,
        because:
          "The side AB lies between the lines a and b. Its voltage is $V_{ab} = 173.2\\angle30^\\circ$ V.",
      },
    },
    {
      id: "one",
      title: "One phase is enough",
      lines: [
        {
          say: "There is a second way, and it is better when the lines have an impedance too. Turn the delta into a star: a third on each arm.",
          cue: "onePhase:load",
          formula: "Z_Y=\\dfrac{Z_\\Delta}{3}=5\\angle53.1^\\circ\\ \\Omega",
        },
        {
          say: "Both star points now have the same voltage. So you may join them, and solve phase a alone.",
          cue: "onePhase:neutral,source",
          formula:
            "I_a=\\dfrac{130\\angle0^\\circ}{5\\angle53.1^\\circ}=26\\angle{-53.1^\\circ}",
        },
        {
          say: "The same answer. And an impedance of the line just adds in series.",
          cue: "onePhase:line,load",
          formula: "I_a=\\dfrac{V_{an}}{Z_{line}+Z_Y}",
        },
        {
          say: "Is the source a delta? Then make it a star first. Divide its voltage by root three, and go back thirty degrees.",
          cue: "onePhase:source",
          formula: "V_{an}=\\dfrac{V_{ab}}{\\sqrt3}\\angle{-30^\\circ}",
        },
      ],
    },
    {
      id: "unbalanced",
      title: "Not balanced",
      lines: [
        {
          say: "A system is unbalanced for two reasons. The voltages differ in size or angle, or the impedances are not the same.",
          cue: "unbalanced:source,load",
          formula: "",
        },
        {
          say: "Then no shortcut works, and no root three. But each side of a delta still knows its own voltage.",
          cue: "unbalanced:load",
          formula:
            "I_{AB}=\\dfrac{V_{AB}}{Z_{AB}},\\; I_{BC}=\\dfrac{V_{BC}}{Z_{BC}}",
        },
        {
          say: "So find the three currents one by one. Then subtract at each corner.",
          cue: "unbalanced:lines,load",
          formula: "I_a=I_{AB}-I_{CA}",
        },
      ],
      stop: {
        question: "Which step is only allowed when the delta load is balanced?",
        choices: [
          "$I_{AB} = V_{AB}/Z_{AB}$",
          "$I_a = I_{AB} - I_{CA}$",
          "$I_a = \\sqrt3\\,I_{AB}\\angle{-30^\\circ}$",
          "$I_a + I_b + I_c = 0$",
        ],
        answer: 2,
        because:
          "Root three comes from two equal currents, $120^\\circ$ apart. The others are Ohm's and Kirchhoff's laws, and these always hold.",
      },
    },
    {
      id: "power",
      title: "Constant power",
      lines: [
        {
          say: "The power of one phase is voltage times current. It pulses, twice in every period.",
          cue: "power:a",
          formula: "p_a=V_pI_p[\\cos\\theta+\\cos(2\\omega t-\\theta)]",
        },
        {
          say: "The other two do the same, a third of their period later each.",
          cue: "power:each",
          formula: "\\cos(2\\omega t-\\theta\\mp240^\\circ)",
        },
        {
          say: "Add all three. The pulsing parts are three equal waves, evenly spread, so they cancel. Only the constant part is left.",
          cue: "power:total,each",
          formula: "p=p_a+p_b+p_c=3V_pI_p\\cos\\theta",
        },
        {
          say: "There is no time in it. So a three phase motor gets steady power, and turns without shaking.",
          cue: "power:total",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw the circuit. Line voltage first, then the phase current, then the line current.",
          cue: "write:3",
        },
        {
          say: "With an impedance in the lines, turn all into stars, and take one phase.",
          cue: "write:4",
        },
        {
          say: "Without balance, take each side alone, and use the current law.",
          cue: "write:5",
        },
        {
          say: "For the proof, write the power of each phase, and add them.",
          cue: "write:6",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [r, x] = rand.of([
      [6, 8],
      [8, 6],
      [16, 12],
      [15, 20],
    ] as const);
    const z = Math.hypot(r, x);
    const theta = (Math.atan2(x, r) * 180) / Math.PI;
    const volts = rand.of([110, 150, 200, 240]);
    const angle = rand.of([15, 30, 60]);
    const side = rand.of([12, 18, 24, 30]);
    const wire = rand.of([1, 2]);
    const [p, i, pf] = rand.of([
      [120, 5, 0.8],
      [230, 6, 0.9],
      [220, 10, 0.75],
    ] as const);
    return [
      number(
        `A balanced star source has $V_{an} = ${volts}$ V. It feeds a balanced delta load of ${r} + j${x} Ω on each side. How big is the current in one side of the delta, in A?`,
        (root * volts) / z,
        "A",
        `$|Z| = \\sqrt{${r}^2 + ${x}^2} = ${z}$ Ω. The side gets the line voltage: $\\dfrac{\\sqrt3 \\times ${volts}}{${z}} = ${tidy((root * volts) / z)}$ A.`,
      ),
      number(
        `A balanced star source with $V_{an} = ${volts}$ V feeds a balanced delta load of ${r} + j${x} Ω on each side. How big is the line current, in A?`,
        (3 * volts) / z,
        "A",
        `$\\sqrt3$ for the voltage and $\\sqrt3$ for the current: $\\dfrac{3 \\times ${volts}}{${z}} = ${tidy((3 * volts) / z)}$ A.`,
      ),
      number(
        `$V_{an}$ has an angle of ${angle}°, the sequence is $abc$, and a balanced delta load has ${r} + j${x} Ω on each side. What is the angle of the line current $I_a$, in degrees?`,
        angle - theta,
        "°",
        `$+30^\\circ$ for the line voltage and $-30^\\circ$ for the line current cancel. What is left is $${angle}^\\circ - ${tidy(theta, 1)}^\\circ = ${tidy(angle - theta, 1)}^\\circ$.`,
        3,
      ),
      number(
        `A star source with $V_{an} = 240$ V feeds a delta load of ${side} Ω on each side, all resistors. Each line adds ${wire} Ω. How big is the line current, in A?`,
        240 / (wire + side / 3),
        "A",
        `As a star, the load is ${side}/3 = ${side / 3} Ω. So $I_a = \\dfrac{240}{${wire} + ${side / 3}} = ${tidy(240 / (wire + side / 3))}$ A.`,
      ),
      number(
        `A balanced load has a phase voltage of ${p} V, a phase current of ${i} A and a power factor of ${pf}, with rms values. How big is the total power at any moment, in W?`,
        3 * p * i * pf,
        "W",
        `$p = 3V_pI_p\\cos\\theta = 3 \\times ${p} \\times ${i} \\times ${pf} = ${tidy(3 * p * i * pf)}$ W. It does not change with time.`,
      ),
      order(
        rand,
        "A star source feeds a balanced delta load, and $V_{an}$ is given. Put the steps in order.",
        [
          "Find $V_{ab}$ from $V_{an}$",
          "Divide by $Z_\\Delta$ to get $I_{AB}$",
          "Times $\\sqrt3$, and $30^\\circ$ back, for $I_a$",
          "Turn $I_a$ by $120^\\circ$ for $I_b$ and $I_c$",
        ],
        "The voltage of a side comes first, because its current depends on it. The line current comes from the current in the side.",
      ),
      choice(
        rand,
        "Why does the total power of a balanced three phase load not pulse?",
        [
          "The pulsing parts of the phases add up to zero",
          "The power of each phase is constant",
          "The load has no reactive power",
          "The neutral takes the pulses away",
        ],
        "Each phase does pulse. The three pulsing parts are equal waves, evenly spread, and so they cancel, also without a neutral.",
      ),
    ];
  },
  written: [
    (rand) => {
      const volts = rand.of([110, 140, 200]);
      const angle = rand.of([15, 25, 40]);
      const [r, x] = rand.of([
        [6, 8],
        [16, 12],
        [15, 20],
      ] as const);
      const z = Math.hypot(r, x);
      const theta = (Math.atan2(x, r) * 180) / Math.PI;
      const vab = root * volts;
      return {
        ask: `A balanced star source with sequence $abc$ and $V_{an} = ${volts}\\angle${angle}^\\circ$ V feeds a balanced delta load of $${r} + j${x}$ Ω per phase. The lines have no impedance. Find all phase currents and all line currents.`,
        guide: [
          [
            1,
            `$V_{ab} = \\sqrt3 \\times ${volts}\\angle(${angle}^\\circ + 30^\\circ) = ${asAngle(vab, angle + 30, 1)}$ V`,
          ],
          [
            1,
            `$Z_\\Delta = ${z}\\angle${tidy(theta, 1)}^\\circ$ Ω, so $I_{AB} = ${asAngle(vab / z, angle + 30 - theta)}$ A`,
          ],
          [
            1,
            `$I_{BC} = ${asAngle(vab / z, angle - 90 - theta)}$ A and $I_{CA} = ${asAngle(vab / z, angle + 150 - theta)}$ A`,
          ],
          [
            1,
            `$I_a = \\sqrt3\\,I_{AB}\\angle{-30^\\circ} = ${asAngle((3 * volts) / z, angle - theta)}$ A`,
          ],
          [
            1,
            `$I_b = ${asAngle((3 * volts) / z, angle - theta - 120)}$ A and $I_c = ${asAngle((3 * volts) / z, angle - theta + 120)}$ A`,
          ],
        ],
        figure: {
          label: "A star source with a delta load.",
          draw: threePhase({ to: "delta", loads: ["Z_Δ", "Z_Δ", "Z_Δ"] }),
        },
      };
    },
    () => ({
      ask: "Derive the total instantaneous power of a balanced three phase system with rms values $V_p$ and $I_p$ and the impedance angle $\\theta$. Show that it does not depend on time, and say why that is useful.",
      guide: [
        [
          1,
          "$v_{an} = \\sqrt2V_p\\cos\\omega t$ and $i_a = \\sqrt2I_p\\cos(\\omega t - \\theta)$, and the others $120^\\circ$ apart",
        ],
        [1, "$p = v_{an}i_a + v_{bn}i_b + v_{cn}i_c$"],
        [
          1,
          "With $2\\cos A\\cos B = \\cos(A - B) + \\cos(A + B)$: $p_a = V_pI_p[\\cos\\theta + \\cos(2\\omega t - \\theta)]$",
        ],
        [
          1,
          "In $p_b$ and $p_c$ the second term is $\\cos(2\\omega t - \\theta - 240^\\circ)$ and $\\cos(2\\omega t - \\theta + 240^\\circ)$",
        ],
        [
          1,
          "These three terms are equal and evenly spread, so their sum is zero: $p = 3V_pI_p\\cos\\theta$",
        ],
        [
          1,
          "It is constant and equal to the average power. So motors get a steady torque and shake less",
        ],
      ],
      figure: {
        label: "The power of the three phases, and their constant sum.",
        draw: power,
      },
    }),
  ],
  past: {
    test: [
      "43251599-9fc1-4d7d-9aae-ae66ee6dd290",
      "283bcdc6-c136-499a-9421-8edf7c9d83fc",
      "c4422256-381c-4d27-83b6-3645013951ce",
      "460d6656-3c0e-4867-a672-c82943d500a4",
    ],
    final: [
      "ae24c41c-84b5-4bae-a56c-1fae3df3a09f",
      "04075164-d098-4cb5-b74c-69421fac0a4a",
      "a01ffd68-6e64-4492-a385-46549ba87849",
      "807a4506-cadc-4c66-bbb4-003b25428ede",
      "dba0b12a-4aa8-47e7-a8a6-8190ba4e7bcc",
      "882144e8-24e8-478e-87f1-77c8c3ff99b2",
    ],
  },
};
export default lesson;
