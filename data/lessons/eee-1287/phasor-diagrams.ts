import {
  arrow,
  circle,
  dot,
  graph,
  line,
  path,
  placeIn,
  resistor,
  text,
  type Draw,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  arc,
  capacitor,
  coil,
  deg,
  frameOf,
  mains,
  phasor,
  rad,
  tidy,
  waves,
} from "./parts-eee1287-b";

const turning = {
  at: [340, 80, 290, 240] as [number, number, number, number],
  x: [0, 360] as [number, number],
  y: [-1, 1] as [number, number],
};
const now = placeIn(turning)(0, Math.sin(rad(50)));

/** V and I of one element in time. V is `ahead` degrees before I. */
const both = (ahead: number): Draw => [
  waves(
    frameOf(400),
    [
      { f: (a) => Math.sin(rad(a + ahead)), part: "v", tone: "action" },
      { f: (a) => 0.6 * Math.sin(rad(a)), part: "i" },
    ],
    [
      [90, "90°", {}],
      [180, "180°", {}],
      [360, "360°", {}],
    ],
  ),
  text(...placeIn(frameOf(400))(ahead > 0 ? 40 : 212, 1.12), "v", {
    part: "v",
    tone: "action",
  }),
  text(...placeIn(frameOf(400))(98, ahead > 0 ? 0.78 : 0.8), "i", {
    part: "i",
    at: "start",
  }),
];

/** The element, and its two arrows below. */
const one = (x: number, part: string, name: string, draw: Draw): Draw => [
  draw,
  text(x, 380, name, { part }),
];

const lesson: Lesson = {
  id: "phasor-diagrams",
  course: "EEE 1287",
  title: "Phasor diagrams of R, L and C",
  topics: ["Phasor diagram"],
  chapter: "Single phase AC Circuits",
  asked:
    "In four of nine finals for 3 or 4 marks, and in two class tests for 3 and 6: draw the diagram of a resistor, a coil and a capacitor, and say what a phasor is.",
  recap: "write",
  stages: {
    spin: {
      label:
        "Left, an arrow of length V m that turns to the left, now at 50 degrees. Right, the wave that the height of its tip draws in one turn. The wave starts at the height of the tip.",
      draw: [
        circle(160, 200, 120, [], { part: "circle", tone: "soft" }),
        line(30, 200, 290, 200, { tone: "soft" }),
        arrow(
          160,
          200,
          160 + 120 * Math.cos(rad(50)),
          200 - 120 * Math.sin(rad(50)),
          { part: "arrow", tone: "action" },
        ),
        text(160, 130, "V_m", { part: "arrow", tone: "action", at: "end" }),
        arc(160, 200, 44, 0, 50, { part: "angle" }),
        text(220, 172, "φ", { part: "angle" }),
        path("M96 65A150 150 0 0 0 38 112M38 112l0 -17M38 112l15 -7", {
          part: "circle",
        }),
        line(237, now[1], now[0], now[1], {
          part: "height",
          dashed: true,
        }),
        graph({
          ...turning,
          curves: [
            {
              f: (a) => Math.sin(rad(a + 50)),
              part: "wave",
              tone: "action",
            },
          ],
        }),
        dot(...now, { part: "height", tone: "action" }),
        text(660, 232, "ωt", { part: "wave", at: "end" }),
      ],
    },
    three: {
      label:
        "Three phasor diagrams with the current I to the right. Resistor: V lies along I. Coil: V points straight up, 90 degrees ahead of I. Capacitor: V points straight down, 90 degrees behind I.",
      draw: [
        one(100, "r", "resistor", [
          resistor(30, 60, 140, "R", { part: "r" }),
          phasor(40, 230, 120, 0, "V", { part: "r", tone: "action" }),
          phasor(40, 250, 70, 0, "", { part: "r" }),
          text(76, 280, "I", { part: "r" }),
        ]),
        one(320, "l", "coil", [
          coil(250, 60, 140, "L", { part: "l" }),
          phasor(285, 260, 120, 90, "", { part: "l", tone: "action" }),
          text(265, 160, "V", { part: "l", tone: "action", at: "end" }),
          phasor(285, 260, 80, 0, "I", { part: "l" }),
          path("M285 242h18v18", { part: "l" }),
        ]),
        one(550, "c", "capacitor", [
          capacitor(480, 60, 140, "C", { part: "c" }),
          phasor(515, 200, 120, -90, "", { part: "c", tone: "action" }),
          text(495, 290, "V", { part: "c", tone: "action", at: "end" }),
          phasor(515, 200, 80, 0, "I", { part: "c" }),
          path("M515 218h18v-18", { part: "c" }),
        ]),
      ],
    },
    coil: {
      label:
        "A coil in time. The current is a sine. The voltage is a quarter cycle earlier: it is at its peak when the current is zero and rising.",
      draw: both(90),
    },
    capacitor: {
      label:
        "A capacitor in time. The current is a sine. The voltage is a quarter cycle later: it is at its peak when the current falls through zero.",
      draw: both(-90),
    },
    factor: {
      head: ["Load", "Current", "Power factor"],
      rows: [
        ["R", "in step", "1"],
        ["L", "$90^\\circ$ behind", "0 lagging"],
        ["C", "$90^\\circ$ ahead", "0 leading"],
        ["R + L", "behind", "0 to 1 lagging"],
        ["R + C", "ahead", "0 to 1 leading"],
      ],
    },
    circuit: {
      label:
        "A source of 100 volts feeds a resistor of 40 ohms and a capacitor with a reactance of 30 ohms, in series. The current is 2 amperes.",
      draw: [
        mains(124, 90, 230, "100 V", { part: "source" }),
        resistor(124, 90, 356, "40 Ω", { part: "r" }),
        capacitor(480, 90, 230, "−j30 Ω", { down: true, part: "c" }),
        line(124, 320, 480, 320),
        arrow(240, 170, 350, 170, { part: "i", tone: "action" }),
        text(295, 206, "I = 2 A", { part: "i", tone: "action" }),
      ],
    },
    diagram: {
      label:
        "The diagram to scale. The current I points right. V R of 80 volts lies along it. From its tip V C of 60 volts goes straight down. The source voltage V of 100 volts runs from the start to the end, 36.9 degrees below the current.",
      draw: [
        phasor(100, 110, 400, 0, "I", { part: "i" }),
        arrow(100, 130, 420, 130, { part: "r", tone: "action" }),
        text(290, 74, "V_R = 80 V", { part: "r", tone: "action" }),
        arrow(420, 130, 420, 370, { part: "c", tone: "action" }),
        text(440, 260, "V_C = 60 V", {
          part: "c",
          tone: "action",
          at: "start",
        }),
        arrow(100, 130, 420, 370, { part: "v" }),
        text(230, 290, "100 V", { part: "v", at: "end" }),
        arc(100, 130, 110, 0, -36.9, { part: "angle" }),
        text(260, 172, "36.9°", { part: "angle", small: true }),
      ],
    },
    ways: {
      steps: [
        "To phasors: $v = V_m\\cos(\\omega t + \\phi) \\to V_m\\angle\\phi$, and R, L, C to impedances",
        "Solve with KVL, KCL, nodes or meshes, like a DC circuit",
        "Back to time: $I_m\\angle\\theta \\to i = I_m\\cos(\\omega t + \\theta)$",
      ],
    },
    write: {
      steps: [
        "Phasor: an arrow for the size and phase of a wave",
        "R: V and I together",
        "L: V leads I by $90^\\circ$. C: I leads V by $90^\\circ$",
        "Series: start with I. Parallel: start with V",
        "Add tip to tail. The angle between V and I gives $\\cos\\theta$",
      ],
    },
  },
  scenes: [
    {
      id: "spin",
      title: "An arrow that turns",
      lines: [
        {
          say: "Let an arrow turn to the left at a steady speed. The height of its tip goes up and down.",
          cue: "spin:arrow,circle",
          formula: "",
        },
        {
          say: "Draw that height against time, and you get a sine wave.",
          cue: "spin:height,wave",
          formula: "v = V_m\\sin(\\omega t + \\phi)",
        },
        {
          say: "Its length is the peak, or often the RMS value. Its angle at the start is the phase. This arrow is a phasor.",
          cue: "spin:arrow,angle",
          formula: "\\mathbf V = V_m\\angle\\phi",
        },
        {
          say: "All arrows of a circuit turn together, so the angles between them never change. One frozen picture of them is a phasor diagram.",
          cue: "spin:arrow,circle",
        },
      ],
    },
    {
      id: "three",
      title: "The three elements",
      lines: [
        {
          say: "Draw the current to the right each time. In a resistor, voltage and current rise and fall together.",
          cue: "three:r",
          formula: "\\mathbf V = R\\,\\mathbf I",
        },
        {
          say: "In a coil, the voltage is the slope of the current. The current is steepest where it crosses zero, so there the voltage peaks.",
          cue: "coil:v,i",
          formula: "v = L\\dfrac{di}{dt}",
        },
        {
          say: "That is a quarter cycle early. The voltage of a coil leads its current by ninety degrees.",
          cue: "three:l",
          formula: "\\mathbf V = j\\omega L\\,\\mathbf I",
        },
        {
          say: "A capacitor first has to be filled by the current. Only then is its voltage high. So here the current leads by ninety degrees.",
          cue: "capacitor:v,i",
          formula: "i = C\\dfrac{dv}{dt}",
        },
        {
          say: "Its voltage points down.",
          cue: "three:c",
          formula:
            "\\mathbf V = \\dfrac{\\mathbf I}{j\\omega C} = -\\dfrac{j}{\\omega C}\\,\\mathbf I",
        },
        {
          say: "The word civil helps. C, I, V: in a capacitor, I comes before V. V, I, L: V comes before I in a coil.",
          text: "The word CIVIL helps. C-I-V: in a capacitor, I comes before V. V-I-L: V comes before I in a coil.",
          cue: "three:l,c",
          formula: "\\text{C\\,I\\,V\\,I\\,L}",
        },
      ],
      stop: {
        question:
          "The current of an element is $5\\cos(\\omega t + 20^\\circ)$ A, and its voltage is $60\\cos(\\omega t - 70^\\circ)$ V. What is it?",
        say: "Look at the current and the voltage of this element. What is it?",
        choices: [
          "A resistor",
          "A coil",
          "A capacitor",
          "A coil with a resistor",
        ],
        answer: 2,
        because:
          "20° is 90° more than −70°, so the current leads by exactly 90°. That is a pure capacitor.",
      },
    },
    {
      id: "factor",
      title: "The power factor",
      lines: [
        {
          say: "The cosine of the angle between V and I is the power factor. It says which share of volts times amperes does real work.",
          cue: "factor:1",
          formula: "\\text{power factor} = \\cos\\theta",
        },
        {
          say: "For a resistor it is one. A pure coil or capacitor has zero: it takes energy and gives all of it back.",
          cue: "factor:3",
          formula: "\\cos90^\\circ = 0",
        },
        {
          say: "Lagging or leading is always said about the current.",
          cue: "factor:5",
          formula: "",
        },
      ],
    },
    {
      id: "build",
      title: "Draw a whole circuit",
      lines: [
        {
          say: "Here are a resistor and a capacitor in series. Both have the same current, so start with the current.",
          cue: "circuit:i,r,c",
          formula: "Z = 40 - j30 = 50\\angle{-36.9^\\circ}\\ \\Omega",
        },
        {
          say: "The voltage of the resistor lies along it. Eighty volts, drawn to scale.",
          cue: "diagram:i,r",
          formula: "V_R = 2 \\times 40 = 80\\text{ V}",
        },
        {
          say: "At its tip, put the voltage of the capacitor: sixty volts, straight down.",
          cue: "diagram:r,c",
          formula: "V_C = 2 \\times 30 = 60\\text{ V}",
        },
        {
          say: "From the start to the end is the source voltage. The current stands ahead of it, so it leads.",
          cue: "diagram:v,angle,i",
          formula: "\\sqrt{80^2 + 60^2} = 100\\text{ V}",
        },
      ],
      stop: {
        question:
          "A resistor and a coil lie in parallel. Which arrow do you draw first?",
        choices: [
          "The voltage, because both have the same one",
          "The current of the coil, because it lags",
          "The total current, because it is the largest",
          "The impedance, because it gives the angle",
        ],
        answer: 0,
        because:
          "The reference is what all elements share: the current in series, the voltage in parallel.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "A phasor is an arrow for the size and the phase of a wave.",
          cue: "write:1",
        },
        {
          say: "Draw the three diagrams, and write the angle at each.",
          cue: "write:3",
        },
        {
          say: "For a circuit, start with what all parts share. Then add the arrows tip to tail.",
          cue: "write:5",
        },
        {
          say: "And these are the three steps to solve any AC circuit: to phasors, solve, and back to time.",
          cue: "ways",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [r, x, z] = rand.of([
      [30, 40, 50],
      [80, 60, 100],
      [50, 120, 130],
      [24, 7, 25],
    ]);
    const amps = rand.of([2, 3, 5]);
    const phase = rand.of([10, 25, 40]);
    const peak = rand.of([4, 6, 8]);
    const xl = rand.of([5, 15, 20]);
    const angle = tidy(deg(Math.atan2(x, r)), 1);
    return [
      choice(
        rand,
        `A current $${peak}\\cos(\\omega t + ${phase}^\\circ)$ A flows through a coil with $\\omega L = ${xl}\\ \\Omega$. What is the voltage across it, in V?`,
        [
          `$${peak * xl}\\cos(\\omega t + ${phase + 90}^\\circ)$`,
          `$${peak * xl}\\cos(\\omega t - ${90 - phase}^\\circ)$`,
          `$${peak * xl}\\cos(\\omega t + ${phase}^\\circ)$`,
          `$${peak + xl}\\cos(\\omega t + ${phase + 90}^\\circ)$`,
        ],
        `Multiply the sizes, ${peak} × ${xl}, and add 90° to the angle, because the voltage of a coil leads.`,
      ),
      number(
        `R = ${r} Ω and a capacitor with $X_C$ = ${x} Ω are in series. By how many degrees does the current lead the source voltage?`,
        angle,
        "°",
        `In the diagram $V_R$ points along $I$ and $V_C$ down: $\\tan\\theta = ${x}/${r}$, so the angle is ${angle}°.`,
      ),
      number(
        `${amps} A flow through a resistor of ${r} Ω and a coil with $X_L$ = ${x} Ω in series. How long is the arrow of the source voltage, in V?`,
        amps * z,
        "V",
        `$V_R = ${amps * r}$ V and $V_L = ${amps * x}$ V stand at a right angle: $\\sqrt{${amps * r}^2 + ${amps * x}^2} = ${amps * z}$ V.`,
      ),
      number(
        `A load has $Z = ${r} + j${x}\\ \\Omega$. How big is its power factor?`,
        r / z,
        "",
        `$\\cos\\theta = \\dfrac{R}{|Z|} = \\dfrac{${r}}{${z}} = ${tidy(r / z, 3)}$, lagging, because of the coil.`,
      ),
      sort(
        rand,
        "Which element does it describe?",
        {
          Resistor: ["V and I point the same way", "Power factor 1"],
          Coil: ["V leads I by 90°", "Power factor 0, lagging"],
          Capacitor: ["I leads V by 90°", "Power factor 0, leading"],
        },
        "CIVIL: in C, I before V. V before I in L.",
      ),
      order(
        rand,
        "Draw the phasor diagram of R, L and C in series. Put the steps in order.",
        [
          "Draw the current I, because all three share it",
          "Draw $V_R$ along the current",
          "Add $V_L$ at the tip of $V_R$, pointing up",
          "Add $V_C$ at the tip of $V_L$, pointing down",
          "Join the start and the end: this is the source voltage",
        ],
        "The arrows are added tip to tail. The angle between the last arrow and I is the angle of the circuit.",
      ),
      choice(
        rand,
        "The diagram of a load shows I below V, at an angle of 30°. What is in the load?",
        [
          "Resistance with some inductance",
          "Resistance with some capacitance",
          "Only an inductance",
          "Only a resistance",
        ],
        "I is behind V, so the load is inductive. A pure coil would have 90°, so there is resistance too.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "What is a phasor? The current of a load is $i = I_m\\cos(\\omega t + \\theta)$. Find the voltage and draw the phasor diagram when the load is a pure resistor, a pure coil and a pure capacitor. Give the power factor of each.",
      guide: [
        [
          1,
          "A phasor is a complex number, or an arrow, that gives the size and the phase of a sine wave of a fixed frequency",
        ],
        [
          1,
          "Resistor: $v = RI_m\\cos(\\omega t + \\theta)$, in phase, power factor 1",
        ],
        [
          2,
          "Coil: $v = \\omega LI_m\\cos(\\omega t + \\theta + 90^\\circ)$. V leads by 90°, power factor 0 lagging",
        ],
        [
          2,
          "Capacitor: $v = \\dfrac{I_m}{\\omega C}\\cos(\\omega t + \\theta - 90^\\circ)$. I leads by 90°, power factor 0 leading",
        ],
      ],
      figure: {
        label:
          "The three diagrams, drawn with the current to the right: V along I, V up, and V down.",
        draw: [
          one(100, "r", "resistor", [
            phasor(40, 230, 120, 0, "V", { tone: "action" }),
            phasor(40, 250, 70, 0),
            text(76, 280, "I"),
          ]),
          one(320, "l", "coil", [
            phasor(285, 260, 120, 90, "V", { tone: "action" }),
            phasor(285, 260, 80, 0, "I"),
          ]),
          one(550, "c", "capacitor", [
            phasor(515, 200, 120, -90, "V", { tone: "action" }),
            phasor(515, 200, 80, 0, "I"),
          ]),
        ],
      },
    }),
    (rand) => {
      const [r, x, z] = rand.of([
        [30, 40, 50],
        [60, 80, 100],
        [80, 60, 100],
      ]);
      const amps = rand.of([2, 3]);
      const volts = amps * z;
      const angle = tidy(deg(Math.atan2(x, r)), 1);
      return {
        ask: `A coil with a reactance of ${x} Ω is in series with ${r} Ω, on a source of ${volts} V (RMS). Find the current and the voltages of both parts. Draw the phasor diagram with the current as reference, and give the power factor.`,
        guide: [
          [
            1,
            `$Z = ${r} + j${x} = ${z}\\angle${angle}^\\circ$ Ω, so $I = ${volts}/${z} = ${amps}$ A`,
          ],
          [1, `$V_R = ${amps * r}$ V and $V_L = ${amps * x}$ V`],
          [
            2,
            "The diagram: I to the right, $V_R$ along it, $V_L$ straight up at its tip, and V from the start to the end",
          ],
          [
            1,
            `$\\cos${angle}^\\circ = ${tidy(r / z)}$, lagging, because I is behind V`,
          ],
        ],
      };
    },
  ],
  past: {
    test: [
      "d0aa31a6-7f93-4de9-aa72-88184c8b0086",
      "bd0bf135-93a9-4edf-b276-52b72206e0d8",
    ],
    final: [
      "adddd2a2-a6ac-4f9f-86e7-12899a526eec",
      "6b47a598-2d01-41e7-94eb-768f92d72b5a",
      "ca4b7304-8ee2-481c-b22d-6325cc9517e5",
      "7b14fac5-8ab6-408a-a0cb-7f20cb25c460",
    ],
  },
};
export default lesson;
