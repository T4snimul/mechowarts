import {
  dot,
  graph,
  line,
  path,
  placeIn,
  resistor,
  source,
  text,
  type Graph,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  besideDown,
  breadboard,
  hole,
  real,
  strip,
  supply,
  tidy,
} from "./parts-eee-me-lab";

/** What we read at five settings of the supply, with 3.17 kΩ in the circuit. */
const straight: [number, number][] = [
  [4, 1.25],
  [8, 2.5],
  [12, 3.76],
  [16, 5.01],
  [20, 6.27],
];
/** At 10 V: the whole resistance in kΩ, and the current in mA. */
const bent: [number, number][] = [
  [1.98, 5.02],
  [3.17, 3.13],
  [4.25, 2.34],
  [5.64, 1.76],
  [6.54, 1.52],
  [10.91, 0.91],
];
const first: Graph = {
  at: [100, 50, 510, 300],
  x: [0, 22],
  y: [0, 7],
  xName: "V (V)",
  yName: "I (mA)",
  xMarks: [4, 8, 12, 16],
  yMarks: [2, 4, 6],
};
const second: Graph = {
  at: [100, 50, 510, 300],
  x: [0, 12],
  y: [0, 6],
  xName: "R_T (kΩ)",
  yName: "I (mA)",
  xMarks: [2, 4, 6, 8],
  yMarks: [2, 4],
};
const on = placeIn(first);
const off = placeIn(second);

const lesson: Lesson = {
  id: "lab-ohm-law",
  course: "EEE 1288",
  title: "Ohm's law: current against voltage and resistance",
  topics: ["Verification of Ohm's law"],
  asked:
    "It is on the present list and in the older manual. A lab quiz asked how the meter is connected for a current, and which shape the I-V graph has.",
  recap: "board",
  stages: {
    circuit: {
      label:
        "A supply with a knob, a voltmeter across it, and in one loop a resistor of 1 kilo ohm, an ammeter and a second resistor.",
      draw: [
        supply(110, 90, 240, "V", { part: "supply" }),
        line(110, 90, 270, 90),
        besideDown(110, 90, 330, 110, { part: "volt" }),
        resistor(270, 90, 130, "1 kΩ", { part: "r" }),
        source(400, 90, 130, "mA", { part: "amp", tone: "action" }),
        line(530, 90, 580, 90),
        resistor(580, 90, 240, "R_x", { down: true, other: true, part: "r x" }),
        line(110, 330, 580, 330),
        path("M110 90H580V330H110", { part: "flow", only: true, moves: true }),
      ],
    },
    board1: {
      label:
        "A breadboard. The five holes below each other are joined inside. One resistor goes from column 3 to column 6, the second from column 6 to column 9.",
      draw: [
        breadboard((c, r) => r === 7 && c > 5 && c < 10),
        strip(2, false, { part: "node one", tone: "action" }),
        strip(5, false, { part: "node", tone: "action" }),
        strip(8, false, { part: "node", tone: "action" }),
        real(2, 5, 1, { part: "r" }),
        real(5, 8, 3, { part: "r" }),
        line(...hole(11, 5), ...hole(11, 9), { part: "wrong" }),
        path(`M${hole(11, 6)[0] - 13} ${hole(11, 6)[1] - 2}h26v68h-26z`, {
          part: "wrong",
          fill: true,
        }),
        text((hole(6, 7)[0] + hole(9, 7)[0]) / 2, hole(8, 7)[1], "shorted", {
          part: "wrong",
        }),
      ],
    },
    straight: {
      label:
        "Current against voltage. Five points lie on a straight line through zero.",
      draw: [
        graph({
          ...first,
          curves: [{ f: (v) => v / 3.19, part: "line", tone: "action" }],
        }),
        straight.map(([v, i]) => dot(...on(v, i), { part: "points" })),
        path(
          `M${on(8, 2.51).join(" ")}L${on(16, 2.51).join(" ")}L${on(16, 5.01).join(" ")}`,
          { part: "slope", dashed: true },
        ),
        text(on(12, 0)[0], on(0, 1.8)[1], "ΔV", { part: "slope" }),
        text(on(16, 0)[0] + 16, on(0, 3.7)[1], "ΔI", {
          part: "slope",
          at: "start",
        }),
      ],
    },
    bent: {
      label:
        "Current against the whole resistance at a fixed 10 volts. The points lie on a curve that falls quickly at first and then slowly.",
      draw: [
        graph({
          ...second,
          curves: [
            { f: (r) => 9.94 / r, from: 1.7, part: "line", tone: "action" },
          ],
        }),
        bent.map(([r, i]) => dot(...off(r, i), { part: "points" })),
        text(off(7.6, 0)[0], off(0, 3.4)[1], "10 V", { part: "line" }),
      ],
    },
    table: {
      head: ["$V$", "$I_M$", "$I_C = V/R_T$", "Dev."],
      rows: [
        ["4 V", "1.25 mA", "1.26 mA", "0.8%"],
        ["8 V", "2.50 mA", "2.52 mA", "0.8%"],
        ["12 V", "3.76 mA", "3.79 mA", "0.8%"],
        ["16 V", "5.01 mA", "5.05 mA", "0.8%"],
        ["20 V", "6.27 mA", "6.31 mA", "0.6%"],
      ],
    },
    board: {
      points: [
        "$V = IR$, while the temperature stays the same",
        "Ammeter in series, voltmeter in parallel",
        "$I$ against $V$: a line through 0, slope $1/R$",
        "$I$ against $R$: a falling curve, a hyperbola",
        "Deviation: $\\dfrac{|I_M - I_C|}{I_M} \\times 100$",
      ],
    },
  },
  scenes: [
    {
      id: "circuit",
      title: "One loop, two meters",
      lines: [
        {
          say: "A supply pushes current around one loop. Turn its knob up, and more current flows. Ohm's law says how much more.",
          cue: "circuit:supply,flow",
          formula: "I = \\dfrac{V}{R}",
        },
        {
          say: "The ammeter goes into the loop, so that the whole current runs through it. Its own resistance is very small.",
          cue: "circuit:amp,flow",
        },
        {
          say: "The voltmeter sits beside the supply. Its resistance is huge, so it takes nearly nothing.",
          cue: "circuit:volt",
        },
        {
          say: "Both resistors are in one loop, so their values add. We call the sum R T.",
          cue: "circuit:r",
          formula: "R_T = 0.99 + 2.18 = 3.17\\text{ kΩ}",
        },
      ],
      stop: {
        question:
          "Someone connects the ammeter straight across the supply, as if it were a voltmeter. What happens?",
        choices: [
          "It shows the voltage of the supply",
          "A very large current flows through the meter",
          "It shows zero, because no resistor is in the way",
          "It shows the right current of the loop",
        ],
        answer: 1,
        because:
          "An ammeter has almost no resistance. Across a supply it is a short, and its fuse blows. It always belongs in series.",
      },
    },
    {
      id: "board1",
      title: "On the breadboard",
      lines: [
        {
          say: "Five holes below each other are one piece of metal inside. Whatever sits in them is connected.",
          cue: "board1:node",
        },
        {
          say: "So the end of the first resistor and the start of the second one share a column. That is a series circuit.",
          cue: "board1:r,node",
        },
        {
          say: "Put both legs of a resistor into the same five holes, and the metal shorts it. The current goes around it.",
          cue: "board1:wrong",
        },
      ],
    },
    {
      id: "voltage",
      title: "First: change the voltage",
      lines: [
        {
          say: "Before you build, measure each resistor with the multimeter. The rings only promise a value within five percent.",
          cue: "circuit:r",
        },
        {
          say: "Now keep the resistors, and raise the voltage in steps. Write down the current each time.",
          cue: "table:3",
        },
        {
          say: "Twice the voltage gives twice the current. The points lie on a straight line through zero, and that is the proof.",
          cue: "straight:points,line",
        },
        {
          say: "The slope of this line is one over R. With volts and milliamperes, the result comes out in kilo ohms.",
          cue: "straight:slope",
          formula: "R = \\dfrac{16 - 8}{5.01 - 2.50} = 3.19\\text{ kΩ}",
        },
      ],
      stop: {
        question:
          "On the same axes, a second resistor gives a steeper line of $I$ against $V$. What do you know about it?",
        say: "On the same axes, a second resistor gives a steeper line of current against voltage. What do you know about it?",
        choices: [
          "Its resistance is smaller",
          "Its resistance is bigger",
          "It does not obey Ohm's law",
          "It was measured with a bigger voltage",
        ],
        answer: 0,
        because:
          "The slope is $I/V = 1/R$. Steeper means more current for the same voltage, so less resistance.",
      },
    },
    {
      id: "resistance",
      title: "Then: change the resistor",
      lines: [
        {
          say: "Leave the supply at ten volts, and exchange the second resistor, from one up to ten kilo ohms.",
          cue: "circuit:x,supply",
          formula: "",
        },
        {
          say: "Now the graph bends. Twice the resistance leaves half the current, so it falls fast at first and then slowly.",
          cue: "bent:points,line",
          formula: "I = \\dfrac{10}{R_T}",
        },
        {
          say: "Our readings are a little below the calculated ones. The ammeter and the wires add some ohms of their own.",
          cue: "table:5",
          formula: "\\dfrac{|1.25 - 1.26|}{1.25} \\times 100 = 0.8\\%",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "State the law with its condition: the temperature stays the same.",
          cue: "board:1",
        },
        {
          say: "Say where each meter goes, and why.",
          cue: "board:2",
        },
        {
          say: "Know both graphs. Voltage gives a straight line, resistance gives a falling curve.",
          cue: "board:4",
        },
        {
          say: "And show one deviation. The data sheet of this lab divides by the measured value.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const volts = rand.of([6, 9, 12, 15]);
    const second = rand.of([2.2, 3.3, 4.7, 5.6]);
    const total = 1 + second;
    const [v1, i1, v2, i2] = rand.of([
      [4, 0.8, 14, 2.8],
      [5, 1, 20, 4],
      [6, 1.5, 18, 4.5],
      [3, 1.2, 12, 4.8],
    ] as const);
    const [meas, calc] = rand.of([
      [2.45, 2.5],
      [3.9, 4],
      [1.57, 1.6],
      [5.35, 5.5],
    ] as const);
    const now = rand.of([1.2, 2.4, 3.6]);
    const times = rand.of([2, 3]);
    const [milli, kilo] = rand.of([
      [5, 2.2],
      [4, 3.3],
      [8, 1],
      [6, 1.5],
    ] as const);
    return [
      number(
        `1 kΩ and ${second} kΩ are in series on ${volts} V. Which current should the ammeter show?`,
        volts / total,
        "mA",
        `$R_T = 1 + ${second} = ${tidy(total)}$ kΩ, and $${volts}/${tidy(total)} = ${tidy(volts / total)}$ mA. Volts divided by kΩ give mA.`,
      ),
      number(
        `Two points of an I-V line are (${v1} V, ${i1} mA) and (${v2} V, ${i2} mA). Which resistance does the slope give?`,
        (v2 - v1) / (i2 - i1),
        "kΩ",
        `The slope is $1/R = \\Delta I/\\Delta V$, so $R = ${v2 - v1}/${tidy(i2 - i1)} = ${tidy((v2 - v1) / (i2 - i1))}$ kΩ.`,
      ),
      number(
        `You measure ${meas} mA and calculate ${calc} mA. How big is the deviation, divided by the measured value?`,
        (100 * (calc - meas)) / meas,
        "%",
        `$(${calc} - ${meas})/${meas} \\times 100 = ${tidy((100 * (calc - meas)) / meas)}$%.`,
        5,
      ),
      number(
        `A circuit takes ${now} mA. The voltage stays, and the whole resistance becomes ${times} times as big. Which current flows now?`,
        now / times,
        "mA",
        `Current and resistance go opposite ways: $${now}/${times} = ${tidy(now / times)}$ mA.`,
      ),
      number(
        `${milli} mA flow through ${kilo} kΩ. How much power heats the resistor?`,
        milli ** 2 * kilo,
        "mW",
        `$P = I^2R = ${milli}^2 \\times ${kilo} = ${tidy(milli ** 2 * kilo)}$ mW. Milliamperes squared times kΩ give mW. A quarter watt resistor takes 250 mW.`,
      ),
      choice(
        rand,
        "You measure a resistor of 4.7 kΩ while it is still in the circuit, and the multimeter shows 0.8 kΩ. What is the reason?",
        [
          "Other parts lie in parallel to it",
          "The resistor is out of its tolerance",
          "The meter needs a bigger voltage",
          "Its legs were touched the wrong way round",
        ],
        "The ohmmeter sends its current through every way it finds. Take one leg out first, and switch the supply off.",
      ),
      sort(
        rand,
        "How is each of them connected?",
        {
          "In series": ["The ammeter", "A second resistor that adds to R"],
          "In parallel": [
            "The voltmeter across R",
            "A resistor that makes the total smaller",
          ],
        },
        "In series the same current goes through both. In parallel both have the same voltage.",
      ),
      order(
        rand,
        "You want one more reading, with another resistor. In which order?",
        [
          "Switch the supply off",
          "Take the old resistor out",
          "Measure the new resistor with the multimeter, and put it in",
          "Switch the supply on and set 10 V",
          "Read the ammeter",
        ],
        "Change parts only without a voltage. The new value has to be known before you can calculate the current.",
      ),
    ];
  },
  viva: [
    {
      ask: "State Ohm's law.",
      say: "At a constant temperature, the current through a conductor is proportional to the voltage across it. V equals I times R.",
    },
    {
      ask: "Why does the law need a constant temperature?",
      say: "Because the resistance itself changes with temperature. In a metal it grows when the metal gets hot, and then the line bends.",
    },
    {
      ask: "What is the slope of the graph of I against V?",
      say: "One over R, the conductance. When you draw V against I instead, the slope is R.",
    },
    {
      ask: "How do you connect a multimeter to measure a current?",
      say: "In series: open the loop and let the current pass through the meter. The red lead goes into the current socket.",
    },
    {
      ask: "Why must an ammeter never go across the supply?",
      say: "Its resistance is nearly zero. It would short the supply, and the fuse of the meter blows.",
    },
    {
      ask: "Why should a voltmeter have a high resistance?",
      say: "So that it takes almost no current. Otherwise it changes the circuit that it measures.",
    },
    {
      ask: "Name something that does not obey Ohm's law.",
      say: "A diode, or a filament lamp. Their graph of current against voltage is not a straight line.",
    },
    {
      ask: "Why is your measured current a little lower than the calculated one?",
      say: "The ammeter, the leads and the contacts of the breadboard add some ohms. Meters also have an accuracy of their own.",
    },
    {
      ask: "What does the fourth ring of a resistor tell you?",
      say: "The tolerance. Gold means five percent, so one kilo ohm may be anything from nine hundred fifty to one thousand fifty ohms.",
    },
    {
      ask: "What is the reciprocal of resistance?",
      say: "Conductance. Its unit is the siemens, which is one ampere per volt.",
    },
  ],
};
export default lesson;
