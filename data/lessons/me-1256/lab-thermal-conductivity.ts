import {
  arrow,
  circle,
  dot,
  graph,
  path,
  placeIn,
  text,
  type Draw,
  type Graph,
} from "@/lib/lessons/draw";
import { choice, number, order } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { tidy } from "./parts-eee-me-lab";

/** Radius of each thermocouple in mm, and its reading in kelvin. */
const readings = [
  [20, 316.4],
  [30, 313.2],
  [40, 311.1],
  [50, 309.3],
  [60, 308.0],
  [70, 306.7],
  [80, 305.7],
] as const;

const [X, Y, mm] = [200, 210, 2];

/** The disc from above: heater, seven thermometers, and water at the rim. */
const disc: Draw = [
  circle(X, Y, 88 * mm, [], { part: "disc" }),
  circle(X, Y, 88 * mm + 14, [], { part: "water", tone: "action" }),
  circle(X, Y, 16, [], { part: "heater" }),
  path(`M${X - 9} ${Y}l4 -8l5 16l5 -16l4 8`, { part: "heater" }),
  readings.map(([r], i) =>
    dot(X + r * mm, Y, { part: `t t${i + 1}`, tone: "action" }),
  ),
  [40, 140, 220, 320].map((degrees) => {
    const [c, s] = [
      Math.cos((degrees * Math.PI) / 180),
      Math.sin((degrees * Math.PI) / 180),
    ];
    return arrow(X + 30 * c, Y + 30 * s, X + 160 * c, Y + 160 * s, {
      part: "flow",
      tone: "action",
    });
  }),
  text(430, 120, "heater, 30 W", { part: "heater", at: "start" }),
  path(`M420 120H${X + 40}L${X + 12} ${Y - 12}`, {
    part: "heater",
    tone: "soft",
  }),
  text(430, 210, "7 thermometers", { part: "t", at: "start" }),
  path(`M420 210H${X + 170}`, { part: "t", tone: "soft" }),
  text(430, 300, "cooling water", { part: "water", at: "start" }),
  path(`M420 300H${X + 176}`, { part: "water", tone: "soft" }),
];

/** One ring in the disc, and the same ring from the side. */
const ring: Draw = [
  circle(170, 210, 150, [], { part: "disc", tone: "soft" }),
  circle(170, 210, 16, [], { part: "disc" }),
  path("M80 210a90 90 0 1 0 180 0a90 90 0 1 0 -180 0", {
    part: "ring",
    dashed: true,
    tone: "action",
  }),
  arrow(170, 210, 232, 146, { part: "ring" }),
  text(180, 160, "r", { part: "ring" }),
  path("M400 170h230v44h-230z", { part: "area" }),
  text(515, 140, "2πr", { part: "area" }),
  path("M646 170v44m-7 0h14M639 170h14", { part: "area" }),
  text(646, 240, "L", { part: "area" }),
  text(515, 192, "area", { part: "area", small: true }),
  arrow(440, 202, 412, 268, { part: "area", tone: "action" }),
  arrow(590, 202, 562, 268, { part: "area", tone: "action" }),
  text(487, 268, "heat", { part: "area", tone: "action" }),
];

const curve = (r: number) => 316.4 - 7.76 * Math.log(r / 20);
const plot: Graph = {
  at: [80, 40, 540, 300],
  x: [0, 90],
  y: [304, 318],
  xName: "r (mm)",
  yName: "T (K)",
  xMarks: [20, 40, 60],
  yMarks: [305, 310, 315],
  curves: [{ f: curve, from: 19, to: 84, part: "curve", tone: "action" }],
};
const spot = placeIn(plot);

const lesson: Lesson = {
  id: "lab-thermal-conductivity",
  course: "ME 1256",
  title: "Thermal conductivity of a metal disc",
  topics: ["Determination of the thermal conductivity of a solid"],
  asked:
    "The 20, 22 and 23 series all did it, and the 24 series as radial heat conduction. In the lab quiz of the 22 series students worked out the conductivity from two temperatures, the power, the thickness and two radii.",
  recap: "board",
  stages: {
    disc: {
      label:
        "A round brass disc from above. A 30 W heater sits in its centre, cooling water runs around its rim, and seven thermometers sit in a row from the centre to the rim, 10 mm apart.",
      draw: disc,
    },
    ring: {
      label:
        "A ring of radius r in the disc. Rolled out flat, the wall that the heat has to cross is 2 pi r long and as high as the disc is thick, L.",
      draw: ring,
    },
    plot: {
      label:
        "Temperature over radius. It falls from 316.4 K at 20 mm to 305.7 K at 80 mm, steep at first and then ever flatter.",
      draw: [
        graph(plot),
        readings.map(([r, t], i) =>
          dot(...spot(r, t), { part: `dots p${i + 1}` }),
        ),
        text(spot(20, 316.4)[0] + 22, spot(20, 316.4)[1] - 8, "316.4", {
          part: "p1",
          at: "start",
        }),
        text(spot(80, 305.7)[0], spot(80, 305.7)[1] - 36, "305.7", {
          part: "p7",
        }),
      ],
    },
    pairs: {
      head: ["Points", "$T_1 - T_2$", "$k$ (W/mK)"],
      rows: [
        ["1 and 2", "3.2 K", "121"],
        ["5 and 6", "1.3 K", "113"],
        ["6 and 7", "1.0 K", "128"],
        ["1 and 7", "10.7 K", "124"],
      ],
    },
    metals: {
      head: ["Material", "$k$ (W/mK), about"],
      rows: [
        ["Copper", "390"],
        ["Aluminium", "200"],
        ["Brass", "120"],
        ["Steel", "50"],
        ["Glass", "1"],
        ["Air", "0.03"],
      ],
    },
    board: {
      points: [
        "$\\dot{W} = -k A \\, \\dfrac{dT}{dr}$ with $A = 2 \\pi r L$",
        "$k = \\dfrac{\\dot{W} \\ln(r_2/r_1)}{2 \\pi L (T_1 - T_2)}$",
        "Radii count from the centre",
        "Read only when nothing changes any more",
        "Metals conduct with free electrons",
      ],
    },
  },
  scenes: [
    {
      id: "rig",
      title: "Heat from the middle",
      lines: [
        {
          say: "How well does brass conduct heat? We take a round disc, and heat it in the centre with a known power.",
          cue: "disc:disc,heater",
        },
        {
          say: "Cold water runs around the rim and takes the heat away. So heat flows outwards, the same in all directions.",
          cue: "disc:water,flow",
        },
        {
          say: "Seven thermometers sit in one row, ten millimetres apart. The first is twenty millimetres from the centre.",
          cue: "disc:t",
        },
        {
          say: "Set thirty watts, and wait until no reading changes any more. Only then all the heat of the heater passes every ring.",
          cue: "disc:heater,t,flow",
        },
      ],
    },
    {
      id: "curve",
      title: "Why it is not a straight line",
      lines: [
        {
          say: "Plot the readings over the radius. The temperature falls quickly near the centre, and slowly near the rim.",
          cue: "plot:dots,curve",
        },
        {
          say: "The same heat crosses each ring. A small ring has little area, so it needs a big push of temperature.",
          cue: "ring:ring,area",
          formula: "A = 2 \\pi r L",
        },
        {
          say: "Further out the ring is longer, and a small drop is enough. That bends the curve.",
          cue: "plot:curve",
          formula: "\\dot{W} = -k \\, 2 \\pi r L \\, \\dfrac{dT}{dr}",
        },
        {
          say: "Add up all the rings between two points, and a logarithm of the two radii comes out.",
          cue: "plot:p1,p7,curve",
          formula: "T_1 - T_2 = \\dfrac{\\dot{W} \\ln(r_2/r_1)}{2 \\pi k L}",
        },
      ],
      stop: {
        question:
          "In a straight bar with the same thickness everywhere, how does the temperature fall along the bar?",
        choices: [
          "In a straight line",
          "Fast at first, then slowly",
          "Slowly at first, then fast",
          "Not at all",
        ],
        answer: 0,
        because:
          "The area is the same everywhere, so each centimetre needs the same drop. Only in a disc or a pipe does the area grow with the radius.",
      },
    },
    {
      id: "result",
      title: "Work it out",
      lines: [
        {
          say: "Turn the formula around for the conductivity. The disc is five millimetres thick.",
          cue: "disc:disc,t1,t7",
          formula: "k = \\dfrac{\\dot{W} \\ln(r_2/r_1)}{2 \\pi L (T_1 - T_2)}",
        },
        {
          say: "Take the first and the last thermometer: twenty and eighty millimetres, and a drop of ten point seven kelvin.",
          cue: "plot:p1,p7",
          formula:
            "k = \\dfrac{30 \\ln 4}{2 \\pi \\times 0.005 \\times 10.7} = 124",
        },
        {
          say: "Tables give about one hundred and twenty three for this brass. That fits well.",
          cue: "metals:3",
          formula: "",
        },
        {
          say: "With two points side by side the result jumps. Their drop is only about one kelvin, and an error of a tenth is already ten percent of it.",
          cue: "pairs:3",
          text: "With two points side by side the result jumps. Their drop is only about 1 K, and an error of 0.1 K is already 10% of it.",
        },
        {
          say: "So use points far apart. Or draw the temperature over the logarithm of the radius: a straight line through all seven.",
          cue: "pairs:4",
          text: "So use points far apart. Or draw $T$ over $\\ln r$: a straight line through all seven.",
          formula: "\\text{slope} = -\\dfrac{\\dot{W}}{2 \\pi k L}",
        },
      ],
      stop: {
        question:
          "Some heat leaves the disc through its top and never reaches the outer rings. The student still uses all 30 W. What happens to the value of $k$?",
        say: "Some heat leaves the disc through its top and never reaches the outer rings. The student still uses all thirty watts. What happens to the value of the conductivity?",
        choices: [
          "It comes out too small",
          "It comes out too big",
          "It stays right",
          "It becomes negative",
        ],
        answer: 1,
        because:
          "Less heat really flows through the rings, so the drop is smaller. The formula divides by this small drop, but still has the whole power on top.",
      },
    },
    {
      id: "why",
      title: "Why metals are good at it",
      lines: [
        {
          say: "In a metal, free electrons carry the heat. They also carry the current, so good conductors of one are good for the other.",
          cue: "metals:4",
        },
        {
          say: "In glass there are no free electrons, only shaking atoms. And still air is one of the best insulators.",
          cue: "metals:6",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Begin with Fourier's law and the area of a ring, and get the formula.",
          cue: "board:2",
        },
        {
          say: "Measure both radii from the centre of the disc, not from the first thermometer.",
          cue: "board:3",
        },
        {
          say: "Then say why you waited, and why metals conduct so well.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const power = rand.of([20, 30, 40, 50]);
    const [from, to] = rand.of([
      [20, 60],
      [20, 80],
      [30, 70],
      [30, 80],
    ] as const);
    const thick = rand.of([4, 5, 6]);
    const real = rand.of([110, 123, 200]);
    const log = Math.log(to / from);
    const drop = tidy((power * log) / (2 * Math.PI * (thick / 1000) * real), 1);
    const k = (power * log) / (2 * Math.PI * (thick / 1000) * drop);
    const metal = rand.of([
      ["copper", 390],
      ["aluminium", 200],
      ["brass", 120],
    ] as const);
    const fall = (power * Math.log(4)) / (2 * Math.PI * 0.005 * metal[1]);
    const [length, side, gap] = rand.of([
      [0.1, 0.0004, 20],
      [0.2, 0.0006, 30],
      [0.15, 0.0005, 25],
    ] as const);
    const bar = rand.of([120, 200, 390]);
    const watts = (bar * side * gap) / length;
    const r = rand.of([20, 40, 60, 80]);
    const area = 2 * Math.PI * (r / 1000) * 0.005;
    return [
      number(
        `A disc is ${thick} mm thick. With ${power} W in its centre, the temperatures at ${from} mm and ${to} mm differ by ${drop} K. What is the thermal conductivity?`,
        k,
        "W/mK",
        `$k = \\dfrac{${power} \\ln(${to}/${from})}{2 \\pi \\times ${thick / 1000} \\times ${drop}} = ${tidy(k, 0)}$.`,
      ),
      number(
        `A disc of ${metal[0]} ($k = ${metal[1]}$ W/mK) is 5 mm thick and gets ${power} W. By how much does the temperature fall from 20 mm to 80 mm?`,
        fall,
        "K",
        `$\\dfrac{${power} \\ln 4}{2 \\pi \\times ${metal[1]} \\times 0.005} = ${tidy(fall, 1)}$ K. The better the metal, the smaller the drop.`,
      ),
      number(
        `How big is the area that the heat crosses at a radius of ${r} mm in a disc 5 mm thick?`,
        area * 10000,
        "cm²",
        `$2 \\pi r L = 2 \\pi \\times ${r / 10} \\times 0.5 = ${tidy(area * 10000, 1)}$ cm².`,
      ),
      number(
        `A bar is ${tidy(length * 100)} cm long and has ${tidy(side * 10000)} cm² of area and $k = ${bar}$ W/mK. Its ends differ by ${gap} K. How much heat flows?`,
        watts,
        "W",
        `$\\dfrac{k A \\Delta T}{L} = \\dfrac{${bar} \\times ${side} \\times ${gap}}{${length}} = ${tidy(watts, 1)}$ W.`,
      ),
      choice(
        rand,
        "A student measures the radii from the first thermometer instead of from the centre. What goes wrong?",
        [
          "The first radius is zero, and the logarithm has no value",
          "Nothing, because only the difference counts",
          "Only the unit changes",
          "The power becomes too small",
        ],
        "The formula has the ratio of the two radii, not their difference. So they have to start at the centre.",
      ),
      order(
        rand,
        "Put the experiment in order.",
        [
          "Turn on the cooling water",
          "Switch on the heater and set its power",
          "Wait until no temperature changes any more",
          "Read the seven temperatures",
          "Work out the conductivity",
        ],
        "The water comes first, so the disc can't get too hot. The formula holds only for steady heat.",
      ),
      choice(
        rand,
        "The heater gets twice the power. What happens after a while?",
        [
          "Each drop doubles, and the conductivity stays about the same",
          "Each drop stays, and the conductivity doubles",
          "Each drop halves, and the conductivity stays",
          "Each drop doubles, and the conductivity halves",
        ],
        "The conductivity belongs to the metal. Twice the heat needs twice the drop.",
      ),
    ];
  },
  viva: [
    {
      ask: "What is thermal conductivity?",
      say: "The heat that flows each second through one square metre of a material, when the temperature changes by one kelvin on each metre.",
    },
    {
      ask: "What is its unit?",
      say: "Watt per metre and kelvin.",
    },
    {
      ask: "What does Fourier's law say?",
      say: "The heat flow is proportional to the area and to how steeply the temperature falls. The minus sign shows that heat runs to the colder side.",
    },
    {
      ask: "Why do you wait before you read?",
      say: "At first a part of the heat only warms up the disc. When nothing changes any more, all of it passes each ring.",
    },
    {
      ask: "Why does the temperature curve bend?",
      say: "The area grows with the radius, so the same heat needs less and less drop. The curve is a logarithm.",
    },
    {
      ask: "How would you get a straight line?",
      say: "Plot the temperature over the logarithm of the radius. The slope gives the conductivity.",
    },
    {
      ask: "Why do metals conduct heat well?",
      say: "They have free electrons, which move easily and carry energy with them.",
    },
    {
      ask: "Why is a bad insulation around the disc a problem?",
      say: "Heat leaves on the way. Then less heat than we think flows through the outer rings, and the conductivity comes out too big.",
    },
    {
      ask: "Kelvin or degrees Celsius, does it matter here?",
      say: "No. Only a difference of temperatures is used, and that is the same in both.",
    },
    {
      ask: "Does the size of the disc change the conductivity?",
      say: "No. It is a property of the material. It changes only a little with the temperature.",
    },
    {
      ask: "Name one good conductor and one good insulator, and where they are used.",
      say: "Copper for the bottom of a pan or a heat sink. Glass wool or foam around a fridge, because it holds still air.",
    },
  ],
};
export default lesson;
