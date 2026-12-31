import { path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { rx, tidy } from "../chem-1127/parts-chem1127-c";
import { colours, titration } from "./parts-chem1127-c";

const lesson: Lesson = {
  id: "lab-copper",
  course: "Chem 1128",
  title: "Copper in blue vitriol by iodometry",
  topics: ["Percentage of copper in blue vitriol"],
  asked:
    "In the long lab manual of 2017, but not in the short one. So ask whether your group does it. Its idea is that of the thiosulphate experiment, and a board can ask for both.",
  recap: "board",
  stages: {
    path: {
      label:
        "Two copper ions set free one iodine from potassium iodide. One iodine takes two thiosulphates. So one copper stands for one thiosulphate.",
      draw: [
        path(
          "M10 160h180v100h-180zM250 160h180v100h-180zM490 160h180v100h-180z",
          {
            part: "box",
          },
        ),
        text(100, 194, "2 Cu^{2+}", { part: "copper" }),
        text(100, 232, "unknown", { part: "copper" }),
        path("M196 210H242M229 203L242 210L229 217", {
          part: "copper",
          tone: "action",
        }),
        text(220, 130, "+ KI", { part: "copper", tone: "action" }),
        text(340, 194, "1 I_2", { part: "iodine", tone: "action" }),
        text(340, 232, "set free", { part: "iodine", tone: "action" }),
        path("M436 210H482M469 203L482 210L469 217", {
          part: "thio",
          tone: "action",
        }),
        text(580, 194, "2 S_2O_3^{2−}", { part: "thio" }),
        text(580, 232, "measured", { part: "thio" }),
        text(340, 330, "1 Cu for 1 S_2O_3^{2−}", { part: "ratio" }),
      ],
    },
    colour: {
      label:
        "Five conical flasks in a row. Blue copper sulphate, brown after potassium iodide, straw yellow after thiosulphate, dark blue after starch, and white at the end.",
      draw: colours([
        { part: "copper", name: "pale blue", liquid: "soft" },
        { part: "brown", name: "brown", liquid: "ink", added: "KI" },
        { part: "straw", name: "straw", liquid: "none", added: "S_2O_3^{2−}" },
        { part: "blue", name: "blue", liquid: "action", added: "starch" },
        {
          part: "white",
          name: "white",
          liquid: "cloudy",
          added: "S_2O_3^{2−}",
        },
      ]),
    },
    grain: {
      label:
        "A grain of white copper iodide. On the left, iodine sticks to its surface. On the right, a layer of copper thiocyanate covers it, and the iodine is free.",
      draw: [
        path("M100 210l40 -60h80l40 60l-40 60h-80z", { part: "before" }),
        text(180, 210, "CuI", { part: "before" }),
        [
          [92, 162],
          [180, 122],
          [268, 162],
          [92, 258],
          [180, 298],
          [268, 258],
        ].map(([x, y]) =>
          text(x, y, "I_2", { part: "before", tone: "action" }),
        ),
        text(180, 356, "iodine sticks", { part: "before" }),
        path("M420 210l40 -60h80l40 60l-40 60h-80z", { part: "after" }),
        path("M400 210l50 -76h100l50 76l-50 76h-100z", {
          part: "after",
          tone: "action",
        }),
        text(500, 210, "CuI", { part: "after" }),
        text(500, 106, "CuSCN", { part: "after", tone: "action" }),
        text(632, 160, "I_2", { part: "after", tone: "action" }),
        text(632, 260, "I_2", { part: "after", tone: "action" }),
        text(500, 356, "iodine is free", { part: "after" }),
      ],
    },
    acid: {
      head: ["The solution is", "What happens"],
      rows: [
        ["too acid", "air makes more iodine: too much Cu"],
        ["pH 4 to 5", "right, with acetic acid"],
        ["basic", "copper settles, iodine is lost"],
      ],
    },
    setup: {
      label:
        "A burette with sodium thiosulphate hangs in a stand, above a conical flask with iodine and white copper iodide.",
      draw: titration({
        above: "Na_2S_2O_3",
        below: ["I_2 and", "CuI"],
      }),
    },
    board: {
      points: [
        "$\\mathrm{Cu^{2+}}$ oxidizes $\\mathrm{I^-}$: one Cu for one $\\mathrm{S_2O_3^{2-}}$",
        "Carbonate, then acetic acid: pH 4 to 5",
        "Starch near the end, then KSCN",
        "1 mL of 0.1 M is 6.355 mg Cu",
        "Goggles, gloves. Copper goes to the metal waste",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "What we do and why",
      lines: [
        {
          say: "Blue vitriol is copper sulphate with five waters. About a quarter of it is copper. Is that true for our sample?",
          cue: "colour:copper",
          formula: "\\mathrm{CuSO_4 \\cdot 5H_2O}",
        },
        {
          say: "Copper two plus takes electrons from iodide. White copper iodide settles, and iodine is set free.",
          cue: "path:copper,iodine",
          formula: rx("2Cu^2+ + 4I^- -> 2CuI + I2"),
        },
        {
          say: "Thiosulphate then uses up that iodine.",
          cue: "path:iodine,thio",
          formula: rx("I2 + 2S2O3^2- -> 2I^- + S4O6^2-"),
        },
        {
          say: "Two coppers, one iodine, two thiosulphates. So each thiosulphate counts exactly one copper.",
          cue: "path:ratio,copper,thio",
          formula: "1 \\times 0.1 \\times 63.55 = 6.355\\text{ mg}",
        },
      ],
      stop: {
        question: "What does iodide do to the copper here?",
        choices: [
          "It oxidizes it",
          "It only settles with it, no electrons move",
          "It reduces it from +2 to +1, and also binds it",
          "It reduces it to copper metal",
        ],
        answer: 2,
        because:
          "In $\\mathrm{CuI}$ copper is $+1$. Two of the four iodides give electrons, the other two settle with the copper.",
      },
    },
    {
      id: "prepare",
      title: "Set the iodine free",
      lines: [
        {
          say: "Dissolve three grams to two hundred fifty millilitres. Fifty of them go into the flask, with zero point six grams of the salt.",
          cue: "colour:copper",
          formula: "3.000 \\times \\dfrac{50}{250} = 0.6000\\text{ g}",
        },
        {
          say: "Add sodium carbonate until it stays a little cloudy. That removes strong acid. Then acetic acid, until it is clear again.",
          cue: "acid:2",
          formula: "",
        },
        {
          say: "Too much acid lets the air make more iodine. Without acid, the copper settles as hydroxide.",
          cue: "acid:3",
        },
        {
          say: "Now add plenty of potassium iodide, cover the flask, and wait five minutes in the dark. It turns brown, with a pale solid in it.",
          cue: "colour:brown",
        },
      ],
    },
    {
      id: "titrate",
      title: "Titrate",
      lines: [
        {
          say: "Run in thiosulphate until the brown is straw yellow. Then add starch, and it turns blue.",
          cue: "colour:straw,blue",
        },
        {
          say: "But the solid holds some iodine on its surface. So the blue would come back, and you would stop too early.",
          cue: "grain:before",
        },
        {
          say: "Add potassium thiocyanate near the end. It covers the grains with a layer that lets the iodine go.",
          cue: "grain:after",
          formula: rx("CuI + SCN^- -> CuSCN + I^-"),
        },
        {
          say: "Go on slowly until the blue is gone. What stays is white and cloudy, not clear.",
          cue: "colour:white",
          formula: "",
        },
        {
          say: "Never mix thiocyanate with strong acid, as it can give off toxic gas. And collect the copper in the metal waste, since it kills fish.",
          cue: "colour:white",
        },
      ],
    },
    {
      id: "values",
      title: "Calculate",
      lines: [
        {
          say: "Say we used twenty four millilitres of thiosulphate, zero point one molar.",
          cue: "setup:burette",
          formula: "24.0 \\times 6.355 = 152.5\\text{ mg}",
        },
        {
          say: "That is twenty five point four percent of the salt in the flask. And the formula says twenty five point four five.",
          cue: "setup:flask",
          formula: "\\dfrac{152.5}{600.0} \\times 100 = 25.4\\%",
        },
      ],
      stop: {
        question:
          "A sample of blue vitriol has lost some of its water. Your result is then…",
        say: "A sample of blue vitriol has lost some of its water. What happens to your result?",
        choices: ["above 25.45%", "below 25.45%", "exactly 25.45%", "zero"],
        answer: 0,
        because:
          "The same mass now holds more copper. Without any water it would be $63.55/159.6 = 39.8\\%$.",
      },
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Write the two equations, and say why one copper counts for one thiosulphate.",
          cue: "board:1",
        },
        {
          say: "Explain the acetic acid, the late starch and the thiocyanate.",
          cue: "board:3",
        },
        {
          say: "Then the factor, and where the waste goes.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const ml = rand.of([22.8, 23.4, 24.6, 25.2]);
    const mg = rand.of([580, 590, 610, 620]);
    const share = rand.of([24.6, 24.9, 25.2, 25.4]);
    const copper = tidy((mg * share) / 100);
    const strength = rand.of([0.095, 0.098, 0.102, 0.105]);
    const salt = rand.of([2.8, 3.1, 3.2]);
    const less = rand.of([0.3, 0.4, 0.5]);
    return [
      number(
        `The iodine from a copper solution needs ${ml} mL of 0.1 M thiosulphate. How many mg of copper are there? (Cu = 63.55)`,
        ml * 6.355,
        "mg",
        `One thiosulphate for one copper: $${ml} \\times 0.1 \\times 63.55 = ${tidy(ml * 6.355)}$ mg.`,
      ),
      number(
        `${mg} mg of blue vitriol hold ${copper} mg of copper. How many percent is that?`,
        (100 * copper) / mg,
        "%",
        `$\\dfrac{${copper}}{${mg}} \\times 100 = ${tidy((100 * copper) / mg)}\\%$. The pure salt has 25.45%.`,
      ),
      number(
        `Your thiosulphate is ${strength} M. How many mg of copper is 1 mL worth?`,
        strength * 63.55,
        "mg",
        `$${strength} \\times 63.55 = ${tidy(strength * 63.55, 3)}$ mg.`,
      ),
      number(
        `${salt} g of blue vitriol are dissolved to 250 mL. How many mg of the salt are in 50 mL?`,
        salt * 200,
        "mg",
        `$${salt} \\times 50/250 = ${tidy(salt * 0.2, 2)}$ g, or ${tidy(salt * 200)} mg.`,
      ),
      number(
        `Nobody added thiocyanate, so you stopped ${less} mL too early. How many mg of copper are missing in your result, with 0.1 M thiosulphate?`,
        less * 6.355,
        "mg",
        `$${less} \\times 6.355 = ${tidy(less * 6.355, 2)}$ mg. The iodine on the solid was not counted.`,
      ),
      order(
        rand,
        "The copper solution is in the flask. In which order do you add these?",
        [
          "Sodium carbonate until it is a little cloudy",
          "Acetic acid until it is clear",
          "Potassium iodide",
          "Thiosulphate to straw yellow",
          "Starch",
          "Potassium thiocyanate, and the last thiosulphate",
        ],
        "First the right acid, then the iodine. Thiocyanate comes last, because it can also react with iodine when there is much of it.",
      ),
      sort(
        rand,
        "Does this make your copper too high or too low?",
        {
          "Too high": [
            "Much strong acid, and air gets in",
            "The salt has lost some water",
          ],
          "Too low": [
            "No cover, so iodine escapes",
            "Iodine stays on the solid",
          ],
        },
        "More iodine means more thiosulphate and more copper. Lost or hidden iodine means less.",
      ),
      choice(
        rand,
        "Why is the liquid not clear at the end?",
        [
          "White copper(I) solid is floating in it",
          "Starch is never clear",
          "Some iodine is left",
          "Copper hydroxide has settled",
        ],
        "$\\mathrm{CuI}$, with $\\mathrm{CuSCN}$ around it, does not dissolve. The end point is the moment when the blue is gone.",
      ),
    ];
  },
  viva: [
    {
      ask: "Which reaction sets the iodine free?",
      say: "Two copper two plus ions and four iodide ions give copper one iodide, a white solid, and one iodine. Copper is reduced and iodide is oxidized.",
    },
    {
      ask: "Is this iodometry or iodimetry?",
      say: "Iodometry, because the iodine is first set free from potassium iodide and then titrated.",
    },
    {
      ask: "Why does this work, although iodine is normally the stronger oxidizer?",
      say: "Because copper one iodide hardly dissolves. That takes copper one plus out of the solution, and pulls the reaction to the right.",
    },
    {
      ask: "Why sodium carbonate and then acetic acid?",
      say: "The carbonate removes strong mineral acid. Acetic acid then gives a mild pH of about 4 to 5, where air hardly makes extra iodine and copper does not settle as hydroxide.",
    },
    {
      ask: "What is potassium thiocyanate for?",
      say: "It changes the surface of the copper iodide into copper thiocyanate, which does not hold iodine. So the last iodine can react, and the end point is sharp.",
    },
    {
      ask: "Why don't you add the thiocyanate at the start?",
      say: "With much iodine in the solution, some iodine would oxidize the thiocyanate, and the result would be too low.",
    },
    {
      ask: "How much copper is one millilitre of 0.1 molar thiosulphate?",
      say: "0.1 times 63.55, so 6.355 milligrams, because one copper counts for one thiosulphate.",
    },
    {
      ask: "What percentage do you expect for the pure salt?",
      say: "63.55 over 249.7, so 25.45 percent.",
    },
    {
      ask: "Which colours do you see, in order?",
      say: "Pale blue, brown with iodine, straw yellow, dark blue with starch, and at the end a cloudy white.",
    },
    {
      ask: "Where does the waste go?",
      say: "Into the bottle for heavy metals, because copper harms life in water. And no strong acid goes to it, because of the thiocyanate.",
    },
    {
      ask: "What do you do for safety?",
      say: "I wear goggles and gloves, because copper sulphate hurts the eyes and is harmful when swallowed, and iodine stains. I use a bulb, keep the flask covered, and never bring thiocyanate together with strong acid.",
    },
  ],
};
export default lesson;
