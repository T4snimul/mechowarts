import {
  arrow,
  line,
  path,
  text,
  type Draw,
  type Look,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { inMath, money } from "./parts-economics";
import { costBox, fOrA } from "./parts-finance";

/** Metal cases: 200 made, 3 kg planned for each, at 40 Tk a kg. */
const bar = (
  x: number,
  top: number,
  name: string,
  cost: string,
  look: Look,
): Draw => [
  path(`M${x} 340V${top}h130V340z`, look),
  text(x + 65, 226, cost, look),
  text(x + 65, 370, name, look),
];

const lesson: Lesson = {
  id: "standard-costing",
  course: "Hum 2127",
  title: "Standard cost and material variance",
  topics: ["Standard costing", "Material cost variance"],
  asked:
    "In three of the ten finals we have, 2015, 2016 and 2025: a calculation of material and labour variances for 4 to 7 marks, and 3 marks for what a variance is or for management by exception.",
  recap: "write",
  stages: {
    bars: {
      label:
        "Two bars. The standard cost for 200 cases is 24,000 taka. The actual cost is 22,500 taka, so it is 1,500 lower.",
      draw: [
        line(40, 340, 640, 340),
        bar(100, 100, "standard", "24,000", { part: "standard" }),
        bar(330, 115, "actual", "22,500", { part: "actual", tone: "action" }),
        path("M236 100H630", { part: "gap", dashed: true, tone: "soft" }),
        path("M466 115H630", { part: "gap", dashed: true, tone: "soft" }),
        arrow(560, 48, 560, 97, { part: "gap" }),
        arrow(560, 167, 560, 118, { part: "gap" }),
        text(560, 192, "1,500", { part: "gap" }),
      ],
    },
    facts: {
      head: ["200 cases", "Standard", "Actual"],
      rows: [
        ["Steel for them", "600 kg", "750 kg"],
        ["Price of 1 kg", "40 Tk", "30 Tk"],
        ["Cost", "24,000 Tk", "22,500 Tk"],
      ],
    },
    boxes: {
      label:
        "Price upwards and kilograms to the right. The standard cost is a box of 600 kilograms by 40 taka. The actual cost is wider and lower: 750 kilograms by 30 taka. The strip between the two prices is the price variance, and the strip between the two quantities is the usage variance.",
      draw: costBox({ kg: 750, price: 30 }),
    },
    names: {
      head: ["", "Price part", "Amount part"],
      rows: [
        ["Material", "price variance", "usage variance"],
        ["Labour", "rate variance", "efficiency variance"],
        ["Overhead", "spending variance", "efficiency variance"],
      ],
    },
    who: {
      head: ["Variance", "Ask", "Maybe because"],
      rows: [
        ["Price", "buyer", "market, quality"],
        ["Usage", "workshop", "scrap, old tools"],
        ["Rate", "personnel", "overtime"],
        ["Efficiency", "workshop", "waiting, training"],
      ],
    },
    write: {
      steps: [
        "$SQ$ = units made × standard for one",
        "Price: $(SP - AP) \\times AQ$",
        "Usage: $(SQ - AQ) \\times SP$",
        "Plus is favourable, minus is adverse",
        "Check: sum $= SQ \\cdot SP - AQ \\cdot AP$",
      ],
    },
  },
  scenes: [
    {
      id: "standard",
      title: "Plan and reality",
      lines: [
        {
          say: "A workshop makes metal cases. Before it starts, it works out what one case should cost, with good but normal work. This is the standard cost.",
          cue: "bars:standard",
        },
        {
          say: "A case needs three kilograms of steel at forty taka. So two hundred cases should cost twenty-four thousand taka.",
          cue: "bars:standard",
          formula: "200 \\times 3 \\times 40 = 24{,}000",
        },
        {
          say: "In fact they cost twenty-two thousand five hundred. The difference between standard and actual cost is called a variance.",
          cue: "bars:standard,actual,gap",
          formula: "24{,}000 - 22{,}500 = 1{,}500",
        },
        {
          say: "Lower than the standard is favourable. Higher is adverse, or unfavourable. This one is favourable. So is everything fine?",
          cue: "bars:gap,actual",
          formula: "1{,}500 \\text{ F}",
        },
      ],
    },
    {
      id: "split",
      title: "Split it in two",
      lines: [
        {
          say: "Look closer. The steel was cheaper: thirty taka a kilogram. But it was poor steel, and they used seven hundred and fifty kilograms, not six hundred.",
          cue: "facts:2",
          formula: "",
        },
        {
          say: "Draw the cost as a box, with the kilograms to the right and the price upwards. The area is the cost.",
          cue: "boxes:standard",
          formula: "SQ \\times SP = 600 \\times 40",
        },
        {
          say: "First the price. Every kilogram that was bought cost ten taka less. So take the difference of the prices times the actual quantity.",
          cue: "boxes:price,actual",
          formula: "(40 - 30) \\times 750 = 7{,}500 \\text{ F}",
        },
        {
          say: "Then the usage. A hundred and fifty kilograms too many were used. Count them at the standard price, because the price has had its turn.",
          cue: "boxes:usage,standard",
          formula: "(600 - 750) \\times 40 = -6{,}000 \\;\\; \\text{(A)}",
        },
        {
          say: "Together they give the one thousand five hundred again. So a good price has hidden a lot of waste.",
          cue: "boxes:price,usage",
          formula: "7{,}500 - 6{,}000 = 1{,}500 \\text{ F}",
        },
      ],
      stop: {
        question:
          "The plan was 500 units with 2 kg each. 400 units were made, with 850 kg. What is the usage variance in kg?",
        say: "The plan was five hundred units, with two kilograms each. Four hundred units were made, with eight hundred and fifty kilograms. What is the usage variance in kilograms?",
        choices: [
          "150 kg, favourable",
          "50 kg, favourable",
          "150 kg, adverse",
          "50 kg, adverse",
        ],
        answer: 3,
        because:
          "400 units may use $400 \\times 2 = 800$ kg. They used 850. The 500 units of the plan don't matter, because they were never made.",
      },
    },
    {
      id: "labour",
      title: "Labour and overhead",
      lines: [
        {
          say: "Labour works in the same way. Hours take the place of kilograms, and the wage takes the place of the price.",
          cue: "names:2",
          formula: "(SR - AR) \\times AH",
        },
        {
          say: "The first is the rate variance, and the second is the efficiency variance. Only the names are new.",
          cue: "names:2",
          formula: "(SH - AH) \\times SR",
        },
        {
          say: "Variable overhead follows the labour hours. So it is the same once more, with a spending variance.",
          cue: "names:3",
          formula: "SR \\times AH - \\text{actual cost}",
        },
        {
          say: "One trap: when more material was bought than used, the price variance takes what was bought, and the usage variance what was used.",
          cue: "facts:3",
          formula: "AQ_{\\text{bought}} \\ne AQ_{\\text{used}}",
        },
      ],
      stop: {
        question:
          "Standard: 300 hours at 80 Tk. Actual: 320 hours at 75 Tk. What is the labour rate variance?",
        say: "The standard is three hundred hours at eighty taka. The actual work was three hundred and twenty hours at seventy-five taka. What is the labour rate variance?",
        choices: [
          "1,600 Tk favourable",
          "1,500 Tk favourable",
          "1,600 Tk adverse",
          "0 Tk, as both cost the same",
        ],
        answer: 0,
        because:
          "$(80 - 75) \\times 320 = 1{,}600$ Tk, with the actual hours. The wage was lower than planned, so it is favourable. The 20 extra hours give an adverse efficiency variance.",
      },
    },
    {
      id: "use",
      title: "What a manager does with it",
      lines: [
        {
          say: "A variance tells you whom to ask. The buyer answers for the price, and the workshop for the usage.",
          cue: "who:2",
        },
        {
          say: "Most costs come close to the plan. A manager looks only at the big variances, and leaves the rest alone. This is management by exception.",
          cue: "who:4",
        },
        {
          say: "Look at the big favourable ones too. Here the cheap steel was not a success at all.",
          cue: "boxes:price,usage",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "First the quantity that was allowed: the units really made, times the standard for one. Never use the planned units.",
          cue: "write:1",
        },
        {
          say: "The price variance takes the actual quantity.",
          cue: "write:2",
        },
        {
          say: "The usage variance takes the standard price.",
          cue: "write:3",
        },
        {
          say: "Always standard minus actual. Then plus is favourable and minus is adverse. Write the letter behind every number.",
          cue: "write:4",
        },
        {
          say: "Last, check the sum against the two total costs.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const planned = rand.of([500, 600]);
    const made = rand.of([400, 450]);
    const each = rand.of([2, 4]);
    const allowed = made * each;
    const off = rand.of([-60, -40, 50, 80]);
    const used = allowed + off;
    const standard = rand.of([25, 30, 50]);
    const step = rand.of([-4, -2, 3, 5]);
    const actual = standard + step;
    const byPrice = (standard - actual) * used;
    const byUse = (allowed - used) * standard;
    const total = byPrice + byUse;
    const hours = rand.of([240, 360]);
    const more = rand.of([-20, 30]);
    const wage = rand.of([80, 90]);
    const sign = (value: number) =>
      `${money(Math.abs(value))} Tk ${value > 0 ? "favourable" : "adverse"}`;
    const size = (value: number) => inMath(Math.abs(value));
    return [
      number(
        `The plan was ${planned} units, but ${made} were made. One unit should take ${each} kg. How many kg are allowed for the usage variance?`,
        allowed,
        "kg",
        `$${made} \\times ${each} = ${inMath(allowed)}$ kg. A standard for ${planned} units would compare the steel with work that nobody did.`,
        0.5,
      ),
      number(
        `The standard price is ${standard} Tk per kg. ${money(used)} kg were bought and used, at ${actual} Tk per kg. How big is the price variance, in Tk? Leave out the sign.`,
        Math.abs(byPrice),
        "Tk",
        `$(${standard} - ${actual}) \\times ${inMath(used)}$ gives $${size(byPrice)}$ Tk. The actual price is ${step > 0 ? "higher, so it is adverse" : "lower, so it is favourable"}.`,
        0.5,
      ),
      number(
        `${money(allowed)} kg were allowed for the units made, and ${money(used)} kg were used. The standard price is ${standard} Tk and the actual price ${actual} Tk per kg. How big is the usage variance, in Tk? Leave out the sign.`,
        Math.abs(byUse),
        "Tk",
        `$(${inMath(allowed)} - ${inMath(used)}) \\times ${standard}$ gives $${size(byUse)}$ Tk, ${off > 0 ? "adverse, because more was used" : "favourable, because less was used"}. The usage variance always takes the standard price.`,
        0.5,
      ),
      choice(
        rand,
        `The material price variance is ${sign(byPrice)}, and the usage variance is ${sign(byUse)}. What is the material cost variance?`,
        [
          sign(total),
          sign(-total),
          `${money(byPrice > 0 === byUse > 0 ? Math.abs(byPrice - byUse) : Math.abs(byPrice) + Math.abs(byUse))} Tk ${total > 0 ? "favourable" : "adverse"}`,
          "It can't be found without the actual cost",
        ],
        `Favourable counts as plus and adverse as minus, so the sum is ${total > 0 ? "" : "minus "}${money(Math.abs(total))} Tk. That is ${sign(total)}.`,
      ),
      number(
        `The units made should take ${hours} hours. They took ${hours + more} hours, and the standard wage is ${wage} Tk an hour. How big is the labour efficiency variance, in Tk? Leave out the sign.`,
        Math.abs(more) * wage,
        "Tk",
        `$(${hours} - ${hours + more}) \\times ${wage}$ gives $${size(more * wage)}$ Tk, ${more > 0 ? "adverse, because the work was slower" : "favourable, because the work was faster"}. It takes the standard wage, whatever was really paid.`,
        0.5,
      ),
      sort(
        rand,
        "Favourable or adverse?",
        {
          Favourable: [
            "The steel was cheaper than the standard",
            "The work took fewer hours than allowed",
          ],
          Adverse: [
            "More kg were used than allowed",
            "Overtime was paid above the standard wage",
          ],
        },
        "Whatever makes the actual cost lower than the standard is favourable. Whatever makes it higher is adverse.",
      ),
      order(
        rand,
        "Find the material variances. Put the steps in order.",
        [
          "Find the quantity allowed for the units really made",
          "Price variance: price difference times actual quantity",
          "Usage variance: quantity difference times standard price",
          "Check that both add up to standard cost less actual cost",
        ],
        "The allowed quantity comes first, because a wrong one spoils the usage variance and the check.",
      ),
    ];
  },
  written: [
    (rand) => {
      const made = rand.of([300, 400]);
      const planned = made + 100;
      const kg = 1000 * rand.of([1.6, 1.7]);
      const [sp, ap] = [15, rand.of([14, 17])];
      const sq = made * 5;
      const hours = made * 2 + rand.of([-30, 40]);
      const [sr, ar] = [70, 75];
      const list = {
        price: (sp - ap) * kg,
        use: (sq - kg) * sp,
        rate: (sr - ar) * hours,
        work: (made * 2 - hours) * sr,
      };
      const show = (value: number) => `${size(value)}$ Tk (${fOrA(value)})`;
      const size = (value: number) => inMath(Math.abs(value));
      return {
        ask: `One unit should take 5 kg of plastic at ${sp} Tk per kg and 2 hours of labour at ${sr} Tk per hour. The plan was ${planned} units, and ${made} were made. They took ${money(kg)} kg at ${ap} Tk per kg and ${money(hours)} hours at ${ar} Tk per hour. Find the material and labour variances.`,
        guide: [
          [
            1,
            `Allowed for ${made} units: $${made} \\times 5 = ${inMath(sq)}$ kg and $${made} \\times 2 = ${made * 2}$ hours`,
          ],
          [
            1,
            `Material price: $(${sp} - ${ap}) \\times ${inMath(kg)}$, that is $${show(list.price)}`,
          ],
          [
            1,
            `Material usage: $(${inMath(sq)} - ${inMath(kg)}) \\times ${sp}$, that is $${show(list.use)}`,
          ],
          [
            1,
            `Material cost: $${inMath(sq * sp)} - ${inMath(kg * ap)}$, that is $${show(sq * sp - kg * ap)}`,
          ],
          [
            1,
            `Labour rate: $(${sr} - ${ar}) \\times ${inMath(hours)}$, that is $${show(list.rate)}`,
          ],
          [
            1,
            `Labour efficiency: $(${made * 2} - ${inMath(hours)}) \\times ${sr}$, that is $${show(list.work)}`,
          ],
          [
            1,
            `Labour cost: $${inMath(made * 2 * sr)} - ${inMath(hours * ar)}$, that is $${show(made * 2 * sr - hours * ar)}`,
          ],
        ],
      };
    },
    () => ({
      ask: "What is a variance? Explain management by exception.",
      guide: [
        [
          1,
          "The difference between the standard cost and the actual cost of the same output. Favourable if the actual cost is lower, adverse if it is higher",
        ],
        [
          1,
          "Management by exception: managers look only at results that are far from the plan, and leave the normal ones to others",
        ],
        [
          1,
          "It saves their time. Limits are set before, such as 5% of the standard, and big favourable variances are checked too",
        ],
      ],
    }),
  ],
  past: {
    test: [],
    final: [
      "3a7cbe57-e570-438d-b2b5-85a79acc7a5e",
      "c123f713-69eb-40f3-96c4-0e149544b0f9",
      "4a91ef60-cc64-4549-bbba-e72aade0d2b7",
      "e8760370-2ccf-4935-9183-55b0181c3e4e",
      "f3a2a4b7-398a-4564-834d-5ee24125998f",
      "c7c6cc56-42e5-46cc-b4ac-5eadc8213e02",
    ],
  },
};
export default lesson;
