import {
  arrow,
  capacitor,
  dot,
  graph,
  line,
  path,
  resistor,
  source,
  text,
  type Draw,
  type Look,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { fraction } from "../mte-2210/parts";
import { trace } from "./parts-mte-a";
import { tidy } from "./parts-mte1101-b";

/** Two axes with one curve, small enough for three in a row. */
const small = (
  x: number,
  y: number,
  w: number,
  h: number,
  curve: string,
  look: Look,
): Draw => [
  arrow(x, y + h, x + w, y + h, { part: look.part }),
  arrow(x, y + h, x, y, { part: look.part }),
  path(curve, { tone: "action", ...look }),
];

/** Hot water jumps, and the thermometer in it follows slowly. */
const thermometer = [
  small(20, 130, 160, 130, "M20 250H60V160H170", { part: "in" }),
  text(100, 90, "water", { part: "in" }),
  arrow(186, 200, 226, 200, { part: "in system" }),
  path("M236 190V330H414V190", { part: "system" }),
  path("M236 225H340M368 225H414M262 239h56M274 251h32M284 263h12", {
    part: "system",
  }),
  path("M340 100a14 14 0 0 1 28 0V262a26 26 0 1 1 -28 0Z", {
    part: "system",
  }),
  path("M354 200V284", { part: "system", tone: "action" }),
  dot(354, 284, { part: "system", tone: "action" }),
  text(325, 60, "thermometer", { part: "system" }),
  arrow(424, 200, 464, 200, { part: "out system" }),
  small(490, 130, 170, 130, "M490 250H530C550 175 580 160 650 160", {
    part: "out",
  }),
  text(575, 90, "reading", { part: "out" }),
];

const tests = [
  small(20, 80, 190, 200, "M22 280H60V140H200", { part: "step" }),
  text(115, 325, "step", { part: "step" }),
  small(246, 80, 190, 200, "M248 280H286L416 110", { part: "ramp" }),
  text(341, 325, "ramp", { part: "ramp" }),
  small(472, 80, 190, 200, "M474 280H520V96H532V280H650", {
    part: "impulse",
  }),
  text(567, 325, "impulse", { part: "impulse" }),
];

/** An RC circuit, and below it the same thing as one block. */
const views = [
  source(120, 30, 160, "V", { down: true, part: "circuit" }),
  line(120, 30, 200, 30, { part: "circuit" }),
  resistor(200, 30, 200, "", { part: "circuit" }),
  text(300, 68, "R", { part: "circuit" }),
  line(400, 30, 470, 30, { part: "circuit" }),
  capacitor(470, 30, 160, "C", { down: true, other: true, part: "circuit" }),
  line(120, 190, 470, 190, { part: "circuit" }),
  arrow(530, 110, 530, 34, { part: "circuit", tone: "action" }),
  arrow(530, 110, 530, 186, { part: "circuit", tone: "action" }),
  text(548, 110, "V_c", { part: "circuit", tone: "action", at: "start" }),
  text(110, 320, "V", { part: "block" }),
  arrow(130, 320, 236, 320, { part: "block" }),
  fraction(240, 320, 200, "1", "RCs + 1", { part: "block" }),
  arrow(440, 320, 546, 320, { part: "block" }),
  text(576, 320, "V_c", { part: "block", tone: "action" }),
];

const lesson: Lesson = {
  id: "signals-systems",
  course: "MTE 1101",
  title: "Signals, systems and how to test them",
  topics: ["Introduction to signals and systems", "System representation"],
  asked:
    "The final of 2024 asked for the test signals with their graphs (3 marks), and the final of 2021 for the use of the frequency response (2 marks).",
  recap: "write",
  stages: {
    thermometer: {
      label:
        "The temperature of the water jumps up. A thermometer stands in it, and its reading climbs slowly to the new value.",
      draw: thermometer,
    },
    kinds: {
      label:
        "Above, a smooth analog signal. Below, the same signal as samples at fixed times: a digital signal.",
      draw: [
        arrow(60, 170, 650, 170, { part: "analog" }),
        arrow(60, 170, 60, 20, { part: "analog" }),
        trace((t) => [60 + t * 540, 100 - 50 * Math.sin(t * 7)], 0, 1, {
          part: "analog",
          tone: "action",
        }),
        text(80, 26, "analog", { part: "analog", at: "start" }),
        arrow(60, 380, 650, 380, { part: "digital" }),
        arrow(60, 380, 60, 230, { part: "digital" }),
        Array.from({ length: 19 }, (_, i) => {
          const x = 60 + i * 30;
          const y = 310 - 50 * Math.sin((i / 18) * 7);
          return [
            line(x, 380, x, y, { part: "digital" }),
            dot(x, y, { part: "digital", tone: "action" }),
          ];
        }),
        text(80, 222, "digital", { part: "digital", at: "start" }),
      ],
    },
    tests: {
      label:
        "Three test signals against time. The step jumps to a value and stays. The ramp climbs steadily. The impulse is high for a very short moment.",
      draw: tests,
    },
    table: {
      head: ["Signal", "$x(t)$, from $t = 0$", "Shows"],
      rows: [
        ["Step", "$A$", "a sudden change"],
        ["Ramp", "$A\\,t$", "a moving target"],
        ["Impulse", "zero but at $t = 0$, area $A$", "a shock, a hammer blow"],
      ],
    },
    sines: {
      label:
        "A sine goes in. The output is a sine of the same frequency, but it is smaller and comes later.",
      draw: [
        graph({
          at: [60, 40, 580, 320],
          x: [0, 2.5],
          y: [-1.2, 1.2],
          xName: "time",
          curves: [
            { f: (t) => Math.sin(2 * Math.PI * t), to: 2, part: "in" },
            {
              f: (t) => 0.55 * Math.sin(2 * Math.PI * t - 0.99),
              to: 2,
              part: "out",
              tone: "action",
            },
          ],
        }),
        text(148, 46, "input", { part: "in", at: "start" }),
        text(428, 116, "output", { part: "out", tone: "action", at: "start" }),
      ],
    },
    gain: {
      label:
        "Gain against frequency. It is one for slow inputs, has a high peak at the resonance, and falls towards zero for fast inputs.",
      draw: [
        graph({
          at: [80, 40, 540, 310],
          x: [0, 3],
          y: [0, 3],
          xName: "frequency",
          yName: "gain",
          curves: [
            {
              f: (r) => 1 / Math.hypot(1 - r * r, 0.4 * r),
              tone: "action",
              part: "curve",
            },
          ],
          yMarks: [1],
        }),
        text(140, 168, "slow", { part: "slow" }),
        text(276, 60, "resonance", { part: "peak", at: "start" }),
        text(480, 250, "fast", { part: "fast" }),
      ],
    },
    views: {
      label:
        "Above, a source V feeds a resistor R and a capacitor C in series, and V c is the voltage of the capacitor. Below, one block with the fraction 1 over R C s plus 1 between V and V c.",
      draw: views,
    },
    ways: {
      head: ["Way", "Good for"],
      rows: [
        ["Drawing or circuit", "seeing the parts"],
        ["Differential equation", "exact behaviour in time"],
        ["Block with $G(s)$", "joining many systems"],
        ["Graph of a response", "comparing and testing"],
      ],
    },
    write: {
      steps: [
        "Test signal: a simple, known input to study and compare systems",
        "Draw step $A$, ramp $At$ and impulse, each with a use",
        "Derivative of a ramp is a step, of a step an impulse",
        "Frequency response: gain and phase for each frequency",
        "Its use: what passes, resonance, stability, design",
      ],
    },
  },
  scenes: [
    {
      id: "what",
      title: "Something goes in, something comes out",
      lines: [
        {
          say: "Put a cold thermometer into hot water. The temperature around it jumps, but the reading climbs slowly.",
          cue: "thermometer",
        },
        {
          say: "Both are signals. A signal is a quantity that changes and carries information, such as a temperature, a voltage or a speed.",
          cue: "thermometer:in,out",
        },
        {
          say: "The thermometer is the system. It takes one signal, and makes another one of it.",
          cue: "thermometer:system",
        },
        {
          say: "An analog signal can have any value at any time. A digital one is a row of numbers, taken at fixed moments.",
          cue: "kinds",
        },
      ],
    },
    {
      id: "tests",
      title: "Three test signals",
      lines: [
        {
          say: "Nobody knows what input will come tomorrow. So we test a system with simple inputs that we know: the test signals.",
          cue: "tests",
        },
        {
          say: "The step jumps to a value and stays there. You switch on a voltage, and watch how the system settles.",
          cue: "tests:step",
        },
        {
          say: "The ramp climbs steadily. It shows whether a system can follow, like an antenna that follows a satellite.",
          cue: "tests:ramp",
        },
        {
          say: "The impulse is very strong and very short, like the blow of a hammer. Then the system is alone, and shows its own nature.",
          cue: "tests:impulse",
        },
        {
          say: "They belong together. The slope of a ramp is a step, and the slope of a step is an impulse.",
          cue: "table",
          formula:
            "\\text{ramp} \\xrightarrow{\\ d/dt\\ } \\text{step} \\xrightarrow{\\ d/dt\\ } \\text{impulse}",
        },
      ],
      stop: {
        question:
          "A car drives at a constant speed, and a radar dish has to turn after it. Which test signal is closest to this?",
        choices: ["The step", "The ramp", "The impulse", "None of them"],
        answer: 1,
        because:
          "The place of the car grows steadily with time. That is a ramp. A step would be a car that suddenly appears somewhere else.",
      },
    },
    {
      id: "frequency",
      title: "Shaking a system",
      lines: [
        {
          say: "Now send in a sine. A linear system answers with a sine of the same frequency, but with another size, and later.",
          cue: "sines",
        },
        {
          say: "The ratio of the sizes is the gain, and the delay is the phase. Measure both for many frequencies, and you have the frequency response.",
          cue: "sines:in,out",
          formula:
            "\\text{gain} = \\dfrac{\\text{size of output}}{\\text{size of input}}",
        },
        {
          say: "Look at a car on its springs. It follows slow waves of the road, and hardly feels very fast ones.",
          cue: "gain:slow,fast,curve",
          formula: "",
        },
        {
          say: "But in between is the resonance. There, a small shake becomes a large one, and a machine can break.",
          cue: "gain:peak,curve",
        },
        {
          say: "So this curve tells which signals pass, which frequencies are dangerous, and whether a control loop stays stable.",
          cue: "gain",
        },
      ],
      stop: {
        question:
          "A linear system gets a sine of 5 Hz. What do you know about its steady output?",
        say: "A linear system gets a sine of five hertz. What do you know about its steady output?",
        choices: [
          "It is a sine of 5 Hz, maybe smaller and later",
          "It is a sine of a lower frequency, because the system is slow",
          "It is a constant value after some time",
          "It has the same size, but another frequency",
        ],
        answer: 0,
        because:
          "A linear system never changes the frequency. Only the size and the phase can differ.",
      },
    },
    {
      id: "views",
      title: "The same system, written in other ways",
      lines: [
        {
          say: "You can draw a system with its parts. Here a voltage charges a capacitor through a resistor.",
          cue: "views:circuit",
        },
        {
          say: "You can write its differential equation. It says what happens at each moment.",
          cue: "views:circuit",
          formula: "RC\\,\\dfrac{dV_c}{dt} + V_c = V",
        },
        {
          say: "Or you write s for the derivative, and put output over input into one block. This is the transfer function.",
          cue: "views:block",
          formula: "\\dfrac{V_c}{V} = \\dfrac{1}{RCs + 1}",
        },
        {
          say: "All of them describe the same system. Take the one that makes your question easy.",
          cue: "ways",
          formula: "",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define a test signal, and say why we need it: the real input is not known.",
          cue: "write:1",
        },
        {
          say: "Draw the three graphs, with equations and one example each.",
          cue: "write:2",
        },
        {
          say: "One extra line shows how they belong together.",
          cue: "write:3",
        },
        {
          say: "For the frequency response, say what is measured, and then give four uses.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const slope = rand.of([2, 3, 5]);
    const after = rand.of([4, 6, 8]);
    const input = rand.of([4, 5, 8]);
    const share = rand.of([0.2, 0.4, 0.7]);
    const frequency = rand.of([10, 25, 50]);
    const turn = rand.of([18, 36, 45, 90]);
    const late = (turn / 360 / frequency) * 1000;
    const r = rand.of([10, 20, 50]);
    const c = rand.of([2, 5, 10]);
    return [
      number(
        `A ramp voltage starts at zero and climbs with ${slope} V per second. How big is it after ${after} s?`,
        slope * after,
        "V",
        `$x = At = ${slope} \\times ${after} = ${slope * after}$ V.`,
      ),
      number(
        `A sine of ${input} V goes into a system. The output is a sine of ${tidy(input * share)} V with the same frequency. How big is the gain?`,
        share,
        "",
        `$\\dfrac{${tidy(input * share)}}{${input}} = ${share}$. The gain depends on the frequency, so this is one point of the curve.`,
      ),
      number(
        `The input and the output of a system are sines of ${frequency} Hz. The output comes ${tidy(late)} ms later. How many degrees is that, when one period is 360°?`,
        turn,
        "°",
        `One period lasts $\\dfrac{1}{${frequency}}$ s $= ${1000 / frequency}$ ms. So the delay is $\\dfrac{${tidy(late)}}{${1000 / frequency}} \\times 360° = ${turn}°$.`,
      ),
      number(
        `An RC circuit has $R = ${r}$ kΩ and $C = ${c}$ µF. Its transfer function has the form $\\dfrac{1}{\\tau s + 1}$. How big is $\\tau$ in seconds?`,
        (r * c) / 1000,
        "s",
        `$\\tau = RC = ${r} \\times 10^3 \\times ${c} \\times 10^{-6} = ${tidy((r * c) / 1000)}$ s.`,
      ),
      sort(
        rand,
        "Which test signal is it?",
        {
          Step: [
            "A switch connects a motor to 12 V",
            "A box is put on a scale and stays",
          ],
          Ramp: ["A belt moves a part with constant speed"],
          Impulse: ["A hammer hits a machine frame once"],
        },
        "A step stays at its new value, a ramp grows steadily, and an impulse is over at once.",
      ),
      choice(
        rand,
        "How are the three test signals related?",
        [
          "The derivative of a ramp is a step, and of a step an impulse",
          "The derivative of a step is a ramp, and of a ramp an impulse",
          "The derivative of an impulse is a step, and of a step a ramp",
          "They have the same derivative, but different sizes",
        ],
        "A steady climb has a constant slope, which is a step. A jump has no slope at all, but a huge one at the moment of the jump.",
      ),
      choice(
        rand,
        "A pump shakes strongly at one speed only, and runs quietly when it turns slower or faster. What does the frequency response of its frame show?",
        [
          "A peak of the gain at that frequency",
          "A gain of zero at that frequency",
          "The same gain at all frequencies",
          "A gain that grows more and more with the frequency",
        ],
        "This is resonance. A small push at the right frequency gives a large movement.",
      ),
      order(
        rand,
        "You want the transfer function of a circuit. Put the steps in order.",
        [
          "Draw the circuit and mark its input and output",
          "Write the differential equation between them",
          "Write $s$ for each derivative, with zero at the start",
          "Divide the output by the input",
          "Put the result into a block",
        ],
        "The equation comes from the parts, and the block is only a shorter way to write it.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "What is a test signal, and why do we use it? Compare the step, the ramp and the impulse with a graph, an equation and an example for each.",
      guide: [
        [
          1,
          "A simple, known input, used to study a system and to compare systems, because the real input is not known before",
        ],
        [
          0.5,
          "Step: $x = A$ for $t \\ge 0$. Example: switching on a voltage. Shows how it settles",
        ],
        [
          0.5,
          "Ramp: $x = At$ for $t \\ge 0$. Example: an antenna that follows a satellite. Shows how it follows",
        ],
        [
          0.5,
          "Impulse: very high and very short, with the area $A$. Example: a hammer blow. Shows its own nature",
        ],
        [0.5, "Three correct graphs against time"],
      ],
      figure: { label: "Step, ramp and impulse against time.", draw: tests },
    }),
    (rand) => {
      const input = rand.of([2, 4]);
      const share = rand.of([0.25, 0.5]);
      const frequency = rand.of([20, 50]);
      const turn = rand.of([36, 72]);
      const late = tidy((turn / 360 / frequency) * 1000);
      return {
        ask: `What is a frequency response, and why is it useful? A sine of ${input} V and ${frequency} Hz goes into a system. The output has ${tidy(input * share)} V and comes ${late} ms later. Find the gain and the phase.`,
        guide: [
          [
            1,
            "The steady answer to a sine, as gain and phase against the frequency",
          ],
          [
            1,
            "Uses: which frequencies pass, where resonance is, whether a closed loop is stable, design of filters and controllers. It can be measured without knowing the equations",
          ],
          [
            0.5,
            `Gain $= \\dfrac{${tidy(input * share)}}{${input}} = ${share}$`,
          ],
          [
            0.5,
            `One period is ${1000 / frequency} ms, so the phase is $-\\dfrac{${late}}{${1000 / frequency}} \\times 360° = -${turn}°$. The minus means later`,
          ],
        ],
      };
    },
  ],
  past: {
    test: [],
    final: [
      "04674c4d-ab0d-4bed-a49c-14abbd2616b1",
      "62ddf31c-8db2-43b4-bdc0-660d093584f1",
    ],
  },
};
export default lesson;
