import { path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  diamond,
  extreme,
  listing,
  oval,
  slanted,
  way,
  work,
} from "./parts-cse1287-b";

/** Two divisions that turn a small unit into two larger ones. */
const units = (from: string, steps: [string, string][], all: string): Draw => [
  oval(170, 40, "Start", { part: "in" }),
  way(
    [
      [170, 64],
      [170, 110],
    ],
    { part: "in" },
  ),
  slanted(170, 138, 180, `Read ${from}`, { part: "in" }),
  way(
    [
      [170, 164],
      [170, 224],
    ],
    { part: "one" },
  ),
  work(170, 268, 240, steps[0], { part: "one" }),
  way(
    [
      [290, 268],
      [340, 268],
      [340, 40],
      [390, 40],
    ],
    { part: "two" },
  ),
  work(510, 40, 240, steps[1], { part: "two" }),
  way(
    [
      [510, 82],
      [510, 166],
    ],
    { part: "out" },
  ),
  slanted(510, 194, 240, `Print ${all}`, { part: "out" }),
  way(
    [
      [510, 220],
      [510, 284],
    ],
    { part: "out" },
  ),
  oval(510, 310, "Stop", { part: "out" }),
];

const lesson: Lesson = {
  id: "algorithm-flowchart",
  course: "CSE 1287",
  title: "Algorithms and flowcharts",
  topics: [
    "Concept of Algorithms: Development of programming logic",
    "Algorithm",
    "Flow chart",
  ],
  asked:
    "Eight of the ten finals ask for an algorithm, a flowchart or both, for 3 to 6 marks. Class tests mostly give 6 to 8. The largest of three numbers has come four times.",
  recap: "write",
  stages: {
    robot: {
      label:
        "A flowchart. Start, then read the level of the battery. A diamond asks whether the level is under 20. Yes leads to print Charge, no leads to print Go. Both ways end at stop.",
      draw: [
        oval(340, 26, "Start", { part: "start" }),
        way(
          [
            [340, 50],
            [340, 78],
          ],
          { part: "read" },
        ),
        slanted(340, 106, 220, "Read level", { part: "read" }),
        way(
          [
            [340, 132],
            [340, 156],
          ],
          { part: "ask" },
        ),
        diamond(340, 212, 270, "level < 20?", { part: "ask" }, 108),
        way(
          [
            [205, 212],
            [128, 212],
            [128, 276],
          ],
          { part: "yes" },
        ),
        text(164, 188, "yes", { part: "yes" }),
        slanted(128, 304, 248, 'Print "Charge"', { part: "yes" }),
        way(
          [
            [475, 212],
            [552, 212],
            [552, 276],
          ],
          { part: "no" },
        ),
        text(514, 188, "no", { part: "no" }),
        slanted(552, 304, 200, 'Print "Go"', { part: "no" }),
        way(
          [
            [128, 330],
            [128, 388],
            [276, 388],
          ],
          { part: "yes stop" },
        ),
        way(
          [
            [552, 330],
            [552, 388],
            [404, 388],
          ],
          { part: "no stop" },
        ),
        oval(340, 388, "Stop", { part: "stop" }),
      ],
    },
    parts: {
      points: [
        "**Finite**: it ends after a limited number of steps",
        "**Clear**: each step has only one meaning",
        "**In order**: one step after the other",
        "**Input and output**: what goes in, what comes out",
        "**Correct**: right for every allowed input",
      ],
    },
    symbols: {
      label:
        "Six symbols of a flowchart. An oval for start and stop, a slanted box to read and print, a plain box for work, a diamond for a question, an arrow for the flow, and a small circle that leads to the next page.",
      draw: [
        oval(90, 70, "", { part: "oval", tone: "action" }, 140, 60),
        text(180, 70, "start, stop", { part: "oval", at: "start" }),
        slanted(90, 210, 150, "", { part: "slanted", tone: "action" }, 62),
        text(180, 210, "read, print", { part: "slanted", at: "start" }),
        work(90, 350, 140, "", { part: "work", tone: "action" }, 62),
        text(180, 350, "calculate", { part: "work", at: "start" }),
        diamond(430, 70, 150, "", { part: "ask", tone: "action" }, 90),
        text(524, 70, "question", { part: "ask", at: "start" }),
        way(
          [
            [360, 210],
            [500, 210],
          ],
          { part: "flow", tone: "action" },
        ),
        text(524, 210, "next step", { part: "flow", at: "start" }),
        path("M408 350a22 22 0 1 0 44 0a22 22 0 1 0 -44 0z", {
          part: "page",
          tone: "action",
        }),
        text(524, 350, "next page", { part: "page", at: "start" }),
      ],
    },
    list: {
      steps: [
        "Start",
        "Read `x`, `y`, `z`",
        "`max = x`",
        "If `y > max`, then `max = y`",
        "If `z > max`, then `max = z`",
        "Print `max`",
        "Stop",
      ],
    },
    largest: {
      label:
        "The flowchart for the largest of three numbers. Read x, y and z, and set max to x. The first diamond asks whether y is larger than max. Yes leads through the box max = y. The second diamond asks the same about z. Then print max, and stop.",
      draw: extreme("max", ">"),
    },
    trace: {
      head: ["Step", "Answer", "max"],
      rows: [
        ["`max = x`", "", "14"],
        ["`31 > 14`?", "yes", "31"],
        ["`22 > 31`?", "no", "31"],
        ["Print `max`", "", "31"],
      ],
    },
    time: {
      label:
        "The flowchart that turns seconds into hours, minutes and seconds. Read s. Then h is s divided by 3600, and s becomes the rest. Then m is s divided by 60, and s becomes the rest. Print h, m and s, and stop.",
      draw: units(
        "s",
        [
          ["h = s / 3600", "s = s % 3600"],
          ["m = s / 60", "s = s % 60"],
        ],
        "h, m, s",
      ),
    },
    clock: {
      head: ["Step", "Result", "Left in s"],
      rows: [
        ["Read `s`", "", "7384"],
        ["`h = s / 3600`", "2 hours", "184"],
        ["`m = s / 60`", "3 minutes", "4"],
      ],
    },
    tests: {
      head: ["Is it ...", "Question in the diamond"],
      rows: [
        ["even?", "`n % 2 == 0`"],
        ["divisible by 7?", "`n % 7 == 0`"],
        ["a leap year?", "`y % 4 == 0` and `y % 100 != 0`, or `y % 400 == 0`"],
      ],
    },
    write: {
      steps: [
        "**Algorithm**: a limited number of clear steps, in order, that solve a problem",
        "**Flowchart**: the same steps as a picture, with standard symbols and arrows",
        "Number the steps, from Start to Stop",
        "Each `if` is a diamond, with yes and no",
        "Trace it with one example",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "Steps that nobody has to guess",
      lines: [
        {
          say: "A robot can't guess. If it should charge in time, somebody has to write down every step for it.",
          cue: "robot",
        },
        {
          say: "Such a list is an algorithm. It has a limited number of clear steps, one after the other, and they solve a problem.",
          text: "Such a list is an **algorithm**. It has a limited number of clear steps, one after the other, and they solve a problem.",
          cue: "parts:3",
        },
        {
          say: "It says what goes in and what comes out. And it is right for every allowed input, not only for one example.",
          cue: "parts:5",
        },
        {
          say: "A flowchart shows the same steps as a picture. You find a mistake in the logic there, before you write a line of code.",
          text: "A **flowchart** shows the same steps as a picture. You find a mistake in the logic there, before you write a line of code.",
          cue: "robot",
        },
      ],
    },
    {
      id: "symbols",
      title: "Every shape has a meaning",
      lines: [
        {
          say: "An oval is where it starts, and where it stops.",
          cue: "symbols:oval",
        },
        {
          say: "A slanted box takes something in or gives something out. A plain box is work, such as a calculation.",
          cue: "symbols:slanted,work",
        },
        {
          say: "A diamond asks a question. Two arrows leave it, and each one needs its word: yes or no.",
          cue: "symbols:ask",
        },
        {
          say: "Arrows show what comes next. When the page is full, a small circle leads to the next one.",
          cue: "symbols:flow,page",
        },
        {
          say: "Now read the robot. It reads the level and asks one question. Below twenty percent it prints charge, and otherwise go.",
          text: "Now read the robot. It reads the level and asks one question. Below 20 percent it prints Charge, and otherwise Go.",
          cue: "robot:read,ask,yes,no",
        },
      ],
      stop: {
        question: "A chart has to print the area of a plate. Which shape?",
        choices: [
          "The plain box, because printing is work",
          "The slanted box, like for reading",
          "The oval, because the result comes last",
          "The diamond, because it leads out",
        ],
        answer: 1,
        because:
          "What goes in and what comes out share one shape, the slanted box. The oval is only for start and stop.",
      },
    },
    {
      id: "largest",
      title: "The largest of three",
      lines: [
        {
          say: "This is the one that exams like most. Keep the largest number so far in max. At first, that is x.",
          text: "This is the one that exams like most. Keep the largest number so far in `max`. At first, that is `x`.",
          cue: "list:3",
        },
        {
          say: "Compare y with it. If y is larger, it is the new max. If not, nothing happens. Then do the same with z.",
          text: "Compare `y` with it. If `y` is larger, it is the new `max`. If not, nothing happens. Then do the same with `z`.",
          cue: "list:5",
        },
        {
          say: "In the chart, each if is a diamond. Yes goes through the extra box, and no goes straight down.",
          text: "In the chart, each `if` is a diamond. Yes goes through the extra box, and no goes straight down.",
          cue: "largest:ask1,yes1,no1",
        },
        {
          say: "Both ways meet again before the next question. So z is always compared with the best one so far.",
          text: "Both ways meet again before the next question. So `z` is always compared with the best one so far.",
          cue: "largest:ask2,yes2,no2,out",
        },
        {
          say: "Try it with fourteen, thirty one and twenty two. The first answer is yes, the second is no, and it prints thirty one.",
          text: "Try it with 14, 31 and 22. The first answer is yes, the second is no, and it prints 31.",
          cue: "trace:4",
        },
      ],
      stop: {
        question:
          "`x`, `y` and `z` are 9, 9 and 4. What happens after `max = x`?",
        say: "The three numbers are nine, nine and four. What happens after max gets the first one?",
        choices: [
          "`max` changes once, and 9 is printed",
          "`max` changes twice, and 4 is printed",
          "`max` never changes, and 9 is printed",
          "There is no answer, because two are equal",
        ],
        answer: 2,
        because:
          "9 is not larger than 9, and 4 isn't either. Both answers are no, and the result is still right.",
      },
    },
    {
      id: "rest",
      title: "Full parts and the rest",
      lines: [
        {
          say: "Many other problems need only division. The quotient counts the full parts, and the remainder is what is left over.",
          text: "Many other problems need only division. The quotient, `/`, counts the full parts, and the remainder, `%`, is what is left over.",
          cue: "time:one",
        },
        {
          say: "Seconds into hours: divide by three thousand six hundred. The rest goes on to the next box and gives the minutes.",
          text: "Seconds into hours: divide by 3600. The rest goes on to the next box and gives the minutes.",
          cue: "time:one,two",
        },
        {
          say: "Here you get two hours, three minutes and four seconds. Days into years and months work just like this.",
          cue: "clock:3",
        },
        {
          say: "The remainder also answers questions. If nothing is left after a division by two, the number is even.",
          cue: "tests:2",
        },
        {
          say: "A leap year is divisible by four, but not by a hundred. Only if four hundred divides it too, it is one after all.",
          text: "A leap year is divisible by 4, but not by 100. Only if 400 divides it too, it is one after all.",
          cue: "tests:3",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define the word they ask for in one sentence. An algorithm is a list of steps, and a flowchart is its picture.",
          cue: "write:2",
        },
        {
          say: "Number the steps, from start to stop. Then draw exactly these steps, in the same order.",
          cue: "write:3",
        },
        {
          say: "Check every diamond. Two arrows have to leave it, with yes and no beside them.",
          cue: "write:4",
        },
        {
          say: "At the end, trace it with one example. That shows that it works, and it finds your own mistakes.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const seconds =
      rand.of([1, 2, 3]) * 3600 +
      rand.of([12, 25, 41]) * 60 +
      rand.of([8, 19, 35]);
    const limit = rand.of([20, 30, 40]);
    const small = limit - rand.of([3, 7, 12]);
    const large = limit + rand.of([4, 9, 15]);
    const n = rand.of([small, large]);
    const result = n > limit ? n - limit : 2 * n;
    const [low, mid, high] = rand.of([
      [12, 27, 45],
      [18, 33, 50],
      [9, 24, 61],
    ]);
    const three = rand.of([
      [low, mid, high],
      [low, high, mid],
      [high, low, mid],
      [mid, low, high],
    ]);
    const changes =
      (three[1] > three[0] ? 1 : 0) +
      (three[2] > Math.max(three[0], three[1]) ? 1 : 0);
    const left = seconds % 3600;
    return [
      sort(
        rand,
        "Which shape does each step get in a flowchart?",
        {
          "Slanted box": ["Read the radius", "Print the volume"],
          "Plain box": ["`v = s / t`", "`sum = sum + x`"],
          Diamond: ["Is `n % 2 == 0`?", "Is the tank full?"],
        },
        "Read and print are slanted, a calculation is plain, and a question is a diamond.",
      ),
      order(
        rand,
        "Find the smaller of two numbers. Put the steps in order.",
        [
          "Start",
          "Read `p` and `q`",
          "`min = p`",
          "If `q < min`, then `min = q`",
          "Print `min`",
          "Stop",
        ],
        "The numbers have to be there before you can use them. The first one is the smallest so far, and then the second one is compared with it.",
      ),
      number(
        `The flowchart for the largest of three reads ${three.join(", ")}. How many of its two questions are answered with yes?`,
        changes,
        "",
        `\`max\` starts with ${three[0]}. ${three[1]} ${three[1] > three[0] ? "is larger, so yes" : "is not larger, so no"}. Then ${three[2]} is compared with ${Math.max(three[0], three[1])}: ${three[2] > Math.max(three[0], three[1]) ? "yes" : "no"}.`,
        0.5,
      ),
      number(
        `An algorithm: read $n$. If $n > ${limit}$, then $n = n - ${limit}$, otherwise $n = 2n$. Print $n$. What is printed for $n = ${n}$?`,
        result,
        "",
        n > limit
          ? `${n} is larger than ${limit}, so the answer is yes, and ${n} - ${limit} = ${result}. The other way is not taken.`
          : `${n} is not larger than ${limit}, so the answer is no, and 2 times ${n} is ${result}.`,
        0.5,
      ),
      number(
        `A machine ran for ${seconds} seconds. An algorithm does \`h = s / 3600\`, \`s = s % 3600\`, \`m = s / 60\`, \`s = s % 60\` with whole numbers. What is \`m\`?`,
        Math.floor(left / 60),
        "minutes",
        `${seconds} seconds hold ${Math.floor(seconds / 3600)} full hours, and ${left} seconds are left. In them are ${Math.floor(left / 60)} full minutes, and ${left % 60} seconds remain.`,
        0.5,
      ),
      choice(
        rand,
        "Which of these is a leap year?",
        [
          rand.of(["2000", "2400"]),
          rand.of(["2100", "2300"]),
          rand.of(["1900", "2200"]),
          rand.of(["2026", "2030"]),
        ],
        "A year that ends with 00 is a leap year only if 400 divides it. All others need to be divisible by 4.",
      ),
      choice(
        rand,
        '"Read a number. Add 1 to it. Go back to the second step." Why is this no algorithm?',
        [
          "It never ends",
          "It has no input",
          "Its steps can be understood in two ways",
          "It is not written in C",
        ],
        "An algorithm has to be finite. This one needs a question that leads out, such as: is the number above 100?",
      ),
    ];
  },
  written: [
    (rand) => {
      const values = rand.of([
        [36, 28, 41],
        [52, 47, 39],
        [33, 45, 29],
      ]);
      const first = Math.min(values[0], values[1]);
      return {
        ask: "A machine has three temperature sensors. Write an algorithm that reads the three temperatures and prints the lowest one. Draw the flowchart for it.",
        guide: [
          [
            2,
            "The steps, with numbers: 1. Start. 2. Read `x`, `y`, `z`. 3. `min = x`. 4. If `y < min`, then `min = y`. 5. If `z < min`, then `min = z`. 6. Print `min`. 7. Stop. Comparing them in pairs with `if` and `else` is right too",
          ],
          [
            1,
            "The right symbols: ovals for start and stop, slanted boxes for read and print, plain boxes for `min = ...`, diamonds for the two questions",
          ],
          [
            1,
            "Yes and no at both diamonds, and both ways meet again before the next step",
          ],
          [
            1,
            `An example: for ${values.join(", ")} \`min\` is ${values[0]}, then ${first}, then ${Math.min(...values)}, and ${Math.min(...values)} is printed`,
          ],
        ],
        figure: {
          label:
            "The flowchart for the lowest of three numbers. Set min to x. If y is smaller, min becomes y. If z is smaller, min becomes z. Then print min.",
          draw: extreme("min", "<"),
        },
      };
    },
    (rand) => {
      const [m, cm, mm] = rand.of([
        [3, 47, 6],
        [2, 85, 4],
        [5, 12, 9],
      ]);
      const all = m * 1000 + cm * 10 + mm;
      const rest = all % 1000;
      return {
        ask: "A sensor gives a length in whole millimetres. Write an algorithm that turns it into metres, centimetres and millimetres, and draw the flowchart.",
        guide: [
          [
            2,
            `The steps: 1. Start. 2. Read \`n\`. 3. \`m = n / 1000\` and \`n = n % 1000\`. 4. \`c = n / 10\` and \`n = n % 10\`. 5. Print \`m\`, \`c\`, \`n\`. 6. Stop`,
          ],
          [
            2,
            "The flowchart: no diamond is needed, because nothing is asked. Ovals, slanted boxes, plain boxes, and an arrow between each two",
          ],
          [
            1,
            `An example: ${all} mm. ${all} / 1000 gives ${m} m, and ${rest} is left. ${rest} / 10 gives ${cm} cm, and ${mm} mm is left${listing(`
scanf("%d", &n);
m = n / 1000;
n = n % 1000;
c = n / 10;
n = n % 10;
printf("%d m %d cm %d mm", m, c, n);`)}`,
          ],
        ],
        figure: {
          label:
            "The flowchart for a length. Read n. Then m is n divided by 1000, and n becomes the rest. Then c is n divided by 10, and n becomes the rest. Print m, c and n.",
          draw: units(
            "n",
            [
              ["m = n / 1000", "n = n % 1000"],
              ["c = n / 10", "n = n % 10"],
            ],
            "m, c, n",
          ),
        },
      };
    },
  ],
  past: {
    test: [
      "0a2b7a22-2019-4f4b-b79b-18c1c630e28a",
      "d85ef4cc-47d4-4319-b6e3-3371e3dafdc0",
      "302f3166-3fae-4415-934b-fa65478a4f1e",
    ],
    final: [
      "1e054752-8860-4b77-98d4-ceaee87c82ab",
      "f8e5599b-047f-42d2-a9fd-9596dd54598d",
      "7829cbb3-af2d-43ca-8c7c-f5f700407e8d",
      "30baf2bf-c01b-470d-886d-89cf52fec9b9",
      "37e3e0e0-4685-4d32-a32f-5e2ca4928a0c",
      "9923d767-1054-4367-8286-932a8a5074f6",
    ],
  },
};
export default lesson;
