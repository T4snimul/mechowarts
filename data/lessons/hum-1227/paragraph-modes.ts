import { arrow, box, line, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { bar } from "./parts-hum1227-b";

const ways: [string, number][] = [
  ["walk", 45],
  ["bus", 30],
  ["cycle", 20],
  ["car", 5],
];

const lesson: Lesson = {
  id: "paragraph-modes",
  course: "Hum 1227",
  title: "Narration, description and exposition",
  topics: [
    "Essay/Paragraph Writing: The Modes of Discourse-Exposition",
    "Description",
    "Narration",
  ],
  asked:
    "Two of the ten finals we have asked for the four modes with examples, for 6 marks. The parts of a paragraph came in six finals, for 2 to 6 marks. Two finals and two class tests gave a chart, a table or a flow chart to describe, for 6 to 10 marks.",
  recap: "write",
  stages: {
    modes: {
      label:
        "In the middle: one flood. Four arrows lead to four ways to write about it. Narration: what happened. Description: how it looked. Exposition: why it comes. Argumentation: what we should do.",
      draw: [
        box(245, 160, 190, 90, "one flood"),
        arrow(250, 156, 200, 114, { part: "n" }),
        text(130, 40, "Narration", { part: "n", tone: "action" }),
        text(130, 80, "what happened", { part: "n" }),
        arrow(430, 156, 480, 114, { part: "d" }),
        text(550, 40, "Description", { part: "d", tone: "action" }),
        text(550, 80, "how it looked", { part: "d" }),
        arrow(250, 254, 200, 296, { part: "e" }),
        text(130, 330, "Exposition", { part: "e", tone: "action" }),
        text(130, 370, "why it comes", { part: "e" }),
        arrow(430, 254, 480, 296, { part: "a" }),
        text(550, 330, "Argumentation", { part: "a", tone: "action" }),
        text(550, 370, "what to do", { part: "a" }),
      ],
    },
    time: {
      label:
        "An arrow of time with four events: rain, then water in the house, then on the roof, then the boat.",
      draw: [
        arrow(20, 200, 660, 200),
        path("M90 186v28M250 186v28M410 186v28M570 186v28"),
        text(90, 150, "rain", { part: "1" }),
        text(250, 150, "water in", { part: "2" }),
        text(410, 150, "to the roof", { part: "3" }),
        text(570, 150, "a boat", { part: "4", tone: "action" }),
        text(90, 254, "at first", { part: "words", small: true }),
        text(250, 254, "by noon", { part: "words", small: true }),
        text(410, 254, "then", { part: "words", small: true }),
        text(570, 254, "at last", { part: "words", small: true }),
      ],
    },
    scene: {
      label:
        "A flooded village. Far away a line of trees, in the middle a house in the water up to its windows, and near us a boat.",
      draw: [
        path(
          "M20 120q20 -46 40 0q20 -46 40 0q20 -46 40 0q20 -46 40 0q20 -46 40 0H20",
          { part: "far" },
        ),
        text(130, 40, "far: trees", { part: "far" }),
        path("M300 210V130H470V210M280 134L385 60L490 134", { part: "middle" }),
        path("M325 156h44v36h-44zM401 156h44v36h-44zM347 156v36M423 156v36", {
          part: "middle",
        }),
        text(590, 100, "the house", { part: "middle" }),
        path(
          "M20 210q20 -14 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0",
          { part: "water", tone: "action" },
        ),
        path("M90 300H330L290 350H130z", { part: "near" }),
        path("M210 300V240", { part: "near" }),
        text(450, 326, "near: a boat", { part: "near" }),
      ],
    },
    ways: {
      head: ["Exposition by", "It answers"],
      rows: [
        ["steps", "how is it done?"],
        ["cause and effect", "why does it happen?"],
        ["comparison", "how do they differ?"],
        ["example", "what is it like?"],
        ["definition", "what is it?"],
      ],
    },
    chart: {
      label:
        "A bar chart: how students come to the campus. Walk 45 percent, bus 30, cycle 20, car 5.",
      draw: [
        line(60, 340, 650, 340),
        text(355, 20, "How students come (%)"),
        ways.map(([name, share], i) => {
          const x = 90 + i * 145;
          const part = i === 0 ? "most" : i === 3 ? "least" : "middle";
          return [
            path(`M${x} 340V${340 - share * 5}h90V340`, {
              part,
              tone: i === 0 ? "action" : "ink",
            }),
            text(x + 45, 340 - share * 5 - 26, String(share), { part }),
            text(x + 45, 374, name, { part }),
          ];
        }),
      ],
    },
    shape: {
      label:
        "A paragraph as lines of text. The first line is the topic sentence, the middle lines are the support, and the last line is the closing sentence.",
      draw: [
        path("M20 30h360v360h-360z"),
        bar(80, 80, 270, 14, { part: "topic", tone: "action" }),
        [130, 170, 210, 250, 290].map((y) =>
          bar(50, y, 300, 7, { part: "body" }),
        ),
        bar(50, 340, 240, 14, { part: "close", tone: "action" }),
        text(410, 80, "topic sentence", { at: "start", part: "topic" }),
        text(410, 194, "support:", { at: "start", part: "body" }),
        text(410, 230, "facts, examples", { at: "start", part: "body" }),
        text(410, 340, "closing sentence", { at: "start", part: "close" }),
      ],
    },
    write: {
      steps: [
        "EDNA: exposition, description, narration, argumentation",
        "Each: its purpose, how it is built, a short example",
        "Paragraph: topic sentence, support, closing sentence",
        "Chart: what it shows, the most and the least, comparisons",
        "One idea in one paragraph, with joining words",
      ],
    },
  },
  scenes: [
    {
      id: "modes",
      title: "One flood, four texts",
      lines: [
        {
          say: "Last summer a flood came to a village. Four people write about it, and they write four different texts.",
          cue: "modes",
        },
        {
          say: "A girl tells what happened to her family that night. That is narration.",
          cue: "modes:n",
        },
        {
          say: "A photographer writes how the village looked. That is description.",
          cue: "modes:d",
        },
        {
          say: "An engineer explains why the river rises every year. That is exposition: it makes something clear.",
          cue: "modes:e",
        },
        {
          say: "And a teacher wants to convince us that a dam has to be built. That is argumentation.",
          cue: "modes:a",
        },
        {
          say: "Take the first letters, and you get the name Edna. Exposition, description, narration, argumentation.",
          text: "Take the first letters, and you get the name EDNA: exposition, description, narration, argumentation.",
          cue: "modes:e,d,n,a",
        },
      ],
      stop: {
        question:
          "A text tells you step by step how to change the oil of a motorbike. Which mode is it?",
        choices: ["Narration", "Exposition", "Description", "Argumentation"],
        answer: 1,
        because:
          "It explains how something is done. It has an order in time, like a story, but it is not about one thing that once happened to somebody.",
      },
    },
    {
      id: "tell",
      title: "Narration and description",
      lines: [
        {
          say: "Narration follows time. First came the rain, then the water in the house, then we climbed on the roof.",
          cue: "time:1,2,3,4",
        },
        {
          say: "Use the past tense, and words that show the order: at first, by noon, then, at last.",
          cue: "time:words",
        },
        {
          say: "Description follows space. Go from far to near: the trees, the house in the water, the boat in front of us.",
          cue: "scene:far,middle,near",
        },
        {
          say: "Use your senses and exact words. Brown water up to the windows says more than a bad flood.",
          cue: "scene:middle,water",
        },
      ],
    },
    {
      id: "explain",
      title: "Exposition, and how to describe a chart",
      lines: [
        {
          say: "Exposition gives facts, and no feelings. It explains by steps, by cause and effect, by comparison, by example or by definition.",
          cue: "ways:5",
        },
        {
          say: "Many exams give you a chart. That is exposition too. Begin with what the chart shows.",
          cue: "chart",
        },
        {
          say: "Then the biggest and the smallest. Almost half of the students walk, and only a few come by car.",
          cue: "chart:most,least",
        },
        {
          say: "Then compare. More students take the bus than a bicycle. Don't list every number, and don't invent reasons.",
          cue: "chart:middle",
        },
      ],
      stop: {
        question: "Which sentence opens a paragraph about this chart best?",
        choices: [
          "Walking is healthy and costs nothing.",
          "30 percent of the students take the bus.",
          "The chart has four bars and some numbers.",
          "Most students come to the campus without a car.",
        ],
        answer: 3,
        because:
          "It says the main point of the whole chart. The bus is only a detail, health is not in the chart, and nobody needs to hear how many bars there are.",
      },
    },
    {
      id: "shape",
      title: "The shape of a paragraph",
      lines: [
        {
          say: "Every mode is written in paragraphs. The topic sentence says what the paragraph is about, and what you want to say of it.",
          cue: "shape:topic",
        },
        {
          say: "The supporting sentences prove it, with facts, reasons and examples.",
          cue: "shape:body",
        },
        {
          say: "The closing sentence says the main idea again in other words, and adds nothing new.",
          cue: "shape:close",
        },
        {
          say: "One paragraph has one idea. That is unity. And each sentence leads to the next. That is coherence.",
          cue: "shape:topic,body,close",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "For the four modes, write the purpose of each, how it is built, and two lines as an example.",
          cue: "write:2",
        },
        {
          say: "Use one subject for all four examples, like our flood. Then the difference is easy to see.",
          cue: "write:2",
        },
        {
          say: "For a paragraph: a topic sentence, the support, and a closing sentence. Underline the first one if they ask for it.",
          cue: "write:3",
        },
        {
          say: "For a chart: what it shows, the most and the least, and then two comparisons.",
          cue: "write:4",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [line1, mode, why] = rand.of([
      [
        "The old clock stood in the corner, dark and dusty, and smelled of oil.",
        "Description",
        "Nothing happens. You see and smell a thing.",
      ],
      [
        "We missed the last bus, so we walked home through the rain and sang.",
        "Narration",
        "Things happen one after another to somebody.",
      ],
      [
        "Iron rusts when water and oxygen reach its surface.",
        "Exposition",
        "It explains a fact, and takes no side.",
      ],
      [
        "The hall has to stay open at night, because students without a quiet room need it.",
        "Argumentation",
        "It takes a side and gives a reason, to convince you.",
      ],
    ]);
    const all = ["Description", "Narration", "Exposition", "Argumentation"];
    const now = rand.of([48, 60, 72]);
    const times = rand.of([2, 3, 4]);
    return [
      choice(
        rand,
        `Which mode is it? **${line1}**`,
        [mode, ...all.filter((one) => one !== mode)],
        why,
      ),
      sort(
        rand,
        "Four texts about one bridge. Which mode?",
        {
          Narration: ["The day we crossed it for the first time"],
          Description: ["Its red towers in the morning fog"],
          Exposition: ["How its cables carry the load"],
          Argumentation: ["Why trucks should pay more to cross it"],
        },
        "A day in the past, a picture, an explanation, and an opinion with a reason.",
      ),
      order(
        rand,
        "Build a paragraph. Put the sentences in order.",
        [
          "Our canteen wastes a lot of food every day.",
          "At lunch, for example, half of the rice comes back on the plates.",
          "In the evening, that rice and the food that was not sold go into the bin.",
          "So from noon to night, good food is thrown away.",
        ],
        "The topic sentence comes first. The support follows the day: lunch, then evening. The closing sentence says the main idea again.",
      ),
      sort(
        rand,
        "Topic sentence, support, or closing sentence? All are from one paragraph.",
        {
          "Topic sentence": ["Cycling is the best way to reach our campus."],
          Support: [
            "A bicycle needs no fuel.",
            "It passes the traffic at the main gate.",
          ],
          "Closing sentence": [
            "For all these reasons, a bicycle is hard to beat here.",
          ],
        },
        "The topic sentence makes a claim that needs support. The closing sentence looks back at the reasons.",
      ),
      number(
        `In a table, ${now} percent of young people read news on a phone, and ${now / times} percent of old people. You write: young people do it ___ times as often. Which number belongs in the gap?`,
        times,
        "times",
        `$${now}/${now / times} = ${times}$. A comparison like this tells more than the two numbers one after the other.`,
        1,
      ),
      choice(
        rand,
        "Which sentence does **not** belong in a paragraph that describes a chart of rainfall?",
        [
          "I love the rain because it reminds me of home.",
          "July is the wettest month of the year.",
          "From November to February there is almost no rain.",
          "June gets twice as much rain as May.",
        ],
        "A feeling is not in the chart. The others name the most, the least, and a comparison.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "What do the letters E, D, N, A stand for in writing? Explain each with a short example on **one** subject.",
      guide: [
        [
          1,
          "They are the four modes of discourse: exposition, description, narration, argumentation",
        ],
        [
          1,
          "Exposition explains with facts. A fair: how the stalls are given to the clubs",
        ],
        [
          1,
          "Description paints a picture for the senses. The fair: coloured lights, the smell of hot oil, loud drums",
        ],
        [
          1,
          "Narration tells events in the order of time. The fair: we came, got lost in the crowd, and met again at the gate",
        ],
        [
          1,
          "Argumentation convinces with reasons. The fair: it should last a week, because the clubs live on what they earn there",
        ],
        [1, "The difference in one line, such as the purpose of each"],
      ],
    }),
    (rand) => {
      const [a, b, c] = rand.of([
        [48, 24, 12],
        [56, 28, 10],
        [54, 27, 9],
      ]);
      const rest = 100 - a - b - c;
      return {
        ask: `A survey asked students where they study in the evening: in their room ${a}%, in the library ${b}%, in an empty classroom ${c}%, elsewhere ${rest}%. Describe the results in one paragraph with a title. Underline the topic sentence.`,
        guide: [
          [1, "A title, such as: Where students study in the evening"],
          [
            2,
            "A topic sentence with the main point, underlined, such as: In the evening, more students study in their own room than in any other place",
          ],
          [
            2,
            `The most and the least: the room leads with ${a}%, and the smallest share is ${Math.min(c, rest)}% (${c < rest ? "an empty classroom" : "elsewhere"})`,
          ],
          [
            2,
            `Comparisons: twice as many students choose their room as the library (${a}% against ${b}%), and the two together make ${a + b}%`,
          ],
          [
            1,
            "A closing sentence that says the main point again, with nothing that the survey does not tell",
          ],
        ],
      };
    },
  ],
  past: {
    test: [
      "e5aa472c-5398-4c00-94a9-7fbbe13f1f19",
      "29de0554-08a5-4d1f-a49a-f7a072ea1793",
    ],
    final: [
      "031fe5aa-a4d4-4e39-8d26-f9924102ec49",
      "1a283d7d-bb92-4165-b4e8-edad02a2122a",
      "48089d7d-f643-40fd-8272-ed6453e0b9bc",
      "337b08d0-8272-4659-9172-141f5942f37f",
      "53cc6657-44b8-4447-b8d2-f2a60ac75a0c",
      "1a871de2-c456-4004-8cf6-8d2e8e3b8545",
    ],
  },
};
export default lesson;
