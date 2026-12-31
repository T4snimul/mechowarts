import {
  arrow,
  dot,
  graph,
  line,
  path,
  placeIn,
  text,
  type Draw,
  type Graph,
} from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { battery } from "../eee-2187/parts-diodes";
import {
  bjt,
  collector,
  jfet,
  jfetCut,
  mosfet,
} from "../eee-2187/parts-transistors";
import { tidy } from "./parts-phy1127-c";

/** An npn transistor on two batteries, and what becomes of 100 electrons. */
const layers: Draw = [
  path("M60 70H210V200H60z", { part: "emitter" }),
  path("M210 70H270V200H210z", { part: "base" }),
  path("M270 70H610V200H270z", { part: "collector" }),
  text(135, 44, "emitter, n", { part: "emitter" }),
  text(440, 44, "collector, n", { part: "collector" }),
  text(240, 14, "base, p", { part: "base" }),
  line(240, 32, 240, 64, { part: "base", tone: "soft" }),
  arrow(80, 150, 200, 150, { part: "in", tone: "action" }),
  text(135, 118, "100", { part: "in", tone: "action" }),
  arrow(280, 150, 590, 150, { part: "out", tone: "action" }),
  text(440, 118, "99", { part: "out", tone: "action" }),
  arrow(226, 150, 226, 194, { part: "lost", tone: "action" }),
  text(250, 172, "1", { part: "lost", tone: "action" }),
  path("M60 135H26V330M240 200V330", { part: "vbe" }),
  path("M610 135H646V330", { part: "vcb" }),
  battery(26, 330, 214, "V_{BE}", { back: true, other: true, part: "vbe" }),
  battery(240, 330, 406, "V_{CB}", { back: true, other: true, part: "vcb" }),
  dot(240, 330),
];

const symbol = (x: number, name: string, body: Draw, ends: string[]): Draw => [
  body,
  text(x - 92, 190, ends[0], { part: name }),
  text(x + 36, 92, ends[1], { part: name }),
  text(x + 36, 290, ends[2], { part: name }),
  text(x + 6, 350, name, { part: name }),
];

const output: Graph = {
  at: [80, 40, 470, 300],
  x: [0, 10],
  y: [0, 5],
  xName: "V_{CE} (V)",
  yName: "I_C (mA)",
  xMarks: [2, 4, 6],
  yMarks: [1, 2, 3, 4],
};
const at = placeIn(output);
const transfer: Graph = {
  at: [100, 50, 420, 290],
  x: [-5, 0],
  y: [0, 9],
  xMarks: [
    [-4, "−4"],
    [-2, "−2"],
  ],
};
const on = placeIn(transfer);
const shockley = (volts: number) => 8 * (1 + volts / 4) ** 2;

const lesson: Lesson = {
  id: "transistors-fet",
  course: "Phy 1127",
  title: "Transistors: BJT and FET",
  topics: ["Transistors", "FET"],
  asked:
    "The bank has no question of this course. From the syllabus, expect how an npn transistor works, the relation of alpha and beta, and BJT against FET, for 3 to 6 marks.",
  recap: "write",
  stages: {
    layers: {
      label:
        "An npn transistor with two batteries. Of 100 electrons that leave the emitter, 99 cross the thin base into the collector, and one leaves through the base wire.",
      draw: layers,
    },
    symbols: {
      label:
        "Two symbols with base, collector and emitter. In the npn transistor the arrow at the emitter points out, in the pnp transistor it points in.",
      draw: [
        symbol(200, "npn", bjt(200, 190, { part: "npn" }), ["B", "C", "E"]),
        symbol(480, "pnp", bjt(480, 190, { part: "pnp", pnp: true }), [
          "B",
          "C",
          "E",
        ]),
      ],
    },
    curves: {
      label:
        "Collector current against collector emitter voltage, for four base currents of 10, 20, 30 and 40 microamperes. Each curve rises steeply and then stays almost flat at 1, 2, 3 and 4 milliamperes.",
      draw: [
        graph({
          ...output,
          curves: [1, 2, 3, 4].map((most) => ({
            f: collector(most, 0.012),
            part: "active flat",
            tone: "action" as const,
          })),
        }),
        [1, 2, 3, 4].map((most) =>
          text(562, at(10, most * 1.1)[1], `${most * 10} µA`, {
            part: "active flat",
            tone: "action",
            small: true,
            at: "start",
          }),
        ),
        text(604, 34, "I_B", { part: "active flat", tone: "action" }),
        path(`M${at(0.45, 0).join(" ")}V${at(0, 4.6)[1]}`, {
          part: "saturation",
          dashed: true,
        }),
        path(`M${at(0, 0).join(" ")}H${at(9.6, 0)[0]}`, {
          part: "cutoff",
          tone: "action",
        }),
      ],
    },
    regions: {
      head: ["Region", "B-E", "B-C", "Used as"],
      rows: [
        ["Cut-off", "reverse", "reverse", "open switch"],
        ["Active", "forward", "reverse", "amplifier"],
        ["Saturation", "forward", "forward", "closed switch"],
      ],
    },
    open: {
      label:
        "A cut through an n-channel JFET with drain above and source below. Two p layers at the sides are the gate. With no gate voltage their depletion regions are thin and the channel is wide.",
      draw: jfetCut(0.3, 0.25),
    },
    narrow: {
      label:
        "The same with a negative gate voltage. The depletion regions have grown, and only a narrow channel is left.",
      draw: jfetCut(0.82, 0.72),
    },
    transfer: {
      label:
        "Drain current against gate source voltage for a JFET with 8 milliamperes and a pinch-off voltage of minus 4 volts. The current is 8 milliamperes at zero, 2 at minus 2 volts, and nothing at minus 4 volts.",
      draw: [
        graph({
          ...transfer,
          curves: [
            { f: shockley, from: -4, to: 0, part: "curve", tone: "action" },
          ],
        }),
        text(100, 304, "V_{GS} (V)", { at: "start" }),
        text(540, 40, "I_D (mA)", { at: "start" }),
        dot(...on(0, 8), { part: "full", tone: "action" }),
        text(540, on(0, 8)[1], "I_{DSS} = 8", { part: "full", at: "start" }),
        dot(...on(-2, 2), { part: "half", tone: "action" }),
        text(on(-2, 2)[0] - 20, on(-2, 2)[1] - 18, "2", {
          part: "half",
          at: "end",
        }),
        dot(...on(-4, 0), { part: "pinch", tone: "action" }),
        text(184, 394, "V_P", { part: "pinch", tone: "action" }),
      ],
    },
    fets: {
      label:
        "Two symbols with gate, drain and source. In the n-channel JFET the arrow of the gate touches the channel. In the MOSFET a gap between gate and channel shows the insulation.",
      draw: [
        symbol(200, "JFET", jfet(200, 190, { part: "JFET" }), ["G", "D", "S"]),
        mosfet(480, 190, { part: "MOSFET" }),
        text(394, 214, "G", { part: "MOSFET", at: "end" }),
        text(518, 90, "D", { part: "MOSFET" }),
        text(518, 292, "S", { part: "MOSFET" }),
        text(486, 350, "MOSFET", { part: "MOSFET" }),
      ],
    },
    compare: {
      head: ["", "BJT", "FET"],
      rows: [
        ["Steered by", "$I_B$", "$V_{GS}$"],
        ["Carriers", "both kinds", "one kind"],
        ["Input", "low, kΩ", "high, MΩ"],
        ["Gain", "higher", "lower"],
        ["Good for", "amplifiers", "switches"],
      ],
    },
    write: {
      steps: [
        "Three layers, a thin, lightly doped base",
        "$I_E = I_B + I_C$",
        "$\\beta = \\dfrac{I_C}{I_B}$, $\\alpha = \\dfrac{I_C}{I_E} = \\dfrac{\\beta}{1+\\beta}$",
        "Cut-off, active, saturation",
        "FET: $I_D = I_{DSS}\\left(1 - \\dfrac{V_{GS}}{V_P}\\right)^2$",
        "Current control against voltage control",
      ],
    },
  },
  scenes: [
    {
      id: "layers",
      title: "A small current steers a big one",
      lines: [
        {
          say: "Three layers in one crystal: emitter, base and collector. In an npn transistor they are n, p, n. The base is very thin, and lightly doped.",
          cue: "layers:emitter,base,collector",
        },
        {
          say: "The first battery puts the junction at the emitter in forward bias. So electrons pour from the emitter into the base.",
          cue: "layers:vbe,in",
        },
        {
          say: "There they find only a few holes, and the other side is near. Nearly all of them get across the base.",
          cue: "layers:base,in",
        },
        {
          say: "The junction at the collector is in reverse bias. For these electrons its field points downhill, so it pulls them in.",
          cue: "layers:vcb,out,collector",
        },
        {
          say: "Of a hundred electrons, one meets a hole and leaves through the base wire. Stop this one, and you stop all the others.",
          cue: "layers:lost,out",
          formula: "I_E = I_B + I_C",
        },
      ],
    },
    {
      id: "gain",
      title: "Alpha and beta",
      lines: [
        {
          say: "Beta compares the collector with the base. In our picture it is ninety nine. This is the current gain.",
          cue: "layers:lost,out",
          formula: "\\beta = \\dfrac{I_C}{I_B} = \\dfrac{99}{1} = 99",
        },
        {
          say: "Alpha compares the collector with the emitter. It is always a little below one.",
          cue: "layers:in,out",
          formula:
            "\\alpha = \\dfrac{I_C}{I_E} = 0.99 = \\dfrac{\\beta}{1+\\beta}",
        },
        {
          say: "The arrow of the symbol stands at the emitter, and shows the direction of the current. Pointing out means npn, pointing in means pnp.",
          cue: "symbols",
          formula: "",
        },
        {
          say: "In a pnp transistor holes do the work, and both batteries are turned round.",
          cue: "symbols:pnp",
        },
      ],
      stop: {
        question:
          "A transistor has β = 150 and a base current of 20 µA. What is the collector current?",
        say: "A transistor has a beta of one hundred and fifty, and a base current of twenty microamperes. What is the collector current?",
        choices: ["0.13 µA", "170 µA", "3 mA", "30 mA"],
        answer: 2,
        because:
          "$I_C = \\beta I_B = 150 \\times 20\\text{ µA} = 3000$ µA $= 3$ mA.",
      },
    },
    {
      id: "regions",
      title: "Amplifier or switch",
      lines: [
        {
          say: "Hold the base current, and change the voltage across the transistor. After a steep start, the collector current stays almost flat.",
          cue: "curves:flat",
        },
        {
          say: "The flat part is the active region. A small wave in the base current gives a big wave in the collector current. That is an amplifier.",
          cue: "curves:active",
        },
        {
          say: "Without base current nothing flows. This is cut-off: an open switch.",
          cue: "curves:cutoff",
        },
        {
          say: "On the steep part, near zero volts, it is saturated: a closed switch. Computers only use these two ends.",
          cue: "curves:saturation",
        },
        {
          say: "Which region it is depends on the two junctions.",
          cue: "regions",
        },
      ],
    },
    {
      id: "fet",
      title: "The field effect transistor",
      lines: [
        {
          say: "A FET works like a tap on a water pipe. Electrons run through a channel from the source to the drain, and the gate squeezes it.",
          cue: "open:channel,ends,gate",
        },
        {
          say: "In a JFET the gate is a p-n junction in reverse bias. A more negative gate has a wider depletion region, so the channel gets narrow.",
          cue: "narrow:region,gate",
          formula: "I_D = I_{DSS}\\left(1 - \\dfrac{V_{GS}}{V_P}\\right)^2",
        },
        {
          say: "Here eight milliamperes flow with no gate voltage. Half of the pinch-off voltage leaves only a quarter. At minus four volts it is closed.",
          cue: "transfer:full,half,pinch,curve",
        },
        {
          say: "In a MOSFET the gate is insulated by a very thin layer of glass. No current flows into it at all. Billions of them sit in your phone.",
          cue: "fets:MOSFET",
          formula: "",
        },
        {
          say: "So a FET is steered by a voltage, a BJT by a current. And in a FET only one kind of carrier does the work.",
          cue: "compare:3",
        },
      ],
      stop: {
        question: "Why does the gate of a JFET take almost no current?",
        choices: [
          "The channel has no free electrons",
          "Its junction is in reverse bias",
          "The gate is made of metal",
          "Drain and source are at the same voltage",
        ],
        answer: 1,
        because:
          "Only the tiny reverse current flows through a junction in reverse bias. So the input resistance is many megaohms.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw the three layers with both batteries, and tell the way of the electrons.",
          cue: "write:1",
        },
        {
          say: "Give the sum of the currents, and alpha and beta with how they belong together.",
          cue: "write:3",
        },
        {
          say: "Name the three regions, and what each is used for.",
          cue: "write:4",
        },
        {
          say: "For the FET: the channel, the gate, the equation, and how it differs from a BJT.",
          cue: "write:6",
        },
      ],
    },
  ],
  practice: (rand) => {
    const beta = rand.of([80, 100, 120, 200]);
    const micro = rand.of([15, 25, 40]);
    const alpha = rand.of([0.98, 0.99, 0.995]);
    const milli = rand.of([2, 4, 5]);
    const small = rand.of([20, 25, 40]);
    const most = rand.of([6, 8, 10, 12]);
    const pinch = rand.of([4, 5, 8]);
    const share = rand.of([0.25, 0.5, 0.75]);
    const gate = tidy(pinch * share);
    const flow = most * (1 - share) ** 2;
    return [
      number(
        `A transistor has $\\beta = ${beta}$ and $I_B = ${micro}$ µA. It is in the active region. What is the emitter current, in mA?`,
        ((beta + 1) * micro) / 1000,
        "mA",
        `$I_C = ${beta} \\times ${micro} = ${beta * micro}$ µA. With $I_B$ that is $${(beta + 1) * micro}$ µA $= ${tidy(((beta + 1) * micro) / 1000, 3)}$ mA.`,
        0.5,
      ),
      number(
        `A transistor has $\\alpha = ${alpha}$. What is its $\\beta$?`,
        alpha / (1 - alpha),
        "",
        `$\\beta = \\dfrac{\\alpha}{1 - \\alpha} = \\dfrac{${alpha}}{${tidy(1 - alpha, 3)}} = ${tidy(alpha / (1 - alpha), 0)}$. A tiny change of $\\alpha$ changes $\\beta$ a lot.`,
      ),
      number(
        `You measure $I_C = ${milli}$ mA and $I_B = ${small}$ µA. What is the current gain $\\beta$?`,
        (milli * 1000) / small,
        "",
        `$\\beta = I_C/I_B = ${milli * 1000}/${small} = ${tidy((milli * 1000) / small, 1)}$. Both have to be in the same unit.`,
      ),
      number(
        `An n-channel JFET has $I_{DSS} = ${most}$ mA and $V_P = -${pinch}$ V. What is the drain current at $V_{GS} = -${gate}$ V in saturation, in mA?`,
        flow,
        "mA",
        `$${most}\\left(1 - \\dfrac{${gate}}{${pinch}}\\right)^2 = ${most} \\times ${tidy(1 - share)}^2 = ${tidy(flow, 3)}$ mA.`,
      ),
      sort(
        rand,
        "BJT or FET?",
        {
          BJT: ["Steered by a current", "Electrons and holes both take part"],
          FET: [
            "Steered by a voltage",
            "Very high input resistance",
            "Its terminals are gate, source and drain",
          ],
        },
        "The gate of a FET is a junction in reverse bias, or it is insulated. So it takes no current and only its field works.",
      ),
      sort(
        rand,
        "Which region is it?",
        {
          Active: ["B-E forward, B-C reverse", "Used in an amplifier"],
          Saturation: ["Both junctions forward", "A closed switch"],
          "Cut-off": ["Both junctions reverse", "An open switch"],
        },
        "In a circuit, the base decides: no current, some current, or more than the collector can follow.",
      ),
      choice(
        rand,
        "Why is the base of a transistor made very thin?",
        [
          "So that most carriers cross it before they recombine",
          "So that the base current gets as large as possible",
          "So that the emitter can be doped less than the base",
          "So that the collector junction can be forward biased",
        ],
        "A thick base would let the electrons meet holes. Then they would leave as base current, and the gain would be lost.",
      ),
    ];
  },
  written: [
    (rand) => {
      const beta = rand.of([49, 99, 199]);
      const milli = rand.of([2, 5, 10]);
      const alpha = beta / (1 + beta);
      return {
        ask: `Explain with a diagram how an npn transistor works in the active region. Its emitter current is ${milli} mA and $\\beta = ${beta}$. Find $\\alpha$, $I_C$ and $I_B$.`,
        guide: [
          [
            1,
            "The diagram: n, p, n with a thin base, emitter junction forward, collector junction reverse",
          ],
          [
            2,
            "Electrons enter the base, few recombine there, and the field at the collector pulls the others across",
          ],
          [
            1,
            `$\\alpha = \\dfrac{\\beta}{1 + \\beta} = \\dfrac{${beta}}{${beta + 1}} = ${tidy(alpha, 3)}$`,
          ],
          [
            1,
            `$I_C = \\alpha I_E = ${tidy(alpha, 3)} \\times ${milli} = ${tidy(alpha * milli, 3)}$ mA`,
          ],
          [1, `$I_B = I_E - I_C = ${tidy(milli * 1000 * (1 - alpha), 1)}$ µA`],
        ],
        figure: {
          label:
            "An npn transistor on two batteries, with the way of 100 electrons.",
          draw: layers,
        },
      };
    },
    () => ({
      ask: "How does the gate of an n-channel JFET control the drain current? Compare a FET with a bipolar transistor in four points.",
      guide: [
        [
          1,
          "A bar of n type with source and drain, and p type gates at its sides",
        ],
        [
          1,
          "A negative $V_{GS}$ widens the depletion regions, so the channel gets narrower, and at $V_P$ it is closed",
        ],
        [1, "$I_D = I_{DSS}\\left(1 - \\dfrac{V_{GS}}{V_P}\\right)^2$"],
        [
          2,
          "Voltage control against current control, one kind of carrier against two, high against low input resistance, and one more, such as gain or noise",
        ],
      ],
      figure: {
        label:
          "A cut through an n-channel JFET with drain, source and the two gates.",
        draw: jfetCut(0.5, 0.4),
      },
    }),
  ],
  past: { test: [], final: [] },
};
export default lesson;
