import {
  dot,
  graph,
  ground,
  opAmp,
  path,
  text,
  type Draw,
  type Graph,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { battery, sine, through } from "../eee-2187/parts-diodes";
import { inverter, plusSide } from "../eee-2187/parts-opamps";
import { chip, pair, tidy, volt } from "./parts-lab-eee";

type Places = [number, number][];
/** Up for half a period and down for the other half, for two periods. */
const square = (first: number, second: number): Places =>
  [0, 1].flatMap((n): Places => [
    [n, n ? second : first],
    [n, first],
    [n + 0.5, first],
    [n + 0.5, second],
    [n + 1, second],
  ]);
const triangle = (start: number, middle: number): Places => [
  [0, start],
  [0.5, middle],
  [1, start],
  [1.5, middle],
  [2, start],
];
/** Short needles at each jump of a square wave that goes up first. */
const needles = [0, 0.5, 1, 1.5].flatMap((from, n): Places => [
  [from, 0],
  ...Array.from({ length: 13 }, (_, i): [number, number] => [
    from + i * 0.01,
    (n % 2 ? 13 : -13) * Math.exp(-i / 2.5),
  ]),
  [from + 0.5, 0],
]);

const [wave, five] = pair([-6.5, 6.5]);
const [four, flat] = pair([-22, 22]);
const cut = (t: number) => Math.max(-13, Math.min(13, -5 * sine(4)(t)));
const frame = (n: 0 | 1, high: number, marks: Graph["yMarks"]): Graph => ({
  ...pair([-1.25 * high, 1.25 * high])[n],
  yMarks: marks,
});
const [intIn, intOut] = [
  frame(0, 2, [volt(2), volt(-2)]),
  frame(1, 0.5, [volt(0.5), volt(-0.5)]),
];
const [difIn, difOut] = [
  frame(0, 1, [volt(1), volt(-1)]),
  frame(1, 0.4, [volt(0.4), volt(-0.4)]),
];
const [jumpIn, jumpOut] = [
  frame(0, 1, [volt(1), volt(-1)]),
  frame(1, 13, [volt(13), volt(-13)]),
];
const drawn = (at: Graph, places: Places, part: string): Draw => [
  graph(at),
  through(at, places, {
    part,
    tone: part === "out" ? ("action" as const) : ("ink" as const),
  }),
];

const lesson: Lesson = {
  id: "lab-op-amp",
  course: "EEE 2188",
  title: "The 741 as amplifier, adder, integrator and differentiator",
  topics: [
    "Inverting, non-inverting and summing amplifier with an op-amp",
    "Differentiator and integrator with an op-amp",
  ],
  asked:
    "The 24 series wrote a report on the inverting, the non-inverting and the summing amplifier, and another on differentiator and integrator. An older report of the 21 series is on op-amps too. No written questions exist, but the circuits, the pins and the output waves are what those reports explain.",
  recap: "board",
  stages: {
    inverting: {
      label:
        "The inverting amplifier. The input goes through 2 kilo ohms to the minus input, and 10 kilo ohms go from there to the output. The plus input is on ground.",
      draw: inverter({ fronts: [["R", "2 kΩ"]], back: ["R", "10 kΩ"] }),
    },
    chip: {
      label:
        "The chip 741 from above, with the notch at the top. Legs 1 to 4 go down on the left, 5 to 8 go up on the right. Leg 2 is the minus input, 3 the plus input, 4 minus 15 volts, 6 the output, 7 plus 15 volts.",
      draw: chip(240, 40, "741", [
        { name: "", part: "free" },
        { name: "− input", part: "minus" },
        { name: "+ input", part: "plus" },
        { name: "−15 V", part: "low" },
        { name: "", part: "free" },
        { name: "output", part: "out" },
        { name: "+15 V", part: "high" },
        { name: "", part: "free" },
      ]),
    },
    rails: {
      label:
        "Two supplies of 15 volts in a row. The upper end goes to leg 7 of the op-amp, the lower end to leg 4. The point between them is ground.",
      draw: [
        battery(150, 50, 160, "15 V", { down: true, other: true, part: "two" }),
        battery(150, 210, 160, "15 V", {
          down: true,
          other: true,
          part: "two",
        }),
        path("M150 50H460V158", { part: "two high" }),
        path("M150 370H460V262", { part: "two low" }),
        opAmp(540, 210, { part: "amp" }),
        path("M540 210H610", { part: "amp" }),
        text(476, 120, "7", { part: "high", at: "start" }),
        text(476, 300, "4", { part: "low", at: "start" }),
        dot(150, 210, { part: "common" }),
        path("M150 210H270V250", { part: "common", tone: "action" }),
        ground(270, 250, { part: "common", tone: "action" }),
        text(240, 184, "common", { part: "common", tone: "action" }),
      ],
    },
    plus: {
      label:
        "The non-inverting amplifier. The input goes straight to the plus input. R1 to ground and RF to the output set the gain.",
      draw: plusSide(),
    },
    turned: {
      label:
        "The input has a peak of 1 volt. The output has a peak of 5 volts, and is upside down.",
      draw: [
        graph({
          ...wave,
          yMarks: [volt(1)],
          curves: [{ f: sine(1), part: "in" }],
        }),
        graph({
          ...five,
          yMarks: [volt(5), volt(-5)],
          curves: [{ f: sine(-5), part: "out", tone: "action" }],
        }),
      ],
    },
    cut: {
      label:
        "The input has a peak of 4 volts. The output should reach 20 volts, but it is cut flat at plus and minus 13.",
      draw: [
        graph({
          ...four,
          yMarks: [volt(4)],
          curves: [{ f: sine(4), part: "in" }],
        }),
        graph({
          ...flat,
          yMarks: [volt(13), volt(-13)],
          curves: [
            { f: sine(-20), dashed: true, tone: "soft", part: "in" },
            { f: cut, part: "out", tone: "action" },
          ],
        }),
      ],
    },
    adder: {
      label:
        "The summing amplifier. Two inputs, each through 10 kilo ohms, meet at the minus input. The feedback is 10 kilo ohms too.",
      draw: inverter({
        fronts: [
          ["R", "10 kΩ"],
          ["R", "10 kΩ"],
        ],
        back: ["R", "10 kΩ"],
        inputs: ["V_1", "V_2"],
      }),
    },
    integrator: {
      label:
        "The integrator. The input goes through 100 kilo ohms. The feedback is a capacitor of 0.1 microfarads with 1 mega ohm beside it.",
      draw: inverter({
        fronts: [["R", "100 kΩ"]],
        back: ["C", "0.1 µF"],
        beside: ["R", "1 MΩ"],
      }),
    },
    ramps: {
      label:
        "A square wave of plus and minus 2 volts, and below it the output, a triangle of 1 volt from peak to peak. It falls while the input is positive.",
      draw: [
        drawn(intIn, square(2, -2), "in"),
        drawn(intOut, triangle(0.5, -0.5), "out"),
      ],
    },
    differentiator: {
      label:
        "The differentiator. The input goes through a capacitor of 0.1 microfarads. The feedback is 10 kilo ohms.",
      draw: [
        inverter({ fronts: [["C", ""]], back: ["R", "10 kΩ"] }),
        text(189, 158, "0.1 µF", { part: "in in1" }),
      ],
    },
    slopes: {
      label:
        "A triangle of plus and minus 1 volt, and below it the output, a square wave of 0.4 volts. It is negative while the input rises.",
      draw: [
        drawn(difIn, triangle(-1, 1), "in"),
        drawn(difOut, square(-0.4, 0.4), "out"),
      ],
    },
    needles: {
      label:
        "A square wave at the input of the differentiator, and below it the output: a short needle at each jump, and zero in between.",
      draw: [
        drawn(jumpIn, square(1, -1), "in"),
        drawn(jumpOut, needles, "out"),
      ],
    },
    board: {
      points: [
        "Inverting $-R_F/R_1$, non-inverting $1 + R_F/R_1$",
        "Adder: $V_o = -(V_1 + V_2)$ with equal resistors",
        "Integrator: square in, triangle out",
        "Differentiator: triangle in, square out",
        "In decibels: $20\\log|A|$",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "What we do and why",
      lines: [
        {
          say: "An op-amp alone amplifies a hundred thousand times. That is far too much, and different in each chip.",
          cue: "inverting:amp",
        },
        {
          say: "Two resistors tame it. They lead a part of the output back, and then they alone set the gain.",
          cue: "inverting:in,rf,back",
          formula: "A = -\\dfrac{R_F}{R_1} = -\\dfrac{10}{2} = -5",
        },
        {
          say: "Put other parts in their place, and the same chip adds, integrates or differentiates.",
          cue: "integrator:back",
          formula: "",
        },
      ],
    },
    {
      id: "chip",
      title: "Legs and supply",
      lines: [
        {
          say: "Hold the chip with the notch at the top. Leg one is at the upper left, and you count down, and up again on the right.",
          cue: "chip:body,free",
        },
        {
          say: "Two is the minus input, three the plus input, and six the output.",
          cue: "chip:minus,plus,out",
        },
        {
          say: "Seven gets plus fifteen volts, and four gets minus fifteen. Swapped, they kill the chip.",
          cue: "chip:high,low",
        },
        {
          say: "Minus fifteen comes from a second supply. The point between the two is ground, and generator and scope need it too.",
          cue: "rails:two,common",
        },
        {
          say: "Without this common wire the output does anything. Supply first, then the signal, and the other way round at the end.",
          cue: "rails:common",
        },
      ],
      stop: {
        question: "Where do you connect the resistor $R_F$ of the feedback?",
        say: "Where do you connect the resistor of the feedback?",
        choices: [
          "Between legs 6 and 3",
          "Between legs 6 and 2",
          "Between legs 7 and 2",
          "Between legs 6 and 4",
        ],
        answer: 1,
        because:
          "From the output, leg 6, to the minus input, leg 2. Taken to the plus input, it would drive the output to one end, and leave it there.",
      },
    },
    {
      id: "gain",
      title: "Two amplifiers and an adder",
      lines: [
        {
          say: "Put in a sine with a peak of one volt. The inverting amplifier gives five volts, upside down.",
          cue: "turned:in,out",
          formula: "A = -\\dfrac{R_F}{R_1}",
        },
        {
          say: "In the other circuit the signal goes to the plus input. The output is upright, and the gain is one more.",
          cue: "plus:in,gain,out",
          formula: "A = 1 + \\dfrac{R_F}{R_1} = 6",
        },
        {
          say: "Compare peak with peak, or height with height. Mixed up, the gain comes out twice too big, as in one report.",
          cue: "turned:in,out",
          formula: "",
        },
        {
          say: "Turn the input up to four volts. Now it is cut flat, because the output can't get closer to the supply than about two volts.",
          cue: "cut:in,out",
        },
        {
          say: "With two inputs you have an adder. Each sends its own current to the minus input, and the output is minus their sum.",
          cue: "adder:in1,in2,node",
          formula: "V_o = -(V_1 + V_2)",
        },
      ],
      stop: {
        question:
          "An inverting amplifier has 2 kΩ and 10 kΩ. The input is 2 V from peak to peak. What do you see at the output?",
        say: "An inverting amplifier has two and ten kilo ohms. The input is two volts from peak to peak. What do you see at the output?",
        choices: [
          "10 V from peak to peak, upside down",
          "20 V from peak to peak, upside down",
          "12 V from peak to peak, upright",
          "10 V from peak to peak, upright",
        ],
        answer: 0,
        because:
          "The gain is $-10/2 = -5$, and it works on the whole height: $5 \\times 2 = 10$ V. The minus turns it upside down.",
      },
    },
    {
      id: "integrator",
      title: "The integrator",
      lines: [
        {
          say: "Now a capacitor is in the feedback. A constant input drives a constant current into it, so the output runs in a straight line.",
          cue: "integrator:in,rf",
          formula: "V_o = -\\dfrac{1}{RC}\\int V_i\\,dt",
        },
        {
          say: "So a square wave becomes a triangle. While the input is positive, the output falls.",
          cue: "ramps:in,out",
          formula:
            "\\Delta V = \\dfrac{2\\text{ V}}{10\\text{ ms}} \\times 5\\text{ ms} = 1\\text{ V}",
        },
        {
          say: "The big resistor beside the capacitor matters. Without it a tiny offset is added up too, until the output sticks at one end.",
          cue: "integrator:beside",
          formula: "",
        },
      ],
    },
    {
      id: "differentiator",
      title: "The differentiator",
      lines: [
        {
          say: "Let resistor and capacitor trade places, and the output shows how fast the input changes.",
          cue: "differentiator:in,rf",
          formula: "V_o = -RC\\dfrac{dV_i}{dt}",
        },
        {
          say: "A triangle has two slopes, so the output has two levels: a square wave.",
          cue: "slopes:in,out",
        },
        {
          say: "A square wave gives needles, one at each jump. Between the jumps nothing changes, so the output is zero.",
          cue: "needles:in,out",
        },
      ],
      stop: {
        question:
          "A square wave goes into a circuit, and a triangle comes out. Then you double the frequency. What happens to the triangle?",
        say: "A square wave goes into a circuit, and a triangle comes out. Then you double the frequency. What happens to the triangle?",
        choices: [
          "It gets twice as high",
          "It keeps its height",
          "It gets half as high",
          "It turns into a square wave",
        ],
        answer: 2,
        because:
          "This is the integrator. The slope stays the same, but it has only half the time to climb.",
      },
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Draw the circuits with the numbers of the legs, and derive the gain with a virtual ground.",
          cue: "board:2",
          formula: "",
        },
        {
          say: "Say which wave comes out for which wave in. This is where the reports slip most.",
          cue: "board:4",
        },
        {
          say: "Give the gain in decibels with a plus in front. A gain of five is fourteen decibels.",
          cue: "board:5",
          formula: "20\\log 5 = 14\\text{ dB}",
        },
      ],
    },
  ],
  practice: (rand) => {
    const r1 = rand.of([1, 2.2, 4.7]);
    const rf = rand.of([10, 22, 33]);
    const input = rand.of([0.1, 0.2, 0.3]);
    const gain = rand.of([4, 8, 20, 50]);
    const [v1, v2] = rand.of([
      [1, 2.5],
      [1.5, 3],
      [0.5, 4],
    ]);
    const hertz = rand.of([100, 200, 250, 500]);
    const peak = rand.of([1, 2, 3]);
    const height = (peak * 1000) / (2 * hertz) / 10;
    const slope = rand.of([100, 200, 500]);
    return [
      number(
        `An inverting amplifier has $R_1$ = ${r1} kΩ and $R_F$ = ${rf} kΩ. The input is ${input} V DC. What is the output? Mind the sign.`,
        (-rf / r1) * input,
        "V",
        `$-${rf}/${r1} \\times ${input} = ${tidy((-rf / r1) * input)}$ V.`,
      ),
      number(
        `A non-inverting amplifier has $R_1$ = ${r1} kΩ and $R_F$ = ${rf} kΩ. The input is ${input} V DC. What is the output?`,
        (1 + rf / r1) * input,
        "V",
        `$(1 + ${rf}/${r1}) \\times ${input} = ${tidy((1 + rf / r1) * input)}$ V.`,
      ),
      number(
        `An amplifier has a gain of −${gain}. How much is that in decibels?`,
        20 * Math.log10(gain),
        "dB",
        `$20\\log ${gain} = ${tidy(20 * Math.log10(gain), 1)}$ dB. The sign of the gain is left out, it only says that the wave is upside down.`,
      ),
      number(
        `An adder has three equal resistors of 10 kΩ: two at the inputs, one in the feedback. The inputs are ${v1} V and ${v2} V. What is the output? Mind the sign.`,
        -(v1 + v2),
        "V",
        `$-(${v1} + ${v2}) = ${tidy(-(v1 + v2))}$ V.`,
      ),
      number(
        `An integrator has 100 kΩ and 0.1 µF. The input is a square wave of ±${peak} V at ${hertz} Hz. How high is the triangle from peak to peak?`,
        height,
        "V",
        `$RC$ = 10 ms, and half a period is ${tidy(1000 / (2 * hertz), 2)} ms. So $${peak}/10 \\times ${tidy(1000 / (2 * hertz), 2)} = ${tidy(height, 3)}$ V.`,
        3,
      ),
      number(
        `A differentiator has 0.1 µF and 10 kΩ. The input rises by ${slope} V per second. What is the output? Mind the sign.`,
        -slope / 1000,
        "V",
        `$RC$ = 1 ms, so $-0.001 \\times ${slope} = ${tidy(-slope / 1000, 2)}$ V.`,
      ),
      sort(
        rand,
        "Which leg of the 741 is it?",
        {
          Input: ["Leg 2", "Leg 3"],
          Supply: ["Leg 4", "Leg 7"],
          Output: ["Leg 6"],
        },
        "2 is the minus input and 3 the plus input. 4 gets the negative supply, 7 the positive one, and 6 is the output.",
      ),
      order(
        rand,
        "Put the work in order.",
        [
          "Put the chip over the gap of the breadboard, notch up",
          "Connect the resistors, both supplies and the ground",
          "Check every wire against the drawing",
          "Switch the supply on",
          "Switch the generator on, and raise it slowly",
          "Compare both channels",
        ],
        "The chip must have its supply before a signal comes. A signal on a chip without supply can damage its input.",
      ),
      choice(
        rand,
        "The supply is ±15 V. Your output is 26 V from peak to peak, and flat on both sides. What does this say about the gain?",
        [
          "Nothing, the output is saturated, so take a smaller input",
          "The gain is 26 divided by the input",
          "The gain is higher than the formula says",
          "The feedback resistor is broken",
        ],
        "±13 V is all that this chip can give. Only a wave that isn’t cut tells you the gain.",
      ),
    ];
  },
  viva: [
    {
      ask: "Name the legs of the 741.",
      say: "2 is the inverting input, 3 the non-inverting input, 6 the output, 7 the positive and 4 the negative supply. 1 and 5 trim the offset, and 8 is not connected.",
    },
    {
      ask: "What is a virtual ground?",
      say: "With feedback the op-amp keeps both inputs at the same voltage. If plus is on ground, minus is at zero volts too, although it isn’t connected to ground.",
    },
    {
      ask: "Derive the gain of the inverting amplifier.",
      say: "The minus input is at zero, and takes no current. So $V_i/R_1 = -V_o/R_F$, and the gain is $-R_F/R_1$.",
    },
    {
      ask: "Why is the output of a 741 limited to about 13 V at a supply of 15 V?",
      say: "Its output transistors need some voltage for themselves. That is one to two volts on each side.",
    },
    {
      ask: "Why does the op-amp need two supplies?",
      say: "So that the output can go above and below ground. With one supply only, half of the wave is missing, unless you shift it.",
    },
    {
      ask: "What are the properties of an ideal op-amp?",
      say: "Infinite gain, infinite input resistance, zero output resistance, and infinite bandwidth. Equal inputs give zero output.",
    },
    {
      ask: "What does an integrator make of a square wave, and of a triangle?",
      say: "Of a square wave a triangle. Of a triangle a row of parabolas, which looks much like a sine.",
    },
    {
      ask: "What does a differentiator make of a square wave?",
      say: "Short needles at the jumps, and zero in between. A square wave comes out when the input is a triangle.",
    },
    {
      ask: "Why is there a resistor in parallel with the capacitor of the integrator?",
      say: "It limits the gain at DC. Otherwise a small offset voltage is added up, until the output is saturated.",
    },
    {
      ask: "Why is a plain differentiator noisy, and what helps?",
      say: "Its gain grows with the frequency, so it amplifies fast noise most. A small resistor in series with the capacitor limits the gain.",
    },
    {
      ask: "Why does the gain fall at high frequencies?",
      say: "The open loop gain of a 741 falls with the frequency. Gain times bandwidth is about 1 megahertz, so a gain of 5 lasts to about 200 kilohertz at most.",
    },
  ],
};
export default lesson;
