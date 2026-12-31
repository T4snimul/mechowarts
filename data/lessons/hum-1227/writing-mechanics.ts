import { box, line, path, text } from "@/lib/lessons/draw";
import { choice, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";

/** Two boxes with a mark between them. */
const joined = (y: number, mark: string, right: string, part: string) => [
  box(10, y, 260, 76, "whole sentence", { part }),
  text(340, y + 38, mark, { part, tone: "action" }),
  box(410, y, 260, 76, right, { part }),
];

/** The mark, its uses with an example, and nothing copied from a paper. */
const marks: [string, [string, string]][] = [
  [
    "comma",
    [
      "Between the things of a list, and after an opening: If it rains, we stay",
      "Before **and** or **but** between two whole sentences, and around extra words: Rafi, my cousin, sings",
    ],
  ],
  [
    "colon",
    [
      "After a whole sentence, before a list: We need two things: time and money",
      "After a whole sentence, before its explanation: He was sad: his team had lost",
    ],
  ],
  [
    "semicolon",
    [
      "Between two whole sentences that belong together, without a joining word: The lamp is on; nobody is in the room",
      "Between long things of a list that have commas inside them",
    ],
  ],
  [
    "dash",
    [
      "Before a surprise or a strong ending: He had one fear $\\text{---}$ the viva",
      "Around words that break into a sentence: My bike $\\text{---}$ the only one I had $\\text{---}$ was gone",
    ],
  ],
  [
    "hyphen",
    [
      "Makes one word of several before a noun: a well-known engineer, a ten-page report",
      "In numbers such as twenty-one, and where a word is cut at the end of a line",
    ],
  ],
  [
    "apostrophe",
    [
      "Shows the owner: the pump's cover (one pump), the pumps' covers (several)",
      "Stands for letters that are left out: it's = it is, don't = do not",
    ],
  ],
];

const faults: [string, string, string[], string][] = [
  [
    "The bus was late, we missed the test.",
    "The bus was late, so we missed the test.",
    [
      "The bus was late we missed the test.",
      "The bus was late: So, we missed the test.",
      "The bus was late, and missed the test.",
    ],
    "A comma alone can't join two whole sentences. Add a joining word, or use a semicolon or a full stop.",
  ],
  [
    "Opening the window, a bird flew in.",
    "As she opened the window, a bird flew in.",
    [
      "Opening the window; a bird flew in.",
      "A bird flew in, opening the window.",
      "Having opened the window, a bird flew in.",
    ],
    "The first words need the right doer. In the wrong sentences it is the bird that opens the window.",
  ],
  [
    "He likes swimming, running and to cook.",
    "He likes swimming, running and cooking.",
    [
      "He likes to swim, running and cooking.",
      "He likes swimming, to run and to cook.",
      "He likes swim, run and cook.",
    ],
    "Things in one list need the same form: three words with -ing.",
  ],
  [
    "Although the motor was new.",
    "Although the motor was new, it broke down.",
    [
      "Although the motor was new; it broke down.",
      "Although, the motor was new.",
      "The motor was new although.",
    ],
    "A part with **although** can't stand alone. It needs a main clause, with a comma between them.",
  ],
];

const lesson: Lesson = {
  id: "writing-mechanics",
  course: "Hum 1227",
  title: "Punctuation and clear sentences",
  topics: ["Mechanics of Writing"],
  asked:
    "In two of the ten finals we have: write the uses of three or four punctuation marks, for 6 and 8 marks. Three finals also asked to rewrite wrong sentences, for 6 marks each.",
  recap: "write",
  stages: {
    dog: {
      label:
        "The same sentence twice. Without a comma: While Nila was washing the dog ran away. With a comma after washing.",
      draw: [
        text(340, 60, "While Nila was washing the dog ran away.", {
          part: "without",
        }),
        text(340, 110, "washing the dog?", { part: "without", tone: "action" }),
        line(40, 180, 640, 180, { tone: "soft" }),
        text(340, 250, "While Nila was washing, the dog ran away.", {
          part: "with",
        }),
        text(340, 300, "first part, then main part", {
          part: "with",
          tone: "action",
        }),
      ],
    },
    commas: {
      head: ["A comma goes", "Example"],
      rows: [
        ["in a list", "nuts, bolts, and wires"],
        ["after an opening", "If it rains, we stay."],
        ["before and, but", "It rained, but we played."],
        ["around extra words", "Rafi, my cousin, sings."],
      ],
    },
    join: {
      label:
        "Three rows. A whole sentence, a semicolon, a whole sentence. A whole sentence, a comma with and, a whole sentence. A whole sentence, a colon, a list or reason.",
      draw: [
        joined(20, ";", "whole sentence", "semi"),
        joined(160, ", and", "whole sentence", "comma"),
        joined(300, ":", "list or reason", "colon"),
      ],
    },
    dashes: {
      label:
        "Above, a short hyphen joins the words well and known. Below, a long dash stands before the words the viva, in: He had one fear, the viva.",
      draw: [
        text(222, 80, "a well", { at: "end", part: "hyphen" }),
        path("M225 83h9", { part: "hyphen", tone: "action" }),
        text(237, 80, "known engineer", { at: "start", part: "hyphen" }),
        text(340, 136, "short: it joins", { part: "hyphen", tone: "action" }),
        line(40, 200, 640, 200, { tone: "soft" }),
        text(320, 270, "He had one fear", { at: "end", part: "dash" }),
        path("M334 272h40", { part: "dash", tone: "action" }),
        text(388, 270, "the viva.", { at: "start", part: "dash" }),
        text(340, 326, "long: it stops you", { part: "dash", tone: "action" }),
      ],
    },
    owner: {
      head: ["Written", "Means"],
      rows: [
        ["the pump's cover", "one pump"],
        ["the pumps' covers", "several pumps"],
        ["the children's books", "plural without s"],
        ["it's late", "it is late"],
        ["its cover", "the cover of it"],
      ],
    },
    faults: {
      head: ["Wrong", "Better"],
      rows: [
        ["It rained, we stayed.", "It rained, so we stayed."],
        ["Because he was ill.", "He left because he was ill."],
        ["Walking home, the rain began.", "As we walked home, the rain began."],
        ["She likes reading and to swim.", "She likes reading and swimming."],
      ],
    },
    write: {
      steps: [
        "Two uses for each mark, and an example for each use",
        "Comma: list, opening, extra words",
        "Semicolon: whole sentence on both sides",
        "Colon: whole sentence before it, list or reason after it",
        "Hyphen joins, dash breaks, apostrophe: owner or missing letter",
      ],
    },
  },
  scenes: [
    {
      id: "comma",
      title: "The comma",
      lines: [
        {
          say: "Read this sentence. For a moment, Nila is washing the dog. Then the sentence breaks, and you have to start again.",
          cue: "dog:without",
        },
        {
          say: "One comma repairs it. It shows where the opening ends and where the main part begins.",
          cue: "dog:with",
        },
        {
          say: "So the first use of a comma is after an opening. The second one is in a list.",
          cue: "commas:2",
        },
        {
          say: "It also stands before and or but, when a whole sentence comes on each side.",
          cue: "commas:3",
        },
        {
          say: "And two commas go around extra words that you could leave out. Rafi, my cousin, sings.",
          cue: "commas:4",
        },
      ],
    },
    {
      id: "join",
      title: "Semicolon and colon",
      lines: [
        {
          say: "A semicolon joins two whole sentences that belong together. No joining word is needed.",
          cue: "join:semi",
        },
        {
          say: "A comma is too weak for that. It needs help from a word such as and, but or so.",
          cue: "join:comma",
        },
        {
          say: "A colon says: here it comes. Before it stands a whole sentence. After it comes a list, or the reason.",
          cue: "join:colon",
        },
        {
          say: "So we need: time and money is wrong. We need two things: time and money is right.",
          text: "So “We need: time and money” is wrong, and “We need two things: time and money” is right.",
          cue: "join:colon",
        },
      ],
      stop: {
        question:
          "Which mark fits here? The lab was closed ___ the key was lost.",
        say: "Look at the two halves of this sentence. Which mark fits in the gap between them?",
        choices: ["A comma", "A hyphen", "An apostrophe", "A semicolon"],
        answer: 3,
        because:
          "On both sides stands a whole sentence, and there is no joining word. A comma alone is too weak. A colon would be right too, because the second part gives the reason.",
      },
    },
    {
      id: "small",
      title: "Hyphen, dash, apostrophe",
      lines: [
        {
          say: "A hyphen is short. It joins words into one: a well-known engineer, a ten-page report.",
          cue: "dashes:hyphen",
        },
        {
          say: "A dash is long, and it breaks a sentence. It makes the reader stop before a surprise.",
          cue: "dashes:dash",
        },
        {
          say: "An apostrophe shows an owner. One pump: the mark comes before the s. Several pumps: it comes after the s.",
          cue: "owner:2",
        },
        {
          say: "It can also stand for missing letters. It's with the mark means it is. Its without the mark shows an owner.",
          text: "It can also stand for missing letters. **It's** means it is. **Its**, without the mark, shows an owner.",
          cue: "owner:5",
        },
      ],
      stop: {
        question: "Which one is written correctly?",
        choices: [
          "The robot lost it's arm.",
          "The robot lost its arm.",
          "The robot lost its' arm.",
          "The robots' lost an arm.",
        ],
        answer: 1,
        because:
          "Try it is: the robot lost it is arm makes no sense. So it is the owner, and that word has no apostrophe, just like his.",
      },
    },
    {
      id: "clear",
      title: "Four faults to repair",
      lines: [
        {
          say: "Some papers give wrong sentences to rewrite. Look for four faults. First, two sentences with only a comma between them.",
          cue: "faults:1",
        },
        {
          say: "Second, half a sentence. Because he was ill needs a main part.",
          cue: "faults:2",
        },
        {
          say: "Third, a wrong doer. Walking home, the rain began: but the rain did not walk home. We did.",
          cue: "faults:3",
        },
        {
          say: "Fourth, mixed forms in one list. Reading and to swim becomes reading and swimming.",
          cue: "faults:4",
        },
        {
          say: "Then check the subject and its verb, the tense, the articles, and the spelling.",
          cue: "faults:4",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "For each mark, give two uses and an example for each. The examples earn as much as the rules.",
          cue: "write:1",
        },
        {
          say: "The comma: a list, an opening, extra words. The semicolon: a whole sentence on both sides.",
          cue: "write:3",
        },
        {
          say: "The colon: a whole sentence before it, and a list or a reason after it.",
          cue: "write:4",
        },
        {
          say: "The hyphen joins and the dash breaks. The apostrophe shows an owner, or a letter that is left out.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [sentence, right, wrong, why] = rand.of([
      [
        "The kit has three parts ___ a motor, a wheel and a battery.",
        "Colon",
        ["Semicolon", "Hyphen", "Comma"],
        "A whole sentence comes before the gap, and a list after it.",
      ],
      [
        "When the bell rang ___ everybody stopped writing.",
        "Comma",
        ["Semicolon", "Colon", "Full stop"],
        "**When the bell rang** is only an opening, and not a whole sentence.",
      ],
      [
        "She wrote a five ___ page letter.",
        "Hyphen",
        ["Comma", "Colon", "Semicolon"],
        "**Five** and **page** together describe the letter, so they become one word.",
      ],
      [
        "The road was wet ___ however, nobody slipped.",
        "Semicolon",
        ["Comma", "Hyphen", "Apostrophe"],
        "**However** can't join two sentences. So a semicolon or a full stop has to stand before it.",
      ],
    ] as [string, string, string[], string][]);
    const [bad, good, others, reason] = rand.of(faults);
    return [
      choice(
        rand,
        `Which mark fits in the gap? ${sentence}`,
        [right, ...wrong],
        why,
      ),
      choice(
        rand,
        `Something is wrong here: **${bad}** Which one repairs it?`,
        [good, ...others],
        reason,
      ),
      sort(
        rand,
        "Is the apostrophe right or wrong?",
        {
          Right: rand
            .mix([
              "It's raining again.",
              "The girls' hall has six floors.",
              "My brother's phone is new.",
              "They don't know.",
            ])
            .slice(0, 3),
          Wrong: rand
            .mix([
              "The cat washed it's face.",
              "Fresh egg's for sale",
              "The book is your's.",
              "Two student's came late.",
            ])
            .slice(0, 3),
        },
        "An apostrophe shows an owner or a missing letter. A plain plural (eggs, students) has none, and nor have its and yours.",
      ),
      sort(
        rand,
        "Which mark does this work?",
        {
          Semicolon: ["Joins two whole sentences without a joining word"],
          Colon: ["Announces a list after a whole sentence"],
          Hyphen: ["Makes one word of two, before a noun"],
          Apostrophe: ["Shows whose thing it is"],
        },
        "Each mark has its own work. Learn one sentence of your own for each.",
      ),
      order(
        rand,
        "Put the pieces together. The punctuation shows the order.",
        [
          "Before the race began,",
          "Tuli checked her bike;",
          "she found two faults:",
          "a flat tyre and a loose chain.",
        ],
        "The comma ends an opening, the semicolon joins the next whole sentence, and the colon announces the list. The full stop comes last.",
      ),
      choice(
        rand,
        "In which sentence are the two commas right?",
        [
          "The new pump, a gift from the alumni, is very quiet.",
          "The new, pump a gift, from the alumni is very quiet.",
          "The new pump a gift, from the alumni is, very quiet.",
          "The new pump, a gift from the alumni is very, quiet.",
        ],
        "The two commas go around the extra words. Without them, the sentence still works: the new pump is very quiet.",
      ),
    ];
  },
  written: [
    (rand) => {
      const chosen = rand.mix(marks).slice(0, 3);
      return {
        ask: `Write the uses of these punctuation marks, with examples: ${chosen.map(([mark]) => mark).join(", ")}.`,
        guide: chosen.flatMap(([mark, uses]) =>
          uses.map((use): [number, string] => [1, `**${mark}**: ${use}`]),
        ),
      };
    },
    (rand) => {
      const chosen = rand.mix(faults).slice(0, 3);
      return {
        ask: `Rewrite these sentences correctly: ${chosen.map(([bad], i) => `(${["i", "ii", "iii"][i]}) ${bad}`).join(" ")}`,
        guide: chosen.map(([, good, , reason]) => [1, `${good} ${reason}`]),
      };
    },
  ],
  past: {
    test: [],
    final: [
      "1c969c4a-f340-4749-a0c8-073e7377d9c0",
      "e71937fa-6f2f-4095-ab32-6f855bb21e77",
      "ef780693-c991-4162-9bba-5afe77814906",
      "707977dd-8309-470c-9543-c2980d80b614",
      "4834abbf-eb03-4b95-b3d7-8120ff7655f2",
    ],
  },
};
export default lesson;
