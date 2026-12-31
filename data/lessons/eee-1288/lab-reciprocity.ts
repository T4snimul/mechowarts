import {
  arrow,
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

/** The network of the manual, with the supply on the left or on the right. */
const network = (at: "left" | "right"): Draw => {
  const left = at === "left";
  return [
    left
      ? supply(110, 100, 230, "V_s", { part: "supply" })
      : source(110, 100, 230, "A", {
          down: true,
          part: "amp",
          tone: "action",
        }),
    resistor(110, 100, 240, "370 Ω", { part: "net" }),
    resistor(350, 100, 230, "37 Ω", { down: true, part: "net mid" }),
    resistor(350, 100, 220, "108 Ω", { part: "net" }),
    left
      ? source(570, 100, 230, "A", { down: true, part: "amp", tone: "action" })
      : [
          supply(570, 100, 230, "", { part: "supply" }),
          text(624, 215, "V_s", { part: "supply", at: "start" }),
        ],
    line(110, 330, 570, 330),
    dot(350, 100),
    dot(350, 330),
    left
      ? arrow(530, 150, 530, 280, { part: "amp", tone: "action" })
      : arrow(152, 150, 152, 280, { part: "amp", tone: "action" }),
    text(left ? 514 : 168, 215, left ? "I_1" : "I_2", {
      part: "amp",
      tone: "action",
      at: left ? "end" : "start",
    }),
    path(
      left
        ? "M110 330V100H350V330H110M350 100H570V330H350"
        : "M570 330V100H350V330H570M350 100H110V330H350",
      { part: "flow", only: true, moves: true },
    ),
  ];
};

const lesson: Lesson = {
  id: "lab-reciprocity",
  course: "EEE 1288",
  title: "Reciprocity: change the places of source and ammeter",
  topics: ["Verification of the reciprocity theorem"],
  asked:
    "It is experiment five of the older manual of the department. The present list doesn't have it, so ask your teacher whether you do it.",
  recap: "board",
  stages: {
    one: {
      label:
        "The supply stands on the left. 370 ohms lead to a node, 37 ohms go from the node to the bottom wire, and 108 ohms lead to an ammeter on the right.",
      draw: network("left"),
    },
    two: {
      label:
        "The same three resistors. Now the ammeter stands on the left and the supply on the right.",
      draw: network("right"),
    },
    table: {
      head: ["$V_s$", "$I_1$", "$I_2$", "Error"],
      rows: [
        ["20 V", "12.7 mA", "12.8 mA", "0.8%"],
        ["40 V", "25.5 mA", "25.4 mA", "0.4%"],
        ["60 V", "38.3 mA", "38.1 mA", "0.5%"],
        ["80 V", "50.9 mA", "51.2 mA", "0.6%"],
        ["100 V", "63.7 mA", "63.9 mA", "0.3%"],
      ],
    },
    compare: {
      head: ["At 100 V", "Supply left", "Supply right"],
      rows: [
        ["Ammeter", "64 mA", "64 mA"],
        ["From the supply", "252 mA", "706 mA"],
        ["Supply sees", "398 Ω", "142 Ω"],
        ["Power", "25 W", "71 W"],
      ],
    },
    steps: {
      steps: [
        "Build the circuit with the supply on the left",
        "Set $V_s$ and read $I_1$",
        "Switch off",
        "Let the supply and the ammeter change places",
        "Set the same $V_s$ and read $I_2$",
        "Repeat with other voltages",
      ],
    },
    board: {
      points: [
        "Source and ammeter change places: same current",
        "One source only, and a linear network",
        "Only the ammeter branch stays the same",
        "$R_{tr} = V_s/I$ is equal both ways",
        "Error: $\\dfrac{|I_1 - I_2|}{I_1} \\times 100$",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "A strange swap",
      lines: [
        {
          say: "Here a supply works on the left, and an ammeter reads the current of the branch on the right.",
          cue: "one:supply,amp,flow",
        },
        {
          say: "Now let the two change places. The resistors stay where they are.",
          cue: "two:supply,amp,flow",
        },
        {
          say: "The circuit looks quite different from the side of the supply. And still the ammeter shows the same current.",
          cue: "two:amp",
          formula: "I_1 = I_2",
        },
        {
          say: "This is the reciprocity theorem. It holds for one single source in a network of linear parts.",
          cue: "one:net",
        },
      ],
    },
    {
      id: "why",
      title: "Work it out both ways",
      lines: [
        {
          say: "Supply on the left: thirty seven and one hundred eight ohms lie in parallel. Add three hundred seventy, and the supply sees three hundred ninety eight ohms.",
          cue: "one:net,supply",
          formula: "370 + \\dfrac{37 \\times 108}{145} = 398\\text{ Ω}",
        },
        {
          say: "At a hundred volts, a quarter of an ampere comes in. The node shares it, and about a quarter of it reaches the ammeter.",
          cue: "one:mid,amp,flow",
          formula: "0.252 \\times \\dfrac{37}{145} = 0.064\\text{ A}",
        },
        {
          say: "Supply on the right: now it sees only one hundred forty two ohms, so much more current comes in.",
          cue: "two:net,supply",
          formula: "108 + \\dfrac{37 \\times 370}{407} = 142\\text{ Ω}",
        },
        {
          say: "But the node sends a smaller part of it to the ammeter, only one eleventh. Both effects cancel.",
          cue: "two:mid,amp,flow",
          formula: "0.706 \\times \\dfrac{37}{407} = 0.064\\text{ A}",
        },
        {
          say: "In one formula, the three resistors stand in a way that does not change when left and right swap.",
          cue: "one:net",
          formula: "I = \\dfrac{V_s R_2}{R_1R_2 + R_2R_3 + R_1R_3}",
        },
      ],
      stop: {
        question:
          "10 V on the left give 2 mA on the right. Now a supply of 30 V stands on the right, and the ammeter on the left. What does it show?",
        say: "Ten volts on the left give two milliamperes on the right. Now a supply of thirty volts stands on the right, and the ammeter on the left. What does it show?",
        choices: [
          "2 mA",
          "0.67 mA",
          "6 mA",
          "That can't be known without the resistors",
        ],
        answer: 2,
        because:
          "Swapped, 10 V would again give 2 mA. The network is linear, so three times the voltage gives three times the current.",
      },
    },
    {
      id: "same",
      title: "What stays and what doesn't",
      lines: [
        {
          say: "Only the current at the ammeter is the same. The current from the supply is nearly three times as big on the right.",
          cue: "compare:2",
          formula: "",
        },
        {
          say: "The power is bigger too, over seventy watts. These are thick wire resistors, and they get hot. Read quickly, and switch off.",
          cue: "compare:4",
        },
      ],
      stop: {
        question: "You swap supply and ammeter. Which of these stays the same?",
        choices: [
          "The current that the supply gives",
          "The current of the 37 Ω resistor",
          "The power of the whole circuit",
          "The current that the ammeter shows",
        ],
        answer: 3,
        because:
          "The theorem speaks only about the reading of the ammeter. All other currents of the circuit may change.",
      },
    },
    {
      id: "work",
      title: "In the lab",
      lines: [
        {
          say: "Build the first circuit, set the voltage, and read the current. Then switch off before you swap anything.",
          cue: "steps:4",
        },
        {
          say: "Set exactly the same voltage again. The theorem compares the same source at two places.",
          cue: "steps:5",
        },
        {
          say: "Then do the same with other voltages. The manual asks for at least ten rows.",
          cue: "steps:6",
        },
        {
          say: "In every row the two currents agree within one percent.",
          cue: "table:5",
          formula: "\\dfrac{|63.7 - 63.9|}{63.7} \\times 100 = 0.3\\%",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Say the theorem with its two conditions: one source, and linear parts that work the same both ways.",
          cue: "board:2",
        },
        {
          say: "Voltage over current is the same in both circuits. It is called the transfer resistance.",
          cue: "board:4",
        },
        {
          say: "And don't claim too much. Only the reading of the ammeter stays.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [r1, r2, r3] = rand.of([
      [6, 3, 6],
      [4, 4, 2],
      [10, 5, 5],
      [3, 6, 12],
    ] as const);
    const sum = r1 * r2 + r2 * r3 + r1 * r3;
    const vs = rand.of([12, 24, 36]);
    const milli = (1000 * vs * r2) / sum;
    const [volts, amps, next] = rand.of([
      [20, 50, 30],
      [12, 40, 18],
      [40, 90, 60],
      [50, 80, 25],
    ] as const);
    const [i1, i2] = rand.of([
      [40.2, 39.8],
      [25.1, 24.8],
      [61.5, 61.9],
      [18.4, 18.2],
    ] as const);
    return [
      number(
        `A supply of ${vs} V feeds ${r1} Ω to a node. From the node, ${r2} Ω go to ground, and ${r3} Ω lead to an ammeter that is on ground too. How much does the ammeter show?`,
        milli,
        "mA",
        `$I = \\dfrac{V_s R_2}{R_1R_2 + R_2R_3 + R_1R_3} = \\dfrac{${vs} \\times ${r2}}{${sum}} = ${tidy(milli / 1000, 3)}$ A, which is ${tidy(milli, 1)} mA.`,
      ),
      number(
        `A supply of ${vs} V feeds ${r3} Ω to a node. From the node, ${r2} Ω go to ground, and ${r1} Ω lead to an ammeter that is on ground too. How much does the supply give?`,
        vs / (r3 + (r1 * r2) / (r1 + r2)),
        "A",
        `It sees $${r3} + ${r1} \\parallel ${r2} = ${tidy(r3 + (r1 * r2) / (r1 + r2))}$ Ω, so $${vs}/${tidy(r3 + (r1 * r2) / (r1 + r2))} = ${tidy(vs / (r3 + (r1 * r2) / (r1 + r2)))}$ A.`,
      ),
      number(
        `In a linear network, ${volts} V in branch A give ${amps} mA in branch B. Now ${next} V stand in branch B, and A is a wire with an ammeter. What does it show?`,
        (amps * next) / volts,
        "mA",
        `With ${volts} V it would be ${amps} mA again. The network is linear: $${amps} \\times ${next}/${volts} = ${tidy((amps * next) / volts)}$ mA.`,
      ),
      number(
        `In a linear network, ${volts} V in branch A give ${amps} mA in branch B. How big is the transfer resistance?`,
        (volts / amps) * 1000,
        "Ω",
        `$V_s/I = ${volts}/${tidy(amps / 1000, 3)} = ${tidy((volts / amps) * 1000, 1)}$ Ω. It is the same from B to A.`,
      ),
      number(
        `The first circuit gives ${i1} mA and the swapped one ${i2} mA. How big is the error, divided by the first current?`,
        (100 * Math.abs(i1 - i2)) / i1,
        "%",
        `$|${i1} - ${i2}|/${i1} \\times 100 = ${tidy((100 * Math.abs(i1 - i2)) / i1)}$%.`,
        5,
      ),
      choice(
        rand,
        "Your two currents differ by a third. What did you most likely do wrong?",
        [
          "You set another voltage after the swap",
          "You did not wait until the resistors were cold",
          "You turned the ammeter around",
          "You used an ammeter with a small resistance",
        ],
        "The current follows the voltage of the supply. Another voltage changes it at once, while heat changes it only a little. A turned ammeter only changes the sign.",
      ),
      sort(
        rand,
        "Supply and ammeter change places. What stays, and what may change?",
        {
          "Stays the same": [
            "The reading of the ammeter",
            "The transfer resistance",
          ],
          "May change": [
            "The current from the supply",
            "The resistance that the supply sees",
          ],
        },
        "The transfer resistance is the supply voltage divided by the reading of the ammeter, so both stay together.",
      ),
      order(
        rand,
        "Check the theorem at one voltage. In which order?",
        [
          "Build the circuit with the supply on the left",
          "Set the voltage and read the first current",
          "Switch the supply off",
          "Swap the supply and the ammeter",
          "Set the same voltage and read the second current",
          "Work out the error",
        ],
        "The swap is only safe without a voltage, and it only proves something with the same voltage.",
      ),
    ];
  },
  viva: [
    {
      ask: "State the reciprocity theorem.",
      say: "In a linear network with one source, the current that a voltage source in one branch makes in a second branch stays the same when the source and the ammeter change places.",
    },
    {
      ask: "Under which conditions does it hold?",
      say: "There is only one independent source, and all parts are linear and work the same in both directions. Dependent sources are not allowed.",
    },
    {
      ask: "Why must there be only one source?",
      say: "A second source would add its own current in both cases. That part has nothing to do with the swap, and the readings would differ.",
    },
    {
      ask: "What is transfer resistance?",
      say: "The voltage in one branch divided by the current that it makes in another branch. Reciprocity says that it is the same in both directions.",
    },
    {
      ask: "Does the supply give the same current in both circuits?",
      say: "No, in general not. Here it gives a quarter of an ampere on the left, and seven tenths on the right.",
    },
    {
      ask: "Does the theorem hold for a network with a transistor?",
      say: "No. A transistor passes a signal from the input to the output, but hardly back. It is not bilateral.",
    },
    {
      ask: "What do you put where the supply was?",
      say: "The ammeter, because it is nearly a wire. So the branch stays closed.",
    },
    {
      ask: "Does it work with a current source and a voltmeter too?",
      say: "Yes. A current source between two points and a voltmeter between two others can change places as well, and the voltage stays the same.",
    },
    {
      ask: "Why are the two readings not exactly equal?",
      say: "The ammeter has a small resistance that changes its place too. And hot resistors have a slightly different value.",
    },
    {
      ask: "Where is reciprocity useful?",
      say: "For antennas, for example. An antenna receives best from the direction into which it sends best.",
    },
  ],
};
export default lesson;
