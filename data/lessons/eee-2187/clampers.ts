import {
  arrow,
  capacitor,
  dot,
  graph,
  line,
  path,
  placeIn,
  resistor,
  text,
  type Draw,
  type Graph,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  battery,
  diode,
  post,
  sign,
  sine,
  through,
  tidy,
} from "./parts-diodes";

/**
 * A capacitor in line, and across the output a diode and a resistor. `up`
 * turns the arrow. The sign on the left plate of the capacitor is its own.
 */
const clamper = ({
  up = false,
  volts = "",
  plusLeft = true,
}: {
  up?: boolean;
  volts?: string;
  plusLeft?: boolean;
}): Draw => [
  post(40, 110),
  post(40, 330),
  line(46, 330, 634, 330),
  text(40, 220, "v_i", { part: "in" }),
  sign(40, 150, true, { part: "in" }),
  sign(40, 290, false, { part: "in" }),
  capacitor(46, 110, 220, "", { part: "cap", tone: "action" }),
  text(156, 58, "C", { part: "cap", tone: "action" }),
  sign(124, 82, plusLeft, { part: "cap", tone: "action" }),
  sign(188, 82, !plusLeft, { part: "cap", tone: "action" }),
  line(266, 110, 634, 110),
  dot(310, 110),
  dot(310, 330),
  diode(310, 110, volts ? 110 : 220, "D", {
    down: true,
    back: up,
    part: "diode",
  }),
  volts ? battery(310, 220, 110, volts, { down: true, part: "battery" }) : [],
  dot(480, 110),
  dot(480, 330),
  resistor(480, 110, 220, "R", { down: true, part: "load" }),
  post(640, 110),
  post(640, 330),
  text(640, 220, "v_o", { part: "out", at: "middle" }),
  sign(640, 150, true, { part: "out" }),
  sign(640, 290, false, { part: "out" }),
  path(up ? "M310 330V110H46" : "M46 110H310V330H46", {
    part: "flow",
    only: true,
    moves: true,
  }),
];

const volt = (v: number): [number, string] => [
  v,
  `${String(v).replace("-", "−")} V`,
];
/** Input and output one below the other, each with its own range. */
const pair = (
  above: [number, number],
  below: [number, number],
  tops: number[],
  bottoms: number[],
): [Graph, Graph] => [
  {
    at: [110, 30, 510, 130],
    x: [0, 2],
    y: above,
    yName: "v_i",
    yMarks: tops.map(volt),
  },
  {
    at: [110, 215, 510, 185],
    x: [0, 2],
    y: below,
    yName: "v_o",
    yMarks: bottoms.map(volt),
  },
];
const square = (high: number, low: number): [number, number][] =>
  [0, 1].flatMap((n): [number, number][] => [
    [n, n ? low : high],
    [n, high],
    [n + 0.5, high],
    [n + 0.5, low],
    [n + 1, low],
  ]);

const [squareIn, squareOut] = pair([-10, 10], [-18, 4], [8, -8], [-16]);
const [sineIn, sineOut] = pair([-12, 12], [-3, 25], [10, -10], [22.3, 2.3]);

/** A small wave that hangs below a level, or stands on it. */
const hanging = (x: number, up: boolean, part: string): Draw => {
  const level = up ? 300 : 110;
  const far = up ? 130 : 280;
  return [
    diode(x + 40, 110, 190, "", {
      down: true,
      back: up,
      part,
      tone: "action",
    }),
    line(x + 95, level, x + 305, level, { part, dashed: true }),
    path(
      `M${x + 105} ${level}H${x + 150}V${far}H${x + 200}V${level}H${x + 250}V${far}H${x + 295}`,
      { part },
    ),
    text(x + 200, up ? 345 : 65, "level", { part }),
  ];
};

const lesson: Lesson = {
  id: "clampers",
  course: "EEE 2187",
  title: "Clampers",
  topics: ["Clamping and clipping circuits", "Clipper and Clampers"],
  asked:
    "In five of the ten finals, for 2 to 6 marks, and twice in one class test, for 6 marks each: the difference between clipper and clamper, where they are used, or an output wave to draw.",
  recap: "write",
  stages: {
    waves: {
      label:
        "The input is a square wave between plus 8 and minus 8 volts. The output has the same shape, but lies between zero and minus 16 volts.",
      draw: [
        graph(squareIn),
        through(squareIn, square(8, -8), { part: "in" }),
        graph(squareOut),
        through(squareOut, square(0, -16), { part: "out", tone: "action" }),
      ],
    },
    plain: {
      label:
        "A clamper. The capacitor is in line. The diode, with its arrow down, and a resistor lie across the output.",
      draw: clamper({}),
    },
    rule: {
      label:
        "Left, a diode with its arrow down, and a wave that hangs below a level. Right, a diode with its arrow up, and a wave that stands on a level.",
      draw: [hanging(10, false, "down"), hanging(350, true, "up")],
    },
    biased: {
      label:
        "A clamper with the arrow of the diode up, and a battery of 3 volts below it, with plus on top.",
      draw: clamper({ up: true, volts: "3 V", plusLeft: false }),
    },
    biasedWaves: {
      label:
        "The input is a sine between plus 10 and minus 10 volts. The output is the same sine, moved up, between 2.3 and 22.3 volts.",
      draw: [
        graph({ ...sineIn, curves: [{ f: sine(10), part: "in" }] }),
        graph({
          ...sineOut,
          curves: [
            {
              f: (t) => sine(10)(t) + 12.3,
              part: "out",
              tone: "action",
            },
          ],
        }),
        [2.3, 22.3].map((v, i) => {
          const [x1, y] = placeIn(sineOut)(0, v);
          const [x2] = placeIn(sineOut)(2, v);
          return line(x1, y, x2, y, {
            part: i ? "top" : "level",
            dashed: true,
            tone: "soft",
          });
        }),
        arrow(
          650,
          placeIn(sineOut)(0, 2.3)[1],
          650,
          placeIn(sineOut)(0, 22.3)[1],
          { part: "swing", only: true },
        ),
        text(640, 262, "20 V", { part: "swing", only: true, at: "end" }),
      ],
    },
    compare: {
      head: ["", "Clipper", "Clamper"],
      rows: [
        ["Does", "cuts off a part", "moves the whole wave"],
        ["Shape", "changes", "stays"],
        ["Swing", "gets smaller", "stays"],
        ["Parts", "diode, $R$", "diode, $R$, $C$"],
        [
          "Used for",
          "protecting inputs, cutting noise",
          "TV signals, voltage doublers",
        ],
      ],
    },
    write: {
      steps: [
        "Start with the half in which the diode is on",
        "Then $v_o$ = battery ± 0.7 V",
        "$V_C$ from the same loop",
        "Diode off: $v_o = v_i + \\text{shift}$",
        "Check: the swing stays the same",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "Move a wave",
      lines: [
        {
          say: "A clamper moves a whole wave up or down. Its shape and its swing stay the same. Only the DC level changes.",
          cue: "waves:in,out",
        },
        {
          say: "It has a capacitor in line, and across the output a diode and a resistor.",
          cue: "plain:cap,diode,load",
        },
        {
          say: "The capacitor is the trick. It is charged once, and then it works like a battery in the line.",
          cue: "plain:cap",
        },
      ],
    },
    {
      id: "how",
      title: "How it works",
      lines: [
        {
          say: "Always begin with the half in which the diode is on. The arrow points down, so here that is the positive half.",
          cue: "plain:diode,flow",
        },
        {
          say: "Through the diode the capacitor fills at once to eight volts. With an ideal diode the output is zero.",
          cue: "plain:cap,diode,out",
          formula: "V_C = 8\\text{ V} \\qquad v_o = 0",
        },
        {
          say: "Then the input jumps to minus eight. The diode is off now, and the capacitor keeps its voltage.",
          cue: "plain:in,cap",
        },
        {
          say: "Go around the loop. Minus eight from the input and minus eight from the capacitor make minus sixteen.",
          cue: "waves:out",
          formula: "v_o = v_i - V_C = -8 - 8 = -16\\text{ V}",
        },
        {
          say: "Why does the capacitor not empty? R is big, so that would take far longer than half a period.",
          cue: "plain:load,cap",
          formula: "RC \\gg \\dfrac{T}{2}",
        },
      ],
      stop: {
        question:
          "The input of a clamper swings between −5 V and +5 V. How big is the swing of its output, from the lowest to the highest value?",
        say: "The input of a clamper swings between minus five and plus five volts. How big is the swing of its output, from the lowest to the highest value?",
        choices: ["5 V", "20 V", "It depends on the battery", "10 V"],
        answer: 3,
        because:
          "A clamper only moves the wave. So the output swings by 10 V too, wherever it lies. This is the best check of your drawing.",
      },
    },
    {
      id: "rule",
      title: "Up or down?",
      lines: [
        {
          say: "The arrow shows which way the wave moves. If it points down, the wave hangs below a level.",
          cue: "rule:down",
          formula: "",
        },
        {
          say: "If it points up, the wave stands on the level.",
          cue: "rule:up",
        },
        {
          say: "The level is the output while the diode is on. Here that is the battery of three volts, minus zero point seven for silicon.",
          cue: "biased:diode,battery,out",
          formula: "3 - 0.7 = 2.3\\text{ V}",
        },
        {
          say: "The input is a sine between minus ten and plus ten volts. Its lowest point now sits at two point three volts.",
          cue: "biasedWaves:in,out,level",
        },
        {
          say: "The swing is still twenty volts. So the top is at twenty two point three.",
          cue: "biasedWaves:out,level,top,swing",
          formula: "2.3 + 20 = 22.3\\text{ V}",
        },
        {
          say: "The capacitor confirms it. At the lowest input it is charged to twelve point three volts, and that is the shift.",
          cue: "biased:cap,diode,battery,flow",
          formula: "V_C = 2.3 - (-10) = 12.3\\text{ V}",
        },
      ],
      stop: {
        question:
          "An ideal clamper has its arrow up and no battery. The input swings between −6 V and +6 V. Where does the output lie?",
        say: "An ideal clamper has its arrow up and no battery. The input swings between minus six and plus six volts. Where does the output lie?",
        choices: [
          "Between 0 V and 12 V",
          "Between −12 V and 0 V",
          "Between 0 V and 6 V",
          "Between −6 V and 6 V",
        ],
        answer: 0,
        because:
          "Arrow up: the wave stands on its level, and without a battery that is 0 V. The swing of 12 V stays. Between 0 V and 6 V would be a clipper.",
      },
    },
    {
      id: "compare",
      title: "Clipper or clamper?",
      lines: [
        {
          say: "Exams like this table. A clipper cuts the wave, and a clamper moves it.",
          cue: "compare:4",
          formula: "",
        },
        {
          say: "In a circuit, look for the capacitor in line. If there is one, it is a clamper.",
          cue: "compare:5",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Say in which half the diode is on, and begin there.",
          cue: "write:1",
        },
        { say: "Write the output in this half.", cue: "write:2" },
        {
          say: "From the same loop, find the voltage of the capacitor.",
          cue: "write:3",
        },
        {
          say: "Then the other half: the diode is off, and the input is moved by this voltage.",
          cue: "write:4",
        },
        {
          say: "Last, compare the swing of input and output. They have to be equal.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const peak = rand.of([6, 12, 15]);
    const high = rand.of([5, 9, 12]);
    const level = rand.of([2, 4, 5]);
    const micro = rand.of([0.1, 0.5, 1]);
    const kilo = rand.of([47, 100, 220]);
    const plus = rand.of([12, 16, 20]);
    const minus = rand.of([4, 6, 8]);
    return [
      number(
        `An ideal clamper has its arrow down and no battery. The input is a square wave between +${peak} V and −${peak} V. What is the lowest output, in V?`,
        -2 * peak,
        "V",
        `The wave hangs below 0 V, and its swing of ${2 * peak} V stays. So the lowest value is −${2 * peak} V.`,
      ),
      number(
        `A clamper has a silicon diode with its arrow up, and below it a battery of ${level} V with plus on top. The input is a sine with a peak of ${high} V. What is the highest output, in V?`,
        level - 0.7 + 2 * high,
        "V",
        `The lowest point sits at $${level} - 0.7 = ${tidy(level - 0.7)}$ V. The swing is ${2 * high} V, so the top is at ${tidy(level - 0.7 + 2 * high)} V.`,
        1,
      ),
      number(
        `The input of an ideal clamper jumps between +${plus} V and −${minus} V. The arrow points down, and there is no battery. To which voltage is the capacitor charged, in V?`,
        plus,
        "V",
        `The diode is on in the positive half, and holds the output at 0 V. So the whole ${plus} V are across the capacitor. The output lies between 0 V and −${plus + minus} V.`,
      ),
      number(
        `A clamper has $C$ = ${micro} µF and $R$ = ${kilo} kΩ. How long is its time constant, in ms?`,
        micro * kilo,
        "ms",
        `$RC = ${micro}\\text{ µF} \\times ${kilo}\\text{ kΩ} = ${tidy(micro * kilo)}$ ms. At 1 kHz half a period is 0.5 ms, so the capacitor hardly empties.`,
      ),
      sort(
        rand,
        "Clipper or clamper?",
        {
          Clipper: [
            "Protects an input from high voltages",
            "The swing of the wave gets smaller",
          ],
          Clamper: [
            "Has a capacitor in line",
            "Brings back the DC level of a TV signal",
            "The shape of the wave stays",
          ],
        },
        "A clipper cuts, a clamper moves. Only the clamper needs something that stores a voltage.",
      ),
      order(
        rand,
        "A square wave starts with its positive half at a clamper with the arrow down. What happens?",
        [
          "The diode is on, and the capacitor fills",
          "The output stays at the level of the diode",
          "The input jumps down, and the diode is off",
          "Input and capacitor add up, and the output is far below",
        ],
        "The capacitor is filled in one half and used in the other one.",
      ),
      choice(
        rand,
        `The output of a clamper lies between −${2 * peak} V and 0 V. Now its ideal diode is turned around. Where does it lie?`,
        [
          `Between 0 V and ${2 * peak} V`,
          `Between −${peak} V and ${peak} V`,
          `Between −${2 * peak} V and 0 V, as before`,
          `Between 0 V and ${peak} V`,
        ],
        `Now the arrow points up, so the wave stands on 0 V. It keeps its swing of ${2 * peak} V.`,
      ),
    ];
  },
  written: [
    (rand) => {
      const high = rand.of([12, 15, 18]);
      const low = rand.of([6, 9]);
      const volts = rand.of([2, 4]);
      const level = volts + 0.7;
      return {
        ask: `A clamper has a capacitor $C$ in line. Across its output lies a resistor $R$, and beside it a silicon diode with its arrow down to a battery of ${volts} V, plus on top. The input is a square wave between +${high} V and −${low} V, and it starts with +${high} V. $RC$ is much longer than the period. Find and draw the output.`,
        guide: [
          [
            1,
            `The diode is on in the positive half, because its arrow points down`,
          ],
          [
            1,
            `Then $v_o = ${volts} + 0.7 = ${tidy(level)}$ V, and $V_C = ${high} - ${tidy(level)} = ${tidy(high - level)}$ V`,
          ],
          [
            1,
            `In the negative half it is off: $v_o = -${low} - ${tidy(high - level)} = ${tidy(-low - high + level)}$ V`,
          ],
          [
            1,
            `Both waves below each other. Check: both swing by ${high + low} V`,
          ],
        ],
        figure: {
          label: `A clamper. The arrow of the diode points down to a battery of ${volts} volts with plus on top.`,
          draw: clamper({ volts: `${volts} V` }),
        },
      };
    },
    () => ({
      ask: "What are a clipper and a clamper? Give the circuit and the output of a simple example of each, compare them, and name two uses of each.",
      guide: [
        [
          1,
          "A clipper cuts off the part of a wave above or below a level. A clamper moves the whole wave to another DC level",
        ],
        [
          2,
          "Clipper: diode and resistor, for a sine as input, and the output with a flat part",
        ],
        [
          2,
          "Clamper: capacitor in line, diode and resistor, and the output moved, with the same shape and swing",
        ],
        [
          1,
          "Uses. Clipper: protect an input, cut off noise. Clamper: bring back the DC level in TV, voltage doubler",
        ],
      ],
    }),
  ],
  past: {
    test: [
      "28a90725-8d13-45b4-bf05-4dc65c51c443",
      "0637efd1-bd42-4a1f-b316-aa4da865bc17",
    ],
    final: [
      "6722ec66-f3bb-4c70-a703-332befe83b92",
      "beda222b-13ab-40e7-bbeb-2ef4f64e07d2",
      "28a90725-8d13-45b4-bf05-4dc65c51c443",
      "6fd6cb8b-3fa1-4e74-ab59-6f168a837b8e",
      "815fe5ed-018c-476b-85c1-034a5f55bbc8",
    ],
  },
};
export default lesson;
