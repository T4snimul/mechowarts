import {
  arrow,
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
import { choice, number, order } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { battery, diode, post, tidy } from "./parts-diodes";

/** Small axes for one model, with its curve and its circuit below. */
const model = (
  x: number,
  part: string,
  name: string,
  curve: string,
  circuit: Draw,
): Draw => [
  arrow(x + 20, 190, x + 200, 190, { part }),
  arrow(x + 70, 230, x + 70, 25, { part }),
  text(x + 84, 22, "I", { part, small: true, at: "start" }),
  text(x + 205, 162, "V", { part, small: true, at: "end" }),
  path(curve, { part, tone: "action" }),
  circuit,
  text(x + 110, 394, name, { part }),
];

/** Supply, resistor and diode, and beside them the load line. */
const plot: Graph = {
  at: [370, 50, 270, 270],
  x: [0, 3.9],
  y: [0, 3.3],
  xName: "V_D",
  yName: "I_D",
  xMarks: [[0.7, "0.7"]],
  yMarks: [[3, "E/R"]],
};
const at = placeIn(plot);

/** Two diodes in a row from a supply to a resistor. */
const series = (second: "Ge" | "back"): Draw => [
  text(60, 55, "+9 V", { part: "supply" }),
  post(60, 110, { part: "supply" }),
  diode(66, 110, 170, "Si", { part: "first" }),
  diode(236, 110, 170, second === "back" ? "Si" : "Ge", {
    part: "second",
    back: second === "back",
    ...(second === "back" && { tone: "action" as const }),
  }),
  dot(406, 110),
  line(406, 110, 554, 110),
  post(560, 110),
  text(580, 110, "V_o", { at: "start", part: "out" }),
  resistor(406, 110, 200, "2 kΩ", { down: true, part: "load" }),
  ground(406, 310),
  path("M66 110H406V310", { part: "flow", only: true, moves: true }),
];

const parallel: Draw = [
  text(270, 20, "+6 V", { part: "supply" }),
  post(270, 55, { part: "supply" }),
  path("M270 61V85M170 85H370"),
  diode(170, 85, 110, "Si", { down: true, other: true, part: "si" }),
  diode(370, 85, 110, "Ge", { down: true, part: "ge", tone: "action" }),
  path("M170 195H524"),
  dot(270, 195),
  dot(370, 195),
  post(530, 195),
  text(550, 195, "V_o", { at: "start", part: "out" }),
  resistor(270, 195, 170, "1.9 kΩ", { down: true, part: "load" }),
  ground(270, 365),
  path("M270 61V85H370V195H270V365", {
    part: "flow",
    only: true,
    moves: true,
  }),
];

/** Two inputs and two diodes. `x` is the left end. */
const or: Draw = [
  text(20, 70, "E_1", { part: "or", at: "start" }),
  post(80, 70, { part: "or" }),
  diode(86, 70, 104, "", { part: "or" }),
  text(20, 150, "E_2", { part: "or", at: "start" }),
  post(80, 150, { part: "or" }),
  diode(86, 150, 104, "", { part: "or" }),
  path("M190 70V150H244", { part: "or" }),
  dot(190, 150, { part: "or" }),
  post(250, 150, { part: "or" }),
  text(266, 150, "V_o", { part: "or", at: "start" }),
  resistor(190, 150, 140, "R", { down: true, part: "or" }),
  ground(190, 290, { part: "or" }),
  text(180, 370, "OR", { part: "or", tone: "action" }),
];
const and: Draw = [
  text(370, 190, "E_1", { part: "and", at: "start" }),
  post(430, 190, { part: "and" }),
  diode(436, 190, 104, "", { part: "and", back: true }),
  text(370, 270, "E_2", { part: "and", at: "start" }),
  post(430, 270, { part: "and" }),
  diode(436, 270, 104, "", { part: "and", back: true }),
  path("M540 270V190H594", { part: "and" }),
  dot(540, 190, { part: "and" }),
  post(600, 190, { part: "and" }),
  text(616, 190, "V_o", { part: "and", at: "start" }),
  post(540, 54, { part: "and" }),
  text(562, 48, "+5 V", { part: "and", at: "start" }),
  resistor(540, 60, 130, "R", { down: true, part: "and" }),
  text(530, 370, "AND", { part: "and", tone: "action" }),
];

/** Two diodes that depend on each other. */
const two = (up: string, first: string, second: string, low: string): Draw => [
  text(200, 14, up, { part: "in" }),
  post(200, 46, { part: "in" }),
  resistor(200, 52, 118, first, { down: true, other: true, part: "in" }),
  dot(200, 170, { part: "node" }),
  line(200, 170, 440, 170, { part: "node" }),
  diode(200, 170, 180, "D_1", {
    down: true,
    other: true,
    part: "one",
    tone: "action",
  }),
  ground(200, 350, { part: "one" }),
  diode(440, 170, 100, "D_2", { down: true, part: "two" }),
  resistor(440, 270, 90, second, { down: true, part: "two" }),
  post(440, 366, { part: "two" }),
  text(460, 370, low, { at: "start", part: "two" }),
];

const lesson: Lesson = {
  id: "diode-circuits",
  course: "EEE 2187",
  title: "Diode models, load line and circuits",
  topics: ["Current-voltage characteristics of a diode"],
  asked:
    "In every final, most often as a small circuit where you find a current and a voltage, for 2 to 6 marks. One class test gave 8 marks for two circuits. The models were asked twice, for 4 marks.",
  recap: "write",
  stages: {
    models: {
      label:
        "Three models of a diode, each with its curve and its circuit. Piecewise linear: a battery of 0.7 volts, a small resistance and an ideal diode, and a curve that leans to the right above 0.7 volts. Simplified: without the resistance, so the curve is upright at 0.7 volts. Ideal: only the ideal diode, and the curve is upright at zero.",
      draw: [
        model(0, "linear", "piecewise", "M20 190H135L165 45", [
          text(150, 218, "0.7", { small: true, part: "linear" }),
          battery(10, 300, 50, "", { part: "linear" }),
          resistor(60, 300, 80, "r_{av}", { part: "linear" }),
          diode(140, 300, 66, "", { part: "linear" }),
        ]),
        model(230, "simple", "simplified", "M250 190H365V45", [
          text(380, 218, "0.7", { small: true, part: "simple" }),
          battery(250, 300, 80, "", { part: "simple" }),
          diode(330, 300, 90, "", { part: "simple" }),
        ]),
        model(455, "ideal", "ideal", "M475 190H525V45", [
          diode(490, 300, 150, "", { part: "ideal" }),
        ]),
      ],
    },
    load: {
      label:
        "Left, a battery E, a resistor R and a diode in one loop. Right, the curve of the diode and the load line, which goes from E over R on the current axis to E on the voltage axis. They cross at the point Q.",
      draw: [
        battery(50, 110, 200, "E", { down: true, part: "circuit" }),
        resistor(50, 110, 180, "R", { part: "circuit" }),
        diode(230, 110, 200, "", { down: true, part: "circuit" }),
        text(200, 210, "V_D", { part: "circuit", at: "end" }),
        line(50, 310, 230, 310, { part: "circuit" }),
        path("M60 110H230V310H60", { part: "flow", only: true, moves: true }),
        graph({
          ...plot,
          curves: [
            {
              f: (v) => 2.3 * Math.exp((v - 0.7) / 0.052),
              part: "curve",
            },
            { f: (v) => 3 - v, part: "line", tone: "action", to: 3 },
          ],
        }),
        text(at(3, 0)[0], 348, "E", { small: true, part: "line" }),
        dot(...at(0.7, 2.3), { part: "q" }),
        text(at(0.7, 2.3)[0] + 18, at(0.7, 2.3)[1] - 16, "Q", {
          part: "q",
          at: "start",
        }),
      ],
    },
    series: {
      label:
        "Nine volts feed a silicon diode, a germanium diode and a resistor of 2 kilohms in a row. The output is the voltage over the resistor.",
      draw: series("Ge"),
    },
    blocked: {
      label:
        "The same circuit, but the second diode points against the current. Nothing flows.",
      draw: series("back"),
    },
    parallel: {
      label:
        "Six volts feed a silicon and a germanium diode side by side. Below them is a resistor of 1.9 kilohms to ground.",
      draw: parallel,
    },
    gates: {
      label:
        "Left, an OR gate: two inputs with diodes that point to the output, and a resistor to ground. Right, an AND gate: two diodes that point to the inputs, and a resistor to plus five volts.",
      draw: [or, and],
    },
    truth: {
      head: ["$E_1$", "$E_2$", "OR", "AND"],
      rows: [
        ["0 V", "0 V", "0 V", "0.7 V"],
        ["0 V", "5 V", "4.3 V", "0.7 V"],
        ["5 V", "0 V", "4.3 V", "0.7 V"],
        ["5 V", "5 V", "4.3 V", "5 V"],
      ],
    },
    two: {
      label:
        "Twelve volts feed a node through 4 kilohms. The diode D1 goes from the node to ground. The diode D2 goes from the node through 8 kilohms to minus 4 volts.",
      draw: two("+12 V", "4 kΩ", "8 kΩ", "−4 V"),
    },
    write: {
      steps: [
        "On, if the arrow points from high to low",
        "On: 0.7 V (Si), 0.3 V (Ge), 0 V (ideal)",
        "Off: a gap, so $I_D = 0$",
        "Kirchhoff and Ohm for the rest",
        "Check: $I_D > 0$ in each diode that is on",
      ],
    },
  },
  scenes: [
    {
      id: "models",
      title: "Three models",
      lines: [
        {
          say: "The real curve is hard to calculate with. So we replace the diode by a simple circuit that does almost the same. This is its equivalent circuit.",
          cue: "models",
        },
        {
          say: "The piecewise linear model has a battery for the knee, a small resistance for the slope, and an ideal diode for the direction.",
          cue: "models:linear",
          formula: "V_D = 0.7\\text{ V} + I_Dr_{av}",
        },
        {
          say: "That resistance is mostly tiny next to the rest. Leave it out, and you have the simplified model: always zero point seven volts.",
          cue: "models:simple",
          formula: "V_D = 0.7\\text{ V}",
        },
        {
          say: "With a high supply even this does not matter. The ideal model is only a switch: closed forwards, open in reverse.",
          cue: "models:ideal",
          formula: "V_D = 0",
        },
      ],
    },
    {
      id: "load",
      title: "The load line",
      lines: [
        {
          say: "Here is the smallest circuit. Kirchhoff's law gives one equation for it.",
          cue: "load:circuit,flow",
          formula: "E = I_DR + V_D",
        },
        {
          say: "In the graph of the diode that is a straight line, the load line. It starts at E over R, and ends at E.",
          cue: "load:line",
        },
        {
          say: "The diode has to be on its curve, and the circuit on its line. Both are true only where they cross: at the operating point Q.",
          cue: "load:q,curve,line",
        },
        {
          say: "With three volts and one kilo ohm, the simplified model finds the same point without a graph.",
          cue: "load:q,circuit",
          formula: "I_D = \\dfrac{3 - 0.7}{1\\text{ kΩ}} = 2.3\\text{ mA}",
        },
      ],
      stop: {
        question: "$R$ gets twice as big. What happens to the load line?",
        say: "The resistance gets twice as big. What happens to the load line?",
        choices: [
          "It moves up, and stays parallel",
          "It ends at a higher voltage",
          "Nothing, because $E$ is the same",
          "It gets flatter, and still ends at $E$",
        ],
        answer: 3,
        because:
          "The end at $E$ stays, and $E/R$ is cut in half. So Q slides down along the curve: less current, and almost the same voltage.",
      },
    },
    {
      id: "series",
      title: "In a row",
      lines: [
        {
          say: "In any circuit, first find out which diodes are on. A diode is on if its arrow points from the higher to the lower voltage.",
          cue: "series:first,second",
          formula: "",
        },
        {
          say: "Here both are on. Take away zero point seven volts for silicon and zero point three for germanium. The rest is over the resistor.",
          cue: "series:out,load,flow",
          formula: "V_o = 9 - 0.7 - 0.3 = 8\\text{ V}",
        },
        {
          say: "Ohm's law gives the current, and it is the same everywhere.",
          cue: "series:load,flow",
          formula: "I = \\dfrac{8\\text{ V}}{2\\text{ kΩ}} = 4\\text{ mA}",
        },
        {
          say: "Turn one diode around, and it stops everything. The resistor gets nothing, and this diode has the whole nine volts across it.",
          cue: "blocked:second,out",
          formula: "I = 0 \\qquad V_o = 0",
        },
      ],
    },
    {
      id: "parallel",
      title: "Side by side",
      lines: [
        {
          say: "Side by side, both diodes have the same voltage. Germanium conducts first, and holds it at zero point three volts.",
          cue: "parallel:ge,flow",
          formula: "V_o = 6 - 0.3 = 5.7\\text{ V}",
        },
        {
          say: "So the silicon diode never gets its zero point seven, and stays off.",
          cue: "parallel:si",
          formula: "I = \\dfrac{5.7}{1.9\\text{ kΩ}} = 3\\text{ mA}",
        },
        {
          say: "Two diodes also make a gate. Here the highest input wins, minus zero point seven volts. That is an OR gate.",
          cue: "gates:or",
          formula: "",
        },
        {
          say: "Turn both around, with the resistor at plus. Now the lowest input wins, so the output is high only if both are high: an AND gate.",
          cue: "gates:and",
        },
        {
          say: "These are the levels with silicon diodes, and five volts as a one.",
          cue: "truth",
        },
      ],
      stop: {
        question:
          "An LED needs 1.8 V. A silicon diode is put beside it, in the same direction. Does the LED still light?",
        say: "An LED needs one point eight volts. A silicon diode is put beside it, in the same direction. Does the LED still light?",
        choices: [
          "Yes, both share the current equally",
          "No, the silicon diode holds the voltage at 0.7 V",
          "Yes, because the LED has the higher voltage",
          "No, because the silicon diode takes 1.8 V",
        ],
        answer: 1,
        because:
          "Side by side they have the same voltage. The one with the lowest knee conducts first, and the other never gets enough.",
      },
    },
    {
      id: "guess",
      title: "Guess and check",
      lines: [
        {
          say: "Sometimes you can't see which diodes are on. Then guess, calculate, and check. Say both are on, and ideal.",
          cue: "two",
        },
        {
          say: "Then the node is at zero volts. Three milliamperes come in from above, and half a milliampere goes to the right.",
          cue: "two:in,node,two",
          formula:
            "\\dfrac{12}{4\\text{ kΩ}} = 3\\text{ mA} \\quad \\dfrac{4}{8\\text{ kΩ}} = 0.5\\text{ mA}",
        },
        {
          say: "The rest runs down through D one, with its arrow. So the guess was right. If it ran against the arrow, that diode would be off.",
          text: "The rest runs down through $D_1$, with its arrow. So the guess was right. If it ran against the arrow, that diode would be off.",
          cue: "two:one",
          formula: "I_{D1} = 3 - 0.5 = 2.5\\text{ mA} > 0",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "First decide for each diode: on or off. Write down why.",
          cue: "write:1",
        },
        {
          say: "Replace those that are on by their voltage.",
          cue: "write:2",
        },
        { say: "Replace those that are off by a gap.", cue: "write:3" },
        {
          say: "What is left is an ordinary circuit with resistors.",
          cue: "write:4",
        },
        {
          say: "At the end, check the direction of each diode current.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const up = rand.of([8, 12, 15]);
    const low = rand.of([4, 5]);
    const r1 = rand.of([2, 3, 4]);
    const r2 = rand.of([1, 2]);
    const now = (up + low - 0.7) / (r1 + r2);
    const supply = rand.of([5, 8, 10]);
    const ohms = rand.of([1, 2, 5]);
    const high = rand.of([5, 6, 12]);
    const feed = rand.of([2, 3, 4]);
    const back = rand.of([4, 8]);
    const side = rand.of([4, 8]);
    const drive = rand.of([4, 6, 9]);
    return [
      number(
        `+${up} V feeds a resistor of ${r1} kΩ, then a silicon diode that points away from it, then a resistor of ${r2} kΩ that ends at −${low} V. How big is the current, in mA?`,
        now,
        "mA",
        `From +${up} V to −${low} V there are ${up + low} V. Take away 0.7 V: $I = \\dfrac{${up} + ${low} - 0.7}{${r1} + ${r2}} = ${tidy(now)}$ mA.`,
      ),
      number(
        `A silicon and a germanium diode lie side by side, both forward, from +${supply} V to a resistor of ${ohms} kΩ that goes to ground. How big is the current, in mA?`,
        (supply - 0.3) / ohms,
        "mA",
        `Germanium conducts first and holds 0.3 V. So $I = (${supply} - 0.3)/${ohms} = ${tidy((supply - 0.3) / ohms)}$ mA, and silicon stays off.`,
        1,
      ),
      number(
        `A supply of ${drive} V, a resistor of 2 kΩ and a diode are in one loop. Where does the load line cross the current axis, in mA?`,
        drive / 2,
        "mA",
        `On that axis $V_D = 0$, so $I_D = E/R = ${drive}/2 = ${drive / 2}$ mA.`,
      ),
      choice(
        rand,
        `Two silicon diodes and a resistor are in a row on ${high} V. One diode points against the other. How big is the voltage across the diode that blocks?`,
        [`${high} V`, "0.7 V", `${tidy(high - 0.7)} V`, "0 V"],
        "No current flows, so the resistor and the other diode have no voltage. The whole supply lies across the open one.",
      ),
      choice(
        rand,
        `Two silicon diodes point from the inputs to one output. A resistor goes from there to ground. The inputs are at 0 V and ${high} V. What is the output, and which gate is it?`,
        [
          `${tidy(high - 0.7)} V, an OR gate`,
          "0.7 V, an AND gate",
          `${tidy(high - 0.7)} V, an AND gate`,
          "0 V, an OR gate",
        ],
        `The high input wins: $${high} - 0.7 = ${tidy(high - 0.7)}$ V. One high input is enough, and that is what OR means.`,
      ),
      number(
        `+12 V feeds a node through ${feed} kΩ. An ideal diode $D_1$ goes from the node to ground. Another ideal diode goes from the node through ${side} kΩ to −${back} V. Both are on. How big is the current in $D_1$, in mA?`,
        12 / feed - back / side,
        "mA",
        `The node is at 0 V. In come $12/${feed} = ${12 / feed}$ mA, and $${back}/${side} = ${back / side}$ mA leave to −${back} V. So ${12 / feed - back / side} mA are left for $D_1$.`,
      ),
      order(
        rand,
        "How do you solve a circuit with several diodes?",
        [
          "Guess for each diode if it is on or off",
          "Put a voltage for those that are on, and a gap for the others",
          "Find the currents with Kirchhoff and Ohm",
          "Check that each current runs with the arrow",
        ],
        "If the check fails for a diode, change your guess for that one, and calculate again.",
      ),
    ];
  },
  written: [
    (rand) => {
      const feed = rand.of([2, 3, 5]);
      const side = rand.of([2, 4, 5]);
      const back = rand.of([5, 10]);
      const up = 30;
      const first = up / feed;
      const second = back / side;
      return {
        ask: `A supply of +${up} V feeds a node through ${feed} kΩ. An ideal diode $D_1$ points from the node to ground. A second one, $D_2$, points from the node to a resistor of ${side} kΩ, and this ends at −${back} V. Draw the circuit. Find the voltage of the node, and the currents in $D_1$ and $D_2$.`,
        guide: [
          [1, "The guess, written down: both diodes are on"],
          [
            1,
            `$D_1$ is a closed switch to ground, so the node is at 0 V. Through ${feed} kΩ come $${up}/${feed} = ${tidy(first)}$ mA`,
          ],
          [1, `$I_{D2} = (0 + ${back})/${side} = ${tidy(second)}$ mA`],
          [
            1,
            `$I_{D1} = ${tidy(first)} - ${tidy(second)} = ${tidy(first - second)}$ mA. Both run with the arrow, so the guess was right`,
          ],
        ],
        figure: {
          label: `Plus ${up} volts feed a node through ${feed} kilohms. D1 goes from the node to ground. D2 goes from the node through ${side} kilohms to minus ${back} volts.`,
          draw: two(`+${up} V`, `${feed} kΩ`, `${side} kΩ`, `−${back} V`),
        },
      };
    },
    () => ({
      ask: "What is the equivalent circuit of a diode? Draw the circuit and the curve of three models, from the most exact to the simplest.",
      guide: [
        [
          1,
          "A combination of simple parts that behaves almost like the diode at its terminals",
        ],
        [
          1,
          "Piecewise linear: battery $V_K$, resistance $r_{av}$ and ideal diode. The curve leans above $V_K$",
        ],
        [
          1,
          "Simplified: battery $V_K$ and ideal diode. The curve is upright at 0.7 V for silicon",
        ],
        [
          1,
          "Ideal: a closed switch forwards and an open one in reverse. The curve is upright at 0 V",
        ],
      ],
    }),
  ],
  past: {
    test: ["984f6c6b-d246-45bf-9819-c37ca5fc0745"],
    final: [
      "3975a9c2-9ead-40dc-842f-394ab36fd6fa",
      "453b63aa-99b1-473e-a80d-5d3636354685",
      "a1cce648-36af-48ff-a48f-4c2a17fffd6c",
      "baab016b-82e8-4a02-a398-075a45c14e18",
      "9f36de44-2904-4674-b671-e7310f74c1d8",
      "616414e2-7b5a-4503-88a7-08b8a6ff4926",
    ],
  },
};
export default lesson;
