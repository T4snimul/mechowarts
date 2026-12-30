import {
  arrow,
  line,
  path,
  placeIn,
  text,
  type Draw,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { inMath, money, tidy } from "./parts-economics";
import { cvpChart, cvpPlot } from "./parts-finance";

/** Power adapters: 800 sold in a month, and 600 are needed to break even. */
const adapters = { price: 400, variable: 240, fixed: 96 };
const at = placeIn(cvpPlot);
const [evenX, evenY] = at(600, 240);
/** The direction of a line on the sheet that rises by `taka` a unit. */
const turn = (taka: number) => {
  const [x, y] = at(1000, taka);
  return Math.atan2(at(0, 0)[1] - y, x - at(0, 0)[0]);
};
const onArc = (taka: number) =>
  `${evenX + 92 * Math.cos(turn(taka))} ${evenY - 92 * Math.sin(turn(taka))}`;

const chart: Draw = [
  cvpChart(adapters),
  text(at(600, 0)[0], 372, "600", { part: "even", small: true }),
  text(76, evenY, "240", { part: "even", small: true, at: "end" }),
  text(...at(170, 296), "loss", { part: "loss" }),
  arrow(...at(170, 266), ...at(150, 106), { part: "loss" }),
  text(...at(925, 180), "profit", { part: "profit", tone: "action" }),
  arrow(...at(925, 206), ...at(925, 336), { part: "profit", tone: "action" }),
  arrow(at(600, 0)[0] + 60, 322, evenX + 3, 322, { part: "safe", only: true }),
  arrow(at(800, 0)[0] - 60, 322, at(800, 0)[0] - 3, 322, {
    part: "safe",
    only: true,
  }),
  line(evenX + 20, 322, at(800, 0)[0] - 20, 322, { part: "safe", only: true }),
  line(at(800, 0)[0], 344, ...at(800, 320), {
    part: "safe",
    only: true,
    dashed: true,
  }),
  text(at(800, 0)[0], 372, "800", { part: "safe", only: true, small: true }),
  path(`M${onArc(400)}A92 92 0 0 1 ${onArc(240)}`, {
    part: "angle",
    only: true,
    tone: "action",
  }),
  arrow(...at(480, 384), ...at(800, 300), {
    part: "angle",
    only: true,
    tone: "action",
  }),
  text(at(470, 0)[0], at(0, 384)[1], "angle", {
    part: "angle",
    only: true,
    tone: "action",
    at: "end",
  }),
];

/** The 400 Tk of one adapter. 1.5 units of the sheet for each taka. */
const unit: Draw = [
  path("M40 92V76H640V92", { part: "all" }),
  text(340, 48, "price of one unit: 400", { part: "all" }),
  path("M40 120h360v100H40z", { part: "variable" }),
  text(220, 153, "variable", { part: "variable" }),
  text(220, 189, "240", { part: "variable" }),
  path("M400 120h240v100H400z", { part: "margin", tone: "action" }),
  text(520, 153, "contribution", { part: "margin", tone: "action" }),
  text(520, 189, "160", { part: "margin", tone: "action" }),
  arrow(520, 226, 520, 280, { part: "margin", tone: "action" }),
  text(520, 306, "first the fixed cost,", { part: "margin", small: true }),
  text(520, 340, "then the profit", { part: "margin", small: true }),
];

const lesson: Lesson = {
  id: "cost-volume-profit",
  course: "Hum 2127",
  title: "Break-even and cost-volume-profit",
  topics: ["Cost-volume-profit analysis", "Break even analysis"],
  asked:
    "In eight of the ten finals we have, mostly as a problem of 6 to 10 marks with four to six parts, and with 2 or 3 marks for break-even point, margin of safety or operating leverage.",
  recap: "write",
  stages: {
    chart: {
      label:
        "The break-even chart. The fixed cost is a flat line at 96 thousand taka. The total cost starts there and rises. Sales start at zero and rise faster. They cross at 600 units and 240 thousand taka. Left of it is a loss, right of it a profit.",
      draw: chart,
    },
    unit: {
      label:
        "The price of one unit, 400 taka, in two parts: 240 of variable cost and 160 of contribution margin, which first pays the fixed cost and then becomes profit.",
      draw: unit,
    },
    statement: {
      head: ["800 units", "Tk", "%"],
      rows: [
        ["Sales", "320,000", "100"],
        ["− variable cost", "192,000", "60"],
        ["= contribution", "128,000", "40"],
        ["− fixed cost", "96,000", ""],
        ["= profit", "32,000", ""],
      ],
    },
    limits: {
      points: [
        "Cost and sales are straight lines",
        "Every cost is either fixed or variable",
        "Price and costs don't change",
        "All that is made is sold",
        "One product, or always the same mix",
      ],
    },
    write: {
      steps: [
        "CM $= P - V$, its ratio $\\text{CM}/P$",
        "BEP: $\\dfrac{FC}{\\text{CM}}$ units, or $\\dfrac{FC}{\\text{CM ratio}}$ Tk",
        "Target: $\\dfrac{FC + \\text{profit}}{\\text{CM}}$",
        "Margin of safety: sales − BEP sales",
        "DOL $= \\dfrac{\\text{contribution}}{\\text{profit}}$",
      ],
    },
  },
  scenes: [
    {
      id: "chart",
      title: "Where the profit starts",
      lines: [
        {
          say: "A company makes power adapters. Even if it makes none, it pays ninety-six thousand taka a month, for rent and salaries. This is the fixed cost.",
          cue: "chart:fixed",
        },
        {
          say: "Each adapter also needs parts and labour for two hundred and forty taka. So the total cost rises with every unit.",
          cue: "chart:cost,fixed",
        },
        {
          say: "It sells them for four hundred taka each. The sales start at zero, but they rise faster.",
          cue: "chart:sales",
        },
        {
          say: "Where the two lines cross, the sales just pay the total cost. No profit, no loss. This is the break-even point.",
          cue: "chart:even,sales,cost",
          formula: "\\text{sales} = \\text{total cost}",
        },
        {
          say: "On the left of it you lose money, and on the right you earn. The gap between the lines shows how much.",
          cue: "chart:loss,profit,sales,cost",
        },
      ],
    },
    {
      id: "margin",
      title: "The contribution margin",
      lines: [
        {
          say: "One more adapter brings four hundred taka and costs two hundred and forty. The hundred and sixty left are its contribution margin.",
          cue: "unit:all,variable,margin",
          formula: "CM = P - V = 160",
        },
        {
          say: "Every unit gives this amount to the fixed cost. So how many of them pay all of it? Six hundred.",
          cue: "unit:margin",
          formula:
            "\\dfrac{FC}{P - V} = \\dfrac{96{,}000}{160} = 600 \\text{ units}",
        },
        {
          say: "Without units, use the ratio. Of each taka of sales, forty percent is contribution.",
          cue: "unit:margin,all",
          formula: "\\text{CM ratio} = \\dfrac{160}{400} = 40\\%",
        },
        {
          say: "So the company breaks even at sales of two hundred and forty thousand taka. The total cost there is the same amount.",
          cue: "chart:even,sales,cost",
          formula: "\\dfrac{96{,}000}{0.4} = 240{,}000 \\text{ Tk}",
        },
      ],
      stop: {
        question:
          "Price 50 Tk, variable cost 30 Tk, fixed cost 40,000 Tk. How many units to break even?",
        say: "The price is fifty taka, the variable cost is thirty taka, and the fixed cost is forty thousand taka. How many units does it take to break even?",
        choices: ["800", "2,000", "1,333", "500"],
        answer: 1,
        because:
          "Each unit leaves $50 - 30 = 20$ Tk, and $40{,}000/20 = 2{,}000$. Dividing by the price gives 800, but then nobody pays for the parts.",
      },
    },
    {
      id: "safety",
      title: "How safe is it?",
      lines: [
        {
          say: "Now it sells eight hundred a month. Write a contribution statement: sales, less variable cost, less fixed cost.",
          cue: "statement:5",
          formula: "800 \\times 160 - 96{,}000 = 32{,}000",
        },
        {
          say: "Sales may fall by two hundred units before a loss begins. This is the margin of safety. It is a quarter of the sales.",
          cue: "chart:safe,even",
          formula: "\\dfrac{800 - 600}{800} = 25\\%",
        },
        {
          say: "Ten percent more sales give forty percent more profit, because the fixed cost stays. This factor is the degree of operating leverage.",
          cue: "statement:5",
          formula: "DOL = \\dfrac{CM}{\\text{profit}} = \\dfrac{128}{32} = 4",
        },
        {
          say: "And the angle between the lines at the crossing is the angle of incidence. The wider it is, the faster the profit grows after it.",
          cue: "chart:angle,sales,cost",
          formula: "",
        },
      ],
      stop: {
        question:
          "The degree of operating leverage is 5. Sales fall by 4%. What happens to the profit?",
        say: "The degree of operating leverage is five. Sales fall by four percent. What happens to the profit?",
        choices: [
          "It falls by 4%",
          "It falls by 0.8%",
          "It falls by 20%",
          "It rises by 20%",
        ],
        answer: 2,
        because:
          "The change is multiplied: $5 \\times 4\\% = 20\\%$. Leverage works in both directions, so a high one is a risk too.",
      },
    },
    {
      id: "what-if",
      title: "What if?",
      lines: [
        {
          say: "How many units give a profit of forty-eight thousand? Treat the profit like one more fixed cost.",
          cue: "write:3",
          formula: "\\dfrac{96{,}000 + 48{,}000}{160} = 900",
        },
        {
          say: "If the question gives a profit after tax, first go back to the profit before tax. Here the tax is twenty-five percent.",
          cue: "write:3",
          formula: "\\dfrac{36{,}000}{1 - 0.25} = 48{,}000",
        },
        {
          say: "If a price or a cost changes, start again from the contribution. With a price of four hundred and forty, it is two hundred.",
          cue: "unit:margin,all",
          formula: "\\dfrac{96{,}000}{440 - 240} = 480 \\text{ units}",
        },
        {
          say: "All of this needs some assumptions. Prices and costs stay the same, whatever happens. So it's a photo of one moment: a static analysis.",
          cue: "limits:5",
          formula: "",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Start with the contribution margin of one unit, and its ratio. Every other part uses them.",
          cue: "write:1",
        },
        {
          say: "Give the break-even point in units and in taka.",
          cue: "write:2",
        },
        {
          say: "For a target, add the profit to the fixed cost. After tax, first divide by one minus the tax rate.",
          cue: "write:3",
        },
        {
          say: "Then the margin of safety, in taka and in percent of the sales.",
          cue: "write:4",
        },
        {
          say: "And the leverage. Check it: leverage times the margin of safety is always one.",
          cue: "write:5",
          formula: "4 \\times 25\\% = 1",
        },
      ],
    },
  ],
  practice: (rand) => {
    const margin = rand.of([20, 25, 40]);
    const variable = rand.of([35, 60, 75]);
    const price = variable + margin;
    const even = rand.of([1200, 1500, 2400]);
    const fixed = margin * even;
    const more = rand.of([300, 500, 600]);
    const units = even + more;
    const part = rand.of([60, 70, 75]);
    const cost = rand.of([90000, 120000, 150000]);
    const tax = rand.of([20, 25, 40]);
    // Tidy units for the profit after tax.
    const extra = rand.of([400, 800]);
    const after = (margin * extra * (100 - tax)) / 100;
    const wanted = rand.of([1000, 2000]);
    const needed = variable + fixed / wanted;
    const lever = units / more;
    return [
      number(
        `A lamp sells for ${price} Tk. Its variable cost is ${variable} Tk, and the fixed cost is ${money(fixed)} Tk a month. How many lamps give the break-even point?`,
        even,
        "units",
        `Each lamp leaves $${price} - ${variable} = ${margin}$ Tk. So $${inMath(fixed)} / ${margin} = ${inMath(even)}$ units.`,
      ),
      number(
        `The variable cost of a company is ${part}% of its sales, and its fixed cost is ${money(cost)} Tk. At which sales does it break even, in Tk?`,
        tidy(cost / (1 - part / 100)),
        "Tk",
        `The CM ratio is $100 - ${part} = ${100 - part}\\%$. So $${inMath(cost)} / ${tidy(1 - part / 100)} = ${inMath(cost / (1 - part / 100))}$ Tk. Dividing by ${part}% is the usual mistake.`,
        0.5,
      ),
      number(
        `One unit has a contribution margin of ${margin} Tk, and the fixed cost is ${money(fixed)} Tk. The tax rate is ${tax}%. How many units give a profit of ${money(after)} Tk after tax?`,
        even + extra,
        "units",
        `Before tax: $${inMath(after)} / ${tidy(1 - tax / 100)} = ${inMath(margin * extra)}$ Tk. So $(${inMath(fixed)} + ${inMath(margin * extra)}) / ${margin} = ${inMath(even + extra)}$ units.`,
        0.5,
      ),
      number(
        `A company sells ${money(units)} units, and its break-even point is ${money(even)} units. What is its margin of safety, in percent of its sales? Give one decimal.`,
        tidy((100 * more) / units),
        "%",
        `$(${inMath(units)} - ${inMath(even)}) / ${inMath(units)} = ${tidy((100 * more) / units, 1)}\\%$. Divide by the sales, and never by the break-even point.`,
        1,
      ),
      number(
        `The contribution of a company is ${money(units * margin)} Tk and its fixed cost is ${money(fixed)} Tk. What is its degree of operating leverage? Give two decimals.`,
        tidy(lever),
        "",
        `The profit is $${inMath(units * margin)} - ${inMath(fixed)} = ${inMath(more * margin)}$ Tk. So $${inMath(units * margin)} / ${inMath(more * margin)} = ${tidy(lever)}$. When sales rise by 1%, the profit rises by ${tidy(lever)}%.`,
        1,
      ),
      number(
        `A unit has a variable cost of ${variable} Tk, and the fixed cost is ${money(fixed)} Tk. Which price makes the company break even at ${money(wanted)} units, in Tk?`,
        tidy(needed),
        "Tk",
        `Each unit has to give $${inMath(fixed)} / ${inMath(wanted)} = ${tidy(fixed / wanted)}$ Tk to the fixed cost. So the price is $${variable} + ${tidy(fixed / wanted)} = ${tidy(needed)}$ Tk.`,
        0.5,
      ),
      choice(
        rand,
        "The rent of a factory rises. Price and variable cost stay. What happens in the break-even chart?",
        [
          "The total cost line moves up, and the break-even point moves right",
          "The total cost line gets steeper, and the break-even point moves right",
          "The sales line moves down, and the break-even point moves left",
          "Nothing moves, as rent is not a cost of a unit",
        ],
        "Rent is a fixed cost, so the line starts higher but keeps its slope. A dearer part would make it steeper instead.",
      ),
      sort(
        rand,
        "Does it lower or raise the break-even point?",
        {
          Lower: ["A higher selling price", "Cheaper parts", "A lower rent"],
          Raise: ["More salaried staff", "A discount for all customers"],
        },
        "The point is $FC/(P - V)$. A bigger contribution or a smaller fixed cost lowers it.",
      ),
      order(
        rand,
        "Find the units for a target profit after tax. Put the steps in order.",
        [
          "Take the variable cost from the price of a unit",
          "Turn the profit after tax into profit before tax",
          "Add this profit to the fixed cost",
          "Divide the sum by the contribution of a unit",
        ],
        "The contribution pays the fixed cost, the tax and the profit. So the profit before tax goes into the formula.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [price, variable] = rand.of([
        [80, 52],
        [80, 60],
        [120, 90],
      ]);
      const margin = price - variable;
      const even = rand.of([3000, 4500]);
      const units = rand.of([5000, 6000]);
      const fixed = margin * even;
      const profit = margin * (units - even);
      const target = margin * (units + 500 - even);
      const share = tidy((100 * margin) / price);
      return {
        ask: `A company sells ${money(units)} units of one product in a month, at ${price} Tk each. The variable cost is ${variable} Tk a unit, and the fixed cost is ${money(fixed)} Tk. Find (i) the CM ratio and the variable cost ratio, (ii) the break-even point in units and in Tk, (iii) the margin of safety in Tk and in percent, (iv) the units for a profit of ${money(target)} Tk, and (v) the degree of operating leverage.`,
        guide: [
          [
            2,
            `CM $= ${price} - ${variable} = ${margin}$ Tk, CM ratio $= ${margin}/${price} = ${share}\\%$, variable cost ratio $= ${tidy(100 - share)}\\%$`,
          ],
          [
            2,
            `$${inMath(fixed)}/${margin} = ${inMath(even)}$ units, and $${inMath(even)} \\times ${price} = ${inMath(even * price)}$ Tk`,
          ],
          [
            2,
            `$${inMath(units * price)} - ${inMath(even * price)} = ${inMath((units - even) * price)}$ Tk, which is $${tidy((100 * (units - even)) / units, 1)}\\%$ of the sales`,
          ],
          [
            2,
            `$(${inMath(fixed)} + ${inMath(target)})/${margin} = ${inMath(units + 500)}$ units`,
          ],
          [
            2,
            `Contribution $${inMath(units * margin)}$ Tk, profit $${inMath(profit)}$ Tk, so DOL $= ${tidy(units / (units - even))}$`,
          ],
        ],
      };
    },
    () => ({
      ask: "What is the break-even point? Explain how to find it. Why is break-even analysis called static?",
      guide: [
        [
          1,
          "The level of sales at which total sales are equal to total cost, so there is neither profit nor loss",
        ],
        [
          1,
          "By formula: $\\dfrac{FC}{P - V}$ in units, $\\dfrac{FC}{\\text{CM ratio}}$ in taka",
        ],
        [
          2,
          "By the chart: draw the fixed cost, the total cost and the sales. The crossing is the point, with the loss on its left and the profit on its right",
        ],
        [
          2,
          "It takes price, variable cost, fixed cost and product mix as constant, and all output as sold. When they change with time, the point moves, and the analysis has to be done again",
        ],
      ],
      figure: {
        label: "The break-even chart.",
        draw: cvpChart(adapters),
      },
    }),
  ],
  past: {
    test: [],
    final: [
      "be7b9ca1-846c-417f-9646-d14bec65397d",
      "2954f7f5-ef02-4330-8620-7abcfc8758a1",
      "2fc749a7-981c-483f-9ba2-7e6f94cc1b89",
      "3c67cbd0-fb15-4418-9a8b-43dd165c6879",
      "bf00b4a8-7c18-4309-8074-b8be2a1c35ca",
      "3f7570dc-9af5-442d-92e2-a46ad3683157",
    ],
  },
};
export default lesson;
