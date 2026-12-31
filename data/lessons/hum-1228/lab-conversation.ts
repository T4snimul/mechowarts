import { arrow, line, path, text } from "@/lib/lessons/draw";
import { choice, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { lanes } from "./parts-hum1227-c";

const scenes = [
  {
    talk: "A: Is this seat taken? B: No, go ahead. Are you also here for the robot course?",
    right: "Two students who meet for the first time",
    wrong: ["Two old friends", "A father and his son", "A judge and a witness"],
    why: "They ask politely about small things, and B doesn't know why A is here. So they have not met before.",
  },
  {
    talk: "A: It rattles when I go faster than forty. B: Leave it here until four. I'll look at the chain.",
    right: "A rider and a mechanic",
    wrong: [
      "A patient and a doctor",
      "Two bus drivers",
      "A buyer and a tailor",
    ],
    why: "Rattles, faster, chain: these words belong to a motorcycle, and B will look for the fault.",
  },
  {
    talk: "A: I'd like to send this to Barishal. B: Put it on the scale, please. Normal or express?",
    right: "A customer and a clerk at a courier office",
    wrong: ["A traveller and a pilot", "A cook and a guest", "Two engineers"],
    why: "Send, scale and express fit a parcel. The place is never named, but the words show it.",
  },
];

const hints = [
  {
    says: "It's a bit cold in here, isn't it?",
    where: "Your guest looks at the open window and says",
    right: "Could you close the window?",
    wrong: [
      "The winter is long this year.",
      "I like cold rooms.",
      "I want to go home.",
    ],
  },
  {
    says: "I'd love to, but I have a test tomorrow.",
    where: "You ask a friend to the cinema, and she says",
    right: "No, I'm not coming.",
    wrong: ["Yes, I'm coming.", "I may come later.", "Let's study there."],
  },
  {
    says: "Is that really the time?",
    where: "In the middle of a visit your guest looks at the clock and says",
    right: "I have to go soon.",
    wrong: [
      "Your clock is broken.",
      "I have no watch.",
      "I'd like another tea.",
    ],
  },
];

const lesson: Lesson = {
  id: "lab-conversation",
  course: "Hum 1228",
  title: "Following a conversation, formal and informal",
  topics: ["Conversation (Formal and Informal)"],
  asked:
    "A listening topic in the syllabus of this sessional. We have no old papers of it. The usual exercise: two people talk, and you say who they are, what they want, and how they feel.",
  recap: "keep",
  stages: {
    lanes: {
      label:
        "Two lanes, speaker A above and speaker B below, time to the right. They take turns. Once both speak at the same time, and once there is a gap.",
      draw: [
        lanes(
          ["A", "B"],
          [
            { part: "ask", who: 0, from: 96, to: 220, words: "asks" },
            {
              part: "reply",
              who: 1,
              from: 228,
              to: 372,
              words: "answers",
              tone: "action",
            },
            { part: "overlap", who: 0, from: 340, to: 452, words: "agrees" },
            { part: "after", who: 1, from: 540, to: 664, words: "thinks" },
          ],
        ),
        path("M340 54V68M372 54V68M340 136V218M372 136V218", {
          part: "overlap",
          dashed: true,
          tone: "soft",
        }),
        text(356, 34, "both", { part: "overlap" }),
        line(460, 180, 532, 180, { part: "gap", tone: "action" }),
        text(496, 154, "gap", { part: "gap", tone: "action" }),
        arrow(96, 350, 664, 350, { tone: "soft" }),
        text(380, 384, "time", { tone: "soft", small: true }),
      ],
    },
    style: {
      head: ["Informal", "Formal"],
      rows: [
        ["Hi! What's up?", "Good morning. How are you?"],
        ["Can you help?", "Could you please help me?"],
        ["Sorry?", "Could you say that again?"],
        ["Yeah, sure.", "Certainly."],
        ["See you!", "It was nice to meet you."],
      ],
    },
    clues: {
      head: ["Find out", "By listening to"],
      rows: [
        ["Where are they?", "noises, words of the place"],
        ["Who are they?", "names, titles, how polite"],
        ["What do they want?", "the first question"],
        ["How do they feel?", "tone, speed, pauses"],
        ["What now?", "the last two lines"],
      ],
    },
    tone: {
      label:
        "Two lines that show the height of the voice. In: where do you live, it falls at the end. In: do you live here, it rises.",
      draw: [
        text(20, 40, "Where do you live?", { part: "fall", at: "start" }),
        path(
          "M30 120C120 96 200 100 270 92S380 110 410 166m-20 -8l20 8l2 -22",
          {
            part: "fall",
            tone: "action",
          },
        ),
        text(560, 126, "falls", { part: "fall", tone: "action" }),
        text(20, 236, "Do you live here?", { part: "rise", at: "start" }),
        path(
          "M30 326C120 340 220 342 290 334S390 318 412 270m-20 10l20 -10l6 20",
          {
            part: "rise",
            tone: "action",
          },
        ),
        text(560, 306, "rises", { part: "rise", tone: "action" }),
      ],
    },
    keep: {
      points: [
        "Speakers take turns, and small signs show whose turn it is",
        "Formal: whole sentences, titles, could and would",
        "Informal: short forms, first names, slang",
        "The place and the people hide in the words",
        "What somebody means can differ from what is said",
      ],
    },
  },
  scenes: [
    {
      id: "turns",
      title: "Who speaks when",
      lines: [
        {
          say: "Two people talk, and you listen. It is like watching a ball. One plays it, the other plays it back.",
          cue: "lanes:ask,reply",
        },
        {
          say: "Each piece is called a turn. A question asks for an answer, a greeting for a greeting, an offer for a yes or a no.",
          cue: "lanes:ask,reply",
        },
        {
          say: "Among friends the turns overlap. That is not rude. It shows interest.",
          cue: "lanes:overlap",
        },
        {
          say: "A gap says something too. After an invitation, a short silence often means: no, and I don't like to say it.",
          cue: "lanes:gap,after",
        },
      ],
    },
    {
      id: "style",
      title: "Formal or informal?",
      lines: [
        {
          say: "The first ten words tell you how close they are. Hi, what's up is for friends.",
          cue: "style:1",
        },
        {
          say: "Good morning, with a title or a surname, belongs to an office, a teacher, or a stranger.",
          cue: "style:1",
        },
        {
          say: "Formal speech uses whole sentences, and asks with could or would. Informal speech is short, and leaves words out.",
          cue: "style:4",
        },
        {
          say: "Neither is better. But the wrong one sounds strange: too cold for a friend, or too close for a manager.",
          cue: "style",
        },
      ],
      stop: {
        question:
          "Excuse me, would you mind if I opened the window? Where would you most likely hear this?",
        choices: [
          "Between two brothers at home",
          "Between two friends in a chat",
          "From a mother to her small child",
          "Between two strangers in a train",
        ],
        answer: 3,
        because:
          "Excuse me and would you mind keep a polite distance. Brothers and friends would say: can I open the window?",
      },
    },
    {
      id: "clues",
      title: "What nobody says aloud",
      lines: [
        {
          say: "Questions often ask where the people are, or what they are to each other. Nobody says that aloud.",
          cue: "clues:2",
        },
        {
          say: "Collect words that belong together. Ticket, platform, delay: that must be a station.",
          cue: "clues:1",
        },
        {
          say: "People also hint. It's cold in here can mean: please close the window.",
          cue: "clues:3",
        },
        {
          say: "Listen to the end with care. There they often decide what to do, and one of them may change the plan.",
          cue: "clues:5",
        },
      ],
    },
    {
      id: "tone",
      title: "The melody of a sentence",
      lines: [
        {
          say: "The voice goes up and down. A question with where, when or why usually falls at the end.",
          cue: "tone:fall",
        },
        {
          say: "A question that wants yes or no usually rises.",
          cue: "tone:rise",
        },
        {
          say: "The same word can change its sense. Really, with a high rise, shows surprise. Low and flat, it shows that somebody is bored.",
          cue: "tone:rise,fall",
        },
      ],
      stop: {
        question: "Which question usually ends with a rising voice?",
        choices: [
          "When does it start?",
          "Is it ready?",
          "Who called you?",
          "Why are you late?",
        ],
        answer: 1,
        because:
          "It wants yes or no, so the voice rises. Questions that begin with when, who or why usually fall.",
      },
    },
    {
      id: "keep",
      title: "What to remember",
      lines: [
        {
          say: "Ask yourself four things: where, who, what do they want, and how do they feel.",
          cue: "clues:4",
        },
        {
          say: "Know the signs of formal and informal speech, with two examples of each.",
          cue: "keep:3",
        },
        {
          say: "Listen for what they mean, and not only for what they say.",
          cue: "keep:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const scene = rand.of(scenes);
    const hint = rand.of(hints);
    const [informal, formal, other, why] = rand.of([
      [
        "Gimme the file.",
        "Could you please give me the file?",
        [
          "Give me the file, now.",
          "I want that file, man.",
          "File, please, quick!",
        ],
        "Could you please turns an order into a request.",
      ],
      [
        "What do you want?",
        "How may I help you?",
        [
          "What's the matter with you?",
          "Why are you here?",
          "Tell me what you want.",
        ],
        "At a counter, what do you want sounds angry. The formal question offers help.",
      ],
      [
        "No idea.",
        "I'm afraid I don't know, but I can find out.",
        ["How should I know?", "Don't ask me.", "Dunno, really."],
        "I'm afraid softens the no, and the offer keeps the talk friendly.",
      ],
    ] as const);
    return [
      choice(
        rand,
        `Who is talking? "${scene.talk}"`,
        [scene.right, ...scene.wrong],
        scene.why,
      ),
      choice(
        rand,
        `${hint.where}: "${hint.says}" What does it mean?`,
        [hint.right, ...hint.wrong],
        "People often hint, because a direct order or a plain no sounds hard. The situation tells you what is meant.",
      ),
      sort(
        rand,
        "Formal or informal?",
        {
          Formal: [
            "I would be grateful for your help.",
            "May I introduce Dr Chowdhury?",
            "I'm afraid I have to leave now.",
          ],
          Informal: [
            "Gotta go, bye!",
            "This is my mate Rafi.",
            "Thanks a lot, you're a star!",
          ],
        },
        "Whole sentences, titles and careful words are formal. Short forms and slang are for friends.",
      ),
      order(
        rand,
        "Put this conversation in order.",
        [
          "Excuse me, is this the office for library cards?",
          "Yes, it is. Do you need a new one?",
          "Yes, I lost mine yesterday.",
          "Then please fill in this form.",
          "Thank you. Where do I hand it in?",
          "At desk three. It takes two days.",
        ],
        "Each turn answers the one before. The form has to be there before somebody can hand it in.",
      ),
      choice(rand, `Make it formal: "${informal}"`, [formal, ...other], why),
      sort(
        rand,
        "Does the voice usually rise or fall at the end?",
        {
          Rises: ["Do you speak French?", "Is this your bag?"],
          Falls: [
            "Where is the station?",
            "What did she say?",
            "I live in Pabna.",
          ],
        },
        "Questions for yes or no usually rise. Questions with where or what, and plain statements, usually fall.",
      ),
    ];
  },
  viva: [
    {
      ask: "What is the difference between a formal and an informal conversation?",
      say: "A formal one uses whole sentences, titles and polite forms such as could you. An informal one uses first names, short forms and slang.",
    },
    {
      ask: "Give an informal and a formal greeting.",
      say: "Hi, how's it going is informal. Good morning, how are you is formal.",
    },
    {
      ask: "What is turn taking?",
      say: "Speakers take turns. Somebody shows with a falling voice, a pause or a question that the other one may speak now.",
    },
    {
      ask: "How can you find out where two speakers are?",
      say: "I listen to noises in the background, and to words that belong to one place, such as ticket and platform.",
    },
    {
      ask: "What does intonation mean?",
      say: "It is the rise and fall of the voice in a sentence. It shows whether something is a question, and how the speaker feels.",
    },
    {
      ask: "When does the voice rise at the end of a question?",
      say: "Usually when the answer is yes or no. Questions with where, when or why usually fall.",
    },
    {
      ask: "How would you politely interrupt somebody?",
      say: "I wait for a small pause and say: Sorry to interrupt, but may I ask something?",
    },
    {
      ask: "Somebody says: It's getting late. What can that mean?",
      say: "It can be a hint that he wants to leave, or that the guests should go. The situation decides.",
    },
  ],
};
export default lesson;
