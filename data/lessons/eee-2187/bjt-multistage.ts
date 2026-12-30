import {
  capacitor,
  chain,
  dot,
  ground,
  line,
  path,
  resistor,
  text,
  type Draw,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { post, tidy } from "./parts-diodes";
import { bjt, supply, twoPort } from "./parts-transistors";

/** Two common emitter stages. The second one begins at the capacitor. */
const coupled: Draw = [
  supply(300, 0, "V_{CC}"),
  path("M300 6V40M100 40H516"),
  text(16, 172, "V_i", { part: "in", tone: "action", at: "start" }),
  post(22, 206, { part: "in" }),
  capacitor(28, 206, 72, "", { part: "in" }),
  resistor(100, 40, 166, "", { down: true, part: "first" }),
  dot(100, 206, { part: "first" }),
  line(100, 206, 134, 206, { part: "first" }),
  bjt(170, 206, { part: "first" }),
  resistor(206, 40, 110, "R_C", { down: true, part: "first" }),
  dot(206, 150, { part: "first" }),
  line(206, 262, 206, 296, { part: "first" }),
  ground(206, 296, { part: "first" }),
  text(150, 354, "stage 1", { part: "first" }),
  capacitor(206, 150, 124, "", { part: "cc", tone: "action" }),
  text(268, 194, "C", { part: "cc", tone: "action" }),
  path("M330 150V206H370", { part: "cc", tone: "action" }),
  resistor(370, 40, 166, "", { down: true, part: "second" }),
  dot(370, 206, { part: "second" }),
  line(370, 206, 444, 206, { part: "second" }),
  bjt(480, 206, { part: "second" }),
  resistor(516, 40, 110, "R_C", { down: true, part: "second" }),
  dot(516, 150, { part: "second" }),
  line(516, 262, 516, 296, { part: "second" }),
  ground(516, 296, { part: "second" }),
  text(460, 354, "stage 2", { part: "second" }),
  capacitor(516, 150, 114, "", { part: "out" }),
  post(636, 150, { part: "out" }),
  text(640, 112, "V_o", { part: "out", tone: "action" }),
];

const lesson: Lesson = {
  id: "bjt-multistage",
  course: "EEE 2187",
  title: "Amplifier stages and loading",
  topics: ["Multistage Amplifier", "Loading effect in Amplifier"],
  chapter: "Bipolar Junction Transistor (BJT)",
  asked:
    "No paper has asked for stages or loading by name. Two finals, 2016 and 2023, asked what input and output impedance mean, for 3 marks. This lesson answers that too.",
  recap: "write",
  stages: {
    chain: {
      label:
        "A microphone feeds a first stage, the first stage feeds a second stage, and that one feeds a loudspeaker.",
      draw: [
        chain(["mic", ["stage", "A_1"], ["stage", "A_2"], "speaker"], {
          gap: 34,
        }),
      ],
    },
    port: {
      label:
        "One stage between a signal source and a load. The source has a resistance Rs. The input of the stage is a resistance Zi to ground. Its output is a voltage source with the resistance Zo in front of it, and the load RL behind it.",
      draw: twoPort,
    },
    two: {
      label:
        "Two common emitter stages on one supply. A capacitor leads from the collector of the first transistor to the base of the second.",
      draw: coupled,
    },
    types: {
      head: ["Coupling", "Good", "Bad"],
      rows: [
        ["RC", "cheap and small", "weak at low frequencies"],
        ["Transformer", "fits the impedances", "big and expensive"],
        ["Direct", "passes slow signals and DC", "bias drifts with heat"],
      ],
    },
    write: {
      steps: [
        "For each stage: $A_{NL}$, $Z_i$, $Z_o$",
        "Load of a stage = $Z_i$ of the next one",
        "$A = A_{NL}\\dfrac{R_L}{Z_o + R_L}$ for each",
        "Multiply them, and $\\dfrac{Z_i}{R_s + Z_i}$ for the source",
        "Wanted: high $Z_i$, low $Z_o$",
      ],
    },
  },
  scenes: [
    {
      id: "stages",
      title: "One after the other",
      lines: [
        {
          say: "A microphone gives about a millivolt, but a loudspeaker needs volts. One transistor can't do that. So several stages follow each other.",
          cue: "chain",
        },
        {
          say: "Each stage amplifies what the one before gives it. So the gains multiply.",
          cue: "chain:2,3",
          formula: "A_v = A_1 \\times A_2",
        },
        {
          say: "In decibels you only add them, because a decibel is a logarithm. A gain of one hundred is forty decibels.",
          cue: "chain:2,3",
          formula: "40\\text{ dB} + 40\\text{ dB} = 80\\text{ dB}",
        },
        {
          say: "Two stages of minus one hundred should give ten thousand. When you connect them, you get much less. That is the loading effect.",
          cue: "chain:2,3",
          formula: "(-100) \\times (-100) = 10\\,000\\text{ ?}",
        },
      ],
    },
    {
      id: "load",
      title: "The loading effect",
      lines: [
        {
          say: "To see why, look at one stage from the outside. Its input is only a resistance to ground, the input impedance.",
          cue: "port:zi",
          formula: "",
        },
        {
          say: "Its output is a voltage source with a resistance in front of it, the output impedance.",
          cue: "port:inner,zo",
          formula: "A = A_{NL}: \\text{ gain with no load}",
        },
        {
          say: "The signal source has a resistance too. Together with the input it makes a voltage divider, so only a part of the signal arrives.",
          cue: "port:signal,zi,vi",
          formula: "V_i = V_s\\,\\dfrac{Z_i}{R_s + Z_i}",
        },
        {
          say: "The same happens at the output, with the output impedance and the load.",
          cue: "port:inner,zo,load,vo",
          formula: "V_o = A_{NL}V_i\\,\\dfrac{R_L}{Z_o + R_L}",
        },
        {
          say: "So a high input impedance takes hardly any current from the source. A low output impedance keeps the voltage, also with a heavy load.",
          cue: "port:zi,zo",
        },
      ],
      stop: {
        question:
          "A stage has a gain of −80 without a load. Its load is as big as its output impedance. What is the gain now?",
        say: "A stage has a gain of minus eighty without a load. Its load is as big as its output impedance. What is the gain now?",
        choices: ["−80", "−160", "−20", "−40"],
        answer: 3,
        because:
          "$\\dfrac{R_L}{Z_o + R_L} = \\dfrac{1}{2}$. Half of the voltage is lost inside the stage.",
      },
    },
    {
      id: "two",
      title: "Two stages",
      lines: [
        {
          say: "Now connect two equal stages. Each has a gain of minus one hundred without a load, one kilo ohm at its input, and three at its output.",
          cue: "two:first,second",
          formula: "Z_i = 1\\text{ kΩ} \\qquad Z_o = 3\\text{ kΩ}",
        },
        {
          say: "The first stage has to feed the second. So its load is only one kilo ohm, and a quarter of its gain is left.",
          cue: "two:first,cc",
          formula: "A_1 = -100 \\times \\dfrac{1}{3 + 1} = -25",
        },
        {
          say: "The second stage feeds a load of three kilo ohms, and keeps one half.",
          cue: "two:second,out",
          formula: "A_2 = -100 \\times \\dfrac{3}{3 + 3} = -50",
        },
        {
          say: "Together that is one thousand two hundred and fifty. The sign is plus, because the wave was turned over twice.",
          cue: "two:in,out",
          formula: "A_v = (-25) \\times (-50) = 1250",
        },
        {
          say: "An emitter follower between them would save most of it. It has no voltage gain, but a high input impedance and a low output impedance.",
          cue: "two:cc",
          formula: "",
        },
      ],
      stop: {
        question:
          "Which resistance is the load of the first stage, for the signal?",
        choices: [
          "The input impedance of the second stage",
          "The output impedance of the second stage",
          "The load at the end of the second stage",
          "Its own collector resistor",
        ],
        answer: 0,
        because:
          "The first stage only sees what comes right after it. Its own $R_C$ is already in its output impedance.",
      },
    },
    {
      id: "coupling",
      title: "How to connect them",
      lines: [
        {
          say: "The capacitor lets the signal through, but no direct current. So each stage keeps its own bias. This is R C coupling, the most common one.",
          cue: "two:cc",
        },
        {
          say: "There are two other ways: a transformer, or a plain wire.",
          cue: "types",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Write down the gain without a load, and both impedances of each stage.",
          cue: "write:1",
        },
        {
          say: "Say what the load of each stage is, and find its gain with that load.",
          cue: "write:3",
        },
        {
          say: "Multiply all gains, and don't forget the divider at the signal source.",
          cue: "write:4",
        },
        {
          say: "If only the meaning is asked, draw one stage with its two impedances, and explain the two dividers.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const milli = rand.of([10, 20, 50]);
    const rs = rand.of([0.5, 1, 2]);
    const zi = rand.of([1.5, 2, 3]);
    const no = rand.of([60, 80, 120]);
    const zo = rand.of([2, 3, 4]);
    const load = rand.of([1, 6, 12]);
    const zIn = rand.of([1, 1.5]);
    const end = rand.of([3, 9]);
    const first = (100 * zIn) / (3 + zIn);
    const second = (100 * end) / (3 + end);
    const [low, high] = [rand.of([10, 20, 50]), rand.of([100, 200])];
    return [
      number(
        `A signal source has ${milli} mV without a load, and a resistance of ${rs} kΩ. It feeds an amplifier with $Z_i$ = ${zi} kΩ. How big is $V_i$, in mV?`,
        (milli * zi) / (rs + zi),
        "mV",
        `$V_i = ${milli} \\times \\dfrac{${zi}}{${rs} + ${zi}} = ${tidy((milli * zi) / (rs + zi))}$ mV. The rest is lost in the source.`,
      ),
      number(
        `A stage has a gain of ${no} without a load, and $Z_o$ = ${zo} kΩ. How big is its gain with a load of ${load} kΩ?`,
        (no * load) / (zo + load),
        "",
        `$${no} \\times \\dfrac{${load}}{${zo} + ${load}} = ${tidy((no * load) / (zo + load), 1)}$.`,
      ),
      number(
        `Two equal stages have $A_{NL}$ = −100, $Z_i$ = ${zIn} kΩ and $Z_o$ = 3 kΩ. The load behind the second one is ${end} kΩ. How big is the whole gain from the input of the first stage?`,
        first * second,
        "",
        `$A_1 = -100 \\times \\dfrac{${zIn}}{3 + ${zIn}} = -${tidy(first, 1)}$ and $A_2 = -100 \\times \\dfrac{${end}}{3 + ${end}} = -${tidy(second, 1)}$. Their product is ${tidy(first * second, 0)}, and it is positive.`,
      ),
      number(
        `Two stages, with their loads connected, have gains of ${low} and ${high}. How big is the whole gain, in dB?`,
        20 * Math.log10(low * high),
        "dB",
        `$20\\log ${low} + 20\\log ${high} = ${tidy(20 * Math.log10(low), 1)} + ${tidy(20 * Math.log10(high), 1)} = ${tidy(20 * Math.log10(low * high), 1)}$ dB.`,
        1,
      ),
      choice(
        rand,
        "Which voltage amplifier suffers least from loading?",
        [
          "High $Z_i$ and low $Z_o$",
          "Low $Z_i$ and high $Z_o$",
          "High $Z_i$ and high $Z_o$",
          "Low $Z_i$ and low $Z_o$",
        ],
        "In both dividers, the resistance that takes the signal has to be much bigger than the one in front of it.",
      ),
      sort(
        rand,
        "RC, transformer or direct coupling?",
        {
          RC: ["A capacitor lies between the stages"],
          Transformer: [
            "Fits a low load to a high output impedance",
            "The biggest and most expensive one",
          ],
          Direct: [
            "Also amplifies DC",
            "The bias of one stage changes that of the next",
          ],
        },
        "Only a plain wire passes DC. That is good for slow signals, and bad for a steady bias.",
      ),
      order(
        rand,
        "How do you find the gain of two stages with a load?",
        [
          "Find $Z_i$ of the second stage",
          "Take it as the load of the first stage, and find that gain",
          "Find the gain of the second stage with the real load",
          "Multiply both gains",
        ],
        "Without the first step, the gain of the first stage comes out far too high.",
      ),
    ];
  },
  written: [
    (rand) => {
      const rs = rand.of([0.5, 1, 1.5]);
      const zi = rand.of([1.5, 2]);
      const zo = rand.of([2, 3]);
      const [one, two] = rand.of([
        [60, 90],
        [80, 100],
      ]);
      const load = rand.of([4.7, 6.8]);
      const part = zi / (rs + zi);
      const first = (one * zi) / (zo + zi);
      const second = (two * load) / (zo + load);
      return {
        ask: `Two stages have gains of −${one} and −${two} without a load. For both, $Z_i$ = ${zi} kΩ and $Z_o$ = ${zo} kΩ. The signal source has a resistance of ${rs} kΩ, and the load is ${load} kΩ. Find the whole gain $V_o/V_s$, and compare it with the gain without any loading.`,
        guide: [
          [
            1,
            `At the source: $\\dfrac{${zi}}{${rs} + ${zi}} = ${tidy(part, 3)}$`,
          ],
          [
            1,
            `First stage, loaded by $Z_i$ of the second: $-${one} \\times \\dfrac{${zi}}{${zo} + ${zi}} = -${tidy(first, 1)}$`,
          ],
          [
            1,
            `Second stage: $-${two} \\times \\dfrac{${load}}{${zo} + ${load}} = -${tidy(second, 1)}$`,
          ],
          [
            1,
            `Together: $${tidy(part, 3)} \\times ${tidy(first, 1)} \\times ${tidy(second, 1)} = ${tidy(part * first * second, 0)}$`,
          ],
          [
            1,
            `Without loading it would be $${one} \\times ${two} = ${one * two}$. So only ${tidy((100 * part * first * second) / (one * two), 0)}% is left`,
          ],
        ],
      };
    },
    () => ({
      ask: "What do the input impedance and the output impedance of an amplifier mean in practice?",
      guide: [
        [
          1,
          "$Z_i$ is the resistance that the signal source has to feed. With the source it is a divider: $V_i = V_s\\dfrac{Z_i}{R_s + Z_i}$. So it should be high",
        ],
        [
          1,
          "$Z_o$ is the resistance behind the output. With the load it is a divider: $V_o = A_{NL}V_i\\dfrac{R_L}{Z_o + R_L}$. So it should be low",
        ],
        [
          1,
          "A drawing of the stage with both. Between two stages, $Z_i$ of the second is the load of the first",
        ],
      ],
      figure: {
        label:
          "One stage between a signal source and a load, with its input impedance and its output impedance.",
        draw: twoPort,
      },
    }),
  ],
  past: {
    test: [],
    final: ["c571b5f6-489b-4f1c-aa54-6926139f11aa"],
  },
};
export default lesson;
