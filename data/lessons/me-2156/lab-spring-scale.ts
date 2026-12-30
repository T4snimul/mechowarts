import {
  box,
  circle,
  dot,
  graph,
  line,
  path,
  placeIn,
  text,
} from "@/lib/lessons/draw";
import { choice, number, order } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { span, surface, tidy } from "../me-2155/parts-statics";
import { vernier } from "../me-2256/parts";
import { coilSpring } from "./parts-lab-me";

/** Load in newtons over stretch in millimetres. */
const plot = {
  at: [90, 50, 500, 290] as [number, number, number, number],
  x: [0, 110] as [number, number],
  y: [0, 12] as [number, number],
  xName: "x in mm",
  yName: "F in N",
};
const put = placeIn(plot);
const pull = (x: number) => 0.4 + 0.12 * x;

const lesson: Lesson = {
  id: "lab-spring-scale",
  course: "ME 2156",
  title: "The scale of a spring",
  topics: ["Scale of a helical spring"],
  asked:
    "The fifth experiment of the manual. You load three springs, measure each stretch, and give one average scale for each. The report also has the graph of load over stretch.",
  recap: "board",
  stages: {
    rig: {
      label:
        "The same spring twice. Left without a load, right with a load F at its end. The right one is longer by x.",
      draw: [
        surface(570, 44, 70, 44, { part: "stand" }),
        coilSpring(170, 44, 130, 9, { part: "free" }),
        line(170, 174, 330, 174, { part: "free level", dashed: true }),
        text(110, 108, "free", { part: "free", at: "end" }),
        coilSpring(470, 44, 210, 9, { part: "long" }),
        box(436, 254, 68, 54, "F", { part: "load", tone: "action" }),
        line(330, 254, 452, 254, { part: "long level", dashed: true }),
        span(330, 174, 330, 254, "x", {
          part: "x",
          tone: "action",
          other: true,
        }),
        text(536, 150, "loaded", { part: "long", at: "start" }),
      ],
    },
    vernier: {
      label:
        "A slide caliper that is read. The zero of the vernier stands between 23 and 24 millimetres of the main scale. Its line 4 meets a line of the main scale.",
      draw: vernier(23.4),
    },
    table: {
      head: ["Load F", "Length", "Stretch x", "F/x"],
      rows: [
        ["0 N", "120 mm", "0", ""],
        ["4 N", "150 mm", "30 mm", "133 N/m"],
        ["7 N", "175 mm", "55 mm", "127 N/m"],
        ["10 N", "200 mm", "80 mm", "125 N/m"],
      ],
    },
    plot: {
      label:
        "Load over stretch. Three points lie on a straight line. It starts a little above zero. Its steepness is the scale k.",
      draw: [
        graph({
          ...plot,
          xMarks: [30, 55, 80],
          yMarks: [4, 7, 10],
          curves: [{ f: pull, to: 104, part: "line", tone: "action" }],
        }),
        [30, 55, 80].map((x) => dot(...put(x, pull(x)), { part: "points" })),
        path(
          `M${put(30, 4).join(" ")}L${put(80, 4).join(" ")}L${put(80, 10).join(" ")}`,
          { part: "slope", dashed: true },
        ),
        text(...put(62, 2.9), "50 mm", { part: "slope" }),
        text(...put(90, 6.6), "6 N", { part: "slope" }),
        circle(...put(0, 0.4), 9, [], { part: "start" }),
      ],
    },
    coils: {
      label:
        "A spring from the side. The wire has the thickness d, the coils have the mean diameter D, and there are n turns.",
      draw: [
        [0, 1, 2, 3, 4].map((i) => [
          path(
            `M200 ${110 + i * 48}L420 ${90 + i * 48}M200 ${134 + i * 48}L420 ${114 + i * 48}`,
            { part: "turns" },
          ),
          circle(200, 122 + i * 48, 12, [], { part: "wire" }),
          circle(420, 102 + i * 48, 12, [], { part: "wire" }),
        ]),
        span(200, 48, 420, 48, "D", { part: "wide", other: true }),
        line(200, 60, 200, 100, { part: "wide", dashed: true }),
        line(420, 60, 420, 84, { part: "wide", dashed: true }),
        span(156, 110, 156, 134, "d", {
          part: "thick",
          other: true,
          tone: "action",
        }),
        span(480, 92, 480, 306, "n turns", { part: "count" }),
      ],
    },
    steps: {
      steps: [
        "Measure the coils with the caliper",
        "Hang the spring up with its pointer",
        "Read the scale without a load",
        "Add a load, wait, and read again",
        "Do it for each load and each spring",
        "Draw $F$ over $x$, and take the slope",
      ],
    },
    board: {
      points: [
        "$F = kx$, so $k = \\dfrac{F}{x}$ in N/m",
        "From the graph: $k = \\dfrac{\\Delta F}{\\Delta x}$",
        "Caliper: 23 mm and line 4 are 23.4 mm",
        "$k = \\dfrac{Gd^4}{8D^3n}$",
        "Springs side by side: add the $k$",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "What the scale is",
      lines: [
        {
          say: "Hang a load on a spring, and it gets longer. The stretch x is the new length minus the free length.",
          cue: "rig:free,long,load,x,level",
        },
        {
          say: "Hooke's law says: twice the load gives twice the stretch, as long as the spring comes back by itself.",
          cue: "rig:load,x",
          formula: "F = kx",
        },
        {
          say: "The factor k is the scale of the spring. It tells how many newtons you need for one metre of stretch.",
          cue: "rig:load,x,long",
          formula: "k = \\dfrac{F}{x} \\;\\text{in N/m}",
        },
      ],
      stop: {
        question:
          "A spring is 100 mm long. With 8 N on it, it is 140 mm long. How big is its scale?",
        say: "You know the free length, the load, and the length under load. How big is the scale?",
        choices: ["57 N/m", "80 N/m", "200 N/m", "0.005 N/m"],
        answer: 2,
        because:
          "The stretch is only 40 mm, so $k = 8/0.04 = 200$ N/m. The whole length doesn't belong into the formula.",
      },
    },
    {
      id: "caliper",
      title: "Measure the coils",
      lines: [
        {
          say: "First we measure the coils with the slide caliper. Read the main scale just before the zero of the vernier. Here it is twenty three.",
          text: "First we measure the coils with the slide caliper. Read the main scale just before the zero of the vernier. Here it is 23 mm.",
          cue: "vernier:main,vernier",
        },
        {
          say: "Then look for the vernier line that meets a line above it. Here it is line four, and each line counts a tenth of a millimetre.",
          text: "Then look for the vernier line that meets a line above it. Here it is line 4, and each line counts 0.1 mm.",
          cue: "vernier:meet,vernier",
          formula: "23 + 4 \\times 0.1 = 23.4 \\text{ mm}",
        },
        {
          say: "Measure outside and inside. Half of the difference is the wire, and the mean of both is the diameter D.",
          cue: "coils:wide,thick,wire",
          formula:
            "d = \\dfrac{D_o - D_i}{2} \\qquad D = \\dfrac{D_o + D_i}{2}",
        },
      ],
      stop: {
        question:
          "The zero of the vernier stands just after 31 mm, and line 7 meets a line of the main scale. What do you read?",
        say: "The zero of the vernier stands just after a line, and another line meets. What do you read?",
        choices: ["31.7 mm", "38 mm", "31.07 mm", "30.3 mm"],
        answer: 0,
        because: "$31 + 7 \\times 0.1 = 31.7$ mm.",
      },
    },
    {
      id: "graph",
      title: "From the table to the slope",
      lines: [
        {
          say: "Here are the readings of one spring. Look at the last column. It should be the same number each time, but it falls a little.",
          cue: "table:4",
          formula: "",
        },
        {
          say: "The graph shows why. The points do lie on a straight line, but the line doesn't start at zero.",
          cue: "plot:points,line,start",
        },
        {
          say: "Many springs are wound tight, with the coils pressed on each other. The first bit of load only opens them.",
          cue: "plot:start",
        },
        {
          say: "So take the slope between two points that are far apart. This small force then drops out.",
          cue: "plot:slope,line",
          formula:
            "k = \\dfrac{6 \\text{ N}}{0.05 \\text{ m}} = 120 \\text{ N/m}",
        },
      ],
    },
    {
      id: "stiff",
      title: "What makes a spring stiff",
      lines: [
        {
          say: "The scale belongs to the spring, not to the load. It depends on the wire, the coils, and how many there are.",
          cue: "coils:wire,wide,count,thick",
          formula: "k = \\dfrac{Gd^4}{8D^3n}",
        },
        {
          say: "The wire counts most. Twice as thick makes the spring sixteen times stiffer.",
          cue: "coils:thick,wire",
        },
        {
          say: "More turns make it softer, because each turn gives a bit of the stretch.",
          cue: "coils:count,turns",
        },
      ],
      stop: {
        question: "You cut a spring in half. What is the scale of one half?",
        choices: [
          "Half as big",
          "The same",
          "Twice as big",
          "Four times as big",
        ],
        answer: 2,
        because:
          "Half the turns stretch only half as much under the same load. So $k$ doubles.",
      },
    },
    {
      id: "work",
      title: "At the stand",
      lines: [
        {
          say: "Always read the pointer at the height of your eye. And count the hanger as a part of the load.",
          cue: "steps:4",
        },
        {
          say: "Don't load the spring too much. If it stays longer after you take the load off, it is spoiled.",
          cue: "steps:5",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Give Hooke's law, and the unit of the scale. Many write it the wrong way round: it is load over stretch.",
          cue: "board:1",
        },
        {
          say: "Show the slope in your graph, and be ready to read a caliper.",
          cue: "board:3",
        },
        {
          say: "And know what makes a spring stiffer: a thicker wire, smaller coils, fewer turns.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [free, long, load] = rand.of([
      [95, 135, 6],
      [110, 172, 9.3],
      [140, 185, 9],
    ] as const);
    const [x1, x2, k] = rand.of([
      [20, 65, 160],
      [35, 85, 140],
      [24, 64, 250],
    ] as const);
    const f1 = tidy((k * x1) / 1000 + 0.5, 1);
    const f2 = tidy((k * x2) / 1000 + 0.5, 1);
    const [outer, inner] = rand.of([
      [22.6, 18.2],
      [25.4, 22.4],
      [18.8, 15.2],
    ] as const);
    const whole = rand.of([14, 18, 26, 37]);
    const tenth = rand.of([3, 6, 8]);
    const [stiff, stretch] = rand.of([
      [150, 40],
      [240, 25],
      [320, 15],
    ] as const);
    return [
      number(
        `A spring is ${free} mm long, and ${long} mm with ${load} N on it. How big is its scale, in N/m?`,
        (load * 1000) / (long - free),
        "N/m",
        `The stretch is ${long - free} mm. $k = ${load}/${(long - free) / 1000} = ${tidy((load * 1000) / (long - free), 1)}$ N/m.`,
      ),
      number(
        `Two points of a graph: ${f1} N at ${x1} mm, and ${f2} N at ${x2} mm. How big is the scale from the slope, in N/m?`,
        ((f2 - f1) * 1000) / (x2 - x1),
        "N/m",
        `$\\dfrac{${f2} - ${f1}}{${(x2 - x1) / 1000}} = ${tidy(((f2 - f1) * 1000) / (x2 - x1), 1)}$ N/m.`,
        1.5,
      ),
      number(
        `The zero of the vernier stands between ${whole} and ${whole + 1} mm. Its line ${tenth} meets a line of the main scale, and one line counts 0.1 mm. What do you read?`,
        whole + tenth / 10,
        "mm",
        `$${whole} + ${tenth} \\times 0.1 = ${tidy(whole + tenth / 10, 1)}$ mm.`,
        0.1,
      ),
      number(
        `The coils of a spring are ${outer} mm wide outside and ${inner} mm inside. How thick is the wire?`,
        (outer - inner) / 2,
        "mm",
        `$(${outer} - ${inner})/2 = ${tidy((outer - inner) / 2, 1)}$ mm. The wire lies on both sides, so you halve the difference.`,
      ),
      number(
        `A spring has a scale of ${stiff} N/m. Which load stretches it by ${stretch} mm?`,
        (stiff * stretch) / 1000,
        "N",
        `$F = kx = ${stiff} \\times ${stretch / 1000} = ${tidy((stiff * stretch) / 1000, 2)}$ N.`,
      ),
      choice(
        rand,
        "Two springs have the same wire and the same coils, but one has twice as many turns. What is true?",
        [
          "The one with more turns has half the scale",
          "The one with more turns has twice the scale",
          "Both have the same scale",
          "The one with more turns is sixteen times stiffer",
        ],
        "Each turn stretches a bit. Twice as many turns give twice the stretch for the same load, so $k$ is halved.",
      ),
      order(
        rand,
        "Put the work for one spring in order.",
        [
          "Measure the coils outside and inside",
          "Hang the spring on the stand, with its pointer",
          "Read the scale without a load",
          "Add a load, and read the scale again",
          "Subtract the free length to get the stretch",
          "Draw load over stretch, and take the slope",
        ],
        "Every stretch is measured from the free length, so you need that reading before the first load.",
      ),
    ];
  },
  viva: [
    {
      ask: "What does Hooke's law say?",
      say: "The stretch of a spring grows in step with the load, as long as the spring stays elastic.",
    },
    {
      ask: "What is the scale of a spring?",
      say: "The load for one unit of stretch, so load over stretch. Its unit is newton per metre.",
    },
    {
      ask: "What does the slope of the graph tell you?",
      say: "With the load on the upright axis and the stretch on the flat one, the slope is the scale of the spring.",
    },
    {
      ask: "Why do you take the slope, and not load over stretch from one reading?",
      say: "The line may not go through zero, because the coils are pressed together at first. The slope between two points doesn't care about that.",
    },
    {
      ask: "What is the least count of a slide caliper?",
      say: "The smallest step it can show. It is one part of the main scale minus one part of the vernier. For the simple caliper, that is one minus nine tenths, so a tenth of a millimetre.",
    },
    {
      ask: "Does the scale change with the load?",
      say: "No, not in the elastic range. It belongs to the spring: its material, wire, coils and turns.",
    },
    {
      ask: "What happens to the scale when a spring has more turns?",
      say: "It gets smaller. Every turn gives a part of the stretch, so more turns make a softer spring.",
    },
    {
      ask: "What happens when you load it too much?",
      say: "It passes its elastic limit. It stays longer after the load is gone, and the graph is no longer a straight line.",
    },
    {
      ask: "Two equal springs hang below each other. What is their scale together?",
      say: "Half of one. Both carry the full load, so the stretches add up. Side by side, it would be twice the scale of one.",
    },
    {
      ask: "Why does the formula sometimes have a minus sign?",
      say: "Then the force is the one of the spring. It pulls back, against the stretch. The load itself points along the stretch.",
    },
    {
      ask: "Where do you find such springs?",
      say: "In spring balances, brakes and clutches, valves of engines, and in the suspension of cars.",
    },
  ],
};
export default lesson;
