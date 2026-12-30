import {
  chain,
  dot,
  graph,
  path,
  placeIn,
  text,
  type Graph,
} from "@/lib/lessons/draw";
import { choice, number, order } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { tidy } from "./parts-diodes";
import { around, small, twoPort } from "./parts-transistors";

/** The JFET of the last lessons: 9 mA and −6 V, with Q at −2 V and 4 mA. */
const plot: Graph = {
  at: [50, 50, 540, 290],
  x: [-7, 1],
  y: [0, 10],
  xMarks: [
    [-6, "−6"],
    [-2, "−2"],
  ],
};
const at = placeIn(plot);
const [q, corner, end] = [at(-2, 4), at(-0.6, 4), at(-0.6, 6.8)];

const parallel = (a: number, b: number) => (a * b) / (a + b);

const lesson: Lesson = {
  id: "fet-amplifier",
  course: "EEE 2187",
  title: "FET amplifiers and their stages",
  topics: [
    "FET DC and AC analysis",
    "Multistage Amplifier",
    "Loading effect in Amplifier",
  ],
  chapter: "FET Family",
  asked:
    "In three of ten finals, 2016, 2017 and 2020: Zi, Zo, gm and the gain of a circuit for 5 marks, the AC equivalent circuit for 2, or the link between mu and gm for 2. Stages of FETs have not been asked.",
  recap: "write",
  stages: {
    slope: {
      label:
        "The transfer curve of the JFET, with the point Q at minus 2 volts and 4 milliamperes. A tangent touches the curve there. A small triangle shows the change of the gate voltage and the change of the drain current. Another tangent at 0 volts is steeper.",
      draw: [
        graph({
          ...plot,
          curves: [
            {
              f: (v) => 9 * (1 + v / 6) ** 2,
              from: -6,
              to: 0,
              part: "curve",
              tone: "action",
            },
            { f: (v) => 4 + 2 * (v + 2), from: -4, to: 0.6, part: "tangent" },
            {
              f: (v) => 9 + 3 * v,
              from: -3,
              to: 0.3,
              part: "steep",
              only: true,
              dashed: true,
            },
          ],
        }),
        path(`M${q.join(" ")}H${corner[0]}V${end[1]}`, {
          part: "tangent",
          dashed: true,
        }),
        text((q[0] + corner[0]) / 2 + 8, corner[1] + 24, "ΔV_{GS}", {
          part: "tangent",
          small: true,
        }),
        text(at(0, 0)[0] + 14, at(0, 5.3)[1], "ΔI_D", {
          part: "tangent",
          at: "start",
          small: true,
        }),
        dot(...q, { part: "q" }),
        text(q[0] - 14, q[1] - 20, "Q", { part: "q", at: "end" }),
        text(at(0, 0)[0] - 16, 34, "I_D", { at: "end" }),
        text(at(0, 0)[0] + 16, 372, "V_{GS} (V)"),
        dot(...at(0, 9), { part: "steep", only: true }),
        text(at(-0.7, 0)[0], at(0, 8.7)[1], "g_{m0}", {
          part: "steep",
          only: true,
          at: "end",
        }),
      ],
    },
    ratios: {
      head: ["Name", "Kept still", "Ratio"],
      rows: [
        ["$g_m$", "$V_{DS}$", "$\\Delta I_D / \\Delta V_{GS}$"],
        ["$r_d$", "$V_{GS}$", "$\\Delta V_{DS} / \\Delta I_D$"],
        ["$\\mu$", "$I_D$", "$\\Delta V_{DS} / \\Delta V_{GS}$"],
      ],
    },
    circuit: {
      label:
        "A common source amplifier with self bias on 20 volts. The gate goes to ground through 1 megohm. The drain resistor is 2 kilohms, the source resistor 500 ohms with a capacitor beside it. The input comes through a capacitor to the gate, the output leaves through a capacitor from the drain.",
      draw: around({
        supply: "+20 V",
        r2: "1 MΩ",
        rc: "2 kΩ",
        re: "500 Ω",
        bypass: "C_S",
        coupled: true,
        device: "jfet",
      }),
    },
    model: {
      label:
        "The small signal circuit. RG lies between the input and ground, and the gate ends open. At the output a current source of gm times Vgs, rd and RD lie side by side to ground.",
      draw: small({
        bias: "R_G",
        source: "g_mV_{gs}",
        own: "r_d",
        out: "R_D",
        names: ["g", "d", "s"],
      }),
    },
    port: {
      label:
        "One stage between a signal source and a load. Its input is a resistance Zi, its output a voltage source with the resistance Zo in front of it. The load RL is the input of the next stage.",
      draw: twoPort,
    },
    pair: {
      label:
        "A sensor feeds a FET stage with a gain of minus 4, and that one feeds a BJT stage with a gain of minus 300.",
      draw: chain(["sensor", ["FET", "−4"], ["BJT", "−300"], "load"], {
        gap: 34,
      }),
    },
    write: {
      steps: [
        "$g_{m0} = 2I_{DSS}/|V_P|$, then $g_m$ at Q",
        "AC circuit: gate open, $g_mV_{gs}$, $r_d$, $R_D$",
        "$Z_i = R_G$ and $Z_o = R_D \\parallel r_d$",
        "$A_v = -g_m(R_D \\parallel r_d)$",
        "Stages: the next $Z_i$ is the load",
      ],
    },
  },
  scenes: [
    {
      id: "slope",
      title: "How strong is the gate?",
      lines: [
        {
          say: "A FET amplifies like a BJT. A small signal moves the gate voltage, and the drain current follows.",
          cue: "circuit:in,q,id",
        },
        {
          say: "How much it follows is called the transconductance, g m. It is the slope of the transfer curve at Q.",
          text: "How much it follows is called the transconductance, $g_m$. It is the slope of the transfer curve at Q.",
          cue: "slope:curve,tangent,q",
          formula: "g_m = \\dfrac{\\Delta I_D}{\\Delta V_{GS}}",
        },
        {
          say: "A JFET is steepest at zero volts. For our nine milliamperes and minus six volts, that is three millisiemens.",
          cue: "slope:curve,steep",
          formula:
            "g_{m0} = \\dfrac{2I_{DSS}}{|V_P|} = \\dfrac{18}{6} = 3\\text{ mS}",
        },
        {
          say: "At our Q, minus two volts, two thirds of that are left.",
          cue: "slope:curve,tangent,q",
          formula:
            "g_m = g_{m0}\\left(1 - \\dfrac{V_{GS}}{V_P}\\right) = 2\\text{ mS}",
        },
        {
          say: "Two more ratios belong to a FET: the drain resistance, and the amplification factor, mu. Multiply the first two, and you get the third.",
          cue: "ratios",
          formula: "\\mu = g_mr_d",
        },
      ],
      stop: {
        question:
          "A JFET has $g_{m0}$ = 4 mS and $V_P$ = −4 V. How big is $g_m$ at $V_{GS}$ = −1 V?",
        say: "A JFET has a g m zero of four millisiemens, and a pinch off voltage of minus four volts. How big is g m at minus one volt?",
        choices: ["1 mS", "2.25 mS", "5 mS", "3 mS"],
        answer: 3,
        because:
          "$4\\left(1 - \\dfrac{1}{4}\\right) = 3$ mS. There is no square here. The current has the square, and $g_m$ is its slope.",
      },
    },
    {
      id: "gain",
      title: "The amplifier",
      lines: [
        {
          say: "This is self bias with three capacitors. The one at the source holds it still. So for the signal, the source is on ground.",
          cue: "circuit:in,out,bypass",
          formula: "",
        },
        {
          say: "Now draw it as the signal sees it. The gate is open, so only the gate resistor lies at the input.",
          cue: "model:in,bias,input",
          formula: "Z_i = R_G = 1\\text{ MΩ}",
        },
        {
          say: "At the output, R D and r d lie side by side. r d is fifty kilo ohms here, so it hardly counts.",
          text: "At the output, $R_D$ and $r_d$ lie side by side. $r_d$ is fifty kilo ohms here, so it hardly counts.",
          cue: "model:own,out,vo",
          formula: "Z_o = R_D \\parallel r_d = 1.92\\text{ kΩ}",
        },
        {
          say: "The current source draws its current out of ground, up through R D. So the output is upside down, as in common emitter.",
          text: "The current source draws its current out of ground, up through $R_D$. So the output is upside down, as in common emitter.",
          cue: "model:source,out,vo",
          formula: "A_v \\approx -g_mR_D = -2 \\times 2 = -4",
        },
        {
          say: "Without the capacitor, the source moves along with the gate. Less signal is left between them, and here the gain falls to one half.",
          cue: "circuit:bypass,re,q",
          formula:
            "A_v \\approx -\\dfrac{g_mR_D}{1 + g_mR_S} = -\\dfrac{4}{2} = -2",
        },
        {
          say: "Four is not much. A BJT gave us three hundred. We take a FET because of its input impedance.",
          cue: "circuit:in,r2,q",
          formula: "",
        },
      ],
    },
    {
      id: "stages",
      title: "Stages and loading",
      lines: [
        {
          say: "FET stages also follow each other. The input of the next stage is the load, and it makes a divider with the output impedance.",
          cue: "port:inner,zo,load",
          formula: "V_o = AV_i\\,\\dfrac{R_L}{Z_o + R_L}",
        },
        {
          say: "If the next stage is a FET, it has a mega ohm. Hardly anything is lost, and two stages give sixteen.",
          cue: "port:load,vo",
          formula: "\\dfrac{1000}{2 + 1000} = 0.998",
        },
        {
          say: "If it is a BJT, it has perhaps one kilo ohm. Then two thirds of the voltage are lost. That is the loading effect.",
          cue: "port:zo,load,vo",
          formula: "\\dfrac{1}{2 + 1} = \\dfrac{1}{3}",
        },
        {
          say: "Still, this is a good pair. The FET takes a weak signal without loading the sensor, and the BJT gives the gain.",
          cue: "pair:2,3",
          formula: "(-4) \\times \\dfrac{1}{3} \\times (-300) = 400",
        },
      ],
      stop: {
        question:
          "A sensor has an inner resistance of 100 kΩ. It feeds a FET stage with $Z_i$ = 1 MΩ. How much of its voltage arrives?",
        say: "A sensor has an inner resistance of a hundred kilo ohms. It feeds a FET stage with an input of one mega ohm. How much of its voltage arrives?",
        choices: ["About 9%", "About 91%", "About 50%", "About 1%"],
        answer: 1,
        because:
          "$\\dfrac{1000}{100 + 1000} = 0.91$. Into a BJT stage with 1 kΩ only 1% would arrive.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Find Q first. Then get g m from it.",
          text: "Find Q first. Then get $g_m$ from it.",
          cue: "write:1",
          formula: "",
        },
        {
          say: "Draw the circuit for the signal, with an open gate.",
          cue: "write:2",
        },
        {
          say: "Write down both impedances and the gain. Don't forget the minus.",
          cue: "write:4",
        },
        {
          say: "If a paper asks for the link between mu and g m, write down the three ratios. The drain current cancels out.",
          text: "If a paper asks for the link between $\\mu$ and $g_m$, write down the three ratios. The drain current cancels out.",
          cue: "ratios",
          formula:
            "\\dfrac{\\Delta I_D}{\\Delta V_{GS}} \\times \\dfrac{\\Delta V_{DS}}{\\Delta I_D} = \\dfrac{\\Delta V_{DS}}{\\Delta V_{GS}}",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [most, pinch] = rand.of([
      [8, 4],
      [10, 5],
      [12, 6],
      [6, 3],
    ]);
    const share = rand.of([0.25, 0.4, 0.5]);
    const gm = (2 * most * (1 - share)) / pinch;
    const slope = rand.of([1.5, 2.5, 3]);
    const rd = rand.of([2.2, 3.3, 4.7]);
    const own = rand.of([25, 40, 50]);
    const rs = rand.of([0.4, 0.8, 1]);
    const into = rand.of([1, 1.5, 2]);
    const out = rand.of([3, 4, 5]);
    const inner = rand.of([200, 250, 500]);
    const mega = rand.of([1, 2]);
    return [
      number(
        `An n-channel JFET has $I_{DSS}$ = ${most} mA and $V_P$ = −${pinch} V. How big is $g_m$ at $V_{GS}$ = −${tidy(share * pinch)} V, in mS?`,
        gm,
        "mS",
        `$g_{m0} = \\dfrac{2 \\times ${most}}{${pinch}} = ${tidy((2 * most) / pinch)}$ mS, and $g_m = ${tidy((2 * most) / pinch)}\\left(1 - \\dfrac{${tidy(share * pinch)}}{${pinch}}\\right) = ${tidy(gm)}$ mS.`,
      ),
      number(
        `A common source stage has $g_m$ = ${slope} mS, $R_D$ = ${rd} kΩ and $r_d$ = ${own} kΩ. The source is on ground for the signal. How big is the size of $A_v$, without its sign?`,
        slope * parallel(rd, own),
        "",
        `$R_D \\parallel r_d = ${tidy(parallel(rd, own), 3)}$ kΩ, and $${slope} \\times ${tidy(parallel(rd, own), 3)} = ${tidy(slope * parallel(rd, own))}$. mS times kΩ is 1.`,
      ),
      number(
        `A FET has $g_m$ = ${slope} mS and $r_d$ = ${own} kΩ. How big is its amplification factor $\\mu$?`,
        slope * own,
        "",
        `$\\mu = g_mr_d = ${slope} \\times ${own} = ${tidy(slope * own)}$. No stage with this FET can have more gain than that.`,
      ),
      number(
        `A common source stage has $g_m$ = ${slope} mS, $R_D$ = ${rd} kΩ, and $R_S$ = ${rs} kΩ without a capacitor. $r_d$ is very large. How big is the size of $A_v$, without its sign?`,
        (slope * rd) / (1 + slope * rs),
        "",
        `$\\dfrac{g_mR_D}{1 + g_mR_S} = \\dfrac{${tidy(slope * rd)}}{1 + ${tidy(slope * rs)}} = ${tidy((slope * rd) / (1 + slope * rs))}$.`,
      ),
      number(
        `A FET stage has a gain of −6 without a load, and $Z_o$ = ${out} kΩ. It feeds a BJT stage with $Z_i$ = ${into} kΩ. How big is the size of its gain now?`,
        (6 * into) / (out + into),
        "",
        `$6 \\times \\dfrac{${into}}{${out} + ${into}} = ${tidy((6 * into) / (out + into))}$. The BJT stage loads it.`,
      ),
      choice(
        rand,
        `A sensor with an inner resistance of ${inner} kΩ gives a very weak signal. Which first stage is best?`,
        [
          `Common source, with $R_G$ = ${mega} MΩ`,
          "Common emitter, with $Z_i$ = 1 kΩ",
          "Common base, with $Z_i$ = 20 Ω",
          "Common emitter, with $Z_i$ = 5 kΩ",
        ],
        `The sensor and $Z_i$ are a divider. The FET stage gets ${tidy((100 * mega * 1000) / (mega * 1000 + inner), 0)}% of the signal. All the others get less than 3%.`,
      ),
      choice(
        rand,
        "The bias of a JFET stage moves, and $V_{GS}$ gets closer to $V_P$. What happens to the gain?",
        [
          "It gets smaller, because $g_m$ falls",
          "It gets bigger, because $g_m$ rises",
          "It stays, because $R_D$ stays",
          "It gets smaller, because $r_d$ falls",
        ],
        "The transfer curve is flat near $V_P$, and $g_m$ is its slope. At $V_P$ it is zero.",
      ),
      order(
        rand,
        "How do you find the gain of a JFET circuit?",
        [
          "Find $V_{GS}$ at Q, with the capacitors open",
          "Calculate $g_m$ from it",
          "Draw the circuit for the signal, with an open gate",
          "Multiply $g_m$ by the resistance at the drain",
        ],
        "First the direct current, then the signal, as with a BJT. There the link was $r_e$, and here it is $g_m$.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [most, pinch, bias] = rand.of([
        [10, 4, 1],
        [12, 6, 3],
        [8, 4, 2],
      ]);
      const rd = rand.of([1.5, 1.8]);
      const rs = {
        1: rand.of([180]),
        2: rand.of([1000]),
        3: rand.of([1000]),
      }[bias]!;
      const top = (2 * most) / pinch;
      const gm = top * (1 - bias / pinch);
      return {
        ask: `The JFET has $I_{DSS}$ = ${most} mA and $V_P$ = −${pinch} V, and Q lies at $V_{GS}$ = −${bias} V. Leave out $r_d$. Find $g_m$, $Z_i$, $Z_o$ and $A_v$.`,
        guide: [
          [
            2,
            `$g_{m0} = \\dfrac{2 \\times ${most}}{${pinch}} = ${tidy(top)}$ mS, and $g_m = ${tidy(top)}\\left(1 - \\dfrac{${bias}}{${pinch}}\\right) = ${tidy(gm)}$ mS`,
          ],
          [
            1,
            "The circuit for the signal: $R_G$ at the input, the gate open, $g_mV_{gs}$ and $R_D$ to ground",
          ],
          [1, `$Z_i = R_G = 1$ MΩ and $Z_o = R_D = ${rd}$ kΩ`],
          [
            1,
            `$A_v = -g_mR_D = -${tidy(gm)} \\times ${rd} = -${tidy(gm * rd)}$. $C_S$ shorts $R_S$, so it isn't in the gain`,
          ],
        ],
        figure: {
          label: `A common source amplifier with self bias on 18 volts: 1 megohm at the gate, ${rd} kilohms at the drain, ${rs} ohms at the source with a capacitor beside it.`,
          draw: around({
            supply: "+18 V",
            r2: "1 MΩ",
            rc: `${rd} kΩ`,
            re: `${rs} Ω`,
            bypass: "C_S",
            coupled: true,
            device: "jfet",
          }),
        },
      };
    },
    (rand) => {
      const gm = rand.of([2, 2.5, 3]);
      const own = rand.of([20, 40, 60]);
      return {
        ask: `Show that $\\mu = g_mr_d$ for a FET. How big is $\\mu$ for $g_m$ = ${gm} mS and $r_d$ = ${own} kΩ?`,
        guide: [
          [
            1,
            "$\\mu = \\dfrac{\\Delta V_{DS}}{\\Delta V_{GS}} = \\dfrac{\\Delta V_{DS}}{\\Delta I_D} \\times \\dfrac{\\Delta I_D}{\\Delta V_{GS}} = r_dg_m$",
          ],
          [
            1,
            `$\\mu = ${gm}\\text{ mS} \\times ${own}\\text{ kΩ} = ${tidy(gm * own)}$, without a unit`,
          ],
        ],
      };
    },
  ],
  past: {
    test: [],
    final: [
      "13c1b283-2c2b-42d2-baa9-ee06c172c50a",
      "5f0c736f-9dfe-4d0d-89dd-12278fd2d509",
      "6e85d9d4-ac7f-43ea-8812-0716b7a00e16",
    ],
  },
};
export default lesson;
