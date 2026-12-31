import {
  arrow,
  circle,
  dot,
  graph,
  line,
  path,
  text,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { lvdt } from "../mte-2205/parts";
import { lvdtCut, tidy } from "./parts-mte1101-b";

/** A moving-coil microphone, cut through its middle. */
const microphone = [
  path("M50 170Q66 210 50 250M80 150Q104 210 80 270M110 130Q142 210 110 290", {
    part: "sound",
  }),
  text(64, 340, "sound", { part: "sound" }),
  line(160, 80, 160, 340, { part: "diaphragm", tone: "action" }),
  path("M144 80h32M144 340h32", { part: "diaphragm" }),
  text(160, 30, "diaphragm", { part: "diaphragm" }),
  path("M290 90H520V330H290V275H350V300H480V240H290V180H480V120H350V145H290Z", {
    part: "magnet",
  }),
  text(392, 210, "magnet", { part: "magnet" }),
  path("M160 162H354M160 258H354", { part: "coil", tone: "action" }),
  [162, 258].map((y) =>
    [300, 316, 332, 348].map((x) =>
      dot(x, y, { part: "coil", tone: "action" }),
    ),
  ),
  text(210, 296, "coil", { part: "coil", tone: "action" }),
  path("M262 162V60H600V170M262 258V372H600V250", { part: "volts" }),
  circle(600, 210, 40, "V", { part: "volts" }),
];

/** The circuit of an LVDT, with its secondaries against each other. */
const circuit = [
  lvdt(),
  text(580, 210, "V_o", { part: "out", tone: "action", at: "start" }),
  arrow(592, 185, 592, 60, { part: "out", tone: "action" }),
  arrow(592, 235, 592, 360, { part: "out", tone: "action" }),
];

/** Output against input, once while it grows and once while it falls. */
const loop = graph({
  at: [80, 50, 520, 300],
  x: [0, 1],
  y: [0, 1],
  xName: "input",
  yName: "output",
  curves: [
    { f: (x) => x - 0.55 * x * (1 - x), part: "up" },
    { f: (x) => x + 0.55 * x * (1 - x), part: "down", tone: "action" },
  ],
});

/** Four readings of the same thing beside its true value. */
const readings = (y: number, all: number[], part: string) => [
  line(60, y, 620, y, { part }),
  line(400, y - 26, 400, y + 26, { part: `${part} true`, dashed: true }),
  all.map((x) => dot(x, y, { part, tone: "action" })),
];

const lesson: Lesson = {
  id: "sensors-transducers",
  course: "MTE 1101",
  title: "Sensors, transducers and the LVDT",
  topics: ["Introduction to sensors and transducers", "Sensor terminologies"],
  asked:
    "Every final of the bank (2021, 2023, 2024) has a part of 2 to 4 marks: sensor against transducer, how an LVDT works with its three cases, or terms such as hysteresis and repeatability.",
  recap: "write",
  stages: {
    mic: {
      label:
        "A microphone cut through. Sound pushes a diaphragm. It carries a coil that moves in the gap of a magnet, and a meter shows the voltage of the coil.",
      draw: microphone,
    },
    compare: {
      head: ["", "Sensor", "Transducer"],
      rows: [
        ["Job", "detects a quantity", "changes the form of energy"],
        ["Output", "any readable signal", "another form of energy"],
        ["Place", "input side", "input or output side"],
        ["Example", "thermistor, bimetal strip", "microphone, loudspeaker"],
      ],
    },
    cut: {
      label:
        "An LVDT cut along its tube: the primary coil in the middle, the secondary S1 left and S2 right, and an iron core on a rod inside. Bars show the two voltages.",
      draw: lvdtCut,
    },
    circuit: {
      label:
        "The LVDT as a circuit. The primary has an AC supply. The two secondaries are joined against each other, and the output is their difference.",
      draw: circuit,
    },
    cases: {
      head: ["Core", "Voltages", "Output"],
      rows: [
        ["at the null", "$V_1 = V_2$", "zero"],
        ["towards $S_1$", "$V_1 > V_2$", "in phase with $V_1$ (+)"],
        ["towards $S_2$", "$V_2 > V_1$", "opposite phase (−)"],
      ],
    },
    terms: {
      head: ["Term", "Meaning"],
      rows: [
        ["Range, span", "limits, and their difference"],
        ["Error", "shown value − true value"],
        ["Accuracy", "near to the true value"],
        ["Dead band", "input moves, output not"],
        ["Drift", "output wanders with time"],
        ["Disturbance", "an unwanted input"],
      ],
    },
    loop: {
      label:
        "Output against input. The curve of the falling input lies above the curve of the rising input, and both meet at the ends.",
      draw: [
        loop,
        arrow(423, 189, 454, 167, { part: "up" }),
        arrow(236, 225, 205, 248, { part: "down", tone: "action" }),
        text(470, 290, "going up", { part: "up" }),
        text(210, 108, "going down", { part: "down", tone: "action" }),
        line(340, 159, 340, 241, { part: "gap", dashed: true }),
        dot(340, 159, { part: "gap" }),
        dot(340, 241, { part: "gap" }),
      ],
    },
    repeat: {
      label:
        "Two lines with four readings each and the true value. Above, the readings lie together, but far from the true value. Below, they are spread around it.",
      draw: [
        text(400, 40, "true value", { part: "close wide" }),
        readings(110, [212, 224, 234, 246], "close"),
        text(340, 180, "repeatable, not accurate", { part: "close" }),
        readings(280, [270, 350, 452, 530], "wide"),
        text(340, 350, "not repeatable", { part: "wide" }),
      ],
    },
    response: {
      label:
        "The input jumps up at once. The output climbs slowly and reaches 95 percent of its final value after the response time.",
      draw: [
        graph({
          at: [80, 60, 520, 290],
          x: [0, 6],
          y: [0, 1.15],
          xName: "time",
          yName: "output",
          curves: [
            { f: (t) => 1 - Math.exp(-t), tone: "action", part: "answer" },
            { f: () => 1, dashed: true, part: "final" },
          ],
          yMarks: [[1, "1"]],
        }),
        line(340, 110, 340, 350, { part: "time", dashed: true }),
        dot(340, 110, { part: "time", tone: "action" }),
        text(370, 150, "95 %", { part: "time", tone: "action", at: "start" }),
        arrow(210, 300, 84, 300, { part: "time" }),
        arrow(210, 300, 336, 300, { part: "time" }),
        text(228, 268, "response time", { part: "time" }),
      ],
    },
    write: {
      steps: [
        "Sensor: detects a quantity. Transducer: changes the form of energy",
        "LVDT: primary in the middle, two equal secondaries against each other, iron core",
        "$V_o = V_1 - V_2$, with the three cases of the core",
        "Hysteresis: up and down give different outputs",
        "Repeatability: same input, same output. Response time: up to 95 %",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "Sensing and changing",
      lines: [
        {
          say: "Look into a microphone. Sound pushes on a thin diaphragm, and it moves.",
          cue: "mic:sound,diaphragm",
        },
        {
          say: "The diaphragm carries a coil inside a magnet. When the coil moves, a voltage appears in it.",
          cue: "mic:coil,magnet,volts",
        },
        {
          say: "A sensor detects a quantity and answers with a signal. A transducer changes one form of energy into another.",
          cue: "compare:1",
        },
        {
          say: "Here, sound becomes electricity, so a microphone is a transducer that senses.",
          cue: "mic",
        },
        {
          say: "A loudspeaker does the opposite. It is a transducer too, but it senses nothing. It stands at the output.",
          cue: "compare",
        },
      ],
      stop: {
        question: "Which one is a transducer, but not a sensor?",
        choices: [
          "A thermocouple",
          "A strain gauge",
          "A loudspeaker",
          "A microphone",
        ],
        answer: 2,
        because:
          "A loudspeaker changes electrical energy into sound, but it measures nothing. The other three all detect a quantity.",
      },
    },
    {
      id: "lvdt",
      title: "Inside an LVDT",
      lines: [
        {
          say: "Exams like one sensor most: the LVDT, the linear variable differential transformer. It measures displacement.",
          cue: "cut:null,case,one,two,primary",
        },
        {
          say: "The primary coil sits in the middle of a tube, on an AC supply. Two equal secondary coils sit on its sides.",
          cue: "cut:primary,one,two",
        },
        {
          say: "A soft iron core slides inside, on a rod from the moving object. It carries the flux of the primary to both secondaries.",
          cue: "cut:null",
        },
        {
          say: "The secondaries are joined against each other. So the output is the difference of their voltages.",
          cue: "circuit:one,two,out",
          formula: "V_o = V_1 - V_2",
        },
      ],
    },
    {
      id: "cases",
      title: "The three cases",
      lines: [
        {
          say: "Case one: the core is in the middle, at the null. Both coils get the same flux, so the output is zero.",
          cue: "cut:null,one,two",
          formula: "V_1 = V_2, \\quad V_o = 0",
        },
        {
          say: "Case two: the core moves towards S one. That coil gets more flux, and the output is positive.",
          text: "Case two: the core moves towards $S_1$. That coil gets more flux, and the output is positive.",
          cue: "cut:left,one",
          formula: "V_1 > V_2, \\quad V_o > 0",
        },
        {
          say: "Case three: it moves towards S two. Now the other voltage wins, and the output turns around, by half a wave.",
          text: "Case three: it moves towards $S_2$. Now the other voltage wins, and the output turns around, by half a wave (180°).",
          cue: "cut:right,two",
          formula: "V_1 < V_2, \\quad V_o < 0",
        },
        {
          say: "So the size tells how far, and the phase tells which way. The core touches nothing, so there is almost no friction or wear.",
          cue: "cases",
          formula: "",
        },
      ],
      stop: {
        question:
          "The core of an LVDT moves from 2 mm left of the null to 2 mm right of it. What happens to the output?",
        say: "The core of an LVDT moves from two millimetres left of the null to two millimetres right of it. What happens to the output?",
        choices: [
          "It stays exactly the same",
          "Same size, but the phase is opposite",
          "It becomes twice as big",
          "It becomes zero and stays there",
        ],
        answer: 1,
        because:
          "Both places are equally far from the null, so the size is equal. The other secondary is now the stronger one, so the phase turns by 180°.",
      },
    },
    {
      id: "terms",
      title: "Words for good and bad sensors",
      lines: [
        {
          say: "A sensor for two to twelve bar has this range, and a span of ten. Its error is the shown value minus the true one.",
          cue: "terms:3",
        },
        {
          say: "Load a sensor step by step, then unload it. For the same input it may now show more. This gap is the hysteresis error.",
          cue: "loop:up,down,gap",
          formula:
            "\\dfrac{\\text{largest gap}}{\\text{full scale output}} \\times 100\\,\\%",
        },
        {
          say: "Repeatability: the same input, many times, gives the same output. That can still be wrong each time.",
          cue: "repeat:close,true",
          formula: "",
        },
        {
          say: "Response time: after a sudden change, how long until the output reaches a stated part of its end, such as ninety five percent.",
          cue: "response:time,answer",
        },
        {
          say: "And a disturbance is an input nobody wanted, like wind on a weighing scale.",
          cue: "terms:6",
        },
      ],
      stop: {
        question:
          "A scale always shows 0.3 kg too much, each time the same. How do you describe it?",
        say: "A scale always shows zero point three kilograms too much, each time the same. How do you describe it?",
        choices: [
          "Accurate, but not repeatable",
          "It has a large hysteresis",
          "Repeatable, but not accurate",
          "It has a slow response",
        ],
        answer: 2,
        because:
          "The readings agree with each other, but not with the true value. Such an error can be taken away by setting the zero again.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define both words, then compare them in a table with examples.",
          cue: "write:1",
        },
        {
          say: "For the LVDT, draw the primary, the two secondaries against each other, and the core.",
          cue: "write:2",
        },
        {
          say: "Give the output as a difference, and go through the three cases.",
          cue: "write:3",
        },
        {
          say: "For a term, write one clear sentence, and add a small graph or an example.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const low = rand.of([10, 20, 50]);
    const high = rand.of([200, 250, 400]);
    const real = rand.of([40, 60, 80]);
    const off = rand.of([-3, -2, 1.5, 2.5]);
    const scale = rand.of([5, 8, 10]);
    const up = rand.of([2.4, 3.1, 3.6]);
    const gap = rand.of([0.1, 0.2, 0.3]);
    const v1 = rand.of([1.2, 1.5, 1.8]);
    const less = rand.of([0.2, 0.4, 0.5]);
    return [
      number(
        `A load cell measures forces from ${low} N to ${high} N. How big is its span?`,
        high - low,
        "N",
        `The range is ${low} N to ${high} N. The span is their difference, $${high} - ${low} = ${high - low}$ N.`,
        0.5,
      ),
      number(
        `A thermometer shows ${tidy(real + off)} °C, and the true temperature is ${real} °C. What is its error, with the sign?`,
        off,
        "°C",
        `Error = shown value − true value $= ${tidy(real + off)} - ${real} = ${off}$ °C.`,
      ),
      number(
        `A pressure sensor has a full scale output of ${scale} V. At the same pressure it gives ${up} V while the pressure grows and ${tidy(up + gap)} V while it falls. This is the largest gap. How big is the hysteresis error, in % of full scale?`,
        (gap / scale) * 100,
        "%",
        `$\\dfrac{${tidy(up + gap)} - ${up}}{${scale}} \\times 100 = ${tidy((gap / scale) * 100)}$ %.`,
      ),
      number(
        `The secondaries of an LVDT are joined against each other, so that $V_o = V_1 - V_2$. With the core towards $S_2$, $V_1 = ${tidy(v1 - less)}$ V and $V_2 = ${v1}$ V. What is $V_o$, with its sign?`,
        -less,
        "V",
        `$V_o = ${tidy(v1 - less)} - ${v1} = ${-less}$ V. The minus stands for the opposite phase, so the core is on the side of $S_2$.`,
      ),
      sort(
        rand,
        "Is it at the input or at the output of a system?",
        {
          "Input: it senses": ["Microphone", "Thermocouple", "LVDT"],
          "Output: it acts": ["Loudspeaker", "Electric motor"],
        },
        "All five are transducers, because they change the form of energy. Only the first three measure something.",
      ),
      choice(
        rand,
        "Why are the two secondaries of an LVDT joined against each other?",
        [
          "So that the output is zero in the middle and shows the direction",
          "So that the output is twice as big in the middle",
          "So that the primary needs no AC supply",
          "So that the core is pulled back to the middle",
        ],
        "The two equal voltages cancel at the null. On each side of it another coil wins, and the phase tells which one.",
      ),
      order(
        rand,
        "How does an LVDT turn a movement into a signal? Put the steps in order.",
        [
          "The AC in the primary makes a changing flux",
          "The object pushes the core towards one secondary",
          "That secondary gets more flux than the other one",
          "The two induced voltages are no longer equal",
          "Their difference appears at the output",
        ],
        "First there has to be flux. Then the core shares it out unevenly, and the output shows the difference.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Draw an LVDT with its circuit, and explain how it works. Describe the output for the three places of its core.",
      guide: [
        [
          1,
          "Drawing: primary coil with an AC supply, two equal secondaries $S_1$ and $S_2$ joined against each other, movable soft iron core",
        ],
        [
          1,
          "The primary makes a changing flux. The core leads it to the secondaries and induces $V_1$ and $V_2$. $V_o = V_1 - V_2$",
        ],
        [0.5, "At the null: equal flux, $V_1 = V_2$, so $V_o = 0$"],
        [0.5, "Towards $S_1$: $V_1 > V_2$, output in phase with $V_1$"],
        [0.5, "Towards $S_2$: $V_2 > V_1$, output of opposite phase"],
        [
          0.5,
          "The size is proportional to the displacement, and the phase gives its direction",
        ],
      ],
      figure: {
        label:
          "The circuit of an LVDT: primary, core, and two secondaries against each other.",
        draw: circuit,
      },
    }),
    () => ({
      ask: "Explain with one small sketch or example each: hysteresis error, repeatability, response time and disturbance.",
      guide: [
        [
          1,
          "Hysteresis error: the output for one input differs between a rising and a falling input. Largest gap over full scale output, in %",
        ],
        [
          1,
          "Repeatability: the same output for the same input, applied many times under the same conditions",
        ],
        [
          1,
          "Response time: from a sudden change of the input until the output reaches a stated part of its final value, such as 95 %",
        ],
        [
          1,
          "Disturbance: an unwanted input that changes the output, such as wind, vibration or a change of the supply voltage",
        ],
      ],
      figure: {
        label:
          "A hysteresis loop: the falling curve lies above the rising one.",
        draw: [
          loop,
          text(470, 290, "going up"),
          text(210, 108, "going down", { tone: "action" }),
        ],
      },
    }),
  ],
  past: {
    test: [],
    final: [
      "43807daa-276c-4008-807b-efd54fff329c",
      "d38f2c78-d87f-4101-bb0a-1b53c7f84ff3",
      "e94ad8c4-f186-40ed-9f74-f958f81c187f",
      "46b99139-5c4a-4c99-a99a-0b1b71c0a6a0",
    ],
  },
};
export default lesson;
