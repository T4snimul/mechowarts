import { line, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";

const word = (x: number, y: number, w: number, name: string, part: string) =>
  [
    path(`M${x} ${y}h${w}v72h-${w}z`, {
      part,
      tone: part === "verb" ? "action" : undefined,
    }),
    text(x + w / 2, y + 36, name, {
      part,
      tone: part === "verb" ? "action" : undefined,
    }),
  ] as Draw;

const sentences = [
  {
    from: "আমার দুটো কলম আছে।",
    right: "I have two pens.",
    wrong: ["My two pens is.", "I am two pens.", "There are my two pen."],
    why: "Bangla says that the pens are there for me. English says it with have, and two needs a plural.",
  },
  {
    from: "গতকাল মেশিনটা নষ্ট হয়েছে।",
    right: "The machine broke down yesterday.",
    wrong: [
      "The machine has broken down yesterday.",
      "Yesterday the machine is broken.",
      "Machine broke down yesterday.",
    ],
    why: "Yesterday is a finished time, so English needs the simple past. The ending টা points to one known machine, so it is the machine.",
  },
  {
    from: "বাতিটা টেবিলের উপরে আছে।",
    right: "The lamp is on the table.",
    wrong: [
      "The lamp the table on is.",
      "The lamp has on the table.",
      "Lamp is on table.",
    ],
    why: "উপরে stands after its noun, but on stands before it. The verb moves from the end to the middle, and both nouns need an article.",
  },
  {
    from: "সে তিন বছর ধরে এখানে কাজ করছে।",
    right: "She has been working here for three years.",
    wrong: [
      "She is working here for three years.",
      "She works here since three years.",
      "She has been working here since three years.",
    ],
    why: "The work began in the past and still goes on, so it is has been working. A length of time takes for, and since needs a starting point.",
  },
];

const sayings = [
  {
    from: "নাচতে না জানলে উঠান বাঁকা",
    right: "A bad workman blames his tools",
    wrong: [
      "The yard is bent when you can't dance",
      "Dancing needs a straight yard",
      "Practice makes perfect",
    ],
  },
  {
    from: "অতি লোভে তাঁতি নষ্ট",
    right: "Grasp all, lose all",
    wrong: [
      "Too much greed spoils the weaver",
      "The weaver is always greedy",
      "All that glitters is not gold",
    ],
  },
  {
    from: "যেমন কর্ম তেমন ফল",
    right: "As you sow, so shall you reap",
    wrong: [
      "Such work, such fruit",
      "Work gives you fruit to eat",
      "Many hands make light work",
    ],
  },
];

const lesson: Lesson = {
  id: "translation",
  course: "Hum 1227",
  title: "Translating between Bangla and English",
  topics: ["Translation"],
  asked:
    "The syllabus names it, but no paper that we have asks for it. So this lesson is short: a method and the usual traps, enough for a part of 3 to 5 marks.",
  recap: "write",
  stages: {
    order: {
      label:
        "Two rows of boxes. English: Rina, repairs, pumps. Bangla below: Rina, pumps, repairs. Lines join the same words, and the lines of verb and object cross.",
      draw: [
        text(20, 30, "English", { tone: "soft", at: "start", small: true }),
        word(20, 60, 190, "Rina", "who"),
        word(245, 60, 190, "repairs", "verb"),
        word(470, 60, 190, "pumps", "what"),
        line(115, 140, 115, 252, { part: "who" }),
        line(340, 140, 565, 252, { part: "verb", tone: "action" }),
        line(565, 140, 340, 252, { part: "what" }),
        word(20, 260, 190, "রিনা", "who"),
        word(245, 260, 190, "পাম্প", "what"),
        word(470, 260, 190, "সারায়", "verb"),
        text(20, 366, "Bangla: the verb comes last", {
          tone: "soft",
          at: "start",
          small: true,
        }),
      ],
    },
    traps: {
      head: ["Bangla", "English"],
      rows: [
        ["আমার বই আছে", "I **have** a book"],
        ["টেবিলের **উপরে**", "**on** the table"],
        ["সে", "he **or** she"],
        ["বইটা", "**the** book"],
        ["দুটো বই", "two book**s**"],
      ],
    },
    sense: {
      head: ["Saying", "Word for word", "By meaning"],
      rows: [
        [
          "যেমন কর্ম তেমন ফল",
          "such work, such fruit",
          "As you sow, so shall you reap",
        ],
        ["ভাত খেয়েছ?", "Have you eaten rice?", "Have you eaten?"],
      ],
    },
    terms: {
      head: ["Term", "Bangla"],
      rows: [
        ["voltage", "ভোল্টেজ (keep it)"],
        ["force", "বল (known word)"],
        ["power", "ক্ষমতা in physics, শক্তি is energy"],
      ],
    },
    write: {
      steps: [
        "Read it all: what is it about, who speaks?",
        "Find subject, verb and object of each sentence",
        "Choose the tense from the time words",
        "Build a new sentence in the order of English",
        "Read it alone, then compare with the original",
      ],
    },
  },
  scenes: [
    {
      id: "order",
      title: "The verb changes its place",
      lines: [
        {
          say: "Take one short sentence: Rina repairs pumps. English puts the verb in the middle.",
          cue: "order:who,verb,what",
        },
        {
          say: "Bangla keeps it for the end. Rina, pumps, repairs.",
          cue: "order:verb",
        },
        {
          say: "So never translate word after word. Find the subject, then the verb, then the object, and build a new sentence.",
          cue: "order:who,verb,what",
        },
        {
          say: "Translation carries the meaning into the other language. The words are only what it travels in.",
          cue: "sense:1",
        },
      ],
      stop: {
        question:
          "You turn a Bangla sentence into English. Which word do you look for right after the subject?",
        choices: ["The object", "The place", "The time", "The verb"],
        answer: 3,
        because:
          "In English the verb follows the subject. In the Bangla sentence it stands at the end, so you have to fetch it from there.",
      },
    },
    {
      id: "traps",
      title: "Five usual traps",
      lines: [
        {
          say: "Bangla says that something is there for me. English says: I have it.",
          cue: "traps:1",
        },
        {
          say: "Words of place stand after the noun in Bangla, and before it in English.",
          cue: "traps:2",
        },
        {
          say: "One Bangla pronoun can mean he or she. Look in the rest of the text to find out who it is.",
          cue: "traps:3",
        },
        {
          say: "Bangla shows a known thing with a small ending. English needs an article, and an s after two.",
          cue: "traps:5",
        },
        {
          say: "The tense comes from the time words. Yesterday takes the simple past, even where the Bangla verb looks like a perfect.",
          cue: "write:3",
        },
      ],
      stop: {
        question: "“গতকাল আমি একটা চিঠি লিখেছি।” Which translation is right?",
        say: "Look at this Bangla sentence. Which translation is right?",
        choices: [
          "I wrote a letter yesterday.",
          "I have written a letter yesterday.",
          "Yesterday I a letter wrote.",
          "I write letter yesterday.",
        ],
        answer: 0,
        because:
          "গতকাল is a finished time, so English takes the simple past. The present perfect never stands with yesterday.",
      },
    },
    {
      id: "sense",
      title: "Sayings and technical words",
      lines: [
        {
          say: "A saying makes no sense word by word. Ask what it means, and look for a saying in the other language that means the same.",
          cue: "sense:1",
        },
        {
          say: "If you don't know one, give the meaning in plain words.",
          cue: "sense",
        },
        {
          say: "Technical words need care. Many stay as they are, such as voltage. Others have a fixed Bangla name.",
          cue: "terms:2",
        },
        {
          say: "Power and energy are two different things, so don't mix their names. And use the same word for the same thing all the way.",
          cue: "terms:3",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Read the whole passage first. Then take it sentence by sentence, and mark subject, verb and object.",
          cue: "write:2",
        },
        {
          say: "Choose the tense, and write a sentence that sounds natural. A long one may become two.",
          cue: "write:4",
        },
        {
          say: "Leave nothing out, and add nothing.",
          cue: "write:4",
        },
        {
          say: "At the end, cover the original and read your text alone. If it sounds strange, the meaning is not across yet.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [one, two] = rand.mix(sentences);
    const saying = rand.of(sayings);
    return [
      choice(
        rand,
        `Which translation is right? “${one.from}”`,
        [one.right, ...one.wrong],
        one.why,
      ),
      choice(
        rand,
        `Choose the right translation: “${two.from}”`,
        [two.right, ...two.wrong],
        two.why,
      ),
      choice(
        rand,
        `Which English saying carries the meaning of “${saying.from}”?`,
        [saying.right, ...saying.wrong],
        "A saying is translated by its meaning. Word for word, an English reader would not know what you want to say.",
      ),
      order(
        rand,
        "Put the steps of a translation in order.",
        [
          "Read the whole passage",
          "Mark subject, verb and object of a sentence",
          "Choose the tense",
          "Write the sentence in the order of the new language",
          "Read your text without the original",
        ],
        "You can choose a tense only when you know what the text is about. The last look has to be on your text alone, because the original hides its mistakes.",
      ),
      sort(
        rand,
        "How do you treat these when you translate?",
        {
          "By meaning": ["A saying about a weaver", "A joke with double sense"],
          "Leave as it is": ["The name of a person", "The unit newton metre"],
          "Fixed term": [
            "Force, in a physics text",
            "Photosynthesis, in biology",
          ],
        },
        "Names and units don't change. A science has fixed words that you look up. Everything that is a picture goes by its meaning.",
      ),
      order(
        rand,
        "Build the English sentence for “ছাত্ররা প্রতিদিন ল্যাবে রোবট বানায়।”",
        ["The students", "build", "robots", "in the lab", "every day."],
        "Subject, verb, object, place, time. In the Bangla sentence, time comes second and the verb last.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [bangla, english, hint] = rand.of([
        [
          "নদীর ধারে একটা ছোট কারখানা আছে। সেখানে বিশজন মানুষ কাজ করে। গত বছর তারা একটা নতুন মেশিন কিনেছে। এখন কাজ অনেক সহজ হয়েছে।",
          "There is a small factory by the river. Twenty people work there. Last year they bought a new machine. Now the work has become much easier.",
          "Last year takes the simple past: bought",
        ],
        [
          "আমার ভাই একজন প্রকৌশলী। সে পাঁচ বছর ধরে একটা সেতুতে কাজ করছে। গত মাসে বন্যায় কাজ বন্ধ ছিল। সেতুটা আগামী বছর খুলবে।",
          "My brother is an engineer. He has been working on a bridge for five years. Last month the work was stopped by the flood. The bridge will open next year.",
          "Five years up to now takes has been working ... for",
        ],
      ]);
      return {
        ask: `Translate into English: “${bangla}”`,
        guide: [
          [2, `The whole meaning is there, sentence by sentence: ${english}`],
          [1, `The tenses are right. ${hint}`],
          [
            1,
            "Articles, plurals and prepositions are right, and the verb follows the subject",
          ],
          [
            1,
            "It reads like natural English. Another choice of words is fine when the meaning stays",
          ],
        ],
      };
    },
  ],
  past: { test: [], final: [] },
};
export default lesson;
