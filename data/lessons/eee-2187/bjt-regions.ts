import {
  arrow,
  graph,
  ground,
  path,
  placeIn,
  text,
  type Draw,
  type Graph,
} from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { post, tidy } from "./parts-diodes";
import { bjt, collector } from "./parts-transistors";

/** The three connections. The lead to ground belongs to input and output. */
const connections: Draw = [
  bjt(113, 200, { lying: true, part: "cb" }),
  path("M26 164H57M169 164H200M113 240V262", { part: "cb" }),
  post(20, 164, { part: "cb" }),
  post(206, 164, { part: "cb" }),
  ground(113, 262, { part: "cb" }),
  text(20, 128, "E", { part: "cb" }),
  text(206, 128, "C", { part: "cb" }),
  text(136, 276, "B", { part: "cb", at: "start" }),
  text(113, 350, "common", { part: "cb" }),
  text(113, 384, "base", { part: "cb" }),

  bjt(320, 182, { part: "ce", tone: "action" }),
  path("M262 182H280M356 126V110H414M356 238V262", {
    part: "ce",
    tone: "action",
  }),
  post(256, 182, { part: "ce", tone: "action" }),
  post(420, 110, { part: "ce", tone: "action" }),
  ground(356, 262, { part: "ce", tone: "action" }),
  text(256, 146, "B", { part: "ce", tone: "action" }),
  text(420, 74, "C", { part: "ce", tone: "action" }),
  text(380, 276, "E", { part: "ce", tone: "action", at: "start" }),
  text(340, 350, "common", { part: "ce", tone: "action" }),
  text(340, 384, "emitter", { part: "ce", tone: "action" }),

  bjt(550, 182, { flip: true, part: "cc" }),
  path("M492 182H510M586 126V110H644M586 238V262", { part: "cc" }),
  post(486, 182, { part: "cc" }),
  post(650, 110, { part: "cc" }),
  ground(586, 262, { part: "cc" }),
  text(486, 146, "B", { part: "cc" }),
  text(650, 74, "E", { part: "cc" }),
  text(610, 276, "C", { part: "cc", at: "start" }),
  text(568, 350, "common", { part: "cc" }),
  text(568, 384, "collector", { part: "cc" }),
];

/** Microamperes of the base against its voltage. */
const base = (shift: number) => (volts: number) =>
  30 * Math.exp((volts - 0.7 - shift) / 0.035);
const input = (yName: string): Graph => ({
  at: [110, 60, 500, 290],
  x: [0, 1],
  y: [0, 100],
  xName: "V_{BE} (V)",
  yName,
  xMarks: [
    [0.35, "0.35"],
    [0.7, "0.7"],
  ],
});

/** One curve for each base current, with a beta of 100. */
const output: Graph = {
  at: [80, 50, 480, 290],
  x: [0, 16],
  y: [0, 8],
  xName: "V_{CE} (V)",
  yName: "I_C (mA)",
  xMarks: [4, 8],
  yMarks: [2, 4, 6],
};
const at = placeIn(output);
const milliamps = [0.15, 2, 4, 6];

/** The common base connection, with its saturation left of zero. */
const shared: Graph = {
  at: [60, 50, 500, 290],
  x: [-3, 14],
  y: [0, 8],
  xName: "V_{CB} (V)",
  yName: "I_C (mA)",
  xMarks: [5],
  yMarks: [],
};
const on = placeIn(shared);

const lesson: Lesson = {
  id: "bjt-regions",
  course: "EEE 2187",
  title: "BJT curves and regions",
  topics: ["BJT characteristics and regions of operation"],
  asked:
    "In the finals of 2015, 2023 and 2025, for 3 or 4 marks: why common emitter is used most, or the curves of common base. One class test gave 8 marks for common emitter with its circuit and curves.",
  recap: "write",
  stages: {
    connect: {
      label:
        "The three connections. In common base the signal goes in at the emitter and out at the collector, and the base is on ground. In common emitter it goes in at the base and out at the collector, and the emitter is on ground. In common collector it goes in at the base and out at the emitter, and the collector is on ground.",
      draw: connections,
    },
    compare: {
      head: ["", "CB", "CE", "CC"],
      rows: [
        ["$A_i$", "below 1", "high", "high"],
        ["$A_v$", "high", "high", "below 1"],
        ["$R_{in}$", "low", "medium", "high"],
        ["$R_{out}$", "high", "medium", "low"],
        ["Phase", "0°", "180°", "0°"],
      ],
    },
    input: {
      label:
        "Base current against base emitter voltage. Almost nothing flows up to about 0.6 volts, and then the curve rises steeply. With a higher collector voltage the curve lies a little further to the right.",
      draw: [
        graph({
          ...input("I_B (µA)"),
          curves: [
            { f: base(0), part: "curve", tone: "action" },
            { f: base(0.07), part: "more" },
          ],
        }),
        text(400, 110, "low V_{CE}", {
          part: "curve",
          tone: "action",
          at: "end",
        }),
        text(560, 230, "high", { part: "more", at: "start" }),
        text(560, 264, "V_{CE}", { part: "more", at: "start" }),
      ],
    },
    emitter: {
      label:
        "Emitter current against base emitter voltage in common base. It rises steeply near 0.7 volts, like the curve of a diode.",
      draw: [
        graph({
          ...input("I_E (mA)"),
          curves: [{ f: base(0), part: "curve", tone: "action" }],
        }),
      ],
    },
    output: {
      label:
        "Collector current against collector emitter voltage, for base currents of 0, 20, 40 and 60 microamperes. The curves rise steeply near zero volts and are then almost flat at 0, 2, 4 and 6 milliamperes.",
      draw: [
        graph({
          ...output,
          curves: milliamps.map((most, i) => ({
            f: collector(most, 0.006),
            part: i ? "curves" : "curves zero",
            tone: "action" as const,
          })),
        }),
        milliamps.map((most, i) =>
          text(590, at(16, most * 1.09)[1], `${i * 20} µA`, {
            part: i ? "curves" : "curves zero",
            tone: "action",
            small: true,
            at: "start",
          }),
        ),
        text(620, 40, "I_B", { part: "curves", tone: "action" }),
        text(...at(9, 5.2), "active", { part: "active" }),
        // From 40 to 60 microamperes.
        arrow(...at(5, 4.2), ...at(5, 5.9), { part: "step" }),
        text(200, 78, "saturation", { part: "saturation", at: "start" }),
        arrow(188, 80, at(0.6, 7)[0], 84, { part: "saturation" }),
        path(`M${at(0.45, 0).join(" ")}V${at(0, 7.1)[1]}`, {
          part: "saturation",
          dashed: true,
        }),
        text(...at(9.6, 1.25), "cutoff", { part: "zero" }),
        // The region lies below the curve of 0 microamperes.
        arrow(at(7.5, 0)[0], 298, at(6.4, 0)[0], 331, { part: "zero" }),
      ],
    },
    regions: {
      head: ["Region", "BE", "BC", "Works as"],
      rows: [
        ["Active", "forward", "reverse", "amplifier"],
        ["Saturation", "forward", "forward", "closed switch"],
        ["Cutoff", "reverse", "reverse", "open switch"],
      ],
    },
    base: {
      label:
        "The common base connection: collector current against collector base voltage, one curve for each emitter current. The curves are flat, and still at their full height at zero volts. They only fall to zero at a small negative voltage.",
      draw: [
        graph({
          ...shared,
          curves: [2, 4, 6].map((most) => ({
            f: (v: number) => most * 0.99 * (1 - Math.exp(-(v + 0.8) / 0.13)),
            from: -0.8,
            part: "curves",
            tone: "action" as const,
          })),
        }),
        [2, 4, 6].map((most) =>
          text(574, on(0, most)[1], `${most} mA`, {
            part: "curves",
            tone: "action",
            small: true,
            at: "start",
          }),
        ),
        text(600, 70, "I_E", { part: "curves", tone: "action" }),
        text(...on(7, 5), "active", { part: "active" }),
        path(`M${on(-0.8, 0).join(" ")}V${on(0, 7.2)[1]}`, {
          part: "saturation",
          dashed: true,
        }),
        text(on(-1, 0)[0] - 14, 180, "forward", {
          part: "saturation",
          small: true,
          at: "end",
        }),
      ],
    },
    write: {
      steps: [
        "The circuit: common lead on ground, a supply on each side",
        "Input curve: like a diode, 0.7 V",
        "Output curves: one for each $I_B$",
        "Three regions, with the bias of both junctions",
        "Why CE: it raises current and voltage",
      ],
    },
  },
  scenes: [
    {
      id: "connect",
      title: "Three connections",
      lines: [
        {
          say: "An amplifier has two leads at its input and two at its output. A transistor has only three. So one of them belongs to both sides.",
          cue: "connect",
        },
        {
          say: "Each connection has the name of its common lead: common base, common emitter, and common collector.",
          cue: "connect:cb,ce,cc",
        },
        {
          say: "Compare the gains. Common base does not raise the current, because alpha is below one. Common collector does not raise the voltage.",
          cue: "compare:2",
        },
        {
          say: "Only common emitter raises both. So it has the highest power gain, and that is why it is used most.",
          cue: "compare:2",
          formula: "A_p = A_v \\times A_i",
        },
        {
          say: "Its input and output resistance lie in between, so one stage can feed the next. It also turns the wave upside down.",
          cue: "compare:5",
          formula: "",
        },
      ],
      stop: {
        question:
          "A sensor has a high resistance, and its signal has to feed a load of 8 Ω without losing voltage. Which connection fits?",
        say: "A sensor has a high resistance, and its signal has to feed a load of eight ohms without losing voltage. Which connection fits?",
        choices: [
          "Common base",
          "Common emitter",
          "Common collector",
          "All three are the same here",
        ],
        answer: 2,
        because:
          "It needs a high input resistance and a low output resistance. That is common collector, also called the emitter follower.",
      },
    },
    {
      id: "input",
      title: "The input curve",
      lines: [
        {
          say: "Now the curves of common emitter. The input curve is the base current against the voltage from base to emitter.",
          cue: "input:curve",
        },
        {
          say: "It looks like the curve of a diode, because this junction is one. In silicon we take zero point seven volts as soon as it conducts.",
          cue: "input:curve",
          formula: "V_{BE} \\approx 0.7\\text{ V}",
        },
        {
          say: "A higher collector voltage moves it a little to the right. The base gets thinner, and even fewer electrons are lost in it.",
          cue: "input:more",
          formula: "",
        },
      ],
    },
    {
      id: "output",
      title: "The output curves",
      lines: [
        {
          say: "The output curves are the collector current against the voltage from collector to emitter. Every base current has its own curve.",
          cue: "output:curves",
        },
        {
          say: "In the flat part only the base current counts. Twenty microamperes more give two milliamperes more, so beta is one hundred.",
          cue: "output:curves,step",
          formula:
            "\\beta = \\dfrac{\\Delta I_C}{\\Delta I_B} = \\dfrac{2\\text{ mA}}{20\\text{ µA}} = 100",
        },
        {
          say: "This is the active region. The base emitter junction is forward biased, and the base collector junction is reverse biased. Amplifiers work here.",
          cue: "output:active,curves",
        },
        {
          say: "At the far left, below about zero point three volts, both junctions are forward biased. This is saturation, a closed switch.",
          cue: "output:saturation",
          formula: "V_{CE(sat)} \\approx 0.2\\text{ V}",
        },
        {
          say: "Below the lowest curve no base current flows, and both junctions are reverse biased. This is cutoff, an open switch. Only a tiny leakage is left.",
          cue: "output:zero",
          formula: "I_{CEO} = \\dfrac{I_{CBO}}{1 - \\alpha}",
        },
        {
          say: "So the bias of the two junctions tells you the region.",
          cue: "regions",
          formula: "",
        },
      ],
      stop: {
        question:
          "A silicon transistor has $V_{BE}$ = 0.7 V and $V_{CE}$ = 0.2 V. In which region is it?",
        say: "A silicon transistor has zero point seven volts from base to emitter, and zero point two volts from collector to emitter. In which region is it?",
        choices: ["Active", "Cutoff", "Breakdown", "Saturation"],
        answer: 3,
        because:
          "$V_{BC} = 0.7 - 0.2 = 0.5$ V. The base is higher than the collector too, so both junctions are forward biased.",
      },
    },
    {
      id: "base",
      title: "Common base",
      lines: [
        {
          say: "In common base, the input curve is the emitter current against the voltage from base to emitter. Again it is a diode curve.",
          cue: "emitter",
        },
        {
          say: "The output curves are the collector current against the voltage from collector to base, one for each emitter current.",
          cue: "base:curves",
        },
        {
          say: "They are flat, and the collector current is almost the emitter current.",
          cue: "base:curves,active",
          formula: "I_C = \\alpha I_E \\approx I_E",
        },
        {
          say: "Even at zero volts the current is still there. It only stops when the collector junction gets a forward voltage. That is saturation.",
          cue: "base:saturation,curves",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw the connection, and put the common lead on ground.",
          cue: "write:1",
          formula: "",
        },
        { say: "Draw the input curve, like a diode.", cue: "write:2" },
        {
          say: "Draw three or four output curves, and write the base current at each.",
          cue: "write:3",
        },
        {
          say: "Mark the three regions, and say how the junctions are biased in each.",
          cue: "write:4",
        },
        {
          say: "Asked why common emitter? Then compare the gains of all three.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const from = rand.of([10, 20, 30]);
    const step = rand.of([10, 20, 40]);
    const beta = rand.of([80, 120, 150, 250]);
    const low = rand.of([1.2, 1.8, 2.5]);
    const leak = rand.of([10, 20, 50]);
    const gain = rand.of([99, 149, 199]);
    const [volts, across, region, why] = rand.of([
      [
        0.7,
        6,
        "Active",
        "BE is forward biased. The collector is 5.3 V above the base, so BC is reverse biased.",
      ],
      [
        0.75,
        0.2,
        "Saturation",
        "BE is forward biased, and the base is also 0.55 V above the collector. So both are forward biased.",
      ],
      [
        0,
        12,
        "Cutoff",
        "BE gets no forward voltage, so no electrons come from the emitter, and only leakage flows.",
      ],
    ] as [number, number, string, string][]);
    return [
      number(
        `On the output curves, the base current goes from ${from} µA to ${from + step} µA at the same $V_{CE}$. The collector current goes from ${low} mA to ${tidy(low + (step * beta) / 1000, 3)} mA. How big is $\\beta$?`,
        beta,
        "",
        `$\\beta = \\dfrac{\\Delta I_C}{\\Delta I_B} = \\dfrac{${tidy((step * beta) / 1000, 3)}\\text{ mA}}{${step}\\text{ µA}} = ${beta}$.`,
      ),
      choice(
        rand,
        `A silicon npn transistor has $V_{BE}$ = ${volts} V and $V_{CE}$ = ${across} V. In which region is it?`,
        [
          region,
          ...["Active", "Saturation", "Cutoff", "Breakdown"].filter(
            (one) => one !== region,
          ),
        ],
        why,
      ),
      sort(
        rand,
        "Common base, common emitter or common collector?",
        {
          CB: ["The current gain is below 1", "The lowest input resistance"],
          CE: ["The wave comes out upside down", "The highest power gain"],
          CC: ["The voltage gain is about 1", "The lowest output resistance"],
        },
        "Common emitter raises current and voltage. The other two raise only one of them, but they are good at joining very different resistances.",
      ),
      number(
        `A transistor has $I_{CBO}$ = ${leak} nA and $\\beta$ = ${gain}. How big is the current $I_{CEO}$ with an open base, in µA?`,
        (leak * (gain + 1)) / 1000,
        "µA",
        `$\\dfrac{1}{1 - \\alpha} = \\beta + 1$. So $I_{CEO} = ${gain + 1} \\times ${leak}$ nA = ${tidy((leak * (gain + 1)) / 1000)} µA.`,
      ),
      sort(
        rand,
        "Which region is it?",
        {
          Active: ["$I_C = \\beta I_B$", "BE forward and BC reverse biased"],
          Saturation: [
            "$V_{CE}$ is about 0.2 V",
            "Both junctions forward biased",
          ],
          Cutoff: [
            "$V_{CE}$ is the whole supply",
            "Both junctions reverse biased",
          ],
        },
        "Amplifiers stay in the active region. Switches jump between the other two.",
      ),
      choice(
        rand,
        "In the active region $V_{CE}$ goes from 5 V to 10 V, and $I_B$ stays the same. What does $I_C$ do?",
        [
          "It stays almost the same",
          "It gets twice as big",
          "It falls to one half",
          "It falls to almost zero",
        ],
        "The curves are nearly flat. The base current sets $I_C$, and the collector voltage hardly matters.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Draw a transistor in the common emitter connection. Then draw its input and output curves, and explain the three regions.",
      guide: [
        [
          2,
          "The circuit: input between base and emitter, output between collector and emitter, with both supplies",
        ],
        [
          1,
          "Input curve: $I_B$ against $V_{BE}$, like a diode, with the knee near 0.7 V",
        ],
        [
          2,
          "Output curves: $I_C$ against $V_{CE}$ for three or four values of $I_B$, with all names on the axes",
        ],
        [
          3,
          "Active: BE forward, BC reverse, $I_C = \\beta I_B$. Saturation: both forward, $V_{CE} \\approx 0.2$ V. Cutoff: both reverse, $I_C \\approx 0$. One mark each",
        ],
      ],
    }),
    () => ({
      ask: "Compare the three connections of a BJT. Why do most amplifiers use common emitter?",
      guide: [
        [
          1,
          "Current gain: $\\alpha$ below 1 in CB, $\\beta$ in CE, $\\beta + 1$ in CC. Voltage gain: high, high, about 1",
        ],
        [
          1,
          "Input resistance: low, medium, high. Output resistance: high, medium, low",
        ],
        [
          1,
          "CE raises current and voltage, so its power gain is the highest, and its resistances let stages follow each other",
        ],
      ],
    }),
  ],
  past: {
    test: ["2218ccf4-bf2d-4ad0-8b9c-64803b54dbd3"],
    final: [
      "9489f0a8-cfcf-4e03-bc08-d6e68c6ec732",
      "34b75e71-0a86-4c13-a61c-481f984c7f33",
      "3f058153-b47c-428d-8b41-bdcd02c33fa3",
    ],
  },
};
export default lesson;
