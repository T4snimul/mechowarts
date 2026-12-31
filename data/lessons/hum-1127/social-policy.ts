import { arrow, box, dot, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { person, tidy, twoCircles } from "./parts-hum1127-b";

const venn: Draw = [
  twoCircles(),
  text(174, 180, "poor, but", { part: "need out" }),
  text(174, 214, "left out", { part: "need out" }),
  text(340, 180, "helped", { part: "hit", tone: "action" }),
  text(340, 214, "rightly", { part: "hit", tone: "action" }),
  text(506, 180, "not poor,", { part: "gets leak" }),
  text(506, 214, "but paid", { part: "gets leak" }),
  text(190, 392, "need help", { part: "need" }),
  text(490, 392, "get help", { part: "gets", tone: "action" }),
];

const life: Draw = [
  arrow(20, 240, 664, 240),
  (
    [
      [70, 44, "baby", "health,", "food"],
      [220, 64, "child", "school,", "stipend"],
      [400, 104, "adult", "training,", "work"],
      [580, 92, "old", "pension,", "allowance"],
    ] as const
  ).map(([x, h, name, a, b], i) => [
    person(x, 232, h, { part: `l${i + 1}` }),
    dot(x, 240, { part: `l${i + 1}` }),
    text(x, 100, name, { part: `l${i + 1}` }),
    text(x, 284, a, { part: `l${i + 1}`, tone: "action" }),
    text(x, 318, b, { part: `l${i + 1}`, tone: "action" }),
  ]),
];

const cycle: Draw = [
  [
    [340, 44, "1 problem"],
    [566, 138, "2 goal"],
    [566, 282, "3 options"],
    [340, 376, "4 plan"],
    [114, 282, "5 carry out"],
    [114, 138, "6 check"],
  ].map(([x, y, name], i) =>
    box(Number(x) - 104, Number(y) - 30, 208, 60, String(name), {
      part: `c${i + 1}`,
    }),
  ),
  path("M448 50Q520 60 548 98M562 82L549 101L526 95", {
    part: "c2",
    tone: "action",
  }),
  arrow(566, 172, 566, 246, { part: "c3", tone: "action" }),
  path("M548 318Q520 360 452 372M470 357L450 373L474 380", {
    part: "c4",
    tone: "action",
  }),
  path("M232 372Q160 360 132 320M154 324L131 317L128 342", {
    part: "c5",
    tone: "action",
  }),
  arrow(114, 246, 114, 174, { part: "c6", tone: "action" }),
  path("M132 100Q160 60 230 50M212 65L232 49L208 41", {
    part: "c1 c6",
    tone: "action",
  }),
];

const lesson: Lesson = {
  id: "social-policy",
  course: "Hum 1127",
  title: "Social policy and planning",
  topics: ["Social Policy and Planning."],
  asked:
    "The question bank has no paper of this course yet, so this goes as deep as a question of 5 marks: what social policy is, its models, and the steps of planning.",
  recap: "write",
  stages: {
    life: {
      label:
        "A line of life from baby to old age. For the baby: health and food. For the child: school and stipend. For the adult: training and work. For the old: pension and allowance.",
      draw: life,
    },
    fields: {
      points: [
        "Social security: allowances and pensions",
        "Health",
        "Education",
        "Housing",
        "Work: wages, safety, training",
      ],
    },
    models: {
      head: ["Model", "When the state helps"],
      rows: [
        ["Residual", "last, when family and market fail"],
        ["Achievement", "by work: who works more gets more"],
        ["Redistributive", "always, as a right of all"],
      ],
    },
    cycle: {
      label:
        "Six steps of planning in a circle: problem, goal, options, plan and money, carry out, check. After the check it starts again.",
      draw: cycle,
    },
    venn: {
      label:
        "Two circles that overlap: those who need help, and those who get it. In the overlap people are helped rightly. On the left are the poor who are left out. On the right are those who are not poor but are paid.",
      draw: venn,
    },
    choices: {
      head: ["", "Only for the poor", "For everybody"],
      rows: [
        ["Cost", "lower", "higher"],
        ["Poor left out", "often", "seldom"],
        ["Feeling", "shame", "a right"],
        ["Example", "test of income", "primary school"],
      ],
    },
    write: {
      steps: [
        "Define: what the state does, by a plan, for the welfare of people",
        "Fields: social security, health, education, housing, work",
        "Three models of Titmuss: residual, achievement, redistributive",
        "Planning: problem, goal, options, plan, carry out, check",
        "Targeting: some poor are left out, some rich get in",
      ],
    },
  },
  scenes: [
    {
      id: "life",
      title: "From birth to old age",
      lines: [
        {
          say: "Everyone is weak at some time of life: as a baby, in illness, without work, and in old age.",
          cue: "life",
        },
        {
          say: "Social policy is what the state decides and does for the welfare of its people at such times.",
          cue: "life",
        },
        {
          say: "Bangladesh has seen it in this way since its social security strategy of twenty fifteen: help that follows the life of a person.",
          text: "Bangladesh has seen it in this way since its social security strategy of 2015: help that follows the life of a person.",
          cue: "life:l1,l2,l3,l4",
        },
        {
          say: "A stipend keeps a girl at school. An old-age allowance gives a small income to those who can no longer work.",
          cue: "life:l2,l4",
        },
        {
          say: "Its main fields are social security, health, education, housing and work.",
          cue: "fields:5",
        },
      ],
    },
    {
      id: "models",
      title: "Three models",
      lines: [
        {
          say: "How much should the state do? Richard Titmuss described three models.",
          cue: "models",
        },
        {
          say: "In the residual model, family and market come first. The state helps only when both have failed.",
          cue: "models:1",
        },
        {
          say: "In the achievement model, help follows work. Who earned more and paid in more gets more, as with a pension.",
          cue: "models:2",
        },
        {
          say: "In the redistributive model, services are a right of all, paid from taxes, whatever one earns.",
          cue: "models:3",
        },
      ],
      stop: {
        question:
          "A country gives free treatment to every citizen, rich or poor, and pays for it from taxes. Which model is this?",
        choices: [
          "Residual",
          "Industrial achievement",
          "Institutional redistributive",
          "None, because the rich get it too",
        ],
        answer: 2,
        because:
          "It is a right of all, and taxes move money from those who have more to those who need care.",
      },
    },
    {
      id: "plan",
      title: "Planning is a circle",
      lines: [
        {
          say: "A policy says what we want. Planning turns it into steps. First find the problem, with numbers and not only with feelings.",
          cue: "cycle:c1",
        },
        {
          say: "Set a goal that one can measure, such as every child at school by a certain year. Then compare the options.",
          cue: "cycle:c2,c3",
        },
        {
          say: "Choose one, and give it money, people and dates. Carry it out, and check what really changed.",
          cue: "cycle:c4,c5,c6",
        },
        {
          say: "What you learn from the check starts the next round. Many plans fail because nobody looks back.",
          cue: "cycle:c6,c1",
        },
      ],
      stop: {
        question:
          "A city wants fewer deaths on the road. Which goal is best for a plan?",
        choices: [
          "To make the roads safe and modern",
          "To build more bridges than last year",
          "To make people think more about safety",
          "To halve deaths of pedestrians within five years",
        ],
        answer: 3,
        because:
          "It says what, for whom, how much and until when. So the city can check it at the end.",
      },
    },
    {
      id: "target",
      title: "Who gets the help?",
      lines: [
        {
          say: "Money is short, so many programmes are only for the poor. But who is poor? The list always has mistakes.",
          cue: "venn:need,gets",
        },
        {
          say: "Some poor people are left out. They have no papers, or no friend in the council. This is an exclusion error.",
          cue: "venn:out,need",
        },
        {
          say: "Others get help and do not need it. This is an inclusion error.",
          cue: "venn:leak,gets",
        },
        {
          say: "If the state helps everybody, it leaves out few people, but it pays more.",
          cue: "choices:2",
        },
      ],
      stop: {
        question:
          "An old widow without any income is not on the list for the allowance, because she never got a birth paper. What is this?",
        choices: [
          "An exclusion error",
          "An inclusion error",
          "The residual model",
          "A latent function",
        ],
        answer: 0,
        because:
          "She needs help and does not get it. An inclusion error would be a rich man on the list.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define social policy, and name its fields with one programme of Bangladesh.",
          cue: "write:2",
        },
        {
          say: "Then the three models with the name of Titmuss, and the circle of planning.",
          cue: "write:4",
        },
        {
          say: "Close with the two circles: who needs help, and who really gets it.",
          cue: "venn",
        },
      ],
    },
  ],
  practice: (rand) => {
    const poor = rand.of([200, 250, 400, 500]);
    const hit = rand.of([0.5, 0.6, 0.8]);
    const helped = Math.round(poor * hit);
    const extra = rand.of([40, 50, 100]);
    const money = rand.of([600, 700, 800]);
    const homes = rand.of([1500, 2000, 2500]);
    return [
      number(
        `A union has ${poor} poor old people. ${helped} of them are on the list for an allowance. What percent of the poor are left out (exclusion error)?`,
        tidy((100 * (poor - helped)) / poor),
        "%",
        `Left out are $${poor} - ${helped} = ${poor - helped}$, and $${poor - helped}/${poor} \\times 100 = ${tidy((100 * (poor - helped)) / poor)}\\%$.`,
      ),
      number(
        `On a list of ${helped + extra} people who get an allowance, ${extra} are not poor. What percent of the list is an inclusion error? One decimal.`,
        tidy((100 * extra) / (helped + extra)),
        "%",
        `Divide by all on the list: $${extra}/${helped + extra} \\times 100 = ${tidy((100 * extra) / (helped + extra))}\\%$.`,
      ),
      number(
        `A programme pays Tk ${money} a month to each of ${homes} families. What does it cost in a year, in lakh taka? (1 lakh = 100,000)`,
        (money * homes * 12) / 100000,
        "lakh Tk",
        `$${money} \\times ${homes} \\times 12 = ${(money * homes * 12) / 1_000_000}$ million taka. One million is 10 lakh, so it is ${(money * homes * 12) / 100_000} lakh.`,
      ),
      order(
        rand,
        "Put the steps of planning in order.",
        [
          "Find the problem, with numbers",
          "Set a goal that can be measured",
          "Compare the options and choose one",
          "Give it money, people and dates, and carry it out",
          "Check what changed",
        ],
        "Without a goal you cannot compare options, and without a goal in numbers you cannot check the result.",
      ),
      sort(
        rand,
        "Which model of Titmuss is it?",
        {
          Residual: ["Food only for families who have nothing left"],
          Achievement: [
            "A pension that grows with the years of work",
            "Sick pay from a fund of the workers",
          ],
          Redistributive: [
            "Free school for every child",
            "Tax-paid hospitals for all",
          ],
        },
        "Residual: last help. Achievement: by work and payments. Redistributive: a right of all, paid by taxes.",
      ),
      choice(
        rand,
        "A programme changes from only for the poor to everyone over 65. What will most likely happen?",
        [
          "Fewer poor are left out, and it costs more",
          "More poor are left out, and it costs less",
          "Fewer poor are left out, and it costs less",
          "More poor are left out, and it costs more",
        ],
        "When nobody has to prove that he is poor, few are missed. But all old people have to be paid, also the rich.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "What is social policy? Explain three models of it, and give an example from Bangladesh.",
      guide: [
        [
          1,
          "What the state decides and does, by a plan, for the welfare of its people",
        ],
        [
          3,
          "Residual, industrial achievement, institutional redistributive (Titmuss), each explained",
        ],
        [
          1,
          "An example, such as the old-age allowance or a stipend for girls, and the model it belongs to",
        ],
      ],
    }),
    () => ({
      ask: "Describe the steps of social planning, using the problem of children who leave school early in your area.",
      guide: [
        [1, "Problem in numbers: how many leave, in which class, and why"],
        [1, "A goal that can be measured, with a year"],
        [
          2,
          "Options compared, such as stipend, school meals, a nearer school, and a choice with money, people and dates",
        ],
        [1, "Carrying it out, with a responsible office"],
        [1, "Check against the goal, and correct the plan"],
      ],
    }),
  ],
  past: { test: [], final: [] },
};
export default lesson;
