import {
  arrow,
  box,
  dot,
  graph,
  line,
  path,
  placeIn,
  text,
  type Draw,
  type Graph,
} from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  inMath,
  money,
  spendingPlot,
  spent,
  tidy,
  totals,
} from "./parts-economics";

/** What acts on the economy, through what, and what comes out. */
const whole: Draw = [
  box(10, 50, 170, 100, ["policy:", "tax, rates"], { part: "in" }),
  box(10, 250, 170, 100, ["shocks:", "floods, oil"], { part: "in" }),
  box(265, 50, 150, 100, ["total", "demand"], { part: "mid", tone: "action" }),
  box(265, 250, 150, 100, ["total", "supply"], { part: "mid", tone: "action" }),
  arrow(184, 100, 261, 100, { part: "in" }),
  arrow(184, 300, 261, 300, { part: "in" }),
  arrow(184, 120, 261, 280, { part: "in" }),
  arrow(184, 280, 261, 120, { part: "in" }),
  box(500, 90, 170, 220, ["output", "jobs", "prices", "trade"], {
    part: "out",
  }),
  arrow(419, 110, 496, 160, { part: "out" }),
  arrow(419, 290, 496, 240, { part: "out" }),
];

const at = placeIn(spendingPlot);

const flat: Graph = { x: [0, 10], y: [0, 10], at: [50, 60, 240, 240] };
const both: Graph = { ...flat, at: [390, 60, 240, 240] };

const lesson: Lesson = {
  id: "saving-investment",
  course: "Hum 2127",
  title: "Saving, investment and the whole economy",
  topics: ["Basic concept", "Savings", "Investment"],
  asked:
    "In five of the ten finals we have, with several parts each time: the two themes of macroeconomics (3 marks), MPC and MPS from a table (5), and kinds of investment (3 to 5).",
  recap: "write",
  stages: {
    whole: {
      label:
        "Policy and shocks act on total demand and total supply. These two decide output, jobs, prices and trade.",
      draw: whole,
    },
    cross: {
      label:
        "Total demand and total supply cross at one point. It gives the price level and the output.",
      draw: totals(),
    },
    shock: {
      label:
        "Total supply moves to the left. The price level rises, and output falls.",
      draw: totals("supply"),
    },
    table: {
      head: ["Income", "Spent", "Saved", "MPC"],
      rows: [
        ["12,000", "12,000", "0", ""],
        ["16,000", "15,000", "1000", "0.75"],
        ["20,000", "18,000", "2000", "0.75"],
      ],
    },
    line: {
      label:
        "Spending against income. The dashed line shows where everything is spent. The spending line starts higher and is flatter. They cross at twelve thousand taka. To the right of it there is saving, to the left debt.",
      draw: [
        graph({
          ...spendingPlot,
          xName: "income",
          yName: "spending",
          curves: [
            { f: (y) => y, to: 38, dashed: true, part: "all" },
            { f: (y) => spent(y), to: 38, part: "spend", tone: "action" },
          ],
        }),
        text(...at(38.6, 36.5), "all spent", { part: "all", at: "start" }),
        text(...at(38.6, 30), "C", {
          part: "spend",
          tone: "action",
          at: "start",
        }),
        dot(...at(12, 12), { part: "even" }),
        path(`M${at(12, 12).join(" ")}V350`, { part: "even", dashed: true }),
        text(at(12, 0)[0], 378, "12", { part: "even" }),
        line(...at(30, 30), ...at(30, spent(30)), { part: "saved" }),
        text(...at(29, 32.6), "saved", { part: "saved", at: "end" }),
        text(...at(1.2, 11.5), "debt", { part: "debt", at: "start" }),
      ],
    },
    bridge: {
      label:
        "Saving goes through banks and markets, and becomes investment in new machines.",
      draw: [
        box(10, 160, 170, 100, ["saving", "S"], { part: "save" }),
        arrow(184, 210, 251, 210, { part: "save" }),
        box(255, 160, 170, 100, ["banks,", "markets"], { part: "bank" }),
        arrow(429, 210, 496, 210, { part: "invest" }),
        box(500, 160, 170, 100, ["investment", "I"], {
          part: "invest",
          tone: "action",
        }),
        text(95, 60, "private", { part: "private" }),
        text(95, 94, "Y - T - C", { part: "private", tone: "action" }),
        arrow(95, 114, 95, 156, { part: "private" }),
        text(95, 366, "public", { part: "public" }),
        text(95, 332, "T - G", { part: "public", tone: "action" }),
        arrow(95, 312, 95, 264, { part: "public" }),
      ],
    },
    kinds: {
      head: ["Kind", "What it is", "What drives it"],
      rows: [
        ["Business fixed", "machines, plants", "return, interest, taxes"],
        ["Residential", "new homes", "income, interest"],
        ["Inventory", "goods in store", "expected sales"],
      ],
    },
    stock: {
      points: [
        "Work stays even while sales go up and down",
        "No customer is sent away",
        "Work runs well, because no part is missing",
        "Goods that are half finished count too",
      ],
    },
    two: {
      label:
        "Two graphs of investment against income. Autonomous investment is a flat line. Induced investment rises with income.",
      draw: [
        graph({
          ...flat,
          curves: [{ f: () => 5, to: 9.4, part: "auto", tone: "action" }],
        }),
        graph({
          ...both,
          curves: [
            {
              f: (x) => 1 + 0.85 * x,
              to: 9.4,
              part: "induced",
              tone: "action",
            },
          ],
        }),
        text(64, 40, "I", { at: "start" }),
        text(404, 40, "I", { at: "start" }),
        text(290, 330, "Y", { at: "end" }),
        text(630, 330, "Y", { at: "end" }),
        text(170, 376, "autonomous", { part: "auto" }),
        text(510, 376, "induced", { part: "induced" }),
      ],
    },
    write: {
      steps: [
        "Macro: the whole economy. Business cycle and long growth",
        "Draw AD and AS: they give price level and output",
        "$MPC = \\Delta C / \\Delta Y$, and $MPS = 1 - MPC$",
        "$S = (Y-T-C) + (T-G) = I$",
        "$I = I(Y, r)$: up with income, down with interest",
      ],
    },
  },
  scenes: [
    {
      id: "whole",
      title: "The whole economy",
      lines: [
        {
          say: "Macroeconomics looks at the whole country: all output, all jobs, all prices.",
          cue: "whole:out",
        },
        {
          say: "It has two themes. One is the business cycle, the ups and downs of some years. The other is growth over a long time.",
          cue: "whole:out",
        },
        {
          say: "Its goals are high and growing output, work for everybody who wants it, and stable prices.",
          cue: "whole:out",
        },
        {
          say: "Policy and shocks work through two forces: total demand and total supply.",
          cue: "whole:in,mid",
        },
        {
          say: "Where they cross, you read the price level and the output. Jobs follow the output.",
          cue: "cross:demand,supply,first",
        },
        {
          say: "Say that a flood stops many factories. Total supply moves left. Prices rise, and output and jobs fall.",
          cue: "shock:demand,moved,second",
        },
      ],
    },
    {
      id: "mpc",
      title: "What a family does with more income",
      lines: [
        {
          say: "Now one family, with invented numbers. It earns sixteen thousand taka and spends fifteen. Later it earns twenty, and spends eighteen.",
          cue: "table:3",
        },
        {
          say: "Of four thousand more, it spends three thousand. This share is the marginal propensity to consume, or M P C.",
          text: "Of 4000 Tk more, it spends 3000. This share is the marginal propensity to consume, the MPC.",
          cue: "table:3",
          formula:
            "MPC = \\dfrac{\\Delta C}{\\Delta Y} = \\dfrac{3000}{4000} = 0.75",
        },
        {
          say: "The rest is saved. That is the marginal propensity to save. Both together are always one.",
          cue: "table:3",
          formula:
            "MPS = \\dfrac{\\Delta S}{\\Delta Y} = \\dfrac{1000}{4000} = 0.25",
        },
        {
          say: "On the graph, the M P C is the slope. At twelve thousand the family spends everything. Above that it saves, below it borrows.",
          text: "On the graph, the MPC is the slope. At 12,000 Tk the family spends everything. Above that it saves, below it borrows.",
          cue: "line:spend,all,even,saved,debt",
          formula: "C = 3 + 0.75\\,Y",
        },
      ],
      stop: {
        question:
          "Income rises from 30,000 to 35,000 Tk, and spending from 26,000 to 29,500. What is the MPS?",
        say: "Look at these numbers for income and spending. What is the marginal propensity to save?",
        choices: ["0.3", "0.7", "0.16", "0.84"],
        answer: 0,
        because:
          "$MPC = 3500/5000 = 0.7$, so $MPS = 0.3$. Take the changes, not the totals: $5500/35{,}000 = 0.16$ is only the share saved on average.",
      },
    },
    {
      id: "bridge",
      title: "From saving to machines",
      lines: [
        {
          say: "Private saving is what families keep after taxes and spending. Public saving is the tax that the state does not spend.",
          cue: "bridge:private,public",
          formula: "S = (Y - T - C) + (T - G)",
        },
        {
          say: "Both together are national saving. Without foreign trade, what is left after C and G can only be investment.",
          cue: "bridge:save,private,public",
          formula: "Y - C - G = I \\;\\Rightarrow\\; S = I",
        },
        {
          say: "Banks and markets connect them. They collect what many save, and lend it to those who build.",
          cue: "bridge:save,bank,invest",
        },
      ],
      stop: {
        question:
          "$Y = 900$, $C = 600$, $T = 150$ and $G = 170$. How big is national saving?",
        say: "Look at income, spending, taxes, and what the state spends. How big is national saving?",
        choices: ["150", "130", "170", "300"],
        answer: 1,
        because:
          "Private: $900 - 150 - 600 = 150$. Public: $150 - 170 = -20$, because the state spends more than it takes. Together 130, and $900 - 600 - 170$ gives the same.",
      },
    },
    {
      id: "invest",
      title: "What investment is",
      lines: [
        {
          say: "Investment adds something new to produce with: a machine, a plant, a home, or goods in store. Buying old land adds nothing.",
          cue: "kinds:3",
        },
        {
          say: "A firm buys a machine when it brings more than it costs. So high interest and high taxes hold it back.",
          cue: "kinds:1",
        },
        {
          say: "Why keep goods in store? Work stays even, nobody is sent away, and no part is missing.",
          cue: "stock:3",
        },
        {
          say: "Autonomous investment does not follow income, like a road built by the state. Induced investment grows with it.",
          cue: "two:auto,induced",
        },
        {
          say: "The investment function joins it all: more income means more investment, and a higher interest rate means less.",
          cue: "two:induced",
          formula: "I = I(Y, r)",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define macroeconomics, name both themes, and draw total demand and supply.",
          cue: "write:2",
        },
        {
          say: "In a table, work with the changes from row to row. Check that the two shares add up to one.",
          cue: "write:3",
        },
        {
          say: "Then saving equals investment, in two steps, and what drives investment.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const share = rand.of([0.6, 0.7, 0.8, 0.9]);
    const more = rand.of([4000, 5000, 10000]);
    const income = rand.of([25000, 30000, 40000]);
    const basic = rand.of([4000, 6000]);
    const slope = rand.of([0.6, 0.75, 0.8]);
    const c1 = basic + slope * 20000;
    const c2 = basic + slope * 24000;
    const y = rand.of([800, 1000]);
    const c = rand.of([520, 560]);
    const t = rand.of([120, 140]);
    const g = rand.of([100, 150, 160]);
    const even = rand.of([3000, 4500, 6000]);
    const e = rand.of([0.7, 0.75, 0.8]);
    return [
      number(
        `Someone's income rises from ${money(income)} to ${money(income + more)} Tk, and the spending rises by ${money(share * more)} Tk. What is the MPC?`,
        share,
        "",
        `$MPC = \\Delta C / \\Delta Y = ${inMath(share * more)} / ${inMath(more)} = ${share}$. The MPS is then ${tidy(1 - share)}.`,
      ),
      number(
        `A family spends as in this table. What is its MPS?\n\n| Income (Tk) | Spending (Tk) |\n|---|---|\n| 20,000 | ${money(c1)} |\n| 24,000 | ${money(c2)} |`,
        tidy(1 - slope),
        "",
        `Saving goes from $20{,}000 - ${inMath(c1)} = ${inMath(20000 - c1)}$ to $24{,}000 - ${inMath(c2)} = ${inMath(24000 - c2)}$ Tk. So $MPS = ${inMath(4000 * (1 - slope))}/4{,}000 = ${tidy(1 - slope)}$.`,
      ),
      number(
        `A family spends $C = ${inMath(even)} + ${e}\\,Y$, in taka. At which income does it save nothing?`,
        even / tidy(1 - e),
        "Tk",
        `$Y = ${inMath(even)} + ${e}Y$, so $${tidy(1 - e)}\\,Y = ${inMath(even)}$ and $Y = ${inMath(even / tidy(1 - e))}$ Tk. Below this income it lives on old savings or on loans.`,
      ),
      number(
        `In an economy without foreign trade, $Y = ${y}$, $C = ${c}$, $T = ${t}$ and $G = ${g}$ crore Tk. How big is the investment?`,
        y - c - g,
        "crore Tk",
        `$I = S = Y - C - G = ${y - c - g}$. Private saving is $${y} - ${t} - ${c} = ${y - t - c}$, and public saving $${t} - ${g} = ${t - g}$.`,
        0.5,
      ),
      sort(
        rand,
        "Is it investment, as economists use the word?",
        {
          Investment: [
            "A factory buys a new welding robot",
            "A family builds a new house",
            "A shop puts more rice in store",
          ],
          "Not investment": [
            "You buy old land from a neighbour",
            "You buy shares of a company from a friend",
          ],
        },
        "Only what adds new capital counts. Old land and old shares only change their owner. In daily talk we call them investment, too.",
      ),
      sort(
        rand,
        "Autonomous or induced investment?",
        {
          Autonomous: [
            "The state builds a dam against floods",
            "A road to a poor district",
          ],
          Induced: [
            "People earn more, so a bus company buys buses",
            "Phones sell well, so the maker adds a line",
          ],
        },
        "Ask whether it would also happen with the same income. If it follows income and profit, it is induced.",
      ),
      choice(
        rand,
        "The interest rate rises. What happens to business fixed investment, and why?",
        [
          "It falls, because fewer machines bring more than they cost",
          "It rises, because banks earn more",
          "It stays, because machines last for years",
          "It rises, because saving becomes attractive",
        ],
        "A firm pays interest on a loan, or loses it on its own money. So only machines with a high return are still worth it.",
      ),
    ];
  },
  written: [
    (rand) => {
      const start = rand.of([18000, 24000]);
      const share = rand.of([0.6, 0.8]);
      const rows = [0, 1, 2, 3].map((i) => {
        const income = start + i * 2000;
        const spending = start + 400 + i * 2000 * share;
        return [income, spending, income - spending];
      });
      return {
        ask: `Define MPC and MPS. Then find MPC, saving and MPS from this table.\n\n| Income (Tk) | Spending (Tk) |\n|---|---|\n${rows.map(([a, b]) => `| ${money(a)} | ${money(b)} |`).join("\n")}`,
        guide: [
          [
            1,
            "MPC: the part of one more taka of income that is spent, $\\Delta C/\\Delta Y$",
          ],
          [1, "MPS: the part of it that is saved, $\\Delta S/\\Delta Y$"],
          [
            1,
            `Saving in each row: ${rows.map(([, , saved]) => money(saved)).join(", ")} Tk. The minus is a debt`,
          ],
          [
            1,
            `$MPC = ${inMath(2000 * share)}/2{,}000 = ${share}$ in every step`,
          ],
          [
            1,
            `$MPS = ${inMath(2000 * (1 - share))}/2{,}000 = ${tidy(1 - share)}$. Check: both add up to 1`,
          ],
        ],
      };
    },
    () => ({
      ask: "Explain how investment is related to national saving.",
      guide: [
        [1, "Without foreign trade, $Y = C + I + G$"],
        [1, "National saving is what is left: $S = Y - C - G$. So $S = I$"],
        [
          1,
          "It has two parts: private $(Y - T - C)$ and public $(T - G)$. A deficit of the state leaves less for investment",
        ],
        [
          1,
          "Banks and markets connect savers with firms. The interest rate makes both sides equal",
        ],
      ],
    }),
  ],
  past: {
    test: [
      "17caa3f9-6b63-49a6-b61a-da3066c82463",
      "41c13882-6954-47db-81c8-67c2346a73ea",
    ],
    final: [
      "053e9519-79fb-45d0-9921-20e1e887e4be",
      "edb5e0b1-c00a-493f-a570-8cdc9767e8ed",
      "58989c0f-211e-4c21-94f6-d305c1ee3aa4",
      "ad638c90-0a3a-49ea-b6f6-d3c4d3d87422",
      "31d3354b-d1d7-45cf-92de-396bfed0543a",
      "41c13882-6954-47db-81c8-67c2346a73ea",
    ],
  },
};
export default lesson;
