import {
  capacitor,
  dot,
  graph,
  ground,
  line,
  path,
  resistor,
  text,
  type Graph,
} from "@/lib/lessons/draw";
import { choice, number, order } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { diode, mains, sign, sine } from "../eee-2187/parts-diodes";
import { held, pair, tidy, volt } from "./parts-lab-eee";

/** 5 V of peak at the input, and half a volt lost in the diode. */
const out = (t: number) => Math.max(0, sine(5)(t) - 0.5);
const halves = [
  { part: "plus", from: 0, to: 0.5 },
  { part: "minus", from: 0.5, to: 1 },
  { part: "plus", from: 1, to: 1.5 },
  { part: "minus", from: 1.5, to: 2 },
];
const [above, below] = pair([-6, 6]);

/** The mean of the output is 1.35 V. AC coupling takes it away. */
const mean = 1.35;

const small = held(0.22);
const big = held(10);
const kept = (top: number, yName: string): Graph => ({
  at: [100, top, 520, 120],
  x: [0, 2],
  y: [0, 1.1],
  yName,
});

const lesson: Lesson = {
  id: "lab-half-wave",
  course: "EEE 2188",
  title: "Half wave rectifier, with and without a filter",
  topics: ["Half wave rectifier with and without filter"],
  asked:
    "The 21, 22, 23 and 24 series all have it in their manuals or reports. The questions there are the frequency of the output, what the capacitor does, and why a bigger one is better. The board can add efficiency and ripple factor.",
  recap: "board",
  stages: {
    circuit: {
      label:
        "The function generator, a diode and a load of ten kilo ohms in one loop. A capacitor can be put beside the load. Channel 1 looks at the generator, channel 2 at the load, and both share the lower wire as ground.",
      draw: [
        mains(90, 90, 240, { part: "source" }),
        text(36, 210, "v_i", { part: "source" }),
        diode(90, 90, 250, "1N4007", { part: "diode" }),
        line(340, 90, 540, 90),
        line(90, 330, 540, 330),
        resistor(400, 90, 240, "10 kΩ", {
          down: true,
          other: true,
          part: "load",
        }),
        capacitor(540, 90, 240, "C", {
          down: true,
          part: "cap",
          tone: "action",
        }),
        sign(572, 176, true, { part: "cap", tone: "action" }),
        dot(400, 90, { part: "probes" }),
        dot(400, 330, { part: "probes" }),
        dot(90, 90, { part: "probes" }),
        text(90, 52, "CH 1", { part: "probes", tone: "action" }),
        text(400, 52, "CH 2", { part: "probes", tone: "action" }),
        ground(240, 330, { part: "probes" }),
        path("M90 90H400V330H90", { part: "flow", only: true, moves: true }),
        path("M540 217V330H400V90H540V203", {
          part: "empty",
          only: true,
          moves: true,
        }),
      ],
    },
    waves: {
      label:
        "Above, the input, a sine wave of 5 volts. Below, the output: only the positive halves, with a peak of 4.5 volts.",
      draw: [
        graph({
          ...above,
          yMarks: [volt(5)],
          curves: halves.map((half) => ({
            ...half,
            f: sine(5),
            tone: half.part === "plus" ? "action" : "ink",
          })),
        }),
        graph({
          ...below,
          yMarks: [volt(4.5)],
          curves: halves.map((half) => ({
            ...half,
            f: out,
            tone: half.part === "plus" ? "action" : "ink",
          })),
        }),
        path("M100 299H620", {
          part: "mean",
          only: true,
          dashed: true,
          tone: "action",
        }),
        text(634, 276, "V_{dc}", {
          part: "mean",
          only: true,
          tone: "action",
          at: "end",
        }),
      ],
    },
    coupling: {
      label:
        "The same output twice. With DC coupling it stands on zero. With AC coupling its average lies on zero, so it goes from plus 3.1 to minus 1.4 volts.",
      draw: [
        graph({
          ...above,
          y: [-3, 6],
          yName: "DC coupling",
          yMarks: [volt(4.5)],
          curves: [{ f: out, part: "dc", tone: "action" }],
        }),
        graph({
          ...below,
          y: [-3, 6],
          yName: "AC coupling",
          yMarks: [volt(-1.35, "−1.4 V")],
          curves: [{ f: (t) => out(t) - mean, part: "ac", tone: "action" }],
        }),
      ],
    },
    shapes: {
      head: ["Input", "$V_{dc}/V_m$", "$\\eta$", "$r$"],
      rows: [
        ["Triangle", "0.25", "37.5%", "1.29"],
        ["Sine", "0.318", "40.5%", "1.21"],
        ["Square", "0.5", "50%", "1.00"],
      ],
    },
    filter: {
      label:
        "The output at 100 hertz with two capacitors. With 0.22 microfarads it still falls almost to zero. With 10 microfarads it falls by about a tenth.",
      draw: [
        graph({
          ...kept(50, "0.22 µF"),
          curves: [
            { f: small.hump, dashed: true, tone: "soft", part: "small" },
            { f: small.f, part: "small", tone: "action" },
          ],
        }),
        graph({
          ...kept(250, "10 µF"),
          curves: [
            { f: big.hump, dashed: true, tone: "soft", part: "big" },
            { f: big.f, part: "big", tone: "action" },
          ],
        }),
      ],
    },
    board: {
      points: [
        "Circuit, and both waves below each other",
        "$V_{dc} = V_m/\\pi$, output frequency = input frequency",
        "$\\eta = (V_{dc}/V_{rms})^2$: 40.5% at most",
        "$r = \\sqrt{(V_{rms}/V_{dc})^2 - 1} = 1.21$",
        "Bigger $C$ or higher $f$: less ripple",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "What we do and why",
      lines: [
        {
          say: "The mains gives AC, but electronics needs DC. One diode is enough for a first, rough DC.",
          cue: "circuit:diode,source",
        },
        {
          say: "On the bench the function generator takes the place of the mains. Diode and load lie in series, so they share one current.",
          cue: "circuit:source,diode,load,flow",
        },
        {
          say: "In the positive half the diode conducts. The load gets the wave, but about half a volt stays in the diode.",
          cue: "waves:plus",
          formula: "V_{m(out)} = V_m - V_D",
        },
        {
          say: "In the negative half it blocks. No current flows, so the voltage on the load is zero.",
          cue: "waves:minus",
          formula: "",
        },
      ],
    },
    {
      id: "bench",
      title: "Two channels, one ground",
      lines: [
        {
          say: "Channel one goes to the generator, channel two to the load. Both ground clips sit on the lower wire.",
          cue: "circuit:probes",
        },
        {
          say: "Set both channels to DC coupling. AC coupling takes the average away, and the average is the very thing we made.",
          cue: "coupling:dc",
        },
        {
          say: "Then the output seems to go below zero, although the diode is fine.",
          cue: "coupling:ac",
        },
      ],
      stop: {
        question:
          "The input has a peak of 8 V. On the screen, the output goes from +5.2 V to -2.3 V. What is wrong?",
        say: "The input has a peak of eight volts. On the screen, the output goes from plus five point two to minus two point three volts. What is wrong?",
        choices: [
          "The channel is on AC coupling",
          "The diode is shorted",
          "The diode is the wrong way round",
          "The load resistor is too small",
        ],
        answer: 0,
        because:
          "The wave is still 7.5 V high, as it should be, but its average lies on zero. A shorted diode would let the whole sine through, down to -8 V.",
      },
    },
    {
      id: "read",
      title: "Read and calculate",
      lines: [
        {
          say: "Let the scope measure the mean and the RMS value of the output. The mean is our DC. For a sine it is about a third of the peak.",
          cue: "waves:mean,plus",
          formula: "V_{dc} = \\dfrac{V_m}{\\pi} = 0.318V_m",
        },
        {
          say: "The efficiency compares the DC power in the load with its whole power. So both values belong to the output.",
          cue: "waves:mean,plus",
          formula: "\\eta = \\left(\\dfrac{V_{dc}}{V_{rms}}\\right)^2",
        },
        {
          say: "The ripple factor compares the AC that is left over with the DC. Above one means: more ripple than DC.",
          cue: "waves:mean,plus",
          formula: "r = \\sqrt{\\left(\\dfrac{V_{rms}}{V_{dc}}\\right)^2 - 1}",
        },
        {
          say: "Repeat it with a triangle and a square wave. The square does best, because it stays at its peak for the whole half.",
          cue: "shapes",
          formula: "",
        },
      ],
    },
    {
      id: "filter",
      title: "Now with a capacitor",
      lines: [
        {
          say: "Put a capacitor beside the load. It fills up at every peak, and feeds the load while the diode is off.",
          cue: "circuit:cap,empty,load",
        },
        {
          say: "At a hundred hertz, a very small one is empty long before the next peak. Ten microfarads fall by about a tenth.",
          cue: "filter",
        },
        {
          say: "The ripple is small when the capacitor is big, the load is light, and the peaks come often.",
          cue: "filter:big",
          formula: "V_r \\approx \\dfrac{V_m}{f R C}",
        },
        {
          say: "To read this small ripple, AC coupling is right at last. Take away the DC, and turn the volts per square down.",
          cue: "coupling:ac",
        },
      ],
      stop: {
        question:
          "At 100 Hz the ripple is 0.4 V. You turn the generator up to 200 Hz. What happens to the ripple?",
        say: "At a hundred hertz the ripple is zero point four volts. You turn the generator up to two hundred hertz. What happens to the ripple?",
        choices: [
          "It doubles to about 0.8 V",
          "It stays at 0.4 V",
          "It falls to about 0.2 V",
          "It falls to about 0.1 V",
        ],
        answer: 2,
        because:
          "The peaks come twice as often. So the capacitor has only half the time to run down.",
      },
    },
    {
      id: "wrong",
      title: "What goes wrong",
      lines: [
        {
          say: "Ten microfarads are mostly electrolytic. The stripe on the can is minus. Connected the wrong way round, it gets hot and can burst.",
          cue: "circuit:cap",
          formula: "",
        },
        {
          say: "Only negative halves at the output? Then the diode is in backwards. With the big capacitor in place, switch off at once.",
          cue: "circuit:diode,cap",
        },
        {
          say: "Some old reports divide the lost peak by the input, and call it efficiency. That is only the loss in the diode.",
          cue: "waves:plus",
          formula: "\\dfrac{5 - 4.5}{5} = 10\\%\\text{ lost}",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Draw the circuit, and input and output below each other. The output has the same frequency as the input.",
          cue: "board:2",
          formula: "",
        },
        {
          say: "Define efficiency and ripple factor, and know the two numbers for a sine.",
          cue: "board:4",
        },
        {
          say: "Say what the capacitor does, and why a bigger one gives less ripple.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const peak = rand.of([6, 8, 10, 12]);
    const [dc, rms] = rand.of([
      [2.2, 3.5],
      [2.8, 4.5],
      [1.6, 2.6],
      [3.1, 4.9],
    ]);
    const f = rand.of([50, 100, 200]);
    const micro = rand.of([22, 47, 100]);
    const vm = rand.of([9, 12]);
    const ripple = vm / (f * 1e4 * micro * 1e-6);
    const input = rand.of([50, 60, 400]);
    return [
      number(
        `A sine wave with a peak of ${peak} V goes to a half wave rectifier. The diode takes 0.6 V. What peak do you see at the load?`,
        peak - 0.6,
        "V",
        `$${peak} - 0.6 = ${tidy(peak - 0.6)}$ V. The diode only conducts when it has its own voltage.`,
      ),
      number(
        `The output of a half wave rectifier has a mean of ${dc} V and an RMS value of ${rms} V. What is its efficiency?`,
        (100 * dc * dc) / (rms * rms),
        "%",
        `$(${dc}/${rms})^2 = ${tidy((100 * dc * dc) / (rms * rms), 1)}$%. The ideal value for a sine is 40.5%.`,
      ),
      number(
        `The output has a mean of ${dc} V and an RMS value of ${rms} V. What is the ripple factor?`,
        Math.sqrt((rms / dc) ** 2 - 1),
        "",
        `$\\sqrt{(${rms}/${dc})^2 - 1} = ${tidy(Math.sqrt((rms / dc) ** 2 - 1))}$. The ideal value for a sine is 1.21.`,
      ),
      number(
        `The peak at the load is ${vm} V, the load is 10 kΩ, the capacitor has ${micro} µF, and the generator runs at ${f} Hz. How big is the ripple of this half wave rectifier, in volts?`,
        ripple,
        "V",
        `$V_r \\approx V_m/(fRC) = ${vm}/(${f} \\times 10^4 \\times ${micro} \\times 10^{-6}) = ${tidy(ripple, 3)}$ V.`,
        4,
      ),
      number(
        `The input of a half wave rectifier has ${input} Hz. Which frequency has the output?`,
        input,
        "Hz",
        `There is one hump for each period of the input, so it is ${input} Hz too. Only a full wave rectifier doubles it.`,
      ),
      order(
        rand,
        "Put the work in order.",
        [
          "Test the diode, and find its band",
          "Build the circuit without the capacitor",
          "Both channels on DC coupling, clips on ground",
          "Note peak, mean and RMS value",
          "Switch off, and add the capacitor",
          "Read the ripple with AC coupling",
        ],
        "First the bare rectifier, because the capacitor hides its shape. The circuit is off while you change it.",
      ),
      choice(
        rand,
        "You take the load resistor away, but leave the capacitor. The output is a flat line at the peak. Why?",
        [
          "Nothing empties the capacitor between the peaks",
          "The capacitor now blocks the diode in both halves",
          "The scope shows the wrong channel",
          "The capacitor has become much bigger",
        ],
        "The ripple comes from the current of the load. Without a load the capacitor keeps its charge, so a rectifier must be tested with its load.",
      ),
    ];
  },
  viva: [
    {
      ask: "What is a rectifier?",
      say: "A circuit that turns AC into DC. It uses diodes, because they conduct in one direction only.",
    },
    {
      ask: "Which frequency has the output of a half wave rectifier?",
      say: "The same as the input, because there is one hump in each period. With mains that is 50 hertz.",
    },
    {
      ask: "Define the ripple factor.",
      say: "It is the RMS value of the AC part in the output, divided by the DC value. For a half wave rectifier it is 1.21.",
    },
    {
      ask: "What is the efficiency of a half wave rectifier?",
      say: "DC power in the load divided by the AC power that goes in. For a sine it is 4 over pi squared at most, so 40.5 percent. Many books print 40.6.",
    },
    {
      ask: "What does the capacitor do?",
      say: "It charges at the peak, and feeds the load while the diode is off. So the voltage falls less, and the ripple gets smaller.",
    },
    {
      ask: "Why is a bigger capacitor better, and is there a limit?",
      say: "It holds more charge, so it runs down less. But a very big one takes huge short pulses of current, which the diode has to stand.",
    },
    {
      ask: "What is the PIV of the diode, without and with the capacitor?",
      say: "Without it, the peak of the input. With it, twice the peak, because the capacitor still holds plus the peak when the input is at minus the peak.",
    },
    {
      ask: "Why is your output peak lower than the input peak?",
      say: "The silicon diode keeps 0.5 to 0.7 volts for itself, and it only starts to conduct when the input is above that.",
    },
    {
      ask: "Why does the square wave have the best efficiency?",
      say: "It stays at its peak for the whole half. So its mean is closer to its RMS value than with a sine or a triangle.",
    },
    {
      ask: "At 10 kHz a short negative spike appears at the output. Why?",
      say: "The 1N4007 is made for the mains. It needs some microseconds to turn off, and in this time current flows backwards.",
    },
    {
      ask: "Why do you need DC coupling here?",
      say: "AC coupling removes the average of the signal. But this average is the DC that we want to see.",
    },
  ],
};
export default lesson;
