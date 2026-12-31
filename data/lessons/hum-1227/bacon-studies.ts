import { arrow, line, path, text } from "@/lib/lessons/draw";
import { choice, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { bar } from "./parts-hum1227-b";

/** Where a branch leaves the stem, and where it ends. */
const kept = [
  [280, -80, 210],
  [260, 80, 190],
  [190, -60, 130],
  [175, 60, 115],
];
const cut = [
  [300, 105, 270],
  [235, -115, 215],
  [215, 110, 150],
  [150, -95, 90],
];
const branches = (x: number, all: number[][]) =>
  all.map(([from, dx, to]) => `M${x} ${from}L${x + dx} ${to}`).join("");

/** A book with eight lines. `read` says how a line looks. */
const book = (
  x: number,
  part: string,
  read: (i: number) => "none" | "light" | "deep",
) => [
  path(`M${x} 30h180v250h-180z`, { part }),
  Array.from({ length: 8 }, (_, i) => {
    const y = 58 + i * 28;
    const how = read(i);
    return how === "deep"
      ? bar(x + 22, y, 136, 9, { part, tone: "action" })
      : line(x + 22, y, x + 158, y, {
          part,
          tone: how === "light" ? "action" : "soft",
          dashed: how === "none",
        });
  }),
];

const habits: [string, string, string, string][] = [
  [
    "Reading",
    "a full man",
    "cunning, to seem to know",
    "a mind full of knowledge",
  ],
  [
    "Conference",
    "a ready man",
    "a quick wit",
    "somebody who can answer at once",
  ],
  [
    "Writing",
    "an exact man",
    "a great memory",
    "somebody whose thoughts are precise",
  ],
];

const lesson: Lesson = {
  id: "bacon-studies",
  course: "Hum 1227",
  title: "Bacon: Of Studies",
  topics: ["Francis Bacon’s Essays: Of Studies"],
  asked:
    "In two of the ten finals we have: explain a famous sentence of the essay for 6 marks (2019), and a note on Bacon as the father of the English essay for 3 marks (2017).",
  recap: "write",
  stages: {
    life: {
      label:
        "A line of time. Bacon is born in 1561. In 1597 his book has 10 essays, in 1625 it has 58. He dies in 1626.",
      draw: [
        arrow(40, 230, 660, 230),
        path("M90 216v28M380 216v28M590 216v28"),
        text(90, 180, "1561", { part: "born" }),
        text(90, 280, "born", { part: "born" }),
        text(380, 180, "1597", { part: "first" }),
        text(380, 280, "10 essays", { part: "first", tone: "action" }),
        text(590, 180, "1625", { part: "last" }),
        text(590, 280, "58 essays", { part: "last", tone: "action" }),
        text(560, 340, "he dies in 1626", { part: "last" }),
      ],
    },
    style: {
      points: [
        "Short sentences, each a whole thought: aphorisms",
        "Often in threes: delight, ornament, ability",
        "Pictures from daily life: plants, food, medicine",
        "Advice for use, and little about himself",
      ],
    },
    uses: {
      head: ["Use", "Where", "Too much is"],
      rows: [
        ["Delight", "alone, in private", "sloth (laziness)"],
        ["Ornament", "in talk", "affectation (show)"],
        ["Ability", "judging, running affairs", "judging only by book rules"],
      ],
    },
    plant: {
      label:
        "On the left a wild plant with branches in all directions. On the right the same plant after pruning. The cut branches are dashed. A dashed fence around it is experience.",
      draw: [
        path("M150 330V60" + branches(150, [...kept, ...cut]), {
          part: "wild",
        }),
        text(150, 372, "natural ability", { part: "wild" }),
        path("M500 330V60" + branches(500, kept), {
          part: "study",
          tone: "action",
        }),
        path(branches(500, cut), { part: "study", tone: "soft", dashed: true }),
        text(500, 372, "pruned by study", { part: "study", tone: "action" }),
        path("M372 330V40H628V330", { part: "fence", dashed: true }),
        text(500, 14, "fence: experience", { part: "fence" }),
      ],
    },
    people: {
      head: ["Who", "What they do with studies"],
      rows: [
        ["Crafty men", "look down on them"],
        ["Simple men", "admire them"],
        ["Wise men", "use them"],
      ],
    },
    books: {
      label:
        "Three books. In the first only two lines are read. In the second all lines are read lightly. In the third all lines are thick, read with care.",
      draw: [
        book(20, "taste", (i) => (i === 0 || i === 4 ? "light" : "none")),
        book(250, "swallow", () => "light"),
        book(480, "chew", () => "deep"),
        text(110, 318, "tasted", { part: "taste" }),
        text(110, 358, "only parts", { part: "taste", tone: "action" }),
        text(340, 318, "swallowed", { part: "swallow" }),
        text(340, 358, "all, lightly", { part: "swallow", tone: "action" }),
        text(570, 318, "chewed", { part: "chew" }),
        text(570, 358, "all, with care", { part: "chew", tone: "action" }),
      ],
    },
    habits: {
      head: ["Habit", "It makes", "Without it you need"],
      rows: habits.map(([habit, makes, need]) => [habit, makes, need]),
    },
    subjects: {
      head: ["Subject", "It makes men"],
      rows: [
        ["History", "wise"],
        ["Poetry", "witty (inventive)"],
        ["Mathematics", "subtle"],
        ["Natural philosophy", "deep"],
        ["Moral philosophy", "grave"],
        ["Logic, rhetoric", "able to argue"],
      ],
    },
    cures: {
      head: ["Weak mind", "Its medicine"],
      rows: [
        ["It wanders", "mathematics"],
        ["It sees no differences", "the schoolmen (medieval scholars)"],
        ["It can't prove or illustrate", "the lawyers' cases"],
      ],
    },
    write: {
      steps: [
        "Name it: Of Studies, by Francis Bacon",
        "Say what the sentence means in plain words",
        "Explain its picture: food, plant or medicine",
        "Give an example of today for each part",
        "Close: what this tells about Bacon's advice",
      ],
    },
  },
  scenes: [
    {
      id: "who",
      title: "The father of the English essay",
      lines: [
        {
          say: "Francis Bacon was a lawyer, a thinker, and Lord Chancellor of England. He was born in fifteen sixty one.",
          cue: "life:born",
        },
        {
          say: "In fifteen ninety seven he published ten short essays. Nobody had written such a book in English before.",
          cue: "life:first",
        },
        {
          say: "He took the name essay from the Frenchman Montaigne. In sixteen twenty five the book had fifty eight. So we call him the father of the English essay.",
          cue: "life:last",
        },
        {
          say: "His sentences are short and full of thought. He likes groups of three, and pictures from daily life.",
          cue: "style:3",
        },
      ],
    },
    {
      id: "uses",
      title: "What studies are for",
      lines: [
        {
          say: "The essay opens with three uses. Studies serve for delight, for ornament, and for ability.",
          text: "The essay opens with three uses: “Studies serve for delight, for ornament, and for ability.”",
          cue: "uses:3",
        },
        {
          say: "Delight is reading alone. Ornament is good talk. Ability is judging well and running affairs.",
          cue: "uses:3",
        },
        {
          say: "But too much is bad. Too much time is laziness, too much ornament is show, and rules alone make bad judges.",
          cue: "uses:3",
        },
        {
          say: "Our natural abilities are like wild plants. Study prunes them.",
          cue: "plant:wild,study",
        },
        {
          say: "But study gives advice that is too general. So experience has to keep it within limits, like a fence.",
          cue: "plant:study,fence",
        },
        {
          say: "Crafty men look down on studies, simple men admire them, and wise men use them.",
          cue: "people:3",
        },
      ],
      stop: {
        question:
          "An engineer follows the textbook exactly, although the old workers warn her that this soil is different. What would Bacon say?",
        choices: [
          "She studies too little for delight",
          "Study without experience is too general",
          "Books are useless for practical people",
          "She should have read more books",
        ],
        answer: 1,
        because:
          "For Bacon, studies are made perfect by experience. The rules of a book do not know the special case. He never calls books useless.",
      },
    },
    {
      id: "books",
      title: "Three ways to read",
      lines: [
        {
          say: "Some books are to be tasted, others to be swallowed, and some few to be chewed and digested.",
          text: "“Some books are to be tasted, others to be swallowed, and some few to be chewed and digested.”",
          cue: "books:taste,swallow,chew",
        },
        {
          say: "Of some books we read only parts. Others we read as a whole, but without great care.",
          cue: "books:taste,swallow",
        },
        {
          say: "A few we read fully, with diligence and attention, until they become a part of us, like food.",
          cue: "books:chew",
        },
        {
          say: "And how should we read? Not to argue, and not to believe everything, but to weigh and consider.",
          cue: "books:chew",
        },
        {
          say: "Reading makes a full man, conference a ready man, and writing an exact man. Conference means discussion.",
          text: "“Reading maketh a full man; conference a ready man; and writing an exact man.” Conference means discussion.",
          cue: "habits:3",
        },
      ],
      stop: {
        question:
          "A student knows a lot, but in every discussion the right answer comes to her an hour too late. What does she need more of?",
        choices: ["Conference", "Reading", "Writing", "Mathematics"],
        answer: 0,
        because:
          "Conference, which means discussion, makes a ready man: one who can answer at once. She is full already, because she knows a lot.",
      },
    },
    {
      id: "cures",
      title: "Medicine for the mind",
      lines: [
        {
          say: "What we study changes us. Histories make men wise, poets witty, and mathematics subtle.",
          cue: "subjects:3",
        },
        {
          say: "Riding is good for the head, and walking for the stomach. In the same way, each weakness of the mind has its own study.",
          cue: "cures:3",
        },
        {
          say: "If your mind wanders, study mathematics. When you lose the thread of a proof, you have to begin again.",
          cue: "cures:1",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "When they give you a sentence, name the essay and its writer first.",
          cue: "write:1",
        },
        {
          say: "Then say its meaning in plain words, and explain the picture. Why food? Because it can become a part of us.",
          cue: "write:3",
        },
        {
          say: "Give an example of today for each part. Taste a manual, swallow a novel, chew your textbook.",
          cue: "write:4",
        },
        {
          say: "Close with his main idea: studies are there to be used, together with experience.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [who, way, others, why] = rand.of([
      [
        "You open a long handbook only at the chapter on bearings",
        "It is tasted",
        [
          "It is swallowed",
          "It is chewed and digested",
          "It is read by deputy",
        ],
        "Only a part of it is read.",
      ],
      [
        "You read a detective novel from the first page to the last, without stopping to think",
        "It is swallowed",
        ["It is tasted", "It is chewed and digested", "It is read by deputy"],
        "All of it is read, but not with great care.",
      ],
      [
        "You work through one book on control theory for a year, with notes on every page",
        "It is chewed and digested",
        ["It is tasted", "It is swallowed", "It is read by deputy"],
        "All of it is read, with diligence and attention.",
      ],
    ] as [string, string, string[], string][]);
    const [habit, makes, need, meaning] = rand.of(habits);
    const rest = habits.filter(([one]) => one !== habit);
    return [
      choice(
        rand,
        `${who}. How is this book read, in the words of Bacon?`,
        [way, ...others],
        `${why} **By deputy** would mean that somebody else reads it and gives you extracts.`,
      ),
      choice(
        rand,
        `What does ${habit.toLowerCase()} make of a person, according to Bacon?`,
        [makes, ...rest.map(([, one]) => one), "a grave man"],
        `It makes ${makes}: ${meaning}. Whoever does it little needs ${need}.`,
      ),
      sort(
        rand,
        "Which use of studies is it?",
        {
          Delight: ["You read poems alone in the evening"],
          Ornament: [
            "You quote a poem to friends at dinner",
            "Your talk sounds educated",
          ],
          Ability: [
            "You use history to judge a plan",
            "You lead a big project well",
          ],
        },
        "Delight is private, ornament shows in talk, and ability shows in judgment and in business.",
      ),
      order(
        rand,
        "Put the ideas of the essay in the order in which they come.",
        [
          "Studies serve for delight, ornament and ability",
          "Studies perfect nature, and experience perfects studies",
          "Some books are tasted, some swallowed, a few chewed",
          "Reading, conference and writing each form a person",
          "Each weakness of the mind has a study that cures it",
        ],
        "First what studies are for, then how to read, and at the end what they do to the mind.",
      ),
      choice(
        rand,
        "**Crafty men contemn studies.** What does it mean?",
        [
          "Cunning people look down on studies",
          "Craftsmen are pleased with studies",
          "Cunning people use studies for evil",
          "Skilled people learn from studies",
        ],
        "To contemn is to look down on something. Simple men admire studies, and only wise men use them.",
      ),
      sort(
        rand,
        "Which medicine does Bacon give for which mind?",
        {
          Mathematics: ["The mind wanders in the middle of a task"],
          "The schoolmen": ["It can't see fine differences"],
          "Lawyers' cases": ["It can't use one thing to prove another"],
        },
        "In a proof you must begin again when you lose the thread. The schoolmen split every question into fine parts. A case at court is proved with other cases.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "“They perfect nature, and are perfected by experience.” Explain this sentence from Bacon's Of Studies, with an example.",
      guide: [
        [
          1,
          "From the essay Of Studies by Francis Bacon. **They** are the studies",
        ],
        [
          1,
          "First half: we are born with abilities, but they are wild. Study trains them",
        ],
        [
          1,
          "His picture: natural plants need pruning. Study cuts away what grows in the wrong direction",
        ],
        [
          1,
          "Second half: what books teach is too general, until experience sets its limits",
        ],
        [
          1,
          "An example, such as a gifted student who learns circuit theory, and then learns in the workshop when the rules fail",
        ],
        [
          1,
          "So Bacon wants both. Wise men use studies, and learn how to use them from what they observe",
        ],
      ],
    }),
    () => ({
      ask: "Write a short note on Francis Bacon as an essayist.",
      guide: [
        [
          1,
          "English lawyer, statesman and thinker (1561 to 1626). His Essays came out in 1597 with 10 essays, and with 58 in 1625",
        ],
        [
          1,
          "He was the first to publish essays in English, after Montaigne in France. So he is called the father of the English essay",
        ],
        [
          1,
          "Style: short, dense sentences, groups of three, comparisons from daily life, practical advice. An example, such as the three ways to read a book",
        ],
      ],
    }),
  ],
  past: {
    test: [],
    final: [
      "186855bf-33fc-43b9-a300-e50b23cd8047",
      "b8d46084-a43d-4aee-acfb-90f978ae5329",
    ],
  },
};
export default lesson;
