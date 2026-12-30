import {
  arrow,
  box,
  chain,
  dot,
  graph,
  path,
  placeIn,
  text,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { mostRice, ppcPlot } from "./parts-economics";

const at = placeIn(ppcPlot);
const spot = (machines: number, rice: number, name: string, part: string) => {
  const [x, y] = at(machines, rice);
  return [
    dot(x, y, { part, tone: "action" }),
    text(x + 18, y - 20, name, { part, tone: "action", at: "start" }),
  ];
};

const lesson: Lesson = {
  id: "economics-definition",
  course: "Hum 2127",
  title: "What economics studies",
  topics: ["Definition of Economics"],
  asked:
    "In five of the ten finals we have, for 2 to 6 marks: the definition, and the central problems of a society. The class test of 2023 was almost only about them.",
  recap: "write",
  stages: {
    choice: {
      label:
        "Five hundred taka on the left. Three things on the right cost five hundred taka each: a textbook, a bus ticket home, and shoes.",
      draw: [
        box(20, 160, 170, 90, "500 Tk", { part: "money" }),
        arrow(194, 190, 396, 80, { part: "book" }),
        arrow(194, 205, 396, 205, { part: "bus", dashed: true }),
        arrow(194, 220, 396, 330, { part: "shoes", dashed: true }),
        box(400, 40, 240, 80, "textbook", { part: "book", tone: "action" }),
        box(400, 165, 240, 80, "bus home", { part: "bus" }),
        box(400, 290, 240, 80, "shoes", { part: "shoes" }),
      ],
    },
    logic: {
      label:
        "Scarcity leads to a choice, and a choice leads to an opportunity cost.",
      draw: chain(["scarcity", "choice", ["opportunity", "cost"]], { h: 110 }),
    },
    who: {
      head: ["Who", "Economics is about", "Remark"],
      rows: [
        ["Smith", "wealth", "forgets people"],
        [
          "Marshall",
          "people in daily life, welfare",
          "welfare is hard to measure",
        ],
        ["Robbins", "many wants, scarce means", "the modern definition"],
        ["Samuelson", "scarcity, growth, sharing", "joins the others"],
      ],
    },
    critics: {
      points: [
        "He does not judge the wants, so welfare is left out",
        "He takes the means as fixed, so growth is left out",
        "When many have no work, labour is not scarce at all",
      ],
    },
    ppc: {
      label:
        "The production possibility curve of a country that makes rice and machines. Point U lies inside the curve, A and B lie on it, and N lies outside. A second, dashed curve lies further out.",
      draw: [
        graph({
          ...ppcPlot,
          xName: "machines",
          yName: "rice",
          curves: [
            { f: (x) => mostRice(x), to: 60, part: "curve" },
            {
              f: (x) => mostRice(x, 0.3),
              to: 78,
              part: "grow",
              tone: "action",
              dashed: true,
            },
          ],
        }),
        spot(25, mostRice(25), "A", "on"),
        spot(45, mostRice(45), "B", "on"),
        spot(20, 48, "U", "in"),
        spot(66, 128, "N", "out"),
        path(
          `M${at(25, mostRice(25)).join(" ")}V${at(0, mostRice(45))[1]}H${at(45, 0)[0]}`,
          { part: "cost", dashed: true },
        ),
      ],
    },
    three: {
      head: ["Problem", "It asks", "Example"],
      rows: [
        ["What?", "which goods, and how many", "rice or machines"],
        ["How?", "with which method", "many workers or robots"],
        ["For whom?", "who gets the goods", "by income or by need"],
      ],
    },
    systems: {
      head: ["Economy", "Who answers"],
      rows: [
        ["Market", "prices and profit"],
        ["Command", "a plan of the state"],
        ["Mixed", "both together"],
      ],
    },
    micro: {
      head: ["", "Micro", "Macro"],
      rows: [
        ["Looks at", "one person, one firm", "the whole country"],
        ["Prices", "of one good", "of all goods together"],
        ["Asks", "why is rice dearer?", "why is everything dearer?"],
        ["Tool", "demand and supply", "total demand and supply"],
      ],
    },
    write: {
      steps: [
        "Define: many wants, scarce means, the best use",
        "Scarcity, choice, opportunity cost, with one example",
        "Critics: welfare, growth, idle labour",
        "Draw the curve with a point inside, on it, outside",
        "What, how, for whom: a line and an example each",
      ],
    },
  },
  scenes: [
    {
      id: "choice",
      title: "Too many wants",
      lines: [
        {
          say: "You have five hundred taka. A textbook costs that much. So does the bus ticket home, and so do new shoes.",
          cue: "choice",
        },
        {
          say: "Our wants have no end. But money, time, land and machines do. This is scarcity.",
          cue: "choice:money",
        },
        {
          say: "So you have to choose. You buy the book, and you stay here over the weekend.",
          cue: "choice:money,book",
        },
        {
          say: "The best thing that you gave up is the opportunity cost of the book. Here it is the trip home.",
          cue: "choice:bus",
        },
        {
          say: "It's the same for a whole country. Scarcity forces a choice, and every choice costs something else.",
          cue: "logic:1,2,3",
        },
      ],
      stop: {
        question:
          "Tonight you can teach for 400 Tk, help in a shop for 300 Tk, or go to bed early. You go to bed. What is the opportunity cost?",
        say: "Tonight you can teach for four hundred taka, help in a shop for three hundred, or go to bed early. You go to bed. What is the opportunity cost?",
        choices: [
          "Nothing, because sleep is free",
          "300 Tk",
          "400 Tk",
          "700 Tk",
        ],
        answer: 2,
        because:
          "Only the best thing you gave up counts, not the sum. You could not have done both jobs in one evening.",
      },
    },
    {
      id: "define",
      title: "From wealth to scarcity",
      lines: [
        {
          say: "Adam Smith called economics the study of wealth. Many felt that he had forgotten people.",
          cue: "who:1",
        },
        {
          say: "Alfred Marshall turned to people: how they earn and spend in ordinary life, and what makes them better off.",
          cue: "who:2",
        },
        {
          say: "Lionel Robbins gave the modern definition. People have many wants, and scarce means that can be used in several ways.",
          cue: "who:3",
        },
        {
          say: "His critics say that he never judges the wants, that he takes the means as fixed, and that he can't explain idle workers.",
          cue: "critics:3",
        },
        {
          say: "So newer books, such as Samuelson's, add how the means grow, and how the goods are shared.",
          cue: "who:4",
        },
      ],
    },
    {
      id: "curve",
      title: "Scarcity in one picture",
      lines: [
        {
          say: "Let a country make only rice and machines. When everybody works, it can reach any point on this curve.",
          cue: "ppc:curve",
        },
        {
          say: "Move from A to B. You get more machines, and lose some rice. The lost rice is the opportunity cost.",
          cue: "ppc:curve,on,cost",
        },
        {
          say: "At U, workers or land lie idle. At N the country would need more than it has.",
          cue: "ppc:curve,in,out",
        },
        {
          say: "Better technology or more skilled people push the whole curve out. That is growth.",
          cue: "ppc:curve,grow",
        },
      ],
      stop: {
        question:
          "Half of the factories stand still. Where is the country now?",
        choices: [
          "Outside the curve",
          "Inside the curve",
          "On the curve, near the machines",
          "The curve itself moves in",
        ],
        answer: 1,
        because:
          "The factories are still there, so the curve stays. The country only makes less than it could. When they run again, it gets more of both goods without giving up anything.",
      },
    },
    {
      id: "three",
      title: "Three central problems",
      lines: [
        {
          say: "Because of scarcity, every society must answer three questions. First, what to produce, and how much of it?",
          cue: "three:1",
        },
        {
          say: "Second, how to produce it? Many workers can sew a shirt, or a few workers with costly machines.",
          cue: "three:2",
        },
        {
          say: "Third, for whom? Somebody has to get the goods, and there are never enough for all.",
          cue: "three:3",
        },
        {
          say: "In a market, prices give the answers. In a command economy the state does. Most countries, like Bangladesh, mix both.",
          cue: "systems:3",
        },
        {
          say: "People also follow incentives. When onions sell for more, farmers plant more, and nobody has to order it.",
          cue: "systems:1",
        },
        {
          say: "Microeconomics looks at one buyer, one firm or one price. Macroeconomics looks at the whole country.",
          cue: "micro:4",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Start with the definition: many wants, scarce means, and the best use of them.",
          cue: "write:1",
        },
        {
          say: "Add a small example of your own with its opportunity cost, and what the critics say if they ask for it.",
          cue: "write:3",
        },
        {
          say: "For the central problems, draw the curve with its three points.",
          cue: "write:4",
        },
        {
          say: "Then what, how and for whom. An example for each earns the last marks.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const jobs = rand.mix([
      ["a tuition", rand.of([500, 550, 600])],
      ["a data entry job", rand.of([350, 400, 450])],
      ["work in a shop", rand.of([200, 250, 300])],
    ] as [string, number][]);
    const best = Math.max(...jobs.map(([, pay]) => pay));
    const all = jobs.reduce((sum, [, pay]) => sum + pay, 0);
    const rice = rand.of([60, 70, 80, 90]);
    const lost = rand.of([12, 15, 18, 24]);
    const gained = rand.of([3, 6]);
    return [
      number(
        `You keep Friday free for a cricket match. You could have earned money instead, with one of these: ${jobs.map(([name, pay]) => `${name} for ${pay} Tk`).join(", ")}. What is the opportunity cost of the match, counted in money?`,
        best,
        "Tk",
        `Only the best thing that you gave up counts: ${best} Tk. The sum of ${all} Tk is wrong, because you could take only one of the jobs.`,
        0.1,
      ),
      number(
        `A country moves along its production possibility curve. Rice falls from ${rice} to ${rice - lost} tonnes, and machines rise from 10 to ${10 + gained}. How many tonnes of rice does one more machine cost?`,
        lost / gained,
        "tonnes",
        `It gives up $${rice} - ${rice - lost} = ${lost}$ tonnes for ${gained} machines. So one machine costs $${lost}/${gained} = ${lost / gained}$ tonnes.`,
        0.5,
      ),
      sort(
        rand,
        "Micro or macro?",
        {
          Microeconomics: [
            "The price of eggs in one town",
            "How many workers a garment factory hires",
            "What a student does with 200 Tk",
          ],
          Macroeconomics: [
            "How many people in the country have no job",
            "The rise of all prices together",
            "The output of the whole country",
          ],
        },
        "Micro looks at one person, one firm or one market. Macro adds everything up.",
      ),
      sort(
        rand,
        "Which central problem is it?",
        {
          What: ["More hospitals, or more roads?"],
          How: [
            "Harvest by hand, or with a machine?",
            "Weld with workers, or with a robot?",
          ],
          "For whom": ["Who gets the new flats?"],
        },
        "What is about the goods, how is about the method, and for whom is about the people who get them.",
      ),
      choice(
        rand,
        "How can a country reach a point outside its production possibility curve?",
        [
          "With better technology or more resources",
          "By giving work to its idle workers",
          "By making less rice and more machines",
          "By raising all prices",
        ],
        "Idle workers only bring it from the inside to the curve. Making other goods moves it along the curve. Only growth pushes the curve out. Trade with other countries can help too.",
      ),
      choice(
        rand,
        "Which of these is a criticism of the definition by Robbins?",
        [
          "It says nothing about how resources grow",
          "It looks only at gold and money",
          "It forgets that wants are unlimited",
          "It says that resources are free",
        ],
        "Robbins takes the means as fixed, so growth has no place. Looking only at wealth was the complaint about Adam Smith.",
      ),
      order(
        rand,
        "Put these ideas in the order in which they came.",
        [
          "Economics is the study of wealth",
          "Economics studies people in ordinary life",
          "Economics is about scarce means and many wants",
          "Economics also asks about growth and sharing",
        ],
        "Smith, Marshall, Robbins, Samuelson. Each one answers what people missed in the one before.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "What are the central problems of an economy? Explain them with a production possibility curve.",
      guide: [
        [
          1,
          "They come from scarcity: wants have no end, resources do, so a society has to choose",
        ],
        [
          1,
          "What to produce, and how much: a point on the curve, with an example of two goods",
        ],
        [
          1,
          "How to produce: with many workers or with much capital. The wrong method leaves you inside the curve",
        ],
        [1, "For whom to produce: how the goods are shared among the people"],
        [
          2,
          "The curve, with both axes named, a point inside (idle resources), points on it, and one outside (out of reach)",
        ],
      ],
    }),
    () => ({
      ask: "Explain the modern definition of economics. What do its critics say?",
      guide: [
        [
          1,
          "Lionel Robbins: economics studies what people do when they have many wants, and scarce means with several uses",
        ],
        [
          2,
          "The three ideas in it: unlimited wants, scarce means, other uses of the same means. So people have to choose",
        ],
        [1, "Critics: it does not judge the wants, so welfare is left out"],
        [1, "The means are taken as fixed, so growth is left out"],
        [1, "It can't explain a slump, when workers are plenty and idle"],
      ],
    }),
  ],
  past: {
    test: [
      "9a25083c-3080-4c11-a9ca-590481fd399a",
      "a6141182-e8a4-49e2-8bf1-37374a1f0135",
      "c9a6306e-516a-4e6f-ae9e-bfda5c1e5499",
      "f6cda18e-624e-4585-b9d9-306b9696da8f",
    ],
    final: [
      "bc4f2667-7a11-4391-8040-576fe9d8d76c",
      "53a45669-b766-4647-ac08-8dfd968e04ec",
      "90298210-11fa-49e1-9e72-d4c2423942e0",
      "1ebf0e2e-1678-48c7-9370-1d05041a89ea",
      "c562ebc1-e52b-4170-8e0c-dbe7c29e2b91",
      "eaf8d432-4103-4312-8772-5506cdb6a0bb",
    ],
  },
};
export default lesson;
