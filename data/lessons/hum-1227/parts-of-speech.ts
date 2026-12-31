import { chain, text } from "@/lib/lessons/draw";
import { choice, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";

const family = [
  ...chain(["danger", "dangerous", "dangerously"], { y: 170, h: 90 }),
  text(340, 300, "noun, adjective, adverb", { part: "1 2 3" }),
  text(340, 350, "same root, different work", { part: "1 2 3" }),
];

const lesson: Lesson = {
  id: "parts-of-speech",
  course: "Hum 1227",
  title: "Parts of speech and word forms",
  topics: ["Parts of Speech"],
  asked:
    "In three finals (2015, 2022 and 2023), for 3 to 6 marks: fill a noun, verb, adjective and adverb table, change words to another form and use them in sentences, or write short notes on a part of speech. A 2025 class test asked students to fill ten blanks with the right part of speech for 10 marks.",
  recap: "write",
  stages: {
    names: {
      head: ["Part", "Its work", "Example"],
      rows: [
        ["Noun", "names a person, thing or idea", "the motor"],
        ["Pronoun", "stands in place of a noun", "it, she, they"],
        ["Verb", "shows action or state", "runs, is"],
        ["Adjective", "describes a noun or pronoun", "hot, reliable"],
      ],
    },
    rest: {
      head: ["Part", "Its work", "Example"],
      rows: [
        ["Adverb", "tells how, when, where", "quickly"],
        ["Preposition", "links a noun or pronoun", "in, under"],
        ["Conjunction", "joins words or clauses", "and, because"],
        ["Interjection", "shows sudden feeling", "oh, ouch"],
      ],
    },
    family: {
      label:
        "Three words with one root: danger is a noun, dangerous is an adjective, and dangerously is an adverb. Each box is followed by the next.",
      draw: family,
    },
    table: {
      points: [
        "Noun: strength, beauty, decision, danger",
        "Verb: strengthen, beautify, decide, endanger",
        "Adjective: strong, beautiful, decisive, dangerous",
        "Adverb: strongly, beautifully, decisively, dangerously",
      ],
    },
    write: {
      steps: [
        "Name the part of speech and its work in one line",
        "Give two examples inside full sentences",
        "Show the word family in a table of four columns",
        "Add the common endings and one example of a prefix",
        "Finish with a sentence for each new form",
      ],
    },
  },
  scenes: [
    {
      id: "names",
      title: "The eight parts of speech",
      lines: [
        {
          say: "Every word in a sentence does one of eight kinds of work. The work it does is its part of speech.",
          cue: "names:1",
        },
        {
          say: "A noun names a person, a place, a thing or an idea. A pronoun takes the place of a noun, as it does for the motor.",
          cue: "names:2",
        },
        {
          say: "A verb shows an action or a state, as runs or is. An adjective describes a noun, as a hot motor or a reliable pump.",
          cue: "names:4",
        },
        {
          say: "Many words can change their part of speech when their place in the sentence changes. So read the sentence first.",
          cue: "names:4",
        },
      ],
      stop: {
        question:
          "In the sentence, the hot pump runs smoothly, what is the part of speech of smoothly?",
        choices: ["Adjective", "Noun", "Adverb", "Verb"],
        answer: 2,
        because:
          "Smoothly tells how the pump runs, so it describes the verb and is an adverb.",
      },
    },
    {
      id: "rest",
      title: "The other four parts",
      lines: [
        {
          say: "An adverb describes a verb, an adjective or another adverb. It often answers how, when, where or how often.",
          cue: "rest:1",
        },
        {
          say: "A preposition puts a noun or pronoun in relation to another word, as in the box or on the panel.",
          cue: "rest:2",
        },
        {
          say: "A conjunction joins words, phrases or clauses, as and joins two nouns and because joins two clauses.",
          cue: "rest:3",
        },
        {
          say: "An interjection shows a sudden feeling, as oh or ouch. It stands apart from the sentence and carries no grammar.",
          cue: "rest:4",
        },
      ],
    },
    {
      id: "family",
      title: "Word families change class",
      lines: [
        {
          say: "One root can give a whole family of words. Danger is a noun, dangerous is an adjective, and dangerously is an adverb.",
          cue: "family:1",
        },
        {
          say: "Suffixes do the work. Add ness or ment to make a noun, ful or ous to make an adjective, and ly to make an adverb.",
          cue: "family:2",
        },
        {
          say: "To make a verb, add en or ify, as in strengthen or beautify. The root comes first, then the ending fixes the class.",
          cue: "family:3",
        },
        {
          say: "A prefix usually changes only the meaning: unhappy is still an adjective. But en can make a verb, as danger becomes endanger.",
          cue: "family:1,2,3",
        },
      ],
      stop: {
        question: "Which ending turns the noun strength into a verb?",
        choices: ["-ly", "-ness", "-en", "-ful"],
        answer: 2,
        because:
          "Strength becomes strengthen with en. The ly ending makes an adverb, ness a noun, and ful an adjective.",
      },
    },
    {
      id: "table",
      title: "Filling the form table",
      lines: [
        {
          say: "One exam question is a table with noun, verb, adjective and adverb columns. Work from the word you know.",
          cue: "table:1",
        },
        {
          say: "For the verb, ask what action the root names: strength becomes strengthen, and decision becomes decide.",
          cue: "table:2",
        },
        {
          say: "For the adjective and the adverb, add the usual endings: strong and strongly, beautiful and beautifully.",
          cue: "table:4",
        },
        {
          say: "Check the spelling and the meaning, then write one sentence with each new form, because the paper asks for a sentence too.",
          cue: "table:4",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "For a short note on a part of speech, define it by its work, then give two examples in full sentences.",
          cue: "write:2",
        },
        {
          say: "For a form table, draw four columns and take each missing word from the same root. Mark the suffix in each one.",
          cue: "write:3",
        },
        {
          say: "Remember that a suffix often changes the class, while a prefix usually changes only the meaning. Give one example of each.",
          cue: "write:4",
        },
        {
          say: "Finish with a short sentence for each new form, so the examiner sees that the word is used correctly.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => [
    choice(
      rand,
      "In the sentence, the old pump runs quietly, what part of speech is quietly?",
      ["Adverb", "Adjective", "Noun", "Verb"],
      "Quietly tells how the pump runs. A word that describes a verb is an adverb.",
    ),
    choice(
      rand,
      "Which word correctly fills the blank? The relay ___ opens the circuit when the current is too high.",
      ["automatically", "automatic", "automation", "automate"],
      "The blank describes the verb opens, so it needs an adverb. Automatic is an adjective and automation a noun.",
    ),
    choice(
      rand,
      "Which sentence uses the noun form of decide correctly?",
      [
        "The committee reached a quick decision.",
        "The committee reached a quick decisive.",
        "The committee reached a quick decisively.",
        "The committee reached a quick decide.",
      ],
      "Decision is the noun. Decisive is an adjective and decisively an adverb.",
    ),
    sort(
      rand,
      "Which part of speech is each word?",
      {
        Noun: ["strength", "knowledge", "danger"],
        Verb: ["strengthen", "know", "endanger"],
        Adjective: ["strong", "knowledgeable", "dangerous"],
        Adverb: ["strongly", "knowingly", "dangerously"],
      },
      "The ending usually shows the class: ness, ment and tion make nouns, en makes verbs, ous, able and ful make adjectives, and ly makes adverbs. Endanger is a verb because of its prefix.",
    ),
    sort(
      rand,
      "Which class does the suffix make in each word?",
      {
        Noun: ["-ness in hardness", "-ment in movement"],
        Adjective: ["-ful in useful", "-ous in famous"],
        Verb: ["-ify in simplify", "-en in shorten"],
        Adverb: ["-ly in slowly", "-wise in clockwise"],
      },
      "These endings are the regular tools for changing one part of speech into another.",
    ),
    order(
      rand,
      "How do you fill a word form table? Put the steps in order.",
      [
        "Find the word already given and its part of speech",
        "Decide which class the missing cell needs",
        "Add the suffix that makes that class",
        "Check the spelling and write a sentence with the new word",
      ],
      "The given word tells you the root, the column tells you the class, and the suffix does the rest.",
    ),
  ],
  written: [
    () => ({
      ask: "Complete the table with the missing forms of each word family, then use each missing form in a sentence: strength (verb, adjective, adverb); beauty (verb, adjective, adverb); decide (noun, adjective, adverb).",
      guide: [
        [1, "Strength: strengthen, strong, strongly"],
        [1, "Beauty: beautify, beautiful, beautifully"],
        [1, "Decide: decision, decisive, decisively"],
        [1, "Correct spelling of every form, with the suffix visible"],
        [1, "One correct sentence for each new form, showing its class"],
      ],
    }),
    () => ({
      ask: "Explain how adding morphemes changes a word. Give one example each of a prefix and a suffix, and say what each changes.",
      guide: [
        [
          1,
          "A morpheme is the smallest unit of meaning; a free morpheme stands alone and a bound one is attached",
        ],
        [
          1,
          "A suffix can change the word class: strength to strengthen (noun to verb), or strong to strongly (adjective to adverb)",
        ],
        [
          1,
          "A prefix usually changes the meaning and keeps the class: happy to unhappy, both adjectives (endanger is an exception)",
        ],
        [
          1,
          "A suffix can also keep the class and change the meaning: child to childhood, both nouns",
        ],
        [1, "Examples written inside correct sentences"],
      ],
    }),
  ],
  past: {
    test: ["debeff70-e412-4d6e-a249-f4380e6d0924"],
    final: [
      "1657b777-038c-42d4-b5e3-336dc63a092d",
      "304d9cb6-77f7-485a-8f6f-f73b13c4509b",
      "6b1a5204-8b9d-4abc-9ae1-bb622abc1320",
      "6ec3e5af-db6b-4ba9-8184-b9585fc62b8e",
    ],
  },
};
export default lesson;
