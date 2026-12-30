import {
  dot,
  graph,
  line,
  placeIn,
  text,
  type Draw,
  type Graph,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { tidy } from "./parts-diodes";
import { enhanced, mosfet, mosfetCut } from "./parts-transistors";

/** The depletion type: 9 mA without a gate voltage, nothing at −6 V. */
const both: Graph = {
  at: [40, 50, 580, 290],
  x: [-7, 3.5],
  y: [0, 17],
  xMarks: [[-6, "V_P"]],
};
const on = placeIn(both);
const shockley = (volts: number) => 9 * (1 + volts / 6) ** 2;

/** The enhancement type: 0.5 mA per volt squared, from 2 V on. */
const [k, threshold] = [0.5, 2];
const over: Graph = {
  at: [90, 50, 500, 290],
  x: [0, 7],
  y: [0, 10],
  xName: "V_{GS} (V)",
  yName: "I_D (mA)",
  xMarks: [
    [2, "V_T"],
    [4, "4"],
  ],
  yMarks: [2, 8],
};
const at = placeIn(over);
const output: Graph = {
  at: [90, 50, 450, 290],
  x: [0, 14],
  y: [0, 10],
  xName: "V_{DS} (V)",
  yName: "I_D (mA)",
  xMarks: [4],
  yMarks: [2, 8],
};
const place = placeIn(output);

const symbol = (
  x: number,
  y: number,
  part: string,
  look: { p?: boolean; enhancement?: boolean },
): Draw => [
  mosfet(x, y, { ...look, part }),
  line(x - 60, y + 24, x - 76, y + 24, { part }),
  line(x + 38, y - 60, x + 38, y - 74, { part }),
  line(x + 38, y + 60, x + 38, y + 74, { part }),
  text(x - 94, y + 24, "G", { part, small: true }),
  text(x + 60, y - 64, "D", { part, small: true }),
  text(x + 60, y + 66, "S", { part, small: true }),
];

const lesson: Lesson = {
  id: "mosfet",
  course: "EEE 2187",
  title: "The MOSFET",
  topics: ["MOSFET", "Structure and physical operation"],
  asked:
    "In eight of ten finals, for 2 to 6 marks: how one of the two types works, how they differ, their symbols, or why their input impedance is so high. No class test has asked it.",
  recap: "write",
  stages: {
    built: {
      label:
        "A cut through an n-channel MOSFET of the depletion type. In a p substrate lie two n regions, the drain and the source. A thin n channel joins them. A layer of silicon dioxide lies between the metal gate and the channel.",
      draw: mosfetCut({ channel: 26 }),
    },
    less: {
      label:
        "The same with a negative gate. The channel is thinner, and holes come from the substrate.",
      draw: mosfetCut({ channel: 14, gate: "minus" }),
    },
    none: {
      label:
        "A cut through an n-channel MOSFET of the enhancement type. The drain and the source are not joined. Between them is only the p substrate.",
      draw: mosfetCut({ channel: 0 }),
    },
    made: {
      label:
        "The same with a positive gate. Holes are pushed away, and electrons gather along the oxide. They join the drain and the source.",
      draw: mosfetCut({ channel: 18, gate: "plus", made: true }),
    },
    both: {
      label:
        "Drain current against gate source voltage of the depletion type. The curve starts at VP, passes IDSS at 0 volts, and goes on rising for positive voltages.",
      draw: [
        graph({
          ...both,
          curves: [
            { f: shockley, from: -6, to: 0, part: "left", tone: "action" },
            { f: shockley, from: 0, to: 2, part: "right", tone: "action" },
          ],
        }),
        text(on(0, 0)[0] - 14, 32, "I_D", { at: "end" }),
        dot(...on(0, 9), { part: "left right" }),
        text(on(0, 0)[0] + 18, on(0, 8.4)[1], "I_{DSS}", { at: "start" }),
        text(on(1, 0)[0] + 20, 372, "V_{GS} (V)"),
        text(on(-3.6, 0)[0], on(0, 9.6)[1], "depletion", { part: "left" }),
        text(on(2.05, 0)[0] - 4, on(0, 3.4)[1], "enhance", { part: "right" }),
      ],
    },
    square: {
      label:
        "Drain current against gate source voltage of the enhancement type. Nothing flows below the threshold of 2 volts. Then the current grows with the square, to 2 milliamperes at 4 volts and 8 at 6 volts.",
      draw: [
        graph({
          ...over,
          curves: [
            { f: () => 0, from: 0, to: 2, part: "off", tone: "action" },
            {
              f: (v) => k * (v - threshold) ** 2,
              from: 2,
              to: 6.3,
              part: "curve",
              tone: "action",
            },
          ],
        }),
        dot(...at(2, 0), { part: "off" }),
        dot(...at(4, 2), { part: "curve" }),
        dot(...at(6, 8), { part: "curve" }),
      ],
    },
    output: {
      label:
        "Drain current against drain source voltage of the enhancement type, for gate voltages of 3 to 6 volts. The curves rise and then stay flat, at 0.5, 2, 4.5 and 8 milliamperes.",
      draw: [
        graph({
          ...output,
          curves: [
            ...[3, 4, 5, 6].map((gate) => ({
              f: enhanced(gate, k, threshold),
              part: "curves",
              tone: "action" as const,
            })),
            { f: (v) => k * v * v, to: 4.2, part: "locus", dashed: true },
          ],
        }),
        [3, 4, 5, 6].map((gate) =>
          text(590, place(0, k * (gate - 2) ** 2)[1], `${gate} V`, {
            part: "curves",
            small: true,
            tone: "action",
            at: "start",
          }),
        ),
        text(608, 34, "V_{GS}", { part: "curves", tone: "action" }),
      ],
    },
    symbols: {
      label:
        "Four symbols. In all of them the gate is a line beside the channel, with a gap. The depletion type has a full line as its channel, the enhancement type a broken one. The arrow of the substrate points in for an n channel, and out for a p channel.",
      draw: [
        symbol(300, 84, "full in", {}),
        symbol(540, 84, "full out", { p: true }),
        symbol(300, 290, "broken in", { enhancement: true }),
        symbol(540, 290, "broken out", { p: true, enhancement: true }),
        text(4, 84, "depletion", { part: "full", at: "start", small: true }),
        text(4, 290, "enhancement", {
          part: "broken",
          at: "start",
          small: true,
        }),
        text(310, 400, "n channel", { part: "in", small: true }),
        text(550, 400, "p channel", { part: "out", small: true }),
      ],
    },
    three: {
      head: ["", "BJT", "JFET", "MOSFET"],
      rows: [
        ["Input", "forward junction", "reverse junction", "oxide"],
        ["$Z_i$", "kΩ", "$10^9$ Ω", "$10^{12}$ Ω"],
        ["Control", "current", "voltage", "voltage"],
        ["Carriers", "two kinds", "one", "one"],
      ],
    },
    compare: {
      head: ["", "Depletion", "Enhancement"],
      rows: [
        ["Channel", "built in", "induced"],
        ["At 0 V", "$I_{DSS}$", "off"],
        ["Gate", "− or +", "above $V_T$"],
        ["Data sheet", "$I_{DSS}$, $V_P$", "$V_T$, $I_{D(on)}$"],
        ["Symbol", "full line", "broken"],
      ],
    },
    write: {
      steps: [
        "The cut: substrate, D, S, oxide, gate, channel",
        "$V_{GS} = 0$: does it conduct?",
        "What the gate does to the electrons",
        "The equation, with the transfer and output curves",
        "The symbol: full or broken, arrow in or out",
      ],
    },
  },
  scenes: [
    {
      id: "gate",
      title: "An insulated gate",
      lines: [
        {
          say: "In a MOSFET, a thin layer of silicon dioxide lies between the gate and the silicon. That is glass, and it insulates.",
          cue: "built:oxide,gate",
        },
        {
          say: "That gives the name: metal, oxide, semiconductor.",
          cue: "built:gate,oxide,substrate",
        },
        {
          say: "So the gate takes no current at all. A BJT needs a base current through a forward biased junction. That is why its input impedance is so much smaller.",
          cue: "three:2",
          formula: "I_G = 0",
        },
      ],
    },
    {
      id: "depletion",
      title: "The depletion type",
      lines: [
        {
          say: "The depletion type is built with a channel. Drain and source are two n regions in a p substrate, and a thin n layer joins them.",
          cue: "built:drain,source,channel,substrate",
          formula: "",
        },
        {
          say: "So with zero volts at the gate, current already flows, as in a JFET.",
          cue: "built:channel,flow",
          formula: "V_{GS} = 0 \\;\\Rightarrow\\; I_D = I_{DSS}",
        },
        {
          say: "A negative gate pushes electrons out of the channel, and pulls holes in from the substrate. The current falls, and stops at the pinch off voltage.",
          text: "A negative gate pushes electrons out of the channel, and pulls holes in from the substrate. The current falls, and stops at the pinch-off voltage.",
          cue: "less:gate,charge,channel",
          formula: "I_D = I_{DSS}\\left(1 - \\dfrac{V_{GS}}{V_P}\\right)^2",
        },
        {
          say: "The gate may also be positive, because it is insulated. It pulls in more electrons, and the current gets even bigger. The equation stays the same.",
          cue: "both:left,right",
        },
      ],
      stop: {
        question:
          "Why may the gate of an n-channel MOSFET be positive, but not that of an n-channel JFET?",
        say: "Why may the gate of an n channel MOSFET be positive, but not that of an n channel JFET?",
        choices: [
          "The channel of a MOSFET is thicker",
          "The JFET has no electrons in its channel",
          "The MOSFET has a smaller current",
          "In the JFET the gate junction would conduct",
        ],
        answer: 3,
        because:
          "The gate of a JFET is a p-n junction. A positive gate makes it forward biased, and a gate current flows. The oxide of a MOSFET insulates in both directions.",
      },
    },
    {
      id: "enhancement",
      title: "The enhancement type",
      lines: [
        {
          say: "The enhancement type has no channel. Between drain and source is only p silicon, so nothing flows without a gate voltage.",
          cue: "none:drain,source,substrate",
          formula: "V_{GS} = 0 \\;\\Rightarrow\\; I_D = 0",
        },
        {
          say: "Now make the gate positive. It pushes the holes away, and pulls electrons to the oxide. When there are enough of them, they form a channel.",
          cue: "made:gate,charge,channel",
          formula: "",
        },
        {
          say: "The gate voltage where this begins is the threshold voltage, V T.",
          text: "The gate voltage where this begins is the threshold voltage, $V_T$.",
          cue: "square:off",
          formula: "V_{GS} > V_T",
        },
        {
          say: "Above it, the current grows with the square of the voltage that is left. k is a constant, which you get from one point of the data sheet.",
          text: "Above it, the current grows with the square of the voltage that is left. $k$ is a constant, which you get from one point of the data sheet.",
          cue: "square:curve",
          formula: "I_D = k(V_{GS} - V_T)^2",
        },
        {
          say: "The output curves look like those of a JFET. They rise, and get flat at pinch off. But here every gate voltage is positive.",
          text: "The output curves look like those of a JFET. They rise, and get flat at pinch-off. But here every gate voltage is positive.",
          cue: "output:curves,locus",
          formula: "V_{DS(sat)} = V_{GS} - V_T",
        },
      ],
      stop: {
        question:
          "$k$ = 0.4 mA/V² and $V_T$ = 3 V. How big is $I_D$ at $V_{GS}$ = 8 V?",
        say: "k is zero point four milliamperes per volt squared, and the threshold is three volts. How big is the drain current with eight volts at the gate?",
        choices: ["10 mA", "2 mA", "25.6 mA", "4 mA"],
        answer: 0,
        because:
          "First take the threshold away, and then square: $0.4 \\times (8 - 3)^2 = 0.4 \\times 25 = 10$ mA.",
      },
    },
    {
      id: "symbols",
      title: "Symbols and differences",
      lines: [
        {
          say: "The symbols show the inside. The gap at the gate is the oxide. A full line is a built in channel, and a broken line means that there is none yet.",
          text: "The symbols show the inside. The gap at the gate is the oxide. A full line is a built-in channel, and a broken line means that there is none yet.",
          cue: "symbols:full,broken",
          formula: "",
        },
        {
          say: "The arrow is on the substrate. It points in for an n channel, and out for a p channel. There every voltage is the other way around.",
          cue: "symbols:in,out",
        },
        {
          say: "These are the differences for an n channel. Induced means that the gate has to make the channel first.",
          cue: "compare",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw the cut, and name every layer.",
          cue: "write:1",
        },
        {
          say: "Say what happens at zero gate voltage, and then what the gate does to the electrons.",
          cue: "write:3",
        },
        {
          say: "Give the equation, and draw both curves with it.",
          cue: "write:4",
        },
        {
          say: "Draw the symbol. Check the channel line, and the arrow.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const factor = rand.of([0.2, 0.3, 0.5]);
    const from = rand.of([1.5, 2, 3]);
    const more = rand.of([3, 4, 5]);
    const full = rand.of([6, 12, 24]);
    const rise = rand.of([4, 6]);
    const idss = rand.of([6, 8, 10]);
    const vp = rand.of([4, 5, 8]);
    const plus = rand.of([1, 2]);
    const [broken, inwards] = [rand.of([true, false]), rand.of([true, false])];
    const named = (enhancement: boolean, n: boolean) =>
      `${n ? "n" : "p"} channel, ${enhancement ? "enhancement" : "depletion"} type`;
    return [
      number(
        `An enhancement MOSFET has $k$ = ${factor} mA/V² and $V_T$ = ${from} V. How big is $I_D$ at $V_{GS}$ = ${from + more} V, in mA?`,
        factor * more ** 2,
        "mA",
        `$I_D = ${factor} \\times (${from + more} - ${from})^2 = ${factor} \\times ${more ** 2} = ${tidy(factor * more ** 2)}$ mA.`,
      ),
      number(
        `A data sheet gives $I_{D(on)}$ = ${full} mA at $V_{GS(on)}$ = ${from + rise} V, and $V_T$ = ${from} V. How big is $k$, in mA/V²?`,
        full / rise ** 2,
        "mA/V²",
        `$k = \\dfrac{I_{D(on)}}{(V_{GS(on)} - V_T)^2} = \\dfrac{${full}}{${rise}^2} = ${tidy(full / rise ** 2, 3)}$ mA/V².`,
      ),
      number(
        `An n-channel depletion MOSFET has $I_{DSS}$ = ${idss} mA and $V_P$ = −${vp} V. How big is $I_D$ at $V_{GS}$ = +${plus} V, in mA?`,
        idss * (1 + plus / vp) ** 2,
        "mA",
        `$I_D = ${idss}\\left(1 - \\dfrac{${plus}}{-${vp}}\\right)^2 = ${idss} \\times ${tidy(1 + plus / vp, 3)}^2 = ${tidy(idss * (1 + plus / vp) ** 2)}$ mA. It is more than $I_{DSS}$.`,
      ),
      sort(
        rand,
        "Depletion or enhancement type? All have an n channel.",
        {
          Depletion: [
            "Conducts at $V_{GS} = 0$",
            "Its channel is built in",
            "Works with a negative and a positive gate",
          ],
          Enhancement: [
            "Is off at $V_{GS} = 0$",
            "The gate has to make the channel",
            "Needs $V_{GS}$ above a threshold",
          ],
        },
        "The name tells it: one takes electrons away from a channel, the other has to build it up first.",
      ),
      choice(
        rand,
        `In the symbol of a MOSFET the channel is ${broken ? "a broken" : "a full"} line, and the arrow points ${inwards ? "to the channel" : "away from the channel"}. What is it?`,
        [
          named(broken, inwards),
          named(!broken, inwards),
          named(broken, !inwards),
          named(!broken, !inwards),
        ],
        `${broken ? "Broken: there is no channel yet, so enhancement type." : "Full: the channel is built in, so depletion type."} The arrow points in for an n channel, and out for a p channel.`,
      ),
      order(
        rand,
        "The gate of an n-channel enhancement MOSFET gets more and more positive. What happens?",
        [
          "Holes are pushed away from the oxide",
          "Electrons gather along the oxide",
          "At $V_T$ they join the drain and the source",
          "The current grows with the square of $V_{GS} - V_T$",
        ],
        "The electrons are the few minority carriers of the p substrate, and those from the two n regions.",
      ),
      choice(
        rand,
        "A MOSFET loads its signal source far less than a BJT does. Why?",
        [
          "Its gate is insulated by an oxide layer",
          "Its channel has a higher resistance",
          "Its gate is a reverse biased junction",
          "Its drain current is smaller",
        ],
        "The base of a BJT is one end of a forward biased junction, and has to draw a current. Nothing gets through the oxide.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Discuss the construction, the operation and the curves of an n-channel enhancement MOSFET.",
      guide: [
        [
          2,
          "The cut: p substrate, two n regions as D and S, no channel, oxide layer, metal gate",
        ],
        [1, "$V_{GS} = 0$: no channel, so $I_D = 0$"],
        [
          1,
          "Positive gate: holes go away, electrons gather, and at $V_T$ they form an n channel",
        ],
        [1, "Transfer curve: zero up to $V_T$, then $I_D = k(V_{GS} - V_T)^2$"],
        [
          1,
          "Output curves for some values of $V_{GS}$, flat from $V_{DS} = V_{GS} - V_T$ on",
        ],
      ],
    }),
    (rand) => {
      const idss = rand.of([6, 8, 12]);
      const vp = rand.of([4, 5]);
      const down = rand.of([1, 2]);
      return {
        ask: `An n-channel depletion MOSFET has $I_{DSS}$ = ${idss} mA and $V_P$ = −${vp} V. Explain how it works, and find $I_D$ at $V_{GS}$ = −${down} V and at +1 V.`,
        guide: [
          [
            1,
            "The cut with a built-in n channel. At $V_{GS} = 0$ the current $I_{DSS}$ flows",
          ],
          [
            1,
            "A negative gate drives electrons out of the channel, a positive one pulls more in. The oxide allows both",
          ],
          [
            1,
            `At −${down} V: $${idss}\\left(1 - \\dfrac{${down}}{${vp}}\\right)^2 = ${tidy(idss * (1 - down / vp) ** 2)}$ mA`,
          ],
          [
            1,
            `At +1 V: $${idss}\\left(1 + \\dfrac{1}{${vp}}\\right)^2 = ${tidy(idss * (1 + 1 / vp) ** 2)}$ mA, more than $I_{DSS}$`,
          ],
        ],
      };
    },
  ],
  past: {
    test: [],
    final: [
      "080f0959-9d00-4f57-954c-f9abe0b337c1",
      "ff621e52-64ae-4818-bc4c-cc762cb7d618",
      "ed063071-13e1-48cd-a53a-ce8ec0df42f9",
      "b8ae9673-e7bd-4045-9ee1-84d0fdea81fd",
      "95405724-498e-4a21-a07a-226330f8b3b5",
      "26c7ad0a-d92d-4812-81bf-0d7f16fac9e9",
    ],
  },
};
export default lesson;
