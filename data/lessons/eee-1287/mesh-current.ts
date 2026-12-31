import { arrow, circle, dot, path, resistor, text } from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { around, battery, tidy } from "./parts-eee-a";

/** Two windows with a shared middle resistor. */
const meshes = [
  path("M100 130V90H180M280 90H580V120M580 270V300H100V230", {
    part: "outer",
  }),
  battery(100, 130, 100, "12 V", { down: true, other: true, part: "source" }),
  resistor(180, 90, 100, "2 Ω", { part: "r1" }),
  resistor(340, 90, 210, "4 Ω", { down: true, part: "r2" }),
  resistor(580, 120, 150, "4 Ω", { down: true, part: "r3" }),
  dot(340, 90, { part: "r2", tone: "action" }),
  dot(340, 300, { part: "r2", tone: "action" }),
  around(225, 200, 52, "i_1", { part: "i1", tone: "action" }),
  around(498, 200, 52, "i_2", { part: "i2", tone: "action" }),
];

/** The same two windows, but the shared branch is a current source. */
const supermesh = [
  path("M100 130V90H180M280 90H580V120M580 270V300H100V230", {
    part: "outer",
  }),
  battery(100, 130, 100, "12 V", { down: true, other: true, part: "volts" }),
  resistor(180, 90, 100, "2 Ω", { part: "r1" }),
  path("M340 90V165M340 225V300", { part: "branch" }),
  circle(340, 195, 30, [], { part: "source", tone: "action" }),
  arrow(340, 172, 340, 218, { part: "source", tone: "action" }),
  resistor(580, 120, 150, "4 Ω", { down: true, part: "r3" }),
  dot(340, 90, { part: "source", tone: "action" }),
  dot(340, 300, { part: "source", tone: "action" }),
  around(225, 200, 52, "i_1", { part: "i1", tone: "action" }),
  around(498, 200, 52, "i_2", { part: "i2", tone: "action" }),
  text(382, 195, "3 A", { part: "source", at: "start" }),
  path("M100 130V90H180M280 90H580V120M580 270V300H100V230", {
    part: "loop",
    tone: "action",
    moves: true,
    only: true,
  }),
];

const lesson: Lesson = {
  id: "mesh-current",
  course: "EEE 1287",
  title: "The mesh current method",
  topics: ["Node voltage and mesh current methods"],
  asked:
    "In seven of nine finals, mostly for 4 or 5 marks: write the mesh equations and find the currents, or say what a supermesh is. Class tests give 4 to 10 marks.",
  recap: "write",
  stages: {
    meshes: {
      label:
        "A two window circuit. A twelve volt source is on the left, a two ohm resistor on the top left, a four ohm resistor in the shared middle branch, and another four ohm resistor on the right. Mesh current i1 runs clockwise in the left window and i2 in the right.",
      draw: meshes,
    },
    supermesh: {
      label:
        "The same circuit, but the shared middle branch is a three amp current source pointing down. Dots along the outer path show the supermesh.",
      draw: supermesh,
    },
    write: {
      steps: [
        "Draw the circuit and mark a mesh current in each window, all clockwise",
        "Write KVL round each mesh: own resistance times current, minus shared resistance times neighbour",
        "A current source shared by two meshes: write one supermesh KVL and the current constraint",
        "Solve the equations",
        "Branch current = mesh current, or the difference of two mesh currents",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "Loop currents",
      lines: [
        {
          say: "The mesh method uses loop currents instead of node voltages. Divide the circuit into windows, and give each window one current that goes round it.",
          cue: "meshes:outer",
        },
        {
          say: "Take every mesh current clockwise. Then a branch on the outside carries one mesh current. A shared branch carries the difference of the two.",
          cue: "meshes:r2,i1,i2",
          formula: "i_{branch} = i_1 - i_2",
        },
        {
          say: "Now write KVL round each window. Each resistor drops by its resistance times the current through it, and the drops add to the source rises.",
          cue: "meshes:r1,r2,r3",
          formula: "\\sum V = \\sum iR",
        },
      ],
      stop: {
        question:
          "Two clockwise mesh currents, $i_1$ = 3 A and $i_2$ = 1.5 A, share a middle branch. If $i_1$ goes down that branch, what is the branch current down?",
        say: "Two clockwise mesh currents, three amperes and one point five amperes, share a middle branch. If the first goes down that branch, what is the branch current down?",
        choices: ["4.5 A", "1.5 A", "3 A", "0 A"],
        answer: 1,
        because:
          "Down the shared branch $i_1$ goes down and $i_2$ goes up, so the net current is $i_1 - i_2 = 1.5$ A down.",
      },
    },
    {
      id: "two",
      title: "Two windows",
      lines: [
        {
          say: "In the left window, i one goes through two ohms and through the four ohms in the middle. There i two comes the other way.",
          cue: "meshes:r1,r2,i1,i2",
          formula: "(2 + 4)i_1 - 4i_2 = 12",
        },
        {
          say: "In the right window there is no source. The same middle resistor carries i one against i two, and the right resistor carries i two.",
          cue: "meshes:r2,r3",
          formula: "-4i_1 + (4 + 4)i_2 = 0",
        },
        {
          say: "The second equation says i one is twice i two. Put that in the first: eight i two equals twelve, so i two is one and a half amperes.",
          cue: "meshes:i2",
          formula: "i_2 = 1.5\\text{ A}, \\quad i_1 = 3\\text{ A}",
        },
        {
          say: "The middle branch carries the difference, one and a half amperes down. The outer branches carry their own mesh currents.",
          cue: "meshes:r2",
          formula: "i_{middle} = 3 - 1.5 = 1.5\\text{ A}",
        },
      ],
      stop: {
        question:
          "In that circuit, how much current flows in the 2 Ω resistor, in A?",
        say: "In that circuit, how much current flows in the two ohm resistor, in amperes?",
        choices: ["1.5 A", "3 A", "4.5 A", "0 A"],
        answer: 1,
        because:
          "The two ohm resistor lies only in mesh one, so it carries $i_1 = 3$ A.",
      },
    },
    {
      id: "pattern",
      title: "The pattern",
      lines: [
        {
          say: "The equations always have the same shape. The diagonal is the sum of the resistances in that mesh. Off the diagonal is minus the shared resistance.",
          cue: "meshes:r1,r2,r3",
          formula:
            "\\begin{bmatrix} R_{11} & -R_{12} \\\\ -R_{12} & R_{22} \\end{bmatrix} \\begin{bmatrix} i_1 \\\\ i_2 \\end{bmatrix} = \\begin{bmatrix} V_1 \\\\ V_2 \\end{bmatrix}",
        },
        {
          say: "A source that pushes the mesh current clockwise is positive on the right. If a mesh has no source, its right side is zero.",
          cue: "meshes:source",
        },
        {
          say: "For a dependent source, write its value in terms of the mesh currents, then put it into the same equations.",
          cue: "meshes:outer",
        },
      ],
    },
    {
      id: "super",
      title: "The supermesh",
      lines: [
        {
          say: "Now put a current source in the shared branch. Its voltage is unknown, so we cannot write KVL round one window alone.",
          cue: "supermesh:source,branch",
        },
        {
          say: "Go round the outside of the two windows and skip the source. That path is a supermesh, and its KVL is twelve equals two i one plus four i two.",
          cue: "supermesh:loop,volts,r1,r3",
          formula: "12 = 2i_1 + 4i_2",
        },
        {
          say: "The source gives the other equation. Three amperes go down the middle branch, which is i one minus i two.",
          cue: "supermesh:source",
          formula: "i_1 - i_2 = 3",
        },
        {
          say: "Put i one equals i two plus three into the KVL. Then i two is one ampere and i one is four amperes.",
          cue: "supermesh:i1,i2",
          formula: "i_2 = 1\\text{ A}, \\quad i_1 = 4\\text{ A}",
        },
      ],
      stop: {
        question:
          "A circuit has three meshes and one current source shared by two of them. How many equations do you need?",
        say: "A circuit has three meshes, and one current source is shared by two of them. How many equations do you need?",
        choices: ["Three", "Two", "Four", "One"],
        answer: 0,
        because:
          "There are three mesh currents, so three equations: one supermesh KVL, one constraint from the current source, and one KVL for the remaining mesh.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Mark each mesh current clockwise, and name the shared branches with care.",
          cue: "write:1",
        },
        {
          say: "Write one KVL for each mesh, in the order own resistance, shared resistance, source.",
          cue: "write:2",
        },
        {
          say: "For a shared current source, write the supermesh KVL and the current equation.",
          cue: "write:3",
        },
        {
          say: "Solve, then convert to the branch currents the question asks for.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const v = rand.of([12, 18, 24]);
    const r1 = rand.of([2, 4]);
    const r2 = rand.of([2, 4]);
    const r3 = rand.of([4, 8]);
    const det = (r1 + r2) * (r2 + r3) - r2 * r2;
    const i1 = (v * (r2 + r3)) / det;
    const i2 = (v * r2) / det;
    const middle = i1 - i2;
    const is = rand.of([2, 3, 4]);
    const rs1 = rand.of([2, 4]);
    const rs3 = rand.of([4, 8]);
    // vs = rs1 i1 + rs3 i2, and i1 - i2 = is
    const vs = rand.of([18, 24]);
    const smI2 = (vs - rs1 * is) / (rs1 + rs3);
    const smI1 = smI2 + is;
    return [
      number(
        `A source of ${v} V drives mesh 1 clockwise. Mesh 1 alone has ${r1} Ω, both meshes share ${r2} Ω, and mesh 2 alone has ${r3} Ω. How big is the clockwise mesh current $i_1$, in A?`,
        i1,
        "A",
        `Equations: $(${r1} + ${r2})i_1 - ${r2}i_2 = ${v}$ and $-${r2}i_1 + (${r2} + ${r3})i_2 = 0$. Solving gives $i_1 = ${tidy(i1)}$ A and $i_2 = ${tidy(i2)}$ A.`,
      ),
      number(
        `A source of ${v} V drives mesh 1 clockwise. Mesh 1, on the left, alone has ${r1} Ω, both meshes share ${r2} Ω, and mesh 2 alone has ${r3} Ω. What current flows down through the shared ${r2} Ω, in A?`,
        middle,
        "A",
        `The mesh equations give $i_1 = ${tidy(i1)}$ A and $i_2 = ${tidy(i2)}$ A. The shared branch carries $i_1 - i_2 = ${tidy(i1)} - ${tidy(i2)} = ${tidy(middle)}$ A.`,
      ),
      number(
        `A source of ${vs} V drives mesh 1, on the left, clockwise. The branch between mesh 1 and mesh 2 holds a current source of ${is} A that points down. Mesh 1 has ${rs1} Ω and mesh 2 has ${rs3} Ω. How big is the clockwise current $i_1$, in A?`,
        smI1,
        "A",
        `Supermesh: $${vs} = ${rs1}i_1 + ${rs3}i_2$, and $i_1 - i_2 = ${is}$. So $i_1 = ${tidy(smI1)}$ A and $i_2 = ${tidy(smI2)}$ A.`,
      ),
      choice(
        rand,
        "Which is the difference between a branch current and a mesh current?",
        [
          "A mesh current is a loop current; a branch current is one mesh current or the difference of two",
          "A mesh current is always larger than a branch current",
          "A branch current can flow in a loop; a mesh current cannot",
          "They are the same thing in every circuit",
        ],
        "A mesh current belongs to a whole window. Only on an outer branch does it equal the branch current; on a shared branch the two meshes subtract.",
      ),
      choice(
        rand,
        "When do you need a supermesh?",
        [
          "When a current source is shared by two meshes",
          "When a voltage source is shared by two meshes",
          "When a mesh has more than two resistors",
          "When the circuit has only one mesh",
        ],
        "A shared current source fixes the difference of the two mesh currents, but its voltage is unknown, so KVL goes round the outside of both meshes.",
      ),
      sort(
        rand,
        "Nodal or mesh analysis?",
        {
          Nodal: ["Unknowns are node voltages", "Uses KCL at each node"],
          Mesh: ["Unknowns are loop currents", "Uses KVL round each window"],
        },
        "Nodal analysis counts nodes and uses KCL. Mesh analysis counts windows and uses KVL. Pick the one with fewer unknowns.",
      ),
    ];
  },
  written: [
    (rand) => {
      const v = rand.of([12, 18, 24]);
      const r1 = rand.of([2, 3, 4]);
      const r2 = rand.of([2, 4, 6]);
      const r3 = rand.of([4, 6, 8]);
      const det = (r1 + r2) * (r2 + r3) - r2 * r2;
      const i1 = (v * (r2 + r3)) / det;
      const i2 = (v * r2) / det;
      return {
        ask: `A source of ${v} V is in the left branch of a two mesh circuit, with its plus on top. The top left resistor is ${r1} Ω, the shared middle resistor is ${r2} Ω, and the right resistor is ${r3} Ω. Draw the circuit with clockwise mesh currents $i_1$ and $i_2$. Use mesh analysis to find both currents and the current in the shared branch.`,
        guide: [
          [1, "The circuit with both mesh currents marked clockwise"],
          [1, `Mesh 1: $(${r1} + ${r2})i_1 - ${r2}i_2 = ${v}$`],
          [1, `Mesh 2: $-${r2}i_1 + (${r2} + ${r3})i_2 = 0$`],
          [1, `Solving gives $i_1 = ${tidy(i1)}$ A and $i_2 = ${tidy(i2)}$ A`],
          [1, `The shared branch carries $i_1 - i_2 = ${tidy(i1 - i2)}$ A`],
        ],
      };
    },
    () => ({
      ask: "Differentiate between branch currents and mesh currents. Explain what a supermesh is, and why it is needed when a current source is shared between two meshes.",
      guide: [
        [
          1,
          "A branch current is the actual current in one element; a mesh current is a fictitious loop current in one window",
        ],
        [
          1,
          "On an outer branch they are equal; on a shared branch the branch current is the difference of the two mesh currents",
        ],
        [
          1,
          "A supermesh is the path round the outside of two meshes that share a current source",
        ],
        [
          1,
          "The source current fixes the difference of the mesh currents, but its voltage is unknown, so KVL is written round the supermesh instead",
        ],
      ],
    }),
  ],
  past: {
    test: [
      "ad9ca878-32e1-48a9-a7f9-bfc0a1ab44c8",
      "f852b93b-ddd8-4df2-80bd-f3f37bb81819",
      "f321d74d-7561-4608-94af-fb5cc33945ae",
      "a2abb518-4fe7-47ec-90c1-724d721eeb09",
    ],
    final: [
      "6906ba17-3fb5-474f-bb5a-8e8a373d4442",
      "c69bec9b-2778-4f91-ad7b-37cda7b942b6",
      "8238eb57-6b21-4bdf-ba66-cdd55a4bf5c4",
      "1473a965-08d1-48df-8ca5-460cecbcff51",
      "9d56aae4-401b-4fa3-88a5-352efd318c36",
    ],
  },
};
export default lesson;
