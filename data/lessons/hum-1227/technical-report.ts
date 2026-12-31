import {
  box,
  chain,
  dot,
  graph,
  path,
  placeIn,
  text,
  type Graph,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { page } from "./parts-hum1227-c";

const fanPlot: Graph = {
  at: [90, 40, 480, 270],
  x: [0, 60],
  y: [20, 80],
};
const heat = (rise: number) => (t: number) =>
  25 + rise * (1 - Math.exp(-t / 15));
const at = placeIn(fanPlot);

const studies = [
  {
    of: "a fan on a motor driver",
    method:
      "We ran the driver at 5 A for one hour, first without and then with the fan.",
    result: "With the fan, the driver reached 48 °C.",
    discussion: "The fan helps because moving air carries heat away faster.",
    advice: "Every driver above 4 A should get a fan.",
  },
  {
    of: "two glues for a sensor holder",
    method:
      "Ten holders were glued with each glue and pulled until they broke.",
    result: "Glue B held 210 N, and glue A held 140 N.",
    discussion: "Glue B is probably stronger because it also fills small gaps.",
    advice: "The workshop should buy glue B.",
  },
  {
    of: "line-following robots on wet floors",
    method: "Each robot drove the same track ten times, dry and wet.",
    result: "On the wet floor, three of ten runs left the line.",
    discussion: "Reflections on the water may have misled the sensors.",
    advice: "The sensors should get a cover against stray light.",
  },
];

const lesson: Lesson = {
  id: "technical-report",
  course: "Hum 1227",
  title: "The technical report and the minutes of a meeting",
  topics: ["Report Writing"],
  asked:
    "In four of the ten finals we have: define a report and describe its parts, for 4 to 6 marks. Minutes of a meeting came in 2021 for 8 marks, and in a class test for 15.",
  recap: "write",
  stages: {
    report: {
      label:
        "A report as a tall stack in three groups. Front: title page, abstract, contents. Main text: introduction, method, results, discussion, conclusion and advice. End: references, appendices.",
      draw: [
        [
          ["title page", "front title"],
          ["abstract", "front abstract"],
          ["contents", "front contents"],
          ["introduction", "main intro"],
          ["method", "main method"],
          ["results", "main results"],
          ["discussion", "main discussion"],
          ["conclusion, advice", "main end"],
          ["references", "back refs"],
          ["appendices", "back apps"],
        ].map(([name, part], i) => {
          const y = -8 + i * 40 + (i > 2 ? 12 : 0) + (i > 7 ? 12 : 0);
          return box(20, y, 330, 38, name, {
            part,
            tone: i > 2 && i < 8 ? "action" : undefined,
          });
        }),
        [
          [-8, 118, "front matter", "front"],
          [124, 200, "main text", "main"],
          [336, 80, "end matter", "back"],
        ].map(([y, h, name, part]) => [
          path(`M368 ${y}h16v${h}h-16`, { part: String(part) }),
          text(406, Number(y) + Number(h) / 2, String(name), {
            part: String(part),
            at: "start",
          }),
        ]),
      ],
    },
    abstract: {
      label:
        "Four boxes in a row that make up an abstract: aim, method, result, conclusion.",
      draw: [
        chain([["aim"], ["method"], ["result"], ["so what"]], {
          y: 150,
          h: 100,
          gap: 32,
        }),
        ["does a", "ran it", "48 °C, not", "fit fans"].map((words, i) =>
          text(83 + i * 171, 240, words, { part: String(i + 1), small: true }),
        ),
        ["fan help?", "at 5 A", "71 °C", "above 4 A"].map((words, i) =>
          text(83 + i * 171, 272, words, { part: String(i + 1), small: true }),
        ),
      ],
    },
    graph: {
      label:
        "Temperature of a motor driver over sixty minutes. Without a fan it climbs to about seventy degrees, with a fan it stays under fifty.",
      draw: [
        graph({
          ...fanPlot,
          xName: "minutes",
          yName: "°C",
          xMarks: [20, 40],
          yMarks: [40, 60],
          curves: [
            { f: heat(47), part: "none" },
            { f: heat(23.4), part: "fan", tone: "action" },
          ],
        }),
        dot(...at(60, heat(47)(60)), { part: "none" }),
        dot(...at(60, heat(23.4)(60)), { part: "fan", tone: "action" }),
        text(330, 62, "no fan", { part: "none" }),
        text(400, 214, "fan", { part: "fan", tone: "action" }),
        text(340, 402, "Fig. 3: driver at 5 A", {
          part: "caption",
          small: true,
        }),
      ],
    },
    jobs: {
      head: ["Section", "Answers"],
      rows: [
        ["Introduction", "What is the problem, and why care?"],
        ["Method", "What did you do, and how?"],
        ["Results", "What did you find?"],
        ["Discussion", "Why, and how sure is it?"],
        ["Conclusion", "What does it mean, and what now?"],
      ],
    },
    minutes: {
      label:
        "Minutes of a meeting on one page: title, date time and place, who was present, then the agenda items, each with its decision and action, then the next meeting and the signature.",
      draw: page([
        { part: "head", name: "title", y: 18, lengths: [220] },
        {
          part: "head",
          name: "date, time, place",
          y: 52,
          lengths: [150, 180],
        },
        {
          part: "present",
          name: "present, absent",
          y: 98,
          lengths: [270, 190],
        },
        { part: "item", name: "agenda item 1", y: 146, lengths: [200, 290] },
        {
          part: "action",
          name: "action: who, when",
          y: 180,
          lengths: [250, 210],
          from: 56,
          tone: "action",
        },
        { part: "item", name: "agenda item 2", y: 230, lengths: [180, 290] },
        {
          part: "action",
          name: "action: who, when",
          y: 264,
          lengths: [250, 170],
          from: 56,
          tone: "action",
        },
        { part: "end", name: "next meeting", y: 320, lengths: [210] },
        { part: "end", name: "signature", y: 368, lengths: [120, 150] },
      ]),
    },
    apart: {
      head: ["", "Minutes", "Memo"],
      rows: [
        ["Written", "after a meeting", "at any time"],
        ["Tells", "what was decided", "news, orders"],
        ["Used as", "official record", "quick message"],
      ],
    },
    write: {
      steps: [
        "Report: a structured account of facts for certain readers",
        "Front matter: title page, abstract, contents",
        "Main text: introduction, method, results, discussion, conclusion",
        "End matter: references, appendices",
        "Minutes: head, present, items, actions with name and date",
      ],
    },
  },
  scenes: [
    {
      id: "why",
      title: "What a report is for",
      lines: [
        {
          say: "Your boss asks: do our motor drivers need fans? She will not read a story. She wants an answer that she can check.",
          cue: "graph:none,fan",
        },
        {
          say: "A technical report gives it. It is a structured account of a technical question: what was done, what was found, and what follows.",
          cue: "report",
        },
        {
          say: "Few people read it from start to end. So everything has its fixed place, under a numbered heading.",
          cue: "report:front,main,back",
        },
      ],
    },
    {
      id: "parts",
      title: "The parts",
      lines: [
        {
          say: "The title page names the topic, the writer, the place and the date.",
          cue: "report:title",
        },
        {
          say: "The abstract is the whole report in one short paragraph: aim, method, main result, and what follows from it.",
          cue: "abstract",
        },
        {
          say: "It stands at the front, but you write it last. Before that you don't know what to sum up.",
          cue: "report:abstract",
        },
        {
          say: "The introduction gives the problem, the background and the aim. The method tells what you did, so that others can repeat it.",
          cue: "jobs:2",
        },
        {
          say: "Then come results, discussion, conclusion and recommendations. References list your sources, and appendices hold long tables.",
          cue: "report:results,discussion,end,back",
        },
      ],
      stop: {
        question: "Which part of a report is written last, but read first?",
        choices: [
          "The introduction",
          "The references",
          "The abstract",
          "The conclusion",
        ],
        answer: 2,
        because:
          "It sums up all other parts, so they have to be finished. Busy readers start with it, and some read nothing else.",
      },
    },
    {
      id: "results",
      title: "Results or discussion?",
      lines: [
        {
          say: "These two are mixed up most. Results say only what you saw: after an hour, forty eight degrees with a fan, and seventy one without.",
          text: "These two are mixed up most. Results say only what you saw: after an hour, 48 °C with a fan, and 71 °C without.",
          cue: "graph:none,fan",
        },
        {
          say: "The discussion explains it: moving air carries the heat away. It also says what might be wrong with the test.",
          cue: "jobs:4",
        },
        {
          say: "Every figure gets a number and a caption, and your text must mention it.",
          cue: "graph:caption",
        },
      ],
      stop: {
        question:
          "The strip broke at the hole, probably because the edge was sharp. Where does this belong?",
        choices: ["Method", "Discussion", "Results", "Appendix"],
        answer: 1,
        because:
          "Probably because shows that somebody explains. That the strip broke is a result, but the reason is a judgement.",
      },
    },
    {
      id: "minutes",
      title: "Minutes of a meeting",
      lines: [
        {
          say: "Minutes are the written record of a meeting. Later nobody can say: I never agreed to that.",
          cue: "minutes",
        },
        {
          say: "The head gives date, time and place. Then come the names of those present and absent.",
          cue: "minutes:head,present",
        },
        {
          say: "Each item of the agenda gets a short note of what was decided, in the past tense.",
          cue: "minutes:item",
        },
        {
          say: "Below it stands the action: who does what, by which date. Without a name and a date, nobody does it.",
          cue: "minutes:action",
        },
        {
          say: "A memo is a message that you send at any time. Minutes record what a meeting has decided.",
          cue: "apart",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define the report in one sentence: a structured account of facts, written for certain readers.",
          cue: "write:1",
        },
        {
          say: "Then name the parts in order, in three groups, and give each part one line about its job.",
          cue: "write:4",
        },
        {
          say: "Plagiarism is sometimes asked along with it. It means using words or ideas of others without naming the source.",
          cue: "report:refs",
        },
        {
          say: "For minutes, draw the head first. Then give every item a decision, and an action with name and date.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const one = rand.of(studies);
    const other = rand.of(studies.filter((study) => study !== one));
    const before = rand.of([50, 60, 80]);
    const share = rand.of([15, 20, 30, 35]);
    const after = (before * (100 - share)) / 100;
    const [job, section] = rand.of([
      ["how others could repeat your test", "Method"],
      ["the problem, the background and the aim", "Introduction"],
      ["the main findings as a graph, without explaining them", "Results"],
      ["a table of 400 raw readings", "Appendix"],
      ["a full list of the books that you used", "References"],
    ] as const);
    return [
      order(
        rand,
        "Put these parts of a report in the order in which they are printed.",
        [
          "Title page",
          "Abstract",
          "Contents",
          "Introduction",
          "Method",
          "Results",
          "Discussion",
          "Conclusion",
          "References",
        ],
        "Front matter, main text, end matter. In the main text, the order follows the work itself: why, how, what, what does it mean.",
      ),
      sort(
        rand,
        `A report is about ${one.of}. In which section does each sentence belong?`,
        {
          Method: [one.method],
          Results: [one.result],
          Discussion: [one.discussion],
          Recommendations: [one.advice],
        },
        "Method: what was done. Results: what was seen. Discussion: why. Recommendations: what should happen now.",
      ),
      choice(
        rand,
        `Where in a report do you find ${job}?`,
        [
          section,
          ...rand
            .mix([
              "Method",
              "Introduction",
              "Results",
              "Appendix",
              "References",
              "Abstract",
            ])
            .filter((name) => name !== section)
            .slice(0, 3),
        ],
        "Each section answers one question, so a reader can go straight to it.",
      ),
      number(
        `A controller lowered the use of a pump from ${before} kWh to ${after} kWh a day. Your abstract should give the saving. How many percent is it?`,
        share,
        "%",
        `$(${before} - ${after})/${before} \\times 100 = ${share}$%. The old value goes below the line, because the saving is measured from there.`,
        1,
      ),
      choice(
        rand,
        "Which sentence does NOT belong in an abstract?",
        [
          `Table A7 on page 31 lists the serial numbers of all parts.`,
          `This report examines ${other.of}.`,
          other.result,
          other.advice,
        ],
        "An abstract gives aim, method, main result and what follows. Details such as serial numbers stand in an appendix.",
      ),
      choice(
        rand,
        "Which of these is a good action in the minutes of a meeting?",
        [
          "Ms Roy will get three offers for the press by 14 June.",
          "Offers for the press should be collected soon.",
          "The committee talked for a long time about the press.",
          "Everybody will think about a new press.",
        ],
        "An action needs a name, a task and a date. Soon and everybody mean that nobody does it.",
      ),
      sort(
        rand,
        "Minutes or memo?",
        {
          Minutes: [
            "Lists who was present and who was absent",
            "Records decisions, item by item",
            "Is written after people have met",
          ],
          Memo: [
            "Has the lines To, From and Subject",
            "Can announce a meeting that is still to come",
          ],
        },
        "Minutes look back at a meeting. A memo is a message to people in the house, before, after or without a meeting.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "What is a technical report? Describe its parts in the order in which they appear.",
      guide: [
        [
          1,
          "Definition: a structured account of a technical question for certain readers: what was done, found and concluded",
        ],
        [1, "Title page (topic, writer, date) and contents with page numbers"],
        [1, "Abstract: aim, method, main result, conclusion, in one paragraph"],
        [
          1,
          "Introduction: problem, background, aim. Method: what was done, so that it can be repeated",
        ],
        [
          1,
          "Results: findings with tables and figures. Discussion: what they mean, and their limits",
        ],
        [1, "Conclusion and recommendations, references, appendices"],
      ],
    }),
    (rand) => {
      const [topic, items] = rand.of([
        [
          "a visit of school pupils to the laboratories",
          "the tour, safety, food",
        ],
        ["a two-day robot contest", "rules, sponsors, the venue"],
        ["moving the workshop to a new building", "dates, machines, helpers"],
      ]);
      return {
        ask: `You are the secretary of a committee. It met on 8 May at 3 p.m. in room 301 to plan ${topic}. The items were: ${items}. Write the minutes, with two actions for each item.`,
        guide: [
          [
            1,
            "Head: name of the committee, date, time, place, and who led the meeting",
          ],
          [1, "Lists of those present and absent"],
          [
            3,
            `Each of the three items (${items}) under its own number, with the decision in the past tense`,
          ],
          [2, "Two actions for each item, each with a name and a date"],
          [
            1,
            "Next meeting, closing time, name and signature of the secretary",
          ],
        ],
        figure: { label: "The layout of minutes", draw: minutesDraw() },
      };
    },
  ],
  past: {
    test: [
      "e78b3ec7-263d-4678-96f1-ad2f78bec930",
      "a5421e9b-6ece-4c7a-acf9-832ef6950633",
      "f4b9962c-1075-4725-befd-376f5d9cf69b",
    ],
    final: [
      "fab9d216-db5d-40e2-a67d-75795cd12cfe",
      "b91f498a-42f2-48d4-a0c2-ae57252cda4c",
      "41cf6ae5-8d7b-4edb-9af3-26a6efc238f5",
      "1887e0f4-0bd8-4a06-8b3f-d2a6069c86fc",
      "9195892b-d420-4945-9a5a-c3ea815c6b0f",
      "26ab5c3a-47d8-4328-842d-01cff75b17b2",
    ],
  },
};
export default lesson;

function minutesDraw() {
  const stage = lesson.stages?.minutes;
  return stage && "draw" in stage ? stage.draw : [];
}
