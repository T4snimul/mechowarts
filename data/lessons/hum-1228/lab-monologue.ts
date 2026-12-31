import { circle, line, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { voice } from "./parts-hum1227-c";

/** One sentence with a large dot over each strong word. */
const beats = [
  ["the", 66, 0],
  ["pump", 168, 1],
  ["must", 278, 0],
  ["stop", 382, 1],
  ["at", 470, 0],
  ["noon", 574, 1],
] as const;

const signals = [
  {
    says: "However, there is one problem.",
    next: "Something against what was said before",
  },
  { says: "Take a rice mill, for instance.", next: "An example" },
  { says: "The point to remember is this.", next: "The main idea" },
  { says: "Moving on to the costs.", next: "A new part of the talk" },
  {
    says: "In other words, it wastes heat.",
    next: "The same idea, said again",
  },
];

const talks = [
  {
    says: "The library opens at 9:15 tomorrow. Sorry, I should say 9:50, because the staff meet first.",
    ask: "When does the library open tomorrow?",
    right: "9:50",
    wrong: ["9:15", "9:05", "9:00"],
    why: "Sorry, I should say announces a correction. What comes after it counts.",
  },
  {
    says: "Most of you expect forty places. Last year there were forty. This time we have only fourteen.",
    ask: "How many places are there this time?",
    right: "14",
    wrong: ["40", "54", "26"],
    why: "Forty belongs to last year. In forty the first part is strong and the end is short, in fourteen the end is long and strong.",
  },
  {
    says: "You can pay by card at the gate, but only until Friday. After that, only the office takes money.",
    ask: "Where can you pay on Saturday?",
    right: "At the office",
    wrong: ["At the gate", "At the gate and at the office", "Nowhere"],
    why: "Until Friday ends the first possibility. After that opens the second one.",
  },
];

const lesson: Lesson = {
  id: "lab-monologue",
  course: "Hum 1228",
  title: "Listening to one speaker",
  topics: ["Monologue"],
  asked:
    "The first topic in the syllabus of this sessional. We have no old papers of it, so this is the usual exercise: one person talks, and you answer questions.",
  recap: "keep",
  stages: {
    talk: {
      label:
        "The sound of a talk over time. Three stretches of speech with pauses between them. Signs over it: opening, first point, second point, end.",
      draw: [
        voice(20, 210, [110], { part: "open" }),
        voice(160, 210, [170], { part: "one" }),
        voice(360, 210, [160], { part: "two" }),
        voice(550, 210, [110], { part: "end" }),
        [
          [130, 160],
          [330, 360],
          [520, 550],
        ].map(([a, b]) =>
          line(a, 210, b, 210, { part: "pause", tone: "action" }),
        ),
        [
          [75, "topic", "open"],
          [245, "point 1", "one"],
          [440, "point 2", "two"],
          [605, "end", "end"],
        ].map(([x, name, part]) =>
          text(Number(x), 130, String(name), { part: String(part) }),
        ),
        [145, 345, 535].map((x, i) => [
          line(x, 250, x, 290, { part: "signs", tone: "action" }),
          text(x, 316, ["First,", "But", "So"][i], {
            part: "signs",
            tone: "action",
          }),
        ]),
      ],
    },
    beat: {
      label:
        "The sentence: the pump must stop at noon. Large dots stand over pump, stop and noon, small ones over the, must and at.",
      draw: beats.map(([word, x, strong]) => [
        circle(x, 150, strong ? 30 : 8, [], {
          part: strong ? "strong" : "weak",
          tone: strong ? "action" : "soft",
        }),
        text(x, 236, word, {
          part: strong ? "strong" : "weak",
          tone: strong ? "action" : undefined,
          small: !strong,
        }),
      ]),
    },
    signs: {
      head: ["You hear", "Now comes"],
      rows: [
        ["First of all", "the first point"],
        ["for instance", "an example"],
        ["however, but", "a turn"],
        ["in other words", "the same again"],
        ["the point is", "write this down"],
        ["to sum up", "the end"],
      ],
    },
    joined: {
      head: ["Written", "You hear"],
      rows: [
        ["an hour", "a nour"],
        ["next day", "nex day"],
        ["going to", "gonna"],
        ["not at all", "no ta tall"],
      ],
    },
    steps: {
      steps: [
        "Read the questions, underline key words",
        "Guess: is the answer a name, a number, a reason?",
        "First listening: what is it about?",
        "Second listening: the details",
        "Check spelling and number, leave nothing empty",
      ],
    },
    keep: {
      points: [
        "A monologue: one person speaks, nobody answers",
        "Strong words carry the news",
        "Signal words show where the talk goes",
        "A correction counts, not the first number",
        "Read the questions before the sound starts",
      ],
    },
  },
  scenes: [
    {
      id: "talk",
      title: "One voice, no second chance",
      lines: [
        {
          say: "In a monologue one person talks, and nobody answers. A lecture, the news, a notice at the station.",
          cue: "talk:open,one,two,end",
        },
        {
          say: "You can't ask: what did you say? So you need other help, and the speaker gives it.",
          cue: "talk:open,one,two,end",
        },
        {
          say: "First help: the pause. A longer pause often means that one part is over.",
          cue: "talk:pause",
        },
        {
          say: "Second help: small words at the start of a part. They tell you which way the talk now goes.",
          cue: "talk:pause,signs",
        },
      ],
    },
    {
      id: "beat",
      title: "Listen for the strong words",
      lines: [
        {
          say: "The pump must stop at noon. Say it aloud. Three words are longer and louder.",
          cue: "beat:strong",
        },
        {
          say: "They carry the news. The small words are short and soft, and you may miss them without losing the sense.",
          cue: "beat:weak",
        },
        {
          say: "English also joins words. An hour sounds like one word that begins with n. Next day loses its t.",
          cue: "joined:2",
        },
        {
          say: "So if you hear a word that doesn't exist, ask yourself whether it could be two.",
          cue: "joined",
        },
      ],
      stop: {
        question:
          "The bridge was closed in April because of the flood. Which words will the speaker say strongly?",
        choices: [
          "The, was, in",
          "Because, of, the",
          "Bridge, closed, April, flood",
          "All words, just as strongly",
        ],
        answer: 2,
        because:
          "Nouns, main verbs, numbers and names carry the news, so they are strong. Articles, prepositions and helping verbs are weak.",
      },
    },
    {
      id: "signs",
      title: "Signal words",
      lines: [
        {
          say: "When you hear for instance, an example comes. You can rest your pencil for a moment.",
          cue: "signs:2",
        },
        {
          say: "When you hear however or but, wake up. What follows turns against what was said, and questions love such places.",
          cue: "signs:3",
        },
        {
          say: "The point is, or remember, means: write this down.",
          cue: "signs:5",
        },
        {
          say: "Speakers also correct themselves. At five, sorry, at six. The second number is the right one.",
          cue: "talk:two,signs",
        },
      ],
    },
    {
      id: "steps",
      title: "Before, during, after",
      lines: [
        {
          say: "The work begins before the sound. Read the questions, and guess what kind of answer each one needs.",
          cue: "steps:2",
        },
        {
          say: "At the first listening, only find out who speaks, and about what.",
          cue: "steps:3",
        },
        {
          say: "At the second, catch the details. If you miss one, let it go. Whoever thinks back misses the next one too.",
          cue: "steps:4",
        },
        {
          say: "Then check your spelling, and give every question an answer.",
          cue: "steps:5",
        },
      ],
      stop: {
        question: "You missed the answer to question four. What do you do?",
        choices: [
          "Go on with question five, and guess four at the end",
          "Think hard about what the speaker said",
          "Ask your neighbour at once",
          "Stop writing until the second listening",
        ],
        answer: 0,
        because:
          "The speaker doesn't wait. While you think about four, the answer to five goes past.",
      },
    },
    {
      id: "keep",
      title: "What to remember",
      lines: [
        {
          say: "Read the questions first, and guess the kind of answer.",
          cue: "keep:1",
        },
        {
          say: "Then listen for strong words, for signal words, and for corrections.",
          cue: "keep:4",
        },
        {
          say: "To practise, take a short talk with a written text. Listen twice, note the main points, and compare with the text.",
          cue: "keep:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const signal = rand.of(signals);
    const talk = rand.of(talks);
    const speed = rand.of([110, 130, 140, 160]);
    const minutes = rand.of([2, 3, 4]);
    const [sentence, strong, weak] = rand.of([
      [
        "The engine of the bus was too hot",
        ["engine", "bus", "hot"],
        ["the", "of", "was"],
      ],
      [
        "A student from Khulna won the prize",
        ["student", "Khulna", "prize"],
        ["a", "from", "the"],
      ],
      [
        "We can finish the test at seven",
        ["finish", "test", "seven"],
        ["can", "the", "at"],
      ],
    ] as const);
    return [
      choice(
        rand,
        `A speaker says: "${signal.says}" What comes now, or what is it?`,
        [
          signal.next,
          ...rand
            .mix(signals.filter((one) => one !== signal))
            .slice(0, 3)
            .map((one) => one.next),
        ],
        "The first words of a part tell you where the talk goes. Learn them, and you are never lost.",
      ),
      choice(
        rand,
        `You hear: "${talk.says}" ${talk.ask}`,
        [talk.right, ...talk.wrong],
        talk.why,
      ),
      sort(
        rand,
        `Which words of this sentence are strong, and which are weak? "${sentence}."`,
        { Strong: [...strong], Weak: [...weak] },
        "Nouns, main verbs, adjectives and numbers carry the news. Articles, prepositions and helping verbs are said quickly and softly.",
      ),
      order(
        rand,
        "You have a listening test, and the talk is played twice. Put the work in order.",
        [
          "Read the questions",
          "Guess whether each answer is a name, a number or a reason",
          "First listening: who speaks, and about what",
          "Second listening: write down the details",
          "Check the spelling of your answers",
        ],
        "Before the sound you prepare your ears. The first listening gives the whole, the second the parts.",
      ),
      number(
        `A speaker says ${speed * minutes} words in ${minutes} minutes. How many words is that in one minute?`,
        speed,
        "words",
        `$${speed * minutes}/${minutes} = ${speed}$ words in a minute. Slow English has about 110, the usual about 150. You can write about 25 in that time, so you have to choose.`,
        1,
      ),
      choice(
        rand,
        "You hear what sounds like: I nee da nour. What did the speaker say?",
        [
          "I need an hour.",
          "I need a new hour.",
          "I need the flour.",
          "I need our nail.",
        ],
        "The d of need moves to the next word, and the n of an joins the hour. The h of hour is silent.",
      ),
    ];
  },
  viva: [
    {
      ask: "What is a monologue?",
      say: "A longer talk by one person, without answers from others. A lecture, a news report or a notice at a station, for example.",
    },
    {
      ask: "Why is a monologue harder to follow than a conversation?",
      say: "You can't ask back, there are fewer pauses, and nobody else repeats the ideas. So you depend on signal words and stress.",
    },
    {
      ask: "What do you do before the recording starts?",
      say: "I read the questions, underline the key words, and guess what kind of answer is needed, such as a name or a number.",
    },
    {
      ask: "What is the difference between listening for gist and for detail?",
      say: "For gist I want the main idea of the whole talk. For detail I want one exact fact, such as a time or a price.",
    },
    {
      ask: "Which words are stressed in an English sentence?",
      say: "Words that carry the meaning: nouns, main verbs, adjectives, adverbs, numbers and names. Small grammar words are weak.",
    },
    {
      ask: "Give three signal words and what they announce.",
      say: "However announces a contrast, for instance an example, and to sum up the end.",
    },
    {
      ask: "What is connected speech?",
      say: "In natural speech words are joined, and some sounds change or disappear. Next day sounds like nex day.",
    },
    {
      ask: "How can you improve your listening by yourself?",
      say: "I listen to a short talk every day, write down the main points, listen again, and then compare with the written text.",
    },
  ],
};
export default lesson;
