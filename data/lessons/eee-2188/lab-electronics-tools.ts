import {
  arrow,
  box,
  dot,
  ground,
  line,
  path,
  resistor,
  source,
  text,
  type Draw,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { battery, diode } from "../eee-2187/parts-diodes";
import { bjt } from "../eee-2187/parts-transistors";
import { barrel, onScreen, screen, tidy } from "./parts-lab-eee";

/** Holes of the breadboard: 15 columns, two rails and two blocks of five. */
const columns = Array.from({ length: 15 }, (_, i) => 50 + i * 30);
const rails = [30, 62];
const upper = [118, 146, 174, 202, 230];
const lower = [290, 318, 346, 374, 402];
const holes = (rows: number[], part: string) =>
  path(
    rows
      .flatMap((y) =>
        columns.map((x) => `M${x - 4} ${y}a4 4 0 1 0 8 0a4 4 0 1 0 -8 0z`),
      )
      .join(""),
    { part, fill: true },
  );
const strip = (x: number, y: number, part: string) =>
  path(`M${x - 11} ${y - 13}h22v138h-22z`, { part, tone: "action" });

/** The diode test: what the meter shows, and where its probes are. */
const tested = (
  x: number,
  shows: string,
  back: boolean,
  part: string,
): Draw => [
  box(x, 14, 220, 80, shows, { part, tone: "action" }),
  line(x + 20, 94, x + 20, 220, { part }),
  line(x + 200, 94, x + 200, 220, { part }),
  text(x + 34, 150, "red", { part, at: "start" }),
  text(x + 186, 150, "black", { part, at: "end" }),
  barrel(x + 20, 220, 180, { part, back }),
  diode(x + 20, 320, 180, "", { part, back }),
  text(x + 110, 382, back ? "blocks" : "conducts", { part }),
];

/** The wave of the lesson: 6 squares high, 4 squares long. */
const wave = (t: number) => 3 * Math.sin((2 * Math.PI * t) / 4);

const lesson: Lesson = {
  id: "lab-electronics-tools",
  course: "EEE 2188",
  title: "Multimeter, scope and breadboard",
  topics: ["Instruments and components of the electronics lab"],
  asked:
    "It is always the first experiment of the lab: the manual of the 22 series gives it to the oscilloscope alone, those of the later series to all instruments and components. No question paper of this lab is in the bank.",
  recap: "board",
  stages: {
    meters: {
      label:
        "A battery drives a current through a resistor. The ammeter lies in the wire, in series. The voltmeter lies beside the resistor, in parallel.",
      draw: [
        battery(100, 90, 240, "9 V", {
          down: true,
          other: true,
          part: "supply",
        }),
        line(100, 90, 180, 90),
        source(180, 90, 140, "A", { part: "amp", tone: "action" }),
        line(320, 90, 590, 90),
        line(100, 330, 590, 330),
        resistor(420, 90, 240, "R", { down: true, other: true, part: "load" }),
        source(590, 90, 240, "V", {
          down: true,
          part: "volt",
          tone: "action",
        }),
        dot(420, 90, { part: "volt" }),
        dot(420, 330, { part: "volt" }),
        path("M100 90H420V330H100", { part: "flow", only: true, moves: true }),
        text(250, 34, "in series", { part: "amp" }),
        text(520, 372, "in parallel", { part: "volt" }),
      ],
    },
    short: {
      label:
        "An ammeter lies straight across a battery. A huge current flows through it, and its fuse blows.",
      draw: [
        battery(180, 80, 260, "9 V", { down: true, other: true }),
        line(180, 80, 440, 80),
        line(180, 340, 440, 340),
        source(440, 80, 260, "A", { down: true, part: "amp", tone: "action" }),
        path("M180 80H440V340H180", { part: "flow", moves: true }),
        text(490, 190, "almost", { at: "start", part: "amp" }),
        text(490, 224, "0 Ω", { at: "start", part: "amp" }),
      ],
    },
    board: {
      label:
        "A breadboard from above. Two long rows at the edge are joined along the board. In the middle, five holes of a column are joined. A gap cuts every column into two halves, and a chip lies across it.",
      draw: [
        holes(rails, "rails"),
        holes(upper, "holes"),
        holes(lower, "holes"),
        path("M37 18h446v24h-446zM37 50h446v24h-446z", {
          part: "rails",
          tone: "action",
        }),
        text(508, 30, "plus", { part: "rails", at: "start", small: true }),
        text(508, 62, "ground", { part: "rails", at: "start", small: true }),
        strip(110, 118, "column"),
        strip(110, 290, "column"),
        text(508, 174, "five are", { part: "column", at: "start" }),
        text(508, 206, "joined", { part: "column", at: "start" }),
        path("M37 260H483", { part: "gap", dashed: true, tone: "action" }),
        text(508, 260, "gap", { part: "gap", at: "start" }),
        path("M250 236h110v48h-110z", { part: "chip", fill: true }),
        path(
          "M260 236V230M290 236V230M320 236V230M350 236V230M260 284V290M290 284V290M320 284V290M350 284V290",
          { part: "chip" },
        ),
        resistor(440, 118, 112, "", {
          down: true,
          part: "wrong",
          tone: "action",
          only: true,
        }),
        resistor(170, 174, 90, "", {
          part: "right",
          tone: "action",
          only: true,
        }),
      ],
    },
    tester: {
      label:
        "A diode under test. Left, red is on the end without the band: the meter shows 0.58 volts. Right, red is on the band: the meter shows O L.",
      draw: [tested(60, "0.58 V", false, "on"), tested(400, "OL", true, "off")],
    },
    junctions: {
      label:
        "An n p n transistor for the tester: two diodes that point from the base to the collector and to the emitter. Red on the base shows 0.65 and 0.67 volts.",
      draw: [
        text(40, 210, "B", { part: "base", tone: "action" }),
        line(62, 210, 200, 210, { part: "base" }),
        dot(200, 210, { part: "base" }),
        diode(200, 60, 150, "0.65 V", {
          down: true,
          back: true,
          part: "one",
        }),
        diode(200, 210, 150, "0.67 V", { down: true, part: "two" }),
        text(200, 30, "C", { part: "one" }),
        text(200, 390, "E", { part: "two" }),
        bjt(520, 210, { part: "symbol" }),
        text(458, 210, "B", { part: "symbol" }),
        text(556, 128, "C", { part: "symbol" }),
        text(556, 294, "E", { part: "symbol" }),
      ],
    },
    scope: {
      label:
        "The screen of an oscilloscope with a sine wave. It is six squares high, and one period is four squares long. One square is 2 volts high and half a millisecond wide.",
      draw: [
        screen(30, 40, 42, { part: "grid" }),
        onScreen(30, 40, 42, wave, { part: "wave", tone: "action" }),
        text(476, 90, "1 square:", { at: "start" }),
        text(476, 138, "2 V high", { at: "start", part: "high" }),
        text(476, 186, "0.5 ms wide", { at: "start", part: "wide" }),
        path("M72 82H25M72 334H25", { part: "high", dashed: true }),
        arrow(15, 208, 15, 86, { part: "high" }),
        arrow(15, 208, 15, 330, { part: "high" }),
        path("M72 82V28M240 82V28", { part: "wide", dashed: true }),
        arrow(156, 16, 76, 16, { part: "wide" }),
        arrow(156, 16, 236, 16, { part: "wide" }),
      ],
    },
    clips: {
      label:
        "An oscilloscope with two probes on two resistors. Both ground clips are joined inside the oscilloscope. One clip is at the middle and one at ground, so the lower resistor is shorted.",
      draw: [
        path("M20 40h220v340h-220z", { part: "scope" }),
        text(90, 210, "scope", { part: "scope" }),
        text(210, 84, "1", { part: "tips" }),
        text(210, 254, "2", { part: "tips" }),
        path("M240 84H500", { part: "tips" }),
        path("M240 254H380V210H500", { part: "tips" }),
        path("M240 130H440V210M240 300H400V340H500", {
          part: "clips",
          tone: "action",
        }),
        path("M240 130H180V300H240", { part: "clips inside", tone: "action" }),
        resistor(500, 84, 126, "R_1", { down: true, part: "circuit" }),
        resistor(500, 210, 130, "R_2", { down: true, part: "circuit" }),
        dot(500, 84, { part: "circuit" }),
        dot(500, 210, { part: "circuit" }),
        dot(440, 210, { part: "clips" }),
        ground(500, 340, { part: "circuit" }),
        path("M500 84V210H440V130H180V300H400V340H500", {
          part: "short",
          only: true,
          moves: true,
        }),
      ],
    },
    recap: {
      points: [
        "Voltmeter in parallel, ammeter in series",
        "Breadboard: five holes of a column are joined",
        "Diode test: about 0.6 V one way, OL the other",
        "$V_{pp}$ = squares × V/div, $f = 1/T$",
        "All ground clips on one point",
      ],
    },
  },
  scenes: [
    {
      id: "meter",
      title: "Volts across, amperes through",
      lines: [
        {
          say: "You can't see electricity. The tools on the bench make it visible, and each of them can fool you when it is connected wrongly.",
          cue: "meters",
        },
        {
          say: "A voltage lies between two points. So put the two probes on both ends of the part. The meter is in parallel.",
          cue: "meters:volt,load",
        },
        {
          say: "A current flows through a wire. So open the wire, and let the meter close the gap. Now it is in series.",
          cue: "meters:amp,flow",
        },
        {
          say: "Never put an ammeter across a part or a battery. It has almost no resistance, so it's a short circuit, and its fuse blows.",
          cue: "short:amp,flow",
        },
        {
          say: "For ohms, switch the power off and take the resistor out. Otherwise the meter also measures everything beside it.",
          cue: "meters:load",
        },
      ],
      stop: {
        question:
          "You want to know the current through a resistor. How do you connect the multimeter?",
        choices: [
          "On A, with a probe on each end of the resistor",
          "On A, in a gap that you open in the wire",
          "On Ω, in a gap that you open in the wire",
          "On V, with one probe on the resistor and one on ground",
        ],
        answer: 1,
        because:
          "All of the current has to go through the meter. An old lab sheet says parallel for this too. That is wrong, and it costs a fuse.",
      },
    },
    {
      id: "breadboard",
      title: "What the breadboard joins",
      lines: [
        {
          say: "A breadboard holds parts without solder. Under its holes lie metal strips, and you have to know where.",
          cue: "board",
        },
        {
          say: "In the middle, the five holes of a column are one strip. Legs in the same column are connected.",
          cue: "board:column",
        },
        {
          say: "A gap cuts the columns. A chip sits across it, so that none of its legs touch each other.",
          cue: "board:gap,chip",
        },
        {
          say: "The long rows at the edge carry the supply and the ground. On some boards they are broken in the middle, so test them.",
          cue: "board:rails",
        },
        {
          say: "A part with both legs in one column does nothing. It is shorted. Each leg needs a column of its own.",
          cue: "board:wrong,right",
        },
      ],
    },
    {
      id: "test",
      title: "Is this part still good?",
      lines: [
        {
          say: "Turn the meter to the diode sign. It sends a small current out of the red probe, and shows the voltage that this needs.",
          cue: "tester:on",
        },
        {
          say: "The band on a diode is the cathode. With red on the other end, silicon shows about zero point six volts.",
          cue: "tester:on",
        },
        {
          say: "Turn it round, and the meter shows O L, over the limit. Zero both ways means shorted, and O L both ways means broken.",
          text: "Turn it round, and the meter shows OL, over the limit. Zero both ways means shorted, and OL both ways means broken.",
          cue: "tester:off",
        },
        {
          say: "To the meter, a transistor looks like two diodes that meet at the base. With red on the base, an n p n conducts to both others.",
          text: "To the meter, a transistor looks like two diodes that meet at the base. With red on the base, an npn conducts to both others.",
          cue: "junctions:base,one,two",
        },
        {
          say: "The two values differ a little. The higher one is the emitter. A p n p does the same with black on the base.",
          text: "The two values differ a little. The higher one is the emitter. A pnp does the same with black on the base.",
          cue: "junctions:two,symbol",
        },
      ],
      stop: {
        question:
          "Black stays on one leg of a transistor. Red on either of the other two shows about 0.65 V. What is it?",
        say: "Black stays on one leg of a transistor. Red on either of the other two shows about zero point six five volts. What is it?",
        choices: [
          "A pnp, with black on its base",
          "An npn, with black on its base",
          "A pnp, with black on its emitter",
          "A transistor that is shorted",
        ],
        answer: 0,
        because:
          "Current goes from red to black, so from both outer legs into the base. That needs p outside and n in the middle.",
      },
    },
    {
      id: "scope",
      title: "See the wave",
      lines: [
        {
          say: "The function generator makes the wave. You choose its shape, its frequency and its height. The oscilloscope draws it over time.",
          cue: "scope:wave,grid",
        },
        {
          say: "Count the squares from the lowest to the highest point, and multiply by the volts of one square.",
          cue: "scope:high,wave",
          formula: "V_{pp} = 6 \\times 2\\text{ V} = 12\\text{ V}",
        },
        {
          say: "Count the squares of one period in the same way. One over this time is the frequency.",
          cue: "scope:wide,wave",
          formula: "f = \\dfrac{1}{4 \\times 0.5\\text{ ms}} = 500\\text{ Hz}",
        },
        {
          say: "The picture runs away? Set the trigger to the channel that you look at. Ten times too small? Then the probe is on times ten.",
          cue: "scope:wave",
          formula: "",
        },
        {
          say: "And mind the ground clips. They are joined inside the scope. On two different points they short what lies between.",
          cue: "clips:clips,inside,short",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Show how you connect a voltmeter and an ammeter, and say why.",
          cue: "recap:1",
        },
        {
          say: "Test a diode and a transistor in front of them, and find the base.",
          cue: "recap:3",
        },
        {
          say: "Read the height and the frequency of a wave from the screen, and say why there is only one place for the ground clips.",
          cue: "recap:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const high = rand.of([3, 4, 5, 6]);
    const volts = rand.of([0.5, 1, 2]);
    const long = rand.of([2, 4, 5]);
    const time = rand.of([0.1, 0.2, 0.5]);
    const pp = rand.of([4, 6, 8, 10]);
    const [bands, ohms, digits] = rand.of([
      ["brown, black, orange", 10, "1, 0 and three zeros"],
      ["yellow, violet, red", 4.7, "4, 7 and two zeros"],
      ["red, red, red", 2.2, "2, 2 and two zeros"],
      ["orange, orange, orange", 33, "3, 3 and three zeros"],
    ] as const);
    return [
      number(
        `A wave is ${high} squares high from its lowest to its highest point. The knob stands on ${volts} V/div. What is $V_{pp}$?`,
        high * volts,
        "V",
        `$${high} \\times ${volts} = ${tidy(high * volts)}$ V. The peak is half of it.`,
      ),
      number(
        `One period is ${long} squares long, at ${time} ms/div. What is the frequency in Hz?`,
        1000 / (long * time),
        "Hz",
        `$T = ${long} \\times ${time} = ${tidy(long * time)}$ ms, and $f = 1/T = ${tidy(1000 / (long * time), 0)}$ Hz.`,
      ),
      number(
        `The scope shows a sine wave with $V_{pp}$ = ${pp} V. What does a multimeter on AC volts show for it?`,
        pp / 2 / Math.SQRT2,
        "V",
        `A multimeter shows the RMS value: $${pp / 2}/\\sqrt{2} = ${tidy(pp / 2 / Math.SQRT2)}$ V.`,
      ),
      number(
        `A resistor has the bands ${bands}, and then gold. How many kΩ is it?`,
        ohms,
        "kΩ",
        `Two digits and then the number of zeros: ${digits}. That is ${ohms} kΩ, and gold means 5% up or down.`,
      ),
      sort(
        rand,
        "How does the multimeter have to stand in the circuit?",
        {
          "Beside the part": ["The voltage of a diode", "The supply voltage"],
          "In the wire": ["The base current", "The current of an LED"],
          "Part out, power off": ["The value of a resistor", "The diode test"],
        },
        "Voltage lies between two points, current flows through one wire, and for ohms or a diode test the meter brings its own current.",
      ),
      order(
        rand,
        "You start with a new circuit. Put the steps in order.",
        [
          "Test the parts, with the supply off",
          "Build the circuit on the breadboard",
          "Compare every wire with the diagram",
          "Set the supply voltage, and switch on",
          "Measure from the ground upwards",
        ],
        "A bad part or a wrong wire is cheap to find before you switch on, and expensive afterwards.",
      ),
      choice(
        rand,
        "The probe is on ×10, but the channel is still set to ×1. The scope shows 0.4 V. What is the real voltage?",
        ["4 V", "0.4 V", "0.04 V", "40 V"],
        "The probe divides by ten. Only when the channel knows this does it multiply again.",
      ),
    ];
  },
  viva: [
    {
      ask: "How do you connect a voltmeter and an ammeter, and why?",
      say: "The voltmeter in parallel, because a voltage lies between two points. The ammeter in series, because the whole current has to go through it.",
    },
    {
      ask: "Why does a voltmeter need a high resistance and an ammeter a low one?",
      say: "So that they change the circuit as little as possible. The voltmeter should take no current, and the ammeter should lose no voltage.",
    },
    {
      ask: "What does an oscilloscope show that a multimeter doesn’t?",
      say: "The shape of a voltage over time: its peak, its period, its phase and its ripple. The multimeter gives only one number.",
    },
    {
      ask: "How do you find the frequency on the screen?",
      say: "I count the squares of one period and multiply them by the time per division. One divided by this time is the frequency.",
    },
    {
      ask: "What is the trigger for?",
      say: "It starts each sweep at the same point of the wave. So all sweeps lie on each other, and the picture stands still.",
    },
    {
      ask: "What is the difference between AC and DC coupling?",
      say: "DC coupling shows the whole voltage. AC coupling has a capacitor in the way, so the DC part is gone and only the changing part is left.",
    },
    {
      ask: "Which end of a diode is the cathode?",
      say: "The end with the band. Current can leave there, but it can’t go in.",
    },
    {
      ask: "How do you find the base of a transistor with a multimeter?",
      say: "On the diode test, the base is the leg that conducts to both others with the same probe. If this is the red probe, it is an npn.",
    },
    {
      ask: "Which holes of a breadboard are connected?",
      say: "The five holes of a column on each side of the gap, and the long rows at the edges.",
    },
    {
      ask: "What is the peak of 220 V mains?",
      say: "About 311 volts. 220 is the RMS value, and a sine wave goes up to 1.41 times that.",
    },
    {
      ask: "What are active and passive components?",
      say: "Active ones, such as transistors and op-amps, can make a signal stronger with power from a supply. Resistors and capacitors can’t.",
    },
  ],
};
export default lesson;
