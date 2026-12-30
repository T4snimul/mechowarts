import { box, chain, line, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { inMath, money, tidy, totals } from "./parts-economics";

/** The basket as a stack: bus rides, eggs and rice, in taka. */
const stack = (x: number, [bus, eggs, rice]: number[], part: string) => {
  const y = (taka: number) => 330 - taka * 0.115;
  return [
    box(x, y(bus), 160, bus * 0.115, "bus", { part }),
    box(x, y(bus + eggs), 160, eggs * 0.115, "eggs", {
      part,
      tone: part === "now" ? "action" : "ink",
    }),
    box(x, y(bus + eggs + rice), 160, rice * 0.115, "rice", {
      part,
      tone: part === "now" ? "action" : "ink",
    }),
  ];
};

const lesson: Lesson = {
  id: "inflation-control",
  course: "Hum 2127",
  title: "Price index, effects and cures of inflation",
  topics: ["Inflation"],
  asked:
    "In five of the ten finals we have: finding the inflation rate (2 to 5 marks), its effects (6), when it is good (2 to 3) and how to control it (4). The class test of 2026 asked about it too.",
  recap: "write",
  stages: {
    basket: {
      head: ["In a month", "Base year", "Now"],
      rows: [
        ["10 kg rice", "600 Tk", "720 Tk"],
        ["40 eggs", "400 Tk", "480 Tk"],
        ["50 bus rides", "1000 Tk", "1000 Tk"],
        ["**All**", "**2000 Tk**", "**2200 Tk**"],
      ],
    },
    bars: {
      label:
        "The basket as two stacks of rice, eggs and bus rides. In the base year it is one hundred, and now one hundred and ten. Rice and eggs have grown, the bus has not.",
      draw: [
        line(60, 330, 620, 330),
        stack(140, [1000, 400, 600], "base"),
        text(220, 362, "base year", { part: "base" }),
        text(220, 72, "100", { part: "base" }),
        stack(380, [1000, 480, 720], "now"),
        text(460, 362, "now", { part: "now" }),
        text(460, 48, "110", { part: "now", tone: "action" }),
      ],
    },
    chain: {
      label:
        "Higher interest makes loans dearer, so there is less spending, and prices calm down.",
      draw: chain(
        [
          ["interest", "up"],
          ["fewer", "loans"],
          ["less", "spending"],
          ["prices", "calm"],
        ],
        { gap: 34 },
      ),
    },
    real: {
      head: ["", "Last year", "This year"],
      rows: [
        ["Pay", "20,000 Tk", "21,600 Tk"],
        ["CPI", "100", "120"],
        ["Real pay", "20,000 Tk", "18,000 Tk"],
      ],
    },
    who: {
      head: ["Loses", "Gains"],
      rows: [
        ["fixed salaries and pensions", "sellers with full stores"],
        ["people with cash savings", "people who owe money"],
        ["lenders", "owners of land and gold"],
        ["exporters: their goods get dear", "the state: its debt melts"],
      ],
    },
    mild: {
      points: [
        "Sellers earn a little more, so they invest and hire",
        "People buy now, and do not wait for lower prices",
        "Old loans get easier to pay back",
        "Best when workers and machines still lie idle",
      ],
    },
    cool: {
      label:
        "Cooling an economy down. Total demand moves back to the left, from AD one to AD two. The price level falls from P one to P two, and output falls too.",
      draw: totals("back"),
    },
    cures: {
      head: ["Who", "What to do"],
      rows: [
        ["Central bank (monetary)", "higher interest, fewer loans, sell bonds"],
        ["Government (fiscal)", "spend less, tax more, borrow less"],
        ["Supply", "grow and import more, stop hoarding"],
        ["Direct control", "price limits, rationing, wage agreements"],
      ],
    },
    fiscal: {
      head: ["For it", "Against it"],
      rows: [
        ["cuts demand directly", "a budget takes months"],
        ["can spare the poor", "higher taxes are not liked"],
        ["works with the central bank", "salaries and debt can't be cut"],
        ["good against demand-pull", "no cure for dear oil"],
      ],
    },
    write: {
      steps: [
        "$\\text{rate} = \\dfrac{CPI_2 - CPI_1}{CPI_1} \\times 100$",
        "Effects: who loses, who gains, and the whole country",
        "Mild inflation can help: say when",
        "Cures: monetary, fiscal, supply. Two measures each",
        "Name the cause first, then choose the cure",
      ],
    },
  },
  scenes: [
    {
      id: "basket",
      title: "One number for all prices",
      lines: [
        {
          say: "Rice and eggs got dearer, the bus did not. How much did prices rise in total?",
          cue: "basket:3",
        },
        {
          say: "Take a basket: what a normal family buys in a month. The amounts stay the same, only the prices change. These numbers are invented.",
          cue: "basket:3",
        },
        {
          say: "The basket cost two thousand taka in the base year, and now it costs two thousand two hundred.",
          cue: "basket:4",
        },
        {
          say: "The consumer price index sets the base year to a hundred. So now it is a hundred and ten.",
          cue: "bars:base,now",
          formula: "CPI = \\dfrac{2200}{2000} \\times 100 = 110",
        },
        {
          say: "Inflation is the change of this index, divided by the old index.",
          cue: "bars:now",
          formula: "\\text{rate} = \\dfrac{CPI_2 - CPI_1}{CPI_1} \\times 100",
        },
      ],
      stop: {
        question:
          "The CPI goes from 160 to 172 in a year. How high is the inflation?",
        say: "The consumer price index goes from one hundred and sixty to one hundred and seventy-two in a year. How high is the inflation?",
        choices: ["12%", "7.5%", "72%", "7.0%"],
        answer: 1,
        because:
          "$12/160 = 7.5\\%$. The 12 is only a number of points. And 72% is the rise since the base year.",
      },
    },
    {
      id: "real",
      title: "More pay, but poorer",
      lines: [
        {
          say: "Your pay rises by eight percent, and prices by twenty. In taka you earn more. But you can buy less.",
          cue: "real:2",
        },
        {
          say: "Divide by the index, and you see your real pay in the prices of the base year.",
          cue: "real:3",
          formula: "\\text{real} = \\dfrac{\\text{nominal}}{CPI} \\times 100",
        },
        {
          say: "National income has the same problem. When prices rise, it grows on paper, even if nothing more is made. So economists divide by an index there too.",
          cue: "real:3",
        },
      ],
    },
    {
      id: "effects",
      title: "Who loses, who gains",
      lines: [
        {
          say: "People with a fixed salary lose. So do savers and lenders, because the money that comes back buys less.",
          cue: "who:3",
        },
        {
          say: "Those who owe money gain, and those who own land or full stores. So inflation takes from some and gives to others.",
          cue: "who:4",
        },
        {
          say: "The country loses too. Nobody can plan, saving falls, and exports get too dear.",
          cue: "who:4",
        },
        {
          say: "But two or three percent can be good. Sales look better, firms hire, and people don't wait with buying.",
          cue: "mild:3",
        },
        {
          say: "It helps most when workers and machines still lie idle. Then more demand brings more goods.",
          cue: "mild:4",
        },
      ],
      stop: {
        question:
          "You lent a friend 1000 Tk without interest. Then prices rose a lot. Who gains?",
        say: "You lent a friend one thousand taka without interest. Then prices rose a lot. Who gains?",
        choices: [
          "You, because prices are higher",
          "Your friend, because the money he pays back buys less",
          "Nobody, because the amount is the same",
          "Both, because money moves faster",
        ],
        answer: 1,
        because:
          "He bought with money that was worth more, and pays back money that is worth less. That is why lenders ask for interest above the inflation.",
      },
    },
    {
      id: "cure",
      title: "Cooling it down",
      lines: [
        {
          say: "Inflation from demand is cured by less demand. The curve moves back, and prices calm down. It costs some output, too.",
          cue: "cool:supply,moved,second",
        },
        {
          say: "The central bank does this with monetary policy. It raises interest, so people borrow and spend less.",
          cue: "chain",
        },
        {
          say: "The government does it with fiscal policy. It spends less, and takes more tax.",
          cue: "cures:2",
        },
        {
          say: "How well does that work? It cuts demand directly. But a budget is slow, and nobody likes higher taxes.",
          cue: "fiscal:3",
        },
        {
          say: "And if dear oil is the cause, less demand only costs jobs. Then you need more supply: better harvests, cheaper imports, no hoarding.",
          cue: "cures:3",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "For a sum, write the formula, and divide by the old index.",
          cue: "write:1",
        },
        {
          say: "For the effects, show both sides: losers, winners, and the whole country. Then say when a little inflation helps.",
          cue: "write:3",
        },
        {
          say: "For the cures, name who acts and what they do. Fit the cure to the cause.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const old = rand.of([125, 160, 200, 240]);
    const rate = rand.of([5, 7.5, 10, 12.5]);
    const now = tidy(old * (1 + rate / 100));
    const rice = rand.of([50, 60]);
    const riceNow = rice + rand.of([6, 12]);
    const oil = rand.of([150, 180]);
    const oilNow = oil + rand.of([20, 30]);
    const base = 20 * rice + 5 * oil;
    const today = 20 * riceNow + 5 * oilNow;
    const pay = rand.of([24000, 30000, 36000]);
    const index = rand.of([120, 125, 150]);
    return [
      number(
        `The CPI was ${old} last December, and it is ${now} this December. How high was the inflation in this year, in percent?`,
        rate,
        "%",
        `$(${now} - ${old})/${old} \\times 100 = ${rate}\\%$. The difference of ${tidy(now - old)} alone is only a number of points.`,
      ),
      number(
        `A basket holds 20 kg of rice and 5 litres of oil. Rice went from ${rice} to ${riceNow} Tk a kilogram, and oil from ${oil} to ${oilNow} Tk a litre. The old prices are the base. Find the price index now, to one decimal.`,
        tidy((100 * today) / base, 1),
        "",
        `Base: $20 \\times ${rice} + 5 \\times ${oil} = ${inMath(base)}$ Tk. Now: $20 \\times ${riceNow} + 5 \\times ${oilNow} = ${inMath(today)}$ Tk. The index is $${inMath(today)}/${inMath(base)} \\times 100 = ${tidy((100 * today) / base, 1)}$.`,
        0.6,
      ),
      number(
        `Someone earns ${money(pay)} Tk a month. The CPI is ${index}, and the base year has 100. What is the pay worth in the prices of the base year?`,
        (100 * pay) / index,
        "Tk",
        `$${inMath(pay)}/${index} \\times 100 = ${inMath((100 * pay) / index)}$ Tk. This is the real income.`,
      ),
      sort(
        rand,
        "Prices rise faster than anybody expected. Who gains, and who loses?",
        {
          Gains: [
            "A farmer who has a fixed old loan",
            "A trader with a full store",
          ],
          Loses: [
            "A man who lives on a fixed pension",
            "A bank with old loans at a low fixed rate",
            "A family with its savings in cash",
          ],
        },
        "Whoever gets a fixed amount of taka later, loses. Whoever has to pay a fixed amount, gains.",
      ),
      sort(
        rand,
        "Monetary, fiscal, or a measure for supply?",
        {
          Monetary: [
            "The central bank raises its interest rate",
            "Banks must keep more reserves",
          ],
          Fiscal: [
            "The state stops building a new stadium",
            "Income tax goes up",
          ],
          Supply: [
            "Import duty on onions is dropped",
            "Farmers get better seeds",
          ],
        },
        "Monetary policy is made by the central bank, fiscal policy by the government with taxes and spending. Supply measures bring more goods.",
      ),
      order(
        rand,
        "The central bank fights inflation. Put what happens in order.",
        [
          "It raises its interest rate",
          "Banks ask more for loans",
          "Families and firms borrow and spend less",
          "Total demand falls",
          "Prices rise more slowly",
        ],
        "This takes many months, so the central bank has to act early.",
      ),
      choice(
        rand,
        "Prices rise because gas from abroad got dearer. Why is a higher income tax a weak cure?",
        [
          "It lowers demand and output, but the cause is on the side of costs",
          "It makes gas even dearer",
          "It moves total supply to the right",
          "Taxes can never change demand",
        ],
        "Prices do calm down a little, but jobs are lost, and gas stays dear. The better way is to save gas, or to find another source.",
      ),
    ];
  },
  written: [
    (rand) => {
      const old = rand.of([150, 180, 250]);
      const rate = rand.of([6, 8, 14]);
      const now = tidy(old * (1 + rate / 100));
      return {
        ask: `What is the consumer price index? It was ${old} at the end of one year, and ${now} a year later. Find the inflation rate, and name two groups that lose.`,
        guide: [
          [
            1,
            "The cost of a fixed basket of goods now, as a percentage of its cost in the base year",
          ],
          [1, "$\\text{rate} = \\dfrac{CPI_2 - CPI_1}{CPI_1} \\times 100$"],
          [1, `$\\dfrac{${now} - ${old}}{${old}} \\times 100 = ${rate}\\%$`],
          [
            2,
            "People with fixed incomes, savers, or lenders. With the reason: the same taka buys less",
          ],
        ],
      };
    },
    () => ({
      ask: "How well can fiscal policy control inflation? Explain.",
      guide: [
        [
          1,
          "Fiscal policy: the state spends less, taxes more and borrows less",
        ],
        [
          1,
          "It lowers total demand: AD moves left, so it works against demand-pull inflation",
        ],
        [
          1,
          "Its limits: budgets are slow, taxes are not liked, and output and jobs fall",
        ],
        [
          1,
          "It does not cure cost-push inflation. So it is joined with monetary policy and more supply",
        ],
      ],
      figure: {
        label:
          "Total demand moves to the left. The price level and output fall.",
        draw: totals("back"),
      },
    }),
  ],
  past: {
    test: ["259efc20-ddaf-4ddf-8287-2a2a44ef0718"],
    final: [
      "80979279-65da-4ff4-a5cf-df9c242d4d26",
      "53e5b45e-7e32-42c3-890e-323b661e519e",
      "468bc99b-30a6-47c1-add3-1ee89c6c7867",
      "b10b633b-fb1c-4507-9219-21a693454389",
      "de9f45b0-f411-4dea-86a8-f9b93195c7d5",
      "9a1c4a00-eabc-4b5f-a332-fc14b87268c4",
    ],
  },
};
export default lesson;
