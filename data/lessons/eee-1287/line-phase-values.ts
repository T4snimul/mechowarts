import { arrow, dot, line, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  arc,
  asAngle,
  load,
  phasor,
  threePhase,
  tidy,
  tip,
  turned,
} from "./parts-eee1287-c";

const root = Math.sqrt(3);

/** Van, minus Vbn at its tip, and Vab from start to end, to scale. */
const starSum: Draw = [
  phasor(190, 225, 150, 0, "V_{an}", { part: "an", aside: -14, away: -20 }),
  phasor(190, 225, 150, -120, "V_{bn}", { part: "bn" }),
  arrow(340, 225, ...tip(340, 225, 150, 60), { part: "minus", dashed: true }),
  text(400, 165, "−V_{bn}", { part: "minus", at: "start" }),
  phasor(190, 225, 150 * root, 30, "V_{ab}", { part: "ab", tone: "action" }),
  arc(190, 225, 74, 0, 30, { part: "ab", tone: "action" }),
  text(500, 225, "30° ahead", { part: "ab", small: true, tone: "action" }),
  dot(190, 225),
];

/** IAB, minus ICA at its tip, and Ia from start to end, to scale. */
const deltaSum: Draw = [
  phasor(190, 185, 150, 0, "I_{AB}", { part: "ab", aside: 14, away: -20 }),
  phasor(190, 185, 150, 120, "I_{CA}", { part: "ca" }),
  arrow(340, 185, ...tip(340, 185, 150, -60), { part: "minus", dashed: true }),
  text(400, 240, "−I_{CA}", { part: "minus", at: "start" }),
  phasor(190, 185, 150 * root, -30, "I_a", { part: "a", tone: "action" }),
  arc(190, 185, 74, 0, -30, { part: "a", tone: "action" }),
  text(505, 185, "30° behind", { part: "a", small: true, tone: "action" }),
  dot(190, 185),
];

/** Three equal impedances in a delta, with the currents outside and inside. */
const deltaLoad: Draw = [
  line(60, 70, 420, 70, { part: "a" }),
  line(60, 300, 300, 300, { part: "b" }),
  path("M60 385H540V300", { part: "c" }),
  (["a", "b", "c"] as const).map((name, i) => {
    const y = [70, 300, 385][i];
    return [
      arrow(150, y, 200, y, { part: name, tone: "action" }),
      text(175, y - 32, `I_${name}`, { part: name, tone: "action" }),
      text(38, y, name, { part: name }),
    ];
  }),
  load([420, 70], [300, 300], { part: "ab" }),
  load([300, 300], [540, 300], { part: "bc" }),
  load([540, 300], [420, 70], { part: "ca" }),
  arrow(338, 160, 312, 210, { part: "ab" }),
  text(306, 164, "I_{AB}", { part: "ab", at: "end" }),
  arrow(392, 270, 448, 270, { part: "bc" }),
  text(420, 242, "I_{BC}", { part: "bc" }),
  arrow(528, 210, 502, 160, { part: "ca" }),
  text(536, 164, "I_{CA}", { part: "ca", at: "start" }),
  dot(420, 70, { part: "a ab ca node" }),
  dot(300, 300, { part: "b ab bc" }),
  dot(540, 300, { part: "c bc ca" }),
  text(446, 48, "A", { part: "node a" }),
  text(276, 326, "B", { part: "b" }),
  text(566, 300, "C", { part: "c" }),
];

const lesson: Lesson = {
  id: "line-phase-values",
  course: "EEE 1287",
  title: "Line and phase values, and their phasors",
  topics: ["Line and phase quantities", "Phasor diagram"],
  chapter: "Three Phase AC Circuits",
  asked:
    "Three finals asked for a proof of these relations, for 4 marks, and one gave a circuit and asked for the line voltages. Every calculation with three phases uses them. Class tests gave 8 and 10 marks.",
  recap: "write",
  stages: {
    names: {
      label:
        "A star source and a star load, joined by the lines a, b and c. The phase voltage Van lies across one winding. The line voltage Vab lies between the lines a and b. The line current Ia flows in line a.",
      draw: [
        threePhase({
          currents: ["I_a", "", ""],
          volts: ["V_{an}", "", ""],
          loads: ["Z", "", ""],
        }),
        arrow(410, 165, 410, 76, { part: "between", tone: "action" }),
        arrow(410, 165, 410, 254, { part: "between", tone: "action" }),
        text(426, 165, "V_{ab}", {
          part: "between",
          tone: "action",
          at: "start",
        }),
      ],
    },
    starSum: {
      label:
        "Van points right. Minus Vbn starts at its tip and points up at 60 degrees. The arrow from the start to the end is Vab: 1.73 times as long, and 30 degrees ahead of Van.",
      draw: starSum,
    },
    six: {
      label:
        "Six phasors from one point. The phase voltages Van, Vbn and Vcn at 0, minus 120 and 120 degrees. The line voltages Vab, Vbc and Vca are longer, at 30, minus 90 and 150 degrees.",
      draw: [
        [0, -120, 120].map((angle, i) => {
          const [name, next] = [
            ["a", "b"],
            ["b", "c"],
            ["c", "a"],
          ][i];
          return [
            phasor(320, 200, 86, angle, `V_{${name}n}`, {
              part: "phase",
              away: 16,
            }),
            phasor(320, 200, 86 * root, angle + 30, `V_{${name}${next}}`, {
              part: "line",
              tone: "action",
            }),
          ];
        }),
        dot(320, 200),
      ],
    },
    deltaLoad: {
      label:
        "A delta load. The line currents Ia, Ib and Ic flow to the corners A, B and C. Inside, IAB flows from A to B, IBC from B to C, and ICA from C to A.",
      draw: deltaLoad,
    },
    deltaSum: {
      label:
        "IAB points right. Minus ICA starts at its tip and points down at 60 degrees. The arrow from the start to the end is Ia: 1.73 times as long, and 30 degrees behind IAB.",
      draw: deltaSum,
    },
    compare: {
      head: ["", "Star", "Delta"],
      rows: [
        ["Voltage", "$V_L = \\sqrt3\\,V_p$", "$V_L = V_p$"],
        ["Angle", "$V_{ab}$ leads $V_{an}$ by $30^\\circ$", "the same"],
        ["Current", "$I_L = I_p$", "$I_L = \\sqrt3\\,I_p$"],
        ["Angle", "the same", "$I_a$ lags $I_{AB}$ by $30^\\circ$"],
      ],
    },
    full: {
      label:
        "The phasor diagram of one phase of a delta load. VAB points right. IAB is theta behind it. Ia is 30 degrees behind IAB, and 1.73 times as long.",
      draw: [
        phasor(170, 70, 250, 0, "V_{AB}", { part: "volt" }),
        phasor(170, 70, 170, -40, "I_{AB}", { part: "phase" }),
        phasor(170, 70, 170 * root, -70, "I_a", {
          part: "line",
          tone: "action",
        }),
        arc(170, 70, 80, 0, -40, { part: "phase" }),
        text(280, 104, "θ", { part: "phase" }),
        arc(170, 70, 112, -40, -70, { part: "line", tone: "action" }),
        text(250, 194, "30°", { part: "line", tone: "action", small: true }),
        dot(170, 70),
      ],
    },
    write: {
      steps: [
        "Draw the star and mark $V_{an}$, $V_{bn}$ and $V_{ab}$",
        "$V_{ab} = V_{an} - V_{bn} = \\sqrt3\\,V_p\\angle30^\\circ$",
        "Draw the delta and mark $I_a$, $I_{AB}$ and $I_{CA}$",
        "$I_a = I_{AB} - I_{CA} = \\sqrt3\\,I_p\\angle{-30^\\circ}$",
        "For $acb$, both $30^\\circ$ change their sign",
      ],
    },
  },
  scenes: [
    {
      id: "names",
      title: "Phase or line",
      lines: [
        {
          say: "The voltage across one winding, from a line to the neutral, is a phase voltage.",
          cue: "names:source,a",
        },
        {
          say: "The voltage between two lines is a line voltage. It is the one written on a motor.",
          cue: "names:between,lines",
        },
        {
          say: "The current in a line is the line current. The current through one part of the load is the phase current.",
          cue: "names:lines,load",
        },
        {
          say: "In a star, the line feeds only one winding. So both currents are the same.",
          cue: "names:a",
          formula: "I_L = I_p",
        },
      ],
    },
    {
      id: "star",
      title: "Star: the voltage grows",
      lines: [
        {
          say: "Walk from line b to the neutral, and on to line a. That gives the voltage between them: a difference.",
          cue: "names:between,source",
          formula: "V_{ab} = V_{an} - V_{bn}",
        },
        {
          say: "Now draw it. Start with V a n. To take V b n away, turn it around and add it at the tip.",
          text: "Now draw it. Start with $V_{an}$. To take $V_{bn}$ away, turn it around and add it at the tip.",
          cue: "starSum:an,bn,minus",
        },
        {
          say: "From start to end is the line voltage. It is longer by root three, and thirty degrees ahead.",
          cue: "starSum:an,ab",
          formula:
            "V_p(1 - 1\\angle{-120^\\circ}) = \\sqrt3\\,V_p\\angle30^\\circ",
        },
        {
          say: "It is the same for all three. Each line voltage is thirty degrees ahead of its phase voltage.",
          cue: "six:phase,line",
          formula: "V_L = \\sqrt3\\,V_p",
        },
        {
          say: "So a phase voltage of two hundred and thirty gives a line voltage of about four hundred.",
          cue: "six:phase,line",
          formula: "\\sqrt3 \\times 230 \\approx 398\\text{ V}",
        },
      ],
      stop: {
        question:
          "In a star with sequence $abc$, $V_{an} = 100\\angle20^\\circ$ V. What is $V_{ab}$?",
        say: "In a star with sequence a b c, V a n is one hundred volts at twenty degrees. What is V a b?",
        choices: [
          "$173.2\\angle{-10^\\circ}$ V",
          "$57.7\\angle50^\\circ$ V",
          "$173.2\\angle50^\\circ$ V",
          "$173.2\\angle20^\\circ$ V",
        ],
        answer: 2,
        because:
          "Times $\\sqrt3$, and $30^\\circ$ ahead: $20^\\circ + 30^\\circ = 50^\\circ$.",
      },
    },
    {
      id: "delta",
      title: "Delta: the current grows",
      lines: [
        {
          say: "In a delta, each part lies between two lines. So its voltage is the line voltage itself.",
          cue: "deltaLoad:ab,a,b",
          formula: "V_p = V_L",
        },
        {
          say: "But at corner A the line current splits. Kirchhoff's current law gives it as a difference.",
          cue: "deltaLoad:node,a,ab,ca",
          formula: "I_a = I_{AB} - I_{CA}",
        },
        {
          say: "The same drawing again: turn I C A around, and add it at the tip of I A B.",
          text: "The same drawing again: turn $I_{CA}$ around, and add it at the tip of $I_{AB}$.",
          cue: "deltaSum:ab,ca,minus",
        },
        {
          say: "The line current is longer by root three. This time it lies thirty degrees behind.",
          cue: "deltaSum:ab,a",
          formula:
            "I_p(1 - 1\\angle120^\\circ) = \\sqrt3\\,I_p\\angle{-30^\\circ}",
        },
      ],
      stop: {
        question:
          "A balanced delta load draws a line current of 26 A. How big is the current in each side?",
        say: "A balanced delta load draws a line current of twenty six amperes. How big is the current in each side?",
        choices: ["45 A", "26 A", "8.7 A", "15 A"],
        answer: 3,
        because:
          "$I_p = \\dfrac{26}{\\sqrt3} = 15$ A. The line carries more than each side, because two sides meet at a corner.",
      },
    },
    {
      id: "diagram",
      title: "The phasor diagram",
      lines: [
        {
          say: "Side by side. In a star the voltage gets root three, in a delta the current does.",
          cue: "compare",
          formula: "",
        },
        {
          say: "The power has the same formula in both. Theta is the angle of the impedance, so between a phase voltage and its phase current.",
          cue: "compare",
          formula: "P = 3V_pI_p\\cos\\theta = \\sqrt3\\,V_LI_L\\cos\\theta",
        },
        {
          say: "To draw a delta load, start with the voltage across one side.",
          cue: "full:volt",
          formula: "",
        },
        {
          say: "Its current is behind by theta, the angle of the impedance.",
          cue: "full:volt,phase",
          formula: "I_{AB} = \\dfrac{V_{AB}}{Z\\angle\\theta}",
        },
        {
          say: "The line current is thirty degrees further behind, and longer. Then turn everything by one hundred and twenty degrees for the other two phases.",
          cue: "full:phase,line",
          formula: "I_a = \\sqrt3\\,I_{AB}\\angle{-30^\\circ}",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        { say: "For a star, draw the circuit first.", cue: "write:1" },
        {
          say: "Write the difference of the phase voltages, and add them as phasors.",
          cue: "write:2",
        },
        {
          say: "For a delta, mark the currents at one corner.",
          cue: "write:3",
        },
        {
          say: "Write their difference. The voltage leads by thirty degrees, the current lags.",
          cue: "write:4",
        },
        {
          say: "Say which sequence you take. With a c b, both angles turn around.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const volts = rand.of([380, 400, 415, 440]);
    const other = rand.of([15, 50, 70, -35]);
    const amps = rand.of([12, 18, 24, 30]);
    const ref = rand.of([0, 20, 30, 60]);
    const theta = rand.of([25, 35, 45, 53]);
    const iL = rand.of([8, 12, 20]);
    const pf = rand.of([0.8, 0.85, 0.9]);
    return [
      number(
        `A balanced star source has a line voltage of ${volts} V. How big is its phase voltage, in V?`,
        volts / root,
        "V",
        `$V_p = \\dfrac{V_L}{\\sqrt3} = \\dfrac{${volts}}{1.732} = ${tidy(volts / root, 1)}$ V.`,
      ),
      number(
        `A star source with sequence $abc$ has $V_{ab}$ at ${other}°. What is the angle of $V_{an}$, in degrees?`,
        other - 30,
        "°",
        `Now go back: the phase voltage is $30^\\circ$ behind the line voltage, so $${other}^\\circ - 30^\\circ = ${other - 30}^\\circ$.`,
      ),
      number(
        `Each side of a balanced delta load carries ${amps} A. How big is the line current, in A?`,
        amps * root,
        "A",
        `$I_L = \\sqrt3\\,I_p = 1.732 \\times ${amps} = ${tidy(amps * root, 1)}$ A.`,
      ),
      number(
        `A balanced delta load has an impedance angle of ${theta}°, and $V_{AB}$ is at ${ref}°. The sequence is $abc$. What is the angle of the line current $I_a$, in degrees?`,
        ref - theta - 30,
        "°",
        `$I_{AB}$ is at $${ref}^\\circ - ${theta}^\\circ = ${ref - theta}^\\circ$, and $I_a$ is $30^\\circ$ further behind: $${ref - theta - 30}^\\circ$.`,
      ),
      number(
        `A balanced load takes ${iL} A from lines with 400 V between them, at a power factor of ${pf}. How big is the total power, in kW?`,
        (root * 400 * iL * pf) / 1000,
        "kW",
        `$P = \\sqrt3\\,V_LI_L\\cos\\theta = 1.732 \\times 400 \\times ${iL} \\times ${pf} = ${tidy((root * 400 * iL * pf) / 1000)}$ kW, for a star and for a delta.`,
      ),
      sort(
        rand,
        "True for a star or for a delta?",
        {
          Star: [
            "The line and the phase current are the same",
            "The line voltage is $\\sqrt3$ times the phase voltage",
          ],
          Delta: [
            "The line and the phase voltage are the same",
            "The line current is $\\sqrt3$ times the phase current",
            "The line current is a difference of two phase currents",
          ],
        },
        "In a star, two windings lie between two lines. In a delta, two sides meet at each line.",
      ),
      choice(
        rand,
        "The sequence of a star source is changed from $abc$ to $acb$. Where is $V_{ab}$ now?",
        [
          "$30^\\circ$ behind $V_{an}$",
          "$30^\\circ$ ahead of $V_{an}$",
          "In phase with $V_{an}$",
          "$120^\\circ$ behind $V_{an}$",
        ],
        "$V_{bn}$ is now at $+120^\\circ$, so $1 - 1\\angle120^\\circ = \\sqrt3\\angle{-30^\\circ}$. The size stays.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "What are phase voltage and line voltage? For a balanced star source with positive sequence, derive how they are related in size and in angle.",
      guide: [
        [
          1,
          "Phase voltage: from a line to the neutral. Line voltage: between two lines. With a sketch",
        ],
        [
          1,
          "$V_{an} = V_p\\angle0^\\circ$, $V_{bn} = V_p\\angle{-120^\\circ}$ and $V_{cn} = V_p\\angle120^\\circ$",
        ],
        [
          1,
          "$V_{ab} = V_{an} - V_{bn} = V_p(1 + 0.5 + j0.866) = V_p(1.5 + j0.866)$",
        ],
        [
          1,
          "$V_{ab} = \\sqrt3\\,V_p\\angle30^\\circ$: $\\sqrt3$ times as big and $30^\\circ$ ahead. The same for $V_{bc}$ and $V_{ca}$",
        ],
      ],
      figure: {
        label: "The line voltage Vab as Van minus Vbn, to scale.",
        draw: starSum,
      },
    }),
    (rand) => {
      const v = rand.of([400, 420, 360]);
      const angle = rand.of([10, 20, 40]);
      const [z, theta] = rand.of([
        [20, 30],
        [24, 40],
        [30, 25],
      ] as const);
      const i = v / z;
      return {
        ask: `A balanced delta load has $Z = ${z}\\angle${theta}^\\circ$ Ω on each side and gets $V_{AB} = ${v}\\angle${angle}^\\circ$ V, with positive sequence. Derive how the line current is related to the phase current. Then find $I_{AB}$ and $I_a$, and draw their phasors with $V_{AB}$.`,
        guide: [
          [
            1,
            "Corner A: $I_a = I_{AB} - I_{CA}$, with $I_{CA} = I_{AB}\\angle120^\\circ$",
          ],
          [
            1,
            "$I_a = I_{AB}(1 + 0.5 - j0.866) = \\sqrt3\\,I_{AB}\\angle{-30^\\circ}$",
          ],
          [
            1,
            `$I_{AB} = \\dfrac{${v}\\angle${angle}^\\circ}{${z}\\angle${theta}^\\circ} = ${asAngle(i, angle - theta)}$ A`,
          ],
          [1, `$I_a = ${asAngle(i * root, angle - theta - 30, 1)}$ A`],
          [
            1,
            `The drawing: $I_{AB}$ is $${theta}^\\circ$ behind $V_{AB}$, and $I_a$ another $30^\\circ$`,
          ],
        ],
        figure: {
          label:
            "VAB, the phase current IAB and the line current Ia, to scale.",
          draw: [
            phasor(180, 200, 230, angle, "V_{AB}"),
            phasor(180, 200, 105, turned(angle - theta), "I_{AB}"),
            phasor(180, 200, 105 * root, turned(angle - theta - 30), "I_a", {
              tone: "action",
            }),
            dot(180, 200),
          ],
        },
      };
    },
  ],
  past: {
    test: [
      "eaa2a6be-4e11-41d4-8d88-44e5758076c1",
      "a91b3917-f348-4c3b-a3fc-05bff278fea4",
    ],
    final: [
      "a9b87dbc-5dc2-4857-ad53-50028c476217",
      "48b61988-7286-42ca-8201-d4040dee2e0a",
      "feb5cd05-23c2-41bd-b560-ad664549d6d5",
      "eaa2a6be-4e11-41d4-8d88-44e5758076c1",
    ],
  },
};
export default lesson;
