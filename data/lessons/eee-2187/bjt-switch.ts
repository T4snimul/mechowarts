import {
  coil,
  dot,
  graph,
  ground,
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
import { diode, post, through, tidy } from "./parts-diodes";
import { bjt, collector, supply, switching } from "./parts-transistors";

/** Load and transistor as a contact, open or closed. */
const contact = (x: number, closed: boolean, part: string): Draw => [
  supply(x, 20, "12 V", { part }),
  resistor(x, 26, 124, "load", { down: true, other: true, part }),
  dot(x, 150, { part }),
  line(x, 150, x + 84, 150, { part }),
  post(x + 90, 150, { part }),
  text(x + 108, 150, "V_o", { part, at: "start", tone: "action" }),
  line(x, 150, x, 196, { part }),
  post(x, 202, { part }),
  path(closed ? `M${x} 208V276` : `M${x + 34} 218L${x} 276`, {
    part,
    tone: "action",
  }),
  post(x, 282, { part }),
  line(x, 288, x, 316, { part }),
  ground(x, 316, { part }),
  text(x, 384, closed ? "input high" : "input low", { part }),
  closed ? path(`M${x} 30V312`, { part: "flow", only: true, moves: true }) : [],
];

/** Twelve volts and 600 ohms: the line from 20 mA to 12 V. */
const plot: Graph = {
  at: [100, 50, 450, 290],
  x: [0, 13],
  y: [0, 25],
  xName: "V_{CE} (V)",
  yName: "I_C (mA)",
  yMarks: [[20, "20"]],
};
const at = placeIn(plot);

const frame = (top: number, high: number): Graph => ({
  at: [90, top, 520, 120],
  x: [0, 2],
  y: [0, high],
});
const steps = (low: number, high: number): [number, number][] => [
  [0, low],
  [0.5, low],
  [0.5, high],
  [1, high],
  [1, low],
  [1.5, low],
  [1.5, high],
  [2, high],
];

const relay: Draw = [
  switching("+12 V", "R_B", "").slice(0, 5),
  supply(430, 20, "+12 V", { part: "supply" }),
  line(430, 26, 430, 50, { part: "supply" }),
  coil(430, 50, 104, "relay", { down: true, other: true, part: "relay" }),
  dot(430, 50, { part: "diode" }),
  dot(430, 154, { part: "diode" }),
  path("M430 50H540M430 154H540", { part: "diode", tone: "action" }),
  diode(540, 50, 104, "", {
    down: true,
    back: true,
    part: "diode",
    tone: "action",
  }),
  bjt(394, 210, { part: "q" }),
  line(430, 266, 430, 356, { part: "q" }),
  ground(430, 356, { part: "q" }),
];

const lesson: Lesson = {
  id: "bjt-switch",
  course: "EEE 2187",
  title: "The BJT as a switch",
  topics: ["BJT as a switch and amplifier"],
  asked:
    "In the finals of 2015, 2018, 2019, 2021 and 2025, for 3 to 5 marks: show that a BJT is a switch, or design the inverter. No class test has asked it yet.",
  recap: "write",
  stages: {
    circuit: {
      label:
        "A transistor as a switch. The input goes through a resistor RB to the base. The load RC lies between plus 12 volts and the collector. The emitter is on ground, and the output is the collector.",
      draw: switching("+12 V", "R_B", "R_C"),
    },
    contacts: {
      label:
        "The transistor drawn as a contact. Left, with a low input it is open, and the output is at 12 volts. Right, with a high input it is closed, and the output is at ground.",
      draw: [contact(150, false, "open"), contact(480, true, "closed")],
    },
    waves: {
      label:
        "Two graphs with the same time. The input jumps between 0 and 5 volts. The output is at 12 volts while the input is at 0, and near 0 while the input is at 5 volts.",
      draw: [
        graph({ ...frame(40, 6), yName: "V_i", yMarks: [[5, "5"]] }),
        through(frame(40, 6), steps(0, 5), { part: "in", tone: "action" }),
        graph({
          ...frame(240, 14),
          yName: "V_o",
          yMarks: [[12, "12"]],
          xName: "t",
        }),
        through(frame(240, 14), steps(12, 0.2), {
          part: "out",
          tone: "action",
        }),
      ],
    },
    line: {
      label:
        "A load line from 20 milliamperes to 12 volts. The switch uses its two ends: cutoff at 12 volts with no current, and saturation at about 0.2 volts with 20 milliamperes. An amplifier uses the middle.",
      draw: [
        graph({
          ...plot,
          curves: [
            { f: collector(20), part: "curve" },
            { f: collector(10), part: "curve" },
            {
              f: (v) => 20 - v / 0.6,
              to: 12,
              part: "line",
              tone: "action" as const,
            },
          ],
        }),
        dot(...at(0.3, 19.5), { part: "on" }),
        text(150, at(0, 23.2)[1], "saturation", { part: "on", at: "start" }),
        dot(...at(12, 0), { part: "off" }),
        text(at(12, 0)[0] + 6, at(0, 2.8)[1], "cutoff", {
          part: "off",
          at: "start",
        }),
        dot(...at(6, 10), { part: "middle" }),
        text(at(6, 0)[0] + 18, at(0, 12.6)[1], "amplifier", {
          part: "middle",
          at: "start",
        }),
      ],
    },
    compare: {
      head: ["", "Switch", "Amplifier"],
      rows: [
        ["Region", "cutoff and saturation", "active"],
        ["Input", "large, on or off", "a small wave"],
        ["Output", "two levels", "a bigger copy"],
        ["Heat", "little", "more"],
      ],
    },
    relay: {
      label:
        "The same switch with a relay coil as its load. A diode lies beside the coil and points up, to the supply.",
      draw: relay,
    },
    write: {
      steps: [
        "The circuit, with the load at the collector",
        "Low input: $I_B = 0$, cutoff, $V_o = V_{CC}$",
        "High input: saturation, $V_o \\approx 0$",
        "The load line, with both ends marked",
        "Design: $R_C = \\frac{V_{CC}}{I_{Csat}}$, $I_B > \\frac{I_{Csat}}{\\beta}$, $R_B = \\frac{V_i - 0.7}{I_B}$",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "A contact that never touches",
      lines: [
        {
          say: "A sensor or a small computer gives hardly any current. A transistor lets this small current switch a much bigger one.",
          cue: "circuit:small,big,q",
        },
        {
          say: "The load stands at the collector. The emitter is on ground, and a resistor leads the input to the base.",
          cue: "circuit:in,rb,rc,ground",
        },
        {
          say: "With a low input no base current flows, so no collector current flows either. The transistor is cut off. It is an open switch.",
          cue: "contacts:open",
          formula: "I_C = 0 \\quad V_o = V_{CC} = 12\\text{ V}",
        },
        {
          say: "With a high input, a lot of base current drives it into saturation. Now it is a closed switch, and the output is almost at ground.",
          cue: "contacts:closed,flow",
          formula: "V_o = V_{CE(sat)} \\approx 0.2\\text{ V}",
        },
        {
          say: "So high goes in and low comes out, and the other way around. That is an inverter, also called a not gate.",
          cue: "waves",
          formula: "",
        },
      ],
    },
    {
      id: "line",
      title: "On the load line",
      lines: [
        {
          say: "On the load line a switch only uses the two ends. One end has a voltage but no current. The other has a current but hardly any voltage.",
          cue: "line:line,on,off",
        },
        {
          say: "Heat is voltage times current, so at both ends the transistor stays cool. In the middle it would get hot.",
          cue: "line:line,middle",
          formula: "P = V_{CE}I_C",
        },
        {
          say: "An amplifier stays there all the time. A small signal moves it a little up and down, and it may never reach an end.",
          cue: "line:line,middle",
          formula: "",
        },
        {
          say: "These are the differences. A paper can ask for both in one question.",
          cue: "compare",
        },
      ],
      stop: {
        question:
          "A lamp glows only weakly, and its switching transistor gets hot. What is wrong?",
        choices: [
          "The base current is too small, so it doesn't saturate",
          "The base current is too large, so it saturates",
          "The transistor is in cutoff",
          "The load resistance is too large",
        ],
        answer: 0,
        because:
          "It is stuck in the active region. There it has a voltage and a current at once, and that makes heat. A smaller $R_B$ helps.",
      },
    },
    {
      id: "design",
      title: "Design one",
      lines: [
        {
          say: "The supply is twelve volts, the load needs twenty milliamperes, and the input gives five volts. Start at the collector.",
          cue: "circuit:supply,rc,big",
          formula:
            "R_C = \\dfrac{V_{CC}}{I_{Csat}} = \\dfrac{12}{20\\text{ mA}} = 600\\text{ Ω}",
        },
        {
          say: "At the edge of saturation, the base needs this current over beta. Let beta be one hundred.",
          cue: "circuit:small,q",
          formula:
            "\\dfrac{I_{Csat}}{\\beta} = \\dfrac{20}{100} = 0.2\\text{ mA}",
        },
        {
          say: "Take more than that, here one and a half times. Then a transistor with a lower beta saturates too.",
          cue: "circuit:small,q",
          formula: "I_B = 1.5 \\times 0.2 = 0.3\\text{ mA}",
        },
        {
          say: "The input voltage, minus zero point seven volts, is across the base resistor.",
          cue: "circuit:in,rb,small",
          formula: "R_B = \\dfrac{5 - 0.7}{0.3\\text{ mA}} = 14.3\\text{ kΩ}",
        },
        {
          say: "That is not a common value. Take a smaller one, such as twelve kilo ohms. Then more base current flows, and you are safe.",
          cue: "circuit:rb,small",
          formula: "I_B = \\dfrac{4.3}{12\\text{ kΩ}} = 0.36\\text{ mA}",
        },
        {
          say: "A relay as the load needs one more part. Its coil makes a high voltage when you switch off. A diode beside it keeps the transistor alive.",
          cue: "relay:relay,diode",
          formula: "",
        },
      ],
      stop: {
        question:
          "$V_i$ = 5 V, $R_B$ = 43 kΩ and $\\beta$ = 150. The load would need 20 mA in saturation. Does the transistor saturate?",
        say: "The input is five volts, the base resistor is forty three kilo ohms, and beta is a hundred and fifty. The load would need twenty milliamperes in saturation. Does the transistor saturate?",
        choices: [
          "Yes, because $V_i$ is above 0.7 V",
          "Yes, $\\beta I_B$ is 17.4 mA",
          "No, $V_i$ is too low to turn it on",
          "No, $\\beta I_B$ is only 15 mA",
        ],
        answer: 3,
        because:
          "$I_B = 4.3/43 = 0.1$ mA, so $\\beta I_B = 15$ mA. That is less than 20 mA, so it is in the active region.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw the circuit with the load at the collector.",
          cue: "write:1",
        },
        {
          say: "Explain a low input, and then a high one. Give the region and the output for each.",
          cue: "write:3",
        },
        {
          say: "Draw the load line, and mark both ends.",
          cue: "write:4",
        },
        {
          say: "To design one, go from the collector to the base: first R C, then the base current, then R B.",
          text: "To design one, go from the collector to the base: first $R_C$, then the base current, then $R_B$.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const volts = rand.of([6, 9, 12, 24]);
    const most = rand.of([10, 15, 30, 60]);
    const beta = rand.of([50, 80, 120, 200]);
    const more = rand.of([1.2, 1.5, 2]);
    const input = rand.of([3.3, 5, 10]);
    const need = rand.of([0.2, 0.25, 0.4]);
    const rb = rand.of([10, 22, 47]);
    const gain = rand.of([100, 200]);
    const flows = (gain * 4.3) / rb;
    const on = flows > 25;
    return [
      number(
        `A switch on ${volts} V shall carry ${most} mA when it is on. How big is $R_C$, in Ω? Take $V_{CE(sat)}$ as 0.`,
        (1000 * volts) / most,
        "Ω",
        `$R_C = \\dfrac{V_{CC}}{I_{Csat}} = \\dfrac{${volts}}{${most}\\text{ mA}} = ${tidy((1000 * volts) / most, 0)}$ Ω.`,
      ),
      number(
        `A transistor with $\\beta$ = ${beta} switches ${most} mA. Its base shall get ${tidy(more * 100, 0)}% of the current at the edge of saturation. How big is $I_B$, in mA?`,
        (more * most) / beta,
        "mA",
        `$\\dfrac{I_{Csat}}{\\beta} = \\dfrac{${most}}{${beta}} = ${tidy(most / beta, 3)}$ mA. Times ${more} that is ${tidy((more * most) / beta, 3)} mA.`,
      ),
      number(
        `The input of a silicon transistor switch is at ${input} V, and $I_B$ shall be ${need} mA. How big is $R_B$, in kΩ?`,
        (input - 0.7) / need,
        "kΩ",
        `$R_B = \\dfrac{V_i - 0.7}{I_B} = \\dfrac{${input} - 0.7}{${need}\\text{ mA}} = ${tidy((input - 0.7) / need, 1)}$ kΩ.`,
      ),
      choice(
        rand,
        `$V_i$ = 5 V, $R_B$ = ${rb} kΩ, $\\beta$ = ${gain}, silicon. In saturation the load would take 25 mA. In which region is the transistor?`,
        [
          on
            ? `Saturation, since $\\beta I_B$ is above 25 mA`
            : `Active, since $\\beta I_B$ is below 25 mA`,
          on
            ? `Active, since $\\beta I_B$ is above 25 mA`
            : `Saturation, since $\\beta I_B$ is below 25 mA`,
          "Cutoff, since the emitter is on ground",
        ],
        `$I_B = 4.3/${rb} = ${tidy(4.3 / rb, 3)}$ mA, so $\\beta I_B = ${tidy(flows, 1)}$ mA. ${on ? "More than 25 mA can't flow, so it is saturated." : "That is less than the load would take, so the switch isn't fully on."}`,
      ),
      sort(
        rand,
        "Switch or amplifier?",
        {
          Switch: ["Jumps between the ends of the load line", "A NOT gate"],
          Amplifier: [
            "Q lies in the middle of the load line",
            "Must never reach saturation",
          ],
        },
        "A switch wants to be fully on or fully off. An amplifier needs room on both sides of Q.",
      ),
      order(
        rand,
        "How do you design a transistor switch?",
        [
          "Take the current that the load needs",
          "Divide it by the lowest $\\beta$ of the transistor",
          "Take a base current that is well above that",
          "Find $R_B$ from the input voltage minus 0.7 V",
          "Take a standard resistor that is not bigger",
        ],
        "Each step makes sure that enough base current flows, also with a bad transistor.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [volts, most] = rand.of([
        [9, 15],
        [12, 30],
        [15, 25],
      ]);
      const beta = rand.of([80, 100, 125]);
      const share = rand.of([1.5, 2]);
      const least = most / beta;
      const ib = share * least;
      const rb = (5 - 0.7) / ib;
      return {
        ask: `Design the inverter for $I_{Csat}$ = ${most} mA. The supply is ${volts} V, the input jumps between 0 and 5 V, and $\\beta$ = ${beta}. Let $I_B$ be ${share * 100}% of its value at the edge of saturation. Explain the output for both inputs.`,
        guide: [
          [
            1,
            `$R_C = \\dfrac{V_{CC}}{I_{Csat}} = \\dfrac{${volts}}{${most}\\text{ mA}} = ${tidy((1000 * volts) / most, 0)}$ Ω`,
          ],
          [
            1,
            `Edge of saturation: $\\dfrac{${most}}{${beta}} = ${tidy(least, 4)}$ mA, so $I_B = ${tidy(ib, 4)}$ mA`,
          ],
          [
            1,
            `$R_B = \\dfrac{5 - 0.7}{${tidy(ib, 4)}} = ${tidy(rb, 2)}$ kΩ, or the next smaller standard value`,
          ],
          [1, `Input 0 V: no base current, cutoff, the output is ${volts} V`],
          [1, "Input 5 V: saturation, the output is about 0.2 V"],
        ],
        figure: {
          label: `A transistor inverter on ${volts} volts, with RB at the base and RC at the collector.`,
          draw: switching(`+${volts} V`, "R_B", "R_C"),
        },
      };
    },
    () => ({
      ask: "Show with a circuit and a load line what a BJT does as a switch. How is that different from an amplifier?",
      guide: [
        [
          1,
          "The circuit: load at the collector, emitter on ground, resistor at the base",
        ],
        [
          1,
          "Open: no base current, cutoff, $V_{CE} = V_{CC}$. Closed: large base current, saturation, $V_{CE} \\approx 0.2$ V",
        ],
        [1, "The load line, with both ends marked"],
        [
          1,
          "An amplifier is biased in the middle, in the active region, and a small signal moves it around Q",
        ],
      ],
    }),
  ],
  past: {
    test: [],
    final: [
      "6768429c-327a-46c3-a1ed-7a3c3678a1a1",
      "13d86fcc-f7f5-4799-bf0d-4e7a76d0cd67",
      "e6cac1f9-e97f-4d73-a59b-90022064a5a5",
      "fda350a2-59de-4c13-8ed3-b2fba0ad63a3",
      "7bd5f872-ae49-42ee-b255-47fe7e1017d2",
    ],
  },
};
export default lesson;
