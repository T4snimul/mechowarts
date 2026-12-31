import {
  arrow,
  circle,
  dot,
  graph,
  line,
  path,
  placeIn,
  text,
  type Draw,
  type Graph,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { size, tidy, traced } from "./parts-phy1127-b";

/** Both waves and their sum, `phase` after the moment when they cancel. */
const moment = (y: number, phase: number, name: string, part: string): Draw => {
  const k = (2 * Math.PI) / 240;
  const wave = (x: number, way: number) =>
    30 * Math.sin(phase + way * k * (x - 160));
  return [
    line(160, y, 640, y, { part, tone: "soft" }),
    text(90, y, name, { part }),
    traced((x) => [x, y - wave(x, -1)], 160, 640, { part }),
    traced((x) => [x, y - wave(x, 1)], 160, 640, { part, dashed: true }),
    traced((x) => [x, y - wave(x, -1) - wave(x, 1)], 160, 640, {
      part,
      tone: "action",
    }),
    [220, 340, 460, 580].map((x) => dot(x, y, { part: "nodes" })),
  ];
};
const sum: Draw = [
  moment(60, 0, "t = 0", "zero"),
  moment(200, Math.PI / 4, "T/8", "eighth"),
  moment(340, Math.PI / 2, "T/4", "quarter"),
];

const loopAt = (x: number, part: number) =>
  200 - 80 * part * Math.sin((Math.PI * (x - 60)) / 185);
const loops: Draw = [
  [1, 0.6, 0.2, -0.2, -0.6, -1].map((part) =>
    traced((x) => [x, loopAt(x, part)], 60, 615, {
      part: "string",
      tone: Math.abs(part) === 1 ? "action" : "soft",
    }),
  ),
  [60, 245, 430, 615].map((x) => dot(x, 200, { part: "nodes" })),
  [60, 245, 430, 615].map((x) => text(x, 238, "N", { part: "nodes" })),
  [152.5, 337.5, 522.5].map((x) =>
    text(x, 92, "A", { part: "antinodes", tone: "action" }),
  ),
  size(245, 330, 430, 330, "λ/2", { part: "half" }, -1),
  path("M245 262V340M430 262V340", {
    part: "half",
    tone: "soft",
    dashed: true,
  }),
];

/**
 * The apparatus of the lab: a fork, a string with four loops, and a load. The
 * prongs swing across the string, so the string has the frequency of the fork.
 */
const melde: Draw = [
  path("M120 120H56Q36 120 36 139Q36 158 56 158H120M36 139H4", {
    part: "fork",
  }),
  arrow(96, 90, 96, 60, { part: "fork" }),
  arrow(96, 78, 96, 108, { part: "fork" }),
  text(80, 194, "f", { part: "fork" }),
  [1, -1].map((side) =>
    traced(
      (x) => [x, 120 - side * 34 * Math.sin((Math.PI * (x - 120)) / 109)],
      120,
      556,
      { part: "string", tone: "action", dashed: side < 0 },
    ),
  ),
  [229, 338, 447].map((x) => dot(x, 120, { part: "string" })),
  circle(556, 142, 22, [], { part: "load" }),
  path("M578 142V270", { part: "load" }),
  path("M540 270h76v50h-76z", { part: "load" }),
  text(578, 356, "load T", { part: "load" }),
  size(229, 200, 338, 200, "one loop", { part: "half" }, -1),
];

const energyFrame: Graph = { at: [70, 50, 550, 270], x: [0, 1], y: [0, 1.15] };
const energyAt = placeIn(energyFrame);
const energy: Draw = [
  graph({
    ...energyFrame,
    yName: "energy",
    curves: [
      {
        f: (x) => Math.cos(2 * Math.PI * x) ** 2,
        part: "kinetic",
        tone: "action",
      },
      { f: (x) => Math.sin(2 * Math.PI * x) ** 2, part: "potential" },
    ],
  }),
  text(660, energyAt(0, 0)[1], "x"),
  [0, 0.5, 1].map((x) =>
    text(energyAt(x, 0)[0], 352, "A", { part: "kinetic", tone: "action" }),
  ),
  [0.25, 0.75].map((x) =>
    text(energyAt(x, 0)[0], 352, "N", { part: "potential" }),
  ),
  text(...energyAt(0.5, 1.1), "K", { part: "kinetic", tone: "action" }),
  text(...energyAt(0.75, 1.1), "U", { part: "potential" }),
];

const lesson: Lesson = {
  id: "stationary-wave",
  course: "Phy 1127",
  title: "Stationary waves and the energy of waves",
  topics: [
    "Stationary wave",
    "Energy calculation of progressive and stationary wave",
  ],
  asked:
    "The bank has no question of this course yet. At first-year level, expect the equation with its nodes and antinodes, a comparison with a progressive wave, or the energy of both, for 4 to 6 marks.",
  recap: "write",
  stages: {
    sum: {
      label:
        "Two equal waves that run against each other, and their sum, at three moments. First they cancel everywhere. An eighth of a period later the sum has grown, and after a quarter it is twice as high as one wave. At the marked nodes the sum is always zero.",
      draw: sum,
    },
    loops: {
      label:
        "A string in three loops, drawn at several moments. The nodes N never move, and the antinodes A move most. From node to node is half a wavelength.",
      draw: loops,
    },
    melde: {
      label:
        "Melde's experiment. A tuning fork lies on its side. Its prongs swing up and down and shake the left end of a string. The string runs over a pulley to a load that stretches it, and stands in four loops.",
      draw: melde,
    },
    compare: {
      head: ["", "Progressive", "Stationary"],
      rows: [
        ["Shape", "moves on", "stays"],
        ["Amplitude", "$a$", "$0$ to $2a$"],
        ["Phase", "changes", "same in a loop"],
        ["Energy", "flows on", "no flow"],
        ["Per m³", "$\\tfrac12\\rho\\omega^2a^2$", "$\\rho\\omega^2a^2$"],
      ],
    },
    energy: {
      label:
        "The kinetic and the potential energy along one wavelength, each at the moment when it is greatest. The kinetic energy K has its peaks at the antinodes, the potential energy U at the nodes.",
      draw: energy,
    },
    write: {
      steps: [
        "Add $y_{1,2} = a\\sin(\\omega t \\mp kx)$",
        "$y = 2a\\cos kx\\,\\sin\\omega t$",
        "Antinode: $\\cos kx = \\pm1$. Node: $\\cos kx = 0$",
        "Node to node $\\lambda/2$, node to antinode $\\lambda/4$",
        "Energy per m³: $\\tfrac12\\rho\\omega^2a^2$ and $\\rho\\omega^2a^2$",
      ],
    },
  },
  scenes: [
    {
      id: "sum",
      title: "Two waves against each other",
      lines: [
        {
          say: "Send a wave along a string. At the other end it comes back, and now two equal waves run against each other.",
          cue: "loops:string",
        },
        {
          say: "Add them at every point. At this moment, one is up where the other is down, and the string is flat.",
          cue: "sum:zero",
          formula: "y_{1,2} = a\\sin(\\omega t \\mp kx)",
        },
        {
          say: "An eighth of a period later they have moved, and the sum has grown. After a quarter they lie on each other: twice as high.",
          cue: "sum:eighth,quarter",
        },
        {
          say: "But look at the dots. There the sum is zero at every moment. The pattern grows and shrinks, and does not move on.",
          cue: "sum:nodes,zero,eighth,quarter",
        },
      ],
    },
    {
      id: "equation",
      title: "Nodes and antinodes",
      lines: [
        {
          say: "The sum of two sines makes one product. One part has only the place in it, the other has only the time.",
          cue: "loops:string",
          formula: "y = 2a\\cos kx\\,\\sin\\omega t",
        },
        {
          say: "So every point swings with its own amplitude, two a times cosine k x. Here x is counted from an antinode.",
          text: "So every point swings with its own amplitude, $2a\\cos kx$. Here $x$ is counted from an antinode.",
          cue: "loops:string,antinodes",
          formula: "A(x) = 2a\\cos kx",
        },
        {
          say: "Where the cosine is one or minus one, it swings most. That is an antinode.",
          cue: "loops:antinodes,string",
          formula: "x = 0,\\ \\dfrac{\\lambda}{2},\\ \\lambda, \\dots",
        },
        {
          say: "Where it is zero, the string never moves. That is a node. From node to node is half a wavelength.",
          cue: "loops:nodes,half",
          formula: "x = \\dfrac{\\lambda}{4},\\ \\dfrac{3\\lambda}{4}, \\dots",
        },
      ],
      stop: {
        question:
          "In a stationary wave, neighbouring nodes are 15 cm apart. The frequency is 200 Hz. How fast is each of the two waves?",
        say: "In a stationary wave, neighbouring nodes are fifteen centimetres apart. The frequency is two hundred hertz. How fast is each of the two waves?",
        choices: ["30 m/s", "15 m/s", "60 m/s", "120 m/s"],
        answer: 2,
        because:
          "Node to node is half a wavelength, so $\\lambda = 0.30$ m. $v = f\\lambda = 200 \\times 0.30 = 60$ m/s.",
      },
    },
    {
      id: "string",
      title: "A string that fits",
      lines: [
        {
          say: "A string is held at both ends, so there is a node at each end. Only whole loops fit between them.",
          cue: "loops:nodes,string,half",
          formula: "L = p\\,\\dfrac{\\lambda}{2}, \\quad p = 1, 2, 3, \\dots",
        },
        {
          say: "The speed on a string depends on its tension T and on m, the mass of one metre. This gives its frequencies.",
          text: "The speed on a string depends on its tension $T$ and on $m$, the mass of one metre. This gives its frequencies.",
          cue: "melde:string,load,half",
          formula:
            "f = \\dfrac{v}{\\lambda} = \\dfrac{p}{2L}\\sqrt{\\dfrac Tm}",
        },
        {
          say: "In Melde's experiment a fork shakes the string up and down, and you change the load until clear loops stand still. That gives the frequency of the fork.",
          cue: "melde:fork,string,load",
        },
      ],
    },
    {
      id: "energy",
      title: "Where the energy is",
      lines: [
        {
          say: "In a progressive wave, every cubic metre has the same energy on average. Half of it is kinetic, half potential, and it flows on.",
          cue: "compare",
          formula:
            "u = \\tfrac14\\rho\\omega^2a^2 + \\tfrac14\\rho\\omega^2a^2",
        },
        {
          say: "In a stationary wave, the antinodes move fastest. So the kinetic energy sits there. Averaged along the wave, it changes with time.",
          cue: "energy:kinetic",
          formula: "K = \\rho\\omega^2a^2\\cos^2\\omega t",
        },
        {
          say: "At the nodes the string is steepest and stretched most. So the potential energy sits there.",
          cue: "energy:potential",
          formula: "U = \\rho\\omega^2a^2\\sin^2\\omega t",
        },
        {
          say: "Add both, and the time drops out. It is twice the energy of one wave, as it should be: there are two waves in it.",
          cue: "energy:kinetic,potential",
          formula: "u = K + U = \\rho\\omega^2a^2",
        },
        {
          say: "The two waves carry equal power in opposite directions. So on the whole no energy passes along. It only swings between nodes and antinodes.",
          cue: "compare:4",
          formula: "I_{net} = 0",
        },
      ],
      stop: {
        question:
          "At one moment the string of a stationary wave is completely flat. Where is the energy?",
        choices: [
          "It is gone, and comes back later",
          "All of it is potential, at the nodes",
          "It has moved out through the ends",
          "All of it is kinetic, most at the antinodes",
        ],
        answer: 3,
        because:
          "A flat string is not stretched, so nothing is potential. But every point passes its middle position with full speed.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        { say: "Write both waves and add them.", cue: "write:1" },
        { say: "One product: place times time.", cue: "write:2" },
        {
          say: "Find the antinodes and the nodes from the cosine.",
          cue: "write:3",
        },
        { say: "Mark the two distances in a drawing.", cue: "write:4" },
        {
          say: "For the energy, say that a stationary wave holds twice as much, and carries none along.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const loopCount = rand.of([2, 3, 4, 5]);
    const long = rand.of([60, 90, 120]);
    const f = rand.of([50, 100, 200]);
    const v = (f * 2 * long) / loopCount / 100;
    const grams = rand.of([2, 4, 5]);
    const pull = rand.of([20, 45, 80]);
    const speed = Math.sqrt(pull / (grams / 1000));
    const deep = rand.of([2, 3, 4]);
    const wave = rand.of([20, 40, 60]);
    const [name, share] = rand.of([
      ["\\lambda/6", 0.5],
      ["\\lambda/8", Math.SQRT1_2],
      ["\\lambda/12", Math.sqrt(3) / 2],
    ] as [string, number][]);
    const k = rand.of([5, 10, 20]);
    return [
      number(
        `A string of ${long} cm stands in ${loopCount} loops at ${f} Hz. How fast are the waves on it, in m/s?`,
        v,
        "m/s",
        `One loop is ${tidy(long / loopCount, 2)} cm, so $\\lambda = ${tidy((2 * long) / loopCount, 2)}$ cm. $v = f\\lambda = ${tidy(v, 1)}$ m/s.`,
      ),
      number(
        `A string has ${grams} g on each metre, is stretched with ${pull} N and is ${long} cm long. How high is its lowest frequency, in Hz?`,
        speed / (2 * (long / 100)),
        "Hz",
        `$v = \\sqrt{T/m} = \\sqrt{${pull}/${grams / 1000}} = ${tidy(speed, 1)}$ m/s, and $f = \\dfrac{v}{2L} = ${tidy(speed / (2 * (long / 100)), 1)}$ Hz.`,
      ),
      number(
        `Two waves with an amplitude of ${deep} mm each make a stationary wave. How big is the amplitude at $${name}$ from an antinode, in mm?`,
        2 * deep * share,
        "mm",
        `$2a\\cos kx = ${2 * deep} \\times \\cos\\left(\\dfrac{2\\pi}{\\lambda} \\cdot ${name}\\right) = ${tidy(2 * deep * share, 2)}$ mm.`,
      ),
      number(
        `A stationary wave is $y = 0.04\\cos(${k}\\pi x)\\sin(${wave}\\pi t)$, in SI units. How far apart are neighbouring nodes, in cm?`,
        100 / k,
        "cm",
        `$k = 2\\pi/\\lambda = ${k}\\pi$, so $\\lambda = ${tidy(2 / k, 2)}$ m. Node to node is half of it: ${tidy(100 / k, 1)} cm.`,
      ),
      choice(
        rand,
        "The load on a string in Melde's experiment is made four times as big, at the same fork and the same length. It stood in 4 loops. How many are there now?",
        ["2 loops", "8 loops", "4 loops", "1 loop"],
        "Four times the tension gives twice the speed and twice the wavelength. So only half as many loops fit.",
      ),
      sort(
        rand,
        "Progressive or stationary wave?",
        {
          Progressive: [
            "All points have the same amplitude",
            "It carries energy from one place to another",
          ],
          Stationary: [
            "Some points never move",
            "All points of one loop move together",
            "$y = 2a\\cos kx\\,\\sin\\omega t$",
          ],
        },
        "In a stationary wave the place and the time stand in two separate factors.",
      ),
      order(
        rand,
        "Find where the nodes of a stationary wave are. Put the steps in order.",
        [
          "Write the wave that comes and the one that goes back",
          "Add them to $y = 2a\\cos kx\\,\\sin\\omega t$",
          "Set $\\cos kx = 0$",
          "Solve for $x$: $\\lambda/4, 3\\lambda/4, \\dots$",
        ],
        "The nodes belong to the sum. No point of a single wave is always at rest.",
      ),
    ];
  },
  written: [
    (rand) => {
      const long = rand.of([1, 1.5]);
      const p = rand.of([3, 5]);
      const f = rand.of([60, 100]);
      const m = rand.of([2, 4]);
      const lambda = (2 * long) / p;
      const v = Number((f * lambda).toFixed(2));
      return {
        ask: `Two equal waves run against each other on a string. Derive the equation of the stationary wave, and find the places of nodes and antinodes. A string of ${long} m, held at both ends, stands in ${p} loops at ${f} Hz. One metre of it has a mass of ${m} g. Find the wavelength, the speed and the tension.`,
        guide: [
          [
            1,
            "$y = a\\sin(\\omega t - kx) + a\\sin(\\omega t + kx) = 2a\\cos kx\\,\\sin\\omega t$",
          ],
          [
            1,
            "Antinodes where $\\cos kx = \\pm 1$: $x = 0, \\lambda/2, \\lambda, \\dots$",
          ],
          [
            1,
            "Nodes where $\\cos kx = 0$: $x = \\lambda/4, 3\\lambda/4, \\dots$",
          ],
          [
            1,
            `$L = p\\lambda/2$, so $\\lambda = \\dfrac{2 \\times ${long}}{${p}} = ${tidy(lambda, 3)}$ m`,
          ],
          [1, `$v = f\\lambda = ${tidy(v, 2)}$ m/s`],
          [
            1,
            `$T = mv^2 = ${m / 1000} \\times ${tidy(v, 2)}^2 = ${tidy((m / 1000) * v ** 2, 2)}$ N`,
          ],
        ],
        figure: {
          label:
            "A string in loops with its nodes N and antinodes A. From node to node is half a wavelength.",
          draw: loops,
        },
      };
    },
    () => ({
      ask: "A stationary wave is $y = 2a\\cos kx\\,\\sin\\omega t$ in a medium of density $\\rho$. Find its mean energy per cubic metre, and compare it with the energy of one progressive wave of the amplitude $a$. Why does a stationary wave carry no energy along?",
      guide: [
        [
          1,
          "Speed of a particle: $\\dfrac{\\partial y}{\\partial t} = 2a\\omega\\cos kx\\,\\cos\\omega t$",
        ],
        [
          1,
          "Kinetic, averaged along $x$ with $\\overline{\\cos^2kx} = \\tfrac12$: $K = \\rho\\omega^2a^2\\cos^2\\omega t$",
        ],
        [
          1,
          "Potential, from the slope with $\\overline{\\sin^2kx} = \\tfrac12$: $U = \\rho\\omega^2a^2\\sin^2\\omega t$",
        ],
        [
          1,
          "Together $\\rho\\omega^2a^2$ at every moment, twice the $\\tfrac12\\rho\\omega^2a^2$ of one progressive wave",
        ],
        [
          1,
          "It is made of two waves with equal power in opposite directions. Nodes never move, so no work passes through them",
        ],
      ],
    }),
  ],
  past: { test: [], final: [] },
};
export default lesson;
