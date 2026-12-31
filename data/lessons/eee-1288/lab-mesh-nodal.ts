import {
  arrow,
  dot,
  ground,
  line,
  path,
  resistor,
  source,
  text,
  type Draw,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { besideDown, supply, tidy } from "./parts-eee-me-lab";

/** A mesh current: three quarters of a circle, clockwise, with its name. */
const mesh = (x: number, y: number, name: string, part: string): Draw => [
  path(
    `M${x - 32} ${y + 32}A45 45 0 1 1 ${x + 32} ${y + 32}m15 -4l-15 4l1 -15`,
    { part, tone: "action" },
  ),
  text(x, y, name, { part, tone: "action" }),
];

/** The arrow through a resistor that lies on a wire at y. */
const turn = (x: number, y: number, part: string) =>
  arrow(x - 30, y + 26, x + 30, y - 24, { part });

const lesson: Lesson = {
  id: "lab-mesh-nodal",
  course: "EEE 1288",
  title: "Mesh and nodal analysis against the meters",
  topics: ["Verification of mesh and nodal analysis"],
  asked:
    "It is the last experiment of the older manual of the department. The present list doesn't have it, but the exams of the theory course ask both methods nearly every year.",
  recap: "board",
  stages: {
    mesh: {
      label:
        "A supply feeds 108 ohms and an ammeter to a node. 37 ohms go down from the node. A variable resistor of 370 ohms and a second ammeter close the right loop. A mesh current turns clockwise in each loop.",
      draw: [
        supply(90, 100, 230, "", { part: "supply" }),
        text(46, 215, "V_s", { part: "supply", at: "end" }),
        resistor(90, 100, 120, "108 Ω", { part: "r1 r" }),
        source(210, 100, 120, "A", { part: "a1", tone: "action" }),
        resistor(330, 100, 230, "37 Ω", { down: true, part: "mid r" }),
        resistor(330, 100, 200, "", { part: "r3 r" }),
        text(430, 48, "370 Ω", { part: "r3 r" }),
        turn(430, 100, "r3 r"),
        line(530, 100, 610, 100),
        source(610, 100, 230, "A", { down: true, part: "a2", tone: "action" }),
        line(90, 330, 610, 330),
        dot(330, 100),
        dot(330, 330),
        mesh(214, 228, "I_1", "i1"),
        mesh(508, 228, "I_2", "i2"),
      ],
    },
    node: {
      label:
        "A supply feeds 370 ohms to node 1. 108 ohms join node 1 and node 2. Each node has 37 ohms to ground, with a voltmeter across it. A variable resistor of 370 ohms leads from node 2 to ground.",
      draw: [
        supply(80, 100, 230, "", { part: "supply" }),
        text(50, 146, "V_s", { part: "supply", at: "end" }),
        resistor(80, 100, 130, "", { part: "in r" }),
        text(134, 66, "370 Ω", { part: "in r" }),
        resistor(210, 100, 230, "37 Ω", {
          down: true,
          other: true,
          part: "down1 r",
        }),
        besideDown(210, 140, 290, 70, { part: "v1", tone: "action" }),
        resistor(210, 100, 230, "108 Ω", { part: "link r" }),
        resistor(440, 100, 230, "37 Ω", {
          down: true,
          other: true,
          part: "down2 r",
        }),
        besideDown(440, 140, 290, 70, { part: "v2", tone: "action" }),
        resistor(440, 100, 190, "", { part: "out r" }),
        text(550, 48, "370 Ω", { part: "out r" }),
        turn(535, 100, "out r"),
        line(630, 100, 630, 330),
        line(80, 330, 630, 330),
        dot(210, 100, { part: "v1", tone: "action" }),
        dot(440, 100, { part: "v2", tone: "action" }),
        text(210, 58, "V_1", { part: "v1", tone: "action" }),
        text(440, 58, "V_2", { part: "v2", tone: "action" }),
        ground(325, 330, { part: "ground" }),
      ],
    },
    currents: {
      head: ["$R$ (Ω)", "$I_1$, mA", "read", "$I_2$, mA", "read"],
      rows: [
        ["370", "706", "701", "64.2", "63.5"],
        ["150", "726", "720", "144", "142"],
        ["100", "741", "735", "200", "198"],
        ["50", "774", "767", "329", "325"],
      ],
    },
    voltages: {
      head: ["$R$", "$V_1$ (V)", "read", "$V_2$ (V)", "read"],
      rows: [
        ["370 Ω", "7.35", "7.29", "1.74", "1.73"],
        ["150 Ω", "7.31", "7.25", "1.57", "1.56"],
        ["50 Ω", "7.21", "7.16", "1.19", "1.18"],
      ],
    },
    board: {
      points: [
        "Mesh: one current for each loop, then KVL",
        "Node: one voltage for each node, then KCL",
        "A shared resistor carries $I_1 - I_2$",
        "$N$ nodes give $N - 1$ equations",
        "Error: $\\dfrac{|calc. - read|}{calc.} \\times 100$",
      ],
    },
  },
  scenes: [
    {
      id: "mesh",
      title: "Mesh: a current for each loop",
      lines: [
        {
          say: "This circuit has two windows. We call them meshes, and give each its own current, both clockwise.",
          cue: "mesh:i1,i2",
        },
        {
          say: "The resistor in the middle belongs to both. The two currents pass it in opposite directions, so it carries their difference.",
          cue: "mesh:mid,i1,i2",
          formula: "I_{mid} = I_1 - I_2",
        },
        {
          say: "Now go once around the left mesh, and write Kirchhoff's voltage law.",
          cue: "mesh:i1,supply,r1,mid",
          formula: "(108 + 37)I_1 - 37I_2 = 100",
        },
        {
          say: "The right mesh has no supply, so its sum is zero.",
          cue: "mesh:i2,mid,r3",
          formula: "-37I_1 + (37 + 370)I_2 = 0",
        },
        {
          say: "Two equations for two currents. The outer ammeters show exactly these two mesh currents.",
          cue: "mesh:a1,a2",
          formula: "I_1 = 0.706\\text{ A},\\; I_2 = 0.064\\text{ A}",
        },
      ],
      stop: {
        question:
          "$I_1$ = 0.706 A and $I_2$ = 0.064 A, both clockwise. Which current flows down through the 37 Ω resistor?",
        say: "The mesh currents are zero point seven zero six and zero point zero six four amperes, both clockwise. Which current flows down through the resistor in the middle?",
        choices: ["0.770 A", "0.706 A", "0.064 A", "0.642 A"],
        answer: 3,
        because:
          "$I_1$ goes down through it and $I_2$ goes up: $0.706 - 0.064 = 0.642$ A. Adding them would be right only if they passed it the same way.",
      },
    },
    {
      id: "node",
      title: "Nodal: a voltage for each node",
      lines: [
        {
          say: "The second circuit is made for voltmeters. Take the bottom wire as ground, and name the voltages of the two upper nodes.",
          cue: "node:ground,v1,v2",
          formula: "",
        },
        {
          say: "At each node, the currents that leave add up to zero. That is Kirchhoff's current law.",
          cue: "node:v1,in,down1,link",
          formula:
            "\\dfrac{V_1 - 100}{370} + \\dfrac{V_1}{37} + \\dfrac{V_1 - V_2}{108} = 0",
        },
        {
          say: "Node two is joined to node one, and has two ways to ground.",
          cue: "node:v2,link,down2,out",
          formula:
            "\\dfrac{V_2 - V_1}{108} + \\dfrac{V_2}{37} + \\dfrac{V_2}{370} = 0",
        },
        {
          say: "Solve them, and you know what the voltmeters should show.",
          cue: "node:v1,v2",
          formula: "V_1 = 7.35\\text{ V},\\; V_2 = 1.74\\text{ V}",
        },
      ],
      stop: {
        question:
          "A circuit has 4 nodes, and one of them is ground. How many nodal equations do you need?",
        say: "A circuit has four nodes, and one of them is ground. How many nodal equations do you need?",
        choices: ["2", "3", "4", "5"],
        answer: 1,
        because:
          "Ground has 0 V by definition, so 3 unknown voltages are left, and each needs one equation.",
      },
    },
    {
      id: "work",
      title: "In the lab",
      lines: [
        {
          say: "Build the first circuit, set a hundred volts, and read both ammeters.",
          cue: "currents:1",
          formula: "",
        },
        {
          say: "Then make the variable resistor smaller, step by step. The second current grows a lot, the first one only a little.",
          cue: "currents:4",
        },
        {
          say: "About fifty watts heat the first resistor. So read quickly, and switch off between the steps.",
          cue: "mesh:r1,a1",
          formula: "0.706^2 \\times 108 = 54\\text{ W}",
        },
        {
          say: "Do the same with the second circuit and the two voltmeters. This time hardly anything changes at node one.",
          cue: "voltages:3",
          formula: "",
        },
        {
          say: "All readings lie about one percent below the calculation. The coils of the ammeters and warm resistors explain that.",
          cue: "currents:4",
          formula: "\\dfrac{706 - 701}{706} \\times 100 = 0.7\\%",
        },
      ],
    },
    {
      id: "which",
      title: "Which method when?",
      lines: [
        {
          say: "Mesh analysis is short when a circuit has few loops and voltage sources.",
          cue: "mesh:i1,i2,supply",
          formula: "",
        },
        {
          say: "Nodal analysis is short when it has few nodes and current sources. Count both, and take the smaller number.",
          cue: "node:v1,v2",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Say which law stands behind which method: voltages for the mesh, currents for the node.",
          cue: "board:2",
        },
        {
          say: "Write the equations of your circuit, and explain the shared resistor.",
          cue: "board:3",
        },
        {
          say: "Then compare one calculated value with your reading.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const vs = rand.of([12, 24, 36]);
    const [r1, r2, r3] = rand.of([
      [2, 4, 4],
      [3, 6, 3],
      [4, 2, 6],
      [1, 3, 6],
    ] as const);
    const det = (r1 + r2) * (r2 + r3) - r2 * r2;
    const i1 = (vs * (r2 + r3)) / det;
    const i2 = (vs * r2) / det;
    const [x, y] = rand.of([
      [2.4, 0.9],
      [1.8, 0.5],
      [3.1, 1.3],
      [0.95, 0.4],
    ] as const);
    const shared = rand.of([5, 10, 20]);
    const [a, b, c] = rand.of([
      [2, 3, 6],
      [4, 4, 2],
      [3, 6, 2],
      [6, 3, 6],
    ] as const);
    const v = vs / a / (1 / a + 1 / b + 1 / c);
    const [calc, read] = rand.of([
      [712, 705],
      [85, 84],
      [6.4, 6.3],
      [1.62, 1.6],
    ] as const);
    return [
      number(
        `Mesh 1 has a supply of ${vs} V and ${r1} Ω, mesh 2 has ${r3} Ω. They share ${r2} Ω. How big is the mesh current $I_1$?`,
        i1,
        "A",
        `$${r1 + r2}I_1 - ${r2}I_2 = ${vs}$ and $-${r2}I_1 + ${r2 + r3}I_2 = 0$. That gives $I_1 = ${vs} \\times ${r2 + r3}/${det} = ${tidy(i1)}$ A.`,
      ),
      number(
        `Mesh 1 has a supply of ${vs} V and ${r1} Ω, mesh 2 has ${r3} Ω. They share ${r2} Ω. How big is the mesh current $I_2$?`,
        i2,
        "A",
        `From mesh 2: $I_2 = ${r2}I_1/${r2 + r3}$. With $I_1 = ${tidy(i1, 3)}$ A this is ${tidy(i2, 3)} A.`,
      ),
      number(
        `Two mesh currents, both clockwise, are ${x} A and ${y} A. They share a resistor of ${shared} Ω. Which voltage lies across it?`,
        (x - y) * shared,
        "V",
        `It carries $${x} - ${y} = ${tidy(x - y)}$ A, so $${tidy(x - y)} \\times ${shared} = ${tidy((x - y) * shared)}$ V.`,
      ),
      number(
        `One node is joined to a supply of ${vs} V through ${a} Ω. From the node, ${b} Ω and ${c} Ω go to ground. Which voltage does the node have?`,
        v,
        "V",
        `$\\dfrac{V - ${vs}}{${a}} + \\dfrac{V}{${b}} + \\dfrac{V}{${c}} = 0$ gives $V = ${tidy(v)}$ V.`,
      ),
      number(
        `You calculate ${calc} and read ${read}. How big is the error, divided by the calculated value?`,
        (100 * (calc - read)) / calc,
        "%",
        `$(${calc} - ${read})/${calc} \\times 100 = ${tidy((100 * (calc - read)) / calc)}$%.`,
        5,
      ),
      choice(
        rand,
        "You solve for a mesh current, and the result is −0.3 A. What does it mean?",
        [
          "It flows against the direction you drew",
          "You made a mistake and have to start again",
          "The supply is connected the wrong way round",
          "The mesh has no current at all",
        ],
        "The direction was only a guess. The minus corrects it, and the size is right.",
      ),
      sort(
        rand,
        "What belongs to which method?",
        {
          Mesh: ["Kirchhoff's voltage law", "The unknowns are loop currents"],
          Nodal: ["Kirchhoff's current law", "One point is chosen as ground"],
        },
        "Around a loop you add voltages. At a node you add currents.",
      ),
      order(
        rand,
        "Solve a circuit with nodal analysis. In which order?",
        [
          "Choose one node as ground",
          "Name the voltages of the other nodes",
          "Write Kirchhoff's current law at each of them",
          "Solve the equations for the node voltages",
          "Work out the branch currents from the voltages",
        ],
        "Voltages only have a meaning against ground, and the currents follow from them at the end.",
      ),
    ];
  },
  viva: [
    {
      ask: "What is a mesh?",
      say: "A loop that has no other loop inside it, like one window of the circuit.",
    },
    {
      ask: "Is a mesh current a real current?",
      say: "In the outer branches, yes, and an ammeter shows it. In a shared branch, only the difference of the two mesh currents is real.",
    },
    {
      ask: "What is a node?",
      say: "A point where two or more parts are joined. For the equations, only those with three or more branches matter.",
    },
    {
      ask: "How many equations does nodal analysis need?",
      say: "One less than the number of nodes, because the reference node has zero volts.",
    },
    {
      ask: "Which laws stand behind the two methods?",
      say: "Mesh analysis uses the voltage law around each loop. Nodal analysis uses the current law at each node.",
    },
    {
      ask: "When can't you use mesh analysis?",
      say: "When the circuit can't be drawn flat, without wires that cross. Nodal analysis still works there.",
    },
    {
      ask: "What is a supermesh?",
      say: "Two meshes that share a current source. You go around both together, because the voltage of the current source is not known.",
    },
    {
      ask: "What is a supernode?",
      say: "Two nodes with a voltage source between them. You write the current law for both together, and add the voltage of the source as the second equation.",
    },
    {
      ask: "Why does the first ammeter hardly change when you turn the variable resistor?",
      say: "The thirty seven ohms in the middle lie in parallel to it, and they carry most of the current. The first resistor also limits the total.",
    },
    {
      ask: "Why are your readings a little lower than the calculation?",
      say: "The ammeters add some resistance to each loop, and the resistors get warm, so their value grows.",
    },
  ],
};
export default lesson;
