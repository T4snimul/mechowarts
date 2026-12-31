import { arrow, circle, line, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { person } from "./parts-hum1127-b";

/** Which agent works when: a bar for each, over the age. */
const age = (years: number) => 150 + (years / 70) * 490;
const bar = (
  i: number,
  name: string,
  from: number,
  to: number,
  part: string,
): Draw => {
  const y = 36 + i * 58;
  return [
    text(134, y + 15, name, { part, at: "end" }),
    path(`M${age(from)} ${y}H${age(to)}v30H${age(from)}z`, {
      part,
      tone: "action",
    }),
  ];
};
const agents: Draw = [
  bar(0, "family", 0, 70, "family"),
  bar(1, "media", 3, 70, "media"),
  bar(2, "friends", 4, 70, "friends"),
  bar(3, "school", 6, 23, "school"),
  bar(4, "work", 23, 62, "work"),
  arrow(150, 330, 668, 330),
  [0, 20, 40, 60].map((years) => [
    path(`M${age(years)} 324v12`),
    text(age(years), 358, String(years), { small: true }),
  ]),
  text(410, 396, "age in years"),
];

const mirror: Draw = [
  person(110, 330, 190, { part: "me" }),
  path("M350 110q62 0 62 125t-62 125t-62 -125t62 -125z", { part: "others" }),
  person(350, 318, 140, { part: "others", tone: "action" }),
  arrow(158, 200, 272, 200, { part: "one", tone: "action" }),
  arrow(272, 262, 158, 262, { part: "three", tone: "action" }),
  text(110, 366, "I", { part: "me" }),
  text(350, 390, "the others", { part: "others" }),
  text(446, 160, "1 how do I look?", { part: "one", at: "start", small: true }),
  text(446, 216, "2 what do they", { part: "two", at: "start", small: true }),
  text(446, 248, "think of me?", { part: "two", at: "start", small: true }),
  text(446, 304, "3 pride or shame", {
    part: "three",
    at: "start",
    small: true,
  }),
];

const field = (deg: number, r: number) =>
  [
    560 + r * Math.cos((deg * Math.PI) / 180),
    190 + r * Math.sin((deg * Math.PI) / 180),
  ] as const;
const mead: Draw = [
  person(66, 250, 120, { part: "copy" }),
  person(138, 250, 76, { part: "copy", tone: "action" }),
  text(102, 312, "imitation", { part: "copy" }),
  text(102, 350, "copies", { part: "copy", small: true }),
  line(208, 70, 208, 370, { tone: "soft" }),
  person(290, 250, 86, { part: "play", tone: "action" }),
  path("M326 212h62v38h-62zM342 212v-12h30v12M357 219v24M345 231h24", {
    part: "play",
  }),
  text(320, 312, "play", { part: "play" }),
  text(320, 350, "one role: doctor", { part: "play", small: true }),
  line(432, 70, 432, 370, { tone: "soft" }),
  circle(560, 190, 104, [], { part: "game" }),
  path("M548 160h24v60h-24z", { part: "game" }),
  [20, 80, 140, 215, 275, 330].map((deg, i) => {
    const [x, y] = field(deg, 74);
    return circle(x, y, 9, [], {
      part: "game",
      tone: i === 3 ? "action" : undefined,
    });
  }),
  text(560, 324, "game", { part: "game" }),
  text(560, 360, "all the roles", { part: "game", small: true }),
];

const lesson: Lesson = {
  id: "socialization",
  course: "Hum 1127",
  title: "Socialization: how a child becomes a member of society",
  topics: ["Socialization"],
  asked:
    "The question bank has no paper of this course yet, so this goes as deep as a question of 5 to 7 marks: define socialization, explain its agents, and one theory of the self.",
  recap: "write",
  stages: {
    agents: {
      label:
        "Bars over the age show when each agent of socialization works. Family from birth, media and friends from early childhood, school from six to about twenty-three, and work after that.",
      draw: agents,
    },
    does: {
      head: ["Agent", "What we learn from it"],
      rows: [
        ["Family", "language, faith, first rules"],
        ["School", "knowledge, being on time"],
        ["Friends", "to be equal, taste, slang"],
        ["Media", "models, news, wishes"],
        ["Work", "skills, the rules of a job"],
      ],
    },
    mirror: {
      label:
        "A person stands before a mirror, and in the mirror are the other people. First: how do I look to them? Second: what do they think of me? Third: I feel pride or shame.",
      draw: mirror,
    },
    mead: {
      label:
        "Three stages after Mead. Imitation: a small child copies an adult. Play: a child takes one role, a doctor. Game: a child stands on a cricket field and has to know the roles of all players.",
      draw: mead,
    },
    freud: {
      head: ["Part", "What it says"],
      rows: [
        ["Id", "I want it now"],
        ["Superego", "It is wrong"],
        ["Ego", "Let us find a way that works"],
      ],
    },
    kinds: {
      head: ["Kind", "Example"],
      rows: [
        ["Primary", "a child learns to speak at home"],
        ["Secondary", "a pupil learns to queue"],
        ["Anticipatory", "a student already talks like an engineer"],
        ["Resocialization", "a recruit gets a new life in the army"],
      ],
    },
    write: {
      steps: [
        "Define: the lifelong process of learning the culture and one's roles",
        "Why: the child gets a self, and society goes on",
        "Agents: family, school, friends, media, work",
        "One theory of the self: Cooley's mirror, or Mead's three stages",
        "Kinds: primary, secondary, anticipatory, resocialization",
      ],
    },
  },
  scenes: [
    {
      id: "agents",
      title: "Who teaches us to live together?",
      lines: [
        {
          say: "A newborn baby has no language, no manners and no faith. It learns them all from people.",
          cue: "agents:family",
        },
        {
          say: "Socialization is this process. We learn the culture of our society, and the roles that we play in it.",
          cue: "agents",
        },
        {
          say: "The family comes first, and no agent is stronger. It gives us language and our first idea of right and wrong.",
          cue: "agents:family",
        },
        {
          say: "Soon friends and media join in. At school we meet rules that are the same for everybody.",
          cue: "agents:friends,media,school",
        },
        {
          say: "It never stops. A new job teaches an adult new rules, and so does becoming a parent.",
          cue: "agents:work",
        },
      ],
      stop: {
        question:
          "Some children grew up almost without human contact until their teens. They never learned to speak normally, even with teachers. What does this show?",
        choices: [
          "Language is fully inherited from the parents",
          "Teachers cannot teach anything to anybody",
          "Without early contact, basic human abilities do not develop well",
          "Socialization starts only when school begins",
        ],
        answer: 2,
        because:
          "The body alone is not enough. We need people around us, and the first years count most.",
      },
    },
    {
      id: "does",
      title: "What each agent gives",
      lines: [
        {
          say: "In an answer, do not only list the agents. Say for each what it teaches. From the family: language, faith and first rules.",
          cue: "does:1",
        },
        {
          say: "School teaches more than its books. It also teaches you to be on time and to compete. That is its hidden curriculum.",
          cue: "does:2",
        },
        {
          say: "Friends are our equals. With them we learn to give and take, with no adult in charge.",
          cue: "does:3",
        },
        {
          say: "Media show us models from far away, and work teaches the rules of a job.",
          cue: "does:5",
        },
      ],
    },
    {
      id: "mirror",
      title: "Cooley: the others are a mirror",
      lines: [
        {
          say: "How does a child get a picture of itself? Charles Cooley said that other people are our mirror.",
          text: "How does a child get a picture of itself? Charles Cooley said in 1902 that other people are our mirror.",
          cue: "mirror:me,others",
        },
        {
          say: "First, we imagine how we look to them. Second, we imagine what they think about it.",
          cue: "mirror:me,others,one,two",
        },
        {
          say: "Third, we feel proud or ashamed. From this feeling grows our idea of who we are: the looking-glass self.",
          cue: "mirror:me,others,three",
        },
      ],
      stop: {
        question:
          "A girl is often told that she is good at mathematics. She starts to see herself as a mathematician. Whose idea explains this best?",
        choices: [
          "Freud: the id wins against the superego",
          "Cooley: the looking-glass self",
          "Ogburn: cultural lag",
          "Wirth: urbanism as a way of life",
        ],
        answer: 1,
        because:
          "She sees herself in the eyes of others. Their judgement becomes her own picture of herself.",
      },
    },
    {
      id: "mead",
      title: "Mead: from copying to the game",
      lines: [
        {
          say: "George Herbert Mead saw three stages. At first a small child only copies what adults do.",
          cue: "mead:copy",
        },
        {
          say: "Then it plays. It takes one role at a time, such as a doctor, and looks at the world with those eyes.",
          cue: "mead:play",
        },
        {
          say: "Last comes the game. In cricket you must know what everybody on the field will do, and the rules for all.",
          cue: "mead:game",
        },
        {
          say: "Mead called this view of the whole society inside us the generalized other.",
          cue: "mead:game",
        },
        {
          say: "Freud saw a struggle. The id wants pleasure, the superego forbids, and the ego finds a way between them.",
          cue: "freud:3",
        },
      ],
      stop: {
        question:
          "A child holds a toy phone and talks like a shopkeeper. Which stage of Mead is this?",
        choices: [
          "The game stage",
          "The generalized other",
          "The stage of imitation",
          "The play stage",
        ],
        answer: 3,
        because:
          "The child takes the role of one other person. In a game it would have to think of many roles at once.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define socialization, and say that it lasts all life. Then explain four or five agents.",
          cue: "write:3",
        },
        {
          say: "Add one theory of the self, with the name. Cooley needs three steps, and Mead needs three stages.",
          cue: "write:4",
        },
        {
          say: "Learn the kinds too. When people must give up an old life and learn a new one, it is called resocialization.",
          cue: "kinds:4",
        },
      ],
    },
  ],
  practice: (rand) => [
    order(
      rand,
      "Put the three steps of Cooley's looking-glass self in order.",
      [
        "I imagine how I appear to others",
        "I imagine how they judge me",
        "I feel pride or shame, and form an idea of myself",
      ],
      "The feeling comes last, because it answers the judgement that we imagine.",
    ),
    sort(
      rand,
      "Which stage of Mead is it?",
      {
        Imitation: ["A baby bangs a spoon as its father does"],
        Play: [
          "A girl teaches her dolls as a teacher",
          "A boy pretends to be a bus driver",
        ],
        Game: [
          "A fielder knows where every player should stand",
          "A child follows the rules of ludo with three others",
        ],
      },
      "Imitation copies without a role. Play takes one role. A game needs the roles of all and shared rules.",
    ),
    choice(
      rand,
      "Which agent of socialization usually works first and most deeply?",
      ["The family", "The school", "The media", "The workplace"],
      "The child meets the family first, for the longest time, and with the strongest feelings.",
    ),
    choice(
      rand,
      rand.of([
        "A first-year student already dresses and speaks like the engineers she admires. Which kind of socialization is this?",
        "A young man will marry next month. He asks his uncles how to behave as a husband. Which kind of socialization is this?",
      ]),
      [
        "Anticipatory socialization",
        "Resocialization",
        "Primary socialization",
        "Imitation in the sense of Mead",
      ],
      "The person learns a role before having it. Resocialization would mean giving up an old way of life.",
    ),
    sort(
      rand,
      "Which part of the mind speaks, after Freud?",
      {
        Id: ["I will eat all of it now"],
        Ego: [
          "I will eat a little now, and ask for the rest later",
          "I will save first, then buy it",
        ],
        Superego: [
          "Good people do not take what belongs to others",
          "I should be ashamed of this lie",
        ],
      },
      "The id wants, the superego judges, and the ego finds a way that works in the real world.",
    ),
    choice(
      rand,
      "What is the hidden curriculum of a school?",
      [
        "Order, punctuality and competition, learned without a book",
        "Chapters that the teacher leaves out before the exam",
        "Lessons that only the best pupils are allowed to see",
        "Knowledge that pupils bring from their family to class",
      ],
      "Nobody announces it as a lesson, but every pupil learns it from the daily life of the school.",
    ),
  ],
  written: [
    () => ({
      ask: "What is socialization? Discuss the role of four agents of socialization in Bangladesh.",
      guide: [
        [
          2,
          "Definition: the lifelong process in which a person learns the culture and the roles of society, and gets a self",
        ],
        [1, "Family: language, faith, first idea of right and wrong"],
        [1, "School: knowledge, and also order and equal rules"],
        [1, "Friends: life among equals, taste and slang"],
        [1, "Media or work: models from outside, or the rules of a job"],
        [1, "Local examples, and a word on agents that disagree"],
      ],
    }),
    () => ({
      ask: "How does the self develop? Explain it with either Cooley or Mead, and use an example of your own.",
      guide: [
        [1, "The self is not there at birth. It grows in contact with others"],
        [
          3,
          "Cooley: how I appear, how I am judged, what I feel. Or Mead: imitation, play, game and the generalized other",
        ],
        [1, "An example that follows all the steps"],
      ],
    }),
  ],
  past: { test: [], final: [] },
};
export default lesson;
