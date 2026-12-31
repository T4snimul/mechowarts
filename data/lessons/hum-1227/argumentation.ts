import { arrow, box, line, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { page } from "./parts-hum1227-c";

const debates = [
  {
    claim: "Morning classes should start at nine and not at eight.",
    reason: "Students who sleep enough can follow a lecture better.",
    evidence: "In our count, 41 of 60 students came late to the first class.",
    counter: "Some say that a late start leaves no time for laboratories.",
    fact: "Most classes at the university last fifty minutes.",
    taste: "I like quiet mornings with a cup of tea.",
  },
  {
    claim: "Every hall should have a room for repairing things.",
    reason: "Repairing teaches more than reading about a machine.",
    evidence: "In one test month, students repaired 23 fans in such a room.",
    counter: "Others fear that tools would soon be lost or broken.",
    fact: "A table fan has a small induction motor.",
    taste: "Old radios look nicer than new ones.",
  },
  {
    claim: "Plastic cups should be banned from the canteen.",
    reason: "Cups that are washed make no waste.",
    evidence: "On one day we counted 380 cups in the bins of the canteen.",
    counter: "The owner may answer that washing needs water and staff.",
    fact: "Many cups are made of polystyrene.",
    taste: "Tea tastes best in a glass.",
  },
];

const answers = [
  {
    against:
      "Somebody writes: electric rickshaws use more energy than petrol taxis for each kilometre.",
    wrong:
      "Measurements show the opposite. A light electric vehicle needs far less energy for a kilometre.",
    partly:
      "This may hold for an overloaded one with an old battery, but not for the usual rickshaw.",
    weaker:
      "Even if some energy is lost, clean air in narrow streets matters more to the people who live there.",
  },
  {
    against: "Somebody writes: online classes save every student money.",
    wrong:
      "The bills show the opposite. Data packs and a better phone cost each student more than the bus did.",
    partly:
      "That is true for those who live far away. Those in the halls next to the campus pay no fares, so they save nothing.",
    weaker:
      "It does save money. But a laboratory can't be learned on a screen, and that loss is larger.",
  },
] as const;

const lesson: Lesson = {
  id: "argumentation",
  course: "Hum 1227",
  title: "Arguing in writing: claim, reasons, refutation",
  topics: ["Argumentation (EDNA)"],
  asked:
    "In four of the ten finals we have, all before 2021: agree or disagree, with reasons, for 6 to 12 marks. The class tests of 2023, 2024 and 2025 asked it too: discuss both views, and how to refute.",
  recap: "write",
  stages: {
    house: {
      label:
        "An argument drawn as a house. The roof is the claim. Three pillars are reasons. The ground under them is evidence. From the right, a counterclaim pushes against the roof.",
      draw: [
        path("M40 104L250 -4L460 104Z", { part: "claim", tone: "action" }),
        text(250, 70, "claim", { part: "claim", tone: "action" }),
        [0, 1, 2].map((i) =>
          box(60 + i * 135, 112, 110, 188, ["reason", String(i + 1)], {
            part: `reasons r${i + 1}`,
          }),
        ),
        box(20, 308, 460, 70, "evidence", { part: "evidence" }),
        arrow(664, 50, 392, 50, { part: "counter", dashed: true }),
        text(570, 18, "counterclaim", { part: "counter", small: true }),
        path("M500 90h100v56q0 44 -50 66q-50 -22 -50 -66z", {
          part: "refute",
          tone: "action",
        }),
        text(550, 246, "refutation", {
          part: "refute",
          tone: "action",
          small: true,
        }),
      ],
    },
    link: {
      label:
        "Two boxes with an arrow. Evidence: forty one of sixty came late. Claim: start at nine. Over the arrow stands the reason: tired students learn less.",
      draw: [
        box(10, 210, 250, 120, ["41 of 60", "came late"], {
          part: "evidence",
        }),
        box(420, 210, 250, 120, ["start", "at nine"], {
          part: "claim",
          tone: "action",
        }),
        arrow(268, 270, 412, 270, { part: "evidence claim reason" }),
        line(340, 158, 340, 258, { part: "reason", dashed: true }),
        box(150, 50, 380, 104, ["tired students", "learn less"], {
          part: "reason",
        }),
        text(135, 366, "evidence", { part: "evidence" }),
        text(545, 366, "claim", { part: "claim", tone: "action" }),
        text(340, 20, "reason", { part: "reason" }),
      ],
    },
    refute: {
      head: ["You say", "Then show"],
      rows: [
        ["It is wrong", "the facts behind it are false or misleading"],
        ["It is partly right", "where it holds, and where it stops"],
        ["It is right, but weaker", "that your own points weigh more"],
      ],
    },
    tasks: {
      head: ["The question says", "So you"],
      rows: [
        ["To what extent do you agree?", "take a side, and refute the other"],
        [
          "Discuss both views and give your opinion",
          "give each view its paragraph, then yours",
        ],
        [
          "Advantages and disadvantages",
          "show both, and weigh them at the end",
        ],
      ],
    },
    page: {
      label:
        "A page with five blocks: introduction with the claim, reason one, reason two, the other side with its refutation, and the conclusion.",
      draw: page([
        {
          part: "intro",
          name: "claim",
          y: 30,
          lengths: [290, 294, 180],
          tone: "action",
        },
        {
          part: "one",
          name: "strong reason",
          y: 98,
          lengths: [290, 294, 282, 200],
        },
        {
          part: "two",
          name: "best reason",
          y: 178,
          lengths: [290, 294, 288, 160],
        },
        {
          part: "other",
          name: "other side",
          y: 258,
          lengths: [290, 286],
          nameY: 256,
        },
        {
          part: "refute",
          name: "refutation",
          y: 286,
          lengths: [294, 200],
          nameY: 300,
          tone: "action",
        },
        { part: "end", name: "conclusion", y: 350, lengths: [290, 294, 150] },
      ]),
    },
    write: {
      steps: [
        "Underline what the question wants",
        "Claim: one sentence that can be doubted",
        "Two or three reasons, each with evidence",
        "The strongest point of the other side, refuted",
        "Claim again, in new words",
      ],
    },
  },
  scenes: [
    {
      id: "house",
      title: "An argument is a house",
      lines: [
        {
          say: "Exposition explains, description paints, narration tells a story. Argumentation wants more: the reader should change his mind.",
          cue: "house",
        },
        {
          say: "On top stands the claim. It is what you want the reader to believe, and somebody must be able to doubt it.",
          cue: "house:claim",
        },
        {
          say: "Reasons carry it. Each one answers the question why.",
          cue: "house:claim,reasons",
        },
        {
          say: "And under every reason lies evidence: numbers, examples, or what experts found. Without it, the house stands on air.",
          cue: "house:reasons,evidence",
        },
        {
          say: "The other side will push. Its strongest point is the counterclaim, and your answer to it is the refutation.",
          cue: "house:claim,counter,refute",
        },
      ],
    },
    {
      id: "link",
      title: "From evidence to claim",
      lines: [
        {
          say: "Say you want classes to start at nine. You count at the door, and forty one of sixty students come late.",
          text: "Say you want classes to start at nine. You count at the door, and 41 of 60 students come late.",
          cue: "link:evidence",
        },
        {
          say: "The number alone proves nothing. They may just be lazy.",
          cue: "link:evidence,claim",
        },
        {
          say: "So write the reason that joins them: students who are short of sleep learn less.",
          cue: "link:reason",
        },
        {
          say: "Good evidence fits the point, comes from many cases, and can be checked. My cousin says so does not count.",
          cue: "house:evidence",
        },
      ],
      stop: {
        question: "Which of these is a claim that one can argue about?",
        choices: [
          "The canteen opens at seven.",
          "I don't like the canteen.",
          "The canteen has forty tables.",
          "The canteen should open until midnight.",
        ],
        answer: 3,
        because:
          "People can disagree with it, and reasons can support it. Opening hours and tables are facts, and liking is a matter of taste.",
      },
    },
    {
      id: "refute",
      title: "Three ways to refute",
      lines: [
        {
          say: "Why name the other side at all? Because the reader thinks of it anyway. A writer who hides it looks unsure.",
          cue: "house:counter",
        },
        {
          say: "First way: show that the point is wrong, because its facts are false or misleading.",
          cue: "refute:1",
        },
        {
          say: "Second way: admit that it is partly right, and show where it stops being true.",
          cue: "refute:2",
        },
        {
          say: "Third way: accept the point, and show that yours weighs more.",
          cue: "refute:3",
        },
        {
          say: "Stay fair and polite. Attack the point, never the person who makes it.",
          cue: "house:refute",
        },
      ],
      stop: {
        question:
          "A bridge costs a lot, that is true. But the lives it saves are worth more. Which way of refuting is this?",
        choices: [
          "The point is right, but weaker",
          "The point is wrong",
          "The point is partly right",
          "It is no refutation",
        ],
        answer: 0,
        because:
          "The cost is accepted completely. Then a heavier point is put on the other side of the scale.",
      },
    },
    {
      id: "page",
      title: "On the page",
      lines: [
        {
          say: "Read the question twice. Agree or disagree wants one side. Discuss both views wants a fair paragraph for each.",
          cue: "tasks:2",
        },
        {
          say: "The introduction leads to the claim. Each reason gets its own paragraph, with its evidence.",
          cue: "page:intro,one,two",
        },
        {
          say: "Keep your best reason for last, because readers remember it best.",
          cue: "page:two",
        },
        {
          say: "Then give the other side its say, and answer it at once in the same paragraph.",
          cue: "page:other,refute",
        },
        {
          say: "Close with your claim in new words. In a short answer of one paragraph, each of these is just one or two sentences.",
          cue: "page:end",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "First find out what the question wants, and decide your side before you write.",
          cue: "write:1",
        },
        {
          say: "State the claim in one sentence. Support it with two or three reasons, each with an example or a number.",
          cue: "write:3",
        },
        {
          say: "Name the best point against you, and refute it in one of the three ways.",
          cue: "write:4",
        },
        {
          say: "End with the claim in new words, and count roughly whether you reached the number of words.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const one = rand.of(debates);
    const two = rand.of(debates.filter((other) => other !== one));
    const reply = rand.of(answers);
    const [way, text] = rand.of([
      ["The point is wrong", reply.wrong],
      ["The point is partly right", reply.partly],
      ["The point is right, but weaker", reply.weaker],
    ] as const);
    const asked = rand.of([40, 80, 120, 200]);
    const yes = (asked / 20) * rand.of([9, 12, 13, 14]);
    return [
      sort(
        rand,
        "What is each sentence in the argument?",
        {
          Claim: [one.claim],
          Reason: [one.reason],
          Evidence: [one.evidence],
          Counterclaim: [one.counter],
        },
        "The claim is what one should believe. The reason says why. The evidence can be counted or checked. The counterclaim comes from the other side.",
      ),
      choice(
        rand,
        "Which of these can carry an argumentative paragraph?",
        [two.claim, two.fact, two.taste],
        "A claim can be doubted and supported with reasons. A fact needs no argument, and about taste nobody can argue.",
      ),
      choice(
        rand,
        `${reply.against} You answer: "${text}" Which way of refuting do you use?`,
        [
          way,
          ...[
            "The point is wrong",
            "The point is partly right",
            "The point is right, but weaker",
          ].filter((name) => name !== way),
        ],
        "Look at what is left of the point: nothing, a part of it, or all of it with something heavier beside it.",
      ),
      order(
        rand,
        "Put the parts of an argumentative essay in order. The best reason comes last.",
        [
          "Introduction that ends with the claim",
          "A strong reason with its evidence",
          "The best reason with its evidence",
          "The point of the other side, and its refutation",
          "The claim again, in new words",
        ],
        "First what you want to show, then why, then the answer to the other side. The conclusion closes the circle.",
      ),
      number(
        `In a survey, ${yes} of ${asked} students want longer library hours. Your essay should give the share. How many percent is it?`,
        (100 * yes) / asked,
        "%",
        `$${yes}/${asked} \\times 100 = ${Math.round((100 * yes) / asked)}$%. Always write how many were asked too, so that the reader can judge the number.`,
        0.5,
      ),
      sort(
        rand,
        "Your claim: the campus needs more street lamps. Which evidence is good?",
        {
          Good: [
            "A map of all dark places, made at night",
            "The answers of 150 students to one clear question",
            "The accident list of the medical centre",
          ],
          Weak: [
            "A friend who says that everybody is afraid",
            "A photo of a dark street in another country",
          ],
        },
        "Good evidence fits the point, covers many cases and can be checked. One voice, or a place that has nothing to do with it, proves nothing.",
      ),
      choice(
        rand,
        "The question says: Discuss both views and give your own opinion. Which plan fits?",
        [
          "One paragraph for each view, then your own opinion with a reason",
          "Three paragraphs for your own view, and nothing on the other",
          "Both views, and an end that leaves the choice to the reader",
          "The history of the topic, and then one of the views",
        ],
        "The question has three parts: the first view, the second view, and yours. Whoever leaves one out loses its marks.",
      ),
    ];
  },
  written: [
    (rand) => {
      const topic = rand.of([
        "Some people think that every engineering student should learn a trade such as welding. Others think that this time is lost for theory.",
        "Some people want examinations with open books. Others say that only a closed book shows what somebody knows.",
        "Some people say that a city should first build cycle lanes. Others would rather build wider roads.",
      ]);
      return {
        ask: `${topic} Discuss both views and give your own opinion, in about 250 words.`,
        guide: [
          [
            2,
            "Introduction: leads to the topic in two or three sentences, and ends with your claim",
          ],
          [
            3,
            "First view in its own paragraph: topic sentence, reason, an example or number",
          ],
          [
            3,
            "Second view in its own paragraph, just as fair, with its best reason",
          ],
          [
            2,
            "Your side: a reason, and a refutation of the best point against it",
          ],
          [1, "Conclusion: the claim in new words, and no new reason"],
          [
            1,
            "Links between the paragraphs, correct grammar, and about the right number of words",
          ],
        ],
      };
    },
    () => ({
      ask: "What is refutation? Describe the ways of refuting an argument, with a short example for each.",
      guide: [
        [
          1,
          "Refutation answers the strongest point of the other side and shows why it does not defeat your claim",
        ],
        [
          1,
          "Show that it is wrong: its facts are false or misleading, with an example",
        ],
        [1, "Show that it is only partly right, with an example of its limit"],
        [
          1,
          "Accept it, and show that your own points weigh more, with an example",
        ],
      ],
    }),
  ],
  past: {
    test: [
      "3331efcb-aac9-4a62-97b1-3cdd3211ecd9",
      "c1e8e3ec-5181-42d9-a2b1-eb5969f821e7",
      "18306a65-5c1c-49ef-8708-aea918a95d01",
    ],
    final: [
      "33b5e7c1-4a4b-4d8f-9ab7-7bb3042bb630",
      "b6888ede-a56b-44d2-8dd2-6bc87a28cc87",
      "58c36557-dab4-427e-9dd7-f133c2179375",
      "81497b78-37f9-4c71-a75e-b19548fe9417",
    ],
  },
};
export default lesson;
