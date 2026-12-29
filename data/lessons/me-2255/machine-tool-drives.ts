import {
  arrow,
  box,
  dot,
  line,
  path,
  text,
  type Draw,
  type Look,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { cut, rect, tag, turn } from "./parts";

/** A gear from the side, `r` from its shaft at `y` to its edge. */
const wheel = (
  x: number,
  y: number,
  w: number,
  r: number,
  look: Look = {},
): Draw => [
  // Teeth lie closer together towards the edge, as on a real gear.
  path(
    [-60, -40, -20, 0, 20, 40, 60]
      .map((angle) => `M${x} ${y + r * Math.sin((angle * Math.PI) / 180)}h${w}`)
      .join(""),
    { ...look, tone: "soft" },
  ),
  box(x, y - r, w, 2 * r, [], look),
];

const thread = (from: number, to: number, y: number, r: number, look: Look) =>
  path(
    `M${from} ${y + r}${Array.from({ length: Math.floor((to - from) / 14) }, (_, i) => `L${from + i * 14 + 7} ${y - r}L${from + i * 14 + 14} ${y + r}`).join("")}`,
    look,
  );

/** From the motor to the turning work, and to the moving tool. */
const power: Draw = [
  box(76, 306, 118, 66, "motor", { part: "motor" }),
  line(56, 339, 76, 339, { part: "motor" }),
  box(26, 317, 30, 44, [], { part: "motor" }),
  box(26, 80, 30, 90, [], { part: "belt" }),
  path("M31 125V339M51 339V125", { part: "belt", tone: "action" }),
  path("M41 330V130", { part: "belt", moves: true }),
  path("M90 40H272V170M272 220V240H90V40", { part: "head" }),
  line(56, 125, 126, 125, { part: "gears" }),
  line(152, 125, 176, 125, { part: "gears" }),
  wheel(126, 125, 26, 28, { part: "gears" }),
  wheel(126, 195, 26, 42, { part: "gears" }),
  path("M106 195H126M152 195H212M238 195H300", { part: "spindle" }),
  path("M300 150H332V240H300z", { part: "spindle" }),
  path("M332 176H500V214H332", { part: "work" }),
  turn(410, 195, 34, 235, 125, { part: "work", tone: "action" }),
  wheel(212, 195, 26, 32, { part: "feed" }),
  wheel(212, 287, 26, 60, { part: "feed" }),
  path("M238 287H290M650 287H664", { part: "screw" }),
  thread(290, 650, 287, 9, { part: "screw" }),
  path("M464 216L456 246H472zM420 246H508V268H420zM440 268H488V308H440z", {
    part: "tool",
    tone: "action",
    fill: true,
  }),
  arrow(428, 334, 356, 334, { part: "tool", tone: "action" }),
  text(62, 268, "belt", { part: "belt", at: "start", tone: "action" }),
  text(206, 72, "gears", { part: "gears" }),
  tag(366, 104, "spindle", [346, 122, 288, 192], { part: "spindle" }),
  text(546, 195, "work", { part: "work" }),
  text(556, 236, "tool", { part: "tool", tone: "action" }),
  text(580, 330, "lead screw", { part: "screw" }),
];

const steps = [70, 57, 43, 30];
const cone: Draw = [
  line(190, 100, 230, 100, { part: "above" }),
  line(430, 100, 480, 100, { part: "above" }),
  line(190, 290, 230, 290, { part: "below" }),
  line(430, 290, 480, 290, { part: "below" }),
  steps.map((r, i) =>
    box(230 + i * 50, 100 - r, 50, 2 * r, [], { part: "above" }),
  ),
  steps.map((_, i) =>
    box(230 + i * 50, 290 - steps[3 - i], 50, 2 * steps[3 - i], [], {
      part: "below",
    }),
  ),
  path("M286 43H324V333H286z", { part: "belt", tone: "action" }),
  path("M305 60V320", { part: "belt", moves: true }),
  arrow(338, 195, 408, 195, { part: "belt", tone: "action" }),
  arrow(272, 195, 240, 195, { part: "belt", tone: "action" }),
  text(196, 195, "belt", { part: "belt", tone: "action" }),
  text(102, 100, "motor, D_1", { part: "above" }),
  text(560, 290, "spindle, D_2", { part: "below" }),
];

/** Cone pulley on the spindle, with its back gear below. */
const back: Draw = [
  path("M90 125H170M474 125H632", { part: "spindle" }),
  path("M632 80V170", { part: "spindle" }),
  [36, 48, 60, 72].map((r, i) =>
    box(230 + i * 45, 125 - r, 45, 2 * r, [], { part: "cone" }),
  ),
  path("M212 113H230M212 137H230", { part: "cone" }),
  wheel(170, 125, 42, 32, { part: "a" }),
  wheel(170, 260, 42, 103, { part: "b" }),
  wheel(432, 260, 42, 40, { part: "c" }),
  wheel(432, 125, 42, 95, { part: "d" }),
  path("M130 260H170M212 260H432M474 260H520", { part: "shaft" }),
  path("M398 66H444V78H398z", { part: "pin", tone: "action", fill: true }),
  path("M320 125H191V260H453V125H620", {
    part: "flow",
    only: true,
    moves: true,
  }),
  text(146, 82, "A", { part: "a" }),
  text(146, 330, "B", { part: "b" }),
  text(500, 298, "C", { part: "c" }),
  text(500, 56, "D", { part: "d" }),
  text(322, 300, "back shaft", { part: "shaft" }),
  text(560, 162, "spindle", { part: "spindle" }),
  text(236, 46, "cone pulley", { part: "cone" }),
  text(376, 18, "pin", { part: "pin", tone: "action" }),
  line(392, 34, 416, 64, { part: "pin" }),
];

/** Two gears that slide together, over two that stand still. */
const geared: Draw = [
  path("M100 117H290M100 133H290M370 117H440M370 133H440", { part: "slide" }),
  path("M110 277H160M200 277H330M370 277H470", { part: "still" }),
  wheel(290, 125, 40, 45, { part: "slide", tone: "action" }),
  wheel(330, 125, 40, 78, { part: "slide", tone: "action" }),
  path("M160 80h40v90h-40zM200 47h40v156h-40z", {
    part: "ghost",
    dashed: true,
    tone: "action",
  }),
  arrow(330, 28, 222, 28, { part: "ghost", tone: "action" }),
  wheel(160, 277, 40, 107, { part: "still" }),
  wheel(330, 277, 40, 74, { part: "still" }),
  text(392, 66, "sliding gears", {
    part: "slide",
    at: "start",
    tone: "action",
  }),
  text(536, 125, "motor side", { part: "slide" }),
  text(534, 277, "spindle", { part: "still" }),
];

/** Where a speed lies on the line from 100 to 1600 rpm. */
const at = (rpm: number) => 60 + ((rpm - 100) / 1500) * 560;
const row = (
  speeds: number[],
  y: number,
  part: string,
  look: Look = {},
): Draw => [
  line(40, y, 645, y, { part }),
  speeds.map((rpm) => dot(at(rpm), y, { part, ...look })),
  speeds.slice(1).map((rpm, i) => {
    const [a, b] = [at(speeds[i]) + 3, at(rpm) - 3];
    return path(`M${a} ${y - 10}Q${(a + b) / 2} ${y - 50} ${b} ${y - 10}`, {
      part,
      ...look,
    });
  }),
];
const series: Draw = [
  row([100, 475, 850, 1225, 1600], 110, "equal"),
  text((at(100) + at(475)) / 2, 54, "× 4.75", { part: "equal first" }),
  text((at(1225) + at(1600)) / 2, 54, "× 1.3", { part: "equal" }),
  [100, 475, 850, 1225, 1600].map((rpm) =>
    text(at(rpm), 140, String(rpm), { part: "equal", small: true }),
  ),
  text(340, 180, "equal steps", { part: "equal" }),
  row([100, 200, 400, 800, 1600], 310, "times", { tone: "action" }),
  [100, 200, 400, 800].map((rpm) =>
    text(at(rpm * 1.5), 252, "×2", { part: "times", tone: "action" }),
  ),
  [100, 400, 800, 1600].map((rpm) =>
    text(at(rpm), 342, String(rpm), { part: "times", small: true }),
  ),
  text(340, 384, "equal factor", { part: "times", tone: "action" }),
];

/** Twelve teeth on a pitch circle of 48, and a rack with the same teeth. */
const pinion = Array.from({ length: 12 }, (_, i) => {
  // Starts so that a tooth stands in a gap of the rack below.
  const corner = (r: number, part: number) => {
    const angle = ((i + part) * Math.PI) / 6 + Math.PI / 2;
    return `${230 + r * Math.cos(angle)} ${266 + r * Math.sin(angle)}`;
  };
  return [
    corner(38, -0.32),
    corner(56, -0.13),
    corner(56, 0.13),
    corner(38, 0.32),
  ].join("L");
}).join("L");
const feed: Draw = [
  path("M40 98H60M40 122H60M400 98H420V122H400", { part: "screw" }),
  thread(60, 400, 110, 15, { part: "screw" }),
  cut([rect(190, 54, 84, 38), rect(190, 128, 84, 38)], {
    part: "nut",
    tone: "action",
  }),
  turn(70, 110, 38, 230, 130, { part: "screw" }),
  arrow(290, 60, 372, 60, { part: "nut", tone: "action" }),
  text(440, 110, "lead screw", { part: "screw", at: "start" }),
  text(232, 26, "nut", { part: "nut", tone: "action" }),
  path(`M${pinion}z`, { part: "pinion" }),
  dot(230, 266, { part: "pinion" }),
  turn(230, 266, 22, 340, 200, { part: "pinion" }),
  path(
    `M40 346V324${Array.from({ length: 15 }, (_, i) => {
      const x = 230 + (i - 7.5) * 25.13;
      return `L${x - 9} 324L${x - 4} 306L${x + 4} 306L${x + 9} 324`;
    }).join("")}L424 324V346z`,
    { part: "rack", tone: "action" },
  ),
  arrow(310, 278, 392, 278, { part: "rack", tone: "action" }),
  text(440, 330, "rack", { part: "rack", tone: "action", at: "start" }),
  text(120, 252, "pinion", { part: "pinion" }),
];

const lesson: Lesson = {
  id: "machine-tool-drives",
  course: "ME 2255",
  title: "Machine tool drives: from motor to spindle and tool",
  topics: ["Power transmission", "Drives and control systems"],
  asked:
    "No paper in our bank asked for drives as a whole. One class test of 2023 asked what a lead screw does. The topic is in the syllabus, so know one drive with a sketch, for 3 to 5 marks.",
  recap: "write",
  stages: {
    power: {
      label:
        "The way of the power in a lathe. A motor below drives a belt. The belt drives gears in the headstock, and these turn the spindle with the work. From the spindle, two more gears turn the lead screw, which moves the tool along the work.",
      draw: power,
    },
    cone: {
      label:
        "Two pulleys with four steps each, one above the other. The upper one has its large step on the left, the lower one on the right. A belt joins one pair of steps, and it can be moved to another pair.",
      draw: cone,
    },
    back: {
      label:
        "A cone pulley sits loose on the spindle. The small gear A is fixed to it and drives the large gear B on the back shaft. On the same shaft the small gear C drives the large gear D, which is fixed to the spindle. A pin can lock the pulley to D.",
      draw: back,
    },
    geared: {
      label:
        "Two gears slide together on the upper shaft. Now the larger one drives a gear on the spindle. Moved to the left, the smaller one drives another, larger gear.",
      draw: geared,
    },
    drives: {
      head: ["Drive", "Speeds", "You change"],
      rows: [
        ["Cone pulley", "about 4", "the belt"],
        ["With back gear", "twice as many", "a pin, a lever"],
        ["All geared", "8 to 18", "levers"],
        ["Frequency drive", "any", "a knob"],
      ],
    },
    series: {
      label:
        "Two rows of five speeds from 100 to 1600 turns a minute. With equal steps, the first jump is 4.75 times and the last only 1.3 times. With an equal factor, each speed is twice the one before.",
      draw: series,
    },
    feed: {
      label:
        "Above, a lead screw turns in a nut, and the nut moves along it. Below, a pinion rolls on a rack, and the rack moves.",
      draw: feed,
    },
    control: {
      head: ["Control", "Led by", "Fits"],
      rows: [
        ["By hand", "a person", "one part"],
        ["Cam", "its shape", "equal parts"],
        ["Hydraulic", "oil, valves", "strong cuts"],
        ["NC, open", "a program", "light cuts"],
        ["NC, closed", "and a sensor", "exact work"],
      ],
    },
    write: {
      points: [
        "Motor, belt, gears, spindle; then lead screw, tool",
        "Steps: cone pulley, back gear, sliding gears",
        "Any speed: frequency, $N_s = 120f/p$",
        "$\\phi = \\left(N_{max}/N_{min}\\right)^{1/(z-1)}$",
        "Straight: screw and nut, rack and pinion",
        "Control: hand, cam, hydraulic, NC",
      ],
    },
  },
  scenes: [
    {
      id: "why",
      title: "The way of the power",
      lines: [
        {
          say: "A simple motor has one speed. But a thin bar has to turn fast, and a thick one slowly.",
          cue: "power:motor,spindle,work",
        },
        {
          say: "So in a lathe, a belt takes the power to the headstock, and gears there set the speed of the spindle with the work.",
          cue: "power:belt,gears,spindle,work",
        },
        {
          say: "From the spindle, two more gears drive the lead screw. It moves the tool in a straight line.",
          cue: "power:feed,screw,tool",
        },
      ],
    },
    {
      id: "speeds",
      title: "How to change the speed",
      lines: [
        {
          say: "The oldest way to change the speed is the cone pulley. Move the belt to another step, and the spindle runs at another speed.",
          cue: "cone:belt,above,below",
          formula: "\\frac{N_2}{N_1} = \\frac{D_1}{D_2}",
        },
        {
          say: "A back gear doubles the number of speeds. For this, the pulley is loose on the spindle.",
          cue: "back:cone,spindle",
          formula: "",
        },
        {
          say: "Power now goes over the back shaft, twice from a small gear to a large one. So the spindle is slow, but strong.",
          cue: "back:a,b,c,d,shaft,flow",
          formula:
            "\\frac{N_{spindle}}{N_{cone}} = \\frac{T_A}{T_B} \\cdot \\frac{T_C}{T_D}",
        },
        {
          say: "For high speeds, swing the back shaft away, and lock the pulley to the last gear with a pin.",
          cue: "back:pin,cone,d,spindle",
          formula: "N_{spindle} = N_{cone}",
        },
        {
          say: "In an all geared headstock, a lever slides gears along a shaft, so that another pair meets. Nothing can slip.",
          cue: "geared:slide,ghost,still",
          formula: "",
        },
        {
          say: "A frequency drive has no steps. It changes the frequency of the supply, and the motor follows it.",
          cue: "drives:4",
          formula: "N_s = \\frac{120\\,f}{p}",
        },
      ],
      stop: {
        question:
          "The pulley runs at 600 rpm. Back gear: $T_A = 20$, $T_B = 60$, $T_C = 20$, $T_D = 80$. How fast is the spindle?",
        say: "The pulley runs at six hundred rpm. In the back gear, wheel A has twenty teeth, B has sixty, C has twenty, and D has eighty. How fast is the spindle?",
        choices: ["7200 rpm", "200 rpm", "50 rpm", "350 rpm"],
        answer: 2,
        because:
          "$\\frac{20}{60} \\cdot \\frac{20}{80} = \\frac{1}{12}$, and $600/12 = 50$ rpm. Both pairs count, and they are multiplied.",
      },
    },
    {
      id: "series",
      title: "Which steps are good?",
      lines: [
        {
          say: "You want five speeds from one hundred to sixteen hundred. With equal steps, the first jump is nearly five times, and the last is small.",
          cue: "series:equal,first",
        },
        {
          say: "An equal factor, called phi, is better. Each speed is the last one times phi. This is a geometric progression.",
          cue: "series:times",
          formula:
            "\\phi = \\left(\\frac{N_{max}}{N_{min}}\\right)^{\\frac{1}{z-1}}",
        },
        {
          say: "Often the speed you want lies between two steps, so you take the lower one. Now you never lose more than the same share.",
          cue: "series:times",
          formula:
            "\\text{lost} \\le \\frac{\\phi - 1}{\\phi} \\qquad \\phi = 1.26: 21\\%",
        },
      ],
      stop: {
        question:
          "A machine has 4 speeds from 100 to 800 rpm in a geometric progression. What is the second speed?",
        say: "A machine has four speeds from a hundred to eight hundred rpm, in a geometric progression. What is the second speed?",
        choices: ["200 rpm", "333 rpm", "267 rpm", "400 rpm"],
        answer: 0,
        because:
          "$\\phi = (800/100)^{1/3} = 2$. So the speeds are 100, 200, 400 and 800. Equal steps would give 333.",
      },
    },
    {
      id: "feed",
      title: "From turning to a straight way",
      lines: [
        {
          say: "The lead screw turns, but its nut can't. So each turn moves the nut by one lead, the distance from thread to thread.",
          cue: "feed:screw,nut",
          formula: "v = \\text{lead} \\times N",
        },
        {
          say: "A rack is a straight gear. The pinion, a small gear, moves it by its whole pitch circle in one turn.",
          cue: "feed:pinion,rack",
          formula: "s = \\pi\\,m\\,T \\;\\; \\text{per turn}",
        },
        {
          say: "For normal turning, a feed rod drives a pinion on a rack. The lead screw is kept for threads, so it stays exact.",
          cue: "feed:pinion,rack,screw,nut",
          formula: "",
        },
        {
          say: "What leads the tool? A person, the shape of a cam, oil behind a valve, or a program.",
          cue: "control:4",
        },
        {
          say: "A program means numerical control, N C. An open one only gives orders. In a closed one a sensor reports back, and errors are corrected.",
          text: "A program means numerical control, NC. An open one only gives orders. In a closed one a sensor reports back, and errors are corrected.",
          cue: "control:5",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw the power as a chain, from the motor to the spindle, and on to the tool.",
          cue: "write:1",
        },
        {
          say: "Sketch the cone pulley with its back gear, and say when each is used.",
          cue: "write:3",
        },
        {
          say: "Give the formula for phi with its reason. Then name the ways to a straight movement, and the kinds of control.",
          cue: "write:6",
        },
      ],
    },
  ],
  practice: (rand) => {
    const N1 = rand.of([480, 600]);
    const D1 = rand.of([100, 150]);
    const D2 = rand.of([200, 250, 300]);
    const cones = rand.of([480, 600, 720]);
    const [A, B] = rand.of([
      [30, 90],
      [30, 60],
    ] as const);
    const [C, D] = rand.of([
      [25, 100],
      [40, 80],
    ] as const);
    const [low, high, z, phi] = rand.of([
      [50, 1600, 6, 2],
      [63, 1000, 13, 1.26],
      [100, 1000, 6, 1.58],
      [40, 1000, 8, 1.58],
    ] as const);
    const lead = rand.of([4, 5, 6]);
    const v = rand.of([120, 180, 240]);
    return [
      number(
        `The motor side of a cone pulley runs at ${N1} rpm. The belt lies on a step of ${D1} mm there, and on a step of ${D2} mm on the spindle. How fast is the spindle?`,
        (N1 * D1) / D2,
        "rpm",
        `The belt has one speed, so $N_2 = N_1 D_1/D_2 = ${N1} \\times ${D1}/${D2} = ${(N1 * D1) / D2}$ rpm.`,
      ),
      number(
        `A cone pulley turns at ${cones} rpm. Its back gear has $T_A = ${A}$, $T_B = ${B}$, $T_C = ${C}$ and $T_D = ${D}$ teeth, where A drives B, and C drives D. Find the speed of the spindle.`,
        (cones * A * C) / (B * D),
        "rpm",
        `$${cones} \\times \\frac{${A}}{${B}} \\times \\frac{${C}}{${D}} = ${(cones * A * C) / (B * D)}$ rpm.`,
      ),
      number(
        `A gearbox has ${z} speeds from ${low} to ${high} rpm in a geometric progression. Find $\\phi$ with two decimals.`,
        phi,
        "",
        `$\\phi = (${high}/${low})^{1/${z - 1}} = ${phi}$. There are ${z - 1} jumps between ${z} speeds.`,
        1,
      ),
      number(
        `A lead screw has a lead of ${lead} mm. The table has to move with ${v} mm/min. How fast must the screw turn?`,
        v / lead,
        "rpm",
        `Each turn moves the nut by ${lead} mm, so $${v}/${lead} = ${v / lead}$ turns a minute.`,
      ),
      order(
        rand,
        "The back gear is in use. Put the way of the power in order.",
        [
          "Cone pulley",
          "Small gear A, fixed to the pulley",
          "Large gear B on the back shaft",
          "Small gear C on the back shaft",
          "Large gear D",
          "Spindle",
        ],
        "The pulley is loose on the spindle. So power has to go down to the back shaft and up again, and it gets slower twice.",
      ),
      sort(
        rand,
        "Does the drive have steps, or can it take any speed?",
        {
          Steps: ["Cone pulley", "Back gear", "All geared headstock"],
          "Any speed": ["Motor with a frequency drive"],
        },
        "Belts on steps and pairs of gears give only fixed ratios. A frequency drive changes the speed of the motor itself.",
      ),
      choice(
        rand,
        "Why does a lathe not use its lead screw for normal turning?",
        [
          "It would wear, and threads would no longer be exact",
          "It turns too slowly for a normal feed",
          "It can move the carriage only to the right",
          "It has no nut while no thread is cut",
        ],
        "A thread needs an exact step for each turn. So the feed rod does the daily work, and the screw stays as good as new.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Explain with a sketch how a cone pulley with a back gear gives high and low speeds of a spindle.",
      guide: [
        [
          2,
          "Sketch: cone pulley, pin, spindle, back shaft with gears B and C, gears A and D",
        ],
        [1, "Each step of the pulley gives one speed: $N_2/N_1 = D_1/D_2$"],
        [
          1,
          "High speeds: pin in, back gear out, pulley and spindle turn together",
        ],
        [
          1,
          "Low speeds: pin out, back gear in, so $\\frac{T_A}{T_B} \\cdot \\frac{T_C}{T_D}$ makes it slow and strong",
        ],
      ],
      figure: { label: "Cone pulley with back gear.", draw: back },
    }),
    (rand) => {
      const [low, phi] = rand.of([
        [50, 2],
        [75, 2],
        [40, 3],
      ] as const);
      const speeds = [0, 1, 2, 3].map((i) => low * phi ** i);
      return {
        ask: `A spindle needs 4 speeds from ${low} to ${speeds[3]} rpm. Find the speeds in a geometric progression, and say why this is better than equal steps.`,
        guide: [
          [
            1,
            `$\\phi = (${speeds[3]}/${low})^{1/3} = ${phi}$, with $z - 1 = 3$ jumps`,
          ],
          [1, `The speeds are ${speeds.join(", ")} rpm`],
          [
            1,
            "The ratio of two neighbours is always the same, so slow speeds have no large gap",
          ],
          [
            1,
            "Between two steps you take the lower one, and lose at most $(\\phi - 1)/\\phi$ of the cutting speed, at every diameter",
          ],
        ],
      };
    },
  ],
  past: { test: [], final: [] },
};
export default lesson;
