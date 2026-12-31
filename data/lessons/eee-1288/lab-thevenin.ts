import {
  arrow,
  box,
  dot,
  graph,
  line,
  path,
  placeIn,
  resistor,
  source,
  text,
  type Draw,
  type Graph,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { battery, post } from "../eee-1287/parts-eee-a";
import { besideDown, inside, tidy } from "./parts-eee-me-lab";

const ends: Draw = [
  post(476, 100, { part: "ends" }),
  post(476, 330, { part: "ends" }),
  text(476, 64, "a", { part: "ends" }),
  text(476, 366, "b", { part: "ends" }),
];

/** Voltage of the terminals against their current, in V and mA. */
const loads: Graph = {
  at: [110, 50, 480, 290],
  x: [0, 1.15],
  y: [0, 4.8],
  xName: "I (mA)",
  yName: "V (V)",
  xMarks: [0.5],
  yMarks: [2, 4],
};
const at = placeIn(loads);
/** The four loads of the table: 1, 2.2, 4.7 and 10 kilo ohms. */
const points = [
  [0.8, 0.79],
  [0.65, 1.42],
  [0.47, 2.18],
  [0.29, 2.9],
];

const lesson: Lesson = {
  id: "lab-thevenin",
  course: "EEE 1288",
  title: "Thevenin: measure a network from two terminals",
  topics: [
    "Verification of Thevenin's theorem",
    "Methods of measuring the resistance between two terminals",
  ],
  asked:
    "It is on the present list and in the older manual, and the present list has one more experiment only for the ways to find the resistance. A lab quiz asked whether Norton's resistance is the same.",
  recap: "board",
  stages: {
    whole: {
      label:
        "10 volts feed 4.7 kilo ohms to a node. From there 3.3 kilo ohms go to the bottom wire, and 2.2 kilo ohms lead to terminal a. A load lies between a and b, with an ammeter in series.",
      draw: [
        inside(),
        source(470, 100, 120, "mA", { part: "amp", tone: "action" }),
        resistor(590, 100, 230, "", { down: true, part: "load" }),
        text(630, 215, "R_L", { part: "load", at: "start" }),
        line(470, 330, 590, 330),
        post(470, 100, { part: "ends" }),
        post(470, 330, { part: "ends" }),
        text(452, 142, "a", { part: "ends" }),
        text(470, 366, "b", { part: "ends" }),
      ],
    },
    box: {
      label:
        "Left, a closed box with two terminals. Right, what it is worth: one source of 4.12 volts and one resistor of 4.1 kilo ohms in series.",
      draw: [
        box(30, 110, 200, 200, ["the whole", "network"], { part: "box" }),
        line(230, 150, 290, 150, { part: "box" }),
        line(230, 270, 290, 270, { part: "box" }),
        post(296, 150, { part: "box" }),
        post(296, 270, { part: "box" }),
        text(336, 210, "=", { part: "box same" }),
        battery(470, 110, 200, "V_{Th}", {
          down: true,
          other: true,
          part: "vth same",
          tone: "action",
        }),
        resistor(470, 110, 160, "R_{Th}", {
          part: "rth same",
          tone: "action",
        }),
        line(470, 310, 630, 310, { part: "same" }),
        post(636, 110, { part: "same" }),
        post(636, 310, { part: "same" }),
      ],
    },
    open: {
      label:
        "The load is gone. A voltmeter between a and b shows the open voltage.",
      draw: [
        inside(),
        ends,
        path("M482 100H590V184M590 246V330H482", {
          part: "volt",
          tone: "action",
        }),
        source(590, 155, 120, "V", {
          down: true,
          part: "volt",
          tone: "action",
        }),
      ],
    },
    dead: {
      label:
        "The load is gone, and a wire stands in the place of the supply. A multimeter set to ohms looks in between a and b.",
      draw: [
        inside(false),
        ends,
        path("M482 100H590V184M590 246V330H482", {
          part: "ohm",
          tone: "action",
        }),
        source(590, 155, 120, "Ω", {
          down: true,
          part: "ohm",
          tone: "action",
        }),
      ],
    },
    equal: {
      label:
        "The Thevenin circuit. A supply of 4.12 volts, a variable resistor set to 4.1 kilo ohms, an ammeter, the load, and a voltmeter across the load.",
      draw: [
        battery(150, 100, 230, "4.12 V", {
          down: true,
          other: true,
          part: "vth",
        }),
        resistor(150, 100, 150, "", { part: "rth" }),
        arrow(198, 126, 250, 74, { part: "rth" }),
        text(225, 46, "4.1 kΩ", { part: "rth" }),
        source(300, 100, 120, "mA", { part: "amp", tone: "action" }),
        line(420, 100, 480, 100),
        resistor(480, 100, 230, "R_L", {
          down: true,
          other: true,
          part: "load",
        }),
        besideDown(480, 150, 280, 90, { part: "volt", tone: "action" }),
        line(150, 330, 480, 330),
      ],
    },
    line: {
      label:
        "The voltage of the terminals against the current. Four measured loads lie on a straight line from 4.12 volts without current down to 1 milliampere without voltage.",
      draw: [
        graph({
          ...loads,
          curves: [
            {
              f: (i) => 4.12 - 4.1 * i,
              to: 1.005,
              part: "line",
              tone: "action",
            },
          ],
        }),
        points.map(([i, v]) => dot(...at(i, v), { part: "points" })),
        text(at(0.06, 0)[0], at(0, 4.5)[1], "open: 4.12 V", {
          part: "open",
          at: "start",
        }),
        dot(...at(0, 4.12), { part: "open" }),
        dot(...at(1.005, 0), { part: "short" }),
        text(at(0.9, 0)[0], at(0, 1.35)[1], "shorted:", {
          part: "short",
          at: "start",
        }),
        text(at(0.98, 0)[0], at(0, 0.8)[1], "1 mA", {
          part: "short",
          at: "start",
        }),
      ],
    },
    table: {
      head: ["$R_L$", "Network", "Thevenin"],
      rows: [
        ["1 kΩ", "0.80 mA", "0.81 mA"],
        ["2.2 kΩ", "0.65 mA", "0.65 mA"],
        ["4.7 kΩ", "0.47 mA", "0.47 mA"],
        ["10 kΩ", "0.29 mA", "0.29 mA"],
      ],
    },
    ways: {
      head: ["Way", "Measure", "Result"],
      rows: [
        ["Ohmmeter", "source as a wire", "4.10 kΩ"],
        ["$V_{oc}/I_{sc}$", "4.12 V and 1.00 mA", "4.12 kΩ"],
        ["Pot as load", "$V_L$ falls to 2.06 V", "4.1 kΩ"],
        ["Own supply", "1 V gives 0.244 mA", "4.10 kΩ"],
      ],
    },
    board: {
      points: [
        "$V_{Th}$: the voltage of the open terminals",
        "$R_{Th}$: the resistance with the sources off",
        "$I_L = \\dfrac{V_{Th}}{R_{Th} + R_L}$",
        "$R_{Th} = V_{oc}/I_{sc}$",
        "Norton: same resistance, $I_N = V_{Th}/R_{Th}$",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "Any network is worth this much",
      lines: [
        {
          say: "Here is a network with a load. If you change the load, you have to solve everything again.",
          cue: "whole:net,load",
        },
        {
          say: "Thevenin says: from its two terminals, the whole network behaves like one source with one resistor.",
          cue: "box:box,same",
        },
        {
          say: "Find these two values once. Then the current of every load is one short division.",
          cue: "box:vth,rth",
          formula: "I_L = \\dfrac{V_{Th}}{R_{Th} + R_L}",
        },
      ],
    },
    {
      id: "vth",
      title: "The voltage: open the terminals",
      lines: [
        {
          say: "Take the load out, and put a voltmeter between a and b. This is the Thevenin voltage.",
          cue: "open:volt,ends",
          formula: "",
        },
        {
          say: "No current flows out at a, so the resistor in front of it drops nothing. The voltmeter sees only the divider.",
          cue: "open:r3,r2",
          formula: "10 \\times \\dfrac{3.26}{4.65 + 3.26} = 4.12\\text{ V}",
        },
      ],
      stop: {
        question:
          "Why does the 2.2 kΩ resistor not matter for the Thevenin voltage here?",
        say: "Why does the resistor in front of terminal a not matter for the Thevenin voltage here?",
        choices: [
          "It is the smallest of the three",
          "It lies in parallel to the voltmeter",
          "Without a load, no current flows through it",
          "It belongs to the load",
        ],
        answer: 2,
        because:
          "No current means no voltage drop, so terminal a has the same voltage as the node. For $R_{Th}$ it does matter.",
      },
    },
    {
      id: "rth",
      title: "The resistance: sources off",
      lines: [
        {
          say: "Now take the supply out, and put a wire in its place. Then look in from a and b with the ohmmeter.",
          cue: "dead:source,ohm",
          formula: "",
        },
        {
          say: "Through the wire, the first two resistors lie in parallel. The third one is in series with them.",
          cue: "dead:net",
          formula:
            "2.18 + \\dfrac{4.65 \\times 3.26}{4.65 + 3.26} = 4.10\\text{ kΩ}",
        },
        {
          say: "Never use the ohmmeter while the supply still feeds the network. It sends its own small current, and the other voltage spoils it.",
          cue: "dead:ohm",
        },
      ],
    },
    {
      id: "check",
      title: "Compare the two circuits",
      lines: [
        {
          say: "Build the small circuit. Set the supply to four point one two volts, and a variable resistor to four point one kilo ohms.",
          cue: "equal:vth,rth",
          formula: "",
        },
        {
          say: "Then put the same loads into both circuits, one after the other, and read current and voltage.",
          cue: "equal:amp,load,volt",
        },
        {
          say: "Both give the same current for every load, within a hundredth of a milliampere. The load can't tell them apart.",
          cue: "table:4",
        },
        {
          say: "Drawn as a graph, all loads lie on one straight line. It starts at the open voltage, and ends at the current of a short.",
          cue: "line:line,points,open,short",
          formula: "V = V_{Th} - I\\,R_{Th}",
        },
      ],
      stop: {
        question:
          "A network shows 6 V when it is open. With a load of 2 kΩ it shows only 3 V. How big is its Thevenin resistance?",
        say: "A network shows six volts when it is open. With a load of two kilo ohms it shows only three volts. How big is its Thevenin resistance?",
        choices: ["1 kΩ", "3 kΩ", "2 kΩ", "4 kΩ"],
        answer: 2,
        because:
          "Half of the open voltage is left, so the inner resistor takes the other half. It is as big as the load.",
      },
    },
    {
      id: "ways",
      title: "More ways to the resistance",
      lines: [
        {
          say: "You can also divide the open voltage by the current of the shorted terminals. The resistors in our network limit it to one milliampere.",
          cue: "ways:2",
          formula: "R_{Th} = \\dfrac{4.12}{1.00} = 4.12\\text{ kΩ}",
        },
        {
          say: "Or use a potentiometer as the load. Turn it until the voltage is half of the open voltage, take it out, and measure it.",
          cue: "ways:3",
          formula: "",
        },
        {
          say: "Or switch the source off, connect a supply of your own to a and b, and divide its voltage by its current.",
          cue: "ways:4",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Say the theorem, and how you measured each of its two values.",
          cue: "board:2",
        },
        {
          say: "Then find the current for any load with one formula.",
          cue: "board:3",
        },
        {
          say: "Norton is the same thing as a current source. Its resistance is the same as Thevenin's, and it stands in parallel.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const vs = rand.of([12, 18, 24]);
    const [r1, r2, r3] = rand.of([
      [3, 6, 2],
      [6, 3, 1],
      [4, 4, 3],
      [2, 4, 1],
    ] as const);
    const vth = (vs * r2) / (r1 + r2);
    const rth = r3 + (r1 * r2) / (r1 + r2);
    const [v, r, load] = rand.of([
      [6, 2, 4],
      [9, 3, 1.5],
      [5, 4, 6],
      [8, 1.2, 2],
    ] as const);
    const [open, short] = rand.of([
      [6.3, 1.5],
      [4.8, 3.2],
      [9.1, 2.6],
      [5.4, 1.2],
    ] as const);
    const [full, under, on] = rand.of([
      [8, 5, 10],
      [6, 4, 3],
      [9, 6, 5],
      [5, 4, 8],
    ] as const);
    return [
      number(
        `${vs} V feed ${r1} kΩ to a node, and ${r2} kΩ go from the node to b. From the node, ${r3} kΩ lead to a. Which voltage do you measure between a and b without a load?`,
        vth,
        "V",
        `No current flows through the ${r3} kΩ, so only the divider counts: $${vs} \\times ${r2}/(${r1} + ${r2}) = ${tidy(vth)}$ V.`,
      ),
      number(
        `${vs} V feed ${r1} kΩ to a node, and ${r2} kΩ go from the node to b. From the node, ${r3} kΩ lead to a. How big is the Thevenin resistance?`,
        rth,
        "kΩ",
        `With a wire for the source: $${r3} + ${r1} \\parallel ${r2} = ${r3} + ${tidy((r1 * r2) / (r1 + r2))} = ${tidy(rth)}$ kΩ.`,
      ),
      number(
        `A network has $V_{Th}$ = ${v} V and $R_{Th}$ = ${r} kΩ. Which current flows through a load of ${load} kΩ?`,
        v / (r + load),
        "mA",
        `$${v}/(${r} + ${load}) = ${tidy(v / (r + load))}$ mA.`,
      ),
      number(
        `Open, the terminals show ${open} V. Shorted by an ammeter, they give ${short} mA. How big is the Thevenin resistance?`,
        open / short,
        "kΩ",
        `$V_{oc}/I_{sc} = ${open}/${short} = ${tidy(open / short)}$ kΩ.`,
      ),
      number(
        `Open, the terminals show ${full} V. With a load of ${on} kΩ they show ${under} V. How big is the Thevenin resistance?`,
        ((full - under) * on) / under,
        "kΩ",
        `The load takes $${under}/${on} = ${tidy(under / on, 3)}$ mA. The inner resistor drops $${full} - ${under} = ${full - under}$ V, so it has ${tidy(((full - under) * on) / under)} kΩ.`,
      ),
      choice(
        rand,
        "The network has a voltage source and a current source. What do you do with them before you use the ohmmeter?",
        [
          "A wire for the voltage source, a gap for the current source",
          "A gap for both of them",
          "A wire for both of them",
          "A gap for the voltage source, a wire for the current source",
        ],
        "Off means zero volts, which is a wire, or zero current, which is a gap.",
      ),
      sort(
        rand,
        "Is it measured with the source working or switched off?",
        {
          "Source works": [
            "The voltage of the open terminals",
            "The current of the shorted terminals",
          ],
          "Source is off": [
            "The resistance with an ohmmeter",
            "The current that your own supply sends in",
          ],
        },
        "Voltage and short current come from the source. For the resistance alone, the source must be silent.",
      ),
      order(
        rand,
        "Check the theorem for one load. In which order?",
        [
          "Take the load out and measure the open voltage",
          "Put a wire for the source and measure the resistance",
          "Build one source and one resistor with these two values",
          "Connect the load to it and read the current",
          "Compare with the current in the first network",
        ],
        "The small circuit can only be built when both of its values are known.",
      ),
    ];
  },
  viva: [
    {
      ask: "State Thevenin's theorem.",
      say: "Any linear network with two terminals can be replaced by one voltage source in series with one resistor. The source has the open voltage, and the resistor is what you see with the sources off.",
    },
    {
      ask: "How did you measure the Thevenin voltage?",
      say: "I took the load out and put a voltmeter between the two terminals.",
    },
    {
      ask: "How did you measure the Thevenin resistance?",
      say: "I took the supply out, put a wire in its place, and measured between the terminals with the ohmmeter.",
    },
    {
      ask: "May you always short the terminals to find the current?",
      say: "No. Only when the inner resistance keeps the current small. A battery or a mains supply would be destroyed, or destroy your meter.",
    },
    {
      ask: "What is the relation between Thevenin and Norton?",
      say: "Both have the same resistance. In Norton's circuit it stands in parallel to a current source, and this current is the Thevenin voltage divided by the resistance.",
    },
    {
      ask: "What do you do with a dependent source?",
      say: "It stays in. Then the ohmmeter is no help. Use open voltage over short current, or send in one volt and measure the current.",
    },
    {
      ask: "Is the power inside the network the same as in the Thevenin circuit?",
      say: "No. The two agree only for what happens at the terminals. Inside, the real network can lose much more.",
    },
    {
      ask: "Why is the theorem useful?",
      say: "When only the load changes, the rest is solved once. After that, every load needs only one division.",
    },
    {
      ask: "Your open voltage is a little too low. What can be the reason?",
      say: "The voltmeter is itself a very big load. And the resistors differ from their printed values, so I calculate with the measured ones.",
    },
    {
      ask: "Why does the terminal voltage fall when the load takes more current?",
      say: "The Thevenin resistance drops more voltage then. It is the inner resistance of the network.",
    },
  ],
};
export default lesson;
