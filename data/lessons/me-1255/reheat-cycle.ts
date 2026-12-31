import { arrow, box, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { pump, reheatPv, reheatTs, turbine } from "./parts-me1255-b";
import { tidy } from "./parts-thermo-a";

/** The plant: one boiler, two turbines, a condenser and a pump. */
const plant: Draw = [
  box(20, 40, 150, 210, [], { part: "boiler" }),
  text(95, 70, "boiler", { part: "boiler" }),
  arrow(170, 80, 264, 80, { part: "steam" }),
  text(218, 50, "3"),
  turbine(270, 80, "HP", { part: "hp" }),
  path("M380 135V165H170", { part: "reheat", tone: "action" }),
  path("M170 165H80L130 190L80 215H170", { part: "reheat", tone: "action" }),
  path("M170 215H460V80H476", { part: "reheat", tone: "action" }),
  arrow(470, 80, 504, 80, { part: "reheat", tone: "action" }),
  text(402, 162, "4"),
  text(320, 244, "5"),
  turbine(510, 80, "LP", { part: "lp" }),
  arrow(610, 134, 610, 284, { part: "exit" }),
  text(634, 214, "6"),
  box(510, 290, 160, 66, "condenser", { part: "condenser" }),
  arrow(510, 323, 344, 323, { part: "feed" }),
  text(430, 294, "1"),
  pump(310, 323, { part: "pump" }),
  text(310, 384, "pump", { part: "pump" }),
  path("M280 323H95", { part: "feed" }),
  arrow(95, 323, 95, 256, { part: "feed" }),
  text(190, 294, "2"),
];

/** Before the first turbine: 100 bar and 500 °C. */
const H3 = 3375.1;
/** Saturated at 0.1 bar, and the water after the pump. */
const LOW = { hf: 191.8, hfg: 2392.1, sf: 0.6492, sg: 8.1488, h2: 201.9 };
/** Reheat pressure in bar, h4, and h5 and s5 at 500 °C. From the NIST tables. */
const AGAIN = [
  [10, 2783.8, 3479.1, 7.7641],
  [15, 2867.1, 3473.7, 7.5718],
  [20, 2930.8, 3468.2, 7.4337],
  [30, 3028.4, 3457.2, 7.2359],
] as const;

const solve = ([, h4, h5, s5]: readonly [number, number, number, number]) => {
  const x6 = tidy((s5 - LOW.sf) / (LOW.sg - LOW.sf), 3);
  const h6 = tidy(LOW.hf + x6 * LOW.hfg);
  const first = tidy(H3 - h4);
  const second = tidy(h5 - h6);
  const net = tidy(first + second - (LOW.h2 - LOW.hf));
  const heat = tidy(H3 - LOW.h2 + h5 - h4);
  return { x6, h6, first, second, net, heat, eta: (net / heat) * 100 };
};

const lesson: Lesson = {
  id: "reheat-cycle",
  course: "ME 1255",
  title: "Reheat cycle",
  topics: ["Reheat cycle"],
  asked:
    "No paper has asked for this cycle by name. One final asked for 3 marks how to raise the Rankine efficiency, and reheat belongs in that answer.",
  recap: "write",
  stages: {
    ts: {
      label:
        "T-s diagram of a reheat cycle. The steam falls from 3, at 100 bar and 500 degrees, to 4 at 10 bar, close to the dome. It is heated again to 5 at 500 degrees, and falls to 6, just inside the dome. A dashed line from 4 down shows how far left a single expansion would end. The pump step is drawn larger than it is.",
      draw: reheatTs(),
    },
    plant: {
      label:
        "The plant. The boiler gives steam, 3, to the high pressure turbine HP. Its exit, 4, goes back through the boiler and comes out hot as 5 for the low pressure turbine LP. From there it goes as 6 to the condenser, as water 1 to the pump, and as 2 to the boiler.",
      draw: plant,
    },
    pv: {
      label:
        "p-v diagram with scales in powers of ten. The expansion has two parts, 3 to 4 and 5 to 6, with a short flat step from 4 to 5 at 10 bar.",
      draw: reheatPv(),
    },
    values: {
      head: ["", "No reheat", "Reheat at 10 bar"],
      rows: [
        ["Dryness at the exit", "0.79", "0.95"],
        ["Turbine work, kJ/kg", "1285", "1609"],
        ["Net work, kJ/kg", "1275", "1599"],
        ["Heat in, kJ/kg", "3173", "3868"],
        ["Efficiency", "40.2%", "41.3%"],
      ],
    },
    write: {
      steps: [
        "Draw the $T$-$s$ diagram with states 1 to 6",
        "$s_4 = s_3$ and $s_6 = s_5$",
        "$w_T = (h_3 - h_4) + (h_5 - h_6)$",
        "$q_{in} = (h_3 - h_2) + (h_5 - h_4)$",
        "$\\eta = (w_T - w_P)/q_{in}$",
      ],
    },
  },
  scenes: [
    {
      id: "why",
      title: "Too much water",
      lines: [
        {
          say: "A high boiler pressure is good for the efficiency. But then the steam expands deep into the dome, along this dashed line.",
          cue: "ts:34,wet",
        },
        {
          say: "Here one fifth of it would be water at the end. Drops hit the blades of the turbine and wear them away.",
          cue: "ts:wet",
          formula: "x = 0.79",
        },
        {
          say: "So we stop halfway, and heat the steam again. That is reheat.",
          cue: "ts:45",
          formula: "",
        },
        {
          say: "Then it expands a second time, and now it ends almost dry.",
          cue: "ts:56",
          formula: "x_6 = 0.95",
        },
      ],
    },
    {
      id: "plant",
      title: "Two turbines",
      lines: [
        {
          say: "The plant needs two turbines. The first one, H P, works with high pressure steam from the boiler.",
          cue: "plant:boiler,steam,hp",
        },
        {
          say: "Its steam goes back to the boiler, through pipes in the hot gas. This happens at constant pressure.",
          cue: "plant:reheat",
          formula: "q_{reheat} = h_5 - h_4",
        },
        {
          say: "The low pressure turbine, L P, takes it down to the condenser. The rest is an ordinary Rankine cycle.",
          cue: "plant:lp,exit,condenser,pump,feed",
          formula: "",
        },
        {
          say: "On the p v diagram, reheat is the short flat step between the two expansions.",
          cue: "pv:45",
        },
      ],
      stop: {
        question: "What changes for the steam in the reheater?",
        choices: [
          "Its pressure and temperature both rise",
          "Its temperature rises, its pressure stays",
          "Its pressure rises, its entropy stays",
          "It turns into water and boils again",
        ],
        answer: 1,
        because:
          "A reheater is a set of pipes in the boiler. It gives heat at constant pressure, so $T$, $h$ and $s$ rise.",
      },
    },
    {
      id: "sums",
      title: "Two works, two heats",
      lines: [
        {
          say: "Now add up. Both turbines give work.",
          cue: "ts:34,56",
          formula: "w_T = (h_3 - h_4) + (h_5 - h_6)",
        },
        {
          say: "And heat comes in twice. Forgetting the second heat is the usual mistake.",
          cue: "ts:23,45",
          formula: "q_{in} = (h_3 - h_2) + (h_5 - h_4)",
        },
        {
          say: "Take one hundred bar at first, reheat at ten bar, and five hundred degrees both times.",
          cue: "values:1",
          formula: "",
        },
        {
          say: "The work grows by a quarter. The efficiency grows by only one point, because more heat goes in as well.",
          cue: "values:5",
          formula: "\\eta = \\dfrac{1599}{3868} = 41.3\\%",
        },
      ],
      stop: {
        question: "What is the main reason for reheating?",
        choices: [
          "It saves the pump",
          "It makes the condenser colder",
          "It lowers the heat that the boiler gives",
          "It keeps the steam dry at the end of the turbine",
        ],
        answer: 3,
        because:
          "The gain in efficiency is small. The dry exit is what lets a plant use a very high boiler pressure.",
      },
    },
    {
      id: "pressure",
      title: "Where to stop",
      lines: [
        {
          say: "Where should the first expansion stop? If it stops very low, much heat comes in at a low temperature. That is bad.",
          cue: "ts:34,45",
          formula: "",
        },
        {
          say: "If it stops very high, the second expansion ends wet again. About a quarter of the boiler pressure is best for the efficiency.",
          cue: "ts:45,56",
          formula: "p_{reheat} \\approx 0.2 \\text{ to } 0.25\\; p_{boiler}",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw the T s diagram with six states. Both turbines go straight down.",
          cue: "write:2",
          formula: "",
        },
        {
          say: "Add two works, and add two heats.",
          cue: "write:4",
        },
        {
          say: "Then the efficiency is the net work over all the heat.",
          cue: "write:5",
        },
        {
          say: "And say why it is done: a dry turbine exit, more work, and a slightly better efficiency.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const one = rand.of(AGAIN);
    const got = solve(one);
    const two = rand.of(AGAIN);
    const all = solve(two);
    const given = `$h_2$ = ${LOW.h2}, $h_3$ = ${H3}, $h_4$ = ${two[1]} and $h_5$ = ${two[2]} kJ/kg`;
    return [
      number(
        `Steam is reheated to 500 °C at ${one[0]} bar, where $s_5$ = ${one[3]} kJ/kg K. It then expands without losses to 0.1 bar, with $s_f$ = 0.6492 and $s_g$ = 8.1488 kJ/kg K. How big is its dryness fraction at the end?`,
        got.x6,
        "",
        `$x_6 = \\dfrac{${one[3]} - 0.6492}{8.1488 - 0.6492} = ${got.x6}$.`,
      ),
      number(
        `A reheat cycle has ${given}. State 2 is the water after the pump, 3 to 4 the first turbine, 4 to 5 the reheater. How much heat goes in for each kilogram, in kJ?`,
        all.heat,
        "kJ/kg",
        `Twice: $(${H3} - ${LOW.h2}) + (${two[2]} - ${two[1]}) = ${all.heat}$ kJ/kg.`,
        1,
      ),
      number(
        `In a reheat cycle the first turbine lowers the enthalpy from ${H3} to ${two[1]} kJ/kg, and the second one from ${two[2]} to ${all.h6} kJ/kg. The pump needs 10.1 kJ/kg. What is the net work, in kJ/kg?`,
        all.net,
        "kJ/kg",
        `$${all.first} + ${all.second} - 10.1 = ${all.net}$ kJ/kg.`,
        1,
      ),
      number(
        `A reheat cycle gives ${all.net} kJ/kg of net work. Its boiler gives ${tidy(H3 - LOW.h2)} kJ/kg, and its reheater ${tidy(two[2] - two[1])} kJ/kg. What is its efficiency in percent?`,
        all.eta,
        "%",
        `All the heat counts: $\\dfrac{${all.net}}{${tidy(H3 - LOW.h2)} + ${tidy(two[2] - two[1])}} = ${tidy(all.eta)}$%.`,
      ),
      sort(
        rand,
        "What happens in each process of a reheat cycle?",
        {
          "Work out": ["3 to 4, first turbine", "5 to 6, second turbine"],
          "Heat in": ["2 to 3, boiler", "4 to 5, reheater"],
          "Heat out": ["6 to 1, condenser"],
        },
        "Two processes give work and two take in heat. That is why both formulas have two brackets.",
      ),
      order(
        rand,
        "Follow the steam from the exit of the boiler.",
        [
          "High pressure turbine",
          "Reheater",
          "Low pressure turbine",
          "Condenser",
          "Pump",
        ],
        "The reheater lies between the two turbines, and the pump comes after the condenser, when all is water.",
      ),
      choice(
        rand,
        "A cycle has a very low reheat pressure. Why can its efficiency be worse than with a higher one?",
        [
          "The reheat brings in much heat at a low mean temperature",
          "The steam at the end of the second turbine gets too wet",
          "The pump has to work against the reheat pressure",
          "The first turbine gives no work any more",
        ],
        "The cooler the steam that is reheated, the lower the mean temperature of the added heat. And $\\eta = 1 - T_{out}/T_{in, mean}$.",
      ),
    ];
  },
  written: [
    (rand) => {
      const one = rand.of(AGAIN);
      const got = solve(one);
      return {
        ask: `Steam enters the first turbine of an ideal reheat cycle at 100 bar and 500 °C, with $h_3$ = ${H3} kJ/kg. It leaves at ${one[0]} bar with $h_4$ = ${one[1]} kJ/kg, and is reheated to 500 °C, where $h_5$ = ${one[2]} kJ/kg and $s_5$ = ${one[3]} kJ/kg K. The condenser works at 0.1 bar: $h_f$ = 191.8, $h_{fg}$ = 2392.1 kJ/kg, $s_f$ = 0.6492 and $s_g$ = 8.1488 kJ/kg K. The pump needs 10.1 kJ/kg. Sketch the $T$-$s$ diagram and find the dryness fraction at the exit, the net work and the efficiency.`,
        guide: [
          [
            1,
            "$T$-$s$ diagram with six states: two vertical expansions, and a reheat between them",
          ],
          [
            1,
            `$x_6 = \\dfrac{${one[3]} - 0.6492}{7.4996} = ${got.x6}$ and $h_6 = 191.8 + ${got.x6} \\times 2392.1 = ${got.h6}$ kJ/kg`,
          ],
          [
            1,
            `$w_{net} = ${got.first} + ${got.second} - 10.1 = ${got.net}$ kJ/kg`,
          ],
          [
            1,
            `$h_2 = 201.9$, so $q_{in} = (${H3} - 201.9) + (${one[2]} - ${one[1]}) = ${got.heat}$ kJ/kg`,
          ],
          [1, `$\\eta = ${got.net}/${got.heat} = ${tidy(got.eta)}$%`],
        ],
        figure: {
          label:
            "T-s diagram of the reheat cycle with states 1 to 6: two vertical expansions, 3 to 4 and 5 to 6, with the reheat 4 to 5 between them.",
          draw: reheatTs(),
        },
      };
    },
  ],
  past: {
    test: [],
    final: ["61b5278c-3373-4016-8ac9-4c3873137efb"],
  },
};
export default lesson;
