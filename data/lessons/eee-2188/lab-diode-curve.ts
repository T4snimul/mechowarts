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
import { tidy } from "./parts-lab-eee";

/** Volts across a 1N4007 and across a germanium diode, for a current in mA. */
const silicon = (i: number) => 0.0467 * Math.log(i / 7e-6 + 1);
const germanium = (i: number) => 0.04 * Math.log(i / 2e-3 + 1) + 0.015 * i;
/** The same curves the other way round. */
const amps = (volts: (i: number) => number) => (v: number) => {
  let [low, high] = [0, 100];
  for (let n = 0; n < 40; n++) {
    const mid = (low + high) / 2;
    if (volts(mid) < v) low = mid;
    else high = mid;
  }
  return low;
};

const plot: Graph = {
  at: [80, 40, 530, 310],
  x: [0, 1],
  y: [0, 10.5],
  xName: "V_D (V)",
  yName: "I_D (mA)",
  xMarks: [
    [0.3, "0.3"],
    [0.6, "0.6"],
  ],
  yMarks: [
    [5, "5"],
    [10, "10"],
  ],
};
const at = placeIn(plot);
/** The readings of the table. */
const readings = [0.07, 0.48, 1.43, 4.38, 9.34];
const others = [0.29, 0.75, 1.7, 4.62, 9.52];

const circuit = (back: boolean): Draw => [
  battery(100, 90, 240, "V_S", { down: true, other: true, part: "supply" }),
  line(100, 90, 130, 90),
  source(130, 90, 130, back ? "µA" : "mA", { part: "amp", tone: "action" }),
  resistor(260, 90, 180, "1 kΩ", { part: "r" }),
  line(440, 90, 600, 90),
  line(100, 330, 600, 330),
  diode(460, 90, 240, "", { down: true, back, part: "diode" }),
  source(600, 90, 240, "V", { down: true, part: "volt", tone: "action" }),
  dot(460, 90, { part: "volt" }),
  dot(460, 330, { part: "volt" }),
  text(424, 178, back ? "band" : "", { part: "band", at: "end" }),
  text(424, 250, back ? "" : "band", { part: "band", at: "end" }),
  path(back ? "M100 90H600V330H100" : "M100 90H460V330H100", {
    part: "flow",
    only: true,
    moves: true,
  }),
];

const back = (left: number, low: number): Graph => ({
  at: [left, 50, 210, 270],
  x: [-11, 0],
  y: [low, 0],
  xMarks: [[-10, "−10 V"]],
});

const lesson: Lesson = {
  id: "lab-diode-curve",
  course: "EEE 2188",
  title: "The V-I curve of silicon and germanium diodes",
  topics: ["V-I characteristics of silicon and germanium diodes"],
  asked:
    "It is the second experiment of the present list. The reports of the 23 and 24 series did it with a silicon 1N4007 only, and that of the 24 series had to explain why the diode showed less than 0.5 V, and not 0.7 V.",
  recap: "board",
  stages: {
    forward: {
      label:
        "A supply, an ammeter, a resistor of one kilo ohm and a diode in one loop. The band of the diode is at the minus side. A voltmeter lies across the diode.",
      draw: circuit(false),
    },
    reverse: {
      label:
        "The same circuit with the diode turned round. Its band is now at the plus side, and the ammeter is in the microampere range.",
      draw: circuit(true),
    },
    steps: {
      steps: [
        "1 kΩ in series, the band to minus",
        "Supply at 0 V, then switch on",
        "Steps of 0.1 V up to 1 V, then bigger ones",
        "Each time: note $V_S$, $V_D$ and $I_D$",
        "Supply off. Turn the diode, take the µA range",
        "Steps of 2 V up to 10 V",
      ],
    },
    curve: {
      label:
        "Current against voltage in forward direction. The germanium curve rises from about 0.2 volts, the silicon curve from about 0.5 volts. The readings lie on both curves.",
      draw: [
        graph({
          ...plot,
          curves: [
            { f: amps(germanium), to: 0.55, part: "ge" },
            { f: amps(silicon), to: 0.72, part: "si", tone: "action" },
          ],
        }),
        others.map((i) => dot(...at(germanium(i), i), { part: "ge" })),
        readings.map((i) =>
          dot(...at(silicon(i), i), { part: "si", tone: "action" }),
        ),
        text(210, 120, "germanium", { part: "ge" }),
        text(470, 120, "silicon", { part: "si", tone: "action", at: "start" }),
        path(`M${at(0.7, 0).join(" ")}V60`, {
          part: "seven",
          only: true,
          dashed: true,
        }),
        text(at(0.72, 0)[0], 230, "0.7 V", {
          part: "seven",
          only: true,
          at: "start",
        }),
      ],
    },
    table: {
      head: ["$V_S$", "Si: V", "mA", "Ge: V", "mA"],
      rows: [
        ["0.5 V", "0.43", "0.07", "0.21", "0.29"],
        ["1 V", "0.52", "0.48", "0.25", "0.75"],
        ["2 V", "0.57", "1.43", "0.30", "1.70"],
        ["5 V", "0.62", "4.38", "0.38", "4.62"],
        ["10 V", "0.66", "9.34", "0.48", "9.52"],
      ],
    },
    leak: {
      label:
        "Two graphs of the reverse current. A germanium diode lets some tens of microamperes through. With silicon the meter shows a straight line to one microampere at 10 volts, which is the current of the voltmeter.",
      draw: [
        graph({
          ...back(60, -34),
          curves: [
            {
              f: (v) => -20 * (1 - Math.exp(v / 0.4)) + 0.8 * v,
              part: "ge",
              tone: "action",
            },
          ],
        }),
        text(176, 290, "−28 µA", { part: "ge" }),
        text(160, 372, "germanium", { part: "ge" }),
        graph({
          ...back(420, -1.7),
          curves: [{ f: (v) => v / 10, part: "si", tone: "action" }],
        }),
        text(516, 290, "−1 µA", { part: "si" }),
        text(520, 372, "silicon", { part: "si" }),
      ],
    },
    board: {
      points: [
        "Band = cathode, to minus for forward bias",
        "Knee: silicon near 0.6 V, germanium near 0.3 V",
        "$I = I_0(e^{V/\\eta V_T} - 1)$, $V_T$ = 26 mV",
        "Static $V/I$, dynamic $\\Delta V/\\Delta I$",
        "Germanium leaks more in reverse",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "What we do and why",
      lines: [
        {
          say: "A diode lets current through in one direction only. But even there it isn't free: it keeps some voltage for itself.",
          cue: "forward:diode,flow",
        },
        {
          say: "How much, and does it depend on the current? For this we measure pairs of voltage and current, and draw them.",
          cue: "forward:amp,volt",
        },
        {
          say: "The ammeter lies in series, and the voltmeter across the diode. The band of the diode, its cathode, goes to minus.",
          cue: "forward:amp,volt,band,diode",
        },
        {
          say: "The resistor is a must. Above the knee the diode hardly limits the current, so without the resistor it burns.",
          cue: "forward:r,flow",
          formula: "I_D = \\dfrac{V_S - V_D}{R}",
        },
      ],
    },
    {
      id: "forward",
      title: "Forward bias",
      lines: [
        {
          say: "Turn the supply to zero before you switch on. Then go up in small steps, because the interesting part lies below one volt.",
          cue: "steps:3",
          formula: "",
        },
        {
          say: "At first the supply rises and nothing flows. Then the current starts, and the voltage of the diode almost stops growing.",
          cue: "table:3",
        },
        {
          say: "Look at the last two rows. The current doubles, and the voltage grows by only four hundredths of a volt.",
          cue: "table:5",
        },
        {
          say: "Drawn as a curve, this is the knee. Silicon starts to conduct at about zero point six volts, germanium at about zero point three.",
          cue: "curve:si,ge",
        },
        {
          say: "Your silicon diode may only show half a volt. A one ampere diode at a few milliamperes is still at the foot of its curve.",
          cue: "curve:si,seven",
        },
      ],
      stop: {
        question:
          "A supply of 5 V drives a silicon diode through 1 kΩ. You measure 0.62 V on the diode. What is the current?",
        say: "A supply of five volts drives a silicon diode through one kilo ohm. You measure zero point six two volts on the diode. What is the current?",
        choices: ["0.62 mA", "5 mA", "4.38 mA", "5.62 mA"],
        answer: 2,
        because:
          "The resistor has the rest, $5 - 0.62 = 4.38$ V, and all current goes through it: $4.38\\text{ V}/1\\text{ kΩ} = 4.38$ mA.",
      },
    },
    {
      id: "values",
      title: "Two kinds of resistance",
      lines: [
        {
          say: "Voltage over current at one point is the static resistance. It falls when the current grows.",
          cue: "curve:si",
          formula: "R_D = \\dfrac{V_D}{I_D}",
        },
        {
          say: "The dynamic resistance is the slope between two points close together. It is much smaller, only a few ohms.",
          cue: "curve:si",
          formula:
            "r_d = \\dfrac{\\Delta V}{\\Delta I} = \\dfrac{0.66 - 0.62}{9.3 - 4.4} \\approx 8\\text{ Ω}",
        },
      ],
    },
    {
      id: "reverse",
      title: "Reverse bias",
      lines: [
        {
          say: "Switch off, turn the diode round, and take the microampere range. Now the diode has the whole supply voltage.",
          cue: "reverse:diode,band,amp",
          formula: "",
        },
        {
          say: "Germanium leaks a few tens of microamperes. Most of it is there already at one volt, and then it hardly grows.",
          cue: "leak:ge",
        },
        {
          say: "Silicon leaks far less than one microampere. An ordinary meter shows zero, and that is a good result.",
          cue: "reverse:amp,diode",
        },
        {
          say: "Does the current of silicon grow in a straight line with the voltage? Then you are measuring your voltmeter.",
          cue: "leak:si",
        },
        {
          say: "It lies beside the diode, and has ten mega ohms. Ten volts drive one microampere through it. Take it away, and read again.",
          cue: "reverse:volt,flow,amp",
          formula: "\\dfrac{10\\text{ V}}{10\\text{ MΩ}} = 1\\,\\mu\\text{A}",
        },
      ],
      stop: {
        question:
          "The supply is at 6 V, the voltmeter across the diode shows 6 V too, and the ammeter shows nothing. What do you check first?",
        say: "The supply is at six volts, the voltmeter across the diode shows six volts too, and the ammeter shows nothing. What do you check first?",
        choices: [
          "Whether the diode is in the wrong way round",
          "Whether the diode is shorted",
          "Whether the resistor is too small",
          "Whether the supply is too weak",
        ],
        answer: 0,
        because:
          "No current means no voltage on the resistor, so the diode has it all. It blocks, or it is broken. A shorted diode would show 0 V.",
      },
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Draw both circuits, and show which end of the diode is the cathode.",
          cue: "board:1",
        },
        {
          say: "Draw the curve with its knee, and give the equation behind it.",
          cue: "board:3",
        },
        {
          say: "Say how germanium differs: it starts earlier, but it leaks more and stands less heat. That is why most diodes are silicon.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const volts = rand.of([3, 4, 6, 9]);
    const vd = rand.of([0.58, 0.6, 0.62]);
    const kilo = rand.of([1, 2.2, 4.7]);
    const [v1, i1, v2, i2] = rand.of([
      [0.6, 2, 0.64, 6],
      [0.58, 1.5, 0.61, 3.5],
      [0.62, 4, 0.65, 8],
    ]);
    const still = rand.of([
      [0.52, 0.5],
      [0.6, 2.5],
      [0.64, 8],
    ]);
    const reverse = rand.of([5, 8, 12]);
    return [
      number(
        `A silicon diode lies in series with ${kilo} kΩ on a supply of ${volts} V. You measure ${vd} V across the diode. What is the current?`,
        (volts - vd) / kilo,
        "mA",
        `$(${volts} - ${vd})/${kilo} = ${tidy((volts - vd) / kilo)}$ mA. Volts over kilo ohms give milliamperes.`,
      ),
      number(
        `At one point of the curve you read ${still[0]} V and ${still[1]} mA. What is the static resistance?`,
        (still[0] / still[1]) * 1000,
        "Ω",
        `$${still[0]}\\text{ V}/${still[1]}\\text{ mA} = ${tidy((still[0] / still[1]) * 1000, 0)}$ Ω.`,
      ),
      number(
        `Two readings lie close together: ${v1} V at ${i1} mA, and ${v2} V at ${i2} mA. What is the dynamic resistance between them?`,
        ((v2 - v1) / (i2 - i1)) * 1000,
        "Ω",
        `$\\Delta V/\\Delta I = ${tidy((v2 - v1) * 1000, 0)}\\text{ mV}/${tidy(i2 - i1, 1)}\\text{ mA} = ${tidy(((v2 - v1) / (i2 - i1)) * 1000, 1)}$ Ω.`,
      ),
      number(
        `A silicon diode blocks ${reverse} V. A voltmeter of 10 MΩ lies across it, and the ammeter is in front of both. Which current does it show, when the diode itself leaks almost nothing?`,
        reverse / 10,
        "µA",
        `It is the current of the voltmeter: $${reverse}\\text{ V}/10\\text{ MΩ} = ${tidy(reverse / 10)}$ µA.`,
      ),
      sort(
        rand,
        "Silicon or germanium?",
        {
          Silicon: ["Knee near 0.6 V", "The diode in a 1N4007"],
          Germanium: ["Knee near 0.3 V", "Leaks tens of microamperes"],
        },
        "In germanium the electrons need less energy to get free. So it conducts earlier, but it also leaks more.",
      ),
      order(
        rand,
        "Put the work in order.",
        [
          "Find the band, and build the forward circuit",
          "Supply at 0 V, and switch on",
          "Raise it in small steps, and note V and I",
          "Switch off, and turn the diode round",
          "Raise it in steps of 2 V, in the µA range",
          "Draw both parts of the curve",
        ],
        "The supply starts at zero, and it is off whenever you change the circuit.",
      ),
      choice(
        rand,
        "With 15 kΩ in series and 2 V of supply, a silicon diode only shows 0.46 V. Why not 0.7 V?",
        [
          "The current is only 0.1 mA, at the foot of the curve",
          "The diode is a germanium diode by mistake",
          "The voltmeter lies in series with the diode",
          "The diode is connected the wrong way round",
        ],
        "$(2 - 0.46)/15\\text{ kΩ} \\approx 0.1$ mA. The voltage of a diode belongs to its current, and 0.7 V belongs to a much bigger one.",
      ),
    ];
  },
  viva: [
    {
      ask: "What is the knee voltage, or cut-in voltage?",
      say: "The forward voltage where the current starts to rise quickly. It is about 0.6 to 0.7 volts for silicon and 0.3 volts for germanium.",
    },
    {
      ask: "Why is there a resistor in the circuit?",
      say: "Above the knee a little more voltage makes a lot more current. The resistor limits it, so that the diode doesn’t burn.",
    },
    {
      ask: "Write the diode equation and explain its letters.",
      say: "$I = I_0(e^{V/\\eta V_T} - 1)$. $I_0$ is the reverse saturation current, $V_T$ is 26 mV at room temperature, and $\\eta$ lies between 1 and 2.",
    },
    {
      ask: "What happens inside the diode in forward bias?",
      say: "The supply works against the barrier, so the depletion layer gets thinner. Then the majority carriers can cross the junction.",
    },
    {
      ask: "Where does the reverse current come from?",
      say: "From minority carriers, which heat sets free all the time. That is why it hardly depends on the voltage, but a lot on the temperature.",
    },
    {
      ask: "Why does germanium leak more than silicon?",
      say: "Its energy gap is smaller, 0.67 eV against 1.1 eV. So heat makes many more free carriers in it.",
    },
    {
      ask: "What is the difference between static and dynamic resistance?",
      say: "Static is voltage over current at one point. Dynamic is a small change of voltage over the change of current, so it is the slope there.",
    },
    {
      ask: "What happens when the diode gets warmer?",
      say: "At the same current its voltage falls by about 2 millivolts for each degree, and the reverse current grows.",
    },
    {
      ask: "What do the numbers of the 1N4007 say?",
      say: "It carries 1 ampere on average, and blocks up to 1000 volts. At 10 volts in the lab it is far from breakdown.",
    },
    {
      ask: "Your diode showed 0.5 V and not 0.7 V. Why?",
      say: "The current was very small, less than a milliampere. The voltage depends on the current, and 0.7 volts belongs to a bigger one.",
    },
  ],
};
export default lesson;
