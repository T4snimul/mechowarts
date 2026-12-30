import {
  circle,
  graph,
  placeIn,
  text,
  type Draw,
  type Graph,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { tidy, totals } from "./parts-economics";

/** As many eggs as a note buys, in rows of five. */
const eggs = (x: number, count: number, part: string): Draw =>
  Array.from({ length: count }, (_, i) =>
    circle(x + (i % 5) * 52, 190 + Math.floor(i / 5) * 60, 20, [], {
      part,
      tone: "action",
    }),
  );

const speeds: Graph = { at: [90, 44, 470, 300], x: [0, 10], y: [90, 300] };
const at = placeIn(speeds);
const grow = (rate: number) => (t: number) => 100 * (1 + rate) ** t;

const lesson: Lesson = {
  id: "inflation",
  course: "Hum 2127",
  title: "Inflation: kinds and causes",
  topics: ["Inflation"],
  asked:
    "In eight of the ten finals we have. The definition brings 2 marks, demand-pull and cost-push inflation 4, the types 7, and stagflation 2 to 4.",
  recap: "write",
  stages: {
    note: {
      label:
        "A hundred taka bought ten eggs last year. This year the same note buys eight.",
      draw: [
        text(150, 60, "last year", { part: "then" }),
        text(150, 110, "100 Tk", { part: "then" }),
        eggs(46, 10, "then"),
        text(530, 60, "this year", { part: "now" }),
        text(530, 110, "100 Tk", { part: "now" }),
        eggs(426, 8, "now"),
        text(150, 330, "10 eggs", { part: "then" }),
        text(530, 330, "8 eggs", { part: "now" }),
      ],
    },
    speed: {
      label:
        "The price level over ten years, from one hundred. It creeps up at two percent, walks at seven, and gallops at thirty. With hyperinflation the line goes almost straight up.",
      draw: [
        graph({
          ...speeds,
          xName: "years",
          yName: "price level",
          yMarks: [100],
          curves: [
            { f: grow(0.02), part: "creep" },
            { f: grow(0.07), part: "walk" },
            { f: grow(0.3), part: "gallop" },
            { f: grow(6), part: "hyper", tone: "action" },
          ],
        }),
        text(...at(8.6, 142), "creeping", { part: "creep" }),
        text(...at(7.4, 218), "walking", { part: "walk" }),
        text(...at(4.6, 270), "galloping", { part: "gallop", at: "start" }),
        text(...at(0.85, 240), "hyper", {
          part: "hyper",
          tone: "action",
          at: "start",
        }),
      ],
    },
    speeds: {
      head: ["Type", "Prices rise by", "Effect"],
      rows: [
        ["Creeping", "up to 3% a year", "can even help"],
        ["Walking", "3 to 10% a year", "a warning"],
        ["Galloping", "10% a year and far more", "money is no longer trusted"],
        ["Hyper", "over 50% a month", "money breaks down"],
      ],
    },
    pull: {
      label:
        "Demand-pull inflation. Total demand moves to the right, from AD one to AD two. The price level rises from P one to P two, and output from Y one to Y two.",
      draw: totals("demand"),
    },
    push: {
      label:
        "Cost-push inflation. Total supply moves to the left, from AS one to AS two. The price level rises from P one to P two, but output falls from Y one to Y two.",
      draw: totals("supply"),
    },
    causes: {
      head: ["Demand-pull", "Cost-push"],
      rows: [
        ["more money and loans", "dearer oil and raw materials"],
        ["more state spending", "wages rise faster than output"],
        ["higher incomes, lower taxes", "higher taxes on goods"],
        ["more exports", "a weaker taka makes imports dearer"],
      ],
    },
    spiral: {
      steps: [
        "Prices rise",
        "Workers ask for higher wages",
        "The costs of the firms rise",
        "The firms raise their prices again",
      ],
    },
    stag: {
      points: [
        "Firms sell less, and people lose their jobs",
        "Families pay more, and earn less",
        "Nobody dares to invest, so growth stops",
        "The state is stuck: a cure for one makes the other worse",
      ],
    },
    write: {
      steps: [
        "Inflation: a lasting rise of the general price level",
        "By speed: creeping, walking, galloping, hyper",
        "Demand-pull: AD to the right, more output",
        "Cost-push: AS to the left, less output",
        "Stagflation: prices up, output and jobs down",
      ],
    },
  },
  scenes: [
    {
      id: "note",
      title: "The same note buys less",
      lines: [
        {
          say: "Say that last year a hundred taka bought ten eggs. This year they buy eight. The note is the same, but it is worth less.",
          cue: "note:then,now",
        },
        {
          say: "Is that inflation? Not if only eggs got dearer. Inflation is a lasting rise of prices in general.",
          cue: "note:now",
        },
        {
          say: "Then money loses purchasing power: you buy less with the same amount.",
          cue: "note:then,now",
        },
        {
          say: "The reverse is deflation. Prices fall in general. People wait with buying, and firms lose their orders.",
          cue: "note:then",
        },
      ],
    },
    {
      id: "speed",
      title: "Four speeds",
      lines: [
        {
          say: "First we sort inflation by its speed. Creeping inflation stays below about three percent a year. Few people notice it.",
          cue: "speed:creep",
        },
        {
          say: "Walking inflation goes up to ten percent. It is a warning, because people start to buy early.",
          cue: "speed:walk",
        },
        {
          say: "Galloping inflation is faster than ten percent. With hyperinflation, prices rise by more than half in one month.",
          cue: "speed:gallop,hyper",
        },
        {
          say: "Books draw these limits a little differently. So write the numbers that you use.",
          cue: "speeds:4",
        },
      ],
    },
    {
      id: "pull",
      title: "Pulled up by demand",
      lines: [
        {
          say: "Before Eid everybody wants new clothes. The shops can't get more overnight, so prices go up.",
          cue: "pull:demand,supply,first",
        },
        {
          say: "When this happens in the whole country, total demand moves to the right. Prices rise, and output rises a little too.",
          cue: "pull:supply,moved,second",
        },
        {
          say: "This is demand-pull inflation: too much money runs after too few goods.",
          cue: "pull:moved,second",
        },
        {
          say: "It starts with more money and loans, more spending by the state, higher incomes, or more exports.",
          cue: "causes",
        },
      ],
      stop: {
        question:
          "All workers have a job already. Now the state prints money to build bridges. Which inflation follows?",
        choices: [
          "Cost-push, because bridges are expensive",
          "Deflation, because more is built",
          "Demand-pull, because more money meets the same goods",
          "None, because money is not a good",
        ],
        answer: 2,
        because:
          "The new spending moves total demand to the right. Output can hardly grow, because everybody works already. So prices take almost all of it.",
      },
    },
    {
      id: "push",
      title: "Pushed up by costs",
      lines: [
        {
          say: "Now diesel gets dearer. Every truck, pump and generator costs more to run. So firms ask for more, though nobody wants more goods.",
          cue: "push:demand,supply,first",
        },
        {
          say: "Total supply moves to the left. Prices rise again, but this time output falls, and jobs are lost.",
          cue: "push:demand,moved,second",
        },
        {
          say: "Wages can do the same. If they grow faster than output, each shirt costs more to sew.",
          cue: "causes:2",
        },
        {
          say: "And dearer goods make workers ask for more again. This is the wage and price spiral.",
          cue: "spiral",
        },
      ],
      stop: {
        question:
          "Prices rise, and output falls at the same time. What has moved?",
        choices: [
          "Total demand, to the right",
          "Total demand, to the left",
          "Total supply, to the left",
          "Total supply, to the right",
        ],
        answer: 2,
        because:
          "Demand to the right raises prices and output together. Only supply to the left gives higher prices with less output.",
      },
    },
    {
      id: "stag",
      title: "The worst of both",
      lines: [
        {
          say: "When high inflation meets falling output and lost jobs, we call it stagflation: stagnation and inflation in one word.",
          cue: "push:moved,second",
        },
        {
          say: "Families pay more and earn less. Firms sell less, and stop investing.",
          cue: "stag:3",
        },
        {
          say: "And the state is stuck. What cools the prices costs jobs, and what saves jobs heats the prices.",
          cue: "stag:4",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define inflation with three words in it: lasting, general, prices. Then give an example with money.",
          cue: "write:1",
        },
        {
          say: "For the types, sort them by speed, and then by cause.",
          cue: "write:2",
        },
        {
          say: "Draw one graph for demand-pull and one for cost-push. The difference that brings marks is what happens to output.",
          cue: "write:4",
        },
        {
          say: "Name two or three causes for each, and end with stagflation.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const before = rand.of([50, 80, 100, 120]);
    const rate = rand.of([5, 10, 25]);
    const after = tidy(before * (1 + rate / 100));
    const note = rand.of([1000, 2000, 5000]);
    const price = rand.of([40, 50]);
    const dearer = tidy(price * 1.25);
    const slow = rand.of([1, 2]);
    const walk = rand.of([5, 7, 8]);
    const gallop = rand.of([30, 60, 90]);
    return [
      number(
        `A meal costs ${before} Tk. A year later it costs ${after} Tk, and other prices have risen in the same way. How high is the inflation rate, in percent?`,
        rate,
        "%",
        `$(${after} - ${before})/${before} \\times 100 = ${rate}\\%$. Divide by the old price.`,
      ),
      number(
        `Rice goes from ${price} to ${dearer} Tk a kilogram. You have ${note} Tk. How many kilograms less can you buy now?`,
        note / price - note / dearer,
        "kg",
        `Before: $${note}/${price} = ${tidy(note / price)}$ kg. Now: $${note}/${dearer} = ${tidy(note / dearer)}$ kg. The price rose by 25%, and your money lost a fifth of its purchasing power.`,
      ),
      sort(
        rand,
        "Demand-pull or cost-push? Look at the first cause.",
        {
          "Demand-pull": [
            "Banks give many more loans",
            "The state builds roads with borrowed money",
            "Foreign buyers order more shirts",
          ],
          "Cost-push": [
            "The world price of oil doubles",
            "Wages rise, but output per worker does not",
            "A weaker taka makes imported steel dearer",
          ],
        },
        "Ask who starts it. Buyers with more money pull. Producers with higher costs push.",
      ),
      sort(
        rand,
        "How fast is this inflation?",
        {
          Creeping: [`Prices rise by ${slow}% a year`],
          Walking: [`Prices rise by ${walk}% a year`],
          Galloping: [`Prices rise by ${gallop}% a year`],
          Hyper: ["Prices double every month"],
        },
        "Up to 3% a year it creeps, up to 10% it walks, and above that it gallops. More than 50% a month is hyperinflation.",
      ),
      order(
        rand,
        "Put the wage and price spiral in order. It starts with dearer food.",
        [
          "Food and rent get dearer",
          "Workers ask for higher wages",
          "It costs the firms more to produce",
          "The firms raise their prices",
          "Workers can buy less again, and ask for more",
        ],
        "Each round makes the next one. It stops when output per worker grows as fast as wages, or when people expect prices to calm down.",
      ),
      choice(
        rand,
        "What is the difference between disinflation and deflation?",
        [
          "Disinflation: prices rise more slowly. Deflation: prices fall",
          "Disinflation: prices fall. Deflation: prices rise more slowly",
          "Both mean falling prices, but in different countries",
          "Disinflation: output falls. Deflation: jobs are lost",
        ],
        "From 9% to 5% inflation, prices still go up. That is disinflation. Only below 0% do they really fall.",
      ),
      choice(
        rand,
        "What is special about stagflation?",
        [
          "Prices rise while output and jobs fall",
          "Prices and output rise together",
          "Prices fall while output stands still",
          "Prices stay the same for a long time",
        ],
        "Usually high inflation comes with a busy economy. In stagflation both evils come together, most often after a shock to supply.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Distinguish between demand-pull and cost-push inflation, with a graph for each.",
      guide: [
        [
          1,
          "Demand-pull: total demand grows faster than output. Too much money runs after too few goods",
        ],
        [1, "Graph: AD moves right. The price level and output both rise"],
        [
          1,
          "Cost-push: oil, wages or imports get dearer, so firms supply less at every price",
        ],
        [1, "Graph: AS moves left. The price level rises, but output falls"],
      ],
      figure: {
        label:
          "Demand-pull inflation: total demand moves to the right along the supply curve.",
        draw: totals("demand"),
      },
    }),
    () => ({
      ask: "What is stagflation? Explain its economic consequences.",
      guide: [
        [
          1,
          "High inflation together with standing or falling output and high unemployment",
        ],
        [
          1,
          "It often comes from a shock to supply, such as dearer oil: AS moves left",
        ],
        [1, "Families lose twice: prices rise, and incomes or jobs are lost"],
        [1, "Firms sell less and stop investing, so later growth is lost too"],
        [
          1,
          "Policy is stuck: tight money lowers prices but costs jobs, and easy money does the reverse",
        ],
      ],
    }),
  ],
  past: {
    test: [],
    final: [
      "11ecfba9-75e7-4b3f-b471-cca49bf3f460",
      "9b3f8952-b9bc-4b22-a6df-e9f63866dcb7",
      "482f190f-64f6-4bb3-b6ff-43315ecce481",
      "efbc52d4-8561-45a1-994b-32162154f1f8",
      "bc270287-6233-475e-9191-b0157d3ced62",
      "9e5c29e6-40f0-461d-8a0a-45d3619128ac",
    ],
  },
};
export default lesson;
