import {
  arrow,
  capacitor,
  coil,
  dot,
  graph,
  ground,
  line,
  path,
  placeIn,
  resistor,
  text,
  type Draw,
  type Graph,
} from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { amp } from "../mte-2205/parts";
import {
  climbs,
  falls,
  fourFilters,
  plusSide,
  stops,
  tidy,
} from "./parts-opamps";

const plot: Graph = {
  at: [60, 40, 560, 290],
  x: [0, 4],
  y: [0, 1.15],
  yName: "gain",
};
const place = placeIn(plot);
/** A dashed line at a frequency, with its name below the axis. */
const edge = (d: number, gain: number, name: string, part: string): Draw => {
  const [x, y] = place(d, gain);
  return [
    path(`M${x} ${y}V330`, { part, dashed: true }),
    text(x, 362, name, { part }),
  ];
};

/** A high pass and a low pass in a row, each with its own gain. */
const cascade: Draw = [
  text(26, 255, "V_{in}", { part: "in", tone: "action" }),
  capacitor(52, 255, 98, "C", { part: "high" }),
  dot(150, 255, { part: "high" }),
  line(150, 255, 200, 255, { part: "high" }),
  resistor(150, 255, 100, "R", { down: true, other: true, part: "high" }),
  ground(150, 355, { part: "high" }),
  amp(290, 230, { part: "gain1" }),
  path("M200 205H180V90M310 90V230", { part: "gain1" }),
  ground(60, 90, { part: "gain1" }),
  resistor(60, 90, 120, "R_1", { part: "gain1" }),
  resistor(180, 90, 130, "R_F", { part: "gain1" }),
  dot(180, 90, { part: "gain1" }),
  dot(310, 230, { part: "gain1" }),
  line(290, 230, 320, 230, { part: "gain1" }),
  resistor(320, 230, 110, "", { part: "low" }),
  text(382, 268, "R'", { part: "low" }),
  dot(430, 230, { part: "low" }),
  line(430, 230, 470, 230, { part: "low" }),
  capacitor(430, 230, 110, "C'", { down: true, part: "low" }),
  ground(430, 340, { part: "low" }),
  amp(560, 205, { part: "gain2" }),
  path("M470 180H450V90M580 90V205", { part: "gain2" }),
  ground(345, 90, { part: "gain2" }),
  resistor(345, 90, 105, "R_1", { part: "gain2" }),
  resistor(450, 90, 130, "R_F", { part: "gain2" }),
  dot(450, 90, { part: "gain2" }),
  dot(580, 205, { part: "gain2" }),
  line(560, 205, 632, 205, { part: "gain2" }),
  text(658, 205, "V_o", { part: "gain2", tone: "action" }),
];

/** R, L and C in a row, with the output across R or across L and C. */
const resonance = (notch: boolean): Draw => [
  text(40, 80, "V_{in}", { part: "in", tone: "action" }),
  dot(76, 80, { part: "in" }),
  notch
    ? [
        resistor(76, 80, 324, "R", { part: "r" }),
        coil(400, 80, 140, "L", { down: true, part: "lc" }),
        capacitor(400, 220, 100, "C", { down: true, part: "lc" }),
      ]
    : [
        coil(76, 80, 174, "L", { part: "lc" }),
        capacitor(250, 80, 150, "C", { part: "lc" }),
        resistor(400, 80, 240, "R", { down: true, part: "r" }),
      ],
  line(400, 80, 560, 80, { part: "out" }),
  dot(400, 80, { part: "out" }),
  dot(560, 80, { part: "out" }),
  dot(560, 320, { part: "out" }),
  dot(76, 320, { part: "in" }),
  line(76, 320, 560, 320, { part: "in out" }),
  ground(240, 320, { part: "in" }),
  arrow(560, 176, 560, 96, { part: "out" }),
  arrow(560, 226, 560, 304, { part: "out" }),
  text(560, 201, "V_o", { part: "out", tone: "action" }),
];

const twin: Draw = [
  text(38, 155, "V_{in}", { part: "in", tone: "action" }),
  line(74, 155, 120, 155, { part: "in" }),
  path("M120 60V260", { part: "in" }),
  dot(120, 155, { part: "in" }),
  resistor(120, 60, 180, "R", { part: "upper" }),
  resistor(300, 60, 180, "R", { part: "upper" }),
  dot(300, 60, { part: "upper" }),
  capacitor(300, 60, 90, "2C", { down: true, part: "upper" }),
  ground(300, 150, { part: "upper" }),
  capacitor(120, 260, 180, "C", { part: "lower" }),
  capacitor(300, 260, 180, "C", { part: "lower" }),
  dot(300, 260, { part: "lower" }),
  resistor(300, 260, 100, "R/2", { down: true, part: "lower" }),
  ground(300, 360, { part: "lower" }),
  path("M480 60V260", { part: "out" }),
  dot(480, 155, { part: "out" }),
  line(480, 155, 590, 155, { part: "out" }),
  text(626, 155, "V_o", { part: "out", tone: "action" }),
];

const lesson: Lesson = {
  id: "filter-band",
  course: "EEE 2187",
  title: "Band pass and band stop filters",
  topics: ["Filters"],
  asked:
    "Five finals ask it, for 2 to 7 marks: the curve in 2016, a band pass design in 2018, the notch filter in 2021, and in 2022 and 2025 why a band reject filter is needed, and what an all pass filter does. No class test had it.",
  recap: "write",
  stages: {
    band: {
      label:
        "The gain of a band pass filter. It is high between the cut-offs f L and f H, and the centre f C lies between them.",
      draw: [
        graph({
          ...plot,
          curves: [
            {
              f: (d) => climbs(d, 1) * falls(d, 3),
              part: "curve",
              tone: "action",
            },
          ],
        }),
        edge(1, 0.7, "f_L", "low"),
        edge(3, 0.7, "f_H", "high"),
        edge(2, 0.98, "f_C", "centre"),
        arrow(330, 230, 204, 230, { part: "width" }),
        arrow(350, 230, 476, 230, { part: "width" }),
        text(272, 194, "BW", { part: "width", tone: "action" }),
      ],
    },
    cascade: {
      label:
        "A wide band pass filter with two op-amps. A high pass with C and R comes first, a low pass with R prime and C prime second. Each stage has its own R 1 and R F.",
      draw: cascade,
    },
    pass: {
      label:
        "A coil, a capacitor and a resistor in a row. The output is taken across the resistor.",
      draw: resonance(false),
    },
    notch: {
      label:
        "A resistor, a coil and a capacitor in a row. The output is taken across the coil and the capacitor together.",
      draw: resonance(true),
    },
    stop: {
      label:
        "The gain of a band stop filter. It is high for low and for high frequencies, and falls to zero at f N, the frequency that has to go.",
      draw: [
        graph({
          ...plot,
          curves: [{ f: (d) => stops(d, 1, 3), part: "curve", tone: "action" }],
        }),
        edge(1, 0.7, "f_L", "low"),
        edge(3, 0.7, "f_H", "high"),
        text(340, 362, "f_N", { part: "centre" }),
        text(340, 140, "hum", { part: "hum" }),
        arrow(340, 166, 340, 300, { part: "hum" }),
      ],
    },
    four: {
      label:
        "Low pass, high pass, band pass and band stop, each with its ideal and its real curve.",
      draw: fourFilters,
    },
    twin: {
      label:
        "The twin T. The upper T has two resistors R and a capacitor 2 C to ground. The lower T has two capacitors C and a resistor of half R to ground.",
      draw: twin,
    },
    all: {
      label:
        "An all pass filter. The input goes through R 1 to the minus input, with an equal R 1 as feedback, and through R and C to the plus input.",
      draw: plusSide({ net: "all" }),
    },
    phase: {
      label:
        "The phase of an all pass filter over the frequency. It goes from zero to minus 180 degrees, and is minus 90 degrees at the frequency one over two pi R C.",
      draw: [
        graph({
          at: [120, 60, 500, 290],
          x: [0, 4],
          y: [-200, 0],
          yMarks: [
            [-90, "−90°"],
            [-180, "−180°"],
          ],
          curves: [
            {
              f: (d) => (-360 / Math.PI) * Math.atan(10 ** (d - 2)),
              part: "phase",
              tone: "action",
            },
          ],
        }),
        text(134, 26, "phase", { part: "phase", at: "start" }),
        text(626, 92, "f", { part: "phase", at: "end" }),
        path("M370 60V190H120", { part: "corner", dashed: true }),
        text(370, 30, "1/2πRC", { part: "corner" }),
      ],
    },
    which: {
      head: ["", "All pass", "Universal"],
      rows: [
        ["Changes", "the phase", "the gain"],
        ["Outputs", "one", "low, high, band"],
        ["Parts", "one op-amp", "three op-amps"],
        ["Use", "delays", "tones"],
      ],
    },
    write: {
      steps: [
        "Draw the ideal and the real curve",
        "$f_C = \\sqrt{f_Lf_H}$, $Q = \\frac{f_C}{f_H - f_L}$",
        "Wide: high pass and low pass in a row",
        "One frequency: $f_0 = \\frac{1}{2\\pi\\sqrt{LC}}$",
        "Twin T: $f_N = \\frac{1}{2\\pi RC}$",
        "All pass: $\\phi = -2\\tan^{-1}(2\\pi fRC)$",
      ],
    },
  },
  scenes: [
    {
      id: "band",
      title: "Only one band gets through",
      lines: [
        {
          say: "A radio wants one station, without those above and below it. A band pass filter lets one band through, from f L to f H.",
          text: "A radio wants one station, without those above and below it. A band pass filter lets one band through, from $f_L$ to $f_H$.",
          cue: "band:curve,low,high",
        },
        {
          say: "The bandwidth is the distance between both cut-offs. The centre is the root of their product.",
          cue: "band:width,centre",
          formula: "BW = f_H - f_L \\quad f_C = \\sqrt{f_Lf_H}",
        },
        {
          say: "The quality factor Q tells how narrow it is. Below ten we call it a wide band pass, and above ten a narrow one.",
          text: "The quality factor $Q$ tells how narrow it is. Below 10 we call it a wide band pass, and above 10 a narrow one.",
          cue: "band:curve,width,centre",
          formula: "Q = \\dfrac{f_C}{BW}",
        },
        {
          say: "A wide one is a high pass and a low pass in a row. The high pass sets the lower cut-off, and the low pass sets the upper one.",
          cue: "cascade:in,high,low",
          formula:
            "f_L = \\dfrac{1}{2\\pi RC} \\quad f_H = \\dfrac{1}{2\\pi R'C'}",
        },
        {
          say: "Both stages have a gain, and the gains multiply. For a design, choose both capacitors, and find a resistor for each cut-off.",
          cue: "cascade:gain1,gain2",
          formula: "A_{FT} = A_{F1} \\times A_{F2}",
        },
      ],
      stop: {
        question:
          "A band pass has its cut-offs at 250 Hz and 4 kHz. What are its centre and its $Q$?",
        say: "A band pass has its cut-offs at two hundred and fifty hertz and four kilohertz. What are its centre and its quality factor?",
        choices: [
          "1 kHz and 0.27",
          "2.1 kHz and 0.57",
          "1 kHz and 3.75",
          "3.75 kHz and 1",
        ],
        answer: 0,
        because:
          "$\\sqrt{250 \\times 4000} = 1000$ Hz, and $\\frac{1000}{3750} = 0.27$. So it is a wide band pass. The value 2.1 kHz is the plain average.",
      },
    },
    {
      id: "one",
      title: "Only one frequency",
      lines: [
        {
          say: "For one single frequency, use resonance. Put a coil and a capacitor in a row. One frequency makes their reactances equal, and they cancel.",
          cue: "pass:lc",
          formula: "2\\pi f_0L = \\dfrac{1}{2\\pi f_0C}",
        },
        {
          say: "There only the resistor is left, and the whole input is across it. Below and above, the coil or the capacitor stands in the way.",
          cue: "pass:r,out,in",
          formula: "f_0 = \\dfrac{1}{2\\pi\\sqrt{LC}}",
        },
        {
          say: "To pass forty kilohertz, choose one nanofarad. The coil then follows from the formula: about sixteen millihenries.",
          text: "To pass 40 kHz, choose 1 nF. The coil then follows from the formula: about 16 mH.",
          cue: "pass:lc,out",
          formula: "L = \\dfrac{1}{(2\\pi f_0)^2C}",
        },
      ],
    },
    {
      id: "stop",
      title: "Only one band is stopped",
      lines: [
        {
          say: "A band stop, or band reject filter, does the opposite. It weakens one band, and lets all the rest through.",
          cue: "stop:curve,low,high",
        },
        {
          say: "Why do we need it? Hum of fifty hertz gets into the signal of a heart, or into music. It lies in the middle of the signal, and only this hum has to go.",
          text: "Why do we need it? Hum of 50 Hz gets into the signal of a heart, or into music. It lies in the middle of the signal, and only this hum has to go.",
          cue: "stop:hum,centre,curve",
        },
        {
          say: "A wide one is a low pass and a high pass side by side, and an op-amp adds what comes out of them.",
          cue: "four:low,high,stop",
        },
        {
          say: "A very narrow one is called a notch filter. Take the output across the coil and the capacitor. At resonance they cancel, and nothing is left.",
          cue: "notch:lc,out",
          formula: "f_N = \\dfrac{1}{2\\pi\\sqrt{LC}}",
        },
        {
          say: "The twin T does it without a coil. It has two T shapes of resistors and capacitors. At one frequency their outputs cancel.",
          cue: "twin:upper,lower",
          formula: "f_N = \\dfrac{1}{2\\pi RC}",
        },
      ],
      stop: {
        question:
          "A low pass up to 40 Hz and a high pass from 60 Hz are put in a row, to stop 50 Hz. What comes out?",
        say: "A low pass up to forty hertz and a high pass from sixty hertz are put in a row, to stop fifty hertz. What comes out?",
        choices: [
          "Nearly nothing, at any frequency",
          "Everything except 50 Hz",
          "Only 50 Hz",
          "Everything below 40 Hz",
        ],
        answer: 0,
        because:
          "What the first one lets through, the second one stops. For a band stop, they have to stand side by side, and their outputs are added.",
      },
    },
    {
      id: "all",
      title: "All pass and universal",
      lines: [
        {
          say: "An all pass filter lets every frequency through with the same gain. It changes only the phase, so it delays the wave.",
          cue: "all:in,net,amp,out",
          formula: "\\left|\\dfrac{V_o}{V_{in}}\\right| = 1",
        },
        {
          say: "The delay depends on the frequency. At one over two pi R C it is ninety degrees.",
          cue: "phase:phase,corner",
          formula: "\\phi = -2\\tan^{-1}(2\\pi fRC)",
        },
        {
          say: "Long telephone lines delay some frequencies more than others. An all pass filter corrects that.",
          cue: "phase:phase",
        },
        {
          say: "A universal filter gives a low pass, a high pass and a band pass at once. You choose the output you need, for example to shape a tone.",
          cue: "which",
          formula: "",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw the ideal and the real curve, with both cut-offs and the centre.",
          cue: "write:2",
        },
        {
          say: "For a wide band pass, design a high pass and a low pass, and put them in a row.",
          cue: "write:3",
        },
        {
          say: "For one frequency, set both reactances equal. That derives the formula for the band pass, and for the notch.",
          cue: "write:4",
        },
        {
          say: "For a band stop, add why we need it. For the all pass, say that only the phase changes.",
          cue: "write:6",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [a, b] = rand.of([
      [100, 1600],
      [400, 2500],
      [200, 5000],
      [90, 1000],
    ]);
    const centre = Math.sqrt(a * b);
    const [fl, fh] = rand.of([
      [300, 3000],
      [150, 6000],
      [500, 4000],
    ]);
    const r = 1e5 / (2 * Math.PI * fl);
    const r2 = 1e6 / (2 * Math.PI * fh);
    const milli = rand.of([1, 2.5, 5, 10]);
    const nano = rand.of([1, 4.7, 10]);
    const f0 = 1000 / (2 * Math.PI * Math.sqrt(milli * nano));
    const hum = rand.of([50, 60, 400]);
    const c = rand.of([47, 220]);
    const rn = 1e6 / (2 * Math.PI * hum * c);
    const at = rand.of([0.5, 1, 2]);
    const phase = (2 * Math.atan(at) * 180) / Math.PI;
    return [
      number(
        `A band pass filter has its cut-offs at ${a} Hz and ${b} Hz. What is its quality factor $Q$?`,
        centre / (b - a),
        "",
        `$f_C = \\sqrt{${a} \\times ${b}} = ${tidy(centre)}$ Hz and $BW = ${b - a}$ Hz. So $Q = ${tidy(centre / (b - a), 3)}$, and it is a wide band pass.`,
      ),
      number(
        `A wide band pass has to let ${fl} Hz to ${fh} Hz through. In its high pass, $C$ is 10 nF. Which $R$ does the high pass need, in kΩ?`,
        r,
        "kΩ",
        `The high pass sets the lower cut-off: $R = \\frac{1}{2\\pi \\times ${fl} \\times 10^{-8}}$ Ω, and that is ${tidy(r, 3)} kΩ.`,
      ),
      number(
        `A wide band pass has to let ${fl} Hz to ${fh} Hz through. In its low pass, $C'$ is 1 nF. Which $R'$ does the low pass need, in kΩ?`,
        r2,
        "kΩ",
        `The low pass sets the upper cut-off: $R' = \\frac{1}{2\\pi \\times ${fh} \\times 10^{-9}}$ Ω, and that is ${tidy(r2, 3)} kΩ.`,
      ),
      number(
        `A coil of ${milli} mH and a capacitor of ${nano} nF lie in a row. Which frequency passes best to the resistor behind them, in kHz?`,
        f0,
        "kHz",
        `$f_0 = \\frac{1}{2\\pi\\sqrt{LC}} = \\frac{1}{2\\pi\\sqrt{${milli} \\times 10^{-3} \\times ${nano} \\times 10^{-9}}}$ Hz, and that is ${tidy(f0, 3)} kHz.`,
      ),
      number(
        `A twin T filter has to remove ${hum} Hz. Its $C$ is ${c} nF. Which $R$ does it need, in kΩ?`,
        rn,
        "kΩ",
        `$R = \\frac{1}{2\\pi f_NC} = \\frac{1}{2\\pi \\times ${hum} \\times ${c} \\times 10^{-9}}$ Ω, and that is ${tidy(rn, 3)} kΩ.`,
      ),
      choice(
        rand,
        `A sine goes through an all pass filter at ${at === 1 ? "" : `${at} times `}the frequency $\\frac{1}{2\\pi RC}$. What comes out?`,
        [
          `The same height, ${Math.round(phase)}° later`,
          `0.707 of the height, ${Math.round(phase)}° later`,
          `The same height, ${Math.round(phase / 2)}° later`,
          "The same height, at the same time",
        ],
        `The gain is 1 for every frequency. The phase is $-2\\tan^{-1}(${at}) = -${tidy(phase, 3)}°$.`,
      ),
      sort(
        rand,
        "Which filter does each job?",
        {
          "Band pass": ["Pick one radio station", "Keep 300 Hz to 3 kHz"],
          "Band stop": ["Remove 50 Hz hum from the signal of a heart"],
          "All pass": ["Correct the delay of a telephone line"],
          Universal: ["Switch between low, high and band pass"],
        },
        "Ask what may pass, and whether the gain or only the phase has to change.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [fl, fh] = rand.of([
        [200, 4000],
        [100, 5000],
        [250, 10000],
      ]);
      const r = 1e8 / (2 * Math.PI * fl) / 1000;
      const r2 = 1e8 / (2 * Math.PI * fh) / 1000;
      return {
        ask: `Design a band pass filter with a lower cut-off of ${fl} Hz, an upper cut-off of ${fh / 1000} kHz, and a gain of 4 in the pass band. Find its centre frequency and its quality factor.`,
        guide: [
          [
            1,
            `High pass first, for ${fl} Hz: with $C$ = 10 nF, $R = \\frac{1}{2\\pi f_LC}$ = ${tidy(r, 3)} kΩ`,
          ],
          [
            1,
            `Low pass behind it, for ${fh / 1000} kHz: with $C'$ = 10 nF, $R' = \\frac{1}{2\\pi f_HC'}$ = ${tidy(r2, 3)} kΩ`,
          ],
          [
            1,
            "A gain of 2 in each stage: $1 + \\frac{R_F}{R_1} = 2$, so $R_F = R_1$ = 10 kΩ. The circuit with its values",
          ],
          [
            1,
            `$f_C = \\sqrt{${fl} \\times ${fh}} = ${tidy(Math.sqrt(fl * fh))}$ Hz, $Q = \\frac{${tidy(Math.sqrt(fl * fh))}}{${fh - fl}} = ${tidy(Math.sqrt(fl * fh) / (fh - fl), 3)}$`,
          ],
        ],
        figure: { label: "The band pass filter.", draw: cascade },
      };
    },
    () => ({
      ask: "What is a band reject filter, and why is it needed? Derive the notch frequency of a filter with R, L and C.",
      guide: [
        [
          1,
          "It weakens the frequencies between $f_L$ and $f_H$, and passes all others. The curve",
        ],
        [
          1,
          "It is needed when a disturbance lies in the middle of the signal, such as 50 Hz hum in the signal of a heart or in audio",
        ],
        [
          1,
          "Output across L and C: $\\frac{V_o}{V_{in}} = \\frac{j(\\omega L - 1/\\omega C)}{R + j(\\omega L - 1/\\omega C)}$",
        ],
        [
          1,
          "It is zero when $\\omega_0L = \\frac{1}{\\omega_0C}$. So $f_N = \\frac{1}{2\\pi\\sqrt{LC}}$",
        ],
      ],
      figure: { label: "The notch filter.", draw: resonance(true) },
    }),
  ],
  past: {
    test: [],
    final: [
      "c30348c0-8cba-4261-b053-01c22c1ff5dc",
      "d5628d76-74a8-425e-9ec3-8f0b1ab192e9",
      "500a2403-9f7d-44b4-9e44-70be04f393c3",
      "3c6dfcdc-08f9-4b23-879d-b75f0b48ec88",
      "ed0df70d-e316-478f-8268-d92d21c02670",
      "ce3e8513-4e7f-4a77-ba2c-d1b75ade1e5f",
    ],
  },
};
export default lesson;
