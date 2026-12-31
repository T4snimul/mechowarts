import {
  arrow,
  box,
  circle,
  coil,
  dot,
  line,
  path,
  resistor,
  text,
  type Draw,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  adder,
  around,
  fraction,
  tidy,
  turn,
  wire,
  wireEnd,
} from "./parts-mte1101-c";

/** Voltage in, speed out, with the back EMF as a natural feedback. */
const armature: Draw = [
  text(18, 82, "V_a", { part: "va" }),
  arrow(0, 130, 40, 130, { part: "va" }),
  adder(64, 130, { part: "sum" }),
  text(36, 176, "−", { part: "sum" }),
  arrow(88, 130, 122, 130, { part: "sum" }),
  fraction(126, 130, 142, "1", "L_as + R_a", { part: "electric" }),
  arrow(271, 130, 340, 130, { part: "electric" }),
  text(304, 96, "i_a", { part: "electric" }),
  box(344, 94, 64, 72, "K_t", { part: "torque", tone: "action" }),
  arrow(411, 130, 476, 130, { part: "torque", tone: "action" }),
  text(442, 96, "T", { part: "torque", tone: "action" }),
  fraction(480, 130, 104, "1", "Is + c", { part: "load" }),
  arrow(587, 130, 676, 130, { part: "load" }),
  text(656, 90, "ω", { part: "load" }),
  dot(628, 130, { part: "back" }),
  wire(
    [
      [628, 130],
      [628, 300],
      [412, 300],
    ],
    { part: "back" },
  ),
  box(340, 262, 70, 76, "K_e", { part: "back" }),
  wire(
    [
      [337, 300],
      [64, 300],
      [64, 156],
    ],
    { part: "back" },
  ),
  text(200, 266, "back EMF V_b", { part: "back" }),
];

/** Voltage of the field in, speed out. The armature current stays the same. */
const field: Draw = [
  text(26, 122, "V_f", { part: "vf" }),
  arrow(0, 170, 72, 170, { part: "vf" }),
  fraction(76, 170, 144, "1", "L_fs + R_f", { part: "electric" }),
  arrow(223, 170, 306, 170, { part: "electric" }),
  text(264, 136, "i_f", { part: "electric" }),
  box(310, 134, 70, 72, "K_f", { part: "torque", tone: "action" }),
  arrow(383, 170, 456, 170, { part: "torque", tone: "action" }),
  text(420, 136, "T", { part: "torque", tone: "action" }),
  fraction(460, 170, 110, "1", "Is + c", { part: "load" }),
  arrow(573, 170, 676, 170, { part: "load" }),
  text(640, 130, "ω", { part: "load" }),
  text(148, 250, "field coil", { part: "electric", small: true }),
  text(345, 250, "i_a fixed", { part: "torque", small: true }),
  text(515, 250, "rotor, load", { part: "load", small: true }),
];

const phases: [string, number][] = [
  ["A", 0],
  ["B", 120],
  ["C", 240],
];

const lesson: Lesson = {
  id: "ac-dc-motors",
  course: "MTE 1101",
  title: "DC and AC motors, and their block diagrams",
  topics: ["AC and DC motors"],
  asked:
    "In the finals of 2023 and 2024, for 4 to 7 marks: AC against DC motor, back EMF, and the block diagram of an armature controlled or a field controlled DC motor.",
  recap: "write",
  stages: {
    dc: {
      label:
        "A DC motor cut open. A north pole on the left and a south pole on the right, joined by a yoke. In between, a rotor with a coil. Its left side carries current out of the paper and is pushed up, its right side carries current into the paper and is pushed down. In the middle, a commutator of two halves with two brushes.",
      draw: [
        path("M60 60H620V360H60zM100 100H580V320H100z", { part: "yoke" }),
        path("M100 130H190A150 150 0 0 0 190 290H100z", { part: "poles" }),
        path("M580 130H490A150 150 0 0 1 490 290H580z", { part: "poles" }),
        text(134, 210, "N", { part: "poles" }),
        text(546, 210, "S", { part: "poles" }),
        circle(340, 210, 122, "", { part: "rotor" }),
        wireEnd(238, 210, false, { part: "coil", tone: "action" }, 17),
        wireEnd(442, 210, true, { part: "coil", tone: "action" }, 17),
        arrow(238, 186, 238, 120, { part: "force", tone: "action" }),
        arrow(442, 234, 442, 300, { part: "force", tone: "action" }),
        path("M253 202L313 190M427 202L367 190", {
          part: "coil",
          tone: "action",
        }),
        path("M336 176a34 34 0 0 0 0 68zM344 176a34 34 0 0 1 0 68z", {
          part: "comm",
        }),
        [90, 270].map((at) => {
          const [x, y] = around(340, 210, 45, at);
          return path(`M${x - 9} ${y - 9}h18v18h-18z`, {
            part: "comm",
            fill: true,
          });
        }),
        text(340, 146, "commutator", { part: "comm", small: true }),
        text(340, 286, "brushes", { part: "comm", small: true }),
        turn(340, 210, 142, -24, 24, { part: "force", tone: "action" }),
      ],
    },
    circuit: {
      label:
        "The armature circuit: the voltage Va, a resistor Ra, a coil La and the back EMF Vb of the rotor, which works against Va.",
      draw: [
        path("M60 190V100H110M60 230V320H520V280", { part: "va" }),
        path("M36 190H84M48 214H72M60 214V230", { part: "va" }),
        text(20, 160, "+", { part: "va" }),
        text(110, 206, "V_a", { part: "va", at: "start" }),
        resistor(110, 100, 170, "R_a", { part: "ra" }),
        coil(280, 100, 180, "L_a", { part: "la" }),
        path("M460 100H520V160", { part: "ra" }),
        circle(520, 220, 60, "V_b", { part: "back", tone: "action" }),
        text(552, 136, "+", { part: "back", tone: "action" }),
        arrow(240, 290, 150, 290, { part: "ia" }),
        text(270, 290, "i_a", { part: "ia", at: "start" }),
        turn(520, 220, 84, 50, 130, { part: "speed", tone: "action" }),
        text(636, 220, "ω", { part: "speed", tone: "action" }),
      ],
    },
    armature: {
      label:
        "The block diagram of an armature controlled DC motor. Va minus the back EMF goes into the armature circuit, which gives the current. K t makes it a torque, and the load turns with the speed omega. The speed goes back through K e as back EMF.",
      draw: armature,
    },
    field: {
      label:
        "The block diagram of a field controlled DC motor: field circuit, K f, rotor with load, in one row without feedback.",
      draw: field,
    },
    ac: {
      label:
        "An induction motor cut open. Outside a stator with three pairs of coils, A, B and C, at every 60 degrees. Inside a rotor with bars. The field of the stator turns, and the rotor follows it.",
      draw: [
        circle(340, 200, 200, "", { part: "stator" }),
        circle(340, 200, 116, "", { part: "stator" }),
        phases.map(([name, at]) =>
          [0, 180].map((more) => {
            const [x, y] = around(340, 200, 158, at + more);
            return circle(x, y, 28, name + (more ? "'" : ""), {
              part: "coils",
            });
          }),
        ),
        circle(340, 200, 98, "", { part: "rotor" }),
        Array.from({ length: 12 }, (_, i) =>
          circle(...around(340, 200, 80, i * 30 + 15), 9, "", {
            part: "rotor",
          }),
        ),
        arrow(340, 250, 340, 140, { part: "field", tone: "action" }),
        turn(340, 200, 60, 20, 110, { part: "field", tone: "action" }),
        text(30, 40, "stator", { part: "stator coils", at: "start" }),
        text(576, 40, "field", { part: "field", tone: "action" }),
        text(30, 370, "rotor", { part: "rotor", at: "start" }),
        line(108, 356, 270, 268, { part: "rotor", dashed: true }),
      ],
    },
    compare: {
      head: ["", "Brushed DC", "Induction AC"],
      rows: [
        ["Supply", "battery", "the grid"],
        ["Brushes", "yes", "none"],
        ["Field", "stands still", "turns around"],
        ["Speed by", "voltage, PWM", "frequency (VFD)"],
        ["Reverse", "swap the poles", "swap two phases"],
        ["Care", "more", "less"],
      ],
    },
    write: {
      steps: [
        "Back EMF: made by the turning rotor, against $V_a$. $V_b = K_e\\omega$",
        "Armature control: a loop with the back EMF",
        "Field control: one row, no feedback, $T = K_fi_f$",
        "Induction: turning field, $n_s = 120f/p$, slip",
        "Compare: supply, brushes, speed, reverse, care",
      ],
    },
  },
  scenes: [
    {
      id: "dc",
      title: "A DC motor cut open",
      lines: [
        {
          say: "A wire with a current feels a force in a magnetic field. Every motor uses this.",
          cue: "dc:poles,coil,force",
          formula: "F = B\\,i\\,l",
        },
        {
          say: "In a DC motor the magnets stand still, and the coil sits on the rotor. One side is pushed up, the other side down, so it turns.",
          cue: "dc:poles,rotor,coil,force",
        },
        {
          say: "After half a turn the pushes would turn it back. So brushes and a commutator swap the current just in time.",
          text: "After half a turn the pushes would turn it back. So brushes and a **commutator** swap the current just in time.",
          cue: "dc:comm,coil",
        },
        {
          say: "While it turns, its own coil cuts the field, and that makes a voltage against the supply. This is the back EMF.",
          text: "While it turns, its own coil cuts the field, and that makes a voltage against the supply. This is the **back EMF**.",
          cue: "circuit:back,speed",
          formula: "V_b = K_e\\,\\omega",
        },
      ],
    },
    {
      id: "armature",
      title: "Armature control",
      lines: [
        {
          say: "Now the block diagram. The magnets are fixed, and we change the voltage of the armature.",
          cue: "armature:va",
          formula: "",
        },
        {
          say: "Only what is left after the back EMF drives a current through the winding.",
          cue: "circuit:va,ra,la,ia,back",
          formula: "V_a - V_b = R_ai_a + L_a\\dfrac{di_a}{dt}",
        },
        {
          say: "As a block, this is one over L s plus R. Voltage goes in, and current comes out.",
          cue: "armature:sum,electric",
        },
        {
          say: "The current makes a torque, and the torque speeds up the load against its friction.",
          cue: "armature:torque,load",
          formula: "T = K_ti_a = I\\dfrac{d\\omega}{dt} + c\\,\\omega",
        },
        {
          say: "And the speed returns as back EMF, with a minus sign. The motor has a feedback of its own.",
          cue: "armature:back,sum",
        },
      ],
      stop: {
        question:
          "Somebody brakes the shaft of this motor. What happens first?",
        choices: [
          "The back EMF falls, and the current rises",
          "The back EMF rises, and the current falls",
          "The supply voltage falls",
          "Nothing, because the magnets are fixed",
        ],
        answer: 0,
        because:
          "$V_b = K_e\\omega$ falls with the speed. More of $V_a$ is left for the winding, so the current and the torque grow, and the motor fights the brake.",
      },
    },
    {
      id: "field",
      title: "Field control",
      lines: [
        {
          say: "The other way: keep the armature current constant, and change the current of the field coil.",
          cue: "field:vf,electric",
          formula: "V_f = R_fi_f + L_f\\dfrac{di_f}{dt}",
        },
        {
          say: "More field current means a stronger field, and so a bigger torque.",
          cue: "field:torque",
          formula: "T = K_f\\,i_f",
        },
        {
          say: "The load answers as before. But nothing returns, because the back EMF can't change an armature current that is held constant.",
          cue: "field:load,torque",
          formula: "\\dfrac{\\omega}{V_f} = \\dfrac{K_f}{(L_fs+R_f)(Is+c)}",
        },
      ],
      stop: {
        question: "How do you tell the two block diagrams apart at once?",
        choices: [
          "Only field control has a torque block",
          "Only armature control has a load block",
          "Only field control has an inductance",
          "Only armature control has a loop",
        ],
        answer: 3,
        because:
          "In armature control the back EMF goes back to the input. In field control the armature current is held constant, so the blocks stand in one row.",
      },
    },
    {
      id: "ac",
      title: "The AC motor",
      lines: [
        {
          say: "An AC motor needs no commutator. Three coils in the stator carry three currents, and together they make a field that turns.",
          cue: "ac:stator,coils,field",
          formula: "n_s = \\dfrac{120f}{p}",
        },
        {
          say: "This field cuts the bars of the rotor and induces a current in them. So the rotor is pulled along.",
          cue: "ac:field,rotor",
        },
        {
          say: "It must stay a little slower than the field, or nothing would be induced. This is called slip.",
          text: "It must stay a little slower than the field, or nothing would be induced. This is called **slip**.",
          cue: "ac:field,rotor",
          formula: "s = \\dfrac{n_s - n}{n_s}",
        },
        {
          say: "An induction motor is simple and cheap. A DC motor is easier to control.",
          cue: "compare",
          formula: "",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define the back EMF with its cause, its direction and its formula.",
          cue: "write:1",
        },
        {
          say: "For a block diagram, write the three equations first: circuit, torque and load. Each one becomes a block.",
          cue: "write:2",
        },
        {
          say: "Read which voltage is the input. Armature control has a loop, and field control has none.",
          cue: "write:3",
        },
        {
          say: "In a comparison, give four or five differences that belong together, such as how you change the speed.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [va, ra, ia, k] = rand.of([
      [24, 0.5, 4, 0.1],
      [12, 0.4, 5, 0.05],
      [48, 0.8, 10, 0.2],
    ]);
    const vb = va - ra * ia;
    const omega = vb / k;
    const poles = rand.of([2, 4, 6]);
    const f = rand.of([50, 60]);
    const ns = (120 * f) / poles;
    const slip = rand.of([3, 4, 5]);
    return [
      number(
        `A DC motor with $R_a = ${ra}$ Ω takes ${ia} A from ${va} V at a steady speed. How big is its back EMF?`,
        vb,
        "V",
        `$V_b = V_a - R_ai_a = ${va} - ${ra} \\times ${ia} = ${tidy(vb)}$ V. At a steady current the inductance does nothing.`,
      ),
      number(
        `A DC motor has a back EMF of ${tidy(vb)} V and $K_e = ${k}$ V s/rad. How fast does it turn in rev/min?`,
        (omega * 60) / (2 * Math.PI),
        "rev/min",
        `$\\omega = V_b/K_e = ${tidy(vb)}/${k} = ${tidy(omega)}$ rad/s. Times $60/(2\\pi)$ this is ${tidy((omega * 60) / (2 * Math.PI), 0)} rev/min.`,
      ),
      number(
        `How fast does the field of an AC motor with ${poles} poles turn on a ${f} Hz supply?`,
        ns,
        "rev/min",
        `$n_s = 120f/p = 120 \\times ${f}/${poles} = ${ns}$ rev/min.`,
      ),
      number(
        `The field of an induction motor turns at ${ns} rev/min. The slip is ${slip}%. How fast is the rotor?`,
        ns * (1 - slip / 100),
        "rev/min",
        `$n = n_s(1 - s) = ${ns} \\times ${tidy(1 - slip / 100)} = ${tidy(ns * (1 - slip / 100))}$ rev/min.`,
        0.5,
      ),
      sort(
        rand,
        "Brushed DC motor or three-phase induction motor?",
        {
          "DC motor": [
            "Has a commutator",
            "Speed follows the voltage",
            "Reverse by swapping plus and minus",
          ],
          "Induction motor": [
            "Its field turns around",
            "Speed follows the frequency",
            "Its rotor needs no wires from outside",
          ],
        },
        "Brushes and a standing field belong to the DC motor. The induction motor gets its rotor current by induction.",
      ),
      order(
        rand,
        "The field voltage of a field controlled motor is raised. Put in order what follows.",
        [
          "The field current grows",
          "The magnetic field gets stronger",
          "The torque grows",
          "The rotor speeds up",
        ],
        "This is the row of blocks: field circuit, torque, load. Nothing goes back.",
      ),
      choice(
        rand,
        "What is the block between the armature current and the torque?",
        ["A constant, $K_t$", "$1/(Is + c)$", "$1/(L_as + R_a)$", "$K_e$"],
        "With a fixed field, the torque is in proportion to the current. There is no derivative in it, so the block is only a number.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "The voltage $V_a$ of the armature is the input of a DC motor with permanent magnets, and its angular speed ω is the output. The armature has the resistance $R_a$ and the inductance $L_a$. Rotor and load have the moment of inertia $I$ and the friction constant $c$. (a) What is back EMF? (b) Write the equations of the motor. (c) Draw its block diagram. (d) What changes in the diagram when the field voltage is the input, and the armature current is held constant?",
      guide: [
        [
          1,
          "Back EMF is the voltage that is induced in the turning armature. It works against the supply, and $V_b = K_e\\omega$.",
        ],
        [
          2,
          "$V_a - K_e\\omega = R_ai_a + L_a\\dot i_a$, $\\;T = K_ti_a$, $\\;T = I\\dot\\omega + c\\,\\omega$.",
        ],
        [
          2,
          "Summing point with plus $V_a$ and minus $V_b$, then $\\dfrac{1}{L_as+R_a}$, $K_t$ and $\\dfrac{1}{Is+c}$. The speed returns through $K_e$.",
        ],
        [
          1,
          "The blocks are $\\dfrac{1}{L_fs+R_f}$, $K_f$ and $\\dfrac{1}{Is+c}$ in one row, and there is no feedback.",
        ],
      ],
      figure: {
        label: "The block diagram of an armature controlled DC motor.",
        draw: armature,
      },
    }),
    (rand) => {
      const job = rand.of([
        [
          "the wheels of a small robot that runs on a battery",
          "a DC motor",
          "The battery gives DC, and its speed is easy to set with PWM.",
        ],
        [
          "a water pump in a village that runs all day on the grid",
          "an induction motor",
          "The grid gives AC, the speed may stay the same, and without brushes it needs little care.",
        ],
      ] as const);
      return {
        ask: `(a) Give four differences between an AC and a DC motor. (b) Which one do you choose for ${job[0]}? Give two reasons.`,
        guide: [
          [1, "Supply: DC from a battery or rectifier, against AC."],
          [
            1,
            "Brushes and commutator in a brushed DC motor, none in an induction motor. So the AC motor needs less care.",
          ],
          [
            1,
            "Speed: set by voltage or PWM, against frequency with a drive (VFD).",
          ],
          [
            1,
            "Reverse: swap the poles of the supply, against swapping two phases.",
          ],
          [1, `Take ${job[1]}. ${job[2]}`],
        ],
      };
    },
  ],
  past: {
    test: [],
    final: [
      "bc7669f1-5688-4ecc-84ca-8e31a5061eca",
      "c98ef36c-2549-4963-8a04-ef54b1addcd0",
      "cad7b90b-b510-46df-807a-24dac21ca2f4",
    ],
  },
};
export default lesson;
