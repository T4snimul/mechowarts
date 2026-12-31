import {
  arrow,
  box,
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
import { drain, jfet, jfetCut } from "./parts-transistors";

/** The JFET of this lesson: 9 mA and −6 V. */
const [most, pinch] = [9, -6];
const output: Graph = {
  at: [90, 50, 450, 290],
  x: [0, 16],
  y: [0, 10],
  xName: "V_{DS} (V)",
  yName: "I_D (mA)",
  xMarks: [6],
  yMarks: [1, 4, 9],
};
const at = placeIn(output);
const gates = [0, -2, -4];

const transfer: Graph = {
  at: [40, 60, 590, 280],
  x: [-7, 7],
  y: [0, 10],
  xMarks: [
    [-6, "V_P"],
    [6, "V_P"],
  ],
};
const on = placeIn(transfer);
const shockley = (volts: number) => most * (1 - volts / pinch) ** 2;
const four: [number, number][] = [0, 0.3 * pinch, 0.5 * pinch, pinch].map(
  (volts) => [volts, shockley(volts)],
);

const symbol = (x: number, name: string, p: boolean): Draw => {
  const part = name;
  return [
    jfet(x, 190, { p, part }),
    line(x - 80, 190, x - 56, 190, { part }),
    line(x + 36, 100, x + 36, 132, { part }),
    line(x + 36, 248, x + 36, 280, { part }),
    text(x - 100, 190, "G", { part }),
    text(x + 36, 78, "D", { part }),
    text(x + 36, 304, "S", { part }),
    p
      ? arrow(x + 72, 250, x + 72, 140, { part, tone: "action" })
      : arrow(x + 72, 140, x + 72, 250, { part, tone: "action" }),
    text(x + 90, 194, "I_D", { part, tone: "action", at: "start" }),
    text(x + 10, 370, name, { part }),
  ];
};

const cut = (top: number, low: number): Draw => [
  jfetCut(top, low),
  text(510, 262, "depletion", { part: "region", tone: "action", at: "start" }),
  line(500, 260, 398, 250, { part: "region", tone: "action" }),
];

const lesson: Lesson = {
  id: "jfet",
  course: "EEE 2187",
  title: "The JFET and its curves",
  topics: [
    "Structure and physical operation",
    "Current-voltage characteristics of JFET",
  ],
  asked:
    "In every final since 2017, for 2 to 5 marks: how a JFET is built and works, or how a FET differs from a BJT. Two of them also wanted its equation or its curve. No class test has asked it.",
  recap: "write",
  stages: {
    cut: {
      label:
        "A cut through an n-channel JFET. A bar of n silicon with the drain above and the source below. On both sides lies a p layer, and both are the gate. A thin depletion region lies around each of them.",
      draw: cut(0.25, 0.25),
    },
    wedge: {
      label:
        "The same with a voltage at the drain. The depletion regions are wider at the drain end than at the source end.",
      draw: cut(0.7, 0.28),
    },
    touch: {
      label:
        "At the pinch-off voltage the two depletion regions almost touch near the drain. Current still flows through the narrow gap.",
      draw: cut(0.92, 0.3),
    },
    closed: {
      label:
        "With the gate at the pinch-off voltage, the depletion regions fill the channel over its whole length. No current flows.",
      draw: cut(1, 1),
    },
    curves: {
      label:
        "Drain current against drain source voltage, for gate voltages of 0, minus 2 and minus 4 volts. Each curve first rises and then stays flat, at 9, 4 and 1 milliamperes. A dashed line joins the points where they get flat, at 6, 4 and 2 volts.",
      draw: [
        graph({
          ...output,
          curves: [
            ...gates.map((gate) => ({
              f: drain(gate, most, pinch),
              part: gate ? "flat less" : "flat zero",
              tone: "action" as const,
            })),
            {
              f: (v) => most * (v / 6) ** 2,
              to: 6.1,
              part: "locus",
              dashed: true,
            },
          ],
        }),
        gates.map((gate) =>
          text(556, at(16, shockley(gate))[1], `${gate} V`.replace("-", "−"), {
            part: gate ? "flat less" : "flat zero",
            small: true,
            tone: "action",
            at: "start",
          }),
        ),
        text(590, 34, "V_{GS}", { part: "flat zero less", tone: "action" }),
        text(...at(11, 6.4), "saturation", { part: "flat" }),
        text(at(2.6, 0)[0], 370, "ohmic", { part: "locus" }),
      ],
    },
    transfer: {
      label:
        "Drain current against gate source voltage. For an n-channel JFET the curve lies on the left: 9 milliamperes at 0 volts, forty-nine percent at 0.3 VP, one quarter at 0.5 VP, and nothing at VP, minus 6 volts. For a p-channel JFET it is mirrored to the right, with a positive VP.",
      draw: [
        graph({
          ...transfer,
          curves: [
            { f: shockley, from: -6, to: 0, part: "n", tone: "action" },
            { f: (v) => shockley(-v), from: 0, to: 6, part: "p" },
          ],
        }),
        text(on(0, 0)[0] + 16, 38, "I_D", { at: "start" }),
        text(on(0, 0)[0], 372, "V_{GS} (V)"),
        text(on(0, 0)[0] + 20, on(0, 9)[1] - 8, "I_{DSS}", { at: "start" }),
        four.map((place) => dot(...on(...place), { part: "points" })),
        text(on(-1.8, 0)[0] - 18, on(0, 5.1)[1], "I_{DSS}/2", {
          part: "points",
          at: "end",
          small: true,
        }),
        text(on(-3, 0)[0] - 18, on(0, 2.9)[1], "I_{DSS}/4", {
          part: "points",
          at: "end",
          small: true,
        }),
        text(on(-4.6, 0)[0], on(0, 8.2)[1], "n channel", {
          part: "n",
          tone: "action",
        }),
        text(on(4.6, 0)[0], on(0, 5.4)[1], "p channel", { part: "p" }),
      ],
    },
    symbols: {
      label:
        "The two symbols. In the n-channel JFET the arrow on the gate points in, to the channel, and the drain current runs down. In the p-channel JFET the arrow points out, and the current runs up.",
      draw: [symbol(150, "n channel", false), symbol(480, "p channel", true)],
    },
    compare: {
      head: ["", "FET", "BJT"],
      rows: [
        ["Controlled by", "gate voltage", "base current"],
        ["Carriers", "one kind", "both kinds"],
        ["Input impedance", "very high", "low"],
        ["Switching", "fast", "slower"],
        ["Noise", "low", "higher"],
        ["Voltage gain", "lower", "higher"],
      ],
    },
    family: {
      label:
        "The family of FETs. A FET is a JFET or a MOSFET. A MOSFET is of the depletion or the enhancement type. All of them come with an n or a p channel.",
      draw: [
        box(260, 10, 160, 66, "FET"),
        line(340, 76, 340, 104),
        line(140, 104, 440, 104),
        arrow(140, 104, 140, 138),
        arrow(440, 104, 440, 138),
        box(60, 142, 160, 66, "JFET", { tone: "action" }),
        box(355, 142, 170, 66, "MOSFET"),
        line(440, 208, 440, 236),
        line(320, 236, 560, 236),
        arrow(320, 236, 320, 270),
        arrow(560, 236, 560, 270),
        box(224, 274, 192, 66, "depletion"),
        box(456, 274, 214, 66, "enhancement"),
        text(340, 388, "each with an n or a p channel", { small: true }),
      ],
    },
    write: {
      steps: [
        "The cut: D, S, n channel, p gates, depletion",
        "More $V_{DS}$: ohmic, pinch-off, then flat at $I_{DSS}$",
        "More negative $V_{GS}$: less current, none at $V_P$",
        "$I_D = I_{DSS}\\left(1 - \\dfrac{V_{GS}}{V_P}\\right)^2$ and its curve",
        "Against a BJT: voltage control, one carrier, high $Z_i$",
      ],
    },
  },
  scenes: [
    {
      id: "build",
      title: "A channel and a gate",
      lines: [
        {
          say: "A field effect transistor is a channel for current, with a gate that makes it narrower. Think of a hose that you squeeze.",
          cue: "cut:channel,ends,gate",
        },
        {
          say: "In this JFET the channel is n silicon. Electrons run from the source to the drain, so the current runs from the drain to the source.",
          cue: "cut:channel,ends,flow",
        },
        {
          say: "A p layer on each side is the gate. Around it lies a depletion region, where nothing can carry a current.",
          cue: "cut:gate,region",
        },
        {
          say: "The gate always gets a reverse voltage. So no current runs into it.",
          cue: "cut:gate",
          formula: "I_G = 0",
        },
      ],
    },
    {
      id: "pinch",
      title: "More drain voltage",
      lines: [
        {
          say: "Join the gate to the source, and raise the drain voltage. At first the channel is just a resistor, and the current grows with the voltage.",
          cue: "curves:zero,locus",
          formula: "V_{GS} = 0",
        },
        {
          say: "But near the drain the reverse voltage is the largest. The depletion regions grow there, and the channel gets narrow.",
          cue: "wedge:region,flow,channel",
        },
        {
          say: "At the pinch off voltage they almost touch. From here on the current stays the same. This is the largest current of the JFET, called I D S S.",
          text: "At the pinch-off voltage they almost touch. From here on the current stays the same. This is the largest current of the JFET, called $I_{DSS}$.",
          cue: "touch:region,flow,channel",
          formula: "V_{DS} = |V_P| \\;\\Rightarrow\\; I_D = I_{DSS}",
        },
        {
          say: "Careful with one word. In a FET the flat part is called saturation. In a BJT the flat part is the active region.",
          cue: "curves:flat,zero",
          formula: "",
        },
      ],
      stop: {
        question:
          "The regions almost touch at pinch-off. Why doesn't the current fall to zero?",
        say: "The regions almost touch at pinch off. Why doesn't the current fall to zero?",
        choices: [
          "The gate takes over the current",
          "The holes of the gate carry it on",
          "Without current there would be no pinch-off",
          "The drain voltage is still too small",
        ],
        answer: 2,
        because:
          "The current itself makes the voltage along the channel that narrows it at the drain. If it stopped, the channel would open again. So it settles at $I_{DSS}$.",
      },
    },
    {
      id: "gate",
      title: "The gate decides",
      lines: [
        {
          say: "Now make the gate negative. The channel starts out narrower. So there is less current, and it gets flat earlier.",
          cue: "curves:less,locus",
        },
        {
          say: "When the gate reaches the pinch off voltage, here minus six volts, the whole channel is closed. Nothing flows. Data sheets call it V G S off.",
          text: "When the gate reaches the pinch-off voltage, here minus six volts, the whole channel is closed. Nothing flows. Data sheets call it $V_{GS(off)}$.",
          cue: "closed:region,channel,gate",
          formula: "V_{GS} = V_P \\;\\Rightarrow\\; I_D = 0",
        },
        {
          say: "Between these two, Shockley's equation gives the current. It is a parabola.",
          cue: "transfer:n",
          formula: "I_D = I_{DSS}\\left(1 - \\dfrac{V_{GS}}{V_P}\\right)^2",
        },
        {
          say: "Four points are enough to sketch it: the full current, almost one half, one quarter, and nothing.",
          cue: "transfer:n,points",
          formula: "V_{GS} = 0,\\; 0.3V_P,\\; 0.5V_P,\\; V_P",
        },
        {
          say: "In a p channel JFET every sign changes. The gate has to be positive, so the curve lies on the right.",
          cue: "transfer:p",
          formula: "",
        },
        {
          say: "In the symbol the arrow is on the gate. It points in for an n channel, and out for a p channel.",
          cue: "symbols",
        },
      ],
      stop: {
        question:
          "$I_{DSS}$ = 16 mA and $V_P$ = −4 V. How big is $I_D$ at $V_{GS}$ = −1 V?",
        say: "I D S S is sixteen milliamperes, and the pinch off voltage is minus four volts. How big is the drain current with minus one volt at the gate?",
        choices: ["12 mA", "9 mA", "4 mA", "25 mA"],
        answer: 1,
        because:
          "$16\\left(1 - \\dfrac{-1}{-4}\\right)^2 = 16 \\times 0.75^2 = 9$ mA. Don't forget the square, and keep both signs.",
      },
    },
    {
      id: "compare",
      title: "FET or BJT?",
      lines: [
        {
          say: "A voltage at the gate is enough to control a FET. A BJT needs a base current all the time.",
          cue: "compare:1",
        },
        {
          say: "In a FET only one kind of carrier moves, so we call it unipolar. A BJT needs both electrons and holes.",
          cue: "compare:2",
        },
        {
          say: "So no carriers wait in a base, and have to be cleared before it switches off. That makes a FET fast.",
          cue: "compare:4",
        },
        {
          say: "The BJT has the higher gain. For almost everything else, the FET is better.",
          cue: "compare:6",
        },
        {
          say: "This is the whole family. The MOSFETs have a lesson of their own.",
          cue: "family",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw the cut, with every name in it.",
          cue: "write:1",
        },
        {
          say: "Explain first what the drain voltage does, and then the gate voltage.",
          cue: "write:3",
        },
        {
          say: "Give Shockley's equation, and sketch the curve from four points.",
          cue: "write:4",
        },
        {
          say: "For a comparison, start with the control, the carriers, and the input impedance.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const idss = rand.of([8, 12, 16]);
    const vp = rand.of([4, 5, 8]);
    const share = rand.of([0.25, 0.5, 0.75]);
    const current = rand.of([0.25, 0.5625, 0.0625]);
    const open = rand.of([6, 5]);
    const gate = rand.of([1, 2]);
    const [volts, region] = rand.of([
      [1, "Ohmic"],
      [open - gate + 4, "Saturation"],
    ] as [number, string][]);
    const small = rand.of([4, 6]);
    return [
      number(
        `An n-channel JFET has $I_{DSS}$ = ${idss} mA and $V_P$ = −${vp} V. How big is $I_D$ at $V_{GS}$ = −${tidy(share * vp)} V, in mA?`,
        idss * (1 - share) ** 2,
        "mA",
        `$I_D = ${idss}\\left(1 - \\dfrac{${tidy(share * vp)}}{${vp}}\\right)^2 = ${idss} \\times ${tidy(1 - share)}^2 = ${tidy(idss * (1 - share) ** 2)}$ mA.`,
      ),
      number(
        `An n-channel JFET has $I_{DSS}$ = ${idss} mA and $V_{GS(off)}$ = −${vp} V. Its drain current is ${tidy(idss * current)} mA, in the flat part. How big is $V_{GS}$, in V? Mind the sign.`,
        -vp * (1 - Math.sqrt(current)),
        "V",
        `$V_{GS(off)}$ is $V_P$. So $V_{GS} = V_P\\left(1 - \\sqrt{\\dfrac{I_D}{I_{DSS}}}\\right) = -${vp} \\times (1 - ${tidy(Math.sqrt(current))}) = -${tidy(vp * (1 - Math.sqrt(current)))}$ V.`,
      ),
      choice(
        rand,
        `An n-channel JFET with $V_P$ = −${open} V has $V_{GS}$ = −${gate} V and $V_{DS}$ = ${volts} V. In which region is it?`,
        [
          region,
          ...["Ohmic", "Saturation", "Cutoff", "Breakdown"].filter(
            (one) => one !== region,
          ),
        ],
        `It gets flat at $V_{DS} = V_{GS} - V_P = -${gate} + ${open} = ${open - gate}$ V. Here $V_{DS}$ is ${volts < open - gate ? "below that, so the channel is still a resistor" : "above that, so the current is constant"}.`,
      ),
      sort(
        rand,
        "FET or BJT?",
        {
          FET: [
            "Its input takes almost no current",
            "Only one kind of carrier moves",
            "A voltage controls it",
          ],
          BJT: [
            "A current controls it",
            "Electrons and holes both take part",
            "It has the higher voltage gain",
          ],
        },
        "The reverse biased gate takes no current. That is where most of the differences come from.",
      ),
      order(
        rand,
        "$V_{GS}$ is 0, and $V_{DS}$ of a JFET rises slowly from 0. What happens?",
        [
          "The current grows as in a resistor",
          "The channel gets narrow at the drain, and the curve bends",
          "The depletion regions almost touch: pinch-off",
          "The current stays at $I_{DSS}$",
        ],
        "Far beyond that, the junction breaks down, and the current rises steeply again.",
      ),
      choice(
        rand,
        `A p-channel JFET has a pinch-off voltage of ${small} V. Where does its transfer curve lie?`,
        [
          `From $I_{DSS}$ at 0 V down to zero at +${small} V`,
          `From $I_{DSS}$ at 0 V down to zero at −${small} V`,
          `From zero at 0 V up to $I_{DSS}$ at +${small} V`,
          `From zero at 0 V up to $I_{DSS}$ at −${small} V`,
        ],
        "The channel is open at 0 V. In a p-channel JFET the gate is n silicon, so a positive voltage is the reverse one that closes it.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Draw the construction of an n-channel JFET, and explain how it works.",
      guide: [
        [
          1,
          "The cut: n channel with drain and source, a p gate on both sides, the depletion regions",
        ],
        [
          1,
          "Bias: the drain is positive, the gate is zero or negative. The junctions are reverse biased, so $I_G = 0$",
        ],
        [
          1,
          "$V_{DS}$ rises: first a resistor, then the channel narrows at the drain, pinch-off, constant $I_{DSS}$",
        ],
        [
          1,
          "$V_{GS}$ more negative: the regions grow over the whole length, and at $V_P$ the current is zero",
        ],
        [
          1,
          "So a voltage controls the current: $I_D = I_{DSS}\\left(1 - V_{GS}/V_P\\right)^2$, with the curves",
        ],
      ],
    }),
    (rand) => {
      const idss = rand.of([6, 8, 10]);
      const vp = rand.of([4, 5, 6]);
      const p = rand.of([true, false]);
      const sign = p ? "" : "-";
      return {
        ask: `A ${p ? "p" : "n"}-channel JFET has the data $I_{DSS}$ = ${idss} mA and $V_P$ = ${p ? "" : "−"}${vp} V. Draw its transfer curve from four points.`,
        guide: [
          [
            1,
            `Both ends: $I_D = ${idss}$ mA at $V_{GS} = 0$, and $I_D = 0$ at $V_{GS} = ${sign}${vp}$ V`,
          ],
          [
            1,
            `$V_{GS} = 0.5V_P = ${sign}${vp / 2}$ V: $I_D = I_{DSS}/4 = ${idss / 4}$ mA`,
          ],
          [
            1,
            `$V_{GS} = 0.3V_P = ${sign}${tidy(0.3 * vp)}$ V: $I_D = 0.49 I_{DSS} = ${tidy(0.49 * idss)}$ mA`,
          ],
          [
            1,
            `A parabola through the four points, on the ${p ? "right" : "left"} of the current axis, with names and units`,
          ],
        ],
      };
    },
  ],
  past: {
    test: [],
    final: [
      "acdf5b1d-395c-4d48-a91c-ead116952017",
      "02482d71-6c66-40f9-b550-25e169749c10",
      "995742a7-8590-421e-97eb-2b0d9d2d5ec5",
      "7ff5413d-6b8d-44aa-96da-08237fcedfdd",
      "428a5bde-bcc0-47a8-9f8f-d57e7d18fbd8",
      "d3e07aae-e9df-468f-a931-8d0a55c340a9",
    ],
  },
};
export default lesson;
