import { line, path, resistor, source, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { beside, besideDown, supply, tidy } from "./parts-eee-me-lab";

/** Where a height of the staircase is drawn, for 20 V. */
const high = (volts: number) => 350 - volts * 14.5;

const lesson: Lesson = {
  id: "lab-kvl",
  course: "EEE 1288",
  title: "KVL and the voltage divider in a series circuit",
  topics: ["Verification of Kirchhoff's voltage law"],
  asked:
    "It is on the present list and in the older manual. A lab quiz asked to write down this whole experiment, and to find an unknown source in a loop.",
  recap: "board",
  stages: {
    circuit: {
      label:
        "A supply feeds 1, 4.7 and 10 kilo ohms in one loop, with an ammeter behind the first one. A voltmeter lies across each resistor.",
      draw: [
        supply(110, 120, 200, "V_s", { part: "supply" }),
        resistor(110, 120, 180, "", { part: "r1 r" }),
        text(200, 156, "1 kΩ", { part: "r1 r" }),
        beside(130, 270, 120, -76, { part: "v1 v", tone: "action" }),
        source(290, 120, 110, "mA", { part: "amp" }),
        line(400, 120, 520, 120),
        resistor(520, 120, 200, "4.7 kΩ", {
          down: true,
          other: true,
          part: "r2 r",
        }),
        besideDown(520, 146, 294, 90, { part: "v2 v", tone: "action" }),
        line(110, 320, 210, 320),
        resistor(210, 320, 200, "10 kΩ", { part: "r3 r" }),
        line(410, 320, 520, 320),
        beside(230, 390, 320, 70, { part: "v3 v", tone: "action" }),
        path("M110 120H520V320H110V120", {
          part: "flow",
          only: true,
          moves: true,
        }),
      ],
    },
    stairs: {
      label:
        "The voltage along the loop. The supply lifts it from 0 to 20 volts. Then it steps down by 1.26 volts, by 5.96 volts and by 12.75 volts, back to nearly 0.",
      draw: [
        line(70, 350, 640, 350, { part: "zero" }),
        text(56, 350, "0", { part: "zero", at: "end" }),
        path(`M110 350V${high(20)}H200`, { part: "up" }),
        text(94, 200, "20 V", { part: "up", at: "end" }),
        path(`M200 ${high(20)}L250 ${high(18.74)}H330`, {
          part: "d1 drops",
          tone: "action",
        }),
        text(230, 34, "1.26 V", { part: "d1 drops", at: "start" }),
        path(`M330 ${high(18.74)}L380 ${high(12.75)}H460`, {
          part: "d2 drops",
          tone: "action",
        }),
        text(372, 110, "5.96 V", { part: "d2 drops", at: "start" }),
        path(`M460 ${high(12.75)}L510 350H600`, {
          part: "d3 drops",
          tone: "action",
        }),
        text(504, 240, "12.75 V", { part: "d3 drops", at: "start" }),
        text(225, high(18) + 40, "1 kΩ", { part: "d1", at: "middle" }),
        text(350, 250, "4.7 kΩ", { part: "d2", at: "middle" }),
        text(420, 320, "10 kΩ", { part: "d3", at: "middle" }),
      ],
    },
    volts: {
      head: ["$V_s$", "$V_1$", "$V_2$", "$V_3$", "Sum"],
      rows: [
        ["4", "0.25", "1.19", "2.55", "3.99"],
        ["8", "0.51", "2.39", "5.09", "7.99"],
        ["12", "0.76", "3.58", "7.65", "11.99"],
        ["16", "1.01", "4.77", "10.20", "15.98"],
        ["20", "1.26", "5.96", "12.75", "19.97"],
      ],
    },
    rule: {
      head: ["At 20 V", "Measured", "By the rule"],
      rows: [
        ["0.99 kΩ", "1.26 V", "1.27 V"],
        ["4.65 kΩ", "5.96 V", "5.98 V"],
        ["9.92 kΩ", "12.75 V", "12.75 V"],
        ["Current", "1.28 mA", "1.29 mA"],
      ],
    },
    order: {
      steps: [
        "Measure $R_1$, $R_2$ and $R_3$ alone",
        "Build the loop, with the ammeter in it",
        "Set the supply to 4 V",
        "Read $I$, then $V_1$, $V_2$ and $V_3$",
        "Add the three, and compare with $V_s$",
        "Repeat at 8, 12, 16 and 20 V",
      ],
    },
    board: {
      points: [
        "KVL: around a closed loop, $\\Sigma V = 0$",
        "$V_s = V_1 + V_2 + V_3$",
        "Series: one current, $R_T = R_1 + R_2 + R_3$",
        "Divider: $V_x = V_s\\,\\dfrac{R_x}{R_T}$",
        "The biggest resistor takes the most",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "Up once, down three times",
      lines: [
        {
          say: "Think of voltage as height. The supply lifts the charge up by twenty volts.",
          cue: "stairs:up,zero",
        },
        {
          say: "Each resistor lets it fall a part of the way. After the last one it is back at the bottom.",
          cue: "stairs:drops,zero",
        },
        {
          say: "So around a closed loop, all rises and all drops add up to zero. That is Kirchhoff's voltage law.",
          cue: "stairs:up,drops,zero",
          formula: "V_s - V_1 - V_2 - V_3 = 0",
        },
      ],
    },
    {
      id: "circuit",
      title: "The circuit",
      lines: [
        {
          say: "Three resistors stand in one loop with the supply and the ammeter. There is only one way, so the same current runs through all.",
          cue: "circuit:r,amp,flow",
          formula: "0.99 + 4.65 + 9.92 = 15.56\\text{ kΩ}",
        },
        {
          say: "One multimeter is enough for the voltages. Put it across the first resistor, then the second, then the third.",
          cue: "circuit:v,r",
        },
        {
          say: "Keep the red lead on the side where the current comes in. Turned around, the meter shows a minus, and your sum goes wrong.",
          cue: "circuit:v1,r1",
        },
      ],
      stop: {
        question:
          "A voltmeter is by mistake put in series into this loop, not across a resistor. What do you see?",
        choices: [
          "The current gets much bigger, and the fuse blows",
          "The current almost stops, and the meter shows nearly the whole supply",
          "The meter shows the voltage of the nearest resistor",
          "Nothing changes, because the meter has no resistance",
        ],
        answer: 1,
        because:
          "A voltmeter has millions of ohms. In series it is by far the biggest resistor, so it takes nearly all the voltage.",
      },
    },
    {
      id: "sum",
      title: "Add the readings",
      lines: [
        {
          say: "Set four volts, read all three, and add them. Then go up in steps to twenty volts.",
          cue: "volts:1",
          formula: "0.25 + 1.19 + 2.55 = 3.99",
        },
        {
          say: "In every row, the sum comes very close to the supply. That is what we wanted to show.",
          cue: "volts:5",
          formula: "1.26 + 5.96 + 12.75 = 19.97",
        },
        {
          say: "The small rest has a reason. The ammeter and the wires take a few hundredths of a volt too, and nobody measured those.",
          cue: "circuit:amp",
          formula: "\\dfrac{20 - 19.97}{20} \\times 100 = 0.15\\%",
        },
      ],
    },
    {
      id: "rule",
      title: "Who gets how much",
      lines: [
        {
          say: "The current is the same everywhere, so a bigger resistor needs a bigger voltage. The voltage is shared like the resistances.",
          cue: "stairs:d1,d2,d3",
          formula: "V_x = V_s\\,\\dfrac{R_x}{R_T}",
        },
        {
          say: "Ten kilo ohms are nearly two thirds of the whole, so they take nearly two thirds of the voltage.",
          cue: "stairs:d3",
          formula: "20 \\times \\dfrac{9.92}{15.56} = 12.75\\text{ V}",
        },
        {
          say: "Use the measured values of the resistors here. With the printed ones, the tolerance would look like an error of the law.",
          cue: "rule:4",
        },
      ],
      stop: {
        question:
          "2 kΩ, 3 kΩ and 5 kΩ are in series on 20 V. Which voltage does the 3 kΩ resistor have?",
        say: "Two, three and five kilo ohms are in series on twenty volts. Which voltage does the resistor of three kilo ohms have?",
        choices: ["6 V", "6.67 V", "10 V", "14 V"],
        answer: 0,
        because:
          "$20 \\times 3/(2 + 3 + 5) = 6$ V. For 6.67 V you would share the voltage equally, but only equal resistors do that.",
      },
    },
    {
      id: "work",
      title: "In which order",
      lines: [
        {
          say: "First measure every resistor alone, outside the circuit. Then build the loop with the ammeter in it.",
          cue: "order:2",
        },
        {
          say: "At each step of the supply, read the current and then the three voltages.",
          cue: "order:6",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Say the law, and write the sum for your own circuit.",
          cue: "board:2",
        },
        {
          say: "Name what is special in series: one current, and resistances that add.",
          cue: "board:3",
        },
        {
          say: "Then use the divider rule on one resistor, and explain the small difference.",
          cue: "board:4",
        },
        {
          say: "The biggest resistor always takes the most.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const vs = rand.of([6, 12, 18, 24]);
    const [r1, r2, r3] = rand.of([
      [1, 2, 3],
      [2, 4, 6],
      [1, 3, 4],
      [3, 4, 5],
    ] as const);
    const total = r1 + r2 + r3;
    const [all, one, two] = rand.of([
      [15, 2.4, 5.1],
      [18, 3.6, 6.2],
      [20, 1.7, 8.8],
      [10, 0.9, 3.3],
    ] as const);
    const [a, b, c] = rand.of([
      [12, 8, 10],
      [15, 9, 11],
      [10, 4, 9],
      [18, 6, 15],
    ] as const);
    const [sum, set] = rand.of([
      [11.9, 12],
      [15.8, 16],
      [7.92, 8],
      [19.7, 20],
    ] as const);
    const milli = rand.of([1.5, 2, 2.5]);
    return [
      number(
        `${r1} kΩ, ${r2} kΩ and ${r3} kΩ are in series on ${vs} V. Which current flows?`,
        vs / total,
        "mA",
        `$${vs}/(${r1} + ${r2} + ${r3}) = ${tidy(vs / total)}$ mA.`,
      ),
      number(
        `${r1} kΩ, ${r2} kΩ and ${r3} kΩ are in series on ${vs} V. Which voltage lies across the ${r3} kΩ resistor?`,
        (vs * r3) / total,
        "V",
        `$${vs} \\times ${r3}/${total} = ${tidy((vs * r3) / total)}$ V.`,
      ),
      number(
        `Three resistors are in series on ${all} V. You read ${one} V and ${two} V on two of them. What should the third one show?`,
        all - one - two,
        "V",
        `The drops add up to the supply: $${all} - ${one} - ${two} = ${tidy(all - one - two)}$ V.`,
      ),
      number(
        `In a loop, sources of ${a} V and ${c} V push the current one way. A source of ${b} V and a resistor work against them. Which voltage lies across the resistor?`,
        a + c - b,
        "V",
        `Rises minus drops give zero: $${a} + ${c} - ${b} - V_R = 0$, so $V_R = ${a + c - b}$ V.`,
      ),
      number(
        `The supply is at ${set} V, and your three drops add up to ${sum} V. How far off is the sum, in percent of the supply?`,
        (100 * (set - sum)) / set,
        "%",
        `$(${set} - ${sum})/${set} \\times 100 = ${tidy((100 * (set - sum)) / set)}$%.`,
        5,
      ),
      choice(
        rand,
        `A series loop carries ${milli} mA. One resistor breaks and is open. What does a voltmeter across the broken resistor show?`,
        [
          "The whole voltage of the supply",
          "Zero, because no current flows",
          "The same voltage as before",
          "Half of the supply",
        ],
        "Without a current the other resistors drop nothing. So the full supply stands across the gap. That is how you find a broken part.",
      ),
      sort(
        rand,
        "Three different resistors are in series. What is the same for all, and what differs?",
        {
          "The same": ["The current", "The charge that passes each second"],
          "It differs": ["The voltage across each", "The power in each"],
        },
        "One loop has one current. The voltage is $IR$ and the power is $I^2R$, so both follow the resistance.",
      ),
      order(
        rand,
        "Put the experiment in order.",
        [
          "Measure each resistor alone",
          "Build the loop with the ammeter in it",
          "Set the supply to its first value",
          "Read the current and the three voltages",
          "Add the voltages and compare them with the supply",
        ],
        "Resistances are measured first, without a voltage. The sum can only be made from readings at the same setting.",
      ),
    ];
  },
  viva: [
    {
      ask: "State Kirchhoff's voltage law.",
      say: "The algebraic sum of all voltages around a closed loop is zero. The rises are as big as the drops.",
    },
    {
      ask: "Which conservation law stands behind it?",
      say: "Conservation of energy. A charge that goes around once and comes back to the same point has gained nothing.",
    },
    {
      ask: "What is the voltage division rule?",
      say: "In series, each resistor gets the part of the voltage that it has of the whole resistance.",
    },
    {
      ask: "When does the divider rule fail?",
      say: "When something is connected to the point between the resistors and takes a current. Then the two no longer carry the same current.",
    },
    {
      ask: "Why is the sum of your drops a little below the supply?",
      say: "The ammeter, the leads and the contacts drop a little too. And each reading is rounded by the meter.",
    },
    {
      ask: "Does the voltmeter change the circuit?",
      say: "A little. Ours has about ten mega ohms, so beside ten kilo ohms it changes only a tenth of a percent. An old moving coil meter can change much more.",
    },
    {
      ask: "What happens when you change the order of the resistors?",
      say: "Nothing changes in the current or in the drop of each resistor. Only the voltages between the points against ground are different.",
    },
    {
      ask: "Your voltmeter shows a minus. What does it mean?",
      say: "The red lead sits on the lower side. The size is right, but the drop goes the other way than you assumed.",
    },
    {
      ask: "Which resistor gets the hottest in series?",
      say: "The biggest one, because the current is the same for all and the power is I squared times R.",
    },
    {
      ask: "Where is a voltage divider used?",
      say: "To make a small voltage from a bigger one for a sensor or a meter. A potentiometer is a divider with a moving tap.",
    },
  ],
};
export default lesson;
