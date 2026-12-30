import {
  dot,
  ground,
  line,
  opAmp,
  path,
  resistor,
  text,
  type Draw,
} from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import instrumentation from "../mte-2205/instrumentation-amplifier";
import { inverter, row, square, tidy } from "./parts-opamps";

const difference: Draw = [
  opAmp(470, 200, { part: "amp" }),
  text(40, 160, "V_1", { part: "one", tone: "action" }),
  text(40, 240, "V_2", { part: "two", tone: "action" }),
  resistor(78, 160, 222, "R_1", { part: "one" }),
  resistor(78, 240, 192, "R_3", { part: "two", other: true }),
  line(300, 160, 340, 160, { part: "one" }),
  line(270, 240, 340, 240, { part: "two" }),
  dot(300, 160, { part: "one" }),
  dot(270, 240, { part: "two" }),
  resistor(270, 240, 120, "R_4", { down: true, part: "two" }),
  ground(270, 360, { part: "two" }),
  path("M300 160V50M520 50V200", { part: "one back" }),
  resistor(300, 50, 220, "R_2", { part: "one back" }),
  line(470, 200, 596, 200, { part: "amp out" }),
  dot(520, 200, { part: "amp out" }),
  text(630, 200, "V_o", { part: "out", tone: "action" }),
];

const integrator = inverter({ fronts: [["R", "R"]], back: ["C", "C"] });
const differentiator = inverter({ fronts: [["C", "C"]], back: ["R", "R"] });

/** Down while the input is positive, and back up to zero after that. */
const ramps = (t: number) => {
  const p = (t * 2) % 1;
  return p < 0.5 ? -2 * p : 2 * p - 2;
};
const triangle = (t: number) => {
  const p = (t * 2) % 1;
  return p < 0.5 ? 4 * p - 1 : 3 - 4 * p;
};

const lesson: Lesson = {
  id: "op-amp-arithmetic",
  course: "EEE 2187",
  title: "Op-amps that add, subtract, integrate",
  topics: ["Applications of op-amp"],
  asked:
    "Every final from 2015 to 2025 has one or more of these circuits, for 2 to 8 marks a part. The second class test of 2026 was all about the integrator and the differentiator, for 20 marks.",
  recap: "write",
  stages: {
    sum: {
      label:
        "A summing amplifier. Three inputs go through R 1, R 2 and R 3 to the same minus input. R F is the feedback, and the plus input is on ground.",
      draw: inverter({
        fronts: [
          ["R", "R_1"],
          ["R", "R_2"],
          ["R", "R_3"],
        ],
        back: ["R", "R_F"],
        inputs: ["V_1", "V_2", "V_3"],
      }),
    },
    bits: {
      head: ["Bit", "Resistor", "Weight"],
      rows: [
        ["1st (MSB)", "$R$", "$R_F/R$"],
        ["2nd", "$2R$", "half of it"],
        ["3rd", "$4R$", "a quarter"],
        ["4th (LSB)", "$8R$", "an eighth"],
      ],
    },
    difference: {
      label:
        "A difference amplifier. V 1 goes through R 1 to the minus input, with R 2 as feedback. V 2 goes over the divider of R 3 and R 4 to the plus input.",
      draw: difference,
    },
    three: instrumentation.stages!.three,
    integrator: {
      label:
        "An integrator. The input goes through R to the minus input, and the capacitor C is the feedback.",
      draw: integrator,
    },
    ramps: {
      label:
        "The input is a square wave. While it is positive the output falls in a straight line, and while it is negative the output climbs back to zero.",
      draw: [
        row(90, 55, "V_{in}", square(2), { part: "in", count: 550 }),
        row(240, 110, "V_o", ramps, { part: "out", tone: "action" }),
        text(228, 384, "slope −V/RC", { part: "slope", tone: "action" }),
        path("M228 240V350", { part: "slope", dashed: true }),
      ],
    },
    differentiator: {
      label:
        "A differentiator. The input goes through the capacitor C to the minus input, and R is the feedback.",
      draw: differentiator,
    },
    steps: {
      label:
        "The input is a triangle wave. While it climbs the output is negative and constant, and while it falls the output is positive and constant.",
      draw: [
        row(100, 60, "V_{in}", triangle, { part: "in" }),
        row(290, 60, "V_o", (t) => -square(2)(t), {
          part: "out",
          tone: "action",
          count: 550,
        }),
      ],
    },
    write: {
      steps: [
        "Sum: $V_o = -\\left(\\frac{R_F}{R_1}V_1 + \\frac{R_F}{R_2}V_2\\right)$",
        "Difference: one input at a time, then add",
        "Integrator: $-\\frac{1}{RC}\\int V_{in}\\,dt$",
        "Differentiator: $-RC\\,\\frac{dV_{in}}{dt}$",
        "Draw both waves, watch $\\pm V_{sat}$",
      ],
    },
  },
  scenes: [
    {
      id: "sum",
      title: "Add",
      lines: [
        {
          say: "The minus input of this circuit is a virtual ground, at zero volts. So each input sends its own current, and none of them disturbs the others.",
          cue: "sum:in,node",
        },
        {
          say: "All currents meet there, and flow on through R F. So the output is their sum, with a minus sign.",
          text: "All currents meet there, and flow on through $R_F$. So the output is their sum, with a minus sign.",
          cue: "sum:node,back,out",
          formula:
            "V_o = -R_F\\left(\\dfrac{V_1}{R_1} + \\dfrac{V_2}{R_2} + \\dfrac{V_3}{R_3}\\right)",
        },
        {
          say: "Each resistor gives its input a weight. For the average of three voltages, make each one three times R F. An inverter behind it takes the minus sign away.",
          text: "Each resistor gives its input a weight. For the average of three voltages, make each one three times $R_F$. An inverter behind it takes the minus sign away.",
          cue: "sum:in,rf",
        },
        {
          say: "A digital to analog converter, or DAC, uses weights too. Every next bit counts half, so its resistor is twice as big.",
          cue: "bits",
        },
      ],
      stop: {
        question:
          "$R_F$ = 20 kΩ. $V_1$ = 1 V comes through 10 kΩ, and $V_2$ = 2 V through 40 kΩ. What is $V_o$?",
        say: "R F is twenty kilo ohms. V one is one volt and comes through ten kilo ohms. V two is two volts and comes through forty kilo ohms. What is the output?",
        choices: ["−3 V", "−8.5 V", "+3 V", "−1.2 V"],
        answer: 0,
        because:
          "$-\\left(\\frac{20}{10} \\times 1 + \\frac{20}{40} \\times 2\\right) = -(2 + 1) = -3$ V. A bigger input resistor means a smaller weight.",
      },
    },
    {
      id: "subtract",
      title: "Subtract",
      lines: [
        {
          say: "Now one input goes to the minus side, and the other one over a divider to the plus side. Take them one at a time, and set the other one to zero.",
          cue: "difference:one,two",
        },
        {
          say: "V one alone sees an inverting amplifier.",
          text: "$V_1$ alone sees an inverting amplifier.",
          cue: "difference:one,back,amp",
          formula: "V_{o1} = -\\dfrac{R_2}{R_1}V_1",
        },
        {
          say: "V two is divided first. What is left at the plus input is amplified by one plus R two over R one.",
          text: "$V_2$ is divided first. What is left at the plus input is amplified by $1 + R_2/R_1$.",
          cue: "difference:two,amp",
          formula:
            "V_{o2} = \\left(1 + \\dfrac{R_2}{R_1}\\right)\\dfrac{R_4}{R_3 + R_4}V_2",
        },
        {
          say: "The output is the sum of both. If the two pairs have the same ratio, it becomes very simple. With four equal resistors, it just subtracts.",
          cue: "difference:one,two,out",
          formula: "V_o = \\dfrac{R_2}{R_1}(V_2 - V_1)",
        },
        {
          say: "An instrumentation amplifier puts two more op-amps in front. So the inputs take no current, hum is rejected well, and one resistor, R four, sets the gain.",
          text: "An instrumentation amplifier puts two more op-amps in front. So the inputs take no current, hum is rejected well, and one resistor, $R_4$, sets the gain.",
          cue: "three:first,four,last",
          formula:
            "v_o = \\dfrac{R_2}{R_1}\\left(1 + \\dfrac{2R_3}{R_4}\\right)(v_2 - v_1)",
        },
      ],
      stop: {
        question:
          "$R_1$ = 10 kΩ, $R_2$ = 20 kΩ, $R_3 = R_4$ = 10 kΩ, $V_1$ = 1 V, $V_2$ = 4 V. What is $V_o$?",
        say: "R one is ten kilo ohms, R two is twenty, and R three and R four are ten each. V one is one volt, and V two is four volts. What is the output?",
        choices: ["4 V", "6 V", "10 V", "−2 V"],
        answer: 0,
        because:
          "The ratios differ, so the short formula does not hold. The plus input gets $\\frac{4}{2} = 2$ V, and $(1 + 2) \\times 2 - 2 \\times 1 = 4$ V.",
      },
    },
    {
      id: "integrate",
      title: "Integrate",
      lines: [
        {
          say: "Put a capacitor in the feedback. The current through R has to charge it. A steady input gives a steady current, so the output is a ramp.",
          text: "Put a capacitor in the feedback. The current through $R$ has to charge it. A steady input gives a steady current, so the output is a ramp.",
          cue: "integrator:in,back,i",
          formula: "\\dfrac{V_{in}}{R} = -C\\,\\dfrac{dV_o}{dt}",
        },
        {
          say: "Solve that for the output, and you get the integral of the input.",
          cue: "integrator:out,back",
          formula: "V_o = -\\dfrac{1}{RC}\\int V_{in}\\,dt",
        },
        {
          say: "A step gives a ramp, and a square wave gives a triangle. While the input is positive, the output goes down.",
          cue: "ramps:in,out,slope",
        },
        {
          say: "In a real integrator a tiny offset would add up until the output hits its limit. So a big resistor lies beside the capacitor.",
          cue: "integrator:rf,amp",
        },
      ],
      stop: {
        question:
          "$R$ = 100 kΩ, $C$ = 1 µF, and the capacitor is empty. The input is 0.5 V. What is $V_o$ after 2 s?",
        say: "R is a hundred kilo ohms, C is one microfarad, and the capacitor is empty. The input is half a volt. What is the output after two seconds?",
        choices: ["−10 V", "+10 V", "−5 V", "−0.1 V"],
        answer: 0,
        because:
          "$RC = 0.1$ s, so the slope is $-\\frac{0.5}{0.1} = -5$ V/s. After 2 s that is $-10$ V.",
      },
    },
    {
      id: "differentiate",
      title: "Differentiate",
      lines: [
        {
          say: "Swap both parts, and the circuit does the opposite. A current gets through the capacitor only while the input changes.",
          cue: "differentiator:in,back,i",
          formula: "V_o = -RC\\,\\dfrac{dV_{in}}{dt}",
        },
        {
          say: "So a triangle gives a square wave. And a sine gives a cosine, upside down.",
          cue: "steps:in,out",
        },
        {
          say: "Fast noise becomes very big here. So a real one has a small resistor in front of the capacitor.",
          cue: "differentiator:in1,amp",
        },
        {
          say: "Both circuits shape waves, and they make the I and the D of a PID controller. That is what to write when the paper asks for their significance.",
          cue: "steps:in,out",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Write that the currents at the minus input add up to zero. Every formula here comes from that one line.",
          cue: "write:1",
        },
        {
          say: "For a difference amplifier, work out one input at a time.",
          cue: "write:2",
        },
        {
          say: "With several op-amps, name the output of each one, and go from left to right.",
          cue: "write:4",
        },
        {
          say: "For a wave, work out each piece of time on its own. Then draw input and output below each other, and mind the supply.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [ra, rb] = rand.of([
      [10, 20],
      [20, 40],
      [10, 50],
      [25, 20],
    ]);
    const va = rand.of([1, 2, 3]);
    const vb = rand.of([-1, 1, 2]);
    const sum = -((100 / ra) * va + (100 / rb) * vb) / 5;
    const n = rand.of([2, 3, 4]);
    const v1 = rand.of([1, 2]);
    const v2 = rand.of([4, 5]);
    const diff = ((1 + n) * v2) / 2 - n * v1;
    const r4 = rand.of([1, 2, 4, 5]);
    const milli = rand.of([20, 50, 100]);
    const first = 1 + 20 / r4;
    const code = rand.of(["1010", "0110", "1101", "0111", "1001"]);
    const units = parseInt(code, 2);
    const r = rand.of([100, 200, 250]);
    const c = rand.of([0.5, 1, 2]);
    const v = rand.of([0.1, 0.2]);
    const time = rand.of([1, 2]);
    const ramp = (-v * time * 1000) / (r * c);
    return [
      number(
        `A summing amplifier has $R_F$ = 20 kΩ. $V_1$ = ${va} V comes through ${ra} kΩ, and $V_2$ = ${vb < 0 ? "−1" : vb} V through ${rb} kΩ. What is $V_o$ in V, with its sign?`,
        sum,
        "V",
        `$V_o = -\\left(\\frac{20}{${ra}} \\times ${va} + \\frac{20}{${rb}} \\times ${vb < 0 ? `(${vb})` : vb}\\right) = ${tidy(sum)}$ V.`,
      ),
      number(
        `A difference amplifier has $R_1$ = 10 kΩ, $R_2$ = ${n * 10} kΩ in the feedback, and $R_3 = R_4$ = 10 kΩ as the divider at the plus input. $V_1$ = ${v1} V goes to the minus side and $V_2$ = ${v2} V to the plus side. What is $V_o$, in V?`,
        diff,
        "V",
        `The plus input gets $\\frac{${v2}}{2} = ${v2 / 2}$ V. So $V_o = (1 + ${n}) \\times ${v2 / 2} - ${n} \\times ${v1} = ${tidy(diff)}$ V.`,
      ),
      number(
        `An instrumentation amplifier has two resistors of 10 kΩ and ${r4} kΩ between them in its first stage. Its last stage has four equal resistors. The inputs differ by ${milli} mV. How big is the output, in V?`,
        (first * milli) / 1000,
        "V",
        `The gain is $1 + \\frac{2 \\times 10}{${r4}} = ${first}$, and $${first} \\times ${milli} = ${tidy(first * milli)}$ mV, or ${tidy((first * milli) / 1000)} V.`,
      ),
      number(
        `A 4 bit DAC has $R_F$ = 10 kΩ, and its bits come through 10, 20, 40 and 80 kΩ. The first bit is the MSB, and a 1 is 1 V. How big is the output for ${code}, in V, without its sign?`,
        units / 8,
        "V",
        `The last bit is worth $\\frac{10}{80} = 0.125$ V. The code ${code} is ${units}, so the output is $${units} \\times 0.125 = ${units / 8}$ V, and it is negative.`,
        1,
      ),
      number(
        `An integrator has $R$ = ${r} kΩ and $C$ = ${c} µF, and its capacitor is empty. The input is ${v} V for ${time} s. What is $V_o$ then, in V, with its sign?`,
        ramp,
        "V",
        `$RC = ${tidy((r * c) / 1000)}$ s. The slope is $-\\frac{${v}}{${tidy((r * c) / 1000)}}$ V/s, and after ${time} s this gives $${tidy(ramp)}$ V.`,
      ),
      choice(
        rand,
        "A sine goes into an integrator. You double its frequency, and keep its height. What happens to the output?",
        [
          "It becomes half as high",
          "It becomes twice as high",
          "It becomes a triangle",
          "Its height stays the same",
        ],
        "The integral of $\\sin\\omega t$ is $-\\frac{1}{\\omega}\\cos\\omega t$. In a differentiator the output would be twice as high.",
      ),
      sort(
        rand,
        "Which circuit makes it?",
        {
          Integrator: ["A square into a triangle", "A step into a ramp"],
          Differentiator: ["A triangle into a square", "A ramp into a step"],
          "Summing amplifier": ["The average of three voltages"],
        },
        "The integrator adds up over the time. The differentiator shows how fast something changes.",
      ),
    ];
  },
  written: [
    (rand) => {
      const vm = rand.of([20, 40, 80]);
      const t1 = rand.of([0.5, 1]);
      const r = rand.of([100, 200]);
      const rc = r * 1e-4;
      const slope = vm / 1000 / rc;
      const low = slope * t1;
      const times = tidy(slope) === 1 ? "" : tidy(slope);
      return {
        ask: `An integrator has $R$ = ${r} kΩ and $C$ = 0.1 µF, and its capacitor is empty. The input is +${vm} mV from 0 to ${t1} s, and −${vm} mV from ${t1} s to ${2 * t1} s. Find $V_o(t)$ and draw it.`,
        guide: [
          [
            1,
            "At the virtual ground: $\\frac{V_{in}}{R} = -C\\frac{dV_o}{dt}$, so $V_o = -\\frac{1}{RC}\\int V_{in}\\,dt$",
          ],
          [1, `$RC = ${r} \\times 10^3 \\times 10^{-7} = ${tidy(rc)}$ s`],
          [
            1,
            `From 0 to ${t1} s: $V_o = -\\frac{${vm / 1000}}{${tidy(rc)}}t = -${times}t$ V`,
          ],
          [1, `At ${t1} s: $V_o = -${tidy(low)}$ V`],
          [
            1,
            `From ${t1} s to ${2 * t1} s: $V_o = -${tidy(low)} + ${times}(t - ${t1})$ V, and it ends at 0`,
          ],
          [1, "The drawing: a V below the time axis, with its values"],
        ],
        figure: { label: "The integrator.", draw: integrator },
      };
    },
    () => ({
      ask: "Draw a difference amplifier with one op-amp and derive its output. When does it become a subtractor? What does an instrumentation amplifier do better?",
      guide: [
        [1, "The circuit with $R_1$, $R_2$, $R_3$ and $R_4$"],
        [
          1,
          "Plus input: $V_+ = \\frac{R_4}{R_3 + R_4}V_2$. Minus input: $\\frac{V_1 - V_-}{R_1} = \\frac{V_- - V_o}{R_2}$, with $V_- = V_+$",
        ],
        [
          1,
          "$V_o = \\left(1 + \\frac{R_2}{R_1}\\right)\\frac{R_4}{R_3 + R_4}V_2 - \\frac{R_2}{R_1}V_1$. For $\\frac{R_2}{R_1} = \\frac{R_4}{R_3}$ it is $\\frac{R_2}{R_1}(V_2 - V_1)$",
        ],
        [1, "With four equal resistors $V_o = V_2 - V_1$, a subtractor"],
        [
          1,
          "The instrumentation amplifier has a very high input resistance, a high CMRR, and one resistor sets its gain",
        ],
      ],
      figure: { label: "The difference amplifier.", draw: difference },
    }),
  ],
  past: {
    test: [
      "1fbd69af-e66e-46b8-8c32-c2d840bd0414",
      "3470ad56-cdb7-429a-9a2e-0fa918df306c",
    ],
    final: [
      "c947e898-eadd-42cf-b8e7-21ad3b006fbc",
      "dc650481-836c-46a9-bf41-803564ebfc68",
      "102f50a4-980c-4b98-8258-24d8d5cfd87c",
      "34cad90e-9795-435f-87d9-e2d1a42337c2",
      "39a704b6-b74c-4122-b1d9-2a6d7bb1bfe1",
      "8597b4c3-13f4-41ef-9321-8320b5cb6033",
    ],
  },
};
export default lesson;
