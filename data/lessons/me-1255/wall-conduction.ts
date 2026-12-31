import {
  arrow,
  dot,
  line,
  path,
  resistor,
  text,
  type Draw,
} from "@/lib/lessons/draw";
import { choice, number, order } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { hatch, smooth, tidy } from "./parts-me1255-c";

/**
 * The temperature in a wall some time after its left face became hot, from 1
 * at the hot face to 0. `fo` is the time, as a Fourier number.
 */
const warming = (fo: number): [number, number][] =>
  Array.from({ length: 13 }, (_, i) => {
    const x = i / 12;
    let share = 1 - x;
    for (let n = 1; n < 40; n++)
      share -=
        (2 / (n * Math.PI)) *
        Math.sin(n * Math.PI * x) *
        Math.exp(-n * n * Math.PI * Math.PI * fo);
    return [200 + 280 * x, 310 - 210 * share];
  });

const inTime: Draw = [
  path("M200 40H480V340H200z", { part: "wall" }),
  line(90, 100, 200, 100, { part: "hot" }),
  line(480, 310, 590, 310, { part: "cold" }),
  text(140, 68, "T_1", { part: "hot" }),
  text(540, 280, "T_2", { part: "cold" }),
  smooth(warming(0.006), { part: "early" }),
  smooth(warming(0.035), { part: "early" }),
  smooth(warming(0.12), { part: "early" }),
  line(200, 100, 480, 310, { part: "steady", tone: "action" }),
  text(420, 150, "steady", { part: "steady", tone: "action" }),
  line(406, 172, 356, 206, { part: "steady", tone: "action" }),
  arrow(200, 372, 480, 372, { part: "x" }),
  text(500, 372, "x", { part: "x", at: "start" }),
];

const plane: Draw = [
  path("M240 50H440V310H240z", { part: "wall" }),
  line(130, 110, 240, 110, { part: "t1" }),
  line(440, 250, 550, 250, { part: "t2" }),
  line(240, 110, 440, 250, { part: "line", tone: "action" }),
  text(150, 78, "T_1", { part: "t1" }),
  text(530, 218, "T_2", { part: "t2" }),
  arrow(30, 180, 220, 180, { part: "heat", tone: "action" }),
  text(70, 212, "Q", { part: "heat", tone: "action" }),
  arrow(460, 180, 650, 180, { part: "heat", tone: "action" }),
  text(620, 212, "Q", { part: "heat", tone: "action" }),
  resistor(180, 372, 320, "", { part: "r", tone: "action" }),
  text(400, 402, "R = L/kA", { part: "r", tone: "action", at: "start" }),
  dot(180, 372, { part: "r" }),
  dot(500, 372, { part: "r" }),
  text(160, 372, "T_1", { part: "r", at: "end" }),
  text(520, 372, "T_2", { part: "r", at: "start" }),
];

// From 40 °C outside to 22 °C inside: brick, foam and plaster.
const parts = [1 / 25, 0.2 / 0.7, 0.05 / 0.04, 0.02 / 0.5, 1 / 10];
const all = parts.reduce((sum, one) => sum + one, 0);
const flux = 18 / all;
const heights = parts.reduce(
  (places, one) => [...places, places.at(-1)! + flux * one * 14],
  [60],
);
const layered = (h: number[]): Draw => [
  path("M160 40H310V330H160z", { part: "brick" }),
  path("M310 40H420V330H310z", { part: "foam" }),
  path("M420 40H470V330H420z", { part: "plaster" }),
  smooth(
    [
      [50, h[0]],
      [110, h[0]],
      [140, h[0] + (h[1] - h[0]) * 0.3],
      [160, h[1]],
    ],
    { part: "outside", tone: "action" },
  ),
  line(160, h[1], 310, h[2], { part: "brick", tone: "action" }),
  line(310, h[2], 420, h[3], { part: "foam", tone: "action" }),
  line(420, h[3], 470, h[4], { part: "plaster", tone: "action" }),
  smooth(
    [
      [470, h[4]],
      [490, h[4] + (h[5] - h[4]) * 0.7],
      [520, h[5]],
      [620, h[5]],
    ],
    { part: "inside", tone: "action" },
  ),
  text(80, h[0] - 30, "40 °C", { part: "outside" }),
  text(576, h[5] - 32, "22 °C", { part: "inside" }),
  text(235, 362, "brick", { part: "brick" }),
  text(358, 362, "foam", { part: "foam" }),
  text(465, 362, "plaster", { part: "plaster" }),
];

const chain: Draw = [
  resistor(20, 190, 128, "1/h_o", { part: "outside", tone: "action" }),
  resistor(148, 190, 128, "L_1/k_1", { part: "brick" }),
  resistor(276, 190, 128, "L_2/k_2", { part: "foam" }),
  resistor(404, 190, 128, "L_3/k_3", { part: "plaster" }),
  resistor(532, 190, 128, "1/h_i", { part: "inside", tone: "action" }),
  dot(20, 190),
  dot(660, 190),
  text(34, 110, "40 °C"),
  text(646, 110, "22 °C"),
  text(84, 236, "0.04", { part: "outside", small: true }),
  text(212, 236, "0.29", { part: "brick", small: true }),
  text(340, 236, "1.25", { part: "foam", small: true }),
  text(468, 236, "0.04", { part: "plaster", small: true }),
  text(596, 236, "0.10", { part: "inside", small: true }),
  text(212, 290, "brick", { part: "brick" }),
  text(340, 290, "foam", { part: "foam" }),
  text(468, 290, "plaster", { part: "plaster" }),
  text(84, 290, "air", { part: "outside" }),
  text(596, 290, "air", { part: "inside" }),
];

const studs: Draw = [
  path("M60 40H90V330H60z", { part: "boards" }),
  path("M250 40H280V330H250z", { part: "boards" }),
  path("M90 40H250V100H90z", { part: "wood" }),
  hatch(90, 40, 160, 60, { part: "wood", tone: "soft" }),
  path("M90 330H250", { part: "wool" }),
  text(170, 215, "wool", { part: "wool" }),
  text(170, 372, "wood on top", { part: "wood" }),
  arrow(4, 70, 54, 70, { part: "wood", tone: "action" }),
  arrow(4, 215, 54, 215, { part: "wool", tone: "action" }),
  resistor(320, 190, 100, "R_1", { part: "boards" }),
  path("M420 90V290M560 90V290", { part: "both" }),
  resistor(420, 90, 140, "R_{wood}", { part: "wood" }),
  resistor(420, 290, 140, "R_{wool}", { part: "wool", other: true }),
  resistor(560, 190, 100, "R_3", { part: "boards" }),
  dot(420, 190),
  dot(560, 190),
];

const lesson: Lesson = {
  id: "wall-conduction",
  course: "ME 1255",
  title: "Conduction through walls and layers",
  topics: ["Steady and unsteady state Heat Conduction"],
  asked:
    "In five of nine finals, for 4 to 6 marks: the heat through a window or a layered wall, Fourier's law, or steady against unsteady conduction.",
  recap: "write",
  stages: {
    time: {
      label:
        "Temperature across a wall whose left face suddenly gets hot. At first the curve falls steeply near the left face. Later curves bend less. In the end it is a straight line from T1 to T2.",
      draw: inTime,
    },
    plane: {
      label:
        "A plane wall. The temperature falls in a straight line from T1 on the left face to T2 on the right. The same heat Q comes in and goes out. Below, the wall as a resistor L over k A.",
      draw: plane,
    },
    layers: {
      label:
        "A wall of brick, foam and plaster between air of 40 degrees and air of 22 degrees. The temperature falls a little in the brick, very steeply in the foam, a little in the plaster, and in a thin layer of air on both sides.",
      draw: layered(heights),
    },
    chain: {
      label:
        "Five resistances in a row between 40 and 22 degrees: the outer air 0.04, brick 0.29, foam 1.25, plaster 0.04 and the inner air 0.10.",
      draw: chain,
    },
    studs: {
      label:
        "A wall with wood and wool side by side between two boards. As a circuit: the first board, then wood and wool in parallel, then the second board.",
      draw: studs,
    },
    write: {
      steps: [
        "Draw the wall, the temperatures and the row of resistances",
        "Air film: $\\dfrac{1}{hA}$. Layer: $\\dfrac{L}{kA}$",
        "In a row: add. Side by side: $\\dfrac{1}{R} = \\dfrac{1}{R_a} + \\dfrac{1}{R_b}$",
        "$\\dot Q = \\dfrac{T_{hot} - T_{cold}}{\\Sigma R} = UA\\,\\Delta T$",
        "Face: go on by $\\Delta T = \\dot Q R$ from the air",
      ],
    },
  },
  scenes: [
    {
      id: "time",
      title: "Unsteady, then steady",
      lines: [
        {
          say: "The sun begins to shine on a cool wall. One face gets hot at once, but inside nothing has changed yet.",
          cue: "time:wall,hot",
        },
        {
          say: "Now heat creeps in. Each layer keeps some of it and gets warmer. The temperature changes with time: this is unsteady, or transient.",
          cue: "time:early,wall",
          formula: "\\dfrac{\\partial T}{\\partial t} \\ne 0",
        },
        {
          say: "After some time, every place has its final temperature. Now nothing is stored any more. This is the steady state.",
          cue: "time:steady,wall",
          formula: "\\dfrac{\\partial T}{\\partial t} = 0",
        },
        {
          say: "Heat still flows. But what comes in on the left goes out on the right.",
          cue: "plane:heat,wall",
          formula: "\\dot Q_{in} = \\dot Q_{out}",
        },
      ],
      stop: {
        question: "What is true for a plane wall in steady state?",
        choices: [
          "No heat flows through it any more",
          "All of it has the same temperature",
          "The same heat crosses each layer of it",
          "It stores the same heat in each second",
        ],
        answer: 2,
        because:
          "Steady means that no temperature changes with time. So nothing is stored, and each slice hands on just as much as it gets.",
      },
    },
    {
      id: "plane",
      title: "A wall is a resistor",
      lines: [
        {
          say: "The same heat crosses the same area everywhere. So by Fourier's law, the slope is the same too, and the temperature is a straight line.",
          cue: "plane:line,heat",
          formula: "\\dot Q = -kA\\dfrac{dT}{dx} = kA\\dfrac{T_1 - T_2}{L}",
        },
        {
          say: "Now compare it with Ohm's law. The temperature difference is like a voltage, and the heat is like a current. What is left is a resistance.",
          cue: "plane:r,t1,t2",
          formula: "\\dot Q = \\dfrac{T_1 - T_2}{R}, \\quad R = \\dfrac{L}{kA}",
        },
        {
          say: "Air at a face also resists. For it, Newton's law gives one over h A.",
          text: "Air at a face also resists. For it, Newton's law gives $1/hA$.",
          cue: "plane:wall",
          formula: "R_{conv} = \\dfrac{1}{hA}",
        },
      ],
    },
    {
      id: "layers",
      title: "Several layers",
      lines: [
        {
          say: "Here is a real wall between hot air outside and a cool room: brick, five centimetres of foam, and plaster.",
          cue: "layers",
          formula: "",
        },
        {
          say: "The same heat has to pass them one after the other. So the resistances add up. Here they are for one square metre.",
          cue: "chain",
          formula: "\\Sigma R = 1.72\\ \\text{m}^2\\,\\text{K/W}",
        },
        {
          say: "Eighteen degrees over a resistance of one point seven two. That makes ten and a half watts for each square metre.",
          cue: "chain",
          formula:
            "\\dfrac{\\dot Q}{A} = \\dfrac{40 - 22}{1.72} = 10.5\\ \\dfrac{\\text{W}}{\\text{m}^2}",
        },
        {
          say: "Look at the slopes. The poor conductor takes the biggest fall: thirteen of the eighteen degrees are lost in the foam.",
          cue: "layers:foam",
          formula: "\\Delta T_{foam} = 10.5 \\times 1.25 = 13\\text{ K}",
        },
        {
          say: "Without the foam it would be thirty nine watts, almost four times as much.",
          cue: "layers:brick,plaster,outside,inside",
          formula: "\\dfrac{18}{0.04 + 0.286 + 0.04 + 0.1} \\approx 39",
        },
        {
          say: "One over the whole resistance has its own name: the overall heat transfer coefficient, U.",
          text: "One over the whole resistance has its own name: the overall heat transfer coefficient, $U$.",
          cue: "chain",
          formula: "\\dot Q = UA\\,\\Delta T, \\; U = \\dfrac{1}{1.72}",
        },
      ],
      stop: {
        question:
          "In this wall you make the brick twice as thick. What happens to the heat?",
        choices: [
          "It falls to about a half",
          "It falls only a little, because the foam decides",
          "It stays the same, because brick is no insulator",
          "It rises, because the wall stores more",
        ],
        answer: 1,
        because:
          "The sum goes from 1.72 to 2.01, so the heat falls by only 14 percent. The biggest resistance in a row decides.",
      },
    },
    {
      id: "studs",
      title: "Side by side",
      lines: [
        {
          say: "In a wooden house, wool lies between the pieces of wood. Here the heat has two ways at the same time.",
          cue: "studs:wood,wool",
          formula: "",
        },
        {
          say: "So these two are in parallel, and each has its own area. The boards in front and behind come in a row with them.",
          cue: "studs",
          formula:
            "\\dfrac{1}{R} = \\dfrac{1}{R_{wood}} + \\dfrac{1}{R_{wool}}",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw the wall with its resistances. Don't forget the air on both sides, and use metres.",
          cue: "write:2",
        },
        {
          say: "Add them, and divide the whole temperature difference by the sum.",
          cue: "write:4",
        },
        {
          say: "For the temperature of a face, start at the air. Subtract the heat times the resistance up to there.",
          cue: "write:5",
          formula: "T_{face} = T_{hot} - \\dot Q\\,R_{up\\,to\\,there}",
        },
      ],
    },
  ],
  practice: (rand) => {
    const k = rand.of([0.7, 1, 1.4]);
    const thick = rand.of([140, 210, 280]);
    const area = rand.of([8, 12, 15]);
    const fall = rand.of([10, 15, 20]);
    const foam = rand.of([20, 40, 60]);
    const both = 0.3 + foam / 40;
    const glass = rand.of([4, 5, 8]);
    const cold = rand.of([-4, 0, 5]);
    const paneSum = 0.1 + glass / 800 + 0.04;
    const pane = (24 - cold) / paneSum;
    const keep = rand.of([4, 5, 6]);
    const wood = rand.of([0.1, 0.15, 0.2]);
    const u = wood * 1.2 + (1 - wood) * 0.4;
    return [
      number(
        `A brick wall is ${thick} mm thick and has ${area} m². Its $k$ is ${k} W/m K. Its two faces differ by ${fall} K. How much heat goes through it, in W?`,
        (k * area * fall * 1000) / thick,
        "W",
        `$\\dot Q = \\dfrac{kA\\,\\Delta T}{L} = \\dfrac{${k} \\times ${area} \\times ${fall}}{${thick / 1000}} = ${tidy((k * area * fall * 1000) / thick, 0)}$ W.`,
      ),
      number(
        `A wall without insulation has a resistance of 0.3 m² K/W, air films included. You add ${foam} mm of foam with $k$ = 0.04 W/m K. The air on both sides differs by 18 K. How much heat goes through each square metre now, in W?`,
        18 / both,
        "W/m²",
        `The foam adds $${foam / 1000}/0.04 = ${tidy(foam / 40, 2)}$, so the sum is ${tidy(both, 2)} m² K/W. $18/${tidy(both, 2)} = ${tidy(18 / both, 1)}$ W/m². Before it was $18/0.3 = 60$.`,
      ),
      number(
        `A window has one pane of ${glass} mm with $k$ = 0.8 W/m K. Inside are 24 °C with $h$ = 10, outside ${cold} °C with $h$ = 25 W/m² K. How warm is the inner face of the glass, in °C?`,
        24 - pane * 0.1,
        "°C",
        `The resistances are $0.1 + ${tidy(glass / 800, 4)} + 0.04 = ${tidy(paneSum, 4)}$, so $${tidy(24 - cold, 0)}/${tidy(paneSum, 4)} = ${tidy(pane, 1)}$ W/m². The inner air film takes $${tidy(pane, 1)} \\times 0.1 = ${tidy(pane / 10, 1)}$ K, and ${tidy(24 - pane * 0.1, 1)} °C are left.`,
        5,
      ),
      number(
        `Two layers touch each other in a row, in steady state. In the first ($k$ = 0.8 W/m K, 100 mm) the temperature falls by ${keep} K. How much does it fall in the second ($k$ = 0.05 W/m K, 25 mm), in K?`,
        keep * 4,
        "K",
        `The heat is the same in both, so $\\Delta T$ goes with $L/k$: 0.125 for the first and 0.5 for the second, four times as much. $4 \\times ${keep} = ${keep * 4}$ K.`,
      ),
      number(
        `In a wall, ${tidy(wood * 100, 0)}% of the area is wood with $U$ = 1.2 W/m² K. The rest is wool with $U$ = 0.4 W/m² K. The heat goes through both side by side. What is $U$ of the whole wall, in W/m² K?`,
        u,
        "W/m² K",
        `Side by side, the heats add: $${wood} \\times 1.2 + ${tidy(1 - wood, 2)} \\times 0.4 = ${tidy(u, 2)}$ W/m² K.`,
      ),
      choice(
        rand,
        "In a wall of three layers in steady state, the temperature line is steepest in the middle one. What does this tell you?",
        [
          "The middle layer has the smallest $k$",
          "The middle layer has the biggest $k$",
          "The middle layer is the thickest one",
          "Most heat flows in the middle layer",
        ],
        "The same heat crosses all layers, and $\\dot Q/A = k \\times$ slope. So a steep slope means a small $k$. The thickness changes the whole fall, but not the slope.",
      ),
      order(
        rand,
        "You want the temperature between two layers of a wall. Put the steps in order.",
        [
          "Draw all resistances between the two airs",
          "Add them up",
          "Divide the whole temperature difference by the sum",
          "Multiply this heat by the resistances up to that place",
          "Subtract the result from the hot air",
        ],
        "The heat is the same everywhere, so once you have it, every temperature on the way is one multiplication away.",
      ),
    ];
  },
  written: [
    (rand) => {
      const inside = rand.of([20, 22, 24]);
      const outside = rand.of([-5, 0, 2]);
      const gap = rand.of([8, 12, 16]);
      const air = tidy(gap / 26, 3);
      const sum = tidy(0.1 + 0.005 + air + 0.005 + 0.025, 3);
      const q = tidy((inside - outside) / sum, 1);
      return {
        ask: `A window of 1 m by 1.4 m has two panes of glass, 4 mm each ($k$ = 0.8 W/m K), with ${gap} mm of still air between them ($k$ = 0.026 W/m K). The room has ${inside} °C with $h$ = 10 W/m² K, and outside are ${outside} °C with $h$ = 40 W/m² K. Find the steady heat loss of the window and the temperature of the inner glass face.`,
        guide: [
          [
            1,
            "The sketch with five resistances in a row: air film, glass, air, glass, air film",
          ],
          [
            2,
            `For 1 m²: $\\dfrac{1}{10} + \\dfrac{0.004}{0.8} + \\dfrac{${gap / 1000}}{0.026} + \\dfrac{0.004}{0.8} + \\dfrac{1}{40} = ${sum}$ m² K/W`,
          ],
          [
            1,
            `$\\dfrac{\\dot Q}{A} = \\dfrac{${inside - outside}}{${sum}} = ${q}$ W/m²`,
          ],
          [1, `$\\dot Q = ${q} \\times 1.4 = ${tidy(q * 1.4, 0)}$ W`],
          [
            1,
            `Inner face: $${inside} - ${q} \\times 0.1 = ${tidy(inside - q * 0.1, 1)}$ °C`,
          ],
        ],
      };
    },
    () => ({
      ask: "What is the difference between steady and unsteady heat conduction? Derive the heat through a plane wall in steady state, and show that the wall acts like a resistance.",
      guide: [
        [
          1,
          "Steady: no temperature changes with time, so nothing is stored. Example: a wall long after the heater was set",
        ],
        [
          1,
          "Unsteady: temperatures change with time, and the body stores or gives off heat. Example: a hot ball in cold water",
        ],
        [
          1,
          "$\\dot Q = -kA\\,dT/dx$ with the same $\\dot Q$ at each $x$. Integrate from $x = 0$, $T_1$ to $x = L$, $T_2$",
        ],
        [
          1,
          "$\\dot Q = \\dfrac{kA(T_1 - T_2)}{L} = \\dfrac{T_1 - T_2}{R}$ with $R = \\dfrac{L}{kA}$, as in Ohm's law",
        ],
      ],
      figure: {
        label:
          "A plane wall with a straight fall of temperature, and its resistance.",
        draw: plane,
      },
    }),
  ],
  past: {
    test: [],
    final: [
      "53beb417-3242-4a3a-8873-ab7ae91ab8f5",
      "df8b8491-20b4-4275-8511-5b0b0f488ac9",
      "c35dc606-8c89-4269-9040-101ced8f35c3",
      "1c2b29f8-b05b-4736-812b-580af755efd2",
      "53df1a2b-6c1c-469a-b253-e44000fa9837",
    ],
  },
};
export default lesson;
