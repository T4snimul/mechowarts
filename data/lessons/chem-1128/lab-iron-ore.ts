import { arrow, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { rx, rxTwo, tidy } from "../chem-1127/parts-chem1127-c";
import {
  colours,
  glass,
  heat,
  pipette,
  titration,
  volumetric,
} from "./parts-chem1127-c";

const lesson: Lesson = {
  id: "lab-iron-ore",
  course: "Chem 1128",
  title: "How much iron is in an iron ore",
  topics: ["Percentage of iron in an iron ore"],
  asked:
    "In the long lab manual of 2017, but not in the short one. So ask whether your group does it. A board can ask what tin chloride, mercury chloride and the Zimmermann-Reinhardt solution are for.",
  recap: "board",
  stages: {
    dissolve: {
      label:
        "Ore and hydrochloric acid in a warm beaker. The solution goes into a volumetric flask of 250 millilitres. A pipette takes 10 millilitres out of it.",
      draw: [
        glass(50, 150, 140, 150, 210, "ore"),
        path("M80 288q14 -22 30 -6q14 -20 28 0q12 -10 18 6z", {
          part: "ore",
          fill: true,
        }),
        text(120, 180, "HCl", { part: "ore", tone: "action" }),
        text(120, 114, "2.000 g ore", { part: "ore" }),
        heat(65, 306, 110, "ore"),
        arrow(220, 230, 290, 230, { part: "flask" }),
        volumetric(370, 120, "flask"),
        text(370, 334, "250 mL", { part: "flask" }),
        arrow(450, 230, 520, 230, { part: "part" }),
        pipette(570, 120, "part"),
        text(570, 334, "10 mL", { part: "part" }),
        text(570, 372, "0.0800 g ore", { part: "part", tone: "action" }),
      ],
    },
    colour: {
      label:
        "Four conical flasks in a row. Yellow with iron three plus, colourless after tin chloride, silky white after mercury chloride, and pink at the end point.",
      draw: colours([
        { part: "yellow", name: "yellow", liquid: "soft" },
        {
          part: "clear",
          name: "colourless",
          liquid: "none",
          added: "SnCl_2",
        },
        {
          part: "white",
          name: "silky white",
          liquid: "cloudy",
          added: "HgCl_2",
        },
        { part: "pink", name: "pink", liquid: "action", added: "KMnO_4" },
      ]),
    },
    look: {
      head: ["You see", "It means"],
      rows: [
        ["silky white", "a little tin too much: right"],
        ["nothing", "too little tin, iron(III) is left"],
        ["grey or black", "far too much tin, made mercury"],
      ],
    },
    helpers: {
      head: ["In the mixture", "What for"],
      rows: [
        ["$\\mathrm{MnSO_4}$", "keeps permanganate away from $\\mathrm{Cl^-}$"],
        ["$\\mathrm{H_3PO_4}$", "takes the yellow of $\\mathrm{Fe^{3+}}$ away"],
        ["$\\mathrm{H_2SO_4}$", "gives the acid"],
      ],
    },
    setup: {
      label:
        "A burette with permanganate hangs in a stand, above a conical flask with iron two plus and the Zimmermann-Reinhardt solution.",
      draw: titration({
        above: "KMnO_4",
        below: ["Fe^{2+} and", "helpers"],
      }),
    },
    board: {
      points: [
        "Permanganate counts only $\\mathrm{Fe^{2+}}$, 1 : 5",
        "$\\mathrm{SnCl_2}$ reduces all iron, hot, drop by drop",
        "$\\mathrm{HgCl_2}$ removes the extra tin, cold, at once",
        "1 mL of 0.02 M is 5.585 mg Fe",
        "Mercury is very toxic: gloves, waste bottle",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "What we do and why",
      lines: [
        {
          say: "Iron ore is mostly iron oxide with some sand. How much of its weight is iron? That decides what it is worth.",
          cue: "dissolve:ore",
        },
        {
          say: "Permanganate can count iron, but only iron two plus. It turns it into three plus. One permanganate takes five.",
          cue: "setup:burette,flask",
          formula: rxTwo("MnO4^- + 5Fe^2+ + 8H^+ -> Mn^2+ + 5Fe^3+ + 4H2O"),
        },
        {
          say: "But the iron of the ore is three plus. So first we have to give each of them one electron.",
          cue: "colour:yellow",
          formula: "",
        },
      ],
    },
    {
      id: "prepare",
      title: "Dissolve and reduce",
      lines: [
        {
          say: "Warm two grams of ore with hydrochloric acid, under the hood. The fumes hurt your lungs. White sand can stay behind.",
          cue: "dissolve:ore",
          formula: rxTwo("Fe2O3 + 6HCl -> 2FeCl3 + 3H2O"),
        },
        {
          say: "Filter it, and fill up to two hundred fifty millilitres. Ten of them hold eighty milligrams of ore.",
          cue: "dissolve:flask,part",
          formula: "2.000 \\times \\dfrac{10}{250} = 0.0800\\text{ g}",
        },
        {
          say: "Heat these ten almost to boiling, and drop in tin chloride. Each tin gives two electrons. Stop when the yellow is just gone.",
          cue: "colour:yellow,clear",
          formula: rx("2Fe^3+ + Sn^2+ -> 2Fe^2+ + Sn^4+"),
        },
        {
          say: "One or two drops more make sure that no iron three plus is left.",
          cue: "colour:clear",
        },
      ],
      stop: {
        question:
          "The extra $\\mathrm{Sn^{2+}}$ stays in the flask. What would go wrong?",
        say: "The extra tin two plus stays in the flask. What would go wrong?",
        choices: [
          "The iron would settle as a solid",
          "It would use permanganate too, so we find too much iron",
          "It would use permanganate too, so we find too little iron",
          "Nothing at all",
        ],
        answer: 1,
        because:
          "Permanganate oxidizes $\\mathrm{Sn^{2+}}$ as well. Each extra millilitre is counted as iron.",
      },
    },
    {
      id: "mercury",
      title: "Take the extra tin away",
      lines: [
        {
          say: "Cool the flask. Then pour in ten millilitres of mercury chloride, all at once. It takes the extra tin away.",
          cue: "colour:white",
          formula: rxTwo("Sn^2+ + 2HgCl2 -> Hg2Cl2 + Sn^4+ + 2Cl^-"),
        },
        {
          say: "Mercury chloride is very toxic, also through the skin. Wear gloves, never pipette by mouth, and pour all of it into the mercury waste.",
          cue: "colour:white",
        },
        {
          say: "Wait two minutes and look. A little silky white solid is right. No solid means that there was too little tin.",
          cue: "look:2",
          formula: "",
        },
        {
          say: "Grey means far too much tin. It has made mercury metal, and that uses permanganate too. Start again with a new portion.",
          cue: "look:3",
          formula: rxTwo("Sn^2+ + HgCl2 -> Hg + Sn^4+ + 2Cl^-"),
        },
      ],
    },
    {
      id: "titrate",
      title: "Titrate and calculate",
      lines: [
        {
          say: "There is chloride in the flask, and permanganate would make chlorine from it. Zimmermann-Reinhardt solution stops that with manganese two plus.",
          cue: "helpers:1",
        },
        {
          say: "Its phosphoric acid hides the yellow of the iron. So you see the first pink clearly.",
          cue: "helpers:3",
        },
        {
          say: "Run in the permanganate slowly, and swirl. Stop at a pink that stays for some seconds.",
          cue: "colour:pink",
        },
        {
          say: "We used eight point six millilitres. Each one stands for about five point six milligrams of iron.",
          cue: "setup:burette",
          formula: "8.6 \\times 5.585 = 48.0\\text{ mg}",
        },
        {
          say: "That's sixty percent of the ore. Pure iron oxide would have seventy.",
          cue: "dissolve:part",
          formula: "\\dfrac{48.0}{80.0} \\times 100 = 60.0\\%",
        },
      ],
      stop: {
        question:
          "Your ore of iron(III) oxide shows 85% iron. What do you think?",
        say: "Your ore of iron three oxide shows eighty five percent iron. What do you think?",
        choices: [
          "It is a very good ore",
          "The sand was not filtered off",
          "The acid was too weak",
          "Something is wrong, because more than 70% can't be",
        ],
        answer: 3,
        because:
          "Pure $\\mathrm{Fe_2O_3}$ has $111.7/159.7 = 69.9\\%$. Tin or mercury was left, or chloride used permanganate.",
      },
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Say why the iron has to be two plus, and what tin does.",
          cue: "board:2",
        },
        {
          say: "Explain the mercury chloride, and the three looks of the solid.",
          cue: "board:3",
        },
        {
          say: "Know the factor, and how you handle the mercury.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const ml = rand.of([7.4, 7.9, 8.2, 8.8]);
    const iron = ml * 5.585;
    const ore = rand.of([1.8, 1.9, 2.1, 2.2]);
    const strength = rand.of([0.018, 0.019, 0.021, 0.022]);
    const moles = rand.of([0.15, 0.2, 0.25]);
    const milligrams = rand.of([40, 44, 50]);
    const tin = milligrams / 55.85 / 2 / 0.25;
    return [
      number(
        `${ml} mL of 0.02 M permanganate oxidize the iron in a flask. How many mg of iron are there? (Fe = 55.85)`,
        iron,
        "mg",
        `$5 \\times 0.02 \\times 55.85 = 5.585$ mg for each mL, so $${ml} \\times 5.585 = ${tidy(iron, 2)}$ mg.`,
      ),
      number(
        `${ore} g of ore are dissolved to 250 mL, and 10 mL hold ${tidy(iron)} mg of iron. How many percent of the ore are iron?`,
        (100 * tidy(iron)) / (ore * 40),
        "%",
        `10 mL come from $${tidy(ore * 1000)} \\times 10/250 = ${tidy(ore * 40)}$ mg of ore. $\\dfrac{${tidy(iron)}}{${tidy(ore * 40)}} = ${tidy((100 * tidy(iron)) / (ore * 40))}\\%$.`,
      ),
      number(
        `Your permanganate is ${strength} M. How many mg of iron does 1 mL oxidize?`,
        5 * strength * 55.85,
        "mg",
        `$5 \\times ${strength} \\times 55.85 = ${tidy(5 * strength * 55.85, 3)}$ mg.`,
      ),
      number(
        `The flask holds ${milligrams} mg of iron, all $\\mathrm{Fe^{3+}}$. How many mL of 0.25 M $\\mathrm{SnCl_2}$ reduce it?`,
        tin,
        "mL",
        `$${milligrams}/55.85 = ${tidy(milligrams / 55.85, 3)}$ mmol of iron need half as much tin. $\\dfrac{${tidy(milligrams / 55.85 / 2, 3)}}{0.25} = ${tidy(tin, 2)}$ mL.`,
        3,
      ),
      number(
        `${moles} mmol of $\\mathrm{Sn^{2+}}$ are too much and not taken away. How many mL of 0.02 M permanganate do they use up? ($2\\mathrm{MnO_4^-}$ take $5\\mathrm{Sn^{2+}}$.)`,
        (moles * 0.4) / 0.02,
        "mL",
        `$\\dfrac{${moles} \\times 2/5}{0.02} = ${tidy(moles * 20, 2)}$ mL. All of it would be counted as iron.`,
      ),
      order(
        rand,
        "The portion of ore solution is hot in the flask. What comes next?",
        [
          "Drop in $\\mathrm{SnCl_2}$ until the yellow is gone",
          "Cool the flask",
          "Add $\\mathrm{HgCl_2}$ all at once",
          "Wait for the silky white solid",
          "Add Zimmermann-Reinhardt solution",
          "Titrate with permanganate",
        ],
        "Tin works fast only when it is hot. Mercury chloride goes into the cold flask, or grey mercury can form.",
      ),
      sort(
        rand,
        "Keep the flask, or throw it away and start again?",
        {
          Keep: ["A little silky white solid"],
          "Start again": ["No solid at all", "A grey solid", "A black solid"],
        },
        "White $\\mathrm{Hg_2Cl_2}$ shows a small excess of tin. No solid means too little tin, grey and black mean mercury metal.",
      ),
      choice(
        rand,
        "What does the manganese sulphate in Zimmermann-Reinhardt solution do?",
        [
          "It stops permanganate from oxidizing chloride",
          "It reduces the iron to iron two plus",
          "It makes the pink easier to see",
          "It dissolves the mercury chloride",
        ],
        "The many $\\mathrm{Mn^{2+}}$ ions make permanganate less strong towards chloride. Phosphoric acid helps with the colour.",
      ),
    ];
  },
  viva: [
    {
      ask: "Why do you have to reduce the iron first?",
      say: "In the acid solution of the ore it is iron three plus. Permanganate can only oxidize iron two plus, so all of it has to be brought down to two plus first.",
    },
    {
      ask: "Why is tin chloride added to a hot solution, and drop by drop?",
      say: "Hot, the reaction is fast, and the yellow colour of iron three plus is easy to see. Drop by drop, so that the excess stays small.",
    },
    {
      ask: "What does mercury chloride do?",
      say: "It oxidizes the small excess of tin two plus to tin four plus, and becomes white mercurous chloride. Otherwise the tin would use permanganate.",
    },
    {
      ask: "The solid is grey. What has happened, and what do you do?",
      say: "There was too much tin chloride, so mercury metal has formed. It reacts with permanganate, so the portion is thrown into the mercury waste and I start again.",
    },
    {
      ask: "And if no solid forms?",
      say: "Then there was no excess of tin, and some iron three plus may be left. This portion is also useless.",
    },
    {
      ask: "What is in the Zimmermann-Reinhardt solution, and why?",
      say: "Manganese sulphate, sulphuric acid and phosphoric acid. Manganese two plus stops the oxidation of chloride, and phosphoric acid binds iron three plus in a colourless complex.",
    },
    {
      ask: "Why don't you warm this titration, as you do with oxalic acid?",
      say: "Iron two plus reacts fast in the cold. Heat would only help air to oxidize it, and permanganate to oxidize the chloride.",
    },
    {
      ask: "How much iron is one millilitre of 0.02 molar permanganate?",
      say: "Five times 0.02 times 55.85, so 5.585 milligrams.",
    },
    {
      ask: "What is the highest result you can get for pure hematite?",
      say: "Two irons over the whole formula: 111.7 over 159.7, so 69.9 percent.",
    },
    {
      ask: "What do you do for safety?",
      say: "I wear gloves and glasses, heat the acid under the hood, use a bulb, and collect everything with mercury in its own waste bottle.",
    },
  ],
};
export default lesson;
