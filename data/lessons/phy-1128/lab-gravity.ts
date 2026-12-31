import {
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
import { rise, span, tidy } from "../phy-1127/parts-phy1127-c";
import { bow, label, pendulum, swing } from "./parts-phy1127-c";

/** The bar hangs at a hole 30 cm from its middle, with 380 units for 1 m. */
const hung = (angle: number): Draw => pendulum(210, 78, 380, 0.3, angle);

const plot: Graph = {
  at: [80, 30, 540, 310],
  x: [-60, 60],
  y: [1.4, 2.2],
  xName: "l (cm)",
  yMarks: [
    [1.7, "1.7"],
    [2, "2.0"],
  ],
  xMarks: [
    [-40, "40"],
    [-20, "20"],
    [20, "20"],
    [40, "40"],
  ],
};
const at = placeIn(plot);
const time = (cm: number) => swing(Math.abs(cm) / 100);
/** Where a level line at 1.60 s meets the curve. */
const [FAR, NEAR] = [45, 18.52];
const readings = [45, 40, 35, 30, 25, 20, 15, 10];
const lowest = 28.87;

const lesson: Lesson = {
  id: "lab-gravity",
  course: "Phy 1128",
  title: "g with a compound pendulum",
  topics: [
    'To determine the value of the "g" acceleration due to gravity by means of a compound pendulum',
  ],
  asked:
    "It is the third experiment of the present list, and it stands in the older lists too. An old lab quiz asked what a compound pendulum is, and what its effective length is.",
  recap: "board",
  stages: {
    bar: {
      label:
        "The compound pendulum: a metal bar with a row of holes. It hangs on a knife edge through one of the upper holes and swings a little to the side. The centre of gravity G is in the middle of the bar.",
      draw: [
        line(210, 78, 210, 390, { part: "angle", tone: "soft", dashed: true }),
        hung(9),
        label(290, 87, "knife edge", "edge"),
        label(290, 190, "centre of gravity G", "g"),
        line(238, 190, 282, 190, { part: "g", tone: "soft" }),
        label(330, 300, "bar with holes", "bar holes"),
        line(262, 300, 322, 300, { part: "bar holes", tone: "soft" }),
        bow(210, 78, 296, 270, 279, { part: "angle", tone: "action" }),
        text(228, 402, "small", { part: "angle", tone: "action", at: "start" }),
      ],
    },
    lengths: {
      label:
        "The bar at rest, hanging from S. The centre of gravity G is a distance l below S. The centre of oscillation O lies below G. From S to O is the length L of a simple pendulum, which is drawn beside it and swings just as fast.",
      draw: [
        pendulum(180, 84, 380, 0.3, 0),
        text(140, 68, "S", { part: "s" }),
        rise(250, 84, 198, "l", { part: "l" }),
        path("M150 303h60", { part: "o", tone: "action" }),
        text(130, 303, "O", { part: "o", tone: "action" }),
        rise(330, 84, 303, "L", { part: "o" }),
        path("M430 84h120", { part: "simple" }),
        line(490, 84, 490, 289, { part: "simple" }),
        path("M476 303a14 14 0 1 0 28 0a14 14 0 1 0 -28 0z", {
          part: "simple",
          fill: true,
          tone: "action",
        }),
        text(490, 346, "simple pendulum", { part: "simple" }),
      ],
    },
    curve: {
      label:
        "The time of one swing against the distance of the knife edge from the centre of gravity, to both sides. There are two equal branches, each with a lowest point at 28.9 centimetres. A level line at 1.6 seconds meets them in four points A, B, C and D.",
      draw: [
        graph({
          ...plot,
          yName: "T (s)",
          curves: [
            { f: time, from: -49, to: -10, part: "curve", tone: "action" },
            { f: time, from: 10, to: 49, part: "curve", tone: "action" },
          ],
        }),
        readings.map((l) =>
          [l, -l]
            .filter((x) => time(x) < 2.2)
            .map((x) => dot(...at(x, time(x)), { part: "curve" })),
        ),
        line(...at(-49, 1.6), ...at(49, 1.6), {
          part: "level",
          dashed: true,
        }),
        (
          [
            ["A", -FAR, 12],
            ["B", -NEAR, -14],
            ["C", NEAR, 14],
            ["D", FAR, -12],
          ] as const
        ).map(([name, l, side]) => [
          dot(...at(l, 1.6), { part: "level", tone: "action" }),
          text(at(l, 1.6)[0] + side, at(l, 1.6)[1] - 22, name, {
            part: "level",
          }),
        ]),
        text(at(51, 0)[0], at(0, 1.6)[1], "1.6 s", {
          part: "level",
          at: "start",
        }),
        dot(...at(lowest, time(lowest)), { part: "low", tone: "action" }),
        dot(...at(-lowest, time(lowest)), { part: "low", tone: "action" }),
        text(at(lowest, 1.4)[0], at(0, 1.46)[1], "l = k", {
          part: "low",
          tone: "action",
        }),
        span(at(-FAR, 0)[0], at(NEAR, 0)[0], 328, "L", {
          part: "length",
          only: true,
          above: true,
        }),
      ],
    },
    steps: {
      steps: [
        "Balance the bar on an edge and mark $G$",
        "Hang it on the first hole at end A",
        "Let it swing less than 4°, and flat",
        "Time 20 swings, three times",
        "Next hole, up to the last one near $G$",
        "Turn the bar around, and do end B",
      ],
    },
    table: {
      head: ["$l$ (cm)", "20 swings (s)", "$T$ (s)"],
      rows: [45, 40, 30, 20, 15, 10].map((l) => [
        String(l),
        (Math.round(time(l) * 200) / 10).toFixed(1),
        (Math.round(time(l) * 200) / 200).toFixed(3),
      ]),
    },
    board: {
      points: [
        "$T = 2\\pi\\sqrt{\\dfrac{k^2 + l^2}{lg}}$",
        "$L = l_1 + l_2 = l + \\dfrac{k^2}{l}$, and $k^2 = l_1l_2$",
        "$g = \\dfrac{4\\pi^2L}{T^2}$",
        "Shortest time at $l = k$, endless at $G$",
        "Small angle, flat swing, many swings",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "A bar instead of a ball",
      lines: [
        {
          say: "A simple pendulum is a heavy point on a thread without weight. Nobody can build that. A metal bar is easy to build, and we can calculate it exactly.",
          cue: "bar:bar,holes",
        },
        {
          say: "Hang the bar on a knife edge. Any body that swings around such an axis is a compound pendulum.",
          cue: "bar:edge,bar",
        },
        {
          say: "Its weight pulls at the centre of gravity G, and turns the bar back. The further G is from the edge, the more it pulls.",
          cue: "bar:g,edge",
        },
        {
          say: "But then the bar is also harder to turn. The letter k, the radius of gyration, says how far its mass is spread around G.",
          cue: "bar:bar,g",
        },
        {
          say: "Both together give the time of one swing. Here l is the distance from the edge to G.",
          text: "Both together give the time of one swing. Here $l$ is the distance from the edge to $G$.",
          cue: "lengths:l,s,g",
          formula: "T = 2\\pi\\sqrt{\\dfrac{k^2 + l^2}{lg}}",
        },
      ],
      stop: {
        question:
          "You hang the bar exactly at its centre of gravity. What happens?",
        choices: [
          "It swings very fast",
          "It doesn't swing at all",
          "It swings with its shortest time",
          "It falls off the edge",
        ],
        answer: 1,
        because:
          "With $l = 0$ the weight has no lever, so nothing turns the bar back. The formula says it too: $T$ becomes endless.",
      },
    },
    {
      id: "length",
      title: "The simple pendulum inside",
      lines: [
        {
          say: "Compare it with a simple pendulum. The bar swings just as fast as a thread of this length.",
          cue: "lengths:simple,o",
          formula: "L = l + \\dfrac{k^2}{l}",
        },
        {
          say: "Measure this length along the bar, and you get to the point O, the centre of oscillation.",
          cue: "lengths:o,s",
        },
        {
          say: "And now the surprise. Hang the bar at O, and it needs exactly the same time as before.",
          cue: "lengths:o,s",
        },
      ],
    },
    {
      id: "curve",
      title: "The curve with two branches",
      lines: [
        {
          say: "In the lab we hang the bar on one hole after another, and draw the time against the distance. Both ends of the bar give the same curve.",
          cue: "curve:curve",
          formula: "",
        },
        {
          say: "Draw a level line, for one time T. It meets the curve in four points.",
          cue: "curve:level,curve",
        },
        {
          say: "On each side there are two distances with the same time. Their sum is the length we need.",
          cue: "curve:level",
          formula: "L = l_1 + l_2",
        },
        {
          say: "On the paper that is the way from A to C, or from B to D. Take the mean of both.",
          cue: "curve:level,length",
          formula: "L = \\dfrac{AC + BD}{2}",
        },
        {
          say: "Then use the formula of the simple pendulum, turned around.",
          cue: "curve:level",
          formula: "g = \\dfrac{4\\pi^2L}{T^2}",
        },
        {
          say: "The lowest points are special. There both distances are the same, and equal to k.",
          cue: "curve:low",
          formula: "k = \\sqrt{l_1l_2}",
        },
      ],
      stop: {
        question: "Which length goes into $g = 4\\pi^2L/T^2$?",
        say: "Which length goes into the formula for g?",
        choices: [
          "The full length of the bar",
          "From A to B on the level line",
          "From A to D on the level line",
          "From A to C on the level line",
        ],
        answer: 3,
        because:
          "$A$ lies $l_1$ to the left of $G$, and $C$ lies $l_2$ to the right. So the way from A to C is $l_1 + l_2$. From A to D it is $2l_1$.",
      },
    },
    {
      id: "work",
      title: "In the lab",
      lines: [
        {
          say: "Swing by less than four degrees, because the formula is only true for small angles. The bar must stay in one plane.",
          cue: "steps:3",
          formula: "",
        },
        {
          say: "Never time only one swing. Your thumb is late by a fifth of a second. Over twenty swings that hardly counts.",
          cue: "steps:4",
        },
        {
          say: "These are readings from our bar of one metre. The time first falls, and then it grows fast.",
          cue: "table",
        },
        {
          say: "At one point six seconds our line gives sixty three point six centimetres. And this is g.",
          text: "At $T = 1.60$ s our line gives $L = 63.6$ cm. And this is $g$.",
          cue: "curve:level,length",
          formula:
            "g = \\dfrac{4\\pi^2 \\times 0.636}{1.60^2} = 9.81\\text{ m/s}^2",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Write the time of the compound pendulum, and say what k and l are.",
          cue: "board:1",
        },
        {
          say: "Show on your graph where the length comes from.",
          cue: "board:3",
        },
        {
          say: "Know the two special places: the shortest time, and no swing at all.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const k = rand.of([0.29, 0.3]);
    const l = rand.of([0.2, 0.35, 0.4]);
    const t = 2 * Math.PI * Math.sqrt((k * k + l * l) / (l * 9.8));
    const [ac, bd] = rand.of([
      [63.2, 63.8],
      [64, 64.6],
      [62.1, 62.5],
    ]);
    const period = rand.of([1.59, 1.6, 1.61]);
    const mean = (ac + bd) / 2;
    const g = (4 * Math.PI ** 2 * mean) / 100 / period ** 2;
    const [far, near] = rand.of([
      [45, 20],
      [40, 22.5],
      [48, 18.75],
    ]);
    const swings = rand.of([30.8, 31.6, 32.4]);
    return [
      number(
        `A bar has $k = ${k}$ m. It hangs ${l} m from its centre of gravity. How long is one swing? Take $g = 9.8$ m/s².`,
        t,
        "s",
        `$2\\pi\\sqrt{\\dfrac{${k}^2 + ${l}^2}{${l} \\times 9.8}} = ${tidy(t, 3)}$ s.`,
      ),
      number(
        `The bar needs ${swings} s for 20 swings. What is $T$?`,
        swings / 20,
        "s",
        `$${swings}/20 = ${tidy(swings / 20, 3)}$ s.`,
        1,
      ),
      number(
        `At $T = ${period}$ s your level line gives $AC = ${ac}$ cm and $BD = ${bd}$ cm. What is $g$?`,
        g,
        "m/s²",
        `$L = ${tidy(mean)}$ cm. $g = \\dfrac{4\\pi^2 \\times ${tidy(mean / 100, 4)}}{${period}^2} = ${tidy(g)}$ m/s².`,
        1,
      ),
      number(
        `The same time belongs to ${far} cm and ${near} cm from $G$. How big is the radius of gyration $k$?`,
        Math.sqrt(far * near),
        "cm",
        `$k = \\sqrt{l_1l_2} = \\sqrt{${far} \\times ${near}} = ${tidy(Math.sqrt(far * near), 1)}$ cm.`,
      ),
      choice(
        rand,
        "You measure the time of 20 swings, but by mistake you count only 19. What happens to $g$?",
        [
          "It comes out too big",
          "It comes out too small",
          "Nothing, because the mistake cancels",
          "It depends on the mass of the bar",
        ],
        "You stop after 19 swings, so the time is too short. You still divide by 20. A $T$ that is too small makes $g = 4\\pi^2L/T^2$ too big.",
      ),
      sort(
        rand,
        "The knife edge moves from the end of the bar towards the middle. What happens to $T$?",
        {
          "It gets shorter": ["From 45 cm to 40 cm", "From 40 cm to 32 cm"],
          "It gets longer": ["From 25 cm to 15 cm", "From 15 cm to 8 cm"],
        },
        "Our bar has $k = 28.9$ cm. Until there the time falls. Closer to $G$ it grows again.",
      ),
      order(
        rand,
        "From the bar to $g$: put it in order.",
        [
          "Find the centre of gravity of the bar",
          "Time 20 swings for each hole",
          "Draw $T$ against the distance from $G$",
          "Draw a level line and measure $AC$ and $BD$",
          "Calculate $g$ from the mean length",
        ],
        "Without $G$ you don't know the distances, and without the curve there is no length $L$.",
      ),
    ];
  },
  viva: [
    {
      ask: "What is a compound pendulum?",
      say: "Any stiff body that swings about a level axis which does not go through its centre of gravity.",
    },
    {
      ask: "What is a simple pendulum, and why don't we use one?",
      say: "A heavy point on a thread without weight that can't stretch. No real pendulum is exactly like that, but a bar can be calculated exactly.",
    },
    {
      ask: "What is the radius of gyration?",
      say: "The distance from the axis where all the mass could sit in one place and be just as hard to turn: $I = Mk^2$.",
    },
    {
      ask: "What is the equivalent length L?",
      say: "The length of a simple pendulum that swings with the same time: $L = l + k^2/l$.",
    },
    {
      ask: "What are the centre of suspension and the centre of oscillation?",
      say: "The first is the point of the axis. The second is $L$ away from it, on the other side of $G$. The bar needs the same time at both.",
    },
    {
      ask: "Where is the time shortest?",
      say: "Where the distance from $G$ is equal to the radius of gyration $k$.",
    },
    {
      ask: "What happens when the axis goes through G?",
      say: "The weight has no lever there, so nothing pulls the bar back. It does not swing, and the time is endless.",
    },
    {
      ask: "Why must the angle be small?",
      say: "The formula takes $\\sin\\theta \\approx \\theta$. At 4 degrees the error is still far below one percent.",
    },
    {
      ask: "Why do you time many swings?",
      say: "The error of the hand and the watch is the same for one swing or for twenty. Divided by twenty, it gets small.",
    },
    {
      ask: "Does the mass of the bar matter?",
      say: "No, it cancels. Only the place of the axis and the way the mass is spread count.",
    },
    {
      ask: "Why does g change from place to place?",
      say: "The earth is a little flat and it turns, so $g$ is greater at the poles than at the equator. It also gets smaller with height.",
    },
  ],
};
export default lesson;
