import { arrow, box, dot, line, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  code,
  diamond,
  hot,
  listing,
  on,
  program,
  tidy,
  variable,
  way,
} from "./parts-cse1287-c";

/** Where a mark lies on the line of the grades. */
const at = (mark: number) => 40 + mark * 6;

const lesson: Lesson = {
  id: "c-decisions",
  course: "CSE 1287",
  title: "Decisions: if, else and switch",
  topics: ["Decision making"],
  asked:
    "Seven of the ten finals from 2014 to 2024 asked for it, for 2 to 4 marks a part: how switch differs from if, a small program with switch, or what a given piece of code does.",
  recap: "write",
  stages: {
    flow: {
      label:
        "A flow chart. The question is whether t is below 60. When it is true, the heater goes on. When it is false, the heater goes off. Then both ways meet again.",
      draw: [
        arrow(340, -8, 340, 26),
        diamond(340, 90, 270, 124, "t < 60", { part: "ask" }),
        way(
          [
            [205, 90],
            [130, 90],
            [130, 186],
          ],
          { part: "yes", tone: "action" },
        ),
        text(158, 62, "true", { part: "yes", tone: "action" }),
        box(20, 190, 220, 70, "heater on", { part: "yes", tone: "action" }),
        way(
          [
            [475, 90],
            [550, 90],
            [550, 186],
          ],
          { part: "no" },
        ),
        text(524, 62, "false", { part: "no" }),
        box(440, 190, 220, 70, "heater off", { part: "no" }),
        path("M130 260V330H340", { part: "yes", tone: "action" }),
        path("M550 260V330H340", { part: "no" }),
        arrow(340, 330, 340, 400),
      ],
    },
    truth: {
      head: ["In the brackets", "Its value", "So it is"],
      rows: [
        ["`5 > 3`", "1", "true"],
        ["`5 < 3`", "0", "false"],
        ["`7`", "7", "true"],
        ["`-2`", "-2", "true"],
        ["`x == 0`", "1 or 0", "a question"],
        ["`x = 0`", "0", "always false"],
      ],
    },
    braces: {
      label:
        "Code: x and y are 5. If x is above 9, x becomes 0. Below it stands y equals 0, moved to the right as well. Only the first of the two lines belongs to the if. At the end x is 5 and y is 0.",
      draw: [
        program(
          34,
          60,
          ["int x = 5, y = 5;", "if (x > 9)", "    x = 0;", "    y = 0;"],
          66,
        ),
        path("M16 92h270v136h-270z", { part: "own", tone: "action" }),
        path("M16 232h270v56h-270z", { part: "free", dashed: true }),
        variable(400, 120, 100, "x", "5", { part: "x" }),
        variable(540, 120, 100, "y", "5", on("before")),
        variable(540, 120, 100, "y", "0", on("after", hot)),
        text(520, 250, "always runs", on("after", hot)),
        way(
          [
            [290, 260],
            [424, 260],
          ],
          on("after", hot),
        ),
      ],
    },
    ladder: {
      steps: code(
        "if (m >= 80) g = 'A';",
        "else if (m >= 60) g = 'B';",
        "else if (m >= 40) g = 'C';",
        "else g = 'F';",
      ),
    },
    marks: {
      label:
        "A line from 0 to 100. Below 40 is F, from 40 is C, from 60 is B and from 80 is A. The mark 72 lies in the part of B.",
      draw: [
        line(at(0), 220, at(100), 220),
        [0, 40, 60, 80, 100].map((mark) => [
          line(at(mark), 206, at(mark), 234),
          text(at(mark), 260, String(mark), { small: true }),
        ]),
        [
          [20, "F"],
          [50, "C"],
          [70, "B"],
          [90, "A"],
        ].map(([mark, name]) =>
          text(at(Number(mark)), 160, String(name), {
            part: String(name),
          }),
        ),
        dot(at(72), 220, hot),
        arrow(at(72), 330, at(72), 238, { part: "m", tone: "action" }),
        text(at(72), 352, "m = 72", { part: "m", tone: "action" }),
        path(`M${at(40)} 100V80H${at(100)}V100`, on("wrong")),
        text(at(70), 50, "m >= 40", on("wrong")),
      ],
    },
    short: {
      label:
        "max equals: a greater than b, question mark, a, colon, b. When the question is true, the value is a. When it is false, the value is b.",
      draw: [
        text(86, 200, "max =", { part: "store" }),
        box(150, 165, 160, 70, "a > b", { part: "ask" }),
        text(343, 200, "?", { part: "ask" }),
        box(376, 165, 90, 70, "a", { part: "yes", tone: "action" }),
        text(501, 200, ":", { part: "no" }),
        box(536, 165, 90, 70, "b", { part: "no" }),
        path("M230 160C250 90 400 90 419 158m-12 -11l12 11l6 -16", {
          part: "yes",
          tone: "action",
        }),
        text(326, 74, "true", { part: "yes", tone: "action" }),
        path("M230 240C260 330 550 330 580 242m-11 12l11 -12l8 15", {
          part: "no",
        }),
        text(404, 342, "false", { part: "no" }),
      ],
    },
    jump: {
      label:
        "A switch on n. Case 1 prints A and has no break. Case 2 prints B and has a break. Default prints C. For n equal to 1 it prints AB, for 2 it prints B, and for 7 it prints C.",
      draw: [
        program(
          170,
          16,
          [
            "switch (n) {",
            'case 1: printf("A");',
            'case 2: printf("B");',
            "    break;",
            'default: printf("C");',
            "}",
          ],
          64,
        ),
        (
          [
            ["one", "n = 1", 80, 208, "AB"],
            ["two", "n = 2", 144, 208, "B"],
            ["seven", "n = 7", 272, 272, "C"],
          ] as const
        ).map(([part, name, from, to, out]) => [
          text(74, 16, name, on(part, hot)),
          way(
            [
              [74, 40],
              [74, from],
              [158, from],
            ],
            on(part, hot),
          ),
          way(
            [
              [506, from - 12],
              [506, to + 14],
            ],
            on(part, hot),
          ),
          text(598, 144, "prints", on(part)),
          text(598, 186, out, on(part, hot)),
        ]),
        way(
          [
            [300, 208],
            [540, 208],
            [540, 336],
            [206, 336],
          ],
          on("out", hot),
        ),
      ],
    },
    versus: {
      head: ["", "`if else`", "`switch`"],
      rows: [
        ["Tests", "any question", "one fixed value"],
        ["Ranges", "`m >= 60`", "no"],
        ["Picks", "first true one", "same value"],
        ["Stops", "by itself", "at a `break`"],
        ["Rest", "`else`", "`default`"],
      ],
    },
    jumps: {
      head: ["", "Jumps to", "Allowed in"],
      rows: [
        ["`break`", "behind the loop or `switch`", "a loop or a `switch`"],
        ["`goto`", "a label", "the same function"],
      ],
    },
    write: {
      steps: [
        "Zero is false, all other numbers are true",
        "No braces: `if` has one statement",
        "The first true `else if` wins",
        "`v = (test) ? yes : no;`",
        "`switch`: no ranges, no decimals",
        "`break` after each `case`, not needed after the last",
        "`goto`: hard to follow, use loops and functions",
      ],
    },
  },
  scenes: [
    {
      id: "if",
      title: "One question, two ways",
      lines: [
        {
          say: "A furnace is too cold below sixty degrees. Then its heater has to go on. Otherwise it goes off.",
          text: "A furnace is too cold below 60 degrees. Then its heater has to go on. Otherwise it goes off.",
          cue: "flow",
        },
        {
          say: "In C, the question stands in brackets behind the word if. It is called the condition.",
          text: "In C, the question stands in brackets behind the word `if`. It is called the **condition**.",
          cue: "flow:ask",
          formula: "\\texttt{if (t < 60)}",
        },
        {
          say: "When it is true, the statement behind it runs. When it is false, the one behind else runs. Never both.",
          text: "When it is true, the statement behind it runs. When it is false, the one behind `else` runs. Never both.",
          cue: "flow:yes,no",
        },
        {
          say: "C has a simple rule for true. Zero is false, and every other number is true, also a negative one.",
          cue: "truth:4",
          formula: "",
        },
        {
          say: "So take care with the equals sign. Two of them ask. A single one stores zero in x, and that is false every time.",
          text: "So take care with the equals sign. `==` asks. A single `=` stores 0 in `x`, and that is false every time.",
          cue: "truth:6",
        },
      ],
    },
    {
      id: "belong",
      title: "What belongs to the if?",
      lines: [
        {
          say: "Look at this trap. Two lines are moved to the right, but there are no braces.",
          cue: "braces:l1,l2,l3,l4,x,before",
        },
        {
          say: "Without braces, only one statement belongs to the if. Here x is not above nine, so that one is skipped.",
          text: "Without braces, only **one** statement belongs to the `if`. Here `x` is not above 9, so that one is skipped.",
          cue: "braces:l2,l3,own,x,before",
        },
        {
          say: "The next line always runs. The compiler doesn't care about the space in front of it. So y becomes zero.",
          text: "The next line always runs. The compiler doesn't care about the space in front of it. So `y` becomes 0.",
          cue: "braces:l4,free,after,x",
        },
        {
          say: "For more than two ways, put one question after the other. The first true one wins, and all others are skipped.",
          cue: "ladder:4",
        },
        {
          say: "A mark of seventy two fails the first test and passes the second. So the grade is B.",
          text: "A mark of 72 fails the first test and passes the second. So the grade is B.",
          cue: "marks:B,m",
        },
        {
          say: "Ask for forty first, and seventy two gets a C. So start with the highest border.",
          text: "Ask for 40 first, and 72 gets a C. So start with the highest border.",
          cue: "marks:m,wrong,C",
        },
      ],
      stop: {
        question:
          "`int a = 2, b = 2;` Then `if (a > 5) a = 9; b = 9;` What are the values now?",
        say: "Both a and b are two. Look at the if behind them. What are the values now?",
        choices: [
          "`a` is 2 and `b` is 2",
          "`a` is 2 and `b` is 9",
          "`a` is 9 and `b` is 9",
          "`a` is 9 and `b` is 2",
        ],
        answer: 1,
        because:
          "Without braces only `a = 9;` belongs to the `if`, and it is skipped. `b = 9;` is a statement of its own, so it always runs.",
      },
    },
    {
      id: "short",
      title: "The conditional operator",
      lines: [
        {
          say: "Often both ways only store a value. Then the conditional operator is shorter. It has three parts.",
          text: "Often both ways only store a value. Then the **conditional operator** is shorter. It has three parts.",
          cue: "short",
        },
        {
          say: "First comes the question. If it is true, the value behind the question mark is taken, here a.",
          text: "First comes the question. If it is true, the value behind the `?` is taken, here `a`.",
          cue: "short:ask,yes",
        },
        {
          say: "If it is false, the value behind the colon is taken. So max gets the larger one of the two.",
          text: "If it is false, the value behind the `:` is taken. So `max` gets the larger one of the two.",
          cue: "short:store,ask,no",
        },
        {
          say: "It can replace an if else that chooses a value. For whole blocks of statements, you still need if.",
          text: "It can replace an `if ... else` that chooses a value. For whole blocks of statements, you still need `if`.",
          cue: "short",
        },
      ],
    },
    {
      id: "switch",
      title: "Switch: jump to a value",
      lines: [
        {
          say: "A switch looks at one value and jumps to the case with the same value. For two, it jumps here and prints B.",
          text: "A `switch` looks at one value and jumps to the `case` with the same value. For 2, it jumps here and prints B.",
          cue: "jump:two,l1,l3",
        },
        {
          say: "Then break leaves the switch. Without it, the program runs on into the next case.",
          text: "Then `break` leaves the `switch`. Without it, the program runs on into the next `case`.",
          cue: "jump:out,l4,l6",
        },
        {
          say: "Here case one has no break. So for one, it prints A, falls into case two, and prints B as well.",
          text: "Here `case 1` has no `break`. So for 1, it prints A, falls into `case 2`, and prints B as well.",
          cue: "jump:one,l2,l3,l4",
        },
        {
          say: "Any other value goes to default. It is the last one, so the switch ends there without a break.",
          text: "Any other value goes to `default`. It is the last one, so the `switch` ends there without a `break`.",
          cue: "jump:seven,l5",
        },
        {
          say: "But a switch only compares with fixed whole numbers or letters. For a range or a decimal number, take if.",
          text: "But a `switch` only compares with fixed whole numbers or letters. For a range or a decimal number, take `if`.",
          cue: "versus:5",
        },
        {
          say: "Go to can jump to any label in its function. With many of them, nobody can follow the way any more, so avoid it.",
          text: "`goto` can jump to any label in its function. With many of them, nobody can follow the way any more, so avoid it.",
          cue: "jumps:2",
        },
      ],
      stop: {
        question:
          "`case 1:` prints A, `case 2:` prints B, `default:` prints C, and nobody wrote a `break`. What does `n = 2` print?",
        say: "Case one prints A, case two prints B, default prints C, and nobody wrote a break. What is printed when n is two?",
        choices: ["B", "ABC", "AB", "BC"],
        answer: 3,
        because:
          "It jumps to `case 2` and prints B. Nothing stops it there, so it falls on into `default` and prints C too. What stands above `case 2` is never reached.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "To follow a program, first mark what belongs to each if. Then go line by line.",
          cue: "write:3",
        },
        {
          say: "Write the conditional operator as question, value if true, value if false.",
          cue: "write:4",
        },
        {
          say: "For the difference, say what each one tests, whether it can take ranges, and that switch needs break.",
          cue: "write:6",
        },
        {
          say: "In a program with switch, never forget default, for a wrong key.",
          cue: "jump:seven,l5",
        },
        {
          say: "And about go to: it breaks the order of the program, so errors are hard to find.",
          text: "And about `goto`: it breaks the order of the program, so errors are hard to find.",
          cue: "write:7",
        },
      ],
    },
  ],
  practice: (rand) => {
    const x = rand.of([3, 4, 6, 7]);
    const limit = rand.of([8, 9, 12]);
    const add = rand.of([2, 5, 10]);
    const n = rand.of([1, 2, 3, 4]);
    const parts = rand.mix([10, 20, 40]);
    const sum = n > 3 ? 5 : parts.slice(n - 1).reduce((a, b) => a + b, 0);
    const [a, b] = rand.of([
      [14, 9],
      [6, 17],
      [23, 11],
      [8, 21],
    ]);
    const low = rand.of([10, 20, 30]);
    return [
      number(
        `What does this program print?${listing(`
#include <stdio.h>
int main() {
  int x = ${x}, y = 1;
  if (x > ${limit})
    x = x + ${add};
    y = y + ${add};
  printf("%d", x + y);
  return 0;
}`)}`,
        x + 1 + add,
        "",
        `${x} is not above ${limit}, so \`x\` stays ${x}. There are no braces, so \`y = y + ${add};\` always runs and gives ${1 + add}. The sum is ${x} + ${1 + add} = ${x + 1 + add}.`,
        0.5,
      ),
      number(
        `What does this program print?${listing(`
#include <stdio.h>
int main() {
  int n = ${n}, sum = 0;
  switch (n) {
    case 1: sum += ${parts[0]};
    case 2: sum += ${parts[1]};
    case 3: sum += ${parts[2]};
            break;
    default: sum += 5;
  }
  printf("%d", sum);
  return 0;
}`)}`,
        sum,
        "",
        n > 3
          ? "No `case` has the value 4, so it goes to `default`, and `sum` is 5."
          : n === 3
            ? `It jumps to \`case 3\`, adds ${parts[2]}, and \`break\` leaves the \`switch\`.`
            : `It jumps to \`case ${n}\` and falls on until the \`break\` behind \`case 3\`: ${parts.slice(n - 1).join(" + ")} = ${sum}.`,
        0.5,
      ),
      number(
        `What does \`printf("%d", (a > b) ? a - b : b - a);\` print for \`a = ${a}\` and \`b = ${b}\`?`,
        Math.abs(a - b),
        "",
        a > b
          ? `${a} > ${b} is true, so the value behind the \`?\` is taken: ${a} - ${b} = ${a - b}. This line always gives the distance between the two.`
          : `${a} > ${b} is false, so the value behind the \`:\` is taken: ${b} - ${a} = ${b - a}. This line always gives the distance between the two.`,
        0.5,
      ),
      choice(
        rand,
        `Which \`if\` does the same as \`t = (t < ${low}) ? ${low} : t;\`?`,
        [
          `\`if (t < ${low}) t = ${low};\``,
          `\`if (t > ${low}) t = ${low};\``,
          `\`if (t = ${low}) t < ${low};\``,
          `\`if (t < ${low}) ${low} = t;\``,
        ],
        `When \`t\` is below ${low}, it becomes ${low}. Otherwise it gets its own value again, so nothing changes. That keeps \`t\` from falling below ${low}.`,
      ),
      order(
        rand,
        "`m` is a mark from 0 to 100. Put the lines in order, so that every mark gets the right grade: A from 80, B from 60, C from 40.",
        [
          "`if (m >= 80) g = 'A';`",
          "`else if (m >= 60) g = 'B';`",
          "`else if (m >= 40) g = 'C';`",
          "`else g = 'F';`",
        ],
        "The first true test wins. With 40 before 60, a mark of 72 would already stop at C.",
      ),
      sort(
        rand,
        "Which of these decisions can one `switch` make directly, and which need `if`?",
        {
          "`switch` can do it": [
            "Key U, D, L or R moves a robot",
            "Number 1 to 7 becomes a day",
            "`+`, `-`, `*` or `/` picks the sum",
          ],
          "Needs `if`": [
            "Voltage above 4.2 V",
            "Is `a` larger than `b`?",
            "Both switches are pressed",
          ],
        },
        "A `case` is one fixed whole number or letter. It can't hold a range, a comparison, a decimal number or a question about two variables.",
      ),
      choice(
        rand,
        "Somebody writes `if (a > b) { break; }` in `main`, with no loop and no `switch` around it. What happens?",
        [
          "The compiler reports an error",
          "The program ends there",
          "Only the `else` part is skipped",
          "Nothing, `break` is ignored",
        ],
        "`break` leaves a loop or a `switch`. When there is none around it, it has nothing to leave, and the program is not compiled.",
      ),
    ];
  },
  written: [
    (rand) => {
      const a = rand.of([20, 30, 60]);
      const b = rand.of([20, 30, 60]);
      return {
        ask: `Write a C program with \`switch\`. It reads two resistances and a letter. For \`s\` it prints the resistance of both in series, for \`p\` in parallel, and for any other letter it says that the letter is wrong. What does it print for ${a}, ${b} and \`p\`?`,
        guide: [
          [
            1,
            `Read two decimal numbers and one letter. The space before \`%c\` skips the Enter key${listing(`
#include <stdio.h>
int main() {
  float a, b;
  char key;
  scanf("%f %f", &a, &b);
  scanf(" %c", &key);`)}`,
          ],
          [
            2,
            `One \`case\` for each letter, each with a \`break\`${listing(`
  switch (key) {
    case 's':
      printf("%.1f ohm", a + b);
      break;
    case 'p':
      printf("%.1f ohm",
             a * b / (a + b));
      break;`)}`,
          ],
          [
            0.5,
            `\`default\` for all other letters${listing(`
    default:
      printf("Wrong letter");
  }
  return 0;
}`)}`,
          ],
          [
            0.5,
            `It prints \`${((a * b) / (a + b)).toFixed(1)} ohm\`, because ${a} × ${b} / (${a} + ${b}) = ${tidy((a * b) / (a + b), 1)}`,
          ],
        ],
      };
    },
    (rand) => {
      const p = rand.of([2, 3, 5]);
      return {
        ask: `How does \`switch\` differ from \`if ... else\`? What are \`p\` and \`q\` after this code, when \`p\` starts with (i) ${p} and (ii) -${p}?${listing(`
q = 10;
if (p > 0)
  p = p * 2;
  q = q + p;`)}`,
        guide: [
          [
            1,
            "`if` tests any condition, also ranges and decimal numbers. `switch` compares one whole number or letter with fixed values",
          ],
          [
            1,
            "`if` runs only its own part. `switch` runs on into the next `case` until a `break`. What is left goes to `else` or to `default`",
          ],
          [
            1,
            `(i) ${p} > 0 is true, so \`p\` = ${2 * p}. Then \`q\` = 10 + ${2 * p} = ${10 + 2 * p}`,
          ],
          [
            1,
            `(ii) -${p} > 0 is false, so \`p\` stays -${p}. The last line has no braces around it and runs all the same: \`q\` = 10 - ${p} = ${10 - p}`,
          ],
        ],
      };
    },
  ],
  past: {
    test: ["b1ec1865-9ae8-4867-953d-14702c234109"],
    final: [
      "920462bc-2c48-4ce3-9cee-4fb162c9bef5",
      "5bbc425d-0b9c-4512-a512-92ea7d23fecb",
      "837d0ef3-67b3-4414-b429-76733bd739f2",
      "f7045d4e-fe52-43e3-bd08-2400bea5a7a4",
      "0682e4d1-df92-440c-86a6-b5a8cc543599",
      "2c4e3388-a426-4824-9343-0085fc8b3a94",
    ],
  },
};
export default lesson;
