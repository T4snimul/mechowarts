import {
  dot,
  graph,
  line,
  path,
  placeIn,
  text,
  type Draw,
  type Graph,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { inMath, money, tidy } from "./parts-economics";
import { cashFlow, irr, npv, npvPlot, saw } from "./parts-finance";

const inPlot = placeIn(npvPlot);
const rate = irr(saw);

/** What has come back so far, year by year. */
const paid: Graph = { at: [110, 40, 460, 300], x: [0, 4.4], y: [-220, 110] };
const inPaid = placeIn(paid);
const totals = saw.map((_, year) =>
  saw.slice(0, year + 1).reduce((sum, flow) => sum + flow, 0),
);

const profile: Draw = [
  graph({
    ...npvPlot,
    xName: "rate, %",
    yName: "NPV",
    xMarks: [10, 20],
    curves: [{ f: (r) => npv(r, saw), part: "npv", tone: "action" }],
  }),
  dot(...inPlot(rate, 0), { part: "irr" }),
  text(inPlot(rate, 0)[0] + 12, inPlot(0, 26)[1], "IRR", {
    part: "irr",
    at: "start",
  }),
  path(`M${inPlot(rate, 0).join(" ")}L${inPlot(rate + 1.6, 18).join(" ")}`, {
    part: "irr",
  }),
  text(...inPlot(5, -13), "accept", { part: "yes" }),
  text(...inPlot(20, 13), "reject", { part: "no", tone: "soft" }),
];

const lesson: Lesson = {
  id: "rate-of-return",
  course: "Hum 2127",
  title: "Rate of return and payback",
  topics: ["Rate-of-return analysis"],
  asked:
    "In five of the ten finals we have, for 3 to 7 marks: what IRR, MARR and payback mean, how IRR differs from NPV, and the IRR of a table of cash flows.",
  recap: "write",
  stages: {
    saw: {
      label:
        "The cash flow diagram of a machine, in thousand taka. 200 go out in year zero, and 50, 90, 80 and 50 come in at the end of years one to four.",
      draw: cashFlow(saw),
    },
    back: {
      label:
        "The sum of all money so far, in thousand taka. It starts at minus 200, is minus 150 after one year and minus 60 after two, and crosses zero three quarters into year three.",
      draw: [
        graph({
          ...paid,
          xName: "year",
          yName: "sum",
          yMarks: [-200, -60],
          xMarks: [1, 3],
          curves: [],
        }),
        path(
          "M" +
            totals.map((sum, year) => inPaid(year, sum).join(" ")).join("L"),
          { part: "sum", tone: "action" },
        ),
        [0, 1, 2, 3, 4].map((year) =>
          dot(...inPaid(year, totals[year]), { part: "sum", tone: "action" }),
        ),
        path(`M110 ${inPaid(2, -60)[1]}H${inPaid(2, 0)[0]}`, {
          part: "left",
          dashed: true,
          tone: "soft",
        }),
        dot(...inPaid(2.75, 0), { part: "when" }),
        text(inPaid(2.75, 0)[0] - 4, inPaid(0, 34)[1], "2.75", {
          part: "when",
          at: "end",
        }),
      ],
    },
    curve: {
      label:
        "Net present value against the discount rate. It starts at seventy thousand taka for a rate of zero, falls, and crosses zero at 13.2 percent, which is the internal rate of return.",
      draw: profile,
    },
    near: {
      label:
        "The same curve seen from near. At twelve percent it is at plus 5.1, and at fourteen percent at minus 3.3. A straight line between the two points crosses zero at 13.2 percent.",
      draw: (() => {
        const close: Graph = {
          at: [90, 40, 470, 320],
          x: [11, 15],
          y: [-7, 11],
        };
        const at = placeIn(close);
        return [
          graph({
            ...close,
            yName: "NPV",
            curves: [
              { f: (r) => npv(r, saw), from: 11.2, part: "npv", tone: "soft" },
            ],
          }),
          line(...at(12, npv(12, saw)), ...at(14, npv(14, saw)), {
            part: "try",
            tone: "action",
          }),
          dot(...at(12, npv(12, saw)), { part: "try low" }),
          dot(...at(14, npv(14, saw)), { part: "try high" }),
          text(at(12, 0)[0] + 16, at(0, 6.4)[1], "+5.1", {
            part: "try low",
            at: "start",
          }),
          text(at(14, 0)[0] + 16, at(0, -2.6)[1], "−3.3", {
            part: "try high",
            at: "start",
          }),
          path(`M${at(12, npv(12, saw)).join(" ")}V${at(12, 0)[1]}`, {
            part: "try low",
            dashed: true,
          }),
          path(`M${at(14, npv(14, saw)).join(" ")}V${at(14, 0)[1]}`, {
            part: "try high",
            dashed: true,
          }),
          text(at(12, 0)[0], at(0, -1.4)[1], "12%", { part: "try low" }),
          text(at(14, 0)[0], at(0, 1.4)[1], "14%", { part: "try high" }),
          text(620, at(0, 0)[1] + 30, "rate", {}),
          dot(...at(rate, 0), { part: "irr", tone: "action" }),
        ];
      })(),
    },
    two: {
      head: ["", "A", "B", "B − A"],
      rows: [
        ["Pay now", "10", "100", "90"],
        ["Get in a year", "15", "125", "110"],
        ["IRR", "50%", "25%", "22%"],
        ["NPV at 10%", "3.6", "13.6", "10.0"],
      ],
    },
    extra: {
      label:
        "A cash flow diagram for one year. The extra money of the bigger project: 90 more go out now, and 110 more come in after a year.",
      draw: cashFlow([-90, 110], { from: 170, to: 510 }),
    },
    versus: {
      head: ["", "NPV", "IRR"],
      rows: [
        ["Tells", "taka", "percent"],
        ["Needs", "a rate first", "no rate"],
        ["Accept", "$\\ge 0$", "$\\ge$ MARR"],
        ["Of two", "the higher", "can mislead"],
        ["How many", "always one", "maybe two"],
      ],
    },
    write: {
      steps: [
        "Payback: full years $+ \\dfrac{\\text{still missing}}{\\text{next flow}}$",
        "IRR: the rate that makes NPV zero",
        "Two tries, NPV above and below zero",
        "$L + \\dfrac{N_L}{N_L - N_H}(H - L)$",
        "Accept if IRR $\\ge$ MARR",
        "Of two projects: the higher NPV",
      ],
    },
  },
  scenes: [
    {
      id: "payback",
      title: "When is it back?",
      lines: [
        {
          say: "You pay two hundred thousand taka for a machine, and it brings money for four years. When do you have your money back?",
          cue: "saw:out,in",
        },
        {
          say: "Add it up year by year. After two years, a hundred and forty have come back, and sixty are still missing.",
          cue: "back:sum,left",
          formula: "-200 + 50 + 90 = -60",
        },
        {
          say: "Year three brings eighty. So you need three quarters of that year. This time is the payback period.",
          cue: "back:when,sum",
          formula: "2 + \\dfrac{60}{80} = 2.75 \\text{ years}",
        },
        {
          say: "It's quick, and it shows how long your money is at risk. But it forgets the interest, and everything that comes later.",
          cue: "back:when",
        },
      ],
    },
    {
      id: "irr",
      title: "The rate it really earns",
      lines: [
        {
          say: "Now find the net present value of this machine, not for one rate, but for many. The higher the rate, the lower it gets.",
          cue: "curve:npv",
        },
        {
          say: "At one rate it is exactly zero. This is what the project really earns in a year: its internal rate of return.",
          cue: "curve:irr,npv",
          formula: "0 = -C_0 + \\sum \\dfrac{C_t}{(1 + IRR)^t}",
        },
        {
          say: "You can't solve this for the rate by hand. So try two rates: one with a value above zero, and one with a value below.",
          cue: "near:try,low,high,npv",
        },
        {
          say: "Then put a straight line between the two points, and see where it meets zero.",
          cue: "near:try,irr",
          formula: "IRR = L + \\dfrac{N_L}{N_L - N_H}(H - L)",
        },
        {
          say: "The lower value is negative, so taking it away makes the bottom bigger. Here you get thirteen point two percent.",
          cue: "near:irr,low,high",
          formula: "12 + \\dfrac{5.1}{5.1 + 3.3} \\times 2 = 13.2\\%",
        },
      ],
      stop: {
        question: "The NPV is +9 at 12% and −3 at 14%. What is the IRR, about?",
        say: "The net present value is plus nine at twelve percent, and minus three at fourteen percent. What is the internal rate of return, about?",
        choices: ["15.0%", "12.5%", "13.5%", "13.0%"],
        answer: 2,
        because:
          "$12 + \\dfrac{9}{9 + 3} \\times 2 = 13.5\\%$. With $9 - 3$ below, you get 15%. That can't be, because the NPV is already negative at 14%.",
      },
    },
    {
      id: "decide",
      title: "Accept or reject",
      lines: [
        {
          say: "The lowest rate that you accept is the MARR: the minimum attractive rate of return. Often it is what your capital costs.",
          cue: "curve:npv",
          formula: "\\text{accept if } IRR \\ge MARR",
        },
        {
          say: "On the left of the crossing the net present value is above zero, and there the internal rate is above yours. So both rules say the same.",
          cue: "curve:yes,npv,irr",
        },
        {
          say: "You can also bring all money to the last year. That is the net future value. It has the same sign, so it has the same rule.",
          cue: "curve:yes,no",
          formula: "NFV = NPV \\times (1 + r)^n",
        },
      ],
    },
    {
      id: "two",
      title: "One of two",
      lines: [
        {
          say: "Now you can have only one of two projects. The small one, A, turns ten into fifteen. The big one, B, turns a hundred into a hundred and twenty-five.",
          cue: "two:2",
        },
        {
          say: "By the internal rate, A is better. By the net present value, it is B. So which one is right?",
          cue: "two:4",
        },
        {
          say: "Look at the extra money only. B costs ninety more, and brings a hundred and ten more. So the extra money earns twenty-two percent.",
          cue: "extra:in,out",
          formula: "\\dfrac{110 - 90}{90} = 22\\%",
        },
        {
          say: "If your MARR is ten percent, that is worth it. So take B, the one with the higher net present value. This is incremental analysis.",
          cue: "extra:in,out",
          formula: "22\\% \\ge 10\\% \\;\\Rightarrow\\; B",
        },
        {
          say: "So one is an amount, and the other a rate. And when the signs of the flows change more than once, there can even be two rates.",
          cue: "versus:5",
          formula: "",
        },
      ],
      stop: {
        question:
          "Your MARR is 12%. The extra money of a bigger project would earn 8%. Which project do you take?",
        say: "Your MARR is twelve percent. The extra money of a bigger project would earn eight percent. Which project do you take?",
        choices: [
          "The bigger one, as 8% is still a gain",
          "The smaller one",
          "The one with the higher cost",
          "Neither, as 8% is too low",
        ],
        answer: 1,
        because:
          "The extra money earns less than it could earn elsewhere. So keep it, and take the smaller project, if that one passes the MARR itself.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "For the payback period, write the sum after every year. Stop where it turns positive.",
          cue: "write:1",
        },
        {
          say: "Define the internal rate with the word zero in it: the rate at which the net present value is zero.",
          cue: "write:2",
        },
        {
          say: "Show both tries in one table, side by side. Then the formula.",
          cue: "write:4",
        },
        {
          say: "Check it: the answer has to lie between your two rates.",
          cue: "write:4",
        },
        {
          say: "Then decide with the MARR. And between two projects, let the net present value decide.",
          cue: "write:6",
        },
      ],
    },
  ],
  practice: (rand) => {
    // Paid back inside a year, not at its end.
    const flows = rand.of([
      [-250, 80, 90, 100, 60],
      [-160, 50, 60, 80, 30],
      [-300, 100, 110, 120, 90],
      [-420, 150, 170, 200, 100],
    ]);
    const missing = -flows[0] - flows[1] - flows[2];
    const payback = 2 + missing / flows[3];
    const list = flows.slice(1).join(", ");
    const real = irr(flows);
    const low = Math.floor(real) - 1;
    const high = low + 3;
    const [above, below] = [npv(low, flows), npv(high, flows)].map((one) =>
      tidy(one, 1),
    );
    const between = low + (above / (above - below)) * 3;
    const put = rand.of([5000, 8000, 12000]);
    const [times, years] = rand.of([
      [2, 5],
      [3, 8],
      [2.5, 7],
      [4, 12],
    ]);
    const offer = 100 * (times ** (1 / years) - 1);
    const marr = rand.of([8, 10, 12]);
    return [
      number(
        `A machine costs ${-flows[0]} thousand Tk. It brings ${list} thousand Tk in years 1 to 4, evenly within each year. What is its payback period, in years?`,
        tidy(payback),
        "years",
        `After two years ${-flows[0]} − ${flows[1]} − ${flows[2]} = ${missing} are still missing. So $2 + \\dfrac{${missing}}{${flows[3]}} = ${tidy(payback)}$ years.`,
        1,
      ),
      number(
        `The NPV of a project is ${above} thousand Tk at ${low}% and ${below} thousand Tk at ${high}%. Find its IRR in percent, with a straight line between them. Give one decimal.`,
        tidy(between),
        "%",
        `$${low} + \\dfrac{${above}}{${above} + ${-below}} \\times 3 = ${tidy(between)}\\%$. Taking away a negative number adds it, so the bottom is ${tidy(above - below, 1)}.`,
        1,
      ),
      number(
        `You lend ${money(put)} Tk now, and get ${money(put * times)} Tk back after ${years} years, all at once. What is the IRR, in percent? Give one decimal.`,
        tidy(offer),
        "%",
        `$${inMath(put)}(1 + r)^{${years}} = ${inMath(put * times)}$, so $r = ${times}^{1/${years}} - 1 = ${tidy(offer)}\\%$. With one payment out and one in, you need no trying.`,
        1,
      ),
      choice(
        rand,
        `The IRR of a project is ${marr + 4}%, and your MARR is ${marr}%. What is its NPV at ${marr}%?`,
        [
          "Above zero",
          "Exactly zero",
          "Below zero",
          `${marr + 4}% of the price`,
        ],
        `The NPV is zero at ${marr + 4}% and falls with the rate. So at the lower rate of ${marr}% it is above zero. Both rules say: accept.`,
      ),
      choice(
        rand,
        "Two projects exclude each other. P has an IRR of 30% and an NPV of 8. Q has an IRR of 20% and an NPV of 15. Both NPVs are at your MARR. Which one do you take?",
        [
          "Q, because it adds more money",
          "P, because its rate is higher",
          "P, because it pays back first",
          "Neither, because the two rules disagree",
        ],
        "A high rate on a small amount can bring less than a lower rate on a big one. The NPV already counts the interest that you want.",
      ),
      sort(
        rand,
        "Does it take the time value of money into account?",
        {
          Yes: [
            "Net present value",
            "Internal rate of return",
            "Net future value",
          ],
          No: ["Payback period", "Average rate of return"],
        },
        "The first three move money along time with a rate. The simple payback and the average rate add taka of different years as if they were the same.",
      ),
      order(
        rand,
        "Find an IRR by trying. Put the steps in order.",
        [
          "Work out the NPV at a rate that you guess",
          "It is positive, so try a higher rate",
          "Go on until one NPV is above zero and one below",
          "Put a straight line between the two",
          "Compare the result with the MARR",
        ],
        "A higher rate makes the NPV smaller. So after a positive one you go up, and after a negative one you go down.",
      ),
    ];
  },
  written: [
    (rand) => {
      const marr = rand.of([10, 12]);
      const flows = rand.of([
        [-240, 70, 90, 100, 80],
        [-360, 110, 130, 150, 110],
      ]);
      const [low, high] = [14, 16];
      const [above, below] = [npv(low, flows), npv(high, flows)];
      const between = low + (above / (above - below)) * (high - low);
      const missing = -flows[0] - flows[1] - flows[2];
      const row = (percent: number) =>
        flows
          .slice(1)
          .map((flow, i) => tidy(flow / (1 + percent / 100) ** (i + 1), 1))
          .join(" + ");
      return {
        ask: `A machine costs ${-flows[0]} thousand Tk. It brings ${flows.slice(1).join(", ")} thousand Tk in years 1 to 4. Find its payback period and its IRR (try ${low}% and ${high}%). Your MARR is ${marr}%. Do you buy it?`,
        guide: [
          [
            2,
            `Payback: after two years ${missing} are missing, so $2 + \\dfrac{${missing}}{${flows[3]}} = ${tidy(2 + missing / flows[3])}$ years`,
          ],
          [
            1,
            `At ${low}%: $${row(low)} - ${-flows[0]} \\approx ${tidy(above, 1)}$`,
          ],
          [
            1,
            `At ${high}%: $${row(high)} - ${-flows[0]} \\approx ${tidy(below, 1)}$`,
          ],
          [
            2,
            `$IRR = ${low} + \\dfrac{${tidy(above, 1)}}{${tidy(above, 1)} + ${tidy(-below, 1)}} \\times ${high - low} \\approx ${tidy(between, 1)}\\%$`,
          ],
          [1, `It is above the MARR of ${marr}%, so buy it`],
        ],
        figure: {
          label: "The cash flow diagram of the machine, in thousand taka.",
          draw: cashFlow(flows),
        },
      };
    },
    () => ({
      ask: "What is the internal rate of return? Why is it important, and how does it differ from net present value?",
      guide: [
        [
          1,
          "It is the discount rate at which the net present value of a project is zero",
        ],
        [
          1,
          "It counts all cash flows and their time, and needs no rate from outside",
        ],
        [
          1,
          "It is one percentage that can be set beside the cost of a loan or the MARR: accept if $IRR \\ge MARR$",
        ],
        [
          2,
          "NPV is an amount in taka at a chosen rate. IRR is a rate, and says nothing about the size of the gain",
        ],
        [
          2,
          "For projects that exclude each other IRR can choose the wrong one, and when the signs change more than once there may be several. Then use NPV",
        ],
      ],
    }),
  ],
  past: {
    test: [],
    final: [
      "9437afa1-2bbf-4a08-9c4c-0bea8a99e3b2",
      "72ed28f9-80c4-463e-8be7-be9f7dfdf37a",
      "5c55ca57-5f67-4569-b521-f25435662bbe",
      "3787dc04-9417-413f-b408-679318b8fb35",
      "c62c28a7-c9c3-4fd3-9149-79a22d55a247",
      "8dccb269-766c-4f91-b6f0-cf0e7430508b",
    ],
  },
};
export default lesson;
