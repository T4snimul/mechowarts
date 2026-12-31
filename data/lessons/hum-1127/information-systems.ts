import { arrow, box, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { person, pyramid, tidy } from "./parts-hum1127-b";

const ticket: Draw = [
  person(56, 190, 110, { part: "input" }),
  arrow(92, 130, 196, 130, { part: "input", tone: "action" }),
  text(120, 40, "train, date", { part: "input", tone: "action" }),
  text(110, 226, "input", { part: "input" }),
  box(202, 80, 200, 100, ["is a seat", "free?"], { part: "process" }),
  text(302, 40, "process", { part: "process" }),
  arrow(406, 130, 500, 130, { part: "output", tone: "action" }),
  path(
    "M506 92h140v28a10 10 0 0 0 0 20v28h-140v-28a10 10 0 0 0 0 -20zM610 92v76",
    { part: "output", tone: "action" },
  ),
  text(565, 130, "seat 14", { part: "output", small: true }),
  text(576, 40, "output", { part: "output" }),
  path(
    "M242 262a60 16 0 1 0 120 0a60 16 0 1 0 -120 0v70a60 16 0 0 0 120 0v-70",
    { part: "store" },
  ),
  text(302, 306, "database", { part: "store", small: true }),
  arrow(282, 184, 282, 242, { part: "store" }),
  arrow(322, 242, 322, 184, { part: "store" }),
  path("M576 176V384H56V200M46 216L56 200L66 216", {
    part: "back",
    dashed: true,
    tone: "action",
  }),
  text(464, 356, "feedback", { part: "back", tone: "action" }),
];

const levels = pyramid(
  [
    { name: ["ESS: top managers", "where to go in 5 years"], part: "ess" },
    { name: ["DSS: middle", "what if we ...?"], part: "dss" },
    { name: ["MIS: middle", "report of the month"], part: "mis" },
    { name: ["TPS: daily work", "each single sale"], part: "tps" },
  ],
  { cx: 180, half: 170, names: 376 },
);

const lesson: Lesson = {
  id: "information-systems",
  course: "Hum 1127",
  title: "Information systems: how they work and whom they serve",
  topics: ["Information Systems Technology"],
  asked:
    "The question bank has no paper of this course yet, so this goes as deep as a question of 5 marks: parts and types of information systems, and the ethical questions about data.",
  recap: "write",
  stages: {
    ticket: {
      label:
        "Buying a train ticket online. The input is train and date. The process asks whether a seat is free and looks in the database. The output is a ticket with a seat. A dashed line leads back from the output to the user: feedback.",
      draw: ticket,
    },
    dik: {
      head: ["", "Example"],
      rows: [
        ["Data", "38.9"],
        ["Information", "Rafi has a fever of 38.9 °C"],
        ["Knowledge", "he needs rest, and a test for dengue"],
      ],
    },
    parts: {
      head: ["Part", "In the ticket system"],
      rows: [
        ["People", "travellers, clerks, programmers"],
        ["Procedures", "book, pay, cancel"],
        ["Data", "trains, seats, names"],
        ["Software", "the web page, the database"],
        ["Hardware, network", "servers, phones, internet"],
      ],
    },
    levels: {
      label:
        "A pyramid of four systems. At the base TPS, the daily work: each single sale. Above it MIS, reports of the month. Then DSS, what if questions. On top ESS for top managers, who plan for years.",
      draw: levels,
    },
    safe: {
      head: ["Goal", "It means", "Broken by"],
      rows: [
        [
          "Confidentiality",
          "only the right people see it",
          "a stolen password",
        ],
        ["Integrity", "it is correct", "changed marks"],
        ["Availability", "it is there when needed", "a crashed server"],
      ],
    },
    mason: {
      head: ["Question", "Example"],
      rows: [
        ["Privacy", "May a shop sell my phone number?"],
        ["Accuracy", "Who pays when the data are wrong?"],
        ["Property", "Who owns the data and the program?"],
        ["Access", "Who cannot use the service at all?"],
      ],
    },
    rules: {
      points: [
        "Collect only what you need",
        "Say why, and ask first",
        "Protect it, and delete it in time",
        "Let people see and correct their data",
        "Keep a way for those without a smartphone",
      ],
    },
    write: {
      steps: [
        "Define: people, procedures, data, software and hardware together",
        "Input, process, output, storage, feedback. Draw it",
        "Data become information, and information becomes knowledge",
        "Types: TPS, MIS, DSS, ESS, as a pyramid",
        "Security and Mason's four questions, 1986",
      ],
    },
  },
  scenes: [
    {
      id: "ticket",
      title: "Buying a ticket",
      lines: [
        {
          say: "You want a train ticket on your phone. You type in a train and a date. That is the input.",
          cue: "ticket:input",
        },
        {
          say: "The system checks whether a seat is free. For that it looks into its store, the database.",
          cue: "ticket:process,store",
        },
        {
          say: "It gives you a seat number. This is the output. And if the train is full, you change the date: that is feedback.",
          cue: "ticket:output,back",
        },
        {
          say: "An information system collects, stores and processes data, so that people can work and decide.",
          cue: "ticket",
        },
        {
          say: "It is more than a computer. People and procedures belong to it as much as software and machines.",
          cue: "parts:5",
        },
      ],
      stop: {
        question:
          "A clinic buys fast computers, but nobody is trained, and patients are still written on paper. What is missing?",
        choices: [
          "A larger screen for each computer",
          "Hardware, because fast computers are never enough",
          "The people and procedures of the system",
          "Nothing, the information system is complete",
        ],
        answer: 2,
        because:
          "Machines are only one part. Without trained people and a clear way of working, no data get in and no use comes out.",
      },
    },
    {
      id: "dik",
      title: "From data to a decision",
      lines: [
        {
          say: "A number alone says nothing. It is only data.",
          cue: "dik:1",
        },
        {
          say: "Say whose number it is and what it measures, and it becomes information.",
          cue: "dik:2",
        },
        {
          say: "Someone who can judge it, and knows what to do next, has knowledge.",
          cue: "dik:3",
        },
      ],
    },
    {
      id: "levels",
      title: "Four types",
      lines: [
        {
          say: "A firm needs more than one system. At the base, a transaction processing system writes down every single sale.",
          cue: "levels:tps",
        },
        {
          say: "A management information system adds them up to regular reports, for example for each month.",
          cue: "levels:mis",
        },
        {
          say: "A decision support system answers what if. What happens to our profit if we raise the price?",
          cue: "levels:dss",
        },
        {
          say: "On top, an executive support system shows a few figures for the long plans of the head.",
          cue: "levels:ess",
        },
      ],
      stop: {
        question:
          "A manager gets a table each month with the sales of every shop. Which system made it?",
        choices: [
          "A management information system",
          "A transaction processing system",
          "A decision support system",
          "An executive support system",
        ],
        answer: 0,
        because:
          "It adds up daily sales to a regular report. The transaction system wrote down each sale, and a decision system would try out cases.",
      },
    },
    {
      id: "ethics",
      title: "Whom does it serve?",
      lines: [
        {
          say: "Data have to be safe in three ways: only the right people see them, they are correct, and they are there when needed.",
          cue: "safe:3",
        },
        {
          say: "Richard Mason asked four questions of our age. Privacy: who may know what about me?",
          text: "Richard Mason asked four questions of our age (1986). Privacy: who may know what about me?",
          cue: "mason:1",
        },
        {
          say: "Accuracy: who answers for a mistake? Property: who owns the data? And access: who is left outside?",
          cue: "mason:4",
        },
        {
          say: "So collect little, ask first, protect it, and keep a counter for people without a smartphone.",
          cue: "rules:5",
        },
      ],
      stop: {
        question:
          "A bank refuses a loan, because its system took a man for another one with the same name. Which of Mason's questions is this?",
        choices: ["Privacy", "Access", "Property", "Accuracy"],
        answer: 3,
        because:
          "The data are wrong, and a man suffers for it. Somebody has to answer for that, and he must be able to correct it.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define it with its five parts, and draw input, process, output, store and feedback.",
          cue: "write:2",
        },
        {
          say: "Then the four types as a pyramid, each with one example from the same firm.",
          cue: "write:4",
        },
        {
          say: "End with people: security, privacy, accuracy, property and access.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const up = rand.of([99, 99.5, 99.9]);
    const down = tidy((8760 * (100 - up)) / 100, 2);
    const forms = rand.of([120, 200, 300]);
    const paper = rand.of([15, 20]);
    const online = rand.of([3, 5]);
    return [
      sort(
        rand,
        "Which type of system does it?",
        {
          TPS: [
            "Writes down each bKash payment",
            "Prints a bill at the counter",
          ],
          MIS: ["Report of sales for each month"],
          DSS: ["Tries out what a new price does to the profit"],
          ESS: ["Shows the head a few figures for a plan of ten years"],
        },
        "From single events, to regular reports, to what if, to the long view of the top.",
      ),
      sort(
        rand,
        "Data, information or knowledge?",
        {
          Data: ["412", "17:45"],
          Information: ["Bus 412 leaves at 17:45"],
          Knowledge: [
            "At this hour the bus is late, so I should take the train",
          ],
        },
        "Data are raw signs. With a meaning they are information. Knowledge can judge and decide.",
      ),
      number(
        `A server is available ${up}% of a year (8760 hours). How many hours a year is it down?`,
        down,
        "h",
        `$${tidy(100 - up, 2)}\\%$ of 8760 hours is $${down}$ hours. For a hospital even this can be too much.`,
      ),
      number(
        `An office handles ${forms} forms a day. On paper each takes ${paper} minutes, online ${online}. How many hours of work does the online form save each day? One decimal.`,
        tidy((forms * (paper - online)) / 60),
        "h",
        `Each form saves $${paper} - ${online} = ${paper - online}$ minutes: $${forms} \\times ${paper - online}/60 = ${tidy((forms * (paper - online)) / 60)}$ hours.`,
      ),
      sort(
        rand,
        "Which goal of security is broken?",
        {
          Confidentiality: ["A stranger reads your medical file"],
          Integrity: [
            "Someone changes a mark in the result list",
            "A virus mixes up the account numbers",
          ],
          Availability: ["The admission site is down on the last day"],
        },
        "Seen by the wrong people, no longer correct, or not there when needed.",
      ),
      order(
        rand,
        "Put the steps of making an information system in order.",
        [
          "Find out what the users need",
          "Design screens and database",
          "Write the programs",
          "Test with real users",
          "Switch over, and maintain it",
        ],
        "A mistake in the needs is cheap to correct on paper, and dear after the programs are written.",
      ),
      choice(
        rand,
        "An app for a torch asks for your contacts and your place. What is the main ethical problem?",
        [
          "It collects data that it does not need",
          "It uses too much of the battery",
          "It should be paid and not free",
          "It works only in the dark",
        ],
        "A torch needs no contacts. Collect only what the purpose needs, and say why.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "What is an information system? Draw input, process, output and feedback for one service that you know, and name the parts of the system.",
      figure: {
        label:
          "An online ticket as an example: train and date go in, the system checks the database, a seat comes out, and feedback leads back to the user.",
        draw: ticket,
      },
      guide: [
        [
          1,
          "Definition: it collects, stores and processes data, so that people can work and decide",
        ],
        [2, "Drawing with input, process, output, storage and feedback"],
        [
          2,
          "Parts: people, procedures, data, software, hardware and network, each named for the service",
        ],
      ],
    }),
    () => ({
      ask: "A government plans one database with the health data of all citizens. Discuss the gains and the ethical problems, and suggest three rules.",
      guide: [
        [
          1,
          "Gains: a doctor sees the history at once, epidemics are found earlier",
        ],
        [
          2,
          "Problems: privacy, accuracy, property and access (Mason, 1986), with an example for two of them",
        ],
        [1, "Security: confidentiality, integrity, availability"],
        [
          1,
          "Three rules, such as consent, only needed data, a right to see and correct, a log of who looked",
        ],
      ],
    }),
  ],
  past: { test: [], final: [] },
};
export default lesson;
