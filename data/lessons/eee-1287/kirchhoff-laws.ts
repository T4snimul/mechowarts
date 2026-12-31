import {
  arrow,
  circle,
  dot,
  line,
  path,
  resistor,
  text,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { battery, dependent, sign, tidy } from "./parts-eee-a";

/** One node with four wires, and one loop with a source and two resistors. */
const laws = [
  line(40, 150, 170, 150, { part: "node" }),
  line(170, 60, 170, 150, { part: "node" }),
  line(170, 150, 300, 150, { part: "node" }),
  line(170, 150, 170, 260, { part: "node" }),
  arrow(100, 150, 140, 150, { part: "kcl", tone: "action" }),
  arrow(170, 100, 170, 140, { part: "kcl", tone: "action" }),
  arrow(200, 150, 250, 150, { part: "kcl", tone: "action" }),
  arrow(170, 180, 170, 230, { part: "kcl", tone: "action" }),
  dot(170, 150, { part: "node", tone: "action" }),
  text(60, 120, "I_1", { part: "node" }),
  text(195, 88, "I_2", { part: "node" }),
  text(265, 185, "I_3", { part: "node" }),
  text(145, 235, "I_4", { part: "node", at: "end" }),
  // the loop
  path("M420 110V90H460M570 90H650V120M650 230V290H420V230", { part: "loop" }),
  battery(420, 110, 120, "V_s", { down: true, other: true, part: "loop" }),
  resistor(460, 90, 110, "R_1", { part: "loop" }),
  resistor(650, 120, 110, "R_2", {
    down: true,
    part: "loop",
    other: true,
  }),
  sign(470, 56, true, { part: "loop" }),
  sign(560, 56, false, { part: "loop" }),
  sign(669, 126, true, { part: "loop" }, 6),
  sign(669, 224, false, { part: "loop" }, 6),
  arrow(490, 130, 570, 130, { part: "kvl", tone: "action" }),
  text(540, 365, "KVL", { part: "kvl", tone: "action" }),
  text(170, 340, "KCL", { part: "kcl", tone: "action" }),
];

/** A box that absorbs power, and one that supplies it. */
const power = [
  path("M80 110H250V250H80z", { part: "absorb" }),
  text(165, 180, "load", { part: "absorb" }),
  sign(102, 145, true, { part: "absorb" }),
  sign(102, 215, false, { part: "absorb" }),
  arrow(30, 145, 74, 145, { part: "absorb", tone: "action" }),
  text(45, 110, "I", { part: "absorb", tone: "action" }),
  text(165, 290, "takes VI", { part: "absorb" }),
  path("M430 110H600V250H430z", { part: "supply" }),
  text(515, 180, "source", { part: "supply" }),
  sign(578, 145, true, { part: "supply" }),
  sign(578, 215, false, { part: "supply" }),
  arrow(606, 145, 650, 145, { part: "supply", tone: "action" }),
  text(630, 110, "I", { part: "supply", tone: "action" }),
  text(515, 290, "gives VI", { part: "supply" }),
];

/** Twelve volts through four and two ohms. */
const loop = [
  path("M110 120V90H170M310 90H560V300H540M400 300H110V240", {
    part: "circuit",
  }),
  battery(110, 120, 120, "12 V", { down: true, other: true, part: "source" }),
  resistor(170, 90, 140, "4 Ω", { part: "r1" }),
  resistor(400, 300, 140, "2 Ω", { part: "r2" }),
  sign(190, 56, true, { part: "r1" }),
  sign(290, 56, false, { part: "r1" }),
  sign(520, 266, true, { part: "r2" }),
  sign(420, 266, false, { part: "r2" }),
  arrow(380, 90, 450, 90, { part: "flow", tone: "action" }),
  text(415, 56, "i", { part: "flow", tone: "action" }),
  path("M120 90H560V300H120", { part: "dots", only: true, moves: true }),
];

/** Four symbols: a circle has its own value, a diamond follows another one. */
const sources = [
  path("M110 60V130M110 190V260", { part: "own" }),
  circle(110, 160, 30, [], { part: "own" }),
  sign(110, 148, true, { part: "own" }),
  sign(110, 173, false, { part: "own" }),
  path("M240 60V130M240 190V260", { part: "own" }),
  circle(240, 160, 30, [], { part: "own" }),
  arrow(240, 179, 240, 141, { part: "own" }),
  text(175, 310, "independent", { part: "own" }),
  dependent(440, 60, 200, "voltage", { part: "follows", tone: "action" }),
  dependent(570, 60, 200, "current", { part: "follows", tone: "action" }),
  text(505, 310, "dependent", { part: "follows", tone: "action" }),
];

const lesson: Lesson = {
  id: "kirchhoff-laws",
  course: "EEE 1287",
  title: "Kirchhoff's laws: current at a node, voltage round a loop",
  topics: ["Kirchhoff’s laws"],
  asked:
    "In all nine finals, mostly for 2 to 4 marks: define words such as node, branch or dependent source, state KCL and KVL, and find a current, a voltage or a power. Class tests give a whole network for up to 10 marks.",
  recap: "write",
  stages: {
    laws: {
      label:
        "Left, four wires meet at one node, with arrows for the currents I1 to I4. Right, a loop with a source Vs and two resistors R1 and R2, with the signs of the drops.",
      draw: laws,
    },
    power: {
      label:
        "Two boxes. In the left one the current enters the positive terminal, so the element absorbs power. In the right one the current leaves the positive terminal, so it supplies power.",
      draw: power,
    },
    loop: {
      label:
        "A twelve volt battery in a loop with a four ohm resistor on top and a two ohm resistor below. The current runs clockwise.",
      draw: loop,
    },
    sources: {
      label:
        "Four symbols. Left, the independent sources are circles: one with plus and minus for a voltage, one with an arrow for a current. Right, the dependent sources are diamonds with the same signs.",
      draw: sources,
    },
    words: {
      head: ["Word", "Meaning", "Example"],
      rows: [
        ["Active", "can give power", "battery"],
        ["Passive", "takes or stores energy", "R, L, C"],
        ["Open circuit", "$i = 0$, any voltage", "open switch, C for DC"],
        ["Short circuit", "$v = 0$, any current", "plain wire, L for DC"],
      ],
    },
    write: {
      steps: [
        "Mark every node, branch and current",
        "KCL: currents in = currents out",
        "KVL: go round a loop, drops plus, rises minus",
        "Solve the equations",
        "Check: $\\sum p_{abs} = 0$",
      ],
    },
  },
  scenes: [
    {
      id: "laws",
      title: "Two laws",
      lines: [
        {
          say: "A circuit is a few parts joined at nodes. A node is a meeting point of two or more branches.",
          cue: "laws:node",
        },
        {
          say: "A branch is one part between two nodes, and a loop is any closed path through the circuit.",
          cue: "laws:loop",
        },
        {
          say: "Charge cannot pile up at a node. So the currents that come in must add up to the currents that go out. That is Kirchhoff's current law.",
          cue: "laws:kcl,node",
          formula: "\\sum I_{in} = \\sum I_{out}",
        },
        {
          say: "Take any closed loop. Go round it, adding every rise and every drop. The sum is zero, because a charge back where it started has no extra energy. That is Kirchhoff's voltage law.",
          cue: "laws:kvl,loop",
          formula: "\\sum V = 0",
        },
      ],
      stop: {
        question:
          "Three wires meet at a node. $I_1$ = 5 A enters, $I_2$ = 2 A leaves, and $I_3$ leaves. How big is $I_3$?",
        say: "Three wires meet at a node. Five amperes enter on one, two amperes leave on another, and a third current leaves. How big is the third current?",
        choices: ["3 A", "7 A", "2.5 A", "5 A"],
        answer: 0,
        because:
          "$I_3 = 5 - 2 = 3$ A. The current that enters must leave again.",
      },
    },
    {
      id: "power",
      title: "Signs and power",
      lines: [
        {
          say: "Mark a voltage with plus and minus, and a current with an arrow. If the current enters the plus side, the part absorbs power, p equals v times i.",
          cue: "power:absorb",
          formula: "p_{abs} = vi",
        },
        {
          say: "If the current leaves the plus side, the part gives power out. The power it absorbs is then minus v times i.",
          cue: "power:supply",
          formula: "p_{abs} = -vi",
        },
        {
          say: "A resistor always absorbs. A battery can supply or absorb, depending on which way the current runs through it.",
          cue: "power",
        },
        {
          say: "In a whole circuit the power absorbed by all parts adds to zero. A source supplies exactly what the resistors turn into heat.",
          cue: "power",
          formula: "\\sum p_{abs} = 0",
        },
      ],
    },
    {
      id: "loop",
      title: "One loop",
      lines: [
        {
          say: "Here is a twelve volt source, a four ohm resistor and a two ohm resistor in one loop. Let the current i run clockwise.",
          cue: "loop:circuit,source",
          formula: "",
        },
        {
          say: "The same current runs through every part of a single loop, so KCL gives nothing new here.",
          cue: "loop:flow",
        },
        {
          say: "Going round with the current, each resistor drops by Ohm's law. The battery rises by twelve volts.",
          cue: "loop:r1,r2,flow",
          formula: "12 = 4i + 2i",
        },
        {
          say: "So the current is two amperes. The four ohm resistor drops eight volts and the two ohm one drops four.",
          cue: "loop:r1,r2",
          formula:
            "i = 2\\text{ A} \\quad V_1 = 8\\text{ V} \\quad V_2 = 4\\text{ V}",
        },
        {
          say: "Check the power. The source gives twenty four watts, and the two resistors take sixteen and eight.",
          cue: "loop",
          formula: "24 = 16 + 8\\text{ W}",
        },
      ],
      stop: {
        question:
          "The current in the loop is 2 A. How much power does the 4 Ω resistor absorb?",
        say: "The current in the loop is two amperes. How much power does the four ohm resistor absorb?",
        choices: ["8 W", "16 W", "24 W", "4 W"],
        answer: 1,
        because:
          "$P = I^2R = 2^2 \\times 4 = 16$ W. Using $VI = 8 \\times 2$ gives the same.",
      },
    },
    {
      id: "words",
      title: "Words that exams ask for",
      lines: [
        {
          say: "An independent source has a value of its own, whatever the rest of the circuit does. Its symbol is a circle.",
          cue: "sources:own",
          formula: "",
        },
        {
          say: "A dependent source follows a voltage or a current somewhere else, as in a transistor. Its symbol is a diamond.",
          cue: "sources:follows",
        },
        {
          say: "A source is active: it can give power. Resistors, coils and capacitors are passive.",
          cue: "words:2",
        },
        {
          say: "An open circuit lets no current through, whatever the voltage. A short circuit has no voltage, whatever the current.",
          cue: "words:4",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "First mark the nodes, the branches and the unknown currents on the drawing.",
          cue: "write:1",
        },
        {
          say: "Write one current equation at each node, with arrows in and out.",
          cue: "write:2",
        },
        {
          say: "For the loop, choose a direction and write every drop as plus and every rise as minus.",
          cue: "write:3",
        },
        {
          say: "Then solve the equations.",
          cue: "write:4",
        },
        {
          say: "At the end, check the powers: what is supplied equals what is absorbed.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const in1 = rand.of([6, 8, 9, 11]);
    const in2 = rand.of([2, 3, 4]);
    const out1 = rand.of([3, 4, 5]);
    const supply = rand.of([18, 24, 30]);
    const r1 = rand.of([2, 3, 4]);
    const r2 = rand.of([1, 2, 3]);
    const current = supply / (r1 + r2);
    const amps = rand.of([2, 3, 4]);
    const ohms = rand.of([3, 4, 5, 6]);
    const v = rand.of([6, 10, 12]);
    const p = v * amps;
    return [
      number(
        `At a node, ${in1} A and ${in2} A enter, while ${out1} A leaves on one wire. How much current leaves on the last wire, in A?`,
        in1 + in2 - out1,
        "A",
        `KCL: in equals out. So the last current is ${in1} + ${in2} - ${out1} = ${in1 + in2 - out1} A.`,
      ),
      number(
        `A source of ${supply} V feeds ${r1} Ω and ${r2} Ω in series. How big is the current, in A?`,
        current,
        "A",
        `KVL gives $${supply} = (${r1} + ${r2})i$, so $i = ${supply}/${r1 + r2} = ${tidy(current)}$ A.`,
      ),
      number(
        `A resistor of ${ohms} Ω carries ${amps} A. How much power does it absorb, in W?`,
        amps * amps * ohms,
        "W",
        `$P = I^2R = ${amps}^2 \\times ${ohms} = ${amps * amps * ohms}$ W.`,
      ),
      choice(
        rand,
        `A current of ${amps} A enters the positive terminal of a part whose voltage is ${v} V. What does the part do?`,
        [
          `It absorbs ${p} W`,
          `It supplies ${p} W`,
          `It absorbs ${tidy(p / 2)} W`,
          "Nothing, because the signs disagree",
        ],
        "Current entering the plus terminal means absorbed power: $p = vi = " +
          v +
          " \\times " +
          amps +
          " = " +
          p +
          "$ W.",
      ),
      order(
        rand,
        "Put the steps for a KVL equation in order.",
        [
          "Choose a direction for the current",
          "Mark plus where the current enters each resistor",
          "Go round the loop, add each drop and subtract each rise",
          "Set the sum to zero and solve",
        ],
        "The signs of the resistors follow from the current, so its direction comes first. If you guessed it wrong, the answer is only negative.",
      ),
      sort(
        rand,
        "Which law is each statement about?",
        {
          KCL: [
            "Currents in add to currents out",
            "Charge is conserved at a node",
          ],
          KVL: [
            "Rises equal drops round a loop",
            "Energy per charge returns to zero",
          ],
        },
        "KCL counts currents at a point. KVL adds voltages round a closed path.",
      ),
      sort(
        rand,
        "Open circuit or short circuit?",
        {
          "Open circuit": [
            "No current, whatever the voltage",
            "A capacitor on steady DC",
          ],
          "Short circuit": [
            "No voltage, whatever the current",
            "A coil on steady DC",
          ],
        },
        "$i = C\\,dv/dt$ is zero when the voltage is constant, so a capacitor is open. $v = L\\,di/dt$ is zero when the current is constant, so a coil is a short.",
      ),
    ];
  },
  written: [
    (rand) => {
      const supply = rand.of([18, 24, 30]);
      const r1 = rand.of([2, 3, 4]);
      const r2 = rand.of([4, 6, 8]);
      const i = supply / (r1 + r2);
      const v1 = i * r1;
      const v2 = i * r2;
      return {
        ask: `A battery of ${supply} V is connected in series with a resistor of ${r1} Ω and a resistor of ${r2} Ω. Draw the circuit. Using KVL and KCL, find the current, the voltage across each resistor and the power of every element. Show that the power absorbed adds to zero.`,
        guide: [
          [
            1,
            "The circuit drawn with the current arrow and the signs of each voltage",
          ],
          [1, `KVL: $${supply} = (${r1} + ${r2})i$, so $i = ${tidy(i)}$ A`],
          [1, `The drops: $V_1 = ${tidy(v1)}$ V and $V_2 = ${tidy(v2)}$ V`],
          [
            1,
            `Resistors absorb $${tidy(i * i * r1)}$ W and $${tidy(i * i * r2)}$ W`,
          ],
          [
            1,
            `The battery supplies $${tidy(supply * i)}$ W, which equals the sum, so the net absorbed power is zero`,
          ],
        ],
      };
    },
    () => ({
      ask: "State Kirchhoff's current law and Kirchhoff's voltage law. Explain the sign convention for power, and show that the algebraic sum of power in a circuit is zero.",
      guide: [
        [
          1,
          "KCL: the sum of currents entering a node equals the sum leaving it",
        ],
        [1, "KVL: the signed sum of voltages round any closed loop is zero"],
        [
          1,
          "Power: $p = vi$ is absorbed when current enters the positive terminal, and supplied when it leaves",
        ],
        [
          1,
          "Every part is assigned a reference direction, so a negative result means the opposite direction",
        ],
        [
          1,
          "A charge round a loop gains no net energy, so what sources supply is what loads absorb",
        ],
      ],
    }),
  ],
  past: {
    test: [
      "4a79934d-24fc-43bf-8f45-e1176bb318e7",
      "12752108-e0a6-46a7-a324-d1c404bc332f",
      "9101f50d-3cac-4d7d-bbc1-625859d8c842",
    ],
    final: [
      "c64f957b-626a-44c1-9c99-821c39d3a12c",
      "09057353-a9cc-4da6-a39b-2a975ba086fe",
      "5e162e93-89ca-419d-9b69-2063c23f1ceb",
      "87b96d2e-e0e4-421d-b08e-5c9e9d299240",
      "5d6bebcf-1904-476b-93fe-ecdf0bf77298",
      "2a8b2d64-6416-43e4-9785-79bc0e3e797b",
    ],
  },
};
export default lesson;
