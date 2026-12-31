import {
  arrow,
  dot,
  graph,
  line,
  path,
  text,
  type Draw,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { airCycle, CV, G, otto } from "./parts-me1255-b";
import { tidy } from "./parts-thermo-a";

const cycle = airCycle(otto(3.5, 2.5), {
  1: { pv: [18, 0], ts: [-4, 26] },
  2: { pv: [-18, 0], ts: [-18, -8] },
  3: { pv: [20, -6], ts: [2, -24] },
  4: { pv: [2, -24], ts: [20, 0] },
});

/** A cylinder on its side: the head is left, the piston at its two ends. */
const cylinder: Draw = [
  path("M600 90H80V270H600", { part: "cylinder" }),
  line(170, 90, 170, 270, { part: "tdc", dashed: true }),
  text(170, 60, "TDC", { part: "tdc" }),
  path("M500 94v172h52v-172z", { part: "bdc" }),
  path("M552 180H640", { part: "bdc" }),
  text(500, 60, "BDC", { part: "bdc" }),
  arrow(484, 180, 200, 180, { part: "stroke", tone: "action" }),
  text(335, 150, "stroke", { part: "stroke", tone: "action" }),
  path("M80 300v24M170 300v24M500 300v24M80 312H500", { part: "sizes" }),
  text(125, 346, "V_c", { part: "sizes" }),
  text(335, 346, "V_s", { part: "sizes" }),
];

const best = (r: number) => 1 - 1 / r ** (G - 1);

const lesson: Lesson = {
  id: "otto-cycle",
  course: "ME 1255",
  title: "Otto cycle and air standard efficiency",
  topics: ["Otto", "Air standard efficiency"],
  asked:
    "Four finals asked for the efficiency formula with both diagrams, for 5 marks. One gave a calculation for 5, and one asked only for the diagrams, for 3.",
  recap: "write",
  stages: {
    cylinder: {
      label:
        "A cylinder on its side with the piston at bottom dead centre. A dashed line shows top dead centre. The clearance volume VC lies between the head and top dead centre, and the swept volume VS between the two dead centres.",
      draw: cylinder,
    },
    cycle: {
      label:
        "p-V and T-s diagram of the Otto cycle, both worked out for air. On p-V, 1 to 2 is a steep curve to the left, 2 to 3 goes straight up, 3 to 4 is a curve above the first, and 4 to 1 goes straight down. On T-s, 1 to 2 and 3 to 4 are vertical, and 2 to 3 and 4 to 1 are rising curves.",
      draw: cycle,
    },
    curve: {
      label:
        "Efficiency against compression ratio. It climbs fast at first, 43 percent at 4 and 56 percent at 8, and then slowly, 65 percent at 14.",
      draw: graph({
        at: [100, 40, 530, 310],
        x: [0, 16],
        y: [0, 80],
        xName: "r",
        yName: "η, %",
        xMarks: [4, 8, 12],
        yMarks: [20, 40, 60],
        curves: [
          {
            f: (r) => 100 * best(r),
            from: 1,
            to: 16,
            part: "curve",
            tone: "action",
          },
          {
            f: (r) => 100 * best(r),
            from: 7,
            to: 11,
            part: "petrol",
            tone: "action",
          },
        ],
      }).concat([
        dot(100 + (8 / 16) * 530, 350 - (100 * best(8) * 310) / 80, {
          part: "petrol",
        }),
        text(400, 180, "petrol engines", { part: "petrol", at: "start" }),
      ]),
    },
    write: {
      steps: [
        "$p$-$V$ and $T$-$s$ diagram, each with 1, 2, 3, 4",
        "$q_{in} = c_v(T_3 - T_2)$ and $q_{out} = c_v(T_4 - T_1)$",
        "$\\eta = 1 - \\dfrac{T_4 - T_1}{T_3 - T_2}$",
        "$\\dfrac{T_2}{T_1} = \\dfrac{T_3}{T_4} = r^{\\gamma-1}$",
        "$\\eta = 1 - \\dfrac{1}{r^{\\gamma-1}}$: only $r$ counts",
      ],
    },
  },
  scenes: [
    {
      id: "cylinder",
      title: "Two ends of a stroke",
      lines: [
        {
          say: "A piston moves between two ends. Closest to the head is top dead centre, and farthest away is bottom dead centre.",
          cue: "cylinder:tdc,bdc,stroke",
        },
        {
          say: "The small space that is left at the top is the clearance volume. The space that the piston sweeps is the swept volume.",
          cue: "cylinder:sizes",
        },
        {
          say: "The compression ratio, r, says how many times smaller the gas gets.",
          cue: "cylinder:sizes,stroke",
          formula: "r = \\dfrac{V_1}{V_2} = \\dfrac{V_s + V_c}{V_c}",
        },
        {
          say: "To calculate, we replace fuel and burnt gas with plain air, which is heated and cooled from outside. This is the air standard.",
          cue: "cylinder:cylinder",
        },
      ],
    },
    {
      id: "cycle",
      title: "The four processes",
      lines: [
        {
          say: "This is the ideal cycle of a petrol engine. From one to two, the piston squeezes the air, and no heat flows.",
          cue: "cycle:12",
          formula: "pV^\\gamma = \\text{constant}",
        },
        {
          say: "Then the spark. The burning is so fast that the piston hardly moves, so heat comes in at constant volume.",
          cue: "cycle:23",
          formula: "q_{in} = c_v(T_3 - T_2)",
        },
        {
          say: "From three to four the hot gas pushes the piston back. This is the working stroke.",
          cue: "cycle:34",
          formula: "pV^\\gamma = \\text{constant}",
        },
        {
          say: "From four to one, heat leaves at constant volume. In a real engine, the exhaust valve lets it out.",
          cue: "cycle:41",
          formula: "q_{out} = c_v(T_4 - T_1)",
        },
        {
          say: "Some books start counting at the hottest point instead. The shape is the same, so check which point is one.",
          cue: "cycle",
          formula: "",
        },
      ],
      stop: {
        question:
          "How do the two vertical lines of the p-V diagram look on T-s?",
        say: "How do the two vertical lines of the p V diagram look on the T s diagram?",
        choices: [
          "Also as vertical lines",
          "As horizontal lines",
          "As curves that rise to the right",
          "As two points",
        ],
        answer: 2,
        because:
          "At constant volume, heat raises both $T$ and $s$, so the line climbs to the right, and gets steeper. The vertical lines of $T$-$s$ are the processes without heat, 1-2 and 3-4.",
      },
    },
    {
      id: "derive",
      title: "The efficiency",
      lines: [
        {
          say: "Efficiency is one minus heat out over heat in. The c v cancels.",
          cue: "cycle:23,41",
          formula: "\\eta = 1 - \\dfrac{T_4 - T_1}{T_3 - T_2}",
        },
        {
          say: "Compression and expansion run between the same two volumes, so both change the temperature by the same factor.",
          cue: "cycle:12,34",
          formula:
            "\\dfrac{T_2}{T_1} = \\dfrac{T_3}{T_4} = \\left(\\dfrac{V_1}{V_2}\\right)^{\\gamma-1}",
        },
        {
          say: "So T three is T four times this factor, and T two is T one times the same factor. Put both in, and the brackets cancel.",
          cue: "cycle:12,34",
          formula: "T_3 - T_2 = (T_4 - T_1)\\,r^{\\gamma-1}",
        },
        {
          say: "What remains has only the compression ratio and gamma. The amount of heat does not matter at all.",
          cue: "cycle",
          formula: "\\eta = 1 - \\dfrac{1}{r^{\\gamma-1}}",
        },
      ],
    },
    {
      id: "numbers",
      title: "With numbers",
      lines: [
        {
          say: "Take r equal to eight, air at three hundred kelvin and one bar, and one thousand kilojoules of heat for each kilogram.",
          cue: "cycle",
          formula: "\\eta = 1 - \\dfrac{1}{8^{0.4}} = 56.5\\%",
        },
        {
          say: "Compression alone makes the air more than twice as hot.",
          cue: "cycle:12",
          formula: "T_2 = 300 \\times 8^{0.4} = 689\\text{ K}",
        },
        {
          say: "The heat then gives the highest temperature.",
          cue: "cycle:23",
          formula: "T_3 = 689 + \\dfrac{1000}{0.718} = 2082\\text{ K}",
        },
        {
          say: "The gas law, from point one to point three, gives the highest pressure.",
          cue: "cycle:23",
          formula:
            "p_3 = 1 \\times 8 \\times \\dfrac{2082}{300} = 55.5\\text{ bar}",
        },
        {
          say: "Mean effective pressure is the work divided by the swept volume: the steady pressure that would do the same work.",
          cue: "cycle:12,23,34,41",
          formula: "p_m = \\dfrac{w}{v_1 - v_2} = 750\\text{ kPa}",
        },
      ],
      stop: {
        question:
          "An Otto engine gets twice as much heat in each cycle, with the same $r$. What happens to its ideal efficiency?",
        say: "An Otto engine gets twice as much heat in each cycle, with the same compression ratio. What happens to its ideal efficiency?",
        choices: [
          "It stays the same",
          "It doubles",
          "It falls to half",
          "It rises a little",
        ],
        answer: 0,
        because:
          "$\\eta = 1 - 1/r^{\\gamma-1}$ has no heat in it. The work doubles together with the heat.",
      },
    },
    {
      id: "limit",
      title: "Why not twenty?",
      lines: [
        {
          say: "More compression is always better, but the curve gets flatter.",
          cue: "curve:curve",
          formula: "\\eta = 1 - \\dfrac{1}{r^{\\gamma-1}}",
        },
        {
          say: "And if petrol and air get too hot, they explode by themselves. So petrol engines stay near eight to eleven.",
          cue: "curve:petrol",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw both diagrams, with the same four numbers and arrows.",
          cue: "write:1",
          formula: "",
        },
        {
          say: "Write the two heats, both at constant volume, and the efficiency from them.",
          cue: "write:3",
        },
        {
          say: "Then the two temperature ratios are equal, because the volumes are the same.",
          cue: "write:4",
        },
        {
          say: "Put them in, and say in words that only the compression ratio counts.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const r = rand.of([6, 7, 8, 9, 10, 11]);
    const start = rand.of([290, 300, 310, 320]);
    const second = rand.of([6.5, 7.5, 8.5, 9.5]);
    const heat = rand.of([800, 1200, 1500, 1800]);
    const two = tidy(start * second ** (G - 1), 0);
    const [bore, stroke, clear] = rand.of([
      [80, 90, 50],
      [75, 80, 45],
      [100, 110, 100],
      [90, 100, 80],
    ]);
    const swept = ((Math.PI / 4) * bore ** 2 * stroke) / 1000;
    const third = rand.of([7, 8, 9, 10]);
    const work = rand.of([500, 600, 700, 800]);
    const v1 = 0.86;
    return [
      number(
        `An Otto cycle has a compression ratio of ${r}. What is its air standard efficiency in percent? Take $\\gamma$ = 1.4.`,
        100 * best(r),
        "%",
        `$\\eta = 1 - \\dfrac{1}{${r}^{0.4}} = 1 - ${tidy(1 / r ** 0.4, 3)} = ${tidy(100 * best(r))}$%.`,
      ),
      number(
        `Air at ${start} K is compressed without heat flow to 1/${second} of its volume. How hot does it get, in K? Take $\\gamma$ = 1.4.`,
        start * second ** (G - 1),
        "K",
        `$T_2 = T_1 r^{\\gamma-1} = ${start} \\times ${second}^{0.4} = ${two}$ K.`,
      ),
      number(
        `In an Otto cycle the air has ${two} K after the compression, and then gets ${heat} kJ/kg of heat. What is the highest temperature, in K? Take $c_v$ = 0.718 kJ/kg K.`,
        two + heat / CV,
        "K",
        `At constant volume $q = c_v\\Delta T$, so $T_3 = ${two} + ${heat}/0.718 = ${tidy(two + heat / CV, 0)}$ K.`,
      ),
      number(
        `A cylinder has a bore of ${bore} mm, a stroke of ${stroke} mm and a clearance volume of ${clear} cm³. What is its compression ratio?`,
        (swept + clear) / clear,
        "",
        `$V_s = \\dfrac{\\pi}{4} \\times ${bore / 10}^2 \\times ${stroke / 10} = ${tidy(swept)}$ cm³. So $r = \\dfrac{${tidy(swept)} + ${clear}}{${clear}} = ${tidy((swept + clear) / clear, 2)}$.`,
      ),
      number(
        `An Otto cycle gives ${work} kJ/kg of net work. The air starts with 0.86 m³/kg, and the compression ratio is ${third}. What is the mean effective pressure, in kPa?`,
        work / (v1 * (1 - 1 / third)),
        "kPa",
        `The swept volume is $0.86 - 0.86/${third} = ${tidy(v1 * (1 - 1 / third), 3)}$ m³/kg. So $p_m = ${work}/${tidy(v1 * (1 - 1 / third), 3)} = ${tidy(work / (v1 * (1 - 1 / third)), 0)}$ kPa.`,
      ),
      sort(
        rand,
        "What stays constant in each process of the Otto cycle, counted from the start of the compression?",
        {
          Volume: ["2 to 3, heat in", "4 to 1, heat out"],
          Entropy: ["1 to 2, compression", "3 to 4, expansion"],
        },
        "Two processes at constant volume, and two that are reversible and without heat. That is why it is also called the constant volume cycle.",
      ),
      order(
        rand,
        "Prove the efficiency of the Otto cycle. Put the steps in order.",
        [
          "Write heat in and heat out at constant volume",
          "$\\eta = 1 - (T_4 - T_1)/(T_3 - T_2)$",
          "With $T_2 = T_1r^{\\gamma-1}$ and $T_3 = T_4r^{\\gamma-1}$, replace the lower bracket",
          "$\\eta = 1 - 1/r^{\\gamma-1}$",
        ],
        "The adiabatic processes are only needed to simplify the efficiency, so they come after it.",
      ),
      choice(
        rand,
        "Which change raises the air standard efficiency of an Otto engine?",
        [
          "A smaller clearance volume with the same stroke and bore",
          "More fuel in each cycle",
          "A higher pressure at the start of the compression",
          "A lower temperature at the start of the compression",
        ],
        "Only $r = (V_s + V_c)/V_c$ counts. A smaller $V_c$ makes it bigger. The others change the work, but not the ideal efficiency.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Draw the p-V and the T-s diagram of the Otto cycle, and derive its air standard efficiency. Show that it depends only on the compression ratio for a given gas.",
      guide: [
        [
          2,
          "Both diagrams, with 1 to 4 and arrows: two lines at constant volume and two at constant entropy",
        ],
        [
          1,
          "$q_{in} = c_v(T_3 - T_2)$ and $q_{out} = c_v(T_4 - T_1)$, so $\\eta = 1 - \\dfrac{T_4 - T_1}{T_3 - T_2}$",
        ],
        [
          1,
          "$\\dfrac{T_2}{T_1} = \\left(\\dfrac{V_1}{V_2}\\right)^{\\gamma-1} = r^{\\gamma-1}$ and $\\dfrac{T_3}{T_4} = \\left(\\dfrac{V_4}{V_3}\\right)^{\\gamma-1} = r^{\\gamma-1}$",
        ],
        [
          1,
          "$T_3 - T_2 = (T_4 - T_1)r^{\\gamma-1}$, so $\\eta = 1 - \\dfrac{1}{r^{\\gamma-1}}$. For a given $\\gamma$ only $r$ is left",
        ],
      ],
      figure: {
        label:
          "p-V diagram and T-s diagram of the Otto cycle with states 1 to 4.",
        draw: cycle,
      },
    }),
    (rand) => {
      const r = rand.of([8, 9, 10]);
      const heat = rand.of([1500, 1800, 2100]);
      const t1 = 300;
      const t2 = tidy(t1 * r ** 0.4, 0);
      const t3 = tidy(t2 + heat / CV, 0);
      const p3 = tidy((r * t3) / t1);
      const eta = tidy(best(r), 3);
      const work = tidy(eta * heat, 0);
      const v1 = tidy((0.287 * t1) / 100, 3);
      const swept = tidy(v1 * (1 - 1 / r), 3);
      return {
        ask: `An air standard Otto cycle has a compression ratio of ${r}. Compression starts at 1 bar and 300 K, and ${heat} kJ/kg of heat is added. Take $c_v$ = 0.718 kJ/kg K, $R$ = 0.287 kJ/kg K and $\\gamma$ = 1.4. Find the highest temperature and pressure, the efficiency, the work for each kilogram, and the mean effective pressure.`,
        guide: [
          [
            1,
            `$T_2 = 300 \\times ${r}^{0.4} = ${t2}$ K and $T_3 = ${t2} + ${heat}/0.718 = ${t3}$ K`,
          ],
          [
            1,
            `$p_3 = p_1 \\dfrac{V_1}{V_3}\\dfrac{T_3}{T_1} = 1 \\times ${r} \\times \\dfrac{${t3}}{300} = ${p3}$ bar`,
          ],
          [1, `$\\eta = 1 - 1/${r}^{0.4} = ${eta}$`],
          [1, `$w = ${eta} \\times ${heat} = ${work}$ kJ/kg`],
          [
            1,
            `$v_1 = RT_1/p_1 = 0.287 \\times 300/100 = ${v1}$ m³/kg, so $v_1 - v_2 = ${swept}$ and $p_m = ${work}/${swept} = ${tidy(work / swept, 0)}$ kPa`,
          ],
        ],
        figure: {
          label:
            "p-V diagram and T-s diagram of the Otto cycle with states 1 to 4.",
          draw: cycle,
        },
      };
    },
  ],
  past: {
    test: [],
    final: [
      "208c4736-4d7e-4ff6-a980-c2be492d4196",
      "9b5906b9-ec69-41fb-bc7e-d9f7403332a2",
      "c1a2b06d-b3f9-4f11-b452-dce22964cd26",
    ],
  },
};
export default lesson;
