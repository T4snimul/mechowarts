import {
  arrow,
  box,
  circle,
  dot,
  line,
  path,
  resistor,
  source,
  text,
  type Draw,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { supply, tidy } from "./parts-eee-me-lab";

/** One branch: an ammeter with a resistor below it. */
const branch = (x: number, i: string, name: string, part: string): Draw => [
  source(x, 90, 120, "mA", { down: true, part, tone: "action" }),
  resistor(x, 210, 120, "", { down: true, part }),
  text(x, 366, name, { part }),
  text(x, 54, i, { part, tone: "action" }),
];

/** The multimeter from the front, with its three sockets. */
const meter: Draw = [
  path("M190 10h300v400h-300z", { part: "body" }),
  box(226, 34, 228, 74, "11.40", { part: "display" }),
  circle(296, 200, 58, [], { part: "dial" }),
  path("M296 200L338 170", { part: "dial" }),
  text(372, 160, "20 mA", { part: "dial", at: "start", tone: "action" }),
  [250, 340, 430].map((x, i) =>
    circle(x, 326, 17, [], { part: ["amp", "com", "volt"][i] }),
  ),
  text(250, 374, "mA", { part: "amp", small: true }),
  text(340, 374, "COM", { part: "com", small: true }),
  text(430, 374, "VΩ", { part: "volt", small: true }),
  path("M250 326C250 250 120 290 60 210", { part: "amp", tone: "action" }),
  text(20, 180, "in", { part: "amp", at: "start", tone: "action" }),
  path("M340 326C340 250 540 290 620 210", { part: "com" }),
  text(600, 180, "out", { part: "com", at: "start" }),
];

const lesson: Lesson = {
  id: "lab-kcl",
  course: "EEE 1288",
  title: "KCL and the current divider in a parallel circuit",
  topics: ["Verification of Kirchhoff's current law"],
  asked:
    "It is on the present list and in the older manual. A lab quiz asked for the law, and gave a node with three currents to find the fourth.",
  recap: "board",
  stages: {
    circuit: {
      label:
        "A supply feeds a resistor of 1 kilo ohm and an ammeter, up to a node. From there three branches go down, with 1, 4.7 and 10 kilo ohms, and an ammeter in each.",
      draw: [
        supply(90, 90, 240, "V_s", { part: "supply" }),
        resistor(90, 90, 140, "1 kΩ", { part: "first" }),
        source(230, 90, 120, "mA", { part: "total", tone: "action" }),
        text(290, 40, "I_T", { part: "total", tone: "action" }),
        line(350, 90, 620, 90, { part: "node" }),
        line(90, 330, 620, 330),
        branch(400, "I_1", "1 kΩ", "b1 b"),
        branch(510, "I_2", "4.7 kΩ", "b2 b"),
        branch(620, "I_3", "10 kΩ", "b3 b"),
        dot(400, 90, { part: "node", tone: "action" }),
        dot(510, 90, { part: "node", tone: "action" }),
        path("M90 330V90H400V330H90M400 90H510V330H400M510 90H620V330H510", {
          part: "flow",
          only: true,
          moves: true,
        }),
      ],
    },
    node: {
      label:
        "One node. Eleven point four milliamperes come in from the left. Three arrows leave it, with 8.68, 1.85 and 0.87 milliamperes.",
      draw: [
        path("M60 200H300", { part: "in" }),
        arrow(60, 200, 210, 200, { part: "in" }),
        text(150, 150, "11.40 mA", { part: "in" }),
        dot(300, 200, { part: "in out" }),
        circle(300, 200, 16, [], { part: "in out", tone: "action" }),
        arrow(312, 188, 440, 70, { part: "out", tone: "action" }),
        text(460, 66, "8.68 mA", { part: "out", at: "start" }),
        arrow(318, 200, 500, 200, { part: "out", tone: "action" }),
        text(520, 200, "1.85 mA", { part: "out", at: "start" }),
        arrow(312, 212, 440, 330, { part: "out", tone: "action" }),
        text(460, 336, "0.87 mA", { part: "out", at: "start" }),
      ],
    },
    meter: {
      label:
        "A multimeter set to 20 milliamperes. The red lead sits in the socket mA, the black one in COM.",
      draw: meter,
    },
    table: {
      head: ["$V_s$", "$I_T$", "$I_1$", "$I_2$", "$I_3$", "Sum"],
      rows: [
        ["4", "2.28", "1.74", "0.37", "0.17", "2.28"],
        ["8", "4.56", "3.47", "0.74", "0.35", "4.56"],
        ["12", "6.84", "5.21", "1.11", "0.52", "6.84"],
        ["16", "9.12", "6.94", "1.48", "0.69", "9.11"],
        ["20", "11.40", "8.68", "1.85", "0.87", "11.40"],
      ],
    },
    board: {
      points: [
        "KCL: what enters a node also leaves it",
        "$I_T = I_1 + I_2 + I_3$",
        "Parallel: one voltage, $1/R_P = \\Sigma\\,1/R$",
        "Divider: $I_x = I_T\\,\\dfrac{R_P}{R_x}$",
        "The smallest resistor takes the most",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "What comes in goes out",
      lines: [
        {
          say: "Look at a point where wires meet. We call it a node. Charge can't pile up there.",
          cue: "node:in,out",
        },
        {
          say: "So whatever flows in must flow out in the same moment. That is Kirchhoff's current law.",
          cue: "node:in,out",
          formula: "I_T = I_1 + I_2 + I_3",
        },
        {
          say: "It holds for every node, also when some currents come from other sides. Then those count as coming in.",
          cue: "node:in",
        },
      ],
      stop: {
        question:
          "5 mA and 3 mA flow into a node. 6 mA flow out through a third wire. What does the fourth wire do?",
        say: "Five and three milliamperes flow into a node. Six flow out through a third wire. What does the fourth wire do?",
        choices: [
          "It carries 2 mA out of the node",
          "It carries 2 mA into the node",
          "It carries 14 mA out of the node",
          "It carries no current",
        ],
        answer: 0,
        because:
          "In: $5 + 3 = 8$ mA. Out: 6 mA so far. The missing 2 mA leave through the fourth wire.",
      },
    },
    {
      id: "circuit",
      title: "The circuit",
      lines: [
        {
          say: "The first resistor and the first ammeter carry the whole current. Then the way splits into three.",
          cue: "circuit:first,total,flow",
          formula: "",
        },
        {
          say: "All three branches hang between the same two wires. So they have the same voltage.",
          cue: "circuit:b,node",
        },
        {
          say: "Each branch needs an ammeter in series. With a single multimeter, you open one branch after the other and measure there.",
          cue: "circuit:b1",
        },
      ],
    },
    {
      id: "meter",
      title: "Set the meter for a current",
      lines: [
        {
          say: "For a current, the red lead moves to the socket marked m A. The black one stays in com.",
          cue: "meter:amp,com",
        },
        {
          say: "Choose the range above the current you expect. We expect about twelve milliamperes, so twenty is right.",
          cue: "meter:dial",
        },
        {
          say: "Switch off before you open the circuit. And move the red lead back afterwards, or the next voltage you measure blows the fuse.",
          cue: "meter:amp,volt",
        },
      ],
    },
    {
      id: "sum",
      title: "Add the branches",
      lines: [
        {
          say: "Now read all four currents at every setting. The three small ones add up to the big one.",
          cue: "table:1",
          formula: "1.74 + 0.37 + 0.17 = 2.28",
        },
        {
          say: "At sixteen volts, a hundredth is missing. Each reading is rounded to two places, so that much is normal.",
          cue: "table:4",
          formula: "6.94 + 1.48 + 0.69 = 9.11",
        },
        {
          say: "The branch with one kilo ohm takes three quarters of everything. Current likes the easy way.",
          cue: "circuit:b1",
          formula: "\\dfrac{8.68}{11.40} = 0.76",
        },
      ],
    },
    {
      id: "rule",
      title: "The current divider",
      lines: [
        {
          say: "To calculate it, first find the three resistors in parallel. The result is smaller than the smallest of them.",
          cue: "circuit:b",
          formula:
            "\\frac{1}{0.99} + \\frac{1}{4.65} + \\frac{1}{9.92} = \\frac{1}{0.75}",
        },
        {
          say: "R P times the whole current is the voltage of the branches. Divide it by one resistor, and you have its current.",
          cue: "circuit:b2",
          formula: "I_x = I_T\\,\\dfrac{R_P}{R_x}",
        },
        {
          say: "For the middle branch, that gives one point eight four milliamperes. We read one point eight five.",
          cue: "circuit:b2",
          formula: "11.40 \\times \\dfrac{0.75}{4.65} = 1.84\\text{ mA}",
        },
      ],
      stop: {
        question:
          "2 kΩ and 6 kΩ are in parallel, and 8 mA flow into the pair. How much goes through the 6 kΩ resistor?",
        say: "Two and six kilo ohms are in parallel, and eight milliamperes flow into the pair. How much goes through the resistor of six kilo ohms?",
        choices: ["6 mA", "2 mA", "4 mA", "1.33 mA"],
        answer: 1,
        because:
          "$R_P = 1.5$ kΩ, and $8 \\times 1.5/6 = 2$ mA. The 6 mA go through the smaller resistor.",
      },
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Say the law, and show the sum at one node of your circuit.",
          cue: "board:2",
        },
        {
          say: "Name what is special in parallel: one voltage, and a total below the smallest resistor.",
          cue: "board:3",
        },
        {
          say: "Then use the divider rule. The smallest resistor takes the most, the other way round than in series.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [a, b, c] = rand.of([
      [7, 4, 5],
      [9, 3, 4],
      [6, 5, 8],
      [10, 2, 7],
    ] as const);
    const [r1, r2] = rand.of([
      [2, 3],
      [3, 6],
      [4, 12],
      [1, 4],
    ] as const);
    const both = (r1 * r2) / (r1 + r2);
    const whole = rand.of([6, 10, 12]);
    const [p, q, r] = rand.of([
      [1, 2, 4],
      [2, 4, 4],
      [3, 6, 9],
      [2, 5, 10],
    ] as const);
    const three = 1 / (1 / p + 1 / q + 1 / r);
    const [volts, load] = rand.of([
      [9, 4.7],
      [6, 3.3],
      [12, 5.6],
      [8, 2.2],
    ] as const);
    const [im, ic] = rand.of([
      [6.85, 6.9],
      [9.1, 9.2],
      [4.52, 4.6],
      [2.28, 2.3],
    ] as const);
    return [
      number(
        `${a} mA and ${b} mA flow into a node, and ${c} mA flow out. How much leaves through the last wire?`,
        a + b - c,
        "mA",
        `$${a} + ${b} = ${c} + I$, so $I = ${a + b - c}$ mA.`,
      ),
      number(
        `${p} kΩ, ${q} kΩ and ${r} kΩ are in parallel. How big is the resistance of all three?`,
        three,
        "kΩ",
        `$1/R_P = 1/${p} + 1/${q} + 1/${r} = ${tidy(1 / three, 3)}$, so $R_P = ${tidy(three)}$ kΩ. It is below ${p} kΩ, as it must be.`,
      ),
      number(
        `${whole} mA flow into ${r1} kΩ and ${r2} kΩ in parallel. How much goes through the ${r1} kΩ resistor?`,
        (whole * r2) / (r1 + r2),
        "mA",
        `$R_P = ${tidy(both)}$ kΩ, and $${whole} \\times ${tidy(both)}/${r1} = ${tidy((whole * r2) / (r1 + r2))}$ mA.`,
      ),
      number(
        `The branches of a parallel circuit have ${volts} V. Which current flows through the one with ${load} kΩ?`,
        volts / load,
        "mA",
        `Every branch has the full ${volts} V: $${volts}/${load} = ${tidy(volts / load)}$ mA.`,
      ),
      number(
        `The ammeter shows ${im} mA, and you calculated ${ic} mA. How big is the deviation, divided by the measured value?`,
        (100 * (ic - im)) / im,
        "%",
        `$(${ic} - ${im})/${im} \\times 100 = ${tidy((100 * (ic - im)) / im)}$%.`,
        5,
      ),
      choice(
        rand,
        "Three resistors are in parallel on an ideal supply, with nothing in series. You take one of them out. What happens to the other two?",
        [
          "Their currents stay the same, and the total falls",
          "Their currents grow, and the total stays",
          "Their currents fall, and the total falls",
          "Everything stays the same",
        ],
        "The others still have the same voltage. With a resistor in front, as in our circuit, their voltage would rise a little.",
      ),
      sort(
        rand,
        "What belongs to a series circuit, what to a parallel one?",
        {
          Series: [
            "One current everywhere",
            "The biggest resistor gets the most voltage",
          ],
          Parallel: [
            "One voltage everywhere",
            "The smallest resistor gets the most current",
          ],
        },
        "In series the voltage is shared, in parallel the current is shared.",
      ),
      order(
        rand,
        "Measure the current of one branch with a multimeter. In which order?",
        [
          "Switch the supply off",
          "Put the red lead into the mA socket, and choose the range",
          "Open the branch, and put the meter into the gap",
          "Switch the supply on, and read",
        ],
        "The meter has to be ready before it sits in the circuit, and the circuit is only opened without a voltage.",
      ),
    ];
  },
  viva: [
    {
      ask: "State Kirchhoff's current law.",
      say: "The algebraic sum of all currents at a node is zero. What flows in is as much as what flows out.",
    },
    {
      ask: "Which conservation law stands behind it?",
      say: "Conservation of charge. A node can't store any charge, so none is lost or left there.",
    },
    {
      ask: "What is the current division rule?",
      say: "In parallel, the current of a branch is the whole current times the total resistance, divided by the resistance of that branch.",
    },
    {
      ask: "Why is the total resistance in parallel smaller than the smallest one?",
      say: "Every new branch is one more way for the current. At the same voltage more current flows, and that means less resistance.",
    },
    {
      ask: "Why are the lamps in a house in parallel?",
      say: "So that each one gets the full voltage, and goes on and off without the others.",
    },
    {
      ask: "Why don't you measure a current across a resistor?",
      say: "The ammeter would short the resistor. It has to be in series, so that the current passes through it.",
    },
    {
      ask: "What happens if one branch is shorted?",
      say: "Nearly all the current takes the short. The other branches lose their voltage, and only the resistor in front limits the current.",
    },
    {
      ask: "Your sum is off by a hundredth of a milliampere. Is the law wrong?",
      say: "No. The meter rounds each of the four readings, so a difference in the last digit is expected.",
    },
    {
      ask: "Why does the ammeter change the current a little?",
      say: "It has some ohms of its own, and they lie in series with the branch. In a branch of one kilo ohm that can be a percent or more.",
    },
    {
      ask: "What is the difference between a node and a branch?",
      say: "A node is a point where parts are joined. A branch is one way between two nodes, with one current.",
    },
  ],
};
export default lesson;
