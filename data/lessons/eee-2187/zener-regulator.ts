import {
  arrow,
  dot,
  line,
  path,
  resistor,
  text,
  type Draw,
} from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { battery, diode, tidy } from "./parts-diodes";

/** The shunt regulator: input, series resistor, Zener diode and load. */
const regulator = ([input, before, zener, load]: string[]): Draw => [
  battery(70, 100, 230, input, { down: true, part: "input" }),
  resistor(70, 100, 280, before, { part: "series" }),
  line(350, 100, 570, 100),
  line(70, 330, 570, 330),
  dot(350, 100),
  dot(350, 330),
  diode(350, 100, 230, zener, {
    down: true,
    other: true,
    back: true,
    zener: true,
    part: "zener",
    tone: "action",
  }),
  resistor(570, 100, 230, load, { down: true, other: true, part: "load" }),
  arrow(270, 130, 325, 130, { part: "series" }),
  text(296, 160, "I_S", { part: "series" }),
  arrow(378, 125, 378, 175, { part: "zener", tone: "action" }),
  text(394, 150, "I_Z", { part: "zener", tone: "action", at: "start" }),
  arrow(598, 125, 598, 175, { part: "load" }),
  text(614, 150, "I_L", { part: "load", at: "start" }),
];

/** The four things that a Zener diode can be, each between two ends. */
const state = (x: number, part: string, name: string, body: Draw): Draw => [
  dot(x, 60, { part }),
  dot(x, 300, { part }),
  body,
  text(x, 355, name, { part }),
];

const lesson: Lesson = {
  id: "zener-regulator",
  course: "EEE 2187",
  title: "Zener diode and shunt regulator",
  topics: ["Characteristics of a Zener diode", "Zener shunt regulator"],
  asked:
    "In all ten finals, for 2 to 5 marks: its curve, its equivalent circuit, or how it keeps a voltage constant. One class test gave 6 marks for a design.",
  recap: "write",
  stages: {
    curve: {
      label:
        "Current of a Zener diode against its voltage. Forwards it rises near 0.7 volts. In reverse nothing flows up to the voltage VZ, and then the current falls almost straight down. The useful part lies between the currents IZK and IZM.",
      draw: [
        arrow(60, 150, 640, 150),
        arrow(440, 390, 440, 20),
        text(640, 182, "V", { at: "end" }),
        text(456, 26, "I", { at: "start" }),
        path("M440 150H535Q556 150 562 120L578 35", { part: "forward" }),
        text(520, 100, "0.7 V", { part: "forward", at: "end" }),
        path("M440 154H215Q190 154 188 180", { part: "off" }),
        path("M188 180L180 385", { part: "zener", tone: "action" }),
        text(185, 112, "−V_Z", { part: "zener", tone: "action" }),
        line(182, 190, 446, 190, { part: "limits", dashed: true }),
        text(456, 200, "I_{ZK}", { part: "limits", at: "start" }),
        line(176, 350, 446, 350, { part: "limits", dashed: true }),
        text(456, 350, "I_{ZM}", { part: "limits", at: "start" }),
      ],
    },
    states: {
      label:
        "The symbol of a Zener diode, with its bent bar on top, and what it is in a calculation. On: a battery of VZ with plus on top. Off: a gap. Forwards: a battery of 0.7 volts with plus at the bottom.",
      draw: [
        state(90, "symbol", "symbol", [
          diode(90, 60, 240, "", {
            down: true,
            back: true,
            zener: true,
            part: "symbol",
          }),
        ]),
        state(260, "on", "on", [
          battery(260, 60, 240, "V_Z", {
            down: true,
            part: "on",
            tone: "action",
          }),
        ]),
        state(420, "off", "off", [
          path("M420 60V145M420 215V300", { part: "off", tone: "action" }),
        ]),
        state(560, "forward", "forward", [
          battery(560, 60, 240, "0.7 V", {
            down: true,
            back: true,
            part: "forward",
          }),
        ]),
      ],
    },
    compare: {
      head: ["", "Normal diode", "Zener diode"],
      rows: [
        ["Made for", "one way only", "reverse breakdown"],
        ["Doping", "moderate", "heavy"],
        ["Depletion region", "wider", "very thin"],
        ["In breakdown", "can burn", "works, if $I_Z$ is limited"],
        ["Used as", "rectifier", "regulator, reference"],
      ],
    },
    regulator: {
      label:
        "The input feeds the load through a series resistor RS. The Zener diode lies across the load, with its bar at the plus side.",
      draw: regulator(["V_i", "R_S", "V_Z", "R_L"]),
    },
    example: {
      label:
        "Fifteen volts, a series resistor of 300 ohms, a Zener diode of 9 volts and a load of 900 ohms.",
      draw: regulator(["15 V", "300 Ω", "9 V", "900 Ω"]),
    },
    range: {
      label:
        "The current through RS at the lowest and at the highest input. At 18 volts it is 20 milliamperes, all for the load. At 30 volts it is 60 milliamperes, and 40 of them go through the Zener diode.",
      draw: [
        line(60, 340, 640, 340),
        path("M130 340V250H290V340z", { part: "low load" }),
        text(210, 295, "20 mA", { part: "low load" }),
        text(210, 218, "I_L", { part: "low load" }),
        path("M390 340V250H550V340z", { part: "high load" }),
        text(470, 295, "20 mA", { part: "high load" }),
        path("M390 250V70H550V250", { part: "high zener", tone: "action" }),
        text(470, 160, "40 mA", { part: "high zener", tone: "action" }),
        text(566, 160, "I_Z", {
          part: "high zener",
          tone: "action",
          at: "start",
        }),
        text(566, 295, "I_L", { part: "high load", at: "start" }),
        text(210, 380, "18 V", { part: "low" }),
        text(470, 380, "30 V", { part: "high" }),
      ],
    },
    write: {
      steps: [
        "Without the Zener: $V = \\dfrac{R_LV_i}{R_S + R_L}$",
        "On if $V \\ge V_Z$. Then $V_o = V_Z$",
        "$I_S = \\dfrac{V_i - V_Z}{R_S}$ and $I_L = \\dfrac{V_Z}{R_L}$",
        "$I_Z = I_S - I_L$ and $P_Z = V_ZI_Z$",
        "Design: $R_S$ at the lowest $V_i$, $I_{ZM}$ at the highest",
      ],
    },
  },
  scenes: [
    {
      id: "curve",
      title: "Breakdown on purpose",
      lines: [
        {
          say: "An ordinary diode can burn in reverse breakdown. A Zener diode is made to work there.",
          cue: "curve:zener",
        },
        {
          say: "It is heavily doped, so its depletion region is very thin. Even a small voltage makes a huge field in it.",
          cue: "curve:zener,off",
        },
        {
          say: "At a low V Z this field pulls electrons straight out of their bonds: the Zener effect. Above about five volts, avalanche takes over.",
          text: "At a low $V_Z$ this field pulls electrons straight out of their bonds: the Zener effect. Above about five volts, avalanche takes over.",
          cue: "curve:zener",
          formula: "V_Z < 5\\text{ V: Zener effect}",
        },
        {
          say: "Then the curve is almost upright. The current can change a lot, and the voltage stays near V Z.",
          text: "Then the curve is almost upright. The current can change a lot, and the voltage stays near $V_Z$.",
          cue: "curve:zener,limits",
          formula: "I_{ZK} \\le I_Z \\le I_{ZM} = \\dfrac{P_{ZM}}{V_Z}",
        },
      ],
    },
    {
      id: "states",
      title: "On, off, forward",
      lines: [
        {
          say: "For a calculation, it is on in breakdown, and then it is a battery of V Z. Below V Z it is off, and then it is a gap.",
          text: "For a calculation, it is on in breakdown, and then it is a battery of $V_Z$. Below $V_Z$ it is off, and then it is a gap.",
          cue: "states:symbol,on,off",
          formula: "",
        },
        {
          say: "Forwards it is like any silicon diode, with zero point seven volts.",
          cue: "states:symbol,forward",
        },
        {
          say: "This is how it differs from a normal diode.",
          cue: "compare",
        },
      ],
      stop: {
        question: "A 6 V Zener diode gets 4 V in reverse. What flows?",
        say: "A six volt Zener diode gets four volts in reverse. What flows?",
        choices: [
          "A big current, because it is reverse biased",
          "Two thirds of its highest current",
          "Almost nothing, because it is still off",
          "A forward current at 0.7 V",
        ],
        answer: 2,
        because:
          "Breakdown starts at $V_Z$. Below it, only the tiny reverse current flows, as in every diode.",
      },
    },
    {
      id: "regulator",
      title: "The shunt regulator",
      lines: [
        {
          say: "Put it beside the load, with the bar at plus, and a resistor in front. This is a shunt regulator. Shunt means side by side.",
          cue: "regulator",
        },
        {
          say: "Now the input rises. More current comes through R S, and the Zener takes all of the extra. The added voltage falls across R S.",
          text: "Now the input rises. More current comes through $R_S$, and the Zener takes all of the extra. The added voltage falls across $R_S$.",
          cue: "regulator:input,series,zener",
          formula: "V_i = I_SR_S + V_Z",
        },
        {
          say: "Or the load takes more current. Then the Zener takes less by the same amount. In both cases the load keeps V Z.",
          text: "Or the load takes more current. Then the Zener takes less by the same amount. In both cases the load keeps $V_Z$.",
          cue: "regulator:load,zener",
          formula: "I_S = I_Z + I_L",
        },
        {
          say: "And without a load, the Zener has to take the whole current. That is when it gets hottest.",
          cue: "regulator:series,zener",
          formula: "I_L = 0 \\;\\Rightarrow\\; P_Z = V_ZI_S",
        },
      ],
    },
    {
      id: "example",
      title: "With numbers",
      lines: [
        {
          say: "First, is it on at all? Take the Zener out. The load would get more than nine volts, so yes, it is on.",
          cue: "example:input,series,load",
          formula:
            "\\dfrac{900 \\times 15}{300 + 900} = 11.25\\text{ V} > 9\\text{ V}",
        },
        {
          say: "So the load has nine volts. The other six are across R S, and that gives twenty milliamperes.",
          text: "So the load has nine volts. The other six are across $R_S$, and that gives twenty milliamperes.",
          cue: "example:series",
          formula: "I_S = \\dfrac{15 - 9}{300} = 20\\text{ mA}",
        },
        {
          say: "The load takes ten of them. The other ten go through the Zener.",
          cue: "example:load,zener",
          formula: "I_Z = 20\\text{ mA} - \\dfrac{9}{900} = 10\\text{ mA}",
        },
        {
          say: "That makes ninety milliwatts of heat. Without the load, it would be twice as much.",
          cue: "example:zener",
          formula: "P_Z = 9 \\times 10\\text{ mA} = 90\\text{ mW}",
        },
      ],
      stop: {
        question:
          "In this circuit $R_L$ becomes 300 Ω. What is the output voltage?",
        say: "In this circuit the load becomes three hundred ohms. What is the output voltage?",
        choices: ["9 V", "7.5 V", "15 V", "6 V"],
        answer: 1,
        because:
          "Without the Zener, the load gets $15 \\times 300/600 = 7.5$ V. That is below 9 V, so the Zener is off, and 7.5 V is also the output.",
      },
    },
    {
      id: "design",
      title: "Choose the resistor",
      lines: [
        {
          say: "Now the input changes, from eighteen to thirty volts. We want twelve volts across six hundred ohms, so the load takes twenty milliamperes.",
          cue: "range",
          formula: "I_L = \\dfrac{12}{600} = 20\\text{ mA}",
        },
        {
          say: "The hard case is the lowest input. Even then, R S has to let the load current through.",
          text: "The hard case is the lowest input. Even then, $R_S$ has to let the load current through.",
          cue: "range:low",
          formula: "R_S = \\dfrac{18 - 12}{20\\text{ mA}} = 300\\ \\Omega",
        },
        {
          say: "The hot case is the highest input. The load takes no more, so the rest goes through the Zener.",
          cue: "range:high",
          formula: "\\dfrac{30 - 12}{300} - 20\\text{ mA} = 40\\text{ mA}",
        },
        {
          say: "So the Zener needs to stand twelve volts times forty milliamperes. Take a bigger one, such as one watt.",
          cue: "range:zener",
          formula: "P_{ZM} = 12 \\times 40\\text{ mA} = 480\\text{ mW}",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw the circuit. Then take the Zener out, and find the voltage of the load.",
          cue: "write:1",
        },
        {
          say: "Compare it with V Z: on or off.",
          text: "Compare it with $V_Z$: on or off.",
          cue: "write:2",
        },
        {
          say: "If it is on, find the current of R S and of the load.",
          text: "If it is on, find the current of $R_S$ and of the load.",
          cue: "write:3",
        },
        {
          say: "What is left goes through the Zener. Check its power.",
          cue: "write:4",
        },
        {
          say: "In a design, the lowest input sets R S, and the highest one sets the Zener.",
          text: "In a design, the lowest input sets $R_S$, and the highest one sets the Zener.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const input = rand.of([15, 18, 20]);
    const zener = rand.of([6, 9]);
    const before = rand.of([200, 250, 300]);
    const load = rand.of([600, 900, 1200]);
    const iS = ((input - zener) / before) * 1000;
    const iL = (zener / load) * 1000;
    const heavy = rand.of([300, 450, 600]);
    const low = rand.of([10, 12, 14]);
    const ask = rand.of([200, 400, 500]);
    const series = ((low - 6) / 6) * ask;
    const top = rand.of([20, 24, 30]);
    const ohms = rand.of([100, 220, 330]);
    return [
      number(
        `${input} V feed a load of ${load} Ω through $R_S$ = ${before} Ω. A Zener diode of ${zener} V lies across the load, and it is on. How big is its current, in mA?`,
        iS - iL,
        "mA",
        `$I_S = \\dfrac{${input} - ${zener}}{${before}} = ${tidy(iS)}$ mA and $I_L = ${zener}/${load} = ${tidy(iL)}$ mA. So $I_Z = ${tidy(iS - iL)}$ mA.`,
      ),
      number(
        `12 V feed a load of ${heavy} Ω through 300 Ω. A Zener diode of 9 V lies across the load. How big is the output voltage?`,
        (12 * heavy) / (300 + heavy),
        "V",
        `Without the Zener: $\\dfrac{${heavy} \\times 12}{300 + ${heavy}} = ${tidy((12 * heavy) / (300 + heavy))}$ V. That is below 9 V, so the Zener is off and changes nothing.`,
      ),
      number(
        `A regulator has an input of ${top} V, $R_S$ = ${ohms} Ω and a 10 V Zener diode. The load is taken away. How much power turns into heat in the Zener diode, in W?`,
        (10 * (top - 10)) / ohms,
        "W",
        `All of $I_S = \\dfrac{${top} - 10}{${ohms}} = ${tidy(((top - 10) / ohms) * 1000, 1)}$ mA goes through it. Times 10 V: ${tidy((10 * (top - 10)) / ohms)} W.`,
      ),
      number(
        `The input of a regulator changes between ${low} V and 24 V. The load of ${ask} Ω needs 6 V. How big may $R_S$ be at most, in Ω?`,
        series,
        "Ω",
        `$I_L = 6/${ask} = ${tidy(6000 / ask)}$ mA. The lowest input has to bring it: $R_S = \\dfrac{${low} - 6}{${tidy(6000 / ask)}\\text{ mA}} = ${tidy(series)}$ Ω.`,
      ),
      number(
        `A regulator has an input of ${top} V, $R_S$ = ${ohms} Ω and a 10 V Zener diode. How small may the load resistance get before the output falls, in Ω?`,
        (10 * ohms) / (top - 10),
        "Ω",
        `The Zener is just off when the load takes all of $I_S$: $R_L = \\dfrac{V_Z}{I_S} = \\dfrac{10 \\times ${ohms}}{${top} - 10} = ${tidy((10 * ohms) / (top - 10), 1)}$ Ω.`,
      ),
      sort(
        rand,
        "Normal diode or Zener diode?",
        {
          "Normal diode": [
            "Moderately doped",
            "Reverse breakdown can destroy it",
          ],
          "Zener diode": [
            "Heavily doped, with a thin depletion region",
            "Works in reverse breakdown",
            "Its bar has bent ends in the symbol",
          ],
        },
        "Forwards they are the same. The difference is what happens in breakdown.",
      ),
      choice(
        rand,
        "The input of a Zener regulator rises a little. Where does the added voltage go?",
        [
          "Across $R_S$, because more current flows through it",
          "Across the load, because it takes more current",
          "Across the Zener diode, because it takes more current",
          "Half across $R_S$ and half across the load",
        ],
        "The Zener holds its voltage, and the load is beside it. So only $R_S$ is left. That is why the circuit does not work without it.",
      ),
    ];
  },
  written: [
    (rand) => {
      const low = rand.of([20, 22, 25]);
      const high = rand.of([32, 35, 40]);
      const load = rand.of([500, 750, 1500]);
      const zener = 15;
      const iL = (zener / load) * 1000;
      const series = ((low - zener) / iL) * 1000;
      const most = ((high - zener) / series) * 1000;
      return {
        ask: `Design a Zener regulator that holds 15 V across a load of ${load} Ω, while the input changes between ${low} V and ${high} V. Find $R_S$, and the highest current and power of the Zener diode.`,
        guide: [
          [
            1,
            "The circuit: $R_S$ in line, the Zener with its bar at plus, and the load beside it",
          ],
          [1, `$I_L = 15/${load} = ${tidy(iL)}$ mA, always the same`],
          [
            2,
            `At the lowest input the Zener is just on: $R_S = \\dfrac{${low} - 15}{${tidy(iL)}\\text{ mA}} = ${tidy(series, 0)}$ Ω`,
          ],
          [
            1,
            `At the highest input $I_S = \\dfrac{${high} - 15}{${tidy(series, 0)}} = ${tidy(most, 1)}$ mA, so $I_{ZM} = ${tidy(most, 1)} - ${tidy(iL)} = ${tidy(most - iL, 1)}$ mA`,
          ],
          [
            1,
            `$P_{ZM} = 15 \\times ${tidy(most - iL, 1)}\\text{ mA} = ${tidy((15 * (most - iL)) / 1000)}$ W. Choose a Zener that can take more`,
          ],
        ],
        figure: {
          label:
            "The shunt regulator: input, series resistor, Zener diode and load.",
          draw: regulator([
            "V_i",
            "R_S",
            "15 V",
            load === 1500 ? "1.5 kΩ" : `${load} Ω`,
          ]),
        },
      };
    },
    () => ({
      ask: "Why can a Zener diode be used as a voltage regulator? Explain with a circuit what happens when the input rises, and when the load takes more current.",
      guide: [
        [
          1,
          "In breakdown its voltage stays near $V_Z$, although its current changes a lot",
        ],
        [
          1,
          "The circuit with $R_S$, the Zener in reverse, and the load beside it",
        ],
        [
          1,
          "Input rises: $I_S$ and $I_Z$ rise, and the added voltage falls across $R_S$",
        ],
        [
          1,
          "Load takes more: $I_Z$ falls by the same amount, so $I_S$ and the output stay",
        ],
      ],
    }),
  ],
  past: {
    test: ["8696f824-f89c-4087-9e27-e0d01f8b4f6c"],
    final: [
      "cc7dd1c4-dbf5-4ba5-b056-f20486f3594d",
      "e541f3ec-45aa-4f8a-8038-2dc23da8765f",
      "249e6c23-1e4a-4d6c-820f-80fcb2f36668",
      "44b786eb-233b-4555-84d9-72ecfdb26a3f",
      "cae728a4-5265-4cb4-bcda-376811866e77",
      "e01a9870-14ae-4a42-b1ae-f499c97d6b41",
    ],
  },
};
export default lesson;
