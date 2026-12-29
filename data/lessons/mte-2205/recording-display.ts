import {
  arrow,
  box,
  dot,
  ground,
  line,
  path,
  resistor,
  text,
  type Draw,
  type Look,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { bead, beat, trace } from "./parts";

/** The seven bars of a digit, each as a flat piece with two tips. */
function digit(
  x: number,
  y: number,
  size: number,
  on: string,
  look?: Look,
): Draw {
  const [w, h, t] = [130 * size, 140 * size, 11 * size];
  const flat = (x: number, y: number) =>
    `M${x + 4} ${y}l${t} ${-t}H${x + w - 4 - t}l${t} ${t}l${-t} ${t}H${x + 4 + t}z`;
  const tall = (x: number, y: number) =>
    `M${x} ${y + 4}l${t} ${t}V${y + h - 4 - t}l${-t} ${t}l${-t} ${-t}V${y + 4 + t}z`;
  const bars = {
    a: flat(x, y),
    b: tall(x + w, y),
    c: tall(x + w, y + h),
    d: flat(x, y + 2 * h),
    e: tall(x, y + h),
    f: tall(x, y),
    g: flat(x, y + h),
  };
  return Object.entries(bars).map(([name, d]) =>
    on.includes(name)
      ? path(d, { ...look, tone: "action", fill: true })
      : path(d, { ...look, tone: "soft" }),
  );
}

/** Which bars each digit needs. */
const BARS = {
  1: "bc",
  2: "abdeg",
  3: "abcdg",
  4: "bcfg",
  5: "acdfg",
  7: "abc",
};

/** An LED on a wire that runs down. */
const led = (x: number, y: number, look: Look) =>
  path(
    `M${x} ${y}V${y + 32}M${x} ${y + 60}V${y + 92}M${x - 16} ${y + 32}h32l-16 28zM${x - 16} ${y + 60}h32M${x + 22} ${y + 36}l16 -12m-9 0h9v9`,
    look,
  );

const legs: Draw = [
  [70, 150, 270].map((x, i) => [
    text(x, 24, "abg"[i], { part: "cathode" }),
    dot(x, 50, { part: "cathode" }),
    resistor(x, 50, 110, "", { down: true, part: "cathode" }),
    led(x, 160, { part: "cathode", tone: "action" }),
  ]),
  text(214, 206, "...", { part: "cathode" }),
  line(70, 252, 270, 252, { part: "cathode" }),
  path("M170 252V290", { part: "cathode" }),
  ground(170, 290, { part: "cathode" }),
  text(170, 366, "common cathode", { part: "cathode" }),
  text(510, 24, "5 V", { part: "anode" }),
  path("M510 44V76M410 76H610", { part: "anode" }),
  [410, 490, 610].map((x, i) => [
    led(x, 76, { part: "anode", tone: "action" }),
    resistor(x, 168, 110, "", { down: true, part: "anode" }),
    dot(x, 278, { part: "anode" }),
    text(x, 310, "abg"[i], { part: "anode" }),
  ]),
  text(554, 122, "...", { part: "anode" }),
  text(510, 366, "common anode", { part: "anode" }),
];

/** The cathode ray tube, cut along its middle. */
const crt: Draw = [
  path("M40 160H330L590 50Q622 210 590 370L330 260H40Z"),
  path("M56 192V228H74V192ZM56 200H40M56 220H40", { part: "gun" }),
  path(
    "M100 176V200M100 220V244M128 170V198M128 222V250M156 170V198M156 222V250",
    {
      part: "gun",
    },
  ),
  text(118, 306, "electron gun", { part: "gun" }),
  path("M196 180H256V188H196ZM196 232H256V240H196Z", {
    part: "y",
    tone: "action",
  }),
  text(226, 124, "Y plates", { part: "y", tone: "action" }),
  path("M288 182H340V238H288Z", { part: "x" }),
  text(314, 324, "X plates", { part: "x" }),
  path("M78 210H226Q250 210 270 204L600 118", { part: "beam", moves: true }),
  bead(604, 117, { part: "beam", tone: "action" }),
  text(600, 398, "screen", { part: "screen" }),
  path("M590 50Q622 210 590 370Q602 210 590 50Z", { part: "screen" }),
];

const letters = [
  ["01110", "10001"],
  ["10001", "10010"],
  ["10001", "10100"],
  ["10001", "11000"],
  ["10001", "10100"],
  ["10001", "10010"],
  ["01110", "10001"],
];

const lesson: Lesson = {
  id: "recording-display",
  course: "MTE 2205",
  title: "Recorders and displays",
  topics: ["Recording and display devices"],
  asked:
    "No paper in our bank asked for it so far. It is in the syllabus, so know three drawings for 3 or 4 marks: the seven bars of a digit, the tube of an oscilloscope, and a strip chart recorder.",
  recap: "write",
  stages: {
    digit: {
      label:
        "A digit of seven bars. The top bar is a, then b and c on the right, d at the bottom, e and f on the left, and g in the middle. A one lights b and c. A four lights b, c, f and g.",
      draw: [
        digit(66, 60, 1, "", { part: "names" }),
        [
          ["a", 131, 24],
          ["b", 230, 130],
          ["c", 230, 270],
          ["d", 131, 376],
          ["e", 32, 270],
          ["f", 32, 130],
          ["g", 131, 168],
        ].map(([name, x, y]) =>
          text(Number(x), Number(y), String(name), { part: "names" }),
        ),
        digit(320, 90, 0.8, BARS[1], { part: "one" }),
        text(372, 366, "b c", { part: "one" }),
        digit(530, 90, 0.8, BARS[4], { part: "four" }),
        text(582, 366, "b c f g", { part: "four" }),
      ],
    },
    legs: {
      label:
        "Two ways to join the diodes. Common cathode: all lower ends go to ground, and each input feeds one diode through a resistor. Common anode: all upper ends go to 5 volts, and each input is at the lower end behind a resistor.",
      draw: legs,
    },
    lcd: {
      label:
        "A liquid crystal cell, cut open. In the upper half there is no voltage. The crystals turn the light, and it passes both filters. In the lower half a voltage makes the crystals stand in line, and the second filter stops the light.",
      draw: [
        path("M130 40V350M144 40V350M130 40H144M130 350H144", {
          part: "filter",
        }),
        path("M516 40V350M530 40V350M516 40H530M516 350H530", {
          part: "filter",
        }),
        path("M230 40H246V350H230ZM414 40H430V350H414Z", { part: "glass" }),
        line(170, 195, 490, 195, { tone: "soft", dashed: true }),
        text(330, 70, "0 V", { part: "off" }),
        [0, 1, 2, 3, 4].map((i) =>
          line(
            266 + i * 32,
            134 - 24 * Math.cos((i * Math.PI) / 9),
            266 + i * 32,
            134 + 24 * Math.cos((i * Math.PI) / 9),
            { part: "off" },
          ),
        ),
        path("M20 134H124M150 134H510M536 134H650", {
          part: "off",
          moves: true,
        }),
        text(610, 96, "bright", { part: "off" }),
        text(330, 226, "5 V", { part: "on" }),
        [0, 1, 2, 3].map((i) => [
          line(262 + i * 38, 262, 286 + i * 38, 262, { part: "on" }),
          line(262 + i * 38, 310, 286 + i * 38, 310, { part: "on" }),
        ]),
        path("M20 286H124M150 286H510", { part: "on", moves: true }),
        text(610, 286, "dark", { part: "on" }),
        text(137, 384, "filter", { part: "filter" }),
        text(330, 384, "crystals", { part: "off on" }),
        text(523, 384, "filter", { part: "filter" }),
      ],
    },
    dots: {
      label: "A grid of points. The ones that are lit form the word OK.",
      draw: letters.map((row, i) =>
        row.map((bits, letter) =>
          [...bits].map((bit, j) =>
            path(
              `M${68 + letter * 288 + j * 48} ${46 + i * 48}a17 17 0 1 0 34 0a17 17 0 1 0 -34 0z`,
              bit === "1"
                ? { part: "lit", tone: "action", fill: true }
                : { part: "off", tone: "soft" },
            ),
          ),
        ),
      ),
    },
    crt: {
      label:
        "A cathode ray tube from the side. At the left an electron gun makes a thin beam. It passes the Y plates and the X plates, and hits the screen at the right.",
      draw: crt,
    },
    saw: {
      label:
        "Two voltages against time. The Y plates get the signal, a wave. The X plates get a sawtooth, which rises steadily with every sweep and falls back quickly.",
      draw: [
        text(20, 28, "Y plates", { part: "signal", at: "start" }),
        trace(
          (x) => [x, 120 - 50 * Math.sin(((x - 40) / 100) * 2 * Math.PI)],
          40,
          640,
          { part: "signal" },
          300,
        ),
        text(20, 212, "X plates", {
          part: "sweep back",
          tone: "action",
          at: "start",
        }),
        [0, 1, 2].map((i) => [
          line(40 + i * 200, 350, 220 + i * 200, 250, {
            part: "sweep",
            tone: "action",
          }),
          line(220 + i * 200, 250, 240 + i * 200, 350, {
            part: "back",
            dashed: true,
          }),
        ]),
        text(90, 382, "sweep", { part: "sweep", tone: "action" }),
        text(286, 382, "back", { part: "back" }),
        arrow(560, 382, 640, 382),
        text(516, 382, "time"),
      ],
    },
    trace: {
      label:
        "The screen of an oscilloscope with squares. One wave is four squares long, and four squares high.",
      draw: [
        Array.from({ length: 11 }, (_, i) =>
          line(30 + i * 42, 76, 30 + i * 42, 328, { tone: "soft" }),
        ),
        Array.from({ length: 7 }, (_, i) =>
          line(30, 76 + i * 42, 450, 76 + i * 42, { tone: "soft" }),
        ),
        trace(
          (x) => [x, 202 - 84 * Math.cos(((x - 72) / 168) * 2 * Math.PI)],
          30,
          450,
          { part: "wave", tone: "action" },
          300,
        ),
        path("M72 58V44H240V58", { part: "time" }),
        text(156, 18, "4 squares", { part: "time" }),
        path("M462 118H476V286H462", { part: "high" }),
        text(490, 202, "4 squares", { part: "high", at: "start" }),
        text(30, 372, "5 ms / square", { part: "time", at: "start" }),
        text(450, 372, "2 V / square", { part: "high", at: "start" }),
      ],
    },
    strip: {
      label:
        "A strip chart recorder from above. Paper runs from a roll at the right to a driven roll at the left. A pen on a rail moves across it and draws heart beats. Two peaks are 25 millimetres apart.",
      draw: [
        path("M50 100H560M50 310H560", { part: "paper" }),
        path("M20 90H50V320H20ZM560 90H600V320H560Z", { part: "paper" }),
        Array.from({ length: 9 }, (_, i) =>
          line(98 + i * 43, 100, 98 + i * 43, 310, {
            part: "paper",
            tone: "soft",
          }),
        ),
        trace(
          (x) => [x, 260 - 110 * beat((x - 40) / 172)],
          50,
          485,
          { part: "curve", tone: "action" },
          400,
        ),
        path("M109 78V64H281V78", { part: "gap" }),
        text(195, 38, "25 mm", { part: "gap" }),
        path("M485 60V350", { part: "pen" }),
        box(467, 236, 36, 48, [], { part: "pen" }),
        text(530, 38, "pen", { part: "pen" }),
        arrow(320, 368, 160, 368, { part: "paper" }),
        text(400, 368, "25 mm/s", { part: "paper" }),
      ],
    },
    xy: {
      label:
        "An X-Y recorder from above. The paper lies still. A bridge moves to the side with one signal, and a pen on the bridge moves up with the other. The curve on the paper bends up.",
      draw: [
        path("M30 20H470V370H30Z", { part: "paper" }),
        path("M70 40V335H440", { part: "paper", tone: "soft" }),
        trace((x) => [x, 335 - 4 * (Math.exp((x - 70) / 62) - 1)], 70, 338, {
          part: "curve",
          tone: "action",
        }),
        path("M326 8V382M350 8V382", { part: "bridge" }),
        box(318, 18, 40, 40, [], { part: "pen", tone: "action" }),
        arrow(362, 195, 430, 195, { part: "bridge" }),
        arrow(314, 195, 250, 195, { part: "bridge" }),
        arrow(388, 90, 388, 140, { part: "pen", tone: "action" }),
        arrow(388, 90, 388, 40, { part: "pen", tone: "action" }),
        text(490, 195, "X signal", { part: "bridge", at: "start" }),
        text(490, 64, "Y signal", { part: "pen", tone: "action", at: "start" }),
        text(490, 335, "paper", { part: "paper", at: "start" }),
      ],
    },
    choose: {
      head: ["You want", "Take"],
      rows: [
        ["one value, now", "LED or LCD digits"],
        ["text, pictures", "dot matrix, OLED"],
        ["a fast wave", "oscilloscope"],
        ["one against another", "X-Y recorder"],
        ["hours or days", "strip chart, logger"],
      ],
    },
    write: {
      steps: [
        "Seven bars, $R = (V_s - V_F)/I$",
        "LED gives light, LCD only blocks it",
        "Tube: gun, Y plates, X plates, screen",
        "Time base: a sawtooth on the X plates",
        "Strip chart: time = length / speed",
      ],
    },
  },
  scenes: [
    {
      id: "digits",
      title: "Seven bars",
      lines: [
        {
          say: "The simplest display shows a number. Seven bars, a to g, can form every digit.",
          cue: "digit:names",
        },
        {
          say: "Each bar is an LED, a diode that gives light. Here b and c make a one. Add f and g for a four.",
          cue: "digit:one,four",
        },
        {
          say: "All diodes share one leg. With a common cathode it goes to ground, and a high input lights a bar.",
          cue: "legs:cathode",
        },
        {
          say: "With a common anode it goes to the supply, and a low input lights a bar. A resistor takes the voltage that the LED leaves over.",
          text: "With a common anode it goes to the supply, and a low input lights a bar. A resistor takes the voltage that the LED leaves over ($V_F$ is about 2 V for red).",
          cue: "legs:anode",
          formula: "R = \\dfrac{V_s - V_F}{I}",
        },
      ],
      stop: {
        question:
          "A display with a common anode has to show a one. What do the inputs get?",
        choices: [
          "b and c high, the others low",
          "b and c low, the others high",
          "all of them low",
          "a and b low, the others high",
        ],
        answer: 1,
        because:
          "The upper ends are at the supply. Current only flows through a bar whose lower end is pulled down. For a one these are b and c.",
      },
    },
    {
      id: "panels",
      title: "Light, or only shade",
      lines: [
        {
          say: "A liquid crystal display, or LCD, gives no light. Without a voltage its crystals turn the light, so that it passes both filters.",
          cue: "lcd:off,filter",
        },
        {
          say: "With a voltage they stand in line, and the second filter stops the light. A watch runs for years on so little power.",
          cue: "lcd:on,filter",
        },
        {
          say: "A dot matrix is a grid of points for letters and pictures. In an OLED each point gives its own light.",
          cue: "dots:lit",
        },
      ],
    },
    {
      id: "cro",
      title: "Drawing with electrons",
      lines: [
        {
          say: "A fast wave needs a cathode ray oscilloscope, or CRO. In an empty tube, a gun makes a thin beam of electrons.",
          cue: "crt:gun,beam",
        },
        {
          say: "It lights a spot on the screen. The signal on the Y plates pulls it up and down.",
          cue: "crt:y,screen,beam",
        },
        {
          say: "The X plates get the time base, a sawtooth voltage. It moves the spot steadily to the right, and then quickly back.",
          cue: "saw:sweep,back",
        },
        {
          say: "So the spot draws voltage against time. One wave here takes four squares of five milliseconds, so twenty milliseconds.",
          text: "So the spot draws voltage against time. One wave here takes 4 squares of 5 ms, so 20 ms.",
          cue: "trace:wave,time",
          formula: "f = \\dfrac{1}{20\\text{ ms}} = 50\\text{ Hz}",
        },
      ],
      stop: {
        question:
          "On this screen the wave is 4 squares high, from top to bottom. One square is 2 V. How big is its peak value?",
        say: "On this screen the wave is four squares high, from top to bottom. One square is two volts. How big is its peak value?",
        choices: ["8 V", "4 V", "2 V", "16 V"],
        answer: 1,
        because:
          "From top to bottom it is $4 \\times 2 = 8$ V. The peak is counted from the middle, so it is half of that.",
      },
    },
    {
      id: "paper",
      title: "Keeping the values",
      lines: [
        {
          say: "A recorder keeps the values. In a strip chart recorder the paper moves at a steady speed, and a pen moves across it.",
          cue: "strip:paper,pen,curve",
        },
        {
          say: "So length means time. At twenty five millimetres per second, these heart beats are one second apart.",
          text: "So length means time. At 25 mm per second, these heart beats are 1 s apart.",
          cue: "strip:gap,curve",
          formula: "t = \\dfrac{\\text{length}}{\\text{speed}}",
        },
        {
          say: "But a pen has mass. Above about a hundred hertz it can't follow.",
          text: "But a pen has mass. Above about 100 Hz it can't follow.",
          cue: "strip:pen",
          formula: "",
        },
        {
          say: "In an X-Y recorder the paper lies still. Two signals move the pen, so it draws one against the other.",
          cue: "xy:bridge,pen,curve",
        },
        {
          say: "Today most recorders are data loggers. They write numbers and times into a memory.",
          cue: "choose:5",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "For a digit, draw the bars, and say which input lights them.",
          cue: "write:2",
        },
        {
          say: "For the CRO, draw the tube, and explain the time base.",
          cue: "write:4",
        },
        {
          say: "For a recorder, draw paper and pen, and turn length into time.",
          cue: "write:5",
        },
        {
          say: "To choose, ask three things. Now or later? How fast? Who reads it?",
          cue: "choose",
        },
      ],
    },
  ],
  practice: (rand) => {
    const amps = rand.of([10, 15, 20]);
    const show = rand.of([2, 3, 4, 5, 7] as const);
    const long = rand.of([2, 4, 5]);
    const slow = rand.of([0.5, 1, 2, 5]);
    const high = rand.of([4, 5, 6]);
    const volts = rand.of([0.5, 1, 2, 5]);
    const apart = rand.of([15, 20, 25, 30]);
    const lit = [..."abcdefg"].filter((bar) => BARS[show].includes(bar));
    const dark = [..."abcdefg"].filter((bar) => !BARS[show].includes(bar));
    return [
      number(
        `One bar of a display works with ${amps} mA and drops 2 V. The supply is 5 V. How big is its resistor, in Ω?`,
        3000 / amps,
        "Ω",
        `The resistor gets $5 - 2 = 3$ V, so $R = 3/${amps / 1000} = ${3000 / amps}$ Ω.`,
      ),
      sort(
        rand,
        `A display of seven bars shows a ${show}. The bars are a at the top, b and c on the right, d at the bottom, e and f on the left (e below), and g in the middle. Which ones are lit?`,
        { Lit: lit, Dark: dark },
        `A ${show} needs ${lit.join(", ")}.`,
      ),
      order(
        rand,
        "Follow the electrons through the tube of an oscilloscope.",
        [
          "The hot cathode sends them out",
          "The anodes of the gun make a fast, thin beam",
          "The Y plates pull the beam up or down",
          "The X plates move it to the side",
          "The beam lights a spot on the screen",
        ],
        "Gun, Y plates, X plates, screen. The Y plates stand first, so the beam has a longer way and even a small signal moves the spot far.",
      ),
      number(
        `On an oscilloscope one wave is ${long} squares long. The time base is ${slow} ms for each square. How high is the frequency, in Hz?`,
        1000 / (long * slow),
        "Hz",
        `$T = ${long} \\times ${slow} = ${long * slow}$ ms, and $f = 1000/${long * slow} = ${Number((1000 / (long * slow)).toFixed(1))}$ Hz.`,
      ),
      number(
        `A wave on an oscilloscope is ${high} squares high from top to bottom, at ${volts} V for each square. How big is its peak value, in V?`,
        (high * volts) / 2,
        "V",
        `From top to bottom it is $${high} \\times ${volts} = ${high * volts}$ V, and the peak is half of it.`,
      ),
      number(
        `An ECG is written on paper that runs at 25 mm/s. The beats are ${apart} mm apart. How many beats are there in a minute?`,
        1500 / apart,
        "",
        `One beat takes $${apart}/25 = ${apart / 25}$ s, so there are $60/${apart / 25} = ${1500 / apart}$ in a minute.`,
      ),
      choice(
        rand,
        "The temperature of a cold store has to be proved for a whole month, to an inspector with a computer. What do you take?",
        [
          "A data logger",
          "An oscilloscope",
          "A seven segment display",
          "An X-Y recorder",
        ],
        "The values are slow, have to be kept, and are read later by a computer. A display and an oscilloscope only show this moment.",
      ),
    ];
  },
  written: [
    (rand) => {
      const long = rand.of([4, 5, 8]);
      const slow = rand.of([0.1, 0.5, 2]);
      const time = Number((long * slow).toFixed(1));
      return {
        ask: `You want to see the output of a sensor that shakes many times in a second. Draw the tube of an oscilloscope, name its parts, and explain how the spot draws the wave. One wave on the screen is ${long} squares long, at ${slow} ms for each square. Find the frequency.`,
        guide: [
          [
            2,
            "The drawing: gun with cathode and anodes, Y plates, X plates, beam, screen",
          ],
          [
            1,
            "The amplified signal on the Y plates pulls the beam up and down",
          ],
          [
            1,
            "The time base on the X plates is a sawtooth: a steady sweep to the right, and a quick way back",
          ],
          [
            1,
            `$T = ${long} \\times ${slow} = ${time}$ ms, so $f = ${Number((1000 / (long * slow)).toFixed(0))}$ Hz`,
          ],
        ],
        figure: { label: "A cathode ray tube.", draw: crt },
      };
    },
    () => ({
      ask: "A small weather station runs on a battery. It has to show the temperature at once, and keep all values of a month. Choose a display and a recorder, and say how both work. Why not LED digits and a strip chart?",
      guide: [
        [
          1,
          "Display: an LCD. Its crystals turn the light or let it be, and so make a place bright or dark",
        ],
        [
          1,
          "Recorder: a data logger. An ADC turns the values into numbers, and a memory keeps them with their time",
        ],
        [
          1,
          "LED digits need some milliamperes for each bar, which empties the battery, and they are hard to read in the sun",
        ],
        [
          1,
          "A strip chart needs a motor, paper and ink for a month, and somebody has to read the values off the paper",
        ],
      ],
    }),
  ],
  past: { test: [], final: [] },
};
export default lesson;
