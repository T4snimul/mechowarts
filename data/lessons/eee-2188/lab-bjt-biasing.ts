import { dot, graph, placeIn, text, type Graph } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { around, collector } from "../eee-2187/parts-transistors";
import { small, tidy } from "./parts-lab-eee";

const plot: Graph = {
  at: [110, 50, 470, 300],
  x: [0, 16],
  y: [0, 36],
  xMarks: [
    [7.5, "7.5 V"],
    [15, "15 V"],
  ],
  yMarks: [
    [15.9, "15.9"],
    [31.9, "31.9"],
  ],
};
const at = placeIn(plot);

const lesson: Lesson = {
  id: "lab-bjt-biasing",
  course: "EEE 2188",
  title: "Biasing a transistor: fixed bias and self bias",
  topics: ["Biasing of a BJT, fixed and self bias"],
  asked:
    "The manual asks why a transistor needs biasing, what the Q point, the load line and stability are, and how fixed and self bias compare. The reports of the 21 and 24 series are about the same questions.",
  recap: "board",
  stages: {
    fixed: {
      label:
        "Fixed bias. From the supply of 15 volts a resistor of 22 kilo ohms and a potentiometer go to the base, and 470 ohms go to the collector. The emitter is on ground.",
      draw: around({ supply: "+15 V", r1: "22 kΩ + pot", rc: "470 Ω" }),
    },
    self: {
      label:
        "Self bias. The same circuit with a resistor of 560 ohms between emitter and ground.",
      draw: around({
        supply: "+15 V",
        r1: "22 kΩ + pot",
        rc: "470 Ω",
        re: "560 Ω",
      }),
    },
    line: {
      label:
        "The load line of the fixed bias circuit, from 31.9 milliamperes to 15 volts. The first transistor has its point in the middle, at 7.5 volts and 15.9 milliamperes. With a beta of 250 the point slides up to 2.6 volts and 26.5 milliamperes.",
      draw: [
        graph({
          ...plot,
          curves: [
            { f: collector(15.9), part: "q" },
            { f: collector(26.5), part: "moved", only: true },
            {
              f: (v) => (15 - v) / 0.47,
              to: 15,
              part: "line",
              tone: "action",
            },
          ],
        }),
        text(at(0, 36)[0] + 14, 30, "I_C (mA)", { at: "start" }),
        text(596, 316, "V_{CE}", { at: "end" }),
        dot(...at(7.53, 15.9), { part: "q" }),
        text(at(7.53, 0)[0] + 16, at(0, 15.9)[1] - 22, "Q", {
          part: "q",
          at: "start",
        }),
        dot(...at(2.55, 26.5), { part: "moved", only: true, tone: "action" }),
        text(596, at(0, 26.5)[1] - 20, "β = 250", {
          part: "moved",
          only: true,
          at: "end",
        }),
        text(596, at(0, 15.9)[1] - 20, "β = 150", { part: "q", at: "end" }),
      ],
    },
    steps: {
      steps: [
        "Measure $R_C$ and $R_E$ with the ohmmeter",
        "Build it. The pot stands at its largest value",
        "Supply on. Turn the pot until $V_{CE}$ = 7.5 V",
        "Note $V_{RC}$, $V_{CE}$, and the voltage on 22 kΩ",
        "Supply off. Put in the other transistor",
        "Don’t touch the pot. Read all again",
      ],
    },
    table: {
      head: ["", "$\\beta$ = 150", "$\\beta$ = 250"],
      rows: [
        ["Fixed: $I_C$", "15.9 mA", "26.5 mA"],
        ["Fixed: $V_{CE}$", "7.5 V", "2.6 V"],
        ["Self: $I_C$", "7.3 mA", "10.2 mA"],
        ["Self: $V_{CE}$", "7.5 V", "4.5 V"],
      ],
    },
    legs: {
      label:
        "Three small transistors with the flat side towards you. BC547: collector, base, emitter. C828: emitter, collector, base. PN2222: emitter, base, collector.",
      draw: [
        small(120, 90, "BC547", ["C", "B", "E"], { part: "bc" }),
        small(340, 90, "C828", ["E", "C", "B"], { part: "c8" }),
        small(560, 90, "PN2222", ["E", "B", "C"], { part: "pn" }),
        text(340, 52, "flat side towards you", { small: true }),
      ],
    },
    board: {
      points: [
        "Q: $I_C$ and $V_{CE}$ without a signal",
        "Fixed: $I_B = (V_{CC} - 0.7)/R_B$",
        "Self: $I_B = \\dfrac{V_{CC} - 0.7}{R_B + (\\beta + 1)R_E}$",
        "Load line from $V_{CC}/R_C$ to $V_{CC}$",
        "Steadiest of all: the voltage divider",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "What we do and why",
      lines: [
        {
          say: "An amplifier needs a quiet point in the middle: about half of the supply between collector and emitter.",
          cue: "line:line,q",
        },
        {
          say: "Then the output has room to go up and down. DC currents and voltages that put it there are the bias.",
          cue: "fixed:supply,r1,rc,q",
        },
        {
          say: "But no two transistors are alike. Today you set the point with one, put in another, and see how far the point runs away.",
          cue: "line:line,q,moved",
        },
      ],
    },
    {
      id: "fixed",
      title: "Fixed bias",
      lines: [
        {
          say: "One path goes from the supply to the base. The potentiometer sets its current, and the fixed twenty two kilo ohms protect the base.",
          cue: "fixed:supply,r1,base",
          formula: "I_B = \\dfrac{V_{CC} - 0.7}{R_B}",
        },
        {
          say: "Turn it until you read half the supply between collector and emitter.",
          cue: "steps:3",
        },
        {
          say: "You need no ammeter. The voltage on the collector resistor gives the current, once you have measured its resistance.",
          cue: "fixed:rc,ic",
          formula:
            "I_C = \\dfrac{V_{RC}}{R_C} = \\dfrac{7.5}{470} = 16\\text{ mA}",
        },
        {
          say: "In the same way, the voltage on the twenty two kilo ohms gives the base current. Now you have beta.",
          cue: "fixed:r1,ib",
          formula: "\\beta = \\dfrac{I_C}{I_B}",
        },
      ],
      stop: {
        question:
          "You read 2.2 V on the 22 kΩ, and 9.4 V on the 470 Ω. What is the $\\beta$ of this transistor?",
        say: "You read two point two volts on the twenty two kilo ohms, and nine point four volts on the four hundred seventy ohms. What is the beta of this transistor?",
        choices: ["4.3", "20", "100", "200"],
        answer: 3,
        because:
          "$I_B = 2.2/22\\text{ kΩ} = 0.1$ mA and $I_C = 9.4/470 = 20$ mA. So $\\beta = 20/0.1 = 200$.",
      },
    },
    {
      id: "swap",
      title: "Another transistor",
      lines: [
        {
          say: "Switch off, put in the other transistor, and leave the potentiometer alone. The base current is the same as before.",
          cue: "steps:6",
          formula: "",
        },
        {
          say: "But the collector current is beta times as big. It jumps by two thirds, and the point slides towards saturation.",
          cue: "line:line,moved",
          formula: "I_C = \\beta I_B",
        },
        {
          say: "Heat does the same. A warm transistor has a higher beta, so watch the reading creep while it runs.",
          cue: "table:2",
          formula: "",
        },
      ],
    },
    {
      id: "self",
      title: "Self bias",
      lines: [
        {
          say: "Now put a resistor below the emitter, and set half the supply again with the first transistor.",
          cue: "self:re",
        },
        {
          say: "When the current grows, the emitter goes up. Less voltage is left for the base resistor, so the base current falls.",
          cue: "self:re,ie,r1",
          formula: "I_B = \\dfrac{V_{CC} - 0.7}{R_B + (\\beta + 1)R_E}",
        },
        {
          say: "The circuit works against its own change. With the second transistor the current grows by forty percent, and not by sixty seven.",
          cue: "table:4",
        },
      ],
      stop: {
        question: "What would make the self bias circuit steadier still?",
        choices: [
          "A smaller $R_E$ and a bigger $R_B$",
          "A bigger $R_E$ and a smaller $R_B$",
          "A transistor with a smaller $\\beta$",
          "A higher supply voltage alone",
        ],
        answer: 1,
        because:
          "$\\beta$ stands next to $R_E$. When $(\\beta + 1)R_E$ is much bigger than $R_B$, then $I_C$ hardly depends on $\\beta$. The voltage divider makes this possible.",
      },
    },
    {
      id: "wrong",
      title: "What goes wrong",
      lines: [
        {
          say: "The legs are in a different order in each type. Look at the data sheet, or test it with the diode range.",
          cue: "legs:bc,c8,pn",
          formula: "",
        },
        {
          say: "Nearly zero volts between collector and emitter means saturated. The full supply means cut off. Then look at the base.",
          cue: "line:line,q",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Say what the Q point is, and why it belongs in the middle of the load line.",
          cue: "board:1",
        },
        {
          say: "Derive the base current of both circuits, and draw the load line with its two ends.",
          cue: "board:4",
        },
        {
          say: "Compare them. Fixed bias is simple but unsteady, self bias is better, and the voltage divider is the usual choice.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const drop = rand.of([4.7, 6.1, 7.5, 8.2]);
    const kilo = rand.of([180, 220, 270]);
    const beta = rand.of([100, 120, 150]);
    const base = 14.3 / kilo;
    const re = rand.of([0.47, 0.56, 0.68]);
    const own = 14.3 / (kilo + (beta + 1) * re);
    const [before, after] = rand.of([
      [12, 18],
      [10, 16],
      [15, 21],
    ]);
    const across = rand.of([0.9, 1.1, 1.5]);
    return [
      number(
        `You read ${drop} V on a collector resistor of 470 Ω. What is the collector current?`,
        (drop / 470) * 1000,
        "mA",
        `$${drop}/470 = ${tidy((drop / 470) * 1000)}$ mA.`,
      ),
      number(
        `Fixed bias: 15 V, a base resistor of ${kilo} kΩ, 470 Ω at the collector, $\\beta$ = ${beta}, and 0.7 V between base and emitter. What is $V_{CE}$?`,
        15 - base * beta * 0.47,
        "V",
        `$I_B = 14.3/${kilo}\\text{ kΩ} = ${tidy(base * 1000, 1)}$ µA, $I_C = ${tidy(base * beta)}$ mA, and $15 - 0.47 \\times ${tidy(base * beta)} = ${tidy(15 - base * beta * 0.47)}$ V.`,
      ),
      number(
        `Self bias: 15 V, ${kilo} kΩ at the base, ${re * 1000} Ω at the emitter, $\\beta$ = ${beta}, and 0.7 V between base and emitter. What is the base current?`,
        own * 1000,
        "µA",
        `$14.3/(${kilo} + ${beta + 1} \\times ${re}) = ${tidy(own * 1000, 1)}$ µA, with kilo ohms below.`,
      ),
      number(
        `You read ${across} V on the 22 kΩ in front of the base. What is the base current?`,
        (across / 22) * 1000,
        "µA",
        `$${across}\\text{ V}/22\\text{ kΩ} = ${tidy((across / 22) * 1000, 1)}$ µA.`,
      ),
      number(
        `With a new transistor the collector current goes from ${before} mA to ${after} mA. By how many percent did it grow?`,
        (100 * (after - before)) / before,
        "%",
        `$(${after} - ${before})/${before} = ${tidy((100 * (after - before)) / before, 1)}$%.`,
      ),
      sort(
        rand,
        "You read this between collector and emitter, on a supply of 15 V. What is the transistor doing?",
        {
          Saturated: ["0.1 V", "0.2 V"],
          Active: ["7.4 V", "5 V"],
          "Cut off": ["15 V"],
        },
        "Saturated it is a closed switch, cut off an open one. An amplifier works in between.",
      ),
      order(
        rand,
        "Compare two transistors. In which order?",
        [
          "Measure the resistors",
          "Set $V_{CE}$ to half the supply",
          "Note the currents",
          "Switch the supply off",
          "Put in the other transistor",
          "Read again, without turning the pot",
        ],
        "If you turn the pot for the second transistor, you hide the change you want to see.",
      ),
      choice(
        rand,
        "$V_{CE}$ is 0.1 V, and the pot stands at zero. What do you do?",
        [
          "Turn the pot up, so that less base current flows",
          "Turn the supply up, so that the transistor opens",
          "Take a smaller resistor at the base",
          "Change collector and emitter",
        ],
        "The transistor is saturated: it gets far more base current than it needs. A bigger base resistor brings it back.",
      ),
    ];
  },
  viva: [
    {
      ask: "Why does a transistor need biasing?",
      say: "So that it stays in the active region during the whole signal. Without bias it would only conduct for the part of the wave above 0.7 volts.",
    },
    {
      ask: "What is the Q point?",
      say: "The collector current and the collector emitter voltage without a signal. Q stands for quiescent, which means quiet.",
    },
    {
      ask: "What is the DC load line?",
      say: "All pairs of $I_C$ and $V_{CE}$ that supply and resistors allow. It goes from $V_{CC}/R_C$ on one axis to $V_{CC}$ on the other.",
    },
    {
      ask: "Why should Q lie in the middle?",
      say: "Then the output can swing equally far to both sides. Near one end, the wave is cut on one side first.",
    },
    {
      ask: "What is stability here?",
      say: "That Q stays where it is, although beta or the temperature changes. A stability factor says how much $I_C$ changes for a change in the leakage current.",
    },
    {
      ask: "Compare fixed bias and self bias.",
      say: "Fixed bias has fewer parts, but its current follows beta. Self bias has a resistor at the emitter, which works against every change.",
    },
    {
      ask: "How does the emitter resistor make Q steady?",
      say: "More collector current lifts the emitter. That leaves less voltage for the base resistor, the base current falls, and so does the collector current.",
    },
    {
      ask: "Why is the voltage divider the most common bias?",
      say: "It holds the base at a nearly fixed voltage. Then the emitter current depends on $R_E$ and hardly on beta.",
    },
    {
      ask: "Why is a fixed 22 kΩ in series with the potentiometer?",
      say: "With the pot at zero the base would hang straight on the supply. The resistor keeps the base current below one milliampere.",
    },
    {
      ask: "What happens to a transistor when it gets warm?",
      say: "Beta and the leakage current grow, and the base emitter voltage falls by about 2 millivolts for each degree. All three raise the collector current.",
    },
    {
      ask: "How do you find the legs of an unknown transistor?",
      say: "With the diode range. The base conducts to both other legs. The leg with the slightly higher voltage is the emitter.",
    },
  ],
};
export default lesson;
