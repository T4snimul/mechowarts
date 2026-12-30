import {
  dot,
  graph,
  line,
  path,
  placeIn,
  resistor,
  source,
  text,
  type Draw,
  type Graph,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { battery, diode } from "../eee-2187/parts-diodes";
import { tidy, volt } from "./parts-lab-eee";

/** The volts of our Zener diode in reverse, for a current in mA. */
const holds = (i: number) => 4.55 + 0.17 * Math.log(i);
const curve: Graph = {
  at: [90, 40, 500, 330],
  x: [-6.4, 1.6],
  y: [-17, 11],
  xName: "V (V)",
  yName: "I (mA)",
  yMarks: [
    [10, "10"],
    [-15, "−15"],
  ],
};
const at = placeIn(curve);
const points = [0.97, 2.72, 6.65, 14.88];

const circuit = (load: boolean): Draw => [
  battery(80, 90, 240, "V_i", { down: true, other: true, part: "supply" }),
  resistor(80, 90, 230, "470 Ω", { part: "r" }),
  line(310, 90, load ? 470 : 590, 90),
  line(80, 330, 590, 330),
  diode(310, 90, 240, "", { down: true, back: true, zener: true, part: "z" }),
  text(274, 176, "band", { part: "z", at: "end" }),
  text(352, 210, "5.1 V", { part: "z", at: "start" }),
  dot(310, 90),
  dot(310, 330),
  load
    ? [
        source(470, 90, 120, "mA", { part: "meter", tone: "action" }),
        resistor(590, 90, 240, "R_L", { down: true, part: "load" }),
        path("M80 90H590V330H80", { part: "flowl", only: true, moves: true }),
      ]
    : source(590, 90, 240, "V", { down: true, part: "meter", tone: "action" }),
  path("M80 90H310V330H80", { part: "flow", only: true, moves: true }),
];

const lesson: Lesson = {
  id: "lab-zener",
  course: "EEE 2188",
  title: "The Zener diode: V-I curve and voltage regulation",
  topics: [
    "V-I characteristics of a Zener diode",
    "Zener diode as a voltage regulator",
  ],
  asked:
    "The 21, 23 and 24 series wrote reports on it, and it is on the present list. The reports hold two mistakes that a board notices at once: a wrong current of the Zener diode, and a wrong meaning of the word regulation.",
  recap: "board",
  stages: {
    circuit: {
      label:
        "A supply, a resistor of 470 ohms, and a Zener diode of 5.1 volts with its band at the plus side. A voltmeter lies across the diode.",
      draw: circuit(false),
    },
    curve: {
      label:
        "The whole curve. Forward, it is like any silicon diode, with 0.7 volts. In reverse nothing flows until about 4.5 volts. Then the current falls almost straight down near 5 volts.",
      draw: [
        graph({
          ...curve,
          curves: [
            {
              f: (v) => 10 * Math.exp((v - 0.7) / 0.05),
              from: -0.1,
              part: "forward",
            },
            {
              f: (v) => -Math.exp((-v - 4.55) / 0.17),
              from: -6.4,
              to: 0,
              part: "reverse",
              tone: "action",
            },
          ],
        }),
        points.map((i) =>
          dot(...at(-holds(i), -i), { part: "reverse", tone: "action" }),
        ),
        text(at(-5, 0)[0], at(0, 0)[1] - 26, "−5 V", {
          part: "reverse",
          tone: "action",
        }),
        text(at(-3, 0)[0], at(0, -9)[1], "breakdown", {
          part: "reverse",
          tone: "action",
        }),
        text(at(-2.4, 0)[0], at(0, 5)[1], "forward", { part: "forward" }),
        text(at(0.7, 0)[0] + 16, at(0, 7)[1], "0.7 V", {
          part: "forward",
          at: "start",
        }),
      ],
    },
    table: {
      head: ["$V_i$", "$V_Z$", "$V_R$", "$I_Z$"],
      rows: [
        ["3 V", "3.00 V", "0 V", "0 mA"],
        ["5 V", "4.54 V", "0.46 V", "1.0 mA"],
        ["6 V", "4.72 V", "1.28 V", "2.7 mA"],
        ["8 V", "4.87 V", "3.13 V", "6.7 mA"],
        ["12 V", "5.01 V", "6.99 V", "14.9 mA"],
      ],
    },
    regulator: {
      label:
        "The same circuit with a load beside the Zener diode, and an ammeter in the wire of the load.",
      draw: circuit(true),
    },
    loads: {
      head: ["$R_L$", "$I_L$", "$I_Z$", "$V_o$"],
      rows: [
        ["none", "0 mA", "14.9 mA", "5.01 V"],
        ["1 kΩ", "4.9 mA", "10.1 mA", "4.94 V"],
        ["470 Ω", "10.3 mA", "5.0 mA", "4.82 V"],
        ["330 Ω", "14.0 mA", "1.6 mA", "4.63 V"],
        ["220 Ω", "17.4 mA", "0 mA", "3.83 V"],
      ],
    },
    line: {
      label:
        "Output against input. Up to about 4.5 volts the output follows the input. Then it stays near 5 volts up to 12 volts.",
      draw: [
        graph({
          at: [110, 50, 480, 290],
          x: [0, 13],
          y: [0, 7],
          xName: "V_i",
          yName: "V_o",
          xMarks: [volt(5), volt(10)],
          yMarks: [volt(5)],
          curves: [
            { f: (v) => v, to: 4.3, part: "below" },
            {
              f: (v) => {
                let [low, high] = [0, v];
                for (let n = 0; n < 40; n++) {
                  const mid = (low + high) / 2;
                  if ((v - mid) / 0.47 > Math.exp((mid - 4.55) / 0.17))
                    low = mid;
                  else high = mid;
                }
                return low;
              },
              from: 4.3,
              part: "flat",
              tone: "action",
            },
          ],
        }),
        text(230, 170, "follows", { part: "below", at: "end" }),
        text(440, 100, "holds", { part: "flat", tone: "action" }),
      ],
    },
    board: {
      points: [
        "Works in reverse, band to plus, behind a resistor",
        "$I_Z = (V_i - V_Z)/R - I_L$",
        "Load regulation $(V_{NL} - V_{FL})/V_{FL}$",
        "Line regulation $\\Delta V_o/\\Delta V_i$",
        "$r_Z = \\Delta V_Z/\\Delta I_Z$, $P_Z = V_Z I_Z$",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "What we do and why",
      lines: [
        {
          say: "A normal diode breaks down at hundreds of volts, and should never get there. A Zener diode is made to work in breakdown.",
          cue: "curve:reverse",
        },
        {
          say: "There its voltage hardly changes, whatever the current does. So it can hold an output steady. First we measure this curve.",
          cue: "curve:reverse",
        },
        {
          say: "The band goes to plus this time. In forward direction it is only a common diode, and shows about zero point seven volts.",
          cue: "circuit:z,meter",
        },
      ],
    },
    {
      id: "curve",
      title: "The reverse curve",
      lines: [
        {
          say: "The resistor must be there. In breakdown nothing else limits the current.",
          cue: "circuit:r,flow",
        },
        {
          say: "Raise the supply slowly. At three volts the diode has it all, and no current flows.",
          cue: "table:1",
        },
        {
          say: "Near four and a half volts the current starts. This knee is round, so don't expect five point one at once.",
          cue: "table:3",
        },
        {
          say: "From eight to twelve volts the supply grows by four, but the diode by only fourteen hundredths of a volt.",
          cue: "table:5",
        },
        {
          say: "Get the current from the voltage on the resistor. One old report divides the voltage of the diode by the resistor, and that is wrong.",
          cue: "circuit:r",
          formula: "I_Z = \\dfrac{V_i - V_Z}{R}",
        },
      ],
      stop: {
        question:
          "The supply is at 9 V, the resistor has 470 Ω, and you read 4.9 V on the Zener diode. There is no load. What is its current?",
        say: "The supply is at nine volts, the resistor has four hundred seventy ohms, and you read four point nine volts on the Zener diode. There is no load. What is its current?",
        choices: ["10.4 mA", "8.7 mA", "19.1 mA", "4.9 mA"],
        answer: 1,
        because:
          "The resistor has $9 - 4.9 = 4.1$ V, and $4.1/470 = 8.7$ mA. The first answer divides 4.9 V by 470 Ω, as in that report.",
      },
    },
    {
      id: "values",
      title: "Slope and power",
      lines: [
        {
          say: "The slope in breakdown is the Zener resistance. The smaller it is, the better the diode holds.",
          cue: "table:5",
          formula:
            "r_Z = \\dfrac{5.01 - 4.87}{14.9 - 6.7} \\approx 17\\text{ Ω}",
        },
        {
          say: "Voltage times current heats the diode. This type may take one watt, and we are far below it.",
          cue: "circuit:z,flow",
          formula: "P_Z = 5.01 \\times 14.9\\text{ mA} = 75\\text{ mW}",
        },
      ],
    },
    {
      id: "regulator",
      title: "Now as a regulator",
      lines: [
        {
          say: "Put a load beside the diode. The resistor carries a current that hardly changes, and both branches share it.",
          cue: "regulator:r,z,load,meter",
          formula: "I_Z = I_R - I_L",
        },
        {
          say: "Fix the supply at twelve volts, and make the load heavier. The load takes more, the diode takes less, and the output stays.",
          cue: "loads:3",
        },
        {
          say: "But the diode can only give what it has. When its current reaches zero, it is out, and only a voltage divider is left.",
          cue: "loads:5",
          formula: "\\dfrac{220}{470 + 220} \\times 12 = 3.83\\text{ V}",
        },
        {
          say: "Then take the load off, and change only the supply. Below about five volts the output follows, and above it holds.",
          cue: "line:below,flat",
          formula: "",
        },
      ],
      stop: {
        question:
          "The supply is 12 V, the resistor has 470 Ω, and the output is 4.9 V. The load takes 9 mA. What is left for the Zener diode?",
        say: "The supply is twelve volts, the resistor has four hundred seventy ohms, and the output is four point nine volts. The load takes nine milliamperes. What is left for the Zener diode?",
        choices: ["15.1 mA", "9 mA", "6.1 mA", "1.4 mA"],
        answer: 2,
        because:
          "Through the resistor go $(12 - 4.9)/470 = 15.1$ mA. The load takes 9 mA of it, so 6.1 mA are left.",
      },
    },
    {
      id: "numbers",
      title: "What regulation means",
      lines: [
        {
          say: "Load regulation: how far the output falls from no load to full load. A good regulator has a small number.",
          cue: "loads:2",
          formula: "\\dfrac{5.01 - 4.94}{4.94} = 1.4\\%",
        },
        {
          say: "Line regulation: how much of a change at the input still comes through to the output.",
          cue: "line:flat",
          formula:
            "\\dfrac{\\Delta V_o}{\\Delta V_i} = \\dfrac{0.14}{4} = 3.5\\%",
        },
        {
          say: "Input minus output is no regulation at all. That is just the voltage on the resistor.",
          cue: "regulator:r",
          formula: "",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Draw the diode the right way round, and say what the resistor does.",
          cue: "board:1",
        },
        {
          say: "Explain where the current goes when the load changes, and when the diode stops working.",
          cue: "board:2",
        },
        {
          say: "Define both kinds of regulation, and know the limits: enough current to stay in breakdown, and not too much power.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const vz = rand.of([4.9, 5, 5.1]);
    const vi = rand.of([9, 10, 12, 15]);
    const r = rand.of([470, 560, 680]);
    const whole = ((vi - vz) / r) * 1000;
    const load = rand.of([2, 3, 4]);
    const [none, full] = rand.of([
      [5.1, 4.95],
      [5.08, 4.9],
      [5.2, 5.05],
    ]);
    const [i1, i2] = rand.of([
      [5, 15],
      [4, 12],
      [6, 18],
    ]);
    const milli = rand.of([90, 120, 180]);
    const heat = rand.of([20, 40, 60]);
    const small = rand.of([150, 220]);
    return [
      number(
        `A supply of ${vi} V feeds a Zener diode through ${r} Ω. You read ${vz} V on the diode, and there is no load. What is its current?`,
        whole,
        "mA",
        `$(${vi} - ${vz})/${r} = ${tidy(whole)}$ mA. The voltage on the resistor counts, not the one on the diode.`,
      ),
      number(
        `A Zener regulator has ${vi} V at the input, ${r} Ω in series, and ${vz} V at the output. The load takes ${load} mA. What is left for the Zener diode?`,
        whole - load,
        "mA",
        `The resistor carries ${tidy(whole)} mA, and the load takes ${load} mA: $${tidy(whole - load)}$ mA are left.`,
      ),
      number(
        `Without a load the output has ${none} V, with full load ${full} V. What is the load regulation?`,
        (100 * (none - full)) / full,
        "%",
        `$(${none} - ${full})/${full} = ${tidy((100 * (none - full)) / full)}$%.`,
        3,
      ),
      number(
        `In breakdown the current goes from ${i1} mA to ${i2} mA, and the voltage rises by ${milli} mV. What is the Zener resistance?`,
        milli / (i2 - i1),
        "Ω",
        `$\\Delta V/\\Delta I = ${milli}\\text{ mV}/${i2 - i1}\\text{ mA} = ${tidy(milli / (i2 - i1))}$ Ω.`,
      ),
      number(
        `A Zener diode of 5.1 V carries ${heat} mA. Which power heats it?`,
        5.1 * heat,
        "mW",
        `$5.1 \\times ${heat} = ${tidy(5.1 * heat)}$ mW.`,
      ),
      order(
        rand,
        "Measure the load regulation. In which order?",
        [
          "Build with the band to plus, and a resistor in series",
          "Set the supply, and leave it there",
          "Read the output without a load",
          "Connect the load, and read again",
          "Divide the difference by the output with load",
        ],
        "The input stays the same for load regulation. For line regulation it is the load that stays.",
      ),
      choice(
        rand,
        `A Zener regulator with 5.1 V has a supply of 12 V and 470 Ω in series. With a load of ${small} Ω the output is only ${tidy((12 * small) / (470 + small))} V. Why?`,
        [
          "The load takes the whole current, and the diode is out of breakdown",
          "The Zener diode is in the wrong way round",
          "The Zener diode is too hot",
          "The supply voltage is too high for this diode",
        ],
        `Without the diode the divider gives $12 \\times ${small}/(470 + ${small}) = ${tidy((12 * small) / (470 + small))}$ V. That is below 5.1 V, so the diode blocks. The wrong way round it would hold 0.7 V.`,
      ),
      sort(
        rand,
        "Line regulation or load regulation?",
        {
          Line: ["The supply changes", "The load stays the same"],
          Load: ["The load changes", "The supply stays the same"],
        },
        "The name says what changes. The output should stay the same in both.",
      ),
    ];
  },
  viva: [
    {
      ask: "Why is a Zener diode used in reverse?",
      say: "Because in reverse breakdown its voltage stays nearly the same over a wide range of current. In forward direction it is an ordinary diode.",
    },
    {
      ask: "What is the difference between Zener and avalanche breakdown?",
      say: "In a thin, highly doped junction the strong field pulls electrons out of their bonds: Zener, below about 5 volts. In a wider one, fast carriers knock others free: avalanche.",
    },
    {
      ask: "What does the series resistor do?",
      say: "It takes the difference between input and output, and limits the current. Without it the diode would burn.",
    },
    {
      ask: "What happens in the circuit when the load current rises?",
      say: "The current of the Zener diode falls by nearly the same amount. The current in the resistor stays, and so does the output.",
    },
    {
      ask: "When does the regulator stop working?",
      say: "When the input is too low or the load too heavy. Then the diode has no current left, and is out of breakdown.",
    },
    {
      ask: "When is the diode in most danger?",
      say: "Without a load and at the highest input. Then it carries the whole current alone.",
    },
    {
      ask: "Define load and line regulation.",
      say: "Load regulation is the fall of the output from no load to full load, divided by the output at full load. Line regulation is the change of the output over the change of the input.",
    },
    {
      ask: "The type 1N4733A has 5.1 V. Why did you read 4.8 V or 5.3 V?",
      say: "The 5.1 volts hold at 49 milliamperes, and with 5 percent to each side. At a few milliamperes the voltage is lower.",
    },
    {
      ask: "Your output is only 0.7 V. What is wrong?",
      say: "The diode is the wrong way round, so it conducts forward. The band must be at plus.",
    },
    {
      ask: "What is the Zener resistance, and should it be big or small?",
      say: "The change of its voltage over the change of its current in breakdown. It should be small, because then the output moves less.",
    },
  ],
};
export default lesson;
