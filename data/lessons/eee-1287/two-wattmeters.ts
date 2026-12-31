import {
  arrow,
  box,
  circle,
  dot,
  graph,
  line,
  path,
  text,
  type Draw,
} from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { arc, load, phasor, tidy, wave, winding } from "./parts-eee1287-c";

const root = Math.sqrt(3);
const rad = (degrees: number) => (degrees * Math.PI) / 180;
const cos = (degrees: number) => Math.cos(rad(degrees));

/** Two wattmeters in the lines a and c, both with their voltage coil to b. */
const meters: Draw = [
  (["a", "b", "c"] as const).map((name, i) => {
    const y = [70, 205, 340][i];
    return [
      text(24, y, name, { part: name }),
      line(44, y, i === 1 ? 490 : 156, y, { part: name }),
      i === 1 ? [] : line(224, y, 490, y, { part: name }),
      arrow(350, y, 394, y, { part: `${name} current`, tone: "action" }),
      text(372, y - 32, `I_${name}`, {
        part: `${name} current`,
        tone: "action",
      }),
    ];
  }),
  circle(190, 70, 34, "W_1", { part: "w1", tone: "action" }),
  line(190, 104, 190, 205, { part: "w1", tone: "action" }),
  text(210, 150, "V_{ab}", { part: "w1", at: "start" }),
  circle(190, 340, 34, "W_2", { part: "w2", tone: "action" }),
  line(190, 306, 190, 205, { part: "w2", tone: "action" }),
  text(210, 260, "V_{cb}", { part: "w2", at: "start" }),
  dot(190, 205, { part: "w1 w2 b" }),
  text(136, 44, "±", { part: "w1", small: true }),
  text(136, 314, "±", { part: "w2", small: true }),
  box(490, 40, 160, 330, ["any", "load"], { part: "load" }),
];

/** The phasors of a load that lags by 50 degrees, sequence abc. */
const theta = 50;
const angles: Draw = [
  phasor(290, 215, 130, 0, "V_{an}", {
    part: "ref",
    tone: "soft",
    dashed: true,
  }),
  phasor(290, 215, 170, 30, "V_{ab}", { part: "one" }),
  phasor(290, 215, 120, -theta, "I_a", { part: "one", tone: "action" }),
  arc(290, 215, 66, -theta, 30, { part: "one", tone: "action" }),
  text(430, 262, "θ + 30°", { part: "one", at: "start", small: true }),
  phasor(290, 215, 170, 90, "V_{cb}", { part: "two" }),
  phasor(290, 215, 120, 120 - theta, "I_c", { part: "two", tone: "action" }),
  arc(290, 215, 90, 120 - theta, 90, { part: "two", tone: "action" }),
  text(265, 130, "θ − 30°", { part: "two", at: "end", small: true }),
  dot(290, 215),
];

const readings: Draw = graph({
  at: [50, 50, 580, 310],
  x: [-90, 90],
  y: [-0.6, 1.1],
  curves: [
    { f: (x) => cos(x + 30), part: "one", tone: "action" },
    { f: (x) => cos(x - 30), part: "two" },
  ],
});

const lesson: Lesson = {
  id: "two-wattmeters",
  course: "EEE 1287",
  title: "Three phase power with two wattmeters",
  topics: ["Measurement of power in three phase circuits"],
  asked:
    "In seven of the nine finals, for 3 to 6 marks: the proof that two wattmeters are enough, two readings from which you find power, reactive power and power factor, or once the readings of three wattmeters.",
  recap: "write",
  stages: {
    single: {
      label:
        "A wattmeter between a source and a load. Its current coil lies in the line, in series with the load. Its voltage coil goes from the line to the return wire, in parallel with the load.",
      draw: [
        wave([50, 330], [50, 100], { part: "source" }),
        line(50, 100, 170, 100, { part: "source" }),
        winding([170, 100], [290, 100], { part: "series", tone: "action" }),
        text(230, 50, "current coil", { part: "series", tone: "action" }),
        line(290, 100, 600, 100, { part: "load" }),
        load([600, 100], [600, 330], { part: "load" }),
        text(628, 215, "Z", { part: "load", at: "start" }),
        line(50, 330, 600, 330, { part: "source load" }),
        winding([330, 100], [330, 330], { part: "parallel", tone: "action" }),
        text(384, 215, "voltage coil", {
          part: "parallel",
          tone: "action",
          at: "start",
        }),
        dot(330, 100, { part: "parallel" }),
        dot(330, 330, { part: "parallel" }),
        path("M130 70H364V290H130z", { tone: "soft", dashed: true }),
        text(206, 260, "W", { tone: "soft" }),
      ],
    },
    meters: {
      label:
        "Three lines a, b and c go to a load. Wattmeter W1 has its current coil in line a and its voltage coil from a to b. Wattmeter W2 has its current coil in line c and its voltage coil from c to b.",
      draw: meters,
    },
    angles: {
      label:
        "Phasors of a balanced load. Vab is at 30 degrees and Ia is theta below zero, so the angle between them is theta plus 30. Vcb is at 90 degrees and Ic at 120 minus theta, so their angle is theta minus 30.",
      draw: angles,
    },
    readings: {
      label:
        "The two readings against the impedance angle, from minus 90 to 90 degrees. They cross at zero. W1 falls and is zero at 60 degrees. W2 is highest at 30 degrees and is zero at minus 60 degrees.",
      draw: [
        readings,
        text(130, 62, "W_1", { part: "one", tone: "action" }),
        text(550, 62, "W_2", { part: "two" }),
        text(630, 226, "θ", { small: true }),
        dot(533, 250.6, { part: "one", tone: "action" }),
        text(500, 280, "60°", { small: true, part: "one", tone: "action" }),
        dot(147, 250.6, { part: "two" }),
        text(190, 280, "−60°", { small: true, part: "two" }),
      ],
    },
    example: {
      points: [
        "$P_1 = 1000$ W and $P_2 = 3000$ W",
        "$P_T = 1000 + 3000 = 4000$ W",
        "$Q_T = \\sqrt3\\,(3000 - 1000) = 3464$ var",
        "$\\tan\\theta = \\dfrac{3464}{4000} = 0.866$, so $\\theta = 40.9^\\circ$",
        "$\\cos\\theta = 0.756$, lagging",
      ],
    },
    write: {
      steps: [
        "Circuit: $W_1$ in a, $W_2$ in c, both to b",
        "$i_b = -i_a - i_c$, so $p = v_{ab}i_a + v_{cb}i_c$",
        "$P_1 = V_LI_L\\cos(\\theta + 30^\\circ)$ and $P_2 = V_LI_L\\cos(\\theta - 30^\\circ)$",
        "$P_T = P_1 + P_2$ and $Q_T = \\sqrt3\\,(P_2 - P_1)$",
        "$\\tan\\theta = \\dfrac{\\sqrt3\\,(P_2 - P_1)}{P_1 + P_2}$",
      ],
    },
  },
  scenes: [
    {
      id: "single",
      title: "One wattmeter",
      lines: [
        {
          say: "A wattmeter has two coils. The current coil sits in series, so that the whole current of the load goes through it.",
          cue: "single:series",
        },
        {
          say: "It has few thick turns and almost no resistance. In parallel it would short the source.",
          cue: "single:series",
        },
        {
          say: "The voltage coil sits in parallel, to feel the whole voltage. It has many thin turns and a high resistance, so it takes very little current.",
          cue: "single:parallel",
        },
        {
          say: "The needle shows the average of voltage times current. The angle is the one between that voltage and that current.",
          cue: "single:series,parallel,load",
          formula: "P = VI\\cos(\\angle V-\\angle I)",
        },
      ],
    },
    {
      id: "proof",
      title: "Why two are enough",
      lines: [
        {
          say: "Put one wattmeter in line a, and one in line c. Both voltage coils go to line b, which has no wattmeter.",
          cue: "meters:w1,w2",
          formula: "",
        },
        {
          say: "The power of the load is the sum over the three phases.",
          cue: "meters:load,current",
          formula: "p = v_{an}i_a + v_{bn}i_b + v_{cn}i_c",
        },
        {
          say: "Without a neutral wire, the three currents add up to zero. So we can replace the one in line b.",
          cue: "meters:current,b",
          formula: "i_b = -i_a - i_c",
        },
        {
          say: "What is left has only two parts. And they are exactly what the two wattmeters measure.",
          cue: "meters:w1,w2,a,c",
          formula: "p = v_{ab}\\,i_a + v_{cb}\\,i_c",
        },
        {
          say: "Nowhere did we need a balanced load. So it holds for every load with three wires, star or delta.",
          cue: "meters:load,w1,w2",
          formula: "P_T = P_1 + P_2",
        },
      ],
      stop: {
        question:
          "An unbalanced star load has its neutral wire connected. Can two wattmeters measure its power?",
        choices: [
          "Yes, two wattmeters are always enough",
          "Yes, if both have the same reading",
          "No, because the currents no longer add up to zero",
          "No, because a star has no line voltage",
        ],
        answer: 2,
        because:
          "The neutral wire carries a current too, so $i_b \\neq -i_a - i_c$. With four wires you take three wattmeters.",
      },
    },
    {
      id: "balanced",
      title: "A balanced load tells more",
      lines: [
        {
          say: "Now let the load be balanced. V a b is thirty degrees ahead of V a n, and the current is theta behind it.",
          text: "Now let the load be balanced. $V_{ab}$ is thirty degrees ahead of $V_{an}$, and the current is $\\theta$ behind it.",
          cue: "angles:one,ref",
          formula: "P_1 = V_LI_L\\cos(\\theta+30^\\circ)",
        },
        {
          say: "V c b points straight up, and I c lies near it. Here the angle is theta minus thirty.",
          text: "$V_{cb}$ points straight up, and $I_c$ lies near it. Here the angle is $\\theta$ minus thirty.",
          cue: "angles:two",
          formula: "P_2 = V_LI_L\\cos(\\theta-30^\\circ)",
        },
        {
          say: "Add them for the power. The difference, times root three, gives the reactive power.",
          cue: "angles:one,two",
          formula:
            "\\begin{aligned}P_1+P_2&=\\sqrt3V_LI_L\\cos\\theta\\\\P_2-P_1&=V_LI_L\\sin\\theta\\end{aligned}",
        },
        {
          say: "Look at how both change with theta. With pure resistance they are equal.",
          cue: "readings:one,two",
          formula: "\\theta = 0:\\; P_1 = P_2",
        },
        {
          say: "At sixty degrees the first one stands at zero. Beyond that its needle pushes backwards. Swap its current leads, and count the reading as minus.",
          cue: "readings:one",
          formula: "\\theta > 60^\\circ:\\; P_1 < 0",
        },
      ],
      stop: {
        question:
          "$W_1$ (in line a) reads more than $W_2$ (in line c), with sequence $abc$. What is the load like?",
        say: "The wattmeter in line a reads more than the one in line c, with sequence a b c. What is the load like?",
        choices: [
          "Capacitive, because $Q$ is negative",
          "Inductive, because $Q$ is positive",
          "Purely resistive",
          "It has to be unbalanced",
        ],
        answer: 0,
        because:
          "$Q_T = \\sqrt3(P_2 - P_1)$ is negative, so the current leads. In the graph this is the left side.",
      },
    },
    {
      id: "example",
      title: "From readings to power factor",
      lines: [
        {
          say: "The usual question gives two readings, here one thousand and three thousand watts.",
          cue: "example:1",
          formula: "",
        },
        {
          say: "Add them for the total power. Each phase takes a third of it.",
          cue: "example:2",
        },
        {
          say: "Subtract, times root three, for the reactive power.",
          cue: "example:3",
        },
        {
          say: "Divide the two for the tangent of the angle. Then you have the power factor.",
          cue: "example:5",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw both wattmeters, with their voltage coils to line b.",
          cue: "write:1",
        },
        {
          say: "For the proof, take the current of line b out of the sum. That is all.",
          cue: "write:2",
        },
        {
          say: "For a balanced load, plus and minus thirty degrees.",
          cue: "write:3",
        },
        {
          say: "The sum gives the power, and the difference gives the reactive power.",
          cue: "write:4",
        },
        { say: "Both together give the angle.", cue: "write:5" },
      ],
    },
  ],
  practice: (rand) => {
    const [a, b] = rand.of([
      [800, 2000],
      [1200, 2600],
      [1500, 1900],
      [900, 3300],
    ] as const);
    const [neg, pos] = rand.of([
      [-300, 900],
      [-450, 1650],
      [-200, 1400],
    ] as const);
    const angle = rand.of([15, 20, 36.87, 45, 50]);
    const amps = rand.of([5, 8, 12]);
    const size = rand.of([10, 20, 25]);
    const lag = rand.of([30, 40, 45]);
    const current = 400 / root / size;
    const share = (Math.atan2(root * (b - a), a + b) * 180) / Math.PI;
    return [
      number(
        `Two wattmeters on a three wire load read ${neg} W and ${pos} W. How much power does the load take, in W?`,
        neg + pos,
        "W",
        `The sum counts, with the signs: $${neg} + ${pos} = ${neg + pos}$ W.`,
      ),
      number(
        `Two wattmeters on a balanced load read $P_1 = ${a}$ W and $P_2 = ${b}$ W. How big is the total reactive power, in var?`,
        root * (b - a),
        "var",
        `$Q_T = \\sqrt3\\,(P_2 - P_1) = 1.732 \\times ${b - a} = ${tidy(root * (b - a), 0)}$ var.`,
      ),
      number(
        `Two wattmeters on a balanced load read $P_1 = ${a}$ W and $P_2 = ${b}$ W. How big is the power factor?`,
        cos(share),
        "",
        `$\\tan\\theta = \\dfrac{\\sqrt3 \\times ${b - a}}{${a + b}} = ${tidy((root * (b - a)) / (a + b), 3)}$, so $\\theta = ${tidy(share, 1)}^\\circ$ and $\\cos\\theta = ${tidy(cos(share), 3)}$.`,
      ),
      number(
        `A balanced load takes ${amps} A from 400 V lines (sequence $abc$), with an impedance angle of +${angle}°. $W_1$ has its current coil in line a and its voltage coil from a to b. What does it read, in W?`,
        400 * amps * cos(angle + 30),
        "W",
        `$P_1 = V_LI_L\\cos(\\theta + 30^\\circ) = 400 \\times ${amps} \\times \\cos${tidy(angle + 30)}^\\circ = ${tidy(400 * amps * cos(angle + 30), 0)}$ W.`,
        3,
      ),
      number(
        `A balanced star load of ${size}∠${lag}° Ω per phase is connected to 400 V lines (sequence $abc$). $W_2$ has its current coil in line c and its voltage coil from c to b. What does it read, in W?`,
        400 * current * cos(lag - 30),
        "W",
        `$I_L = \\dfrac{400}{\\sqrt3 \\times ${size}} = ${tidy(current)}$ A, and $P_2 = 400 \\times ${tidy(current)} \\times \\cos(${lag}^\\circ - 30^\\circ) = ${tidy(400 * current * cos(lag - 30), 0)}$ W.`,
        3,
      ),
      choice(
        rand,
        "Two wattmeters measure a balanced inductive load. One of them reads zero. What is the power factor?",
        ["0.5", "0", "1", "0.866"],
        "$\\cos(\\theta + 30^\\circ) = 0$ needs $\\theta = 60^\\circ$, and $\\cos60^\\circ = 0.5$. The other wattmeter then shows the whole power.",
      ),
      sort(
        rand,
        "Current coil or voltage coil of a wattmeter?",
        {
          "Current coil": [
            "In series with the load",
            "Few thick turns",
            "Almost no resistance",
          ],
          "Voltage coil": [
            "In parallel with the load",
            "Many thin turns, high resistance",
          ],
        },
        "The current coil must not change the current, and the voltage coil must not take one.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Prove that two wattmeters measure the total average power of a three phase load with three wires, balanced or not. For a balanced load with sequence $abc$, show how they also give the reactive power.",
      guide: [
        [
          1,
          "Circuit: current coils in the lines a and c, and both voltage coils to line b",
        ],
        [
          1,
          "$p = v_{an}i_a + v_{bn}i_b + v_{cn}i_c$, and $i_b = -i_a - i_c$, because there is no neutral wire",
        ],
        [
          1,
          "$p = (v_{an} - v_{bn})i_a + (v_{cn} - v_{bn})i_c = v_{ab}i_a + v_{cb}i_c$. The averages are $P_1$ and $P_2$, so $P_T = P_1 + P_2$ for any load",
        ],
        [
          1,
          "Balanced: $P_1 = V_LI_L\\cos(\\theta + 30^\\circ)$ and $P_2 = V_LI_L\\cos(\\theta - 30^\\circ)$",
        ],
        [
          1,
          "$P_2 - P_1 = 2V_LI_L\\sin\\theta\\sin30^\\circ = V_LI_L\\sin\\theta$, so $Q_T = \\sqrt3V_LI_L\\sin\\theta = \\sqrt3(P_2 - P_1)$",
        ],
      ],
      figure: { label: "The two wattmeters in lines a and c.", draw: meters },
    }),
    (rand) => {
      const [p1, p2] = rand.of([
        [1200, 3000],
        [-400, 1900],
        [2100, 4500],
      ] as const);
      const total = p1 + p2;
      const reactive = root * (p2 - p1);
      const angle = (Math.atan2(reactive, total) * 180) / Math.PI;
      const pf = tidy(cos(angle), 3);
      const line = tidy(total / (root * 400 * pf));
      const size = tidy(400 / root / line);
      return {
        ask: `Two wattmeters on a balanced star load read $P_1 = ${p1}$ W (in line a) and $P_2 = ${p2}$ W (in line c). Both voltage coils go to line b, the sequence is $abc$, and the line voltage is 400 V. Find the total power, the total reactive power, the power factor and the impedance per phase. Is the load inductive or capacitive?`,
        guide: [
          [1, `$P_T = ${p1} + ${p2} = ${total}$ W`],
          [
            1,
            `$Q_T = \\sqrt3\\,(P_2 - P_1) = \\sqrt3 \\times ${p2 - p1} = ${tidy(reactive, 0)}$ var`,
          ],
          [
            1,
            `$\\tan\\theta = \\dfrac{${tidy(reactive, 0)}}{${total}} = ${tidy(reactive / total, 3)}$, so $\\theta = ${tidy(angle, 1)}^\\circ$ and the power factor is ${pf}`,
          ],
          [
            1,
            `$I_L = \\dfrac{P_T}{\\sqrt3V_L\\cos\\theta} = \\dfrac{${total}}{\\sqrt3 \\times 400 \\times ${pf}} = ${line}$ A`,
          ],
          [
            1,
            `$|Z| = \\dfrac{400/\\sqrt3}{${line}} = ${size}$ Ω, so $Z = ${size}\\angle${tidy(angle, 1)}^\\circ$ Ω`,
          ],
          [1, "$Q_T$ is positive, so the load is inductive"],
        ],
        figure: { label: "The two wattmeters in lines a and c.", draw: meters },
      };
    },
  ],
  past: {
    test: [],
    final: [
      "10b3811b-dac9-4198-8947-d8120f75f2c9",
      "023017ec-0242-4e5d-a41a-a8f6297528f0",
      "5eb7ddbf-e889-47b0-99b1-3f6ca8e3033b",
      "8cfe29cb-719f-419b-9eda-83666dfe3e86",
      "9a13e922-456d-43ce-85d2-e5d5a7e5629f",
      "ed8196b2-323e-4d3b-84d7-a4f20710db21",
    ],
  },
};
export default lesson;
