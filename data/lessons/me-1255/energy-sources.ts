import {
  arrow,
  box,
  circle,
  line,
  path,
  text,
  type Draw,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { tidy } from "./parts-thermo-a";

/** A bar of the total energy of a falling stone, split into its two forms. */
const bar = (x: number, high: number, part: string): Draw => {
  const top = 60;
  const h = 230;
  const cut = top + h * high;
  return [
    high > 0 ? box(x, top, 80, h * high, [], { part: `${part} high` }) : [],
    high < 1
      ? box(x, cut, 80, h * (1 - high), [], {
          part: `${part} fast`,
          tone: "action",
        })
      : [],
  ];
};
const falling: Draw = [
  circle(60, 74, 14, [], { part: "stone" }),
  circle(60, 175, 14, [], { part: "stone", dashed: true, tone: "soft" }),
  circle(60, 276, 14, [], { part: "stone", dashed: true, tone: "soft" }),
  arrow(60, 100, 60, 150, { part: "stone", tone: "action" }),
  arrow(60, 200, 60, 252, { part: "stone", tone: "action" }),
  line(20, 292, 130, 292, { part: "stone" }),
  bar(200, 1, "top"),
  bar(350, 0.5, "half"),
  bar(500, 0, "low"),
  text(240, 326, "10 m", { part: "top" }),
  text(390, 326, "5 m", { part: "half" }),
  text(540, 326, "0 m", { part: "low" }),
  text(240, 175, "196 J", { part: "top high" }),
  text(390, 118, "98 J", { part: "half high" }),
  text(390, 232, "98 J", { part: "half fast", tone: "action" }),
  text(540, 175, "196 J", { part: "low fast", tone: "action" }),
  text(240, 382, "potential"),
  text(500, 382, "kinetic", { tone: "action" }),
];

/** Coal to electricity, with what is lost on the way. */
const chain: Draw = [
  box(10, 60, 130, 100, ["coal", "1000"], { part: "coal" }),
  box(190, 60, 130, 100, ["steam", "900"], { part: "steam" }),
  box(370, 60, 130, 100, ["shaft", "378"], { part: "shaft" }),
  box(550, 60, 124, 100, ["electric", "370"], { part: "out", tone: "action" }),
  arrow(140, 110, 186, 110, { part: "steam" }),
  arrow(320, 110, 366, 110, { part: "shaft" }),
  arrow(500, 110, 546, 110, { part: "out" }),
  text(163, 30, "90%", { part: "steam", small: true }),
  text(343, 30, "42%", { part: "shaft", small: true }),
  text(523, 30, "98%", { part: "out", small: true }),
  arrow(163, 170, 163, 240, { part: "lost" }),
  text(163, 266, "100", { part: "lost" }),
  arrow(343, 170, 343, 240, { part: "lost" }),
  text(343, 266, "522", { part: "lost" }),
  arrow(523, 170, 523, 240, { part: "lost" }),
  text(523, 266, "8", { part: "lost" }),
  text(340, 316, "lost as heat", { part: "lost" }),
  text(340, 376, "all in MW"),
];

/** The two families of sources. */
const family: Draw = [
  box(240, 10, 200, 60, "sources"),
  path("M340 70V100M170 100H510M170 100V122M510 100V122"),
  box(60, 122, 220, 60, "renewable", { part: "green", tone: "action" }),
  box(400, 122, 220, 60, "limited", { part: "limited" }),
  text(170, 220, "sun, wind", { part: "green", tone: "action" }),
  text(170, 260, "water, tides", { part: "green", tone: "action" }),
  text(170, 300, "biomass", { part: "green", tone: "action" }),
  text(170, 340, "heat of the earth", { part: "green", tone: "action" }),
  text(510, 220, "coal", { part: "limited" }),
  text(510, 260, "oil", { part: "limited" }),
  text(510, 300, "natural gas", { part: "limited" }),
  text(510, 340, "uranium", { part: "limited" }),
];

const lesson: Lesson = {
  id: "energy-sources",
  course: "ME 1255",
  title: "Energy: forms, sources, conversion and saving",
  topics: [
    "Concept & Fundamental",
    "Forms & Sources of Energy",
    "Energy Conservation and Conversion techniques",
  ],
  asked:
    "Four finals asked for 2 to 6 marks: the forms of energy and their uses, renewable against non-renewable sources, and the law of conservation with ways to convert energy.",
  recap: "write",
  stages: {
    falling: {
      label:
        "A stone falls from 10 metres. Three bars of the same height show its energy. At 10 metres all 196 joules are potential, at 5 metres half and half, and at the ground all are kinetic.",
      draw: falling,
    },
    forms: {
      head: ["Form", "Where it is and its use"],
      rows: [
        ["Mechanical", "motion, height: hydro power"],
        ["Thermal", "hot bodies: steam plants"],
        ["Chemical", "fuel, food: engines"],
        ["Electrical", "moving charges: motors"],
        ["Radiant", "light: solar cells"],
        ["Nuclear", "atomic nuclei: reactors"],
      ],
    },
    family: {
      label:
        "The sources of energy in two groups. Renewable: sun, wind, water, tides, biomass and heat of the earth. Limited: coal, oil, natural gas and uranium.",
      draw: family,
    },
    sides: {
      head: ["Renewable", "The others"],
      rows: [
        ["never runs out", "will run out"],
        ["little pollution", "smoke or waste"],
        ["no fuel to buy", "fuel costs money"],
        ["changes with weather", "always ready"],
        ["needs much space", "much energy in little space"],
      ],
    },
    converters: {
      head: ["From", "To", "With"],
      rows: [
        ["chemical", "thermal", "boiler"],
        ["thermal", "mechanical", "turbine, engine"],
        ["mechanical", "electrical", "generator"],
        ["electrical", "mechanical", "motor"],
        ["radiant", "electrical", "solar cell"],
        ["chemical", "electrical", "battery"],
      ],
    },
    chain: {
      label:
        "A coal power station as a chain. 1000 megawatts of coal give 900 of steam, 378 at the shaft and 370 of electricity. 100, 522 and 8 megawatts are lost as heat.",
      draw: chain,
    },
    saving: {
      points: [
        "Use a better device: LED lamps, efficient motors",
        "Use lost heat again: economiser, combined heat and power",
        "Keep heat in or out: insulation, tight doors",
        "Don't run what nobody needs: sensors, good maintenance",
      ],
    },
    write: {
      steps: [
        "Energy: the ability to do work, in joules",
        "Six forms, each with one use",
        "Law: energy is never made or destroyed, only converted. $E_{in} - E_{out} = \\Delta E$",
        "Conversion: from, to, device",
        "Sources: renewable or not, with good and bad sides",
      ],
    },
  },
  scenes: [
    {
      id: "law",
      title: "It only changes its form",
      lines: [
        {
          say: "Energy is the ability to do work. Lift a stone, and your work is stored in it as potential energy.",
          cue: "falling:stone,top",
          formula: "E_p = mgh",
        },
        {
          say: "Let it fall. Its height gets less, and its speed grows. Potential energy becomes kinetic energy.",
          cue: "falling:stone,half",
          formula: "E_k = \\tfrac{1}{2}mv^2",
        },
        {
          say: "The bars stay equally high. The form changes, and the amount does not. This is the law of conservation of energy.",
          cue: "falling:top,half,low",
          formula: "E_k + E_p = \\text{constant}",
        },
        {
          say: "For any system: what goes in minus what goes out is the change of the energy inside.",
          cue: "falling:top,half,low",
          formula: "E_{in} - E_{out} = \\Delta E_{system}",
        },
      ],
      stop: {
        question:
          "The stone lies on the ground, and its 196 J of motion are gone. Where is the energy?",
        say: "The stone lies on the ground, and its energy of motion is gone. Where is the energy?",
        choices: [
          "It was destroyed by the impact",
          "It is potential energy again",
          "It has become heat and sound in stone and ground",
          "The stone used it up on its way down",
        ],
        answer: 2,
        because:
          "Stone, ground and air are a little warmer. The amount is still 196 J, but now it is hard to use.",
      },
    },
    {
      id: "forms",
      title: "Six forms",
      lines: [
        {
          say: "Energy that we can see is mechanical. In a hot body it is the motion of the molecules, thermal energy.",
          cue: "forms:2",
          formula: "",
        },
        {
          say: "Fuel and food hold chemical energy. Charges carry electrical energy, light is radiant energy, and nuclei hold nuclear energy.",
          cue: "forms:6",
        },
      ],
    },
    {
      id: "sources",
      title: "Two families of sources",
      lines: [
        {
          say: "Where do we get it? Some sources are renewed by nature as fast as we use them, such as sun and wind.",
          cue: "family:green",
        },
        {
          say: "Coal, oil and gas needed millions of years. Uranium also comes from a mine. When these are used up, they are gone.",
          cue: "family:limited",
        },
        {
          say: "Renewable sources are clean and never run out. But they cost much to build, and depend on the weather.",
          cue: "sides",
        },
        {
          say: "The others hold much energy and are always ready. But they run out, and burning them warms the climate.",
          cue: "sides",
        },
      ],
    },
    {
      id: "chain",
      title: "Converting has a price",
      lines: [
        {
          say: "A device that changes the form is a converter. Learn some of them with from, to, and the device.",
          cue: "converters",
        },
        {
          say: "A coal power station is a chain of three. The boiler makes steam, the turbine turns the shaft, and the generator makes electricity.",
          cue: "chain:coal,steam,shaft,out",
        },
        {
          say: "Each step has an efficiency, and for the whole chain we multiply them.",
          cue: "chain:steam,shaft,out",
          formula: "0.90 \\times 0.42 \\times 0.98 = 0.37",
        },
        {
          say: "Nothing is destroyed. The rest has become heat, most of it at the turbine and its condenser.",
          cue: "chain:lost",
          formula: "370 + 630 = 1000\\text{ MW}",
        },
      ],
      stop: {
        question:
          "A pump with 70% efficiency is driven by a motor with 90%. How much of the electrical energy reaches the water?",
        say: "A pump with seventy percent efficiency is driven by a motor with ninety percent. How much of the electrical energy reaches the water?",
        choices: ["80%", "63%", "70%", "160%"],
        answer: 1,
        because:
          "Efficiencies in a chain are multiplied: $0.7 \\times 0.9 = 0.63$.",
      },
    },
    {
      id: "saving",
      title: "Saving energy",
      lines: [
        {
          say: "If energy is always conserved, why save it? Because we pay for the useful form, and get back useless heat.",
          cue: "saving",
          formula: "",
        },
        {
          say: "A lamp with ten watts that is as bright as one with sixty saves five sixths, at the same light.",
          cue: "saving:1",
          formula: "\\dfrac{60 - 10}{60} = 83\\%",
        },
        {
          say: "The other ways: use lost heat again, insulate, and switch off what nobody needs.",
          cue: "saving:4",
          formula: "",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define energy, and list the forms, each with one use.",
          cue: "write:2",
        },
        {
          say: "State the law in words and as a formula.",
          cue: "write:3",
        },
        {
          say: "For conversion, always name three things: from, to, and the device. For sources, give both good and bad sides.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const height = rand.of([5, 8, 12, 20]);
    const mass = rand.of([2, 3, 4, 5]);
    const boiler = rand.of([85, 88, 92]);
    const turbine = rand.of([38, 40, 45]);
    const generator = rand.of([96, 98]);
    const total = (boiler * turbine * generator) / 10000;
    const old = rand.of([60, 75, 100]);
    const led = rand.of([9, 10, 12]);
    const hours = rand.of([4, 5, 6]);
    const saved = ((old - led) * hours * 30) / 1000;
    const [inside, back, useful] = rand.of([
      [500, 320, 100],
      [800, 450, 260],
      [650, 400, 200],
    ]);
    return [
      number(
        `A stone falls from ${height} m. Without air drag, how fast is it at the ground, in m/s? Take $g$ = 9.81 m/s².`,
        Math.sqrt(2 * 9.81 * height),
        "m/s",
        `$mgh = \\tfrac{1}{2}mv^2$, so $v = \\sqrt{2 \\times 9.81 \\times ${height}} = ${tidy(Math.sqrt(2 * 9.81 * height))}$ m/s. The mass cancels.`,
      ),
      number(
        `How much potential energy does a load of ${mass * 10} kg gain when a crane lifts it by ${height} m, in kJ? Take $g$ = 9.81 m/s².`,
        (mass * 10 * 9.81 * height) / 1000,
        "kJ",
        `$mgh = ${mass * 10} \\times 9.81 \\times ${height} = ${tidy(mass * 10 * 9.81 * height, 0)}$ J, which is ${tidy((mass * 10 * 9.81 * height) / 1000, 2)} kJ.`,
      ),
      number(
        `A power station has a boiler with ${boiler}%, a turbine with ${turbine}% and a generator with ${generator}% efficiency. What is the efficiency of the whole station, in percent?`,
        total,
        "%",
        `Multiply: $${boiler / 100} \\times ${turbine / 100} \\times ${generator / 100} = ${tidy(total / 100, 3)}$, so ${tidy(total)}%.`,
      ),
      number(
        `A lamp of ${old} W is replaced by an LED lamp of ${led} W with the same light. It burns ${hours} hours a day. How much energy is saved in 30 days, in kWh?`,
        saved,
        "kWh",
        `$(${old} - ${led}) \\times ${hours} \\times 30 = ${(old - led) * hours * 30}$ Wh $= ${tidy(saved, 2)}$ kWh.`,
      ),
      number(
        `A system receives ${inside} kJ of heat. It gives back ${back} kJ of heat and does ${useful} kJ of work. By how much does the energy inside it grow, in kJ?`,
        inside - back - useful,
        "kJ",
        `$E_{in} - E_{out} = ${inside} - (${back} + ${useful}) = ${inside - back - useful}$ kJ.`,
      ),
      sort(
        rand,
        "Which kind of source?",
        {
          Renewable: ["Wind", "Biomass", "Tides", "Heat of the earth"],
          "Non-renewable": ["Natural gas", "Uranium", "Coal"],
        },
        "Ask whether nature brings it back as fast as we use it. Uranium gives no smoke, but it comes from a mine and runs out.",
      ),
      order(
        rand,
        "Follow the energy in a coal power station.",
        [
          "Chemical energy in coal",
          "Thermal energy of steam",
          "Mechanical energy of the shaft",
          "Electrical energy in the line",
        ],
        "Boiler, turbine and generator each change the form once.",
      ),
      choice(
        rand,
        "Energy is always conserved. What do we lose when we waste it?",
        [
          "Its useful form: it ends as heat close to room temperature",
          "Its amount: a part of it is destroyed",
          "Nothing: it can be used again as often as we like",
          "Only the part that becomes sound",
        ],
        "The first law says that the amount stays. The second law says that it becomes less able to do work.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Name six forms of energy. Describe three of them, and give a use for each. State the law of conservation of energy with its formula.",
      guide: [
        [
          1,
          "Six of: mechanical, thermal, chemical, electrical, radiant, nuclear, sound",
        ],
        [
          2,
          "Three with a short description and a use, such as chemical energy in the bonds of fuel, used in engines",
        ],
        [
          1,
          "Energy is never made or destroyed. It only changes its form or its place",
        ],
        [
          1,
          "$E_{in} - E_{out} = \\Delta E$. For an isolated system $E$ stays constant, and for a cycle heat in equals work out plus heat out",
        ],
      ],
    }),
    () => ({
      ask: "Compare renewable and non-renewable sources of energy: examples, good sides and bad sides. Name three energy converters with the forms they change.",
      guide: [
        [
          1,
          "Renewable: sun, wind, water, biomass, tides, heat of the earth. Non-renewable: coal, oil, gas, uranium",
        ],
        [
          1,
          "Renewable: never runs out, clean, no fuel cost. But dear to build, depends on the weather, needs storage",
        ],
        [
          1,
          "Non-renewable: much energy in little space, always ready. But it runs out, pollutes and warms the climate",
        ],
        [
          1,
          "Three converters, such as generator (mechanical to electrical), motor (electrical to mechanical), solar cell (radiant to electrical)",
        ],
      ],
      figure: {
        label: "The two families of energy sources with their members.",
        draw: family,
      },
    }),
  ],
  past: {
    test: [],
    final: [
      "ab28b49c-6483-42b3-a54e-58f4ba601484",
      "3f792905-9922-4290-9f23-2d81dcb0c9f6",
      "bd09ef43-30a0-4b5a-875b-96f4a4f73db6",
      "79b159a3-33b9-4688-ba45-d3d4ab609068",
      "3fe2a1d1-4946-4b15-a27f-756cf0717593",
      "5b291841-06fe-428d-aaa2-64ecf91d4c0e",
    ],
  },
};
export default lesson;
