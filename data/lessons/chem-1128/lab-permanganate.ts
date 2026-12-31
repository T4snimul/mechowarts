import { arrow, box, dot, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { rxTwo, tidy } from "../chem-1127/parts-chem1127-c";
import { colours, meniscus, titration } from "./parts-chem1127-c";

const lesson: Lesson = {
  id: "lab-permanganate",
  course: "Chem 1128",
  title: "Strength of potassium permanganate with oxalic acid",
  topics: [
    "Strength of supplied potassium permanganate solution by standard oxalic acid",
  ],
  asked:
    "In both lab manuals and in the notes for the quiz. They ask who is oxidized, why only sulphuric acid is used, why the flask is warmed, and what the end point looks like.",
  recap: "board",
  stages: {
    setup: {
      label:
        "A burette with purple permanganate hangs in a stand, above a conical flask with warm oxalic acid and sulphuric acid.",
      draw: titration({
        above: "KMnO_4",
        below: ["oxalic acid,", "H_2SO_4, 70 °C"],
      }),
    },
    electrons: {
      label:
        "Manganese goes from plus seven to plus two and takes five electrons. Carbon goes from plus three to plus four. An oxalate has two carbons, so it gives two electrons.",
      draw: [
        box(60, 80, 160, 80, ["MnO_4^−"], { part: "mn" }),
        text(140, 44, "+7", { part: "mn", tone: "action" }),
        arrow(240, 120, 440, 120, { part: "mn" }),
        text(340, 86, "takes 5 e^−", { part: "mn", tone: "action" }),
        box(460, 80, 160, 80, ["Mn^{2+}"], { part: "mn" }),
        text(540, 44, "+2", { part: "mn", tone: "action" }),
        box(60, 270, 160, 80, ["C_2O_4^{2−}"], { part: "ox" }),
        text(140, 384, "+3", { part: "ox", tone: "action" }),
        arrow(240, 310, 440, 310, { part: "ox" }),
        text(340, 344, "gives 2 e^−", { part: "ox", tone: "action" }),
        box(460, 270, 160, 80, ["2 CO_2"], { part: "ox" }),
        text(540, 384, "+4", { part: "ox", tone: "action" }),
        text(340, 214, "2 × 5 = 5 × 2", { part: "mn ox" }),
      ],
    },
    colour: {
      label:
        "Three conical flasks. The first is colourless. In the second, each drop turns pink and fades. In the third, a pale pink stays for thirty seconds: the end point.",
      draw: colours([
        { part: "clear", name: "colourless", liquid: "none" },
        { part: "fades", name: "pink, fades", liquid: "soft", added: "KMnO_4" },
        {
          part: "stays",
          name: "pink, 30 s",
          liquid: "action",
          added: "1 drop",
        },
      ]),
    },
    speed: {
      label:
        "A sketch of how fast a drop fades, against the permanganate added. The first drops fade slowly, because there is no manganese two plus yet. Then it gets faster and faster, and near the end slower again.",
      draw: [
        arrow(90, 350, 640, 350),
        arrow(90, 350, 90, 40),
        text(106, 34, "speed", { at: "start" }),
        text(630, 384, "KMnO_4 added", { at: "end" }),
        path("M90 330C180 325 200 100 330 90C440 84 480 200 540 338", {
          part: "curve",
          tone: "action",
        }),
        dot(112, 328, { part: "first" }),
        text(150, 326, "slow", { part: "first", at: "start" }),
        text(340, 210, "Mn^{2+} helps", { part: "mid", tone: "action" }),
        path("M540 350V338", { part: "end" }),
        text(560, 290, "used up", { part: "end", at: "start" }),
      ],
    },
    read: {
      label:
        "A dark purple liquid in the burette. Its lowest point can't be seen, so the upper edge is read, here at 9.38 millilitres.",
      draw: meniscus(true),
    },
    acids: {
      head: ["Acid", "Why or why not"],
      rows: [
        ["$\\mathrm{H_2SO_4}$", "does not react with either: right"],
        ["HCl", "gets oxidized to $\\mathrm{Cl_2}$, so too much is used"],
        ["$\\mathrm{HNO_3}$", "oxidizes the oxalic acid itself"],
        ["none", "brown $\\mathrm{MnO_2}$ instead of $\\mathrm{Mn^{2+}}$"],
      ],
    },
    board: {
      points: [
        "$\\mathrm{KMnO_4}$ oxidizes, 5 electrons: $158/5 = 31.6$",
        "Oxalic acid crystals reduce, 2 electrons: $126/2 = 63$",
        "Only $\\mathrm{H_2SO_4}$, warm to 60 to 70 °C",
        "No indicator: pale pink for 30 seconds",
        "Goggles. Oxalic acid is poisonous, permanganate stains",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "What we do and why",
      lines: [
        {
          say: "Potassium permanganate is a strong oxidizer, and it shows itself by its purple colour. But how strong is this solution?",
          cue: "setup:burette",
        },
        {
          say: "You can't trust its weight. It always holds some brown manganese dioxide, and it slowly reacts with dirt in the water.",
          cue: "setup:burette",
        },
        {
          say: "Oxalic acid crystals are pure and stable. So they are the primary standard, and wait in the flask.",
          cue: "setup:flask",
          formula: "\\mathrm{H_2C_2O_4 \\cdot 2H_2O}",
        },
        {
          say: "Manganese falls from plus seven to plus two, and takes five electrons. Each oxalate gives two.",
          cue: "electrons:mn,ox",
          formula: "",
        },
        {
          say: "So two permanganates need five oxalates. Ten electrons go over.",
          cue: "electrons:mn,ox",
          formula: rxTwo("2MnO4^- + 5C2O4^2- + 16H^+ -> 2Mn^2+ + 10CO2 + 8H2O"),
        },
      ],
      stop: {
        question:
          "What is the equivalent mass of $\\mathrm{KMnO_4}$ (158 g/mol) in acid?",
        say: "What is the equivalent mass of potassium permanganate in acid? Its molar mass is one hundred fifty eight.",
        choices: ["79 g", "158 g", "31.6 g", "22.6 g"],
        answer: 2,
        because:
          "$158/5 = 31.6$. Count the electrons that one formula takes, here five. Dividing by 7 takes the oxidation number instead.",
      },
    },
    {
      id: "prepare",
      title: "Prepare",
      lines: [
        {
          say: "Weigh zero point six three grams of the crystals for a hundred millilitres. It is poisonous, so wash your hands, and use a bulb.",
          cue: "setup:flask",
          formula: "0.1 \\times 63 \\times 0.1\\text{ L} = 0.63\\text{ g}",
        },
        {
          say: "Take ten millilitres, and add dilute sulphuric acid. Hydrochloric acid would be oxidized too, and nitric acid oxidizes by itself.",
          cue: "acids:3",
          formula: "",
        },
        {
          say: "Warm it to sixty or seventy degrees, not to boiling. Cold, it is too slow. Too hot, oxalic acid breaks up. Hold the flask with a cloth.",
          cue: "setup:flask",
        },
        {
          say: "The purple is too dark to see the lowest point of the surface. So read the upper edge, both times.",
          cue: "read:eye,liquid",
        },
      ],
    },
    {
      id: "titrate",
      title: "Titrate",
      lines: [
        {
          say: "The first drops keep their pink for some time. Wait until it is gone, before you add more.",
          cue: "speed:first",
        },
        {
          say: "Then it suddenly gets quick. The manganese ions that form speed the reaction up. A product that helps its own reaction: autocatalysis.",
          cue: "speed:mid,curve",
        },
        {
          say: "If the flask turns brown, you were too fast or had too little acid. That is manganese dioxide.",
          cue: "acids:4",
        },
        {
          say: "When all oxalic acid is used up, one more drop leaves a pale pink. If it stays for thirty seconds, stop.",
          cue: "colour:stays",
        },
      ],
      stop: {
        question:
          "After five minutes the pink of your end point has faded. What now?",
        choices: [
          "Add more until it stays for good",
          "Nothing, it was the end point",
          "Start again, the flask was too hot",
          "Add an indicator and go on",
        ],
        answer: 1,
        because:
          "The extra permanganate slowly reacts with the many $\\mathrm{Mn^{2+}}$ ions. Thirty seconds are enough.",
      },
    },
    {
      id: "values",
      title: "Calculate",
      lines: [
        {
          say: "Ten millilitres of zero point one normal oxalic acid needed nine point eight of permanganate.",
          cue: "setup:burette,flask",
          formula: "S_2 = \\dfrac{10 \\times 0.1}{9.8} = 0.102\\text{ N}",
        },
        {
          say: "One mole has five equivalents. So in moles it is a fifth.",
          cue: "electrons:mn",
          formula: "\\dfrac{0.102}{5} = 0.0204\\text{ M}",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Name the oxidizer and the reducer, with their oxidation numbers and equivalent masses.",
          cue: "board:2",
        },
        {
          say: "Explain the sulphuric acid and the warming.",
          cue: "board:3",
        },
        {
          say: "Say why no indicator is needed, and what you do for safety.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const used = rand.of([9.4, 9.7, 10.3, 10.6]);
    const mass = rand.of([0.6, 0.62, 0.65]);
    const n = (mass / 63.03) * 10;
    const normal = rand.of([0.05, 0.1, 0.12]);
    const flask = rand.of([250, 500, 1000]);
    const moles = rand.of([0.02, 0.018, 0.022]);
    const ox = rand.of([4, 5, 6]);
    return [
      number(
        `You dissolve ${mass} g of $\\mathrm{H_2C_2O_4 \\cdot 2H_2O}$ to 100 mL. What is its normality? (Equivalent mass 63.03 g)`,
        n,
        "N",
        `$\\dfrac{${mass}}{63.03 \\times 0.1} = ${tidy(n, 4)}$ N.`,
      ),
      number(
        `10 mL of 0.1 N oxalic acid need ${used} mL of permanganate. What is the normality of the permanganate?`,
        1 / used,
        "N",
        `$\\dfrac{10 \\times 0.1}{${used}} = ${tidy(1 / used, 4)}$ N.`,
      ),
      number(
        `A permanganate solution for titrations in acid is ${normal} N. How many moles of $\\mathrm{KMnO_4}$ are in one litre?`,
        normal / 5,
        "mol",
        `Five electrons each, so $${normal}/5 = ${tidy(normal / 5, 4)}$ mol.`,
      ),
      number(
        `How much $\\mathrm{KMnO_4}$ makes ${flask} mL of a ${normal} N solution for titrations in acid, in g? (158.0 g/mol)`,
        (normal * 31.6 * flask) / 1000,
        "g",
        `$${normal} \\times 31.6 \\times ${flask / 1000} = ${tidy((normal * 31.6 * flask) / 1000, 3)}$ g.`,
      ),
      number(
        `${ox} mL of 0.1 M oxalic acid react with ${moles} M permanganate in acid. How many mL are needed?`,
        (ox * 0.1 * 0.4) / moles,
        "mL",
        `Five oxalates need two permanganates: $\\dfrac{${ox} \\times 0.1 \\times 2/5}{${moles}} = ${tidy((ox * 0.04) / moles, 2)}$ mL. Molarities need the 2 to 5, normalities don't.`,
      ),
      choice(
        rand,
        "Somebody uses HCl in place of $\\mathrm{H_2SO_4}$. What happens to the result?",
        [
          "Too much permanganate is used, so it seems too weak",
          "Too little permanganate is used, so it seems too strong",
          "Nothing, because both are strong acids",
          "The pink never appears",
        ],
        "A part of the permanganate oxidizes chloride to chlorine. $V_2$ gets too big, and $S_2 = S_1V_1/V_2$ too small.",
      ),
      order(
        rand,
        "Do the titration. In which order?",
        [
          "Pipette oxalic acid into the flask",
          "Add dilute sulphuric acid",
          "Warm to 60 to 70 °C",
          "Add a little permanganate, wait until it fades",
          "Go on drop by drop to a pink that stays 30 s",
        ],
        "Acid and warmth have to be there before the first drop, or brown $\\mathrm{MnO_2}$ forms.",
      ),
      sort(
        rand,
        "Permanganate or oxalic acid?",
        {
          Permanganate: [
            "Oxidizing agent",
            "Secondary standard",
            "Its own indicator",
          ],
          "Oxalic acid": ["Reducing agent", "Primary standard"],
        },
        "The oxidizing agent takes electrons and is reduced itself. Oxalic acid gives them.",
      ),
    ];
  },
  viva: [
    {
      ask: "Which one is the oxidizing agent, and which the reducing agent?",
      say: "Permanganate is the oxidizing agent, because manganese takes electrons and goes from plus 7 to plus 2. Oxalic acid is the reducing agent. Its carbon goes from plus 3 to plus 4.",
    },
    {
      ask: "Why is no indicator needed?",
      say: "Permanganate is deep purple, and its product in acid is nearly colourless. One drop too much already colours the flask pink. We call it a self indicator.",
    },
    {
      ask: "Why sulphuric acid, and not hydrochloric or nitric acid?",
      say: "Permanganate oxidizes chloride to chlorine, so too much would be used. Nitric acid is an oxidizer itself. Dilute sulphuric acid reacts with neither.",
    },
    {
      ask: "Why do you warm the flask, and how far?",
      say: "The reaction is slow when it is cold. We warm to about 60 to 70 degrees. Much hotter, oxalic acid breaks up.",
    },
    {
      ask: "What is autocatalysis here?",
      say: "The manganese two plus ions that form are a catalyst for the same reaction. So it starts slowly and then gets fast.",
    },
    {
      ask: "Why is KMnO4 not a primary standard?",
      say: "It holds traces of manganese dioxide, and its solution slowly breaks up, because of dirt in the water and because of light.",
    },
    {
      ask: "Why is the solution kept in a brown bottle?",
      say: "Light speeds up its decomposition to manganese dioxide.",
    },
    {
      ask: "What are the equivalent masses?",
      say: "Potassium permanganate in acid: 158 over 5, so 31.6. Oxalic acid crystals: 126 over 2, so 63.",
    },
    {
      ask: "The flask turned brown. What happened?",
      say: "Manganese dioxide has formed, because there was too little acid, or the permanganate came too fast, or it was too cold.",
    },
    {
      ask: "Why do you read the upper edge of the surface?",
      say: "The solution is so dark that the lowest point can't be seen. If both readings are taken at the upper edge, the difference is right.",
    },
    {
      ask: "Why does the pink fade after some minutes?",
      say: "The small excess of permanganate slowly reacts with manganese two plus ions and gives manganese dioxide. So 30 seconds count as the end point.",
    },
    {
      ask: "What do you do for safety?",
      say: "I wear goggles and gloves: sulphuric acid burns, oxalic acid is poisonous, and permanganate stains the skin. I use a bulb, hold the hot flask with a cloth, and pour acid into water, never water into strong acid.",
    },
  ],
};
export default lesson;
