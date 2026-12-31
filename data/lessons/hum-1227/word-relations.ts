import { arrow, box, dot, line, path, text } from "@/lib/lessons/draw";
import { choice, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";

/** The given pair, its sentence, the right pair and the wrong ones. */
const analogies: [string, string, string[]][] = [
  [
    "Thermometer : temperature",
    "a thermometer measures temperature",
    ["clock : time", "time : clock", "clock : wall", "heat : temperature"],
  ],
  [
    "Page : book",
    "a page is a part of a book",
    ["wheel : bicycle", "bicycle : wheel", "library : book", "pen : paper"],
  ],
  [
    "Spark : fire",
    "a spark can cause a fire",
    ["germ : illness", "illness : germ", "water : fire", "hot : cold"],
  ],
  [
    "Baker : oven",
    "a baker works with an oven",
    ["farmer : plough", "plough : farmer", "baker : bread", "farmer : field"],
  ],
];

const scales = [
  ["damp", "wet", "soaked"],
  ["annoyed", "angry", "furious"],
  ["warm", "hot", "boiling"],
  ["like", "love", "adore"],
];

/** The word, its kind, its opposite, wrong answers and two sentences. */
const opposites: [string, string, string, string[], string][] = [
  [
    "sincere",
    "adjective",
    "insincere",
    ["insincerity", "honest", "serious"],
    "Nobody believed his insincere apology.",
  ],
  [
    "dejected",
    "adjective",
    "cheerful",
    ["cheer", "gloomy", "rejected"],
    "She was cheerful after the good news.",
  ],
  [
    "intentional",
    "adjective",
    "accidental",
    ["accident", "planned", "important"],
    "The damage was accidental, so nobody was punished.",
  ],
  [
    "provoke",
    "verb",
    "soothe",
    ["soothing", "anger", "invoke"],
    "Her calm voice soothed the crowd.",
  ],
  [
    "please",
    "verb",
    "annoy",
    ["annoyance", "delight", "thank"],
    "The noise annoyed everybody in the hall.",
  ],
  [
    "foe",
    "noun",
    "friend",
    ["friendly", "enemy", "stranger"],
    "An old friend helped him to move.",
  ],
  [
    "genesis",
    "noun",
    "end",
    ["final", "beginning", "middle"],
    "The report marked the end of the project.",
  ],
];

const lesson: Lesson = {
  id: "word-relations",
  course: "Hum 1227",
  title: "Analogy, synonym and antonym",
  topics: ["Analogy", "Synonym", "Antonym"],
  asked:
    "In three of the ten finals we have: antonyms of six words with a sentence for each, twice for 6 marks, and six word meanings with sentences for 3 marks. No paper asked for analogy.",
  recap: "write",
  stages: {
    pairs: {
      label:
        "Two pairs of words. An arrow with the words is used to leads from pen to write, and another one from knife to cut.",
      draw: [
        box(20, 50, 190, 90, "pen", { part: "first" }),
        arrow(214, 95, 466, 95, { part: "first link", tone: "action" }),
        text(340, 62, "is used to", { part: "first link", tone: "action" }),
        box(470, 50, 190, 90, "write", { part: "first" }),
        box(20, 270, 190, 90, "knife", { part: "second" }),
        arrow(214, 315, 466, 315, { part: "second link", tone: "action" }),
        text(340, 282, "is used to", { part: "second link", tone: "action" }),
        box(470, 270, 190, 90, "cut", { part: "second" }),
        text(340, 205, "the same relation", { part: "link" }),
      ],
    },
    kinds: {
      head: ["Relation", "Example"],
      rows: [
        ["tool and use", "pen : write"],
        ["part and whole", "wheel : bicycle"],
        ["worker and tool", "carpenter : saw"],
        ["cause and effect", "spark : fire"],
        ["weak and strong", "warm : hot"],
        ["opposites", "early : late"],
      ],
    },
    scale: {
      label:
        "A line from weak to strong with three words on it: damp, wet and soaked. Below, slim sounds kind and skinny sounds unkind.",
      draw: [
        arrow(40, 130, 650, 130, { part: "scale" }),
        dot(110, 130, { part: "scale", tone: "action" }),
        dot(320, 130, { part: "scale", tone: "action" }),
        dot(530, 130, { part: "scale", tone: "action" }),
        text(110, 86, "damp", { part: "scale" }),
        text(320, 86, "wet", { part: "scale" }),
        text(530, 86, "soaked", { part: "scale" }),
        text(590, 172, "stronger", { part: "scale", small: true }),
        box(60, 260, 230, 80, "slim", { part: "tone" }),
        box(390, 260, 230, 80, "skinny", { part: "tone" }),
        text(175, 378, "sounds kind", { part: "tone" }),
        text(505, 378, "sounds unkind", { part: "tone" }),
      ],
    },
    describe: {
      head: ["Adjective", "Synonym", "Antonym"],
      rows: [
        ["sincere", "honest", "insincere"],
        ["congenial", "friendly", "hostile"],
        ["dejected", "sad", "cheerful"],
        ["magnanimous", "generous", "petty"],
        ["intentional", "planned", "accidental"],
        ["melodious", "tuneful", "harsh"],
      ],
    },
    others: {
      head: ["Noun or verb", "Synonym", "Antonym"],
      rows: [
        ["apex (n.)", "peak", "base"],
        ["genesis (n.)", "beginning", "end"],
        ["foe (n.)", "enemy", "friend"],
        ["pessimism (n.)", "hopelessness", "optimism"],
        ["provoke (v.)", "anger", "soothe"],
        ["please (v.)", "delight", "annoy"],
      ],
    },
    kindsOfOpposite: {
      label:
        "Three kinds of opposites. Cold and hot are the ends of a line with steps between them. On and off are two boxes with nothing between. Buy and sell are two sides of one deal.",
      draw: [
        text(70, 60, "cold", { part: "line" }),
        line(120, 60, 550, 60, { part: "line" }),
        text(600, 60, "hot", { part: "line" }),
        path("M225 48v24M335 48v24M445 48v24", { part: "line" }),
        text(335, 104, "steps between", { part: "line", tone: "action" }),
        box(120, 160, 215, 76, "alive", { part: "two" }),
        box(335, 160, 215, 76, "dead", { part: "two" }),
        text(335, 266, "no middle", { part: "two", tone: "action" }),
        text(150, 330, "buy", { part: "deal" }),
        text(520, 330, "sell", { part: "deal" }),
        arrow(200, 318, 460, 318, { part: "deal" }),
        arrow(460, 342, 200, 342, { part: "deal" }),
        text(335, 384, "one deal, two sides", { part: "deal", tone: "action" }),
      ],
    },
    before: {
      points: [
        "un: kind, unkind",
        "in: sincere, insincere",
        "im before m and p: possible, impossible",
        "il before l, ir before r: illegal, irregular",
        "dis: agree, disagree",
      ],
    },
    write: {
      steps: [
        "Find the part of speech of the given word",
        "Answer with the same part of speech",
        "Write a sentence whose situation shows the meaning",
        "Analogy: say the relation as a sentence, and keep the order",
      ],
    },
  },
  scenes: [
    {
      id: "analogy",
      title: "Two pairs, one relation",
      lines: [
        {
          say: "A pen is used to write, and a knife is used to cut. These two pairs share one relation. That is an analogy.",
          cue: "pairs:first,second,link",
        },
        {
          say: "We read it like this: pen is to write as knife is to cut.",
          text: "We read it like this: pen : write :: knife : cut.",
          cue: "pairs:first,second",
        },
        {
          say: "To solve one, say the relation of the first pair as a sentence. Then try the same sentence with each choice.",
          cue: "pairs:first,link",
        },
        {
          say: "Keep the order. Cut and knife would be the same relation turned round, so it is wrong.",
          cue: "pairs:second",
        },
        {
          say: "These six relations are common: a tool and its use, a part and its whole, a cause and its effect, and so on.",
          cue: "kinds:6",
        },
      ],
      stop: {
        question: "Painter is to picture as what?",
        choices: [
          "Poem is to poet",
          "Reader is to poem",
          "Poet is to pen",
          "Poet is to poem",
        ],
        answer: 3,
        because:
          "A painter makes a picture, and a poet makes a poem. Poem to poet is turned round. A reader does not make the poem, and a pen is only the tool.",
      },
    },
    {
      id: "synonym",
      title: "Nearly the same",
      lines: [
        {
          say: "Synonyms are words with nearly the same meaning, such as begin and start.",
          cue: "describe:1",
        },
        {
          say: "Nearly, because they can differ in strength. Rain makes you damp first, then wet, and at last soaked.",
          cue: "scale:scale",
        },
        {
          say: "They can also differ in feeling. Slim and skinny both mean thin, but only one of them is polite.",
          cue: "scale:tone",
        },
        {
          say: "Exams like words such as these. Congenial means friendly. Dejected means sad. Magnanimous means generous.",
          cue: "describe:4",
        },
        {
          say: "The apex is the peak. The genesis of something is its beginning.",
          cue: "others:2",
        },
      ],
    },
    {
      id: "antonym",
      title: "Three kinds of opposites",
      lines: [
        {
          say: "Antonyms are opposites, and there are three kinds. Cold and hot have steps between them, such as cool and warm.",
          cue: "kindsOfOpposite:line",
        },
        {
          say: "Alive and dead have nothing between them. If it is not one, it is the other.",
          cue: "kindsOfOpposite:two",
        },
        {
          say: "Buy and sell are two sides of one deal. One can't happen without the other.",
          cue: "kindsOfOpposite:deal",
        },
        {
          say: "Often a few letters in front make the opposite: unkind, insincere, impossible, illegal, irregular, disagree.",
          cue: "before:5",
        },
        {
          say: "But be careful. Invaluable is not the opposite of valuable. It means very valuable.",
          cue: "before:2",
        },
        {
          say: "And stay in the same part of speech. The opposite of the verb please is annoy, and not annoyance, which is a noun.",
          cue: "others:6",
        },
      ],
      stop: {
        question: "Which word is the antonym of the noun pessimism?",
        choices: ["Optimistic", "Optimism", "Hopeful", "Hopelessness"],
        answer: 1,
        because:
          "Pessimism is a noun, so its antonym has to be a noun. Optimistic and hopeful are adjectives, and hopelessness is close to the same meaning.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "First ask what kind of word it is: a noun, a verb or an adjective. Answer with the same kind.",
          cue: "write:2",
        },
        {
          say: "Then write a sentence where the situation shows the meaning. He is dejected shows nothing.",
          cue: "write:3",
        },
        {
          say: "He was dejected after the third defeat. Now the reader sees what the word means.",
          cue: "write:3",
        },
        {
          say: "For an analogy, say the relation as a sentence, and never change the order.",
          cue: "write:4",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [pair, sentence, answers] = rand.of(analogies);
    const [word, kind, opposite, wrong] = rand.of(opposites);
    return [
      choice(
        rand,
        `Which pair has the same relation as **${pair}**?`,
        answers,
        `Say it as a sentence: ${sentence}. The same sentence is true for ${answers[0]}. ${answers[1]} is the same relation turned round.`,
      ),
      choice(
        rand,
        `Which word is the antonym of the ${kind} **${word}**?`,
        [opposite, ...wrong],
        `**${opposite}** is the opposite and also a word of the same kind (${kind}).`,
      ),
      sort(
        rand,
        "Synonyms or antonyms?",
        {
          Synonyms: [
            "apex, peak",
            "congenial, friendly",
            "magnanimous, generous",
          ],
          Antonyms: [
            "genesis, end",
            "melodious, harsh",
            "intentional, accidental",
          ],
        },
        "Ask whether one word could replace the other in a sentence. If the sentence turns into its opposite, they are antonyms.",
      ),
      sort(
        rand,
        "Which kind of opposites are they?",
        {
          "Steps between": ["rich, poor", "tall, short"],
          "No middle": ["pass, fail", "true, false"],
          "Two sides of one deal": ["teach, learn", "give, receive"],
        },
        "Somebody can be a little rich, but nothing is a little true. And where one gives, another one receives.",
      ),
      order(
        rand,
        "From the weakest word to the strongest.",
        rand.of(scales),
        "Synonyms share an idea, but not its strength. Choose the one that fits what happened.",
      ),
      choice(
        rand,
        "Which sentence shows best what **magnanimous** means?",
        [
          "The magnanimous winner praised the team that had insulted him.",
          "The captain of the team was very magnanimous.",
          "A magnanimous box stood on the table.",
          "He behaved magnanimous after the match.",
        ],
        "Its situation shows a generous mind. The second is correct, but shows nothing. A box can't be generous, and *behaved* needs the adverb magnanimously.".replaceAll(
          "*",
          "**",
        ),
      ),
    ];
  },
  written: [
    (rand) => {
      const chosen = rand.mix(opposites).slice(0, 4);
      return {
        ask: `Give an antonym of each word, and use the antonym in a sentence: ${chosen.map(([word, kind]) => `**${word}** (${kind})`).join("; ")}.`,
        guide: chosen.map(([word, kind, opposite, , sentence]) => [
          1,
          `**${word}**: ${opposite}, also ${kind === "adjective" ? "an" : "a"} ${kind}. Such as: ${sentence}`,
        ]),
      };
    },
    () => ({
      ask: "What is an analogy? Explain with two examples of different relations how you find the missing pair.",
      guide: [
        [
          1,
          "Two pairs of words that share one relation, such as A : B :: C : D",
        ],
        [
          1,
          "Method: say the relation of the first pair as a sentence, then try the same sentence with the second pair",
        ],
        [
          1,
          "First example with its relation, such as tool and use: broom : sweep :: needle : sew",
        ],
        [
          1,
          "Second example, such as part and whole: petal : flower :: key : keyboard. The order inside both pairs is the same",
        ],
      ],
    }),
  ],
  past: {
    test: [],
    final: [
      "8c144831-a4b7-4e20-8c4e-26d511408f5c",
      "514ed23a-708c-46ea-a609-5237bf053c09",
      "92d21148-ec77-4f0a-9b11-54bfa3f6e07d",
    ],
  },
};
export default lesson;
