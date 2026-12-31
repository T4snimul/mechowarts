import { arrow, circle, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { rx, tidy } from "../chem-1127/parts-chem1127-c";

const grain = (x: number, y: number, r: number, part: string) =>
  circle(x, y, r, [], { part });

const lesson: Lesson = {
  id: "lab-chloride",
  course: "Chem 1128",
  title: "Chloride by weighing silver chloride",
  topics: ["Gravimetric determination of chloride in a soluble chloride"],
  asked:
    "In the long lab manual of 2017, but not in the short one. So ask whether your group does it. It is the only one of these experiments that needs no burette: here the balance measures.",
  recap: "board",
  stages: {
    way: {
      label:
        "Three boxes. The sample is dissolved, silver nitrate turns its chloride into solid silver chloride, and that solid is weighed.",
      draw: [
        path(
          "M10 160h180v100h-180zM250 160h180v100h-180zM490 160h180v100h-180z",
          {
            part: "box",
          },
        ),
        text(100, 194, "Cl^−", { part: "sample" }),
        text(100, 232, "in water", { part: "sample" }),
        path("M196 210H242M229 203L242 210L229 217", {
          part: "solid",
          tone: "action",
        }),
        text(220, 130, "+ Ag^+", { part: "solid", tone: "action" }),
        text(340, 194, "AgCl", { part: "solid", tone: "action" }),
        text(340, 232, "solid", { part: "solid", tone: "action" }),
        path("M436 210H482M469 203L482 210L469 217", { part: "mass" }),
        text(580, 194, "0.5280 g", { part: "mass" }),
        text(580, 232, "dry", { part: "mass" }),
      ],
    },
    grains: {
      label:
        "On the left, a milky liquid with many tiny grains that repel each other, since silver ions sit on them. On the right, after heating, the grains have joined to lumps that sink.",
      draw: [
        path("M50 60V350H290V60M390 60V350H630V60"),
        [
          [100, 120],
          [170, 100],
          [240, 130],
          [120, 190],
          [200, 180],
          [90, 260],
          [165, 260],
          [245, 220],
          [240, 300],
          [130, 316],
        ].map(([x, y]) => [
          grain(x, y, 9, "fine"),
          text(x + 20, y - 14, "+", { part: "fine", tone: "action" }),
        ]),
        [
          [440, 330],
          [460, 316],
          [478, 332],
          [462, 340],
          [540, 330],
          [556, 312],
          [574, 330],
          [592, 338],
          [520, 338],
          [500, 340],
        ].map(([x, y]) => grain(x, y, 9, "lumps")),
        arrow(305, 200, 375, 200, { part: "lumps", tone: "action" }),
        text(340, 166, "heat", { part: "lumps", tone: "action" }),
        text(170, 388, "milky", { part: "fine" }),
        text(510, 388, "clear, with lumps", { part: "lumps" }),
      ],
    },
    crucible: {
      label:
        "A glass crucible with a porous bottom sits on a suction flask. A pump pulls the liquid through, and the white silver chloride stays in the crucible.",
      draw: [
        path("M288 40L304 150H376L392 40", { part: "crucible" }),
        path("M303 136H377L375 150H305z", {
          part: "crucible",
          fill: true,
          tone: "ink",
        }),
        path("M300 116q16 -18 36 -8q20 -10 44 8l-3 18H303z", {
          part: "solid",
          tone: "action",
          fill: true,
        }),
        path("M296 160H384L372 186H308zM330 150V216M350 150V216", {
          part: "flask",
        }),
        path(
          "M312 172V226L236 372Q230 392 250 392H430Q450 392 444 372L368 226V172M370 214H456M376 232H456",
          { part: "flask" },
        ),
        path("M262 340H418", { part: "flask" }),
        arrow(466, 223, 540, 223, { part: "pump", tone: "action" }),
        text(552, 223, "pump", { part: "pump", tone: "action", at: "start" }),
        text(268, 100, "AgCl", { part: "solid", tone: "action", at: "end" }),
        text(410, 144, "porous glass", { part: "crucible", at: "start" }),
        text(220, 340, "Ag^+, HNO_3", { part: "flask", at: "end" }),
      ],
    },
    weigh: {
      head: ["", "Mass"],
      rows: [
        ["Crucible with solid", "24.7140 g"],
        ["Empty crucible", "24.1860 g"],
        ["AgCl", "0.5280 g"],
        ["Sample", "0.2400 g"],
      ],
    },
    board: {
      points: [
        "A little too much $\\mathrm{Ag^+}$: all chloride settles",
        "Heat, stir and wait: lumps that filter well",
        "Wash with dilute $\\mathrm{HNO_3}$, never with pure water",
        "Dry at 110 °C to constant mass. Factor 0.2474",
        "Keep it dark. Silver stains, and has its own waste",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "What we do and why",
      lines: [
        {
          say: "How much chloride is in this salt? Today no burette measures it, but the balance. That's gravimetry.",
          cue: "way:sample,box",
        },
        {
          say: "Silver ions bind chloride as a white solid that hardly dissolves at all. We collect it, dry it and weigh it.",
          cue: "way:solid,mass",
          formula: rx("Ag^+ + Cl^- -> AgCl"),
        },
        {
          say: "About a quarter of its mass is chlorine. This share is called the gravimetric factor.",
          cue: "way:mass,solid",
          formula: "\\dfrac{35.45}{143.32} = 0.2474",
        },
      ],
    },
    {
      id: "settle",
      title: "Let it settle",
      lines: [
        {
          say: "Dissolve about a quarter gram of dry sample in water with some nitric acid. The acid keeps carbonate and other silver salts from settling too.",
          cue: "way:sample",
        },
        {
          say: "Add silver nitrate slowly, and a few millilitres more than you need. It stains skin black and hurts the eyes, so wear gloves and glasses.",
          cue: "way:solid",
        },
        {
          say: "Now it looks like milk. The grains are tiny, and extra silver ions on them make them push each other away.",
          cue: "grains:fine",
        },
        {
          say: "Heat it almost to boiling, and stir. The grains join to lumps, and the liquid gets clear. Then give it ten minutes, away from light.",
          cue: "grains:lumps",
        },
        {
          say: "Light breaks silver chloride up, and it turns violet. Then the mass you weigh is wrong.",
          cue: "grains:lumps",
          formula: rx("2AgCl -> 2Ag + Cl2"),
        },
      ],
      stop: {
        question: "How do you test that enough silver nitrate is in?",
        choices: [
          "Look whether the liquid is milky",
          "Weigh the beaker",
          "Let the lumps sink, and add one more drop: no new cloud",
          "Wait until the solid turns violet",
        ],
        answer: 2,
        because:
          "If the clear liquid above stays clear, no chloride is left in it.",
      },
    },
    {
      id: "filter",
      title: "Filter, wash and dry",
      lines: [
        {
          say: "First dry and weigh the empty crucible. Its bottom is porous glass. Then filter with a pump.",
          cue: "crucible:crucible,pump",
        },
        {
          say: "Wash with water that holds a little nitric acid. Pure water would take the ions off, and the lumps would break up and run through.",
          cue: "crucible:solid,flask",
        },
        {
          say: "Test the last wash water with a drop of hydrochloric acid. If it stays clear, the extra silver is gone.",
          cue: "crucible:flask",
        },
        {
          say: "Dry it at a hundred ten degrees, let it cool in a desiccator, and weigh. Repeat until the mass stays the same.",
          cue: "crucible:crucible,solid",
        },
      ],
    },
    {
      id: "values",
      title: "Calculate",
      lines: [
        {
          say: "Take the empty crucible away from the full one. That leaves zero point five two eight grams.",
          cue: "weigh:3",
          formula: "24.7140 - 24.1860 = 0.5280\\text{ g}",
        },
        {
          say: "Times the factor, that's the chloride. Divide by the sample: about fifty four percent.",
          cue: "weigh:4",
          formula:
            "\\dfrac{0.5280 \\times 0.2474}{0.2400} \\times 100 = 54.4\\%",
        },
        {
          say: "Pure table salt would give sixty point seven. So this sample is something else, or it isn't pure.",
          cue: "weigh:4",
        },
      ],
      stop: {
        question:
          "You weigh the crucible before it is fully dry. The chloride comes out",
        say: "You weigh the crucible before it is fully dry. How does the chloride come out?",
        choices: ["too high", "too low", "right, water does not count", "zero"],
        answer: 0,
        because:
          "The water is weighed as silver chloride. That is why you dry again until two weighings agree.",
      },
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Explain the small excess of silver, and the heating.",
          cue: "board:2",
        },
        {
          say: "Say why you wash with dilute acid, and what constant mass means.",
          cue: "board:4",
        },
        {
          say: "And safety: silver goes into its own bottle. Never store it with ammonia, since that can explode.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const solid = rand.of([0.482, 0.496, 0.514, 0.542]);
    const sample = rand.of([0.21, 0.22, 0.23, 0.25]);
    const share = rand.of([48, 52, 56, 58]);
    const chlorine = tidy((sample * share) / 100, 4);
    const salt = rand.of([0.2, 0.25, 0.3]);
    const more = rand.of([3, 4, 5]);
    const need = ((salt / 58.44) * 1000) / 0.2;
    const wet = rand.of([4, 6, 8]);
    return [
      number(
        `You find ${solid.toFixed(4)} g of dry AgCl. How many g of chloride are in it? (Factor 0.2474)`,
        solid * 0.2474,
        "g",
        `$${solid.toFixed(4)} \\times 0.2474 = ${tidy(solid * 0.2474, 4)}$ g.`,
      ),
      number(
        `A sample of ${sample.toFixed(4)} g holds ${chlorine} g of chloride. How many percent is that?`,
        (100 * chlorine) / sample,
        "%",
        `$\\dfrac{${chlorine}}{${sample.toFixed(4)}} \\times 100 = ${tidy((100 * chlorine) / sample)}\\%$.`,
      ),
      number(
        `How many mL of 0.2 M $\\mathrm{AgNO_3}$ do you add to ${salt} g of NaCl (58.44 g/mol), with ${more} mL more than needed?`,
        need + more,
        "mL",
        `$\\dfrac{${salt}}{58.44} = ${tidy((salt / 58.44) * 1000, 2)}$ mmol need ${tidy(need)} mL. With ${more} mL more: ${tidy(need + more)} mL.`,
        3,
      ),
      number(
        `Pure NaCl is ${tidy(100 * (35.45 / 58.44), 2)}% chloride. How many g of AgCl (143.32 g/mol) come from ${salt} g of it?`,
        (salt * 143.32) / 58.44,
        "g",
        `One AgCl for each NaCl: $${salt} \\times \\dfrac{143.32}{58.44} = ${tidy((salt * 143.32) / 58.44, 4)}$ g.`,
      ),
      number(
        `${wet} mg of water are still in the solid. By how many mg is the chloride too high? (Factor 0.2474)`,
        wet * 0.2474,
        "mg",
        `The water is counted as AgCl: $${wet} \\times 0.2474 = ${tidy(wet * 0.2474, 2)}$ mg.`,
      ),
      order(
        rand,
        "The sample is dissolved. What comes next?",
        [
          "Add silver nitrate, a little too much",
          "Heat and stir until the liquid is clear",
          "Let it stand in the dark",
          "Filter through the weighed crucible",
          "Wash with very dilute nitric acid",
          "Dry at 110 °C, cool and weigh",
        ],
        "Only lumps can be filtered. And the mass counts only when the solid is clean and dry.",
      ),
      sort(
        rand,
        "Does this make the chloride too high or too low?",
        {
          "Too high": [
            "The solid is still damp",
            "Silver nitrate is not washed out",
          ],
          "Too low": [
            "The dry solid stood in bright light",
            "It was washed with pure water, and got milky below",
          ],
        },
        "Everything that is weighed with the solid counts as AgCl. Chlorine that left, or grains that ran through, are missing.",
      ),
      choice(
        rand,
        "Why does the wash water hold a little nitric acid?",
        [
          "Its ions keep the lumps together, and it leaves when dried",
          "It dissolves the extra silver chloride",
          "It turns silver back into silver chloride",
          "It cleans the glass of the crucible",
        ],
        "In pure water the grains would lose the ions around them and get milky again. That is called peptization. Nitric acid evaporates at 110 °C.",
      ),
    ];
  },
  viva: [
    {
      ask: "What is gravimetric analysis?",
      say: "The substance is turned into a pure solid of known formula, and that solid is weighed. From its mass and formula we calculate the amount.",
    },
    {
      ask: "What is the gravimetric factor here?",
      say: "The atomic mass of chlorine over the formula mass of silver chloride: 35.45 over 143.32, so 0.2474.",
    },
    {
      ask: "Why do you add nitric acid before the silver nitrate?",
      say: "Without acid, silver carbonate, phosphate or oxide could settle too. The acid also helps the grains to join.",
    },
    {
      ask: "Why a small excess of silver nitrate, and not a large one?",
      say: "A small excess makes silver chloride even less soluble. A large excess sticks to the solid and has to be washed out, and it is expensive.",
    },
    {
      ask: "What is coagulation?",
      say: "Tiny grains of a colloid join to larger lumps, because heat, stirring and ions weaken the layer of charge around them.",
    },
    {
      ask: "And peptization?",
      say: "The reverse. When you wash out the ions with pure water, the lumps break up into a colloid again and run through the filter.",
    },
    {
      ask: "Why must the solid be kept out of the light?",
      say: "Light breaks silver chloride up into silver and chlorine. The solid turns violet. When it is dry, the lost chlorine makes the mass too small. While silver ions are still around it, that chlorine forms new silver chloride, and the mass gets too big.",
    },
    {
      ask: "Why don't you use filter paper and burn it?",
      say: "The carbon of the paper would reduce some silver chloride to silver. In a glass crucible we only have to dry it at 110 degrees.",
    },
    {
      ask: "What does constant mass mean?",
      say: "I heat, cool in the desiccator and weigh again, until two weighings differ by no more than about 0.2 milligrams.",
    },
    {
      ask: "Would bromide or iodide disturb this?",
      say: "Yes. They settle with silver too, and would be counted as chloride.",
    },
    {
      ask: "What do you do for safety?",
      say: "Gloves and glasses, because silver nitrate stains and hurts the eyes. All silver goes into its own waste bottle, and never together with ammonia, because an explosive solid can form.",
    },
  ],
};
export default lesson;
