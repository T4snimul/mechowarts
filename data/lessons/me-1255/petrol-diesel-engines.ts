import {
  arrow,
  box,
  dot,
  graph,
  line,
  path,
  placeIn,
  text,
  type Draw,
  type Look,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { engine } from "./parts-me1255-b";
import { tidy } from "./parts-thermo-a";

const teal = (part: string): Look => ({ part, tone: "action" });

/** Both engines at the end of the compression. */
const pair: Draw = [
  engine(170, 96, 325, { part: "petrol" }),
  text(110, 20, "air + petrol", { part: "petrol" }),
  arrow(112, 38, 134, 62, teal("petrol")),
  text(250, 64, "spark", { ...teal("petrol"), at: "start" }),
  line(246, 66, 178, 72, { part: "petrol", tone: "soft" }),
  text(170, 402, "petrol, SI", { part: "petrol" }),
  engine(500, 96, 325, { part: "oil", diesel: true }),
  text(430, 20, "only air", { part: "oil" }),
  arrow(442, 38, 464, 62, teal("oil")),
  text(570, 34, "spray", { ...teal("oil"), at: "start" }),
  line(566, 40, 508, 66, { part: "oil", tone: "soft" }),
  text(500, 402, "diesel, CI", { part: "oil" }),
];

/** Air of 27 °C that is squeezed without losses, in °C. */
const heatUp = (r: number, start = 300) => start * r ** 0.4 - 273;
const warm = {
  at: [100, 40, 530, 310] as [number, number, number, number],
  x: [0, 24] as [number, number],
  y: [0, 900] as [number, number],
};
const hot = placeIn(warm);
const warming: Draw = [
  graph({
    ...warm,
    xName: "r",
    yName: "T, °C",
    xMarks: [9, 18],
    yMarks: [300, 600],
    curves: [{ f: (r) => heatUp(r), from: 1, to: 23, tone: "action" }],
  }),
  dot(...hot(9, heatUp(9)), { part: "petrol" }),
  line(...hot(9, 0), ...hot(9, heatUp(9)), { part: "petrol", dashed: true }),
  text(hot(9, 0)[0] - 14, hot(9, heatUp(9))[1] - 26, "449 °C", {
    part: "petrol",
  }),
  dot(...hot(18, heatUp(18)), { part: "oil" }),
  line(...hot(18, 0), ...hot(18, heatUp(18)), { part: "oil", dashed: true }),
  text(hot(18, 0)[0] - 14, hot(18, heatUp(18))[1] - 26, "680 °C", {
    part: "oil",
  }),
];

/** The space above the piston while the flame crosses it. */
const chamber: Draw = [
  path("M90 330V110Q90 70 130 70H550Q590 70 590 110V330", { part: "wall" }),
  path("M94 270H586V326H94z", { part: "wall" }),
  text(340, 298, "piston", { part: "wall" }),
  path("M160 40V84M150 92h20v-14", { part: "plug" }),
  text(160, 18, "spark", { part: "plug" }),
  path("M250 74Q320 170 250 266", teal("flame")),
  path("M225 74Q290 170 225 266", teal("flame")),
  arrow(296, 170, 376, 170, teal("flame")),
  text(170, 180, "burnt", { part: "flame" }),
  text(336, 214, "flame", teal("flame")),
  path(
    "M530 170l-26 -12M530 170l-28 10M530 170l-12 -28M530 170l6 -30M530 170l26 -18M530 170l28 8M530 170l14 26M530 170l-12 28",
    teal("end"),
  ),
  text(500, 104, "last charge", { part: "end" }),
  text(500, 236, "bang!", teal("end")),
];

/** Pressure in the cylinder: smooth, and with knock. */
const smooth = (x: number) => 12 + 38 * Math.exp(-(((x - 20) / 24) ** 2));
const trace = {
  at: [80, 50, 540, 290] as [number, number, number, number],
  x: [-60, 100] as [number, number],
  y: [0, 72] as [number, number],
};
const knocking: Draw = [
  graph({
    ...trace,
    x: [0, 160],
    xName: "crank angle",
    yName: "p",
    curves: [
      { f: (x) => smooth(x - 60), part: "normal" },
      {
        f: (x) =>
          smooth(x - 60) +
          (x > 88
            ? 17 * Math.exp(-(x - 88) / 12) * Math.cos((x - 88) * 1.5)
            : 0),
        from: 87.9,
        to: 135,
        part: "knock",
        tone: "action",
      },
    ],
  }),
  text(210, 170, "smooth", { part: "normal" }),
  text(430, 80, "knock", { part: "knock", tone: "action", at: "start" }),
];

/** Where the heat of the fuel goes, as three pieces of one bar. */
const share: Draw = [
  box(40, 150, 180, 110, "30%", { part: "work", tone: "action" }),
  box(220, 150, 240, 110, "40%", { part: "exhaust" }),
  box(460, 150, 180, 110, "30%", { part: "walls" }),
  text(130, 294, "work", { part: "work", tone: "action" }),
  text(340, 294, "exhaust gas", { part: "exhaust" }),
  text(550, 294, "hot walls", { part: "walls" }),
  text(340, 110, "heat of the fuel, about"),
];

const lesson: Lesson = {
  id: "petrol-diesel-engines",
  course: "ME 1255",
  title: "Petrol and diesel engines, knock and cooling",
  topics: ["IC Engines"],
  asked:
    "Petrol against diesel in four finals and one class test, for 3 or 4 marks. Detonation in three finals for 4 marks, and overheating in two for 2 or 3.",
  recap: "write",
  stages: {
    pair: {
      label:
        "Two engines near the end of the compression. The petrol engine has drawn in air and petrol, and has a spark plug. The diesel engine has drawn in only air, and has a fuel injector in the same place.",
      draw: pair,
    },
    warming: {
      label:
        "Temperature of squeezed air against the compression ratio, for air that starts at 27 degrees and loses no heat. At a ratio of 9 it is 449 degrees, at 18 it is 680 degrees.",
      draw: warming,
    },
    compare: {
      head: ["", "Petrol, SI", "Diesel, CI"],
      rows: [
        ["Draws in", "air and petrol", "only air"],
        ["Lit by", "spark plug", "hot air"],
        ["Fuel by", "carburettor", "injector"],
        ["Ratio $r$", "6 to 11", "14 to 22"],
        ["Efficiency", "25 to 30%", "35 to 40%"],
        ["Used in", "cars", "trucks, buses"],
      ],
    },
    chamber: {
      label:
        "The space above the piston. The spark on the left has started a flame that moves to the right. Before it arrives, the last charge on the far right explodes by itself.",
      draw: chamber,
    },
    knocking: {
      label:
        "Pressure in the cylinder against the crank angle. In a normal cycle it is a smooth hill. With knock, it jumps up shortly after the top and swings quickly up and down.",
      draw: knocking,
    },
    cures: {
      head: ["Cause", "What helps"],
      rows: [
        ["Compression too high", "a lower ratio"],
        ["Fuel lights too easily", "higher octane number, additives"],
        ["Spark too early", "a later spark"],
        ["Charge or engine too hot", "better cooling"],
        ["Long way for the flame", "compact chamber, plug in the middle"],
      ],
    },
    share: {
      label:
        "A bar for the heat of the fuel. About 30 percent becomes work, about 40 percent leaves with the exhaust gas, and about 30 percent goes into the walls.",
      draw: share,
    },
    cooling: {
      head: ["", "Air cooling", "Water cooling"],
      rows: [
        ["How", "fins in the wind", "water jacket, radiator"],
        ["Weight and cost", "light, cheap", "heavy, dearer"],
        ["Cooling", "weaker, uneven", "strong, even"],
        ["Can fail by", "dirt between fins", "leaks, freezing"],
        ["Used in", "motorcycles", "cars, buses"],
      ],
    },
    write: {
      steps: [
        "Petrol draws in a mixture, diesel only air",
        "Petrol: spark, SI, low $r$. Diesel: hot air lights it, CI, high $r$",
        "Then: fuel system, efficiency, weight, use",
        "Detonation: the last charge explodes by itself before the flame comes",
        "Causes and cures in pairs: ratio, fuel, spark, heat, chamber",
      ],
    },
  },
  scenes: [
    {
      id: "pair",
      title: "Spark or hot air",
      lines: [
        {
          say: "Both engines squeeze and burn. The difference begins with what they draw in.",
          cue: "pair",
        },
        {
          say: "A petrol engine draws in air with petrol already mixed. A spark lights it. So it is a spark ignition engine, S I.",
          cue: "pair:petrol",
        },
        {
          say: "A diesel engine draws in only air, and sprays the fuel in at the end. No spark is needed.",
          cue: "pair:oil",
        },
        {
          say: "Why does it light? Squeezed air gets hot. With a ratio of eighteen, it could reach nearly seven hundred degrees.",
          cue: "warming:oil",
          formula: "T_2 = T_1\\,r^{\\gamma-1}",
        },
        {
          say: "The compression itself lights the fuel. That is why it is called a compression ignition engine, C I.",
          cue: "warming:oil",
        },
      ],
      stop: {
        question: "Why can't a petrol engine simply use a ratio of 20?",
        say: "Why can't a petrol engine simply use a compression ratio of twenty?",
        choices: [
          "The spark plug would not fit",
          "Its efficiency would fall",
          "Its piston moves too fast",
          "The mixture would light before the spark",
        ],
        answer: 3,
        because:
          "The fuel is already in the air while it is squeezed. At such heat it explodes by itself. A diesel engine squeezes only air, so it has no such problem.",
      },
    },
    {
      id: "compare",
      title: "All differences",
      lines: [
        {
          say: "Everything else follows from this. Diesel needs a high ratio, so it needs a strong injector and a heavy body.",
          cue: "compare:4",
          formula: "",
        },
        {
          say: "The high ratio also gives the better efficiency. So it is used where engines work hard and long.",
          cue: "compare:6",
        },
      ],
    },
    {
      id: "knock",
      title: "Detonation",
      lines: [
        {
          say: "In a petrol engine, the flame should run quietly from the spark across the chamber.",
          cue: "chamber:plug,flame",
        },
        {
          say: "On its way it squeezes and heats the charge in front of it. If that last charge gets too hot, it explodes by itself.",
          cue: "chamber:end",
        },
        {
          say: "This is detonation, or knock. The pressure jumps, and we hear a hard, ringing sound.",
          cue: "knocking:knock",
        },
        {
          say: "It overheats the engine, costs power, and can break the piston.",
          cue: "knocking:knock,normal",
        },
        {
          say: "Everything that makes the last charge hotter, or lets it wait longer, is a cause. And each cause has its cure.",
          cue: "cures:5",
        },
      ],
      stop: {
        question: "An engine knocks. Which change makes it worse?",
        choices: [
          "An earlier spark",
          "Petrol with a higher octane number",
          "A lower compression ratio",
          "A cooler charge",
        ],
        answer: 0,
        because:
          "With an earlier spark, more is burnt while the piston still squeezes. The last charge gets higher pressure and temperature.",
      },
    },
    {
      id: "heat",
      title: "Too much heat",
      lines: [
        {
          say: "Only about a third of the heat becomes work. Much leaves with the exhaust, and the rest goes into the walls.",
          cue: "share",
        },
        {
          say: "Without cooling, the oil burns, the valves burn, and the piston can get stuck.",
          cue: "share:walls",
        },
        {
          say: "A petrol engine has more of this trouble. Its efficiency is lower, so for the same work more heat is left over.",
          cue: "share:work,walls,exhaust",
        },
        {
          say: "Engines overheat with too little water or oil, a blocked radiator, a broken pump or fan, knock, or a long, heavy load.",
          cue: "share:walls",
        },
        {
          say: "Small engines are cooled by air, with fins. Bigger ones are cooled by water.",
          cue: "cooling",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Compare in pairs, and start with what is drawn in and what lights it.",
          cue: "write:2",
        },
        {
          say: "Then the fuel system, the efficiency, the weight and the use.",
          cue: "write:3",
        },
        {
          say: "For detonation, say that the last charge explodes before the flame arrives. Then give causes and cures in pairs.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const r = rand.of([8, 9, 10, 15, 16, 18, 20]);
    const start = rand.of([280, 300, 310, 320]);
    const [power, eff1, eff2] = rand.of([
      [30, 25, 40],
      [42, 28, 35],
      [36, 24, 36],
    ]);
    const heat = rand.of([60, 80, 100, 120]);
    const [work, out] = rand.of([
      [28, 40],
      [30, 38],
      [32, 38],
    ]);
    return [
      number(
        `Air at ${start} K is squeezed to 1/${r} of its volume without losing heat. How hot does it get, in °C? Take $\\gamma$ = 1.4.`,
        start * r ** 0.4 - 273,
        "°C",
        `$T_2 = ${start} \\times ${r}^{0.4} = ${tidy(start * r ** 0.4, 0)}$ K. Minus 273: ${tidy(start * r ** 0.4 - 273, 0)} °C.`,
      ),
      number(
        `An engine gets ${heat} kW of heat from its fuel. ${work}% of it becomes work and ${out}% leaves with the exhaust gas. How much heat goes into the walls and the cooling, in kW?`,
        (heat * (100 - work - out)) / 100,
        "kW",
        `The rest is $100 - ${work} - ${out} = ${100 - work - out}$%, and that is ${tidy((heat * (100 - work - out)) / 100)} kW.`,
      ),
      number(
        `A petrol engine with an efficiency of ${eff1}% and a diesel engine with ${eff2}% both give ${power} kW. How much more waste heat has the petrol engine, in kW?`,
        power * (100 / eff1 - 100 / eff2),
        "kW",
        `Heat in: ${tidy((power * 100) / eff1)} kW and ${tidy((power * 100) / eff2)} kW. The work is the same, so the difference of ${tidy(power * (100 / eff1 - 100 / eff2))} kW is waste heat. That is why it overheats more easily.`,
      ),
      sort(
        rand,
        "Petrol engine or diesel engine?",
        {
          Petrol: [
            "A spark lights the charge",
            "Fuel and air are squeezed together",
            "Compression ratio of 9",
          ],
          Diesel: [
            "Only air is squeezed",
            "Compression ratio of 18",
            "Fuel is sprayed in near the top",
          ],
        },
        "Diesel engines light their fuel with the heat of the compression, so they need the higher ratio.",
      ),
      sort(
        rand,
        "Does it cause knock in a petrol engine, or help against it?",
        {
          "Causes knock": [
            "A very hot charge",
            "A long way from the plug to the wall",
            "A higher compression ratio",
          ],
          "Helps against it": [
            "A higher octane number",
            "A later spark",
            "Better cooling",
          ],
        },
        "Ask what happens to the last charge. Is it hotter, or does it wait longer? Then it knocks more.",
      ),
      order(
        rand,
        "How does detonation happen? Put it in order.",
        [
          "The spark lights the mixture",
          "The flame moves across the chamber",
          "The last charge is squeezed and heated by the burnt gas",
          "The last charge explodes by itself",
          "The pressure wave hits the walls, and we hear a knock",
        ],
        "Knock starts after the spark, at the far end of the chamber.",
      ),
      choice(
        rand,
        "Why is a diesel engine called a CI engine?",
        [
          "The heat of the compression lights its fuel",
          "Its fuel is compressed together with the air",
          "Its fuel burns at a constant volume",
          "Its crankshaft is made of cast iron",
        ],
        "CI means compression ignition. Only air is compressed, and it gets hot enough to light the spray.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Define SI and CI engines, and compare a petrol engine with a diesel engine in five points.",
      guide: [
        [
          1,
          "SI: a spark lights a mixture of fuel and air. CI: air is compressed until it is hot enough to light the fuel that is sprayed in",
        ],
        [1, "Drawn in: air and petrol against only air"],
        [1, "Compression ratio: about 6 to 11 against 14 to 22"],
        [
          1,
          "Three more, such as: Otto against Diesel cycle, efficiency about 25 to 30% against 35 to 40%, light and cheap against heavy and dearer, motorcycles and cars against buses and trucks",
        ],
      ],
      figure: {
        label:
          "A petrol engine with a spark plug beside a diesel engine with an injector.",
        draw: pair,
      },
    }),
    () => ({
      ask: "What is detonation in a petrol engine? Give its main causes, its effects, and ways to prevent it.",
      guide: [
        [
          1,
          "The last part of the charge lights by itself before the flame reaches it. It explodes, and the pressure wave makes a loud, ringing sound",
        ],
        [
          1,
          "Causes: high compression ratio, low octane number, hot charge, early spark, long way for the flame",
        ],
        [
          1,
          "Effects: noise and vibration, more heat into the walls, less power, damage of the piston",
        ],
        [
          1,
          "Prevention: lower ratio, higher octane number or additives, later spark, better cooling, compact chamber with the plug in the middle",
        ],
      ],
      figure: {
        label:
          "The flame moves from the spark to the right, and the last charge at the far end explodes by itself.",
        draw: chamber,
      },
    }),
  ],
  past: {
    test: ["92697a35-b26e-4065-b802-cd7e848cba60"],
    final: [
      "76bf1ca5-205c-42bf-910f-b003a47a4117",
      "78a73b11-7516-4e75-9fbe-da9d1dec3638",
      "cc0d4530-91af-4861-b06c-0dd87310a478",
      "5d997466-2656-47f2-87c6-a3e78e11a406",
      "e9e8b608-cbc9-4b24-93e4-db2f1ae44755",
      "e3f78e62-b5f4-4654-bd1c-190e5cbf79f5",
    ],
  },
};
export default lesson;
