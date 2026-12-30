import {
  arrow,
  capacitor,
  dot,
  ground,
  line,
  opAmp,
  path,
  resistor,
  text,
  type Draw,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import timer from "../mte-2205/timer-555";
import { flips, noise, row, square, tidy } from "./parts-opamps";

/** An op-amp with R_2 and R_1 from its output to its plus input. */
const trigger = (generator: boolean): Draw => [
  opAmp(470, 170, { part: "amp" }),
  line(470, 170, 604, 170, { part: "amp out" }),
  dot(530, 170, { part: "out" }),
  text(636, 170, "V_o", { part: "out", tone: "action" }),
  path("M340 210H300V320M530 170V320", { part: "plus" }),
  dot(300, 320, { part: "plus" }),
  resistor(300, 320, 230, "R_2", { part: "plus" }),
  resistor(100, 320, 200, "R_1", { part: "plus" }),
  ground(100, 320, { part: "plus" }),
  generator
    ? [
        line(130, 130, 340, 130, { part: "cap" }),
        capacitor(130, 130, 100, "C", { down: true, other: true, part: "cap" }),
        ground(130, 230, { part: "cap" }),
        text(156, 100, "V_C", { part: "cap", tone: "action" }),
        dot(300, 130, { part: "rf" }),
        path("M300 130V40M530 40V170", { part: "rf" }),
        resistor(300, 40, 230, "R_F", { part: "rf" }),
      ]
    : [
        line(110, 130, 340, 130, { part: "in" }),
        text(72, 130, "V_{in}", { part: "in", tone: "action" }),
      ],
];

const COUNT = 550;
const times = Array.from({ length: COUNT + 1 }, (_, i) => i / COUNT);
/** A slow signal with fast noise on it, between -1 and 1. */
const noisy = times.map(
  (t) => 0.72 * Math.sin(2 * Math.PI * (t - 0.15)) + 0.28 * noise(t),
);
const show = (values: number[]) => (t: number) => values[Math.round(t * COUNT)];

/** A sine, the reference as a part of its peak, and the output below. */
const compared = (ref: number): Draw => {
  const wave = (t: number) => Math.sin(4 * Math.PI * Math.min(t, 0.999));
  const first = Math.asin(ref) / (4 * Math.PI);
  return [
    row(100, 80, "V_{in}", wave, { part: "in" }),
    ref
      ? [
          path(`M90 ${100 - 80 * ref}H640`, { part: "ref", dashed: true }),
          text(664, 32, "V_{ref}", { part: "ref", at: "end" }),
        ]
      : [],
    row(300, 60, "V_o", (t) => (wave(t) >= ref ? 1 : -1), {
      part: "out",
      tone: "action",
      count: COUNT,
    }),
    [first, 0.25 - first].map((t) =>
      path(`M${90 + t * 550} ${100 - 80 * ref}V300`, {
        part: "ref",
        dashed: true,
        tone: "soft",
      }),
    ),
    text(298, 222, "+V_{sat}", { part: "out" }),
    text(664, 386, "−V_{sat}", { part: "out", at: "end" }),
  ];
};

/** The capacitor of the generator: it goes from -SWING to SWING and back. */
const SWING = 0.5;
const half = Math.log((1 + SWING) / (1 - SWING));
const TURNS = 2.5;
const charge = (t: number) => {
  const now = (t * TURNS * 2) % 2;
  const up = now < 1 ? 1 : -1;
  return up * (1 - (1 + SWING) * Math.exp(-(now % 1) * half));
};

const lesson: Lesson = {
  id: "op-amp-comparator",
  course: "EEE 2187",
  title: "Comparators and Schmitt triggers",
  topics: ["Applications of op-amp"],
  asked:
    "Four finals ask it: the square wave generator in 2016, the Schmitt trigger in 2019, the zero crossing detector in 2021, and comparator against Schmitt trigger for 6 marks in 2025. The 555 timer was in every final from 2016 to 2020, and not since.",
  recap: "write",
  stages: {
    comparator: {
      label:
        "An op-amp without feedback. The reference voltage is on the minus input, and the signal on the plus input.",
      draw: [
        opAmp(430, 200, { part: "amp" }),
        line(150, 160, 300, 160, { part: "ref" }),
        line(150, 240, 300, 240, { part: "in" }),
        text(106, 160, "V_{ref}", { part: "ref" }),
        text(108, 240, "V_{in}", { part: "in", tone: "action" }),
        line(430, 200, 560, 200, { part: "out" }),
        text(596, 200, "V_o", { part: "out", tone: "action" }),
        text(430, 350, "no feedback", { part: "amp" }),
      ],
    },
    cross: {
      label:
        "A sine and a reference line. While the sine is above the line, the output is at plus V sat. Otherwise it is at minus V sat.",
      draw: compared(0.5),
    },
    zero: {
      label:
        "A sine, and the output of a zero crossing detector. The output is high during each positive half, and low during each negative half.",
      draw: compared(0),
    },
    noise: {
      label:
        "The signal has noise on it. Near the reference it crosses the line many times, and the output of the comparator jumps up and down.",
      draw: [
        row(110, 95, "V_{in}", show(noisy), { part: "in", count: COUNT }),
        row(300, 60, "V_o", (t) => (show(noisy)(t) > 0 ? 1 : -1), {
          part: "out",
          tone: "action",
          count: COUNT,
        }),
        text(330, 386, "flickers", { part: "out", tone: "action" }),
      ],
    },
    trigger: {
      label:
        "A Schmitt trigger. The signal is on the minus input. R 2 leads from the output back to the plus input, and R 1 from there to ground.",
      draw: trigger(false),
    },
    clean: {
      label:
        "The same noisy signal with two thresholds. The output goes low once, when the signal passes the upper one, and high once, when it passes the lower one.",
      draw: [
        row(110, 95, "V_{in}", show(noisy), { part: "in", count: COUNT }),
        path("M90 67H640", { part: "upper", dashed: true }),
        path("M90 153H640", { part: "lower", dashed: true }),
        text(664, 40, "V_{UT}", { part: "upper", at: "end" }),
        text(250, 180, "V_{LT}", { part: "lower" }),
        row(300, 60, "V_o", show(flips(noisy, -0.45, 0.45)), {
          part: "out",
          tone: "action",
          count: COUNT,
        }),
      ],
    },
    loop: {
      label:
        "The output over the input. Going right it falls at the upper threshold. Going left it climbs at the lower threshold. The distance between them is the hysteresis.",
      draw: [
        arrow(60, 210, 640, 210, { part: "axes" }),
        arrow(340, 400, 340, 10, { part: "axes" }),
        text(636, 242, "V_{in}", { part: "axes" }),
        text(358, 14, "V_o", { part: "axes", at: "start" }),
        path("M100 90H460V330H590", { part: "right", tone: "action" }),
        arrow(250, 90, 300, 90, { part: "right", tone: "action" }),
        arrow(460, 240, 460, 290, { part: "right", tone: "action" }),
        path("M590 330H220V90", { part: "left", tone: "action" }),
        arrow(420, 330, 400, 330, { part: "left", tone: "action" }),
        arrow(220, 180, 220, 130, { part: "left", tone: "action" }),
        text(478, 184, "V_{UT}", { part: "right", at: "start" }),
        text(202, 242, "V_{LT}", { part: "left", at: "end" }),
        arrow(280, 372, 222, 372, { part: "gap" }),
        arrow(400, 372, 458, 372, { part: "gap" }),
        text(310, 372, "V_H", { part: "gap" }),
      ],
    },
    versus: {
      head: ["", "Comparator", "Schmitt trigger"],
      rows: [
        ["Feedback", "none", "positive"],
        ["Thresholds", "one, $V_{ref}$", "two, $V_{UT}$ and $V_{LT}$"],
        ["Hysteresis", "none", "$V_{UT} - V_{LT}$"],
        ["Noise", "flickers", "ignores it"],
      ],
    },
    generator: {
      label:
        "The square wave generator: a Schmitt trigger whose input is the voltage of a capacitor. The capacitor is charged from the output through R F.",
      draw: trigger(true),
    },
    swing: {
      label:
        "The capacitor voltage climbs and falls in curves between the two thresholds. Each time it reaches one, the output jumps to the other side.",
      draw: [
        row(110, 120, "V_C", charge, { part: "cap" }),
        path("M90 50H640M90 170H640", { part: "limits", dashed: true }),
        text(664, 22, "V_{UT}", { part: "limits", at: "end" }),
        text(664, 198, "V_{LT}", { part: "limits", at: "end" }),
        row(310, 60, "V_o", square(TURNS), {
          part: "out",
          tone: "action",
          count: COUNT,
        }),
        arrow(170, 396, 92, 396, { part: "time" }),
        arrow(230, 396, 308, 396, { part: "time" }),
        text(200, 396, "T", { part: "time" }),
      ],
    },
    block: timer.stages!.block,
    astable: timer.stages!.astable,
    mono: timer.stages!.mono,
    write: {
      steps: [
        "Comparator: $V_{in} > V_{ref}$ gives $+V_{sat}$",
        "Schmitt: $V_{UT}, V_{LT} = \\pm\\frac{R_1}{R_1 + R_2}V_{sat}$",
        "$V_H = V_{UT} - V_{LT}$, bigger than the noise",
        "Generator: $T = 2R_FC\\ln\\left(1 + \\frac{2R_1}{R_2}\\right)$",
        "555: $f = \\frac{1.44}{(R_A + 2R_B)C}$",
      ],
    },
  },
  scenes: [
    {
      id: "comparator",
      title: "Which voltage is higher?",
      lines: [
        {
          say: "An op-amp without feedback can compare two voltages. Its gain is so big that the output always stands at one of its limits.",
          cue: "comparator",
        },
        {
          say: "When the signal is above the reference, the output is at plus V sat. When it is below, the output is at minus V sat.",
          text: "When the signal is above the reference, the output is at $+V_{sat}$. When it is below, the output is at $-V_{sat}$.",
          cue: "cross:in,ref,out",
          formula: "V_{in} > V_{ref} \\;\\Rightarrow\\; V_o = +V_{sat}",
        },
        {
          say: "Put the reference on ground, and you have a zero crossing detector. The output flips each time the sine goes through zero.",
          cue: "comparator:ref,amp,out",
          formula: "V_{ref} = 0",
        },
        {
          say: "So a sine becomes a square wave. That is why it is also called a squaring circuit.",
          cue: "zero:in,ref,out",
        },
        {
          say: "But a real signal carries noise. Near the reference it crosses the line many times, and the output flickers.",
          cue: "noise:in,out",
          formula: "",
        },
      ],
      stop: {
        question:
          "$V_{in}$ is a sine with a peak of 5 V, and $V_{ref}$ = 3 V is on the minus input. For how long is the output high?",
        say: "The input is a sine with a peak of five volts, and a reference of three volts is on the minus input. For how long is the output high?",
        choices: [
          "Less than half of the time",
          "Exactly half of the time",
          "More than half of the time",
          "Never, 3 V is too high",
        ],
        answer: 0,
        because:
          "The output is high only while the sine is above 3 V. That is about 30% of each period. Exactly half needs a reference of 0 V.",
      },
    },
    {
      id: "schmitt",
      title: "Two thresholds against noise",
      lines: [
        {
          say: "The Schmitt trigger solves this. Two resistors send a part of the output back to the plus input. This is positive feedback.",
          cue: "trigger:plus,out,amp",
          formula: "V_+ = \\dfrac{R_1}{R_1 + R_2}V_o",
        },
        {
          say: "Now the reference depends on the output itself. While the output is high, the input has to climb over the upper threshold.",
          cue: "clean:in,upper,out",
          formula: "V_{UT} = \\dfrac{R_1}{R_1 + R_2}(+V_{sat})",
        },
        {
          say: "Then the output flips, and the reference jumps down. Only when the input falls below the lower threshold does it flip back.",
          cue: "clean:in,lower,out",
          formula: "V_{LT} = \\dfrac{R_1}{R_1 + R_2}(-V_{sat})",
        },
        {
          say: "The distance between both thresholds is the hysteresis. Noise that is smaller than this can't flip the output.",
          cue: "loop",
          formula: "V_H = \\dfrac{2R_1}{R_1 + R_2}V_{sat}",
        },
        {
          say: "This table is the answer when the paper asks for the difference. Add both circuits, and both waves.",
          cue: "versus",
          formula: "",
        },
      ],
      stop: {
        question:
          "$R_1$ = 1 kΩ, $R_2$ = 9 kΩ and $V_{sat}$ = 14 V. How big is the hysteresis?",
        say: "R one is one kilo ohm, R two is nine kilo ohms, and V sat is fourteen volts. How big is the hysteresis?",
        choices: ["2.8 V", "1.4 V", "3.1 V", "28 V"],
        answer: 0,
        because:
          "$V_{UT} = \\frac{1}{10} \\times 14 = 1.4$ V and $V_{LT} = -1.4$ V. The distance between them is 2.8 V.",
      },
    },
    {
      id: "generator",
      title: "A square wave out of nothing",
      lines: [
        {
          say: "Now let the trigger feed itself. A capacitor on the minus input is charged from the output, through R F.",
          text: "Now let the trigger feed itself. A capacitor on the minus input is charged from the output, through $R_F$.",
          cue: "generator:cap,rf,out",
        },
        {
          say: "With a high output its voltage climbs. At the upper threshold the output flips, and the capacitor is charged the other way.",
          cue: "swing:cap,limits",
        },
        {
          say: "At the lower threshold it flips again, and so on, for ever. No input signal is needed. This is a square wave generator, or astable multivibrator.",
          cue: "swing:cap,limits,out",
        },
        {
          say: "The period grows with R F and C. The resistors R one and R two set how far the capacitor has to go.",
          text: "The period grows with $R_F$ and $C$. The resistors $R_1$ and $R_2$ set how far the capacitor has to go.",
          cue: "swing:time,cap",
          formula: "T = 2R_FC\\ln\\left(1 + \\dfrac{2R_1}{R_2}\\right)",
        },
      ],
    },
    {
      id: "timer",
      title: "Two comparators in one chip",
      lines: [
        {
          say: "The timer five five five works in the same way. Three equal resistors set two marks, at one third and at two thirds of the supply.",
          text: "The timer 555 works in the same way. Three equal resistors set two marks, at one third and at two thirds of the supply.",
          cue: "block:divider",
        },
        {
          say: "Two comparators watch them, and a flip-flop remembers. Below the lower mark the output goes high. Above the upper mark it goes low, and pin seven empties the capacitor.",
          cue: "block:upper,lower,ff,out,discharge",
        },
        {
          say: "As an astable, it charges the capacitor through R A and R B, and empties it through R B. So it makes a square wave.",
          text: "As an astable, it charges the capacitor through $R_A$ and $R_B$, and empties it through $R_B$. So it makes a square wave.",
          cue: "astable:up,down,C,out",
          formula: "f = \\dfrac{1.44}{(R_A + 2R_B)C}",
        },
        {
          say: "As a monostable, a trigger gives one single pulse of a fixed length.",
          cue: "mono:trigger,R,C,out",
          formula: "T = 1.1RC",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw the circuit, and put the input wave right above the output wave.",
          cue: "write:1",
        },
        {
          say: "For the Schmitt trigger, name the positive feedback, and work out both thresholds.",
          cue: "write:2",
        },
        {
          say: "Say why the hysteresis helps: it has to be bigger than the noise.",
          cue: "write:3",
        },
        {
          say: "For a generator, tell the story of the capacitor from one threshold to the other. Then give the period.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [r1, r2] = rand.of([
      [1, 6],
      [2, 12],
      [1, 13],
      [10, 60],
      [4, 24],
    ]);
    const sat = rand.of([14, 7]);
    const up = (sat * r1) / (r1 + r2);
    const wanted = rand.of([0.5, 1, 1.4, 2]);
    const rf = rand.of([10, 20, 47]);
    const c = rand.of([10, 50, 100]);
    const period = 2 * rf * c * 1e-3 * Math.log(3);
    const [ra, rb] = rand.of([
      [1, 10],
      [2, 15],
      [5, 20],
      [10, 47],
    ]);
    const f = 1.44e6 / ((ra + 2 * rb) * 10);
    const vref = rand.of([2, -2]);
    return [
      number(
        `A Schmitt trigger gets its signal on the minus input. $R_1$ = ${r1} kΩ goes from the plus input to ground, and $R_2$ = ${r2} kΩ to the output. $V_{sat}$ = ±${sat} V. How big is its hysteresis, in V?`,
        2 * up,
        "V",
        `$V_{UT} = \\frac{${r1}}{${r1 + r2}} \\times ${sat} = ${tidy(up)}$ V, and $V_{LT}$ is the same with a minus. So $V_H = ${tidy(2 * up)}$ V.`,
      ),
      number(
        `The thresholds of a Schmitt trigger have to be ±${wanted} V, with $V_{sat}$ = ±14 V and $R_1$ = 10 kΩ from the plus input to ground. Which $R_2$ do you take, in kΩ?`,
        (10 * (14 - wanted)) / wanted,
        "kΩ",
        `$\\frac{10}{10 + R_2} \\times 14 = ${wanted}$, so $10 + R_2 = ${tidy(140 / wanted)}$ and $R_2 = ${tidy((10 * (14 - wanted)) / wanted)}$ kΩ.`,
      ),
      choice(
        rand,
        `A sine with a peak of 6 V is on the plus input of a comparator, and ${vref > 0 ? "+2" : "−2"} V on its minus input. How does the output look?`,
        vref > 0
          ? [
              "A square wave that is high for less than half of the time",
              "A square wave that is high for more than half of the time",
              "A square wave that is high for half of the time",
              "A sine with its top cut off at 2 V",
            ]
          : [
              "A square wave that is high for more than half of the time",
              "A square wave that is high for less than half of the time",
              "A square wave that is high for half of the time",
              "A sine with its bottom cut off at −2 V",
            ],
        `The output is high while the sine is above ${vref > 0 ? "+2" : "−2"} V. The sine spends ${vref > 0 ? "less" : "more"} than half of its time there. A comparator never gives a sine.`,
      ),
      number(
        `An op-amp square wave generator has $R_F$ = ${rf} kΩ, $C$ = ${c} nF and $R_1 = R_2$. How long is its period, in ms?`,
        period,
        "ms",
        `$T = 2R_FC\\ln\\left(1 + \\frac{2R_1}{R_2}\\right) = 2 \\times ${tidy((rf * c) / 1000)}$ ms $\\times \\ln 3 = ${tidy(period, 3)}$ ms.`,
      ),
      number(
        `A 555 timer runs as an astable with $R_A$ = ${ra} kΩ, $R_B$ = ${rb} kΩ and $C$ = 10 nF. What is its frequency, in Hz?`,
        f,
        "Hz",
        `$f = \\frac{1.44}{(${ra} + 2 \\times ${rb}) \\times 10^3 \\times 10^{-8}} = ${tidy(f)}$ Hz.`,
      ),
      sort(
        rand,
        "Comparator or Schmitt trigger?",
        {
          Comparator: [
            "It has no feedback",
            "It switches both ways at the same voltage",
            "Noise makes its output flicker",
          ],
          "Schmitt trigger": [
            "It uses positive feedback",
            "It switches at two different voltages",
          ],
        },
        "The positive feedback moves the reference after each flip. That makes two thresholds, and so noise between them does nothing.",
      ),
      order(
        rand,
        "The output of the square wave generator is high. Put what happens next in order.",
        [
          "The capacitor charges through $R_F$",
          "Its voltage reaches $V_{UT}$",
          "The output jumps to $-V_{sat}$",
          "The capacitor is charged the other way",
          "Its voltage reaches $V_{LT}$, and the output jumps up",
        ],
        "The output and the capacitor push each other. That is why no input signal is needed.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [r1, r2] = rand.of([
        [2, 18],
        [1, 6],
        [5, 30],
      ]);
      const up = (14 * r1) / (r1 + r2);
      return {
        ask: `Compare a comparator with a Schmitt trigger. Draw both circuits, and the output of each for a noisy sine. Find the thresholds and the hysteresis of a Schmitt trigger with $R_1$ = ${r1} kΩ, $R_2$ = ${r2} kΩ and $V_{sat}$ = ±14 V.`,
        guide: [
          [
            1,
            "Comparator: an op-amp without feedback, one reference voltage. The circuit",
          ],
          [
            1,
            "Schmitt trigger: positive feedback with $R_1$ and $R_2$. The circuit",
          ],
          [
            1,
            "Waves: the comparator flickers near its reference. The Schmitt trigger flips once at $V_{UT}$ and once at $V_{LT}$",
          ],
          [
            1,
            `$V_{UT} = \\frac{${r1}}{${r1} + ${r2}} \\times 14 = ${tidy(up)}$ V`,
          ],
          [1, `$V_{LT} = -${tidy(up)}$ V, so $V_H = ${tidy(2 * up)}$ V`],
          [1, "Noise smaller than $V_H$ can't flip the output"],
        ],
        figure: { label: "The Schmitt trigger.", draw: trigger(false) },
      };
    },
    () => ({
      ask: "Show that an op-amp can be used as a square wave generator. Draw the circuit and the waves, and give the period.",
      guide: [
        [
          1,
          "The circuit: $R_1$ and $R_2$ to the plus input, $R_F$ and $C$ at the minus input",
        ],
        [
          1,
          "With $V_o = +V_{sat}$ the capacitor charges until it reaches $V_{UT} = \\frac{R_1}{R_1 + R_2}V_{sat}$. Then $V_o$ jumps to $-V_{sat}$",
        ],
        [
          1,
          "The capacitor is charged the other way until $V_{LT}$, and $V_o$ jumps back. Both waves are drawn",
        ],
        [
          1,
          "$T = 2R_FC\\ln\\left(1 + \\frac{2R_1}{R_2}\\right)$, and $f = \\frac{1}{T}$",
        ],
      ],
      figure: { label: "The square wave generator.", draw: trigger(true) },
    }),
  ],
  past: {
    test: [],
    final: [
      "13a1d399-1fe5-4be5-9199-64ea2fed46a1",
      "179ab8a4-5525-4dde-9d74-a5b32e7c253a",
      "66286594-ca23-4903-b901-dc865a2a2f7e",
      "c024b660-5335-4d14-8a34-1055666c89e9",
      "4df1e2f5-e9ce-4f9c-8009-2944e87f897d",
      "51c6e4b5-0650-4b13-91c0-87f7b3912ee6",
    ],
  },
};
export default lesson;
