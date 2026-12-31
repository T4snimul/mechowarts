import { chain, line, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { paper, writing } from "./parts-hum1227-c";

const row = (y: number, part: string, name: string, w: number): Draw => [
  text(50, y, name, { part, at: "start", small: true }),
  writing(190, y + 6, [w], { part }),
];
const memo: Draw = [
  paper(20, -8, 440, 424),
  text(240, 18, "MEMORANDUM", { part: "title" }),
  row(58, "ref", "Ref:", 130),
  row(92, "ref", "Date:", 110),
  row(126, "who", "To:", 210),
  row(160, "who", "From:", 230),
  text(50, 194, "Subject:", {
    part: "subject",
    tone: "action",
    at: "start",
    small: true,
  }),
  writing(190, 200, [220], { part: "subject", tone: "action" }),
  line(44, 220, 436, 220),
  writing(50, 244, [380, 250], { part: "point" }),
  writing(50, 284, [380, 374, 382, 200], { part: "why" }),
  writing(50, 352, [380, 160], { part: "act", tone: "action" }),
  text(50, 392, "cc:", { part: "cc", at: "start", small: true }),
  writing(100, 398, [180], { part: "cc" }),
  text(486, 250, "the point", { part: "point", at: "start", small: true }),
  text(486, 305, "the reasons", { part: "why", at: "start", small: true }),
  text(486, 359, "what to do", {
    part: "act",
    tone: "action",
    at: "start",
    small: true,
  }),
];

const subjects = [
  {
    about: "the lift in the science building, which will not run on 6 March",
    good: "Lift in the science building closed on 6 March",
    bad: [
      "Important!!!",
      "Lift",
      "Information about something in our building",
    ],
  },
  {
    about: "new cards that everybody has to collect by 15 August",
    good: "Collect your new ID card by 15 August",
    bad: ["Cards", "Please read this", "A notice for all members of the staff"],
  },
  {
    about: "a fire drill on Monday at eleven",
    good: "Fire drill on Monday at 11 a.m.",
    bad: ["Drill", "Hello everybody", "Some news about safety in the factory"],
  },
];

const lesson: Lesson = {
  id: "email-memo",
  course: "Hum 1227",
  title: "Emails and memos: format, subject and tone",
  topics: ["Letter and Email Writing"],
  asked:
    "In six of the ten finals we have, and in every one since 2019: a memo, mostly to announce a meeting or new hours, for 5 to 7 marks. An email came in 2022 and 2024, for 5.",
  recap: "write",
  stages: {
    memo: {
      label:
        "A memo. The word memorandum on top, then reference, date, to, from and subject. A line. Below it the point, the reasons, and what to do. At the end the copies. No address, no greeting, no close.",
      draw: memo,
    },
    kinds: {
      head: ["", "Memo", "Letter"],
      rows: [
        ["Goes to", "people inside", "people outside"],
        ["Address", "none", "two of them"],
        ["Greeting", "none", "Dear Sir or Madam"],
        ["Close", "none", "Yours faithfully"],
        ["Length", "very short", "about a page"],
      ],
    },
    body: {
      label:
        "Three boxes joined by arrows: the point, then the reason, then the action with its date.",
      draw: [
        chain(["point", "reason", "action"], { y: 150, h: 110 }),
        text(105, 250, "no car park", { part: "1", small: true }),
        text(105, 282, "on Monday", { part: "1", small: true }),
        text(340, 250, "it gets a", { part: "2", small: true }),
        text(340, 282, "new floor", { part: "2", small: true }),
        text(575, 250, "use gate 2", { part: "3", small: true }),
        text(575, 282, "that day", { part: "3", small: true }),
      ],
    },
    email: {
      label:
        "An email window: To, Cc and Subject on top. Then Dear Professor Sen, three lines of text, Regards with name, roll and department. At the bottom an attached file.",
      draw: [
        path("M20 -8h640v424h-640zM20 28h640", {}),
        text(46, 60, "To", { part: "to", at: "start", small: true }),
        writing(160, 66, [260], { part: "to" }),
        text(46, 96, "Cc", { part: "to", at: "start", small: true }),
        writing(160, 102, [180], { part: "to" }),
        text(46, 132, "Subject", {
          part: "subject",
          tone: "action",
          at: "start",
          small: true,
        }),
        text(160, 132, "Comments on my draft", {
          part: "subject",
          tone: "action",
          at: "start",
          small: true,
        }),
        line(20, 156, 660, 156),
        text(46, 186, "Dear Professor Sen,", {
          part: "greet",
          at: "start",
          small: true,
        }),
        writing(46, 220, [560, 570, 380], { part: "body" }, 18),
        text(46, 298, "Regards,", { part: "end", at: "start", small: true }),
        text(46, 332, "name, roll, department", {
          part: "end",
          at: "start",
          small: true,
        }),
        path("M46 360h200v42h-200z", { part: "file" }),
        text(146, 381, "draft.pdf", { part: "file", small: true }),
      ],
    },
    tone: {
      head: ["Don't write", "Write"],
      rows: [
        ["Hi sir, plz check", "Could you please look at my draft?"],
        ["Need it ASAP!!!", "I need it by Sunday for the form."],
        ["See attached", "The draft (8 pages) is attached."],
      ],
    },
    write: {
      steps: [
        "Memo head: ref, date, to, from, subject",
        "First line: the point with day, time, place",
        "Then the reason, then who does what by when",
        "No greeting and no close in a memo",
        "Email: subject, greeting, wish, thanks, full name",
      ],
    },
  },
  scenes: [
    {
      id: "memo",
      title: "What a memo looks like",
      lines: [
        {
          say: "The car park of a factory will be closed on Monday. How do you tell three hundred people at once, and prove later that you did?",
          cue: "memo:title",
        },
        {
          say: "You write a memo. It is a short written message for people inside one organisation. It never goes out.",
          cue: "memo",
        },
        {
          say: "The head has a reference number and the date. To names the readers, and From names you, both with title.",
          cue: "memo:ref,who",
        },
        {
          say: "The subject tells the whole message in a few words. Many read nothing else.",
          cue: "memo:subject",
        },
        {
          say: "All readers work in the same place. So there is no address, no Dear Sir, and no Yours faithfully.",
          cue: "kinds:4",
        },
      ],
    },
    {
      id: "body",
      title: "Point, reason, action",
      lines: [
        {
          say: "The first sentence gives the point: what happens, on which day, at what time, and where.",
          cue: "body:1",
        },
        {
          say: "Then comes the reason. People follow a rule more gladly when they know why it is there.",
          cue: "body:2",
        },
        {
          say: "The last lines say who has to do what, and by when.",
          cue: "body:3",
        },
        {
          say: "Below, c c lists who else gets a copy, for example the office file.",
          text: "Below, cc lists who else gets a copy, for example the office file.",
          cue: "memo:cc",
        },
      ],
      stop: {
        question: "Which part does NOT belong in a memo?",
        say: "Which part does not belong in a memo?",
        choices: [
          "The subject line",
          "The name of the sender",
          "The date",
          "Yours faithfully",
        ],
        answer: 3,
        because:
          "A memo stays inside the house, so it needs no formal close. Date, sender and subject are part of its head.",
      },
    },
    {
      id: "email",
      title: "A formal email",
      lines: [
        {
          say: "An email can go inside or outside. To a professor or a firm, write it almost like a letter.",
          cue: "email",
        },
        {
          say: "The people who should act stand in To. Those who should only know stand in C c.",
          text: "The people who should act stand in To. Those who should only know stand in Cc.",
          cue: "email:to",
        },
        {
          say: "Make the subject so clear that it can be found again in a year.",
          cue: "email:subject",
        },
        {
          say: "Then a greeting with the right title, and at once what you want. Give all that is needed to answer.",
          cue: "email:greet,body",
        },
        {
          say: "Name the file that you attach. Close with thanks, your full name, roll and department.",
          cue: "email:file,end",
        },
        {
          say: "Write whole words and a friendly wish. Chat words and rows of exclamation marks look careless.",
          cue: "tone",
        },
      ],
      stop: {
        question:
          "Your group writes to one professor, and the head of department should know about it. Where does the head go?",
        choices: [
          "In the field To",
          "In the field Cc",
          "In the subject line",
          "In the signature",
        ],
        answer: 1,
        because:
          "Cc is for people who should know but need not act. The professor, who has to answer, stands in To.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "For a memo, draw the head first. Reference, date, to, from and subject are quick marks.",
          cue: "write:1",
        },
        {
          say: "Put the point into the first sentence. For a meeting, give day, time, place, and the items to be discussed.",
          cue: "write:2",
        },
        {
          say: "Then the reason, and what each reader should do by when. No greeting, and no close.",
          cue: "write:4",
        },
        {
          say: "For an email, write the subject line too. Then greeting, wish, details, thanks and your full name.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const { about, good, bad } = rand.of(subjects);
    const [who, what, when, reason, act] = rand.of([
      [
        "All staff of the workshop",
        "the workshop will close at 3 p.m.",
        "From 1 December",
        "The new lathes are being fitted in the evening.",
        "Please return all tools by 2:45 p.m. each day.",
      ],
      [
        "All class representatives",
        "a meeting on the study tour will take place at 11 a.m. in room 204.",
        "On 14 March",
        "Bus and hotel have to be booked this month.",
        "Please bring the list of names from your class.",
      ],
      [
        "All members of the design office",
        "drawings must carry the new number code.",
        "From Sunday",
        "Two old drawings with the same number were mixed up.",
        "Please rename your open drawings by Thursday.",
      ],
    ] as const);
    return [
      sort(
        rand,
        "Memo, formal letter, or both?",
        {
          Memo: [
            "The word MEMORANDUM on top",
            "The lines To and From in place of addresses",
          ],
          Letter: ["The address of the receiver", "Yours faithfully"],
          Both: ["The date", "A subject line"],
        },
        "A memo stays inside, so To and From are enough. A letter goes out, so it needs addresses, greeting and close.",
      ),
      order(
        rand,
        `Put this memo in order.`,
        [`To: ${who}`, `${when}, ${what}`, reason, act, "cc: office file"],
        "The head comes first. Then the point, the reason, the action, and last the copies.",
      ),
      choice(
        rand,
        `Your memo is about ${about}. Which subject line is best?`,
        [good, ...bad],
        "It says what, where or when in a few words. The others could stand over any message.",
      ),
      choice(
        rand,
        "Which first sentence is best for a memo about a meeting?",
        [
          "The safety committee will meet on 9 April at 10 a.m. in room 12.",
          "Dear colleagues, I hope that this memo finds you all in good health.",
          "As we all know, safety has been very important since the old days.",
          "There may be a meeting soon, and details will follow some day.",
        ],
        "Point first: who, what, which day, what time, where. A memo has no greeting and no long approach.",
      ),
      sort(
        rand,
        "You write to a firm that you don't know. Which sentences fit?",
        {
          Fits: [
            "Could you please send me the price list for 2027?",
            "The drawing of the shaft is attached.",
            "Thank you for your help.",
          ],
          "Does not fit": [
            "hey, need ur price list asap",
            "Why don't you people ever answer???",
          ],
        },
        "Whole words, a polite question and clear facts. Chat words and anger make a stranger stop reading.",
      ),
      order(
        rand,
        "Put this email in order.",
        [
          "Subject: Question about the pump test of 3 May",
          "Dear Dr Haque,",
          "I missed two readings in the pump test of 3 May.",
          "Could I repeat them on Wednesday after class?",
          "Thank you for your time.",
          "Kind regards, Rima Das, Roll 23010",
        ],
        "The subject stands in its own field on top. After the greeting come the fact and the wish, then thanks and the full name.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [firm, change, reason] = rand.of([
        [
          "a garment factory",
          "the lunch break moves from 1:00 to 12:30",
          "the canteen is too full at one o'clock",
        ],
        [
          "a software firm",
          "everybody works from home on Tuesdays",
          "the power line of the building is being renewed",
        ],
        [
          "a private hospital",
          "visitors may come only from 4 to 7 p.m.",
          "patients need more rest in the morning",
        ],
      ]);
      return {
        ask: `You are the manager of ${firm}. From 1 July, ${change}, because ${reason}. Announce this to all employees in a memo.`,
        guide: [
          [
            1,
            "Head: MEMORANDUM, reference number, date, To: all employees, From: name and title",
          ],
          [1, `A subject line that tells the message, with the date`],
          [1, `First sentence, the point: from 1 July, ${change}`],
          [1, `The reason: ${reason}`],
          [
            1,
            "What everybody should do and by when, whom to ask, cc. No greeting and no formal close",
          ],
        ],
        figure: { label: "The layout of a memo", draw: memo },
      };
    },
    () => ({
      ask: "You took part in a workshop on drones at another university, but got no certificate. Write an email to its organiser, Dr Nabila Karim, and ask for it.",
      guide: [
        [
          1,
          "To, and a clear subject, such as Certificate for the drone workshop, 8 May",
        ],
        [
          1,
          "Dear Dr Karim, and in one line who you are and what you took part in",
        ],
        [
          1,
          "The wish in a polite question, with all she needs: date, full name, registration number",
        ],
        [
          1,
          "The attached proof is named, such as the receipt, and a date by which you need it",
        ],
        [
          1,
          "Thanks, Kind regards, full name, department, phone. No chat words",
        ],
      ],
    }),
  ],
  past: {
    test: ["f4b9962c-1075-4725-befd-376f5d9cf69b"],
    final: [
      "dde1668e-47ac-4658-844f-c15ff56051d9",
      "80ee8931-cd04-4103-a6fa-b20ab1658667",
      "85c616b8-8496-40fd-b8c0-f1251a24bc5b",
      "e0885c4a-782c-42d3-83a2-45015871b0b4",
      "b0320c99-ee66-43f1-92a3-da1d528465be",
      "2435c721-d3e9-49db-ad61-3b3ba1b17b8a",
    ],
  },
};
export default lesson;
