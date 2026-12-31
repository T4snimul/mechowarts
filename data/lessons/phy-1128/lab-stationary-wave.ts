import {
  arrow,
  dot,
  graph,
  path,
  placeIn,
  text,
  type Draw,
  type Graph,
} from "@/lib/lessons/draw";
import { number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { span, tidy } from "../phy-1127/parts-phy1127-c";
import { fork, loops, pulley } from "./parts-phy1127-c";

/** The string runs from the prong at 150 to the pulley at 600. */
const setup = (along: boolean, count: number, y: number): Draw => [
  fork(150, y, along, { part: along ? "along" : "across" }),
  loops(150, 600, y, count, 24, { part: "string", tone: "action" }),
  pulley(600, y, { part: "load" }),
];

/** Load in g, distance of the pins in cm, and the loops between them. */
const readings: [number, number, number][] = [
  [40, 78.2, 5],
  [60, 76.4, 4],
  [80, 66.4, 3],
];
const wave = (d: number, count: number) => (2 * d) / count;
/** The frequency from a reading, with g = 980 cm/s² and 0.0098 g/cm. */
const found = (grams: number, d: number, count: number) =>
  Math.sqrt((grams * 980) / 0.0098) / wave(d, count);

const plot: Graph = {
  at: [80, 30, 520, 320],
  x: [0, 105],
  y: [0, 2700],
  xName: "w + w_1 (g)",
  yName: "λ^2 (cm^2)",
  xMarks: [20, 40, 60],
  yMarks: [1000, 2000],
};
const at = placeIn(plot);

const lesson: Lesson = {
  id: "lab-stationary-wave",
  course: "Phy 1128",
  title: "Melde's experiment",
  topics: [
    "Study on the formation of stationary wave and determination of the frequency of a tuning fork by Melde's apparatus",
  ],
  asked:
    "It is the fourth experiment of the present list. The manual wants the frequency from both arrangements of the fork.",
  recap: "board",
  stages: {
    across: {
      label:
        "Melde's apparatus. A string runs from the prong of a tuning fork over a pulley to a pan with a load. The prong swings up and down, across the string. The string stands in six loops.",
      draw: [
        setup(false, 6, 170),
        text(100, 262, "tuning fork", { part: "across" }),
        text(600, 236, "pan, load", { part: "load", at: "end" }),
        [225, 300, 375, 450].map((x) => dot(x, 170, { part: "nodes" })),
        text(300, 220, "node", { part: "nodes" }),
        text(337, 122, "antinode", { part: "anti" }),
        span(225, 450, 330, "d, 3 loops", { part: "pins", tone: "action" }),
        path("M225 244V320M450 244V320", {
          part: "pins",
          tone: "action",
          dashed: true,
          only: true,
        }),
      ],
    },
    along: {
      label:
        "The other arrangement. The fork is turned, and its prong swings along the string, to the pulley and back. With the same load the string now has only half as many loops, and each loop is twice as long.",
      draw: [
        setup(true, 3, 150),
        text(196, 262, "along", { part: "along", at: "start" }),
        text(600, 216, "same load", { part: "load", at: "end" }),
      ],
    },
    waves: {
      label:
        "How a loop is made. One wave runs to the right, its reflection to the left. Below it their sum at two moments: it only swings up and down, with nodes that never move.",
      draw: [
        path(
          "M" +
            Array.from({ length: 101 }, (_, i) => {
              const t = i / 100;
              return `${90 + 480 * t} ${90 - 24 * Math.sin(4 * Math.PI * t - 0.7)}`;
            }).join("L"),
          { part: "go" },
        ),
        arrow(584, 90, 636, 90, { part: "go" }),
        path(
          "M" +
            Array.from({ length: 101 }, (_, i) => {
              const t = i / 100;
              return `${90 + 480 * t} ${170 - 24 * Math.sin(4 * Math.PI * t + 0.7)}`;
            }).join("L"),
          { part: "back" },
        ),
        arrow(76, 170, 24, 170, { part: "back" }),
        loops(90, 570, 290, 4, 46, { part: "sum", tone: "action" }),
        [0, 1, 2, 3, 4].map((i) =>
          dot(90 + 120 * i, 290, { part: "nodes", tone: "action" }),
        ),
        span(210, 330, 356, "½ λ", { part: "loop" }),
      ],
    },
    steps: {
      steps: [
        "Weigh the string: mass of 1 cm is $m$",
        "Fork across the string, start it",
        "Load the pan until the loops stand still",
        "Pins at two nodes far apart: read $d$, count $k$",
        "Do it with two more loads",
        "Turn the fork by 90° and do it all again",
      ],
    },
    table: {
      head: [
        "$w + w_1$",
        "$d$ (cm)",
        "Loops $k$",
        "$\\lambda$ (cm)",
        "$N$ (Hz)",
      ],
      rows: readings.map(([grams, d, count]) => [
        `${grams} g`,
        d.toFixed(1),
        String(count),
        wave(d, count).toFixed(1),
        found(grams, d, count).toFixed(1),
      ]),
    },
    graph: {
      label:
        "The square of the wavelength against the load. The three readings lie on a straight line through zero.",
      draw: [
        graph({
          ...plot,
          curves: [
            {
              f: (grams) => (grams * 980) / 0.0098 / 64 ** 2,
              to: 102,
              part: "line",
              tone: "action",
            },
          ],
        }),
        readings.map(([grams, d, count]) =>
          dot(...at(grams, wave(d, count) ** 2), {
            part: "line",
            tone: "action",
          }),
        ),
      ],
    },
    board: {
      points: [
        "Stationary wave: two equal waves in opposite ways",
        "Node to node is $\\lambda/2$, so $\\lambda = 2d/k$",
        "Across: $N = \\dfrac{1}{\\lambda}\\sqrt{\\dfrac{T}{m}}$",
        "Along: $N = \\dfrac{2}{\\lambda}\\sqrt{\\dfrac{T}{m}}$",
        "$T = (w + w_1)g$, with the pan $w_1$",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "A string that stands in loops",
      lines: [
        {
          say: "A tuning fork shakes one end of a string. With the right load the string seems to stand still, in clear loops.",
          cue: "across:across,string,load",
        },
        {
          say: "A wave runs from the fork to the pulley, and is thrown back there. Two equal waves meet on their way.",
          cue: "waves:go,back",
        },
        {
          say: "Added together they no longer run. The string only swings up and down. This is a stationary wave.",
          cue: "waves:sum",
        },
        {
          say: "Some points never move, the nodes. In the middle between two of them it swings the most, and that is an antinode.",
          cue: "waves:sum,nodes",
        },
        {
          say: "From node to node is half a wavelength. So the loops are a ruler for the wave.",
          cue: "waves:loop,sum",
          formula: "\\lambda = \\dfrac{2d}{k}",
        },
      ],
      stop: {
        question:
          "Between two pins, 60 cm apart, you count 4 loops. How long is the wave?",
        say: "Between two pins, sixty centimetres apart, you count four loops. How long is the wave?",
        choices: ["15 cm", "60 cm", "240 cm", "30 cm"],
        answer: 3,
        because:
          "One loop is 15 cm, and that is half a wave. So $\\lambda = 2 \\times 60/4 = 30$ cm.",
      },
    },
    {
      id: "across",
      title: "Fork across the string",
      lines: [
        {
          say: "How fast does a wave run along a string? A tight string is fast, a heavy string is slow.",
          cue: "across:string,load",
          formula: "v = \\sqrt{\\dfrac{T}{m}}",
        },
        {
          say: "T is the pull of the load, with the pan. And m is the mass of one centimetre of string, not of all of it.",
          text: "$T$ is the pull of the load, with the pan. And $m$ is the mass of one centimetre of string, not of all of it.",
          cue: "across:load,string",
          formula: "T = (w + w_1)g",
        },
        {
          say: "When the prong moves across the string, the string swings once for each swing of the fork. This is the transverse arrangement.",
          cue: "across:across,string",
          formula: "N = \\dfrac{1}{\\lambda}\\sqrt{\\dfrac{T}{m}}",
        },
      ],
    },
    {
      id: "along",
      title: "Fork along the string",
      lines: [
        {
          say: "Now turn the fork, so that its prong moves along the string. It pulls the string tight, and lets it go.",
          cue: "along:along",
          formula: "",
        },
        {
          say: "The string goes up, is pulled straight, goes down, and is pulled straight again. That takes two swings of the fork.",
          cue: "along:along,string",
        },
        {
          say: "So the string only swings half as often as the fork. This is the longitudinal arrangement, and it needs a factor of two.",
          cue: "along:along,string",
          formula: "N = \\dfrac{2}{\\lambda}\\sqrt{\\dfrac{T}{m}}",
        },
        {
          say: "With the same load you see half as many loops, each twice as long.",
          cue: "along:string,load",
        },
      ],
      stop: {
        question:
          "Fork across the string: 6 loops. You turn the fork along the string, and keep load and length. How many loops now?",
        say: "Fork across the string: six loops. You turn the fork along the string, and keep load and length. How many loops now?",
        choices: ["12 loops", "3 loops", "6 loops", "24 loops"],
        answer: 1,
        because:
          "The string swings half as often, so the wave is twice as long, and only half as many loops fit.",
      },
    },
    {
      id: "work",
      title: "In the lab",
      lines: [
        {
          say: "Change the load in small steps, until the loops are wide and quiet. A blurred string is of no use.",
          cue: "steps:3",
          formula: "",
        },
        {
          say: "The first node at the fork is not sharp, because the prong moves. So put the pins at two nodes further inside.",
          cue: "across:pins,nodes",
        },
        {
          say: "Three loads, three wavelengths, but always about the same frequency. Our fork has sixty four hertz.",
          cue: "table",
          formula: "m = 0.0098\\text{ g/cm}",
        },
        {
          say: "Draw the square of the wavelength against the load, and you get a straight line through zero.",
          cue: "graph:line",
          formula: "\\lambda^2 = \\dfrac{T}{N^2m}",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Say what a stationary wave is, and what stands still in it.",
          cue: "board:2",
        },
        {
          say: "Write both formulas, and explain where the two comes from.",
          cue: "board:4",
        },
        {
          say: "And don't forget the pan. It pulls on the string too.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [d, count] = rand.of([
      [72, 4],
      [75, 5],
      [66, 3],
      [84, 6],
    ]);
    const load = rand.of([30, 40, 50]);
    const pan = rand.of([10, 15]);
    const m = rand.of([0.0098, 0.0049]);
    const lambda = rand.of([30, 35, 40]);
    const pull = (load + pan) * 980;
    const n = Math.sqrt(pull / m) / lambda;
    const [length, mass] = rand.of([
      [200, 1.9],
      [250, 2.4],
      [400, 3.9],
    ]);
    return [
      number(
        `The pins stand ${d} cm apart, with ${count} loops between them. How long is the wave?`,
        (2 * d) / count,
        "cm",
        `$\\lambda = 2d/k = 2 \\times ${d}/${count} = ${tidy((2 * d) / count)}$ cm.`,
      ),
      number(
        `A piece of ${length} cm of the string weighs ${mass} g. What is $m$, in g/cm?`,
        mass / length,
        "g/cm",
        `$${mass}/${length} = ${tidy(mass / length, 5)}$ g for each cm.`,
      ),
      number(
        `A load of ${load} g lies in a pan of ${pan} g. What is the tension $T$ in dyne? Take $g = 980$ cm/s².`,
        pull,
        "dyn",
        `$(${load} + ${pan}) \\times 980 = ${pull}$ dyn. The pan pulls too.`,
      ),
      number(
        `The fork moves across the string. $T = ${pull}$ dyn, $m = ${m}$ g/cm and $\\lambda = ${lambda}$ cm. What is the frequency of the fork?`,
        n,
        "Hz",
        `$\\dfrac{1}{${lambda}}\\sqrt{\\dfrac{${pull}}{${m}}} = ${tidy(n, 1)}$ Hz.`,
      ),
      sort(
        rand,
        "The fork moves across the string. What happens to the number of loops?",
        {
          "More loops": [
            "A smaller load",
            "A heavier string of the same length",
          ],
          "Fewer loops": ["A bigger load", "Turning the fork along the string"],
        },
        "A slow wave is short, and more loops fit. A fast wave is long. Along the string the frequency is halved, and the wave gets longer.",
      ),
      order(
        rand,
        "One reading with Melde's apparatus: put it in order.",
        [
          "Tie the string to the prong and put a load in the pan",
          "Start the fork",
          "Change the load until the loops are sharp",
          "Put pins at two nodes and measure between them",
          "Work out the wavelength and the frequency",
        ],
        "Only a sharp, steady pattern can be measured, so the load comes before the pins.",
      ),
    ];
  },
  viva: [
    {
      ask: "What is a stationary wave?",
      say: "Two equal waves run through each other in opposite ways. Their sum does not run, it only swings in loops.",
    },
    {
      ask: "What are nodes and antinodes?",
      say: "A node never moves. An antinode is the place with the greatest swing. They follow each other every quarter of a wavelength.",
    },
    {
      ask: "What does Melde's experiment measure?",
      say: "The frequency of a tuning fork. We know the speed of the wave from load and string, and we measure its length from the loops.",
    },
    {
      ask: "What is the difference between the two arrangements?",
      say: "In the transverse one the prong moves across the string, in the longitudinal one along it. There the string swings half as often as the fork.",
    },
    {
      ask: "Why is there a factor of two in the longitudinal arrangement?",
      say: "In one full swing of the string, the prong pulls it tight twice. So the fork has twice the frequency of the string.",
    },
    {
      ask: "Is the wave on the string longitudinal then?",
      say: "No. The string swings across its length in both cases. Only the motion of the prong has another direction.",
    },
    {
      ask: "What happens when you add load?",
      say: "The tension grows, the wave gets faster and longer, and there are fewer loops.",
    },
    {
      ask: "Why don't you measure from the fork itself?",
      say: "The end at the prong moves a little, so there is no true node. We take nodes further inside.",
    },
    {
      ask: "Why do you measure over several loops?",
      say: "The error of placing the pins is spread over all of them, so the mean loop is more exact.",
    },
    {
      ask: "Do all materials obey the formula for the speed?",
      say: "It is true for a thin string that bends easily and hardly stretches. A thick wire is stiff, and that adds to the tension.",
    },
    {
      ask: "What is resonance here?",
      say: "The load is right when a whole number of loops fits on the string. Then every push of the fork adds up, and the loops get wide.",
    },
  ],
};
export default lesson;
