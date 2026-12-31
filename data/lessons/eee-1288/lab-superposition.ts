import {
  arrow,
  dot,
  line,
  resistor,
  source,
  text,
  type Draw,
} from "@/lib/lessons/draw";
import { choice, number, order } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { battery } from "../eee-1287/parts-eee-a";
import { beside, tidy } from "./parts-eee-me-lab";

/** The bridge of the lab, with both sources or with a wire for one of them. */
const bridge = (on: "both" | "left" | "right"): Draw => [
  on === "right"
    ? [
        line(110, 110, 110, 340, { part: "v1 off", tone: "action" }),
        text(84, 225, "wire", { part: "v1 off", at: "end", tone: "action" }),
      ]
    : battery(110, 110, 230, "10 V", { down: true, other: true, part: "v1" }),
  on === "left"
    ? [
        line(590, 110, 590, 340, { part: "v2 off", tone: "action" }),
        text(616, 225, "wire", { part: "v2 off", at: "start", tone: "action" }),
      ]
    : battery(590, 110, 230, "5 V", { down: true, part: "v2" }),
  resistor(110, 110, 120, "10 kΩ", { part: "net" }),
  resistor(230, 110, 230, "", { down: true, part: "net" }),
  text(230, 376, "4.7 kΩ", { part: "net" }),
  source(230, 110, 100, "mA", { part: "amp load", tone: "action" }),
  resistor(330, 110, 120, "1 kΩ", { other: true, part: "load" }),
  beside(340, 440, 110, -70, { part: "volt" }),
  resistor(450, 110, 230, "", { down: true, part: "net" }),
  text(450, 376, "3.3 kΩ", { part: "net" }),
  resistor(450, 110, 140, "10 kΩ", { part: "net" }),
  line(110, 340, 590, 340),
  dot(230, 110),
  dot(450, 110),
  arrow(on === "right" ? 440 : 240, 176, on === "right" ? 350 : 330, 176, {
    part: "way",
    tone: "action",
  }),
];

const lesson: Lesson = {
  id: "lab-superposition",
  course: "EEE 1288",
  title: "Superposition with two supplies",
  topics: ["Verification of the superposition theorem"],
  asked:
    "It is on the present list and in the older manual, and a lab quiz asked for the theorem.",
  recap: "board",
  stages: {
    both: {
      label:
        "Two supplies, 10 volts on the left and 5 volts on the right, feed a load of 1 kilo ohm between two nodes. Each side has 10 kilo ohms in the wire. The left node has 4.7 and the right node 3.3 kilo ohms to the bottom wire. An ammeter lies in series with the load and a voltmeter across it.",
      draw: bridge("both"),
    },
    left: {
      label:
        "The same circuit. The 5 volt supply is gone, and a wire takes its place. The current of the load flows to the right.",
      draw: bridge("left"),
    },
    right: {
      label:
        "The same circuit. The 10 volt supply is gone, and a wire takes its place. The current of the load flows to the left.",
      draw: bridge("right"),
    },
    arrows: {
      label:
        "Three arrows below each other. The first is 0.48 long to the right, the second 0.19 long to the left. The third is their sum, 0.29 to the right.",
      draw: [
        arrow(110, 110, 590, 110, { part: "one" }),
        text(350, 72, "10 V alone: 0.48 mA", { part: "one" }),
        arrow(590, 220, 400, 220, { part: "two" }),
        text(350, 182, "5 V alone: −0.19 mA", { part: "two" }),
        line(590, 124, 590, 206, { part: "two", dashed: true }),
        line(400, 234, 400, 316, { part: "sum", dashed: true }),
        arrow(110, 330, 400, 330, { part: "sum", tone: "action" }),
        text(255, 292, "0.29 mA", { part: "sum", tone: "action" }),
      ],
    },
    table: {
      head: ["Supplies", "$I_L$", "$V_L$"],
      rows: [
        ["10 V alone", "0.480 mA", "0.473 V"],
        ["5 V alone", "−0.187 mA", "−0.184 V"],
        ["The two added", "0.293 mA", "0.289 V"],
        ["Both on", "0.290 mA", "0.286 V"],
      ],
    },
    steps: {
      steps: [
        "Both supplies on: read $I_L$ and $V_L$",
        "Take the 5 V supply out, put a wire there, read again",
        "Put it back. Take the 10 V supply out, put a wire there, read again",
        "Add the two single readings, with their signs",
        "Compare with the first reading",
      ],
    },
    board: {
      points: [
        "Linear circuit: each source adds its own part",
        "$I_L = I_{L1} + I_{L2}$, with signs",
        "Voltage source off: a wire. Current source off: open",
        "Never short a supply that is still connected",
        "Powers do not add: $P = I^2R$",
      ],
    },
  },
  scenes: [
    {
      id: "circuit",
      title: "Two sources, one load",
      lines: [
        {
          say: "Two supplies feed the same load from both sides. Which way does its current flow, and how big is it?",
          cue: "both:v1,v2,load",
        },
        {
          say: "Solving this at once needs two equations. The superposition theorem lets us look at one source at a time.",
          cue: "both:net,load",
        },
        {
          say: "Each source pushes its own current through the load, as if the other were not there. In the end we add the two.",
          cue: "both:v1,v2,load",
          formula: "I_L = I_{L1} + I_{L2}",
        },
        {
          say: "This works because resistors are linear: twice the voltage gives twice the current.",
          cue: "both:net",
        },
      ],
    },
    {
      id: "off",
      title: "Switch one source off",
      lines: [
        {
          say: "Off means no voltage. And two points without a voltage between them are the same as one wire.",
          cue: "left:off",
        },
        {
          say: "So take the leads of the supply out of the board, and put a wire where they were.",
          cue: "left:off",
        },
        {
          say: "Never put this wire across a supply that is still connected. That would short it.",
          cue: "left:off",
        },
        {
          say: "Just pulling the supply out is wrong too. Then that side is open, and its resistor no longer belongs to the circuit.",
          cue: "left:off,net",
        },
      ],
      stop: {
        question:
          "A student switches the 5 V supply off by pulling out its red lead, and leaves the gap open. What goes wrong?",
        say: "A student switches the five volt supply off by pulling out its red lead, and leaves the gap open. What goes wrong?",
        choices: [
          "Nothing, no voltage is no voltage",
          "The other supply is shorted",
          "The resistor of 10 kΩ on that side carries no current, so the circuit is a different one",
          "The ammeter shows the sum of both currents",
        ],
        answer: 2,
        because:
          "With the other source alone, some current has to flow back through this 10 kΩ. A gap stops it. A wire keeps the circuit complete.",
      },
    },
    {
      id: "read",
      title: "Three sets of readings",
      lines: [
        {
          say: "With only ten volts, the current goes from left to right. We read zero point four eight milliamperes.",
          cue: "left:amp,way,v1",
          formula: "I_{L1} = 0.48\\text{ mA}",
        },
        {
          say: "With only five volts, it comes from the other side. Don't turn the ammeter around. It shows a minus, and that is right.",
          cue: "right:amp,way,v2",
          formula: "I_{L2} = -0.19\\text{ mA}",
        },
        {
          say: "Now add them with their signs. The two sources work against each other in the load.",
          cue: "arrows:one,two,sum",
          formula: "0.48 - 0.19 = 0.29\\text{ mA}",
        },
        {
          say: "The reading with both supplies on agrees within about one percent. The voltages do the same.",
          cue: "table:4",
          formula: "\\dfrac{0.293 - 0.290}{0.290} \\times 100 = 1.0\\%",
        },
      ],
      stop: {
        question:
          "Source 1 alone gives 3 mA to the right. Source 2 alone gives 5 mA to the left. What flows with both on?",
        say: "Source one alone gives three milliamperes to the right. Source two alone gives five to the left. What flows with both on?",
        choices: [
          "8 mA to the left",
          "8 mA to the right",
          "2 mA to the right",
          "2 mA to the left",
        ],
        answer: 3,
        because:
          "Count right as plus: $3 - 5 = -2$ mA. The minus says to the left.",
      },
    },
    {
      id: "power",
      title: "What does not add",
      lines: [
        {
          say: "Voltages and currents add. Powers don't, because the current is squared.",
          cue: "both:load",
          formula: "0.48^2 + 0.19^2 = 0.27",
        },
        {
          say: "First add the currents, then square. Here the true power is only a third of that sum.",
          cue: "both:load",
          formula: "0.29^2 = 0.084",
        },
      ],
    },
    {
      id: "work",
      title: "In which order",
      lines: [
        {
          say: "Read with both supplies first. Then take each one out in turn, and leave everything else as it is.",
          cue: "steps:3",
          formula: "",
        },
        {
          say: "Then add the two single readings, and compare them with the first one.",
          cue: "steps:5",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Say the theorem, with the word linear in it. And add with signs.",
          cue: "board:2",
        },
        {
          say: "Tell how a source is switched off: a voltage source becomes a wire, and a current source becomes a gap.",
          cue: "board:4",
        },
        {
          say: "And explain why you may not add the powers.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [one, two] = rand.of([
      [4.2, 1.5],
      [3.6, 2.1],
      [5.4, 0.9],
      [2.8, 1.6],
    ] as const);
    const load = rand.of([1, 2, 2.2]);
    const [v1, v2] = rand.of([
      [12, 6],
      [18, 9],
      [15, 6],
      [24, 12],
    ] as const);
    const r = rand.of([2, 3, 4]);
    // Two equal resistors from two sources to one node, and the same to ground.
    const alone = v1 / 3;
    const [sum, both] = rand.of([
      [0.61, 0.6],
      [1.27, 1.25],
      [2.04, 2],
      [0.82, 0.8],
    ] as const);
    const [x, y] = rand.of([
      [2, 3],
      [1, 4],
      [3, 4],
    ] as const);
    return [
      number(
        `In a load, source 1 alone gives ${one} mA to the right, and source 2 alone gives ${two} mA to the left. How much flows with both on? Count right as plus.`,
        one - two,
        "mA",
        `$${one} - ${two} = ${tidy(one - two)}$ mA, to the right.`,
      ),
      number(
        `The two single currents of a load are ${one} mA and −${two} mA. Which voltage lies across the load of ${load} kΩ when both sources are on?`,
        (one - two) * load,
        "V",
        `First add: $${tidy(one - two)}$ mA. Then $${tidy(one - two)} \\times ${load} = ${tidy((one - two) * load)}$ V.`,
      ),
      number(
        `Two supplies of ${v1} V and ${v2} V feed one node, each through ${r} kΩ. From the node, ${r} kΩ go to ground. Which voltage does the node have when the ${v1} V supply works alone?`,
        alone,
        "V",
        `The other supply is a wire, so its ${r} kΩ lie in parallel to the ${r} kΩ at ground: ${tidy(r / 2)} kΩ. The divider gives $${v1} \\times ${tidy(r / 2)}/(${r} + ${tidy(r / 2)}) = ${tidy(alone)}$ V.`,
      ),
      number(
        `Two supplies of ${v1} V and ${v2} V feed one node, each through ${r} kΩ. From the node, ${r} kΩ go to ground. Which voltage does the node have with both on?`,
        (v1 + v2) / 3,
        "V",
        `Alone they give ${tidy(v1 / 3)} V and ${tidy(v2 / 3)} V, both with plus at the node. Together: ${tidy((v1 + v2) / 3)} V.`,
      ),
      number(
        `Alone, two sources send ${x} mA and ${y} mA through a load of 1 kΩ, both the same way. Which power does the load take with both on?`,
        (x + y) ** 2,
        "mW",
        `Add the currents first: ${x + y} mA. Then $${x + y}^2 \\times 1 = ${(x + y) ** 2}$ mW. Adding the powers would give only ${x * x + y * y} mW.`,
      ),
      number(
        `The two single readings add up to ${sum} mA. With both supplies on you read ${both} mA. How big is the deviation, divided by the reading with both on?`,
        (100 * (sum - both)) / both,
        "%",
        `$(${sum} - ${both})/${both} \\times 100 = ${tidy((100 * (sum - both)) / both)}$%.`,
        5,
      ),
      choice(
        rand,
        "How do you switch off a current source for superposition?",
        [
          "Leave a gap where it was",
          "Put a wire where it was",
          "Put a resistor of 1 kΩ there",
          "Turn it around",
        ],
        "Off means zero current, and nothing flows through a gap. The wire is for a voltage source, where off means zero volts.",
      ),
      order(
        rand,
        "Take the readings with one supply only. In which order?",
        [
          "Switch both supplies off",
          "Pull out both leads of the second supply",
          "Put a wire where the second supply was",
          "Switch the first supply on",
          "Read the current with its sign",
        ],
        "The wire may only go in after the supply is out, or it shorts the supply.",
      ),
    ];
  },
  viva: [
    {
      ask: "State the superposition theorem.",
      say: "In a linear circuit with several independent sources, the current or voltage of any part is the algebraic sum of what each source gives when it works alone.",
    },
    {
      ask: "How do you switch off a voltage source, and how a current source?",
      say: "A voltage source is replaced by a wire, because its voltage becomes zero. A current source is replaced by an open gap, because its current becomes zero.",
    },
    {
      ask: "Why don't you just turn the knob of the supply to zero?",
      say: "Because a real supply is made to give current. It may not let the current of the other source flow backwards through it as a wire does. A wire is sure.",
    },
    {
      ask: "Where does the theorem not work?",
      say: "In circuits with parts that are not linear, such as diodes and transistors, and for power.",
    },
    {
      ask: "Why can't you add the powers?",
      say: "Power goes with the square of the current. The square of a sum is not the sum of the squares.",
    },
    {
      ask: "What does the minus sign of the ammeter tell you?",
      say: "That the current flows against the direction we chose as plus. It has to go into the sum with its minus.",
    },
    {
      ask: "What do you do with a dependent source?",
      say: "It stays in the circuit in every step. Only independent sources are switched off.",
    },
    {
      ask: "How many circuits do you have to solve?",
      say: "One for each independent source. With two supplies, that makes two circuits and one sum.",
    },
    {
      ask: "Is there a benefit when the direct solution is possible too?",
      say: "Yes. Each small circuit has only series and parallel parts, and you see how much each source contributes.",
    },
    {
      ask: "Why do your sum and your reading differ a little?",
      say: "The readings are small, and the last digit counts. The ammeter adds some ohms, and the supplies are never exactly at ten and five volts.",
    },
  ],
};
export default lesson;
