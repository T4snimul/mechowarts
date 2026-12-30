import {
  arrow,
  dot,
  graph,
  line,
  path,
  placeIn,
  text,
  type Curve,
  type Draw,
  type Graph,
} from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { tidy } from "./parts-diodes";

/** Milliamperes of a diode that carries 10 mA at its knee. */
const current = (volts: number, knee = 0.7, n = 2) =>
  10 * Math.exp((volts - knee) / (n * 0.026));

const forward: Graph = {
  at: [310, 40, 330, 190],
  x: [0, 1],
  y: [0, 20],
  xName: "V_D",
  yName: "I_D (mA)",
  xMarks: [[0.7, "0.7 V"]],
};
/** The left half has a scale of its own: tens of volts, and nanoamperes. */
const whole = (all: Draw): Draw => [
  graph(forward),
  line(50, 230, 310, 230),
  line(310, 230, 310, 400),
  text(326, 380, "(nA)", { at: "start" }),
  path("M310 240H120Q100 240 95 270L78 395", {
    part: "reverse break",
  }),
  text(210, 270, "I_S", { part: "reverse" }),
  text(110, 196, "V_{BR}", { part: "break" }),
  path("M95 218v24", { part: "break" }),
  graphLine(forward, (v) => current(v), { part: "low knee" }),
  all,
];
const graphLine = (
  { at, x, y }: Graph,
  f: (x: number) => number,
  look: Omit<Curve, "f">,
): Draw => graph({ at, x, y, curves: [{ f, ...look }] }).slice(2);

const zoom: Graph = {
  at: [110, 40, 500, 300],
  x: [0.5, 0.74],
  y: [0, 12],
  yName: "I_D (mA)",
  yMarks: [1, 10],
};
const zoomed = placeIn(zoom);

const point: Graph = {
  at: [90, 40, 520, 310],
  x: [0, 1],
  y: [0, 20],
  xName: "V_D",
  yName: "I_D",
};
const at = placeIn(point);
const [qx, qy] = at(0.7, 10);

const lesson: Lesson = {
  id: "diode-curve",
  course: "EEE 2187",
  title: "The diode curve and its resistance",
  topics: ["Current-voltage characteristics of a diode"],
  asked:
    "One class test asked for the curve, for 7 marks. Finals asked for knee and breakdown voltage in 2021, and for the PIV in 2020, for 3 or 4 marks. The resistances were not asked yet, but the curve is behind every diode circuit.",
  recap: "write",
  stages: {
    curve: {
      label:
        "Current of a diode against its voltage. Forwards there is almost no current up to the knee near 0.7 volts, and then it rises steeply. In reverse a tiny current stays the same up to the breakdown voltage, where it shoots up in the other direction. The two halves have different scales.",
      draw: whole([
        text(560, 130, "Si", { part: "low knee", at: "start" }),
        graphLine(forward, (v) => current(v, 0.3), {
          part: "ge",
          tone: "action",
          only: true,
          to: 0.318,
        }),
        text(425, 120, "Ge", {
          part: "ge",
          tone: "action",
          only: true,
          at: "start",
        }),
      ]),
    },
    zoom: {
      label:
        "The steep part of the curve. At 0.64 volts the current is 1 milliampere. At 0.70 volts it is 10 milliamperes.",
      draw: [
        graph({
          ...zoom,
          xMarks: [
            [0.64, "0.64"],
            [0.7, "0.70 V"],
          ],
          curves: [{ f: (v) => current(v, 0.7, 1), tone: "action" }],
        }),
        [
          [0.64, 1],
          [0.7, 10],
        ].map(([v, i]) => {
          const [x, y] = zoomed(v, i);
          return [
            path(`M110 ${y}H${x}V340`, { dashed: true, tone: "soft" }),
            dot(x, y),
          ];
        }),
      ],
    },
    heat: {
      label:
        "The curve of a cold and of a hot diode. When it is hot, the forward part moves to the left, and the reverse current is bigger.",
      draw: [
        graph({ ...forward, xMarks: [] }),
        line(50, 230, 310, 230),
        line(310, 230, 310, 400),
        graphLine(forward, (v) => current(v), { part: "cold" }),
        path("M310 240H70", { part: "cold" }),
        graphLine(forward, (v) => current(v + 0.2), {
          part: "hot forward",
          tone: "action",
        }),
        path("M310 230Q306 300 280 300H70", {
          part: "hot back",
          tone: "action",
        }),
        text(560, 130, "cold", { part: "cold", at: "start" }),
        text(455, 90, "hot", {
          part: "hot forward",
          tone: "action",
          at: "end",
        }),
        text(170, 330, "hot", { part: "hot back", tone: "action" }),
        arrow(535, 200, 487, 200, { part: "forward", tone: "action" }),
      ],
    },
    slopes: {
      label:
        "Three resistances on the curve. A line from the origin to the working point Q gives the static resistance. The tangent at Q gives the dynamic one. A line between two points of the curve gives the average one.",
      draw: [
        graph({
          ...point,
          curves: [{ f: (v) => current(v) }],
        }),
        line(...at(0, 0), ...at(0.98, 14), {
          part: "static",
          tone: "action",
        }),
        text(250, 240, "R_D", { part: "static", tone: "action" }),
        // The slope of this curve at Q is 10 mA in 52 mV.
        line(...at(0.66, 10 - (0.04 * 10) / 0.052), ...at(0.746, 18.85), {
          part: "tangent",
          tone: "action",
        }),
        text(505, 78, "r_d", { part: "tangent", tone: "action", at: "start" }),
        line(...at(0.6, current(0.6)), ...at(0.73, current(0.73)), {
          part: "average",
          tone: "action",
          only: true,
        }),
        dot(...at(0.6, current(0.6)), { part: "average", only: true }),
        dot(...at(0.73, current(0.73)), { part: "average", only: true }),
        dot(qx, qy, { part: "q" }),
        text(qx + 16, qy + 20, "Q", { part: "q", at: "start" }),
      ],
    },
    write: {
      points: [
        "The curve: mA forwards, nA in reverse",
        "Knee: 0.7 V (Si), 0.3 V (Ge)",
        "Breakdown at $V_{BR}$. Stay below the PIV",
        "$I_D = I_S(e^{V_D/nV_T} - 1)$",
        "$R_D = V_D/I_D$ and $r_d = 26\\text{ mV}/I_D$",
      ],
    },
  },
  scenes: [
    {
      id: "curve",
      title: "Volt by volt",
      lines: [
        {
          say: "Put a silicon diode on a battery, and turn the voltage up slowly. At first almost nothing flows, because the barrier still stands.",
          cue: "curve:low",
        },
        {
          say: "Near zero point seven volts, the current shoots up. This is the knee voltage. For germanium it is only zero point three.",
          cue: "curve:knee,ge",
          formula: "V_K:\\ 0.7\\text{ V (Si)} \\quad 0.3\\text{ V (Ge)}",
        },
        {
          say: "Now turn the battery around. A tiny current flows, and it stays the same when you turn the voltage up: the reverse saturation current.",
          cue: "curve:reverse",
          formula: "",
        },
        {
          say: "But at one high voltage it shoots up here too. The field is so strong that carriers knock others out of their bonds. This is breakdown.",
          cue: "curve:break",
        },
        {
          say: "An ordinary diode can burn there. So its data sheet gives the highest reverse voltage that it can take: the peak inverse voltage, or PIV.",
          cue: "curve:break",
          formula: "\\text{PIV rating} < V_{BR}",
        },
      ],
      stop: {
        question: "A silicon diode gets 0.3 V forward. How much current flows?",
        say: "A silicon diode gets zero point three volts forward. How much current flows?",
        choices: [
          "A big one, because it is forward biased",
          "Almost none, because the knee is not reached",
          "About half of the current at 0.7 V",
          "The breakdown current",
        ],
        answer: 1,
        because:
          "The curve is no straight line. Below the knee the barrier still holds almost everything back. A germanium diode would just start to conduct.",
      },
    },
    {
      id: "equation",
      title: "One equation",
      lines: [
        {
          say: "One equation gives this whole curve, up to breakdown. It holds the reverse saturation current, and an exponential.",
          cue: "curve:low,knee,reverse",
          formula: "I_D = I_S\\left(e^{V_D/nV_T} - 1\\right)",
        },
        {
          say: "V T is the thermal voltage. It grows with the temperature in kelvin, and at room temperature it is about twenty six millivolts.",
          text: "$V_T$ is the thermal voltage. It grows with the temperature in kelvin, and at room temperature it is about 26 mV.",
          cue: "curve:low,knee",
          formula:
            "V_T = \\dfrac{kT}{q} = \\dfrac{T}{11\\,600} \\approx 26\\text{ mV}",
        },
        {
          say: "The number n lies between one and two. It depends on the diode, so a question has to give it.",
          cue: "curve:low,knee",
          formula: "1 \\le n \\le 2",
        },
        {
          say: "Forwards, the exponential is huge, and the minus one does not matter. In reverse it is almost zero, so only I S is left.",
          text: "Forwards, the exponential is huge, and the minus one does not matter. In reverse it is almost zero, so only $I_S$ is left.",
          cue: "curve:knee,reverse",
          formula:
            "\\underbrace{I_Se^{V_D/nV_T}}_{\\text{forward}} \\qquad \\underbrace{-I_S}_{\\text{reverse}}",
        },
        {
          say: "With n equal to one, sixty millivolts more give ten times the current. So a diode that conducts always stays near its knee voltage.",
          cue: "zoom",
          formula: "26\\text{ mV} \\times \\ln 10 = 60\\text{ mV}",
        },
      ],
    },
    {
      id: "heat",
      title: "When it gets warm",
      lines: [
        {
          say: "Heat moves the forward part to the left, by about two and a half millivolts for each degree.",
          cue: "heat:cold,forward",
          formula: "-2.5\\text{ mV per °C}",
        },
        {
          say: "And the reverse current doubles every ten degrees, because heat makes more minority carriers.",
          cue: "heat:cold,back",
          formula: "I_S \\times 2^{\\Delta T/10}",
        },
      ],
    },
    {
      id: "resistance",
      title: "Three resistances",
      lines: [
        {
          say: "How big is the resistance of a diode? That depends on the point where it works. We call this point Q.",
          cue: "slopes:q",
          formula: "",
        },
        {
          say: "The static resistance is the voltage at Q over the current at Q. In the graph it belongs to the line from the origin.",
          cue: "slopes:static,q",
          formula: "R_D = \\dfrac{V_D}{I_D}",
        },
        {
          say: "For a small wiggle around Q, only the tangent counts. It gives the dynamic resistance.",
          cue: "slopes:tangent,q",
          formula: "r_d = \\dfrac{\\Delta V_d}{\\Delta I_d}",
        },
        {
          say: "Take the derivative of the equation, with n equal to one. The result is simple: twenty six millivolts over the current.",
          cue: "slopes:tangent,q",
          formula:
            "\\dfrac{dI_D}{dV_D} \\approx \\dfrac{I_D}{V_T} \\;\\Rightarrow\\; r_d = \\dfrac{26\\text{ mV}}{I_D}",
        },
        {
          say: "For a big swing, take the line between its two ends. That is the average resistance.",
          cue: "slopes:average",
          formula: "r_{av} = \\dfrac{\\Delta V_d}{\\Delta I_d}",
        },
      ],
      stop: {
        question:
          "A silicon diode with $n = 1$ carries 13 mA at 0.7 V. How big is its dynamic resistance?",
        say: "A silicon diode, with n equal to one, carries thirteen milliamperes at zero point seven volts. How big is its dynamic resistance?",
        choices: ["54 Ω", "338 Ω", "2 Ω", "0.5 Ω"],
        answer: 2,
        because:
          "$r_d = 26\\text{ mV}/13\\text{ mA} = 2$ Ω. The 54 Ω are $0.7\\text{ V}/13\\text{ mA}$, the static resistance.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw the curve first. Write milliamperes on the upper half and nanoamperes on the lower half.",
          cue: "write:1",
        },
        {
          say: "Mark the knee voltage of silicon or germanium.",
          cue: "write:2",
        },
        {
          say: "On the left, mark the saturation current and the breakdown voltage.",
          cue: "write:3",
        },
        {
          say: "Then write the equation, and say what each letter means.",
          cue: "write:4",
        },
        {
          say: "For a resistance, first ask which one: a fixed point, or a small change around it.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const volts = rand.of([0.36, 0.38, 0.4, 0.42]);
    const amps = 1e-6 * (Math.exp(volts / 0.026) - 1);
    const leak = rand.of([2, 5, 10]);
    const warmer = rand.of([20, 30, 40]);
    const load = rand.of([2, 5, 10, 20]);
    const drop = rand.of([0.68, 0.7, 0.72]);
    const signal = rand.of([1, 2, 4, 6.5]);
    const pair = rand.of([
      [0.65, 0.71, 2, 17],
      [0.66, 0.74, 3, 13],
      [0.62, 0.72, 2, 22],
    ] as const);
    const [v1, v2, i1, i2] = pair;
    const average = ((v2 - v1) * 1000) / (i2 - i1);
    return [
      sort(
        rand,
        "Forward, reverse or breakdown?",
        {
          Forward: [
            "Above 0.7 V the current rises steeply",
            "Its voltage stays near the knee",
          ],
          Reverse: [
            "A tiny, constant current flows",
            "The current doubles every 10 °C",
          ],
          Breakdown: [
            "Carriers knock others out of their bonds",
            "The PIV rating is there to avoid it",
          ],
        },
        "Forwards the majority carriers cross. In reverse only heat makes carriers, until the field gets so strong that it frees them itself.",
      ),
      number(
        `A diode has $I_S$ = 1 nA, $n$ = 1 and $V_T$ = 26 mV. It gets ${volts} V forward. How big is the current, in mA?`,
        amps,
        "mA",
        `$${volts}/0.026 = ${tidy(volts / 0.026)}$, so $I_D = 10^{-6}\\text{ mA} \\times e^{${tidy(volts / 0.026)}} = ${tidy(amps)}$ mA. The $-1$ doesn’t matter.`,
        4,
      ),
      number(
        `The reverse current of a silicon diode is ${leak} nA at 25 °C. How big is it at ${25 + warmer} °C, in nA?`,
        leak * 2 ** (warmer / 10),
        "nA",
        `It doubles every 10 °C, and this is ${warmer / 10} times 10 °C: $${leak} \\times 2^{${warmer / 10}} = ${leak * 2 ** (warmer / 10)}$ nA.`,
      ),
      number(
        `A diode carries ${load} mA at ${drop} V. How big is its static resistance, in Ω?`,
        (drop * 1000) / load,
        "Ω",
        `$R_D = V_D/I_D = ${drop}\\text{ V}/${load}\\text{ mA} = ${tidy((drop * 1000) / load, 1)}$ Ω.`,
      ),
      number(
        `A diode with $n$ = 1 works at ${signal} mA at room temperature. How big is its dynamic resistance, in Ω?`,
        26 / signal,
        "Ω",
        `$r_d = 26\\text{ mV}/${signal}\\text{ mA} = ${tidy(26 / signal)}$ Ω. Only the current counts, and not the voltage.`,
      ),
      number(
        `The current of a diode swings between ${i1} mA at ${v1} V and ${i2} mA at ${v2} V. How big is its average resistance, in Ω?`,
        average,
        "Ω",
        `$r_{av} = \\dfrac{${tidy((v2 - v1) * 1000)}\\text{ mV}}{${i2 - i1}\\text{ mA}} = ${tidy(average)}$ Ω.`,
      ),
      choice(
        rand,
        "A diode conducts well above its knee. Which of its resistances is bigger, and why?",
        [
          "The static one, because the line from the origin is less steep",
          "The dynamic one, because the tangent is steeper",
          "The dynamic one, because it holds a change of voltage",
          "They are equal, because the diode is at one point",
        ],
        "In this graph a steep line means a small resistance. The tangent at Q is much steeper than the line from the origin.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Draw the characteristic curve of a silicon diode, and explain how its current changes with the voltage in both directions.",
      guide: [
        [
          1,
          "The curve with names on both axes: mA and tenths of a volt forwards, nA and tens of volts in reverse",
        ],
        [
          2,
          "Forwards: almost nothing up to the knee at 0.7 V, because the barrier has to be beaten. Then a steep rise",
        ],
        [
          1,
          "In reverse: only minority carriers cross, so $I_S$ is tiny and hardly depends on the voltage",
        ],
        [
          1,
          "At $V_{BR}$ the current shoots up, because carriers knock others free. An ordinary diode has to stay below its PIV",
        ],
        [1, "The equation $I_D = I_S(e^{V_D/nV_T} - 1)$ with its letters"],
      ],
    }),
    (rand) => {
      const nano = rand.of([1, 2, 5]);
      const volts = rand.of([0.37, 0.39, 0.4]);
      const amps = nano * 1e-6 * (Math.exp(volts / 0.026) - 1);
      return {
        ask: `A diode has $I_S$ = ${nano} nA and $n$ = 1. It gets ${volts} V forward at room temperature ($V_T$ = 26 mV). Find its current, its static resistance and its dynamic resistance.`,
        guide: [
          [
            2,
            `$I_D = ${nano}\\text{ nA} \\times (e^{${tidy(volts / 0.026)}} - 1) = ${tidy(amps)}$ mA`,
          ],
          [
            1,
            `$R_D = ${volts}\\text{ V}/${tidy(amps)}\\text{ mA} = ${tidy((volts * 1000) / amps, 1)}$ Ω`,
          ],
          [
            1,
            `$r_d = 26\\text{ mV}/${tidy(amps)}\\text{ mA} = ${tidy(26 / amps, 1)}$ Ω`,
          ],
        ],
      };
    },
  ],
  past: {
    test: ["a12f0846-6dce-41f9-9930-663284e8eb01"],
    final: [
      "de0b7a07-93c0-4921-8f12-3cd489cee056",
      "8b5cb30c-e294-45cc-8fc9-742eafc268f0",
    ],
  },
};
export default lesson;
