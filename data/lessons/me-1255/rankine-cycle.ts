import { arrow, box, circle, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { coilBox, pump, rankinePv, rankineTs, turbine } from "./parts-me1255-b";
import { tidy } from "./parts-thermo-a";

/** Boiler, turbine, condenser and pump in a ring, with the four states. */
const plant: Draw = [
  box(70, 60, 150, 130, "boiler", { part: "boiler" }),
  arrow(4, 125, 64, 125, { part: "boiler", tone: "action" }),
  text(4, 92, "q_{in}", { part: "boiler", tone: "action", at: "start" }),
  arrow(220, 125, 424, 125, { part: "steam" }),
  text(320, 94, "3"),
  turbine(430, 125, "turbine", { part: "turbine" }),
  arrow(560, 125, 610, 125, { part: "turbine", tone: "action" }),
  text(616, 125, "w_T", { part: "turbine", tone: "action", at: "start" }),
  arrow(500, 178, 500, 278, { part: "exit" }),
  text(526, 236, "4"),
  coilBox(430, 284, 140, 80, { part: "condenser" }),
  text(500, 392, "condenser", { part: "condenser" }),
  arrow(610, 324, 666, 324, { part: "condenser", tone: "action" }),
  text(674, 290, "q_{out}", { part: "condenser", tone: "action", at: "end" }),
  arrow(430, 324, 308, 324, { part: "feed" }),
  text(370, 296, "1"),
  pump(274, 324, { part: "pump" }),
  text(274, 388, "pump", { part: "pump" }),
  arrow(274, 236, 274, 288, { part: "pump", tone: "action" }),
  text(290, 250, "w_P", { part: "pump", tone: "action", at: "start" }),
  path("M244 324H145", { part: "feed" }),
  arrow(145, 324, 145, 196, { part: "feed" }),
  text(118, 262, "2"),
];

/** Saturated water and steam at 0.1 bar. */
const LOW = { hf: 191.8, hfg: 2392.1, sf: 0.6492, sg: 8.1488, v: 0.00101 };
/** Steam before the turbine: bar, °C, h3 and s3 from the NIST tables. */
const HOT = [
  [20, 400, 3248.3, 7.1292],
  [40, 400, 3214.5, 6.7714],
  [60, 500, 3423.1, 6.8826],
  [80, 500, 3399.5, 6.7266],
] as const;

const solve = ([p, , h3, s3]: readonly [number, number, number, number]) => {
  const x4 = tidy((s3 - LOW.sf) / (LOW.sg - LOW.sf), 3);
  const h4 = tidy(LOW.hf + x4 * LOW.hfg);
  const wP = tidy(LOW.v * (p - 0.1) * 100);
  const h2 = tidy(LOW.hf + wP);
  const net = tidy(h3 - h4 - wP);
  const heat = tidy(h3 - h2);
  return { x4, h4, wP, h2, net, heat, eta: (net / heat) * 100 };
};

const lesson: Lesson = {
  id: "rankine-cycle",
  course: "ME 1255",
  title: "Rankine cycle and thermal efficiency",
  topics: ["Rankine cycle", "Thermal efficiency"],
  asked:
    "The cycle itself in two finals, for 3 and 5 marks: why superheat, and how to raise the efficiency. Thermal efficiency in six finals for 4 marks, mostly as a claim to check.",
  recap: "write",
  stages: {
    plant: {
      label:
        "A steam power plant as a ring. The boiler gives steam, state 3, to the turbine. Wet steam, state 4, goes down to the condenser. Water, state 1, goes to the pump, and with high pressure, state 2, back to the boiler.",
      draw: plant,
    },
    ts: {
      label:
        "T-s diagram of the Rankine cycle at 40 bar, 400 degrees and 0.1 bar. 1 to 2 is a short step up. 2 to 3 climbs, runs flat through the dome while water boils, and climbs again. 3 to 4 falls straight into the dome. 4 to 1 runs flat back. A dashed line shows the expansion without superheat, which ends further left. The pump step is drawn larger than it is.",
      draw: rankineTs(),
    },
    pv: {
      label:
        "p-v diagram of the same cycle, with scales in powers of ten. 1 to 2 goes straight up, 2 to 3 runs flat at 40 bar, 3 to 4 falls, and 4 to 1 runs flat back at 0.1 bar.",
      draw: rankinePv(),
    },
    values: {
      head: ["State", "$h$, kJ/kg", "From"],
      rows: [
        ["1 water", "192", "table, 0.1 bar"],
        ["2 water", "196", "$h_1 + v_1\\Delta p$"],
        ["3 steam", "3214", "table, 40 bar, 400 °C"],
        ["4 wet", "2145", "$s_4 = s_3$, so $x_4 = 0.816$"],
      ],
    },
    better: {
      head: ["Change", "Why it helps", "Turbine exit"],
      rows: [
        ["Superheat", "heat comes in hotter", "drier"],
        ["Higher boiler pressure", "water boils hotter", "wetter"],
        ["Lower condenser pressure", "heat leaves colder", "wetter"],
        ["Reheat", "a second hot heating", "much drier"],
        ["Regeneration", "steam preheats the water", "same"],
      ],
    },
    carnot: {
      head: ["", "Carnot", "Rankine"],
      rows: [
        ["Heat comes in", "at one temperature", "at one pressure"],
        ["Condenser", "stops at wet steam", "ends at water"],
        ["Pressure rises in", "a big compressor", "a small pump"],
        ["Efficiency", "the highest possible", "lower"],
        ["Used", "only to compare", "in real plants"],
      ],
    },
    claim: {
      label:
        "An engine between 1500 kelvin and 500 kelvin. The fuel brings 5.83 kilowatts, and the claimed power is 4 kilowatts.",
      draw: [
        box(230, 20, 200, 70, "1500 K", { part: "limits" }),
        circle(330, 205, 56, "engine", { part: "engine" }),
        box(230, 330, 200, 70, "500 K", { part: "limits" }),
        arrow(330, 90, 330, 145, { part: "fuel", tone: "action" }),
        text(350, 118, "5.83 kW from fuel", {
          part: "fuel",
          tone: "action",
          at: "start",
        }),
        arrow(386, 205, 480, 205, { part: "power", tone: "action" }),
        text(496, 205, "4 kW ?", {
          part: "power",
          tone: "action",
          at: "start",
        }),
        arrow(330, 261, 330, 326),
      ],
    },
    write: {
      steps: [
        "Draw the plant and the $T$-$s$ diagram, with states 1 to 4",
        "$s_4 = s_3$ gives $x_4$, and then $h_4 = h_f + x_4h_{fg}$",
        "$w_{net} = (h_3 - h_4) - (h_2 - h_1)$ and $q_{in} = h_3 - h_2$",
        "$\\eta = w_{net}/q_{in}$",
        "A claim: compare it with $1 - T_{min}/T_{max}$, in kelvin",
      ],
    },
  },
  scenes: [
    {
      id: "plant",
      title: "Water in a ring",
      lines: [
        {
          say: "Most big power stations send the same water round and round. The Rankine cycle is the ideal form of that ring.",
          cue: "plant",
        },
        {
          say: "A small pump pushes water up to boiler pressure. The boiler heats it, boils it, and makes the steam even hotter.",
          cue: "plant:pump,feed,boiler",
          formula: "q_{in} = h_3 - h_2",
        },
        {
          say: "The steam turns the turbine, and that is the work we want.",
          cue: "plant:steam,turbine",
          formula: "w_T = h_3 - h_4",
        },
        {
          say: "The condenser cools the used steam until all of it is water. This heat is lost, but water is easy to pump again.",
          cue: "plant:exit,condenser",
          formula: "q_{out} = h_4 - h_1",
        },
        {
          say: "Each part is a steady flow device, so each amount is only a difference of two enthalpies.",
          cue: "plant:boiler,turbine,condenser,pump",
          formula: "\\eta = \\dfrac{w_T - w_P}{q_{in}}",
        },
      ],
    },
    {
      id: "diagrams",
      title: "The two diagrams",
      lines: [
        {
          say: "Here is the T s diagram. Under the grey dome, water and steam exist together. Left of it is water, right of it is dry steam.",
          cue: "ts",
          formula: "",
        },
        {
          say: "The pump adds no entropy, so it goes straight up. In reality this step is less than one degree. We draw it bigger to see it.",
          cue: "ts:12",
        },
        {
          say: "The boiler works at constant pressure. The water warms up, boils at one temperature, and then the steam gets superheated.",
          cue: "ts:23",
        },
        {
          say: "The ideal turbine goes straight down, into wet steam. The condenser runs flat back to water.",
          cue: "ts:34,41",
        },
        {
          say: "On the p v diagram, the boiler and the condenser are the two flat lines.",
          cue: "pv:23,41",
        },
      ],
      stop: {
        question: "Which two processes of the Rankine cycle have no heat flow?",
        choices: [
          "Boiler and condenser",
          "Pump and turbine",
          "Turbine and condenser",
          "Boiler and pump",
        ],
        answer: 1,
        because:
          "Pump and turbine are ideal and insulated, so $s$ stays the same. They are the two upright lines on the $T$-$s$ diagram.",
      },
    },
    {
      id: "example",
      title: "With numbers",
      lines: [
        {
          say: "Take steam of forty bar and four hundred degrees, and a condenser at a tenth of a bar. These enthalpies come from the steam table.",
          cue: "values",
        },
        {
          say: "State four is found through entropy. It equals the entropy at three, and that gives eighty two percent steam.",
          cue: "values:4",
          formula: "x_4 = \\dfrac{6.771 - 0.649}{8.149 - 0.649} = 0.816",
        },
        {
          say: "The turbine gives one thousand and sixty nine. The pump takes only four of them.",
          cue: "values:4",
          formula: "w_{net} = 1069 - 4 = 1065",
        },
        {
          say: "So about thirty five percent of the heat turns into work.",
          cue: "values:4",
          formula: "\\eta = \\dfrac{1065}{3214 - 196} = 35.3\\%",
        },
      ],
    },
    {
      id: "better",
      title: "Superheat and more",
      lines: [
        {
          say: "Without a superheater, steam enters the turbine on the dome. The dashed line shows that it leaves much wetter.",
          cue: "ts:wet",
          formula: "x_4 = 0.72 \\;\\text{ instead of }\\; 0.82",
        },
        {
          say: "Drops of water hit the blades and wear them away. Superheat keeps the steam drier, and also raises the efficiency.",
          cue: "ts:super,34",
        },
        {
          say: "All other ways follow one rule: take heat in at a higher temperature, or give it away at a lower one.",
          cue: "better:5",
          formula: "\\eta = 1 - \\dfrac{T_{out}}{T_{in, mean}}",
        },
        {
          say: "Carnot would be better still, but it needs a machine that compresses wet steam. So real plants follow Rankine.",
          cue: "carnot",
          formula: "",
        },
      ],
      stop: {
        question:
          "The boiler pressure goes up, and the steam temperature before the turbine stays the same. What happens at the turbine exit?",
        choices: [
          "The steam is drier",
          "Nothing changes",
          "The steam is superheated",
          "The steam is wetter",
        ],
        answer: 3,
        because:
          "At a higher pressure and the same temperature, $s_3$ is smaller. The vertical line moves left, so it ends deeper in the dome.",
      },
    },
    {
      id: "claim",
      title: "Is the claim possible?",
      lines: [
        {
          say: "Thermal efficiency is work out over heat in, for every engine. With fuel, the heat is the mass times its calorific value.",
          cue: "claim:fuel,power",
          formula: "\\eta = \\dfrac{3600\\,P}{\\dot m_f \\times CV}",
        },
        {
          say: "Say an engine gives four kilowatts from half a kilogram of fuel an hour, with forty two thousand kilojoules in each kilogram.",
          cue: "claim:fuel,power",
          formula:
            "\\eta = \\dfrac{3600 \\times 4}{0.5 \\times 42000} = 68.6\\%",
        },
        {
          say: "It works between fifteen hundred and five hundred kelvin. Carnot allows sixty six point seven percent, so the claim is false.",
          cue: "claim:limits",
          formula: "1 - \\dfrac{500}{1500} = 66.7\\% < 68.6\\%",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw the ring and the T s diagram, with the same four numbers.",
          cue: "write:1",
          formula: "",
        },
        {
          say: "Find state four with entropy, and then its enthalpy.",
          cue: "write:2",
        },
        {
          say: "Then the net work, the heat of the boiler, and the efficiency.",
          cue: "write:4",
        },
        {
          say: "For a claim, compare its efficiency with Carnot, and always in kelvin.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const hot = rand.of(HOT);
    const got = solve(hot);
    const other = rand.of(HOT);
    const all = solve(other);
    const [power, fuel] = rand.of([
      [2.4, 0.6],
      [2.8, 0.6],
      [6, 1.4],
      [4.5, 1],
    ]);
    const [litres, out] = rand.of([
      [18, 40],
      [20, 50],
      [25, 60],
      [15, 36],
    ]);
    const [th, tc] = rand.of([
      [1127, 427],
      [1327, 527],
      [1527, 327],
      [1727, 627],
    ]);
    return [
      number(
        `Steam at ${hot[0]} bar and ${hot[1]} °C has $s_3$ = ${hot[3]} kJ/kg K. It expands without friction or heat loss to 0.1 bar, where $s_f$ = 0.6492 and $s_g$ = 8.1488 kJ/kg K. How big is the dryness fraction at the turbine exit?`,
        got.x4,
        "",
        `$s_4 = s_3$, so $x_4 = \\dfrac{${hot[3]} - 0.6492}{8.1488 - 0.6492} = ${got.x4}$.`,
      ),
      number(
        `A Rankine cycle has $h_1$ = 191.8, $h_2$ = ${all.h2}, $h_3$ = ${other[2]} and $h_4$ = ${all.h4} kJ/kg. State 1 is the water that leaves the condenser, state 3 the steam that leaves the boiler. What is its efficiency in percent?`,
        all.eta,
        "%",
        `$w_{net} = (${other[2]} - ${all.h4}) - (${all.h2} - 191.8) = ${all.net}$ and $q_{in} = ${other[2]} - ${all.h2} = ${all.heat}$ kJ/kg. So $\\eta = ${tidy(all.eta)}$%.`,
      ),
      number(
        `The pump of a Rankine cycle raises water from 0.1 bar to ${hot[0]} bar. The specific volume of the water is 0.00101 m³/kg. How much work does the ideal pump need, in kJ/kg?`,
        LOW.v * (hot[0] - 0.1) * 100,
        "kJ/kg",
        `$w_P = v\\,\\Delta p = 0.00101 \\times (${hot[0] * 100} - 10)$ kPa $= ${tidy(LOW.v * (hot[0] - 0.1) * 100, 2)}$ kJ/kg.`,
        3,
      ),
      number(
        `An engine develops ${power} kW and burns ${fuel} kg of fuel per hour. The fuel gives 42 000 kJ/kg. What is its thermal efficiency in percent?`,
        ((3600 * power) / (fuel * 42000)) * 100,
        "%",
        `The heat is ${fuel} × 42 000 / 3600 = ${tidy((fuel * 42000) / 3600, 2)} kW. So $\\eta = ${power}/${tidy((fuel * 42000) / 3600, 2)} = ${tidy(((3600 * power) / (fuel * 42000)) * 100)}$%.`,
      ),
      number(
        `A car engine delivers ${out} kW and burns ${litres} litres of petrol per hour. One litre has a mass of 0.75 kg, and one kilogram gives 44 000 kJ. What is its efficiency in percent?`,
        ((3600 * out) / (litres * 0.75 * 44000)) * 100,
        "%",
        `The fuel is ${litres} × 0.75 = ${tidy(litres * 0.75, 2)} kg/h, which gives ${tidy((litres * 0.75 * 44000) / 3600)} kW. So $\\eta = ${out}/${tidy((litres * 0.75 * 44000) / 3600)} = ${tidy(((3600 * out) / (litres * 0.75 * 44000)) * 100)}$%.`,
      ),
      number(
        `The hottest point of an engine cycle is ${th} °C and the coldest is ${tc} °C. Above which efficiency, in percent, is a claim impossible?`,
        (1 - (tc + 273) / (th + 273)) * 100,
        "%",
        `Carnot, in kelvin: $1 - \\dfrac{${tc + 273}}{${th + 273}} = ${tidy((1 - (tc + 273) / (th + 273)) * 100)}$%.`,
      ),
      sort(
        rand,
        "What does each change of a Rankine cycle do to the steam at the turbine exit?",
        {
          Drier: [
            "More superheat, same pressure",
            "Reheat between two turbines",
          ],
          Wetter: [
            "Higher boiler pressure, same steam temperature",
            "Lower condenser pressure",
          ],
        },
        "Superheat and reheat move the expansion to the right on the $T$-$s$ diagram. The other two move its end deeper into the dome.",
      ),
      order(
        rand,
        "Follow the water of a Rankine cycle, starting at the exit of the condenser.",
        [
          "The pump raises its pressure",
          "It is warmed up to its boiling point",
          "It boils at constant temperature",
          "The steam is superheated",
          "The steam expands in the turbine",
        ],
        "Warming, boiling and superheating all happen in the boiler, at one pressure.",
      ),
      choice(
        rand,
        "Why does a Rankine cycle condense all of the steam to water, although that wastes heat?",
        [
          "Pumping water needs far less work than compressing steam",
          "The boiler can't heat steam a second time",
          "Water carries more energy than steam",
          "The turbine needs water to turn",
        ],
        "The work of a pump is about $v\\,\\Delta p$, and water has a very small volume. In the example it took only 4 of 1069 kJ/kg.",
      ),
    ];
  },
  written: [
    (rand) => {
      const hot = rand.of(HOT);
      const got = solve(hot);
      return {
        ask: `A steam plant works on the ideal Rankine cycle. Steam enters the turbine at ${hot[0]} bar and ${hot[1]} °C, with $h_3$ = ${hot[2]} kJ/kg and $s_3$ = ${hot[3]} kJ/kg K. The condenser works at 0.1 bar: $h_f$ = 191.8, $h_{fg}$ = 2392.1 kJ/kg, $s_f$ = 0.6492, $s_g$ = 8.1488 kJ/kg K and $v_f$ = 0.00101 m³/kg. Draw the $T$-$s$ diagram, and find the dryness fraction at the turbine exit, the net work and the efficiency.`,
        guide: [
          [
            1,
            "$T$-$s$ diagram with the dome, and states 1 to 4 in the right places",
          ],
          [
            1,
            `$x_4 = \\dfrac{${hot[3]} - 0.6492}{8.1488 - 0.6492} = ${got.x4}$, so $h_4 = 191.8 + ${got.x4} \\times 2392.1 = ${got.h4}$ kJ/kg`,
          ],
          [
            1,
            `$w_P = 0.00101 \\times (${hot[0] * 100} - 10) = ${got.wP}$ kJ/kg, so $h_2 = ${got.h2}$ kJ/kg`,
          ],
          [
            1,
            `$w_{net} = ${hot[2]} - ${got.h4} - ${got.wP} = ${got.net}$ kJ/kg`,
          ],
          [
            1,
            `$q_{in} = ${hot[2]} - ${got.h2} = ${got.heat}$ kJ/kg and $\\eta = ${tidy(got.eta)}$%`,
          ],
        ],
        figure: {
          label:
            "T-s diagram of the Rankine cycle with superheat: 1 to 2 up, 2 to 3 through the dome to superheated steam, 3 to 4 down into the dome, 4 to 1 flat back.",
          draw: rankineTs(),
        },
      };
    },
    (rand) => {
      const [power, fuel, th, tc] = rand.of([
        [5.2, 0.72, 1300, 420],
        [4.1, 0.55, 1250, 400],
        [3.3, 0.6, 1300, 420],
        [2.9, 0.5, 1250, 400],
      ]);
      const heat = tidy((fuel * 42000) / 3600, 2);
      const eta = tidy((power / heat) * 100);
      const most = tidy((1 - (tc + 273) / (th + 273)) * 100);
      return {
        ask: `A maker says that his engine gives ${power} kW while it burns ${fuel} kg of fuel per hour, with a calorific value of 42 000 kJ/kg. The highest temperature in the cycle is ${th} °C, and the lowest is ${tc} °C. Can this be true?`,
        guide: [
          [
            1,
            `Heat of the fuel: $\\dfrac{${fuel} \\times 42000}{3600} = ${heat}$ kW`,
          ],
          [1, `Claimed efficiency: $${power}/${heat} = ${eta}$%`],
          [
            1,
            `Carnot, in kelvin: $1 - \\dfrac{${tc + 273}}{${th + 273}} = ${most}$%`,
          ],
          [
            1,
            eta > most
              ? "The claim is above Carnot, so it breaks the second law and is false"
              : "The claim is below Carnot, so the second law allows it. It is still very high for a real engine",
          ],
        ],
      };
    },
  ],
  past: {
    test: [],
    final: [
      "2cb5bba6-0362-4ef2-9f26-bef2717ebec6",
      "61b5278c-3373-4016-8ac9-4c3873137efb",
      "a4716669-04c9-4ec2-97d5-6e1a1adf3c97",
      "12fa3fa6-e8bc-4029-9e14-8d23d491646b",
      "e3581122-30de-440f-821e-e588a8cb0356",
      "fc5854fc-d670-434b-829f-d77c687c692b",
    ],
  },
};
export default lesson;
