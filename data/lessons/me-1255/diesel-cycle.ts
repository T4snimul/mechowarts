import { graph, line, placeIn, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  airCycle,
  diesel,
  dieselEta,
  G,
  run,
  trace,
  type Points,
} from "./parts-me1255-b";
import { tidy } from "./parts-thermo-a";

const cycle = airCycle(
  diesel(6, 2),
  {
    1: { pv: [18, 0], ts: [-4, 26] },
    2: { pv: [-19, 6], ts: [-18, -8] },
    3: { pv: [16, -16], ts: [2, -24] },
    4: { pv: [2, -24], ts: [20, 0] },
  },
  {
    extra: (pv) => [
      line(...pv(2, 12.3), ...pv(2, 0), { part: "cut", dashed: true }),
      line(...pv(1, 12.3), ...pv(1, 0), { part: "cut", dashed: true }),
    ],
  },
);

/** The two cycles with the same r = 8 and the same heat on one T-s diagram. */
const compare = (): Draw => {
  const t2 = 8 ** 0.4;
  const heat = 4; // in units of c_v T1
  const otto3 = t2 + heat;
  const diesel3 = t2 + heat / G;
  const cut = diesel3 / t2;
  const [so, sd] = [Math.log(otto3 / t2), G * Math.log(cut)];
  const all = {
    at: [70, 50, 540, 310] as [number, number, number, number],
    x: [0, 1.5] as [number, number],
    y: [0, 6.7] as [number, number],
  };
  const place = placeIn(all);
  const at = (s: number, t: number) => place(s + 0.2, t);
  const curve = (s1: number, f: (s: number) => number): Points =>
    Array.from({ length: 33 }, (_, i) => at((s1 * i) / 32, f((s1 * i) / 32)));
  return [
    graph({ ...all, xName: "s", yName: "T" }),
    trace([at(so, 0), at(so, Math.exp(so)), at(sd, Math.exp(sd)), at(sd, 0)], {
      part: "more",
      tone: "action",
    }),
    run([at(0, 1), at(0, t2)], { part: "otto diesel" }),
    run(
      curve(so, (s) => t2 * Math.exp(s)),
      { part: "otto" },
    ),
    run([at(so, otto3), at(so, Math.exp(so))], { part: "otto" }),
    run(
      curve(sd, (s) => t2 * Math.exp(s / G)),
      {
        part: "diesel",
        tone: "action",
      },
    ),
    run([at(sd, diesel3), at(sd, Math.exp(sd))], {
      part: "diesel",
      tone: "action",
    }),
    run(curve(sd, Math.exp).toReversed(), { part: "otto diesel" }),
    text(...at(-0.07, 1), "1"),
    text(...at(-0.07, t2), "2"),
    text(at(so, otto3)[0] - 70, at(so, otto3)[1] - 6, "Otto", { part: "otto" }),
    text(at(sd, diesel3)[0] + 14, at(sd, diesel3)[1] - 14, "Diesel", {
      part: "diesel",
      tone: "action",
      at: "start",
    }),
    text(at(sd, 1)[0] + 14, at(sd, 1)[1], "more q_{out}", {
      part: "more",
      tone: "action",
      at: "start",
      small: true,
    }),
  ];
};

const lesson: Lesson = {
  id: "diesel-cycle",
  course: "ME 1255",
  title: "Diesel cycle",
  topics: ["Diesel", "Air standard efficiency"],
  asked:
    "Two finals gave a calculation for 4 marks, with the cut-off as a percentage of the stroke. Two asked for 3 marks why Diesel is below Otto, and one for the diagrams.",
  recap: "write",
  stages: {
    cycle: {
      label:
        "p-V and T-s diagram of the Diesel cycle, both worked out for air. On p-V, 1 to 2 is a steep curve to the left, 2 to 3 is a flat line, 3 to 4 a falling curve, and 4 to 1 goes straight down. On T-s, 1 to 2 and 3 to 4 are vertical, 2 to 3 is the flatter and 4 to 1 the lower rising curve.",
      draw: cycle,
    },
    differs: {
      head: ["", "Otto", "Diesel"],
      rows: [
        ["Drawn in", "air and petrol", "only air"],
        ["Lit by", "a spark", "hot air"],
        ["Heat comes in at", "constant volume", "constant pressure"],
        ["Heat goes out at", "constant volume", "constant volume"],
        ["Usual $r$", "6 to 11", "14 to 22"],
      ],
    },
    compare: {
      label:
        "Both cycles on one T-s diagram, with the same compression ratio and the same heat. Heat at constant volume climbs steeper, so Otto ends higher and further left. Diesel ends further right, and the area under its last curve, the heat that is lost, is bigger by a strip.",
      draw: compare(),
    },
    curves: {
      label:
        "Efficiency against compression ratio, for cut-off ratios of 1, 2 and 4. The curve of 1 is the Otto cycle and the highest. The more cut-off, the lower the curve.",
      draw: [
        graph({
          at: [100, 40, 480, 310],
          x: [0, 24],
          y: [0, 80],
          xName: "r",
          yName: "η, %",
          xMarks: [8, 16],
          yMarks: [20, 40, 60],
          curves: [
            { f: (r) => 100 * dieselEta(r, 1), from: 2, part: "one" },
            {
              f: (r) => 100 * dieselEta(r, 2),
              from: 4,
              part: "two",
              tone: "action",
            },
            {
              f: (r) => 100 * dieselEta(r, 4),
              from: 8,
              part: "four",
              tone: "action",
            },
          ],
        }),
        text(590, 52, "Otto", { part: "one", at: "start" }),
        text(590, 98, "ρ = 2", { part: "two", tone: "action", at: "start" }),
        text(590, 144, "ρ = 4", { part: "four", tone: "action", at: "start" }),
      ],
    },
    write: {
      steps: [
        "$p$-$V$ and $T$-$s$ diagram: the heat comes in on the flat line 2-3",
        "$r = V_1/V_2$ and $\\rho = V_3/V_2$",
        "Cut-off at $k$ of the stroke: $\\rho = 1 + k(r - 1)$",
        "$\\eta = 1 - \\dfrac{1}{r^{\\gamma-1}} \\cdot \\dfrac{\\rho^\\gamma - 1}{\\gamma(\\rho - 1)}$",
        "The last fraction is above 1, so Diesel is below Otto at the same $r$",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "No spark needed",
      lines: [
        {
          say: "A diesel engine has no spark plug. It draws in only air, and squeezes it so hard that it gets hot enough to light the fuel.",
          cue: "differs:2",
        },
        {
          say: "Then the fuel is sprayed in bit by bit, and burns while the piston already moves away. So the pressure stays about the same.",
          cue: "cycle:23",
          formula: "q_{in} = c_p(T_3 - T_2)",
        },
        {
          say: "Where the spray stops is called the cut off. That is point three.",
          cue: "cycle:cut,23",
          formula: "\\rho = \\dfrac{V_3}{V_2}",
        },
        {
          say: "The other three processes are those of the Otto cycle: squeeze, expand, and lose heat at constant volume.",
          cue: "cycle:12,34,41",
          formula: "q_{out} = c_v(T_4 - T_1)",
        },
      ],
      stop: {
        question: "Which process makes the Diesel cycle different from Otto?",
        choices: [
          "The compression 1-2",
          "The heating 2-3",
          "The expansion 3-4",
          "The cooling 4-1",
        ],
        answer: 1,
        because:
          "In an Otto cycle the heat comes in at constant volume, in a Diesel cycle at constant pressure. Everything else is of the same kind.",
      },
    },
    {
      id: "formula",
      title: "The efficiency",
      lines: [
        {
          say: "One heat is at constant pressure and the other at constant volume. So the ratio of the two, gamma, stays in the formula.",
          cue: "cycle:23,41",
          formula: "\\eta = 1 - \\dfrac{T_4 - T_1}{\\gamma(T_3 - T_2)}",
        },
        {
          say: "Now write every temperature with T one. Compression first.",
          cue: "cycle:12",
          formula: "T_2 = T_1r^{\\gamma-1}",
        },
        {
          say: "At constant pressure, temperature grows like the volume.",
          cue: "cycle:23",
          formula: "T_3 = \\rho\\,T_2",
        },
        {
          say: "The expansion goes from V three back to V one.",
          cue: "cycle:34",
          formula:
            "T_4 = T_3\\left(\\dfrac{\\rho}{r}\\right)^{\\gamma-1} = T_1\\rho^\\gamma",
        },
        {
          say: "Put them in, and T one cancels. It is the Otto formula, with one more fraction.",
          cue: "cycle",
          formula:
            "\\eta = 1 - \\dfrac{1}{r^{\\gamma-1}} \\cdot \\dfrac{\\rho^\\gamma - 1}{\\gamma(\\rho - 1)}",
        },
      ],
    },
    {
      id: "numbers",
      title: "Cut-off in percent",
      lines: [
        {
          say: "Exams give the cut off as a part of the stroke. Say r is fifteen, and the fuel stops after five percent of the stroke.",
          cue: "cycle:cut",
          formula: "V_3 - V_2 = 0.05\\,(V_1 - V_2)",
        },
        {
          say: "Divide by V two. The stroke is then r minus one, which is fourteen.",
          cue: "cycle:cut",
          formula: "\\rho = 1 + 0.05 \\times (15 - 1) = 1.7",
        },
        {
          say: "Put both into the formula. The extra fraction is one point one two, so the efficiency is sixty two percent.",
          cue: "cycle",
          formula: "\\eta = 1 - \\dfrac{1.124}{15^{0.4}} = 62\\%",
        },
      ],
      stop: {
        question:
          "In a diesel engine $r$ = 21, and the fuel is cut off at 10% of the stroke. How big is the cut-off ratio?",
        say: "In a diesel engine the compression ratio is twenty one, and the fuel is cut off at ten percent of the stroke. How big is the cut off ratio?",
        choices: ["2.1", "1.1", "3", "2"],
        answer: 2,
        because:
          "$\\rho = 1 + 0.10 \\times (21 - 1) = 3$. The percentage counts from the stroke, not from the whole cylinder.",
      },
    },
    {
      id: "why",
      title: "Below Otto, and yet better",
      lines: [
        {
          say: "The extra fraction is always bigger than one. So with the same compression ratio, Diesel has the lower efficiency.",
          cue: "curves:one,two,four",
          formula: "\\dfrac{\\rho^\\gamma - 1}{\\gamma(\\rho - 1)} > 1",
        },
        {
          say: "Here is the reason. For the same heat, the Diesel cycle ends further right, so it throws away more heat below.",
          cue: "compare:more,diesel",
          formula: "",
        },
        {
          say: "In other words, the heat that comes late in the stroke has less room left to expand.",
          cue: "compare:diesel,otto",
        },
        {
          say: "But a diesel engine squeezes only air, so nothing can explode too early. It can use a much higher r, and wins in practice.",
          cue: "differs:5",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw both diagrams. The flat line on p V is where the heat comes in.",
          cue: "write:1",
          formula: "",
        },
        {
          say: "Find r from the volumes, and rho from the cut off.",
          cue: "write:3",
        },
        {
          say: "Then the formula. With rho equal to one, it would be the Otto formula. That is a good check.",
          cue: "write:4",
        },
        {
          say: "And if they compare the two cycles, always say: at the same compression ratio.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const r = rand.of([14, 16, 18, 20]);
    const part = rand.of([4, 5, 7, 9]);
    const cut = tidy(1 + (part / 100) * (r - 1), 2);
    const r2 = rand.of([14, 15, 16, 18, 20]);
    const cut2 = rand.of([1.5, 1.8, 2, 2.2, 2.5]);
    const factor = (cut2 ** G - 1) / (G * (cut2 - 1));
    const t2 = rand.of([850, 900, 950]);
    const heat = rand.of([800, 1000, 1200]);
    const clear = rand.of([5, 6, 7, 8]);
    const t1 = rand.of([290, 300, 310]);
    return [
      number(
        `A diesel engine has a compression ratio of ${r}, and the fuel is cut off at ${part}% of the stroke. How big is the cut-off ratio?`,
        1 + (part / 100) * (r - 1),
        "",
        `$\\rho = 1 + k(r - 1) = 1 + ${part / 100} \\times ${r - 1} = ${cut}$.`,
      ),
      number(
        `A Diesel cycle has a compression ratio of ${r2} and a cut-off ratio of ${cut2}. What is its air standard efficiency in percent? Take $\\gamma$ = 1.4.`,
        100 * dieselEta(r2, cut2),
        "%",
        `$\\dfrac{\\rho^\\gamma - 1}{\\gamma(\\rho - 1)} = \\dfrac{${tidy(cut2 ** G, 3)} - 1}{1.4 \\times ${tidy(cut2 - 1, 2)}} = ${tidy(factor, 3)}$ and $${r2}^{0.4} = ${tidy(r2 ** 0.4, 3)}$. So $\\eta = 1 - ${tidy(factor, 3)}/${tidy(r2 ** 0.4, 3)} = ${tidy(100 * dieselEta(r2, cut2))}$%.`,
      ),
      number(
        `In a Diesel cycle the air has ${t2} K after the compression, and then gets ${heat} kJ/kg of heat. How hot does it get, in K? Take $c_p$ = 1.005 and $c_v$ = 0.718 kJ/kg K.`,
        t2 + heat / 1.005,
        "K",
        `The pressure stays constant, so $c_p$ counts: $T_3 = ${t2} + ${heat}/1.005 = ${tidy(t2 + heat / 1.005, 0)}$ K.`,
      ),
      number(
        `The clearance volume of a diesel engine is ${clear}% of its swept volume. What is its compression ratio?`,
        1 + 100 / clear,
        "",
        `$r = \\dfrac{V_s + V_c}{V_c} = 1 + \\dfrac{1}{${clear / 100}} = ${tidy(1 + 100 / clear, 2)}$.`,
      ),
      number(
        `A diesel engine compresses air of ${t1} K with a ratio of ${r}. How hot is the ideal air when the fuel comes in, in K? Take $\\gamma$ = 1.4.`,
        t1 * r ** 0.4,
        "K",
        `$T_2 = ${t1} \\times ${r}^{0.4} = ${tidy(t1 * r ** 0.4, 0)}$ K. That is far above what diesel oil needs to light.`,
      ),
      sort(
        rand,
        "Which engine?",
        {
          "Otto cycle": [
            "Heat comes in at constant volume",
            "A spark starts the burning",
          ],
          "Diesel cycle": [
            "Heat comes in at constant pressure",
            "Only air is compressed",
          ],
          Both: ["Heat goes out at constant volume"],
        },
        "The two cycles differ only in how the heat comes in.",
      ),
      order(
        rand,
        "Sort these ideal cycles by efficiency, the lowest first.",
        [
          "Diesel, r = 8, cut-off ratio 2",
          "Otto, r = 8",
          "Diesel, r = 18, cut-off ratio 2",
          "Otto, r = 18",
        ],
        `They have ${tidy(100 * dieselEta(8, 2), 0)}%, ${tidy(100 * dieselEta(8, 1), 0)}%, ${tidy(100 * dieselEta(18, 2), 0)}% and ${tidy(100 * dieselEta(18, 1), 0)}%. At the same $r$ Otto wins, but a real diesel engine has the higher $r$.`,
      ),
      choice(
        rand,
        "More fuel is sprayed in, so the cut-off comes later. What happens to the ideal cycle?",
        [
          "It gives more work, with a lower efficiency",
          "It gives more work, with a higher efficiency",
          "It gives less work, with a lower efficiency",
          "Its efficiency stays, because $r$ stays",
        ],
        "More heat makes a bigger area. But a bigger $\\rho$ makes the extra fraction bigger, and $\\eta$ falls.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [bore, stroke, clear, part] = rand.of([
        [120, 160, 8, 5],
        [140, 180, 7, 6],
        [100, 130, 6, 5],
        [160, 220, 8, 7],
      ]);
      const r = tidy(1 + 100 / clear, 2);
      const cut = tidy(1 + (part * (r - 1)) / 100, 3);
      const power = tidy(cut ** G, 3);
      const fraction = tidy((power - 1) / (G * (cut - 1)), 3);
      const base = tidy(r ** 0.4, 3);
      const eta = tidy(100 * (1 - fraction / base));
      const swept = tidy(((Math.PI / 4) * bore ** 2 * stroke) / 1e6, 3);
      return {
        ask: `A Diesel engine has a bore of ${bore} mm and a stroke of ${stroke} mm. Its clearance volume is ${clear}% of the swept volume, and the fuel is cut off at ${part}% of the stroke. Find the compression ratio, the cut-off ratio and the air standard efficiency. Take $\\gamma$ = 1.4.`,
        guide: [
          [
            1,
            `$V_s = \\dfrac{\\pi}{4}d^2L = ${swept}$ litres and $V_c = ${tidy((swept * clear) / 100, 3)}$ litres, so $r = \\dfrac{V_s + V_c}{V_c} = 1 + \\dfrac{1}{${clear / 100}} = ${r}$`,
          ],
          [1, `$\\rho = 1 + ${part / 100} \\times (${r} - 1) = ${cut}$`],
          [
            1,
            `$\\dfrac{\\rho^\\gamma - 1}{\\gamma(\\rho - 1)} = \\dfrac{${power} - 1}{1.4 \\times ${tidy(cut - 1, 3)}} = ${fraction}$`,
          ],
          [1, `$\\eta = 1 - \\dfrac{${fraction}}{${r}^{0.4}} = ${eta}$%`],
        ],
        figure: {
          label:
            "p-V diagram and T-s diagram of the Diesel cycle with states 1 to 4. Dashed lines mark the volumes V2 and V3.",
          draw: cycle,
        },
      };
    },
    () => ({
      ask: "Why is the efficiency of the Diesel cycle lower than that of the Otto cycle at the same compression ratio? Why does a real diesel engine still have the better efficiency?",
      guide: [
        [
          1,
          "$\\eta_{Diesel} = 1 - \\dfrac{1}{r^{\\gamma-1}}\\cdot\\dfrac{\\rho^\\gamma - 1}{\\gamma(\\rho - 1)}$ and $\\eta_{Otto} = 1 - \\dfrac{1}{r^{\\gamma-1}}$",
        ],
        [
          1,
          "$\\rho > 1$ makes the extra fraction bigger than 1: heat that comes in later expands less, and more is rejected",
        ],
        [
          1,
          "It compresses only air, so nothing can light too early. Its $r$ is 14 to 22 instead of 6 to 11, and that counts more",
        ],
      ],
      figure: {
        label:
          "Otto and Diesel cycle with the same compression ratio and the same heat on one T-s diagram. Diesel rejects more heat.",
        draw: compare(),
      },
    }),
  ],
  past: {
    test: [],
    final: [
      "88559d62-0424-4179-9bf6-ec73642b7bb8",
      "9cc28922-0e1e-4677-b142-deda31d071fa",
      "7d3fcf0c-8f5e-4edc-82fc-fdf9e2c8753a",
      "ea4f2418-80dd-4bef-ac2e-521e5fe17de8",
    ],
  },
};
export default lesson;
