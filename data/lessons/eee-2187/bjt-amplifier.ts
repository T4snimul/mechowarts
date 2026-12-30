import {
  dot,
  graph,
  line,
  path,
  resistor,
  text,
  type Draw,
  type Graph,
} from "@/lib/lessons/draw";
import { choice, number, order } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { post, tidy } from "./parts-diodes";
import { around, driven, small, wave } from "./parts-transistors";

/** The voltage of the collector of our circuit, with 7.2 V when it is quiet. */
const plot: Graph = {
  at: [100, 40, 520, 310],
  x: [0, 2],
  y: [0, 16.5],
  xName: "t",
  yName: "V_C (V)",
  yMarks: [
    [15, "15"],
    [7.2, "7.2"],
    [2.8, "2.8"],
  ],
};
const swing = (peak: number) => (t: number) =>
  Math.min(15, Math.max(2.8, 7.2 - peak * Math.sin(2 * Math.PI * t)));

/** The hybrid pi model, with the names of Boylestad. */
const pi: Draw = [
  post(30, 90, { part: "rb" }),
  text(30, 54, "b", { small: true }),
  resistor(36, 90, 144, "r_b", { part: "rb" }),
  dot(180, 90),
  resistor(180, 90, 240, "r_u", { part: "ru" }),
  dot(420, 90),
  line(420, 90, 644, 90),
  post(650, 90),
  text(650, 54, "c", { small: true }),
  resistor(180, 90, 240, "r_π", { down: true, part: "rpi", tone: "action" }),
  text(146, 210, "V_π", { part: "rpi", at: "end", tone: "action" }),
  path("M146 146h16m-8 -8v16M146 270h16", { part: "rpi", tone: "action" }),
  driven(420, 90, 240, "g_mV_π", { part: "gm", tone: "action" }),
  resistor(580, 90, 240, "r_o", { down: true, part: "ro" }),
  dot(580, 90, { part: "ro" }),
  path("M36 330H644"),
  post(30, 330),
  post(650, 330),
  dot(180, 330),
  dot(420, 330),
  dot(580, 330),
  text(300, 362, "e", { small: true }),
];

const parallel = (a: number, b: number) => (a * b) / (a + b);

const lesson: Lesson = {
  id: "bjt-amplifier",
  course: "EEE 2187",
  title: "BJT small signal amplifier",
  topics: [
    "Small signal equivalent circuit models",
    "BJT as an amplifier",
    "BJT DC and AC analysis",
  ],
  chapter: "Bipolar Junction Transistor (BJT)",
  asked:
    "In six of ten finals, for 3 to 6 marks: how a BJT amplifies, or re, Zi, Zo, the gain and the output wave of a circuit. One class test asked for the first part, for 4 marks.",
  recap: "write",
  stages: {
    circuit: {
      label:
        "A common emitter amplifier on 15 volts. 39 and 11 kilohms divide the supply for the base. The collector resistor is 3 kilohms, the emitter resistor 1 kilohm with a capacitor beside it. The input comes through a capacitor to the base, the output leaves through a capacitor from the collector.",
      draw: around({
        supply: "+15 V",
        r1: "39 kΩ",
        r2: "11 kΩ",
        rc: "3 kΩ",
        re: "1 kΩ",
        bypass: "C_E",
        coupled: true,
      }),
    },
    turned: {
      label:
        "Left the input, a small sine wave. Right the output, a much larger sine wave that is upside down.",
      draw: [
        path("M20 200H270M400 200H670", { part: "axes" }),
        path("M20 200v-120M400 200v-150", { part: "axes" }),
        wave(20, 200, 220, 16, { part: "in" }),
        wave(400, 200, 240, 110, { turned: true, part: "out" }),
        text(130, 270, "V_i", { part: "in", tone: "action" }),
        text(520, 350, "V_o", { part: "out", tone: "action" }),
        path("M296 200h70m-14 -9l14 9l-14 9", { part: "axes" }),
      ],
    },
    model: {
      label:
        "The small signal circuit. At the input the bias resistors and beta times re lie side by side to ground. At the output a current source of beta times Ib, ro and RC lie side by side to ground.",
      draw: small({
        bias: "R'",
        input: "βr_e",
        source: "βI_b",
        own: "r_o",
        out: "R_C",
      }),
    },
    swing: {
      label:
        "The voltage of the collector against time. It swings around 7.2 volts. With a small input it is a clean sine wave of 3 volts to each side. With a large input it is cut at 15 volts above and at 2.8 volts below.",
      draw: [
        graph({
          ...plot,
          curves: [
            { f: swing(3), part: "fine", tone: "action" },
            { f: swing(150), part: "clipped", tone: "action", only: true },
          ],
        }),
        path("M100 68H620M100 297H620", { part: "clipped", dashed: true }),
        text(520, 40, "cutoff", { part: "clipped" }),
        text(500, 322, "saturation", { part: "clipped" }),
      ],
    },
    pi: {
      label:
        "The hybrid pi model. From b a small resistance rb leads to an inner point. From there r pi goes down to the emitter, with the voltage V pi across it, and ru goes over to the collector. At the collector a current source of gm times V pi and ro go down to the emitter.",
      draw: pi,
    },
    write: {
      steps: [
        "DC: $I_E$, then $r_e = \\dfrac{26\\text{ mV}}{I_E}$",
        "AC circuit: supply and capacitors shorted",
        "$\\beta r_e$ at the base, $\\beta I_b$ at the collector",
        "$Z_i = R'\\parallel\\beta r_e$, $Z_o = R_C$, $A_v = -R_C/r_e$",
        "The wave: turned over, and cut if too big",
      ],
    },
  },
  scenes: [
    {
      id: "copy",
      title: "A bigger copy",
      lines: [
        {
          say: "Bias a transistor in the middle of its load line, and add a small signal at the base. That is an amplifier.",
          cue: "circuit:in,q,out",
        },
        {
          say: "The coupling capacitors let the signal pass, but they block direct current. So the bias stays as it is.",
          cue: "circuit:in,out",
        },
        {
          say: "When the input rises a little, the base current rises. The collector current rises beta times as much.",
          cue: "circuit:q,ib,ic",
          formula: "\\Delta I_C = \\beta\\,\\Delta I_B",
        },
        {
          say: "Then more voltage is lost in the collector resistor, and the output falls. So the output is bigger, and upside down.",
          cue: "turned",
          formula: "V_C = V_{CC} - I_CR_C",
        },
      ],
    },
    {
      id: "model",
      title: "A model for small signals",
      lines: [
        {
          say: "To calculate the gain, begin with the direct current. The base is at three point three volts.",
          cue: "circuit:r1,r2,base,re,ie",
          formula:
            "I_E \\approx \\dfrac{3.3 - 0.7}{1\\text{ kΩ}} = 2.6\\text{ mA}",
        },
        {
          say: "This current decides how a small signal sees the emitter junction: as a small resistance, called r e.",
          text: "This current decides how a small signal sees the emitter junction: as a small resistance, called $r_e$.",
          cue: "circuit:q,ie",
          formula:
            "r_e = \\dfrac{26\\text{ mV}}{I_E} = \\dfrac{26}{2.6} = 10\\text{ Ω}",
        },
        {
          say: "Now draw the circuit as the signal sees it. The supply and the capacitors are short circuits, so R C also ends at ground.",
          text: "Now draw the circuit as the signal sees it. The supply and the capacitors are short circuits, so $R_C$ also ends at ground.",
          cue: "model:out,bias,ground,in,vo",
          formula: "R' = R_1 \\parallel R_2 = 8.6\\text{ kΩ}",
        },
        {
          say: "From the base, r e looks beta times bigger, because the emitter carries that much more current. Beta is a hundred and twenty here.",
          text: "From the base, $r_e$ looks beta times bigger, because the emitter carries that much more current. Beta is a hundred and twenty here.",
          cue: "model:input,in",
          formula: "\\beta r_e = 120 \\times 10 = 1.2\\text{ kΩ}",
        },
        {
          say: "The collector is a current source, beta times the base current. A large resistance, r o, lies beside it. We often leave it out.",
          text: "The collector is a current source, beta times the base current. A large resistance, $r_o$, lies beside it. We often leave it out.",
          cue: "model:source,own",
          formula: "",
        },
      ],
      stop: {
        question:
          "You change the bias, so that $I_E$ gets twice as big. What happens to $r_e$?",
        say: "You change the bias, so that the emitter current gets twice as big. What happens to r e?",
        choices: [
          "It gets twice as big",
          "It stays the same",
          "It falls to one half",
          "It falls to a quarter",
        ],
        answer: 2,
        because:
          "$r_e = 26\\text{ mV}/I_E$. More current makes the junction steeper, so it resists less, and the gain rises.",
      },
    },
    {
      id: "results",
      title: "Impedances and gain",
      lines: [
        {
          say: "The input impedance is what the signal has to feed. It is the bias resistors, parallel to beta r e.",
          text: "The input impedance is what the signal has to feed. It is the bias resistors, parallel to $\\beta r_e$.",
          cue: "model:in,bias,input",
          formula: "Z_i = 8.6 \\parallel 1.2 = 1.05\\text{ kΩ}",
        },
        {
          say: "For the output impedance, set the input to zero. Then the source is open, and only R C is left.",
          text: "For the output impedance, set the input to zero. Then the source is open, and only $R_C$ is left.",
          cue: "model:vo,out",
          formula: "Z_o = R_C = 3\\text{ kΩ}",
        },
        {
          say: "The gain is R C over r e. The minus sign means that the wave is upside down.",
          text: "The gain is $R_C$ over $r_e$. The minus sign means that the wave is upside down. (Thevenin gives 2.43 mA instead of 2.6, and so a gain of −280. Both are fine.)",
          cue: "model:source,out,vo",
          formula: "A_v = -\\dfrac{R_C}{r_e} = -\\dfrac{3000}{10} = -300",
        },
        {
          say: "If r o is given, put it parallel to R C, in the gain and in the output impedance. With thirty kilo ohms the gain is a little smaller.",
          text: "If $r_o$ is given, put it parallel to $R_C$, in the gain and in the output impedance. With thirty kilo ohms the gain is a little smaller.",
          cue: "model:own,out",
          formula: "A_v = -\\dfrac{R_C \\parallel r_o}{r_e} = -273",
        },
        {
          say: "Without the capacitor at the emitter, R E joins r e. The gain falls to three, but now it hardly depends on the transistor.",
          text: "Without the capacitor at the emitter, $R_E$ joins $r_e$. The gain falls to three, but now it hardly depends on the transistor.",
          cue: "circuit:bypass,re",
          formula:
            "A_v = -\\dfrac{R_C}{r_e + R_E} = -\\dfrac{3000}{1010} \\approx -3",
        },
      ],
    },
    {
      id: "clip",
      title: "Too much signal",
      lines: [
        {
          say: "Ten millivolts at the input become three volts at the output. The collector has room for that.",
          cue: "swing:fine",
          formula: "300 \\times 10\\text{ mV} = 3\\text{ V}",
        },
        {
          say: "With half a volt it would need a hundred and fifty. But it can't rise above the supply, and it can't fall below the emitter.",
          cue: "swing:clipped",
          formula: "300 \\times 0.5\\text{ V} = 150\\text{ V ?}",
        },
        {
          say: "So the wave is cut at cutoff above and at saturation below. The output looks almost like a square wave.",
          cue: "swing:clipped",
          formula: "",
        },
      ],
      stop: {
        question:
          "An amplifier with $V_{CC}$ = 12 V and $V_C$ = 6 V has a gain of −200. The input has a peak of 50 mV. What comes out?",
        say: "An amplifier on twelve volts has its collector at six volts, and a gain of minus two hundred. The input has a peak of fifty millivolts. What comes out?",
        choices: [
          "A clean sine wave with a peak of 10 V",
          "A wave that is cut on both sides",
          "A clean sine wave with a peak of 6 V",
          "A wave that is cut only below",
        ],
        answer: 1,
        because:
          "It would need $200 \\times 0.05 = 10$ V to each side, but there are only 6 V. So both halves are cut.",
      },
    },
    {
      id: "pi",
      title: "The hybrid pi model",
      lines: [
        {
          say: "The hybrid pi model is the same idea with other names. r pi is beta r e. The source is g m times the voltage across it.",
          text: "The hybrid pi model is the same idea with other names. $r_\\pi$ is $\\beta r_e$. The source is $g_m$ times the voltage across it.",
          cue: "pi:rpi,gm",
          formula: "r_\\pi = \\beta r_e \\qquad g_m = \\dfrac{1}{r_e}",
        },
        {
          say: "It adds a small resistance in the base, and a very large one from the collector back to the base. Mostly we leave both out.",
          cue: "pi:rb,ru",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Begin with the direct current, and get r e from it.",
          text: "Begin with the direct current, and get $r_e$ from it.",
          cue: "write:1",
          formula: "",
        },
        {
          say: "Draw the circuit for the signal, with the model of the transistor in it.",
          cue: "write:3",
        },
        {
          say: "Then write down both impedances and the gain.",
          cue: "write:4",
        },
        {
          say: "Draw the input and the output wave with the same time. If the output needs more room than there is, cut it.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const amps = rand.of([1.3, 2, 2.6, 4]);
    const kilo = rand.of([1.5, 2.2, 2.7]);
    const beta = rand.of([80, 100, 150]);
    const re = rand.of([8, 10, 13]);
    const rb = rand.of([10, 12, 15]);
    const rc = rand.of([2, 3.3, 4.7]);
    const ro = rand.of([20, 40, 50]);
    const load = rand.of([2, 3, 4]);
    const into = rand.of([20, 25, 40]);
    const [peak, clean] = rand.of([
      [10, true],
      [15, true],
      [80, false],
      [100, false],
    ] as [number, boolean][]);
    const gain = rand.of([150, 200]);
    const out = (gain * peak) / 1000;
    return [
      number(
        `A common emitter stage has $I_E$ = ${amps} mA and $R_C$ = ${kilo} kΩ. The emitter is on ground for the signal, and $r_o$ is infinite. How big is the size of $A_v$, without its sign?`,
        (kilo * 1000 * amps) / 26,
        "",
        `$r_e = 26/${amps} = ${tidy(26 / amps)}$ Ω, and $A_v = -\\dfrac{${kilo * 1000}}{${tidy(26 / amps)}} = -${tidy((kilo * 1000 * amps) / 26, 0)}$.`,
      ),
      number(
        `$R_1 \\parallel R_2$ is ${rb} kΩ, $\\beta$ = ${beta} and $r_e$ = ${re} Ω. The emitter is on ground for the signal. How big is $Z_i$, in kΩ?`,
        parallel(rb, (beta * re) / 1000),
        "kΩ",
        `$\\beta r_e = ${tidy((beta * re) / 1000)}$ kΩ, and $${rb} \\parallel ${tidy((beta * re) / 1000)} = ${tidy(parallel(rb, (beta * re) / 1000), 3)}$ kΩ.`,
      ),
      number(
        `A stage has $R_C$ = ${rc} kΩ, $r_o$ = ${ro} kΩ and $r_e$ = ${re} Ω, with the emitter on ground for the signal. How big is the size of $A_v$, without its sign?`,
        (1000 * parallel(rc, ro)) / re,
        "",
        `$R_C \\parallel r_o = ${tidy(parallel(rc, ro), 3)}$ kΩ. Divided by ${re} Ω that is ${tidy((1000 * parallel(rc, ro)) / re, 0)}.`,
      ),
      number(
        `A common base stage has an input resistance of ${into} Ω and a load of ${load} kΩ. Take $\\alpha \\approx 1$. How big is its voltage gain?`,
        (load * 1000) / into,
        "",
        `The same current runs through both: $A_v = \\dfrac{I \\times ${load * 1000}}{I \\times ${into}} = ${tidy((load * 1000) / into, 0)}$. It is positive, because common base doesn't turn the wave over.`,
      ),
      choice(
        rand,
        "The capacitor at the emitter breaks, and is now open. What happens?",
        [
          "The gain falls a lot, and the bias stays",
          "The gain rises, and the bias stays",
          "The gain stays, and $I_C$ falls to zero",
          "The gain falls to zero, and $I_C$ stays",
        ],
        "No direct current ran through it, so Q stays. The signal now meets $R_E$ as well: $A_v = -R_C/(r_e + R_E)$. The base sees $\\beta(r_e + R_E)$, so $Z_i$ rises.",
      ),
      choice(
        rand,
        `$V_{CC}$ = 12 V, $V_C$ = 6 V, the emitter is on ground, and $A_v$ = −${gain}. The input is a sine wave with a peak of ${peak} mV. What does the output look like?`,
        clean
          ? [
              `A clean sine wave of ${tidy(out)} V peak, turned over`,
              `A clean sine wave of ${tidy(out)} V peak, not turned over`,
              "A wave that is cut above and below",
              "A clean sine wave of 6 V peak, turned over",
            ]
          : [
              "A wave that is cut above and below",
              `A clean sine wave of ${tidy(out)} V peak, turned over`,
              `A clean sine wave of ${tidy(out)} V peak, not turned over`,
              "A clean sine wave of 6 V peak, turned over",
            ],
        clean
          ? `$${gain} \\times ${peak}$ mV = ${tidy(out)} V. There are 6 V to each side, so nothing is cut. The minus turns the wave over.`
          : `It would need $${gain} \\times ${peak}$ mV = ${tidy(out)} V, but there are only 6 V to each side.`,
      ),
      order(
        rand,
        "How do you find the gain of an amplifier circuit?",
        [
          "Open all capacitors, and find $I_E$",
          "Calculate $r_e$ from $I_E$",
          "Short the supply and the capacitors, and draw the model",
          "Read $V_o/V_i$ from the model",
        ],
        "First the direct current, then the signal. The only thing that goes from one to the other is $r_e$.",
      ),
    ];
  },
  written: [
    (rand) => {
      const rb = rand.of([510, 560, 620]);
      const beta = rand.of([110, 120]);
      const rc = rand.of([2.2, 2.7]);
      const peak = rand.of([5, 8]);
      const ib = 14300 / rb;
      const ie = ((beta + 1) * ib) / 1000;
      const re = 26 / ie;
      const inner = (beta * re) / 1000;
      const gain = (1000 * rc) / re;
      return {
        ask: `The transistor is silicon, with $\\beta$ = ${beta} and $r_o = \\infty$. Find $r_e$, $Z_i$, $Z_o$ and $A_v$. Then draw the output for an input of ${peak} mV peak.`,
        guide: [
          [
            1,
            `$I_B = \\dfrac{15 - 0.7}{${rb}} = ${tidy(ib)}$ µA, and $I_E = ${beta + 1} \\times I_B = ${tidy(ie)}$ mA`,
          ],
          [1, `$r_e = \\dfrac{26}{${tidy(ie)}} = ${tidy(re)}$ Ω`],
          [
            1,
            `$Z_i = ${rb} \\parallel \\beta r_e = ${rb} \\parallel ${tidy(inner)} = ${tidy(parallel(rb, inner))}$ kΩ`,
          ],
          [1, `$Z_o = R_C = ${rc}$ kΩ`],
          [
            1,
            `$A_v = -\\dfrac{${rc * 1000}}{${tidy(re)}} = -${tidy(gain, 0)}$`,
          ],
          [
            1,
            `A sine wave of ${tidy((gain * peak) / 1000, 1)} V peak, turned over. $V_C$ is ${tidy(15 - ((beta * ib) / 1000) * rc, 1)} V, so nothing is cut`,
          ],
        ],
        figure: {
          label: `Fixed bias on 15 volts, with ${rb} kilohms at the base and ${rc} kilohms at the collector, and a capacitor at the input and at the output.`,
          draw: around({
            supply: "+15 V",
            r1: `${rb} kΩ`,
            rc: `${rc} kΩ`,
            coupled: true,
          }),
        },
      };
    },
    () => ({
      ask: "Explain with a circuit how a BJT works as an amplifier. Why is the output of common emitter turned over?",
      guide: [
        [
          1,
          "The circuit: bias resistors, $R_C$, both coupling capacitors, input at the base and output at the collector",
        ],
        [
          1,
          "Biased in the active region, BE forward and BC reverse, with Q near the middle",
        ],
        [
          1,
          "A small change of $I_B$ makes a change of $I_C$ that is $\\beta$ times bigger, and $R_C$ turns it into a voltage",
        ],
        [
          1,
          "$V_C = V_{CC} - I_CR_C$: when the input rises, $I_C$ rises and $V_C$ falls. So it is turned by 180°",
        ],
      ],
    }),
  ],
  past: {
    test: ["60fef458-7372-4ada-a68f-f553d88051a6"],
    final: [
      "ccd3f579-b811-41ef-9e5b-3d918782413c",
      "3ad96a9e-8bb1-407a-9d16-6aa0633344c2",
      "96fc0978-ede9-46cf-b88b-a485b3b63f0c",
      "b6e0d7ca-9076-4102-88b3-f8c60fe1d782",
      "eb9f97c3-3d42-449c-9c88-c24254e40abd",
      "641c2d2b-0ffc-4eeb-a121-99f277f5f578",
    ],
  },
};
export default lesson;
