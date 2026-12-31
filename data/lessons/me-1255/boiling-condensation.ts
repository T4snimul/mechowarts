import {
  arrow,
  circle,
  dot,
  line,
  path,
  text,
  type Draw,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  boiling,
  boilingCurve,
  hatch,
  head,
  onBoiling,
  tidy,
} from "./parts-me1255-c";

const surface = (x: number) =>
  `M${x} 150Q${x + 25} 140 ${x + 50} 150T${x + 100} 150T${x + 150} 150T${x + 200} 150`;
const two: Draw = [
  path("M50 90V320H250V90", { part: "glass" }),
  path(surface(50), { part: "glass" }),
  [90, 150, 210].map((x) =>
    arrow(x, 134, x, 76, { part: "leave", tone: "action" }),
  ),
  text(150, 366, "evaporation", { part: "glass" }),
  text(150, 240, "25 °C", { part: "glass" }),
  path("M410 90V320H610V90", { part: "pot" }),
  path(surface(410), { part: "pot" }),
  [
    [440, 300, 7],
    [452, 262, 9],
    [446, 216, 12],
    [510, 298, 8],
    [518, 250, 11],
    [508, 196, 14],
    [576, 302, 7],
    [566, 264, 10],
    [576, 214, 13],
  ].map(([x, y, r]) =>
    circle(x, y, r, [], { part: "bubbles", tone: "action" }),
  ),
  [450, 510, 570].map((x) =>
    arrow(x, 392, x, 330, { part: "bubbles fire", tone: "action" }),
  ),
  text(510, 50, "boiling", { part: "pot" }),
];

const [a, c, d] = [5, 30, 120].map((t) => onBoiling(t, boiling(t)));
const curve: Draw = [
  arrow(90, 330, 90, 20),
  arrow(90, 330, 660, 330),
  text(108, 10, "q", { at: "start" }),
  text(656, 390, "ΔT_e", { at: "end" }),
  boilingCurve(1.5, 5, { part: "natural", tone: "action" }),
  boilingCurve(5, 30, { part: "nucleate", tone: "action" }),
  boilingCurve(30, 120, { part: "transition", tone: "action" }),
  boilingCurve(120, 1000, { part: "film", tone: "action" }),
  [a, c, d].map(([x, y]) => line(x, y, x, 336, { tone: "soft", dashed: true })),
  dot(a[0], a[1], { part: "a" }),
  dot(c[0], c[1], { part: "peak" }),
  dot(d[0], d[1], { part: "low" }),
  text(a[0] - 16, a[1] - 18, "A", { part: "a", at: "end" }),
  text(c[0], c[1] - 28, "critical heat flux", { part: "peak" }),
  text(d[0] + 14, d[1] + 30, "Leidenfrost", { part: "low", at: "start" }),
  text(150, 356, "natural", { part: "natural", small: true }),
  text(286, 356, "nucleate", { part: "nucleate", small: true }),
  text(410, 356, "transition", { part: "transition", small: true }),
  text(550, 356, "film", { part: "film", small: true }),
  text(a[0], 390, "5", { small: true }),
  text(c[0], 390, "30", { small: true }),
  text(d[0], 390, "120 K", { small: true }),
];

/** What it looks like on the hot surface in each part of the curve. */
const hotPlate: Draw = [
  hatch(40, 300, 260, 24, { part: "nucleate", tone: "soft" }),
  line(40, 300, 300, 300, { part: "nucleate" }),
  [70, 130, 190, 250].map((x, i) => [
    circle(x + 10, 290, 9, [], { part: "nucleate", tone: "action" }),
    circle(x + 14, 246 - (i % 2) * 14, 13, [], {
      part: "nucleate",
      tone: "action",
    }),
    circle(x + 8, 186 - (i % 2) * 20, 17, [], {
      part: "nucleate",
      tone: "action",
    }),
  ]),
  text(170, 364, "nucleate", { part: "nucleate" }),
  text(170, 100, "liquid touches", { part: "nucleate" }),
  hatch(380, 300, 260, 24, { part: "film", tone: "soft" }),
  line(380, 300, 640, 300, { part: "film" }),
  path(
    "M380 268Q400 240 424 262T470 256Q486 214 508 250T560 262T606 254T640 264",
    { part: "film", tone: "action" },
  ),
  circle(490, 200, 20, [], { part: "film", tone: "action" }),
  text(510, 364, "film", { part: "film" }),
  text(510, 100, "vapour lies between", { part: "film" }),
];

const drops: Draw = [
  path("M100 40H130V330H100z", { part: "film" }),
  path("M130 40Q146 160 162 330H130z", {
    part: "film",
    tone: "action",
    fill: true,
  }),
  arrow(200, 120, 200, 260, { part: "film", tone: "action" }),
  text(150, 368, "film", { part: "film" }),
  text(218, 190, "thicker", { part: "film", at: "start" }),
  path("M430 40H460V330H430z", { part: "drops" }),
  [
    [70, 8],
    [104, 13],
    [140, 9],
    [176, 17],
    [220, 8],
    [250, 12],
    [290, 20],
  ].map(([y, r]) =>
    path(`M460 ${y - r}a${r} ${r} 0 0 1 0 ${2 * r}z`, {
      part: "drops",
      tone: "action",
      fill: true,
    }),
  ),
  text(480, 368, "drops", { part: "drops" }),
  text(500, 190, "bare wall", { part: "drops", at: "start" }),
];

const heatPipe: Draw = [
  path("M60 130H620V270H60z", { part: "shell" }),
  path("M84 154H596V246H84z", { part: "wick" }),
  path("M84 142H596M596 258H84", {
    part: "liquid",
    moves: true,
    tone: "action",
  }),
  arrow(200, 200, 480, 200, { part: "vapour", tone: "action" }),
  text(340, 178, "vapour", { part: "vapour", tone: "action" }),
  [100, 150, 200].map((x) => [
    arrow(x, 340, x, 278, { part: "in", tone: "action" }),
  ]),
  [480, 530, 580].map((x) => [
    arrow(x, 122, x, 60, { part: "out", tone: "action" }),
  ]),
  text(150, 372, "heat in", { part: "in", tone: "action" }),
  text(530, 30, "heat out", { part: "out", tone: "action" }),
  text(150, 96, "boils", { part: "in" }),
  text(530, 308, "condenses", { part: "out" }),
  text(340, 308, "wick", { part: "wick liquid" }),
  line(340, 290, 340, 262, { part: "wick liquid" }),
  head(300, 142, "left", { part: "liquid", tone: "action" }),
  head(300, 258, "left", { part: "liquid", tone: "action" }),
];

const lesson: Lesson = {
  id: "boiling-condensation",
  course: "ME 1255",
  title: "Boiling, condensation and the heat pipe",
  topics: ["Boiling and Condensation"],
  asked:
    "In five of nine finals, for 2 to 6 marks: most of all the boiling curve with its regions, then boiling against evaporation, film against drops, and the heat pipe.",
  recap: "write",
  stages: {
    two: {
      label:
        "On the left a glass of water at 25 degrees, where vapour leaves only from the surface. On the right a pot on a fire, where bubbles form at the bottom and rise.",
      draw: two,
    },
    kinds: {
      head: ["Boiling", "Means"],
      rows: [
        ["Pool", "The liquid stands, as in a pot"],
        ["Flow", "A pump moves it, as in a tube"],
        ["Subcooled", "Its bulk is below $T_{sat}$: bubbles die on the way"],
        ["Saturated", "Its bulk is at $T_{sat}$: bubbles reach the top"],
      ],
    },
    curve: {
      label:
        "Heat flux against excess temperature for water, both on log scales. It rises slowly in natural convection up to A at 5 kelvin, and steeply in nucleate boiling up to the critical heat flux at 30 kelvin. In transition boiling it falls to the Leidenfrost point at 120 kelvin, and in film boiling it rises again.",
      draw: curve,
    },
    plate: {
      label:
        "Two hot plates. In nucleate boiling, bubbles leave the plate one by one, and liquid touches it in between. In film boiling, a layer of vapour covers the whole plate.",
      draw: hotPlate,
    },
    drops: {
      label:
        "Two cold upright walls. On the left the liquid is a film that gets thicker downwards. On the right it is single drops, with bare wall between them.",
      draw: drops,
    },
    pipe: {
      label:
        "A closed tube with a wick on its inner wall. At the left heat comes in, and liquid boils. Vapour flows through the middle to the right, condenses there and gives off its heat. The liquid returns through the wick.",
      draw: heatPipe,
    },
    write: {
      steps: [
        "Evaporation: at the surface, at any temperature. Boiling: at the hot wall, at $T_{sat}$",
        "Curve: $q$ against $\\Delta T_e = T_s - T_{sat}$",
        "Natural convection, nucleate, transition, film",
        "Mark the critical heat flux and the Leidenfrost point",
        "Film or drops: drops pass far more heat",
      ],
    },
  },
  scenes: [
    {
      id: "two",
      title: "Not every vapour is boiling",
      lines: [
        {
          say: "A glass of water gets empty in some days, although it never boils. Fast molecules leave from its surface. That is evaporation.",
          cue: "two:glass,leave",
        },
        {
          say: "Boiling is different. A wall is hotter than the boiling point, and bubbles form on this wall, inside the liquid.",
          cue: "two:pot,bubbles,fire",
        },
        {
          say: "What counts is the excess temperature: how much hotter the wall is than the boiling point.",
          cue: "two:pot,fire",
          formula: "q = h(T_s - T_{sat}) = h\\,\\Delta T_e",
        },
        {
          say: "Exams ask for four words. Pool or flow tells if the liquid is moved. Subcooled or saturated tells how warm its main part is.",
          cue: "kinds",
          formula: "",
        },
      ],
      stop: {
        question:
          "Water stands in a pot. Bubbles form at the bottom, but they vanish before they reach the top. What is this?",
        choices: [
          "Saturated flow boiling",
          "Saturated pool boiling",
          "Subcooled pool boiling",
          "Evaporation",
        ],
        answer: 2,
        because:
          "The water stands, so it is a pool. The bubbles vanish because the water above is still below its boiling point and turns them back to liquid.",
      },
    },
    {
      id: "curve",
      title: "The boiling curve",
      lines: [
        {
          say: "Now make the wall hotter, step by step, and measure the heat flux. Up to about five kelvin there are no bubbles, only natural convection.",
          cue: "curve:natural,a",
        },
        {
          say: "At A, bubbles begin. This is nucleate boiling. They stir the liquid and carry latent heat, so the curve climbs steeply.",
          cue: "curve:a,nucleate",
        },
        {
          say: "Then there are so many bubbles that liquid hardly reaches the wall. The heat flux has its highest value, about one megawatt for a square metre.",
          cue: "curve:peak,nucleate",
          formula: "q_{max} \\approx 10^6\\ \\text{W/m}^2",
        },
        {
          say: "Beyond the peak, patches of vapour cover the wall. Vapour conducts badly, so the heat flux falls, although the wall gets hotter. That is transition boiling.",
          cue: "curve:transition,peak,low",
          formula: "",
        },
        {
          say: "At the Leidenfrost point, a full film of vapour covers the wall. This is film boiling. A drop on a very hot pan dances on it.",
          cue: "curve:low,film",
        },
        {
          say: "When the wall gets even hotter, radiation through the film helps, and the curve rises again.",
          cue: "curve:film",
        },
      ],
    },
    {
      id: "plate",
      title: "Why the peak is dangerous",
      lines: [
        {
          say: "Compare the two. In nucleate boiling, liquid still touches the wall. In film boiling, vapour lies in between and keeps the heat in.",
          cue: "plate:nucleate,film",
        },
        {
          say: "An electric heater gives a fixed heat. Push it over the peak, and the heat can't leave any more. The wall jumps to about a thousand kelvin more, and it can melt.",
          cue: "curve:peak,film",
        },
        {
          say: "So boilers work in the nucleate part, below the peak. There a small excess temperature passes a lot of heat.",
          cue: "curve:nucleate",
        },
      ],
      stop: {
        question:
          "A wall is 40 K above the boiling point, and it gets 20 K hotter. What does the heat flux do?",
        say: "A wall is forty kelvin above the boiling point, and it gets twenty kelvin hotter. What does the heat flux do?",
        choices: [
          "It falls, because more vapour covers the wall",
          "It rises, because the wall is hotter",
          "It stays at the critical heat flux",
          "It rises, because more bubbles stir the liquid",
        ],
        answer: 0,
        because:
          "For water, 40 K and 60 K are in the transition part, between 30 K and 120 K. There the growing cover of vapour counts more than the hotter wall.",
      },
    },
    {
      id: "drops",
      title: "Condensation",
      lines: [
        {
          say: "Vapour that meets a wall below its boiling point becomes liquid. Mostly the liquid wets the wall and runs down as a film. It gets thicker, and the heat has to go through it.",
          cue: "drops:film",
        },
        {
          say: "On a smooth or oily wall, it stands in drops. They roll off and leave bare wall. This passes about ten times more heat, but it is hard to keep up.",
          cue: "drops:drops",
        },
      ],
    },
    {
      id: "pipe",
      title: "The heat pipe",
      lines: [
        {
          say: "A heat pipe uses both. At its hot end, a liquid boils and takes in latent heat. The vapour flows to the cold end and condenses there.",
          cue: "pipe:in,vapour,out",
        },
        {
          say: "The liquid goes back through a wick, as in a lamp. No pump is needed. It carries far more heat than a copper rod, and it cools laptops and satellites.",
          cue: "pipe:wick,liquid",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw the curve with its four parts. For each part, say what covers the wall and what the heat flux does.",
          cue: "write:4",
        },
        {
          say: "For condensation, draw a film and drops side by side.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const power = rand.of([1.5, 2, 2.5]);
    const minutes = rand.of([10, 15, 20]);
    const boiled = (power * 60 * minutes) / 2257;
    const flux = rand.of([200, 300, 450]);
    const area = rand.of([0.03, 0.05, 0.08]);
    const h = rand.of([20, 25, 30]);
    const mass = rand.of([0.5, 0.8, 1.2]);
    const heat = rand.of([40, 60, 90]);
    const [excess, region] = rand.of([
      [3, "Natural convection"],
      [15, "Nucleate boiling"],
      [70, "Transition boiling"],
      [300, "Film boiling"],
    ] as const);
    const all = [
      "Natural convection",
      "Nucleate boiling",
      "Transition boiling",
      "Film boiling",
    ];
    return [
      number(
        `A kettle of ${power} kW boils water at 1 atm for ${minutes} minutes, and all its heat goes into the water. How much water turns into steam, in kg? Take 2257 kJ/kg.`,
        boiled,
        "kg",
        `$${power} \\times ${minutes} \\times 60 = ${tidy(power * minutes * 60, 0)}$ kJ. Divided by 2257 kJ/kg: ${tidy(boiled, 2)} kg.`,
      ),
      number(
        `A heater boils water at 100 °C with a heat flux of ${flux} kW/m². The coefficient $h$ is ${h} kW/m² K. How hot is its surface, in °C?`,
        100 + flux / h,
        "°C",
        `$\\Delta T_e = q/h = ${flux}/${h} = ${tidy(flux / h, 1)}$ K, so the surface has ${tidy(100 + flux / h, 1)} °C. That is nucleate boiling.`,
        1,
      ),
      number(
        `The critical heat flux of a pot is 1000 kW/m², and its bottom has ${area} m². How much power can it take at most before film boiling begins, in kW?`,
        1000 * area,
        "kW",
        `$1000 \\times ${area} = ${tidy(1000 * area)}$ kW. In practice you stay well below it.`,
      ),
      number(
        `${mass} kg/s of steam condense at 60 °C, where the latent heat is 2358 kJ/kg. The liquid is not cooled further. How much heat do they give off, in MW?`,
        (mass * 2358) / 1000,
        "MW",
        `$${mass} \\times 2358 = ${tidy(mass * 2358, 0)}$ kW, or ${tidy((mass * 2358) / 1000, 2)} MW.`,
      ),
      number(
        `A heat pipe with water carries ${heat} W. The latent heat is 2350 kJ/kg. How much water goes around in it, in g per minute?`,
        (heat * 60) / 2350,
        "g/min",
        `$\\dfrac{${heat}}{2350 \\times 1000}$ kg/s $\\times$ 1000 $\\times$ 60 = ${tidy((heat * 60) / 2350, 2)} g/min. A few drops are enough, because the latent heat is so big.`,
      ),
      choice(
        rand,
        `A surface under water at 1 atm is ${excess} K hotter than the boiling point. Which part of the boiling curve is this?`,
        [region, ...all.filter((one) => one !== region)],
        "For water the borders lie near 5 K, 30 K and 120 K: natural convection, nucleate, transition, film.",
      ),
      order(
        rand,
        "The wall under a pool of water gets hotter and hotter. Put what you see in order.",
        [
          "Warm water rises, without any bubbles",
          "Single bubbles leave the wall",
          "The heat flux reaches its peak",
          "Patches of vapour cover the wall for a moment",
          "A full film of vapour covers the wall",
        ],
        "First natural convection, then nucleate boiling up to the critical heat flux, then transition, and from the Leidenfrost point on film boiling.",
      ),
      sort(
        rand,
        "Boiling or evaporation?",
        {
          Boiling: [
            "Bubbles form at a hot wall",
            "Happens at the boiling point for that pressure",
          ],
          Evaporation: [
            "Only at the open surface",
            "Works at every temperature of the liquid",
            "Wet clothes dry on a line",
          ],
        },
        "Both turn liquid into vapour and take in latent heat. The place and the temperature differ.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Draw the boiling curve of water at 1 atm. Name its regions and explain what happens in each of them. What is the critical heat flux, and why should a boiler stay below it?",
      guide: [
        [
          2,
          "Heat flux against excess temperature on log axes, with the peak near 30 K and the lowest point near 120 K",
        ],
        [
          1,
          "Natural convection, up to about 5 K: no bubbles. Nucleate, 5 to 30 K: bubbles stir the liquid, and $q$ rises steeply",
        ],
        [
          1,
          "Transition, 30 to 120 K: vapour covers a part of the wall, and $q$ falls",
        ],
        [
          1,
          "Film, beyond the Leidenfrost point: a full film of vapour, and later $q$ rises again by radiation",
        ],
        [
          1,
          "Critical heat flux: the peak. Beyond it the wall jumps to a very high temperature and can melt",
        ],
      ],
      figure: {
        label:
          "The boiling curve with its four regions, the critical heat flux and the Leidenfrost point.",
        draw: curve,
      },
    }),
    () => ({
      ask: "What is a heat pipe? Explain how it works with a sketch, and give three places where it is used.",
      guide: [
        [
          1,
          "A closed tube with a wick and a little liquid, that carries heat by boiling and condensing, without a pump",
        ],
        [
          1,
          "The sketch: evaporator, vapour in the middle, condenser, and liquid that returns in the wick",
        ],
        [
          1,
          "At the hot end liquid boils, vapour flows to the cold end, condenses and gives off its latent heat. The wick draws the liquid back",
        ],
        [1, "Laptops and phones, satellites, solar water heaters, LED lamps"],
      ],
      figure: { label: "A heat pipe with its wick.", draw: heatPipe },
    }),
  ],
  past: {
    test: [],
    final: [
      "9caecda4-d6bf-4c98-9f01-13c47f38825f",
      "08f0de4c-c388-44f9-90b8-4fc13ae25d69",
      "14f7e6a1-b7ff-4611-a7f4-f6c8909bd828",
      "874657e7-5f27-4093-a10f-559dbeb09ebd",
      "d1b50006-2ac4-420e-b137-6db227852e28",
      "838b5512-dc89-451e-b379-f24decb6257d",
    ],
  },
};
export default lesson;
