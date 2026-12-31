import { circle, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { rx, rxTwo, tidy } from "../chem-1127/parts-chem1127-c";
import { colours, titration } from "./parts-chem1127-c";

const lesson: Lesson = {
  id: "lab-iodometry",
  course: "Chem 1128",
  title: "Strength of sodium thiosulphate by iodometry",
  topics: [
    "Strength of supplied sodium thiosulphate solution by standard potassium dichromate",
  ],
  asked:
    "In both lab manuals and in the notes for the quiz. They ask why the flask is covered and kept in the dark, why there is so much KI, why starch comes late, and which colours you see.",
  recap: "board",
  stages: {
    setup: {
      label:
        "A burette with sodium thiosulphate hangs in a stand, above a conical flask with brown iodine solution.",
      draw: titration({
        above: "Na_2S_2O_3",
        below: ["iodine", "from KI"],
      }),
    },
    path: {
      label:
        "The indirect way in three boxes. Dichromate, whose amount is known, sets free iodine from potassium iodide. The iodine is used up by thiosulphate.",
      draw: [
        path(
          "M10 160h180v100h-180zM250 160h180v100h-180zM490 160h180v100h-180z",
          {
            part: "box",
          },
        ),
        text(100, 194, "Cr_2O_7^{2−}", { part: "chrome" }),
        text(100, 232, "known", { part: "chrome" }),
        path("M196 210H242M229 203L242 210L229 217", {
          part: "chrome",
          tone: "action",
        }),
        text(220, 130, "+ KI", { part: "chrome", tone: "action" }),
        text(340, 194, "3 I_2", { part: "iodine", tone: "action" }),
        text(340, 232, "set free", { part: "iodine", tone: "action" }),
        path("M436 210H482M469 203L482 210L469 217", {
          part: "thio",
          tone: "action",
        }),
        text(580, 194, "6 S_2O_3^{2−}", { part: "thio" }),
        text(580, 232, "measured", { part: "thio" }),
        text(340, 330, "1 : 3 : 6", { part: "ratio" }),
      ],
    },
    covered: {
      label:
        "A conical flask with a watch glass on its mouth. Above the brown solution lies carbon dioxide, which keeps the air out.",
      draw: [
        path("M285 74Q340 104 395 74M285 74Q340 90 395 74", {
          part: "cover",
          tone: "action",
        }),
        path(
          "M314 100H366M320 100V150L196 336Q188 356 210 356H470Q492 356 484 336L360 150V100",
          { part: "flask" },
        ),
        path("M222 298H458L478 336Q484 350 468 350H212Q196 350 202 336z", {
          part: "flask",
          tone: "soft",
          fill: true,
        }),
        text(340, 256, "CO_2", { part: "gas", tone: "action" }),
        [
          [290, 232],
          [392, 236],
          [300, 280],
          [384, 280],
        ].map(([x, y]) => circle(x, y, 6, [], { part: "gas", tone: "action" })),
        text(420, 74, "watch glass", {
          part: "cover",
          tone: "action",
          at: "start",
        }),
        text(510, 330, "5 min, dark", { part: "flask", at: "start" }),
      ],
    },
    colour: {
      label:
        "Five conical flasks in a row. Orange dichromate, dark brown after potassium iodide and acid, straw yellow after thiosulphate, dark blue after starch, and pale green at the end point.",
      draw: colours([
        { part: "orange", name: "orange", liquid: "soft" },
        { part: "brown", name: "brown", liquid: "ink", added: "KI, H^+" },
        { part: "straw", name: "straw", liquid: "none", added: "S_2O_3^{2−}" },
        { part: "blue", name: "blue", liquid: "action", added: "starch" },
        { part: "green", name: "green", liquid: "soft", added: "S_2O_3^{2−}" },
      ]),
    },
    board: {
      points: [
        "Iodometry: titrate iodine that was set free from KI",
        "$\\mathrm{K_2Cr_2O_7}$: primary, $294.2/6 = 49.0$",
        "Excess KI: $\\mathrm{I_3^-}$ keeps the iodine in solution",
        "Starch near the end. Blue to green",
        "Dichromate is toxic: gloves, bulb, waste bottle",
      ],
    },
    names: {
      head: ["", "Iodometry", "Iodimetry"],
      rows: [
        ["Iodine", "is set free first", "is in the burette"],
        ["Way", "indirect", "direct"],
        ["For", "oxidizers, $\\mathrm{Cu^{2+}}$", "reducers"],
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "What we do and why",
      lines: [
        {
          say: "Sodium thiosulphate loses some of its crystal water in dry air. So its weight says little, and we have to measure its strength.",
          cue: "setup:burette",
        },
        {
          say: "Potassium dichromate is a primary standard. But with thiosulphate directly, it gives a mix of products. So we take a way over iodine.",
          cue: "path:chrome,box",
        },
        {
          say: "Dichromate sets iodine free from potassium iodide, exactly three for each one.",
          cue: "path:chrome,iodine",
          formula: rxTwo("Cr2O7^2- + 14H^+ + 6I^- -> 2Cr^3+ + 3I2 + 7H2O"),
        },
        {
          say: "Then thiosulphate uses up the iodine, two for each. So one dichromate counts for six thiosulphates.",
          cue: "path:thio,iodine,ratio",
          formula: rx("I2 + 2S2O3^2- -> 2I^- + S4O6^2-"),
        },
        {
          say: "Iodine set free and then titrated: that is iodometry. In iodimetry, an iodine solution is in the burette from the start.",
          cue: "names",
          formula: "",
        },
      ],
      stop: {
        question:
          "0.001 mol of dichromate is in the flask. How much thiosulphate is needed for its iodine?",
        say: "One thousandth of a mole of dichromate is in the flask. How much thiosulphate is needed for its iodine?",
        choices: ["0.006 mol", "0.003 mol", "0.002 mol", "0.001 mol"],
        answer: 0,
        because:
          "It frees 0.003 mol of $\\mathrm{I_2}$, and each $\\mathrm{I_2}$ needs two thiosulphates.",
      },
    },
    {
      id: "prepare",
      title: "Set the iodine free",
      lines: [
        {
          say: "Put ten millilitres of dichromate into the flask. It is toxic and can cause cancer. So wear gloves, and use a bulb.",
          cue: "colour:orange",
        },
        {
          say: "Add sulphuric acid, then a pinch of sodium carbonate. It fizzes, and carbon dioxide pushes the air out of the flask.",
          cue: "covered:gas",
          formula: rxTwo("Na2CO3 + H2SO4 -> Na2SO4 + H2O + CO2"),
        },
        {
          say: "Air would do harm: with acid, its oxygen makes even more iodine from the iodide. Then you use too much thiosulphate.",
          cue: "covered:gas",
          formula: rx("4I^- + O2 + 4H^+ -> 2I2 + 2H2O"),
        },
        {
          say: "Now a lot of potassium iodide. The extra iodide holds the iodine as I three minus, which does not fly off.",
          text: "Now a lot of potassium iodide. The extra iodide holds the iodine as $\\mathrm{I_3^-}$, which does not fly off.",
          cue: "colour:brown",
          formula: rx("I2 + I^- <=> I3^-"),
        },
        {
          say: "Cover it with a watch glass, and wait five minutes in the dark. The reaction needs time, and light would help the air.",
          cue: "covered:cover,flask",
          formula: "",
        },
      ],
    },
    {
      id: "titrate",
      title: "Titrate",
      lines: [
        {
          say: "Rinse the watch glass into the flask, and add water. Then run in thiosulphate, until the brown is only straw yellow.",
          cue: "colour:brown,straw",
        },
        {
          say: "Now add starch. With the last bit of iodine it turns deep blue.",
          cue: "colour:blue",
        },
        {
          say: "Why not earlier? With much iodine, starch holds it so tightly that it comes back too slowly. And you would run too far.",
          cue: "colour:brown,blue",
        },
        {
          say: "Go on drop by drop. The blue vanishes at once, and what stays is the pale green of chromium three plus.",
          cue: "colour:green",
        },
      ],
      stop: {
        question:
          "After the end point, the blue comes back within ten minutes. Why?",
        choices: [
          "The dichromate was too weak",
          "Too little starch was added",
          "Air has made new iodine from the iodide",
          "The thiosulphate has turned back",
        ],
        answer: 2,
        because:
          "Oxygen and acid keep oxidizing the extra iodide slowly. Take the first end point. Blue that returns at once means that you did not wait the five minutes.",
      },
    },
    {
      id: "values",
      title: "Calculate",
      lines: [
        {
          say: "Zero point four nine grams of dichromate in a hundred millilitres make it zero point one normal.",
          cue: "path:chrome",
          formula: "\\dfrac{0.49}{49.0 \\times 0.1\\text{ L}} = 0.1\\text{ N}",
        },
        {
          say: "Ten millilitres of it needed ten point four of thiosulphate. Each thiosulphate gives one electron, so normal and molar are the same.",
          cue: "setup:burette,flask",
          formula: "S_1 = \\dfrac{10 \\times 0.1}{10.4} = 0.096\\text{ N}",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Explain the two steps, and the word iodometry.",
          cue: "board:1",
        },
        {
          say: "Give a reason for each thing you did: the extra iodide, the cover, the dark, the late starch.",
          cue: "board:4",
        },
        {
          say: "And chromium waste goes into its bottle, never into the sink.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const mass = rand.of([0.47, 0.5, 0.52]);
    const n = (mass / 49.03) * 10;
    const used = rand.of([9.6, 9.9, 10.5, 10.8]);
    const drops = rand.of([0.2, 0.3, 0.4]);
    const milli = rand.of([0.15, 0.2, 0.25]);
    const litre = rand.of([250, 500, 1000]);
    return [
      number(
        `You dissolve ${mass} g of $\\mathrm{K_2Cr_2O_7}$ to 100 mL. What is its normality in acid? (Equivalent mass 49.03 g)`,
        n,
        "N",
        `$\\dfrac{${mass}}{49.03 \\times 0.1} = ${tidy(n, 4)}$ N.`,
      ),
      number(
        `10 mL of 0.1 N dichromate free iodine, and ${used} mL of thiosulphate use it up. What is the normality of the thiosulphate?`,
        1 / used,
        "N",
        `$\\dfrac{10 \\times 0.1}{${used}} = ${tidy(1 / used, 4)}$ N. The iodine in between does not appear, because its equivalents are the same.`,
      ),
      number(
        `${milli} millimoles of dichromate react with an excess of KI in acid. How many millimoles of thiosulphate does the iodine need?`,
        6 * milli,
        "mmol",
        `One dichromate frees three $\\mathrm{I_2}$, and each needs two: $6 \\times ${milli} = ${tidy(6 * milli, 2)}$ mmol.`,
      ),
      number(
        `How much $\\mathrm{Na_2S_2O_3 \\cdot 5H_2O}$ (248.2 g/mol) makes ${litre} mL of about 0.1 M, in g?`,
        (0.1 * 248.2 * litre) / 1000,
        "g",
        `$0.1 \\times 248.2 \\times ${litre / 1000} = ${tidy((24.82 * litre) / 1000, 2)}$ g. In iodometry, 0.1 M is also 0.1 N.`,
      ),
      number(
        `Air freed extra iodine, so you used 10.0 mL of thiosulphate, ${drops} mL too much. 10 mL of 0.1 N dichromate were in the flask. By how many percent is your strength of the thiosulphate too low?`,
        (100 * drops) / 10,
        "%",
        `Right would be $\\dfrac{1}{${tidy(10 - drops)}}$ N, and you find $\\dfrac{1}{10}$ N. The ratio is $${tidy(10 - drops)}/10$, so ${tidy(drops * 10)}% too low.`,
        3,
      ),
      order(
        rand,
        "Put the colours in the flask in order.",
        ["Orange", "Dark brown", "Straw yellow", "Deep blue", "Pale green"],
        "Dichromate, iodine, little iodine, iodine with starch, chromium three plus.",
      ),
      sort(
        rand,
        "What is each one for?",
        {
          "Keeps iodine in": ["A large excess of KI", "The watch glass"],
          "Keeps air out": ["A pinch of sodium carbonate in the acid"],
          "Shows the end": ["Starch"],
        },
        "$\\mathrm{I_3^-}$ and the cover stop iodine from escaping. The carbonate gives $\\mathrm{CO_2}$, which is heavier than air.",
      ),
      choice(
        rand,
        "Starch is added at the very beginning. What is likely?",
        [
          "Starch holds much iodine, and gives it back slowly",
          "The starch uses up the dichromate",
          "The solution stays colourless",
          "Thiosulphate reacts with the starch",
        ],
        "The blue would stay although the iodine should be gone, and too much thiosulphate runs in. Strong acid also breaks starch up.",
      ),
    ];
  },
  viva: [
    {
      ask: "What is the difference between iodometry and iodimetry?",
      say: "In iodometry, iodine is set free from potassium iodide by an oxidizer and then titrated with thiosulphate. In iodimetry, a standard iodine solution is titrated directly with a reducer.",
    },
    {
      ask: "Why is sodium thiosulphate not a primary standard?",
      say: "It has five molecules of crystal water and loses some of it in dry air. So its weight is not exact.",
    },
    {
      ask: "Why don't you titrate dichromate directly with thiosulphate?",
      say: "Strong oxidizers turn thiosulphate into a mix of tetrathionate and sulphate. Iodine gives only tetrathionate, so the ratio is fixed.",
    },
    {
      ask: "Why do you add so much potassium iodide?",
      say: "To make the reaction complete, and to keep the iodine as tri-iodide ion. That dissolves well and does not evaporate.",
    },
    {
      ask: "Why sodium carbonate?",
      say: "With the acid it gives carbon dioxide, which is heavier than air and drives it out. Otherwise oxygen makes extra iodine from iodide.",
    },
    {
      ask: "Why five minutes in the dark with a cover?",
      say: "The reaction needs some minutes. Light speeds up the oxidation of iodide by air, and the cover keeps the iodine in.",
    },
    {
      ask: "Why is starch added only near the end?",
      say: "With much iodine, starch forms a complex that gives the iodine back slowly, so the end point comes too late. The acid also breaks starch up.",
    },
    {
      ask: "Why is the solution green at the end?",
      say: "That is the colour of the chromium three plus ion, made from orange dichromate.",
    },
    {
      ask: "What is the equivalent mass of potassium dichromate?",
      say: "294.2 over 6, so about 49. Each of its two chromium atoms goes from plus 6 to plus 3.",
    },
    {
      ask: "Why is a little sodium carbonate added to a stored thiosulphate solution?",
      say: "It keeps the solution slightly basic. In acid, thiosulphate breaks up into sulphur and sulphur dioxide.",
    },
    {
      ask: "What do you do for safety?",
      say: "Dichromate is toxic and can cause cancer, so I wear gloves and goggles, never breathe its dust, and use a bulb. I add the acid slowly and the carbonate in small portions, because it foams. All chromium goes into its waste bottle.",
    },
  ],
};
export default lesson;
