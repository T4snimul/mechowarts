import { arrow, chain, line, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";

const stories = [
  {
    ask: "Tell us about a problem that you solved.",
    parts: [
      "In my third year our robot stopped in the middle of a contest.",
      "I had ten minutes to find the fault.",
      "I measured the battery, then the driver, and found a loose wire, which I soldered.",
      "We finished the run and came fourth of thirty teams.",
    ],
  },
  {
    ask: "Have you ever worked in a team that quarrelled?",
    parts: [
      "Two members of our project group wanted different motors.",
      "As the leader I had to get a decision within a day.",
      "I asked both to test their motor for an hour, and we compared the numbers.",
      "Both accepted the result, and we handed in the project on time.",
    ],
  },
  {
    ask: "Tell us about something that you improved.",
    parts: [
      "During my training, the store of a workshop was in disorder.",
      "I was asked to make the search for tools faster.",
      "I gave every shelf a number, and made a list on the computer.",
      "The search now took one minute and not ten.",
    ],
  },
];

const lesson: Lesson = {
  id: "lab-job-interview",
  course: "Hum 1228",
  title: "The job interview",
  topics: ["Job Interview"],
  asked:
    "A speaking topic in the syllabus of this sessional. We have no old papers of it. The usual exercise: a mock interview, in which you answer questions about yourself and a post.",
  recap: "keep",
  stages: {
    day: {
      label: "Four boxes in a row: before, arrive, talk, after.",
      draw: [
        chain(["before", "arrive", "talk", "after"], { y: 120, h: 90 }),
        text(76, 220, "read the", { part: "1", small: true }),
        text(76, 252, "advert", { part: "1", small: true }),
        text(252, 220, "ten minutes", { part: "2", small: true }),
        text(252, 252, "early", { part: "2", small: true }),
        text(428, 220, "answer,", { part: "3", small: true }),
        text(428, 252, "and ask", { part: "3", small: true }),
        text(604, 220, "thank them", { part: "4", small: true }),
        text(604, 252, "in an email", { part: "4", small: true }),
      ],
    },
    star: {
      label:
        "One long bar that stands for an answer of ninety seconds. Situation takes ten seconds, task ten, action fifty, result twenty.",
      draw: [
        [
          [20, 72, "S", "situation", "10 s", "s"],
          [92, 72, "T", "task", "10 s", "t"],
          [164, 356, "A", "action", "50 s", "a"],
          [520, 142, "R", "result", "20 s", "r"],
        ].map(([x, w, letter, , time, part]) => [
          path(`M${x} 150h${w}v90h-${w}z`, {
            part: String(part),
            tone: part === "a" ? "action" : undefined,
          }),
          text(Number(x) + Number(w) / 2, 195, String(letter), {
            part: String(part),
            tone: part === "a" ? "action" : undefined,
          }),
          text(Number(x) + Number(w) / 2, 270, String(time), {
            part: String(part),
            small: true,
          }),
        ]),
        text(20, 50, "situation", { part: "s", at: "start" }),
        line(56, 70, 56, 144, { part: "s", tone: "soft" }),
        text(128, 104, "task", { part: "t" }),
        line(128, 122, 128, 144, { part: "t", tone: "soft" }),
        text(342, 104, "action: what you did", { part: "a", tone: "action" }),
        text(591, 104, "result", { part: "r" }),
        arrow(20, 330, 662, 330, { tone: "soft" }),
        text(341, 364, "90 seconds", { tone: "soft", small: true }),
      ],
    },
    asks: {
      head: ["They ask", "They want to know"],
      rows: [
        ["About yourself?", "what you find important"],
        ["Why this firm?", "if you read about them"],
        ["A weakness?", "if you learn from it"],
        ["A hard problem?", "how you work"],
        ["Any questions?", "if you really want it"],
      ],
    },
    weak: {
      head: ["Weak answer", "Better answer"],
      rows: [
        [
          "I'm a hard worker.",
          "Last year I built a sorter next to my classes.",
        ],
        [
          "I have no weakness.",
          "I was slow at reports, so now I start on day one.",
        ],
        ["I need money.", "I want to work with pumps, and you build them."],
      ],
    },
    polite: {
      head: ["When", "Say"],
      rows: [
        ["You did not understand", "Could you repeat the question, please?"],
        ["You need time", "That's a good question. Let me think."],
        [
          "You don't know",
          "I don't know that yet, but I would look in the manual.",
        ],
      ],
    },
    keep: {
      points: [
        "Before: firm, advert, three stories, two questions",
        "Yourself in one minute: study, one proof, why here",
        "Stories in four steps: S, T, A, R",
        "A true weakness, and what you do about it",
        "Ask something back, and say thank you",
      ],
    },
  },
  scenes: [
    {
      id: "day",
      title: "It begins before the door",
      lines: [
        {
          say: "Your C V got you the invitation. Now they want to see whether the person fits the paper.",
          text: "Your CV got you the invitation. Now they want to see whether the person fits the paper.",
          cue: "day",
        },
        {
          say: "Read the advert again, and look at what the firm makes. For each wish in the advert, prepare one story of your own.",
          cue: "day:1",
        },
        {
          say: "Come ten minutes early, in clean and simple clothes, with a copy of your papers. Greet everybody, and sit when you are asked to.",
          cue: "day:2",
        },
        {
          say: "Look at the person who asked, sit straight, and speak a little more slowly than usual.",
          cue: "day:3",
        },
      ],
    },
    {
      id: "asks",
      title: "What is behind the questions",
      lines: [
        {
          say: "Tell us about yourself. They don't want your childhood. Say what you study, one thing that you built, and why you are here.",
          cue: "asks:1",
        },
        {
          say: "Why this firm? Name something that is true only for this one.",
          cue: "asks:2",
        },
        {
          say: "What is your weakness? Take a real one that does no harm to the job, and say what you do about it.",
          cue: "weak:2",
        },
        {
          say: "I am hard working proves nothing. A fact does the praising for you.",
          cue: "weak:1",
        },
      ],
      stop: {
        question: "What is your greatest weakness? Which answer is best?",
        choices: [
          "I have none.",
          "I'm often late, and I can't change that.",
          "I work too hard, and I'm too perfect.",
          "I was afraid to speak in public, so I joined a debating club.",
        ],
        answer: 3,
        because:
          "It is honest, and it shows that you work on yourself. None or too perfect sounds false, and being late without wanting to change ends the talk.",
      },
    },
    {
      id: "star",
      title: "Four steps for a story",
      lines: [
        {
          say: "They say: tell us about a problem that you solved. Now many people get lost. Four letters keep you on the way.",
          cue: "star",
        },
        {
          say: "S and T are situation and task. Where was it, and what did you have to do? Keep that short.",
          cue: "star:s,t",
        },
        {
          say: "A is the action, the longest part. Say what you did yourself, step by step. Say I, and not always we.",
          cue: "star:a",
        },
        {
          say: "R is the result, if possible with a number. Then stop talking.",
          cue: "star:r",
        },
      ],
      stop: {
        question: "Which part of such a story should be the longest?",
        choices: ["The situation", "The action", "The task", "The result"],
        answer: 1,
        because:
          "The board wants to know how you work, and that is shown by what you did. The place and the task are only the frame.",
      },
    },
    {
      id: "hard",
      title: "Hard moments, and the end",
      lines: [
        {
          say: "You didn't understand? Ask politely. A good answer to the wrong question helps nobody.",
          cue: "polite:1",
        },
        {
          say: "You need time? Say so, and think for three seconds. It feels long only to you.",
          cue: "polite:2",
        },
        {
          say: "You don't know? Say that, and how you would find out. A guess is easily seen through.",
          cue: "polite:3",
        },
        {
          say: "At the end they ask for your questions. Ask about the work or the training. Leave the salary until they speak of it.",
          cue: "asks:5",
        },
      ],
    },
    {
      id: "keep",
      title: "What to remember",
      lines: [
        {
          say: "Prepare three stories and two questions.",
          cue: "keep:1",
        },
        {
          say: "Talk about yourself for one minute, and tell stories in four steps.",
          cue: "keep:3",
        },
        {
          say: "Be honest, ask something back, and thank them.",
          cue: "keep:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const story = rand.of(stories);
    const length = rand.of([60, 80, 100, 120]);
    const share = rand.of([50, 60]);
    return [
      order(
        rand,
        `"${story.ask}" Put this answer in the order situation, task, action, result.`,
        story.parts,
        "First where it was, then what you had to do, then what you did, and at the end what came of it.",
      ),
      number(
        `You plan an answer of ${length} seconds. ${share}% of it should be about what you did. How many seconds are that?`,
        (length * share) / 100,
        "s",
        `$${length} \\times ${share}/100 = ${(length * share) / 100}$ s. The rest is for the situation, the task and the result.`,
        1,
      ),
      choice(
        rand,
        "“Tell us about yourself.” Which answer is best?",
        rand.of([
          [
            "I have just finished mechatronics. In my project I built a crane with a sensor, and I would like to work on such machines here.",
            "I was born in a small village, and I have three sisters and one brother.",
            "It's all in my CV, on the first page.",
            "I am honest, friendly, punctual, creative and never tired.",
          ],
          [
            "I study electronics in the last year. Last summer I repaired inverters for eight weeks, and your firm builds them.",
            "I like cricket, films and long walks by the river.",
            "What would you like to know?",
            "I am the best student that you will meet today.",
          ],
        ]),
        "Study, one proof, and why here. Family stories and praise say nothing about the job.",
      ),
      sort(
        rand,
        "At the end they ask whether you have any questions. Which ones are good?",
        {
          Good: [
            "What would I work on in the first month?",
            "How do you train new engineers?",
            "What does the team find hardest at the moment?",
          ],
          "Better not": [
            "What does your firm make?",
            "How soon can I take a holiday?",
          ],
        },
        "Good questions show interest in the work. What the firm makes is something that you should know before you come.",
      ),
      choice(
        rand,
        "They ask about a program that you have never used. What do you say?",
        [
          "I haven't used it yet, but I know a similar one and learned it in two weeks.",
          "Yes, I know it very well.",
          "Nobody uses that any more.",
          "We didn't have that at university, that's not my fault.",
        ],
        "It is honest, and shows that you can learn. If you lie, the next question will show it.",
      ),
      sort(
        rand,
        "Before, during or after the interview?",
        {
          Before: [
            "Look at what the firm makes",
            "Practise three stories aloud",
          ],
          During: [
            "Ask for a question to be repeated",
            "Look at the person who asks",
          ],
          After: ["Send a short email with thanks"],
        },
        "Most of the work is done before. The thanks remind them of you when they decide.",
      ),
    ];
  },
  viva: [
    {
      ask: "Tell us about yourself.",
      say: "What you study, one thing that you have done, and why you are here, in about one minute. No list of your family.",
    },
    {
      ask: "Why do you want to work for us?",
      say: "Name something that only this firm does, and link it to you: You build pumps for farmers, and I worked on a pump in my project.",
    },
    {
      ask: "What is your greatest strength?",
      say: "Name one that the post needs, and prove it: I find faults patiently. In my training I repaired twelve motors.",
    },
    {
      ask: "And your weakness?",
      say: "Name a real one and what you do about it: I used to speak too fast. Now I record myself and practise pauses.",
    },
    {
      ask: "Tell us about a problem that you solved.",
      say: "Use four steps: situation, task, action, result. Spend most of the time on what you did yourself.",
    },
    {
      ask: "Where do you see yourself in five years?",
      say: "Say what you want to be able to do: I would like to lead the design of a small machine, and to have learned a lot from your engineers.",
    },
    {
      ask: "Why should we take you and not somebody else?",
      say: "Link two wishes of the advert to your proofs, without speaking badly of others.",
    },
    {
      ask: "Do you have any questions for us?",
      say: "Always have one ready: What would I work on in the first three months?",
    },
    {
      ask: "What do you do if you don't understand a question?",
      say: "I say: Could you please repeat the question? or: Do you mean my project at university?",
    },
  ],
};
export default lesson;
