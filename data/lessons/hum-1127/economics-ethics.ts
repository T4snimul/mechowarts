import {
  arrow,
  dot,
  graph,
  line,
  path,
  placeIn,
  text,
  type Draw,
} from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  cleaning,
  cleanPlot,
  factory,
  harmLeft,
  house,
  person,
  tidy,
} from "./parts-hum1127-b";

const pins: Draw = [
  line(20, 150, 660, 150, { tone: "soft" }),
  person(90, 146, 90, { part: "alone" }),
  text(180, 90, "alone: under 20 pins", { part: "alone", at: "start" }),
  line(20, 320, 660, 320, { tone: "soft" }),
  Array.from({ length: 10 }, (_, i) =>
    person(56 + i * 63, 316, 80, { part: "team", tone: "action" }),
  ),
  Array.from({ length: 9 }, (_, i) =>
    arrow(76 + i * 63, 250, 100 + i * 63, 250, { part: "team" }),
  ),
  text(340, 200, "ten together: 48 000 a day", {
    part: "team",
    tone: "action",
  }),
  text(340, 360, "wire, cut, point, head, pack", { part: "team" }),
];

const river: Draw = [
  factory(30, 210, 160, { part: "maker" }),
  text(110, 246, "factory", { part: "maker" }),
  path("M190 196H226V268", { part: "waste", tone: "action" }),
  path(
    "M0 280q28 -14 56 0t56 0t56 0t56 0t56 0t56 0t56 0t56 0t56 0t56 0t56 0t56 0t56 0",
    {
      part: "river",
    },
  ),
  path(
    "M0 330q28 -14 56 0t56 0t56 0t56 0t56 0t56 0t56 0t56 0t56 0t56 0t56 0t56 0t56 0",
    {
      part: "river",
    },
  ),
  path("M236 304H640", { part: "waste", tone: "action" }),
  arrow(600, 304, 650, 304, { part: "waste", tone: "action" }),
  text(400, 236, "dirty water", { part: "waste", tone: "action" }),
  house(520, 200, 54, 38, { part: "village" }),
  house(600, 200, 54, 38, { part: "village" }),
  text(586, 116, "village", { part: "village" }),
  text(110, 384, "gets the profit", { part: "maker" }),
  text(540, 384, "pays the harm", { part: "village", tone: "action" }),
];

const at = placeIn(cleanPlot);
const costs: Draw = [
  graph({
    ...cleanPlot,
    xName: "% cleaned",
    yName: "lakh taka a year",
    xMarks: [30, 60],
    yMarks: [60, 120],
    curves: [
      { f: cleaning, to: 100, part: "clean" },
      { f: (p) => harmLeft(p, 120), to: 100, part: "harm" },
      {
        f: (p) => cleaning(p) + harmLeft(p, 120),
        to: 100,
        part: "sum",
        tone: "action",
      },
    ],
  }),
  text(...at(83, 48), "cleaning", { part: "clean", at: "start" }),
  text(...at(12, 82), "harm", { part: "harm" }),
  text(...at(62, 112), "sum", { part: "sum", tone: "action" }),
  dot(...at(60, 84), { part: "best", tone: "action" }),
  path(`M${at(60, 84).join(" ")}V${at(60, 0)[1]}`, {
    part: "best",
    tone: "action",
    dashed: true,
  }),
];

const lesson: Lesson = {
  id: "economics-ethics",
  course: "Hum 1127",
  title: "Economics of technology: gains, costs and who pays",
  topics: ["Economics"],
  asked:
    "The question bank has no paper of this course yet, so this goes as deep as a question of 5 marks: how technology raises output, what it does to jobs, and costs that others pay.",
  recap: "write",
  stages: {
    pins: {
      label:
        "One worker alone makes fewer than 20 pins a day. Ten workers who share the steps, wire, cut, point, head and pack, make 48 000 a day.",
      draw: pins,
    },
    choices: {
      points: [
        "Means are scarce, and can be used in different ways",
        "So each choice gives up something else",
        "The best thing you give up is the opportunity cost",
      ],
    },
    jobs: {
      head: ["A new machine", "What happens"],
      rows: [
        ["Takes tasks", "hand sewing, copying"],
        ["Makes tasks", "repair, programs, design"],
        ["Makes goods cheap", "people buy more of them"],
        ["Shifts gains", "owners and skilled people first"],
      ],
    },
    river: {
      label:
        "A factory by a river lets dirty water run into it. The water flows down to a village. The factory gets the profit, and the village pays the harm.",
      draw: river,
    },
    sum: {
      head: ["Cost", "Who pays"],
      rows: [
        ["Private cost", "the factory: cotton, wages, power"],
        ["External cost", "others: dead fish, illness"],
        ["Social cost", "everybody together: the sum of both"],
      ],
    },
    costs: {
      label:
        "Cost over the percent of water that is cleaned. The cost of cleaning rises more and more steeply. The harm falls. The sum of both is lowest at sixty percent. The numbers are invented.",
      draw: costs,
    },
    cures: {
      points: [
        "Rules: no dirty water above a limit",
        "A tax on each unit of waste: Pigou, 1920",
        "Damages for those who are hurt",
        "Open information, so that buyers can choose",
      ],
    },
    fair: {
      head: ["Question", "Economics or ethics?"],
      rows: [
        ["How big is the cake?", "efficiency"],
        ["Who gets which piece?", "justice"],
        ["What can people do and be?", "freedom: Amartya Sen, 1999"],
      ],
    },
    write: {
      steps: [
        "Economics: scarce means, many wishes, so choices",
        "Technology raises output per worker: division of labour, machines",
        "Jobs: some vanish, others appear. Schumpeter: creative destruction",
        "Social cost = private cost + external cost, with an example",
        "Efficiency is not justice: ask who gains and who pays",
      ],
    },
  },
  scenes: [
    {
      id: "pins",
      title: "More from the same hands",
      lines: [
        {
          say: "Money, time and material are scarce. Economics studies how we choose what to do with them.",
          cue: "choices:2",
        },
        {
          say: "Whatever you choose, you give up something else. The best thing that you gave up is the opportunity cost.",
          cue: "choices:3",
        },
        {
          say: "Technology lets us get more from the same means. Adam Smith showed it with a pin factory.",
          text: "Technology lets us get more from the same means. Adam Smith showed it with a pin factory in 1776.",
          cue: "pins:alone",
        },
        {
          say: "Alone, a worker makes fewer than twenty pins a day. Ten who share the steps make forty-eight thousand.",
          cue: "pins:team",
        },
      ],
      stop: {
        question:
          "A university has money for one of two things: a new laboratory or a library. It builds the laboratory. What is the opportunity cost?",
        choices: [
          "The price of the laboratory in taka",
          "The library that it could have had",
          "The salary of the people in the laboratory",
          "Nothing, because the money was there",
        ],
        answer: 1,
        because:
          "The cost of a choice is what you give up for it, here the use of a library.",
      },
    },
    {
      id: "jobs",
      title: "Do machines take our jobs?",
      lines: [
        {
          say: "A machine takes tasks away. That hurts real people, often those with the least training.",
          cue: "jobs:1",
        },
        {
          say: "It also makes new tasks, and cheaper goods that more people can buy.",
          cue: "jobs:3",
        },
        {
          say: "Joseph Schumpeter called this creative destruction: the new grows, and the old dies.",
          text: "Joseph Schumpeter called this creative destruction (1942): the new grows, and the old dies.",
          cue: "jobs:3",
        },
        {
          say: "The gain does not go to everybody by itself. A fair society trains and supports those who lose.",
          cue: "jobs:4",
        },
      ],
    },
    {
      id: "river",
      title: "A cost that others pay",
      lines: [
        {
          say: "A dyeing factory sells cheap cloth. Its dirty water runs into the river, for free.",
          cue: "river:maker,waste,river",
        },
        {
          say: "Down the river, a village loses its fish and its health. It never bought the cloth, but it pays.",
          cue: "river:village,waste",
        },
        {
          say: "This is an external cost. The true cost for society is the private cost and the external cost together.",
          cue: "sum:3",
          formula: "\\text{social} = \\text{private} + \\text{external}",
        },
        {
          say: "How much should one clean? The numbers here are only an example. The first part is cheap, the last drops cost a lot. But the harm falls all the time.",
          cue: "costs:clean,harm",
          formula: "",
        },
        {
          say: "Best for society is where the sum of both is lowest. The factory alone would choose zero.",
          cue: "costs:sum,best",
        },
      ],
      stop: {
        question:
          "A brick kiln spends 40 lakh taka a year. Its smoke costs the farmers around it 15 lakh in lost crops. What is the social cost?",
        say: "A brick kiln spends forty lakh taka a year. Its smoke costs the farmers around it fifteen lakh in lost crops. What is the social cost?",
        choices: ["15 lakh", "25 lakh", "40 lakh", "55 lakh"],
        answer: 3,
        because:
          "$40 + 15 = 55$ lakh. The price of a brick shows only the 40, so bricks look cheaper than they are.",
      },
    },
    {
      id: "fair",
      title: "Good for whom?",
      lines: [
        {
          say: "Society has tools: limits, a tax on waste, or damages for those who are hurt. Then the factory feels the true cost.",
          cue: "cures:3",
        },
        {
          say: "Economics often asks how to make the cake bigger. Ethics asks who gets which piece.",
          cue: "fair:2",
        },
        {
          say: "Amartya Sen goes one step further. Income is a means. What counts is what people can really do and be.",
          cue: "fair:3",
        },
      ],
      stop: {
        question:
          "A machine doubles the profit of a firm, and half of the workers lose their job without help. What can we say?",
        choices: [
          "It is efficient, so it is also just",
          "Output per worker rose, but justice is another question",
          "It is just, because the machine was bought legally",
          "Nothing changed for society as a whole",
        ],
        answer: 1,
        because:
          "Efficiency compares output with input. Whether the gains and losses are shared fairly needs a judgement of its own.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Start with scarcity and choice, and show how technology raises the output of each worker.",
          cue: "write:2",
        },
        {
          say: "Then the other side: jobs that vanish, and costs that others pay. The river is a good drawing.",
          cue: "river",
        },
        {
          say: "End with two questions: is it efficient, and is it fair?",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const own = rand.of([30, 45, 60, 80]);
    const other = rand.of([8, 12, 15, 25]);
    const workers = rand.of([20, 25, 40]);
    const before = rand.of([30, 40, 50]);
    const rise = rand.of([20, 50, 80]);
    const after = before * (1 + rise / 100);
    const price = rand.of([12, 18, 24]);
    const saves = rand.of([3, 4, 6]);
    return [
      number(
        `A tannery spends ${own} lakh taka a year on wages, hides and power. Its waste costs people down the river ${other} lakh in illness and lost fish. What is the social cost, in lakh taka?`,
        own + other,
        "lakh Tk",
        `Private and external cost together: $${own} + ${other} = ${own + other}$ lakh.`,
      ),
      number(
        `${workers} workers make ${workers * before} shirts a day. With new machines the same workers make ${tidy(workers * after)}. By how many percent did output per worker rise?`,
        rise,
        "%",
        `Before: $${workers * before}/${workers} = ${before}$. After: $${tidy(workers * after)}/${workers} = ${tidy(after)}$. The rise is $${tidy(after - before)}/${before} = ${rise}\\%$.`,
      ),
      number(
        `A machine costs ${price} lakh taka and saves ${saves} lakh a year. After how many years has it paid for itself (without interest)?`,
        price / saves,
        "years",
        `$${price}/${saves} = ${price / saves}$ years. This says nothing yet about the workers whom it replaces.`,
      ),
      sort(
        rand,
        "A private or an external cost of a brick kiln?",
        {
          Private: ["Coal", "Wages of the workers", "Rent for the land"],
          External: [
            "Coughing children in the next village",
            "Mango trees that bear less fruit",
          ],
        },
        "The owner pays the private cost. People who neither make nor buy the bricks pay the external one.",
      ),
      choice(
        rand,
        "Why does a factory often clean too little, if there is no rule?",
        [
          "It pays for the cleaning, but others carry the harm",
          "Cleaning is always impossible with the technology of today",
          "The harm grows when the water becomes cleaner",
          "Customers would pay more for cloth from a dirty factory",
        ],
        "The harm is not in its books. A tax or a limit puts it there.",
      ),
      choice(
        rand,
        "What did Schumpeter mean by creative destruction?",
        [
          "New products and firms grow, and push old ones out",
          "Factories destroy nature to create more goods",
          "Workers destroy machines because they fear for their jobs",
          "Governments break up large firms to create new ones",
        ],
        "The mobile phone made new firms, and ended many public call offices. For Schumpeter this is how capitalism grows.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "A dyeing factory lets untreated water into a river. Explain private, external and social cost with this case. What can the state do, and what should an engineer do?",
      figure: {
        label:
          "The factory gets the profit. The dirty water flows to the village, which pays the harm.",
        draw: river,
      },
      guide: [
        [1, "Private cost: what the factory pays, such as cloth, dye, wages"],
        [
          1,
          "External cost: illness, dead fish and lost crops of people who are not part of the business",
        ],
        [1, "Social cost: the sum of both. The price shows only the first"],
        [1, "State: a limit, a tax on waste, or damages"],
        [
          1,
          "Engineer: plan the treatment plant from the start, measure honestly, tell about the danger",
        ],
      ],
    }),
    () => ({
      ask: "New machines destroy jobs. Do you agree? Discuss with examples from the garment industry.",
      guide: [
        [1, "Yes: machines take over tasks, such as cutting or simple sewing"],
        [
          1,
          "No: new tasks in repair, programming and design, and cheaper goods sell more",
        ],
        [1, "Schumpeter: creative destruction"],
        [
          1,
          "Who gains and who loses: owners and skilled people first, untrained workers last",
        ],
        [1, "A fair answer: training, support, and a careful pace"],
      ],
    }),
  ],
  past: { test: [], final: [] },
};
export default lesson;
