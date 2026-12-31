import { arrow, box, line, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { paper, writing } from "./parts-hum1227-c";

/** Plans of short essays: a thesis, and what each paragraph starts with. */
const plans = [
  {
    topic: "solar panels on the roofs of a campus",
    thesis:
      "Our campus should put solar panels on its roofs, because they save money, keep laboratories running and teach students.",
    first: "The first gain is a smaller electricity bill.",
    second:
      "Panels with batteries also keep a laboratory alive in a power cut.",
    last: "In short, a roof that earns, protects and teaches is better than an empty one.",
    fact: "The campus has nineteen buildings.",
    plan: "This essay is about solar panels on roofs.",
    wide: "Solar energy is an interesting subject that everybody should think about.",
    off: "Wind turbines are also used in many coastal countries.",
  },
  {
    topic: "bicycles for students",
    thesis:
      "The university should lend bicycles to its students, because they cost little, need no fuel and keep the roads free.",
    first: "To begin with, a bicycle is cheap to buy and to repair.",
    second: "Bicycles also use no fuel at all.",
    last: "To sum up, a small fleet of bicycles would serve both students and the city.",
    fact: "The main gate is two kilometres from the station.",
    plan: "This essay is about bicycles on the campus.",
    wide: "Transport is an important part of the life of all people today.",
    off: "The first motor cars were built in the nineteenth century.",
  },
  {
    topic: "longer library hours",
    thesis:
      "The library should stay open until midnight, because students need a quiet place, a steady connection and shared books.",
    first: "First of all, a crowded hall is seldom quiet in the evening.",
    second: "The library also offers a connection that does not fail.",
    last: "For all these reasons, four more hours would change how students learn.",
    fact: "The library was opened in the year the hall was built.",
    plan: "This essay is about the library and its hours.",
    wide: "Libraries are very useful places, and reading is a good habit.",
    off: "Some students like to play football in the evening.",
  },
];

const lesson: Lesson = {
  id: "essay-structure",
  course: "Hum 1227",
  title: "Building an essay: introduction, body, conclusion",
  topics: ["Essay/Paragraph Writing: The Modes of Discourse-Exposition"],
  asked:
    "In four of the ten finals we have: paragraph against essay (4 marks), topic sentence against thesis statement (3 to 4), an introduction (3) and once a whole essay. Class tests ask it too.",
  recap: "write",
  stages: {
    essay: {
      label:
        "The shape of an essay. The introduction is a funnel that narrows to the thesis. Three equal blocks are the body. The conclusion widens again.",
      draw: [
        path("M30 -4H390L290 84H130Z", { part: "intro" }),
        text(210, 22, "introduction", { part: "intro" }),
        box(110, 92, 200, 44, "thesis", { part: "thesis", tone: "action" }),
        [0, 1, 2].map((i) =>
          box(70, 150 + i * 58, 280, 46, `body ${i + 1}`, {
            part: `body body${i + 1}`,
          }),
        ),
        path("M130 330H290L390 416H30Z", { part: "end" }),
        text(210, 382, "conclusion", { part: "end" }),
        text(430, 24, "wide to narrow", {
          part: "intro",
          at: "start",
          small: true,
        }),
        text(430, 114, "your answer", {
          part: "thesis",
          tone: "action",
          at: "start",
          small: true,
        }),
        text(430, 231, "one idea each", {
          part: "body",
          at: "start",
          small: true,
        }),
        text(430, 382, "narrow to wide", {
          part: "end",
          at: "start",
          small: true,
        }),
      ],
    },
    thesis: {
      label:
        "A thesis statement is put together from three boxes: the topic, roofs of the campus. The claim, should carry solar panels. The reasons: money, labs, learning.",
      draw: [
        text(20, 24, "topic", { part: "topic", at: "start", small: true }),
        box(20, 46, 300, 70, "campus roofs", { part: "topic" }),
        text(360, 24, "claim", {
          part: "claim",
          tone: "action",
          at: "start",
          small: true,
        }),
        box(360, 46, 300, 70, "need solar panels", {
          part: "claim",
          tone: "action",
        }),
        text(20, 190, "reasons", { part: "reasons", at: "start", small: true }),
        box(20, 212, 186, 70, "money", { part: "reasons r1" }),
        box(247, 212, 186, 70, "labs", { part: "reasons r2" }),
        box(474, 212, 186, 70, "learning", { part: "reasons r3" }),
        arrow(113, 286, 113, 344, { part: "plan" }),
        arrow(340, 286, 340, 344, { part: "plan" }),
        arrow(567, 286, 567, 344, { part: "plan" }),
        text(113, 372, "body 1", { part: "plan" }),
        text(340, 372, "body 2", { part: "plan" }),
        text(567, 372, "body 3", { part: "plan" }),
      ],
    },
    linkers: {
      head: ["To say", "Use"],
      rows: [
        ["one more point", "in addition, moreover"],
        ["the other side", "however, on the other hand"],
        ["a result", "therefore, as a result"],
        ["an example", "for instance, such as"],
        ["the end", "in short, to sum up"],
      ],
    },
    twins: {
      label:
        "A paragraph beside an essay. The topic sentence matches the introduction, the supporting sentences match the body paragraphs, and the concluding sentence matches the conclusion.",
      draw: [
        paper(20, 60, 220, 250),
        writing(40, 104, [150], { part: "top", tone: "action" }),
        writing(40, 134, [176, 170, 176, 164, 176, 172, 168], { part: "mid" }),
        writing(40, 248, [120], { part: "low", tone: "action" }),
        text(130, 350, "paragraph", { part: "top mid low" }),
        paper(400, -4, 260, 364),
        writing(424, 40, [210, 214, 160], { part: "top", tone: "action" }),
        [0, 1, 2].map((i) =>
          writing(424, 106 + i * 62, [210, 214, 206], { part: "mid" }),
        ),
        writing(424, 306, [210, 150], { part: "low", tone: "action" }),
        text(530, 396, "essay", { part: "top mid low" }),
        line(256, 104, 384, 54, {
          part: "top",
          tone: "action",
          dashed: true,
        }),
        line(256, 176, 384, 182, { part: "mid", dashed: true }),
        line(256, 248, 384, 312, {
          part: "low",
          tone: "action",
          dashed: true,
        }),
      ],
    },
    apart: {
      head: ["", "Topic line", "Thesis"],
      rows: [
        ["Rules", "a paragraph", "the essay"],
        ["Stands", "mostly first", "end of intro"],
        ["Says", "one idea", "all reasons"],
        ["Number", "several", "only one"],
        ["Both", "name a topic", "make a claim"],
      ],
    },
    write: {
      steps: [
        "Thesis first: topic, claim, reasons",
        "Introduction: general, background, thesis",
        "Body: topic sentence, reason, example, link",
        "Conclusion: thesis in new words, last thought",
        "Compared with a paragraph: same three parts, but larger",
      ],
    },
  },
  scenes: [
    {
      id: "shape",
      title: "The shape of an essay",
      lines: [
        {
          say: "Think of a guide in an unknown town. First he shows the whole map, then he walks street by street, and at the end he looks back.",
          cue: "essay",
        },
        {
          say: "An essay does the same. The introduction starts wide, with something that everybody knows.",
          cue: "essay:intro",
        },
        {
          say: "Then it gets narrower, until one sentence gives your answer. That sentence is the thesis statement.",
          cue: "essay:intro,thesis",
        },
        {
          say: "Each paragraph of the body takes one reason from the thesis, and nothing else.",
          cue: "essay:body",
        },
        {
          say: "The conclusion says the thesis again in new words, and opens up to what it means for the reader. It brings no new reason.",
          cue: "essay:end",
        },
      ],
    },
    {
      id: "thesis",
      title: "The sentence that holds it",
      lines: [
        {
          say: "Write the thesis before anything else. It names the topic, and makes a claim about it.",
          cue: "thesis:topic,claim",
        },
        {
          say: "Then it gives the reasons, in short. Here they are money, laboratories and learning.",
          cue: "thesis:reasons",
        },
        {
          say: "Now the plan is ready. Every reason becomes one body paragraph, in the same order.",
          cue: "thesis:reasons,plan",
        },
        {
          say: "Three things are no thesis: a plain fact, a wide remark, and a sentence like this essay is about solar panels.",
          cue: "thesis:topic",
        },
      ],
      stop: {
        question: "Which of these can be the thesis of an essay?",
        choices: [
          "This essay will discuss mobile phones in class.",
          "Many students own a mobile phone.",
          "Phones should stay out of class, because they distract and invite copying.",
          "Mobile phones are a very important topic.",
        ],
        answer: 2,
        because:
          "It makes a claim that one can doubt, and names two reasons. The others announce, state a fact or stay vague, so they leave nothing to show.",
      },
    },
    {
      id: "body",
      title: "Inside the body",
      lines: [
        {
          say: "A body paragraph begins with its topic sentence. Then come the reason, an example, and a last sentence that ties it to the thesis.",
          cue: "essay:body1",
        },
        {
          say: "A new reason needs a new paragraph. So each paragraph keeps its unity: everything in it serves one idea.",
          cue: "essay:body",
        },
        {
          say: "An essay needs coherence between its paragraphs too: one has to lead to the next. Linking words show the reader how.",
          cue: "linkers:3",
        },
        {
          say: "Choose the link by its meaning. However turns around, therefore gives a result, and moreover adds something.",
          cue: "linkers",
        },
      ],
      stop: {
        question:
          "Panels are dear to buy. ___, they pay for themselves after some years. Which word fits?",
        say: "Panels are dear to buy. Something, they pay for themselves after some years. Which word fits at the start?",
        choices: ["Therefore", "However", "Moreover", "For instance"],
        answer: 1,
        because:
          "The second sentence turns against the first: dear at first, but cheap in the end. Only however shows such a turn.",
      },
    },
    {
      id: "twins",
      title: "Paragraph and essay",
      lines: [
        {
          say: "Put a paragraph beside an essay, and you see the same plan twice. The topic sentence does the work of the introduction.",
          cue: "twins:top",
        },
        {
          say: "Supporting sentences grow into body paragraphs. The concluding sentence grows into a conclusion.",
          cue: "twins:mid,low",
        },
        {
          say: "The difference is size. A paragraph treats one idea in a few sentences, and an essay joins several ideas under one thesis.",
          cue: "twins",
        },
        {
          say: "So a topic sentence rules over one paragraph. A thesis statement rules over the whole essay.",
          cue: "apart:4",
        },
        {
          say: "They are alike in one thing. Both name a topic, and both say what will be shown about it.",
          cue: "apart:5",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Spend the first minutes on the thesis. Topic, claim, reasons.",
          cue: "write:1",
        },
        {
          say: "Lead the reader to it in the introduction, and underline it when the question asks for that.",
          cue: "write:2",
        },
        {
          say: "Give every body paragraph a topic sentence, a reason and an example. Then close with the thesis in new words.",
          cue: "write:4",
        },
        {
          say: "To compare a paragraph with an essay, name the shared parts first, and then size, ideas and the ruling sentence.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const plan = rand.of(plans);
    const other = rand.of(plans.filter((one) => one !== plan));
    const total = rand.of([300, 350, 400, 450]);
    const ends = rand.of([40, 50, 60]);
    const each = (total - 2 * ends) / 3;
    const [word, before, after, why] = rand.of([
      [
        "however",
        "The machine is fast.",
        "it is hard to repair.",
        "The second sentence limits the first, so the link has to turn around.",
      ],
      [
        "therefore",
        "The bridge has a deep crack.",
        "it was closed to all traffic yesterday.",
        "The second sentence is the result of the first.",
      ],
      [
        "for instance",
        "Some materials get weaker when they are hot.",
        "aluminium loses much of its strength at 300 °C.",
        "The second sentence is one case of what the first says in general.",
      ],
      [
        "moreover",
        "The new pump uses less power.",
        "it comes with a longer guarantee.",
        "The second sentence adds one more good point to the first.",
      ],
    ] as const);
    return [
      choice(
        rand,
        `Which sentence is the best thesis statement for an essay on ${plan.topic}?`,
        [plan.thesis, plan.fact, plan.plan, plan.wide],
        "A thesis makes a claim and gives its reasons. A fact, an announcement or a wide remark leaves nothing to show.",
      ),
      sort(
        rand,
        `In which part of the essay on ${plan.topic} does each sentence belong?`,
        {
          Introduction: [plan.thesis],
          Body: [plan.first, plan.second],
          Conclusion: [plan.last],
        },
        "The thesis closes the introduction. A sentence that opens one reason belongs to the body. Words like in short or to sum up announce the conclusion.",
      ),
      order(
        rand,
        "Put the parts of an introduction and of the first body paragraph in the order in which a reader should meet them.",
        [
          "A general remark that leads to the topic",
          "Some background, closer to the topic",
          "The thesis statement",
          "The topic sentence of the first reason",
          "An example for that reason",
        ],
        "The introduction goes from wide to narrow and ends with the thesis. Then the body opens with a topic sentence and supports it.",
      ),
      number(
        `You plan an essay of ${total} words with three equal body paragraphs. Introduction and conclusion get ${ends} words each. About how many words does one body paragraph get?`,
        each,
        "words",
        `$${total} - 2 \\times ${ends} = ${total - 2 * ends}$ words are left for the body. Divided by 3 this is about ${Math.round(each)}.`,
        3,
      ),
      choice(
        rand,
        `A body paragraph starts with: "${other.first}" Which sentence breaks its unity?`,
        [other.off, ...bodyOf(other.topic)],
        "Unity means that every sentence serves the topic sentence. This one brings up something else.",
      ),
      choice(
        rand,
        `"${before} ___, ${after}" Which link fits?`,
        [
          word,
          ...["however", "therefore", "for instance", "moreover"].filter(
            (one) => one !== word,
          ),
        ],
        why,
      ),
      sort(
        rand,
        "Topic sentence, thesis statement, or both?",
        {
          "Topic sentence": [
            "Rules over a single paragraph",
            "There can be five of them in one essay",
          ],
          "Thesis statement": [
            "Rules over the whole essay",
            "Mostly the last sentence of the introduction",
          ],
          Both: ["Names a topic and says something about it"],
        },
        "The two do the same work, one for a paragraph and one for the essay.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "In which ways are a paragraph and an essay alike, and in which ways do they differ?",
      guide: [
        [
          1,
          "Alike: both have a beginning, a middle and an end. The topic sentence matches the introduction, supporting sentences the body, the concluding sentence the conclusion",
        ],
        [
          1,
          "Alike: both need unity (one ruling idea) and coherence (a clear order with links)",
        ],
        [
          1,
          "Different: a paragraph develops one idea in a few sentences. An essay joins several ideas, each in a paragraph of its own",
        ],
        [
          1,
          "Different: a topic sentence rules over a paragraph, a thesis statement over the essay. A table or a small drawing makes it clear",
        ],
      ],
    }),
    (rand) => {
      const { topic, thesis } = rand.of(plans);
      return {
        ask: `Write the introduction of an essay on ${topic}. Underline the thesis statement, and say in one sentence what makes it a thesis.`,
        guide: [
          [
            1,
            "Starts with a general remark and leads step by step to the topic, in three to five sentences",
          ],
          [
            1,
            `Ends with an underlined thesis: a claim with its reasons, such as "${thesis}"`,
          ],
          [
            1,
            "Says why: it makes a claim that the body has to show, and names the points of the body. It is neither a fact nor an announcement",
          ],
        ],
      };
    },
  ],
  past: {
    test: [
      "c1e8e3ec-5181-42d9-a2b1-eb5969f821e7",
      "a1c7cf01-a0a3-4faf-a135-618de7ef83ae",
    ],
    final: [
      "d2a3dc14-06fe-4e05-b09a-486388022d83",
      "36df2e72-19b3-46d3-932e-ae86fc99cea5",
      "f286764e-bfd8-444d-a5a8-30642d68cfdc",
      "56d261e4-79be-4d24-9627-b0c9bff40795",
      "80a0bfb4-44ce-4dce-9e9f-aa1ef94c9159",
    ],
  },
};
export default lesson;

/** Sentences that do belong to the first body paragraph of a plan. */
function bodyOf(topic: string) {
  if (topic.startsWith("solar"))
    return [
      "The sun gives the energy for free, so only the panels cost money.",
      "At noon they can feed the fans of a whole building.",
      "After some years the savings are larger than the price.",
    ];
  if (topic.startsWith("bicycles"))
    return [
      "One set of simple tools is enough for most repairs.",
      "A new tyre costs less than a few bus tickets.",
      "Even an old one can be made to run again.",
    ];
  return [
    "Six people often share a room, and somebody always talks.",
    "Music from the next door comes through the thin wall.",
    "In a reading room, silence is a rule for everybody.",
  ];
}
