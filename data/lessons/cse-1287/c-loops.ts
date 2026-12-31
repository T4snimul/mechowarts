import { arrow, box, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { code, diamond, hot, listing, on, row, way } from "./parts-cse1287-c";

/** A do while loop: the body comes first, and the question after it. */
const bodyFirst: Draw = [
  arrow(330, -8, 330, 36),
  box(230, 40, 200, 70, "read n", { part: "body", tone: "action" }),
  arrow(330, 110, 330, 166),
  diamond(330, 230, 220, 120, "n <= 0", { part: "test" }),
  way(
    [
      [220, 230],
      [110, 230],
      [110, 75],
      [226, 75],
    ],
    { part: "back", tone: "action" },
  ),
  text(166, 256, "true", { part: "back", tone: "action" }),
  arrow(330, 290, 330, 390, { part: "exit" }),
  text(384, 336, "false", { part: "exit" }),
];

const lesson: Lesson = {
  id: "c-loops",
  course: "CSE 1287",
  title: "Loops: for, while and do while",
  topics: ["Loops"],
  asked:
    "Six of the ten finals from 2014 to 2024 asked how while and do while differ or when to take which, mostly for 3 marks. Class tests and finals also like short loops, where you say what is printed.",
  recap: "write",
  stages: {
    flow: {
      label:
        "A flow chart of a loop. It starts with i equals 1. The question is whether i is at most 3. When it is true, i is printed and grows by one, and the way goes back to the question. When it is false, the program goes on. It prints 1 2 3.",
      draw: [
        box(6, 30, 124, 60, "i = 1", { part: "start" }),
        arrow(130, 60, 210, 60, { part: "start" }),
        diamond(300, 60, 172, 112, "i <= 3", { part: "test" }),
        arrow(300, 116, 300, 172, { part: "body", tone: "action" }),
        text(342, 142, "true", { part: "body", tone: "action" }),
        box(210, 176, 180, 60, "print i", { part: "body", tone: "action" }),
        arrow(300, 236, 300, 286, { part: "step" }),
        box(210, 290, 180, 60, "i++", { part: "step" }),
        way(
          [
            [210, 320],
            [168, 320],
            [168, 68],
          ],
          { part: "back", tone: "action" },
        ),
        arrow(386, 60, 536, 60, { part: "exit" }),
        text(454, 32, "false", { part: "exit" }),
        box(540, 30, 134, 60, "go on", { part: "exit" }),
        text(560, 200, "prints", { part: "out", tone: "soft" }),
        text(560, 242, "1 2 3", { part: "out" }),
      ],
    },
    while: {
      steps: code(
        "int i = 1, sum = 0;",
        "while (i <= 4) {",
        "  sum = sum + i;",
        "  i++;",
        "}",
      ),
    },
    for: {
      steps: code(
        "int i, sum = 0;",
        "for (i = 1; i <= 4; i++)",
        "  sum = sum + i;",
      ),
    },
    trace: {
      head: ["`i`", "`i <= 4`", "`sum`"],
      rows: [
        ["1", "true", "0 + 1 = 1"],
        ["2", "true", "1 + 2 = 3"],
        ["3", "true", "3 + 3 = 6"],
        ["4", "true", "6 + 4 = 10"],
        ["5", "false", "stays 10"],
      ],
    },
    do: {
      label:
        "A flow chart. First n is read. Then comes the question whether n is zero or less. When it is true, the way goes back and n is read again. When it is false, the program goes on.",
      draw: bodyFirst,
    },
    doCode: {
      steps: code("do {", '  scanf("%d", &n);', "} while (n <= 0);"),
    },
    versus: {
      head: ["", "`while`", "`do while`"],
      rows: [
        ["Asks", "before the body", "after the body"],
        ["Runs at least", "0 times", "1 time"],
        ["Semicolon", "none behind the brackets", "one at the very end"],
        ["Good for", "a file that can be empty", "a menu, a password"],
      ],
    },
    trap: {
      label:
        "A for loop from 1 to 3 with a semicolon right behind its brackets. So its body is empty. i runs through 1, 2, 3 and stops at 4. The printf below it runs once and prints 4.",
      draw: [
        text(396, 40, "for (i = 1; i <= 3; i++)", { at: "end", part: "for" }),
        box(404, 14, 40, 52, ";", { part: "semi", tone: "action" }),
        text(462, 40, "empty body", {
          at: "start",
          part: "semi",
          tone: "action",
        }),
        text(106, 112, 'printf("%d", i);', { at: "start", part: "print" }),
        text(66, 222, "i =", { part: "i" }),
        row(110, 190, 90, ["1", "2", "3", "4"], {
          part: "i",
          index: ["true", "true", "true", "false"],
          looks: { 3: { part: "i last", tone: "action" } },
        }),
        text(560, 222, "prints 4", on("last", hot)),
      ],
    },
    after: {
      head: ["`i++ < 3`", "", "`i` in the body"],
      rows: [
        ["0 < 3", "true", "1"],
        ["1 < 3", "true", "2"],
        ["2 < 3", "true", "3"],
        ["3 < 3", "false", "body is over, `i` = 4"],
      ],
    },
    endless: {
      steps: code(
        "while (1) {",
        "  t = readSensor();",
        "  setHeater(t < 60);",
        "}",
      ),
    },
    write: {
      steps: [
        "Start, question, body, step",
        "`for (start; test; step) body`",
        "`while`: asks first, 0 or more times",
        "`do ... while ( );` asks later, 1 or more times",
        "Trace: one row for each round, also the one that ends it",
        "Look for a `;` behind the brackets",
        "`i++` gives the old value, `++i` the new one",
      ],
    },
  },
  scenes: [
    {
      id: "parts",
      title: "What every loop needs",
      lines: [
        {
          say: "To print one, two, three, you could write three lines. For a thousand numbers, you need a loop.",
          text: "To print 1, 2, 3, you could write three lines. For a thousand numbers, you need a **loop**.",
          cue: "flow:out",
        },
        {
          say: "First, something has to start. Here a counter i gets the value one. That happens only once.",
          text: "First, something has to start. Here a counter `i` gets the value 1. That happens only once.",
          cue: "flow:start",
        },
        {
          say: "Then comes the question. While it is true, the body of the loop runs.",
          text: "Then comes the question. While it is true, the **body** of the loop runs.",
          cue: "flow:test,body",
        },
        {
          say: "After the body, i grows by one, and the way goes back to the question. Without this step, the loop never ends.",
          text: "After the body, `i` grows by one, and the way goes back to the question. Without this step, the loop never ends.",
          cue: "flow:step,back,test",
        },
        {
          say: "As soon as the question is false, the program leaves the loop and goes on.",
          cue: "flow:test,exit",
        },
      ],
    },
    {
      id: "same",
      title: "for and while",
      lines: [
        {
          say: "Let's add the numbers from one to four. In a while loop, start, question and step stand in three places.",
          text: "Let's add the numbers from 1 to 4. In a `while` loop, start, question and step stand in three places.",
          cue: "while:5",
        },
        {
          say: "A for loop puts all three in one line, so you can't forget the step. Take it when you know how often it runs.",
          text: "A `for` loop puts all three in one line, so you can't forget the step. Take it when you know how often it runs.",
          cue: "for:3",
          formula: "\\texttt{for (start; test; step)}",
        },
        {
          say: "To find what a loop does, make a table with one row for each round. After the first one, the sum is one.",
          text: "To find what a loop does, make a table with one row for each round. After the first one, `sum` is 1.",
          cue: "trace:1",
          formula: "",
        },
        {
          say: "Then two, three and four are added. The sum is ten now.",
          text: "Then 2, 3 and 4 are added. `sum` is 10 now.",
          cue: "trace:4",
        },
        {
          say: "Don't forget the last row. The counter becomes five, the question is false, and i keeps this five after the loop.",
          text: "Don't forget the last row. `i` becomes 5, the question is false, and `i` keeps this 5 after the loop.",
          cue: "trace:5",
        },
      ],
      stop: {
        question:
          "`for (i = 2; i <= 9; i = i + 3)` How often does the body run, and what is `i` after the loop?",
        say: "Look at this for loop. How often does the body run, and what is i after the loop?",
        choices: [
          "3 times, and then `i` is 11",
          "3 times, and then `i` is 8",
          "4 times, and then `i` is 11",
          "8 times, and then `i` is 10",
        ],
        answer: 0,
        because:
          "It runs for 2, 5 and 8. Then `i` becomes 11, and 11 <= 9 is false. So `i` leaves with the first value that fails the test.",
      },
    },
    {
      id: "do",
      title: "do while asks later",
      lines: [
        {
          say: "Sometimes you can't ask before you have done something. You have to read a number before you can check it.",
          cue: "do:body",
        },
        {
          say: "A do while loop runs the body first and asks after it. If n is not positive, it reads again.",
          text: "A `do while` loop runs the body first and asks after it. If `n` is not positive, it reads again.",
          cue: "do:test,back",
        },
        {
          say: "In code, the question stands at the end. Mind the semicolon behind it.",
          cue: "doCode:3",
        },
        {
          say: "So this is the difference. A while loop may run zero times. A do while loop always runs at least once.",
          text: "So this is the difference. A `while` loop may run zero times. A `do while` loop always runs at least once.",
          cue: "versus:2",
        },
        {
          say: "Take while for a file that may be empty. Take do while for a menu, which has to be shown once anyway.",
          text: "Take `while` for a file that may be empty. Take `do while` for a menu, which has to be shown once anyway.",
          cue: "versus:4",
        },
      ],
    },
    {
      id: "traps",
      title: "Small traps",
      lines: [
        {
          say: "Exams like this trap. There is a semicolon right behind the brackets. So the body is empty.",
          cue: "trap:for,semi",
        },
        {
          say: "The loop only counts, until i is four. Then the print line runs a single time, and four is what you see.",
          text: "The loop only counts, until `i` is 4. Then the `printf` runs a single time, and 4 is what you see.",
          cue: "trap:print,i,last",
        },
        {
          say: "Another one is a plus plus inside the question. It compares with the old value first, and then adds one.",
          text: "Another one is a `++` inside the question. `i++` compares with the old value first, and then adds one.",
          cue: "after:3",
        },
        {
          say: "It adds one in the last test as well, although that one is false. So i ends at four here.",
          text: "It adds one in the last test as well, although that one is false. So `i` ends at 4 here.",
          cue: "after:4",
        },
        {
          say: "A question that is always true makes an endless loop. A robot needs one, because it reads its sensors until you switch it off.",
          cue: "endless:4",
        },
      ],
      stop: {
        question:
          '`int i = 8; do { printf("%d ", i); i++; } while (i < 5);` What does it print?',
        say: "The variable i is eight, and this loop should run while i is below five. What does it print?",
        choices: [
          "Nothing",
          "`8 9 10` and so on, without an end",
          "`8`",
          "`5 6 7 8`",
        ],
        answer: 2,
        because:
          "The body runs before anybody asks, so 8 is printed. Then `i` is 9, 9 < 5 is false, and the loop ends.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Every loop has a start, a question, a body and a step. Check that you wrote all four.",
          cue: "write:2",
        },
        {
          say: "While asks before the body, and do while asks after it. Draw both flow charts, that shows it best.",
          text: "`while` asks before the body, and `do while` asks after it. Draw both flow charts, that shows it best.",
          cue: "write:4",
        },
        {
          say: "For an output, write the table, with the last row where the question is false.",
          cue: "write:5",
        },
        {
          say: "Before you start, look for a semicolon behind the brackets, and at the place of plus plus.",
          text: "Before you start, look for a `;` behind the brackets, and at the place of `++`.",
          cue: "write:7",
        },
      ],
    },
  ],
  practice: (rand) => {
    const from = rand.of([1, 2, 3]);
    const step = rand.of([2, 3, 4]);
    const times = rand.of([4, 5]);
    const values = Array.from({ length: times }, (_, i) => from + i * step);
    const total = values.reduce((a, b) => a + b, 0);
    const start = rand.of([20, 25, 30]);
    const less = rand.of([4, 6, 7]);
    const limit = rand.of([3, 5]);
    // As the program does it: at least one round.
    let runs = 0;
    let n = start;
    do {
      runs++;
      n -= less;
    } while (n > limit);
    const end = rand.of([10, 14, 16, 20]);
    const by = rand.of([3, 6]);
    const stops = Math.ceil(end / by) * by;
    const many = rand.of([4, 6, 7, 9]);
    return [
      number(
        `What does this program print?${listing(`
#include <stdio.h>
int main() {
  int i, sum = 0;
  for (i = ${from}; i < ${from + times * step}; i += ${step})
    sum += i;
  printf("%d", sum);
  return 0;
}`)}`,
        total,
        "",
        `\`i\` takes the values ${values.join(", ")}. The next one, ${from + times * step}, fails the test. ${values.join(" + ")} = ${total}.`,
        0.5,
      ),
      number(
        `How often does the body run? The program prints it.${listing(`
#include <stdio.h>
int main() {
  int x = ${start}, runs = 0;
  do {
    runs++;
    x = x - ${less};
  } while (x > ${limit});
  printf("%d", runs);
  return 0;
}`)}`,
        runs,
        "times",
        `After each round \`x\` is ${Array.from({ length: runs }, (_, i) => start - (i + 1) * less).join(", ")}. The last one is not above ${limit}, so it ends after ${runs} rounds.`,
        0.5,
      ),
      number(
        `Look at every sign. What does this program print?${listing(`
#include <stdio.h>
int main() {
  int i;
  for (i = 0; i < ${end}; i += ${by});
    printf("%d", i);
  return 0;
}`)}`,
        stops,
        "",
        `The semicolon behind the brackets is the whole body, so the loop only counts. It stops at the first value that is not below ${end}, and that is ${stops}. Then \`printf\` runs once.`,
        0.5,
      ),
      number(
        `\`int i = 0; while (i++ < ${many}) ;\` What is \`i\` after the loop?`,
        many + 1,
        "",
        `The last test compares ${many} < ${many}, which is false. But \`i++\` still adds one, so \`i\` is ${many + 1}.`,
        0.5,
      ),
      order(
        rand,
        '`for (i = 1; i <= 3; i++) printf("%d", i);` Put in order what happens first.',
        [
          "`i = 1` runs",
          "`i <= 3` is tested with 1",
          "`printf` prints 1",
          "`i++` makes it 2",
          "`i <= 3` is tested with 2",
        ],
        "The start runs once. The question is asked before each round, and the step comes after the body.",
      ),
      sort(
        rand,
        "Which loop fits better?",
        {
          "`while`": [
            "Read a file that may be empty",
            "Cool down, if it is too hot at all",
            "Take out items, if there are any",
          ],
          "`do while`": [
            "Show a menu until the user picks 0",
            "Ask for a password until it is right",
            "Read a number until it is positive",
          ],
        },
        "The question is whether the body has to run at least once. A menu has to be shown before anybody can choose. An empty file has nothing to read.",
      ),
      choice(
        rand,
        `\`int k = ${rand.of([12, 15, 18])};\` What is the difference between \`while (k < 10) k++;\` and \`do k++; while (k < 10);\`?`,
        [
          "The first changes nothing, the second adds one",
          "Both change nothing, because `k < 10` is false",
          "Both add one, and then they stop",
          "The first adds one, the second never ends",
        ],
        "`while` asks first and never enters. `do while` runs its body once before it asks, so `k` grows by one.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "How does a `while` loop differ from a `do ... while` loop? Show it with an example, and name one case where `do ... while` is the better choice.",
      guide: [
        [
          1,
          "`while` asks before the body, so it may run zero times. `do ... while` asks after the body, so it runs at least once",
        ],
        [
          1,
          `The same condition, false from the start. The first loop prints nothing, the second prints \`9\`${listing(`
#include <stdio.h>
int main() {
  int i = 9;
  while (i < 5)
    printf("%d", i++);
  do
    printf("%d", i++);
  while (i < 5);
  return 0;
}`)}`,
        ],
        [
          1,
          "Better for a menu, a password or a number that has to be checked: you have to read it once before you can ask whether it is right",
        ],
      ],
      figure: {
        label:
          "The flow chart of do while: read n, then ask whether n is zero or less, and go back when it is true.",
        draw: bodyFirst,
      },
    }),
    (rand) => {
      const [low, high] = rand.of([
        [50, 90],
        [200, 260],
        [300, 350],
      ]);
      const by = rand.of([6, 8, 9]);
      const all = Array.from(
        { length: high - low - 1 },
        (_, i) => low + 1 + i,
      ).filter((one) => one % by === 0);
      const sum = all.reduce((a, b) => a + b, 0);
      return {
        ask: `Write a C program that counts all whole numbers greater than ${low} and less than ${high} that can be divided by ${by}, and adds them up. What does it print?`,
        guide: [
          [
            1,
            `A counter and a sum, both zero at the start${listing(`
#include <stdio.h>
int main() {
  int i, count = 0, sum = 0;`)}`,
          ],
          [
            1,
            `The loop, without the two borders${listing(`
  for (i = ${low + 1}; i < ${high}; i++) {`)}`,
          ],
          [
            2,
            `No rest means that it can be divided. Then count and add${listing(`
    if (i % ${by} == 0) {
      count++;
      sum = sum + i;
    }
  }`)}`,
          ],
          [
            1,
            `Print after the loop. The numbers are ${all.join(", ")}, so it prints \`${all.length} ${sum}\`${listing(`
  printf("%d %d", count, sum);
  return 0;
}`)}`,
          ],
        ],
      };
    },
  ],
  past: {
    test: [
      "36af4663-983a-4873-b11f-6816d6826339",
      "c3a91f1a-79da-4dd3-a56a-54087ceeb637",
      "dbcb27f2-60b8-491f-b29d-62c964b39876",
    ],
    final: [
      "36af4663-983a-4873-b11f-6816d6826339",
      "b1f33366-2188-4ecf-ba49-d08bf2908d82",
      "08c6ae4c-0987-4c44-b48a-4aec15ce53be",
      "c6cdc461-f0f1-4916-9465-d842f935161b",
      "edd6c36c-360f-4cf4-b31c-c82309209fc1",
    ],
  },
};
export default lesson;
