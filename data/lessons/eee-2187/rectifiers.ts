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
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  diode,
  mains,
  sign,
  sine,
  slanted,
  stacked,
  tidy,
  turns,
} from "./parts-diodes";

const halves = [
  { part: "plus", from: 0 },
  { part: "minus", from: 0.5 },
  { part: "plus", from: 1 },
  { part: "minus", from: 1.5 },
];
/** One curve for each half of the wave, so that it can be pointed at. */
const byHalves = (frame: Graph, f: (t: number) => number, own = ""): Draw =>
  graph({
    ...frame,
    curves: halves.map(({ part, from }) => ({
      f,
      from,
      to: from + 0.5,
      part: `${part} ${own}`,
      tone: part === "plus" ? ("action" as const) : ("ink" as const),
    })),
  });

const beside = (top: number): Graph => ({
  at: [410, top, 240, 130],
  x: [0, 2],
  y: [-1.25, 1.25],
  yMarks: [[1, "V_m"]],
});

/** Four diodes, with the load in the middle. */
const bridge: Draw = [
  mains(80, 40, 320, { part: "source" }),
  path("M80 40H380M80 360H380", { part: "source" }),
  sign(48, 150, true, { part: "one" }, 9),
  sign(48, 250, false, { part: "one" }, 9),
  slanted([380, 40], [540, 200], { part: "one d1" }),
  slanted([220, 200], [380, 360], { part: "one d3" }),
  slanted([380, 360], [540, 200], { part: "two d2" }),
  slanted([220, 200], [380, 40], { part: "two d4" }),
  text(496, 88, "D_1", { part: "one d1", at: "start" }),
  text(496, 312, "D_2", { part: "two d2", at: "start" }),
  text(264, 312, "D_3", { part: "one d3", at: "end" }),
  text(264, 88, "D_4", { part: "two d4", at: "end" }),
  resistor(220, 200, 320, "R_L", { part: "load" }),
  sign(490, 228, true, { part: "load" }),
  sign(270, 228, false, { part: "load" }),
  [
    [380, 40],
    [540, 200],
    [380, 360],
    [220, 200],
  ].map(([x, y]) => dot(x, y)),
  path("M80 40H380L540 200H220L380 360H80", {
    part: "flow1",
    only: true,
    moves: true,
  }),
  path("M80 360H380L540 200H220L380 40H80", {
    part: "flow2",
    only: true,
    moves: true,
  }),
];

const lesson: Lesson = {
  id: "rectifiers",
  course: "EEE 2187",
  title: "Half wave and full wave rectifiers",
  topics: ["Half wave and full wave rectifiers"],
  asked:
    "In eight of the ten finals, for 4 or 5 marks: draw the centre tapped rectifier or the bridge, explain it with its waves, and give the DC voltage and the PIV.",
  recap: "write",
  stages: {
    half: {
      label:
        "Left, an AC source, a diode and a load in one loop. Right, the input is a sine wave. The output has only its positive halves.",
      draw: [
        mains(70, 100, 220, { part: "source" }),
        diode(70, 100, 190, "D", { part: "diode" }),
        resistor(260, 100, 220, "R_L", { down: true, part: "load" }),
        line(70, 320, 260, 320),
        path("M70 100H260V320H70", { part: "flow", only: true, moves: true }),
        byHalves({ ...beside(40), yName: "v_i" }, sine(1)),
        byHalves({ ...beside(245), yName: "v_o" }, (t) =>
          Math.max(0, sine(1)(t)),
        ),
        graph({
          ...beside(245),
          curves: [
            {
              f: () => 1 / Math.PI,
              dashed: true,
              part: "mean",
              tone: "action",
              only: true,
            },
          ],
          yMarks: [],
        }).slice(2),
        text(650, 260, "V_{dc}", {
          part: "mean",
          tone: "action",
          only: true,
          at: "end",
        }),
      ],
    },
    centre: {
      label:
        "A transformer whose second coil has a wire in its middle. A diode goes from each end to the same point. The load lies between this point and the middle wire.",
      draw: [
        turns(50, 110, 200, 5, false, { part: "coils" }),
        path("M50 110H20M50 310H20", { part: "coils" }),
        path("M86 90V330M96 90V330", { part: "coils" }),
        turns(140, 70, 280, 8, true, { part: "coils" }),
        text(156, 125, "V_m", { part: "coils", at: "start" }),
        text(156, 297, "V_m", { part: "coils", at: "start" }),
        diode(140, 70, 400, "D_1", { part: "one", tone: "action" }),
        diode(140, 350, 400, "D_2", { part: "two", other: true }),
        line(540, 70, 540, 350),
        dot(540, 210),
        dot(140, 210, { part: "tap" }),
        resistor(140, 210, 400, "R_L", { part: "load tap" }),
        sign(480, 240, true, { part: "load" }),
        sign(230, 240, false, { part: "load" }),
        path("M140 70H540V210H140", {
          part: "flow1",
          only: true,
          moves: true,
        }),
        path("M140 350H540V210H140", {
          part: "flow2",
          only: true,
          moves: true,
        }),
        text(560, 70, "+V_m", { part: "piv", only: true, at: "start" }),
        text(156, 396, "−V_m", { part: "piv", only: true, at: "start" }),
      ],
    },
    full: {
      label:
        "Above, the input, a sine wave. Below, the output of a full wave rectifier: the negative halves are turned up, so there are two humps in each period. Its average is 0.636 of the peak.",
      draw: [
        byHalves(
          { ...stacked(1.25, -1.25)[0], yName: "v_i", yMarks: [[1, "V_m"]] },
          sine(1),
        ),
        byHalves(
          { ...stacked(1.25, -1.25)[1], yName: "v_o", yMarks: [[1, "V_m"]] },
          (t) => Math.abs(sine(1)(t)),
        ),
        graph({
          ...stacked(1.25, -1.25)[1],
          curves: [
            {
              f: () => 2 / Math.PI,
              dashed: true,
              part: "mean",
              tone: "action",
              only: true,
            },
          ],
        }).slice(2),
        text(628, 272, "V_{dc}", {
          part: "mean",
          tone: "action",
          only: true,
          at: "start",
          small: true,
        }),
      ],
    },
    bridge: {
      label:
        "A bridge rectifier. The source is at the upper and the lower corner of a diamond of four diodes. The load lies between the left and the right corner, and the right one is plus.",
      draw: bridge,
    },
    compare: {
      head: ["", "Half", "Centre", "Bridge"],
      rows: [
        ["Diodes", "1", "2", "4"],
        ["$V_{dc}/V_m$", "0.318", "0.636", "0.636"],
        ["Lost", "0.7 V", "0.7 V", "1.4 V"],
        ["PIV", "$V_m$", "$2V_m$", "$V_m$"],
        ["Output", "50 Hz", "100 Hz", "100 Hz"],
        ["$r$", "1.21", "0.48", "0.48"],
      ],
    },
    write: {
      steps: [
        "Circuit, with the path of each half",
        "Input and output wave below each other",
        "$V_{dc}$: $0.318V_m$ or $0.636V_m$",
        "Silicon: 0.7 V less for each diode in the path",
        "PIV: bridge $V_m$, centre tap $2V_m$",
      ],
    },
  },
  scenes: [
    {
      id: "half",
      title: "One diode",
      lines: [
        {
          say: "The mains gives AC, but electronics needs DC. A rectifier makes the change, and the smallest one is a single diode.",
          cue: "half",
        },
        {
          say: "In the positive half the diode is on, and the load gets the input voltage.",
          cue: "half:plus,flow,diode,load",
        },
        {
          say: "In the negative half it is off, and the output is zero. It then has to hold the whole peak, so that is its PIV.",
          cue: "half:minus,diode",
          formula: "\\text{PIV} \\ge V_m",
        },
        {
          say: "The DC voltage is the average of the output. Integrate the half wave, and divide by the whole period.",
          cue: "half:mean,plus,minus",
          formula:
            "V_{dc} = \\dfrac{1}{2\\pi}\\int_0^{\\pi} V_m\\sin\\theta\\,d\\theta = \\dfrac{V_m}{\\pi}",
        },
        {
          say: "That is about zero point three two of the peak. With a silicon diode, first take zero point seven volts off the peak.",
          cue: "half:mean,diode",
          formula: "V_{dc} \\approx 0.318(V_m - 0.7)",
        },
      ],
      stop: {
        question:
          "A half wave rectifier with an ideal diode gets a peak of 20 V. How big is $V_{dc}$?",
        say: "A half wave rectifier with an ideal diode gets a peak of twenty volts. How big is the DC voltage?",
        choices: ["6.4 V", "12.7 V", "10 V", "14.1 V"],
        answer: 0,
        because:
          "$20/\\pi = 6.4$ V. The 12.7 V belong to a full wave rectifier, and 14.1 V would be the RMS value of the whole sine.",
      },
    },
    {
      id: "centre",
      title: "Two diodes and a centre tap",
      lines: [
        {
          say: "Half of the wave is lost. To use both halves, take a transformer with a wire in the middle of its second coil: a centre tap.",
          cue: "centre:coils,tap",
          formula: "",
        },
        {
          say: "In the positive half the upper end is plus. D one conducts, and current runs through the load to the middle.",
          text: "In the positive half the upper end is plus. $D_1$ conducts, and current runs through the load to the middle.",
          cue: "centre:one,flow1,load",
        },
        {
          say: "In the negative half the lower end is plus. Now D two conducts, and the current runs through the load in the same direction.",
          text: "In the negative half the lower end is plus. Now $D_2$ conducts, and the current runs through the load in the same direction.",
          cue: "centre:two,flow2,load",
        },
        {
          say: "So both halves arrive, and the average is twice as big.",
          cue: "full:mean,plus,minus",
          formula: "V_{dc} = \\dfrac{2V_m}{\\pi} = 0.636V_m",
        },
        {
          say: "Look at D two while it is off. One end is at plus V m, through D one. The other end is at minus V m. So it holds twice the peak.",
          text: "Look at $D_2$ while it is off. One end is at $+V_m$, through $D_1$. The other end is at $-V_m$. So it holds twice the peak.",
          cue: "centre:two,one,piv",
          formula: "V_m - (-V_m) \\;\\Rightarrow\\; \\text{PIV} \\ge 2V_m",
        },
      ],
    },
    {
      id: "bridge",
      title: "The bridge",
      lines: [
        {
          say: "A bridge needs no centre tap. It has four diodes, with the load in the middle.",
          cue: "bridge",
          formula: "",
        },
        {
          say: "In the positive half, current goes through D one, the load and D three.",
          text: "In the positive half, current goes through $D_1$, the load and $D_3$.",
          cue: "bridge:one,load,flow1",
        },
        {
          say: "In the negative half, it goes through D two, the load and D four. Again it runs the same way through the load.",
          text: "In the negative half, it goes through $D_2$, the load and $D_4$. Again it runs the same way through the load.",
          cue: "bridge:two,load,flow2",
        },
        {
          say: "Two diodes are always in the path. So with silicon, twice zero point seven volts are lost.",
          cue: "bridge:one,load",
          formula: "V_{dc} \\approx 0.636(V_m - 1.4)",
        },
        {
          say: "While D one is on, D four lies straight across the load. So each diode holds only the peak, half as much as with a centre tap.",
          text: "While $D_1$ is on, $D_4$ lies straight across the load. So each diode holds only the peak, half as much as with a centre tap.",
          cue: "bridge:d1,d4,load",
          formula: "\\text{PIV} \\ge V_m",
        },
      ],
      stop: {
        question:
          "The load needs a peak of 50 V. Which PIV does each diode need with a centre tap, and which in a bridge?",
        say: "The load needs a peak of fifty volts. Which PIV does each diode need with a centre tap, and which in a bridge?",
        choices: [
          "50 V and 100 V",
          "50 V in both",
          "100 V and 50 V",
          "100 V in both",
        ],
        answer: 2,
        because:
          "With a centre tap, the diode that is off has $+50$ V on one end and $-50$ V on the other. In a bridge it has only the load voltage.",
      },
    },
    {
      id: "compare",
      title: "Which one is best?",
      lines: [
        {
          say: "Here they are side by side. The ripple factor r compares the waves that are left with the DC. Full wave is much smoother.",
          cue: "compare",
          formula: "",
        },
        {
          say: "Mostly the bridge wins: a simple transformer, and half the PIV. But at low voltages it helps that the centre tap loses only one drop.",
          cue: "compare",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw the circuit, and mark the current in both halves.",
          cue: "write:1",
        },
        {
          say: "Below it, draw input and output with the same time axis.",
          cue: "write:2",
        },
        {
          say: "Then the DC voltage. Show the integral when they say derive.",
          cue: "write:3",
        },
        {
          say: "For real diodes, take one drop off the peak for each diode in the path.",
          cue: "write:4",
        },
        {
          say: "Last the PIV, with one loop that proves it.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const half = rand.of([5, 10, 15, 30]);
    const full = rand.of([12, 18, 25, 40]);
    const each = rand.of([6, 9, 12, 15]);
    const ohms = rand.of([100, 200, 500]);
    const strong = rand.of([20, 31.4, 47]);
    return [
      number(
        `A half wave rectifier with a silicon diode gets a sine with a peak of ${half} V. How big is $V_{dc}$?`,
        (half - 0.7) / Math.PI,
        "V",
        `The peak at the load is ${tidy(half - 0.7)} V. So $V_{dc} = 0.318 \\times ${tidy(half - 0.7)} = ${tidy((half - 0.7) / Math.PI)}$ V.`,
      ),
      number(
        `A bridge with four silicon diodes gets a sine with a peak of ${full} V. How big is $V_{dc}$?`,
        (2 * (full - 1.4)) / Math.PI,
        "V",
        `Two diodes are in the path: $${full} - 1.4 = ${tidy(full - 1.4)}$ V. Then $0.636 \\times ${tidy(full - 1.4)} = ${tidy((2 * (full - 1.4)) / Math.PI)}$ V.`,
      ),
      number(
        `Each half of a centre tapped coil gives ${each} V RMS. Which PIV does each diode need at least? Take the diodes as ideal.`,
        2 * Math.SQRT2 * each,
        "V",
        `$V_m = \\sqrt2 \\times ${each} = ${tidy(Math.SQRT2 * each)}$ V. The diode that is off holds $2V_m = ${tidy(2 * Math.SQRT2 * each, 1)}$ V.`,
      ),
      number(
        `The load of a full wave rectifier has ${ohms} Ω, and the peak at the load is ${strong} V. How big is the DC current, in mA?`,
        (2000 * strong) / Math.PI / ohms,
        "mA",
        `$V_{dc} = 0.636 \\times ${strong} = ${tidy((2 * strong) / Math.PI)}$ V, and over ${ohms} Ω that makes ${tidy((2000 * strong) / Math.PI / ohms, 1)} mA.`,
      ),
      sort(
        rand,
        "Centre tap or bridge?",
        {
          "Centre tap": [
            "Two diodes",
            "Each diode holds twice the peak",
            "The second coil has three wires",
          ],
          Bridge: [
            "Four diodes",
            "Each diode holds only the peak",
            "Two diode drops are lost",
          ],
        },
        "The centre tap saves diodes, but needs a special transformer and a higher PIV.",
      ),
      choice(
        rand,
        "One diode of a bridge burns out and is now a gap. What does the load get?",
        [
          "A half wave, because only one pair still works",
          "Nothing, because the bridge needs all four",
          "A full wave with half of the peak",
          "AC, because one half is no longer turned",
        ],
        "The pair with the broken diode can’t conduct any more. The other pair still does its half of the wave.",
      ),
      choice(
        rand,
        "Someone turns the diode of a half wave rectifier around. What changes at the output?",
        [
          "Only the negative halves pass, so $V_{dc}$ is negative",
          "Nothing passes any more, so $V_{dc}$ is zero",
          "Nothing, because the input is symmetric",
          "Both halves pass, so $V_{dc}$ is twice as big",
        ],
        "Now the arrow points to the source. The diode is on when the input is negative: $V_{dc} = -0.318V_m$.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Draw a full wave bridge rectifier with silicon diodes. Explain how it works with the waves of input and output, and derive its DC output voltage.",
      guide: [
        [
          1,
          "The circuit: four diodes, the source at two corners, the load between the other two",
        ],
        [
          1,
          "In each half two opposite diodes conduct, and the current runs the same way through the load",
        ],
        [
          1,
          "Input and output below each other. The peak of the output is $V_m - 1.4$ V",
        ],
        [
          1,
          "$V_{dc} = \\dfrac{1}{\\pi}\\int_0^{\\pi} V_p\\sin\\theta\\,d\\theta = \\dfrac{2V_p}{\\pi}$",
        ],
        [1, "With $V_p = V_m - 1.4$: $V_{dc} \\approx 0.636(V_m - 1.4)$"],
      ],
    }),
    (rand) => {
      const each = rand.of([8, 10, 20]);
      const ohms = rand.of([50, 100, 220]);
      const peak = Math.SQRT2 * each;
      const top = peak - 0.7;
      const mean = (2 * top) / Math.PI;
      return {
        ask: `Each half of a centre tapped coil gives ${each} V RMS. Two silicon diodes feed a load of ${ohms} Ω. Find the peak at the load, the DC voltage, the DC current, and the highest reverse voltage of a diode.`,
        guide: [
          [
            1,
            `$V_m = \\sqrt2 \\times ${each} = ${tidy(peak)}$ V, so the peak at the load is $${tidy(peak)} - 0.7 = ${tidy(top)}$ V`,
          ],
          [1, `$V_{dc} = 0.636 \\times ${tidy(top)} = ${tidy(mean)}$ V`],
          [
            1,
            `$I_{dc} = ${tidy(mean)}/${ohms} = ${tidy((1000 * mean) / ohms, 1)}$ mA`,
          ],
          [
            1,
            `The diode that is off: $${tidy(top)} + ${tidy(peak)} = ${tidy(top + peak, 1)}$ V, just below $2V_m$`,
          ],
        ],
      };
    },
  ],
  past: {
    test: [],
    final: [
      "0d977fcb-30bb-4745-9e50-304b1dcd915f",
      "25f1c364-43b5-4a72-b98f-3c0ce5845f27",
      "3452b628-5d19-4e7b-9639-1cc4bc85a68b",
      "c6b2e4d4-0444-4f68-9eca-c611662258fc",
      "f2a7d507-81a7-4a41-a503-f98360a0b568",
      "b374d0f6-1452-49f2-893c-c63bee772797",
    ],
  },
};
export default lesson;
