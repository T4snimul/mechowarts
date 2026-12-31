import {
  arrow,
  dot,
  graph,
  line,
  placeIn,
  resistor,
  text,
  type Draw,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { capacitor, coil, mains, tidy } from "./parts-eee1287-b";

const L = 0.1;
const C = 10e-6;
/** The current of 5 V through R, 100 mH and 10 µF in series, in amperes. */
const current = (r: number) => (f: number) => {
  const w = 2 * Math.PI * f;
  return 5 / Math.hypot(r, w * L - 1 / (w * C));
};

const series = ([volts, ohms, henry, farad]: string[]): Draw => [
  mains(110, 90, 240, volts, { part: "source" }),
  resistor(110, 90, 190, ohms, { part: "r" }),
  coil(300, 90, 210, henry, { part: "l" }),
  capacitor(510, 90, 240, farad, { down: true, part: "c" }),
  line(110, 330, 510, 330),
];

const reactance = {
  at: [80, 40, 530, 300] as [number, number, number, number],
  x: [0, 400] as [number, number],
  y: [0, 260] as [number, number],
};
const peak = {
  at: [110, 50, 500, 290] as [number, number, number, number],
  x: [110, 220] as [number, number],
  y: [0, 0.55] as [number, number],
};
const at = placeIn(peak);
const half = 0.5 / Math.SQRT2;

const lesson: Lesson = {
  id: "ac-resonance",
  course: "EEE 1287",
  title: "Resonance in series and in parallel",
  topics: ["Resonance"],
  asked:
    "No paper of our bank has asked for it yet. It is in the syllabus, and the lecture compares series and parallel resonance. So the lesson is short, for about 3 to 5 marks.",
  recap: "write",
  stages: {
    series: {
      label:
        "A source of 5 volts feeds 10 ohms, 100 millihenries and 10 microfarads in one loop.",
      draw: series(["5 V", "10 Ω", "100 mH", "10 µF"]),
    },
    reactance: {
      label:
        "Reactance against frequency. That of the coil climbs in a straight line from zero. That of the capacitor falls steeply and then flattens. They cross at 100 ohms, at the frequency f 0.",
      draw: [
        graph({
          ...reactance,
          xName: "f",
          yName: "X",
          xMarks: [[159.2, "f_0"]],
          curves: [
            { f: (f) => 2 * Math.PI * f * L, part: "l", tone: "action" },
            {
              f: (f) => 1 / (2 * Math.PI * f * C),
              from: 55,
              part: "c",
            },
          ],
        }),
        line(
          ...placeIn(reactance)(159.2, 100),
          ...placeIn(reactance)(159.2, 0),
          { part: "cross", dashed: true },
        ),
        dot(...placeIn(reactance)(159.2, 100), { part: "cross" }),
        text(540, 60, "X_L", { part: "l", tone: "action", at: "end" }),
        text(220, 90, "X_C", { part: "c", at: "start" }),
      ],
    },
    peak: {
      label:
        "The current against the frequency. With 10 ohms it has a sharp peak of half an ampere at 159 hertz. At 0.35 amperes, the curve is 16 hertz wide. With 30 ohms the hump is low and wide.",
      draw: [
        graph({
          ...peak,
          xName: "f",
          yName: "I",
          yMarks: [
            [0.5, "I_m"],
            [half, "0.707"],
          ],
          xMarks: [[159.2, "f_0"]],
          curves: [
            { f: current(10), part: "sharp", tone: "action" },
            { f: current(30), part: "flat", dashed: true },
          ],
        }),
        line(...at(110, half), ...at(151.4, half), {
          part: "width",
          dashed: true,
          tone: "soft",
        }),
        line(...at(151.4, half), ...at(167.3, half), { part: "width" }),
        dot(...at(151.4, half), { part: "width" }),
        dot(...at(167.3, half), { part: "width" }),
        text(400, 154, "bandwidth", { part: "width", at: "start" }),
        text(396, 76, "10 Ω", { part: "sharp", tone: "action", at: "start" }),
        text(334, 288, "30 Ω", { part: "flat" }),
      ],
    },
    parallel: {
      label:
        "A source with a resistor, a coil and a capacitor side by side. At resonance, a large current goes round between the coil and the capacitor.",
      draw: [
        mains(110, 80, 250, "V", { part: "source" }),
        line(110, 80, 540, 80),
        line(110, 330, 540, 330),
        [240, 390].map((x) => [dot(x, 80), dot(x, 330)]),
        resistor(240, 80, 250, "R", { down: true, part: "r" }),
        coil(390, 80, 250, "L", { down: true, part: "l tank" }),
        capacitor(540, 80, 250, "C", { down: true, part: "c tank" }),
        arrow(430, 110, 500, 110, { part: "tank", tone: "action" }),
        arrow(500, 300, 430, 300, { part: "tank", tone: "action" }),
        arrow(140, 80, 195, 80, { part: "source" }),
        text(168, 46, "I", { part: "source" }),
      ],
    },
    compare: {
      head: ["At $f_0$", "Series", "Parallel"],
      rows: [
        ["Impedance", "smallest, R", "greatest, R"],
        ["Source current", "greatest", "smallest"],
        ["Power factor", "1", "1"],
        ["Grows by Q", "voltage of L and C", "current of L and C"],
        ["Also called", "acceptor", "rejector"],
        ["Used in", "tuning a radio", "filters, oscillators"],
      ],
    },
    write: {
      steps: [
        "Resonance: $X_L = X_C$, V and I in step, power factor 1",
        "$f_0 = \\dfrac{1}{2\\pi\\sqrt{LC}}$",
        "Series: Z smallest, I greatest. Parallel: the opposite",
        "Series: $Q = \\dfrac{2\\pi f_0L}{R}$ and $V_L = V_C = QV$",
        "Bandwidth $= \\dfrac{f_0}{Q}$",
      ],
    },
  },
  scenes: [
    {
      id: "cross",
      title: "One special frequency",
      lines: [
        {
          say: "Push a swing in its own rhythm, and small pushes make it go high. A circuit with a coil and a capacitor has such a rhythm too.",
          cue: "series:l,c",
        },
        {
          say: "Raise the frequency of the source. The reactance of the coil grows, and the reactance of the capacitor falls.",
          cue: "reactance:l,c",
          formula: "X_L = 2\\pi fL,\\quad X_C = \\dfrac{1}{2\\pi fC}",
        },
        {
          say: "At one frequency they are equal. That is resonance.",
          cue: "reactance:cross",
          formula: "2\\pi f_0L = \\dfrac{1}{2\\pi f_0C}",
        },
        {
          say: "Solve it for the frequency. The resistance is not in it.",
          cue: "reactance:cross",
          formula: "f_0 = \\dfrac{1}{2\\pi\\sqrt{LC}}",
        },
        {
          say: "Here the coil has a hundred millihenries, and the capacitor ten microfarads. That gives one hundred and fifty nine hertz.",
          cue: "series:l,c",
          formula:
            "f_0 = \\dfrac{1}{2\\pi\\sqrt{0.1 \\times 10^{-5}}} = 159\\text{ Hz}",
        },
      ],
    },
    {
      id: "series",
      title: "Series resonance",
      lines: [
        {
          say: "In series, the two reactances cancel. Only R is left, so the impedance is as small as it can be.",
          cue: "series:r,l,c",
          formula: "Z = R + j(X_L - X_C) = R",
        },
        {
          say: "So the current is at its greatest, and in step with the voltage. The power factor is one.",
          cue: "peak:sharp",
          formula: "I = \\dfrac VR = \\dfrac{5}{10} = 0.5\\text{ A}",
        },
        {
          say: "But the coil still has its one hundred ohms. Half an ampere makes fifty volts across it, ten times the source!",
          cue: "series:l",
          formula: "V_L = 0.5 \\times 100 = 50\\text{ V}",
        },
        {
          say: "This factor of ten is the quality factor Q. The capacitor has the same voltage, in the opposite direction.",
          cue: "series:l,c",
          formula: "Q = \\dfrac{2\\pi f_0L}{R} = \\dfrac{100}{10} = 10",
        },
      ],
      stop: {
        question:
          "A series circuit works above its resonant frequency. How does it behave?",
        choices: [
          "Like a pure resistor, with a power factor of one",
          "Like a capacitor with a resistor, so its current leads",
          "Like an open circuit, so no current flows",
          "Like a coil with a resistor, so its current lags",
        ],
        answer: 3,
        because:
          "Above $f_0$ the coil's reactance is the larger one. Below $f_0$ the capacitor wins, and the current leads.",
      },
    },
    {
      id: "width",
      title: "Sharp or flat",
      lines: [
        {
          say: "How narrow is the peak? Look where the current has fallen to zero point seven of its greatest value. There the power is half.",
          cue: "peak:sharp,width",
          formula: "\\left(\\dfrac{1}{\\sqrt2}\\right)^2 = \\dfrac12",
        },
        {
          say: "The distance between these two points is the bandwidth. A high Q means a narrow band.",
          cue: "peak:width",
          formula:
            "\\text{BW} = \\dfrac{f_0}{Q} = \\dfrac{159}{10} = 15.9\\text{ Hz}",
        },
        {
          say: "More resistance makes it low and wide. That is why a radio needs a coil with little resistance, to pick only one station.",
          cue: "peak:sharp,flat",
          formula: "\\text{BW} = \\dfrac{R}{2\\pi L}",
        },
      ],
    },
    {
      id: "parallel",
      title: "Parallel resonance",
      lines: [
        {
          say: "Now side by side. At the same frequency, the coil and the capacitor take equal currents in opposite directions.",
          cue: "parallel:l,c",
          formula: "I_L + I_C = 0",
        },
        {
          say: "They pass the current round between themselves. The source has to feed only R, so its current is smallest.",
          cue: "parallel:tank,source,r",
          formula: "Z = R\\ \\text{(greatest)}",
        },
        {
          say: "This table is what an exam would ask for.",
          cue: "compare",
          formula: "",
        },
      ],
      stop: {
        question:
          "A filter in series with a line has to stop one frequency. Which circuit do you take?",
        choices: [
          "A series circuit of L and C, because its Z is smallest at $f_0$",
          "A parallel circuit of L and C, because its Z is greatest at $f_0$",
          "A resistor, because it is the same for every frequency",
          "A single coil, because it stops only one frequency",
        ],
        answer: 1,
        because:
          "At resonance the parallel circuit has a huge impedance, so it rejects that frequency. That is why it is called a rejector.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Resonance means that both reactances are equal, and that voltage and current are in step.",
          cue: "write:1",
        },
        {
          say: "Derive the frequency from that.",
          cue: "write:2",
        },
        {
          say: "Series has the smallest impedance, parallel the greatest.",
          cue: "write:3",
        },
        {
          say: "Then the quality factor, and the bandwidth with it.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const henry = rand.of([10, 50, 200]);
    const farad = rand.of([1, 5, 20]);
    const f0 = 1 / (2 * Math.PI * Math.sqrt(henry * farad * 1e-9));
    const volts = rand.of([2, 10, 12]);
    const ohms = rand.of([5, 8, 20]);
    const x = rand.of([80, 120, 200]);
    const [centre, q] = rand.of([
      [1000, 20],
      [450, 15],
      [1200, 40],
    ]);
    return [
      number(
        `A coil of ${henry} mH and a capacitor of ${farad} µF are in series. At which frequency are they in resonance, in Hz?`,
        f0,
        "Hz",
        `$LC = ${henry * farad} \\times 10^{-9}$, and $f_0 = \\dfrac{1}{2\\pi\\sqrt{LC}} = ${tidy(f0, 1)}$ Hz.`,
      ),
      number(
        `A series circuit is in resonance. R = ${ohms} Ω, $X_L = X_C$ = ${x} Ω, and the source has ${volts} V. How big is the current, in A?`,
        volts / ohms,
        "A",
        `The reactances cancel, so $I = V/R = ${volts}/${ohms} = ${tidy(volts / ohms)}$ A.`,
      ),
      number(
        `A series circuit is in resonance. R = ${ohms} Ω, $X_L = X_C$ = ${x} Ω, and the source has ${volts} V. How big is the voltage across the capacitor, in V?`,
        (volts * x) / ohms,
        "V",
        `$Q = ${x}/${ohms} = ${tidy(x / ohms)}$, and $V_C = QV = ${tidy(x / ohms)} \\times ${volts} = ${tidy((volts * x) / ohms)}$ V.`,
      ),
      number(
        `A circuit has its resonance at ${centre} Hz, with a quality factor of ${q}. How big is its bandwidth, in Hz?`,
        centre / q,
        "Hz",
        `$f_0/Q = ${centre}/${q} = ${tidy(centre / q)}$ Hz.`,
      ),
      choice(
        rand,
        "The capacitor of a circuit in resonance becomes four times as large. What happens to the resonant frequency?",
        [
          "It becomes half as high",
          "It becomes twice as high",
          "It becomes a quarter",
          "It stays, because R stays",
        ],
        "$f_0 = 1/(2\\pi\\sqrt{LC})$, and the root of 4 is 2.",
      ),
      sort(
        rand,
        "At resonance: series or parallel circuit?",
        {
          Series: [
            "The impedance is smallest",
            "The source current is greatest",
            "Called an acceptor",
          ],
          Parallel: [
            "The impedance is greatest",
            "The source current is smallest",
            "Called a rejector",
          ],
        },
        "The power factor is one in both. Only what is extreme differs.",
      ),
      order(
        rand,
        "Derive the resonant frequency of a series circuit. Put the steps in order.",
        [
          "Write $Z = R + j(\\omega L - 1/\\omega C)$",
          "Set the j part to zero",
          "Get $\\omega_0L = 1/(\\omega_0C)$, so $\\omega_0^2 = 1/(LC)$",
          "Take the root and divide by $2\\pi$",
        ],
        "Resonance means that Z is a pure resistance.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [henry, farad, ohms] = rand.of([
        [100, 40, 5],
        [40, 4, 10],
        [250, 10, 20],
      ]);
      const volts = rand.of([10, 20]);
      const f0 = 1 / (2 * Math.PI * Math.sqrt(henry * farad * 1e-9));
      const x = Math.sqrt((henry / farad) * 1000);
      return {
        ask: `What is resonance? Derive the resonant frequency of a series circuit. Then find the frequency, the current, the quality factor and the bandwidth for ${volts} V (RMS), ${ohms} Ω, ${henry} mH and ${farad} µF.`,
        guide: [
          [
            1,
            "The state in which voltage and current are in step, because $X_L = X_C$. The power factor is 1",
          ],
          [
            1,
            "$\\omega_0L = \\dfrac{1}{\\omega_0C}$, so $f_0 = \\dfrac{1}{2\\pi\\sqrt{LC}}$",
          ],
          [
            1,
            `$f_0 = \\dfrac{1}{2\\pi\\sqrt{${henry / 1000} \\times ${farad} \\times 10^{-6}}} = ${tidy(f0, 1)}$ Hz`,
          ],
          [
            1,
            `$I = ${volts}/${ohms} = ${tidy(volts / ohms)}$ A, and $X_L = 2\\pi f_0L = ${tidy(x)}$ Ω`,
          ],
          [
            1,
            `$Q = ${tidy(x)}/${ohms} = ${tidy(x / ohms)}$, and the bandwidth is $${tidy(f0, 1)}/${tidy(x / ohms)} = ${tidy(f0 / (x / ohms), 1)}$ Hz`,
          ],
        ],
        figure: {
          label: `A source of ${volts} volts with ${ohms} ohms, ${henry} millihenries and ${farad} microfarads in one loop.`,
          draw: series([
            `${volts} V`,
            `${ohms} Ω`,
            `${henry} mH`,
            `${farad} µF`,
          ]),
        },
      };
    },
  ],
  past: { test: [], final: [] },
};
export default lesson;
