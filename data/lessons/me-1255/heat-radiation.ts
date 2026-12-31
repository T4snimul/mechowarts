import {
  graph,
  line,
  path,
  resistor,
  text,
  type Draw,
  type Graph,
} from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { tidy, wave } from "./parts-me1255-c";

/** Radiation that falls on a plate, and the three things it can do. */
const falls: Draw = [
  path("M60 200H620V270H60z", { part: "plate" }),
  wave(130, 30, 330, 192, { part: "in", tone: "action" }),
  text(150, 116, "G", { part: "in", tone: "action" }),
  wave(350, 192, 540, 40, { part: "back", tone: "action" }),
  text(500, 130, "ρG", { part: "back", tone: "action", at: "start" }),
  text(200, 236, "αG stays", { part: "stays", tone: "action" }),
  wave(346, 278, 440, 392, { part: "through", tone: "action" }),
  text(466, 340, "τG", { part: "through", tone: "action", at: "start" }),
];

/** Planck's law, in kW for a square metre and a micrometre. */
const planck = (micro: number, t: number) =>
  3.742e5 / micro ** 5 / (Math.exp(14388 / (micro * t)) - 1);
const spectrum: Graph = {
  at: [80, 50, 540, 280],
  x: [0, 10],
  y: [0, 14],
};
const colors: Draw = graph({
  ...spectrum,
  xName: "λ in μm",
  yName: "E_λ",
  xMarks: [2, 4, 6],
  curves: [
    { f: (x) => planck(x, 1000), from: 0.4, part: "black" },
    {
      f: (x) => 0.5 * planck(x, 1000),
      from: 0.4,
      part: "gray",
      tone: "action",
    },
    { f: (x) => planck(x, 800), from: 0.4, part: "cooler", dashed: true },
  ],
});

const plates: Draw = [
  path("M170 40V330M150 40V330", { part: "one" }),
  path("M510 40V330M530 40V330", { part: "two" }),
  text(160, 368, "T_1, ε_1", { part: "one" }),
  text(520, 368, "T_2, ε_2", { part: "two" }),
];
const open: Draw = [
  plates,
  [90, 180, 270].map((y) =>
    wave(184, y, 498, y, { part: "heat", tone: "action" }),
  ),
];
const shield: Draw = [
  plates,
  line(340, 40, 340, 330, { part: "shield", tone: "action" }),
  text(340, 368, "shield ε_3", { part: "shield", tone: "action" }),
  wave(184, 185, 328, 185, { part: "heat" }),
  wave(352, 185, 498, 185, { part: "heat" }),
];

const chain: Draw = [
  resistor(20, 200, 320, "", { part: "first" }),
  resistor(340, 200, 320, "", { part: "second", tone: "action" }),
  text(180, 140, "1/ε_1 + 1/ε_2 − 1", { part: "first" }),
  text(500, 140, "2/ε_3 − 1", { part: "second", tone: "action" }),
  text(180, 250, "1.5", { part: "first" }),
  text(500, 250, "39", { part: "second", tone: "action" }),
  text(180, 300, "without shield", { part: "first" }),
  text(500, 300, "shield adds", { part: "second", tone: "action" }),
];

const lesson: Lesson = {
  id: "heat-radiation",
  course: "ME 1255",
  title: "Heat radiation, black bodies and shields",
  topics: ["Radiation Heat Transfer"],
  asked:
    "In three finals, for 2 to 5 marks: the mechanism, a black body against a gray one, short definitions such as emissivity, or a radiation shield.",
  recap: "write",
  stages: {
    falls: {
      label:
        "Radiation G falls on a plate. A part of it, rho G, is reflected. A part, alpha G, stays in the plate. The rest, tau G, goes through.",
      draw: falls,
    },
    colors: {
      label:
        "Emissive power against wavelength. The curve of a black body at 1000 kelvin is highest, with its peak at 2.9 micrometres. A gray body at 1000 kelvin has the same shape at half the height. A black body at 800 kelvin lies lower, and its peak is further to the right.",
      draw: [
        colors,
        text(296, 86, "black, 1000 K", { part: "black", at: "start" }),
        text(430, 146, "gray, 1000 K", {
          part: "gray",
          tone: "action",
          at: "start",
        }),
        line(420, 152, 262, 210, { part: "gray", tone: "action" }),
        text(470, 202, "black, 800 K", { part: "cooler", at: "start" }),
        line(460, 208, 304, 249, { part: "cooler" }),
      ],
    },
    words: {
      head: ["Word", "Meaning"],
      rows: [
        ["Emissivity $\\varepsilon$", "Compared with a black body"],
        ["Emissive power $E$", "W/m² that it sends out"],
        ["Absorptivity $\\alpha$", "Share that it takes in"],
        ["Reflectivity $\\rho$", "Share that bounces"],
        ["Radiosity $J$", "All that leaves it"],
      ],
    },
    open: {
      label:
        "Two big parallel plates. Radiation goes from the hot plate 1 to the cooler plate 2.",
      draw: open,
    },
    shield: {
      label:
        "The same plates with a thin shiny sheet between them, the shield. Radiation goes from plate 1 to the shield, and from the shield to plate 2.",
      draw: shield,
    },
    chain: {
      label:
        "Two resistances in a row. The plates alone have 1.5. The shield adds 39.",
      draw: chain,
    },
    write: {
      steps: [
        "Waves from charges that move with heat: they need no matter",
        "$\\alpha + \\rho + \\tau = 1$. Black body: $\\alpha = \\varepsilon = 1$",
        "$E = \\varepsilon\\sigma T^4$, and Kirchhoff: $\\varepsilon = \\alpha$",
        "Plates: $q = \\dfrac{\\sigma(T_1^4 - T_2^4)}{1/\\varepsilon_1 + 1/\\varepsilon_2 - 1}$",
        "Each shield adds $\\dfrac{2}{\\varepsilon_3} - 1$ below the line",
      ],
    },
  },
  scenes: [
    {
      id: "falls",
      title: "What a surface does",
      lines: [
        {
          say: "Warmth makes the charges in matter shake, and shaking charges send out electromagnetic waves. So every body above zero kelvin radiates.",
          cue: "falls:plate",
        },
        {
          say: "These waves need no air. In a vacuum, radiation is the only way for heat to cross. Most of it is infrared, so we can't see it.",
          cue: "falls:in",
        },
        {
          say: "When radiation falls on a surface, a part is reflected, a part is absorbed, and sometimes a part goes through.",
          cue: "falls:in,back,stays,through",
          formula: "\\alpha + \\rho + \\tau = 1",
        },
        {
          say: "Most solids let nothing through. So what they don't reflect, they absorb.",
          cue: "falls:back,stays",
          formula: "\\tau = 0 \\;\\Rightarrow\\; \\alpha = 1 - \\rho",
        },
      ],
    },
    {
      id: "black",
      title: "Black and gray",
      lines: [
        {
          say: "A black body is an ideal one. It absorbs everything that falls on it, and at its temperature nothing can send out more.",
          cue: "colors:black",
          formula: "E_b = \\sigma T^4",
        },
        {
          say: "At a thousand kelvin, one square metre sends out fifty seven kilowatts. That is the area under the curve.",
          cue: "colors:black",
          formula: "5.67 \\times 10^{-8} \\times 1000^4 = 56\\,700",
        },
        {
          say: "The hotter it is, the higher the curve, and the shorter the waves at its peak. This is why hot iron begins to glow red.",
          cue: "colors:black,cooler",
        },
        {
          say: "A gray body sends out the same share at every wavelength. Here it is a half, so its emissivity is zero point five.",
          cue: "colors:gray,black",
          formula:
            "\\varepsilon = \\dfrac{E}{E_b} \\;\\Rightarrow\\; E = \\varepsilon\\sigma T^4",
        },
        {
          say: "Kirchhoff found: at the same temperature, a body absorbs as well as it emits. Good absorbers are good emitters, and shiny metal is bad at both.",
          cue: "words:3",
          formula: "\\alpha = \\varepsilon",
        },
        {
          say: "One more word: radiosity is all that leaves a surface, its own radiation and what it reflects.",
          cue: "words:5",
          formula: "J = \\varepsilon E_b + \\rho G",
        },
      ],
      stop: {
        question:
          "A plate lets nothing through and reflects 30 percent. It is as warm as what is around it. How big is its emissivity?",
        say: "A plate lets nothing through and reflects thirty percent. It is as warm as what is around it. How big is its emissivity?",
        choices: ["0.3", "0.7", "1", "1.3"],
        answer: 1,
        because:
          "What is not reflected is absorbed: $\\alpha = 1 - 0.3 = 0.7$. By Kirchhoff, $\\varepsilon = \\alpha = 0.7$.",
      },
    },
    {
      id: "plates",
      title: "Keep the radiation out",
      lines: [
        {
          say: "Two big plates face each other. For the net heat, both emissivities count, because each plate also reflects.",
          cue: "open:one,two,heat",
          formula:
            "q = \\dfrac{\\sigma(T_1^4 - T_2^4)}{\\frac{1}{\\varepsilon_1} + \\frac{1}{\\varepsilon_2} - 1}",
        },
        {
          say: "Now hang a thin shiny sheet between them. This is a radiation shield. The heat has to leave one plate, reach the sheet, and start again.",
          cue: "shield:shield,heat",
        },
        {
          say: "So the part below the line grows, as with resistances in a row. A shiny sheet has a small emissivity, and adds a lot.",
          cue: "chain:second",
          formula:
            "\\dfrac{1}{\\varepsilon_1} + \\dfrac{1}{\\varepsilon_2} - 1 + \\left(\\dfrac{2}{\\varepsilon_3} - 1\\right)",
        },
        {
          say: "Take plates with zero point eight, and a sheet with zero point zero five. The sum goes from one and a half to forty and a half.",
          cue: "chain",
          formula: "\\dfrac{1.5}{40.5} = 0.037",
        },
        {
          say: "Less than four percent of the heat is left. This is how spacecraft and flasks for hot tea keep their temperature.",
          cue: "shield:shield,one,two",
          formula: "1 - 0.037 = 96.3\\%\\text{ less}",
        },
      ],
      stop: {
        question:
          "Plates and shields all have the same emissivity. How much heat passes with three shields, compared with none?",
        choices: ["A third", "A half", "A quarter", "An eighth"],
        answer: 2,
        because:
          "Three shields make four equal gaps in a row instead of one. So a quarter is left. With $N$ shields it is $1/(N + 1)$.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Say where radiation comes from, and that it needs no matter. Then the three shares of what falls on a surface.",
          cue: "write:2",
        },
        {
          say: "Compare black and gray with a sketch of both curves, and give the law with its emissivity.",
          cue: "write:3",
        },
        {
          say: "For plates, always use kelvin. If they ask only how much a shield saves, the temperatures cancel.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const e1 = rand.of([0.5, 0.8]);
    const e2 = rand.of([0.4, 0.5, 0.8]);
    const e3 = rand.of([0.05, 0.1]);
    const base = 1 / e1 + 1 / e2 - 1;
    const more = 2 / e3 - 1;
    const t1 = rand.of([500, 600, 700]);
    const between = (5.67e-8 * (t1 ** 4 - 300 ** 4)) / base;
    const back = rand.of([0.2, 0.35, 0.45]);
    const through = rand.of([0.1, 0.25]);
    const sun = rand.of([600, 800, 1000]);
    const eps = rand.of([0.2, 0.6, 0.9]);
    const hot = rand.of([400, 500, 800]);
    const shields = rand.of([1, 4, 9]);
    return [
      number(
        `A surface has an emissivity of ${eps} and a temperature of ${hot - 273} °C. How much does it send out, in W for each m²? Take $\\sigma = 5.67 \\times 10^{-8}$ W/m² K⁴.`,
        eps * 5.67e-8 * hot ** 4,
        "W/m²",
        `$E = \\varepsilon\\sigma T^4 = ${eps} \\times 5.67 \\times 10^{-8} \\times ${hot}^4 = ${tidy(eps * 5.67e-8 * hot ** 4, 0)}$ W/m². The temperature is ${hot} K.`,
      ),
      number(
        `Sunlight of ${sun} W/m² falls on a window. It reflects ${tidy(back * 100, 0)}% and lets ${tidy(through * 100, 0)}% through. How much does it absorb, in W/m²?`,
        sun * (1 - back - through),
        "W/m²",
        `$\\alpha = 1 - ${back} - ${through} = ${tidy(1 - back - through, 2)}$, so it takes in $${tidy(1 - back - through, 2)} \\times ${sun} = ${tidy(sun * (1 - back - through), 0)}$ W/m².`,
      ),
      number(
        `Two big parallel plates have ${t1} K and 300 K, and emissivities of ${e1} and ${e2}. How much heat do they exchange, in kW/m²? Take $\\sigma = 5.67 \\times 10^{-8}$.`,
        between / 1000,
        "kW/m²",
        `$\\dfrac{5.67 \\times 10^{-8}(${t1}^4 - 300^4)}{1/${e1} + 1/${e2} - 1} = \\dfrac{${tidy(5.67e-8 * (t1 ** 4 - 300 ** 4), 0)}}{${tidy(base, 2)}} = ${tidy(between, 0)}$ W/m², or ${tidy(between / 1000, 2)} kW/m².`,
      ),
      number(
        `Two big plates have emissivities of ${e1} and ${e2}. You put one shield between them, with ${e3} on both sides. By how many percent does the heat fall?`,
        (100 * more) / (base + more),
        "%",
        `Below the line stood ${tidy(base, 2)}, and the shield adds $2/${e3} - 1 = ${tidy(more, 0)}$. What is left is $${tidy(base, 2)}/${tidy(base + more, 2)} = ${tidy((100 * base) / (base + more), 1)}$%, so ${tidy((100 * more) / (base + more), 1)}% are saved.`,
        1,
      ),
      number(
        `Two plates and ${shields} ${shields === 1 ? "shield" : "shields"} between them all have the same emissivity. Without a shield 500 W/m² would pass. How much passes now, in W/m²?`,
        500 / (shields + 1),
        "W/m²",
        `Instead of one gap there are now ${shields + 1} equal ones in a row: $500/${shields + 1} = ${tidy(500 / (shields + 1), 1)}$ W/m².`,
      ),
      sort(
        rand,
        "Black body or gray body?",
        {
          "Black body": [
            "Absorbs all that falls on it",
            "Has an emissivity of exactly 1",
          ],
          "Gray body": [
            "Reflects a part of the radiation",
            "Sends out the same share at each wavelength, below 1",
          ],
        },
        "The gray body is the simple model of a real surface: the curve of the black body, only lower everywhere.",
      ),
      choice(
        rand,
        "What is the difference between emissive power and radiosity?",
        [
          "Radiosity also counts the radiation that is reflected",
          "Emissive power also counts the radiation that is reflected",
          "Radiosity is only for black bodies",
          "Emissive power has no unit, and radiosity has W/m²",
        ],
        "$J = \\varepsilon E_b + \\rho G$. A camera for heat sees the radiosity, so a shiny pot can fool it. For a black body both are the same, because $\\rho = 0$.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [a, b] = rand.of([
        [0.4, 0.8],
        [0.5, 0.8],
        [0.4, 0.5],
      ]);
      const base = tidy(1 / a + 1 / b - 1, 2);
      const sum = tidy(base + 39, 2);
      const left = tidy((100 * base) / sum, 1);
      return {
        ask: `Two very large parallel plates have emissivities of ${a} and ${b}. A shield with an emissivity of 0.05 on both sides is put between them. By how many percent does the heat transfer fall? Show the formula with and without the shield.`,
        guide: [
          [
            1,
            "Without: $q_0 = \\dfrac{\\sigma(T_1^4 - T_2^4)}{1/\\varepsilon_1 + 1/\\varepsilon_2 - 1}$",
          ],
          [1, `$1/${a} + 1/${b} - 1 = ${base}$`],
          [
            1,
            "With the shield: below the line comes $1/\\varepsilon_3 + 1/\\varepsilon_3 - 1$ in addition",
          ],
          [1, `$${base} + 39 = ${sum}$`],
          [
            1,
            `$q/q_0 = ${base}/${sum} = ${left}$%, so it falls by ${tidy(100 - left, 1)}%`,
          ],
        ],
        figure: {
          label: "Two plates with a shield between them.",
          draw: shield,
        },
      };
    },
    () => ({
      ask: "What is a black body? How is a gray body different? Explain emissivity and Kirchhoff's law, and sketch the emissive power of both against the wavelength.",
      guide: [
        [
          1,
          "Black body: absorbs all radiation that falls on it, and sends out the most that is possible at its temperature, $E_b = \\sigma T^4$",
        ],
        [
          1,
          "Gray body: its emissivity is below 1 and the same at all wavelengths, $E = \\varepsilon\\sigma T^4$",
        ],
        [
          1,
          "$\\varepsilon = E/E_b$. Kirchhoff: at equal temperature $\\varepsilon = \\alpha$",
        ],
        [
          1,
          "The sketch: the same shape with the peak at the same wavelength, and the gray curve lower",
        ],
      ],
      figure: {
        label:
          "Emissive power against wavelength for a black and a gray body of 1000 kelvin, and a black body of 800 kelvin.",
        draw: colors,
      },
    }),
  ],
  past: {
    test: [],
    final: [
      "33e10517-d8db-4de1-9dd1-0fccbb6b3301",
      "6ac8f590-a1d1-4370-bbd7-f2029126a76a",
      "94c79cbc-901c-432b-85d2-4dbb41e250fd",
      "ce2c6ffa-fd63-472d-8b12-eea6f1b1dd6d",
      "e44da337-3610-484a-b5b5-7d99f3158a09",
    ],
  },
};
export default lesson;
