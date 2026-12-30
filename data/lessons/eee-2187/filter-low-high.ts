import { dot, graph, path, placeIn, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  climbs,
  falls,
  fourFilters,
  inverter,
  plusSide,
  tidy,
} from "./parts-opamps";

/** A gain over decades, with its cut-off in the middle at 10^2. */
const response = (
  f: (d: number) => number,
  name: string,
  steeper?: (d: number) => number,
): Draw => {
  const plot = {
    at: [120, 40, 500, 300] as [number, number, number, number],
    x: [0, 4] as [number, number],
    y: [0, 1.15] as [number, number],
    yName: "gain",
  };
  const place = placeIn(plot);
  const [x, y] = place(2, Math.SQRT1_2);
  const [, top] = place(2, 1);
  return [
    graph({
      ...plot,
      curves: [
        { f, part: "curve", tone: "action" },
        ...(steeper ? [{ f: steeper, part: "second", only: true }] : []),
      ],
    }),
    text(628, 372, "f", { part: "curve", at: "end" }),
    path(`M120 ${top}H620`, { part: "top", dashed: true, tone: "soft" }),
    text(106, top, "A_F", { part: "top", at: "end" }),
    path(`M120 ${y}H${x}V340`, { part: "cut", dashed: true }),
    dot(x, y, { part: "cut" }),
    text(106, y, "0.707A_F", { part: "cut", at: "end", small: true }),
    text(x, 372, name, { part: "cut" }),
  ];
};

const low = plusSide({ net: "low" });
const high = plusSide({ net: "high" });
const second = plusSide({ net: "high2" });

const lesson: Lesson = {
  id: "filter-low-high",
  course: "EEE 2187",
  title: "Low pass and high pass filters",
  topics: ["Filters"],
  asked:
    "Every final since 2016 asks about filters. Five of them want a first order low pass or high pass designed, for 3 or 4 marks. A class test of 2025 gave 20 marks for one low pass design.",
  recap: "write",
  stages: {
    four: {
      label:
        "The gain over the frequency for four kinds of filter: low pass, high pass, band pass and band stop. A dashed line shows the ideal filter, and a curve the real one.",
      draw: fourFilters,
    },
    falling: {
      label:
        "The gain of a low pass filter. It is flat at A F, falls to 0.707 of that at the cut-off f H, and then goes to zero.",
      draw: response((d) => falls(d, 2), "f_H"),
    },
    climbing: {
      label:
        "The gain of a high pass filter. It climbs from zero, reaches 0.707 of its top at the cut-off f L, and is flat after that.",
      draw: response(
        (d) => climbs(d, 2),
        "f_L",
        (d) => 1 / Math.sqrt(1 + 10 ** (4 * (2 - d))),
      ),
    },
    kinds: {
      head: ["", "Passive", "Active"],
      rows: [
        ["Parts", "R, L, C", "op-amp, R, C"],
        ["Gain", "at most 1", "more than 1"],
        ["Load", "moves $f_H$", "no effect"],
        ["Coils", "often", "none"],
        ["Supply", "none", "needed"],
        ["High $f$", "works", "too slow"],
      ],
    },
    low: {
      label:
        "A first order low pass filter. The input goes through R to the plus input of an op-amp, and C leads from there to ground. R 1 and R F set the gain.",
      draw: low,
    },
    high: {
      label:
        "A first order high pass filter. The input goes through C to the plus input of an op-amp, and R leads from there to ground. R 1 and R F set the gain.",
      draw: high,
    },
    second: {
      label:
        "A second order high pass filter. The input goes through C 2 and C 3 to the plus input. R 3 leads from there to ground, and R 2 from between the capacitors to the output.",
      draw: second,
    },
    design: {
      steps: [
        "Choose $C$, at most 1 µF",
        "$R = \\frac{1}{2\\pi f_HC}$",
        "Choose $R_1$, such as 10 kΩ",
        "$R_F = (A_F - 1)R_1$",
        "Draw the circuit with its values",
      ],
    },
    beside: {
      label:
        "An inverting low pass filter. The capacitor C lies over R F in the feedback, and the input goes through R 1.",
      draw: inverter({
        fronts: [["R", "R_1"]],
        back: ["R", "R_F"],
        beside: ["C", "C"],
      }),
    },
    test: {
      head: ["Part", "at $f = 0$", "at $f = \\infty$"],
      rows: [
        ["Capacitor", "open", "a wire"],
        ["Coil", "a wire", "open"],
        ["Low pass", "passes", "nothing left"],
        ["High pass", "nothing left", "passes"],
      ],
    },
    write: {
      steps: [
        "Define filter, draw ideal and real curve",
        "$f_H$ or $f_L = \\frac{1}{2\\pi RC}$",
        "$A_F = 1 + \\frac{R_F}{R_1}$",
        "Low pass: $\\frac{A_F}{\\sqrt{1 + (f/f_H)^2}}$",
        "Choose $C$, find $R$, then $R_F$",
      ],
    },
  },
  scenes: [
    {
      id: "what",
      title: "What a filter does",
      lines: [
        {
          say: "A microphone picks up a voice, and with it a high hiss. A filter lets the frequencies pass that you want, and weakens the rest.",
          cue: "four:low",
        },
        {
          say: "There are four kinds, and their names say what passes. The dashed lines are ideal, like a wall. The real curves have a slope.",
          cue: "four",
        },
        {
          say: "The border is the cut-off frequency. There the gain has fallen to zero point seven of its top. That is three decibels less, or half the power.",
          cue: "falling:curve,cut,top",
          formula: "|A(f_H)| = \\dfrac{A_F}{\\sqrt 2} = 0.707A_F",
        },
        {
          say: "Passive filters have only resistors, coils and capacitors. An active one has an op-amp too. So it can amplify, needs no coil, and ignores the load.",
          cue: "kinds:4",
          formula: "",
        },
        {
          say: "Its limits: it needs a supply, and the op-amp is too slow for very high frequencies.",
          cue: "kinds",
        },
      ],
    },
    {
      id: "low",
      title: "The low pass",
      lines: [
        {
          say: "R and C make a divider in front of the plus input. For slow signals the capacitor is open, and everything gets through. For fast ones it is almost a wire to ground.",
          text: "$R$ and $C$ make a divider in front of the plus input. For slow signals the capacitor is open, and everything gets through. For fast ones it is almost a wire to ground.",
          cue: "low:net,in",
        },
        {
          say: "Both parts together set the cut-off.",
          cue: "low:series,shunt",
          formula: "f_H = \\dfrac{1}{2\\pi RC}",
        },
        {
          say: "The op-amp behind it is a non-inverting amplifier. It takes no current from the divider, and gives the gain.",
          cue: "low:gain,amp,out",
          formula: "A_F = 1 + \\dfrac{R_F}{R_1}",
        },
        {
          say: "Together they give this curve. Butterworth means that the pass band is flat, without any hill.",
          cue: "falling:curve,top,cut",
          formula:
            "\\left|\\dfrac{V_o}{V_{in}}\\right| = \\dfrac{A_F}{\\sqrt{1 + (f/f_H)^2}}",
        },
        {
          say: "For a design, choose the capacitor first. The cut-off gives R, and the gain gives R F. For five kilohertz and ten nanofarads, R is about three point two kilo ohms.",
          text: "For a design, choose the capacitor first. The cut-off gives $R$, and the gain gives $R_F$. For 5 kHz and 10 nF, $R$ is about 3.2 kΩ.",
          cue: "design",
          formula: "R = \\dfrac{1}{2\\pi \\times 5000 \\times 10^{-8}}",
        },
      ],
      stop: {
        question:
          "This low pass needs a gain of 5 in its pass band, and $R_1$ is 10 kΩ. Which $R_F$ do you take?",
        say: "This low pass needs a gain of five in its pass band, and R one is ten kilo ohms. Which R F do you take?",
        choices: ["40 kΩ", "50 kΩ", "2 kΩ", "60 kΩ"],
        answer: 0,
        because:
          "The gain is $1 + \\frac{R_F}{R_1}$, so $\\frac{R_F}{R_1} = 4$. Forgetting the 1 gives 50 kΩ.",
      },
    },
    {
      id: "high",
      title: "The high pass",
      lines: [
        {
          say: "Swap R and C, and it is a high pass. The capacitor now stops the slow signals. The cut-off has the same formula.",
          text: "Swap $R$ and $C$, and it is a high pass. The capacitor now stops the slow signals. The cut-off has the same formula.",
          cue: "high:net,in",
          formula: "f_L = \\dfrac{1}{2\\pi RC}",
        },
        {
          say: "The gain climbs, and stays flat above the cut-off.",
          cue: "climbing:curve,top,cut",
          formula:
            "\\left|\\dfrac{V_o}{V_{in}}\\right| = \\dfrac{A_F(f/f_L)}{\\sqrt{1 + (f/f_L)^2}}",
        },
        {
          say: "The second order has two capacitors and two resistors. R two does not go to ground. It comes back from the output.",
          text: "The second order has two capacitors and two resistors. $R_2$ does not go to ground. It comes back from the output.",
          cue: "second:net,again",
          formula: "f_L = \\dfrac{1}{2\\pi\\sqrt{R_2R_3C_2C_3}}",
        },
        {
          say: "Below the cut-off it falls by forty decibels in each decade, instead of twenty. With equal parts, take a gain of one point five nine, and it has no hill.",
          cue: "climbing:curve,second,cut",
          formula: "A_F = 1.586 \\;\\Rightarrow\\; R_F = 0.586R_1",
        },
      ],
      stop: {
        question:
          "A first order high pass has $A_F$ = 2 and $f_L$ = 1 kHz. The input is 1 V at 1 kHz. How big is the output?",
        say: "A first order high pass has a gain of two and a cut-off of one kilohertz. The input is one volt at one kilohertz. How big is the output?",
        choices: ["1.41 V", "2 V", "1 V", "0.71 V"],
        answer: 0,
        because:
          "At the cut-off the gain is $\\frac{2}{\\sqrt 2} = 1.41$. It is 0.707 of the top, and the top is 2.",
      },
    },
    {
      id: "other",
      title: "Other circuits",
      lines: [
        {
          say: "Sometimes the capacitor lies beside R F in an inverting amplifier. That is a low pass too, and its cut-off comes from R F.",
          text: "Sometimes the capacitor lies beside $R_F$ in an inverting amplifier. That is a low pass too, and its cut-off comes from $R_F$.",
          cue: "beside:back,rf,beside",
          formula:
            "f_H = \\dfrac{1}{2\\pi R_FC} \\quad A_F = -\\dfrac{R_F}{R_1}",
        },
        {
          say: "For a circuit that you don't know, try two frequencies: zero, and infinity. A capacitor is open at zero, and a wire at infinity. A coil is the other way round.",
          cue: "test:2",
          formula: "",
        },
        {
          say: "See where the signal still gets through, and you know the type. For the cut-off, set the gain to zero point seven of its top.",
          cue: "test",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define the filter and its cut-off, and draw the ideal and the real curve in one picture.",
          cue: "write:1",
        },
        {
          say: "Draw the circuit, and write both formulas: the cut-off, and the gain of the pass band.",
          cue: "write:3",
        },
        {
          say: "Then the design, step by step. End with the circuit and its values.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const fc = rand.of([2, 3, 4, 8]);
    const c = rand.of([10, 22, 47]);
    const r = 1e3 / (2 * Math.PI * fc * c);
    const gain = rand.of([3, 4, 6]);
    const r1 = rand.of([5, 10, 15]);
    const times = rand.of([2, 3, 5]);
    const at = gain / Math.hypot(1, times);
    const rf = rand.of([10, 22, 33]);
    const cf = rand.of([1, 4.7, 10]);
    const inv = 1e3 / (2 * Math.PI * rf * cf);
    return [
      number(
        `Design a first order low pass with a cut-off of ${fc} kHz. You choose $C$ = ${c} nF. Which $R$ do you need, in kΩ?`,
        r,
        "kΩ",
        `$R = \\frac{1}{2\\pi f_HC} = \\frac{1}{2\\pi \\times ${fc * 1000} \\times ${c} \\times 10^{-9}}$ Ω, and that is ${tidy(r, 3)} kΩ.`,
      ),
      number(
        `A first order high pass with its signal on the plus input needs a gain of ${gain} in the pass band. $R_1$ is ${r1} kΩ. Which $R_F$ do you take, in kΩ?`,
        (gain - 1) * r1,
        "kΩ",
        `$1 + \\frac{R_F}{${r1}} = ${gain}$, so $R_F = ${gain - 1} \\times ${r1} = ${(gain - 1) * r1}$ kΩ.`,
        1,
      ),
      number(
        `A first order low pass has a gain of ${gain} in its pass band. How big is the gain at ${times} times its cut-off frequency?`,
        at,
        "",
        `$\\frac{${gain}}{\\sqrt{1 + ${times}^2}} = ${tidy(at, 3)}$.`,
      ),
      number(
        `An inverting amplifier has $R_1$ = 5 kΩ, $R_F$ = ${rf} kΩ, and a capacitor of ${cf} nF beside $R_F$. What is its cut-off frequency, in kHz?`,
        inv,
        "kHz",
        `Only $R_F$ and $C$ count: $f_H = \\frac{1}{2\\pi \\times ${rf} \\times 10^3 \\times ${cf} \\times 10^{-9}}$ Hz, and that is ${tidy(inv, 3)} kHz.`,
      ),
      choice(
        rand,
        "A coil lies in the line from the input to the output. A capacitor and a resistor go from the output to ground. What is it?",
        [
          "A second order low pass filter",
          "A first order low pass filter",
          "A second order high pass filter",
          "A band pass filter",
        ],
        "At $f = 0$ the coil is a wire and the capacitor is open, so the signal passes. At $f = \\infty$ the coil is open. Two parts store energy, so it is of second order.",
      ),
      sort(
        rand,
        "Active or passive filter?",
        {
          Active: [
            "Its gain can be 10",
            "It needs a supply",
            "The next circuit does not move its cut-off",
          ],
          Passive: ["It often needs a coil", "Its gain is never above 1"],
        },
        "The op-amp brings gain and a strong output. For that it needs a supply.",
      ),
      order(
        rand,
        "Put the design of a first order low pass in order.",
        [
          "Choose $C$, at most 1 µF",
          "Find $R$ from the cut-off frequency",
          "Choose $R_1$",
          "Find $R_F$ from the gain",
          "Draw the circuit with its values",
        ],
        "There are few values of capacitors to buy, so $C$ comes first. $R_F$ needs $R_1$ and the gain.",
      ),
    ];
  },
  written: [
    (rand) => {
      const kind = rand.of(["low", "high"] as const);
      const fc = rand.of([2.5, 5, 6]);
      const gain = rand.of([4, 5]);
      const r = 1e5 / (2 * Math.PI * fc);
      const name = kind === "low" ? "f_H" : "f_L";
      return {
        ask: `Design a first order ${kind} pass Butterworth filter with a cut-off frequency of ${fc} kHz and a gain of ${gain} in the pass band. Draw the circuit with its values and its frequency response.`,
        guide: [
          [
            1,
            `Choose $C$ = 10 nF. Then $R = \\frac{1}{2\\pi ${name}C} = \\frac{1}{2\\pi \\times ${fc * 1000} \\times 10^{-8}}$ Ω, and that is ${tidy(r / 1000, 3)} kΩ`,
          ],
          [
            1,
            `$A_F = 1 + \\frac{R_F}{R_1} = ${gain}$, so with $R_1$ = 10 kΩ, $R_F$ = ${(gain - 1) * 10} kΩ`,
          ],
          [1, "The circuit with its four values"],
          [
            1,
            `The curve: flat at ${gain}, and ${tidy(gain * Math.SQRT1_2, 3)} at ${fc} kHz`,
          ],
        ],
        figure: {
          label: `The ${kind} pass filter.`,
          draw: kind === "low" ? low : high,
        },
      };
    },
    () => ({
      ask: "Draw a second order high pass filter with an op-amp and describe it. What does the second order do better than the first?",
      guide: [
        [
          2,
          "The circuit: $C_2$ and $C_3$ in line, $R_3$ to ground, $R_2$ to the output, and $R_1$ with $R_F$ for the gain",
        ],
        [
          1,
          "$f_L = \\frac{1}{2\\pi\\sqrt{R_2R_3C_2C_3}}$. With equal parts $f_L = \\frac{1}{2\\pi RC}$, and $A_F = 1.586$ gives the flat Butterworth curve",
        ],
        [
          1,
          "Below $f_L$ the gain falls by 40 dB per decade instead of 20, so the stop band is weakened much more",
        ],
      ],
      figure: { label: "The second order high pass filter.", draw: second },
    }),
  ],
  past: {
    test: ["8d40b508-3132-4e5b-801b-920d0694def2"],
    final: [
      "d85c50ff-b9d8-4e64-8060-3e1ce7ef7449",
      "eb85ccf9-4e4b-42dc-8019-584da34653bc",
      "05704ee5-e2d3-413b-8153-4da41c5df3b1",
      "6608be7b-24cf-41d0-b729-a5dd892ab205",
      "c9e46f9a-8db0-4466-9a62-6a27c9f640bd",
      "d41841be-61d9-4a02-81bc-02b91b871064",
    ],
  },
};
export default lesson;
