import { arrow, dot, path, resistor, text } from "@/lib/lessons/draw";
import { choice, number, order } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { battery, dependent, post, sign, tidy } from "./parts-eee-a";
import { currentSource } from "./parts-eee1287-b";

/** A box with two terminals, beside its Thevenin equivalent. */
const idea = [
  path("M60 100H250V300H60z", { part: "box" }),
  text(155, 180, "linear", { part: "box" }),
  text(155, 215, "network", { part: "box" }),
  path("M250 150H320M250 250H320", { part: "box" }),
  post(320, 150, { part: "box" }),
  post(320, 250, { part: "box" }),
  text(335, 120, "a", { part: "box" }),
  text(335, 285, "b", { part: "box" }),
  battery(410, 160, 90, "V_{Th}", {
    down: true,
    other: true,
    part: "equiv",
    tone: "action",
  }),
  path("M410 160V120H470M570 120H620", { part: "equiv" }),
  resistor(470, 120, 100, "R_{Th}", {
    part: "equiv",
    tone: "action",
  }),
  path("M410 250V290H620", { part: "equiv" }),
  post(620, 120, { part: "equiv" }),
  post(620, 290, { part: "equiv" }),
  text(640, 95, "a", { part: "equiv" }),
  text(640, 325, "b", { part: "equiv" }),
];

/** A source, a series resistor, and one across the open terminals. */
const network = ([volts, series, shunt]: string[]) => [
  path("M110 130V90H160M280 90H514", { part: "circuit" }),
  path("M514 300H110V230", { part: "bottom" }),
  battery(110, 130, 100, volts, { down: true, other: true, part: "source" }),
  resistor(160, 90, 120, series, { part: "series" }),
  resistor(420, 90, 210, shunt, { down: true, part: "shunt", other: true }),
  dot(420, 90, { part: "node", tone: "action" }),
  dot(420, 300, { part: "node", tone: "action" }),
  post(520, 90, { part: "terminal", tone: "action" }),
  post(520, 300, { part: "terminal", tone: "action" }),
  text(545, 85, "a", { part: "terminal" }),
  text(545, 325, "b", { part: "terminal" }),
  text(485, 195, "V_{Th}", { part: "node", tone: "action" }),
  sign(385, 140, true, { part: "shunt" }),
  sign(385, 240, false, { part: "shunt" }),
];

/** The same, with the voltage source replaced by a wire. */
const dead = [
  path("M110 90H160M280 90H514", { part: "circuit" }),
  path("M514 300H110", { part: "bottom" }),
  path("M110 90V300", { part: "circuit off", tone: "action" }),
  text(130, 195, "short", { part: "off", tone: "action", at: "start" }),
  resistor(160, 90, 120, "3 Ω", { part: "series" }),
  resistor(420, 90, 210, "6 Ω", { down: true, part: "shunt", other: true }),
  dot(420, 90, { part: "node", tone: "action" }),
  dot(420, 300, { part: "node", tone: "action" }),
  post(520, 90, { part: "terminal", tone: "action" }),
  post(520, 300, { part: "terminal", tone: "action" }),
  text(545, 85, "a", { part: "terminal" }),
  text(545, 325, "b", { part: "terminal" }),
  text(485, 195, "R_{Th}", { part: "node", tone: "action" }),
  arrow(590, 195, 540, 195, { part: "look", tone: "action" }),
  text(610, 160, "look in", { part: "look", at: "end" }),
];

/** The Thevenin source with a four ohm load. */
const load = [
  path("M110 130V90H170M270 90H560V120M560 270V300H110V230", {
    part: "circuit",
  }),
  battery(110, 130, 100, "12 V", { down: true, other: true, part: "source" }),
  resistor(170, 90, 100, "2 Ω", { part: "rth" }),
  resistor(560, 120, 150, "4 Ω", {
    down: true,
    part: "load",
    other: true,
  }),
  dot(560, 90, { part: "node", tone: "action" }),
  dot(560, 300, { part: "node", tone: "action" }),
  arrow(370, 90, 440, 90, { part: "flow", tone: "action" }),
  text(405, 56, "I", { part: "flow", tone: "action" }),
  text(590, 80, "a", { part: "node" }),
  text(590, 310, "b", { part: "node" }),
];

/** Four ohms and a dependent source between a and b, with a test source. */
const test = [
  path("M170 90H480M170 300H480", { part: "wires" }),
  dependent(170, 90, 210, "current", { part: "follows", tone: "action" }),
  text(120, 195, "0.5 i_x", { part: "follows", tone: "action", at: "end" }),
  resistor(330, 90, 210, "4 Ω", { down: true, part: "ohms" }),
  arrow(330, 104, 330, 148, { part: "ohms" }),
  text(306, 126, "i_x", { part: "ohms", at: "end" }),
  dot(330, 90),
  dot(330, 300),
  post(486, 90, { part: "ends" }),
  post(486, 300, { part: "ends" }),
  text(486, 56, "a", { part: "ends" }),
  text(486, 336, "b", { part: "ends" }),
  path("M492 90H570M492 300H570", { part: "try", dashed: true }),
  currentSource(570, 90, 210, "1 A", { part: "try", other: false }),
];

const lesson: Lesson = {
  id: "thevenin-theorem",
  course: "EEE 1287",
  title: "Thevenin's theorem: a source and one resistance",
  topics: ["Thevenin’s and Norton’s theorems"],
  asked:
    "In all nine finals, mostly for 4 to 6 marks: state the theorem and find the Thevenin equivalent at the terminals a-b. Class tests give 5 to 10 marks.",
  recap: "write",
  stages: {
    idea: {
      label:
        "Left, a linear network drawn as a box with terminals a and b. Right, its Thevenin equivalent: a voltage source VTh in series with a resistance RTh between the same two terminals.",
      draw: idea,
    },
    open: {
      label:
        "An eighteen volt battery feeds a three ohm resistor to terminal a, with a six ohm resistor from a to terminal b. The terminals are open, and VTh is the voltage across the six ohm resistor.",
      draw: network(["18 V", "3 Ω", "6 Ω"]),
    },
    dead: {
      label:
        "The same circuit with the battery replaced by a wire. Looking into terminals a and b, the three ohm and six ohm resistors are in parallel.",
      draw: dead,
    },
    load: {
      label:
        "The Thevenin equivalent of the circuit: a twelve volt source in series with two ohms, connected to a four ohm load. The current I runs clockwise.",
      draw: load,
    },
    test: {
      label:
        "Between a and b lie a resistor of 4 ohms, with the current i x going down through it, and a dependent current source that pushes 0.5 i x up into a. Outside, a test source pushes 1 ampere into a.",
      draw: test,
    },
    write: {
      steps: [
        "Remove the load and leave a and b open",
        "Find $V_{Th}$, the open circuit voltage across a-b",
        "Turn off every independent source: short voltage sources, open current sources",
        "Find $R_{Th}$ looking into a-b, or use $R_{Th} = V_{Th}/I_{sc}$",
        "Redraw as $V_{Th}$ in series with $R_{Th}$, then connect the load",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "A simpler circuit",
      lines: [
        {
          say: "Any linear network with two terminals behaves, from outside, like one voltage source in series with one resistance. That is Thevenin's theorem.",
          cue: "idea:box,equiv",
        },
        {
          say: "The source, V Th, is the open circuit voltage. The resistance, R Th, is what the network shows when its sources are turned off.",
          text: "The source, $V_{Th}$, is the open circuit voltage. The resistance, $R_{Th}$, is what the network shows when its sources are turned off.",
          cue: "idea:equiv",
          formula: "V_{Th}, \\quad R_{Th}",
        },
        {
          say: "Whatever load you connect to a and b, the voltage and current it gets are the same as from the full network. So you can replace a whole circuit by two parts.",
          cue: "idea:equiv",
        },
      ],
      stop: {
        question:
          "What does a Thevenin equivalent keep the same as the original network?",
        say: "What does a Thevenin equivalent keep the same as the original network?",
        choices: [
          "The voltage and current at the terminals for any load",
          "The power lost inside the network",
          "The number of resistors in the network",
          "The current in every branch inside the network",
        ],
        answer: 0,
        because:
          "The equivalent is built to match the terminal voltage and current. The inside of the box is gone, so its internal currents and losses are not represented.",
      },
    },
    {
      id: "vth",
      title: "The open circuit voltage",
      lines: [
        {
          say: "Remove the load, so terminals a and b are open. No current leaves a, so the three ohm and six ohm resistors are simply in series.",
          cue: "open:circuit,terminal",
          formula: "",
        },
        {
          say: "The current round the loop is eighteen volts over nine ohms, two amperes.",
          cue: "open:series,shunt",
          formula: "i = \\dfrac{18}{3 + 6} = 2\\text{ A}",
        },
        {
          say: "The open circuit voltage is the drop across the six ohm resistor, two amperes times six ohms, twelve volts. That is V Th.",
          text: "The open circuit voltage is the drop across the six ohm resistor, two amperes times six ohms, twelve volts. That is $V_{Th}$.",
          cue: "open:node,shunt",
          formula: "V_{Th} = 2 \\times 6 = 12\\text{ V}",
        },
        {
          say: "Watch the sign of the terminals. Here a is the positive side, because current enters the top of the six ohm resistor from the source.",
          cue: "open:terminal",
        },
      ],
      stop: {
        question:
          "A 20 V source feeds 4 Ω in series with 6 Ω across the open terminals. What is $V_{Th}$?",
        say: "A twenty volt source feeds four ohms in series with six ohms across the open terminals. What is the Thevenin voltage?",
        choices: ["20 V", "12 V", "8 V", "2 V"],
        answer: 1,
        because:
          "$V_{Th} = 20 \\times \\dfrac{6}{4 + 6} = 12$ V, the voltage divider across the six ohm resistor.",
      },
    },
    {
      id: "rth",
      title: "The resistance looking in",
      lines: [
        {
          say: "Now turn off the independent sources. The eighteen volt source becomes a short, so the left side is a plain wire.",
          cue: "dead:circuit,off",
          formula: "",
        },
        {
          say: "Look into a and b. The three ohm resistor now joins the top node to the bottom wire, and the six ohm resistor does the same. They are in parallel.",
          cue: "dead:look,series,shunt",
          formula: "R_{Th} = 3 \\parallel 6 = \\dfrac{18}{9} = 2\\text{ Ω}",
        },
        {
          say: "Another way leaves the sources on. Join a and b with a wire, and find the current in it. Then R Th is V Th over that current.",
          text: "Another way leaves the sources on. Join a and b with a wire, and find the current in it. Then $R_{Th}$ is $V_{Th}$ over that current.",
          cue: "open:terminal,source",
          formula: "R_{Th} = \\dfrac{V_{Th}}{I_{sc}}",
        },
      ],
      stop: {
        question:
          "A network has $V_{Th}$ = 12 V and a short circuit current of 3 A. What is $R_{Th}$?",
        say: "A network has a Thevenin voltage of twelve volts and a short circuit current of three amperes. What is the Thevenin resistance?",
        choices: ["36 Ω", "4 Ω", "9 Ω", "0.25 Ω"],
        answer: 1,
        because:
          "$R_{Th} = V_{Th}/I_{sc} = 12/3 = 4$ Ω. It is the resistance seen when the sources are off.",
      },
    },
    {
      id: "dependent",
      title: "With a dependent source",
      lines: [
        {
          say: "A dependent source is never turned off. Turn off the others, and push a test current into a. One ampere is easy.",
          cue: "test:follows,try",
          formula: "R_{Th} = \\dfrac{V_{test}}{I_{test}}",
        },
        {
          say: "Here the diamond adds half of i x to the node. So the one ampere and that half together make i x. It is two amperes.",
          text: "Here the diamond adds half of $i_x$ to the node. So the one ampere and that half together make $i_x$. It is two amperes.",
          cue: "test:follows,ohms,try",
          formula: "1 + 0.5i_x = i_x \\;\\Rightarrow\\; i_x = 2\\text{ A}",
        },
        {
          say: "Two amperes in four ohms make eight volts. Divide by the test current: R Th is eight ohms, and not four.",
          text: "Two amperes in four ohms make eight volts. Divide by the test current: $R_{Th}$ is eight ohms, and not four.",
          cue: "test:ohms,ends",
          formula: "R_{Th} = \\dfrac{2 \\times 4}{1} = 8\\ \\Omega",
        },
      ],
    },
    {
      id: "use",
      title: "Connect the load",
      lines: [
        {
          say: "Back to our circuit. It is now twelve volts in series with two ohms. Connect the four ohm load between a and b.",
          cue: "load:circuit",
          formula: "",
        },
        {
          say: "The same current runs through two ohms and four ohms, so it is twelve volts over six ohms, two amperes.",
          cue: "load:rth,load,flow",
          formula: "I = \\dfrac{12}{2 + 4} = 2\\text{ A}",
        },
        {
          say: "The load voltage is two amperes times four ohms, eight volts. One line gives the answer for any load resistance.",
          cue: "load:node",
          formula: "V_L = 2 \\times 4 = 8\\text{ V}",
        },
      ],
      stop: {
        question:
          "The Thevenin equivalent has $V_{Th}$ = 12 V and $R_{Th}$ = 2 Ω. What current flows through a 10 Ω load?",
        say: "The Thevenin equivalent has twelve volts and two ohms. What current flows through a ten ohm load?",
        choices: ["1 A", "1.2 A", "6 A", "0.83 A"],
        answer: 0,
        because:
          "$I = 12/(2 + 10) = 1$ A. The two ohm resistance is always in series with the load.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Redraw the circuit with the load removed and a and b marked open.",
          cue: "write:1",
        },
        {
          say: "Find the open circuit voltage across a and b, with its sign.",
          cue: "write:2",
        },
        {
          say: "Short the voltage sources and open the current sources, then find the resistance looking in.",
          cue: "write:3",
        },
        {
          say: "Draw the source and resistance in series, and connect the load to find its current.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const v = rand.of([12, 18, 24]);
    const r1 = rand.of([2, 3, 4]);
    const r2 = rand.of([4, 6, 8]);
    const vth = (v * r2) / (r1 + r2);
    const rth = (r1 * r2) / (r1 + r2);
    const rl = rand.of([2, 4, 6]);
    const share = rand.of([0.2, 0.5, 0.75]);
    const ohms = rand.of([4, 6, 10]);
    return [
      number(
        `A source of ${v} V is in series with ${r1} Ω to terminal a, and ${r2} Ω is connected from a to terminal b. Terminals a-b are open. What is $V_{Th}$, in V?`,
        vth,
        "V",
        `The two resistors are in series: $V_{Th} = ${v} \\times \\dfrac{${r2}}{${r1} + ${r2}} = ${tidy(vth)}$ V.`,
      ),
      number(
        `A source of ${v} V is in series with ${r1} Ω to terminal a, and ${r2} Ω is connected from a to terminal b. What is $R_{Th}$ looking into a-b, in Ω?`,
        rth,
        "Ω",
        `With the source shorted, the resistors are in parallel: $R_{Th} = \\dfrac{${r1} \\times ${r2}}{${r1} + ${r2}} = ${tidy(rth)}$ Ω.`,
      ),
      number(
        `A Thevenin equivalent has $V_{Th}$ = ${v} V and $R_{Th}$ = ${r1} Ω. What current flows through a load of ${rl} Ω, in A?`,
        v / (r1 + rl),
        "A",
        `$I = \\dfrac{V_{Th}}{R_{Th} + R_L} = \\dfrac{${v}}{${r1} + ${rl}} = ${tidy(v / (r1 + rl))}$ A.`,
      ),
      choice(
        rand,
        "How do you find $R_{Th}$ of a network that has independent sources only?",
        [
          "Turn off the sources: short voltage sources, open current sources, then find the resistance looking in",
          "Remove all the resistors and keep the sources",
          "Set every source to its original value and open the terminals",
          "Short the terminals and measure the open circuit voltage",
        ],
        "Turning off independent sources leaves a passive resistor network. Look into a-b and reduce it with series and parallel rules.",
      ),
      number(
        `Between the terminals a and b lies a resistor of ${ohms} Ω, and the current $i_x$ goes down through it from a to b. Beside it, a dependent current source pushes $${share}i_x$ into a. How big is $R_{Th}$, in Ω?`,
        ohms / (1 - share),
        "Ω",
        `Push 1 A into a: $1 + ${share}i_x = i_x$, so $i_x = ${tidy(1 / (1 - share))}$ A. The voltage is $${tidy(1 / (1 - share))} \\times ${ohms} = ${tidy(ohms / (1 - share))}$ V, so $R_{Th} = ${tidy(ohms / (1 - share))}$ Ω.`,
      ),
      order(
        rand,
        "Put the steps for finding a Thevenin equivalent in order.",
        [
          "Remove the load and leave the terminals open",
          "With the sources still on, find the open circuit voltage",
          "Now turn off the independent sources and find the resistance looking in",
          "Draw the source in series with the resistance and reconnect the load",
        ],
        "The open circuit voltage and the resistance seen with sources off are the two numbers of the equivalent.",
      ),
    ];
  },
  written: [
    (rand) => {
      const v = rand.of([18, 24]);
      const r1 = rand.of([2, 3]);
      const r2 = rand.of([6, 8]);
      const rl = rand.of([2, 4]);
      const vth = (v * r2) / (r1 + r2);
      const rth = (r1 * r2) / (r1 + r2);
      const il = vth / (rth + rl);
      return {
        ask: `A source of ${v} V is in series with a resistor of ${r1} Ω to terminal a. A resistor of ${r2} Ω connects terminal a to terminal b, which is the bottom wire. Find the Thevenin equivalent of the network at a-b. Then connect a load of ${rl} Ω between a and b and find the current through it.`,
        guide: [
          [1, "The circuit drawn with a and b open and the load removed"],
          [
            1,
            `With a-b open the resistors are in series, so $V_{Th} = ${v} \\times \\dfrac{${r2}}{${r1} + ${r2}} = ${tidy(vth)}$ V`,
          ],
          [
            1,
            `Short the source: $R_{Th} = ${r1} \\parallel ${r2} = ${tidy(rth)}$ Ω`,
          ],
          [
            1,
            `The equivalent: $V_{Th} = ${tidy(vth)}$ V in series with $R_{Th} = ${tidy(rth)}$ Ω`,
          ],
          [
            1,
            `With the load: $I = \\dfrac{${tidy(vth)}}{${tidy(rth)} + ${rl}} = ${tidy(il)}$ A`,
          ],
        ],
        figure: {
          label: `A source of ${v} volts in series with ${r1} ohms to terminal a, and ${r2} ohms from a to terminal b.`,
          draw: network([`${v} V`, `${r1} Ω`, `${r2} Ω`]),
        },
      };
    },
    () => ({
      ask: "State Thevenin's theorem. Explain the steps to find the Thevenin voltage and resistance, and say what changes when the network contains a dependent source.",
      guide: [
        [
          1,
          "Any linear two terminal network can be replaced by a voltage source $V_{Th}$ in series with a resistance $R_{Th}$",
        ],
        [
          1,
          "$V_{Th}$ is the open circuit voltage across the terminals with the load removed",
        ],
        [
          1,
          "Turn off the independent sources: short voltage sources and open current sources, then find the resistance looking into the terminals",
        ],
        [
          1,
          "$R_{Th}$ can also be found from $V_{Th}/I_{sc}$, where $I_{sc}$ is the short circuit current",
        ],
        [
          1,
          "A dependent source is never turned off; leave it in and apply a test source to get $R_{Th} = V_{test}/I_{test}$",
        ],
      ],
    }),
  ],
  past: {
    test: [
      "212d2fbe-6233-48f6-99c5-01f2643b8f58",
      "52f9e036-929a-48e2-9abd-24dae002f5bf",
      "8809eec1-7909-4d5b-9715-3bf833ec220e",
    ],
    final: [
      "04a26503-903c-45bf-a02c-b1b87d8edbec",
      "9061452b-6986-448e-8265-7bb9b79b1dde",
      "92494c66-7b33-4450-9dff-881e133a58f3",
      "c2e4244f-646e-466c-b5c2-2025bd61b40d",
      "64911b96-9ec9-49b8-b22c-2367023dac39",
    ],
  },
};
export default lesson;
