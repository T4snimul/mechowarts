import {
  arrow,
  box,
  circle,
  dot,
  line,
  path,
  text,
  type Draw,
  type Look,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  adder,
  closedLoop,
  fraction,
  tidy,
  tile,
  wire,
} from "./parts-mte1101-c";

/** One feedback loop: `g` forward and `h` back, or a plain wire back. */
const feedback = (g: Draw, h: Draw): Draw => [
  text(24, 130, "Y", { part: "in" }),
  arrow(10, 170, 116, 170, { part: "in" }),
  text(98, 142, "+", { part: "sum" }),
  adder(142, 170, { part: "sum" }),
  text(176, 214, "−", { part: "sum" }),
  arrow(166, 170, 256, 170, { part: "error" }),
  text(212, 136, "E", { part: "error" }),
  g,
  arrow(424, 170, 660, 170, { part: "out" }),
  text(630, 130, "X", { part: "out" }),
  dot(560, 170, { part: "take" }),
  h,
];

const small = (x: number, y: number, w: number, name: string, look?: Look) =>
  box(x, y - 36, w, 72, name, look);

/** The example of the reduction, in three steps. */
const start: Draw = [
  text(18, 86, "Y", { part: "in" }),
  arrow(4, 130, 46, 130, { part: "in" }),
  adder(70, 130, { part: "outer" }),
  arrow(94, 130, 122, 130, { part: "outer" }),
  small(126, 130, 60, "6", { part: "six" }),
  arrow(189, 130, 222, 130, { part: "six" }),
  adder(246, 130, { part: "inner", tone: "action" }),
  arrow(270, 130, 302, 130, { part: "inner", tone: "action" }),
  fraction(306, 130, 90, "1", "s + 2", { part: "inner", tone: "action" }),
  arrow(399, 130, 466, 130, { part: "inner", tone: "action" }),
  fraction(470, 130, 66, "1", "s", { part: "last" }),
  arrow(539, 130, 672, 130, { part: "out" }),
  text(646, 86, "X", { part: "out" }),
  dot(432, 130, { part: "inner", tone: "action" }),
  wire(
    [
      [432, 130],
      [432, 236],
      [384, 236],
    ],
    { part: "inner", tone: "action" },
  ),
  small(320, 236, 60, "3", { part: "inner", tone: "action" }),
  wire(
    [
      [317, 236],
      [246, 236],
      [246, 156],
    ],
    { part: "inner", tone: "action" },
  ),
  text(222, 180, "−", { part: "inner", tone: "action" }),
  dot(590, 130, { part: "outer" }),
  wire(
    [
      [590, 130],
      [590, 340],
      [70, 340],
      [70, 156],
    ],
    { part: "outer" },
  ),
  text(46, 180, "−", { part: "outer" }),
];
const middle: Draw = [
  text(24, 106, "Y"),
  arrow(4, 150, 76, 150),
  adder(100, 150, { part: "outer" }),
  arrow(124, 150, 176, 150),
  fraction(180, 150, 300, "6", "s(s + 5)", { part: "one", tone: "action" }),
  arrow(484, 150, 672, 150),
  text(646, 106, "X"),
  dot(570, 150, { part: "outer" }),
  wire(
    [
      [570, 150],
      [570, 300],
      [100, 300],
      [100, 176],
    ],
    { part: "outer" },
  ),
  text(76, 202, "−", { part: "outer" }),
];
const end: Draw = [
  text(40, 150, "Y"),
  arrow(4, 200, 116, 200),
  fraction(120, 200, 400, "6", "s^2 + 5s + 6", {
    part: "one",
    tone: "action",
  }),
  arrow(524, 200, 672, 200),
  text(630, 150, "X"),
];

const lesson: Lesson = {
  id: "block-diagrams",
  course: "MTE 1101",
  title: "Block diagrams: reduce them and build them",
  topics: ["Block diagram and Illustrative examples."],
  asked:
    "In the finals of 2023 and 2024, for 4 to 5 marks each time: draw the loop of a real thing, such as the human body, a turntable or a water tank, and explain it.",
  recap: "write",
  stages: {
    loop: {
      label:
        "A feedback loop. The input Y goes to a summing point with plus. The error E goes through G and becomes the output X. A take-off point sends X back through H to the summing point with minus.",
      draw: feedback(small(260, 170, 160, "G", { part: "g", tone: "action" }), [
        wire(
          [
            [560, 170],
            [560, 310],
            [424, 310],
          ],
          { part: "take h" },
        ),
        small(260, 310, 160, "H", { part: "h" }),
        wire(
          [
            [257, 310],
            [142, 310],
            [142, 196],
          ],
          { part: "h" },
        ),
      ]),
    },
    rows: {
      label:
        "Three connections. In a row, G1 and G2 become G1 times G2. Side by side, they become G1 plus G2.",
      draw: [
        arrow(4, 70, 46, 70, { part: "series" }),
        small(50, 70, 90, "G_1", { part: "series" }),
        arrow(143, 70, 186, 70, { part: "series" }),
        small(190, 70, 90, "G_2", { part: "series" }),
        arrow(283, 70, 340, 70, { part: "series" }),
        text(380, 70, "=", { part: "series" }),
        arrow(420, 70, 466, 70, { part: "series" }),
        small(470, 70, 130, "G_1G_2", { part: "series", tone: "action" }),
        arrow(603, 70, 660, 70, { part: "series" }),
        dot(50, 280, { part: "parallel" }),
        wire(
          [
            [50, 280],
            [50, 210],
            [97, 210],
          ],
          { part: "parallel" },
        ),
        wire(
          [
            [50, 280],
            [50, 350],
            [97, 350],
          ],
          { part: "parallel" },
        ),
        path("M4 280H50", { part: "parallel" }),
        small(100, 210, 90, "G_1", { part: "parallel" }),
        small(100, 350, 90, "G_2", { part: "parallel" }),
        wire(
          [
            [193, 210],
            [262, 210],
            [262, 254],
          ],
          { part: "parallel" },
        ),
        wire(
          [
            [193, 350],
            [262, 350],
            [262, 306],
          ],
          { part: "parallel" },
        ),
        adder(262, 280, { part: "parallel" }),
        text(290, 238, "+", { part: "parallel" }),
        text(290, 324, "+", { part: "parallel" }),
        arrow(286, 280, 340, 280, { part: "parallel" }),
        text(380, 280, "=", { part: "parallel" }),
        arrow(420, 280, 456, 280, { part: "parallel" }),
        small(460, 280, 150, "G_1 + G_2", {
          part: "parallel",
          tone: "action",
        }),
        arrow(613, 280, 664, 280, { part: "parallel" }),
      ],
    },
    start: {
      label:
        "A loop inside a loop. Forward: a gain of 6, then 1 over s plus 2, then 1 over s. An inner loop leads from behind the second block back through a gain of 3. An outer wire leads from the output straight back to the first summing point.",
      draw: start,
    },
    middle: {
      label:
        "The inner loop is gone. One block holds 6 over s times s plus 5, and the outer wire still leads back.",
      draw: middle,
    },
    end: {
      label: "One block is left: 6 over s squared plus 5 s plus 6.",
      draw: end,
    },
    table: {
      label:
        "A turntable on a motor. The knob gives a voltage for the wanted speed. A differential amplifier takes the voltage of the tachogenerator away from it. A power amplifier drives the motor. The tachogenerator under the motor sends back a voltage for the real speed.",
      draw: [
        path("M400 60a120 24 0 1 0 240 0a120 24 0 1 0 -240 0z", {
          part: "disc",
          tone: "action",
        }),
        path("M400 60v14a120 24 0 0 0 240 0v-14", {
          part: "disc",
          tone: "action",
        }),
        line(520, 98, 520, 150, { part: "motor" }),
        box(455, 150, 130, 80, "motor", { part: "motor" }),
        line(520, 230, 520, 290, { part: "tacho" }),
        circle(520, 325, 35, "T", { part: "tacho" }),
        text(622, 325, "tacho", { part: "tacho", small: true }),
        text(60, 100, "knob", { part: "knob" }),
        circle(60, 190, 30, "", { part: "knob" }),
        line(60, 190, 78, 170, { part: "knob" }),
        arrow(93, 190, 136, 190, { part: "knob" }),
        tile(140, 148, 118, 84, ["diff.", "amp"], { part: "diff" }),
        text(162, 254, "−", { part: "diff" }),
        arrow(261, 190, 296, 190, { part: "diff" }),
        tile(300, 148, 118, 84, ["power", "amp"], { part: "power" }),
        arrow(421, 190, 451, 190, { part: "power" }),
        wire(
          [
            [482, 325],
            [199, 325],
            [199, 236],
          ],
          { part: "tacho", tone: "action" },
        ),
        text(340, 356, "real speed", { part: "tacho", tone: "action" }),
      ],
    },
    roles: {
      label:
        "The block diagram of the turntable: differential amplifier and power amplifier, motor, disc, and the tachogenerator as the sensor.",
      draw: closedLoop({
        set: "set speed",
        out: "speed",
        controller: ["controller", "amplifier"],
        actuator: ["actuator", "DC motor"],
        process: ["process", "turntable"],
        sensor: ["sensor", "tacho"],
      }),
    },
    body: {
      label:
        "The human body as a control system for its temperature or humidity. The skin is the sensor, the hypothalamus in the brain is the controller, sweat glands and breath are the actuator, and the body is the process.",
      draw: closedLoop({
        set: "set point of the body",
        out: "output",
        controller: ["controller", "hypothalamus"],
        actuator: ["actuator", "pores, breath"],
        process: ["process", "human body"],
        sensor: ["sensor", "skin"],
      }),
    },
    write: {
      steps: [
        "Series: $G_1G_2$. Parallel: $G_1 + G_2$",
        "Feedback: $\\dfrac{X}{Y} = \\dfrac{G}{1 + GH}$",
        "Reduce the inner loop first",
        "Real thing: say what is wanted, what is measured, what acts",
        "Draw the loop, name each part, and explain one turn",
      ],
    },
  },
  scenes: [
    {
      id: "symbols",
      title: "Four signs are enough",
      lines: [
        {
          say: "A block diagram shows how a signal travels. Each arrow is a signal, and each block does something to it.",
          cue: "loop:in,error,g,out",
        },
        {
          say: "What comes out of a block is what goes in, times its transfer function.",
          cue: "loop:error,g,out",
          formula: "X = G\\,E",
        },
        {
          say: "At a summing point signals are added, each with its own sign. A take-off point uses one signal twice.",
          text: "At a **summing point** signals are added, each with its own sign. A **take-off point** uses one signal twice.",
          cue: "loop:sum,take",
          formula: "E = Y - H\\,X",
        },
      ],
    },
    {
      id: "rules",
      title: "Three rules to make it smaller",
      lines: [
        {
          say: "Blocks in a row: multiply them.",
          cue: "rows:series",
        },
        {
          say: "Blocks side by side, whose outputs meet at a sum: add them.",
          cue: "rows:parallel",
        },
        {
          say: "For a loop, put the two equations together. X is G times Y minus H X, so X stands on both sides.",
          text: "For a loop, put the two equations together. $X$ stands on both sides.",
          cue: "loop",
          formula: "X = G(Y - HX)",
        },
        {
          say: "That is the rule for negative feedback: forward, over one plus forward times back.",
          cue: "loop:g,h",
          formula: "\\dfrac{X}{Y} = \\dfrac{G}{1 + GH}",
        },
      ],
      stop: {
        question:
          "In a loop, $G = 20$ and $H = 0.2$, with negative feedback. What is $X/Y$?",
        say: "In this loop G is twenty and H is zero point two, with negative feedback. What is X over Y?",
        choices: ["4", "5", "20", "0.95"],
        answer: 0,
        because:
          "$20/(1 + 20 \\times 0.2) = 20/5 = 4$. For a very large $G$ it would come near $1/H = 5$.",
      },
    },
    {
      id: "reduce",
      title: "A loop inside a loop",
      lines: [
        {
          say: "Now a loop inside another one. Always begin with the inner loop.",
          cue: "start:inner",
        },
        {
          say: "Its forward block is one over s plus two, and three comes back. The rule makes it one over s plus five.",
          cue: "start:inner",
          formula:
            "\\dfrac{\\frac{1}{s+2}}{1 + \\frac{3}{s+2}} = \\dfrac{1}{s + 5}",
        },
        {
          say: "Now three blocks stand in a row. Multiply them, and one block is left inside the outer loop.",
          cue: "middle:one,outer",
          formula:
            "6 \\times \\dfrac{1}{s+5} \\times \\dfrac1s = \\dfrac{6}{s(s+5)}",
        },
        {
          say: "The outer wire has no block, so H is one. Use the rule again, and the whole diagram is one block.",
          text: "The outer wire has no block, so $H = 1$. Use the rule again, and the whole diagram is one block.",
          cue: "end:one",
          formula: "\\dfrac{6}{s(s+5) + 6} = \\dfrac{6}{(s+2)(s+3)}",
        },
      ],
    },
    {
      id: "real",
      title: "From a real thing to a diagram",
      lines: [
        {
          say: "Exams like it the other way round. Here is the turntable of a record player, which has to keep its speed.",
          cue: "table:disc,motor",
        },
        {
          say: "A knob gives the wanted speed as a voltage. The tachogenerator on the shaft gives the real speed as a voltage.",
          cue: "table:knob,tacho",
        },
        {
          say: "An amplifier takes one from the other and makes the error stronger. The motor gets more when the disc is too slow.",
          cue: "table:diff,power,motor",
        },
        {
          say: "Drawn as blocks, it is the loop that you know.",
          cue: "roles",
        },
        {
          say: "Our body does the same. The skin feels, a part of the brain compares and decides, and the pores and the breath act.",
          cue: "body",
        },
      ],
      stop: {
        question:
          "A finger brakes the turntable a little. What happens to the voltage of the tacho and to the error?",
        choices: [
          "Tacho voltage rises, error falls",
          "Both rise",
          "Tacho voltage falls, error rises",
          "Both fall",
        ],
        answer: 2,
        because:
          "The disc turns slower, so the tacho gives less. Set value minus a smaller voltage is a bigger error, and the motor gets more.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "To reduce, name the rule in every step, and draw the smaller diagram again.",
          cue: "write:2",
        },
        {
          say: "Inner loop first, then the row, then the outer loop.",
          cue: "write:3",
        },
        {
          say: "For a real thing, ask three questions. What is wanted, what is measured, and what acts?",
          cue: "write:4",
        },
        {
          say: "Then draw the loop with a sign at the sum, and explain what happens after a disturbance.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [g, h] = rand.of([
      [40, 0.1],
      [50, 0.18],
      [90, 0.1],
      [30, 0.3],
    ]);
    const [g1, g2] = rand.of([
      [3, 5],
      [4, 6],
      [2, 9],
    ]);
    const [a, back] = rand.of([
      [2, 6],
      [3, 4],
      [1, 7],
    ]);
    const [k, pole] = rand.of([
      [10, 7],
      [8, 6],
      [12, 8],
    ]);
    return [
      number(
        `A forward block of ${g} has a negative feedback of ${h}. What is the gain of the whole loop?`,
        g / (1 + g * h),
        "",
        `$\\dfrac{G}{1 + GH} = \\dfrac{${g}}{1 + ${tidy(g * h)}} = ${tidy(g / (1 + g * h))}$.`,
      ),
      choice(
        rand,
        `Two blocks with the gains ${g1} and ${g2} get the same input, and their outputs are added. Which single block does the same?`,
        [String(g1 + g2), String(g1 * g2), String(Math.abs(g1 - g2)), "1"],
        `Side by side means add: $${g1} + ${g2} = ${g1 + g2}$. The product ${g1 * g2} would be right for blocks in a row.`,
      ),
      choice(
        rand,
        `The block $\\dfrac{1}{s + ${a}}$ has a negative feedback with a gain of ${back}. What is left?`,
        [
          `$\\dfrac{1}{s + ${a + back}}$`,
          `$\\dfrac{1}{s + ${a * back}}$`,
          `$\\dfrac{${back}}{s + ${a}}$`,
          `$\\dfrac{1}{s + ${a}} - ${back}$`,
        ],
        `Multiply top and bottom of $\\dfrac{G}{1 + GH}$ by $s + ${a}$. The bottom is $s + ${a} + ${back}$, so feedback moves the pole further to the left and makes the block faster.`,
      ),
      choice(
        rand,
        `The forward path is $\\dfrac{${k}}{s(s + ${pole})}$, and the output goes straight back with a minus sign. What is $X/Y$?`,
        [
          `$\\dfrac{${k}}{s^2 + ${pole}s + ${k}}$`,
          `$\\dfrac{${k}}{s^2 + ${pole}s + 1}$`,
          `$\\dfrac{${k}}{s^2 + ${pole}s}$`,
          `$\\dfrac{1}{s^2 + ${pole}s + ${k}}$`,
        ],
        `$H = 1$, so $\\dfrac{G}{1 + G}$. Multiply top and bottom by $s(s + ${pole})$: the ${k} appears on top, and is added at the bottom.`,
      ),
      order(
        rand,
        "Two blocks and a small loop lie inside a bigger loop. Put the steps of the reduction in order.",
        [
          "Replace the inner loop by one block",
          "Multiply the blocks that now stand in a row",
          "Use the feedback rule on the outer loop",
          "Clear the fractions, and write one block",
        ],
        "The blocks are not a simple row before the inner loop is gone, and the outer loop needs the whole forward path.",
      ),
      sort(
        rand,
        "A float switch, a small computer and a pump keep the water in a tank at one level. Which block is each?",
        {
          Sensor: ["Float"],
          Controller: ["Small computer"],
          Actuator: ["Pump"],
          Process: ["Tank with its water"],
        },
        "The float measures the level, the computer compares it with the set level, the pump acts, and the level in the tank is the output.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [gain, a, h, sum, p, q] = rand.of([
        [12, 3, 4, 7, 3, 4],
        [10, 2, 5, 7, 2, 5],
        [8, 4, 2, 6, 2, 4],
      ]);
      return {
        ask: `The input $Y$ goes to a first summing point, then through a gain of ${gain}, a second summing point, the block $\\dfrac{1}{s+${a}}$ and the block $\\dfrac1s$ to the output $X$. From behind $\\dfrac{1}{s+${a}}$ a signal goes back through a gain of ${h} to the second summing point, with a minus sign. $X$ goes straight back to the first summing point, with a minus sign. (a) Draw the block diagram. (b) Reduce it to one block, step by step. (c) Find the poles.`,
        guide: [
          [
            2,
            "The diagram has two summing points, three blocks in the forward path, and both feedback paths with their signs.",
          ],
          [
            1,
            `Inner loop: $\\dfrac{1/(s+${a})}{1 + ${h}/(s+${a})} = \\dfrac{1}{s+${sum}}$.`,
          ],
          [1, `Row: $\\dfrac{${gain}}{s(s+${sum})}$.`],
          [
            1,
            `Outer loop with $H = 1$: $\\dfrac{X}{Y} = \\dfrac{${gain}}{s^2 + ${sum}s + ${gain}}$.`,
          ],
          [
            1,
            `$s^2 + ${sum}s + ${gain} = (s+${p})(s+${q})$, so the poles are $-${p}$ and $-${q}$.`,
          ],
        ],
      };
    },
    (rand) => {
      const [what, wanted, sensor, actuator, process, trouble] = rand.of([
        [
          "the water level of a roof tank",
          "set level",
          "ultrasonic",
          "pump",
          "roof tank",
          "Somebody opens a tap, and the level falls",
        ],
        [
          "the light in a greenhouse",
          "set light",
          "LDR",
          "LED lamps",
          "greenhouse",
          "A cloud comes, and the light falls",
        ],
        [
          "the speed of an electric rickshaw",
          "set speed",
          "tacho",
          "DC motor",
          "rickshaw",
          "The road goes uphill, and the speed falls",
        ],
      ] as const);
      return {
        ask: `Design a closed loop system that controls ${what}. (a) Choose a sensor and an actuator. (b) Draw the block diagram with the name of each signal. (c) Explain what the system does after a disturbance.`,
        guide: [
          [
            1,
            `Sensor: ${sensor}. Actuator: ${actuator}. Others are right too when you give a reason.`,
          ],
          [
            2,
            "The diagram: set value, summing point with plus and minus, controller, actuator, process, output, and the sensor on the way back.",
          ],
          [
            2,
            `${trouble}. The sensor reports less, the error grows, the controller drives the ${actuator} harder, and the output comes back to the set value.`,
          ],
        ],
        figure: {
          label: `The closed loop that controls ${what}.`,
          draw: closedLoop({
            set: wanted,
            out: "output",
            controller: ["controller", "microcontroller"],
            actuator: ["actuator", actuator],
            process: ["process", process],
            sensor: ["sensor", sensor],
          }),
        },
      };
    },
  ],
  past: {
    test: [],
    final: [
      "3ff97bf9-e400-43be-8984-87cc7355e6e5",
      "503e3119-5e23-458b-859a-ee03209de649",
      "60b50af5-ae89-4994-b5ba-e587a6902116",
      "cfe08a4d-53f7-444f-81b8-40197a083c2a",
    ],
  },
};
export default lesson;
