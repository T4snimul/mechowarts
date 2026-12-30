import {
  arrow,
  box,
  capacitor,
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
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { ring, row, swell, tidy } from "./parts-opamps";

/** Three pairs of C and R, from the output on the right to the left. */
const ladder: Draw = [
  [610, 480, 350].map((x) =>
    capacitor(x - 130, 290, 130, "C", { part: "net", other: true }),
  ),
  [480, 350, 220].map((x) => [
    dot(x, 290, { part: "net" }),
    resistor(x, 290, 90, "R", { down: true, part: "net" }),
    ground(x, 380, { part: "net" }),
  ]),
];

const circuit: Draw = [
  opAmp(430, 170, { part: "amp" }),
  path("M300 210H270V228", { part: "amp" }),
  ground(270, 228, { part: "amp" }),
  line(250, 130, 300, 130, { part: "amp" }),
  dot(250, 130, { part: "gain" }),
  path("M250 130V44M500 44V170", { part: "gain rf" }),
  resistor(250, 44, 250, "", { part: "gain rf" }),
  text(375, 78, "R_F", { part: "gain rf" }),
  resistor(90, 130, 160, "R_1", { part: "gain r1" }),
  line(430, 170, 610, 170, { part: "amp out" }),
  dot(500, 170, { part: "amp out" }),
  dot(610, 170, { part: "out" }),
  text(630, 170, "V_o", { part: "out", tone: "action", at: "start" }),
  line(610, 170, 610, 290, { part: "back" }),
  path("M220 290H90V130", { part: "back" }),
  ladder,
];

/** Any amplifier with the three pairs behind it. */
const ideal: Draw = [
  box(280, 60, 160, 110, "−A", { part: "amp" }),
  path("M440 115H610V290", { part: "back" }),
  dot(610, 115, { part: "out" }),
  text(630, 115, "V_o", { part: "out", tone: "action", at: "start" }),
  path("M220 290H90V115H264", { part: "back" }),
  arrow(230, 115, 276, 115, { part: "back" }),
  text(180, 76, "R_i = ∞", { part: "ideal", tone: "action" }),
  text(520, 76, "R_o = 0", { part: "ideal", tone: "action" }),
  ladder,
];

const fet: Draw = [
  text(330, 14, "V_{DD}", { part: "load" }),
  line(306, 32, 354, 32, { part: "load" }),
  resistor(330, 32, 84, "R_D", { down: true, part: "load" }),
  dot(330, 116, { part: "out" }),
  line(330, 116, 610, 116, { part: "out" }),
  dot(610, 116, { part: "out" }),
  text(630, 116, "V_o", { part: "out", tone: "action", at: "start" }),
  path("M330 116V132H290M290 172H330V178M290 118V186", { part: "fet" }),
  path("M90 172H270", { part: "gate" }),
  arrow(250, 172, 286, 172, { part: "gate" }),
  text(110, 138, "gate", { part: "gate", at: "start" }),
  line(330, 172, 440, 172, { part: "source" }),
  resistor(330, 172, 80, "", { down: true, part: "source" }),
  text(304, 218, "R_S", { part: "source", at: "end" }),
  ground(330, 252, { part: "source" }),
  capacitor(440, 172, 80, "C_S", { down: true, part: "source" }),
  ground(440, 252, { part: "source" }),
  line(610, 116, 610, 300, { part: "back" }),
  path("M220 300H90V172", { part: "back" }),
  [610, 480, 350].map((x) =>
    capacitor(x - 130, 300, 130, "C", { part: "net", other: true }),
  ),
  [480, 350, 220].map((x) => [
    dot(x, 300, { part: "net" }),
    resistor(x, 300, 86, "R", { down: true, part: "net" }),
    ground(x, 386, { part: "net" }),
  ]),
];

/** The phase of three pairs in a row, over decades. 2πfRC is 1 at 1.9. */
const phase = (d: number) => {
  const a = 10 ** (1.9 - d);
  const angle = (Math.atan2(6 * a - a ** 3, 1 - 5 * a * a) * 180) / Math.PI;
  return angle < -0.001 ? angle + 360 : angle;
};
const turn: Graph = {
  at: [90, 40, 530, 300],
  x: [0, 3.4],
  y: [0, 290],
  yName: "phase",
  yMarks: [
    [90, "90°"],
    [180, "180°"],
    [270, "270°"],
  ],
};
const right = 1.9 - Math.log10(Math.sqrt(6));
const [turnX, turnY] = placeIn(turn)(right, 180);

const lesson: Lesson = {
  id: "phase-shift-oscillator",
  course: "EEE 2187",
  title: "RC phase shift oscillator",
  topics: ["Oscillators: RC phase shift oscillator"],
  asked:
    "Every final since 2017 asks about an oscillator, and seven of the eight about this one, for 3 to 6 marks. Mostly you define an oscillator, draw this circuit and explain it. In 2021 you had to design one with a FET. No class test had it.",
  recap: "write",
  stages: {
    ring: {
      label:
        "A ring of two blocks. The output of the amplifier A goes through the feedback network beta, and back into the amplifier. There is no input.",
      draw: ring(false),
    },
    start: {
      label:
        "The output of an oscillator after it is switched on. A tiny wave grows with each turn, until it reaches the limits of the op-amp. Then it keeps its height.",
      draw: [
        row(210, 110, "V_o", swell(1.45, 12, 0.03), {
          part: "wave",
          tone: "action",
          count: 400,
        }),
        path("M90 100H640", { part: "limit", dashed: true }),
        path("M90 320H640", { part: "limit", dashed: true }),
        text(96, 70, "+V_{sat}", { part: "limit", at: "start" }),
        text(96, 352, "−V_{sat}", { part: "limit", at: "start" }),
        text(170, 268, "noise", { part: "noise" }),
        text(330, 364, "grows", { part: "grows" }),
        text(560, 364, "stays", { part: "stays" }),
      ],
    },
    circuit: {
      label:
        "The phase shift oscillator. An op-amp with R 1 and R F is an inverting amplifier. Its output goes through three capacitors C, with three resistors R to ground, and back through R 1.",
      draw: circuit,
    },
    phase: {
      label:
        "The phase of the three pairs over the frequency. It falls from 270 degrees to zero, and is 180 degrees at one frequency, f 0.",
      draw: [
        graph({
          ...turn,
          curves: [{ f: phase, part: "phase", tone: "action" }],
        }),
        path(`M90 ${turnY}H${turnX}V340`, { part: "right", dashed: true }),
        dot(turnX, turnY, { part: "right" }),
        text(turnX, 368, "f_0", { part: "right" }),
        text(636, 368, "f", { at: "end" }),
      ],
    },
    waves: {
      label:
        "The output, and below it what comes out of the three pairs. It is upside down, and 29 times smaller.",
      draw: [
        row(110, 76, "V_o", (t) => Math.sin(6 * Math.PI * t), { part: "big" }),
        row(290, 13, "V_f", (t) => -Math.sin(6 * Math.PI * t), {
          part: "small",
          tone: "action",
        }),
        text(370, 350, "V_f = −V_o/29", { part: "small", tone: "action" }),
        [0, 1, 2, 3].map((i) =>
          path(`M${90 + (i * 550) / 3} 40V310`, { part: "same", dashed: true }),
        ),
      ],
    },
    design: {
      steps: [
        "Choose $C$, such as 100 nF",
        "$R = \\frac{1}{2\\pi\\sqrt{6}\\,f_0C}$",
        "$R_1 = 10R$ or more",
        "$R_F$ a little above $29R_1$",
      ],
    },
    ideal: {
      label:
        "The ideal phase shift oscillator. An amplifier with the gain minus A, with an infinite input resistance and no output resistance, and three pairs of C and R from its output to its input.",
      draw: ideal,
    },
    fet: {
      label:
        "A phase shift oscillator with a FET. R D leads from the supply to the drain, which is the output. R S and C S lie at the source. Three pairs of C and R go from the drain to the gate.",
      draw: fet,
    },
    write: {
      steps: [
        "No input. Barkhausen: $A\\beta = 1$",
        "Amplifier 180°, three RC pairs 180°",
        "$f_0 = \\frac{1}{2\\pi\\sqrt{6}\\,RC}$",
        "$\\beta = \\frac{1}{29}$, so $R_F \\ge 29R_1$",
        "FET: $|A| = g_mR_L > 29$",
      ],
    },
  },
  scenes: [
    {
      id: "loop",
      title: "A wave from nothing",
      lines: [
        {
          say: "An oscillator makes a wave out of the direct voltage of its supply. It needs no input signal.",
          cue: "ring:a,out",
        },
        {
          say: "It is an amplifier that feeds itself. The output goes through a network and back to the input.",
          cue: "ring:flow,beta,ring,a",
        },
        {
          say: "After one round, the wave must come back just as it was. So the loop gain is one, and the total shift is zero or a full circle. This is the Barkhausen criterion.",
          text: "After one round, the wave must come back just as it was. So the loop gain is 1, and the total shift is 0° or 360°. This is the Barkhausen criterion.",
          cue: "ring:flow,a,beta,ring",
          formula: "A\\beta = 1",
        },
        {
          say: "Nothing has to start it. Noise holds a little of every frequency, and only the right one grows from round to round.",
          cue: "start:noise,wave",
        },
        {
          say: "For this, the loop gain begins a little above one. At the limits of the op-amp the gain falls, and the wave keeps its height.",
          cue: "start:wave,grows,stays,limit",
          formula: "|A\\beta| \\ge 1",
        },
      ],
      stop: {
        question:
          "The loop gain of an oscillator is only 0.9. What happens after you switch it on?",
        say: "The loop gain of an oscillator is only zero point nine. What happens after you switch it on?",
        choices: [
          "Every wave dies out",
          "A wave with 0.9 of the height",
          "A slower wave",
          "A square wave",
        ],
        answer: 0,
        because:
          "Each round gives back only 0.9 of the wave. After 20 rounds, 12% is left, and soon nothing. The frequency has nothing to do with it.",
      },
    },
    {
      id: "turn",
      title: "Half a circle from three pairs",
      lines: [
        {
          say: "An inverting amplifier turns the wave upside down. That is half a circle. So the network must turn it by the other half.",
          text: "An inverting amplifier turns the wave upside down. That is 180°. So the network must give the other 180°.",
          cue: "circuit:amp,gain",
          formula: "180° + 180° = 360°",
        },
        {
          say: "One capacitor with one resistor always shifts by less than ninety degrees. So we put three equal pairs in a row.",
          text: "One $C$ with one $R$ always shifts by less than 90°. So we put three equal pairs in a row.",
          cue: "circuit:net",
          formula: "",
        },
        {
          say: "Together they give half a circle at one single frequency. Only this frequency can live in the loop.",
          text: "Together they give 180° at one single frequency. Only this frequency can live in the loop.",
          cue: "phase:phase,right",
          formula: "f_0 = \\dfrac{1}{2\\pi\\sqrt{6}\\,RC}",
        },
        {
          say: "There, only one part in twenty-nine of the wave is left. So the amplifier has to make it twenty-nine times bigger.",
          text: "There, only $\\frac{1}{29}$ of the wave is left. So the amplifier has to make it 29 times bigger.",
          cue: "waves:big,small,same",
          formula: "\\beta = \\dfrac{1}{29} \\quad |A| \\ge 29",
        },
      ],
      stop: {
        question: "Why don't two pairs of $C$ and $R$ do?",
        say: "Why don't two pairs of a capacitor and a resistor do?",
        choices: [
          "They reach 180° only where nothing gets through",
          "They only make square waves",
          "Their frequency would be too high for the op-amp",
          "They turn the wave by 360°",
        ],
        answer: 0,
        because:
          "Each pair stays below 90°, so two of them stay below 180°. They come close only at very low frequencies, where the capacitors block everything.",
      },
    },
    {
      id: "circuit",
      title: "The circuit and its values",
      lines: [
        {
          say: "Now read the whole circuit. The output runs through the three pairs, back to the minus input, and is amplified again.",
          cue: "circuit:out,back,net,r1,amp",
          formula: "",
        },
        {
          say: "The two feedback resistors set the gain. Take it a little above twenty-nine, so that the wave can start.",
          text: "$R_F$ and $R_1$ set the gain. Take it a little above 29, so that the wave can start.",
          cue: "circuit:gain",
          formula: "\\dfrac{R_F}{R_1} \\ge 29",
        },
        {
          say: "The first resistor also loads the last pair. Make it at least ten times as big as R, and the formulas stay right.",
          text: "$R_1$ also loads the last pair. Make it at least ten times as big as $R$, and the formulas stay right.",
          cue: "design:3",
        },
        {
          say: "For five hundred hertz and one hundred nanofarads, R is one point three kiloohms. Then R one is thirteen, and R F is about four hundred kiloohms.",
          text: "For 500 Hz and 100 nF, $R$ is 1.3 kΩ. Then $R_1$ is 13 kΩ, and $R_F$ is about 400 kΩ.",
          cue: "design:4",
          formula: "R = \\dfrac{1}{2\\pi\\sqrt{6} \\times 500 \\times 10^{-7}}",
        },
      ],
    },
    {
      id: "fet",
      title: "Ideal, and with a FET",
      lines: [
        {
          say: "In the ideal oscillator, the amplifier takes no current and has no output resistance. So nothing disturbs the network, and both formulas are exact.",
          cue: "ideal:amp,ideal,net,out,back",
          formula:
            "f_0 = \\dfrac{1}{2\\pi\\sqrt{6}\\,RC} \\quad \\beta = \\dfrac{1}{29}",
        },
        {
          say: "A practical one often has a single FET. Its gate takes no current, and from the gate to the drain the wave is turned over.",
          cue: "fet:fet,gate,net,back,out",
          formula: "",
        },
        {
          say: "Its gain comes from the drain resistor, side by side with the resistance of the FET.",
          text: "Its gain comes from $R_D$, side by side with the resistance $r_d$ of the FET.",
          cue: "fet:load,fet",
          formula: "|A| = g_mR_L \\quad R_L = \\dfrac{R_Dr_d}{R_D + r_d}",
        },
        {
          say: "For a design, choose a gain well above twenty-nine, such as forty. It gives the load, and the load gives the drain resistor.",
          text: "For a design, choose a gain well above 29, such as 40. It gives $R_L$, and $R_L$ gives $R_D$.",
          cue: "fet:load",
          formula:
            "R_L = \\dfrac{40}{g_m} \\quad R_D = \\dfrac{R_Lr_d}{r_d - R_L}",
        },
        {
          say: "Take the resistors of the network much bigger than this load. Otherwise they pull the drain down, the gain falls, and the wave dies.",
          text: "Take $R$ much bigger than $R_L$. Otherwise the network pulls the drain down, the gain falls, and the wave dies.",
          cue: "fet:net,load,out",
          formula: "R \\gg R_L",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define the oscillator as a wave without any input signal, and give both conditions of Barkhausen.",
          cue: "write:1",
        },
        {
          say: "Draw the circuit. Say who gives which half of the circle.",
          cue: "write:2",
        },
        {
          say: "Then write the frequency, and why the gain must be twenty-nine.",
          cue: "write:4",
        },
        {
          say: "With a FET, find the capacitor from the frequency, and the drain resistor from the gain.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const r = rand.of([1.2, 2.2, 3.3, 4.7]);
    const c = rand.of([10, 22, 47, 68]);
    const f = 1e6 / (2 * Math.PI * Math.sqrt(6) * r * c);
    const want = rand.of([200, 400, 800, 1500]);
    const with_ = rand.of([22, 47, 82]);
    const r2 = 1e6 / (2 * Math.PI * Math.sqrt(6) * want * with_);
    const r1 = rand.of([10, 15, 22, 27]);
    const part = rand.of([20, 25, 40, 50]);
    const [gain, wave] = rand.of([
      [0.8, "It dies out"],
      [1.2, "It grows, until the op-amp stops it at its limits"],
    ] as [number, string][]);
    const amplifier = Math.round(part * gain);
    const gm = rand.of([4, 5, 6]);
    const rd = rand.of([15, 20, 30]);
    const own = rand.of([30, 60]);
    const load = (rd * own) / (rd + own);
    return [
      number(
        `A phase shift oscillator has three pairs of ${r} kΩ and ${c} nF. What is its frequency, in Hz?`,
        f,
        "Hz",
        `$f_0 = \\frac{1}{2\\pi\\sqrt{6} \\times ${r * 1000} \\times ${c} \\times 10^{-9}}$, and that is ${tidy(f, 3)} Hz.`,
      ),
      number(
        `A phase shift oscillator has to give ${want} Hz. You take $C$ = ${with_} nF. Which $R$ do you need, in kΩ?`,
        r2,
        "kΩ",
        `$R = \\frac{1}{2\\pi\\sqrt{6} \\times ${want} \\times ${with_} \\times 10^{-9}}$ Ω, and that is ${tidy(r2, 3)} kΩ.`,
      ),
      number(
        `The inverting amplifier of a phase shift oscillator has $R_1$ = ${r1} kΩ. How big must $R_F$ be at least, in kΩ?`,
        29 * r1,
        "kΩ",
        `The network leaves $\\frac{1}{29}$ of the wave, so the gain must be 29: $R_F = 29 \\times ${r1} = ${29 * r1}$ kΩ. In a real circuit, take a little more.`,
      ),
      choice(
        rand,
        `The network of an oscillator gives back $\\frac{1}{${part}}$ of the output, with the right phase. The amplifier has a gain of ${amplifier}. What happens to a small wave?`,
        [
          wave,
          ...[
            "It dies out",
            "It grows, until the op-amp stops it at its limits",
            "It keeps its height",
            "Its frequency rises",
          ].filter((one) => one !== wave),
        ],
        `The loop gain is $\\frac{${amplifier}}{${part}} = ${gain}$. ${gain > 1 ? "It is above 1, so the wave grows with each round." : "It is below 1, so the wave gets smaller with each round."}`,
      ),
      number(
        `A FET has $g_m$ = ${gm} mS and $r_d$ = ${own} kΩ. It works with $R_D$ = ${rd} kΩ. How big is the gain $|A|$?`,
        gm * load,
        "",
        `$R_L = \\frac{${rd} \\times ${own}}{${rd} + ${own}} = ${tidy(load)}$ kΩ, and $|A| = ${gm} \\times ${tidy(load)} = ${tidy(gm * load, 3)}$. It is above 29, so the oscillator can start.`,
      ),
      order(
        rand,
        "Put the start of an oscillator in order.",
        [
          "The supply is switched on",
          "Noise appears at the input, with every frequency in it",
          "The network brings back only one frequency in phase",
          "The wave grows with each round",
          "The gain falls near the limits, and the height stays",
        ],
        "The loop gain begins above 1 and settles at exactly 1.",
      ),
      sort(
        rand,
        "You change one part of the oscillator with the op-amp. What does it set?",
        {
          "The frequency": [
            "The three capacitors $C$",
            "The three resistors $R$",
          ],
          "The gain": [
            "The feedback resistor $R_F$",
            "The input resistor $R_1$",
          ],
        },
        "The network sets the frequency. The two resistors at the minus input set the gain.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "What is an oscillator? Draw the circuit of an RC phase shift oscillator and explain how it works.",
      guide: [
        [
          1,
          "It makes a repeating wave from a direct voltage, without an input signal",
        ],
        [
          1,
          "The circuit: an inverting amplifier, and three pairs of $C$ and $R$ from the output back to the input",
        ],
        [
          1,
          "Barkhausen: $A\\beta = 1$. The amplifier gives 180° and the three pairs give 180°, together 360°",
        ],
        [
          1,
          "This happens at $f_0 = \\frac{1}{2\\pi\\sqrt{6}\\,RC}$ only. There $\\beta = \\frac{1}{29}$, so $R_F \\ge 29R_1$",
        ],
        [
          1,
          "Noise starts the wave. It grows while $|A\\beta| > 1$, and settles at the limits of the op-amp",
        ],
      ],
      figure: { label: "The phase shift oscillator.", draw: circuit },
    }),
    (rand) => {
      const [gm, own] = rand.of([
        [4, 60],
        [5, 72],
        [8, 45],
      ]);
      const f = rand.of([400, 750, 1200]);
      const load = 40 / gm;
      const rd = (load * own) / (own - load);
      const c = 1e9 / (2 * Math.PI * Math.sqrt(6) * 2e5 * f);
      return {
        ask: `Design a phase shift oscillator for ${f} Hz with a FET that has $g_m$ = ${gm} mS and $r_d$ = ${own} kΩ. The network uses $R$ = 200 kΩ. Find $C$ and $R_D$ for a gain of 40.`,
        guide: [
          [
            1,
            "The circuit with the FET, $R_D$, $R_S$ with $C_S$, and three pairs of $C$ and $R$",
          ],
          [
            1,
            `$C = \\frac{1}{2\\pi\\sqrt{6}\\,Rf_0} = \\frac{1}{2\\pi\\sqrt{6} \\times 200000 \\times ${f}}$ F = ${tidy(c * 1000, 3)} pF`,
          ],
          [
            1,
            `$R_L = \\frac{|A|}{g_m} = \\frac{40}{${gm}}$ = ${tidy(load)} kΩ`,
          ],
          [
            1,
            `$R_D = \\frac{R_Lr_d}{r_d - R_L} = \\frac{${tidy(load)} \\times ${own}}{${own} - ${tidy(load)}}$ = ${tidy(rd, 3)} kΩ. The gain of 40 is above 29, and $R$ is much bigger than $R_L$, so it starts`,
          ],
        ],
        figure: { label: "The oscillator with a FET.", draw: fet },
      };
    },
  ],
  past: {
    test: [],
    final: [
      "7b66175b-28a9-48ea-80bb-dc40470bcec9",
      "43d70d26-9d7a-4cca-bea2-3cd49d2b0a6b",
      "5f3f5b33-8e83-4768-b2d3-e793ad587579",
      "be29b4a6-09f2-4f2a-bcb9-8032f66bc67b",
      "4197f6f1-77c8-4345-a0a4-7e1175fa8d16",
      "5bfd8474-d4f5-4fac-8f5b-d0ab1ed642bc",
    ],
  },
};
export default lesson;
