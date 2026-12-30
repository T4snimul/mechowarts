import {
  arrow,
  graph,
  line,
  opAmp,
  path,
  placeIn,
  text,
  type Draw,
  type Graph,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { trace } from "../mte-2205/parts";
import { plusSide, slewed, tidy } from "./parts-opamps";

/** The gain of a 741 in decibels, over decades from 1 Hz. */
const open = (d: number) => 106 - 10 * Math.log10(1 + 100 ** d / 25);
const closed = (d: number) => 40 - 10 * Math.log10(1 + 100 ** (d - 4));
const gains: Graph = {
  at: [96, 30, 520, 310],
  x: [0, 6.3],
  y: [0, 120],
  yName: "gain in dB",
  xMarks: [
    [0, "1"],
    [1, "10"],
    [2, "100"],
    [3, "1k"],
    [4, "10k"],
    [5, "100k"],
    [6, "1M"],
  ],
  yMarks: [20, 40, 60, 80, 106],
};
const at = placeIn(gains);
const [corner, level] = at(4, 40);

/** A sine that is too fast for the op-amp, and what comes out. */
const COUNT = 400;
const sine = Array.from({ length: COUNT + 1 }, (_, i) =>
  Math.sin((i / COUNT) * 5 * Math.PI),
);
const late = slewed(sine, (0.4 * 5 * Math.PI) / COUNT);
const wave = (values: number[], look: Parameters<typeof trace>[3]) =>
  trace(
    (i) => [60 + (i / COUNT) * 560, 210 - 140 * values[Math.round(i)]],
    0,
    COUNT,
    look,
    200,
  );

const hum = (y: number, from: number, to: number, high: number, look = {}) =>
  trace((x) => [x, y + high * Math.sin(x / 11)], from, to, look, 120);

const common: Draw = [
  opAmp(430, 200, { part: "amp" }),
  hum(160, 70, 300, 16, { part: "in" }),
  hum(240, 70, 300, 16, { part: "in" }),
  text(34, 160, "V_2", { part: "in", tone: "action" }),
  text(34, 240, "V_1", { part: "in", tone: "action" }),
  text(185, 106, "the same hum", { part: "in" }),
  hum(200, 430, 590, 5, { part: "out" }),
  text(628, 200, "V_o", { part: "out", tone: "action" }),
  arrow(185, 330, 185, 276, { part: "ratio" }),
  text(185, 356, "V_{cm}", { part: "ratio", tone: "action" }),
  arrow(510, 330, 510, 226, { part: "ratio" }),
  text(510, 356, "A_{cm} V_{cm}", { part: "ratio", tone: "action" }),
];

const lesson: Lesson = {
  id: "op-amp-limits",
  course: "EEE 2187",
  title: "Bandwidth, slew rate and noise",
  topics: ["Frequency response and noise"],
  asked:
    "All ten finals from 2015 to 2025 ask for the slew rate or the CMRR, mostly in 2 to 4 marks, and three times with numbers. No paper asked for the bandwidth yet, and the class tests left all of it out.",
  recap: "write",
  stages: {
    gains: {
      label:
        "The gain of a 741 over the frequency, both in powers of ten. It is flat up to five hertz, then it falls by twenty decibels in each decade and reaches one at one megahertz. With feedback the gain of a hundred is flat up to ten kilohertz.",
      draw: [
        graph({
          ...gains,
          curves: [
            { f: open, to: 6, part: "open" },
            { f: closed, to: 6, part: "closed", tone: "action" },
          ],
        }),
        text(676, 372, "Hz", { part: "open", at: "end", small: true }),
        text(330, 110, "alone", { part: "open", at: "start" }),
        text(110, level - 26, "with feedback", {
          part: "closed",
          tone: "action",
          at: "start",
        }),
        path(`M${corner} ${level}V340`, { part: "corner", dashed: true }),
      ],
    },
    step: {
      label:
        "The input jumps up at once. The output climbs in a straight line, and reaches the same height later.",
      draw: [
        arrow(60, 340, 650, 340, { part: "axes" }),
        text(620, 374, "time", { part: "axes" }),
        path("M60 300H180V90H620", { part: "in", dashed: true }),
        text(120, 90, "wanted", { part: "in" }),
        path("M60 300H180L420 90H620", { part: "out", tone: "action" }),
        path("M260 230V160H340", { part: "slope", dashed: true }),
        text(246, 190, "dV", { part: "slope", at: "end" }),
        text(300, 134, "dt", { part: "slope" }),
        text(500, 210, "slew rate", { part: "out", tone: "action" }),
      ],
    },
    sine: {
      label:
        "A fast sine, and the output that can't follow it. The output is a smaller triangle, and it comes late.",
      draw: [
        arrow(60, 210, 650, 210, { part: "axes" }),
        wave(sine, { part: "in", dashed: true }),
        wave(late, { part: "out", tone: "action" }),
        text(172, 40, "wanted", { part: "in" }),
        text(480, 376, "what comes out", { part: "out", tone: "action" }),
        line(60, 70, 60, 210, { part: "peak" }),
        text(46, 140, "V_p", { part: "peak", at: "end" }),
      ],
    },
    common: {
      label:
        "Both inputs of an op-amp carry the same hum. At the output only a very small part of it is left.",
      draw: common,
    },
    amplifier: {
      label: "A non-inverting amplifier with R 1 and R F.",
      draw: plusSide(),
    },
    noise: {
      head: ["Noise", "Where it comes from"],
      rows: [
        ["Thermal", "heat in every resistor"],
        ["Shot", "single charges at a junction"],
        ["Flicker", "slow changes, strong at low $f$"],
        ["Hum", "the mains, on both inputs"],
      ],
    },
    write: {
      steps: [
        "Bandwidth: $BW = \\frac{GBP}{\\text{gain}}$",
        "$SR = \\frac{dV_o}{dt}$ at most, in V/µs",
        "$f_{max} = \\frac{SR}{2\\pi V_p}$, $V_p$ at the output",
        "CMRR $= \\frac{A_d}{A_{cm}}$, in dB $20\\log_{10}$",
        "Common output: $A_{cm}V_{cm}$",
      ],
    },
  },
  scenes: [
    {
      id: "bandwidth",
      title: "Gain costs bandwidth",
      lines: [
        {
          say: "The huge gain of an op-amp is only there for slow signals. In a seven four one it begins to fall at five hertz.",
          text: "The huge gain of an op-amp is only there for slow signals. In a 741 it begins to fall at 5 Hz.",
          cue: "gains:open",
        },
        {
          say: "From there on, ten times the frequency means a tenth of the gain. So gain times frequency stays the same: one megahertz. That is the gain bandwidth product.",
          cue: "gains:open",
          formula: "\\text{GBP} = A \\times f = 1\\ \\text{MHz}",
        },
        {
          say: "Feedback gives gain away, and gets bandwidth for it. With a gain of a hundred, everything up to ten kilohertz is amplified alike.",
          cue: "gains:closed,corner",
          formula: "BW = \\dfrac{\\text{GBP}}{A_F} = \\dfrac{10^6}{100}",
        },
      ],
      stop: {
        question:
          "An op-amp has a gain bandwidth product of 1 MHz. A signal goes up to 25 kHz. Which gain can one stage have at most?",
        say: "An op-amp has a gain bandwidth product of one megahertz. A signal goes up to twenty five kilohertz. Which gain can one stage have at most?",
        choices: ["40", "25", "400", "200 000"],
        answer: 0,
        because:
          "$\\frac{10^6}{25 \\times 10^3} = 40$. For more gain, use two stages in a row.",
      },
    },
    {
      id: "slew",
      title: "The slew rate",
      lines: [
        {
          say: "Let the input jump. The output can't jump with it. It climbs in a straight line.",
          cue: "step:in,out,axes",
        },
        {
          say: "The slew rate is the fastest change that the output can make. We give it in volts per microsecond.",
          cue: "step:out,slope",
          formula: "SR = \\left.\\dfrac{dV_o}{dt}\\right|_{max}",
        },
        {
          say: "A sine is steepest where it crosses zero. The steepness grows with the frequency, and also with the height.",
          cue: "sine:in,peak,axes",
          formula: "\\left.\\dfrac{dV_o}{dt}\\right|_{max} = 2\\pi f V_p",
        },
        {
          say: "Set that equal to the slew rate, and you have the highest frequency that comes out clean.",
          cue: "sine:in,peak",
          formula: "f_{max} = \\dfrac{SR}{2\\pi V_p}",
        },
        {
          say: "Above it, the output only climbs and falls in straight lines. The sine turns into a triangle, and it gets smaller.",
          cue: "sine:in,out",
        },
      ],
      stop: {
        question:
          "$SR$ = 0.5 V/µs. An amplifier with a gain of 20 gets a sine with a peak of 0.1 V. What is $f_{max}$?",
        say: "The slew rate is half a volt per microsecond. An amplifier with a gain of twenty gets a sine with a peak of zero point one volts. What is the highest frequency?",
        choices: ["40 kHz", "796 kHz", "250 kHz", "20 kHz"],
        answer: 0,
        because:
          "The peak at the output is $20 \\times 0.1 = 2$ V. So $f_{max} = \\frac{0.5 \\times 10^6}{2\\pi \\times 2} = 39.8$ kHz. With the peak of the input you would get 796 kHz, and that is wrong.",
      },
    },
    {
      id: "cmrr",
      title: "Deaf to what both inputs share",
      lines: [
        {
          say: "Hum from the mains gets into both input wires alike. We call this the common mode voltage. The signal is only the difference.",
          cue: "common:in,amp",
          formula: "V_d = V_1 - V_2 \\quad V_{cm} = \\dfrac{V_1 + V_2}{2}",
        },
        {
          say: "An ideal op-amp would not hear the hum. A real one lets a little of it through. This is the common mode gain.",
          cue: "common:out,ratio",
          formula: "A_{cm} = \\dfrac{V_{ocm}}{V_{cm}}",
        },
        {
          say: "The common mode rejection ratio compares both gains. The bigger it is, the cleaner the output. Usually we give it in decibels.",
          cue: "common:in,out",
          formula: "\\text{CMRR} = 20\\log_{10}\\dfrac{A_d}{A_{cm}}",
        },
        {
          say: "To go back from decibels, divide by twenty, and take ten to the power of it. That is the plain ratio.",
          cue: "common:ratio",
          formula: "\\dfrac{A_d}{A_{cm}} = 10^{\\,\\text{dB}/20}",
        },
      ],
      stop: {
        question:
          "CMRR is 80 dB, $A_d$ = 2000, and both inputs carry 3 V of hum. How much hum is at the output?",
        say: "The common mode rejection ratio is eighty decibels, the differential gain is two thousand, and both inputs carry three volts of hum. How much hum is at the output?",
        choices: ["0.6 V", "75 V", "6000 V", "0.2 V"],
        answer: 0,
        because:
          "80 dB is a ratio of $10^4$, so $A_{cm} = \\frac{2000}{10^4} = 0.2$. The output is $0.2 \\times 3 = 0.6$ V. Dividing 2000 by 80 is the usual mistake.",
      },
    },
    {
      id: "noise",
      title: "Noise and resolution",
      lines: [
        {
          say: "An op-amp also makes noise of its own. It comes from the heat in resistors, and from the single charges in the transistors.",
          cue: "noise:3",
          formula: "",
        },
        {
          say: "The circuit amplifies it like a signal at the plus input. So keep the resistors small, and let only the band through that you need.",
          cue: "amplifier:gain,r1,rf",
        },
        {
          say: "Resolution is the smallest change of the input that you can still see. Noise and offset decide it.",
          cue: "noise",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define the slew rate with its formula and its unit.",
          cue: "write:2",
        },
        {
          say: "For the highest frequency, find the peak of the output first. Then divide the slew rate by two pi times this peak.",
          cue: "write:3",
        },
        {
          say: "Define the rejection ratio, and say why it matters: it takes away noise that both inputs share.",
          cue: "write:4",
        },
        {
          say: "With numbers, turn decibels into the ratio before you do anything else.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const sr = rand.of([0.5, 0.7, 2]);
    const gain = rand.of([10, 25, 40]);
    const milli = rand.of([50, 80, 120]);
    const peak = (gain * milli) / 1000;
    const f = (sr * 1000) / (2 * Math.PI * peak);
    const af = rand.of([20, 50, 80, 200]);
    const db = rand.of([80, 100, 120]);
    const ad = rand.of([1000, 3000, 5000]);
    const cm = rand.of([1, 2, 5]);
    const plain = 10 ** (db / 20);
    const [d, c, answer] = rand.of([
      [500, 0.05, 80],
      [2000, 0.02, 100],
      [400, 0.4, 60],
      [100, 0.0001, 120],
    ]);
    return [
      number(
        `An amplifier with a gain of ${gain} gets a sine with a peak of ${milli} mV. Its op-amp has $SR$ = ${sr} V/µs. What is the highest frequency without distortion, in kHz?`,
        f,
        "kHz",
        `$V_p = ${gain} \\times ${milli / 1000} = ${tidy(peak)}$ V. Then $f_{max} = \\frac{${sr} \\times 10^6}{2\\pi \\times ${tidy(peak)}}$ Hz, and that is ${tidy(f, 3)} kHz.`,
      ),
      number(
        `A 741 has a gain bandwidth product of 1 MHz. It is built as an amplifier with a gain of ${af}. How big is the bandwidth, in kHz?`,
        1000 / af,
        "kHz",
        `$BW = \\frac{10^6}{${af}} = ${tidy(1e6 / af)}$ Hz, and that is ${1000 / af} kHz.`,
      ),
      number(
        `An op-amp circuit has a CMRR of ${db} dB and a differential gain of ${ad}. A voltage of ${cm} V is common to both inputs. How much of it comes out, in mV?`,
        (ad / plain) * cm * 1000,
        "mV",
        `${db} dB is a ratio of ${plain}. So $A_{cm} = \\frac{${ad}}{${plain}} = ${tidy(ad / plain)}$, and $${tidy(ad / plain)} \\times ${cm} = ${tidy((ad / plain) * cm)}$ V, or ${tidy((ad / plain) * cm * 1000)} mV.`,
      ),
      number(
        `An amplifier has $A_d$ = ${d} and $A_{cm}$ = ${c}. What is its CMRR, in dB?`,
        answer,
        "dB",
        `$20\\log_{10}\\frac{${d}}{${c}} = 20\\log_{10}${Math.round(d / c)} = ${answer}$ dB.`,
        1,
      ),
      choice(
        rand,
        "A 10 kHz sine of 10 V peak comes out of an op-amp as a triangle. What helps?",
        [
          "Make the output smaller, or use an op-amp with a higher slew rate",
          "Raise the gain, so that the sine becomes steeper",
          "Raise the supply voltage of the op-amp",
          "Use an op-amp with a higher CMRR",
        ],
        "The sine needs $2\\pi f V_p$, and that is 0.63 V/µs. A smaller peak needs less. A higher slew rate gives more.",
      ),
      sort(
        rand,
        "Which value tells it?",
        {
          "Slew rate": [
            "How fast the output can climb",
            "Why a big, fast sine becomes a triangle",
          ],
          CMRR: [
            "How well hum on both wires is removed",
            "The ratio of two gains, in dB",
          ],
          "Gain bandwidth product": [
            "Which gain is left at 100 kHz for a small signal",
          ],
        },
        "The slew rate limits big signals, the bandwidth small ones. The CMRR is about what both inputs share.",
      ),
      order(
        rand,
        "You know the CMRR in dB, $A_d$ and the common input voltage. Put the steps to the common output voltage in order.",
        [
          "Divide the dB by 20",
          "Take ten to the power of it",
          "Divide $A_d$ by this ratio",
          "Multiply $A_{cm}$ by $V_{cm}$",
        ],
        "The decibels have to go first. Only then can you use the ratio of the two gains.",
      ),
    ];
  },
  written: [
    (rand) => {
      const db = rand.of([80, 100]);
      const ad = rand.of([4000, 8000]);
      const cm = rand.of([2, 3, 5]);
      const plain = 10 ** (db / 20);
      return {
        ask: `Define the slew rate and the CMRR of an op-amp, and say why the CMRR should be high. A differential amplifier has a CMRR of ${db} dB and a differential gain of ${ad}. Its common mode input voltage is ${cm} V. Find the common mode output voltage.`,
        guide: [
          [
            1,
            "Slew rate: the fastest change of the output voltage, $SR = \\frac{dV_o}{dt}$ at most, in V/µs",
          ],
          [
            1,
            "CMRR: the ratio $\\frac{A_d}{A_{cm}}$, in dB $20\\log_{10}\\frac{A_d}{A_{cm}}$",
          ],
          [
            1,
            "A high CMRR means that noise and hum on both inputs hardly reach the output",
          ],
          [1, `$\\frac{A_d}{A_{cm}} = 10^{${db}/20} = ${plain}$`],
          [1, `$A_{cm} = \\frac{${ad}}{${plain}} = ${tidy(ad / plain)}$`],
          [
            1,
            `$V_{ocm} = ${tidy(ad / plain)} \\times ${cm} = ${tidy((ad / plain) * cm)}$ V`,
          ],
        ],
        figure: { label: "Hum on both inputs of an op-amp.", draw: common },
      };
    },
    (rand) => {
      const r = rand.of([9, 19, 39]);
      const milli = rand.of([40, 50, 100]);
      const peak = ((1 + r) * milli) / 1000;
      const f = 500 / (2 * Math.PI * peak);
      return {
        ask: `A non-inverting amplifier has $R_1$ = 10 kΩ and $R_F$ = ${r * 10} kΩ. Its input is a sine with a peak of ${milli} mV, and its op-amp has a slew rate of 0.5 V/µs. Find the highest frequency that may be used.`,
        guide: [
          [
            1,
            `Gain: $1 + \\frac{${r * 10}}{10} = ${1 + r}$, so $V_p = ${1 + r} \\times ${milli / 1000} = ${tidy(peak)}$ V`,
          ],
          [
            1,
            "$V_o = V_p\\sin 2\\pi ft$ is steepest at zero: $2\\pi fV_p \\le SR$",
          ],
          [
            1,
            `$f_{max} = \\frac{0.5 \\times 10^6}{2\\pi \\times ${tidy(peak)}}$ Hz, and that is ${tidy(f, 3)} kHz`,
          ],
        ],
        figure: { label: "The amplifier.", draw: plusSide() },
      };
    },
  ],
  past: {
    test: [],
    final: [
      "ab8ffc64-a03b-4104-ad25-b34e2c367b9d",
      "0cc3fd84-dff8-4f93-9f5a-895236af09bc",
      "ae515ec6-040d-43b1-a4b5-b7e2023b0cd1",
      "fd4077d8-96f3-4f85-a4ae-4902f7ebc9e7",
      "328984c4-1422-4bd6-acae-21a199580287",
      "89121bf7-46b0-4586-ac69-73b92efaa3f0",
    ],
  },
};
export default lesson;
