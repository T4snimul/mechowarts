import {
  arrow,
  dot,
  graph,
  ground,
  path,
  placeIn,
  resistor,
  text,
  type Draw,
  type Graph,
} from "@/lib/lessons/draw";
import { choice, number, order } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { battery, tidy } from "./parts-diodes";
import { around, bjt, collector, supply } from "./parts-transistors";

/** Ten volts and 2.5 kΩ: the line from 4 mA to 10 V. */
const plot: Graph = {
  at: [100, 50, 450, 290],
  x: [0, 11],
  y: [0, 5],
  xName: "V_{CE} (V)",
  yName: "I_C (mA)",
  xMarks: [5],
  yMarks: [2],
};
const at = placeIn(plot);
const [middle, slipped] = [at(5, 2), at(0.4, 3.85)];

/** The divider as one source with one resistor. */
const thevenin: Draw = [
  supply(430, 20, "V_{CC}", { part: "collector" }),
  path("M430 26V58", { part: "collector" }),
  resistor(430, 58, 96, "R_C", { down: true, part: "collector" }),
  battery(130, 210, 150, "E_{Th}", { down: true, other: true, part: "source" }),
  ground(130, 360, { part: "source" }),
  resistor(130, 210, 224, "R_{Th}", { part: "source" }),
  bjt(394, 210, { part: "q" }),
  resistor(430, 267, 93, "R_E", { down: true, part: "re" }),
  ground(430, 360, { part: "re" }),
];

const [vcc, vbe] = ["V_{CC}", "V_{BE}"];
const frac = (over: string, under: string) => `\\frac{${over}}{${under}}`;

/** The nearest value of the E24 series, in the same unit. */
const e24 = [
  1, 1.1, 1.2, 1.3, 1.5, 1.6, 1.8, 2, 2.2, 2.4, 2.7, 3, 3.3, 3.6, 3.9, 4.3, 4.7,
  5.1, 5.6, 6.2, 6.8, 7.5, 8.2, 9.1, 10,
];
const standard = (value: number) => {
  const size = 10 ** Math.floor(Math.log10(value));
  const best = e24.reduce((a, b) =>
    Math.abs(b * size - value) < Math.abs(a * size - value) ? b : a,
  );
  return tidy(best * size, 2);
};

const lesson: Lesson = {
  id: "bjt-biasing",
  course: "EEE 2187",
  title: "BJT biasing and the Q point",
  topics: ["BJT DC and AC analysis"],
  asked:
    "In almost every final, for 4 to 7 marks: one circuit, and you find its currents and voltages. One class test gave 8 marks for such a circuit, and 8 for designing one.",
  recap: "write",
  stages: {
    line: {
      label:
        "The output curves with a load line. It goes from 4 milliamperes, the saturation current, to 10 volts, the supply. The point Q lies in its middle, at 5 volts and 2 milliamperes. With a beta of 200 it slides up to the left end.",
      draw: [
        graph({
          ...plot,
          curves: [
            ...[1, 2, 3].map((most) => ({
              f: collector(most),
              part: "curves",
              to: 10.4,
            })),
            { f: collector(4), part: "moved", only: true, to: 10.4 },
            {
              f: (v) => 4 - v / 2.5,
              part: "line",
              tone: "action" as const,
              to: 10,
            },
          ],
        }),
        text(at(0, 4)[0] - 16, at(0, 4)[1], "I_{Csat}", {
          part: "ends",
          at: "end",
        }),
        text(at(10, 0)[0] + 14, 314, "V_{CC}", { part: "ends", at: "start" }),
        dot(...at(0, 4), { part: "ends" }),
        dot(...at(10, 0), { part: "ends" }),
        dot(...middle, { part: "q" }),
        text(middle[0] + 16, middle[1] - 22, "Q", { part: "q", at: "start" }),
        dot(...slipped, { part: "moved", only: true, tone: "action" }),
        arrow(
          middle[0] - 20,
          middle[1] - 32,
          slipped[0] + 34,
          slipped[1] + 10,
          { part: "moved", only: true, tone: "action" },
        ),
        text(576, at(0, 4)[1], "β = 200", {
          part: "moved",
          only: true,
          small: true,
          at: "start",
        }),
        text(576, at(0, 2)[1], "β = 100", {
          part: "moved",
          only: true,
          small: true,
          at: "start",
        }),
      ],
    },
    fixed: {
      label:
        "Fixed bias. A resistor of 465 kilohms goes from the supply of 10 volts to the base, and 2.5 kilohms to the collector. The emitter is on ground.",
      draw: around({ supply: "+10 V", r1: "465 kΩ", rc: "2.5 kΩ" }),
    },
    emitter: {
      label:
        "Emitter bias. As fixed bias, but with a resistor RE between the emitter and ground.",
      draw: around({ supply: "V_{CC}", r1: "R_B", rc: "R_C", re: "R_E" }),
    },
    divider: {
      label:
        "Voltage divider bias. 40 and 10 kilohms divide the supply of 15 volts for the base. The collector resistor is 2.5 kilohms, the emitter resistor 1 kilohm.",
      draw: around({
        supply: "+15 V",
        r1: "40 kΩ",
        r2: "10 kΩ",
        rc: "2.5 kΩ",
        re: "1 kΩ",
      }),
    },
    thevenin: {
      label:
        "The same circuit after Thevenin. A source ETh and a resistor RTh in a row feed the base.",
      draw: thevenin,
    },
    rows: {
      head: ["Circuit", "Find first"],
      rows: [
        ["Fixed", `$I_B = ${frac(`${vcc} - ${vbe}`, "R_B")}$`],
        [
          "Emitter",
          `$I_B = ${frac(`${vcc} - ${vbe}`, "R_B + (\\beta + 1)R_E")}$`,
        ],
        ["Divider", `$V_B = ${frac(`R_2${vcc}`, "R_1 + R_2")}$`],
        [
          "Feedback",
          `$I_B = ${frac(`${vcc} - ${vbe}`, "R_B + \\beta(R_C + R_E)")}$`,
        ],
        ["Common base", `$I_E = ${frac(`V_{EE} - ${vbe}`, "R_E")}$`],
      ],
    },
    good: {
      head: ["Circuit", "Good", "Bad"],
      rows: [
        ["Fixed", "few parts", "Q moves with $\\beta$"],
        ["Emitter", "Q is steadier", "$R_E$ takes voltage"],
        ["Divider", "Q hardly moves", "more parts"],
        ["Feedback", "Q is steadier", "less gain"],
      ],
    },
    write: {
      steps: [
        "DC only: every capacitor is open",
        "Base loop with 0.7 V: $I_B$, or $V_B$ and $V_E$",
        "$I_C = \\beta I_B \\approx I_E$",
        "Collector loop: $V_{CE} = V_{CC} - I_C(R_C + R_E)$",
        "Check: $V_{CE} > 0.2$ V, so it is active",
      ],
    },
  },
  scenes: [
    {
      id: "bias",
      title: "The quiet point",
      lines: [
        {
          say: "A signal goes up and down, but a transistor conducts only one way. So we first set a steady current, and let the signal move around it.",
          cue: "line:q,curves",
        },
        {
          say: "Doing this with resistors is called biasing. The steady point is called Q, for quiet: the point without a signal.",
          cue: "line:q",
        },
        {
          say: "The collector circuit allows only points on one line. It ends at the supply voltage, and at the saturation current.",
          cue: "line:line,ends",
          formula: "I_{Csat} = \\dfrac{V_{CC}}{R_C}",
        },
        {
          say: "Put Q near the middle. Then the wave has the same room on both sides. Near an end, one half of it is cut off.",
          cue: "line:q,line",
        },
      ],
    },
    {
      id: "fixed",
      title: "Fixed bias",
      lines: [
        {
          say: "In fixed bias, one resistor feeds the base. Go around the base loop first. It has zero point seven volts in it.",
          cue: "fixed:supply,r1,base,ib",
          formula: "I_B = \\dfrac{10 - 0.7}{465\\text{ kΩ}} = 20\\text{ µA}",
        },
        {
          say: "Beta is one hundred, so two milliamperes flow in the collector.",
          cue: "fixed:ic,q",
          formula: "I_C = \\beta I_B = 2\\text{ mA}",
        },
        {
          say: "Then the collector loop. Half of the supply is left across the transistor, so Q is in the middle.",
          cue: "fixed:supply,rc,q",
          formula: "V_{CE} = 10 - 2 \\times 2.5 = 5\\text{ V}",
        },
        {
          say: "But beta differs from one transistor to the next, and grows with heat. With two hundred, Q slides up into saturation.",
          cue: "line:moved,line,q",
          formula: "I_C = 200 \\times 20\\text{ µA} = 4\\text{ mA}",
        },
      ],
    },
    {
      id: "emitter",
      title: "An emitter resistor",
      lines: [
        {
          say: "A resistor at the emitter helps. When the current grows, the emitter voltage grows with it.",
          cue: "emitter:re,ie",
          formula: "V_E = I_ER_E",
        },
        {
          say: "Then less voltage is left for the base resistor. The base current falls, and pulls the collector current back. The circuit corrects itself.",
          cue: "emitter:r1,ib",
        },
        {
          say: "The emitter resistor carries beta plus one times the base current. So in the base loop it counts that many times.",
          cue: "emitter:r1,re,ib,ie",
          formula: "I_B = \\dfrac{V_{CC} - V_{BE}}{R_B + (\\beta + 1)R_E}",
        },
      ],
      stop: {
        question:
          "$V_{CC}$ = 20.7 V, $R_B$ = 399 kΩ, $R_E$ = 1 kΩ and $\\beta$ = 100. How big is $I_B$?",
        say: "The supply is twenty point seven volts, the base resistor three hundred and ninety nine kilo ohms, the emitter resistor one kilo ohm, and beta is one hundred. How big is the base current?",
        choices: ["50.1 µA", "40 µA", "50 µA", "200 µA"],
        answer: 1,
        because:
          "$R_E$ counts 101 times: $I_B = \\dfrac{20.7 - 0.7}{399 + 101} = \\dfrac{20}{500\\text{ kΩ}} = 40$ µA.",
      },
    },
    {
      id: "divider",
      title: "Voltage divider",
      lines: [
        {
          say: "The usual circuit has two resistors at the base. They divide the supply, and hold the base at a fixed voltage.",
          cue: "divider:r1,r2,base,supply",
          formula: "V_B = \\dfrac{10}{40 + 10} \\times 15 = 3\\text{ V}",
        },
        {
          say: "That is only true if the base takes hardly any current from them. Here is the test for it.",
          cue: "divider:base,ib",
          formula: "\\beta R_E \\ge 10R_2 \\qquad \\beta = 100",
        },
        {
          say: "The emitter lies zero point seven volts lower, and Ohm's law gives its current. Beta isn't in it. That is why this Q hardly moves.",
          cue: "divider:q,re,ie",
          formula: "I_E = \\dfrac{3 - 0.7}{1\\text{ kΩ}} = 2.3\\text{ mA}",
        },
        {
          say: "The collector loop has both resistors in it: two and a half kilo ohms, and one.",
          cue: "divider:supply,rc,q,re",
          formula: "V_{CE} = 15 - 2.3 \\times 3.5 = 6.95\\text{ V}",
        },
        {
          say: "If the test fails, use Thevenin. The divider becomes one source and one resistor, and you have emitter bias again.",
          cue: "thevenin:source",
          formula: "I_B = \\dfrac{E_{Th} - V_{BE}}{R_{Th} + (\\beta + 1)R_E}",
        },
        {
          say: "For our circuit it gives two point one milliamperes. So the short way was close.",
          cue: "thevenin",
          formula:
            "\\dfrac{3 - 0.7}{8 + 101} = 21.1\\text{ µA} \\;\\to\\; 2.1\\text{ mA}",
        },
      ],
      stop: {
        question:
          "A divider circuit passes the test. Now $\\beta$ gets twice as big. What happens to $I_C$?",
        say: "A divider circuit passes the test. Now beta gets twice as big. What happens to the collector current?",
        choices: [
          "It gets twice as big",
          "It falls to one half",
          "It hardly changes",
          "The transistor saturates",
        ],
        answer: 2,
        because:
          "$I_E = (V_B - 0.7)/R_E$ has no $\\beta$ in it. Only $I_B$ falls to about one half.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "This table has the circuits that papers ask for. In feedback bias, the base resistor starts at the collector. Only the first step differs.",
          cue: "rows",
          formula: "",
        },
        {
          say: "When a paper asks for the methods, compare them. All but the first correct themselves when the current grows.",
          cue: "good",
        },
        {
          say: "Begin with the capacitors. Direct current can't pass them, so leave them out.",
          cue: "write:1",
        },
        {
          say: "Then the base loop, the collector current, and the collector loop.",
          cue: "write:4",
        },
        {
          say: "Measure each single voltage from ground. At the end, check that the transistor is active.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const rb = rand.of([390, 470, 560]);
    const rc = rand.of([1.8, 2.2]);
    const re = rand.of([0.68, 1]);
    const beta = rand.of([80, 100, 120]);
    const ib = 17300 / (rb + (beta + 1) * re);
    const ic = (beta * ib) / 1000;
    const up = rand.of([36, 45]);
    const low = rand.of([1, 1.5]);
    const top = rand.of([2, 2.4, 3]);
    const vb = (18 * 9) / (up + 9);
    const ie = (vb - 0.7) / low;
    const minus = rand.of([3, 5, 6]);
    const ohms = rand.of([1, 1.5, 2]);
    const feed = rand.of([220, 270, 330]);
    const gain = rand.of([90, 110]);
    const fed = 14300 / (feed + gain * (3 + 1));
    const small = rand.of([5, 6, 8]);
    return [
      number(
        `Emitter bias: $V_{CC}$ = 18 V, $R_B$ = ${rb} kΩ, $R_C$ = ${rc} kΩ, $R_E$ = ${re} kΩ, $\\beta$ = ${beta}, silicon. How big is $I_B$, in µA?`,
        ib,
        "µA",
        `$I_B = \\dfrac{18 - 0.7}{${rb} + ${beta + 1} \\times ${re}} = \\dfrac{17.3\\text{ V}}{${tidy(rb + (beta + 1) * re)}\\text{ kΩ}} = ${tidy(ib)}$ µA.`,
        1,
      ),
      number(
        `Emitter bias: $V_{CC}$ = 18 V, $R_C$ = ${rc} kΩ, $R_E$ = ${re} kΩ, and $I_C$ is ${tidy(ic)} mA. How big is $V_{CE}$, in V? Take $I_E \\approx I_C$.`,
        18 - tidy(ic) * (rc + re),
        "V",
        `$V_{CE} = 18 - ${tidy(ic)} \\times (${rc} + ${re}) = ${tidy(18 - tidy(ic) * (rc + re))}$ V.`,
      ),
      number(
        `Voltage divider: 18 V, $R_1$ = ${up} kΩ, $R_2$ = 9 kΩ, $R_C$ = ${top} kΩ, $R_E$ = ${low} kΩ, $\\beta$ = 150, silicon. Use the approximate way. How big is $V_{CE}$, in V?`,
        18 - ie * (top + low),
        "V",
        `$V_B = 18 \\times \\dfrac{9}{${up + 9}} = ${tidy(vb)}$ V, so $I_E = \\dfrac{${tidy(vb)} - 0.7}{${low}} = ${tidy(ie)}$ mA, and $V_{CE} = 18 - ${tidy(ie)} \\times ${tidy(top + low)} = ${tidy(18 - ie * (top + low))}$ V.`,
      ),
      choice(
        rand,
        `Fixed bias, with Q in the middle of the load line. A transistor with twice the $\\beta$ is put in. Where is Q now?`,
        [
          "In saturation, because $I_C$ gets twice as big",
          "In the middle, because $I_B$ stays the same",
          "In cutoff, because $V_{CE}$ gets twice as big",
          "In the middle, because $I_C$ stays the same",
        ],
        "$I_B$ is fixed by $R_B$, so $I_C = \\beta I_B$ doubles. Half of the supply was over $R_C$. Now all of it is.",
      ),
      number(
        `Common base, npn: the emitter goes through ${ohms} kΩ to −${minus} V, and the base is on ground. The transistor is silicon. How big is $I_E$, in mA?`,
        (minus - 0.7) / ohms,
        "mA",
        `The emitter is at −0.7 V. So $I_E = \\dfrac{${minus} - 0.7}{${ohms}} = ${tidy((minus - 0.7) / ohms)}$ mA.`,
      ),
      number(
        `$R_B$ = ${feed} kΩ goes from the collector to the base. $V_{CC}$ = 15 V, $R_C$ = 3 kΩ, $R_E$ = 1 kΩ, $\\beta$ = ${gain}, silicon. How big is $I_B$, in µA?`,
        fed,
        "µA",
        `$R_C$ and $R_E$ carry the current of the collector, so they count $\\beta$ times: $I_B = \\dfrac{15 - 0.7}{${feed} + ${gain} \\times 4} = ${tidy(fed)}$ µA.`,
      ),
      choice(
        rand,
        `In a circuit you calculate $V_{CE}$ = −${small} V. What does it mean?`,
        [
          "The transistor is saturated, and $\\beta I_B$ can't flow",
          "The transistor is in cutoff, and no current flows",
          "Current flows backwards through the collector",
          "The transistor is active, but it is a pnp",
        ],
        "$I_C = \\beta I_B$ is only true in the active region. The supply can't give that much current. So $V_{CE} \\approx 0.2$ V, and $R_C$ and $R_E$ set the current.",
      ),
      order(
        rand,
        "A divider circuit passes the test. In which order do you calculate?",
        [
          "The base voltage, from the divider",
          "The emitter voltage, 0.7 V lower",
          "The emitter current, with Ohm's law",
          "The voltage $V_{CE}$, from the collector loop",
        ],
        "The base current isn't needed at all. If somebody asks for it, it is $I_C/\\beta$.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [r1, r2] = rand.of([
        [62, 12],
        [82, 15],
        [68, 10],
      ]);
      const re = rand.of([1.2, 1.5]);
      const rc = rand.of([4.7, 5.6]);
      const beta = rand.of([140, 160]);
      const eth = (20 * r2) / (r1 + r2);
      const rth = (r1 * r2) / (r1 + r2);
      const ib = (1000 * (eth - 0.7)) / (rth + (beta + 1) * re);
      const ic = (beta * ib) / 1000;
      const short = (eth - 0.7) / re;
      return {
        ask: `Find $I_C$ and $V_{CE}$ of the circuit with the exact method. The transistor is silicon with $\\beta$ = ${beta}. Then check your $I_C$ with the approximate method.`,
        guide: [
          [
            1,
            `$E_{Th} = 20 \\times \\dfrac{${r2}}{${r1 + r2}} = ${tidy(eth)}$ V`,
          ],
          [
            1,
            `$R_{Th} = \\dfrac{${r1} \\times ${r2}}{${r1 + r2}} = ${tidy(rth)}$ kΩ`,
          ],
          [
            2,
            `$I_B = \\dfrac{${tidy(eth)} - 0.7}{${tidy(rth)} + ${beta + 1} \\times ${re}} = ${tidy(ib)}$ µA`,
          ],
          [1, `$I_C = \\beta I_B = ${tidy(ic)}$ mA`],
          [
            1,
            `$V_{CE} = 20 - ${tidy(ic)} \\times (${rc} + ${re}) = ${tidy(20 - tidy(ic) * (rc + re), 1)}$ V`,
          ],
          [
            1,
            `Test: $\\beta R_E = ${tidy(beta * re)}$ kΩ is more than $10R_2 = ${10 * r2}$ kΩ. So $I_C \\approx \\dfrac{V_B - 0.7}{R_E} = ${tidy(short)}$ mA, a little more`,
          ],
        ],
        figure: {
          label: `Voltage divider bias on 20 volts: R1 is ${r1} kilohms, R2 is ${r2}, the collector resistor ${rc} and the emitter resistor ${re} kilohms.`,
          draw: around({
            supply: "+20 V",
            r1: `${r1} kΩ`,
            r2: `${r2} kΩ`,
            rc: `${rc} kΩ`,
            re: `${re} kΩ`,
          }),
        },
      };
    },
    (rand) => {
      const [volts, most] = rand.of([
        [16, 8],
        [20, 10],
        [15, 5],
      ]);
      const beta = rand.of([110, 120, 150]);
      const all = volts / most;
      const re = all / 5;
      const quiet = most / 2;
      const ib = (quiet / beta) * 1000;
      const rb = (volts - 0.7) / (ib / 1000) - (beta + 1) * re;
      return {
        ask: `Design an emitter bias circuit for $V_{CC}$ = ${volts} V with $I_{Csat}$ = ${most} mA. Q shall lie in the middle of the load line. Take $R_C = 4R_E$ and $\\beta$ = ${beta}, silicon. Give standard values.`,
        guide: [
          [
            1,
            `The circuit, and Q: $I_C = ${quiet}$ mA, $V_{CE} = ${volts / 2}$ V`,
          ],
          [
            2,
            `$R_C + R_E = \\dfrac{V_{CC}}{I_{Csat}} = \\dfrac{${volts}}{${most}} = ${tidy(all)}$ kΩ, so $R_E = ${tidy(re * 1000)}$ Ω and $R_C = ${tidy(4 * re)}$ kΩ`,
          ],
          [1, `$I_B = \\dfrac{${quiet}}{${beta}} = ${tidy(ib, 1)}$ µA`],
          [
            2,
            `$R_B + (\\beta + 1)R_E = \\dfrac{${volts} - 0.7}{${tidy(ib, 1)}\\text{ µA}}$, so $R_B = ${tidy(rb, 0)}$ kΩ`,
          ],
          [
            1,
            `Standard: $R_E = ${standard(re * 1000)}$ Ω, $R_C = ${standard(4 * re)}$ kΩ, $R_B = ${standard(rb)}$ kΩ`,
          ],
        ],
      };
    },
  ],
  past: {
    test: [
      "84549756-618d-4953-95be-c9d7f79223c8",
      "31081626-75bd-4455-bdb1-b98fbceca893",
      "38692e54-f816-45f4-ae7b-6daefe460832",
    ],
    final: [
      "caff8f58-b159-4d9f-8548-6167e94d27a9",
      "f5c9f597-fa28-4aa2-b671-28edcb8ff2a8",
      "20cd23f8-196b-4579-9309-1d29989cc903",
      "a10bc0df-7933-4690-89e6-6f6eed67a356",
      "25b62a31-6e03-4a39-a30e-6829195e34fd",
      "e64f7486-9a0a-4ea7-9f0c-42673afe2203",
    ],
  },
};
export default lesson;
