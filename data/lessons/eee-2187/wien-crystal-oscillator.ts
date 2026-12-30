import {
  arrow,
  capacitor,
  coil,
  dot,
  graph,
  ground,
  line,
  opAmp,
  path,
  placeIn,
  resistor,
  text,
  type Draw,
  type Graph,
  type Look,
} from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { trace } from "../mte-2205/parts";
import { tidy } from "./parts-opamps";

/** An op-amp with a gain, whose output will go back to the plus input. */
const amplifier: Draw = [
  opAmp(480, 210, { part: "amp" }),
  line(480, 210, 604, 210, { part: "amp out" }),
  text(636, 210, "V_o", { part: "out", tone: "action" }),
  path("M300 60V170H350", { part: "gain" }),
  path("M530 60V210", { part: "gain" }),
  dot(530, 210, { part: "gain" }),
  dot(300, 60, { part: "gain" }),
  resistor(90, 60, 210, "R_1", { part: "gain r1" }),
  ground(90, 60, { part: "gain r1" }),
  resistor(300, 60, 230, "R_F", { part: "gain rf" }),
];

const wien: Draw = [
  amplifier,
  line(300, 250, 350, 250, { part: "amp" }),
  dot(300, 250, { part: "series shunt" }),
  dot(570, 210, { part: "series" }),
  path("M570 210V350M300 250V350", { part: "series" }),
  capacitor(300, 350, 120, "C", { part: "series", other: true }),
  resistor(420, 350, 150, "R", { part: "series", other: true }),
  line(100, 250, 300, 250, { part: "shunt" }),
  dot(210, 250, { part: "shunt" }),
  capacitor(100, 250, 100, "C", { down: true, part: "shunt" }),
  ground(100, 350, { part: "shunt" }),
  resistor(210, 250, 100, "R", { down: true, part: "shunt" }),
  ground(210, 350, { part: "shunt" }),
];

/** Two plates with the quartz between them, on a wire. */
const quartz = (x: number, y: number, length: number, look: Look): Draw => {
  const middle = x + length / 2;
  return [
    line(x, y, middle - 24, y, look),
    line(middle + 24, y, x + length, y, look),
    path(`M${middle - 24} ${y - 22}v44M${middle + 24} ${y - 22}v44`, look),
    path(`M${middle - 13} ${y - 26}h26v52h-26z`, look),
  ];
};

const crystal: Draw = [
  amplifier,
  line(210, 250, 350, 250, { part: "amp shunt" }),
  dot(300, 250, { part: "quartz" }),
  dot(570, 210, { part: "quartz" }),
  path("M570 210V350M300 250V350", { part: "quartz" }),
  quartz(300, 350, 270, { part: "quartz" }),
  text(480, 384, "crystal", { part: "quartz", tone: "action", at: "start" }),
  resistor(210, 250, 100, "R", { down: true, other: true, part: "shunt" }),
  ground(210, 350, { part: "shunt" }),
];

/** What the network of the Wien bridge lets through, over decades. */
const network = (d: number) => {
  const w = 10 ** (d - 2);
  return 1 / Math.hypot(3, w - 1 / w);
};
const share: Graph = {
  at: [90, 40, 530, 290],
  x: [0, 4],
  y: [0, 0.4],
  yName: "V_+/V_o",
  yMarks: [[1 / 3, "1/3"]],
};
const [topX, topY] = placeIn(share)(2, 1 / 3);

const model: Draw = [
  text(330, 24, "A", { part: "ends" }),
  dot(330, 50, { part: "ends" }),
  dot(330, 370, { part: "ends" }),
  text(330, 398, "B", { part: "ends" }),
  path("M330 50H230V60M330 370H230", { part: "row ends" }),
  coil(230, 60, 110, "L", { down: true, other: true, part: "row" }),
  capacitor(230, 170, 90, "C", { down: true, other: true, part: "row" }),
  resistor(230, 260, 110, "R", { down: true, other: true, part: "row" }),
  path("M330 50H430V150M430 270V370H330", { part: "plates ends" }),
  capacitor(430, 150, 120, "C_M", { down: true, part: "plates" }),
  text(110, 196, "quartz", { part: "row", tone: "action" }),
  text(570, 210, "plates", { part: "plates", tone: "action" }),
];

const piezo: Draw = [
  path("M240 148H440M240 272H440", { part: "plate" }),
  path("M210 170H470V250H210z", { part: "plate" }),
  text(340, 210, "quartz", { part: "plate" }),
  arrow(340, 66, 340, 132, { part: "press", tone: "action" }),
  arrow(340, 354, 340, 288, { part: "press", tone: "action" }),
  text(366, 86, "press", { part: "press", at: "start" }),
  path("M440 148H560V180M440 272H560V240", { part: "volt" }),
  text(560, 210, "V", { part: "volt", tone: "action" }),
  path("M194 166q-20 44 0 88M172 166q-20 44 0 88", {
    part: "shake",
    dashed: true,
    tone: "action",
  }),
  text(140, 210, "shakes", { part: "shake", at: "end" }),
];

/** The size of the impedance of a crystal, with its two resonances apart. */
const impedance = (w: number) => {
  const x = w - 1 / w;
  const bottom = (0.02 ** 2 + (x - 0.5 / w) ** 2) ** 0.5 * w * 2;
  return Math.log10(Math.hypot(0.02, x) / bottom);
};
const both: Graph = {
  at: [80, 40, 540, 290],
  x: [0.6, 1.7],
  y: [-2, 1.7],
};
const spot = placeIn(both);
const [seriesX, seriesY] = spot(1, impedance(1));
const high = Math.sqrt(1.5);
const [sideX, sideY] = spot(high, impedance(high));

const lesson: Lesson = {
  id: "wien-crystal-oscillator",
  course: "EEE 2187",
  title: "Wien bridge and crystal oscillators",
  topics: ["Crystal and Wien bridge oscillator"],
  asked:
    "The finals of 2016, 2018, 2019 and 2020 ask to draw and explain the Wien bridge oscillator, for about 4 marks, and 2020 also asks its highest and lowest frequency. The crystal oscillator came in 2021, for 4 marks. No class test had either.",
  recap: "write",
  stages: {
    wien: {
      label:
        "The Wien bridge oscillator. R 1 and R F set the gain of a non-inverting op-amp. From the output, C and R in a row lead to the plus input. From there, C and R side by side lead to ground.",
      draw: wien,
    },
    share: {
      label:
        "How much of the output reaches the plus input, over the frequency. The most is one third, at the frequency f 0, and the phase is zero there.",
      draw: [
        graph({
          ...share,
          curves: [{ f: network, part: "curve", tone: "action" }],
        }),
        path(`M90 ${topY}H${topX}V330`, { part: "top", dashed: true }),
        dot(topX, topY, { part: "top" }),
        text(topX, 362, "f_0", { part: "top" }),
        text(topX + 24, topY - 22, "phase 0°", { part: "top", at: "start" }),
        text(150, 372, "C blocks", { part: "low", small: true }),
        text(540, 372, "C is a wire", { part: "high", small: true }),
      ],
    },
    piezo: {
      label:
        "A thin plate of quartz between two metal plates. Pressing it gives a voltage V between the plates. A changing voltage makes the quartz shake.",
      draw: piezo,
    },
    model: {
      label:
        "A crystal as a circuit between two points A and B. L, C and R in a row stand for the quartz. C M, side by side with them, stands for the metal plates.",
      draw: model,
    },
    both: {
      label:
        "The impedance of a crystal over the frequency. It is smallest at f s, the series resonance, and biggest at f p, a little higher.",
      draw: [
        arrow(80, 330, 640, 330),
        arrow(80, 330, 80, 20),
        text(96, 26, "|Z|", { at: "start" }),
        text(640, 362, "f", { at: "end" }),
        trace(
          (w) => spot(w, impedance(w)),
          0.6,
          1.7,
          { part: "curve", tone: "action" },
          400,
        ),
        path(`M${seriesX} ${seriesY}V330`, { part: "series", dashed: true }),
        text(seriesX, 362, "f_s", { part: "series" }),
        path(`M${sideX} ${sideY}V330`, { part: "side", dashed: true }),
        text(sideX, 362, "f_p", { part: "side" }),
      ],
    },
    crystal: {
      label:
        "A crystal oscillator with an op-amp. R 1 and R F set the gain. The crystal leads from the output back to the plus input, and R leads from there to ground.",
      draw: crystal,
    },
    which: {
      head: ["", "Wien bridge", "Crystal"],
      rows: [
        ["Range", "to about 1 MHz", "32 kHz to 100 MHz"],
        ["Set by", "$R$ and $C$", "size of the quartz"],
        ["Tuning", "easy", "hardly possible"],
        ["Use", "sine for tests", "clocks, radio"],
      ],
    },
    write: {
      steps: [
        "Wien: phase 0° at $f_0 = \\frac{1}{2\\pi RC}$",
        "$\\beta = \\frac{1}{3}$, so $R_F = 2R_1$",
        "Biggest $C$: lowest $f_0$",
        "Crystal: $R$, $L$, $C$ in a row, $C_M$ beside",
        "$f_s = \\frac{1}{2\\pi\\sqrt{LC}}$, very high $Q$",
      ],
    },
  },
  scenes: [
    {
      id: "network",
      title: "A network that turns nothing",
      lines: [
        {
          say: "To test a loudspeaker you need a clean sine, and a knob for its frequency. A Wien bridge oscillator gives both.",
          cue: "wien:amp,out",
        },
        {
          say: "Here the wave goes back to the plus input. So the amplifier does not turn it, and the network must not turn it either.",
          cue: "wien:series,amp,out",
          formula: "0° + 0° = 0°",
        },
        {
          say: "The network has R and C in a row, and then R and C side by side to ground.",
          text: "The network has $R$ and $C$ in a row, and then $R$ and $C$ side by side to ground.",
          cue: "wien:series,shunt",
          formula: "",
        },
        {
          say: "At low frequencies the first capacitor blocks. At high ones the second is like a wire to ground. In between, the most gets through.",
          cue: "share:curve,low,high",
        },
        {
          say: "At the top the shift is zero, and one third of the output comes back. This is where it oscillates.",
          cue: "share:curve,top",
          formula: "f_0 = \\dfrac{1}{2\\pi RC} \\quad \\beta = \\dfrac{1}{3}",
        },
      ],
    },
    {
      id: "gain",
      title: "A gain of three",
      lines: [
        {
          say: "One third comes back, so the amplifier needs a gain of three. Then R F is twice R one.",
          text: "One third comes back, so the amplifier needs a gain of 3. Then $R_F$ is twice $R_1$.",
          cue: "wien:gain,amp",
          formula: "1 + \\dfrac{R_F}{R_1} = 3 \\;\\Rightarrow\\; R_F = 2R_1",
        },
        {
          say: "Why is it called a bridge? The network is one divider, and the two resistors above are another. In balance, both inputs get one third of the output.",
          cue: "wien:gain,series,shunt",
        },
        {
          say: "With less gain the wave dies. With much more, the op-amp cuts its tops off. A small lamp as R one helps: it gets hot, its resistance rises, and the gain falls.",
          text: "With less gain the wave dies. With much more, the op-amp cuts its tops off. A small lamp as $R_1$ helps: it gets hot, its resistance rises, and the gain falls.",
          cue: "wien:r1",
          formula: "A_F = 1 + \\dfrac{R_F}{R_1}",
        },
        {
          say: "To tune it, change both capacitors together. The biggest capacitor gives the lowest frequency.",
          cue: "wien:series,shunt",
          formula: "f_{min} = \\dfrac{1}{2\\pi RC_{max}}",
        },
      ],
      stop: {
        question:
          "A Wien bridge has $R$ = 10 kΩ. Both capacitors can go from 1 nF to 20 nF. Which frequencies can it give?",
        say: "A Wien bridge has resistors of ten kiloohms. Both capacitors can go from one to twenty nanofarads. Which frequencies can it give?",
        choices: [
          "796 Hz to 15.9 kHz",
          "5 kHz to 100 kHz",
          "325 Hz to 6.5 kHz",
          "15.9 kHz to 318 kHz",
        ],
        answer: 0,
        because:
          "With 1 nF, $\\frac{1}{2\\pi RC}$ is 15.9 kHz. With 20 nF it is 20 times lower. The second choice forgets $2\\pi$, and the third has the $\\sqrt{6}$ of the phase shift oscillator.",
      },
    },
    {
      id: "quartz",
      title: "A plate that rings",
      lines: [
        {
          say: "Resistors and capacitors drift when they get warm. A clock needs something better: a thin plate of quartz.",
          cue: "piezo:plate",
        },
        {
          say: "Quartz is piezoelectric. Press it, and it gives a voltage. Put a voltage on it, and it bends.",
          cue: "piezo:press,volt,plate",
        },
        {
          say: "A changing voltage makes it shake. At one frequency it shakes by far the most. Its size sets this frequency: the thinner, the higher.",
          cue: "piezo:shake,volt,plate",
        },
        {
          say: "For a circuit it is like a coil, a capacitor and a resistor in a row. The metal plates add a capacitor beside them.",
          cue: "model:row,plates,ends",
        },
        {
          say: "So it has two resonances. In the first the impedance is smallest, and just above it, in the second, it is biggest.",
          cue: "both:curve,series,side",
          formula: "f_s = \\dfrac{1}{2\\pi\\sqrt{LC}}",
        },
        {
          say: "In a real crystal both lie much closer than in this picture. The capacitor of the plates is far bigger than the one of the quartz.",
          cue: "both:side,curve",
          formula: "f_p = f_s\\sqrt{1 + \\dfrac{C}{C_M}}",
        },
      ],
    },
    {
      id: "crystal",
      title: "The crystal keeps the time",
      lines: [
        {
          say: "Now put the crystal between the output and the plus input. Only at its series resonance does enough of the wave come back.",
          cue: "crystal:quartz,shunt,out",
          formula: "f_0 = f_s",
        },
        {
          say: "Its quality factor is many thousands. So a warmer day or a new op-amp hardly moves the frequency.",
          cue: "crystal:quartz,amp,gain",
          formula: "Q = \\dfrac{2\\pi f_sL}{R}",
        },
        {
          say: "Why do oscillators matter? No clock, computer or radio works without one. This table says which one fits.",
          cue: "which",
          formula: "",
        },
      ],
      stop: {
        question: "Why does a watch have a crystal, and not $R$ and $C$?",
        say: "Why does a watch have a crystal, and not a resistor and a capacitor?",
        choices: [
          "Its frequency hardly changes",
          "It needs no amplifier",
          "It is easy to tune",
          "It gives a higher voltage",
        ],
        answer: 0,
        because:
          "A drift of 1 in 1000 is already 86 seconds in a day. A crystal drifts by a few parts in a million. An amplifier is still needed.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "For the Wien bridge, draw the circuit, and say that the shift is zero at one frequency only.",
          cue: "write:1",
        },
        {
          say: "Then give one third for the network, and three for the amplifier.",
          cue: "write:2",
        },
        {
          say: "For the range, put in the biggest and the smallest capacitor.",
          cue: "write:3",
        },
        {
          say: "For the crystal, explain piezoelectric, and draw its circuit and the one of the oscillator.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const r = rand.of([4.7, 10, 15, 22]);
    const c = rand.of([2.2, 6.8, 15, 33]);
    const f = 1e6 / (2 * Math.PI * r * c);
    const small = rand.of([100, 150, 220]);
    const times = rand.of([5, 8, 12]);
    const big = rand.of([12, 27, 47]);
    const low = 1e9 / (2 * Math.PI * big * small * times);
    const r1 = rand.of([3.3, 5.6, 8.2, 12]);
    const [first, back, what] = rand.of([
      [10, 15, "It dies out"],
      [10, 25, "It grows until its tops are cut off"],
      [12, 18, "It dies out"],
      [12, 33, "It grows until its tops are cut off"],
    ] as [number, number, string][]);
    const gain = 1 + back / first;
    const l = rand.of([0.2, 0.5, 1.2]);
    const cs = rand.of([0.01, 0.02, 0.04]);
    const fs = 1000 / (2 * Math.PI * Math.sqrt(l * cs));
    const mega = rand.of([1, 2, 4]);
    const lq = rand.of([0.1, 0.3]);
    const loss = rand.of([50, 80, 150]);
    const q = (2 * Math.PI * mega * 1e6 * lq) / loss;
    return [
      number(
        `A Wien bridge oscillator has $R$ = ${r} kΩ and $C$ = ${c} nF, in both places. What is its frequency, in Hz?`,
        f,
        "Hz",
        `$f_0 = \\frac{1}{2\\pi RC} = \\frac{1}{2\\pi \\times ${r * 1000} \\times ${c} \\times 10^{-9}}$, and that is ${tidy(f, 3)} Hz.`,
      ),
      number(
        `The op-amp of a Wien bridge oscillator has $R_1$ = ${r1} kΩ. Which $R_F$ keeps the wave at the same height, in kΩ?`,
        2 * r1,
        "kΩ",
        `The network gives back one third, so $1 + \\frac{R_F}{R_1} = 3$ and $R_F = 2 \\times ${r1} = ${tidy(2 * r1)}$ kΩ.`,
      ),
      number(
        `A Wien bridge has two resistors of ${big} kΩ. Both capacitors go from ${small} pF to ${small * times} pF. What is its lowest frequency, in Hz?`,
        low,
        "Hz",
        `The biggest capacitor gives the lowest frequency: $\\frac{1}{2\\pi \\times ${big * 1000} \\times ${small * times} \\times 10^{-12}}$, and that is ${tidy(low, 3)} Hz.`,
      ),
      choice(
        rand,
        `Someone builds a Wien bridge oscillator with $R_1$ = ${first} kΩ and $R_F$ = ${back} kΩ. What does the wave do?`,
        [
          what,
          ...[
            "It dies out",
            "It grows until its tops are cut off",
            "It is a clean sine that keeps its height",
            "It has the wrong frequency, but the right height",
          ].filter((one) => one !== what),
        ],
        `The gain is $1 + \\frac{${back}}{${first}} = ${tidy(gain, 3)}$, and it must be 3. ${gain > 3 ? "It is too big, so the wave grows to the limits of the op-amp." : "It is too small, so each round loses a part of the wave."}`,
      ),
      number(
        `A crystal has $L$ = ${l} H and $C$ = ${cs} pF in a row. What is its series resonance, in kHz?`,
        fs,
        "kHz",
        `$f_s = \\frac{1}{2\\pi\\sqrt{LC}} = \\frac{1}{2\\pi\\sqrt{${l} \\times ${cs} \\times 10^{-12}}}$ Hz, and that is ${tidy(fs, 4)} kHz.`,
      ),
      number(
        `A crystal for ${mega} MHz has $L$ = ${lq} H and $R$ = ${loss} Ω. What is its quality factor $Q$?`,
        q,
        "",
        `$Q = \\frac{2\\pi f_sL}{R} = \\frac{2\\pi \\times ${mega} \\times 10^6 \\times ${lq}}{${loss}}$, about ${tidy(q, 3)}. A tuned circuit with a real coil reaches about 100.`,
      ),
      sort(
        rand,
        "Which oscillator is it?",
        {
          "RC phase shift": [
            "The amplifier turns the wave by 180°",
            "A gain of 29",
          ],
          "Wien bridge": ["The network gives back one third", "$R_F = 2R_1$"],
          Crystal: [
            "A plate that bends under a voltage",
            "The clock of a computer",
          ],
        },
        "The phase shift oscillator needs 180° from its network, the Wien bridge 0°, and the crystal works at its own resonance.",
      ),
    ];
  },
  written: [
    (rand) => {
      const f = rand.of([800, 1500, 5000]);
      const c = rand.of([4.7, 15]);
      const r = 1e6 / (2 * Math.PI * f * c);
      return {
        ask: `Draw a Wien bridge oscillator with an op-amp and explain how it works. Choose its parts for ${f} Hz with $C$ = ${c} nF.`,
        guide: [
          [
            1,
            "The circuit: a non-inverting amplifier, $R$ and $C$ in a row from the output to the plus input, and $R$ and $C$ side by side to ground",
          ],
          [
            1,
            "The amplifier shifts by 0°. The network shifts by 0° at one frequency only: $f_0 = \\frac{1}{2\\pi RC}$",
          ],
          [
            1,
            "There $\\beta = \\frac{1}{3}$. For $A\\beta = 1$ the gain must be 3, so $R_F = 2R_1$, such as 20 kΩ and 10 kΩ",
          ],
          [
            1,
            `$R = \\frac{1}{2\\pi f_0C} = \\frac{1}{2\\pi \\times ${f} \\times ${c} \\times 10^{-9}}$ Ω = ${tidy(r, 3)} kΩ`,
          ],
        ],
        figure: { label: "The Wien bridge oscillator.", draw: wien },
      };
    },
    () => ({
      ask: "Why are oscillators important? Explain how a crystal oscillator works.",
      guide: [
        [
          1,
          "They give the clock of computers and watches, the carrier of a radio, and test signals",
        ],
        [
          1,
          "Quartz is piezoelectric: a voltage bends it, and bending gives a voltage. It shakes strongly at one frequency",
        ],
        [
          1,
          "It acts like $R$, $L$ and $C$ in a row with $C_M$ beside them: $f_s = \\frac{1}{2\\pi\\sqrt{LC}}$, and $f_p$ just above",
        ],
        [
          1,
          "In the positive feedback, only $f_s$ comes back strongly enough. With $Q$ of many thousands, the frequency is very stable. The circuit",
        ],
      ],
      figure: { label: "The crystal oscillator.", draw: crystal },
    }),
  ],
  past: {
    test: [],
    final: [
      "0840659a-2a8a-4e86-be55-bbe8b9fcfe7e",
      "20345db4-ce11-404b-b2ef-0fd5a4cbbc67",
      "5bfd8474-d4f5-4fac-8f5b-d0ab1ed642bc",
      "f7d18ec4-ffd0-4515-a7f6-f7dac78fdc2b",
      "b1f3501d-a706-4cee-b20c-2f737c9a9edf",
    ],
  },
};
export default lesson;
