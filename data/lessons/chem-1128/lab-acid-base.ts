import {
  arrow,
  dot,
  graph,
  path,
  placeIn,
  text,
  type Draw,
  type Graph,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { rx, rxTwo, tidy } from "../chem-1127/parts-chem1127-c";
import {
  carbonate,
  flask,
  meniscus,
  pipette,
  titration,
  volumetric,
} from "./parts-chem1127-c";

const curve: Graph = {
  at: [90, 40, 520, 310],
  x: [0, 14],
  y: [0, 13],
  xName: "mL of HCl",
  yName: "pH",
  xMarks: [5, 10],
  yMarks: [7],
};
const at = placeIn(curve);
const range = (
  from: number,
  to: number,
  x: number,
  name: string,
  part: string,
): Draw => [
  path(`M${at(0, to).join(" ")}H610M${at(0, from).join(" ")}H610`, {
    part,
    dashed: true,
  }),
  // The narrow one has its name below, where no line crosses it.
  text(
    x,
    to - from > 1.5 ? (at(0, to)[1] + at(0, from)[1]) / 2 : at(0, from)[1] + 24,
    name,
    { part, at: "start" },
  ),
];

const lesson: Lesson = {
  id: "lab-acid-base",
  course: "Chem 1128",
  title: "Titration of hydrochloric acid and sodium hydroxide",
  topics: [
    "Strength of supplied HCl by standard sodium carbonate solution",
    "Strength of supplied NaOH by standardized HCl",
  ],
  asked:
    "The first experiment in both lab manuals, and in the notes for the quiz. Those notes ask for the reaction, the kind of standard, the indicator, and the colour at the start and the end.",
  recap: "board",
  stages: {
    setup: {
      label:
        "A burette with hydrochloric acid hangs in a stand, above a conical flask with sodium carbonate and methyl orange.",
      draw: titration({
        above: "HCl",
        below: ["Na_2CO_3 with", "methyl orange"],
        ml: 0,
      }),
    },
    base: {
      label:
        "The same acid in the burette, now of known strength, above a conical flask with sodium hydroxide and methyl orange.",
      draw: titration({
        above: "HCl, 0.105 N",
        below: ["NaOH with", "methyl orange"],
        ml: 0,
      }),
    },
    ways: {
      label:
        "From left to right: a volumetric flask of 100 millilitres with 0.53 grams of sodium carbonate, a pipette that takes 10 millilitres, and a conical flask with methyl orange.",
      draw: [
        volumetric(120, 120, "make"),
        text(120, 70, "0.53 g", { part: "make", tone: "action" }),
        text(120, 340, "to 100 mL", { part: "make" }),
        arrow(200, 210, 270, 210, { part: "take" }),
        pipette(330, 120, "take"),
        text(330, 340, "10 mL", { part: "take" }),
        arrow(390, 210, 460, 210, { part: "drop" }),
        flask(560, 194, "drop"),
        text(560, 340, "yellow", { part: "drop" }),
        text(560, 150, "2 drops", { part: "drop", tone: "action" }),
      ],
    },
    read: {
      label:
        "The surface of a clear liquid in the burette hangs down in the middle. The eye is at the same height as its lowest point, which stands at 9.50 millilitres.",
      draw: meniscus(false),
    },
    curve: {
      label:
        "pH against the acid added. It starts at 11.5, falls a little faster near 5 millilitres at pH 8.3, stays near 6, and falls steeply at 10 millilitres through pH 4. Phenolphthalein changes at the first step, methyl orange at the second.",
      draw: [
        graph({
          ...curve,
          curves: [{ f: carbonate, part: "curve", tone: "action" }],
        }),
        range(8.2, 10, 370, "phenolphthalein", "phenol"),
        range(3.1, 4.4, 110, "methyl orange", "orange"),
        dot(...at(5, carbonate(5)), { part: "half" }),
        dot(...at(10, carbonate(10)), { part: "full" }),
      ],
    },
    table: {
      head: ["No.", "Start", "End", "Used"],
      rows: [
        ["1", "0.0", "9.8", "9.8 mL"],
        ["2", "9.8", "19.3", "9.5 mL"],
        ["3", "19.3", "28.8", "9.5 mL"],
      ],
    },
    board: {
      points: [
        "$\\mathrm{Na_2CO_3}$: primary standard. HCl, NaOH: secondary",
        "Methyl orange: yellow to pink, range 3.1 to 4.4",
        "Two steps: pH 8.3 without gas, then near pH 4 with $\\mathrm{CO_2}$",
        "$S_1V_1 = S_2V_2$, equivalent mass $106/2 = 53$",
        "Acid into water. Goggles, and a bulb on the pipette",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "What we do and why",
      lines: [
        {
          say: "How strong is this hydrochloric acid? You can't weigh it: the acid is a gas in water, and some of it always escapes.",
          cue: "setup:burette",
        },
        {
          say: "So let it react with something you can weigh. Dry sodium carbonate is pure and stable: a primary standard.",
          cue: "setup:flask",
          formula: rxTwo("Na2CO3 + 2HCl -> 2NaCl + H2O + CO2"),
        },
        {
          say: "Then this acid is known, and can measure sodium hydroxide, which takes water and carbon dioxide from the air.",
          cue: "base:burette,flask",
          formula: rx("NaOH + HCl -> NaCl + H2O"),
        },
      ],
    },
    {
      id: "prepare",
      title: "Prepare",
      lines: [
        {
          say: "Weigh zero point five three grams of dry carbonate. Dissolve it, and fill up to the mark of the volumetric flask.",
          cue: "ways:make",
          formula: "0.1 \\times 53 \\times 0.1\\text{ L} = 0.53\\text{ g}",
        },
        {
          say: "Take ten millilitres with a pipette and a rubber bulb, never with your mouth. Two drops of methyl orange make it yellow.",
          cue: "ways:take,drop",
        },
        {
          say: "Rinse the burette with the acid, or the water in it makes the acid weaker. Fill it low, not over your head, and take the funnel off.",
          cue: "setup:burette,stand",
          formula: "",
        },
        {
          say: "Wear goggles. And when you dilute strong acid, pour the acid into water. The other way, it boils and jumps at you.",
          cue: "board:5",
        },
      ],
      stop: {
        question:
          "You rinse the conical flask with distilled water, and some stays in it. Is that a mistake?",
        choices: [
          "Yes, the carbonate gets weaker, so the result is wrong",
          "Yes, the flask must be rinsed with carbonate",
          "Yes, water uses up the acid",
          "No, the amount of carbonate in it is the same",
        ],
        answer: 3,
        because:
          "What counts is the 10 mL from the pipette. Water adds no carbonate. Only burette and pipette are rinsed with their own solution.",
      },
    },
    {
      id: "titrate",
      title: "Titrate",
      lines: [
        {
          say: "Let the acid run in, and swirl the flask. Near the end go drop by drop, until the yellow just turns pink and stays.",
          cue: "setup:burette,flask",
        },
        {
          say: "Read the lowest point of the surface, with your eye at the same height. Looking from above or below is the parallax error.",
          cue: "read:eye,liquid",
        },
        {
          say: "The reaction has two steps. In the first, carbonate only becomes bicarbonate, at pH eight point three. No gas comes yet.",
          cue: "curve:half,curve",
          formula: rxTwo("Na2CO3 + HCl -> NaHCO3 + NaCl"),
        },
        {
          say: "In the second, carbon dioxide comes off, and the pH falls through four. Methyl orange changes exactly there.",
          cue: "curve:full,orange",
          formula: rxTwo("NaHCO3 + HCl -> NaCl + H2O + CO2"),
        },
        {
          say: "Phenolphthalein would lose its colour at the first step already, at half the volume.",
          cue: "curve:half,phenol",
          formula: "",
        },
      ],
      stop: {
        question:
          "With methyl orange you need 9.6 mL. How much would you need with phenolphthalein?",
        say: "With methyl orange you need nine point six millilitres. How much would you need with phenolphthalein?",
        choices: ["9.6 mL", "4.8 mL", "19.2 mL", "3.2 mL"],
        answer: 1,
        because:
          "Phenolphthalein shows only the first step, $\\mathrm{CO_3^{2-}}$ to $\\mathrm{HCO_3^-}$. That takes half of the acid.",
      },
    },
    {
      id: "values",
      title: "Calculate",
      lines: [
        {
          say: "Do it three times. The first one here was too fast, and went too far. Use those that agree.",
          cue: "table:3",
        },
        {
          say: "Ten millilitres of the standard needed nine and a half of acid. So the acid is a little stronger than the standard.",
          cue: "table:3",
          formula: "S_2 = \\dfrac{10 \\times 0.1}{9.5} = 0.105\\text{ N}",
        },
        {
          say: "Now ten millilitres of sodium hydroxide need nine millilitres of this acid.",
          cue: "base:flask,burette",
          formula: "\\dfrac{9.0 \\times 0.105}{10} = 0.0945\\text{ N}",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Say which is the primary standard, and why the other two are not.",
          cue: "board:1",
        },
        {
          say: "Know the colours, and why methyl orange is right here.",
          cue: "board:2",
        },
        {
          say: "Draw the curve with its two steps.",
          cue: "board:3",
        },
        {
          say: "And know the equivalent mass, and the rules for acids.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const mass = rand.of([0.51, 0.54, 0.56]);
    const used = rand.of([9.2, 9.7, 10.4]);
    const known = rand.of([0.095, 0.102, 0.11]);
    const base = rand.of([10, 25]);
    const ran = rand.of([9.4, 10.6, 11.2]);
    const half = rand.of([4.4, 5.3, 6.1]);
    const more = rand.of([500, 250, 1000]);
    const n = (mass / 53) * 10;
    return [
      number(
        `You dissolve ${mass} g of dry $\\mathrm{Na_2CO_3}$ (106 g/mol) to 100 mL. What is its normality?`,
        n,
        "N",
        `The equivalent mass is 53 g: $\\dfrac{${mass}}{53 \\times 0.1} = ${tidy(n, 4)}$ N.`,
      ),
      number(
        `10 mL of 0.1 N sodium carbonate need ${used} mL of HCl with methyl orange. What is the normality of the acid?`,
        1 / used,
        "N",
        `$S_2 = \\dfrac{10 \\times 0.1}{${used}} = ${tidy(1 / used, 4)}$ N.`,
      ),
      number(
        `${base} mL of NaOH need ${ran} mL of ${known} N HCl. What is the normality of the NaOH?`,
        (ran * known) / base,
        "N",
        `$S = \\dfrac{${ran} \\times ${known}}{${base}} = ${tidy((ran * known) / base, 4)}$ N.`,
      ),
      number(
        `A sodium carbonate solution needs ${half} mL of acid with phenolphthalein. How much does the same amount need with methyl orange, in mL?`,
        2 * half,
        "mL",
        `Phenolphthalein changes after half of the acid, so $2 \\times ${half} = ${tidy(2 * half)}$ mL.`,
      ),
      number(
        `How much dry $\\mathrm{Na_2CO_3}$ (106 g/mol) do you weigh for ${more} mL of a 0.1 N solution, in g?`,
        (0.1 * 53 * more) / 1000,
        "g",
        `$0.1 \\times 53 \\times ${more / 1000} = ${tidy((5.3 * more) / 1000, 3)}$ g.`,
      ),
      order(
        rand,
        "Do the titration. In which order?",
        [
          "Rinse the burette with the acid and fill it",
          "Take the funnel off and read the start",
          "Let the acid run in, and swirl",
          "Add single drops when the colour lasts longer",
          "Stop at the first pink that stays, and read",
        ],
        "With the funnel on, a drop can still fall and change the reading. Near the end one drop decides.",
      ),
      sort(
        rand,
        "What does each mistake do to the strength that you find for the acid?",
        {
          "Too low": [
            "You run too far beyond the end point",
            "Water was left in the burette",
          ],
          "Too high": ["You stop before the colour changes"],
          "No change": ["Water was left in the conical flask"],
        },
        "$S_2 = S_1V_1/V_2$. More acid used gives a smaller strength, less acid a greater one.",
      ),
      choice(
        rand,
        "Why is HCl no primary standard?",
        [
          "Its strength can't be known from weighing it",
          "It is a strong acid",
          "It has a low molar mass",
          "It does not dissolve completely",
        ],
        "The strong acid gives off gas and holds an unsure amount of water. So its strength must be found by titration.",
      ),
    ];
  },
  viva: [
    {
      ask: "What is a primary standard? Give an example.",
      say: "A substance so pure and stable that its solution has a known strength from its weight alone. Dry sodium carbonate and oxalic acid are examples.",
    },
    {
      ask: "Why is HCl a secondary standard?",
      say: "It is a gas dissolved in water, and some of it escapes. So we can't make an exact strength by weighing, and must titrate it.",
    },
    {
      ask: "Why not NaOH as a primary standard?",
      say: "It takes up water and carbon dioxide from the air, so its weight is not all sodium hydroxide.",
    },
    {
      ask: "Why methyl orange, and not phenolphthalein?",
      say: "The reaction ends near pH 4, and methyl orange changes from 3.1 to 4.4. Phenolphthalein changes near pH 8.3, when only half of the acid is used.",
    },
    {
      ask: "Which colour has methyl orange at the start and at the end?",
      say: "Yellow in the carbonate, and pink or orange red when the acid is just in excess.",
    },
    {
      ask: "What is the difference between the end point and the equivalence point?",
      say: "At the equivalence point, the amounts are exactly equal. The end point is where the indicator changes colour. A good indicator brings them close together.",
    },
    {
      ask: "Why do you rinse the burette with acid, but the conical flask only with water?",
      say: "Water in the burette would dilute the acid. In the flask it does no harm, because the pipette has fixed the amount of carbonate.",
    },
    {
      ask: "What is the equivalent mass of sodium carbonate?",
      say: "Its molar mass is 106, and it takes two hydrogen ions, so it is 53.",
    },
    {
      ask: "Which indicator do you use for NaOH with HCl?",
      say: "Both are a strong base and a strong acid, so the jump goes from about pH 10 to 4. Methyl orange and phenolphthalein both work.",
    },
    {
      ask: "How do you dilute strong acid?",
      say: "Slowly pour the acid into the water, and stir. Water on acid gets so hot that it boils and throws acid out.",
    },
    {
      ask: "What do you do for safety?",
      say: "I wear goggles, because acid burns, and sodium hydroxide hurts the eyes even more. I use a bulb on the pipette and fill the burette low. What gets on the skin is washed off at once with a lot of water.",
    },
  ],
};
export default lesson;
