import {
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
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  battery,
  diode,
  post,
  sign,
  sine,
  stacked,
  tidy,
} from "./parts-diodes";

/** The places where the input goes in and the output comes out. */
const ends = (right: number): Draw => [
  post(40, 110),
  post(40, 330),
  line(46, 330, right - 6, 330),
  text(40, 220, "v_i"),
  sign(40, 150, true),
  sign(40, 290, false),
  post(right, 110),
  post(right, 330),
  text(right, 220, "v_o", { part: "out" }),
  sign(right, 150, true, { part: "out" }),
  sign(right, 290, false, { part: "out" }),
];

/** A battery and a diode in line, and the output across the resistor. */
const inLine = (volts: string, back = false): Draw => [
  ends(620),
  battery(46, 110, 190, volts, { part: "battery", back }),
  diode(236, 110, 190, "D", { part: "diode", tone: "action" }),
  line(426, 110, 614, 110),
  dot(426, 110),
  dot(426, 330),
  resistor(426, 110, 220, "R", { down: true, part: "load" }),
  path("M46 110H426V330H46", { part: "flow", only: true, moves: true }),
];

/** A resistor in line, and the output across a diode with its battery. */
const across = (volts: string, back = false): Draw => [
  ends(620),
  resistor(46, 110, 330, "R", { part: "series" }),
  line(376, 110, 614, 110),
  dot(376, 110),
  dot(376, 330),
  diode(376, 110, 110, "D", {
    down: true,
    back,
    part: "diode branch",
    tone: "action",
  }),
  battery(376, 220, 110, volts, { down: true, part: "battery branch" }),
];

/** Input above and output below, with some values beside the axes. */
const waves = (
  high: number,
  input: (t: number) => number,
  output: (v: number) => number,
  levels: { above?: number[]; below?: number[] },
): Draw => {
  const [top, bottom] = stacked(high, -high);
  const marks = (values: number[] = []): Graph["yMarks"] =>
    values.map((v) => [v, `${String(v).replace("-", "−")} V`]);
  const levelOf = (frame: Graph, v: number) => {
    const [x1, y] = placeIn(frame)(0, v);
    const [x2] = placeIn(frame)(2, v);
    return line(x1, y, x2, y, { part: "level", dashed: true, tone: "soft" });
  };
  return [
    graph({
      ...top,
      yName: "v_i",
      yMarks: marks(levels.above),
      curves: [{ f: input, part: "in" }],
    }),
    (levels.above ?? []).slice(1).map((v) => levelOf(top, v)),
    graph({
      ...bottom,
      yName: "v_o",
      yMarks: marks(levels.below),
      curves: [
        { f: input, dashed: true, tone: "soft" },
        { f: (t) => output(input(t)), part: "out", tone: "action" },
      ],
    }),
  ];
};

const lesson: Lesson = {
  id: "clippers",
  course: "EEE 2187",
  title: "Clippers",
  topics: ["Clamping and clipping circuits", "Clipper and Clampers"],
  asked:
    "In eight of the ten finals, mostly for 3 or 4 marks: you get a circuit and an input wave, and draw the output. One class test gave 8 marks for it.",
  recap: "write",
  stages: {
    kinds: {
      label:
        "Two clippers. Left, a series clipper: the diode is in line, and the output is across the resistor. Right, a parallel clipper: the resistor is in line, and the output is across the diode.",
      draw: [
        text(160, 20, "series", { part: "series" }),
        post(30, 110, { part: "series" }),
        diode(36, 110, 174, "", { part: "series", tone: "action" }),
        resistor(210, 110, 180, "R", { down: true, part: "series" }),
        path("M36 290H284M210 110H284", { part: "series" }),
        post(30, 290, { part: "series" }),
        post(290, 110, { part: "series" }),
        post(290, 290, { part: "series" }),
        text(290, 200, "v_o", { part: "series" }),
        text(30, 200, "v_i", { part: "series" }),
        text(510, 20, "parallel", { part: "parallel" }),
        post(380, 110, { part: "parallel" }),
        resistor(386, 110, 164, "R", { part: "parallel" }),
        diode(550, 110, 180, "", {
          down: true,
          part: "parallel",
          tone: "action",
        }),
        path("M386 290H634M550 110H634", { part: "parallel" }),
        post(380, 290, { part: "parallel" }),
        post(640, 110, { part: "parallel" }),
        post(640, 290, { part: "parallel" }),
        text(640, 200, "v_o", { part: "parallel" }),
        text(380, 200, "v_i", { part: "parallel" }),
      ],
    },
    biased: {
      label:
        "A series clipper with a battery of 3 volts. Its plus side points to the input, so it works against the input. Then come the diode and the resistor, and the output is across the resistor.",
      draw: inLine("3 V"),
    },
    biasedWaves: {
      label:
        "The input is a sine with a peak of 12 volts. The output is zero while the input is below 3 volts. Above that it is 3 volts lower than the input, with a peak of 9 volts.",
      draw: waves(14, sine(12), (v) => Math.max(0, v - 3), {
        above: [12, 3],
        below: [9],
      }),
    },
    across: {
      label:
        "A parallel clipper. The resistor is in line. The diode and a battery of 4 volts lie across the output. The arrow points down, and plus of the battery is on top.",
      draw: across("4 V"),
    },
    acrossWaves: {
      label:
        "The input is a sine with a peak of 12 volts. The output is the same, but everything above 4.7 volts is cut off.",
      draw: waves(14, sine(12), (v) => Math.min(4.7, v), {
        above: [12, 4.7],
        below: [4.7, -12],
      }),
    },
    turned: {
      label:
        "The same circuit with the diode turned around: its arrow points up.",
      draw: across("4 V", true),
    },
    both: {
      label:
        "A resistor in line and two branches across the output. In the first one the arrow points down to a battery of 4.3 volts. In the second one the arrow points up from a battery of 0.7 volts.",
      draw: [
        ends(640),
        resistor(46, 110, 170, "R", { part: "series" }),
        line(216, 110, 634, 110),
        [260, 440].map((x) => [dot(x, 110), dot(x, 330)]),
        diode(260, 110, 110, "", {
          down: true,
          part: "top",
          tone: "action",
        }),
        battery(260, 220, 110, "4.3 V", { down: true, part: "top" }),
        diode(440, 110, 110, "", {
          down: true,
          back: true,
          part: "bottom",
          tone: "action",
        }),
        battery(440, 220, 110, "0.7 V", { down: true, part: "bottom" }),
      ],
    },
    bothWaves: {
      label:
        "The input is a sine with a peak of 10 volts. The output is cut off at 5 volts and at zero.",
      draw: waves(11.5, sine(10), (v) => Math.min(5, Math.max(0, v)), {
        above: [10, 5],
        below: [5],
      }),
    },
    write: {
      steps: [
        "At which $v_i$ does the diode switch?",
        "Off: series $v_o = 0$, parallel $v_o = v_i$",
        "On: go around the loop",
        "Silicon: 0.7 V across the diode that is on",
        "Input and output below each other, with all levels",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "Cut a wave",
      lines: [
        {
          say: "A clipper cuts off a part of a wave, and leaves the rest. It needs only a diode and a resistor.",
          cue: "kinds",
        },
        {
          say: "With the diode in line, it is a series clipper. You know one already: the half wave rectifier.",
          cue: "kinds:series",
        },
        {
          say: "With the diode across the output, it is a parallel clipper. A battery can be added to both, to choose where the cut is.",
          cue: "kinds:parallel",
        },
      ],
    },
    {
      id: "series",
      title: "In line, with a battery",
      lines: [
        {
          say: "Whatever the circuit is, ask one question first: at which input does the diode switch on?",
          cue: "biased:diode",
        },
        {
          say: "At that moment no current flows yet, so there is nothing across R. The battery works against the input, so the input has to beat three volts.",
          cue: "biased:battery,diode",
          formula: "\\text{on: } v_i > 3\\text{ V}",
        },
        {
          say: "While it is on, go around the loop. The output is the input minus three volts.",
          cue: "biased:flow,battery,diode,load,out",
          formula: "v_o = v_i - 3",
        },
        {
          say: "While it is off, no current flows, and the output is zero.",
          cue: "biased:load,out",
          formula: "v_o = 0",
        },
        {
          say: "Now draw it. Mark three volts on the input. Only what is above gets through, and its peak is nine volts.",
          cue: "biasedWaves:level,in,out",
          formula: "12 - 3 = 9\\text{ V}",
        },
        {
          say: "With a silicon diode, take away zero point seven volts more.",
          cue: "biased:diode,out",
          formula: "v_o = v_i - 3 - 0.7",
        },
      ],
      stop: {
        question:
          "The 3 V battery is turned around, so that it helps the input. The diode is ideal, and the peak of the input is 12 V. What is the peak of the output?",
        say: "The three volt battery is turned around, so that it helps the input. The diode is ideal, and the peak of the input is twelve volts. What is the peak of the output?",
        choices: ["9 V", "12 V", "15 V", "3 V"],
        answer: 2,
        because:
          "Now $v_o = v_i + 3$ while the diode is on. It is even on for small negative inputs, down to −3 V.",
      },
    },
    {
      id: "parallel",
      title: "Across the output",
      lines: [
        {
          say: "Here the diode is silicon, and it lies across the output with a battery of four volts.",
          cue: "across:branch,out",
          formula: "",
        },
        {
          say: "While it is off, no current flows through R. So the output is the same as the input.",
          cue: "across:series,out",
          formula: "v_o = v_i",
        },
        {
          say: "When it is on, the branch holds the output: the battery plus zero point seven volts. Everything above is cut off.",
          cue: "acrossWaves:out,level",
          formula: "v_o = 4 + 0.7 = 4.7\\text{ V}",
        },
        {
          say: "Turn the diode around, and it is on for low inputs. Now everything below three point three volts is cut off, and the rest gets through.",
          cue: "turned:branch",
          formula: "v_o \\ge 4 - 0.7 = 3.3\\text{ V}",
        },
      ],
      stop: {
        question:
          "A parallel clipper has an ideal diode with its arrow down, and a 5 V battery below it, plus on top. The input is +2 V. What is the output?",
        say: "A parallel clipper has an ideal diode with its arrow down, and a five volt battery below it, with plus on top. The input is plus two volts. What is the output?",
        choices: ["2 V", "5 V", "0 V", "7 V"],
        answer: 0,
        because:
          "2 V can’t push current down against 5 V, so the diode is off. Nothing flows through $R$, and the output is the input.",
      },
    },
    {
      id: "both",
      title: "Protect an input",
      lines: [
        {
          say: "Say a sensor gives plus and minus ten volts, but a controller stands only zero to five. Two branches cut both sides.",
          cue: "both",
          formula: "",
        },
        {
          say: "The first arrow points down. Silicon adds zero point seven volts, so its battery needs only four point three.",
          cue: "both:top",
          formula: "4.3 + 0.7 = 5\\text{ V}",
        },
        {
          say: "The second arrow points up. With zero point seven volts below it, the output never falls below zero.",
          cue: "both:bottom",
          formula: "0.7 - 0.7 = 0\\text{ V}",
        },
        {
          say: "So the controller is safe, and R takes the rest. In the same way clippers cut off noise, or make a sine almost square.",
          cue: "bothWaves:out,level",
          formula: "0 \\le v_o \\le 5\\text{ V}",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Write down the input where the diode switches. That is the first mark.",
          cue: "write:1",
        },
        { say: "Then the output while it is off.", cue: "write:2" },
        {
          say: "Then the output while it is on, from one loop.",
          cue: "write:3",
        },
        {
          say: "With silicon, don't forget the drop of the diode.",
          cue: "write:4",
        },
        {
          say: "Last draw both waves, and write a value at each corner and peak. It is the same for a sine, a square or a triangle.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const peak = rand.of([10, 15, 20]);
    const against = rand.of([2, 4, 6]);
    const high = rand.of([8, 16, 25]);
    const helps = rand.of([2, 3, 5]);
    const level = rand.of([2, 3, 6]);
    const limit = rand.of([2.5, 3, 5]);
    return [
      number(
        `A sine with a peak of ${peak} V goes into a series clipper. Its battery of ${against} V works against the input, and the diode is ideal. How high is the peak of the output, in V?`,
        peak - against,
        "V",
        `The diode is on above ${against} V, and then $v_o = v_i - ${against}$. At the peak: $${peak} - ${against} = ${peak - against}$ V.`,
      ),
      number(
        `A sine with a peak of ${high} V goes into a series clipper. Its battery of ${helps} V helps the input, and the diode is silicon. How high is the peak of the output, in V?`,
        high + helps - 0.7,
        "V",
        `The battery adds ${helps} V, and the diode takes 0.7 V: $${high} + ${helps} - 0.7 = ${tidy(high + helps - 0.7)}$ V.`,
        1,
      ),
      number(
        `In a parallel clipper the arrow of a silicon diode points down to a battery of ${level} V, with plus on top. The input is a sine with a peak of ${high} V. What is the highest output, in V?`,
        level + 0.7,
        "V",
        `The diode is on above $${level} + 0.7$ V, and then the branch holds the output at ${tidy(level + 0.7)} V.`,
        1,
      ),
      number(
        `In a parallel clipper the arrow of a silicon diode points up, away from a battery of ${level} V with plus on top. The input is a sine with a peak of ${high} V. What is the lowest output, in V?`,
        level - 0.7,
        "V",
        `The diode is on while the output would be below $${level} - 0.7$ V. So nothing gets below ${tidy(level - 0.7)} V.`,
        1,
      ),
      sort(
        rand,
        "Series clipper or parallel clipper?",
        {
          Series: [
            "The diode is off, and the output is zero",
            "The output is across the resistor",
          ],
          Parallel: [
            "The diode is off, and the output is the input",
            "The output is across the diode",
          ],
        },
        "Without a current there is no voltage across $R$. In a series clipper that is the output. In a parallel clipper it means that the input arrives without a loss.",
      ),
      choice(
        rand,
        `An input must never get more than ${limit} V. You have a silicon diode whose arrow points down to a battery, plus on top. Which battery fits?`,
        [
          `${tidy(limit - 0.7)} V`,
          `${limit} V`,
          `${tidy(limit + 0.7)} V`,
          "0.7 V",
        ],
        `The diode adds 0.7 V: $${tidy(limit - 0.7)} + 0.7 = ${limit}$ V. With ${limit} V the output could reach ${tidy(limit + 0.7)} V.`,
      ),
      choice(
        rand,
        "How do you find the input at which the diode of a clipper switches?",
        [
          "Set its current to zero, so nothing falls across $R$",
          "Set the output to the peak of the input",
          "Set the battery to zero, and look at the diode",
          "Take the average of the input wave",
        ],
        "Just at the switch the current is still zero. Then the input only has to beat the battery, and 0.7 V for silicon.",
      ),
    ];
  },
  written: [
    (rand) => {
      const peak = rand.of([10, 14, 18]);
      const volts = rand.of([3, 5, 6]);
      return {
        ask: `A clipper has a resistor $R$ in line. Across its output lies a silicon diode with its arrow up, and below it a battery of ${volts} V with plus on top. The input is a sine with a peak of ${peak} V. Find the output, and draw both waves.`,
        guide: [
          [
            1,
            `The arrow points up, so the diode is on when $v_i < ${volts} - 0.7 = ${tidy(volts - 0.7)}$ V`,
          ],
          [
            1,
            `On: the branch holds $v_o = ${tidy(volts - 0.7)}$ V. $R$ takes the rest`,
          ],
          [1, "Off: no current through $R$, so $v_o = v_i$"],
          [
            1,
            `Both waves below each other: a flat line at ${tidy(volts - 0.7)} V, and only the tops of the sine up to ${peak} V`,
          ],
        ],
        figure: {
          label: `A resistor in line. Across the output lies a diode with its arrow up, and below it a battery of ${volts} volts with plus on top.`,
          draw: across(`${volts} V`, true),
        },
      };
    },
    (rand) => {
      const swing = rand.of([8, 9, 12]);
      const top = rand.of([4, 6]);
      return {
        ask: `A signal swings between $-${swing}$ V and $+${swing}$ V. The next circuit stands only 0 to ${top} V. Design a clipper with silicon diodes that protects it, and draw its output.`,
        guide: [
          [
            1,
            "The circuit: a resistor in line, and two branches across the output",
          ],
          [
            1,
            `Upper limit: arrow down to a battery of $${top} - 0.7 = ${tidy(top - 0.7)}$ V, plus on top`,
          ],
          [
            1,
            "Lower limit: arrow up from a battery of 0.7 V, plus on top. With the diode straight to ground, the output would reach −0.7 V",
          ],
          [
            1,
            `The output: the sine between the limits, flat at ${top} V and at 0 V`,
          ],
        ],
      };
    },
  ],
  past: {
    test: ["e8ac47a5-c683-4de0-8e14-6419a8880177"],
    final: [
      "2fa8629c-bba6-4bc7-b2e7-b8ffb6f28576",
      "32a3ec89-dd37-4ee9-b27c-f288037c57b3",
      "809b4204-3c41-4878-bc14-b0317e8b7da8",
      "6fa0719f-87ba-406e-94ad-b7f4511aaf0f",
      "6c2e8efd-270d-44f7-b4f2-852e2d85dbe5",
      "2240b3f5-6150-4af5-b6a9-2dc2fc3c5c38",
    ],
  },
};
export default lesson;
