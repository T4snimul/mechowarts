import { box, text } from "@/lib/lessons/draw";
import { choice, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";

const entry = [
  text(340, 62, "pump  /pʌmp/", { part: "head", tone: "action" }),
  box(20, 100, 290, 80, "noun", { part: "pos", tone: "action" }),
  box(370, 100, 290, 80, ["a machine that", "moves liquid"], {
    part: "sense",
    tone: "action",
  }),
  box(20, 240, 290, 80, "The pump works.", {
    part: "example",
    tone: "action",
  }),
  box(370, 240, 290, 80, "plural: pumps", {
    part: "forms",
    tone: "action",
  }),
  text(340, 370, "each part answers one question", {
    part: "head pos sense example forms",
  }),
];

const lesson: Lesson = {
  id: "dictionary-entry",
  course: "Hum 1227",
  title: "Reading and using a dictionary entry",
  topics: ["Looking up a Dictionary entry"],
  asked:
    "One final of 2015 asked for 4 marks how to look up a word in a dictionary. The lesson is kept short because the paper has asked for this topic only once.",
  recap: "write",
  stages: {
    entry: {
      label:
        "A sample entry for the word pump: the headword and its pronunciation at the top, the part of speech and the meaning below, then an example sentence and the plural form.",
      draw: entry,
    },
    lookup: {
      steps: [
        "Decide the first letter and open that alphabetical section",
        "Use the guide words to find the exact page",
        "Read down to the exact spelling",
        "Read the pronunciation and the part of speech",
        "Read the numbered senses and choose the one that fits",
      ],
    },
    parts: {
      head: ["Part", "What it gives you"],
      rows: [
        ["Headword", "spelling and syllables"],
        ["Pronunciation", "how to say the word"],
        ["Part of speech", "noun or verb"],
        ["Sense", "one numbered meaning"],
        ["Example", "the word in a sentence"],
        ["Forms", "plural, past tense"],
      ],
    },
    tips: {
      points: [
        "Guide words show the first and last entry on the page",
        "Words are in alphabetical order; use the first few letters",
        "Read every numbered sense before choosing one",
        "Note the register: formal, informal, technical or old",
        "Check the stress mark to find the strong syllable",
      ],
    },
    write: {
      steps: [
        "Give the lookup steps in order, from first letter to sense",
        "Name the headword and its pronunciation",
        "List the part of speech, senses, examples and forms",
        "Say what each part of the entry gives you",
        "Mention guide words and the register label",
      ],
    },
  },
  scenes: [
    {
      id: "entry",
      title: "What an entry holds",
      lines: [
        {
          say: "A dictionary entry is the block of information that a dictionary gives for one word, under its spelling.",
          cue: "entry:head",
        },
        {
          say: "It starts with the headword in bold. Next come the pronunciation and the part of speech, as noun or verb.",
          cue: "entry:pos",
        },
        {
          say: "Then each sense gives a meaning. An example in italics shows the word in use, and the forms show its relatives.",
          cue: "entry:sense,example",
        },
        {
          say: "So the entry answers four questions: how to say the word, what it means, how to use it, and which forms it takes.",
          cue: "entry:forms",
        },
      ],
      stop: {
        question:
          "What does a dictionary entry show in italics, after a meaning?",
        choices: [
          "An example sentence using the word",
          "The pronunciation of the word",
          "The alphabetical order",
          "The page number",
        ],
        answer: 0,
        because:
          "An example in italics shows the headword used inside a full sentence, so the reader sees how it works.",
      },
    },
    {
      id: "lookup",
      title: "Looking up a word",
      lines: [
        {
          say: "To look up a word, first decide its first letter. Words are in alphabetical order, so open that section.",
          cue: "lookup:1",
        },
        {
          say: "Use the guide words at the top of the page to find the exact page, then read down for the exact spelling.",
          cue: "lookup:2",
        },
        {
          say: "When you reach the word, read the pronunciation and the part of speech first. Then read every numbered sense.",
          cue: "lookup:4",
        },
        {
          say: "Choose the sense that fits the sentence in front of you, and copy the example if you need one.",
          cue: "lookup:5",
        },
      ],
      stop: {
        question:
          "What are the guide words at the top of a dictionary page for?",
        choices: [
          "They show the first and last words on the page",
          "They show the meaning of the page",
          "They show how to pronounce the headword",
          "They show the part of speech",
        ],
        answer: 0,
        because:
          "The two guide words are the first and the last entry on that page, so you can tell at a glance whether your word is there.",
      },
    },
    {
      id: "parts",
      title: "The parts of an entry",
      lines: [
        {
          say: "The pronunciation is given in IPA between slashes, and a stress mark shows the strong syllable.",
          cue: "parts:2",
        },
        {
          say: "The part of speech shows the grammatical job of the word. One spelling can have several, as run, noun or verb.",
          cue: "parts:3",
        },
        {
          say: "When a word has many meanings, they are numbered. Choose the sense that fits your sentence, not always the first.",
          cue: "parts:4",
        },
        {
          say: "The forms listed after the entry show the plural of a noun, or the past and ing forms of a verb.",
          cue: "parts:6",
        },
      ],
      stop: {
        question:
          "A word has three numbered senses. Which one should you use in your sentence?",
        choices: [
          "The sense that fits the meaning needed in the sentence",
          "Always the first sense",
          "Always the last sense",
          "The sense with the longest example",
        ],
        answer: 0,
        because:
          "A word can carry several senses. The context of your sentence decides which one is right, whether it is first or last.",
      },
    },
    {
      id: "tips",
      title: "Reading an entry well",
      lines: [
        {
          say: "Guide words at the top of each page show the first and last entry on it, so they lead you quickly to the right page.",
          cue: "tips:1",
        },
        {
          say: "Read all the senses before you choose. A word such as bank can mean a river side or a place for money.",
          cue: "tips:3",
        },
        {
          say: "Note the register label: formal, informal, technical or old. Then check the stress mark before you say the word aloud.",
          cue: "tips:4",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "To answer how to look up a word, give the steps in order, from the first letter to the choice of sense.",
          cue: "write:1",
        },
        {
          say: "Name the parts of an entry: headword, pronunciation, part of speech, senses, examples and forms.",
          cue: "write:3",
        },
        {
          say: "If you must show an entry, draw a box for the headword and list each part below it neatly.",
          cue: "write:2",
        },
        {
          say: "Close with the guide words and the register label, the small points that make the answer complete.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => [
    choice(
      rand,
      "In a dictionary, how are the words arranged?",
      [
        "In alphabetical order",
        "From the shortest to the longest",
        "In order of difficulty",
        "In order of their pronunciation",
      ],
      "A dictionary lists words alphabetically, so the first letters lead you to the entry.",
    ),
    choice(
      rand,
      "In a dictionary entry, what do the symbols between slashes show?",
      [
        "How to pronounce the word",
        "The part of speech of the word",
        "The plural form of the word",
        "The origin of the word",
      ],
      "Phonemic symbols between slashes give the pronunciation, usually with a stress mark.",
    ),
    order(
      rand,
      "How do you look up a word in a dictionary? Put the steps in order.",
      [
        "Find the first letter and open that section",
        "Use the guide words to reach the exact page",
        "Read down to the exact spelling",
        "Read the pronunciation and the part of speech",
        "Choose the sense that fits the sentence",
      ],
      "The order follows the structure of the dictionary, from its alphabetical arrangement to the numbered senses.",
    ),
    sort(
      rand,
      "Which part of an entry gives you this information?",
      {
        Pronunciation: ["the stress mark", "the symbols between slashes"],
        Grammar: ["the label noun", "the past form"],
        Meaning: ["the first sense", "the numbered definitions"],
      },
      "Pronunciation comes first, then the part of speech and the forms, then the numbered senses.",
    ),
    choice(
      rand,
      "You look up a word and find that it has more than one sense. What should you do?",
      [
        "Choose the sense that matches the sentence you are reading",
        "Always copy the first sense",
        "Choose the longest sense",
        "Ignore the examples",
      ],
      "The context tells you which sense is meant, so read all the senses before choosing.",
    ),
  ],
  written: [
    () => ({
      ask: "How do you look up a word in a dictionary? Describe the steps and the parts of the entry you find.",
      guide: [
        [
          1,
          "Use alphabetical order: find the first letter, then use the guide words to reach the page",
        ],
        [1, "Read down to the exact spelling and check the headword"],
        [
          1,
          "The entry gives the pronunciation, the part of speech and the numbered senses",
        ],
        [
          1,
          "Examples show the word in use and the entry lists the forms of the word",
        ],
        [
          1,
          "Choose the sense that fits the context and note the register label",
        ],
      ],
    }),
    () => ({
      ask: "Draw a labelled sample dictionary entry for the word pump, showing its parts.",
      guide: [
        [1, "The headword pump followed by the pronunciation in slashes"],
        [1, "The part of speech, noun"],
        [1, "A short meaning of the word"],
        [1, "An example sentence and the plural form, pumps"],
        [1, "Labels for each part, clearly placed beside the entry"],
      ],
    }),
  ],
  past: {
    test: [],
    final: ["b6f17b39-21ee-4c31-8a52-779c28b34733"],
  },
};
export default lesson;
