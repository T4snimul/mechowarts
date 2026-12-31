import { arrow, circle, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { diamond, oval, slant, step } from "./parts-cse1288-lab";

const lesson: Lesson = {
  id: "lab-logic-flowchart",
  course: "CSE 1288",
  title: "Algorithm and flowchart, before any code",
  topics: ["Study of Logic, Algorithm and Flowchart"],
  asked:
    "The second experiment of the lab. Its sheet has a long list of small problems, from an area to prime numbers, and wants an algorithm and a flowchart for each. We have no list of the viva, so our questions follow from the sheet.",
  recap: "board",
  stages: {
    steps: {
      steps: [
        "Start",
        "Read the mass",
        "If the mass is above 400, print alarm",
        "Otherwise, print go",
        "Stop",
      ],
    },
    symbols: {
      label:
        "Five symbols and their jobs. Oval: start and stop. Parallelogram: read and print. Rectangle: work out. Diamond: a question. Circle: goes on elsewhere.",
      draw: [
        oval(130, 30, 170, "", { part: "oval" }),
        slant(130, 112, 170, "", { part: "slant" }),
        step(130, 194, 170, "", { part: "step" }),
        diamond(130, 280, 180, 76, "", { part: "diamond" }),
        circle(130, 372, 28, "A", { part: "circle" }),
        [
          ["oval", "start, stop", 30],
          ["slant", "read, print", 112],
          ["step", "work out a value", 194],
          ["diamond", "yes or no?", 280],
          ["circle", "goes on at A", 372],
        ].map(([part, words, y]) =>
          text(290, y as number, words as string, {
            part: part as string,
            at: "start",
          }),
        ),
      ],
    },
    lift: {
      label:
        "Flowchart. Start, read mass, then the question: is the mass above 400? Yes leads to print alarm, no leads to print go. Both ways meet at stop.",
      draw: [
        oval(340, 14, 150, "Start", { part: "start" }),
        arrow(340, 38, 340, 62, { part: "start" }),
        slant(340, 92, 210, "read mass", { part: "read" }),
        arrow(340, 118, 340, 140, { part: "read" }),
        diamond(340, 200, 280, 114, "mass > 400?", { part: "ask" }),
        path("M200 200H130V268M122 254L130 268L138 254", {
          part: "yes",
          tone: "action",
        }),
        text(166, 174, "yes", { part: "yes", tone: "action" }),
        slant(130, 300, 210, "print alarm", { part: "yes" }),
        path("M480 200H550V268M542 254L550 268L558 254", {
          part: "no",
          tone: "action",
        }),
        text(516, 174, "no", { part: "no", tone: "action" }),
        slant(550, 300, 210, "print go", { part: "no" }),
        path("M130 326V390H258M244 382L258 390L244 398", { part: "yes end" }),
        path("M550 326V390H422M436 382L422 390L436 398", { part: "no end" }),
        oval(340, 390, 150, "Stop", { part: "end" }),
      ],
    },
    loop: {
      label:
        "Flowchart with a loop. Start, read n, set sum to 0 and i to 1. Question: is i at most n? Yes: add i to sum, raise i by 1, and go back to the question. No: print sum, and stop.",
      draw: [
        oval(100, 14, 140, "Start", { part: "start" }),
        arrow(100, 38, 100, 60, { part: "start" }),
        slant(100, 90, 140, "read n", { part: "start" }),
        arrow(100, 116, 100, 136, { part: "begin" }),
        step(100, 184, 160, ["sum = 0", "i = 1"], { part: "begin" }, 88),
        arrow(180, 184, 240, 184, { part: "begin" }),
        diamond(340, 184, 188, 116, "i ≤ n?", { part: "ask" }),
        arrow(340, 242, 340, 290, { part: "body" }),
        text(376, 264, "yes", { part: "body" }),
        step(
          340,
          340,
          230,
          ["sum = sum + i", "i = i + 1"],
          { part: "body", tone: "action" },
          92,
        ),
        path("M225 340H206V192M198 206L206 192L214 206", {
          part: "back",
          tone: "action",
        }),
        arrow(434, 184, 482, 184, { part: "out" }),
        text(456, 156, "no", { part: "out" }),
        slant(576, 184, 160, "print sum", { part: "out" }),
        arrow(576, 210, 576, 262, { part: "out" }),
        oval(576, 290, 140, "Stop", { part: "out" }),
      ],
    },
    trace: {
      head: ["i", "i ≤ 3?", "sum after it"],
      rows: [
        ["1", "yes", "1"],
        ["2", "yes", "3"],
        ["3", "yes", "6"],
        ["4", "no", "print 6"],
      ],
    },
    logic: {
      head: ["Door shut", "Mass fine", "AND", "OR"],
      rows: [
        ["no", "no", "no", "no"],
        ["yes", "no", "no", "yes"],
        ["no", "yes", "no", "yes"],
        ["yes", "yes", "yes", "yes"],
      ],
    },
    board: {
      points: [
        "Oval, parallelogram, rectangle, diamond",
        "A diamond has two ways out, both named",
        "Every loop has a way out",
        "Trace it with small numbers, also with 0",
        "Sequence, branch and loop build every program",
      ],
    },
  },
  scenes: [
    {
      id: "steps",
      title: "Say it before you code it",
      lines: [
        {
          say: "A computer does exactly what you tell it. So first write down what to do, in plain words and without any language.",
          cue: "steps:0",
        },
        {
          say: "Here is a task of our own. A lift may carry four hundred kilos. If there is more in it, an alarm should ring.",
          text: "Here is a task of our own. A lift may carry 400 kg. If there is more in it, an alarm should ring.",
          cue: "steps:3",
        },
        {
          say: "These five steps are an algorithm. Each step is clear, they come in a fixed order, and they end.",
          cue: "steps:5",
        },
        {
          say: "An algorithm can do without an input, but it has to give at least one output.",
          cue: "steps:4",
        },
      ],
    },
    {
      id: "symbols",
      title: "Each job has a shape",
      lines: [
        {
          say: "A flowchart is the same thing as a picture. The oval is where it starts and where it stops.",
          cue: "symbols:oval",
        },
        {
          say: "Whatever comes in or goes out stands in a parallelogram. A calculation stands in a rectangle.",
          cue: "symbols:slant,step",
        },
        {
          say: "The diamond asks a question, and two arrows leave it. Write yes and no beside them.",
          cue: "symbols:diamond",
        },
        {
          say: "Is the page full? A small circle with a letter says where the chart goes on.",
          cue: "symbols:circle",
        },
      ],
    },
    {
      id: "branch",
      title: "The lift as a flowchart",
      lines: [
        {
          say: "Start, read the mass, and ask the question. Only one of the two ways is taken.",
          cue: "lift:start,read,ask",
        },
        {
          say: "Too heavy goes to the left, the rest goes to the right. Both ways meet again before the stop.",
          cue: "lift:yes,no,end",
        },
      ],
      stop: {
        question: "The mass is exactly 400 kg. What does the chart print?",
        say: "The mass is exactly four hundred kilos. What does the chart print?",
        choices: ["alarm", "go", "Both", "Nothing"],
        answer: 1,
        because:
          "400 is not greater than 400, so the answer is no. If 400 should ring too, the question has to be `mass >= 400`. Always test the limit itself.",
      },
    },
    {
      id: "loop",
      title: "An arrow that goes back",
      lines: [
        {
          say: "The sheet also asks for sums, such as one plus two plus three, up to n. The same step comes again and again.",
          cue: "loop",
        },
        {
          say: "Before the loop, give both variables a first value.",
          cue: "loop:begin",
        },
        {
          say: "Is i still at most n? Then add it, go to the next number, and take the arrow back to the question.",
          text: "Is `i` still at most `n`? Then add it, go to the next number, and take the arrow back to the question.",
          cue: "loop:ask,body,back",
        },
        {
          say: "When the answer is no, print the sum. Without this way out, it would never end.",
          cue: "loop:ask,out",
        },
        {
          say: "Then test the chart by hand. For n equal to three, i goes one, two, three, four, and the sum is six.",
          text: "Then test the chart by hand. For $n = 3$, `i` goes 1, 2, 3, 4, and the sum is 6.",
          cue: "trace:4",
        },
      ],
      stop: {
        question: "What does the loop chart print for n = 0?",
        say: "What does the loop chart print, if n is zero?",
        choices: ["1", "Nothing", "0", "It never ends"],
        answer: 2,
        because:
          "The first question is already answered with no, because 1 is not at most 0. So the sum keeps its first value, 0.",
      },
    },
    {
      id: "logic",
      title: "And, or, not",
      lines: [
        {
          say: "A question can have two parts. The lift may only move if the door is shut and the mass is fine.",
          cue: "logic:4",
        },
        {
          say: "And needs both. Or is happy with one. Not turns yes into no.",
          cue: "logic:4",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Name the shapes, and say what stands in each. Never leave the ways out of a diamond without a name.",
          cue: "board:2",
        },
        {
          say: "Show where the loop ends, and trace it with small numbers.",
          cue: "board:4",
        },
        {
          say: "Sequence, branch and loop: with these three you can build every program.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const n = rand.of([7, 8, 9, 10]);
    const by = rand.of([2, 3]);
    const seen = Array.from({ length: n }, (_, i) => i + 1).filter(
      (i) => (i - 1) % by === 0,
    );
    const sum = seen.reduce((a, b) => a + b, 0);
    const last = rand.of([5, 6, 8]);
    const [a, b] = rand.of([
      [7, 12],
      [30, 18],
      [25, 40],
    ]);
    return [
      number(
        `Trace this algorithm by hand. (1) sum = 0, i = 1. (2) While i ≤ ${n}: add i to sum, then add ${by} to i. (3) Print sum. What is printed?`,
        sum,
        "",
        `\`i\` takes the values ${seen.join(", ")}. The next one, ${seen[seen.length - 1] + by}, is above ${n}. The sum is ${sum}.`,
        0.5,
      ),
      number(
        `The loop starts with i = 1 and goes on while i ≤ ${last}. Each round adds 1 to i. How often is the question in the diamond asked?`,
        last + 1,
        "times",
        `It is answered with yes ${last} times, and once more with no. So $${last} + 1 = ${last + 1}$.`,
        0.5,
      ),
      sort(
        rand,
        "Which shape does it need?",
        {
          Parallelogram: ["Read the radius", "Print the area"],
          Rectangle: ["area = 3.14 × r × r", "i = i + 1"],
          Diamond: ["Is r above 0?"],
          Oval: ["Stop"],
        },
        "In and out: parallelogram. A new value: rectangle. A question: diamond. The ends: oval.",
      ),
      order(
        rand,
        "Exchange the values of A and B with a helper T. Put the steps in order.",
        ["Read A and B", "T = A", "A = B", "B = T", "Print A and B"],
        "The old A has to be safe in T before B is written over it. Then the old A goes from T into B.",
      ),
      choice(
        rand,
        `A is ${a} and B is ${b}. Somebody forgets the helper and writes only A = B, then B = A. What are A and B now?`,
        [
          `A = ${b}, B = ${b}`,
          `A = ${b}, B = ${a}`,
          `A = ${a}, B = ${a}`,
          `A = ${a}, B = ${b}`,
        ],
        `After the first step, A is already ${b}, and the old ${a} is lost. The second step only copies ${b} back.`,
      ),
      rand.of([
        () =>
          choice(
            rand,
            "A loop chart has the box sum = sum + i, but nobody changes i. What happens?",
            [
              "The question always gets the same answer, so it never ends",
              "It runs once and stops",
              "It prints 0",
              "It adds the numbers from 1 to n as before",
            ],
            "If `i` stays 1 and `n` is at least 1, the answer is yes for ever. Finiteness is what makes steps an algorithm.",
          ),
        () =>
          choice(
            rand,
            "A machine may start only when the guard is closed and nobody has pressed the emergency stop. Which question fits?",
            [
              "Guard closed AND NOT stop pressed?",
              "Guard closed OR NOT stop pressed?",
              "Guard closed AND stop pressed?",
              "NOT guard closed OR stop pressed?",
            ],
            "Both must hold, so it is AND. Nobody has pressed means NOT pressed. With OR, it would start with an open guard.",
          ),
      ])(),
    ];
  },
  viva: [
    {
      ask: "What is an algorithm?",
      say: "A finite list of clear steps, in a fixed order, that solves a problem and gives a result.",
    },
    {
      ask: "Which properties must it have?",
      say: "Each step is clear, it ends after a finite number of steps, and it has at least one output. It can have inputs, but it doesn't need any.",
    },
    {
      ask: "What is the difference between an algorithm and a flowchart?",
      say: "The algorithm says the steps in words. The flowchart shows the same steps with symbols and arrows.",
    },
    {
      ask: "Which symbol do you use for input and output?",
      say: "The parallelogram, for both of them.",
    },
    {
      ask: "How many arrows leave a diamond?",
      say: "Two, one for yes and one for no. Only one of them is taken each time.",
    },
    {
      ask: "What are the three control structures?",
      say: "Sequence, branch and loop. One step after another, one of two ways, and repeating.",
    },
    {
      ask: "What is a connector for?",
      say: "It joins two parts of a chart that don't fit beside each other. The same letter stands in both circles.",
    },
    {
      ask: "Why do we draw a flowchart before the program?",
      say: "I see mistakes in the logic early, others can follow it, and I can turn it into any language.",
    },
    {
      ask: "Why do you need a third variable to swap two numbers?",
      say: "The first assignment writes over a value. The helper keeps it safe until I need it.",
    },
    {
      ask: "What happens when a loop has no way out?",
      say: "It never ends. Then it is no algorithm, and the program hangs.",
    },
    {
      ask: "How did you test your chart?",
      say: "I traced it by hand with small numbers, wrote down every variable after each step, and also tried zero and the limit itself.",
    },
  ],
};
export default lesson;
