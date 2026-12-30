import {
  arrow,
  box,
  circle,
  dot,
  graph,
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
import { plusSide, tidy } from "./parts-opamps";

/** What stands inside an ideal op-amp, for calculations. */
const model: Draw = [
  dot(60, 110, { part: "inputs" }),
  dot(60, 310, { part: "inputs" }),
  text(30, 110, "−", { part: "inputs" }),
  text(30, 310, "+", { part: "inputs" }),
  text(62, 210, "V_d", { part: "inputs" }),
  path("M60 110H190V120M60 310H190V300", { part: "inputs ri" }),
  resistor(190, 120, 180, "R_i", { down: true, part: "ri" }),
  path("M380 160V130H410M380 220V300", { part: "source" }),
  circle(380, 190, 34, "AV_d", { part: "source", tone: "action" }),
  text(446, 172, "+", { part: "source" }),
  ground(380, 300, { part: "source" }),
  resistor(400, 130, 170, "R_o", { part: "ro" }),
  dot(570, 130, { part: "out" }),
  text(610, 130, "V_o", { part: "out", tone: "action" }),
];

const lesson: Lesson = {
  id: "op-amp-inside",
  course: "EEE 2187",
  title: "Inside an op-amp",
  topics: [
    "Operational Amplifiers (Op-Amp)",
    "Internal design",
    "Offset null adjustment",
  ],
  asked:
    "The class tests of 2025 and 2026 ask the block diagram, for 6 and 10 marks. Finals of 2015, 2017, 2020, 2021 and 2025 ask what an op-amp is, its ideal values or its offsets, for 3 to 5 marks a part.",
  recap: "write",
  stages: {
    symbol: {
      label:
        "The symbol of an op-amp: a triangle with a minus input, a plus input and one output. The supplies plus V C C and minus V E E come from above and below.",
      draw: [
        opAmp(430, 200, { part: "amp" }),
        line(170, 160, 300, 160, { part: "minus" }),
        line(170, 240, 300, 240, { part: "plus" }),
        text(140, 160, "V_-", { part: "minus" }),
        text(140, 240, "V_+", { part: "plus" }),
        line(430, 200, 560, 200, { part: "out" }),
        text(596, 200, "V_o", { part: "out", tone: "action" }),
        path("M365 157V70", { part: "supply" }),
        path("M365 243V330", { part: "supply" }),
        text(365, 44, "+V_{CC}", { part: "supply" }),
        text(365, 358, "−V_{EE}", { part: "supply" }),
      ],
    },
    limit: {
      label:
        "The output over the difference of the inputs. It is a very steep line. At plus and minus seventy microvolts it reaches fourteen volts and stays there.",
      draw: [
        graph({
          at: [70, 50, 530, 320],
          x: [-300, 300],
          y: [-18, 18],
          curves: [
            {
              f: (v) => Math.max(-14, Math.min(14, v * 0.2)),
              part: "line",
              tone: "action",
            },
          ],
        }),
        text(352, 36, "V_o", { part: "line", at: "start" }),
        text(624, 210, "V_d", { part: "line", at: "start" }),
        path("M335 86H397", { part: "limit", dashed: true }),
        text(318, 86, "+14 V", { part: "limit", at: "end" }),
        text(352, 334, "−14 V", { part: "limit", at: "start" }),
        path("M397 86V210", { part: "tiny", dashed: true }),
        text(400, 242, "70 µV", { part: "tiny", at: "start" }),
      ],
    },
    blocks: {
      label:
        "Four blocks, one after the other: input stage, intermediate stage, level shifter and output stage.",
      draw: [
        text(28, 50, "V_-", { part: "1" }),
        text(28, 100, "V_+", { part: "1" }),
        arrow(52, 50, 96, 50, { part: "1" }),
        arrow(52, 100, 96, 100, { part: "1" }),
        box(100, 30, 200, 90, ["input", "stage"], { part: "1" }),
        text(200, 148, "difference", { part: "1", tone: "action" }),
        arrow(300, 75, 396, 75, { part: "2" }),
        box(400, 30, 200, 90, ["intermediate", "stage"], { part: "2" }),
        text(500, 148, "gain", { part: "2", tone: "action" }),
        path("M600 75H650V192H40V285H90", { part: "3" }),
        arrow(60, 285, 96, 285, { part: "3" }),
        box(100, 240, 200, 90, ["level", "shifter"], { part: "3" }),
        text(200, 358, "back to 0 V", { part: "3", tone: "action" }),
        arrow(300, 285, 396, 285, { part: "4" }),
        box(400, 240, 200, 90, ["output", "stage"], { part: "4" }),
        text(500, 358, "current", { part: "4", tone: "action" }),
        arrow(600, 285, 650, 285, { part: "4" }),
        text(646, 322, "V_o", { part: "4", tone: "action" }),
      ],
    },
    jobs: {
      head: ["Stage", "Circuit", "Job"],
      rows: [
        ["Input", "differential amplifier, two outputs", "gain, high $R_i$"],
        ["Intermediate", "differential amplifier, one output", "more gain"],
        ["Level shifter", "emitter follower", "output at 0 V"],
        ["Output", "push-pull pair", "current, low $R_o$"],
      ],
    },
    ideal: {
      head: ["", "Ideal", "741"],
      rows: [
        ["Gain $A$", "$\\infty$", "$2 \\times 10^5$"],
        ["Input resistance $R_i$", "$\\infty$", "2 MΩ"],
        ["Output resistance $R_o$", "0", "75 Ω"],
        ["Bandwidth", "$\\infty$", "1 MHz"],
        ["CMRR", "$\\infty$", "90 dB"],
        ["Slew rate", "$\\infty$", "0.5 V/µs"],
      ],
    },
    model: {
      label:
        "The equivalent circuit. The input resistance R i lies between both inputs. A source of A times V d with R o in series gives the output.",
      draw: model,
    },
    offset: {
      label:
        "An amplifier with R 1 and R F. Its only input is the small offset voltage V i o at the plus input.",
      draw: plusSide({ input: "V_{io}" }),
    },
    null: {
      label:
        "Both inputs are on ground. A potentiometer of ten kilo ohms joins pins one and five. Its slider goes to the negative supply.",
      draw: [
        opAmp(430, 150, { part: "amp" }),
        path("M300 110H220V210M300 190H220", { part: "inputs" }),
        dot(220, 190, { part: "inputs" }),
        ground(220, 210, { part: "inputs" }),
        line(430, 150, 560, 150, { part: "out" }),
        text(596, 150, "0 V", { part: "out", tone: "action" }),
        path("M335 212V262H280V320H290", { part: "pot" }),
        path("M385 180V262H470V320H460", { part: "pot" }),
        text(347, 240, "1", { part: "pot", at: "start" }),
        text(402, 240, "5", { part: "pot", at: "start" }),
        resistor(280, 320, 190, "", { part: "pot" }),
        text(375, 290, "10 kΩ", { part: "pot" }),
        path("M375 396V340", { part: "slider" }),
        arrow(375, 396, 375, 336, { part: "slider", tone: "action" }),
        text(396, 390, "−V_{EE}", { part: "slider", at: "start" }),
      ],
    },
    write: {
      steps: [
        "Four blocks: input, intermediate, level shifter, output",
        "One job for each block",
        "Ideal: $A = R_i = BW = \\infty$, $R_o = 0$",
        "Open loop: $V_o = A(V_+ - V_-)$, up to $\\pm V_{sat}$",
        "$V_{oo} = \\left(1 + \\frac{R_F}{R_1}\\right)V_{io}$",
      ],
    },
  },
  scenes: [
    {
      id: "what",
      title: "An amplifier for a difference",
      lines: [
        {
          say: "An operational amplifier, or op-amp, is a complete amplifier on one small chip. It has two inputs and one output.",
          cue: "symbol:amp,minus,plus,out",
        },
        {
          say: "It amplifies only the difference between them. The plus input keeps the sign, and the minus input turns it around.",
          cue: "symbol:minus,plus,out",
          formula: "V_o = A(V_+ - V_-)",
        },
        {
          say: "Why operational? With a few resistors and capacitors it can do operations of mathematics: add, subtract, integrate, differentiate.",
          cue: "symbol:amp",
        },
        {
          say: "Without feedback the gain A is huge. In the well known seven four one it is about two hundred thousand.",
          text: "Without feedback the gain $A$ is huge. In the well known 741 it is about 200 000.",
          cue: "symbol:amp,out",
          formula: "A \\approx 2 \\times 10^5",
        },
        {
          say: "But the output can't go beyond the supply. With fifteen volts it stops near fourteen. So seventy microvolts are enough to reach the limit.",
          cue: "limit:limit,tiny,line",
          formula: "\\dfrac{14}{2 \\times 10^5} = 70\\ \\mu\\text{V}",
        },
      ],
      stop: {
        question:
          "A 741 on ±15 V has no feedback. Its plus input is on ground, and its minus input gets 5 mV. What is the output?",
        say: "A seven four one on fifteen volts has no feedback. Its plus input is on ground, and its minus input gets five millivolts. What is the output?",
        choices: ["About −14 V", "−1000 V", "About +14 V", "−5 mV"],
        answer: 0,
        because:
          "The gain asks for $-2 \\times 10^5 \\times 0.005 = -1000$ V. The supply stops it near $-14$ V. It is negative, because the signal is on the minus input.",
      },
    },
    {
      id: "blocks",
      title: "Four stages in a row",
      lines: [
        {
          say: "Inside the chip, four stages stand in a row. This block diagram is what the class tests ask.",
          cue: "blocks",
        },
        {
          say: "The input stage is a differential amplifier. It takes the difference of both inputs. It gives a big part of the gain, and the high input resistance.",
          cue: "blocks:1",
        },
        {
          say: "The intermediate stage is a second differential amplifier. It adds more gain, and it has only one output.",
          cue: "blocks:2",
        },
        {
          say: "No capacitor stands between the stages, so a steady voltage is left over. The level shifter, an emitter follower, brings it back to zero volts.",
          cue: "blocks:3",
        },
        {
          say: "The output stage is a push-pull pair of transistors. One pushes current out, the other one pulls it in. So it can drive a load, and its output resistance is low.",
          cue: "blocks:4",
        },
        {
          say: "In the exam, write one line for each stage: which circuit it is, and what it does.",
          cue: "jobs",
        },
      ],
    },
    {
      id: "ideal",
      title: "Ideal and real",
      lines: [
        {
          say: "An ideal op-amp has no limits. It takes no current from the source, and it can feed any load.",
          cue: "ideal:3",
        },
        {
          say: "It is also as fast as you want, and deaf to what both inputs have in common. A real one only comes close.",
          cue: "ideal",
        },
        {
          say: "The equivalent circuit shows the three main values. R i lies between the inputs. A source makes A times the difference, and R o stands behind it.",
          text: "The equivalent circuit shows the three main values. $R_i$ lies between the inputs. A source makes $A$ times the difference, and $R_o$ stands behind it.",
          cue: "model",
        },
      ],
    },
    {
      id: "offset",
      title: "Offsets, and how to null them",
      lines: [
        {
          say: "Connect both inputs to ground. The output should be zero, but the two halves of the input stage are never quite equal. What is left is the output offset voltage.",
          cue: "null:amp,inputs",
        },
        {
          say: "The input offset voltage is the small voltage that you must put between the inputs to make the output zero.",
          cue: "offset:in,amp",
        },
        {
          say: "With feedback it is amplified like a signal at the plus input, even in an inverting amplifier.",
          cue: "offset:in,gain,out",
          formula: "V_{oo} = \\left(1 + \\dfrac{R_F}{R_1}\\right)V_{io}",
        },
        {
          say: "Both inputs also need a tiny current. Their mean is the input bias current. Their difference is the input offset current.",
          cue: "symbol:minus,plus",
          formula: "I_B = \\dfrac{I_{B1} + I_{B2}}{2}",
        },
        {
          say: "To null the offset of a seven four one, join a potentiometer to pins one and five, with its slider on the negative supply. Turn it until the output is zero.",
          text: "To null the offset of a 741, join a potentiometer to pins 1 and 5, with its slider on the negative supply. Turn it until the output is zero.",
          cue: "null:pot,slider,out",
          formula: "",
        },
      ],
      stop: {
        question:
          "$R_1$ = 2 kΩ, $R_F$ = 98 kΩ and $V_{io}$ = 1 mV. How big is the output offset voltage?",
        say: "R one is two kilo ohms, R F is ninety eight kilo ohms, and the input offset voltage is one millivolt. How big is the output offset voltage?",
        choices: ["50 mV", "49 mV", "1 mV", "98 mV"],
        answer: 0,
        because:
          "$1 + \\frac{98}{2} = 50$. The value 49 is the gain for a signal at the minus input. The offset always sees the bigger one.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw the four blocks, and give each one its circuit and its job.",
          cue: "write:2",
        },
        {
          say: "For the ideal op-amp, list the values, and draw the equivalent circuit.",
          cue: "write:3",
        },
        {
          say: "Without feedback, multiply by A. Then compare with the supply.",
          text: "Without feedback, multiply by $A$. Then compare with the supply.",
          cue: "write:4",
        },
        {
          say: "For an offset, use one plus R F over R one.",
          text: "For an offset, use $1 + R_F/R_1$.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const micro = rand.of([15, 20, 30, 45, 60]);
    const milli = rand.of([2, 3, 8, 12]);
    const sign = rand.of([1, -1]);
    const io = rand.of([0.5, 1.5, 2, 2.5]);
    const r1 = rand.of([2, 4, 5]);
    const n = rand.of([20, 40, 50, 80]);
    const [b1, b2] = rand.of([
      [90, 70],
      [85, 65],
      [110, 80],
      [60, 45],
    ]);
    const word = sign > 0 ? "plus" : "minus";
    return [
      number(
        `A 741 without feedback has $A = 2 \\times 10^5$. Its plus input is ${micro} µV higher than its minus input. How big is the output, in V?`,
        micro * 0.2,
        "V",
        `$2 \\times 10^5 \\times ${micro} \\times 10^{-6} = ${tidy(micro * 0.2)}$ V. This is below 14 V, so the supply does not stop it.`,
      ),
      choice(
        rand,
        `A 741 on ±15 V has no feedback. Its ${word} input gets ${milli} mV, and the other input is on ground. What is the output?`,
        [
          sign > 0 ? "About +14 V" : "About −14 V",
          sign > 0 ? "About −14 V" : "About +14 V",
          `${sign > 0 ? "+" : "−"}${milli * 200} V`,
          "0 V",
        ],
        `The gain asks for ${milli * 200} V, and that is far more than the supply. So the output stands at its limit, and the ${word} input gives it the sign ${sign > 0 ? "plus" : "minus"}.`,
      ),
      order(
        rand,
        "Put the stages of an op-amp in order, from the inputs to the output.",
        [
          "Differential amplifier with two outputs",
          "Differential amplifier with one output",
          "Emitter follower as a level shifter",
          "Push-pull pair",
        ],
        "First the difference and the gain, then the shift back to zero volts, and the strong stage at the end.",
      ),
      number(
        `An inverting amplifier has $R_1$ = ${r1} kΩ and $R_F$ = ${r1 * n} kΩ. Its op-amp has $V_{io}$ = ${io} mV. How big is the output offset voltage, in mV?`,
        (1 + n) * io,
        "mV",
        `The offset sees $1 + \\frac{${r1 * n}}{${r1}} = ${1 + n}$. So $${1 + n} \\times ${io} = ${tidy((1 + n) * io)}$ mV.`,
        0.7,
      ),
      number(
        `The two inputs of an op-amp take ${b1} nA and ${b2} nA. How big is its input bias current, in nA?`,
        (b1 + b2) / 2,
        "nA",
        `The bias current is the mean: $\\frac{${b1} + ${b2}}{2} = ${(b1 + b2) / 2}$ nA. The difference, ${b1 - b2} nA, is the input offset current.`,
      ),
      sort(
        rand,
        "Infinite or zero in an ideal op-amp?",
        {
          Infinite: ["Open loop gain", "Input resistance", "Bandwidth", "CMRR"],
          Zero: ["Output resistance", "Input offset voltage"],
        },
        "Everything that helps is infinite. Everything that disturbs is zero.",
      ),
      choice(
        rand,
        "The level shifter is taken out of an op-amp. Both inputs are on ground. What do you see at the output?",
        [
          "A steady voltage, far away from zero",
          "Nothing changes, the output is zero",
          "Only noise, without a steady part",
          "A sine wave of a fixed frequency",
        ],
        "The stages are joined without capacitors. So the steady voltages of the transistors pass on from stage to stage, until the shifter takes them away.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Draw the block diagram of a typical op-amp, and explain the function of each block.",
      guide: [
        [
          2,
          "Four blocks in a row, with both inputs and the output: input stage, intermediate stage, level shifter, output stage",
        ],
        [
          2,
          "Input stage: a differential amplifier with two outputs. It amplifies the difference, gives a large part of the gain, and sets the high input resistance",
        ],
        [
          2,
          "Intermediate stage: a differential amplifier with one output. It is driven by the first stage and adds gain",
        ],
        [
          2,
          "Level shifter: an emitter follower. The stages are joined directly, so a steady voltage is left. It shifts this back to 0 V",
        ],
        [
          2,
          "Output stage: a push-pull pair. It gives a big voltage swing and current, and a low output resistance",
        ],
      ],
    }),
    (rand) => {
      const io = rand.of([0.8, 1.5, 2]);
      const r1 = rand.of([2, 5]);
      const n = rand.of([30, 60, 100]);
      return {
        ask: `Define the input offset voltage, the input bias current and the input offset current of an op-amp. An inverting amplifier has $R_1$ = ${r1} kΩ and $R_F$ = ${r1 * n} kΩ, and its op-amp has $V_{io}$ = ${io} mV. Find the output offset voltage.`,
        guide: [
          [
            1,
            "Input offset voltage: what has to be put between the inputs so that the output is zero",
          ],
          [
            1,
            "Bias current: the mean of both input currents. Offset current: their difference",
          ],
          [
            1,
            "With the signal at zero, $V_{io}$ acts like an input at the plus side: $V_{oo} = \\left(1 + \\frac{R_F}{R_1}\\right)V_{io}$",
          ],
          [
            1,
            `$V_{oo} = \\left(1 + \\frac{${r1 * n}}{${r1}}\\right) \\times ${io} = ${1 + n} \\times ${io} = ${tidy((1 + n) * io)}$ mV`,
          ],
        ],
        figure: {
          label: "The amplifier with its offset voltage as the only input.",
          draw: plusSide({ input: "V_{io}" }),
        },
      };
    },
  ],
  past: {
    test: [
      "03e65c2d-a4d4-4cfb-9cec-7e5d8019bbc2",
      "5b59823a-f25f-421a-94e3-352197919892",
      "8a9cabed-a451-4447-926f-bd58a9408faf",
    ],
    final: [
      "0c8ad57a-7f8e-433f-b956-57c1c90874db",
      "e486c178-ef35-4ccc-b492-8605405ec8e7",
      "deccf5da-150c-4c58-94a6-9f0bbd483b0d",
      "0c5a5ea0-a68e-46c9-ac9a-292d43a567dd",
      "c11be2b0-40e0-43f6-b587-f4aeec77f396",
    ],
  },
};
export default lesson;
