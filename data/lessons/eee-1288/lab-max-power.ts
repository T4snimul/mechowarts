import {
  dot,
  graph,
  line,
  placeIn,
  source,
  text,
  type Graph,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { besideDown, inside, pot, tidy } from "./parts-eee-me-lab";

/** The Thevenin values of the network, in V and kΩ. */
const [volts, inner] = [4.12, 4.1];
const power = (r: number) => (volts / (inner + r)) ** 2 * r;

const hill: Graph = {
  at: [110, 60, 500, 280],
  x: [0, 12],
  y: [0, 1.3],
  xName: "R_L (kΩ)",
  yName: "P_L (mW)",
  xMarks: [2, 4, 6, 8],
  yMarks: [0.5, 1],
};
const on = placeIn(hill);
/** What the meters gave: volts times milliamperes at each load. */
const points = [
  [1, 0.64],
  [2, 0.9],
  [3, 1.01],
  [4.1, 1.03],
  [6, 1.0],
  [10, 0.85],
];
const parts: Graph = {
  at: [110, 60, 500, 280],
  x: [0, 12],
  y: [0, 4.6],
  xName: "R_L (kΩ)",
  yName: "",
  xMarks: [2, 4, 6, 8],
};
const at = placeIn(parts);
const shares: Graph = { ...parts, y: [0, 115], yMarks: [50, 100] };
const place = placeIn(shares);

const lesson: Lesson = {
  id: "lab-max-power",
  course: "EEE 1288",
  title: "Maximum power transfer",
  topics: ["Verification of the maximum power transfer theorem"],
  asked:
    "It is on the present list and in the older manual. A lab quiz asked for the theorem, and gave a voltage and a load to work with.",
  recap: "board",
  stages: {
    circuit: {
      label:
        "The network of the Thevenin experiment with 10 volts, 4.7, 3.3 and 2.2 kilo ohms. Now the load is a variable resistor, with an ammeter in series and a voltmeter across it.",
      draw: [
        inside(),
        source(470, 100, 90, "mA", { part: "amp", tone: "action" }),
        line(560, 100, 570, 100),
        pot(570, 100, 230, "", { part: "load" }),
        text(530, 270, "R_L", { part: "load", at: "end" }),
        besideDown(570, 158, 272, 70, { part: "volt", tone: "action" }),
        line(470, 330, 570, 330),
      ],
    },
    both: {
      label:
        "Voltage and current of the load against its resistance. The voltage rises from 0 towards 4.12 volts. The current falls from 1 milliampere towards 0.",
      draw: [
        graph({
          ...parts,
          curves: [
            {
              f: (r) => (volts * r) / (inner + r),
              part: "volt",
              tone: "action",
            },
            { f: (r) => (4 * volts) / (inner + r), part: "amp" },
          ],
        }),
        text(at(10, 0)[0], at(0, 3.55)[1], "voltage", {
          part: "volt",
          tone: "action",
        }),
        text(at(10, 0)[0], at(0, 0.6)[1], "current", { part: "amp" }),
      ],
    },
    hill: {
      label:
        "Power of the load against its resistance. It climbs quickly, has its top of 1.03 milliwatts at 4.1 kilo ohms, and falls slowly after that.",
      draw: [
        graph({
          ...hill,
          curves: [{ f: power, part: "curve", tone: "action" }],
        }),
        points.map(([r, p]) => dot(...on(r, p), { part: "points" })),
        line(...on(inner, 0), ...on(inner, power(inner)), {
          part: "top",
          dashed: true,
        }),
        text(on(inner, 0)[0], on(0, 1.17)[1], "R_L = R_{Th}", { part: "top" }),
      ],
    },
    shares: {
      label:
        "Two curves against the load, in percent. The power has its top at 4.1 kilo ohms. The efficiency of the Thevenin circuit climbs all the time, and is exactly 50 percent there.",
      draw: [
        graph({
          ...shares,
          curves: [
            { f: (r) => (100 * r) / (inner + r), part: "eta" },
            {
              f: (r) => (100 * power(r)) / power(inner),
              part: "p",
              tone: "action",
            },
          ],
        }),
        text(place(10, 0)[0], place(0, 104)[1], "power", {
          part: "p",
          tone: "action",
        }),
        text(place(10, 0)[0], place(0, 55)[1], "efficiency", { part: "eta" }),
        line(...place(inner, 0), ...place(inner, 100), {
          part: "p eta",
          dashed: true,
        }),
        dot(...place(inner, 50), { part: "eta" }),
        text(place(0, 0)[0] + 16, place(0, 112)[1], "%", { at: "start" }),
      ],
    },
    table: {
      head: ["$R_L$", "$V_L$", "$I_L$", "$P_L$"],
      rows: [
        ["1 kΩ", "0.80 V", "0.80 mA", "0.64 mW"],
        ["2 kΩ", "1.35 V", "0.67 mA", "0.90 mW"],
        ["3 kΩ", "1.74 V", "0.58 mA", "1.01 mW"],
        ["4.1 kΩ", "2.06 V", "0.50 mA", "1.03 mW"],
        ["6 kΩ", "2.44 V", "0.41 mA", "1.00 mW"],
        ["10 kΩ", "2.92 V", "0.29 mA", "0.85 mW"],
      ],
    },
    board: {
      points: [
        "Most power when $R_L = R_{Th}$",
        "$P_{max} = \\dfrac{V_{Th}^2}{4R_{Th}}$",
        "There $V_L = V_{Th}/2$, and the efficiency is 50%",
        "Good for signals, bad for power lines",
        "$P_L = V_LI_L = I_L^2R_L = V_L^2/R_L$",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "Which load takes the most?",
      lines: [
        {
          say: "This is the network from the Thevenin experiment. Now the load is a variable resistor, and we ask at which value it gets the most power.",
          cue: "circuit:net,load",
        },
        {
          say: "Power is voltage times current. So look at both while you turn the knob.",
          cue: "circuit:load,amp,volt",
          formula: "P_L = V_L \\times I_L",
        },
        {
          say: "A very small load lets a big current flow, but has nearly no voltage. So its power is small.",
          cue: "both:amp",
        },
        {
          say: "A very big load has nearly the whole voltage, but takes almost no current. Its power is small as well.",
          cue: "both:volt",
        },
        {
          say: "Somewhere between them there must be a top.",
          cue: "hill:curve",
        },
      ],
    },
    {
      id: "where",
      title: "Where the top is",
      lines: [
        {
          say: "The load sits in series with the Thevenin resistance. That gives the current, and the current squared gives the power.",
          cue: "hill:curve",
          formula: "P_L = \\left(\\dfrac{V_{Th}}{R_{Th} + R_L}\\right)^2 R_L",
        },
        {
          say: "Set its slope to zero, and only one answer is left: the load is as big as the Thevenin resistance.",
          cue: "hill:top",
          formula: "R_L = R_{Th} = 4.1\\text{ kΩ}",
        },
        {
          say: "Then the voltage is shared in halves. Half of it squared, over the resistance, gives the maximum.",
          cue: "hill:top",
          formula:
            "\\dfrac{V_{Th}^2}{4R_{Th}} = \\dfrac{4.12^2}{4 \\times 4.1} = 1.04\\text{ mW}",
        },
      ],
      stop: {
        question:
          "Your source has $V_{Th}$ = 8 V. You turn the load to maximum power. What does the voltmeter across the load show?",
        say: "Your source has a Thevenin voltage of eight volts. You turn the load to maximum power. What does the voltmeter across the load show?",
        choices: ["8 V", "4 V", "2 V", "It depends on the resistance"],
        answer: 1,
        because:
          "At the top both resistances are equal, so they share the voltage: 4 V each. You can use this to find the point quickly.",
      },
    },
    {
      id: "work",
      title: "In the lab",
      lines: [
        {
          say: "Set the load to one kilo ohm. For that, take it out of the circuit and measure it with the ohmmeter.",
          cue: "circuit:load",
          formula: "",
        },
        {
          say: "Then read voltage and current, and multiply. Volts times milliamperes give milliwatts.",
          cue: "table:1",
          formula: "0.80 \\times 0.80 = 0.64\\text{ mW}",
        },
        {
          say: "Go on in steps. The power climbs up to four point one kilo ohms, and then falls again.",
          cue: "table:6",
          formula: "2.06 \\times 0.50 = 1.03\\text{ mW}",
        },
        {
          say: "The top is very flat. At three or at six kilo ohms you lose only three percent, so take many points close to it.",
          cue: "hill:points,curve",
          formula: "",
        },
      ],
    },
    {
      id: "cost",
      title: "Most power is not best efficiency",
      lines: [
        {
          say: "At the top, the inner resistance takes as much power as the load. Only half arrives.",
          cue: "shares:p,eta",
          formula: "\\eta = \\dfrac{R_L}{R_{Th} + R_L} = 50\\%",
        },
        {
          say: "A bigger load gets less power, but a better part of it. So a power line works with loads far bigger than its own resistance.",
          cue: "shares:eta",
        },
        {
          say: "Where a signal is weak, the power counts more. An antenna is matched to its receiver, and a solar panel is held at its best point.",
          cue: "shares:p",
        },
      ],
      stop: {
        question:
          "Why does nobody run a power station at the point of maximum power transfer?",
        choices: [
          "The voltage would be too high there",
          "The current would be zero there",
          "Half of the power would be lost inside, and the voltage would halve",
          "The theorem holds only for alternating current",
        ],
        answer: 2,
        because:
          "At this point the source and the line heat up with as much power as the customers get. A grid wants efficiency and a steady voltage.",
      },
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Say the condition, and write the formula for the maximum.",
          cue: "board:2",
        },
        {
          say: "Know what holds at that point: half the voltage, and an efficiency of fifty percent.",
          cue: "board:3",
        },
        {
          say: "And name one use where matching is good, and one where it is bad.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const v = rand.of([6, 8, 10, 12]);
    const r = rand.of([2, 4, 5]);
    const [r1, r2, r3] = rand.of([
      [6, 3, 4],
      [4, 4, 1],
      [3, 6, 2],
      [2, 2, 5],
    ] as const);
    const match = r3 + (r1 * r2) / (r1 + r2);
    const [vl, il] = rand.of([
      [2.4, 0.6],
      [3.1, 1.2],
      [1.8, 0.9],
      [4.5, 0.75],
    ] as const);
    const other = rand.of([1, 3, 8]);
    const times = rand.of([3, 4, 9]);
    return [
      number(
        `A supply of 12 V feeds ${r1} kΩ to a node, and ${r2} kΩ go from the node to b. From the node, ${r3} kΩ lead to a. Which load between a and b gets the most power?`,
        match,
        "kΩ",
        `The load has to be $R_{Th} = ${r3} + ${r1} \\parallel ${r2} = ${tidy(match)}$ kΩ.`,
      ),
      number(
        `A source has $V_{Th}$ = ${v} V and $R_{Th}$ = ${r} kΩ. How much power can a load take at most?`,
        (v * v) / (4 * r),
        "mW",
        `$\\dfrac{V_{Th}^2}{4R_{Th}} = \\dfrac{${v}^2}{4 \\times ${r}} = ${tidy((v * v) / (4 * r))}$ mW.`,
      ),
      number(
        `A source has $V_{Th}$ = ${v} V and $R_{Th}$ = ${r} kΩ. How much power does a load of ${other} kΩ take?`,
        (v / (r + other)) ** 2 * other,
        "mW",
        `$I = ${v}/(${r} + ${other}) = ${tidy(v / (r + other), 3)}$ mA, and $I^2R_L = ${tidy((v / (r + other)) ** 2 * other)}$ mW. That is below the maximum of ${tidy((v * v) / (4 * r))} mW.`,
        3,
      ),
      number(
        `On a load you read ${vl} V and ${il} mA. Which power does it take?`,
        vl * il,
        "mW",
        `$${vl} \\times ${il} = ${tidy(vl * il)}$ mW.`,
      ),
      number(
        `The load is ${times} times as big as the Thevenin resistance. Which part of the power reaches the load, in percent?`,
        (100 * times) / (times + 1),
        "%",
        `$\\eta = R_L/(R_{Th} + R_L) = ${times}/${times + 1} = ${tidy((100 * times) / (times + 1), 1)}$%.`,
      ),
      choice(
        rand,
        "The load is fixed at 8 Ω. You may choose the inner resistance of the amplifier. Which one gives the load the most power?",
        ["As close to zero as possible", "8 Ω", "16 Ω", "As big as possible"],
        "The theorem holds when the source is fixed and the load is chosen. Here it is the other way: every inner ohm only takes power away.",
      ),
      sort(
        rand,
        "Is the load matched to the source here, or much bigger than it?",
        {
          Matched: [
            "An antenna and its receiver",
            "A stage for a very weak signal",
          ],
          "Much bigger": ["A house on the mains", "A lamp on a car battery"],
        },
        "Weak signals need all the power there is. Where energy is sold or stored, the loss inside must be small.",
      ),
      order(
        rand,
        "Find the point of maximum power with a variable resistor. In which order?",
        [
          "Set the resistor outside the circuit and measure it",
          "Put it in as the load",
          "Read voltage and current",
          "Repeat with other values, and work out every power",
          "Plot the powers against the load and find the top",
        ],
        "The resistance is measured outside, because the rest of the network would lie in parallel. The top only shows once there are many points.",
      ),
    ];
  },
  viva: [
    {
      ask: "State the maximum power transfer theorem.",
      say: "A load takes the most power from a linear direct current network when its resistance is equal to the Thevenin resistance of the network.",
    },
    {
      ask: "Prove it in a few words.",
      say: "Write the power of the load with the Thevenin circuit, and set its derivative by the load to zero. What remains is: load equals Thevenin resistance.",
    },
    {
      ask: "How big is the efficiency at that point?",
      say: "Fifty percent in the Thevenin circuit. In the real network it can be even lower, because its own resistors burn power too.",
    },
    {
      ask: "Then why do we use it at all?",
      say: "When a signal is weak, we want all the power that we can get, for example from an antenna. Efficiency doesn't matter there.",
    },
    {
      ask: "How do you find the point without a graph?",
      say: "Turn the load until its voltage is half of the open voltage. There it is equal to the Thevenin resistance.",
    },
    {
      ask: "What happens to the power when the load is twice too big?",
      say: "It falls only to eight ninths of the maximum. The top of the curve is flat.",
    },
    {
      ask: "Which condition holds for alternating current?",
      say: "The load has to be the complex conjugate of the source impedance. The resistances are equal, and the reactances cancel.",
    },
    {
      ask: "How is a wattmeter connected?",
      say: "Its current coil goes in series with the load, and its voltage coil in parallel to it.",
    },
    {
      ask: "The three formulas for the power give slightly different values. Why?",
      say: "Each uses two of the three readings, and every reading has its own small error. With exact values they are the same.",
    },
    {
      ask: "Does the current also have its maximum there?",
      say: "No. The current is biggest when the load is zero, and the voltage is biggest when the load is open. Only their product has its top there.",
    },
  ],
};
export default lesson;
