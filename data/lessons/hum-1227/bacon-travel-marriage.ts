import { arrow, box, dot, line, path, text } from "@/lib/lessons/draw";
import { choice, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { person } from "./parts-hum1227-b";

const couple = (x: number, part: string, age: string, role: string) => [
  person(x - 38, 270, 150, { part }),
  person(x + 38, 270, 138, { part, tone: "action" }),
  text(x, 70, age, { part }),
  text(x, 322, role, { part, tone: "action" }),
];

const lesson: Lesson = {
  id: "bacon-travel-marriage",
  course: "Hum 1227",
  title: "Bacon: Of Travel and Of Marriage and Single Life",
  topics: ["Of Travel", "Of Marriage and Single Life"],
  asked:
    "The final of 2016 asked two questions on Of Marriage and Single Life: explain a famous sentence, for 6 marks each. No paper that we have asked about Of Travel.",
  recap: "write",
  stages: {
    map: {
      label:
        "A map. On the left the coast of home, on the right a foreign land with three towns joined by a road. A dashed way leads over the sea, and an arrow leads back home.",
      draw: [
        path("M20 60Q110 70 120 140Q190 180 140 250Q160 330 20 370", {
          part: "home",
        }),
        text(70, 210, "home", { part: "home" }),
        path(
          "M660 20Q470 30 450 110Q380 150 410 220Q370 300 450 330Q490 400 660 400",
          { part: "abroad" },
        ),
        path("M170 160Q290 90 420 150", {
          part: "go",
          tone: "action",
          dashed: true,
        }),
        path("M408 136L422 151L401 154", { part: "go", tone: "action" }),
        text(285, 80, "learn first", { part: "go", tone: "action" }),
        path("M400 280Q290 330 172 270", { part: "back", dashed: true }),
        path("M186 285L171 269L192 268", { part: "back" }),
        text(285, 345, "write letters", { part: "back" }),
        path("M480 130L590 210L510 320", { part: "towns", tone: "action" }),
        dot(480, 130, { part: "towns", tone: "action" }),
        dot(590, 210, { part: "towns", tone: "action" }),
        dot(510, 320, { part: "towns", tone: "action" }),
        text(580, 96, "diary", { part: "towns" }),
        text(592, 352, "not long", { part: "towns" }),
      ],
    },
    there: {
      points: [
        "Keep a diary, on land and not only at sea",
        "Never stay long in one town, and change your lodging",
        "Keep away from your own countrymen, and from quarrels",
        "Know the secretaries of ambassadors",
        "See courts, churches, harbours, libraries, gardens",
      ],
    },
    after: {
      points: [
        "Write letters to the best people you met",
        "Show your travel in your talk, not in your clothes",
        "Keep your own manners, with a few flowers from abroad",
      ],
    },
    hostages: {
      label:
        "A man in the middle. Ropes tie him to his wife and child on the left. On the right, an arrow points to a box with great enterprises, which he can hardly reach.",
      draw: [
        person(80, 280, 160, { part: "family", tone: "action" }),
        person(165, 280, 95, { part: "family", tone: "action" }),
        text(120, 328, "hostages", { part: "family", tone: "action" }),
        person(320, 280, 170, { part: "man" }),
        path("M96 190Q190 250 306 200M182 222Q240 250 306 206", {
          part: "rope",
        }),
        arrow(356, 190, 434, 190, { part: "great", dashed: true }),
        box(440, 135, 220, 110, ["great", "enterprises"], { part: "great" }),
        line(20, 282, 660, 282, { tone: "soft" }),
      ],
    },
    single: {
      label:
        "A single man walks to the right, over a dashed border. No rope holds him.",
      draw: [
        person(180, 290, 180, { part: "man" }),
        text(180, 78, "no rope", { part: "man" }),
        arrow(230, 200, 560, 200, { part: "run", tone: "action" }),
        path("M420 60V330", { part: "border", dashed: true }),
        text(420, 366, "border", { part: "border" }),
        text(590, 160, "away", { part: "run", tone: "action" }),
        line(20, 292, 660, 292, { tone: "soft" }),
      ],
    },
    who: {
      head: ["Who", "A single life is"],
      rows: [
        ["Friend, master, servant", "best"],
        ["Subject of a king", "not always best"],
        ["Churchman", "good: his charity is free for others"],
        ["Judge", "neither good nor bad"],
        ["Soldier", "worse: a family gives courage"],
      ],
    },
    heart: {
      head: ["", "Single", "Married"],
      rows: [
        ["Money", "more to give", "used at home"],
        ["Heart", "harder, more cruel", "trained in kindness"],
        ["Future", "cares less", "cares for his children's time"],
      ],
    },
    ages: {
      label:
        "Three couples side by side. For the young man the wife is a mistress, in middle age a companion, and for the old man a nurse.",
      draw: [
        couple(115, "young", "young", "mistress"),
        couple(340, "middle", "middle age", "companion"),
        couple(565, "old", "old", "nurse"),
        path("M494 208V268", { part: "old" }),
        arrow(30, 366, 650, 366, { tone: "soft" }),
        text(610, 398, "life", { small: true }),
      ],
    },
    write: {
      steps: [
        "Name the essay and Bacon, and say what comes around the sentence",
        "Take the sentence apart, and explain each part",
        "Explain old words: subject, mistress, hostage",
        "Give his reason for each part",
        "Close: he weighs both sides. Add if it is still true today",
      ],
    },
  },
  scenes: [
    {
      id: "travel",
      title: "Of Travel",
      lines: [
        {
          say: "For the young, travel is a part of education. For older people, it is a part of experience.",
          cue: "map:home,abroad",
        },
        {
          say: "Prepare first. Whoever goes without the language, says Bacon, goes to school and not to travel. Take a tutor and a book.",
          cue: "map:go",
        },
        {
          say: "Once there, keep a diary. He finds it strange that people write at sea, where there is only sky and water, and not on land.",
          cue: "there:1",
        },
        {
          say: "Never stay long in one town. Eat with the people of the country, and not with your own. And keep out of quarrels.",
          cue: "there:3",
        },
        {
          say: "Back at home, stay in touch by letters. Show your travel in your talk, and not in foreign clothes.",
          cue: "after:2",
        },
        {
          say: "Keep your own customs, and only prick in some flowers of what you learned abroad.",
          text: "Keep your own customs, and only “prick in some flowers” of what you learned abroad.",
          cue: "after:3",
        },
      ],
      stop: {
        question:
          "Sabbir studies in Germany for a year. He lives, cooks and talks only with friends from home. Which advice of Bacon does he break?",
        choices: [
          "Keep a diary of what you see",
          "Never stay long in one town",
          "Keep away from the company of your countrymen",
          "Show your travel in your talk",
        ],
        answer: 2,
        because:
          "Bacon wants the traveller to eat and talk with the people of the country. Otherwise he learns no more than at home.",
      },
    },
    {
      id: "hostages",
      title: "Hostages to fortune",
      lines: [
        {
          say: "Now marriage. The essay begins: he that hath wife and children hath given hostages to fortune.",
          text: "Now marriage. The essay begins: “He that hath wife and children hath given hostages to fortune.”",
          cue: "hostages:man,family,rope",
        },
        {
          say: "A hostage is held so that you don't dare to act. A father has too much to lose, so he avoids great risks, good or bad.",
          cue: "hostages:man,rope,great",
        },
        {
          say: "So the best works for the public, says Bacon, came from men without children.",
          cue: "hostages:great",
        },
        {
          say: "Why do men stay single? Mostly for liberty. To some, even a belt feels like a chain.",
          cue: "single:man",
        },
      ],
    },
    {
      id: "single",
      title: "Good friends, but good subjects?",
      lines: [
        {
          say: "Then comes a famous sentence. Unmarried men are best friends, best masters, best servants, but not always best subjects.",
          text: "“Unmarried men are best friends, best masters, best servants; but not always best subjects.”",
          cue: "who:2",
        },
        {
          say: "They have time and care for others, because no family needs it first.",
          cue: "who:1",
        },
        {
          say: "But a subject is a person under a king. Nothing holds a single man, so he can easily run away. Most fugitives, says Bacon, are single.",
          cue: "single:man,run,border",
        },
        {
          say: "Single men can give more money away. But their hearts are harder, because their tenderness is not called upon so often.",
          cue: "heart:2",
        },
        {
          say: "Wife and children are a kind of discipline of humanity. They teach a man to be kind.",
          text: "Wife and children are “a kind of discipline of humanity”. They teach a man to be kind.",
          cue: "heart:2",
        },
      ],
      stop: {
        question:
          "Why are unmarried men, for Bacon, not always the best subjects?",
        choices: [
          "They have too little money for taxes",
          "They are worse servants than married men",
          "They are too proud to serve a king",
          "Nothing ties them, so they can easily run away",
        ],
        answer: 3,
        because:
          "The word subject means a citizen under a ruler. As servants he even calls them the best, but in danger or trouble a single man can simply leave.",
      },
    },
    {
      id: "ages",
      title: "A wife at every age",
      lines: [
        {
          say: "The second famous sentence. Wives are young men's mistresses, companions for middle age, and old men's nurses.",
          text: "The second famous sentence: “Wives are young men's mistresses, companions for middle age, and old men's nurses.”",
          cue: "ages:young,middle,old",
        },
        {
          say: "Mistress here means the woman a man loves. When he is young, he loves her with passion.",
          cue: "ages:young",
        },
        {
          say: "In middle age she shares his work, his worries and his children. When he is old, she takes care of him.",
          cue: "ages:middle,old",
        },
        {
          say: "So there is a reason to marry at any age. Yet a wise man, asked when to marry, said: a young man not yet, an elder man not at all.",
          text: "So there is a reason to marry at any age. Yet a wise man, asked when to marry, said: “A young man not yet, an elder man not at all.”",
          cue: "ages:young,middle,old",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Name the essay and the writer. Then take the sentence apart, and explain each part by itself.",
          cue: "write:2",
        },
        {
          say: "Explain the old words. A subject lives under a king. A mistress is a beloved woman.",
          cue: "write:3",
        },
        {
          say: "Give Bacon's own reason for each part. That is where the marks are.",
          cue: "write:4",
        },
        {
          say: "Close with his balance: he shows the good and the bad of both lives. Then add your own view in one line.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [word, right, wrong, why] = rand.of([
      [
        "hostages to fortune",
        "The family is something precious that fate could harm, so he takes fewer risks",
        [
          "His family has been taken away by enemies",
          "He married only to get a fortune",
          "His children will bring him good luck",
        ],
        "Fortune here means fate, and not money. Whoever has loved ones has given fate something to hurt him with.",
      ],
      [
        "a discipline of humanity",
        "A family teaches a man to be tender and kind",
        [
          "A father should punish his children",
          "Every human being has to marry",
          "A family makes a man obey the law",
        ],
        "Humanity here means kindness. A father has to use his tenderness every day, and so he learns it.",
      ],
      [
        "to prick in some flowers",
        "To add a few good foreign customs to one's own",
        [
          "To bring home plants from abroad",
          "To dress in the bright clothes of other lands",
          "To tell stories that are nicer than the truth",
        ],
        "In Of Travel, the garden is one's own culture. It stays, and gets only a few new flowers.",
      ],
    ] as [string, string, string[], string][]);
    return [
      choice(
        rand,
        `What does Bacon mean by **${word}**?`,
        [right, ...wrong],
        why,
      ),
      sort(
        rand,
        "When does Bacon want the traveller to do it?",
        {
          "Before he goes": [
            "Learn something of the language",
            "Find a tutor who knows the country",
          ],
          "In the country": [
            "Move from one end of the town to the other",
            "Meet the secretaries of ambassadors",
          ],
          "Back at home": [
            "Write letters to people he met",
            "Keep the manners of his own country",
          ],
        },
        "Prepare, look, and then use it. The essay follows the same order.",
      ),
      sort(
        rand,
        "Single or married: of whom does Bacon say it?",
        {
          "Single men": [
            "They are the best servants",
            "They can easily run away",
            "They have more to give to charity",
          ],
          "Married men": [
            "They have given hostages to fortune",
            "Their hearts are trained in tenderness",
            "They care more about future times",
          ],
        },
        "He weighs both sides. Freedom helps friends and charity, and family ties make a man careful and kind.",
      ),
      order(
        rand,
        "What is a wife to her husband, according to Bacon? Order from his youth to his old age.",
        ["Mistress", "Companion", "Nurse"],
        "First passion, then a shared life, and at the end care.",
      ),
      choice(
        rand,
        "In **not always best subjects**, what is a subject?",
        [
          "A citizen under a king",
          "A thing that one studies",
          "A topic of a talk",
          "The doer in a sentence",
        ],
        "Bacon wrote in a kingdom. The subjects of a king owe him loyalty, and single men can leave more easily.",
      ),
      choice(
        rand,
        "Why does Bacon find the diaries of travellers strange?",
        [
          "They write at sea, where there is little to see, and stop on land",
          "They write only about food and clothes",
          "They write in a foreign language that they hardly know",
          "They write everything down weeks later, from memory",
        ],
        "At sea there is only sky and water. On land there is so much to observe, and there most people leave the diary out.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "“He that hath wife and children hath given hostages to fortune.” Explain this sentence from Bacon's Of Marriage and Single Life. What does he say in favour of marriage?",
      guide: [
        [1, "The first sentence of the essay, by Francis Bacon"],
        [
          1,
          "A hostage is a person held to control somebody. Fortune means fate here",
        ],
        [
          1,
          "A man with a family has much to lose. So he avoids great enterprises, good and bad ones",
        ],
        [
          1,
          "His proof: the best works for the public came from unmarried or childless men",
        ],
        [
          1,
          "In favour of marriage: it teaches kindness, and those with children care more for future times",
        ],
        [
          1,
          "A wife is a beloved, a companion and a nurse, from youth to old age. So Bacon weighs both sides",
        ],
      ],
    }),
    () => ({
      ask: "What advice does Bacon give to a young traveller? Write what to do before, during and after the journey.",
      guide: [
        [1, "Travel is a part of education for the young"],
        [
          1,
          "Before: some knowledge of the language, a tutor who knows the country, a map or a book about it",
        ],
        [
          2,
          "During: keep a diary, see important places, move often, eat with the people of the country and not with one's own, meet the secretaries of ambassadors, avoid quarrels",
        ],
        [
          1,
          "After: letters to the best acquaintances. Travel shows in talk, not in clothes, with only a few foreign customs added to one's own",
        ],
      ],
    }),
  ],
  past: {
    test: [],
    final: [
      "1a07c25a-0144-4343-a688-ee053cbae86c",
      "5dfb9661-806f-4292-89a3-145c89f5f7b6",
    ],
  },
};
export default lesson;
