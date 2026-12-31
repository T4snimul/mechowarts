import { box, circle, line, path, text } from "@/lib/lessons/draw";
import { choice, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";

const runner = (y: number, to: number, name: string, part: string) => [
  line(96, y, to - 34, y, { part, dashed: true }),
  circle(to, y, 28, name, {
    part,
    tone: part === "dark" ? "action" : undefined,
  }),
];

/** What it means, a sentence that shows it, and meanings that are wrong. */
const idioms: [string, string, string, string[]][] = [
  [
    "in a fix",
    "The printer broke an hour before the deadline, and Mitu was in a fix.",
    "in a difficult position",
    ["busy with a repair", "in a safe place", "sure of the answer"],
  ],
  [
    "the last straw",
    "He had been late all week. Sleeping in the viva was the last straw.",
    "one more small trouble, after which nobody can bear it",
    [
      "the last chance to do better",
      "the smallest part of a big job",
      "the final day of a course",
    ],
  ],
  [
    "a bone of contention",
    "The only parking place is a bone of contention between the two shops.",
    "something that people keep quarrelling about",
    [
      "something that brings people together",
      "something that nobody wants",
      "something with no value",
    ],
  ],
  [
    "crocodile tears",
    "He broke her model himself, so his sad face was only crocodile tears.",
    "a false show of sorrow",
    ["great and honest grief", "tears of joy", "fear of an enemy"],
  ],
  [
    "the rank and file",
    "The leaders agreed, but the rank and file of the union voted no.",
    "the ordinary members, not the leaders",
    [
      "the leaders of a group",
      "the papers of an office",
      "the rules of a club",
    ],
  ],
  [
    "the devil's advocate",
    "Let me play the devil's advocate: what if the sensor gets wet?",
    "someone who argues against an idea to test it",
    [
      "someone who defends a criminal in court",
      "someone who gives bad advice on purpose",
      "someone who always agrees with others",
    ],
  ],
];

/** The words before the gap, after it, the right one and wrong ones. */
const gaps: [string, string, string[], string][] = [
  [
    "They tested the bridge with a view to",
    "its weak points.",
    ["finding", "find", "found", "have found"],
    "The *to* in *with a view to* is a preposition, so it takes a noun or the -ing form.",
  ],
  [
    "The trip is subject",
    "the approval of the head.",
    ["to", "with", "for", "of"],
    "It is always *subject to* something: the trip happens only if the head agrees.",
  ],
  [
    "The club held the contest in association",
    "a local firm.",
    ["with", "of", "to", "by"],
    "*In association with* means together with.",
  ],
  [
    "In terms",
    "cost, the second motor is better.",
    ["of", "with", "to", "for"],
    "*In terms of* means looked at from this side: here only the cost.",
  ],
].map(([before, after, choices, why]) => [
  before as string,
  after as string,
  choices as string[],
  (why as string).replaceAll("*", "**"),
]);

const lesson: Lesson = {
  id: "idioms-prepositions",
  course: "Hum 1227",
  title: "Idioms and prepositional phrases",
  topics: ["Vocabulary: Phrases and Idioms", "Prepositional Phrases"],
  asked:
    "Idioms came in six of the ten finals we have, mostly for 3 to 6 marks: give the meaning, or use them in sentences. One final asked for the origin of twelve idioms, for 12 marks. Prepositional phrases came once by themselves, for 6 marks.",
  recap: "write",
  stages: {
    race: {
      label:
        "A race with three lanes. Two famous runners are in the middle. An unknown one, marked with a question mark, is about to reach the finish first.",
      draw: [
        path("M90 60V370"),
        path("M620 60V370", { dashed: true }),
        text(620, 28, "finish", { small: true }),
        text(210, 84, "famous", { part: "known" }),
        runner(120, 340, "1", "known"),
        runner(215, 400, "2", "known"),
        text(230, 276, "unknown", { part: "dark", tone: "action" }),
        runner(312, 575, "?", "dark"),
      ],
    },
    rules: {
      points: [
        "Its words are fixed: nobody says a black horse",
        "Only the grammar moves: I am in a fix, she was in a fix",
        "Learn the meaning of the whole, not of each word",
      ],
    },
    people: {
      head: ["Idiom", "Meaning"],
      rows: [
        ["dark horse", "a surprise winner"],
        ["apple of one's eye", "the dearest person"],
        ["rank and file", "ordinary members"],
        ["devil's advocate", "argues to test ideas"],
        ["crocodile tears", "false show of sorrow"],
        ["white lie", "a kind, harmless lie"],
      ],
    },
    trouble: {
      head: ["Idiom", "Meaning"],
      rows: [
        ["in a fix", "in a difficult position"],
        ["last straw", "the final trouble"],
        ["bone of contention", "a cause of quarrels"],
        ["go to the dogs", "to get worse"],
        ["cock and bull story", "an unbelievable tale"],
      ],
    },
    daily: {
      head: ["Idiom", "Meaning"],
      rows: [
        ["ups and downs", "good and bad times"],
        ["pros and cons", "points for and against"],
        ["far and wide", "everywhere"],
        ["out and out", "complete"],
        ["bread and butter", "how one earns a living"],
        ["at a snail's pace", "very slowly"],
      ],
    },
    myth: {
      head: ["Idiom", "Old story", "Meaning"],
      rows: [
        ["Achilles' heel", "hurt only at his heel", "a weak point"],
        ["Pandora's box", "all evils flew out", "source of troubles"],
        ["Midas touch", "all turned to gold", "gift for making money"],
        ["Herculean task", "his twelve labours", "very hard work"],
      ],
    },
    plays: {
      head: ["Idiom", "Meaning, and the play"],
      rows: [
        ["green-eyed monster", "jealousy (Othello)"],
        ["wild-goose chase", "a hopeless search (Romeo and Juliet)"],
        ["star-crossed lovers", "unlucky lovers (Romeo and Juliet)"],
        ["pound of flesh", "a debt without mercy (The Merchant of Venice)"],
        ["in a pickle", "in trouble (The Tempest)"],
      ],
    },
    phrase: {
      label:
        "The phrase in the lab. The word in is the preposition, and the lab is its object. Below: it describes a noun in the pump in the lab, and a verb in we met in the lab.",
      draw: [
        box(130, 30, 120, 80, "in", { part: "prep", tone: "action" }),
        box(250, 30, 250, 80, "the lab", { part: "object" }),
        text(170, 144, "preposition", { part: "prep", tone: "action" }),
        text(390, 144, "its object", { part: "object" }),
        text(40, 236, "the pump", { at: "start", part: "adj" }),
        text(180, 236, "in the lab", {
          at: "start",
          part: "adj",
          tone: "action",
        }),
        text(400, 236, "which pump?", { at: "start", part: "adj" }),
        text(40, 340, "we met", { at: "start", part: "adv" }),
        text(180, 340, "in the lab", {
          at: "start",
          part: "adv",
          tone: "action",
        }),
        text(400, 340, "met where?", { at: "start", part: "adv" }),
        path("M20 186H660", { tone: "soft" }),
        path("M20 288H660", { tone: "soft" }),
      ],
    },
    fixed: {
      head: ["Phrase", "Example"],
      rows: [
        ["with a view **to** + -ing", "with a view to saving time"],
        ["in terms **of**", "better in terms of cost"],
        ["subject **to**", "subject to approval"],
        ["in association **with**", "in association with a bank"],
        ["in spite **of**", "in spite of the rain"],
      ],
    },
    write: {
      steps: [
        "Meaning: plain words, not word by word",
        "Sentence: its situation has to show the meaning",
        "Fit the grammar: he was in a fix, they are in a fix",
        "Origin: who, what happened, what it means today",
        "Prepositional phrase: preposition + object, then its two uses",
      ],
    },
  },
  scenes: [
    {
      id: "race",
      title: "Words that mean something else",
      lines: [
        {
          say: "Three horses run a race. Everybody talks about the two famous ones. Nobody knows the third.",
          cue: "race:known",
        },
        {
          say: "Then the unknown one wins. It is a dark horse: somebody who does well when nobody expected it.",
          cue: "race:dark",
        },
        {
          say: "Today no horse is needed. A quiet student who comes first in the class is a dark horse too.",
          cue: "race:dark",
        },
        {
          say: "That is an idiom: a group of words with a meaning of its own. The single words do not tell you what it is.",
          cue: "rules:1",
        },
        {
          say: "Its words are fixed, and only the grammar around them moves. I am in a fix. She was in a fix.",
          cue: "rules:2",
        },
      ],
      stop: {
        question:
          "Nila says: my first interview was a piece of cake. What does she mean?",
        choices: [
          "They gave her something to eat",
          "It was very easy",
          "It was only a small part of the test",
          "It was sweet but short",
        ],
        answer: 1,
        because:
          "A piece of cake is an idiom for something very easy. Nobody ate anything.",
      },
    },
    {
      id: "often",
      title: "Idioms that exams like",
      lines: [
        {
          say: "Some are about people. The rank and file are the ordinary members. A devil's advocate argues against an idea to test it.",
          cue: "people:4",
        },
        {
          say: "Crocodile tears are a false show of sorrow. A white lie is false too, but it is told to be kind.",
          cue: "people:6",
        },
        {
          say: "Some are about trouble. The last straw is one small trouble too many. A bone of contention is what people quarrel about.",
          cue: "trouble:3",
        },
        {
          say: "Many are pairs. Ups and downs are good and bad times. Pros and cons are points for and against.",
          cue: "daily:2",
        },
        {
          say: "An out and out lie is a complete lie. And your bread and butter is the work that you live on.",
          cue: "daily:5",
        },
      ],
    },
    {
      id: "stories",
      title: "Idioms with a story behind them",
      lines: [
        {
          say: "Some come from old Greek stories. Achilles could be hurt only at his heel. So an Achilles' heel is a weak point.",
          cue: "myth:1",
        },
        {
          say: "Pandora opened a box, and all evils flew out. King Midas turned everything he touched into gold.",
          cue: "myth:3",
        },
        {
          say: "Others come from the plays of Shakespeare. In Othello, jealousy is a green-eyed monster.",
          cue: "plays:1",
        },
        {
          say: "A wild-goose chase comes from Romeo and Juliet. It is a search that can't succeed.",
          cue: "plays:2",
        },
      ],
    },
    {
      id: "phrase",
      title: "Prepositional phrases",
      lines: [
        {
          say: "A prepositional phrase is a preposition with its object. Here in is the preposition, and the lab is the object.",
          cue: "phrase:prep,object",
        },
        {
          say: "It can work as an adjective. The pump in the lab: the phrase tells us which pump.",
          cue: "phrase:adj",
        },
        {
          say: "Or it can work as an adverb. We met in the lab: now it tells us where we met.",
          cue: "phrase:adv",
        },
        {
          say: "Some are fixed, and their last word is the one that exams leave out. Subject to. In terms of. In association with.",
          cue: "fixed:4",
        },
        {
          say: "Take care with one of them. After with a view to, we say saving time, and never save time.",
          cue: "fixed:1",
        },
      ],
      stop: {
        question: "Which ending is right? They changed the fan with a view to",
        choices: [
          "reduce the noise.",
          "reduced the noise.",
          "reducing the noise.",
          "be reducing the noise.",
        ],
        answer: 2,
        because:
          "This **to** is a preposition. After a preposition, a verb takes its -ing form.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "For an idiom, give the meaning in plain words. Then write a sentence where the situation shows that meaning.",
          cue: "write:2",
        },
        {
          say: "He was in a fix is not enough. Say why: he had lost his ticket, so he was in a fix.",
          cue: "write:3",
        },
        {
          say: "For the origin, write who it was and what happened, and then what it means today.",
          cue: "write:4",
        },
        {
          say: "For a prepositional phrase: preposition plus object, with one example as an adjective and one as an adverb.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [idiom, sentence, right, wrong] = rand.of(idioms);
    const [before, after, choices, why] = rand.of(gaps);
    return [
      choice(
        rand,
        `What does **${idiom}** mean here? ${sentence}`,
        [right, ...wrong],
        `The situation shows it: ${idiom} means ${right}.`,
      ),
      choice(
        rand,
        "Which sentence shows best what **crocodile tears** means?",
        [
          "He had sold the bike himself, and then he wept crocodile tears over the loss.",
          "She wept crocodile tears because her old dog had really died.",
          "They saw crocodile tears in the river and ran away.",
          "My brother has crocodile tears, and I have ups and downs.",
        ],
        "Crocodile tears are a false show of sorrow. Only in the first case is there a reason to call the sorrow false.",
      ),
      choice(rand, `Fill the gap. ${before} ___ ${after}`, choices, why),
      sort(
        rand,
        "Where does each idiom come from?",
        {
          "Greek and Roman stories": rand
            .mix([
              "Pandora's box",
              "Achilles' heel",
              "Midas touch",
              "Trojan horse",
            ])
            .slice(0, 3),
          "Plays of Shakespeare": rand
            .mix([
              "green-eyed monster",
              "wild-goose chase",
              "pound of flesh",
              "star-crossed lovers",
            ])
            .slice(0, 3),
        },
        "Pandora, Achilles, Midas and the horse of Troy are Greek stories. The monster is in Othello, the goose chase and the lovers are in Romeo and Juliet, the flesh is in The Merchant of Venice.",
      ),
      sort(
        rand,
        "What does the phrase with a preposition do in each sentence?",
        {
          "It describes a noun": [
            "The book on the shelf is mine.",
            "The man with the red cap waved.",
            "The wire behind the panel was hot.",
          ],
          "It describes a verb": [
            "She put it on the shelf.",
            "The bus stopped behind the hall.",
            "They worked with great care.",
          ],
        },
        "Ask your question. Which book, which man, which wire: an adjective. Put it where, stopped where, worked how: an adverb.",
      ),
      order(
        rand,
        "The story of the Trojan horse, in order.",
        [
          "For ten years the Greeks can't take the city of Troy",
          "They build a wooden horse and hide soldiers inside",
          "The Trojans pull the horse into the city",
          "At night the soldiers climb out and open the gates",
        ],
        "The enemy came in as a gift. So today a Trojan horse is something that looks harmless and hides an enemy, such as a bad program.",
      ),
    ];
  },
  written: [
    (rand) => {
      const chosen = rand.mix(idioms).slice(0, 4);
      return {
        ask: `Give the meaning of each idiom, and use it in a sentence of your own: ${chosen.map(([idiom]) => `**${idiom}**`).join("; ")}.`,
        guide: chosen.map(([idiom, sentence, right]): [number, string] => [
          1,
          `**${idiom}**: ${right}. Such as: ${sentence}`,
        ]),
      };
    },
    () => ({
      ask: "Write the origin and the meaning of these four idioms, with an example of each: Achilles' heel; Herculean task; green-eyed monster; wild-goose chase.",
      guide: [
        [
          1,
          "**Achilles' heel**: the Greek hero Achilles could be hurt only at his heel. One weak point of a strong person or thing. The battery is the Achilles' heel of this robot.",
        ],
        [
          1,
          "**Herculean task**: Hercules had to do twelve labours that seemed impossible. Work that needs great effort. Moving the whole library in a day was a Herculean task.",
        ],
        [
          1,
          "**Green-eyed monster**: the name for jealousy in Shakespeare's Othello. When her friend won the prize, the green-eyed monster woke in her.",
        ],
        [
          1,
          "**Wild-goose chase**: from Shakespeare's Romeo and Juliet. A search that can't succeed. The address was false, so our visit was a wild-goose chase.",
        ],
      ],
    }),
  ],
  past: {
    test: [],
    final: [
      "7b46f96b-c888-4666-a689-6e02c5f04193",
      "32f709ec-20c2-4ba1-b746-f592116fe2cc",
      "e1532ba6-9817-4e06-9df8-725267c78fa1",
      "2f07d957-2f06-4fb8-a668-e8da19ae89ee",
      "47c52888-9b38-4a0e-90d8-23863adfc445",
      "df39059a-e27f-4701-a677-c09d7d2198bb",
    ],
  },
};
export default lesson;
