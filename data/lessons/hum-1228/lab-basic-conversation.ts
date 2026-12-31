import { arrow, line, path, text } from "@/lib/lessons/draw";
import { choice, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { person } from "./parts-hum1227-c";

const slips = [
  {
    slip: "I am agree with you.",
    right: "I agree with you.",
    wrong: [
      "I am agreed to you.",
      "I am agreeing with you always.",
      "I do agreeing with you.",
    ],
    why: "Agree is a verb of its own. It needs no am before it.",
  },
  {
    slip: "I live here since two years.",
    right: "I have lived here for two years.",
    wrong: [
      "I am living here since two years.",
      "I live here for two years ago.",
      "I have lived here since two years.",
    ],
    why: "It began in the past and still goes on, so it is have lived. A length of time takes for.",
  },
  {
    slip: "He don't have a car.",
    right: "He doesn't have a car.",
    wrong: [
      "He not have a car.",
      "He hasn't have a car.",
      "He doesn't has a car.",
    ],
    why: "After he, she and it, use doesn't, and then the plain form have.",
  },
  {
    slip: "Can you explain me this circuit?",
    right: "Can you explain this circuit to me?",
    wrong: [
      "Can you explain to me about it this circuit?",
      "Can you to explain me this circuit?",
      "Can you explain for this circuit me?",
    ],
    why: "First the thing that is explained, then to and the person.",
  },
];

const answers = [
  {
    says: "Would you mind waiting a moment?",
    right: "Not at all.",
    wrong: [
      "Yes, please.",
      "Yes, I would mind it, thank you.",
      "I'm fine, and you?",
    ],
    why: "Would you mind asks whether it troubles you. So no means that you will wait.",
  },
  {
    says: "I'm sorry I'm late.",
    right: "That's all right.",
    wrong: ["You're welcome.", "Congratulations.", "Yes, please."],
    why: "That's all right answers an excuse. You're welcome answers thanks.",
  },
  {
    says: "Thank you so much for the lift.",
    right: "You're welcome.",
    wrong: ["Yes, thank you.", "Please.", "Same to you."],
    why: "You're welcome is the answer to thanks. Please is only for asking and offering.",
  },
  {
    says: "I failed my driving test.",
    right: "Oh, I'm sorry to hear that.",
    wrong: ["Excuse me.", "Well done!", "You're welcome."],
    why: "Bad news wants a kind word. Sorry here doesn't mean that it was your fault.",
  },
];

const lesson: Lesson = {
  id: "lab-basic-conversation",
  course: "Hum 1228",
  title: "Starting a conversation and keeping it alive",
  topics: ["Basic Conversation"],
  asked:
    "A speaking topic in the syllabus of this sessional. We have no old papers of it. The usual exercise: introduce yourself, and talk with a partner for two or three minutes.",
  recap: "keep",
  stages: {
    ball: {
      label:
        "Two people face each other. An arrow with an answer and something extra goes to the right. An arrow with a question goes back.",
      draw: [
        person(90, 150, "you", { part: "you" }),
        person(590, 150, "partner", { part: "partner" }),
        arrow(500, 80, 180, 80, { part: "ask" }),
        text(340, 48, "Where are you from?", { part: "ask" }),
        arrow(180, 190, 500, 190, { part: "answer", tone: "action" }),
        text(340, 158, "From Feni.", { part: "answer", tone: "action" }),
        text(340, 226, "It is near the sea.", {
          part: "extra",
          tone: "action",
        }),
        arrow(180, 320, 500, 320, { part: "back" }),
        text(340, 288, "And you?", { part: "back" }),
      ],
    },
    stairs: {
      label:
        "Stairs from left to right. On the lowest step: Open it. Then: Open it, please. Then: Could you open it? On the top step: Would you mind opening it?",
      draw: [
        path("M20 390H670V90H510V165H350V240H190V315H20Z", {}),
        text(30, 285, "Open it.", { part: "s1", at: "start" }),
        text(30, 210, "Open it, please.", { part: "s2", at: "start" }),
        text(30, 135, "Could you open it?", {
          part: "s3",
          tone: "action",
          at: "start",
        }),
        text(30, 60, "Would you mind opening it?", {
          part: "s4",
          tone: "action",
          at: "start",
        }),
        line(150, 285, 170, 306, { part: "s1", dashed: true }),
        line(262, 210, 280, 231, { part: "s2", dashed: true }),
        line(306, 135, 430, 156, { part: "s3", dashed: true }),
        line(436, 60, 590, 82, { part: "s4", dashed: true }),
        text(430, 330, "more polite", { tone: "soft" }),
        arrow(330, 362, 540, 362, { tone: "soft" }),
      ],
    },
    pairs: {
      head: ["You hear", "You answer"],
      rows: [
        ["How do you do?", "How do you do?"],
        ["Nice to meet you.", "Nice to meet you too."],
        ["Thank you.", "You're welcome."],
        ["I'm sorry.", "That's all right."],
        ["Would you mind ...?", "Not at all."],
      ],
    },
    keepgoing: {
      head: ["To", "Say"],
      rows: [
        ["show interest", "Really? And then?"],
        ["win time", "Let me think for a moment."],
        ["ask again", "Sorry, what does that mean?"],
        ["disagree", "I see your point, but ..."],
        ["leave", "I have to go. It was nice talking to you."],
      ],
    },
    open: {
      head: ["Closed question", "Open question"],
      rows: [
        ["Do you like your subject?", "What do you like about your subject?"],
        ["Was the trip good?", "How was the trip?"],
        ["Answer: yes. The end.", "Answer: a small story."],
      ],
    },
    keep: {
      points: [
        "Introduce yourself: name, place, what you do, one detail",
        "Answer, add something, ask back",
        "Open questions: what, how, why",
        "Could you and would you mind for requests",
        "Speak on after a mistake",
      ],
    },
  },
  scenes: [
    {
      id: "ball",
      title: "Play the ball back",
      lines: [
        {
          say: "Where are you from? From Feni. And then silence. Why did this conversation die after five seconds?",
          cue: "ball:ask,answer",
        },
        {
          say: "Because the ball fell down. A good answer has three parts, and the first is the answer.",
          cue: "ball:answer",
        },
        {
          say: "The second is something extra: it is near the sea. Now your partner has something to ask about.",
          cue: "ball:answer,extra",
        },
        {
          say: "The third is a question back: and you? So the ball is in the air again.",
          cue: "ball:back",
        },
        {
          say: "Introduce yourself in the same way. Your name, where you come from, what you do, and one small detail that people remember.",
          cue: "keep:1",
        },
      ],
    },
    {
      id: "open",
      title: "Questions that open doors",
      lines: [
        {
          say: "Some questions can be answered with yes or no. They close the door.",
          cue: "open:1",
        },
        {
          say: "Questions with what, how or why make the other one talk.",
          cue: "open:2",
        },
        {
          say: "Then listen, and take your next question from the answer. That is easier than a list in your head.",
          cue: "keepgoing:1",
        },
        {
          say: "With people that you have just met, ask about studies, food or travel. Not about money, age or marriage.",
          cue: "ball:you,partner",
        },
      ],
      stop: {
        question:
          "Your partner says: I came back from Sylhet yesterday. What keeps the talk alive?",
        choices: [
          "I see.",
          "I have never been there. Bye!",
          "What did you like best there?",
          "Was it Sylhet?",
        ],
        answer: 2,
        because:
          "It takes up what was said, and asks an open question. The others give nothing that one could answer.",
      },
    },
    {
      id: "polite",
      title: "Four steps of politeness",
      lines: [
        {
          say: "Open it is an order. To a stranger it sounds angry, even if you smile.",
          cue: "stairs:s1",
        },
        {
          say: "Please helps a little. A question helps more: could you open it?",
          cue: "stairs:s2,s3",
        },
        {
          say: "Would you mind opening it? This is the top step, for strangers, teachers, and large favours.",
          cue: "stairs:s4",
        },
        {
          say: "But take care with the answer. It asks: does it trouble you? So not at all means: I'll gladly do it.",
          cue: "pairs:5",
        },
      ],
      stop: {
        question:
          "Would you mind closing the door? You want to help. What do you answer?",
        choices: [
          "Not at all.",
          "Yes, I would.",
          "Yes, please.",
          "You're welcome.",
        ],
        answer: 0,
        because:
          "The question is whether it troubles you, and it doesn't. Yes, I would means that you don't want to do it.",
      },
    },
    {
      id: "stuck",
      title: "When you get stuck",
      lines: [
        {
          say: "A word is missing? Win time: let me think. Or describe it: the thing that you open bottles with.",
          cue: "keepgoing:2",
        },
        {
          say: "Something is not clear? Ask what it means. That shows that you are listening.",
          cue: "keepgoing:3",
        },
        {
          say: "You made a mistake? Correct it if you can, and go on. Whoever stops after every mistake never gets to the end.",
          cue: "keep:5",
        },
        {
          say: "And close kindly: I have to go now. It was nice talking to you.",
          cue: "keepgoing:5",
        },
      ],
    },
    {
      id: "keep",
      title: "What to remember",
      lines: [
        {
          say: "Prepare four sentences about yourself, and say them aloud until they come easily.",
          cue: "keep:1",
        },
        {
          say: "Answer, add, ask back. Ask with what, how and why.",
          cue: "keep:3",
        },
        {
          say: "Be polite with could you, and don't fear mistakes.",
          cue: "keep:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const slip = rand.of(slips);
    const answer = rand.of(answers);
    return [
      choice(
        rand,
        `Somebody says: "${answer.says}" What do you answer?`,
        [answer.right, ...answer.wrong],
        answer.why,
      ),
      choice(
        rand,
        `Which sentence corrects this one? "${slip.slip}"`,
        [slip.right, ...slip.wrong],
        slip.why,
      ),
      order(
        rand,
        "Two students meet for the first time. Put their talk in order.",
        [
          "Hello, is this seat free?",
          "Yes, sit down. I'm Tuli, by the way.",
          "Nice to meet you, Tuli. I'm Arif, from Jashore.",
          "Jashore! I have never been there. What is it like?",
          "It's quiet, and full of flowers in winter. And where are you from?",
        ],
        "Tuli gives her name before Arif can use it. Then she takes up the name of his town, and he answers and asks back.",
      ),
      sort(
        rand,
        "Closed or open question?",
        {
          Closed: ["Do you live in a hall?", "Is the exam on Sunday?"],
          Open: [
            "What do you do in the evening?",
            "How did you learn English so well?",
            "Why did you choose engineering?",
          ],
        },
        "A closed question can be answered with yes or no. What, how and why ask for more.",
      ),
      order(
        rand,
        "Order these requests from the least to the most polite.",
        [
          "Move your bag!",
          "Move your bag, please.",
          "Could you move your bag, please?",
          "Excuse me, would you mind moving your bag a little?",
        ],
        "An order, an order with please, a question, and a careful question with excuse me.",
      ),
      choice(
        rand,
        "You don't know the English word for a tool. What is best?",
        [
          "Describe it: the thing that you turn screws with",
          "Say nothing until you remember the word",
          "Go on in Bangla for the rest of the talk",
          "Say that your English is very bad",
        ],
        "A description keeps the talk going, and your partner will probably give you the word: a screwdriver.",
      ),
    ];
  },
  viva: [
    {
      ask: "Please introduce yourself.",
      say: "Name, home town, what you study, and one detail: I'm Tuli Sen from Jashore. I study mechatronics, and I repair old radios in my free time.",
    },
    {
      ask: "How do you keep a conversation going?",
      say: "I answer, add something of my own, and ask an open question that takes up what the other one said.",
    },
    {
      ask: "What is the difference between an open and a closed question?",
      say: "A closed one can be answered with yes or no. An open one begins with what, how or why, and invites a longer answer.",
    },
    {
      ask: "Ask me politely to speak more slowly.",
      say: "Could you speak a little more slowly, please?",
    },
    {
      ask: "What do you answer to How do you do?",
      say: "How do you do? It is a greeting at a first formal meeting, and no question about health.",
    },
    {
      ask: "How do you disagree politely?",
      say: "I show that I understood first: I see your point, but I think that the bus is safer.",
    },
    {
      ask: "Name three topics for small talk, and one that you avoid.",
      say: "Weather, food and studies are fine. I don't ask strangers how much they earn.",
    },
    {
      ask: "How do you end a conversation?",
      say: "I give a short reason, and say something kind: I have a class now. It was nice talking to you.",
    },
    {
      ask: "Tell me about your day yesterday.",
      say: "Use the simple past and time words: First I went to the lab, then I had lunch with a friend, and in the evening I read.",
    },
  ],
};
export default lesson;
