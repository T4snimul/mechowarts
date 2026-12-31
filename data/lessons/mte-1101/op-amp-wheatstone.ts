import { arrow, box, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { inverter, noise } from "../eee-2187/parts-opamps";
import { bridge, changes, trace } from "./parts-mte-a";
import { opAmpCircuit, tidy } from "./parts-mte1101-b";

/** The tiny, noisy signal of a sensor becomes a clean one of some volts. */
const signal = [
  text(95, 60, "sensor", { part: "small" }),
  trace(
    (t) => [15 + t * 160, 210 - 9 * Math.sin(4 * Math.PI * t) - 9 * noise(t)],
    0,
    1,
    { part: "small" },
    160,
  ),
  text(95, 350, "2 mV", { part: "small", tone: "action" }),
  arrow(185, 210, 226, 210, { part: "small" }),
  box(230, 140, 200, 140, ["signal", "conditioning"], {
    part: "condition",
    tone: "action",
  }),
  arrow(434, 210, 476, 210, { part: "clean" }),
  text(575, 60, "computer", { part: "clean" }),
  trace((t) => [490 + t * 170, 210 - 95 * Math.sin(4 * Math.PI * t)], 0, 1, {
    part: "clean",
    tone: "action",
  }),
  text(575, 350, "5 V", { part: "clean", tone: "action" }),
];

const plain = bridge(["R_1", "R_2", "R_3", "R_4"]);
const gauge = [
  bridge(["R", "R + ΔR", "R", "R"]),
  changes(240, 295, { part: "b left" }),
];

const lesson: Lesson = {
  id: "op-amp-wheatstone",
  course: "MTE 1101",
  title: "Wheatstone bridge and op-amp: making a signal ready",
  topics: ["Op-amps", "Wheatstone bridge"],
  asked:
    "The final of 2021 asked it twice, for 3 marks each: why a signal needs conditioning, and the PD and PI circuits with an op-amp. No paper in the bank has asked for the bridge alone.",
  recap: "write",
  stages: {
    signal: {
      label:
        "The signal of a sensor is small and noisy, about 2 millivolts. Signal conditioning turns it into a clean one of 5 volts for the computer.",
      draw: signal,
    },
    units: {
      head: ["Unit", "Its job"],
      rows: [
        ["Bridge", "resistance change to voltage"],
        ["Op-amp", "makes a weak signal bigger"],
        ["Filter", "takes noise out"],
        ["ADC", "analog to digital"],
        ["Zener, fuse", "protects the input"],
      ],
    },
    bridge: {
      label:
        "A Wheatstone bridge: R1 above R2 on the left, R3 above R4 on the right, both across the supply. The meter joins their middles.",
      draw: plain,
    },
    gauge: {
      label:
        "The same bridge with four equal resistors. The lower left one is a sensor and changes by delta R.",
      draw: gauge,
    },
    inverting: {
      label:
        "Inverting amplifier: the input goes through R1 to the minus input, R2 leads back from the output, and the plus input is on ground.",
      draw: inverter({ fronts: [["R", "R_1"]], back: ["R", "R_2"] }),
    },
    plus: {
      label:
        "Non-inverting amplifier: the input goes to the plus input. R1 joins the minus input to ground, and R2 leads back from the output.",
      draw: opAmpCircuit("plus"),
    },
    difference: {
      label:
        "Differential amplifier: V a goes through R1 to the minus input, V b through another R1 to the plus input. One R2 is the feedback, the other one goes from the plus input to ground.",
      draw: opAmpCircuit("difference"),
    },
    pd: {
      label:
        "PD controller: a capacitor C1 lies in parallel with R1 at the input, and R2 is the feedback.",
      draw: opAmpCircuit("pd"),
    },
    pi: {
      label:
        "PI controller: R1 at the input, and R2 in series with a capacitor C2 as the feedback.",
      draw: opAmpCircuit("pi"),
    },
    write: {
      steps: [
        "Why conditioning: too small, noisy, wrong kind, may be too large",
        "Bridge: zero when $R_1/R_2 = R_3/R_4$",
        "One sensor arm: $V_o \\approx \\dfrac{V_s}{4}\\dfrac{\\Delta R}{R}$",
        "Gain: $-R_2/R_1$ inverting, $1 + R_2/R_1$ non-inverting",
        "PD: $C$ beside $R_1$. PI: $C$ in series with $R_2$",
      ],
    },
  },
  scenes: [
    {
      id: "why",
      title: "Too small to read",
      lines: [
        {
          say: "Glue a strain gauge on a steel beam. A load changes its resistance by less than one percent. No computer can read that.",
          cue: "signal:small",
        },
        {
          say: "So the signal has to be prepared: made bigger, cleaned of noise, and brought into the right form. That is signal conditioning.",
          cue: "signal:condition,clean",
        },
        {
          say: "Each job has its unit. A bridge turns a resistance into a voltage, an op-amp makes it bigger, and a filter takes the noise out.",
          cue: "units:3",
        },
        {
          say: "Then an ADC makes numbers of it, and a Zener diode or a fuse protects the input.",
          cue: "units",
        },
      ],
    },
    {
      id: "bridge",
      title: "The Wheatstone bridge",
      lines: [
        {
          say: "A bridge is two voltage dividers side by side, on the same supply.",
          cue: "bridge:left,right,supply",
        },
        {
          say: "The meter sits between their middles. So it shows only the difference of the two.",
          cue: "bridge:meter",
        },
        {
          say: "When both sides divide in the same ratio, there is no difference. The meter shows zero, and the bridge is balanced.",
          cue: "bridge:left,right",
          formula: "\\dfrac{R_1}{R_2} = \\dfrac{R_3}{R_4}",
        },
        {
          say: "So three known resistors tell you the fourth. The supply voltage doesn't matter for that.",
          cue: "bridge:b",
          formula: "R_2 = R_1\\,\\dfrac{R_4}{R_3}",
        },
      ],
      stop: {
        question:
          "A bridge is balanced with $R_1 = 100$ Ω, $R_3 = 200$ Ω and $R_4 = 300$ Ω. How big is $R_2$?",
        say: "A bridge is balanced. R one has one hundred ohms, R three has two hundred, and R four has three hundred. How big is R two?",
        choices: ["67 Ω", "150 Ω", "400 Ω", "600 Ω"],
        answer: 1,
        because:
          "On the right, the lower resistor is 1.5 times the upper one. The left side needs the same ratio: $1.5 \\times 100 = 150$ Ω.",
      },
    },
    {
      id: "sensor",
      title: "A sensor in one arm",
      lines: [
        {
          say: "Now one arm is the sensor. At rest all four are equal, and the meter shows zero.",
          cue: "gauge",
        },
        {
          say: "The load changes the sensor by delta R. The balance is lost, and the output grows with the change.",
          cue: "gauge:b,meter",
          formula: "V_o \\approx \\dfrac{V_s}{4}\\,\\dfrac{\\Delta R}{R}",
        },
        {
          say: "Take ten volts and a gauge of one hundred twenty ohms. A change of zero point six ohms gives only twelve and a half millivolts.",
          text: "Take 10 V and a gauge of 120 Ω. A change of 0.6 Ω gives only 12.5 mV.",
          cue: "gauge:b,meter,supply",
          formula:
            "\\dfrac{10}{4} \\times \\dfrac{0.6}{120} = 0.0125\\ \\text{V}",
        },
      ],
    },
    {
      id: "amp",
      title: "The op-amp makes it bigger",
      lines: [
        {
          say: "An op-amp has two inputs, minus and plus. Its own gain is huge, so here we lead a part of the output back to the minus input.",
          cue: "inverting:amp,back,out",
        },
        {
          say: "Two rules are enough. No current flows into the inputs, and with this feedback both inputs have the same voltage.",
          cue: "inverting:node,ground",
          formula: "i_- = i_+ = 0, \\quad V_- = V_+",
        },
        {
          say: "So the current through R one goes on through R two. The two resistors set the gain, and the sign turns around.",
          cue: "inverting:in,back,i",
          formula: "V_o = -\\dfrac{R_2}{R_1}\\,V_{in}",
        },
        {
          say: "Give the signal to the plus input, and the sign stays.",
          cue: "plus:in,out",
          formula: "V_o = \\left(1 + \\dfrac{R_2}{R_1}\\right)V_{in}",
        },
        {
          say: "For a bridge, take the differential amplifier. It gets both middles, and makes only their difference bigger.",
          cue: "difference:in,out",
          formula: "V_o = \\dfrac{R_2}{R_1}\\,(V_b - V_a)",
        },
      ],
      stop: {
        question:
          "An inverting amplifier has $R_1 = 2$ kΩ and $R_2 = 50$ kΩ. The input is 0.1 V. What is the output?",
        say: "An inverting amplifier has two kilo ohms for R one and fifty kilo ohms for R two. The input is zero point one volts. What is the output?",
        choices: ["2.5 V", "−2.5 V", "2.6 V", "−0.004 V"],
        answer: 1,
        because:
          "The gain is $-50/2 = -25$. So the output is $-25 \\times 0.1 = -2.5$ V. A gain of 26 with a plus belongs to the non-inverting circuit.",
      },
    },
    {
      id: "controllers",
      title: "PD and PI with an op-amp",
      lines: [
        {
          say: "Add a capacitor, and the op-amp becomes a controller. For P D it lies beside R one, and lets fast changes through.",
          text: "Add a capacitor, and the op-amp becomes a controller. For PD it lies beside $R_1$, and lets fast changes through.",
          cue: "pd:cap,r1",
          formula:
            "V_o = -\\dfrac{R_2}{R_1}V_{in} - R_2C_1\\dfrac{dV_{in}}{dt}",
        },
        {
          say: "For P I it sits in the feedback, in series with R two. It collects charge, so it adds up the past.",
          text: "For PI it sits in the feedback, in series with $R_2$. It collects charge, so it adds up the past.",
          cue: "pi:cap,r2",
          formula:
            "V_o = -\\dfrac{R_2}{R_1}V_{in} - \\dfrac{1}{R_1C_2}\\!\\int\\! V_{in}\\,dt",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Say why a signal needs conditioning, and name a unit for each reason.",
          cue: "write:1",
        },
        {
          say: "Draw the bridge as two dividers with the meter in the middle, and write when it is zero.",
          cue: "write:2",
        },
        {
          say: "With one sensor arm, the output is a quarter of the supply times the relative change.",
          cue: "write:3",
        },
        {
          say: "Learn the two gains, and don't lose the minus of the inverting one.",
          cue: "write:4",
        },
        {
          say: "And know where the capacitor sits: at the input for P D, in the feedback for P I.",
          text: "And know where the capacitor sits: at the input for PD, in the feedback for PI.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const top = rand.of([100, 120, 200]);
    const [r3, r4] = rand.of([
      [100, 150],
      [200, 250],
      [400, 300],
    ]);
    const supply = rand.of([5, 8, 10]);
    const rest = rand.of([120, 350]);
    const change = rand.of([0.3, 0.6, 0.9]);
    const r1 = rand.of([1, 2, 5]);
    const gain = rand.of([10, 20, 40]);
    const small = rand.of([0.05, 0.1, 0.15]);
    const r2 = rand.of([90, 180, 450]);
    const low = rand.of([2, 5, 10]);
    return [
      number(
        `A Wheatstone bridge has $R_1$ above $R_2$ on the left, and $R_3$ above $R_4$ on the right. It is balanced with $R_1 = ${top}$ Ω, $R_3 = ${r3}$ Ω and $R_4 = ${r4}$ Ω. How big is $R_2$?`,
        (top * r4) / r3,
        "Ω",
        `$R_1/R_2 = R_3/R_4$, so $R_2 = ${top} \\times \\dfrac{${r4}}{${r3}} = ${tidy((top * r4) / r3)}$ Ω.`,
      ),
      number(
        `Four arms of ${rest} Ω form a bridge with a supply of ${supply} V. One of them is a strain gauge, and it changes by ${change} Ω. About how big is the output, in mV?`,
        (supply / 4) * (change / rest) * 1000,
        "mV",
        `$V_o \\approx \\dfrac{${supply}}{4} \\times \\dfrac{${change}}{${rest}}$ V $= ${tidy((supply / 4) * (change / rest) * 1000, 3)}$ mV. One changing arm gives a quarter.`,
        3,
      ),
      number(
        `An inverting amplifier has $R_1 = ${r1}$ kΩ and $R_2 = ${r1 * gain}$ kΩ. The input is ${small} V. What is the output, with its sign?`,
        -gain * small,
        "V",
        `$V_o = -\\dfrac{${r1 * gain}}{${r1}} \\times ${small} = ${tidy(-gain * small)}$ V.`,
      ),
      number(
        `A non-inverting amplifier has $R_1 = ${low}$ kΩ to ground and $R_2 = ${r2}$ kΩ as feedback. What is its gain?`,
        1 + r2 / low,
        "",
        `$1 + \\dfrac{R_2}{R_1} = 1 + \\dfrac{${r2}}{${low}} = ${1 + r2 / low}$. The 1 is easy to forget.`,
        0.5,
      ),
      sort(
        rand,
        "PD or PI controller?",
        {
          PD: [
            "The capacitor lies in parallel with the input resistor",
            "It answers to how fast the input changes",
          ],
          PI: [
            "The capacitor is in series with the feedback resistor",
            "It adds up the input over time",
          ],
        },
        "A capacitor at the input lets changes through, which gives the derivative. In the feedback it is charged by the input current, which gives the integral.",
      ),
      order(
        rand,
        "A crane has to stop before it lifts too much. Follow the signal from the load to the decision.",
        [
          "The load stretches the strain gauge",
          "The bridge turns the new resistance into millivolts",
          "The op-amp makes volts out of the millivolts",
          "The ADC turns the voltage into a number",
          "The controller compares the number with the limit",
        ],
        "Sense, turn into a voltage, make it bigger, turn it into a number, then decide.",
      ),
      choice(
        rand,
        "A bridge of four different resistors is balanced. Which change keeps it balanced?",
        [
          "The supply voltage is doubled",
          "$R_2$ is doubled",
          "$R_1$ and $R_4$ are doubled",
          "$R_1$ and $R_2$ change places",
        ],
        "The balance needs only equal ratios, $R_1/R_2 = R_3/R_4$. The supply is not in it. Doubling $R_1$ and $R_4$ makes the left ratio twice and the right ratio half as big.",
      ),
    ];
  },
  written: [
    (rand) => {
      const supply = rand.of([5, 10]);
      const change = rand.of([0.24, 0.48, 0.6]);
      const out = (supply / 4) * (change / 120) * 1000;
      const gain = rand.of([200, 250, 400]);
      return {
        ask: `(i) Why does the signal of a sensor need conditioning? (ii) A strain gauge of 120 Ω is one arm of a bridge, and the other three arms have 120 Ω each. The supply is ${supply} V. Draw the bridge and find its output when the gauge changes by ${change} Ω. (iii) How big is the signal behind a differential amplifier with $R_1 = 1$ kΩ and $R_2 = ${gain}$ kΩ?`,
        guide: [
          [
            1.5,
            "Too small for the next stage, full of noise, or of the wrong kind: a resistance has to become a voltage, and an analog signal digital. Too large signals need protection",
          ],
          [
            1,
            "Bridge: two dividers across the supply, the meter between their middles",
          ],
          [
            1.5,
            `$V_o \\approx \\dfrac{V_s}{4}\\dfrac{\\Delta R}{R} = \\dfrac{${supply}}{4} \\times \\dfrac{${change}}{120} = ${tidy(out)}$ mV`,
          ],
          [
            1,
            `$V = \\dfrac{R_2}{R_1} \\times ${tidy(out)}$ mV $= ${gain} \\times ${tidy(out)}$ mV $= ${tidy((gain * out) / 1000, 3)}$ V`,
          ],
        ],
        figure: {
          label:
            "A bridge with four equal arms. The lower left one is the gauge.",
          draw: gauge,
        },
      };
    },
    (rand) => {
      const kp = rand.of([2, 3, 5]);
      const ki = rand.of([4, 5, 10]);
      return {
        ask: `Draw a PI controller with one op-amp, and derive its output. Choose $R_2$ and $C_2$ for $K_p = ${kp}$ and $K_i = ${ki}$ per second, when $R_1 = 100$ kΩ.`,
        guide: [
          [
            1,
            "Circuit: $R_1$ to the minus input, $R_2$ and $C_2$ in series as feedback, plus input on ground",
          ],
          [
            1,
            "The minus input stays at 0 V, so the current is $i = V_{in}/R_1$, and it flows on through $R_2$ and $C_2$",
          ],
          [
            1,
            "$V_o = -\\left(\\dfrac{R_2}{R_1}V_{in} + \\dfrac{1}{R_1C_2}\\int V_{in}\\,dt\\right)$, so $K_p = \\dfrac{R_2}{R_1}$ and $K_i = \\dfrac{1}{R_1C_2}$",
          ],
          [
            1,
            `$R_2 = ${kp} \\times 100 = ${kp * 100}$ kΩ, and $C_2 = \\dfrac{1}{10^5 \\times ${ki}}$ F $= ${tidy(10 / ki)}$ µF`,
          ],
        ],
        figure: {
          label:
            "PI controller: R1 at the input, R2 in series with C2 in the feedback.",
          draw: opAmpCircuit("pi"),
        },
      };
    },
  ],
  past: {
    test: [],
    final: [
      "aa1db029-d8bc-4fae-b27e-7bfc030796e2",
      "c5fdf3ec-49a8-4fb4-aa21-ac8ee0df4718",
    ],
  },
};
export default lesson;
