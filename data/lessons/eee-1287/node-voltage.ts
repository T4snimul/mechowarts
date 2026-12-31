import {
  arrow,
  circle,
  dot,
  ground,
  path,
  resistor,
  text,
} from "@/lib/lessons/draw";
import { choice, number, order } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { battery, tidy } from "./parts-eee-a";
import { currentSource } from "./parts-eee1287-b";

/** Two nodes above a common wire. A resistor joins them, one goes down from each. */
const idea = [
  currentSource(100, 100, 200, "I_1", { part: "in" }),
  path("M100 100H240", { part: "top" }),
  resistor(240, 100, 200, "R_1", { down: true, part: "r1", other: true }),
  resistor(240, 100, 280, "R_2", { part: "r2" }),
  resistor(520, 100, 200, "R_3", { down: true, part: "r3", other: true }),
  path("M100 300H520", { part: "rail" }),
  ground(380, 300, { part: "rail" }),
  dot(240, 100, { part: "node", tone: "action" }),
  dot(520, 100, { part: "node", tone: "action" }),
  text(240, 60, "V_1", { part: "node" }),
  text(520, 60, "V_2", { part: "node" }),
  arrow(240, 112, 240, 156, { part: "kcl", tone: "action" }),
  arrow(254, 100, 318, 100, { part: "kcl", tone: "action" }),
  text(380, 375, "reference", { part: "rail" }),
];

/** A twelve volt source through two ohms to a node, then four ohms to ground. */
const one = [
  path("M110 130V90H190M310 90H500M500 300H110V230", { part: "circuit" }),
  battery(110, 130, 100, "12 V", { down: true, other: true, part: "source" }),
  resistor(190, 90, 120, "2 Ω", { part: "series" }),
  resistor(500, 90, 210, "4 Ω", { down: true, part: "shunt", other: true }),
  ground(500, 300, { part: "shunt" }),
  dot(500, 90, { part: "node", tone: "action" }),
  text(530, 60, "V_1", { part: "node", tone: "action" }),
  arrow(370, 90, 430, 90, { part: "flow", tone: "action" }),
  text(400, 56, "2 A", { part: "flow", tone: "action" }),
];

/** A six volt source between two nodes, with a three amp source feeding them. */
const supernode = [
  circle(120, 190, 30, [], { part: "inject", tone: "action" }),
  arrow(120, 212, 120, 168, { part: "inject", tone: "action" }),
  path("M120 100V160M120 220V300", { part: "inject" }),
  path("M120 100H310M410 100H470", { part: "top" }),
  path("M120 300H470", { part: "rail" }),
  battery(310, 100, 100, "6 V", { part: "source", tone: "action" }),
  resistor(250, 100, 200, "4 Ω", { down: true, part: "r1", other: true }),
  resistor(470, 100, 200, "2 Ω", { down: true, part: "r2", other: true }),
  ground(360, 300, { part: "rail" }),
  dot(250, 100, { part: "node", tone: "action" }),
  dot(470, 100, { part: "node", tone: "action" }),
  text(215, 55, "V_1", { part: "node" }),
  text(510, 55, "V_2", { part: "node" }),
  text(76, 190, "3 A", { part: "inject", at: "end" }),
  path("M176 28H556V128H176z", { part: "box", tone: "action", dashed: true }),
];

const lesson: Lesson = {
  id: "node-voltage",
  course: "EEE 1287",
  title: "The node voltage method",
  topics: ["Node voltage and mesh current methods"],
  asked:
    "In all nine finals, mostly for 4 or 5 marks: find the node voltages of a circuit, or explain the method and the supernode. Class tests give 4 to 10 marks.",
  recap: "write",
  stages: {
    idea: {
      label:
        "Two nodes above a common bottom wire, the reference. A current source I1 feeds node 1. R1 goes from node 1 to the reference, R2 joins node 1 and node 2, and R3 goes from node 2 to the reference. Arrows show the currents that leave node 1.",
      draw: idea,
    },
    one: {
      label:
        "A twelve volt battery feeds a two ohm resistor to a node, and a four ohm resistor goes from that node to ground. The node voltage is V1.",
      draw: one,
    },
    supernode: {
      label:
        "A three amp source feeds the top wire. A six volt source sits between node one and node two, with its plus at node one. Four ohms goes from node one to ground and two ohms from node two to ground.",
      draw: supernode,
    },
    write: {
      steps: [
        "Pick one node as the reference, usually the bottom wire",
        "Name the other node voltages from it",
        "Write KCL at each unknown node: currents leaving = current fed in",
        "For a source between two nodes, write one supernode KCL and the voltage constraint",
        "Solve the equations and check with KCL or power",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "Voltages at the nodes",
      lines: [
        {
          say: "In the node method we stop looking for branch currents first. We give each node a voltage, measured from one chosen node called the reference.",
          cue: "idea:rail,node",
        },
        {
          say: "The reference is often the bottom wire, marked with ground. Set its voltage to zero. Then every branch voltage is just the difference of two node voltages.",
          cue: "idea:rail",
          formula: "v_{branch} = v_a - v_b",
        },
        {
          say: "Now write KCL at every node except the reference. The current that leaves through a resistor is this node voltage minus the next one, over the resistance.",
          cue: "idea:kcl,node",
          formula: "\\dfrac{V_1}{R_1} + \\dfrac{V_1 - V_2}{R_2} = I_1",
        },
        {
          say: "Every node except the reference gives one equation. More branches between them add only terms. That is why the method suits a circuit with many branches.",
          cue: "idea:r1,r2,r3,node",
        },
      ],
      stop: {
        question:
          "A circuit has four nodes, one of them the reference. How many unknown node voltages are there?",
        say: "A circuit has four nodes, and one of them is the reference. How many unknown node voltages are there?",
        choices: ["Four", "Three", "Two", "One"],
        answer: 1,
        because:
          "The reference is zero, so each of the other three nodes has one unknown voltage.",
      },
    },
    {
      id: "one",
      title: "One unknown node",
      lines: [
        {
          say: "Here is the smallest case. The bottom wire is zero, and the node between the two resistors is at V one.",
          cue: "one:circuit,node",
          formula: "",
        },
        {
          say: "The current that goes down is V one over four. The current that leaves to the left is V one minus twelve, over two.",
          cue: "one:shunt,series",
          formula: "\\dfrac{V_1 - 12}{2} + \\dfrac{V_1}{4} = 0",
        },
        {
          say: "Multiply by four: two V one minus twenty four, plus V one, equals zero. So V one is eight volts.",
          cue: "one:node",
          formula: "V_1 = 8\\text{ V}",
        },
        {
          say: "Check: two amperes come from the source, and two amperes go down through the four ohm resistor.",
          cue: "one:flow",
          formula: "\\dfrac{12 - 8}{2} = 2\\text{ A} = \\dfrac{8}{4}",
        },
      ],
      stop: {
        question:
          "In the same circuit, the 4 Ω resistor is changed to 1 Ω. What is the node voltage now?",
        say: "In the same circuit, the four ohm resistor is changed to one ohm. What is the node voltage now?",
        choices: ["8 V", "3 V", "4 V", "6 V"],
        answer: 2,
        because:
          "$\\dfrac{V_1 - 12}{2} + \\dfrac{V_1}{1} = 0$ gives $V_1 - 12 + 2V_1 = 0$, so $V_1 = 4$ V. A smaller resistor pulls the node lower.",
      },
    },
    {
      id: "form",
      title: "The pattern",
      lines: [
        {
          say: "Collect the terms with the same voltage in a KCL equation, and a pattern appears.",
          cue: "idea:node",
        },
        {
          say: "The node voltage times the sum of its conductances, minus each neighbour times its conductance, equals the current pushed in.",
          cue: "idea:node,r1,r2,in",
          formula: "(G_1 + G_2)V_1 - G_2V_2 = I_1",
        },
        {
          say: "The conductance is one over the resistance, in siemens. For this pattern, first change a voltage source with a series resistor into a current source.",
          cue: "idea:in,r1",
          formula: "G = \\dfrac{1}{R}",
        },
        {
          say: "With a dependent source, write its value in terms of the node voltages, then put it into the same equations.",
          cue: "idea:in,node",
        },
      ],
    },
    {
      id: "super",
      title: "The supernode",
      lines: [
        {
          say: "What if a voltage source sits between two unknown nodes? Its current is unknown, so we cannot write KCL at either node alone.",
          cue: "supernode:source,node",
        },
        {
          say: "Draw a box around both nodes and the source between them. Write KCL for the whole box: the currents that leave through the resistors add up to the current fed in.",
          cue: "supernode:box,r1,r2,inject",
          formula: "\\dfrac{V_1}{4} + \\dfrac{V_2}{2} = 3",
        },
        {
          say: "Then write the voltage constraint of the source. Its plus is at node one, so V one is V two plus six.",
          cue: "supernode:source",
          formula: "V_1 - V_2 = 6",
        },
        {
          say: "Put V two plus six in place of V one. That gives V two equals two volts, and V one equals eight volts.",
          cue: "supernode:node",
          formula: "V_2 = 2\\text{ V}, \\quad V_1 = 8\\text{ V}",
        },
      ],
      stop: {
        question:
          "In the supernode circuit, what is the current through the 4 Ω resistor, in A?",
        say: "In the supernode circuit, what is the current through the four ohm resistor, in amperes?",
        choices: ["2 A", "4 A", "1 A", "8 A"],
        answer: 0,
        because:
          "$I = V_1/4 = 8/4 = 2$ A. The other one ampere goes through the two ohm resistor, so the three amp source is balanced.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw the circuit again and mark the reference node with ground.",
          cue: "write:1",
        },
        {
          say: "Name the other node voltages, then write KCL at each one, with every current as voltage over resistance.",
          cue: "write:3",
        },
        {
          say: "If a voltage source joins two unknown nodes, write one supernode equation and the source constraint.",
          cue: "write:4",
        },
        {
          say: "Solve the equations, then check that the currents at one node add up.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const v = rand.of([12, 18, 24]);
    const r1 = rand.of([2, 4, 6]);
    const r2 = rand.of([4, 6, 12]);
    const node = (v * r2) / (r1 + r2);
    const current = rand.of([4, 6, 9, 12]);
    const g1 = rand.of([2, 3, 4]);
    const g2 = rand.of([6, 12]);
    const vn = current / (1 / g1 + 1 / g2);
    const source = rand.of([4, 6, 10]);
    const rs = rand.of([2, 4]);
    const rp = rand.of([4, 8]);
    const injected = rand.of([6, 8]);
    const v2 = (injected - source / rs) / (1 / rs + 1 / rp);
    const v1 = v2 + source;
    return [
      number(
        `A source of ${v} V feeds ${r1} Ω to a node, and ${r2} Ω goes from the node to ground. What is the node voltage, in V?`,
        node,
        "V",
        `KCL: $\\dfrac{V - ${v}}{${r1}} + \\dfrac{V}{${r2}} = 0$, so $V = ${v} \\times \\dfrac{${r2}}{${r1} + ${r2}} = ${tidy(node)}$ V.`,
      ),
      number(
        `A current source of ${current} A feeds a node that has ${g1} Ω and ${g2} Ω to ground, in parallel. What is the node voltage, in V?`,
        vn,
        "V",
        `$\\left(\\dfrac{1}{${g1}} + \\dfrac{1}{${g2}}\\right)V = ${current}$, so $V = ${tidy(vn)}$ V.`,
      ),
      number(
        `A source of ${source} V (plus at node one) sits between nodes one and two. Node one has ${rs} Ω to ground and node two has ${rp} Ω to ground, and a source of ${injected} A feeds node one from ground. What is $V_2$, in V?`,
        v2,
        "V",
        `Supernode KCL: $\\dfrac{V_2 + ${source}}{${rs}} + \\dfrac{V_2}{${rp}} = ${injected}$, so $V_2 = ${tidy(v2)}$ V and $V_1 = ${tidy(v1)}$ V.`,
        2,
      ),
      choice(
        rand,
        "Which node is the best choice for the reference in nodal analysis?",
        [
          "A node joined to the most branches, such as the bottom wire",
          "The node with the highest voltage",
          "The node next to the positive source terminal",
          "Any node with only two branches",
        ],
        "The reference is zero, so picking the busiest node makes the most equations simple. Any node is correct in principle.",
      ),
      choice(
        rand,
        "A voltage source is connected between two non-reference nodes. What is the supernode method?",
        [
          "Treat both nodes and the source as one region, write one KCL for it, and add the source voltage equation",
          "Replace the source by a wire and solve the two nodes separately",
          "Set one of the two nodes to zero",
          "Ignore the source current and write KCL at each node alone",
        ],
        "The source current is unknown, so KCL at either node alone has an extra unknown. Enclosing both nodes removes that current from the KCL equation, and the source gives the voltage difference.",
      ),
      order(
        rand,
        "Put the steps of the node voltage method in order.",
        [
          "Choose the reference node and set it to zero",
          "Name every other node voltage",
          "Write KCL at each unknown node",
          "Solve the equations for the node voltages",
        ],
        "Each non-reference node gives one KCL equation, so the equations and the unknowns match.",
      ),
    ];
  },
  written: [
    (rand) => {
      const current = rand.of([6, 8, 10]);
      const r1 = rand.of([1, 2]);
      const r2 = rand.of([2, 4]);
      const r3 = rand.of([1, 2]);
      // Solve (1/r1 + 1/r2)v1 - (1/r2)v2 = current, and -(1/r2)v1 + (1/r2 + 1/r3)v2 = 0.
      const a = 1 / r1 + 1 / r2;
      const b = 1 / r2;
      const c = 1 / r2 + 1 / r3;
      const v1 = (current * c) / (a * c - b * b);
      const v2 = (b * v1) / c;
      return {
        ask: `A current source of ${current} A feeds node 1 from ground. Node 1 has a resistor of ${r1} Ω to ground, node 1 and node 2 are joined by a resistor of ${r2} Ω, and node 2 has a resistor of ${r3} Ω to ground. Draw the circuit and use nodal analysis to find $v_1$ and $v_2$, and the current in each resistor.`,
        guide: [
          [
            1,
            "The circuit with the bottom wire as reference and $v_1$, $v_2$ marked",
          ],
          [
            1,
            `Node 1: $\\dfrac{v_1}{${r1}} + \\dfrac{v_1 - v_2}{${r2}} = ${current}$`,
          ],
          [1, `Node 2: $\\dfrac{v_2 - v_1}{${r2}} + \\dfrac{v_2}{${r3}} = 0$`],
          [1, `Solving gives $v_1 = ${tidy(v1)}$ V and $v_2 = ${tidy(v2)}$ V`],
          [
            1,
            `Currents: $${tidy(v1 / r1)}$ A, $${tidy((v1 - v2) / r2)}$ A and $${tidy(v2 / r3)}$ A. The first and the last, which go to ground, add to ${current} A`,
          ],
        ],
      };
    },
    () => ({
      ask: "Explain the node voltage method and its steps. What is a supernode, and when do you need one?",
      guide: [
        [
          1,
          "Choose one node as reference, set it to zero, and name every other node voltage from it",
        ],
        [
          1,
          "Write KCL at each non-reference node, with resistor currents as voltage differences over resistance",
        ],
        [1, "Solve the resulting simultaneous equations for the node voltages"],
        [
          1,
          "A supernode is a region enclosing a voltage source between two non-reference nodes and its connected elements",
        ],
        [
          1,
          "Write one KCL for the whole region, and add the source voltage as the difference of the two node voltages",
        ],
      ],
    }),
  ],
  past: {
    test: [
      "326583f7-c8cc-4461-8a12-33a74df2743b",
      "7df04c18-9d5c-4914-a17c-4975b484123a",
      "f6c5dd9b-050f-4c66-8606-5f2b3cd4b46d",
      "b6004b4c-19e2-4222-8762-74282e9043bd",
    ],
    final: [
      "4028a8c6-e14e-4682-863f-09752d3d236d",
      "6b99fc6b-74e3-4463-a1c2-b94dc8764df5",
      "7efcb06d-14ca-4185-8cb0-0eec757ce092",
      "871a7224-480c-4f0b-9aa3-6ad848b0976a",
      "9fe56b2c-6528-4da9-bf0b-277ae4d2b9ed",
    ],
  },
};
export default lesson;
