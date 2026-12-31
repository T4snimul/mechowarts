import { arrow, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { writing } from "../hum-1227/parts-hum1227-c";

/** The parts of a talk of ten minutes, each as wide as it is long. */
const plan = (
  [
    [1, "open", "open"],
    [2, "problem", "problem"],
    [2, "method", "method"],
    [4, "results", "results"],
    [1, "end", "end"],
  ] as const
).reduce<{ at: number; draw: Draw }>(
  ({ at, draw }, [minutes, name, part], i) => ({
    at: at + minutes * 64,
    draw: [
      ...draw,
      path(`M${at} 150h${minutes * 64}v90h${-minutes * 64}z`, {
        part,
        tone: part === "results" ? "action" : undefined,
      }),
      text(at + minutes * 32, i % 2 ? 278 : 112, name, {
        part,
        tone: part === "results" ? "action" : undefined,
      }),
      text(at + minutes * 32, 195, String(minutes), {
        part,
        tone: part === "results" ? "action" : undefined,
      }),
    ],
  }),
  { at: 20, draw: [] },
).draw;

const lesson: Lesson = {
  id: "lab-seminar-presentation",
  course: "Hum 1228",
  title: "Presenting a paper in a seminar",
  topics: ["Seminar and paper Presentation"],
  asked:
    "A speaking topic in the syllabus of this sessional. We have no old papers of it. The usual exercise: present a topic or a paper with slides, and answer questions.",
  recap: "keep",
  stages: {
    plan: {
      label:
        "A bar of ten minutes. One minute opening, two for the problem, two for the method, four for the results, one for the end.",
      draw: [
        plan,
        arrow(20, 330, 662, 330, { tone: "soft" }),
        text(340, 364, "10 minutes", { tone: "soft", small: true }),
      ],
    },
    slides: {
      label:
        "Two slides. The left one is full of small text. The right one has a short sentence as its title, and one graph with a rising line.",
      draw: [
        path("M10 60h310v230h-310z", { part: "bad" }),
        writing(
          26,
          82,
          [270, 280, 276, 268, 280, 274, 280, 262, 278, 280, 270, 276, 210],
          { part: "bad" },
          16,
        ),
        text(165, 330, "to be read", { part: "bad" }),
        path("M360 60h310v230h-310z", { part: "good", tone: "action" }),
        text(515, 92, "Fan saves 23 °C", { part: "good title" }),
        path("M400 126V240H640", { part: "good graph" }),
        text(410, 132, "°C", { part: "good graph", at: "start", small: true }),
        text(610, 264, "min", { part: "good graph", small: true }),
        path("M400 232Q450 166 630 156", { part: "good graph" }),
        path("M400 232Q450 206 630 200", {
          part: "good graph",
          tone: "action",
        }),
        text(515, 330, "to be seen", { part: "good", tone: "action" }),
      ],
    },
    phrases: {
      head: ["To", "Say"],
      rows: [
        ["begin", "Today I'd like to show you why ..."],
        ["move on", "That was the method. Now the results."],
        ["explain a graph", "The line shows ... As you can see, ..."],
        ["end", "To sum up, ... Thank you."],
        ["invite", "I'll be glad to take your questions."],
      ],
    },
    ask: {
      steps: [
        "Listen to the end",
        "Repeat the question in short, for everybody",
        "Answer in two or three sentences",
        "You don't know? Say so, and offer to find out",
        "Look back: does that answer your question?",
      ],
    },
    body: {
      head: ["Don't", "Do"],
      rows: [
        ["read from the slide", "look at the people"],
        ["talk to the wall", "point, turn back, then speak"],
        ["rush", "pause after each main point"],
        ["learn every word by heart", "know the first and last sentence"],
      ],
    },
    keep: {
      points: [
        "One message, in one sentence",
        "Opening, problem, method, results, end",
        "One idea on a slide, about one slide a minute",
        "Speak to people, not to the screen",
        "Practise aloud with a clock",
      ],
    },
  },
  scenes: [
    {
      id: "plan",
      title: "One message in ten minutes",
      lines: [
        {
          say: "You worked half a year, and get ten minutes. You can't tell everything. So what should they still know tomorrow?",
          cue: "plan",
        },
        {
          say: "Write that in one sentence. Everything in the talk has to serve it, and the rest goes out.",
          cue: "keep:1",
        },
        {
          say: "The opening wakes them up: a question, a number, or a short story. Then say your topic and your plan.",
          cue: "plan:open",
        },
        {
          say: "Then the problem and the method, quite short. They follow the order of the written paper.",
          cue: "plan:problem,method",
        },
        {
          say: "The results get most of the time. That is what people came for. The end says the message once more.",
          cue: "plan:results,end",
        },
      ],
    },
    {
      id: "slides",
      title: "Slides are pictures",
      lines: [
        {
          say: "A slide full of text makes people read. And while they read, they don't hear you.",
          cue: "slides:bad",
        },
        {
          say: "Put one idea on a slide. The title is a short sentence that says what the picture shows.",
          cue: "slides:good,title",
        },
        {
          say: "Use a graph in place of a table. Name both axes, and say aloud what they are.",
          cue: "slides:graph",
        },
        {
          say: "About one slide a minute is enough. The letters must be readable from the last row.",
          cue: "keep:3",
        },
      ],
      stop: {
        question: "What is the best title for a slide with a graph?",
        choices: [
          "Results",
          "The new glue holds twice as long",
          "Graph 4",
          "Some measurements of the strength of different glues over time",
        ],
        answer: 1,
        because:
          "It tells what the graph proves, in a few words. Results and Graph 4 say nothing, and the last one doesn't tell the outcome.",
      },
    },
    {
      id: "speak",
      title: "Standing and speaking",
      lines: [
        {
          say: "Look at people, one after the other, for about one sentence each. Not at the wall, and not at your notes.",
          cue: "body:1",
        },
        {
          say: "First point at the graph, then turn back, and only then speak.",
          cue: "body:2",
        },
        {
          say: "After a main point, stop for two seconds. It helps them to think, and you to breathe.",
          cue: "body:3",
        },
        {
          say: "Tell people when you go on to the next part, so that nobody gets lost.",
          cue: "phrases:2",
        },
      ],
    },
    {
      id: "ask",
      title: "The questions",
      lines: [
        {
          say: "Many fear this part, but a question means that somebody was listening. Let it come to its end.",
          cue: "ask:1",
        },
        {
          say: "Repeat it in short. So all have heard it, and you win time.",
          cue: "ask:2",
        },
        {
          say: "Answer briefly. If you don't know, say so. An invented answer costs you their trust.",
          cue: "ask:4",
        },
      ],
      stop: {
        question:
          "Somebody asks something that you can't answer. What do you do?",
        choices: [
          "Say anything that sounds clever",
          "Tell him that the question is wrong",
          "Go on quickly to the next question",
          "Say that you don't know, and offer to find out",
        ],
        answer: 3,
        because:
          "Nobody knows everything, and listeners respect that. An invention is noticed by the one who knows, and then they doubt the rest too.",
      },
    },
    {
      id: "keep",
      title: "What to remember",
      lines: [
        {
          say: "One message, five parts, and one idea on each slide.",
          cue: "keep:3",
        },
        {
          say: "Speak to people, with pauses.",
          cue: "keep:4",
        },
        {
          say: "Practise aloud at least three times, standing, with a clock. Then cut what is too long.",
          cue: "keep:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const minutes = rand.of([8, 10, 12, 15]);
    const seconds = rand.of(
      [60, 75, 90].filter((s) => (minutes * 60) % s === 0),
    );
    const slide = rand.of([
      [
        "Slim tyres save a tenth of the energy",
        [
          "Tyres",
          "Results, part two",
          "Tyres and energy, some thoughts on an old question",
        ],
      ],
      [
        "Wet sand carries twice the load",
        ["Sand", "Figure 7", "The experiment with the sand in the box"],
      ],
      [
        "Most faults come from one plug",
        [
          "Faults",
          "Overview",
          "About the faults that we counted in the last year",
        ],
      ],
    ] as const);
    return [
      order(
        rand,
        "Put the parts of a paper presentation in order.",
        [
          "A question that wakes the listeners up",
          "The problem, and what is known about it",
          "How the test was done",
          "The results, as graphs",
          "The message once more, and thanks",
          "Questions from the listeners",
        ],
        "It follows the paper: why, how, what. The message comes before the questions, because everybody still listens then.",
      ),
      number(
        `Your talk lasts ${minutes} minutes, and you show each slide for ${seconds} seconds. How many slides can you use?`,
        (minutes * 60) / seconds,
        "slides",
        `$${minutes} \\times 60 / ${seconds} = ${(minutes * 60) / seconds}$ slides. If you have more, take some out. Speaking faster is no solution.`,
        1,
      ),
      choice(
        rand,
        "Which title tells the listeners most?",
        [slide[0], ...slide[1]],
        "A whole short statement tells what to see in the picture. A single word or a number leaves everybody guessing.",
      ),
      sort(
        rand,
        "Good or bad on a slide?",
        {
          Good: [
            "One graph with named axes",
            "Large letters, dark on light",
            "Key words that you explain aloud",
          ],
          Bad: [
            "The whole text of your talk",
            "A table with 90 numbers",
            "Yellow letters on white",
          ],
        },
        "A slide should be understood in a few seconds from the last row. Everything else you say yourself, or it stands in the paper.",
      ),
      choice(
        rand,
        "You have finished the method. What do you say to go on?",
        [
          "That was how we measured. Now let's look at what we found.",
          "Next slide, please.",
          "OK. So. Yes. Results.",
          "I hope that this wasn't too boring so far.",
        ],
        "It closes one part and opens the next. So everybody knows where you are in the talk.",
      ),
      order(
        rand,
        "Somebody asks a question after your talk. Put your steps in order.",
        [
          "Listen until the question is finished",
          "Repeat it in short for the whole room",
          "Give the answer in two or three sentences",
          "Ask whether this answers the question",
        ],
        "You can repeat only what you heard to its end. The check comes after the answer.",
      ),
    ];
  },
  viva: [
    {
      ask: "How do you structure a paper presentation?",
      say: "Opening with the topic and the plan, problem, method, results, conclusion, and then questions. The results get the most time.",
    },
    {
      ask: "How do you begin a talk?",
      say: "With something that wakes people up, such as a question or a surprising number. Then I say my name, the topic and the plan.",
    },
    {
      ask: "How much text should a slide have?",
      say: "As little as possible: a title that says the message, and a picture or a few key words. The rest I say.",
    },
    {
      ask: "How do you explain a graph?",
      say: "First I say what the axes show, then what one can see, and then what it means.",
    },
    {
      ask: "What do you do against nerves?",
      say: "I practise aloud, know my first sentence by heart, breathe slowly, and look at a friendly face first.",
    },
    {
      ask: "Your time is almost over, but you have five slides left. What do you do?",
      say: "I skip to the last slide, say the main message, and thank them. I don't speak faster.",
    },
    {
      ask: "How do you deal with a question that you can't answer?",
      say: "I say honestly that I don't know, tell what I do know, and offer to look it up.",
    },
    {
      ask: "What is the difference between a paper and its presentation?",
      say: "The paper has every detail and can be read again. The talk has one message, and has to be understood at once.",
    },
    {
      ask: "What is a seminar?",
      say: "A meeting in which somebody presents a topic, and the whole group discusses it afterwards.",
    },
  ],
};
export default lesson;
