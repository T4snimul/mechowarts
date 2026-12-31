import { arrow, box, graph, path, placeIn, text } from "@/lib/lessons/draw";
import { choice, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { bar } from "./parts-hum1227-b";

const plot = {
  at: [60, 70, 570, 285] as [number, number, number, number],
  x: [0, 10] as [number, number],
  y: [0, 1.35] as [number, number],
};
const at = placeIn(plot);
/** Only the shape is meant: each review brings it back, and it fades slower. */
const reviews = [
  [0, 0.9],
  [2, 0.4],
  [5, 0.15],
];
const kept = (t: number) => {
  const [start, rate] = reviews.findLast(([from]) => t >= from)!;
  return Math.exp(-rate * (t - start) * 0.6);
};

const headings: [string, string, string[]][] = [
  [
    "Causes of rust",
    "Why does iron rust?",
    ["How long is this section?", "Is rust an interesting topic?"],
  ],
  [
    "How a refrigerator works",
    "How does it move heat out of a cold box?",
    ["Who owns a refrigerator?", "Have I read this before?"],
  ],
  [
    "Limits of solar power",
    "What stops us from using only solar power?",
    ["How many pictures are there?", "Do I like solar power?"],
  ],
];

const lesson: Lesson = {
  id: "sq3r",
  course: "Hum 1227",
  title: "The SQ3R technique",
  topics: ["SQ3R Technique"],
  asked:
    "In two of the ten finals we have and in the class test of 2020: discuss the whole method, for about 6 marks, or a short note on it.",
  recap: "write",
  stages: {
    loop: {
      label:
        "Survey leads to a frame with three boxes below each other: question, read and recite. An arrow leads from recite back to question, for the next section. After the frame comes review.",
      draw: [
        box(8, 165, 130, 80, "Survey", { part: "survey" }),
        arrow(142, 205, 206, 205, { part: "survey" }),
        path("M210 6h260v404h-260z", { part: "frame", dashed: true }),
        box(230, 26, 160, 76, "Question", { part: "question" }),
        arrow(310, 106, 310, 162, { part: "question" }),
        box(230, 166, 160, 76, "Read", { part: "read" }),
        arrow(310, 246, 310, 302, { part: "read" }),
        box(230, 306, 160, 76, "Recite", { part: "recite" }),
        path("M394 344H438V64H396M410 57L396 64L410 71", {
          part: "again",
          tone: "action",
        }),
        arrow(474, 205, 528, 205, { part: "review" }),
        box(532, 165, 140, 80, "Review", { part: "review" }),
        text(604, 290, "whole", { part: "review" }),
        text(604, 322, "chapter", { part: "review" }),
        text(74, 290, "whole", { part: "survey" }),
        text(74, 322, "chapter", { part: "survey" }),
      ],
    },
    letters: {
      head: ["Letter", "What you do"],
      rows: [
        ["S, survey", "look over the whole chapter"],
        ["Q, question", "turn a heading into a question"],
        ["R, read", "look for the answer"],
        ["R, recite", "say the answer from memory"],
        ["R, review", "go over all of it, again later"],
      ],
    },
    heading: {
      label:
        "A page with the heading Heat treatment of steel. An arrow leads from it to a box with two questions: why heat steel, and what changes.",
      draw: [
        path("M20 20h400v370h-400z", { part: "page" }),
        text(220, 62, "Heat treatment of steel", { part: "head" }),
        path("M50 110H390M50 140H390M50 170H390M50 200H300M50 350H390", {
          part: "text",
          tone: "soft",
        }),
        path("M50 235h200v84h-200z", { part: "extra", tone: "soft" }),
        text(150, 277, "figure", { part: "extra", tone: "soft" }),
        path("M424 62H550V124M541 111L550 126L559 111", {
          part: "ask",
          tone: "action",
        }),
        box(446, 132, 220, 130, ["Why heat it?", "What changes?"], {
          part: "ask",
          tone: "action",
        }),
      ],
    },
    recite: {
      label:
        "On the left a closed book. On the right a small card with three short notes, written from memory.",
      draw: [
        path("M50 110h190v240h-190z", { part: "book" }),
        path("M72 110v240", { part: "book" }),
        bar(100, 180, 110, 12, { part: "book" }),
        bar(100, 214, 80, 12, { part: "book" }),
        text(145, 74, "book closed", { part: "book" }),
        arrow(262, 230, 356, 230, { part: "card", tone: "action" }),
        path("M380 110h270v240h-270z", { part: "card", tone: "action" }),
        text(515, 74, "from memory", { part: "card", tone: "action" }),
        text(400, 160, "heat: soft", { at: "start", part: "card" }),
        text(400, 230, "cool fast: hard", { at: "start", part: "card" }),
        text(400, 300, "cool slowly: soft", { at: "start", part: "card" }),
      ],
    },
    memory: {
      label:
        "What is left in memory against time. Without review the curve falls fast. With two reviews it jumps back up each time and falls more slowly.",
      draw: [
        graph({
          ...plot,
          xName: "days",
          yName: "what you still know",
          curves: [
            {
              f: (t) => Math.exp(-0.54 * t),
              from: 0,
              part: "without",
              dashed: true,
            },
            ...[
              [0, 1.999],
              [2, 4.999],
              [5, 10],
            ].map(([from, to]) => ({
              f: kept,
              from,
              to,
              part: "with",
              tone: "action" as const,
            })),
          ],
        }),
        [2, 5].map((t) =>
          path(`M${at(t, kept(t - 0.001)).join(" ")}L${at(t, 1).join(" ")}`, {
            part: "with",
            tone: "action",
          }),
        ),
        text(at(2, 0)[0], at(0, 1.1)[1], "review", {
          part: "with",
          tone: "action",
          small: true,
        }),
        text(at(5, 0)[0], at(0, 1.1)[1], "review", {
          part: "with",
          tone: "action",
          small: true,
        }),
        text(520, at(0, 0.17)[1], "no review", { part: "without" }),
      ],
    },
    fourth: {
      points: [
        "Relate: link it to what you know",
        "Record: write short notes",
        "Reflect: ask where you could use it",
      ],
    },
    write: {
      steps: [
        "Who and why: F. P. Robinson, 1946, to understand and remember",
        "Draw the five boxes with the loop",
        "Each step: what you do, and what it is good for",
        "One heading as an example through all five steps",
        "Use: active reading, better memory, no panic before exams",
      ],
    },
  },
  scenes: [
    {
      id: "why",
      title: "Reading without forgetting",
      lines: [
        {
          say: "You read a chapter from the first word to the last. The next day, almost nothing is left.",
          cue: "memory:without",
        },
        {
          say: "The American psychologist Francis Pleasant Robinson had an answer. He published it in his book Effective Study, in nineteen forty six.",
          cue: "letters:5",
        },
        {
          say: "It has five steps: survey, question, read, recite and review. One S, one Q, and three Rs.",
          cue: "loop:survey,question,read,recite,review",
        },
        {
          say: "Survey and review look at the whole chapter. The three steps in the middle are done again for every section.",
          cue: "loop:frame,question,read,recite,again",
        },
      ],
    },
    {
      id: "before",
      title: "Before you read",
      lines: [
        {
          say: "First, survey. Take a few minutes for the title, the headings, the figures, the introduction and the summary.",
          cue: "heading:page,head,extra",
        },
        {
          say: "Now you know where the chapter goes, and each new detail finds its place.",
          cue: "loop:survey",
        },
        {
          say: "Second, question. Turn the heading into a question. Heat treatment of steel becomes: why heat steel, and what changes?",
          cue: "heading:head,ask",
        },
        {
          say: "With a question in your head you look for something. Without one, your eyes move and your mind does not.",
          cue: "heading:ask",
        },
      ],
      stop: {
        question:
          "A section is called: Safety valves. Which question fits the second step best?",
        choices: [
          "When does a safety valve open, and why?",
          "How many pages does the section have?",
          "Is this section difficult?",
          "Who drew the figure?",
        ],
        answer: 0,
        because:
          "A good question is one that the section answers. Then you know what to look for while you read.",
      },
    },
    {
      id: "during",
      title: "While you read",
      lines: [
        {
          say: "Third, read. Read one section only, and look for the answer to your question. Slow down where it is hard.",
          cue: "loop:question,read",
        },
        {
          say: "Fourth, recite. Close the book, and say the answer in your own words, aloud or on paper.",
          cue: "recite:book,card",
        },
        {
          say: "This is the step that students leave out, and it does the most. If you can't say it, you don't know it yet.",
          cue: "recite:card",
        },
        {
          say: "Then look again at what was missing, and go on with the next section: question, read, recite.",
          cue: "loop:again,question,read,recite",
        },
      ],
      stop: {
        question: "Which of these is reciting?",
        choices: [
          "Reading the section aloud from the book",
          "Marking the main sentences",
          "Copying the summary into your notes",
          "Explaining the section to a friend with the book closed",
        ],
        answer: 3,
        because:
          "Reciting comes from memory and in your own words. The other three can be done without understanding anything.",
      },
    },
    {
      id: "after",
      title: "After you read",
      lines: [
        {
          say: "Fifth, review. At the end, go over all your questions and answer them again without the book.",
          cue: "loop:review",
        },
        {
          say: "Do it again after some days. Without review we forget fast. After each review we forget more slowly.",
          cue: "memory:with",
        },
        {
          say: "So the night before the exam is only one more review, and you don't have to learn it all at once.",
          cue: "memory:with,without",
        },
        {
          say: "Some teachers add a fourth R, such as relate: link the new thing to what you already know.",
          cue: "fourth:1",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Begin with who made the method and what it is for. Then draw the five boxes with the loop.",
          cue: "write:2",
        },
        {
          say: "Give each step two sentences: what you do, and what it is good for.",
          cue: "write:3",
        },
        {
          say: "Take one heading, and lead it through all five steps. An example shows that you have understood.",
          cue: "write:4",
        },
        {
          say: "End with the use: you read with a purpose, you remember more, and you find your gaps before the exam does.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [heading, good, bad] = rand.of(headings);
    const [doing, name, why] = rand.of([
      [
        "Rina looks at the headings and the figures of the whole chapter before she reads a line",
        "Survey",
        "She looks over the whole chapter to see where it goes.",
      ],
      [
        "Rina covers the page and tells what the section said",
        "Recite",
        "She says it from memory, right after one section.",
      ],
      [
        "A week after she finished the chapter, Rina answers all her questions again",
        "Review",
        "She goes over the whole chapter once more, after some time.",
      ],
      [
        "Rina goes through one section and looks for the answer to her question",
        "Read",
        "She reads one section with a purpose.",
      ],
    ]);
    const steps = ["Survey", "Question", "Read", "Recite", "Review"];
    return [
      order(
        rand,
        "The five steps of the method, in order.",
        [
          "Look over the whole chapter",
          "Turn the heading into a question",
          "Read the section to find the answer",
          "Say the answer with the book closed",
          "Go over the whole chapter again, some days later too",
        ],
        "Survey, question, read, recite, review. The middle three are done again for each section.",
      ),
      choice(
        rand,
        `Which step is it? ${doing}.`,
        [name, ...rand.mix(steps.filter((one) => one !== name)).slice(0, 3)],
        `${name}. ${why}`,
      ),
      choice(
        rand,
        `A section has the heading **${heading}**. Which question fits the step Question?`,
        [good, ...bad, "Will it come in the exam?"],
        "The question has to be one that the section can answer. Then it leads you while you read.",
      ),
      sort(
        rand,
        "For the whole chapter, or for each section?",
        {
          "Once for the whole chapter": ["Survey", "Review"],
          "Again for each section": ["Question", "Read", "Recite"],
        },
        "The survey opens the chapter and the review closes it. Between them, the other three run in a loop.",
      ),
      choice(
        rand,
        "Tanvir surveys, asks, reads and marks the main lines. In the exam he recognises everything but can't explain it. Which step did he leave out?",
        ["Recite", "Survey", "Question", "Read"],
        "He never said it from memory. To know something again is easier than to explain it, so he did not notice the gap.",
      ),
      sort(
        rand,
        "What is it: recite or review?",
        {
          Recite: [
            "Right after one section",
            "Shows if you understood this part",
          ],
          Review: ["After the last section", "Again after some days"],
        },
        "Both come from memory. Recite tests one section at once. Review brings the whole chapter back later, when you have begun to forget.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Explain the five steps of the SQ3R method. Say for each step what the reader does and why.",
      guide: [
        [
          1,
          "Made by Francis Pleasant Robinson, to understand a text and to remember it. A figure with the five steps",
        ],
        [
          1,
          "Survey: look at the title, headings, figures and summary. You see how the chapter is built",
        ],
        [
          1,
          "Question: turn each heading into a question. It gives your reading a purpose",
        ],
        [1, "Read: read one section and look for the answer"],
        [
          1,
          "Recite: say or write the answer in your own words, from memory. It shows at once what you don't know",
        ],
        [
          1,
          "Review: go over the whole chapter, and again after some days. It keeps you from forgetting",
        ],
      ],
    }),
    (rand) => {
      const [heading, good] = rand.of(headings);
      return {
        ask: `You study a chapter alone. One section is called **${heading}**. Show how you use SQ3R on this section.`,
        guide: [
          [1, "Survey: the headings and figures of the chapter first"],
          [1, `Question: such as: ${good}`],
          [
            1,
            "Read only this section to answer it. Then recite: close the book and say the answer in your own words, and check what was missing",
          ],
          [
            1,
            "The next section in the same way. At the end, and after some days, review all the questions",
          ],
        ],
      };
    },
  ],
  past: {
    test: ["ceb1ba7a-14e8-4d8e-88f7-3cfe6c99f461"],
    final: [
      "ceb1ba7a-14e8-4d8e-88f7-3cfe6c99f461",
      "0b5687a5-623e-415e-ba70-d8b8cd62b290",
    ],
  },
};
export default lesson;
