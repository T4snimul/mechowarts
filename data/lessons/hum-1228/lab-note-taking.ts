import { arrow, line, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { paper, writing } from "../hum-1227/parts-hum1227-c";

const heard = [
  {
    says: "The temperature of the motor went up quickly because the fan had stopped.",
    good: "motor temp ↑ fast ← fan stopped",
    bad: [
      "The temperature of the motor went up quickly bec",
      "motor, fan",
      "fan stopped ← motor hot",
    ],
    why: "It keeps the fact and its cause in a few signs. A half sentence breaks off, two words lose the link, and the last one turns cause and effect around.",
  },
  {
    says: "Copper is a better conductor than aluminium, but aluminium is lighter and cheaper.",
    good: "Cu > Al conductor; Al lighter, cheaper",
    bad: [
      "Copper is a better conductor than alu",
      "Cu and Al are metals",
      "Al > Cu conductor; Cu cheaper",
    ],
    why: "Both sides of the comparison are there, and the right way round. A note that is wrong is worse than none.",
  },
  {
    says: "Before you open the panel, always switch off the main supply and wait for five minutes.",
    good: "open panel: 1 main OFF, 2 wait 5 min",
    bad: [
      "Before you open the panel, always sw",
      "panel, supply, minutes",
      "open panel → main OFF → 5 min",
    ],
    why: "Two steps in their order, both before the panel is opened. The last note would have you open it first.",
  },
];

const lesson: Lesson = {
  id: "lab-note-taking",
  course: "Hum 1228",
  title: "Taking notes that you can use later",
  topics: ["Note Taking Skills."],
  asked:
    "A listening topic in the syllabus of this sessional. We have no old papers of it. The usual exercise: listen to a short lecture, take notes, and answer questions from the notes only.",
  recap: "keep",
  stages: {
    speed: {
      label:
        "Two bars. Somebody speaks about 150 words in a minute, but you can write only about 25.",
      draw: [
        text(20, 60, "spoken in a minute", { part: "say", at: "start" }),
        path("M20 90h600v60h-600z", { part: "say", fill: true, tone: "soft" }),
        text(20, 184, "about 150 words", { part: "say", at: "start" }),
        text(20, 256, "written in a minute", { part: "write", at: "start" }),
        path("M20 286h100v60h-100z", {
          part: "write",
          fill: true,
          tone: "action",
        }),
        text(20, 380, "about 25 words", {
          part: "write",
          tone: "action",
          at: "start",
        }),
      ],
    },
    outline: {
      label:
        "Notes as an outline. Heading: DC motor. Number 1, parts, with a and b moved in: stator, rotor. Number 2, loss, with a: copper.",
      draw: [
        paper(20, -8, 420, 424),
        text(48, 30, "DC motor", { part: "head", tone: "action", at: "start" }),
        line(48, 52, 186, 52, { part: "head", tone: "action" }),
        text(48, 96, "1 parts", { part: "main", at: "start" }),
        text(110, 140, "a stator: field", { part: "sub", at: "start" }),
        text(110, 184, "b rotor: turns", { part: "sub", at: "start" }),
        text(48, 250, "2 losses", { part: "main", at: "start" }),
        text(110, 294, "a copper: I²R", { part: "sub", at: "start" }),
        text(110, 338, "b friction", { part: "sub", at: "start" }),
        text(470, 40, "topic", { part: "head", tone: "action", at: "start" }),
        text(470, 96, "main idea", { part: "main", at: "start" }),
        text(470, 162, "detail", { part: "sub", at: "start" }),
        arrow(48, 384, 104, 384, { part: "sub", tone: "soft" }),
        text(118, 384, "moved in", {
          part: "sub",
          tone: "soft",
          at: "start",
          small: true,
        }),
      ],
    },
    cornell: {
      label:
        "A page in three fields. On the right the large field for notes. On the left a narrow one for questions and key words. At the bottom a strip for the summary.",
      draw: [
        paper(20, -8, 430, 424),
        path("M150 14V320M20 320H450", {}),
        writing(174, 50, [230, 190, 244, 170], { part: "notes" }, 24),
        writing(174, 170, [240, 210, 250, 130], { part: "notes" }, 24),
        writing(36, 56, [90, 70], { part: "cues", tone: "action" }, 22),
        writing(36, 180, [84, 94], { part: "cues", tone: "action" }, 22),
        writing(44, 352, [370, 384, 220], { part: "sum" }, 22),
        text(480, 130, "1 notes", { part: "notes", at: "start" }),
        text(480, 200, "2 questions", {
          part: "cues",
          tone: "action",
          at: "start",
        }),
        text(480, 374, "3 summary", { part: "sum", at: "start" }),
      ],
    },
    signs: {
      head: ["Sign", "Means"],
      rows: [
        ["→", "leads to, then"],
        ["↑ ↓", "rises, falls"],
        ["= ≠", "is, is not the same"],
        ["> <", "more, less than"],
        ["∵ ∴", "because, therefore"],
        ["e.g. / w/ / ?", "example / with / ask later"],
      ],
    },
    steps: {
      steps: [
        "Before: date, topic, read last week's notes",
        "During: main ideas, not whole sentences",
        "Leave gaps where you missed something",
        "Same day: fill gaps, write questions at the left",
        "Later: cover the notes, answer the questions",
      ],
    },
    keep: {
      points: [
        "You can't write everything, so choose",
        "Topic, main idea, detail: each moved in further",
        "Signs and short forms, always the same ones",
        "Three fields: notes, questions, summary",
        "Look at them again on the same day",
      ],
    },
  },
  scenes: [
    {
      id: "speed",
      title: "Why you can't write it all",
      lines: [
        {
          say: "A lecturer says about a hundred and fifty words in a minute. You can write about twenty five.",
          text: "A lecturer says about 150 words in a minute. You can write about 25.",
          cue: "speed",
        },
        {
          say: "So whoever tries to write every word loses the race, and doesn't listen any more.",
          cue: "speed:say",
        },
        {
          say: "Good notes are a choice. First understand, and then write the idea in as few words as possible.",
          cue: "speed:write",
        },
        {
          say: "What is worth it? What the speaker repeats, writes on the board, says slowly, or calls important.",
          cue: "steps:2",
        },
      ],
      stop: {
        question: "Which of these should you note first?",
        choices: [
          "A joke about an old engine",
          "What the lecturer said twice, and wrote on the board",
          "The greeting at the start",
          "Every number, whatever it is",
        ],
        answer: 1,
        because:
          "Repeating and writing are signs that something matters. A joke may help you to remember, but it is no content.",
      },
    },
    {
      id: "outline",
      title: "Order on the page",
      lines: [
        {
          say: "Put the topic on top. Every main idea gets a number, and starts at the left.",
          cue: "outline:head,main",
        },
        {
          say: "Details stand below it, moved in a little. So you see at a glance what belongs to what.",
          cue: "outline:main,sub",
        },
        {
          say: "Use signs and short forms. An arrow for leads to, an arrow up for rises.",
          cue: "signs:2",
        },
        {
          say: "Use the same ones every time. A sign that you invented today is a riddle next month.",
          cue: "signs",
        },
      ],
    },
    {
      id: "cornell",
      title: "A page with three fields",
      lines: [
        {
          say: "The Cornell method divides the page. During the lecture you write only in the large field.",
          cue: "cornell:notes",
        },
        {
          say: "On the same evening, write a question at the left for each part. What are the losses of a motor?",
          cue: "cornell:cues",
        },
        {
          say: "At the bottom, sum up the page in two sentences of your own.",
          cue: "cornell:sum",
        },
        {
          say: "Before the exam, cover the right side, and answer the questions aloud. Then your notes become a test.",
          cue: "cornell:cues",
        },
      ],
      stop: {
        question: "When do you fill the narrow field at the left?",
        choices: [
          "Before the lecture",
          "While the lecturer speaks",
          "Soon after the lecture",
          "In the exam",
        ],
        answer: 2,
        because:
          "You need the notes to make questions from them, and you still remember enough to fill the gaps.",
      },
    },
    {
      id: "steps",
      title: "Before, during, after",
      lines: [
        {
          say: "Look at last week's page before you go in. It is easier to follow what you half know.",
          cue: "steps:1",
        },
        {
          say: "If you miss something, leave a gap and go on. Ask a friend afterwards.",
          cue: "steps:3",
        },
        {
          say: "Work on the notes on the same day. After a week, half of the short forms make no sense any more.",
          cue: "steps:4",
        },
      ],
    },
    {
      id: "keep",
      title: "What to remember",
      lines: [
        {
          say: "Choose, and don't copy. Listen first, and write second.",
          cue: "keep:1",
        },
        {
          say: "Topic, main idea, detail, each moved in further, with short forms that never change.",
          cue: "keep:3",
        },
        {
          say: "Then questions at the left, and a summary at the bottom, on the same day.",
          cue: "keep:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const one = rand.of(heard);
    const spoken = rand.of([120, 140, 160]);
    const written = rand.of([24, 28, 30]);
    return [
      choice(
        rand,
        `You hear: "${one.says}" Which note is best?`,
        [one.good, ...one.bad],
        one.why,
      ),
      number(
        `A lecturer says ${spoken} words in a minute, and you write ${written}. What percentage of the words can you write down?`,
        (100 * written) / spoken,
        "%",
        `$${written}/${spoken} \\times 100 \\approx ${Math.round((100 * written) / spoken)}$%. So most words have to stay unwritten, and you decide which.`,
        3,
      ),
      sort(
        rand,
        "A lecture about bridges. What do you write down, and what do you leave out?",
        {
          Write: [
            "The three main types of bridges",
            "Steel fails after many small loads (said twice)",
            "The definition on the board",
          ],
          "Leave out": [
            "By the way, my uncle lives near a bridge",
            "As I was just saying, well, you know",
          ],
        },
        "Write what carries the topic: types, definitions, what is said twice. Stories by the way and empty phrases can go.",
      ),
      order(
        rand,
        "Put the Cornell method in order.",
        [
          "Divide the page into three fields",
          "Write notes in the large field during the lecture",
          "Write questions in the left field",
          "Sum up the page at the bottom",
          "Cover the notes, and answer the questions",
        ],
        "The fields must be there before the lecture. Questions and summary need finished notes, and the test needs the questions.",
      ),
      choice(
        rand,
        "A note says: load ↑ → speed ↓. What did the lecturer say?",
        [
          "When the load grows, the speed falls.",
          "When the speed falls, the load grows.",
          "Load and speed grow together.",
          "The load is higher than the speed.",
        ],
        "The first arrow means grows. The arrow to the right leads from the cause to its effect, and the last one means falls.",
      ),
      order(
        rand,
        "How far is each line moved in on the page? Begin with the one at the left edge.",
        [
          "Topic: Renewable energy",
          "1 Solar",
          "a photovoltaic cells",
          "- made of silicon",
        ],
        "The more special a line is, the further it is moved in: topic, main idea, detail, detail of the detail.",
      ),
    ];
  },
  viva: [
    {
      ask: "Why should you not write down every word?",
      say: "People speak about six times as fast as we can write. Whoever copies stops listening and misses the ideas.",
    },
    {
      ask: "How do you know what is important in a lecture?",
      say: "The lecturer repeats it, slows down, writes it on the board, or says so with words like the main point is.",
    },
    {
      ask: "What is the outline method?",
      say: "The topic stands on top, main ideas are numbered below it, and details are moved in under their main idea.",
    },
    {
      ask: "Explain the Cornell method.",
      say: "The page has three fields: a large one for notes, a narrow one at the left for questions, and a strip at the bottom for a summary.",
    },
    {
      ask: "Give five signs or short forms that you use.",
      say: "An arrow for leads to, an arrow up for rises, an equals sign for is, e.g. for an example, and w with a stroke for with.",
    },
    {
      ask: "You missed a sentence. What do you do?",
      say: "I leave a gap with a question mark, go on listening, and fill it afterwards with a friend or the book.",
    },
    {
      ask: "What do you do with your notes after the class?",
      say: "On the same day I fill the gaps, write questions at the left, and sum up the page. Later I test myself with the questions.",
    },
    {
      ask: "What is the difference between note taking and note making?",
      say: "I take notes while I listen. I make notes later, when I rearrange them or write them from a book in my own order.",
    },
  ],
};
export default lesson;
