import { arrow, box, line, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  airCycle,
  brayton,
  CP,
  dual,
  ericsson,
  G,
  turbine,
} from "./parts-me1255-b";
import { tidy } from "./parts-thermo-a";

const dualCycle = airCycle(dual(6, 1.5, 1.8), {
  1: { pv: [18, 0], ts: [-4, 26] },
  2: { pv: [-19, 0], ts: [-18, -6] },
  3: { pv: [-19, 4], ts: [-14, -18] },
  4: { pv: [16, -16], ts: [2, -24] },
  5: { pv: [2, -24], ts: [20, 2] },
});

const braytonCycle = airCycle(brayton(6, 3.6), {
  1: { pv: [-14, 22], ts: [-4, 26] },
  2: { pv: [-19, 0], ts: [-16, -14] },
  3: { pv: [18, -12], ts: [2, -24] },
  4: { pv: [4, -24], ts: [20, 4] },
});

const ericssonCycle = airCycle(ericsson(3, 2.2), {
  1: { pv: [-10, 24], ts: [4, 26] },
  2: { pv: [-19, 0], ts: [-4, 26] },
  3: { pv: [18, -12], ts: [-6, -24] },
  4: { pv: [4, -24], ts: [6, -24] },
});

/** A closed gas turbine: two heat exchangers and two machines on one shaft. */
const plant: Draw = [
  // The compressor opens to the left, where the thin air comes in.
  path("M70 150L200 182V238L70 270z", { part: "compressor" }),
  text(134, 210, "comp.", { part: "compressor" }),
  turbine(420, 210, "turbine", { part: "turbine" }),
  line(200, 210, 420, 210, { part: "shaft" }),
  line(200, 218, 420, 218, { part: "shaft" }),
  text(310, 244, "shaft", { part: "shaft", small: true }),
  arrow(550, 210, 620, 210, { part: "net", tone: "action" }),
  text(626, 180, "w_{net}", { part: "net", tone: "action" }),
  box(230, 36, 160, 64, "heater", { part: "heater" }),
  arrow(310, -8, 310, 32, { part: "heater", tone: "action" }),
  text(326, 8, "q_{in}", { part: "heater", tone: "action", at: "start" }),
  path("M190 180V68H210", { part: "flow" }),
  arrow(208, 68, 226, 68, { part: "flow" }),
  path("M390 68H432V150", { part: "flow" }),
  arrow(432, 148, 432, 174, { part: "flow" }),
  box(230, 320, 160, 64, "cooler", { part: "cooler" }),
  path("M538 264V352H410", { part: "flow" }),
  arrow(412, 352, 394, 352, { part: "flow" }),
  path("M230 352H84V290", { part: "flow" }),
  arrow(84, 292, 84, 271, { part: "flow" }),
  arrow(310, 384, 310, 416, { part: "cooler", tone: "action" }),
  text(326, 404, "q_{out}", { part: "cooler", tone: "action", at: "start" }),
  text(56, 310, "1"),
  text(162, 120, "2"),
  text(460, 120, "3"),
  text(566, 310, "4"),
];

const dualEta = (r: number, up: number, cut: number) =>
  1 - (up * cut ** G - 1) / (r ** (G - 1) * (up - 1 + G * up * (cut - 1)));
const braytonEta = (rp: number) => 1 - 1 / rp ** ((G - 1) / G);

const lesson: Lesson = {
  id: "dual-brayton",
  course: "ME 1255",
  title: "Dual, Brayton and Ericsson cycles",
  topics: ["Dual and Brayton cycles"],
  asked:
    "The dual cycle in two finals: diagrams and efficiency for 6 marks, and its diagrams with those of Diesel for 3. One final asked for the Ericsson diagrams. Brayton was never asked.",
  recap: "write",
  stages: {
    dual: {
      label:
        "p-V and T-s diagram of the dual cycle, both worked out for air. On p-V, 1 to 2 is the compression, 2 to 3 goes straight up, 3 to 4 is flat, 4 to 5 is the expansion, and 5 to 1 goes straight down. On T-s the line gets flatter at 3.",
      draw: dualCycle,
    },
    plant: {
      label:
        "A closed gas turbine. The compressor sends air, 2, through the heater, and as 3 into the turbine. From there it goes as 4 through the cooler and as 1 back to the compressor. Turbine and compressor sit on one shaft, which also gives the net work.",
      draw: plant,
    },
    brayton: {
      label:
        "p-V and T-s diagram of the Brayton cycle, both worked out for air. On p-V, 2 to 3 is a flat line at the top, and 4 to 1 a flat line at the bottom. On T-s, 1 to 2 and 3 to 4 are vertical, and the other two are rising curves.",
      draw: braytonCycle,
    },
    ericsson: {
      label:
        "p-V and T-s diagram of the Ericsson cycle. On p-V, two flat lines are joined by two curves of constant temperature. On T-s those two are flat lines, and the lines of constant pressure are rising curves.",
      draw: ericssonCycle,
    },
    write: {
      steps: [
        "Dual: heat first at constant $V$ (2-3), then at constant $p$ (3-4)",
        "$\\eta = 1 - \\dfrac{\\alpha\\rho^\\gamma - 1}{r^{\\gamma-1}\\,[\\alpha - 1 + \\gamma\\alpha(\\rho - 1)]}$",
        "$r = V_1/V_2$, $\\alpha = p_3/p_2$, $\\rho = V_4/V_3$",
        "Brayton: two lines of constant $p$, two of constant $s$",
        "$\\eta = 1 - \\dfrac{1}{r_p^{(\\gamma-1)/\\gamma}}$ with $r_p = p_2/p_1$",
      ],
    },
  },
  scenes: [
    {
      id: "dual",
      title: "Between Otto and Diesel",
      lines: [
        {
          say: "In a real diesel engine, some fuel burns at once, and the rest burns slowly. The dual cycle copies both.",
          cue: "dual",
        },
        {
          say: "After the compression, the first part of the heat comes in at constant volume, as in Otto. The pressure jumps.",
          cue: "dual:23",
          formula: "\\alpha = \\dfrac{p_3}{p_2}",
        },
        {
          say: "The second part comes in at constant pressure, as in Diesel, up to the cut off at point four.",
          cue: "dual:34",
          formula: "\\rho = \\dfrac{V_4}{V_3}",
        },
        {
          say: "Then the gas expands, and loses its heat at constant volume.",
          cue: "dual:45,51",
          formula: "",
        },
      ],
      stop: {
        question:
          "How many processes has the dual cycle, and how many of them take in heat?",
        choices: [
          "Four, and one takes in heat",
          "Four, and two take in heat",
          "Five, and one takes in heat",
          "Five, and two take in heat",
        ],
        answer: 3,
        because:
          "1-2 compression, 2-3 and 3-4 heat in, 4-5 expansion, 5-1 heat out.",
      },
    },
    {
      id: "formula",
      title: "Its efficiency",
      lines: [
        {
          say: "Heat comes in twice, once with c v and once with c p.",
          cue: "dual:23,34",
          formula: "q_{in} = c_v(T_3 - T_2) + c_p(T_4 - T_3)",
        },
        {
          say: "Write all temperatures with T one, as for Diesel. Then we get this formula.",
          cue: "dual",
          formula:
            "\\small \\eta = 1 - \\dfrac{\\alpha\\rho^\\gamma - 1}{r^{\\gamma-1}\\,[\\alpha - 1 + \\gamma\\alpha(\\rho - 1)]}",
        },
        {
          say: "It holds both others. With rho equal to one it is Otto, and with alpha equal to one it is Diesel.",
          cue: "dual:23,34",
        },
      ],
    },
    {
      id: "plant",
      title: "Brayton: the gas turbine",
      lines: [
        {
          say: "Now no piston at all. In a gas turbine, air flows through the machines without a stop. This is the Brayton or Joule cycle.",
          cue: "plant",
          formula: "",
        },
        {
          say: "The compressor raises the pressure. Heat comes in at constant pressure, and the hot air turns the turbine.",
          cue: "plant:compressor,heater,turbine",
        },
        {
          say: "The turbine drives the compressor through the shaft. Only what is left over is useful work.",
          cue: "plant:shaft,net,turbine",
          formula: "w_{net} = c_p(T_3 - T_4) - c_p(T_2 - T_1)",
        },
        {
          say: "On p V we see two flat lines, one for the heater and one for the cooler.",
          cue: "brayton:23,41",
          formula: "r_p = \\dfrac{p_2}{p_1} = \\dfrac{p_3}{p_4}",
        },
        {
          say: "A jet engine takes fresh air and blows it out again. That is an open cycle, and the air around does the cooling.",
          cue: "plant:cooler",
          formula: "",
        },
      ],
    },
    {
      id: "numbers",
      title: "With numbers",
      lines: [
        {
          say: "Say the pressure rises eight times. Both machines then change the temperature by the same factor, one point eight one.",
          cue: "brayton:12,34",
          formula:
            "\\dfrac{T_2}{T_1} = \\dfrac{T_3}{T_4} = 8^{0.4/1.4} = 1.811",
        },
        {
          say: "So the efficiency depends only on the pressure ratio.",
          cue: "brayton",
          formula: "\\eta = 1 - \\dfrac{1}{1.811} = 44.8\\%",
        },
        {
          say: "With three hundred kelvin before the compressor, and thirteen hundred before the turbine, the turbine gives five hundred and eighty five.",
          cue: "brayton:34",
          formula: "w_T = 1.005 \\times 582.3 = 585",
        },
        {
          say: "But the compressor takes two hundred and forty five of them. A steam plant needs only a small pump for this.",
          cue: "brayton:12",
          formula: "w_C = 1.005 \\times 243.4 = 245",
        },
      ],
      stop: {
        question:
          "A Brayton cycle and an Otto cycle have the same temperature ratio in their compression. Which has the better ideal efficiency?",
        choices: [
          "Otto, because its heat comes in at constant volume",
          "Brayton, because it has no piston",
          "Both have the same",
          "It depends on the highest temperature",
        ],
        answer: 2,
        because:
          "In both, $\\eta = 1 - T_1/T_2$. In Otto $T_2/T_1$ is $r^{\\gamma-1}$, in Brayton $r_p^{(\\gamma-1)/\\gamma}$. That is the same thing written with volumes or with pressures.",
      },
    },
    {
      id: "ericsson",
      title: "Ericsson in short",
      lines: [
        {
          say: "The Ericsson cycle also has two lines of constant pressure. But its compression and expansion happen at constant temperature.",
          cue: "ericsson:12,34",
        },
        {
          say: "The heat given off from four to one can warm the air from two to three. Then its efficiency is that of Carnot.",
          cue: "ericsson:23,41",
          formula: "\\eta = 1 - \\dfrac{T_1}{T_3}",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "For the dual cycle, draw five points. Heat comes in first straight up, then flat.",
          cue: "write:1",
          formula: "",
        },
        {
          say: "Write the formula, and say what r, alpha and rho mean.",
          cue: "write:3",
        },
        {
          say: "For Brayton, draw two lines of constant pressure and two of constant entropy, and use the pressure ratio.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const rp = rand.of([5, 6, 7, 9, 10, 12]);
    const rp2 = rand.of([6, 8, 10]);
    const t1 = rand.of([290, 300, 310]);
    const t3 = rand.of([1100, 1200, 1400]);
    const x = tidy(rp2 ** ((G - 1) / G), 3);
    const t2 = tidy(t1 * x, 0);
    const t4 = tidy(t3 / x, 0);
    const turbineWork = tidy(CP * (t3 - t4), 0);
    const compressorWork = tidy(CP * (t2 - t1), 0);
    const r = rand.of([14, 15, 16, 18]);
    const up = rand.of([1.3, 1.5, 1.8]);
    const cut = rand.of([1.2, 1.4, 1.6]);
    const top = tidy(up * cut ** G - 1, 3);
    const bottom = tidy(up - 1 + G * up * (cut - 1), 3);
    const [p2, p3] = rand.of([
      [40, 60],
      [45, 63],
      [50, 65],
      [40, 72],
    ]);
    return [
      number(
        `A Brayton cycle with air has a pressure ratio of ${rp}. What is its ideal efficiency in percent? Take $\\gamma$ = 1.4.`,
        100 * braytonEta(rp),
        "%",
        `$\\eta = 1 - \\dfrac{1}{${rp}^{0.4/1.4}} = 1 - \\dfrac{1}{${tidy(rp ** (0.4 / 1.4), 3)}} = ${tidy(100 * braytonEta(rp))}$%.`,
      ),
      number(
        `In an ideal Brayton cycle the air has ${t1} K before the compressor, ${t2} K after it, ${t3} K before the turbine and ${t4} K after it. How much net work does it give, in kJ/kg? Take $c_p$ = 1.005 kJ/kg K.`,
        CP * (t3 - t4 - t2 + t1),
        "kJ/kg",
        `$w_T = 1.005 \\times ${t3 - t4} = ${turbineWork}$ and $w_C = 1.005 \\times ${t2 - t1} = ${compressorWork}$ kJ/kg. The rest is about ${tidy(CP * (t3 - t4 - t2 + t1), 0)} kJ/kg.`,
      ),
      number(
        `The turbine of a gas turbine plant gives ${turbineWork} kJ/kg, and its compressor needs ${compressorWork} kJ/kg. Which part of the turbine work goes to the compressor, in percent?`,
        (100 * compressorWork) / turbineWork,
        "%",
        `$${compressorWork}/${turbineWork} = ${tidy((100 * compressorWork) / turbineWork)}$%. This is called the back work ratio.`,
      ),
      number(
        `A dual cycle has $r$ = ${r}, a pressure ratio $\\alpha = p_3/p_2$ = ${up} and a cut-off ratio $\\rho = V_4/V_3$ = ${cut}. What is its efficiency in percent? Take $\\gamma$ = 1.4.`,
        100 * dualEta(r, up, cut),
        "%",
        `$\\alpha\\rho^\\gamma - 1 = ${top}$ and $(\\alpha - 1) + \\gamma\\alpha(\\rho - 1) = ${bottom}$. So $\\eta = 1 - \\dfrac{${top}}{${bottom} \\times ${tidy(r ** 0.4, 3)}} = ${tidy(100 * dualEta(r, up, cut))}$%.`,
      ),
      number(
        `In a dual cycle the pressure is ${p2} bar after the compression, and ${p3} bar is its highest value. How big is the pressure ratio $\\alpha$ of the heating at constant volume?`,
        p3 / p2,
        "",
        `$\\alpha = p_3/p_2 = ${p3}/${p2} = ${tidy(p3 / p2, 2)}$. The heating at constant pressure does not change it.`,
      ),
      sort(
        rand,
        "How does the heat come in?",
        {
          "At constant volume": ["Otto cycle"],
          "At constant pressure": ["Diesel cycle", "Brayton cycle"],
          Both: ["Dual cycle"],
        },
        "This is what gives each cycle its shape on the $p$-$V$ diagram.",
      ),
      order(
        rand,
        "Follow the air of a closed gas turbine, starting at the lowest temperature.",
        ["Compressor", "Heater", "Turbine", "Cooler"],
        "It is coldest before the compressor. The compressor warms it, the heater makes it hottest, and turbine and cooler bring it back.",
      ),
      choice(
        rand,
        "Which diagram shows a dual cycle on p-V?",
        [
          "Straight up and then flat at the top, straight down on the right",
          "Straight up on the left, straight down on the right, no flat line",
          "Flat at the top and flat at the bottom",
          "Flat at the top, straight down on the right, nothing straight up",
        ],
        "The line straight up is the heat at constant volume, and the flat one the heat at constant pressure. With only the first it is Otto, with only the second Diesel, and with two flat lines Brayton.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Draw the p-V and the T-s diagram of the dual combustion cycle. Name its processes, and write the formula of its efficiency with the meaning of each symbol.",
      guide: [
        [
          2,
          "Both diagrams with five states. On $p$-$V$: up at constant $V$, flat at constant $p$, and down at constant $V$",
        ],
        [
          1,
          "1-2 compression and 4-5 expansion without heat, 2-3 heat at constant $V$, 3-4 heat at constant $p$, 5-1 heat out at constant $V$",
        ],
        [
          2,
          "$\\eta = 1 - \\dfrac{\\alpha\\rho^\\gamma - 1}{r^{\\gamma-1}\\,[\\alpha - 1 + \\gamma\\alpha(\\rho - 1)]}$",
        ],
        [
          1,
          "$r = V_1/V_2$ compression ratio, $\\alpha = p_3/p_2$ pressure ratio, $\\rho = V_4/V_3$ cut-off ratio, $\\gamma = c_p/c_v$",
        ],
      ],
      figure: {
        label:
          "p-V diagram and T-s diagram of the dual cycle with states 1 to 5.",
        draw: dualCycle,
      },
    }),
    (rand) => {
      const rp = rand.of([6, 8, 10]);
      const t3 = rand.of([1200, 1300, 1400]);
      const x = tidy(rp ** (0.4 / 1.4), 3);
      const t2 = tidy(300 * x);
      const t4 = tidy(t3 / x);
      const wC = tidy(CP * (t2 - 300));
      const wT = tidy(CP * (t3 - t4));
      const heat = tidy(CP * (t3 - t2));
      return {
        ask: `Air enters the compressor of an ideal Brayton cycle at 300 K. The pressure ratio is ${rp}, and the air enters the turbine at ${t3} K. Draw both diagrams, and find the net work and the efficiency. Take $c_p$ = 1.005 kJ/kg K and $\\gamma$ = 1.4.`,
        guide: [
          [1, "$p$-$V$ and $T$-$s$ diagram with states 1 to 4"],
          [
            1,
            `$${rp}^{0.4/1.4} = ${x}$, so $T_2 = 300 \\times ${x} = ${t2}$ K and $T_4 = ${t3}/${x} = ${t4}$ K`,
          ],
          [
            1,
            `$w_T = 1.005\\,(${t3} - ${t4}) = ${wT}$ and $w_C = 1.005\\,(${t2} - 300) = ${wC}$ kJ/kg`,
          ],
          [
            1,
            `$w_{net} = ${tidy(wT - wC)}$ and $q_{in} = 1.005\\,(${t3} - ${t2}) = ${heat}$ kJ/kg`,
          ],
          [
            1,
            `$\\eta = ${tidy(wT - wC)}/${heat} = ${tidy((100 * (wT - wC)) / heat)}$%, the same as $1 - 1/${x}$`,
          ],
        ],
        figure: {
          label:
            "p-V diagram and T-s diagram of the Brayton cycle with states 1 to 4.",
          draw: braytonCycle,
        },
      };
    },
  ],
  past: {
    test: [],
    final: [
      "4731ec68-a8ee-42c2-9589-e8fb8c3aa8bd",
      "ea4f2418-80dd-4bef-ac2e-521e5fe17de8",
      "c1a2b06d-b3f9-4f11-b452-dce22964cd26",
    ],
  },
};
export default lesson;
