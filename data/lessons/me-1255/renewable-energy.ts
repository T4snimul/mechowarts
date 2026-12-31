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
import { windTurbine } from "./parts-me1255-b";
import { tidy } from "./parts-thermo-a";

/** A solar cell cut open, with a lamp between its two contacts. */
const cell: Draw = [
  ...[130, 220, 310].map((x) =>
    arrow(x - 50, 24, x, 104, { part: "light", tone: "action" }),
  ),
  text(360, 40, "light", { part: "light", tone: "action" }),
  box(60, 130, 360, 50, "n layer", { part: "n" }),
  box(60, 180, 360, 110, "p layer", { part: "p" }),
  [80, 236, 392].map((x) =>
    path(`M${x} 114h16v14h-16z`, { part: "contact", fill: true }),
  ),
  path("M60 292h360v12h-360z", { part: "contact", fill: true }),
  line(60, 180, 420, 180, { part: "field", tone: "action" }),
  path("M400 114V96H560V170M560 250V340H240V306", { part: "wire" }),
  circle(560, 210, 40, "lamp", { part: "lamp" }),
  arrow(470, 96, 530, 96, { part: "wire", tone: "action" }),
  text(500, 64, "electrons", { part: "wire", tone: "action", small: true }),
];

/** A dam: water falls through a pipe and turns a turbine. */
const dam: Draw = [
  path("M20 90H250", { part: "water", tone: "action" }),
  text(120, 130, "lake", { part: "water", tone: "action" }),
  path("M250 60H300L370 330H20V200", { part: "wall" }),
  path("M250 60V200L290 262H400M20 200H250", { part: "wall" }),
  path("M252 226L278 286H400", { part: "wall" }),
  arrow(266, 236, 288, 274, { part: "pipe", tone: "action" }),
  arrow(300, 274, 398, 274, { part: "pipe", tone: "action" }),
  circle(436, 274, 36, [], { part: "turbine" }),
  path("M411 249l50 50M461 249l-50 50M400 274h72M436 238v72", {
    part: "turbine",
  }),
  path("M436 238V190", { part: "turbine" }),
  box(376, 130, 120, 60, "gen.", { part: "turbine" }),
  path("M474 300H660M474 330H660M370 330H660", { part: "river" }),
  arrow(500, 316, 600, 316, { part: "river", tone: "action" }),
  arrow(610, 190, 610, 94, { part: "head" }),
  arrow(610, 190, 610, 296, { part: "head" }),
  line(520, 90, 640, 90, { part: "head", dashed: true }),
  text(630, 196, "H", { part: "head", at: "start" }),
];

/** A biogas plant: dung and plants rot without air under a dome. */
const biogas: Draw = [
  line(20, 130, 660, 130, { part: "ground" }),
  path("M200 330V210Q200 110 340 110Q480 110 480 210V330z", { part: "tank" }),
  path("M200 236H480", { part: "tank", tone: "soft" }),
  text(340, 286, "dung + water", { part: "tank" }),
  text(340, 186, "gas", { part: "gas", tone: "action" }),
  path("M60 96V130L200 300M110 96V130L200 240", { part: "in" }),
  text(84, 64, "in", { part: "in" }),
  arrow(120, 176, 176, 246, { part: "in", tone: "action" }),
  path("M480 240L570 130V96M480 300L620 130V96", { part: "out" }),
  text(596, 64, "fertiliser", { part: "out" }),
  arrow(506, 246, 572, 164, { part: "out", tone: "action" }),
  path("M340 110V56H400", { part: "gas", tone: "action" }),
  arrow(400, 56, 440, 56, { part: "gas", tone: "action" }),
  text(400, 24, "to the stove", { part: "gas" }),
];

const lesson: Lesson = {
  id: "renewable-energy",
  course: "ME 1255",
  title: "Renewable energy: sun, wind, water, biomass",
  topics: ["Renewable Energy"],
  asked:
    "Five finals asked for 2 to 5 marks: define renewable energy, describe its sources, and say why it is good for the environment, once for Bangladesh.",
  recap: "write",
  stages: {
    cell: {
      label:
        "A solar cell cut open. Light falls from above through a thin n layer onto the junction with the p layer below. Metal contacts sit on both sides. Electrons leave from the front, flow through a lamp, and come back to the metal at the back.",
      draw: cell,
    },
    wind: {
      label:
        "A wind turbine on its tower with three blades. Wind blows through the dashed circle that the blades sweep.",
      draw: windTurbine(1, 1),
    },
    dam: {
      label:
        "A hydro power station. Water falls from the lake through a pipe in the dam, over the height H, turns a turbine with a generator, and flows away as a river.",
      draw: dam,
    },
    biogas: {
      label:
        "A biogas plant below the ground. Dung and water go in on the left. Gas collects under the dome and goes to the stove. What remains leaves on the right as fertiliser.",
      draw: biogas,
    },
    sources: {
      head: ["Source", "Weak point"],
      rows: [
        ["Sun", "no light at night"],
        ["Wind", "wind changes"],
        ["Water", "floods land"],
        ["Biomass", "smoke when burnt"],
        ["Heat of the earth", "only in some places"],
        ["Tides", "few good coasts"],
      ],
    },
    good: {
      points: [
        "Little carbon dioxide, so less climate change",
        "Cleaner air and water, better health",
        "It does not run out",
        "Less fuel from abroad",
        "Works far from the grid, and gives jobs",
      ],
    },
    write: {
      steps: [
        "Energy from sources that nature renews as fast as we use them",
        "Five: sun, wind, water, biomass, heat of the earth, and also tides",
        "For each: how it works, in one sentence",
        "Why good: little $CO_2$, clean air, never runs out, no fuel to import",
        "Be fair: dear to build, changes with the weather, needs storage",
      ],
    },
  },
  scenes: [
    {
      id: "sun",
      title: "Sun",
      lines: [
        {
          say: "Renewable energy comes from sources that nature refills as fast as we use them. Most of it begins with the sun.",
          cue: "cell:light",
        },
        {
          say: "A solar cell is a big, flat diode of silicon. Light sets electrons free inside it.",
          cue: "cell:light,n,p",
        },
        {
          say: "The field at the junction pushes the electrons to the n side. They go through the lamp, and come back at the p side.",
          cue: "cell:field,wire,lamp,contact",
        },
        {
          say: "It has no moving part and no fuel. Its power is efficiency times area times the strength of the light.",
          cue: "cell:light,n,p,lamp",
          formula: "P = \\eta A G",
        },
        {
          say: "In full sun, about one thousand watts fall on each square metre. Two square metres with twenty percent give four hundred watts.",
          cue: "cell:light",
          formula: "0.20 \\times 2 \\times 1000 = 400\\text{ W}",
        },
      ],
    },
    {
      id: "wind",
      title: "Wind",
      lines: [
        {
          say: "Wind turns the blades, and the shaft turns a generator.",
          cue: "wind:blades,wind",
          formula: "",
        },
        {
          say: "The power grows with the swept area, and with the third power of the wind speed.",
          cue: "wind:area,wind",
          formula: "P = C_p \\cdot \\tfrac{1}{2}\\rho A V^3",
        },
        {
          say: "So the place matters most. C p is the part that the blades can catch. It is never above fifty nine percent.",
          cue: "wind:wind",
          text: "So the place matters most. $C_p$ is the part that the blades can catch. It is never above fifty nine percent.",
        },
      ],
      stop: {
        question:
          "The wind gets twice as fast. What happens to the power in it?",
        choices: [
          "It doubles",
          "It becomes four times as big",
          "It becomes eight times as big",
          "It stays, because the blades have the same area",
        ],
        answer: 2,
        because:
          "$2^3 = 8$. Twice as much air arrives, and each kilogram carries four times the kinetic energy.",
      },
    },
    {
      id: "water",
      title: "Water and biomass",
      lines: [
        {
          say: "A dam holds water high. It falls through a pipe and turns a turbine. More height or more flow gives more power.",
          cue: "dam",
          formula: "P = \\eta\\,\\rho g Q H",
        },
        {
          say: "Biomass is energy in plants, wood and dung. In a closed tank it rots without air and gives biogas, mostly methane.",
          cue: "biogas:in,tank,gas",
          formula: "",
        },
        {
          say: "The gas cooks our food, and what is left goes to the fields. Burning it gives back only the carbon that the plants took in before.",
          cue: "biogas:gas,out",
        },
        {
          say: "Two more are the heat of the earth, and the tides of the sea.",
          cue: "sources:6",
        },
      ],
    },
    {
      id: "why",
      title: "Why, and why in Bangladesh",
      lines: [
        {
          say: "Why do we want it? It gives little carbon dioxide and little dirt in the air, and it does not run out.",
          cue: "good:3",
        },
        {
          say: "Bangladesh is low and flat, so a warmer climate with higher seas hurts it more than most countries.",
          cue: "good:1",
        },
        {
          say: "Its own gas gets less, and other fuel has to be bought abroad. Sun, rice husk and dung are there every year.",
          cue: "good:4",
        },
        {
          say: "Solar panels on roofs, for pumps, or far from the grid need no long lines. The big dam at Kaptai uses water.",
          cue: "good:5",
        },
        {
          say: "But be fair in your answer. It costs much to build, needs land, and changes with the weather.",
          cue: "sources",
        },
      ],
      stop: {
        question: "Which is a real weak point of solar and wind power?",
        choices: [
          "Their fuel gets dearer every year",
          "They give more carbon dioxide than gas while they run",
          "They can only be built near a river",
          "Their power changes, so storage or a second source is needed",
        ],
        answer: 3,
        because:
          "Sun and wind can't be switched on when we need them. They need no fuel, and give no carbon dioxide while they run.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define it, and name five sources.",
          cue: "write:2",
        },
        {
          say: "Say in one sentence how each of them works. A small sketch of a solar cell or a wind turbine helps.",
          cue: "write:3",
        },
        {
          say: "Then the good sides for the environment, and one or two weak points.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const area = rand.of([1.6, 2, 2.5]);
    const count = rand.of([4, 6, 10]);
    const eta = rand.of([18, 20, 22]);
    const sun = rand.of([600, 800, 1000]);
    const solar = (area * count * eta * sun) / 100 / 1000;
    const radius = rand.of([20, 30, 40, 50]);
    const wind = rand.of([6, 8, 10]);
    const cp = rand.of([0.35, 0.4, 0.45]);
    const swept = Math.PI * radius ** 2;
    const power = (cp * 0.5 * 1.2 * swept * wind ** 3) / 1e6;
    const flow = rand.of([20, 40, 60, 100]);
    const head = rand.of([15, 25, 30]);
    const hydro = (0.85 * 1000 * 9.81 * flow * head) / 1e6;
    const [slow, fast] = rand.of([
      [4, 8],
      [5, 10],
      [4, 6],
      [6, 9],
    ]);
    return [
      number(
        `${count} solar panels of ${area} m² each have an efficiency of ${eta}%. The sun gives ${sun} W/m². How much power do they make, in kW?`,
        solar,
        "kW",
        `$P = \\eta AG = ${eta / 100} \\times ${tidy(count * area)} \\times ${sun} = ${tidy(solar * 1000, 0)}$ W $= ${tidy(solar, 2)}$ kW.`,
      ),
      number(
        `A wind turbine has blades of ${radius} m. The wind blows with ${wind} m/s, the air has 1.2 kg/m³, and $C_p$ is ${cp}. How much power does it take from the wind, in MW?`,
        power,
        "MW",
        `$A = \\pi \\times ${radius}^2 = ${tidy(swept, 0)}$ m². So $P = ${cp} \\times \\tfrac{1}{2} \\times 1.2 \\times ${tidy(swept, 0)} \\times ${wind}^3 = ${tidy(power, 3)}$ MW.`,
      ),
      number(
        `The wind grows from ${slow} m/s to ${fast} m/s. How many times as much power does it carry?`,
        (fast / slow) ** 3,
        "times",
        `$(${fast}/${slow})^3 = ${tidy(fast / slow, 2)}^3 = ${tidy((fast / slow) ** 3, 2)}$.`,
      ),
      number(
        `In a hydro power station ${flow} m³ of water fall ${head} m every second. Turbine and generator have 85% together. How much power is that, in MW? Take $g$ = 9.81 m/s².`,
        hydro,
        "MW",
        `$P = 0.85 \\times 1000 \\times 9.81 \\times ${flow} \\times ${head} = ${tidy(hydro, 2)}$ MW.`,
      ),
      sort(
        rand,
        "Which source does each one use?",
        {
          Sun: ["Photovoltaic cell", "Water heater on the roof"],
          Biomass: ["Gas from dung", "Burning rice husk"],
          Water: ["Dam with a turbine"],
        },
        "Biomass also got its energy from the sun, but through plants.",
      ),
      order(
        rand,
        "How does light become electricity in a solar cell?",
        [
          "Light falls on the silicon",
          "It sets electrons and holes free",
          "The field at the junction pulls them apart",
          "Electrons flow through the lamp outside",
        ],
        "Without the field of the junction, the free electrons would fall back into the holes at once.",
      ),
      choice(
        rand,
        "Why does burning biogas count as almost neutral for the climate?",
        [
          "The plants took the same carbon out of the air shortly before",
          "Its flame gives no carbon dioxide",
          "Its carbon dioxide stays in the tank",
          "Methane has no carbon in it",
        ],
        "Burning methane does give $CO_2$. But this carbon was in the air a short time ago, not deep in the ground for millions of years.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "What is renewable energy? Describe four of its sources, and explain why they are good for the environment of a country like Bangladesh.",
      guide: [
        [1, "Energy from sources that nature renews as fast as they are used"],
        [
          2,
          "Four of sun, wind, water, biomass, heat of the earth and tides, each with one sentence on how it works",
        ],
        [
          1,
          "Little carbon dioxide, less dirt in air and water. A low country suffers most from higher seas and storms",
        ],
        [
          1,
          "It does not run out, saves imported fuel, and works in villages far from the grid. It has to be planned with storage, because it changes with the weather",
        ],
      ],
    }),
    () => ({
      ask: "Write short notes on: (a) the solar photovoltaic cell, (b) biomass, (c) wind power.",
      guide: [
        [
          1,
          "A silicon junction. Light sets electrons free, the field of the junction separates them, and a current flows through the load. $P = \\eta AG$",
        ],
        [
          1,
          "Plants, wood, waste and dung. Burnt directly, or turned into biogas in a closed tank. The rest is fertiliser",
        ],
        [
          1,
          "Blades turn a generator. $P = C_p\\,\\tfrac{1}{2}\\rho AV^3$, so windy places count most. It changes with the wind",
        ],
      ],
      figure: {
        label:
          "A solar cell with its n layer on top, p layer below, contacts, and a lamp in the outer circuit.",
        draw: cell,
      },
    }),
  ],
  past: {
    test: [],
    final: [
      "a5c70f09-28ef-4404-b679-c0c06b705ffe",
      "8d8eecef-4470-4b9c-9a45-4da7680bd460",
      "a18c774f-c0ed-4b7f-b6d5-63eee156c45f",
      "f4604d6a-005f-488a-b5a3-5b0eb067cd48",
      "db53cbd1-620e-4f4e-91b7-f827c22f4734",
      "55a4b5c5-3d07-4f49-a56d-235b0aee8461",
    ],
  },
};
export default lesson;
