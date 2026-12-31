import {
  arrow,
  box,
  circle,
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

const bikes: Draw = [
  line(10, 330, 670, 330, { tone: "soft" }),
  // The high wheeler of the 1870s.
  circle(150, 220, 110, [], { part: "high" }),
  circle(292, 302, 28, [], { part: "high" }),
  path(
    "M150 220V104M126 100h44M150 116Q262 130 284 278M176 112q18 -14 36 6M150 220l26 34h14",
    { part: "high" },
  ),
  text(170, 374, "high wheel, 1870s", { part: "high" }),
  // The safety bicycle of the 1880s, with a chain to the rear wheel.
  circle(436, 264, 66, [], { part: "safe", tone: "action" }),
  circle(608, 264, 66, [], { part: "safe", tone: "action" }),
  circle(518, 272, 13, [], { part: "safe", tone: "action" }),
  path(
    "M436 264L486 180L570 180L608 264M486 180L518 272L570 180M436 264L518 272M436 256L518 259M436 272L518 285M480 170h-14h28M570 180l-6 -26h26M518 272l14 22h12",
    { part: "safe", tone: "action" },
  ),
  text(522, 374, "safety, 1885", { part: "safe", tone: "action" }),
  text(522, 110, "low, with a chain", { part: "safe", tone: "action" }),
];

const views: Draw = [
  box(20, 50, 230, 74, "technology", { part: "det" }),
  arrow(256, 87, 424, 87, { part: "det" }),
  box(430, 50, 230, 74, "society", { part: "det" }),
  text(340, 150, "determinism", { part: "det" }),
  box(20, 250, 230, 74, "technology", { part: "shape", tone: "action" }),
  arrow(256, 270, 424, 270, { part: "shape", tone: "action" }),
  arrow(424, 306, 256, 306, { part: "shape", tone: "action" }),
  box(430, 250, 230, 74, "society", { part: "shape", tone: "action" }),
  text(340, 350, "each shapes the other", { part: "shape", tone: "action" }),
];

const plot: Graph = { at: [30, 70, 600, 240], x: [-3, 3], y: [0, 0.42] };
const at = placeIn(plot);
const bell = (t: number) => Math.exp(-(t * t) / 2) / Math.sqrt(2 * Math.PI);
const cut = (t: number, part: string): Draw => {
  const [x, y] = at(t, bell(t));
  return line(x, y, x, 310, { part, dashed: true });
};
const slice = (
  t: number,
  y: number,
  share: string,
  name: string,
  row: number,
  part: string,
): Draw => [
  text(at(t, 0)[0], y, share, { part, small: true, tone: "action" }),
  text(at(t, 0)[0], 342 + row * 36, name, { part, small: true }),
];
const adopters: Draw = [
  arrow(20, 310, 660, 310),
  graph({ ...plot, curves: [{ f: bell }] }).slice(-1),
  cut(-2, "s1 s2"),
  cut(-1, "s2 s3"),
  cut(0, "s3 s4"),
  cut(1, "s4 s5"),
  slice(-2.5, 268, "2.5%", "innovators", 0, "s1"),
  slice(-1.5, 284, "13.5%", "early adopters", 1, "s2"),
  slice(-0.5, 220, "34%", "early majority", 0, "s3"),
  slice(0.5, 220, "34%", "late majority", 1, "s4"),
  slice(1.5, 284, "16%", "laggards", 0, "s5"),
  text(640, 342, "time", { small: true }),
];

const lesson: Lesson = {
  id: "tech-social",
  course: "Hum 1127",
  title: "Technology and society shape each other",
  topics: ["Social Perspectives of Technology"],
  asked:
    "The question bank has no paper of this course yet, so this goes as deep as a question of 5 marks: does technology drive society, how do new things spread, and who is left out.",
  recap: "write",
  stages: {
    views: {
      label:
        "Two views. In determinism one arrow leads from technology to society. In social shaping, arrows lead both ways: each shapes the other.",
      draw: views,
    },
    bikes: {
      label:
        "Two bicycles. The high wheeler of the 1870s has a huge front wheel and a tiny rear one. The safety bicycle of 1885 has two equal low wheels and a chain.",
      draw: bikes,
    },
    groups: {
      head: ["Group", "What the bicycle was for them"],
      rows: [
        ["Young sportsmen", "fast and daring"],
        ["Older people", "a dangerous thing"],
        ["Women in long dress", "impossible to ride"],
        ["Makers", "a product to sell to all"],
      ],
    },
    adopters: {
      label:
        "A bell curve over the time of first use, cut into five parts: innovators 2.5 percent, early adopters 13.5, early majority 34, late majority 34 and laggards 16 percent.",
      draw: adopters,
    },
    speed: {
      points: [
        "It is clearly better than the old way",
        "It fits our habits and values",
        "It is simple to use",
        "We can try it first",
        "We see others use it",
      ],
    },
    effects: {
      head: ["Where", "Gain", "Loss"],
      rows: [
        ["Work", "less heavy labour", "some jobs vanish"],
        ["Home", "free hours", "higher standards"],
        ["Contact", "talk to far kin", "less face to face"],
        ["Citizens", "news, services", "false news, spying"],
      ],
    },
    divide: {
      head: ["The divide", "Question"],
      rows: [
        ["Access", "Do I have a phone, power, a network?"],
        ["Skill", "Can I use it safely?"],
        ["Benefit", "Does it bring me money, school, health?"],
      ],
    },
    write: {
      steps: [
        "Two views: determinism, and social shaping",
        "The bicycle as a case: users changed its design",
        "Rogers, 1962: five groups of adopters, and what makes a thing spread",
        "Effects: a gain and a loss for each",
        "The digital divide: access, skill, benefit",
      ],
    },
  },
  scenes: [
    {
      id: "views",
      title: "Who drives whom?",
      lines: [
        {
          say: "The phone changed how we live. So does technology drive society? This view is called technological determinism.",
          cue: "views:det",
        },
        {
          say: "But who decided how a phone should look? Buyers, firms, laws and habits did. Society shapes technology too.",
          cue: "views:shape",
        },
        {
          say: "Most sociologists today hold the second view. The arrows run both ways.",
          cue: "views",
        },
      ],
      stop: {
        question:
          "A writer says: once robots exist, every country will become the same, and nobody can change that. What is this?",
        choices: [
          "Technological determinism",
          "Social shaping of technology",
          "The digital divide",
          "Cultural relativism",
        ],
        answer: 0,
        because:
          "He sees one arrow only: the machine decides, and people follow. Laws, wages and schools can lead countries different ways.",
      },
    },
    {
      id: "bike",
      title: "The case of the bicycle",
      lines: [
        {
          say: "Around eighteen seventy-five, a bicycle had a huge front wheel. It was fast, and a fall from it was terrible.",
          text: "Around 1875, a bicycle had a huge front wheel. It was fast, and a fall from it was terrible.",
          cue: "bikes:high",
        },
        {
          say: "Young sportsmen loved it. For older people and for women in long dresses it was useless.",
          cue: "groups:3",
        },
        {
          say: "Their wishes counted in the end. The safety bicycle has two low wheels and a chain, and it is what we still ride.",
          cue: "bikes:safe",
        },
        {
          say: "Trevor Pinch and Wiebe Bijker used this case in nineteen eighty-four. Different groups see a thing differently, and argue until one design wins.",
          text: "Trevor Pinch and Wiebe Bijker used this case in 1984. Different groups see a thing differently, and argue until one design wins.",
          cue: "bikes",
        },
      ],
      stop: {
        question: "What does the story of the bicycle show?",
        choices: [
          "The fastest design always wins",
          "Engineers alone decide about a design",
          "What users want can change the design of a thing",
          "Society never accepts a new machine",
        ],
        answer: 2,
        because:
          "The high wheel was fast, and it still lost. More people wanted to be safe than to be first.",
      },
    },
    {
      id: "spread",
      title: "How a new thing spreads",
      lines: [
        {
          say: "Everett Rogers sorted people by the time when they first use a new thing. A few innovators try it at once.",
          cue: "adopters:s1",
        },
        {
          say: "Then come early adopters. Others trust their judgement, so they matter most.",
          cue: "adopters:s2",
        },
        {
          say: "The early majority follows when it works well for others, and the late majority when nearly all have it.",
          cue: "adopters:s3,s4",
        },
        {
          say: "The laggards come last. They hold on to the old way, or they have no money for the new one.",
          cue: "adopters:s5",
        },
        {
          say: "Mobile money spread so fast here because it was simple, clearly better, and everybody saw a neighbour use it.",
          cue: "speed:5",
        },
      ],
      stop: {
        question:
          "A firm wants farmers to use a new sensor. Whom should it win first, so that others will follow?",
        choices: [
          "The laggards",
          "The late majority",
          "Everybody at the same time",
          "Early adopters whom others respect",
        ],
        answer: 3,
        because:
          "People look at a neighbour whose judgement they trust. Innovators try everything, so their example convinces fewer.",
      },
    },
    {
      id: "effects",
      title: "Gains, losses and the divide",
      lines: [
        {
          say: "Each technology gives and takes. Write one gain and one loss for work, home, contact and politics.",
          cue: "effects:4",
        },
        {
          say: "A surprise from Ruth Cowan: washing machines did not free women from the house. People simply expected cleaner clothes.",
          cue: "effects:2",
        },
        {
          say: "And not everybody gets the gain. The digital divide has three steps: access, skill and real benefit.",
          cue: "divide:3",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Set the two views against each other, and use the bicycle to show that society shapes technology.",
          cue: "write:2",
        },
        {
          say: "Draw the bell curve of Rogers with its five groups.",
          cue: "adopters",
        },
        {
          say: "Finish with one gain, one loss, and the question who is left out.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const homes = rand.of([400, 600, 800, 1000]);
    const all = rand.of([1200, 1500, 2000]);
    const cityRate = rand.of([70, 75, 80]);
    const villageRate = rand.of([35, 40, 45]);
    return [
      order(
        rand,
        "Put the groups of Rogers in order, from the first users to the last.",
        [
          "Innovators",
          "Early adopters",
          "Early majority",
          "Late majority",
          "Laggards",
        ],
        "They are sorted by the time of the first use.",
      ),
      number(
        `A village has ${homes} families. After Rogers, about how many of them are innovators and early adopters together? (2.5% and 13.5%)`,
        homes * 0.16,
        "families",
        `$2.5 + 13.5 = 16\\%$, and $0.16 \\times ${homes} = ${homes * 0.16}$. After them comes the large early majority.`,
      ),
      number(
        `In a town ${cityRate}% of the homes have internet, in the villages around it ${villageRate}%. The villages have ${all} homes. How many more village homes need internet to reach the share of the town?`,
        (all * (cityRate - villageRate)) / 100,
        "homes",
        `The gap is $${cityRate} - ${villageRate} = ${cityRate - villageRate}$ points, and $${(cityRate - villageRate) / 100} \\times ${all} = ${(all * (cityRate - villageRate)) / 100}$ homes. This counts access only, not skill.`,
      ),
      sort(
        rand,
        "Determinism or social shaping?",
        {
          Determinism: [
            "The steam engine made modern society, and nothing could stop it",
            "Smartphones force all of us to live in the same way",
          ],
          "Social shaping": [
            "Safety laws changed how cars are built",
            "Users made text messages popular, which the firms had not expected",
            "Buyers chose which kind of bicycle survived",
          ],
        },
        "Look at the arrow. When the thing alone acts, it is determinism. When people, laws or buyers change the thing, it is shaping.",
      ),
      sort(
        rand,
        "Which step of the digital divide is it?",
        {
          Access: ["There is no network in the village"],
          Skill: [
            "She gives her PIN to a caller, because she does not know the trick",
            "He has a phone, but cannot fill in an online form",
          ],
          Benefit: [
            "They watch videos all day, and it brings neither work nor learning",
          ],
        },
        "First you need the thing, then you must be able to use it, and then it has to improve your life.",
      ),
      choice(
        rand,
        rand.of([
          "A new water filter is cheap and good, but nobody buys it. It makes the water taste strange, and people do not like that. What was missing, after Rogers?",
          "A new stove saves wood. Women reject it, because the family dish cannot be cooked on it. What was missing, after Rogers?",
        ]),
        [
          "It does not fit the habits of the people",
          "It is not better than the old way",
          "Nobody can see others use it",
          "The laggards did not try it first",
        ],
        "It has a clear advantage, but it goes against a habit. A thing that fits what people already do spreads faster.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Does technology determine society, or does society shape technology? Discuss, and use the bicycle or another case.",
      guide: [
        [1, "Determinism: technology develops by itself and changes society"],
        [
          1,
          "Social shaping: groups, laws and markets decide what is built and how it is used",
        ],
        [
          2,
          "A case, such as the bicycle: different groups, different wishes, one design wins (Pinch and Bijker, 1984)",
        ],
        [1, "Your judgement: the arrows run both ways, with a reason"],
      ],
    }),
    () => ({
      ask: "Explain with a drawing how an innovation spreads in a society. Which features make it spread faster? What is the digital divide?",
      figure: {
        label:
          "The bell curve of Rogers with 2.5, 13.5, 34, 34 and 16 percent.",
        draw: adopters,
      },
      guide: [
        [
          2,
          "Bell curve with innovators, early adopters, early majority, late majority, laggards. Rogers, 1962",
        ],
        [
          2,
          "Faster when it is better, fits our habits, is simple, can be tried and can be seen",
        ],
        [1, "Digital divide: unequal access, skill and benefit"],
      ],
    }),
  ],
  past: { test: [], final: [] },
};
export default lesson;
