import { arrow, box, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { agePyramid, house, tidy } from "./parts-hum1127-b";

const twoPyramids: Draw = [
  agePyramid([26, 22, 17, 13, 9.5, 6.5, 4, 2], {
    cx: 170,
    base: 330,
    h: 36,
    scale: 5.4,
    part: "young",
  }),
  agePyramid([10, 11, 12, 13.5, 15, 15.5, 13, 10], {
    cx: 510,
    base: 330,
    h: 36,
    scale: 5.4,
    part: "old",
    look: { tone: "action" },
  }),
  text(170, 20, "young", { part: "young" }),
  text(510, 20, "ageing", { part: "old", tone: "action" }),
  arrow(340, 325, 340, 60, { tone: "soft" }),
  text(340, 350, "age", { tone: "soft" }),
  text(170, 390, "many births", { part: "young" }),
  text(510, 390, "few births, long life", { part: "old", tone: "action" }),
];

const city: Draw = [
  // A river along the left, fields, and a town inside a wall.
  path("M40 0q34 60 0 120t0 120t0 120t0 70", { part: "river", tone: "soft" }),
  path("M80 0q34 60 0 120t0 120t0 120t0 70", { part: "river", tone: "soft" }),
  [0, 1, 2, 3].map((i) =>
    path(
      `M${120} ${60 + i * 62}h110v46h-110zM${134} ${75 + i * 62}h82M${134} ${91 + i * 62}h82`,
      { part: "fields" },
    ),
  ),
  text(176, 340, "surplus", { part: "fields" }),
  arrow(238, 200, 292, 200, { part: "fields", tone: "action" }),
  path("M300 40H660V360H300z", { part: "wall" }),
  path("M312 52H648V348H312z", { part: "wall" }),
  text(480, 394, "a planned city", { part: "wall" }),
  box(330, 76, 140, 56, "temple", { part: "state" }),
  box(494, 76, 136, 56, "palace", { part: "state" }),
  text(480, 170, "writing, taxes", { part: "state", tone: "action" }),
  [0, 1, 2, 3].map((i) => house(340 + i * 76, 270, 44, 30, { part: "crafts" })),
  text(480, 310, "potters, smiths", { part: "crafts", tone: "action" }),
];

const phone: Draw = [
  path(
    "M70 60q0 -24 24 -24h150q24 0 24 24v290q0 24 -24 24h-150q-24 0 -24 -24z",
    { part: "have" },
  ),
  path("M88 74h162v252h-162z", { part: "have" }),
  path("M155 350h28", { part: "have" }),
  // A note of music on the screen.
  path("M152 232v-92l56 -14v92", { part: "are", tone: "action" }),
  path(
    "M128 234a14 11 0 1 0 28 0a14 11 0 1 0 -28 0zM184 220a14 11 0 1 0 28 0a14 11 0 1 0 -28 0z",
    { part: "are", tone: "action", fill: true },
  ),
  text(310, 86, "the phone:", { part: "have", at: "start" }),
  text(310, 122, "civilization,", { part: "have", at: "start" }),
  text(310, 158, "what we use", { part: "have", at: "start" }),
  text(310, 250, "the song:", { part: "are", tone: "action", at: "start" }),
  text(310, 286, "culture,", { part: "are", tone: "action", at: "start" }),
  text(310, 322, "what we feel and are", {
    part: "are",
    tone: "action",
    at: "start",
  }),
];

const lesson: Lesson = {
  id: "ageing-civilization",
  course: "Hum 1127",
  title: "Ageing, civilization and culture",
  topics: [
    "Ageing and Society",
    "Civilization",
    "Relationship between culture and civilization.",
  ],
  asked:
    "The question bank has no paper of this course yet, so this goes as deep as questions of 3 to 5 marks: problems of ageing, what a civilization is, and culture against civilization.",
  recap: "write",
  stages: {
    pyramids: {
      label:
        "Two population pyramids. The young society has a wide base and a narrow top. The ageing society has a narrow base and is widest at a higher age.",
      draw: twoPyramids,
    },
    theories: {
      head: ["Theory", "What it says about old age"],
      rows: [
        [
          "Disengagement, 1961",
          "the old and society step back from each other",
        ],
        ["Activity", "those who stay active are happier"],
        ["Modernization", "the old lose rank as a society modernizes"],
      ],
    },
    help: {
      points: [
        "Income: pensions and the old-age allowance",
        "Health: care for long illness, near home",
        "Family: support for those who give care",
        "Work and respect: use what the old know",
        "Design: ramps, lifts, large letters",
      ],
    },
    city: {
      label:
        "An early city by a river. The fields give a surplus of food. Inside the wall live potters and smiths, and there are a temple and a palace that keep writing and collect taxes.",
      draw: city,
    },
    phone: {
      label:
        "A phone with a note of music on its screen. The phone is civilization, what we use. The song is culture, what we feel and are.",
      draw: phone,
    },
    compare: {
      head: ["", "Civilization", "Culture"],
      rows: [
        ["Is", "a means", "an end"],
        ["Measure", "efficiency", "no scale"],
        ["Direction", "forward", "up or down"],
        ["Learning", "easy", "with effort"],
        ["Borrowed", "as it is", "in part"],
      ],
    },
    write: {
      steps: [
        "Ageing: the share of old people rises, by fewer births and longer life",
        "Dependency ratio: young and old for each 100 of working age",
        "Civilization: cities, surplus, crafts, writing, a state",
        "Culture is what we are, civilization what we use. MacIver and Page: measure, direction, passing on, borrowing",
        "They need each other: a tool carries culture, values guide the tool",
      ],
    },
  },
  scenes: [
    {
      id: "ageing",
      title: "A society grows old",
      lines: [
        {
          say: "In a young society many children are born, so the drawing of its ages has a wide base.",
          cue: "pyramids:young",
        },
        {
          say: "Then families have fewer children, and people live longer. The base becomes narrow and the top fills up.",
          cue: "pyramids:old",
        },
        {
          say: "That is population ageing: a rising share of old people. It is a success of medicine, and also a new task.",
          cue: "pyramids",
        },
        {
          say: "The dependency ratio measures the task: children and old people, for each hundred of working age.",
          cue: "pyramids",
          formula:
            "\\dfrac{\\text{under 15} + \\text{65 and over}}{\\text{15 to 64}} \\times 100",
        },
      ],
      stop: {
        question:
          "A society has 25 children, 65 people of working age and 10 old people in every 100. What is its dependency ratio?",
        say: "A society has twenty-five children, sixty-five people of working age and ten old people in every hundred. What is its dependency ratio?",
        choices: ["35", "About 54", "About 15", "About 186"],
        answer: 1,
        because:
          "$(25 + 10)/65 \\times 100 = 54$. For each 100 people of working age, 54 depend on them. The 35 is only their share of everybody.",
      },
    },
    {
      id: "old",
      title: "Being old in society",
      lines: [
        {
          say: "Three theories explain old age. Disengagement says that old people and society slowly let go of each other.",
          cue: "theories:1",
        },
        {
          say: "Activity theory answers that those who stay busy with work, friends and family are happier.",
          cue: "theories:2",
        },
        {
          say: "Modernization theory says that the old lose respect when schools and machines replace what they know.",
          cue: "theories:3",
        },
        {
          say: "In Bangladesh the family gives most of the care. When children leave for the city or for work abroad, others must help too.",
          cue: "help:5",
        },
      ],
    },
    {
      id: "city",
      title: "What is a civilization?",
      lines: [
        {
          say: "Good soil by a river gives more food than the farmers eat. This is the surplus, and all the rest stands on it.",
          cue: "city:river,fields",
        },
        {
          say: "Now some people can live from a craft and not from a field. They live close together, in a city.",
          cue: "city:crafts,wall",
        },
        {
          say: "A city needs order. So come rulers, taxes, law and writing. A society with all this is called a civilization.",
          cue: "city:state,wall",
        },
        {
          say: "The Indus cities are a famous case. In Bangladesh, Mahasthangarh was a walled city more than two thousand years ago.",
          cue: "city",
        },
      ],
      stop: {
        question:
          "Which of these must come first, so that a civilization can grow?",
        choices: [
          "A king with a palace",
          "Writing on clay or stone",
          "A great temple",
          "More food than the farmers need",
        ],
        answer: 3,
        because:
          "Kings, scribes and builders do not grow food. Without a surplus nobody could feed them.",
      },
    },
    {
      id: "compare",
      title: "Culture and civilization",
      lines: [
        {
          say: "Look at a phone that plays a song. The phone is civilization: a means that we use.",
          cue: "phone:have",
        },
        {
          say: "The song is culture. We want it for itself, and it shows what we are. MacIver and Page drew the line in this way.",
          cue: "phone:are",
        },
        {
          say: "You can say which phone is faster. Nobody can measure whether Lalon is better than Mozart.",
          cue: "compare:2",
        },
        {
          say: "Phones get better year by year. But a play of today need not be better than one of Shakespeare.",
          cue: "compare:3",
        },
        {
          say: "Anyone can use a phone today. But a poem needs a reader who has learned to feel it.",
          cue: "compare:4",
        },
        {
          say: "In the same way, a people borrows a tool as it is. From foreign songs and manners it takes only a part, and changes it.",
          cue: "compare:5",
        },
        {
          say: "Still, they need each other. The phone carries the song to millions, and our values decide what we build next.",
          cue: "phone",
        },
      ],
      stop: {
        question:
          "A country buys foreign trains and uses them well after a month. Its own songs and manners stay as they were. What does this show?",
        choices: [
          "Culture is easier to borrow than civilization",
          "Civilization and culture are the same thing",
          "Civilization is easier to borrow than culture",
          "A country with trains has lost its culture",
        ],
        answer: 2,
        because:
          "A tool works for anyone who learns to use it. Tastes and values are taken over slowly, and often changed on the way.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "On ageing, give the two causes, the dependency ratio, and what family and state can do.",
          cue: "write:2",
        },
        {
          say: "On civilization, build it up in order: surplus, crafts, city, state and writing.",
          cue: "write:3",
        },
        {
          say: "For the difference, give the four points of MacIver and Page. End with how the two depend on each other.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const young = rand.of([20, 24, 28, 32]);
    const old = rand.of([6, 8, 12, 16]);
    const work = 100 - young - old;
    const total = (100 * (young + old)) / work;
    const o2 = rand.of([6, 9, 12, 15]);
    const w2 = rand.of([50, 60]);
    return [
      number(
        `In a district, ${young}% of the people are under 15 and ${old}% are 65 or older. Find the dependency ratio, to one decimal.`,
        tidy(total),
        "per 100",
        `Working age: $100 - ${young} - ${old} = ${work}\\%$. So $(${young} + ${old})/${work} \\times 100 = ${tidy(total)}$.`,
      ),
      number(
        `A town has ${o2} thousand people of 65 and over and ${w2} thousand of working age. Find its old-age dependency ratio: old people for each 100 of working age.`,
        tidy((100 * o2) / w2),
        "per 100",
        `Only the old count here: $${o2}/${w2} \\times 100 = ${tidy((100 * o2) / w2)}$.`,
      ),
      choice(
        rand,
        "Which two changes together make a population old?",
        [
          "Fewer births, and longer lives",
          "More births, and longer lives",
          "Fewer births, and shorter lives",
          "More births, and more migrants of twenty",
        ],
        "Fewer births make the base narrow, and longer lives fill the top. Many births or young migrants make a population younger.",
      ),
      sort(
        rand,
        "Civilization or culture, in the sense of MacIver and Page?",
        {
          Civilization: ["A printing press", "A railway", "A banking system"],
          Culture: ["A folk song", "A poem", "The joy of a festival"],
        },
        "Civilization is the apparatus that we use to reach something. Culture is what we value for itself.",
      ),
      order(
        rand,
        "Put the growth of an early civilization in order.",
        [
          "People settle and farm by a river",
          "The harvest leaves a surplus",
          "Some people live from crafts and trade",
          "Crafts and trade gather in a city",
          "The city needs taxes, records and a state",
        ],
        "Each step needs the one before it. Without a surplus there are no craftsmen, and without a city no scribes.",
      ),
      choice(
        rand,
        "A retired engineer feels better since he teaches young people twice a week. Which theory does he support?",
        [
          "Activity theory",
          "Disengagement theory",
          "Modernization theory",
          "Cultural lag",
        ],
        "Activity theory says that staying active in new roles makes old age happier. Disengagement would expect him to withdraw.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Distinguish between culture and civilization. How do they depend on each other?",
      guide: [
        [
          2,
          "Civilization: the means and tools of life, what we use. Culture: values, art and manners, what we are",
        ],
        [
          3,
          "Three of the four differences of MacIver and Page, with examples: it can be measured or not, it moves forward or may fall, it is passed on without effort or won anew, it is borrowed as it is or in part",
        ],
        [
          2,
          "They depend on each other: tools carry culture, as print carries poems, and values decide which tools we make and how we use them",
        ],
      ],
    }),
    () => ({
      ask: "Why is the population of many countries ageing? Discuss two problems of old people in Bangladesh, and what family, state and engineers can do.",
      guide: [
        [1, "Causes: fewer births, and longer lives"],
        [
          1,
          "The dependency ratio: children and old people for each 100 of working age",
        ],
        [
          2,
          "Two problems, such as no regular income, long illness, or being alone when children move away",
        ],
        [
          3,
          "Family: care and respect. State: allowance, pension and clinics. Engineers: ramps, lifts, simple devices",
        ],
      ],
    }),
  ],
  past: { test: [], final: [] },
};
export default lesson;
