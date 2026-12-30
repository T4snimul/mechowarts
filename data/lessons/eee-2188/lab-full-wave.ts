import {
  dot,
  graph,
  ground,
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
  turns,
} from "../eee-2187/parts-diodes";
import { held, pair, tidy, volt } from "./parts-lab-eee";

const halves = [
  { part: "plus", from: 0, to: 0.5 },
  { part: "minus", from: 0.5, to: 1 },
  { part: "plus", from: 1, to: 1.5 },
  { part: "minus", from: 1.5, to: 2 },
];
/** One curve for each half of the wave, so that it can be pointed at. */
const byHalves = (frame: Graph, f: (t: number) => number): Draw =>
  graph({
    ...frame,
    curves: halves.map((half) => ({
      ...half,
      f,
      tone: half.part === "plus" ? ("action" as const) : ("ink" as const),
    })),
  });
const [above, below] = pair([-20, 20]);
const out = (t: number) => Math.max(0, Math.abs(sine(17)(t)) - 0.7);

/** The two outputs with 10 µF and 10 kΩ at 50 Hz. The peak is 1. */
const [once, twice] = [held(5, 1), held(5, 2)];
const kept = (top: number, yName: string): Graph => ({
  at: [100, top, 520, 120],
  x: [0, 2],
  y: [0, 1.1],
  yName,
  xMarks: [[1, "20 ms"]],
});

const lesson: Lesson = {
  id: "lab-full-wave",
  course: "EEE 2188",
  title: "Full wave rectifiers: centre tap and bridge",
  topics: ["Full wave rectifier, centre tapped and bridge"],
  asked:
    "It stands in the manuals or reports of the 21, 22, 23 and 24 series. Their questions are which transformer the circuit needs, the frequency of the output, and the ripple factor. The board can ask why the bridge won.",
  recap: "board",
  stages: {
    waves: {
      label:
        "Above, one half of the secondary winding, a sine wave with a peak of 17 volts. Below, the output: two humps in each period, with a peak of 16.3 volts.",
      draw: [
        byHalves({ ...above, yMarks: [volt(17)] }, sine(17)),
        byHalves({ ...below, yMarks: [volt(16.3)] }, out),
        path("M100 277H620", {
          part: "mean",
          only: true,
          dashed: true,
          tone: "action",
        }),
        text(628, 264, "V_{dc}", {
          part: "mean",
          only: true,
          tone: "action",
          at: "start",
        }),
      ],
    },
    centre: {
      label:
        "A transformer whose second winding has a wire in its middle. A diode goes from each end to the same point. The load lies between this point and the middle wire.",
      draw: [
        turns(50, 110, 200, 5, false, { part: "primary" }),
        path("M50 110H20M50 310H20", { part: "primary" }),
        text(48, 80, "230 V", { part: "primary", small: true }),
        path("M86 90V330M96 90V330", { part: "secondary" }),
        turns(140, 70, 280, 8, true, { part: "secondary" }),
        text(156, 125, "12 V", { part: "secondary", at: "start" }),
        text(156, 297, "12 V", { part: "secondary", at: "start" }),
        diode(140, 70, 400, "D_1", { part: "one", tone: "action" }),
        diode(140, 350, 400, "D_2", { part: "two", other: true }),
        line(540, 70, 540, 350),
        dot(540, 210),
        dot(140, 210, { part: "tap" }),
        resistor(140, 210, 400, "10 kΩ", { part: "load tap" }),
        sign(480, 240, true, { part: "load" }),
        sign(230, 240, false, { part: "load" }),
        path("M140 70H540V210H140", { part: "flow1", only: true, moves: true }),
        path("M140 350H540V210H140", {
          part: "flow2",
          only: true,
          moves: true,
        }),
      ],
    },
    bridge: {
      label:
        "Four diodes in a diamond. The winding feeds the upper and the lower corner. The load lies between the left corner, which is minus, and the right corner, which is plus.",
      draw: [
        mains(80, 40, 320, { part: "source" }),
        path("M80 40H380M80 360H380", { part: "source" }),
        text(116, 200, "12 V", { part: "source", at: "start" }),
        slanted([380, 40], [540, 200], { part: "one d1" }),
        slanted([220, 200], [380, 360], { part: "one d3" }),
        slanted([380, 360], [540, 200], { part: "two d2" }),
        slanted([220, 200], [380, 40], { part: "two d4" }),
        text(496, 88, "D_1", { part: "one d1", at: "start" }),
        text(496, 312, "D_2", { part: "two d2", at: "start" }),
        text(264, 312, "D_3", { part: "one d3", at: "end" }),
        text(264, 88, "D_4", { part: "two d4", at: "end" }),
        resistor(220, 200, 320, "10 kΩ", { part: "load" }),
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
        line(540, 200, 580, 200, { part: "clip" }),
        text(592, 200, "CH 2", { part: "clip", at: "start", tone: "action" }),
        ground(220, 200, { part: "clip" }),
        ground(150, 360, { part: "trap", only: true, tone: "action" }),
        text(190, 392, "second clip", {
          part: "trap",
          only: true,
          tone: "action",
          at: "start",
        }),
        path("M80 360H380L220 200L380 40H80", {
          part: "short",
          only: true,
          moves: true,
        }),
      ],
    },
    table: {
      head: ["At 12 V", "Centre tap", "Bridge"],
      rows: [
        ["Peak in", "17.0 V", "17.0 V"],
        ["Diodes in the path", "1", "2"],
        ["Peak out", "16.3 V", "15.6 V"],
        ["Mean", "10.1 V", "9.4 V"],
        ["PIV of a diode", "33 V", "16 V"],
      ],
    },
    filter: {
      label:
        "Two outputs with the same capacitor and load. The half wave output has one peak in 20 milliseconds, and falls by 17 percent. The full wave output has two, and falls by 8 percent.",
      draw: [
        graph({
          ...kept(50, "half wave"),
          curves: [
            { f: once.hump, dashed: true, tone: "soft", part: "half" },
            { f: once.f, part: "half" },
          ],
        }),
        graph({
          ...kept(250, "full wave"),
          curves: [
            { f: twice.hump, dashed: true, tone: "soft", part: "full" },
            { f: twice.f, part: "full", tone: "action" },
          ],
        }),
      ],
    },
    faults: {
      head: ["You see", "Look for"],
      rows: [
        ["One hump missing", "An open diode, or half of the winding"],
        ["Fuse blows, diode hot", "A diode turned round"],
        ["Only a small ripple", "AC coupling, or the AC range"],
        ["Nothing at 1 V input", "Two diodes take it all"],
      ],
    },
    board: {
      points: [
        "Both circuits, with the path of each half",
        "$V_{dc} = 2V_m/\\pi = 0.636V_m$",
        "Output 100 Hz from 50 Hz",
        "$\\eta = 81$%, $r = 0.48$",
        "PIV: centre tap $2V_m$, bridge $V_m$",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "What we do and why",
      lines: [
        {
          say: "A half wave rectifier throws half of the wave away. A full wave rectifier uses both halves, and turns the negative one round.",
          cue: "waves:plus,minus",
        },
        {
          say: "So there are two humps in each period. The mean is twice as high, and the gaps are gone.",
          cue: "waves:mean,plus,minus",
          formula: "V_{dc} = \\dfrac{2V_m}{\\pi} = 0.636V_m",
        },
        {
          say: "You build it twice. Once with two diodes and a winding with a middle wire, and once with four diodes.",
          cue: "centre:one,two,tap",
          formula: "",
        },
      ],
    },
    {
      id: "centre",
      title: "The centre tap",
      lines: [
        {
          say: "The primary is on the mains, and the mains can kill. Build with the plug out, and never touch these two wires.",
          cue: "centre:primary",
        },
        {
          say: "Check the secondary with the AC range. Twelve volts from each end to the middle wire, and twenty four from end to end.",
          cue: "centre:secondary,tap",
        },
        {
          say: "In one half, the upper end is plus. The current goes through the first diode and the load, back to the middle.",
          cue: "centre:one,flow1,load",
        },
        {
          say: "In the other half, the lower end is plus. The second diode takes over, and the load sees the same direction.",
          cue: "centre:two,flow2,load",
        },
        {
          say: "Twelve volts is the RMS value, so the peak is seventeen. One diode takes its part, and the scope shows about sixteen.",
          cue: "table:3",
          formula: "V_m = 12\\sqrt2 = 17\\text{ V}",
        },
      ],
      stop: {
        question:
          "You put channel 1 across the whole secondary of a 12-0-12 V transformer. Its peak is 34 V, but the output only reaches 16.3 V. Is something broken?",
        say: "You put channel one across the whole secondary of this transformer. Its peak is thirty four volts, but the output only reaches sixteen. Is something broken?",
        choices: [
          "Yes, one of the diodes is open",
          "No, each diode only works with half of the winding",
          "Yes, the load is too small",
          "No, the filter takes the other half",
        ],
        answer: 1,
        because:
          "The load goes back to the middle wire. So it gets the 17 V peak of one half, less 0.7 V for one diode.",
      },
    },
    {
      id: "bridge",
      title: "The bridge",
      lines: [
        {
          say: "The bridge needs no middle wire. The winding feeds two corners, and the load lies between the other two.",
          cue: "bridge:source,load",
          formula: "",
        },
        {
          say: "Upper corner plus: the current goes through diode one, the load, and diode three.",
          cue: "bridge:one,flow1",
        },
        {
          say: "Lower corner plus: now it's diode two, the load in the same direction, and diode four.",
          cue: "bridge:two,flow2",
        },
        {
          say: "There are always two diodes in the path. So the output is about one and a half volts below the input.",
          cue: "table:4",
        },
        {
          say: "Careful with the scope. All its ground clips are one wire. The first one sits at the minus of the load.",
          cue: "bridge:clip",
        },
        {
          say: "Put a second one on the winding, and it shorts diode three. In every other half, diode four then lies straight across the winding.",
          cue: "bridge:trap,clip,short,d4",
        },
      ],
      stop: {
        question: "How do you measure input and output of the bridge safely?",
        choices: [
          "One after the other, with only one clip connected",
          "Both at once, with both clips on the winding",
          "Both at once, with the clips on different corners",
          "With the earth pin of the scope cut off",
        ],
        answer: 0,
        because:
          "The secondary floats, so one clip may sit anywhere. Two clips on different points join these points. Cutting the earth pin puts you in danger.",
      },
    },
    {
      id: "filter",
      title: "Now with a capacitor",
      lines: [
        {
          say: "Ten microfarads across the load, plus to plus. The peaks now come every ten milliseconds, so the voltage has half the time to fall.",
          cue: "filter:half,full",
          formula: "V_r \\approx \\dfrac{V_m}{2fRC}",
        },
        {
          say: "Switch the meter to AC, and you read very little, a few hundred millivolts. Nothing is lost: that is only the ripple.",
          cue: "filter:full",
        },
        {
          say: "The useful output is the DC reading. It has gone up, from about ten volts to nearly the peak.",
          cue: "filter:full",
        },
      ],
    },
    {
      id: "wrong",
      title: "What goes wrong",
      lines: [
        {
          say: "One hump is missing? A diode is open, and you have a half wave rectifier. The output is back at fifty hertz.",
          cue: "faults:1",
          formula: "",
        },
        {
          say: "One diode turned round in a bridge is worse. In one half, two diodes lie straight across the winding.",
          cue: "faults:2",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Draw both circuits, and show the way of the current in each half.",
          cue: "board:1",
        },
        {
          say: "Give the mean, the frequency, the efficiency and the ripple factor, and compare them with the half wave.",
          cue: "board:4",
        },
        {
          say: "Say why the bridge is used more: a simple winding, and half the reverse voltage. The price is one more diode drop.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const rms = rand.of([6, 9, 15, 18]);
    const peak = rms * Math.SQRT2;
    const top = rand.of([8, 10, 14, 20]);
    const micro = rand.of([47, 100, 220]);
    const kilo = rand.of([1, 2.2, 4.7]);
    const ripple = 12 / (2 * 50 * kilo * micro * 1e-3);
    const half = rand.of([12, 16, 25]);
    const hertz = rand.of([50, 60, 400]);
    return [
      number(
        `A bridge rectifier hangs on a winding of ${rms} V (RMS). Each diode takes 0.7 V. What peak do you see at the load?`,
        peak - 1.4,
        "V",
        `The peak of the winding is $${rms}\\sqrt2 = ${tidy(peak)}$ V, and two diodes are in the path: $${tidy(peak)} - 1.4 = ${tidy(peak - 1.4)}$ V.`,
      ),
      number(
        `A transformer has ${rms}-0-${rms} V (RMS) and feeds a centre tap rectifier. Each diode takes 0.7 V. What peak do you see at the load?`,
        peak - 0.7,
        "V",
        `Each half gives a peak of $${rms}\\sqrt2 = ${tidy(peak)}$ V, and one diode is in the path: $${tidy(peak - 0.7)}$ V.`,
      ),
      number(
        `The output of a full wave rectifier without a capacitor has a peak of ${top} V. What does a DC voltmeter show?`,
        (2 * top) / Math.PI,
        "V",
        `It shows the mean, $2V_m/\\pi = 0.636 \\times ${top} = ${tidy((2 * top) / Math.PI)}$ V.`,
      ),
      number(
        `Each half of a centre tapped winding has a peak of ${half} V. How much must a diode stand in reverse, at least? Take ideal diodes.`,
        2 * half,
        "V",
        `The blocking diode has the plus peak on one side, from the load, and the minus peak on the other: $2 \\times ${half} = ${2 * half}$ V.`,
      ),
      number(
        `A full wave rectifier on 50 Hz has a peak of 12 V, a load of ${kilo} kΩ and a capacitor of ${micro} µF. How big is the ripple, in volts?`,
        ripple,
        "V",
        `$V_r \\approx V_m/(2fRC) = 12/(100 \\times ${kilo} \\times 10^3 \\times ${micro} \\times 10^{-6}) = ${tidy(ripple, 3)}$ V.`,
        4,
      ),
      choice(
        rand,
        `The input of a full wave rectifier has ${hertz} Hz. The scope shows humps at ${hertz} Hz too. What is wrong?`,
        [
          "One diode doesn’t conduct, so every other hump is missing",
          "Nothing, input and output always have the same frequency",
          "The capacitor is too big",
          "One diode is shorted, which halves the frequency",
        ],
        `A full wave output has ${2 * hertz} Hz. A hump for each period means that only one half gets through.`,
      ),
      sort(
        rand,
        "Centre tap or bridge?",
        {
          "Centre tap": [
            "Two diodes",
            "One diode drop in the path",
            "Needs a middle wire",
          ],
          Bridge: [
            "Four diodes",
            "Two diode drops in the path",
            "A diode stands only one peak",
          ],
        },
        "The bridge saves the middle wire and half the reverse voltage. It pays with two more diodes and one more drop.",
      ),
    ];
  },
  viva: [
    {
      ask: "Which transformer does each circuit need?",
      say: "The centre tap circuit needs a secondary with a wire in its middle. The bridge works with any simple secondary.",
    },
    {
      ask: "Which frequency has the output?",
      say: "Twice that of the input, so 100 hertz from the mains. Both halves of each period make a hump.",
    },
    {
      ask: "What are efficiency and ripple factor of a full wave rectifier?",
      say: "The efficiency is 81 percent at most, twice that of the half wave. The ripple factor is 0.48.",
    },
    {
      ask: "What is the PIV in both circuits?",
      say: "In the centre tap circuit it is twice the peak of one half of the winding. In the bridge it is only one peak.",
    },
    {
      ask: "Why is the bridge used more often?",
      say: "It needs no middle wire, it uses the whole winding all the time, and its diodes can be made for half the voltage.",
    },
    {
      ask: "When would you still take the centre tap?",
      say: "At low voltages. There one diode drop less makes a real difference.",
    },
    {
      ask: "Why is the output of your bridge about 1.4 V below the input?",
      say: "The current always goes through two diodes, one on its way to the load and one on its way back. Each keeps about 0.7 volts.",
    },
    {
      ask: "Why can’t you connect both probes to a bridge at once?",
      say: "The ground clips of a scope are joined. One at the load and one at the winding would short a diode.",
    },
    {
      ask: "What happens when one diode of the bridge is open?",
      say: "Only one half gets through. The output is that of a half wave rectifier, with half the mean and the frequency of the input.",
    },
    {
      ask: "Why is the ripple smaller than with a half wave rectifier?",
      say: "The peaks come twice as often. So the capacitor has only half the time to run down.",
    },
    {
      ask: "What does a transformer do for safety here?",
      say: "It lowers the voltage, and it separates the circuit from the mains. The secondary has no connection to earth or phase.",
    },
  ],
};
export default lesson;
