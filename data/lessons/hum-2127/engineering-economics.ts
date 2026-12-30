import {
  arrow,
  box,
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
import { inMath, money, tidy } from "./parts-economics";

const years: Graph = {
  at: [100, 50, 440, 296],
  x: [0, 6],
  y: [0, 240],
};
const at = placeIn(years);

/** What each robot saves in a year, in lakh taka. The next one saves less. */
const saves = [9, 6, 4, 2];
const bars: Graph = { at: [90, 50, 480, 290], x: [0, 5], y: [0, 10] };
const place = placeIn(bars);

const lesson: Lesson = {
  id: "engineering-economics",
  course: "Hum 2127",
  title: "Economics for an engineer",
  topics: [
    "Relation between Economics and Engineering",
    "Engineering economic decisions",
  ],
  asked:
    "In three of the ten finals we have, for 3 to 4 marks: why an engineer needs economics, the steps of a decision, and one example with marginal benefit and marginal cost.",
  recap: "write",
  stages: {
    motors: {
      label:
        "Total cost of two motors over the years. Motor A starts at forty thousand taka and rises fast. Motor B starts at sixty-four thousand and rises slowly. They cross after three years.",
      draw: [
        graph({
          ...years,
          xName: "years",
          yName: "thousand Tk",
          xMarks: [3],
          yMarks: [40, 64],
          curves: [
            { f: (t) => 40 + 30 * t, part: "a" },
            { f: (t) => 64 + 22 * t, part: "b", tone: "action" },
          ],
        }),
        text(...at(6.12, 226), "A", { part: "a", at: "start" }),
        text(...at(6.12, 190), "B", { part: "b", tone: "action", at: "start" }),
        dot(...at(3, 130), { part: "cross" }),
        path(`M${at(3, 130).join(" ")}V346`, { part: "cross", dashed: true }),
      ],
    },
    both: {
      label:
        "Economics and engineering, with an arrow each way. Engineering gives new machines and lower costs. Economics gives demand, prices and a budget.",
      draw: [
        box(10, 150, 200, 110, "engineering", { part: "eng", tone: "action" }),
        box(470, 150, 200, 110, "economics", { part: "eco" }),
        path("M110 146V90H570V142M561 128L570 142L579 128", {
          part: "eng gives",
          tone: "action",
        }),
        text(340, 56, "new machines, lower cost", {
          part: "gives",
          tone: "action",
        }),
        path("M570 264V320H110V268M101 282L110 268L119 282", {
          part: "eco limits",
        }),
        text(340, 354, "demand, prices, budget", { part: "limits" }),
      ],
    },
    use: {
      points: [
        "Choose: a robot, or more workers?",
        "Estimate what a design costs, and what people will pay for it",
        "Judge whether a project earns back its money",
        "Decide when to repair a machine and when to replace it",
        "Explain it to managers, who think in taka",
      ],
    },
    steps: {
      steps: [
        "See the problem",
        "Set the goal, and what you will judge by",
        "Collect facts and costs",
        "List all alternatives, also doing nothing",
        "Work out costs and benefits of each",
        "Choose the best one",
        "Build it, and check the result",
      ],
    },
    robots: {
      label:
        "Four bars show what each new robot saves in a year: nine, six, four and two lakh taka. A flat line at three shows what one robot costs in a year. The fourth bar stays below the line.",
      draw: [
        graph({
          ...bars,
          yName: "lakh Tk a year",
          yMarks: [3],
        }),
        saves.map((save, i) => {
          const [x, y] = place(i + 0.6, save);
          const part = `bar${i + 1} ${save > 3 ? "good" : "bad"}`;
          return [
            path(`M${x - 34} 340V${y}H${x + 34}V340`, {
              part,
              ...(save > 3 ? { tone: "action" as const } : {}),
            }),
            text(x, place(0, 1)[1], String(save), {
              part,
              ...(save > 3 ? { tone: "action" as const } : {}),
            }),
            text(x, 370, String(i + 1), { part, small: true }),
          ];
        }),
        line(...place(0, 3), ...place(4.55, 3), { part: "cost", dashed: true }),
        text(...place(4.65, 3), "cost", { part: "cost", at: "start" }),
        text(560, 370, "robot", { at: "middle", small: true }),
      ],
    },
    write: {
      steps: [
        "Engineering makes it possible, economics says if it is worth it",
        "Both ways: an arrow and an example each",
        "The seven steps, with doing nothing as one alternative",
        "Marginal: one more, and what it brings and costs",
        "Go on while benefit is above cost",
      ],
    },
  },
  scenes: [
    {
      id: "motors",
      title: "Which motor is cheap?",
      lines: [
        {
          say: "Two motors do the same job. Motor A costs forty thousand taka, motor B sixty-four thousand. Which one would you buy?",
          cue: "motors:a,b",
        },
        {
          say: "Now add electricity. In this invented case, A needs thirty thousand taka a year, and B only twenty-two thousand.",
          cue: "motors:a,b",
        },
        {
          say: "B saves eight thousand each year. So the extra price of twenty-four thousand is back after three years.",
          cue: "motors:a,b,cross",
          formula: "\\dfrac{64 - 40}{30 - 22} = 3 \\text{ years}",
        },
        {
          say: "Physics says that both motors work. Economics says which one to buy.",
          cue: "motors:a,b,cross",
        },
      ],
      stop: {
        question:
          "The machine will be scrapped after 2 years. Which motor is better?",
        say: "The machine will be scrapped after two years. Which motor is better?",
        choices: [
          "A: it costs less in total over 2 years",
          "B: it always uses less electricity",
          "B: it is the better product",
          "Both cost the same",
        ],
        answer: 0,
        because:
          "A costs $40 + 2 \\times 30 = 100$ thousand Tk, B costs $64 + 2 \\times 22 = 108$. B needs three years to catch up.",
      },
    },
    {
      id: "both",
      title: "They need each other",
      lines: [
        {
          say: "Engineering gives the economy new machines, new products and lower costs. So the same people can make more.",
          cue: "both:eng,gives",
        },
        {
          say: "Economics gives the limits of a design: what people want, what they can pay, and how much money there is.",
          cue: "both:eco,limits",
        },
        {
          say: "A mechatronics engineer meets this every week. Is a robot cheaper than more workers? What may a design cost?",
          cue: "use:2",
        },
        {
          say: "Does the project earn its money back? Should we repair the machine, or replace it?",
          cue: "use:4",
        },
      ],
    },
    {
      id: "steps",
      title: "Seven steps to a decision",
      lines: [
        {
          say: "A packing line is too slow. First say what the problem is, and what you want to reach.",
          cue: "steps:2",
        },
        {
          say: "Collect the facts. Then write down every alternative. Doing nothing is one of them, and it's often forgotten.",
          cue: "steps:4",
        },
        {
          say: "Work out costs and benefits of each one over its whole life, and choose.",
          cue: "steps:6",
        },
        {
          say: "Build it. Then check whether it does what you promised. The next decision will be better.",
          cue: "steps:7",
        },
      ],
    },
    {
      id: "margin",
      title: "One more?",
      lines: [
        {
          say: "Many decisions are not yes or no. They ask: shall we take one more?",
          cue: "robots:bar1",
        },
        {
          say: "The first robot takes over the slowest place, and it saves nine lakh a year. The next ones save less and less.",
          cue: "robots:good,bad",
        },
        {
          say: "What one more brings is the marginal benefit. What one more costs is the marginal cost. Here each robot costs three lakh a year.",
          cue: "robots:cost,good,bad",
          formula: "MB \\text{ and } MC",
        },
        {
          say: "Go on while the benefit of the next one is higher than its cost. So buy three robots, and stop.",
          cue: "robots:cost,good",
          formula: "\\text{go on while } MB > MC",
        },
      ],
      stop: {
        question:
          "Four robots save 21 lakh Tk in all, and cost 12. That is still a gain. Why not buy the fourth?",
        say: "Four robots save twenty-one lakh in all, and cost twelve. That is still a gain. Why not buy the fourth?",
        choices: [
          "It saves 2 lakh but costs 3, so the gain gets smaller",
          "The four together lose money",
          "Its cost is higher than that of the others",
          "It saves nothing at all",
        ],
        answer: 0,
        because:
          "Three robots gain $19 - 9 = 10$ lakh, four gain $21 - 12 = 9$. The total hides this. Only the next robot shows it.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Start with the one sentence that joins them: possible, and worth it.",
          cue: "write:1",
        },
        {
          say: "Then what each gives to the other, with an example from your own field, such as a robot or a motor.",
          cue: "write:2",
        },
        {
          say: "For a decision, write the seven steps in order.",
          cue: "write:3",
        },
        {
          say: "For a marginal example, give a small table, and stop where the benefit of one more falls to its cost.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const extra = rand.of([12000, 18000, 24000, 30000]);
    const spare = rand.of([3000, 4000, 6000]);
    const cost = rand.of([5, 7, 9]);
    const drops = [16, 12, 8, 6, 4];
    const best = drops.filter((save) => save > cost).length;
    const gain = drops
      .slice(0, best)
      .reduce((sum, save) => sum + save - cost, 0);
    const life = rand.of([4, 5]);
    const buy = rand.of([50, 60]);
    const run = rand.of([20, 25]);
    return [
      number(
        `A better pump costs ${money(extra)} Tk more than a simple one, and saves ${money(spare)} Tk of electricity a year. After how many years has it earned back the extra price? Leave out interest.`,
        extra / spare,
        "years",
        `$${inMath(extra)} / ${inMath(spare)} = ${extra / spare}$ years. If the pump runs longer than this, the dearer one is the better choice.`,
      ),
      number(
        `A machine costs ${buy} thousand Tk, and ${run} thousand Tk a year to run. What does it cost in total over ${life} years, in thousand Tk? Leave out interest.`,
        buy + life * run,
        "thousand Tk",
        `$${buy} + ${life} \\times ${run} = ${buy + life * run}$. Compare machines by this number, not by the price on the label.`,
      ),
      number(
        `Five inspectors could check the same line. The first would save 16 thousand Tk a day, the second 12, the third 8, the fourth 6 and the fifth 4. Each costs ${cost} thousand Tk a day. How many should the firm take?`,
        best,
        "inspectors",
        `Take one more while the benefit is above ${cost}. The gain is then ${gain} thousand Tk a day. Number ${best + 1} would bring ${drops[best]} and cost ${cost}.`,
        1,
      ),
      order(
        rand,
        "Put the steps of an engineering decision in order.",
        [
          "Say what the problem is",
          "Set the goal",
          "Collect facts and costs",
          "List the alternatives",
          "Compare their costs and benefits",
          "Choose one and build it",
          "Check the result",
        ],
        "First understand, then compare, then act. Checking comes last, and starts the next decision.",
      ),
      sort(
        rand,
        "Is it a question for engineering or for economics?",
        {
          Engineering: [
            "Can this beam carry the load?",
            "Which gear ratio gives enough torque?",
          ],
          Economics: [
            "Will people pay 5000 Tk for it?",
            "Is it cheaper to repair or to replace it?",
            "Does the project pay back its loan?",
          ],
        },
        "Engineering asks whether it works. Economics asks whether it is worth it.",
      ),
      choice(
        rand,
        "A bus with 40 seats leaves with 30 passengers. A late traveller offers less than the normal fare. When does it pay to take him?",
        [
          "When his fare is more than what one more passenger costs",
          "Only when he pays the normal fare",
          "When his fare is more than the cost of the trip divided by 40",
          "Never, because the others would pay too little",
        ],
        "Fuel and driver are paid already. One more passenger costs almost nothing, so nearly any fare adds to the gain. The average cost does not matter here.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Why should a mechatronics engineer study economics? Give examples from your field.",
      guide: [
        [
          1,
          "Resources are scarce. A design has to work, and it also has to be worth its money",
        ],
        [
          1,
          "Choosing between alternatives: for example a robot or more workers, a cheap motor or one that saves electricity",
        ],
        [
          1,
          "Judging a project: cost, price, demand, loans, and the time until the money is back",
        ],
        [
          1,
          "Running it: repair or replace, how much to produce, and explaining it to managers",
        ],
      ],
    }),
    (rand) => {
      const [first, ...rest] = rand.of([
        [10, 7, 4, 1],
        [12, 8, 5, 2],
      ]);
      const each = 3;
      const all = [first, ...rest];
      const best = all.filter((save) => save > each).length;
      return {
        ask: `A factory can install up to four robots. They save ${all.slice(0, 3).join(", ")} and ${all[3]} lakh Tk a year, one after the other. Each costs ${each} lakh Tk a year. Use marginal benefit and marginal cost to find the best number.`,
        guide: [
          [
            1,
            "Marginal benefit: what one more robot saves. Marginal cost: what one more robot costs",
          ],
          [1, "Rule: add one more as long as MB is greater than MC"],
          [
            1,
            `${all.map((save, i) => `Robot ${i + 1}: ${save} against ${each}`).join(". ")}`,
          ],
          [
            1,
            `Buy ${best}. The gain is ${tidy(all.slice(0, best).reduce((sum, save) => sum + save - each, 0))} lakh Tk. One more would make it ${each - all[best]} lakh smaller`,
          ],
        ],
      };
    },
  ],
  past: {
    test: ["8d8d9301-a34b-4bba-b048-4489d960c83c"],
    final: [
      "9fd711b3-d27a-4a8e-8061-fb3684beacc3",
      "b0d63a7e-c8ad-4564-9c6c-3f6286bdacfa",
      "d98500fe-6a64-4c96-b08d-4c7f0872d17b",
      "88a53629-32c7-499a-b6f2-4fb1b7489a46",
      "8d8d9301-a34b-4bba-b048-4489d960c83c",
    ],
  },
};
export default lesson;
