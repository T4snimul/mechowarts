import {
  dot,
  graph,
  line,
  path,
  placeIn,
  text,
  type Graph,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { tidy } from "./parts-economics";
import { cashFlow, irr, npv, series } from "./parts-finance";

/** A welding robot, in thousand taka: 143 a year, and 100 more at the end. */
const robot = [-500, 143, 143, 143, 143, 243];
/** Its net present value at 12 percent when the yearly cash changes by x %. */
const changed = (x: number) =>
  npv(12, [-500, ...robot.slice(1).map((flow) => flow + 1.43 * x)]);
const zero = (-100 * npv(12, robot)) / (143 * series(12, 5));

const risk: Graph = { at: [90, 40, 480, 310], x: [-32, 32], y: [-130, 240] };
const inRisk = placeIn(risk);

const age: Graph = { at: [80, 40, 440, 306], x: [0, 9], y: [0, 135] };
const inAge = placeIn(age);
const yearly = (n: number) => 120 / n + 7.5 * n;

const lesson: Lesson = {
  id: "project-cash-flow",
  course: "Hum 2127",
  title: "Cash flow, risk and replacement",
  topics: [
    "Project cash flow analysis",
    "Risk analysis",
    "Replacement decisions",
  ],
  asked:
    "In five of the ten finals we have, for 2 to 4 marks: kinds of investment decisions, screening against preference, the criteria for a project, and once all criteria for one table. Risk and replacement were never asked, so they are short here.",
  recap: "write",
  stages: {
    kinds: {
      head: ["Decision", "Example"],
      rows: [
        ["Replace", "a new motor for the old one"],
        ["Expand", "a second production line"],
        ["Save cost", "a robot that cuts wages"],
        ["Choose", "machine A or machine B"],
        ["Lease or buy", "rent a truck, or own it"],
      ],
    },
    two: {
      head: ["Screening", "Preference"],
      rows: [
        ["Is it good enough?", "Which one is best?"],
        ["one project against a limit", "good projects against each other"],
        ["such as NPV $\\ge 0$", "rank them by NPV"],
        ["comes first", "comes second"],
      ],
    },
    start: {
      head: ["Year 0", "Thousand Tk"],
      rows: [
        ["Price of the robot", "450"],
        ["Transport and fitting", "30"],
        ["More stock (working capital)", "20"],
        ["Together", "500"],
      ],
    },
    year: {
      head: ["Each year", "Thousand Tk"],
      rows: [
        ["Savings − running costs", "170"],
        ["− depreciation", "80"],
        ["= taxable profit", "90"],
        ["− tax, 30%", "27"],
        ["= profit after tax", "63"],
        ["+ depreciation = cash", "143"],
      ],
    },
    flow: {
      label:
        "The cash flow diagram of the robot, in thousand taka. 500 go out in year zero. 143 come in at the end of years one to four, and 243 in year five.",
      draw: cashFlow(robot),
    },
    judge: {
      head: ["Criterion", "Here", "Time value?"],
      rows: [
        ["Payback period", "3.5 years", "no"],
        ["Average rate of return", "12.6%", "no"],
        ["NPV at 12%", "72", "yes"],
        ["IRR", "17.3%", "yes"],
        ["Benefit-cost ratio", "1.14", "yes"],
      ],
    },
    risk: {
      label:
        "Net present value against the change of the yearly cash flow. It is a rising straight line. With no change it is 72 thousand taka, and it reaches zero when the yearly cash is 14 percent lower.",
      draw: [
        graph({
          ...risk,
          yName: "NPV",
          xMarks: [[28, "+28%"]],
          curves: [{ f: changed, part: "line", tone: "action" }],
        }),
        dot(...inRisk(0, changed(0)), { part: "plan" }),
        text(inRisk(0, 0)[0] + 24, inRisk(0, 58)[1], "72, as planned", {
          part: "plan",
          at: "start",
        }),
        dot(...inRisk(zero, 0), { part: "zero" }),
        text(inRisk(zero, 0)[0] - 6, inRisk(0, 26)[1], "−14%", {
          part: "zero",
          at: "end",
        }),
        text(330, 396, "change of the yearly cash", { small: true }),
      ],
    },
    age: {
      label:
        "Cost for one year against the years a machine is kept. The price spread over the years falls, and the running cost rises. Their sum is a curve like the letter U, with its lowest point at four years.",
      draw: [
        graph({
          ...age,
          xName: "years kept",
          yName: "cost of a year",
          xMarks: [4],
          curves: [
            { f: (n) => 120 / n, from: 1, part: "price" },
            { f: (n) => 7.5 * n, from: 0.4, part: "run" },
            { f: yearly, from: 1.02, part: "sum", tone: "action" },
          ],
        }),
        text(...inAge(9.15, 14), "price", { part: "price", at: "start" }),
        text(...inAge(9.15, 60), "running", { part: "run", at: "start" }),
        text(...inAge(9.15, 86), "sum", {
          part: "sum",
          tone: "action",
          at: "start",
        }),
        dot(...inAge(4, 60), { part: "best" }),
        path(`M${inAge(4, 60).join(" ")}V${inAge(4, 0)[1]}`, {
          part: "best",
          dashed: true,
        }),
      ],
    },
    versus: {
      label:
        "Two bars for the cost of one year, in thousand taka. The old machine costs 114, of which 24 are its value today, spread over the years, and 90 its running. The new one costs 89, of which 49 are its price, spread over the years, and 40 its running.",
      draw: [
        line(50, 340, 630, 340),
        path("M70 340V286h100V340z", { part: "old kept" }),
        path("M70 286V84h100V286z", { part: "old" }),
        text(186, 313, "24 value", { part: "old kept", at: "start" }),
        text(186, 185, "90 running", { part: "old", at: "start" }),
        text(120, 370, "old", { part: "old kept" }),
        text(120, 54, "114", { part: "old" }),
        path("M400 340V230h100V340z", { part: "new", tone: "action" }),
        path("M400 230V140h100V230z", { part: "new", tone: "action" }),
        text(516, 285, "49 price", {
          part: "new",
          tone: "action",
          at: "start",
        }),
        text(516, 185, "40 running", {
          part: "new",
          tone: "action",
          at: "start",
        }),
        text(450, 370, "new", { part: "new", tone: "action" }),
        text(450, 110, "89", { part: "new", tone: "action" }),
      ],
    },
    write: {
      steps: [
        "Year 0: price, fitting, working capital",
        "Each year: profit after tax + depreciation",
        "Last year: add salvage and working capital",
        "Leave out what is spent already",
        "Judge: payback, average rate, NPV, IRR, BCR",
        "Risk: change one number, see the NPV",
      ],
    },
  },
  scenes: [
    {
      id: "kinds",
      title: "Which decisions?",
      lines: [
        {
          say: "Capital budgeting means planning the big, long investments of a company. There are a few typical ones, such as replacing a machine or growing.",
          cue: "kinds:5",
        },
        {
          say: "First comes a screening decision. Is this project good enough? It has to pass a limit, such as a net present value of zero.",
          cue: "two:4",
          formula: "\\text{screening: yes or no}",
        },
        {
          say: "Often more than one project passes, but the money is not enough for all. Then a preference decision puts them in order.",
          cue: "two:4",
          formula: "\\text{preference: which one}",
        },
      ],
      stop: {
        question:
          "Four robots pass the limit of 12%. The company compares them, because it can buy only one. What kind of decision is this?",
        say: "Four robots pass the limit of twelve percent. The company compares them, because it can buy only one. What kind of decision is this?",
        choices: [
          "A screening decision",
          "A replacement decision",
          "A preference decision",
          "A financing decision",
        ],
        answer: 2,
        because:
          "The screening is already done: all four are good enough. Now they compete with each other.",
      },
    },
    {
      id: "cash",
      title: "Build the cash flow",
      lines: [
        {
          say: "Take a welding robot. In year zero you pay its price, its transport and fitting, and some more stock to work with.",
          cue: "start:4",
          formula: "450 + 30 + 20 = 500",
        },
        {
          say: "Stock and cash that lie in the business are called working capital. You get them back when the project ends.",
          cue: "start:3",
        },
        {
          say: "Then the years. It saves a hundred and seventy a year. Take off the depreciation, find the tax, and take that off too.",
          cue: "year:5",
          formula: "0.3 \\times (170 - 80) = 27",
        },
        {
          say: "Profit is not yet cash. Depreciation was never paid to anybody, so add it back.",
          cue: "year:6",
          formula: "63 + 80 = 143",
        },
        {
          say: "In the last year, the robot is sold for eighty, and the working capital of twenty comes back. So year five has a hundred more.",
          cue: "flow:y5",
          formula: "143 + 80 + 20 = 243",
        },
        {
          say: "Now judge it. With all these criteria it is a good project. Only the last three count the time value of money.",
          cue: "judge:5",
          formula: "",
        },
      ],
      stop: {
        question:
          "Last year the company paid 25,000 Tk for a study about this robot. Where does this amount go in the cash flow?",
        say: "Last year the company paid twenty-five thousand taka for a study about this robot. Where does this amount go in the cash flow?",
        choices: [
          "In year 0, with a minus",
          "Nowhere",
          "In year 1, with a minus",
          "Spread over the life of the robot",
        ],
        answer: 1,
        because:
          "It is spent, whether you buy the robot or not. Such a sunk cost can't change any more, so it can't decide anything.",
      },
    },
    {
      id: "risk",
      title: "What if we are wrong?",
      lines: [
        {
          say: "All these numbers are guesses about the future. So ask how wrong they may be. Change one of them, and look at the net present value.",
          cue: "risk:line,plan",
        },
        {
          say: "If the yearly cash is fourteen percent lower than planned, the net present value is zero. This is called sensitivity analysis.",
          cue: "risk:zero,line",
        },
        {
          say: "You can also give each case a chance. Say sixty percent for the plan, and forty percent for a bad case with minus thirty-one.",
          cue: "risk:plan,line",
          formula: "0.6 \\times 72 + 0.4 \\times (-31) = 31",
        },
        {
          say: "The sum is the expected value. It is still above zero, but now you know that you can lose.",
          cue: "risk:plan,line,zero",
          formula: "E = \\sum p \\times NPV",
        },
      ],
    },
    {
      id: "replace",
      title: "When to replace a machine",
      lines: [
        {
          say: "The longer you keep a machine, the less of its price falls on each year. But repairs and power cost more and more.",
          cue: "age:price,run",
        },
        {
          say: "The sum of both has a lowest point. This is the economic life: the best time to change it.",
          cue: "age:sum,best",
        },
        {
          say: "To compare an old machine with a new one, find the cost of one year for each. The old one costs you what you could sell it for today.",
          cue: "versus:old,kept,new",
          formula:
            "\\dfrac{\\text{value today}}{\\text{annuity factor}} + \\text{running}",
        },
        {
          say: "What you once paid for it does not count. It is gone. Here a year with the new machine is cheaper, so replace the old one.",
          cue: "versus:new,old,kept",
          formula: "89 < 114 \\;\\Rightarrow\\; \\text{replace}",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Write the cash flow in three parts: the start, the years, and the end.",
          cue: "write:3",
        },
        {
          say: "Take only what changes because of the project. Money spent before is out.",
          cue: "write:4",
        },
        {
          say: "Name the criteria in two groups: those without the time value of money, and those with it.",
          cue: "write:5",
        },
        {
          say: "Screening asks if a project is good enough. Preference asks which one is best.",
          cue: "two:4",
        },
        {
          say: "And one sentence about risk: which number may change, and how much, before the project fails.",
          cue: "write:6",
        },
      ],
    },
  ],
  practice: (rand) => {
    const income = rand.of([200, 250, 300]);
    const run = rand.of([60, 80]);
    const wear = rand.of([40, 60]);
    const share = rand.of([20, 25, 30]);
    const tax = ((income - run - wear) * share) / 100;
    const price = rand.of([380, 520, 640]);
    const fit = rand.of([20, 35]);
    const stock = rand.of([15, 40]);
    const study = rand.of([12, 18]);
    const usual = rand.of([110, 135, 160]);
    const scrap = rand.of([50, 70]);
    const chance = rand.of([60, 70, 75]);
    const good = rand.of([80, 120]);
    const bad = rand.of([40, 60]);
    const expected = (chance * good - (100 - chance) * bad) / 100;
    const best = rand.of([3, 4, 5]);
    const grow = rand.of([6, 10]);
    const cost = grow * best * best;
    const at = (n: number) => cost / n + grow * n;
    return [
      number(
        `A project saves ${income} thousand Tk a year and has running costs of ${run} thousand Tk. Its depreciation is ${wear} thousand Tk and the tax rate is ${share}%. What is its cash flow after tax in one year, in thousand Tk?`,
        tidy(income - run - tax),
        "thousand Tk",
        `Tax: $${tidy(share / 100)} \\times (${income} - ${run} - ${wear}) = ${tidy(tax)}$. Profit after tax: ${tidy(income - run - wear - tax)}. Add the depreciation back: $${tidy(income - run - wear - tax)} + ${wear} = ${tidy(income - run - tax)}$ thousand Tk.`,
        1,
      ),
      number(
        `A machine costs ${price} thousand Tk, its fitting ${fit}, and the project needs ${stock} of working capital. A study last year cost ${study}. How much goes out in year 0, in thousand Tk?`,
        price + fit + stock,
        "thousand Tk",
        `$${price} + ${fit} + ${stock} = ${price + fit + stock}$ thousand Tk. The study is a sunk cost: it is paid, whatever you decide now.`,
        0.5,
      ),
      number(
        `A project brings ${usual} thousand Tk of cash every year. At the end of its last year, the machine is sold for ${scrap} thousand Tk, its book value, and ${stock} thousand Tk of working capital come back. What is the cash flow of the last year, in thousand Tk?`,
        usual + scrap + stock,
        "thousand Tk",
        `$${usual} + ${scrap} + ${stock} = ${usual + scrap + stock}$ thousand Tk. All of it gets the discount factor of the last year. Sold at its book value, the machine makes no profit, so there is no extra tax.`,
        0.5,
      ),
      number(
        `The NPV of a project is +${good} lakh Tk with a chance of ${chance}%, and −${bad} lakh Tk with a chance of ${100 - chance}%. What is its expected NPV, in lakh Tk?`,
        tidy(expected),
        "lakh Tk",
        `$${chance / 100} \\times ${good} - ${(100 - chance) / 100} \\times ${bad} = ${tidy(expected)}$ lakh Tk. You add the cases by their chances, and the loss keeps its minus.`,
      ),
      sort(
        rand,
        "You want to replace an old lathe. Does it count in this decision?",
        {
          "It counts": [
            "What the old lathe can be sold for today",
            "The power that the new one needs",
            "The rent you could get for the space it frees",
          ],
          "Leave it out": [
            "What the old lathe cost six years ago",
            "The repair that was paid last month",
          ],
        },
        "Only money that still changes with the decision counts. What is paid already is a sunk cost.",
      ),
      choice(
        rand,
        `A machine costs ${cost} thousand Tk and is worth nothing later. Kept for $n$ years, its running cost is ${grow}$n$ thousand Tk a year on average. Leave out the interest. How long should it be kept?`,
        [
          `${best} years`,
          `${best - 1} years`,
          `${best + 1} years`,
          `${best + 3} years`,
        ],
        `One year costs $\\dfrac{${cost}}{n} + ${grow}n$. For ${best - 1}, ${best} and ${best + 1} years that is ${tidy(at(best - 1), 1)}, ${tidy(at(best), 1)} and ${tidy(at(best + 1), 1)} thousand Tk. The lowest one is the economic life.`,
      ),
      order(
        rand,
        "From an idea to a decision. Put the steps in order.",
        [
          "Estimate the cash flow of every year",
          "Bring them to today with the discount rate",
          "Screen: drop the projects with an NPV below zero",
          "Prefer: rank those that are left",
          "Check what happens if the estimates are wrong",
        ],
        "Screening comes before preference, because only good projects are worth ranking. Before the money is spent, test the winner.",
      ),
    ];
  },
  written: [
    (rand) => {
      const flows = rand.of([
        [-300, 80, 90, 100, 110, 100],
        [-350, 90, 110, 120, 120, 110],
      ]);
      const cost = -flows[0];
      const sum = flows.slice(1).reduce((all, flow) => all + flow, 0);
      const wear = cost / 5;
      const average = sum / 5 - wear;
      const missing = cost - flows[1] - flows[2] - flows[3];
      const value = npv(12, flows);
      const real = irr(flows);
      return {
        ask: `A machine costs ${cost} thousand Tk, lasts five years and has no salvage value. It brings ${flows.slice(1).join(", ")} thousand Tk in years 1 to 5. Find (i) the payback period, (ii) the average rate of return, (iii) the NPV at 12% and (iv) the IRR.`,
        guide: [
          [
            1,
            `Payback: ${missing} are missing after three years, so $3 + \\dfrac{${missing}}{${flows[4]}} = ${tidy(3 + missing / flows[4])}$ years`,
          ],
          [
            1,
            `Average profit: $\\dfrac{${sum}}{5} - \\dfrac{${cost}}{5} = ${tidy(average)}$, so $\\dfrac{${tidy(average)}}{${cost}} = ${tidy((100 * average) / cost, 1)}\\%$. Some books divide by the average investment, so write which one you use`,
          ],
          [
            1,
            `$NPV = ${flows
              .slice(1)
              .map((flow, i) => tidy(flow / 1.12 ** (i + 1), 1))
              .join(" + ")} - ${cost} \\approx ${tidy(value, 1)}$ thousand Tk`,
          ],
          [
            1,
            `At ${Math.floor(real)}% the NPV is ${tidy(npv(Math.floor(real), flows), 1)} and at ${Math.floor(real) + 1}% it is ${tidy(npv(Math.floor(real) + 1, flows), 1)}, so $IRR \\approx ${tidy(real, 1)}\\%$`,
          ],
        ],
        figure: {
          label: "The cash flow diagram of the machine, in thousand taka.",
          draw: cashFlow(flows),
        },
      };
    },
    () => ({
      ask: "What kinds of business decisions need capital budgeting? What is the difference between a screening and a preference decision?",
      guide: [
        [
          1,
          "Replacing equipment, expanding, saving cost, choosing between machines, lease or buy: a lot of money now for a return over years",
        ],
        [
          1,
          "Screening: does one project pass the limit, such as $NPV \\ge 0$ or $IRR \\ge$ MARR?",
        ],
        [
          1,
          "Preference: which of several projects that passed comes first? It comes after screening",
        ],
      ],
    }),
  ],
  past: {
    test: [],
    final: [
      "046cc372-658b-4e32-945c-ba3d1fb6ee4b",
      "5a85c372-9b83-41d2-bb86-c08b7df5a837",
      "f749939f-8a73-4fb3-998d-435f29cd5869",
      "77453cff-a652-4fd2-8ff4-11134391ac74",
    ],
  },
};
export default lesson;
