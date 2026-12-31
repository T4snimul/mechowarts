import { line, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { rx, rxTwo, tidy } from "../chem-1127/parts-chem1127-c";
import { funnel, glass, heat, titration } from "./parts-chem1127-c";

const lesson: Lesson = {
  id: "lab-calcium",
  course: "Chem 1128",
  title: "Calcium in limestone with permanganate",
  topics: ["Percentage of calcium in limestone"],
  asked:
    "In the long lab manual of 2017, but not in the short one. So ask whether your group does it. A board can ask how permanganate measures calcium, which it never reacts with.",
  recap: "board",
  stages: {
    path: {
      label:
        "Calcium binds the same number of oxalate ions. The oxalate is then counted with permanganate. Five calcium, five oxalate, two permanganate.",
      draw: [
        path(
          "M10 160h180v100h-180zM250 160h180v100h-180zM490 160h180v100h-180z",
          {
            part: "box",
          },
        ),
        text(100, 194, "5 Ca^{2+}", { part: "calcium" }),
        text(100, 232, "unknown", { part: "calcium" }),
        path("M196 210H242M229 203L242 210L229 217", {
          part: "calcium",
          tone: "action",
        }),
        text(340, 194, "5 C_2O_4^{2−}", { part: "oxalate", tone: "action" }),
        text(340, 232, "bound to it", { part: "oxalate", tone: "action" }),
        path("M436 210H482M469 203L482 210L469 217", {
          part: "manganese",
          tone: "action",
        }),
        text(580, 194, "2 MnO_4^−", { part: "manganese" }),
        text(580, 232, "measured", { part: "manganese" }),
      ],
    },
    dissolve: {
      label:
        "Limestone and hydrochloric acid in a beaker under a watch glass, which catches the drops that spatter.",
      draw: [
        glass(230, 130, 200, 200, 230, "beaker"),
        path("M214 108Q330 148 446 108M214 108Q330 126 446 108", {
          part: "cover",
          tone: "action",
        }),
        path("M290 318q18 -26 38 -8q18 -24 40 8z", {
          part: "beaker",
          fill: true,
        }),
        [
          [300, 280],
          [330, 254],
          [366, 276],
          [390, 250],
        ].map(([x, y]) =>
          path(`M${x - 6} ${y}a6 6 0 1 0 12 0a6 6 0 1 0 -12 0`, {
            part: "gas",
            tone: "action",
          }),
        ),
        text(470, 112, "watch glass", {
          part: "cover",
          tone: "action",
          at: "start",
        }),
        text(470, 262, "CO_2", { part: "gas", tone: "action", at: "start" }),
        text(210, 300, "0.25 g", { part: "beaker", at: "end" }),
        text(210, 262, "HCl", { part: "beaker", at: "end" }),
      ],
    },
    settle: {
      label:
        "A hot beaker with calcium and oxalate. Ammonia is dropped in slowly, until methyl red turns from red to yellow. Coarse white crystals settle.",
      draw: [
        glass(240, 150, 200, 180, 210, "beaker"),
        path(
          Array.from(
            { length: 8 },
            (_, i) => `M${262 + i * 20} ${316 - (i % 2) * 12}h10v10h-10z`,
          ).join(""),
          { part: "solid" },
        ),
        path("M332 20V84L340 104L348 84V20", { part: "ammonia" }),
        path("M340 112q-8 14 0 16q8 -2 0 -16", {
          part: "ammonia",
          tone: "action",
          fill: true,
        }),
        text(372, 60, "NH_3, slowly", {
          part: "ammonia",
          tone: "action",
          at: "start",
        }),
        text(466, 240, "red to yellow", { part: "beaker", at: "start" }),
        text(466, 312, "CaC_2O_4", { part: "solid", at: "start" }),
        heat(270, 336, 140, "beaker"),
        text(216, 240, "hot", { part: "beaker", at: "end" }),
      ],
    },
    filter: {
      label:
        "A funnel with filter paper sits in a ring above a beaker. A glass rod leads the liquid into the paper. The stem touches the wall of the beaker.",
      draw: [
        path("M520 400V20M470 400H590M520 130H400", { part: "stand" }),
        funnel(340, 120),
        path("M326 172h28l-14 16z", { part: "solid", fill: true }),
        line(436, 20, 356, 152, { part: "rod" }),
        text(296, 40, "glass rod", { part: "rod", at: "end" }),
        line(304, 44, 416, 44, { part: "rod" }),
        text(262, 150, "CaC_2O_4", { part: "solid", at: "end" }),
        line(270, 152, 330, 178, { part: "solid" }),
        glass(333, 226, 120, 160, 340, "below"),
        text(310, 340, "Mg^{2+}, Cl^−", { part: "below", at: "end" }),
      ],
    },
    setup: {
      label:
        "A burette with permanganate hangs in a stand, above a conical flask with hot oxalic acid that came from the solid.",
      draw: titration({
        above: "KMnO_4",
        below: ["H_2C_2O_4", "80 °C"],
      }),
    },
    errors: {
      head: ["Mistake", "Result"],
      rows: [
        ["extra oxalate is not washed out", "too high"],
        ["magnesium settles too", "too high"],
        ["the solid is washed with warm water", "too low"],
      ],
    },
    board: {
      points: [
        "Permanganate counts the oxalate that calcium bound",
        "Hot, ammonia slowly: big crystals",
        "Wait up to 30 min, or magnesium settles too",
        "Wash cold, dissolve in $\\mathrm{H_2SO_4}$, titrate at 80 °C",
        "1 mL of 0.02 M is 2.804 mg CaO",
        "Bromine and ammonia under the hood. Oxalate is poisonous",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "What we do and why",
      lines: [
        {
          say: "Cement and steel makers want to know how much calcium their limestone holds. But calcium has no colour, and it doesn't react with permanganate.",
          cue: "path:calcium,box",
        },
        {
          say: "So we use a trick. Calcium settles with oxalate, one for one. And oxalate we can count.",
          cue: "path:calcium,oxalate",
          formula: rx("Ca^2+ + C2O4^2- -> CaC2O4"),
        },
        {
          say: "Two permanganates use up five oxalates. So they stand for five calcium.",
          cue: "path:oxalate,manganese",
          formula: "\\mathrm{Ca} = \\dfrac{5}{2}\\,\\mathrm{MnO_4^-}",
        },
      ],
      stop: {
        question: "Permanganate used 0.002 mol. How much calcium was there?",
        say: "Two thousandths of a mole of permanganate were used. How much calcium was there?",
        choices: ["0.002 mol", "0.005 mol", "0.0008 mol", "0.01 mol"],
        answer: 1,
        because:
          "Two permanganates stand for five calcium: $0.002 \\times 5/2$.",
      },
    },
    {
      id: "dissolve",
      title: "Dissolve",
      lines: [
        {
          say: "Weigh a quarter gram of dry limestone, and cover it with a watch glass. Then add hydrochloric acid in small portions. The gas makes it spatter.",
          cue: "dissolve:beaker,cover,gas",
          formula: rxTwo("CaCO3 + 2HCl -> CaCl2 + H2O + CO2"),
        },
        {
          say: "Bromine water turns any iron into three plus. Its vapour is toxic and burns the skin, so do that only under the hood, and boil it off there.",
          cue: "dissolve:beaker",
          formula: "",
        },
      ],
    },
    {
      id: "settle",
      title: "Let the calcium settle",
      lines: [
        {
          say: "Add hot ammonium oxalate and methyl red. In the acid, nothing settles yet, because most oxalate has taken up hydrogen.",
          cue: "settle:beaker",
        },
        {
          say: "Now drop in ammonia slowly, under the hood. White calcium oxalate comes out in big crystals, which are easy to filter.",
          cue: "settle:ammonia,solid",
        },
        {
          say: "Stop when the red has turned to yellow. Let it stand, but not longer than half an hour. Later, magnesium settles too.",
          cue: "settle:beaker,solid",
        },
        {
          say: "Pour it along a glass rod into the filter. Wash the solid with a little cold water, until no oxalate and no chloride come through.",
          cue: "filter:funnel,rod,solid",
        },
        {
          say: "Why cold? In warm water, a bit of the solid dissolves again, and that calcium is lost.",
          cue: "filter:solid,below",
        },
      ],
      stop: {
        question:
          "Extra ammonium oxalate stays in the filter paper. What does it do to the result?",
        choices: [
          "Nothing, it holds no calcium",
          "The calcium comes out too low",
          "The solid turns yellow",
          "The calcium comes out too high",
        ],
        answer: 3,
        because:
          "Permanganate can't see where an oxalate came from. It counts each one as a calcium.",
      },
    },
    {
      id: "titrate",
      title: "Titrate and calculate",
      lines: [
        {
          say: "Dissolve the solid in warm dilute sulphuric acid. It sets the oxalic acid free.",
          cue: "setup:flask",
          formula: rxTwo("CaC2O4 + H2SO4 -> CaSO4 + H2C2O4"),
        },
        {
          say: "Heat it to eighty degrees, and titrate slowly to a pink that stays thirty seconds. Below sixty, it is too slow. Hold the hot flask with a cloth.",
          cue: "setup:burette,flask",
          formula: rxTwo("2MnO4^- + 5H2C2O4 + 6H^+ -> 2Mn^2+ + 10CO2 + 8H2O"),
        },
        {
          say: "One millilitre stands for zero point zero five millimoles of calcium. As calcium oxide, that's two point eight milligrams.",
          cue: "path:manganese,calcium",
          formula:
            "0.02 \\times \\tfrac{5}{2} \\times 56.08 = 2.804\\text{ mg}",
        },
        {
          say: "We used forty five and a half. That gives fifty one percent of calcium oxide.",
          cue: "setup:burette",
          formula: "\\dfrac{45.5 \\times 2.804}{250.0} \\times 100 = 51.0\\%",
        },
        {
          say: "Pure calcium carbonate would give fifty six. So our stone is quite good. More than that would be a mistake.",
          cue: "errors:3",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Say how permanganate can count calcium.",
          cue: "board:1",
        },
        {
          say: "Explain the slow ammonia, the half hour, and the cold water.",
          cue: "board:4",
        },
        {
          say: "Know the factor, the highest value that is possible, and what has to be done under the hood.",
          cue: "board:6",
        },
      ],
    },
  ],
  practice: (rand) => {
    const ml = rand.of([42.5, 43.5, 44.5, 46.5]);
    const stone = rand.of([240, 260, 280]);
    const part = rand.of([51, 52, 53, 54]);
    const small = rand.of([21.5, 22.5, 24.5]);
    const wash = rand.of([0.02, 0.03, 0.04]);
    const strength = rand.of([0.018, 0.019, 0.021]);
    return [
      number(
        `The oxalate of a sample uses ${ml} mL of 0.02 M permanganate. How many mg of CaO does the sample hold? (CaO = 56.08)`,
        ml * 2.804,
        "mg",
        `$0.02 \\times 5/2 \\times 56.08 = 2.804$ mg for each mL, so $${ml} \\times 2.804 = ${tidy(ml * 2.804)}$ mg.`,
      ),
      number(
        `And ${small} mL of 0.02 M permanganate, as mg of Ca? (Ca = 40.08)`,
        small * 2.004,
        "mg",
        `$${small} \\times 0.05 \\times 40.08 = ${tidy(small * 2.004)}$ mg.`,
      ),
      number(
        `${stone} mg of limestone hold ${tidy((stone * part) / 100)} mg of CaO. How many percent of the stone are $\\mathrm{CaCO_3}$? (100.09 and 56.08 g/mol)`,
        (part * 100.09) / 56.08,
        "%",
        `CaO is ${part}%. Times $100.09/56.08$ gives ${tidy((part * 100.09) / 56.08)}% of $\\mathrm{CaCO_3}$.`,
      ),
      number(
        `Your permanganate is ${strength} M. How many mg of Ca is 1 mL worth?`,
        strength * 100.2,
        "mg",
        `$${strength} \\times 5/2 \\times 40.08 = ${tidy(strength * 100.2, 3)}$ mg.`,
      ),
      number(
        `${wash} mmol of oxalate were not washed out of the paper. How many mg of CaO too much do you find?`,
        wash * 56.08,
        "mg",
        `Each oxalate is counted as one calcium: $${wash} \\times 56.08 = ${tidy(wash * 56.08, 2)}$ mg.`,
      ),
      order(
        rand,
        "From the stone to the number. In which order?",
        [
          "Dissolve in hydrochloric acid",
          "Add hot ammonium oxalate",
          "Drop in ammonia",
          "Let it stand, and filter",
          "Wash with cold water",
          "Dissolve in sulphuric acid",
          "Titrate hot with permanganate",
        ],
        "The solid can only form after the acid is weakened, and it has to be washed before it is dissolved again.",
      ),
      sort(
        rand,
        "Does this make the calcium too high or too low?",
        {
          "Too high": [
            "Oxalate is left in the filter paper",
            "Some magnesium has settled as well",
          ],
          "Too low": [
            "Too little ammonia, still quite acid",
            "Fine crystals run through the paper",
          ],
        },
        "More oxalate in the solid means more permanganate. Calcium that did not settle or got lost is missing.",
      ),
      choice(
        rand,
        "Why does ammonia come in so slowly, and hot?",
        [
          "So that few, big and clean crystals grow",
          "So that the ammonia does not evaporate",
          "So that calcium hydroxide settles",
          "So that permanganate reacts faster",
        ],
        "Each drop frees only a little oxalate. Then crystals grow, and new ones hardly form. Big ones filter well and hold less dirt.",
      ),
    ];
  },
  viva: [
    {
      ask: "Permanganate doesn't react with calcium. How can it measure it?",
      say: "Calcium is settled as calcium oxalate, with one oxalate for each calcium. The solid is dissolved in sulphuric acid, and permanganate counts the oxalic acid. We call it an indirect titration.",
    },
    {
      ask: "Why don't you dissolve the calcium oxalate in hydrochloric acid?",
      say: "Permanganate would oxidize the chloride to chlorine, and too much would be used. Sulphuric acid does not react with it.",
    },
    {
      ask: "Why is ammonia added slowly to a hot solution?",
      say: "The oxalate is set free slowly, so few big crystals grow. They are cleaner and don't run through the paper.",
    },
    {
      ask: "What does methyl red show?",
      say: "It turns from red to yellow at a pH of about 4.5 to 6. Then practically all of the calcium has settled.",
    },
    {
      ask: "Why should the solid not stand for hours?",
      say: "Magnesium oxalate stays dissolved for a while, but slowly settles on the calcium oxalate. Then the result is too high.",
    },
    {
      ask: "Why do you wash with cold water, and only with a little?",
      say: "Calcium oxalate dissolves a tiny bit, and more in warm water. But the extra oxalate has to go, because permanganate would count it.",
    },
    {
      ask: "How do you know that the washing is done?",
      say: "I test a few drops of the wash water with calcium chloride for oxalate, or with nitric acid and silver nitrate for chloride. They have to stay clear.",
    },
    {
      ask: "Why is the bromine water used, and what do you watch for?",
      say: "It oxidizes iron two plus to iron three plus. Bromine is toxic and burns, so I work under the hood with gloves and boil the rest away there.",
    },
    {
      ask: "What percentage of calcium oxide does pure calcium carbonate have?",
      say: "56.08 over 100.09, so 56.0 percent.",
    },
    {
      ask: "At what temperature do you titrate?",
      say: "At about 80 degrees, and never below 60, because the reaction of oxalic acid is slow when it is cold.",
    },
    {
      ask: "What do you do for safety?",
      say: "I wear goggles and gloves, and use bromine water, strong acid and ammonia only under the hood. Oxalate is poisonous, so I use a bulb and wash my hands. The hot flask I hold with a cloth.",
    },
  ],
};
export default lesson;
