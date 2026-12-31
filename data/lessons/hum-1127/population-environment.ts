import {
  dot,
  graph,
  line,
  placeIn,
  text,
  type Draw,
  type Graph,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { birthsAt, deathsAt, tidy } from "./parts-hum1127-b";

const old: Graph = { at: [60, 44, 480, 300], x: [0, 5.4], y: [0, 34] };
const inOld = placeIn(old);
const malthus: Draw = [
  graph({
    ...old,
    xName: "generations",
    xMarks: [1, 2],
    curves: [
      { f: (n) => 2 ** n, to: 5, part: "people", tone: "action" },
      { f: (n) => 1 + n, to: 5.2, part: "food" },
    ],
  }),
  [1, 2, 3, 4, 5].map((n) => [
    dot(...inOld(n, 2 ** n), { part: "people", tone: "action" }),
    dot(...inOld(n, 1 + n), { part: "food" }),
  ]),
  text(424, 120, "people", { part: "people", tone: "action", at: "end" }),
  text(424, 152, "2, 4, 8, 16", {
    part: "people",
    tone: "action",
    at: "end",
    small: true,
  }),
  text(556, 270, "food", { part: "food", at: "start" }),
  text(556, 304, "2, 3, 4, 5", { part: "food", at: "start", small: true }),
];

const plot: Graph = { at: [60, 60, 570, 270], x: [0, 100], y: [0, 45] };
const at = placeIn(plot);
const half = (t: number, part: string): Draw =>
  line(at(t, 0)[0], 284, at(t, 0)[0], 330, {
    part,
    dashed: true,
    tone: "soft",
  });
const transition: Draw = [
  graph({
    ...plot,
    yName: "for 1000 people",
    curves: [
      { f: birthsAt, part: "births" },
      { f: deathsAt, part: "deaths", tone: "action" },
    ],
  }),
  half(20, "s1 s2"),
  half(47, "s2 s3"),
  half(75, "s3 s4"),
  (
    [
      [10, "1", "s1"],
      [33, "2", "s2"],
      [61, "3", "s3"],
      [87, "4", "s4"],
    ] as const
  ).map(([t, name, part]) =>
    text(at(t, 0)[0], 356, name, { part, tone: "action" }),
  ),
  text(340, 392, "stage of the transition"),
  text(...at(83, 28), "births", { part: "births" }),
  text(...at(10, 28), "deaths", { part: "deaths", tone: "action" }),
  text(330, 176, "growth", { part: "gap" }),
];

const lesson: Lesson = {
  id: "population-environment",
  course: "Hum 1127",
  title: "Population and the environment",
  topics: ["Population and The Environment."],
  asked:
    "The question bank has no paper of this course yet, so this goes as deep as a question of 5 to 7 marks: Malthus, the demographic transition with a drawing, and how people press on nature.",
  recap: "write",
  stages: {
    malthus: {
      label:
        "The idea of Malthus. People double each generation, 2, 4, 8, 16, so the curve bends upwards. Food only adds the same amount each time, 2, 3, 4, 5, so it is a straight line.",
      draw: malthus,
    },
    answers: {
      head: ["Who", "What they say"],
      rows: [
        ["Malthus, 1798", "people grow faster than food: hunger"],
        ["Boserup, 1965", "need makes people invent better farming"],
        ["Marx", "poverty comes from unequal shares"],
      ],
    },
    transition: {
      label:
        "Birth rate and death rate over time in four stages. Stage 1: both high. Stage 2: deaths fall, births stay high. Stage 3: births fall too. Stage 4: both low. Between the two curves is the growth of the population.",
      draw: transition,
    },
    stages: {
      head: ["Stage", "Births", "Deaths", "Growth"],
      rows: [
        ["1", "high", "high", "very small"],
        ["2", "high", "falling", "fast"],
        ["3", "falling", "low", "slower"],
        ["4", "low", "low", "very small"],
      ],
    },
    impact: {
      head: ["Factor", "Meaning"],
      rows: [
        ["$P$", "how many people"],
        ["$A$", "how much each one uses"],
        ["$T$", "harm for each thing made"],
      ],
    },
    press: {
      head: ["Pressure", "In Bangladesh"],
      rows: [
        ["Land", "homes and kilns on farm land"],
        ["Water", "falling ground water, dirty rivers"],
        ["Air", "traffic, kilns, dust"],
        ["Climate", "salt water and storms on the coast"],
      ],
    },
    cures: {
      points: [
        "School for girls, health care, family planning",
        "More food from the same land, without poison",
        "Clean energy, less waste, repair",
        "Shared rules for rivers, forests and air",
      ],
    },
    write: {
      steps: [
        "Malthus, 1798, and the answer of Boserup, 1965",
        "Demographic transition: draw two curves, four stages",
        "Growth in percent = (births - deaths) / 10",
        "Impact = people x use x technology",
        "Pressures and cures, with cases from Bangladesh",
      ],
    },
  },
  scenes: [
    {
      id: "malthus",
      title: "Too many people?",
      lines: [
        {
          say: "In seventeen ninety-eight, Thomas Malthus was worried. People double and double again: two, four, eight, sixteen.",
          text: "In 1798, Thomas Malthus was worried. People double and double again: 2, 4, 8, 16.",
          cue: "malthus:people",
        },
        {
          say: "Food grows only step by step: two, three, four, five. So hunger must come, he said.",
          text: "Food grows only step by step: 2, 3, 4, 5. So hunger must come, he said.",
          cue: "malthus:food,people",
        },
        {
          say: "It did not come in that way, because technology raised the harvests. And later families became smaller.",
          cue: "answers:1",
        },
        {
          say: "Ester Boserup turned the idea around. When people are many, they invent better ways to farm.",
          cue: "answers:2",
        },
      ],
      stop: {
        question:
          "Bangladesh has more than twice as many people as in 1971, and grows far more rice on less farm land. Whose idea does this support?",
        say: "Bangladesh has more than twice as many people as in nineteen seventy-one, and grows far more rice on less farm land. Whose idea does this support?",
        choices: [
          "Malthus: food can grow only step by step",
          "Boserup: need drives better farming",
          "Wirth: density changes the way of life",
          "Merton: every plan has a latent function",
        ],
        answer: 1,
        because:
          "New seeds, irrigation and fertiliser let the harvest grow faster than the people. But they cost water and soil, so the question stays open.",
      },
    },
    {
      id: "transition",
      title: "Four stages",
      lines: [
        {
          say: "Why does a population first grow fast, and then slow down? Look at births and deaths, for each thousand people.",
          cue: "transition:births,deaths",
        },
        {
          say: "In stage one, both are high. Many are born, many die, and the number hardly changes.",
          cue: "transition:s1,births,deaths",
        },
        {
          say: "In stage two, vaccines, clean water and food push deaths down. Births stay high, so the gap opens and people grow fast.",
          cue: "transition:s2,gap,births,deaths",
        },
        {
          say: "In stage three, births fall too. Children survive, girls go to school, and families plan.",
          cue: "transition:s3,births,deaths",
        },
        {
          say: "In stage four both are low, and growth is small again. This is the demographic transition.",
          cue: "transition:s4,births,deaths",
        },
        {
          say: "In Bangladesh, a woman had more than six children around nineteen seventy. In twenty twenty-three it was a little over two.",
          text: "In Bangladesh, a woman had more than six children around 1970. In 2023 it was a little over two.",
          cue: "stages:3",
        },
      ],
      stop: {
        question: "In which stage does a population grow fastest, and why?",
        choices: [
          "In stage one, because the most children are born",
          "In stage four, because people live longest",
          "Around stage two, because deaths have fallen and births not yet",
          "It grows equally fast in all of the stages",
        ],
        answer: 2,
        because:
          "Growth is the gap between births and deaths. In stage one the many deaths cancel the births.",
      },
    },
    {
      id: "growth",
      title: "Growth in numbers",
      lines: [
        {
          say: "Say that thirty are born and ten die, for each thousand people. Then twenty more live, and that is two percent.",
          cue: "transition:gap,births,deaths",
          formula: "g = \\dfrac{30 - 10}{10} = 2\\%",
        },
        {
          say: "With two percent a year, the number doubles in about thirty-five years.",
          cue: "transition:gap",
          formula: "\\text{years to double} \\approx \\dfrac{70}{g} = 35",
        },
      ],
    },
    {
      id: "impact",
      title: "Not only how many",
      lines: [
        {
          say: "How hard do we press on nature? Paul Ehrlich and John Holdren wrote it as three factors in the early nineteen seventies.",
          text: "How hard do we press on nature? Paul Ehrlich and John Holdren wrote it as three factors in the early 1970s.",
          cue: "impact",
          formula: "I = P \\times A \\times T",
        },
        {
          say: "The number of people, what each one uses, and the harm for each thing we make. An engineer works on the last one.",
          cue: "impact:3",
        },
        {
          say: "So a rich country with few people can do more harm than a poor one with many.",
          cue: "impact:2",
        },
        {
          say: "In Bangladesh we feel it all: less farm land, falling ground water, dirty air, and a coast that turns salty.",
          cue: "press:4",
          formula: "",
        },
      ],
      stop: {
        question:
          "The number of people stays the same, each uses twice as much, and technology halves the harm for each thing. What happens to the impact?",
        choices: [
          "It stays the same",
          "It doubles",
          "It halves",
          "It becomes four times as large",
        ],
        answer: 0,
        because:
          "$1 \\times 2 \\times \\tfrac{1}{2} = 1$. Better technology only made up for the higher use.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Start with Malthus, and answer him with Boserup.",
          cue: "write:1",
        },
        {
          say: "Draw the two curves with four stages, and say why each curve falls. This is the heart of the answer.",
          cue: "transition",
        },
        {
          say: "Close with pressures on nature, and with cures such as school for girls and clean energy.",
          cue: "cures:4",
        },
      ],
    },
  ],
  practice: (rand) => {
    const births = rand.of([20, 25, 30, 38]);
    const deaths = rand.of([6, 8, 10]);
    const g = tidy((births - deaths) / 10);
    const pace = rand.of([1, 1.4, 2, 2.8]);
    const people = rand.of([90, 120, 150]);
    const area = rand.of([80, 100, 125]);
    const p = rand.of([10, 20, 25]);
    const a = rand.of([20, 30, 50]);
    const t = rand.of([20, 30, 40]);
    const impact = ((1 + p / 100) * (1 + a / 100) * (1 - t / 100) - 1) * 100;
    return [
      number(
        `In a country ${births} children are born and ${deaths} people die in a year, for each 1000 people. Nobody moves in or out. How fast does it grow, in percent a year?`,
        g,
        "%",
        `$${births} - ${deaths} = ${births - deaths}$ more for each 1000, and that is ${g} for each 100.`,
      ),
      number(
        `A population grows by ${pace}% a year. After about how many years has it doubled? Use the rule of 70.`,
        tidy(70 / pace),
        "years",
        `$70/${pace} = ${tidy(70 / pace)}$ years.`,
        3,
      ),
      number(
        `A country has ${people} million people on ${area} thousand square kilometres. What is its density, in people per square kilometre?`,
        tidy((people * 1000) / area),
        "per km²",
        `$${people}\\,000\\,000/${area}\\,000 = ${tidy((people * 1000) / area)}$ people on each square kilometre.`,
      ),
      number(
        `People grow by ${p}%, the use of each one by ${a}%, and technology cuts the harm for each thing by ${t}%. By how many percent does the impact $I = PAT$ change? Give a minus sign if it falls. One decimal.`,
        tidy(impact),
        "%",
        `$${tidy(1 + p / 100, 2)} \\times ${tidy(1 + a / 100, 2)} \\times ${tidy(1 - t / 100, 2)} = ${tidy(1 + impact / 100, 3)}$, so it changes by $${tidy(impact)}\\%$.`,
        3,
      ),
      order(
        rand,
        "Put the demographic transition in order.",
        [
          "Births and deaths are both high",
          "Deaths fall, births stay high",
          "Births fall, deaths are already low",
          "Births and deaths are both low",
        ],
        "Deaths fall first, because medicine and food act fast. Habits about the size of a family follow later, a kind of cultural lag.",
      ),
      sort(
        rand,
        "Who would say this?",
        {
          Malthus: [
            "People will always grow faster than food",
            "Hunger and war bring the number down",
          ],
          Boserup: [
            "More people means more hands and new ideas",
            "Need makes farmers use the land better",
          ],
        },
        "Malthus fears the limit of food. Boserup trusts that need makes people inventive.",
      ),
      choice(
        rand,
        "Which measure lowers the birth rate in a lasting and fair way?",
        [
          "Longer schooling and health care for girls",
          "Higher prices for rice and for medicine",
          "Fewer vaccines for small children",
          "A ban on moving from village to town",
        ],
        "Educated women marry later and can choose. When children survive, families have fewer. The other three only make people suffer.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Explain the theory of demographic transition with a drawing. In which stage is Bangladesh, and why?",
      figure: {
        label:
          "Birth rate and death rate in four stages. The gap between them is the growth.",
        draw: transition,
      },
      guide: [
        [
          2,
          "Drawing: two curves, deaths fall first, births later, four stages",
        ],
        [2, "Each stage in a sentence, with the reason why the rate falls"],
        [
          2,
          "Bangladesh: late in stage three. Deaths are low, and births fell from more than six children for each woman to a little over two",
        ],
        [1, "Growth goes on for a while, because there are many young people"],
      ],
    }),
    () => ({
      ask: "How does population growth affect the environment? Use $I = PAT$, two examples from Bangladesh, and the views of Malthus and Boserup.",
      guide: [
        [
          2,
          "Impact is people times use times technology. It is not only the number that counts",
        ],
        [
          2,
          "Two examples, such as farm land lost to homes, or falling ground water",
        ],
        [1, "Malthus, 1798: people outgrow the food"],
        [1, "Boserup, 1965: need drives better farming"],
        [1, "Cures: education, family planning, cleaner technology"],
      ],
    }),
  ],
  past: { test: [], final: [] },
};
export default lesson;
