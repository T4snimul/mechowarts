import { box, path, text } from "@/lib/lessons/draw";
import { choice, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { page } from "./parts-hum1227-b";

/** What a reader needs, the way to read, and why. */
const needs: [string, string, string[], string][] = [
  [
    "You have ten minutes to find out which of three books is about welding robots.",
    "Skimming",
    ["Scanning", "Intensive reading", "Extensive reading"],
    "You need the general idea of each book, and no single fact.",
  ],
  [
    "You want to know in which room your exam is. The list has 300 names.",
    "Scanning",
    ["Skimming", "Intensive reading", "Extensive reading"],
    "You know what you look for: your own roll. Everything else can be skipped.",
  ],
  [
    "Before you sign a contract, you want to be sure what every sentence allows.",
    "Intensive reading",
    ["Skimming", "Scanning", "Extensive reading"],
    "Each word can matter, so you read slowly and check what you don't understand.",
  ],
  [
    "On the train home you read an easy novel, only because you like it.",
    "Extensive reading",
    ["Skimming", "Scanning", "Intensive reading"],
    "It is a long and easy text, read for pleasure without a dictionary.",
  ],
];

const step = (i: number, words: string[], part: string) => {
  const top = 296 - i * 88;
  return box(20 + i * 160, top, 160, 400 - top, words, { part });
};

const lesson: Lesson = {
  id: "reading-techniques",
  course: "Hum 1227",
  title: "Skimming, scanning and close reading",
  topics: [
    "Reading Comprehension: Techniques of Reading",
    "Skimming",
    "Scanning",
  ],
  asked:
    "Skimming against scanning came in four of the ten finals we have, for 5 to 6 marks, and in the class test of 2020. Intensive reading came in the finals of 2023 and 2024, for 5 marks a part. Passages with questions came in finals and class tests.",
  recap: "write",
  stages: {
    skim: {
      label:
        "A page with a title, two headings and two paragraphs. The title, the headings, and the first and last line of each paragraph can be lit.",
      draw: [
        page({ tone: "action" }),
        text(400, 46, "title", { at: "start", part: "title" }),
        text(400, 106, "headings", { at: "start", part: "heads" }),
        text(400, 156, "first sentence", { at: "start", part: "first" }),
        text(400, 230, "last sentence", { at: "start", part: "last" }),
      ],
    },
    scan: {
      label:
        "The same page, all in grey. A path runs down the page in wide turns and stops at 230 V, which stands in the middle of a line and has a ring around it.",
      draw: [
        page({ tone: "soft" }, [140, 236]),
        text(188, 342, "230 V", { part: "hit" }),
        path("M138 342a50 25 0 1 0 100 0a50 25 0 1 0 -100 0z", {
          part: "hit",
          tone: "action",
        }),
        path("M60 74L320 132L60 190L320 236L70 276L240 316", {
          part: "eye",
          tone: "action",
          moves: true,
        }),
        text(400, 132, "look for V", { at: "start", part: "eye" }),
        text(400, 190, "skip the rest", { at: "start", part: "eye" }),
        text(400, 342, "stop, and read", { at: "start", part: "hit" }),
      ],
    },
    compare: {
      head: ["", "Skimming", "Scanning"],
      rows: [
        ["Aim", "the main idea", "one fact"],
        ["You know", "nothing yet", "what you look for"],
        ["You read", "titles, first lines", "only near the fact"],
        ["Example", "is this book useful?", "a name in a list"],
      ],
    },
    slow: {
      head: ["", "Intensive", "Extensive"],
      rows: [
        ["Speed", "slow", "fast"],
        ["Text", "short, difficult", "long, easy"],
        ["Purpose", "exact meaning", "pleasure, fluency"],
        ["Depth", "every detail", "the general sense"],
        ["Example", "exam passage", "a novel"],
      ],
    },
    gains: {
      points: [
        "New words, understood from the sentence",
        "Grammar: how a long sentence is built",
        "What the writer means but does not say",
        "Exact answers, because nothing was skipped",
      ],
    },
    levels: {
      label:
        "Four steps of a stair, each higher than the one before: know the words, what it says, what it means, and what I think.",
      draw: [
        step(0, ["know the", "words"], "1"),
        step(1, ["what it", "says"], "2"),
        step(2, ["what it", "means"], "3"),
        step(3, ["what I", "think"], "4"),
      ],
    },
    trouble: {
      head: ["Trouble", "What helps"],
      rows: [
        ["You lose the line", "a pen that moves along"],
        ["Your mind wanders", "a quiet place, short parts"],
        ["You miss the point", "one sentence per paragraph"],
        ["You forget it", "tell it in your own words"],
      ],
    },
    write: {
      steps: [
        "Skimming: fast, for the main idea",
        "Scanning: fast, for one fact you know you need",
        "A table: aim, method, example",
        "Intensive and extensive: speed, text, purpose, depth",
        "Passage: answer in your own words, and nothing it doesn't say",
      ],
    },
  },
  scenes: [
    {
      id: "skim",
      title: "Skimming: what is it about?",
      lines: [
        {
          say: "You find a chapter of thirty pages, and you want to know if it is of any use. You don't read all of it.",
          cue: "skim:page,title,heads",
        },
        {
          say: "You read the title and the headings. They are the map of the text.",
          cue: "skim:title,heads",
        },
        {
          say: "Then the first and the last sentence of each paragraph. The main idea is often there.",
          cue: "skim:first,last",
        },
        {
          say: "That is skimming: reading fast to get the main idea. You skip the details, and that is fine.",
          cue: "skim:title,heads,first,last",
        },
      ],
    },
    {
      id: "scan",
      title: "Scanning: where is it?",
      lines: [
        {
          say: "Now another task. At which voltage does this machine run? The answer is somewhere on the page.",
          cue: "scan:page",
        },
        {
          say: "This time you know what you look for: a number with a V behind it. So your eyes run down the page and skip the rest.",
          cue: "scan:eye",
        },
        {
          say: "When you find it, you stop and read that sentence with care. That is scanning.",
          cue: "scan:hit",
        },
        {
          say: "Both are fast. Skimming asks what the whole text is about. Scanning asks for one fact.",
          cue: "compare:2",
        },
        {
          say: "We skim a newspaper to choose an article. We scan a list of results for our own roll number.",
          cue: "compare:4",
        },
      ],
      stop: {
        question:
          "You look through a long report only to find the year in which a bridge was built. What are you doing?",
        choices: [
          "Skimming, because you read fast",
          "Extensive reading, because the report is long",
          "Scanning, because you look for one fact",
          "Intensive reading, because the year must be right",
        ],
        answer: 2,
        because:
          "Skimming is fast too, but it looks for the main idea. Here you know exactly what you want: a year.",
      },
    },
    {
      id: "slow",
      title: "Intensive and extensive",
      lines: [
        {
          say: "Intensive reading is slow. The text is short and difficult, such as a law or an exam passage, and you want its exact meaning.",
          cue: "slow:3",
        },
        {
          say: "It teaches you new words, grammar, and what a writer means without saying it.",
          cue: "gains:3",
        },
        {
          say: "That is why it helps before exams. You learn to give exact answers, and you remember them longer.",
          cue: "gains:4",
        },
        {
          say: "Extensive reading is the opposite. You read a lot, and easy texts, for pleasure, without a dictionary. It makes you fluent.",
          cue: "slow:5",
        },
      ],
    },
    {
      id: "levels",
      title: "How deep do you understand?",
      lines: [
        {
          say: "Understanding has stages. First you know the words. Then you know what the text says.",
          cue: "levels:1,2",
        },
        {
          say: "Next comes what it means. She took an umbrella: nobody says that it will rain, but you can tell.",
          cue: "levels:3",
        },
        {
          say: "Last, you judge it. Is it true? Do I agree? Exam passages ask questions on every stage.",
          cue: "levels:4",
        },
        {
          say: "Every reader has troubles too. If you lose the line, move a pen along. If you forget, tell it in your own words.",
          cue: "trouble:4",
        },
      ],
      stop: {
        question:
          "A text says: Karim read the letter, sat down, and did not speak for an hour. Which question asks for the meaning between the lines?",
        choices: [
          "What did Karim read?",
          "How long was he silent?",
          "Was the letter good news or bad news?",
          "What did he do after he read it?",
        ],
        answer: 2,
        because:
          "The text never says that the news was bad. You have to work it out. The other three answers stand in the text.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Start with both definitions. Skimming is fast reading for the main idea, and scanning is fast reading for one fact.",
          cue: "write:2",
        },
        {
          say: "Then a table with the aim, the method and an example. That is where most marks are.",
          cue: "write:3",
        },
        {
          say: "For intensive and extensive reading, compare the speed, the text, the purpose and the depth.",
          cue: "write:4",
        },
        {
          say: "And for a passage, answer in your own words. Copied sentences earn little.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [first, second] = rand.mix(needs);
    return [
      ...[first, second].map(([need, right, wrong, why]) =>
        choice(
          rand,
          `Which way of reading fits? ${need}`,
          [right, ...wrong],
          why,
        ),
      ),
      sort(
        rand,
        "Skimming or scanning?",
        {
          Skimming: [
            "What is this article about?",
            "Is this chapter worth reading?",
            "Which side does the writer take?",
          ],
          Scanning: [
            "When does the last bus leave?",
            "What is the melting point of tin?",
            "On which page is the index entry for valve?",
          ],
        },
        "The first three need the general idea. The others need one fact, and you know what it looks like: a time, a number, a word.",
      ),
      sort(
        rand,
        "Intensive or extensive reading?",
        {
          Intensive: [
            "You look up each unknown word",
            "The text is short and hard",
            "You study how a sentence is built",
          ],
          Extensive: [
            "You read many easy stories",
            "You read for pleasure",
            "You guess unknown words and go on",
          ],
        },
        "Intensive reading goes deep into a little text. Extensive reading goes through a lot of text for the general sense.",
      ),
      order(
        rand,
        "Put the stages of understanding in order, from the first to the deepest.",
        [
          "Know the words",
          "Understand what the text says",
          "Work out what it means but does not say",
          "Judge if it is true and if you agree",
        ],
        "Each stage needs the one before. You can't judge a text before you know what it says and means.",
      ),
      choice(
        rand,
        "You read a page and remember nothing of it. What helps best?",
        [
          "Close the book and tell the main points in your own words",
          "Read the same page faster than before",
          "Underline every sentence of the page",
          "Go on, because it will come back by itself",
        ],
        "Telling it from memory shows what is missing. When everything is underlined, nothing stands out.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "How does skimming differ from scanning? Give an example of each.",
      guide: [
        [1, "Skimming: reading fast to get the main idea of a text"],
        [1, "Scanning: reading fast to find one fact in a text"],
        [
          1,
          "Method: skimming uses the title, the headings, and first and last sentences. Scanning lets the eyes run until the word or number appears, and only then reads",
        ],
        [
          1,
          "Before you start: in scanning you know what you look for. In skimming you know little or nothing of the text",
        ],
        [
          1,
          "An example of each, such as choosing a book in a library, and finding a word in a dictionary",
        ],
      ],
    }),
    () => ({
      ask: "Compare intensive and extensive reading. Which of them would you use on a past exam passage, and why?",
      guide: [
        [
          1,
          "Intensive: slow reading of a short, difficult text to understand every detail",
        ],
        [
          1,
          "Extensive: fast reading of long, easy texts for pleasure and the general sense",
        ],
        [
          1,
          "Purpose and depth: exact meaning, words and grammar against fluency and a love of reading",
        ],
        [
          2,
          "The passage needs intensive reading: the questions ask for details and for what is meant but not said. It also builds words and exact answers",
        ],
      ],
    }),
  ],
  past: {
    test: [
      "74994d4e-f07a-4c7f-8f40-b8affb3b15a0",
      "c861c46e-e601-4fe9-a197-cc30d9d91b26",
      "e82d98e2-b0a1-4639-8fe1-d50970bbf7aa",
    ],
    final: [
      "62fee073-3745-4532-9023-536f2732def7",
      "bd74eb94-299a-4fb9-b62f-65c8415954b5",
      "bf462bdb-5f15-43a0-94d1-bd1c5712f41b",
      "00fea273-afeb-494f-98df-1f74afc0453a",
      "1d3d2854-d0c8-4da7-a2de-67e5336d8be4",
      "5953603c-c9e5-48f5-9285-3bfe90cc6723",
    ],
  },
};
export default lesson;
