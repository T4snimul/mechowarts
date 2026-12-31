import {
  arrow,
  cell,
  coil,
  dot,
  graph,
  line,
  path,
  placeIn,
  resistor,
  text,
  type Draw,
  type Graph,
} from "@/lib/lessons/draw";
import { choice, number, order } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  galvanometer,
  headAt,
  MU0,
  size,
  through,
  tidy,
  wound,
} from "./parts-phy1127-b";

/** A battery, a switch, a resistor and a coil in one loop. */
const circuit: Draw = [
  cell(90, 90, 240, "", { down: true, part: "source" }),
  text(52, 210, "V", { part: "source", at: "end" }),
  path("M90 90H250", { part: "switch" }),
  dot(150, 90, { part: "switch" }),
  dot(206, 90, { part: "switch" }),
  text(178, 58, "switch", { part: "switch" }),
  resistor(250, 90, 300, "R", { part: "resistor" }),
  coil(550, 90, 240, "", { down: true, part: "coil", tone: "action" }),
  text(520, 210, "L", { part: "coil", tone: "action", at: "end" }),
  path("M550 330H90"),
  arrow(270, 118, 340, 118, { part: "current" }),
  text(305, 152, "I grows", { part: "current" }),
  text(590, 150, "+", { part: "back", tone: "action", at: "start" }),
  text(590, 270, "−", { part: "back", tone: "action", at: "start" }),
  text(590, 210, "e", { part: "back", tone: "action", at: "start" }),
];

const riseFrame: Graph = { at: [120, 50, 480, 290], x: [0, 5], y: [0, 1.2] };
const riseAt = placeIn(riseFrame);
const rise: Draw = [
  graph({
    ...riseFrame,
    xName: "t",
    yName: "I",
    xMarks: [[1, "L/R"]],
    yMarks: [
      [1, "V/R"],
      [0.632, "63%"],
    ],
    curves: [
      { f: () => 1, part: "end", tone: "soft", dashed: true },
      { f: (t) => 1 - Math.exp(-t), part: "coil", tone: "action" },
    ],
  }),
  path(
    `M${riseAt(1, 0).join(" ")}L${riseAt(1, 0.632).join(" ")}L${riseAt(0, 0.632).join(" ")}`,
    { part: "time", dashed: true },
  ),
  dot(...riseAt(1, 0.632), { part: "time coil" }),
  text(...riseAt(2.7, 0.7), "with a coil", {
    part: "coil",
    tone: "action",
    at: "start",
  }),
];

const single: Draw = [
  path("M130 160H550V260H130z", { part: "core", tone: "soft" }),
  wound(170, 160, 340, 100, 10, { part: "coil" }),
  arrow(80, 210, 610, 210, { part: "flux", tone: "action" }),
  text(634, 210, "Φ", { part: "flux", tone: "action" }),
  headAt(170, 292, 90, { part: "coil" }),
  text(148, 306, "I", { part: "coil", at: "end" }),
  size(170, 112, 510, 112, "l", { part: "sizes" }),
  text(340, 330, "N turns, area A", { part: "sizes" }),
];

const linkFrame: Graph = { at: [120, 50, 460, 290], x: [0, 4.6], y: [0, 4.6] };
const linkAt = placeIn(linkFrame);
const energy: Draw = [
  graph({
    ...linkFrame,
    xName: "I",
    yName: "NΦ",
    curves: [{ f: (i) => i, to: 4, part: "line" }],
  }),
  // Upright lines fill the triangle below the line.
  Array.from({ length: 12 }, (_, k) => 0.3 * (k + 1)).map((i) =>
    line(...linkAt(i, 0.02), ...linkAt(i, i - 0.03), {
      part: "area",
      tone: "action",
    }),
  ),
  line(...linkAt(4, 0), ...linkAt(4, 4), { part: "area", tone: "action" }),
  text(...linkAt(1.5, 2.9), "slope L", { part: "line" }),
  text(...linkAt(4.15, 1.5), "energy", {
    part: "area",
    tone: "action",
    at: "start",
  }),
];

const pair: Draw = [
  path("M50 120H630V210H50z", { part: "core", tone: "soft" }),
  wound(80, 120, 200, 90, 7, { part: "first" }, 110),
  wound(400, 120, 200, 90, 7, { part: "second" }, 110),
  cell(80, 320, 200, "", { part: "first" }),
  headAt(80, 262, 90, { part: "first" }),
  text(104, 268, "I_1 grows", { part: "first", at: "start" }),
  text(180, 372, "N_1", { part: "first" }),
  path("M400 320H466M534 320H600", { part: "second" }),
  galvanometer(500, 320, 0.7, { part: "second" }),
  headAt(400, 276, -90, { part: "second" }),
  text(424, 262, "I_2", { part: "second", at: "start" }),
  text(500, 384, "N_2", { part: "second" }),
  arrow(20, 165, 660, 165, { part: "flux", tone: "action" }),
  text(340, 84, "flux of coil 1", { part: "flux", tone: "action" }),
  through(
    [
      [340, 104],
      [340, 158],
    ],
    { part: "flux", tone: "action", dashed: true },
  ),
];

const lesson: Lesson = {
  id: "inductance",
  course: "Phy 1127",
  title: "Self and mutual inductance",
  topics: ["Self-inductance and mutual inductance"],
  asked:
    "The bank has no question of this course yet. At first-year level, expect the two definitions, the inductance of a solenoid, or the energy in a coil, for 3 to 5 marks.",
  recap: "write",
  stages: {
    circuit: {
      label:
        "A battery with plus on top, a switch, a resistor R and a coil L in one loop. The current runs clockwise and grows. The coil then has plus on top, where the current comes in.",
      draw: circuit,
    },
    rise: {
      label:
        "The current after the switch closes. It climbs quickly at first and then ever more slowly to V over R. After the time L over R it has reached 63 percent.",
      draw: rise,
    },
    single: {
      label:
        "A coil of N turns with the length l and the area A. The current comes in at the left and runs down in front, so its flux points to the right.",
      draw: single,
    },
    energy: {
      label:
        "The flux linkage N Phi against the current I is a straight line with the slope L. The triangle below it is the energy.",
      draw: energy,
    },
    pair: {
      label:
        "Two coils on one core. A battery drives a growing current through the first, and its flux runs to the right through both. The second coil is joined to a meter, and its current runs the other way round the core.",
      draw: pair,
    },
    compare: {
      head: ["", "Self", "Mutual"],
      rows: [
        ["The current changes", "in the coil itself", "in the other coil"],
        ["Voltage", "$-L\\,dI/dt$", "$-M\\,dI_1/dt$"],
        ["Depends on", "one coil", "both, and how they lie"],
        ["Solenoid", "$\\dfrac{\\mu N^2A}{l}$", "$\\dfrac{\\mu N_1N_2A}{l}$"],
      ],
    },
    write: {
      steps: [
        "Self: $L = N\\Phi/I$ and $e = -L\\,dI/dt$",
        "Solenoid: $B$, then $\\Phi$, then $L = \\dfrac{\\mu N^2A}{l}$",
        "Energy: $U = \\int LI\\,dI = \\tfrac12LI^2$",
        "Mutual: $M = \\dfrac{N_2\\Phi_2}{I_1}$ in henry",
        "$M = k\\sqrt{L_1L_2}$ with $0 \\le k \\le 1$",
      ],
    },
  },
  scenes: [
    {
      id: "self",
      title: "A coil against change",
      lines: [
        {
          say: "Close the switch, and a current starts to flow. In a coil, it makes a flux through its own turns.",
          cue: "circuit:source,switch,resistor,coil,current",
        },
        {
          say: "The current grows, so this flux changes, and a changing flux makes a voltage. By Lenz's law it works against the growth.",
          cue: "circuit:coil,back,current",
          formula: "e = -L\\dfrac{dI}{dt}",
        },
        {
          say: "This is self induction. L is the inductance. It tells how many volts you get when the current changes by one ampere in a second.",
          text: "This is self induction. $L$ is the inductance. It tells how many volts you get when the current changes by one ampere in a second.",
          cue: "circuit:coil,back",
          formula: "1\\text{ H} = 1\\ \\dfrac{\\text{V s}}{\\text{A}}",
        },
        {
          say: "So the current can't jump. It climbs slowly to the value that the resistor alone would allow.",
          cue: "rise:coil,end",
          formula: "I = \\dfrac{V}{R}\\left(1 - e^{-Rt/L}\\right)",
        },
        {
          say: "After the time L over R, it has reached sixty three percent. A bigger coil takes longer, but the end value is the same.",
          text: "After the time $L/R$, it has reached 63 percent. A bigger coil takes longer, but the end value is the same.",
          cue: "rise:time,coil,end",
        },
      ],
      stop: {
        question:
          "A steady current of 3 A flows through a coil of 2 H without resistance. How big is the voltage across it?",
        say: "A steady current of three amperes flows through a coil of two henry, which has no resistance. How big is the voltage across it?",
        choices: ["6 V", "0 V", "1.5 V", "9 V"],
        answer: 1,
        because:
          "$e = -L\\,dI/dt$. A steady current does not change, so nothing is induced, however big it is.",
      },
    },
    {
      id: "solenoid",
      title: "How big is L?",
      lines: [
        {
          say: "Inductance also has a second meaning: how much flux linkage you get for each ampere. Linkage is the flux times the turns.",
          cue: "single:coil,flux",
          formula: "L = \\dfrac{N\\Phi}{I}",
        },
        {
          say: "Take a long solenoid. Ampere's law gives its field, and the area turns that into flux.",
          cue: "single:flux,sizes",
          formula:
            "B = \\dfrac{\\mu NI}{l}, \\quad \\Phi = \\dfrac{\\mu NIA}{l}",
        },
        {
          say: "Multiply by the turns and divide by the current. The current drops out: L depends only on the coil and its core.",
          text: "Multiply by the turns and divide by the current. The current drops out: $L$ depends only on the coil and its core.",
          cue: "single:coil,sizes,core",
          formula: "L = \\dfrac{\\mu N^2A}{l}",
        },
        {
          say: "Five hundred turns on twenty-five centimetres, with an area of four square centimetres, make half a millihenry in air.",
          cue: "single:coil,sizes",
          formula:
            "\\dfrac{\\mu_0 \\times 500^2 \\times 4 \\cdot 10^{-4}}{0.25} = 0.50\\text{ mH}",
        },
      ],
    },
    {
      id: "energy",
      title: "Energy in the field",
      lines: [
        {
          say: "To raise the current you have to push against this voltage. The work is stored in the magnetic field.",
          cue: "energy:line",
          formula: "dU = eI\\,dt = LI\\,dI",
        },
        {
          say: "Add it up from zero to I. In the graph, it is the area of the triangle. When the current stops, you get it back.",
          text: "Add it up from zero to $I$. In the graph, it is the area of the triangle. When the current stops, you get it back.",
          cue: "energy:area,line",
          formula: "U = \\tfrac12 LI^2",
        },
      ],
    },
    {
      id: "mutual",
      title: "Two coils",
      lines: [
        {
          say: "Now put a second coil on the same core. It has no battery, only a meter.",
          cue: "pair:first,second,core",
          formula: "",
        },
        {
          say: "Change the current in the first coil. Its flux also passes through the second one, and a voltage appears there. This is mutual induction.",
          cue: "pair:first,flux,second",
          formula: "e_2 = -M\\dfrac{dI_1}{dt}",
        },
        {
          say: "M is the flux linkage of the second coil for each ampere in the first. It is the same if you swap the two coils.",
          text: "$M$ is the flux linkage of the second coil for each ampere in the first. It is the same if you swap the two coils.",
          cue: "pair:flux,second",
          formula: "M = \\dfrac{N_2\\Phi_2}{I_1} = \\dfrac{\\mu N_1N_2A}{l}",
        },
        {
          say: "Often a part of the flux misses the second coil. The coupling k says how much arrives: one is all of it, zero is none.",
          text: "Often a part of the flux misses the second coil. The coupling $k$ says how much arrives: one is all of it, zero is none.",
          cue: "pair:flux,core",
          formula: "M = k\\sqrt{L_1L_2}",
        },
        {
          say: "A transformer and a wireless charger work this way. Here are both kinds side by side.",
          cue: "compare",
          formula: "",
        },
      ],
      stop: {
        question:
          "Two coils on one core have M = 0.2 H. The current in the first falls from 5 A to 1 A in 0.01 s. How big is the voltage in the second?",
        say: "Two coils on one core have a mutual inductance of zero point two henry. The current in the first falls from five amperes to one in a hundredth of a second. How big is the voltage in the second?",
        choices: ["100 V", "1 V", "0.8 V", "80 V"],
        answer: 3,
        because:
          "The change is 4 A in 0.01 s, so 400 A/s. Times 0.2 H, that is 80 V.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define L with the flux linkage, and give the voltage with its minus sign.",
          text: "Define $L$ with the flux linkage, and give the voltage with its minus sign.",
          cue: "write:1",
        },
        {
          say: "For a solenoid go from the field to the flux, and then to L.",
          text: "For a solenoid go from the field to the flux, and then to $L$.",
          cue: "write:2",
        },
        { say: "The energy is an integral over the current.", cue: "write:3" },
        {
          say: "For M, name both coils: the current of one, the flux of the other.",
          text: "For $M$, name both coils: the current of one, the flux of the other.",
          cue: "write:4",
        },
        {
          say: "With all of the flux in both coils, k is one.",
          text: "With all of the flux in both coils, $k$ is one.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const turns = rand.of([200, 300, 400, 600]);
    const long = rand.of([20, 30, 40]);
    const area = rand.of([5, 8, 10]);
    const own = ((MU0 * turns ** 2 * area * 1e-4) / (long / 100)) * 1000;
    const henry = rand.of([0.2, 0.5, 0.8]);
    const [from, to] = rand.of([
      [6, 2],
      [5, 0],
      [8, 3],
    ]);
    const ms = rand.of([10, 20, 50]);
    const kick = (henry * (from - to) * 1000) / ms;
    const amps = rand.of([2, 3, 4]);
    const [one, two] = rand.of([
      [4, 9],
      [2, 8],
      [10, 40],
      [5, 20],
    ]);
    const part = rand.of([0.5, 0.8, 0.9]);
    const both = Math.sqrt(one * two) * part;
    const volts = rand.of([12, 24]);
    const ohms = rand.of([4, 6, 8]);
    const coilH = rand.of([0.6, 1.2, 2.4]);
    return [
      number(
        `An air coil has ${turns} turns on ${long} cm and an area of ${area} cm². How big is its inductance, in mH?`,
        own,
        "mH",
        `$L = \\dfrac{\\mu_0N^2A}{l} = \\dfrac{4\\pi \\times 10^{-7} \\times ${turns}^2 \\times ${area} \\times 10^{-4}}{${long / 100}} = ${tidy(own, 3)}$ mH.`,
      ),
      number(
        `The current in a coil of ${henry} H falls evenly from ${from} A to ${to} A in ${ms} ms. How big is the induced voltage, in V?`,
        kick,
        "V",
        `$L\\dfrac{\\Delta I}{\\Delta t} = ${henry} \\times \\dfrac{${from - to}}{${ms / 1000}} = ${tidy(kick)}$ V. This is why a switch can spark when it opens a circuit with a coil.`,
      ),
      number(
        `How much energy is in the field of a coil of ${henry} H that carries ${amps} A, in J?`,
        (henry * amps ** 2) / 2,
        "J",
        `$U = \\tfrac12LI^2 = \\tfrac12 \\times ${henry} \\times ${amps}^2 = ${tidy((henry * amps ** 2) / 2)}$ J.`,
      ),
      number(
        `Two coils have ${one} mH and ${two} mH, and their coupling is ${part}. How big is their mutual inductance, in mH?`,
        both,
        "mH",
        `$M = k\\sqrt{L_1L_2} = ${part} \\times \\sqrt{${one} \\times ${two}} = ${part} \\times ${tidy(Math.sqrt(one * two), 2)} = ${tidy(both, 2)}$ mH.`,
      ),
      number(
        `A coil of ${coilH} H and a resistor of ${ohms} Ω are connected to ${volts} V. After which time has the current reached 63% of its end value, in s?`,
        coilH / ohms,
        "s",
        `$\\tau = L/R = ${coilH}/${ohms} = ${tidy(coilH / ohms, 3)}$ s. The ${volts} V set the end value, but not the time.`,
      ),
      choice(
        rand,
        "You wind twice as many turns on the same core, over the same length. What happens to the inductance?",
        [
          "It becomes four times as big",
          "It doubles",
          "It stays the same, because the core is the same",
          "It becomes half as big",
        ],
        "Twice the turns make twice the flux, and that flux passes through twice the turns. So $L$ goes with $N^2$.",
      ),
      order(
        rand,
        "Derive the inductance of a long solenoid. Put the steps in order.",
        [
          "Find the field: $B = \\mu NI/l$",
          "Multiply by the area: $\\Phi = BA$",
          "Multiply by the turns: $N\\Phi$",
          "Divide by the current: $L = \\mu N^2A/l$",
        ],
        "Field, flux, linkage, and only then per ampere.",
      ),
    ];
  },
  written: [
    (rand) => {
      const n1 = rand.of([400, 500, 800]);
      const n2 = rand.of([100, 200]);
      const area = rand.of([4, 6]);
      const amps = 3;
      const l1 = ((MU0 * n1 ** 2 * area * 1e-4) / 0.2) * 1000;
      const m = ((MU0 * n1 * n2 * area * 1e-4) / 0.2) * 1000;
      return {
        ask: `Derive the self inductance of a long solenoid. An air solenoid is 20 cm long, has ${n1} turns and an area of ${area} cm². A second coil of ${n2} turns is wound tightly over it. Find $L$ of the solenoid, the mutual inductance, and the voltage in the second coil when the current of the solenoid falls from ${amps} A to zero in 1 ms.`,
        guide: [
          [1, "$B = \\mu_0NI/l$ and $\\Phi = BA$"],
          [1, "$L = \\dfrac{N\\Phi}{I} = \\dfrac{\\mu_0N^2A}{l}$"],
          [
            1,
            `$L = \\dfrac{4\\pi \\times 10^{-7} \\times ${n1}^2 \\times ${area} \\times 10^{-4}}{0.2} = ${tidy(l1, 3)}$ mH`,
          ],
          [
            1,
            `All of the flux passes through the second coil: $M = \\dfrac{\\mu_0N_1N_2A}{l} = ${tidy(m, 4)}$ mH`,
          ],
          [
            1,
            `$e_2 = M\\dfrac{\\Delta I_1}{\\Delta t} = ${tidy(m, 4)}\\text{ mH} \\times \\dfrac{${amps}\\text{ A}}{1\\text{ ms}} = ${tidy(m * amps, 2)}$ V`,
          ],
        ],
      };
    },
    () => ({
      ask: "Define self inductance and mutual inductance with their units. Show that a coil with the current $I$ stores the energy $\\tfrac12LI^2$.",
      guide: [
        [
          1,
          "Self: the flux linkage of a coil per ampere of its own current, $L = N\\Phi/I$. It resists a change of this current",
        ],
        [
          1,
          "Mutual: the flux linkage of one coil per ampere in the other, $M = N_2\\Phi_2/I_1$. Both are in henry",
        ],
        [
          1,
          "To raise the current you work against $L\\,dI/dt$: $dU = LI\\,dI$",
        ],
        [1, "$U = \\int_0^I LI\\,dI = \\tfrac12LI^2$, stored in the field"],
      ],
    }),
  ],
  past: { test: [], final: [] },
};
export default lesson;
