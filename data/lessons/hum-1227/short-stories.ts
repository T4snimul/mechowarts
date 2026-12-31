import { arrow, circle, dot, line, path, text } from "@/lib/lessons/draw";
import { choice, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { person } from "./parts-hum1227-b";

/** Who it is, and the story that he or she is in. */
const people: [string, string][] = [
  ["Mathilde Loisel", "The Necklace"],
  ["Mangan's sister", "Araby"],
  ["George Ramsay", "The Ant and the Grasshopper"],
  ["a police officer in Burma", "Shooting an Elephant"],
];

const lesson: Lesson = {
  id: "short-stories",
  course: "Hum 1227",
  title: "Writing about a short story",
  topics: ["Short stories by Renowned Writers"],
  asked:
    "In four of the ten finals we have (2014, 2016, 2017, 2018): 8 to 12 marks to discuss one story, and 3 or 4 marks for a note on its writer. None of the finals since 2019 asked for a story.",
  recap: "write",
  stages: {
    arc: {
      label:
        "The line of a story. It starts flat, rises with the trouble to a peak, and falls to the end.",
      draw: [
        path("M30 330H130L400 100L520 260H650", { part: "all" }),
        dot(130, 330, { part: "start", tone: "action" }),
        dot(265, 215, { part: "rise", tone: "action" }),
        dot(400, 100, { part: "peak", tone: "action" }),
        dot(590, 260, { part: "end", tone: "action" }),
        text(110, 372, "who, where", { part: "start" }),
        text(160, 190, "trouble", { part: "rise" }),
        text(400, 58, "turning point", { part: "peak" }),
        text(590, 304, "the end", { part: "end" }),
      ],
    },
    price: {
      label:
        "Two necklaces. The borrowed one was worth at most 500 francs. The new one cost 36000 francs. Between them lie ten years of hard work.",
      draw: [
        path("M60 80Q150 290 240 80", { part: "old" }),
        [86, 114, 150, 186, 214].map((x, i) =>
          circle(x, [135, 170, 185, 170, 135][i], 10, [], { part: "old" }),
        ),
        text(150, 250, "borrowed", { part: "old" }),
        text(150, 290, "500 francs", { part: "worth", tone: "action" }),
        path("M440 80Q530 290 620 80", { part: "new" }),
        [466, 494, 530, 566, 594].map((x, i) =>
          circle(x, [135, 170, 185, 170, 135][i], 10, [], { part: "new" }),
        ),
        text(530, 250, "bought", { part: "new" }),
        text(530, 290, "36 000 francs", { part: "new" }),
        arrow(262, 140, 418, 140, { part: "years", tone: "action" }),
        text(340, 106, "10 years", { part: "years", tone: "action" }),
      ],
    },
    blame: {
      head: ["Her own fault", "Not her fault"],
      rows: [
        ["She wants to look rich", "Society looks at clothes"],
        ["She borrows to impress", "Losing it was an accident"],
        ["She hides the loss", "Nobody said it was false"],
      ],
    },
    araby: {
      label:
        "The way of a boy: from a dark street, up with hope towards the bazaar, and down again when he stands in a dark, half closed hall.",
      draw: [
        path("M50 300L400 110", { part: "hope", tone: "action" }),
        path("M400 110L600 320", { part: "fall" }),
        dot(50, 300, { part: "street" }),
        dot(400, 110, { part: "hall" }),
        dot(600, 320, { part: "sees", tone: "action" }),
        text(90, 346, "dull street", { part: "street" }),
        text(150, 176, "love, hope", { part: "hope", tone: "action" }),
        text(420, 66, "late at the bazaar", { part: "hall" }),
        text(560, 368, "sees himself", { part: "sees", tone: "action" }),
      ],
    },
    crowd: {
      label:
        "A man with a rifle stands in the middle. Behind him is a crowd of people, who push him forward. In front of him an elephant eats quietly.",
      draw: [
        [40, 90, 140, 65, 115].map((x, i) =>
          person(x, i < 3 ? 300 : 265, 110, { part: "crowd" }),
        ),
        text(100, 110, "the crowd", { part: "crowd" }),
        arrow(176, 240, 250, 240, { part: "push", tone: "action" }),
        person(300, 300, 140, { part: "man" }),
        path("M288 215L372 200", { part: "man" }),
        text(300, 120, "officer", { part: "man" }),
        path(
          "M470 300V230Q470 160 550 165Q640 165 645 235V300H615V260H505V300zM472 215Q440 200 432 240L426 296Q424 306 414 302M560 170",
          { part: "elephant" },
        ),
        dot(486, 208, { part: "elephant" }),
        text(560, 120, "peaceful", { part: "elephant" }),
        line(20, 302, 660, 302, { tone: "soft" }),
      ],
    },
    brothers: {
      head: ["", "George, the ant", "Tom, the grasshopper"],
      rows: [
        ["Life", "work and saving", "fun and borrowed money"],
        ["Fable says", "he will be happy", "he will starve"],
        ["Maugham", "he is angry", "he inherits a fortune"],
      ],
    },
    writers: {
      head: ["Writer", "Known for"],
      rows: [
        ["Maupassant, 1850 to 1893", "French, sharp twists"],
        ["Maugham, 1874 to 1965", "British, plain and ironic"],
        ["James Joyce, 1882 to 1941", "Irish, moments of insight"],
        ["George Orwell, 1903 to 1950", "British, against empires"],
      ],
    },
    write: {
      steps: [
        "First line: story, writer, and your answer",
        "The story in three or four sentences",
        "Two or three reasons, each with an event from the story",
        "The other side: what speaks against your answer",
        "Last line: your answer again, and what the story shows",
      ],
    },
  },
  scenes: [
    {
      id: "arc",
      title: "The shape of a story",
      lines: [
        {
          say: "A short story has a simple shape. First we learn who the people are, and where they live.",
          cue: "arc:start",
        },
        {
          say: "Then there is trouble, and it grows until the turning point. After it, nothing can be as before.",
          cue: "arc:rise,peak",
        },
        {
          say: "And the end shows what the story is about. That idea is called the theme.",
          cue: "arc:end",
        },
        {
          say: "Exams give you a claim about a theme or a person. You need the events only to prove your answer.",
          cue: "write:3",
        },
      ],
    },
    {
      id: "necklace",
      title: "The Necklace, by Maupassant",
      lines: [
        {
          say: "Mathilde Loisel is the wife of a clerk, and she dreams of being rich. For one ball, she borrows a diamond necklace.",
          cue: "price:old",
        },
        {
          say: "She loses it, and hides that from her friend. The couple buys another one, with a huge debt, and works ten years to pay it back.",
          cue: "price:new,years",
        },
        {
          say: "Then she learns that the borrowed one was false, and nearly worthless. That is irony: the opposite of what we expected.",
          cue: "price:old,worth",
        },
        {
          say: "Is it her own fault? She wanted to look rich, and she hid the truth. But the loss was an accident, and society judged people by their clothes.",
          cue: "blame:3",
        },
      ],
      stop: {
        question:
          "Which event proves best that Madame Loisel causes her own suffering?",
        choices: [
          "She does not tell her friend that the necklace is lost",
          "She is born in a family without money",
          "Her husband works as a clerk",
          "The necklace is false",
        ],
        answer: 0,
        because:
          "That was her own decision. One honest sentence would have saved ten years. The other three were not in her hands.",
      },
    },
    {
      id: "inside",
      title: "Two journeys inside a person",
      lines: [
        {
          say: "In Araby, by James Joyce, a boy in Dublin loves his friend's sister. He promises her a gift from the bazaar.",
          cue: "araby:street,hope",
        },
        {
          say: "His uncle comes home late, and so the boy arrives when the bazaar is closing. He hears empty talk, and buys nothing.",
          cue: "araby:hall,fall",
        },
        {
          say: "In the dark he sees how vain his dream was. A sudden insight like this is called an epiphany. The real journey was in his mind.",
          cue: "araby:sees",
        },
        {
          say: "In Shooting an Elephant, by George Orwell, a British officer in Burma does not want to kill an elephant that is quiet again.",
          cue: "crowd:man,elephant",
        },
        {
          say: "But a huge crowd expects it, and he fears that they will laugh. So he shoots. The ruler has lost his own freedom too.",
          cue: "crowd:crowd,push,man",
        },
      ],
      stop: {
        question: "Why does the officer shoot the elephant?",
        choices: [
          "It is attacking the crowd at that moment",
          "He is afraid of looking like a fool",
          "He wants to sell the ivory",
          "His superior officer orders it",
        ],
        answer: 1,
        because:
          "The elephant is already calm. He does it for the crowd. That is Orwell's point: colonial rule makes the ruler a slave of his own role.",
      },
    },
    {
      id: "ant",
      title: "A fable turned round",
      lines: [
        {
          say: "In the old fable, the ant works and the grasshopper sings. In winter the singer goes hungry. Maugham turns it round.",
          cue: "brothers:2",
        },
        {
          say: "George works hard and saves. His brother Tom lives for fun, on money from others. Then Tom gets engaged to an old, rich woman, who dies and leaves him all.",
          cue: "brothers:3",
        },
        {
          say: "George is furious, and the storyteller laughs. Life is not fair, Maugham shows us, and it does not always reward the good.",
          cue: "brothers:3",
        },
        {
          say: "For a note on a writer, give the time, the country, one or two works, and the style.",
          cue: "writers:4",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Answer in the first line, with the story and its writer. Then tell the story in three or four sentences, and no more.",
          cue: "write:2",
        },
        {
          say: "Give two or three reasons. Each one needs an event from the story as its proof.",
          cue: "write:3",
        },
        {
          say: "Show the other side too, and close with what the story teaches.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [who, where] = rand.of(people);
    const [claim, proof, others, why] = rand.of([
      [
        "Madame Loisel cares too much about how she looks to others",
        "She borrows jewels because she would feel ashamed at the ball without them",
        [
          "She pays the debt back for ten years",
          "Her friend does not know her at first when they meet again",
          "Her husband searches the streets for the necklace",
        ],
        "The borrowing shows her pride. Paying the debt shows courage, which would prove something else.",
      ],
      [
        "Life does not always reward hard work",
        "Tom, who left his work for a life of fun, inherits a fortune",
        [
          "George plans to retire with his savings",
          "Tom is charming and has many friends",
          "George has helped Tom with money before",
        ],
        "Only the fortune shows a reward that went to the wrong brother.",
      ],
      [
        "Colonial rule takes away the freedom of the ruler as well",
        "The officer shoots because the crowd expects it, against his own will",
        [
          "The elephant broke loose and killed a man",
          "The officer sends for a rifle",
          "The elephant takes a long time to die",
        ],
        "Only this event shows a ruler who can't do what he wants. The slow death proves cruelty.",
      ],
      [
        "The journey in Araby happens in the mind of the boy",
        "In the dark hall he suddenly sees how vain he was",
        [
          "He takes a train across the city",
          "The girl can't go to the bazaar herself",
          "His uncle comes home late",
        ],
        "The insight is a change inside him. The others are only things that happen around him.",
      ],
      [
        "The Garden Party by Katherine Mansfield shows how far apart rich and poor people live",
        "The party goes on, although a poor neighbour has died that morning",
        [
          "The guests admire the hat of the daughter",
          "Hundreds of roses have opened in the garden",
          "The weather is perfect for a party",
        ],
        "Only this event puts the two worlds side by side. The others belong to the rich garden alone.",
      ],
    ] as [string, string, string[], string][]);
    return [
      choice(
        rand,
        `Your answer says: **${claim}.** Which event proves it best?`,
        [proof, ...others],
        why,
      ),
      choice(
        rand,
        `In which work do we meet ${who}?`,
        [
          where,
          ...rand
            .mix(
              people.map(([, story]) => story).filter((one) => one !== where),
            )
            .slice(0, 3),
        ],
        `It is ${where}. Name the work and the main people right in your first lines.`,
      ),
      order(
        rand,
        "The Necklace, in the order of its events.",
        [
          "Mathilde borrows a necklace for a ball",
          "At home she sees that it is gone",
          "The couple buys a costly one to replace it",
          "They work for ten years to pay the debt",
          "She learns that the first one was false",
        ],
        "The last event changes how we see all the others. That is why the story is famous for its twist.",
      ),
      sort(
        rand,
        "Who wrote it?",
        {
          Maupassant: ["The Necklace"],
          Joyce: ["Araby"],
          Orwell: ["Shooting an Elephant"],
          Maugham: ["The Ant and the Grasshopper"],
        },
        "One line about the writer in your answer shows that you know where the story comes from.",
      ),
      choice(
        rand,
        "What is irony in a story?",
        [
          "What happens is the opposite of what we expected",
          "Something very sad happens to a good person",
          "The writer describes a place in detail",
          "The story is told by one of its people",
        ],
        "Ten years of work for a false necklace, or a fortune for the lazy brother: both turn our expectation round.",
      ),
      sort(
        rand,
        "Does it belong in an answer on **who is to blame** in The Necklace?",
        {
          "Yes, as a proof": [
            "She hides the loss from her friend",
            "She is not content with her simple life",
          ],
          "No, it only fills the page": [
            "The names of all streets they walked through",
            "A list of the guests at the ball",
          ],
        },
        "An event earns marks when it proves your answer. Telling everything earns little.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "“In The Ant and the Grasshopper, the wrong brother wins.” Discuss what Maugham wants to show with this story.",
      guide: [
        [
          1,
          "First lines: the story, W. Somerset Maugham, and your answer: life is not fair, and the good are not always rewarded",
        ],
        [
          2,
          "The story in short: George works and saves. Tom spends, borrows and charms people. Then Tom gets engaged to an old, rich woman, who dies and leaves him everything",
        ],
        [
          2,
          "The fable behind it: there the lazy one starves. Maugham turns the end round, and that is irony",
        ],
        [
          2,
          "George did everything right, and is bitter. He was good because he expected a reward. Tom enjoyed his life",
        ],
        [
          1,
          "The other side: Tom hurt people, such as his family. Maugham does not praise him, he only shows how life can be",
        ],
        [1, "Close: he laughs at the easy moral that work always pays"],
      ],
    }),
    () => ({
      ask: "Write a short note on Guy de Maupassant.",
      guide: [
        [1, "French writer, 1850 to 1893, a master of the short story"],
        [
          1,
          "He wrote about 300 stories and some novels. Example: The Necklace",
        ],
        [
          1,
          "Style: plain and realistic, about clerks, farmers and soldiers, often with a sharp twist at the end",
        ],
        [
          1,
          "Theme: he shows a society that judges by money and looks, and people who suffer from it",
        ],
      ],
    }),
  ],
  past: {
    test: [],
    final: [
      "6ff77411-6de8-4765-99f1-d5ddf10ac462",
      "e744182a-5817-4ed5-9357-3fed87140b25",
      "f5c1e645-56d0-4315-a371-dacedfd1d11a",
      "f4dbfc53-0233-4ab3-88d4-2ed803b30370",
      "12a2db3c-db31-4456-96c1-1751da44f5aa",
      "f4107311-9c3b-4401-a8e6-588a3453f6e6",
    ],
  },
};
export default lesson;
