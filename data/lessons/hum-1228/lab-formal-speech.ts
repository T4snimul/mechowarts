import { arrow, line, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { voice } from "./parts-hum1227-c";

/** Where the three points stand on the path of a speech. */
const HILLS = [220, 340, 460];
/** High at the opening, three small hills, and the highest place at the end. */
const arcOf = () => {
  const bump = (x: number, middle: number, wide: number) =>
    Math.exp(-(((x - middle) / wide) ** 2));
  let d = "";
  for (let x = 30; x <= 640; x += 5) {
    const y =
      280 -
      150 * bump(x, 86, 34) -
      HILLS.reduce((sum, hill) => sum + 74 * bump(x, hill, 30), 0) -
      210 * bump(x, 640, 60);
    d += `${d ? "L" : "M"}${x} ${y.toFixed(1)}`;
  }
  return d;
};

const events = [
  {
    is: "the opening of a robot contest, where you welcome the guests",
    first:
      "Good morning, honoured guests, teachers and friends. Forty machines are waiting behind this door, and none of them slept last night.",
    wrong: [
      "Hi guys, so, um, let's start or something.",
      "I am not a good speaker, and I had no time to prepare anything.",
      "According to the dictionary, a contest is a competition between persons.",
    ],
  },
  {
    is: "the farewell for a laboratory assistant who retires",
    first:
      "Dear Mr Halim, dear colleagues. For thirty years, the first light in this building was yours.",
    wrong: [
      "Well, everybody has to go some day.",
      "I was asked to say something, so I will say something.",
      "The history of our laboratory began with two rooms and a table.",
    ],
  },
  {
    is: "a prize for the best project, where you say thanks",
    first:
      "Madam Chair, dear teachers and friends. This prize has one name on it, but five people built the machine.",
    wrong: [
      "I knew that we would win.",
      "I would like to thank, in the order of the alphabet, sixty two persons.",
      "Sorry, I don't really know what to say now.",
    ],
  },
];

const lesson: Lesson = {
  id: "lab-formal-speech",
  course: "Hum 1228",
  title: "Giving a formal speech",
  topics: ["Formal Speech"],
  asked:
    "A speaking topic in the syllabus of this sessional. We have no old papers of it. The usual exercise: a short speech of three to five minutes for an occasion, such as a welcome or a farewell.",
  recap: "keep",
  stages: {
    arc: {
      label:
        "The path of a speech. It begins high with the opening, runs through three points as three small hills, and ends at the highest place, the close.",
      draw: [
        path(arcOf(), { tone: "action" }),
        text(86, 100, "opening", { part: "open" }),
        HILLS.map((x, i) => text(x, 172, String(i + 1), { part: "body" })),
        text(340, 128, "three points", { part: "body" }),
        text(600, 40, "close", { part: "close" }),
        arrow(30, 350, 660, 350, { tone: "soft" }),
        text(345, 384, "time", { tone: "soft", small: true }),
      ],
    },
    address: {
      steps: [
        "The person who leads the event",
        "The chief guest",
        "Other guests of honour",
        "Teachers and colleagues",
        "Ladies and gentlemen, dear friends",
      ],
    },
    pause: {
      label:
        "One sentence over its sound. We measured, pause, we failed, pause, we measured again. The pauses are flat pieces between the waves.",
      draw: [
        text(100, 90, "We measured,", { part: "words" }),
        text(320, 90, "we failed,", { part: "words" }),
        text(554, 90, "we tried again.", { part: "words" }),
        voice(20, 200, [180], { part: "words" }),
        voice(250, 200, [150], { part: "words" }),
        voice(450, 200, [210], { part: "words" }),
        line(200, 200, 250, 200, { part: "pause", tone: "action" }),
        line(400, 200, 450, 200, { part: "pause", tone: "action" }),
        text(225, 270, "pause", { part: "pause", tone: "action" }),
        text(425, 270, "pause", { part: "pause", tone: "action" }),
      ],
    },
    kinds: {
      head: ["Occasion", "Its heart"],
      rows: [
        ["Welcome", "why this day matters"],
        ["Introducing a guest", "what he did, and his name last"],
        ["Farewell", "one story about the person"],
        ["Thanks", "who helped, and with what"],
        ["Inauguration", "what begins today"],
      ],
    },
    figures: {
      head: ["Means", "Example"],
      rows: [
        ["Three in a row", "we plan, we build, we test"],
        ["Contrast", "small in size, large in use"],
        ["A question", "Who of you has never failed?"],
        ["Repeating", "We need time. We need tools. We need you."],
      ],
    },
    keep: {
      points: [
        "Greet by rank, and briefly",
        "Opening, three points, close",
        "Short sentences, one picture, one story",
        "About 130 words a minute, with pauses",
        "Know the first and the last sentence by heart",
      ],
    },
  },
  scenes: [
    {
      id: "arc",
      title: "The shape of a speech",
      lines: [
        {
          say: "Think of the last speech that you heard. What do you still know? Mostly the first sentence, and the last.",
          cue: "arc",
        },
        {
          say: "So these two get most of your care. Between them stand two or three points, and no more.",
          cue: "arc:open,close",
        },
        {
          say: "People can't turn back a page while they listen. So say what you will say, say it, and say what you said.",
          cue: "arc:open,body,close",
        },
        {
          say: "Every occasion has its heart. A farewell lives from one story about the person, and a welcome from why this day matters.",
          cue: "kinds:3",
        },
      ],
    },
    {
      id: "address",
      title: "Whom you greet first",
      lines: [
        {
          say: "A formal speech begins with the address. First comes the one who leads the event, then the chief guest.",
          cue: "address:2",
        },
        {
          say: "Then other guests of honour, teachers, and at the end everybody: ladies and gentlemen, dear friends.",
          cue: "address:5",
        },
        {
          say: "Names and titles have to be right. Ask before, and write them down.",
          cue: "address",
        },
        {
          say: "Then begin at once, with a picture, a question or a number. No excuse for a bad voice or too little time.",
          cue: "arc:open",
        },
      ],
      stop: {
        question: "Which first sentence is the best?",
        choices: [
          "In 2019, this hall was a rice field.",
          "Sorry, I have a cold and no time to prepare.",
          "I was told to speak for five minutes.",
          "Hello, hello, can everybody hear me?",
        ],
        answer: 0,
        because:
          "It makes a picture, and everybody wants to know what comes next. An excuse makes the listeners doubt before you have begun.",
      },
    },
    {
      id: "words",
      title: "Words for the ear",
      lines: [
        {
          say: "Write short sentences. What reads well is often too long to be heard.",
          cue: "figures:1",
        },
        {
          say: "Three things in a row stay in the mind: we plan, we build, we test.",
          cue: "figures:1",
        },
        {
          say: "A contrast and a question wake people up. But one or two of such means are enough.",
          cue: "figures:3",
        },
        {
          say: "Formal means polite and careful. It doesn't mean stiff, and it needs no difficult words.",
          cue: "kinds",
        },
      ],
    },
    {
      id: "voice",
      title: "Voice, pause and body",
      lines: [
        {
          say: "Speak more slowly than with a friend, about a hundred and thirty words in a minute.",
          text: "Speak more slowly than with a friend, about 130 words in a minute.",
          cue: "pause:words",
        },
        {
          say: "Stop before and after an important sentence. To you a pause seems endless. To the listeners it seems sure.",
          cue: "pause:pause",
        },
        {
          say: "Stand on both feet, keep your hands free, and look at people in every part of the hall.",
          cue: "arc:body",
        },
        {
          say: "Don't read from the paper. Use cards with key words, and know the first and last sentence by heart.",
          cue: "keep:5",
        },
      ],
      stop: {
        question:
          "You speak 130 words in a minute. How long should the text for four minutes be?",
        say: "You speak a hundred and thirty words in a minute. How long should the text for four minutes be?",
        choices: [
          "About 1000 words",
          "About 130 words",
          "About 500 words",
          "About 800 words",
        ],
        answer: 2,
        because:
          "$4 \\times 130 = 520$. The pauses take some of the time, so 500 is a good length.",
      },
    },
    {
      id: "keep",
      title: "What to remember",
      lines: [
        {
          say: "Greet by rank, and begin with something that people can see.",
          cue: "keep:1",
        },
        {
          say: "Three points, short sentences, and one story.",
          cue: "keep:3",
        },
        {
          say: "Then a close that people take home. Practise it aloud, with a clock.",
          cue: "keep:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const event = rand.of(events);
    const speed = rand.of([120, 125, 130, 140]);
    const minutes = rand.of([3, 4, 5]);
    const [who, first] = rand.of([
      [
        "the Vice Chancellor as president of the event, the Minister as chief guest, and 200 students",
        ["The Vice Chancellor", "The Minister", "The students"],
      ],
      [
        "the head of department, who leads the event, a scientist as chief guest, and your classmates",
        ["The head of department", "The scientist", "Your classmates"],
      ],
    ] as const);
    return [
      order(
        rand,
        `In the hall sit ${who}. In which order do you greet them?`,
        [...first],
        "The one who leads the event comes first, then the chief guest, then everybody else.",
      ),
      choice(
        rand,
        `Your speech is for ${event.is}. Which beginning is best?`,
        [event.first, ...event.wrong],
        "It greets, fits the occasion, and gives a picture at once. Excuses, empty phrases and dictionaries send people to sleep.",
      ),
      number(
        `You speak ${speed} words in a minute. How many words do you need for ${minutes} minutes, if you don't count the pauses?`,
        speed * minutes,
        "words",
        `$${speed} \\times ${minutes} = ${speed * minutes}$ words. Write a little less, because pauses and applause take time too.`,
        2,
      ),
      sort(
        rand,
        "Which sentence belongs to which speech?",
        {
          Welcome: ["We are glad that so many of you came through the rain."],
          Farewell: ["We shall miss your jokes at the coffee machine."],
          Thanks: [
            "Without your generator, this evening would have been dark.",
          ],
          "Introducing a guest": [
            "She has built bridges in nine countries, and today she is here.",
          ],
        },
        "A welcome looks at the guests, a farewell at the person who leaves, thanks at the help, and an introduction at the work of the speaker who follows.",
      ),
      order(
        rand,
        "Put a short welcome speech in order.",
        [
          "Mr President, honoured guests, dear friends,",
          "ten years ago, this club had one drill and three members.",
          "Today it has a workshop, sixty members, and two prizes.",
          "So let us use this day to learn from each other.",
          "I declare the exhibition open. Thank you.",
        ],
        "Address, a picture as opening, the point, the wish for the day, and the close with thanks.",
      ),
      choice(
        rand,
        "Which sentence is best for the ear?",
        [
          "We had no money. We had no room. But we had an idea.",
          "In spite of the absence of financial means and of suitable rooms, a concept existed.",
          "Regarding money and rooms, which were lacking, it has to be said that ideas were not.",
          "The non-availability of funds and space was compensated by conceptual strength.",
        ],
        "Short sentences, three in a row, and a contrast at the end. The others have to be read twice, and listeners can't do that.",
      ),
    ];
  },
  viva: [
    {
      ask: "What are the parts of a formal speech?",
      say: "The address, an opening that wakes interest, two or three main points, and a close with thanks or a wish.",
    },
    {
      ask: "In which order do you address the audience?",
      say: "First the person who leads the event, then the chief guest, other guests of honour, teachers, and at last everybody.",
    },
    {
      ask: "Name some occasions for a formal speech.",
      say: "A welcome, a farewell, an inauguration, a prize, introducing a guest, and saying thanks.",
    },
    {
      ask: "How is a formal speech different from a talk with friends?",
      say: "It is prepared, has a clear structure, uses polite and whole sentences, and is spoken more slowly.",
    },
    {
      ask: "Why are pauses important?",
      say: "They give weight to a sentence, let the listeners think, and let the speaker breathe. They also replace words like um.",
    },
    {
      ask: "How fast should you speak?",
      say: "About 120 to 140 words in a minute, more slowly than in a normal conversation.",
    },
    {
      ask: "How do you close a speech?",
      say: "I return to the first picture or repeat the main idea, add a wish or a call to do something, and thank the listeners.",
    },
    {
      ask: "Introduce a guest speaker in three sentences.",
      say: "Say why the topic matters, what the guest has done, and then the name: Please welcome Dr Rumana Haque.",
    },
    {
      ask: "Do you read, learn by heart, or speak freely?",
      say: "I speak from cards with key words, and know only the first and last sentence by heart. So I can look at people.",
    },
  ],
};
export default lesson;
