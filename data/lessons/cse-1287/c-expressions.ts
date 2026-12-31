import { arrow, box, line, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { bits, tidy } from "./parts-cse-a";
import { listing } from "./parts-cse1287-b";

const binary = (value: number) => [...value.toString(2).padStart(8, "0")];

/** What the bits of a number are, with its name in front. */
const row = (
  y: number,
  name: string,
  value: number,
  part: string,
  hot = false,
): Draw => [
  text(110, y + 28, name, { at: "end", part, tone: hot ? "action" : "ink" }),
  bits(130, y, 56, 56, 4, binary(value), {
    part,
    tone: hot ? "action" : "ink",
  }),
];

const lesson: Lesson = {
  id: "c-expressions",
  course: "CSE 1287",
  title: "Operators and expressions",
  topics: ["Expressions"],
  asked:
    "Six of the ten finals ask it, with 2 to 5 marks a part: the value of an expression, `++` and `--`, bits and shifts. Class tests give up to 8 marks for one output. Swapping two numbers without a third variable came in the final of 2023 and in a class test of 2025.",
  recap: "write",
  stages: {
    tree: {
      label:
        "The expression 9 + 14 / 4 * 2 as a tree. First 14 divided by 4 gives 3. Then 3 times 2 gives 6. Then 9 plus 6 gives 15.",
      draw: [
        ["9", "+", "14", "/", "4", "*", "2"].map((sign, i) =>
          text(60 + i * 92, 40, sign, {
            part: i === 0 || i === 1 ? "add" : i < 5 ? "divide" : "times",
          }),
        ),
        line(244, 62, 310, 118, { part: "divide" }),
        line(428, 62, 362, 118, { part: "divide" }),
        box(296, 120, 80, 56, "3", { part: "divide", tone: "action" }),
        line(378, 166, 438, 208, { part: "times" }),
        line(612, 62, 480, 208, { part: "times" }),
        box(420, 210, 80, 56, "6", { part: "times", tone: "action" }),
        line(418, 256, 320, 318, { part: "add" }),
        line(60, 62, 250, 318, { part: "add" }),
        box(240, 320, 90, 60, "15", { part: "add", tone: "action" }),
      ],
    },
    rank: {
      head: ["Rank", "Operators", "From"],
      rows: [
        ["1", "`++` `--` `!` `~` `(type)`", "right"],
        ["2", "`*` `/` `%`", "left"],
        ["3", "`+` `-`", "left"],
        ["4", "`<<` `>>`, then `<` `>`, then `==`", "left"],
        ["5", "`&` `^` `|`, then `&&` `||`", "left"],
        ["6", "`?:`, then `=` `+=`", "right"],
      ],
    },
    kinds: {
      head: ["Kind", "Values", "Examples"],
      rows: [
        ["**Unary**", "one", "`-x`, `x++`, `!x`, `~x`"],
        ["**Binary**", "two", "`a + b`, `a < b`, `a & b`"],
        ["**Ternary**", "three", "`a > b ? a : b`"],
      ],
    },
    step: {
      label:
        "Two cases, both with x = 5 before. For y = x++, first y gets 5, and then x becomes 6. For y = ++x, first x becomes 6, and then y gets 6.",
      draw: [
        [
          ["y = x++;", "y gets 5", "x is 6", "after"],
          ["y = ++x;", "x is 6", "y gets 6", "before"],
        ].map(([words, first, second, part], i) => [
          text(20, 120 + i * 170, words, { at: "start", part }),
          box(190, 84 + i * 170, 200, 72, first, { part, tone: "action" }),
          arrow(396, 120 + i * 170, 454, 120 + i * 170, { part }),
          box(460, 84 + i * 170, 200, 72, second, { part, tone: "action" }),
        ]),
        text(290, 40, "first", { tone: "soft" }),
        text(560, 40, "then", { tone: "soft" }),
      ],
    },
    trace: {
      head: ["Before", "`c = a++ + --b;`", "After"],
      rows: [
        ["`a` = 4", "uses 4", "`a` = 5"],
        ["`b` = 9", "uses 8", "`b` = 8"],
        ["", "4 + 8", "`c` = 12"],
      ],
    },
    logic: {
      label:
        "The bits of 12 are 00001100, those of 10 are 00001010. And gives 00001000, which is 8. Or gives 00001110, which is 14. Exclusive or gives 00000110, which is 6.",
      draw: [
        row(6, "12", 12, "in"),
        row(76, "10", 10, "in"),
        row(166, "& 8", 8, "and", true),
        row(246, "| 14", 14, "or", true),
        row(326, "^ 6", 6, "xor", true),
      ],
    },
    shift: {
      label:
        "The bits of 13 are 00001101. Moved two places to the left they are 00110100, which is 52. Moved one place to the right they are 00000110, which is 6.",
      draw: [
        row(60, "13", 13, "start"),
        row(170, "<< 2", 52, "left", true),
        row(280, ">> 1", 6, "right", true),
        text(636, 198, "52", { part: "left", tone: "action" }),
        text(636, 308, "6", { part: "right", tone: "action" }),
      ],
    },
    swap: {
      head: ["Line", "a", "b"],
      rows: [
        ["start", "7", "4"],
        ["`a = a + b;`", "11", "4"],
        ["`b = a - b;`", "11", "7"],
        ["`a = a - b;`", "4", "7"],
      ],
    },
    write: {
      steps: [
        "`*` `/` `%` before `+` `-`, equal ranks from the left",
        "`int / int` cuts the fraction off, `%` is the rest",
        "`x++`: use, then add. `++x`: add, then use",
        "`x << n` is times $2^n$, `x >> n` is divided by $2^n$",
        "Swap: `a = a + b; b = a - b; a = a - b;`",
      ],
    },
  },
  scenes: [
    {
      id: "rank",
      title: "Which operator is first?",
      lines: [
        {
          say: "An expression joins values with operators, and gives one result. The question is always: what comes first?",
          text: "An **expression** joins values with operators, and gives one result. The question is always: what comes first?",
          cue: "tree",
        },
        {
          say: "Times, divide and remainder come before plus and minus. If the rank is equal, go from left to right.",
          text: "`*`, `/` and `%` come before `+` and `-`. If the rank is equal, go from left to right.",
          cue: "tree:divide",
        },
        {
          say: "So fourteen divided by four is first. Both are whole numbers, so the result is three, and the rest is lost.",
          text: "So `14 / 4` is first. Both are whole numbers, so the result is 3, and the rest is lost.",
          cue: "tree:divide",
        },
        {
          say: "Three times two is six. The nine comes last, and the result is fifteen.",
          text: "3 times 2 is 6. The 9 comes last, and the result is 15.",
          cue: "tree:times,add",
        },
        {
          say: "This is the whole order. The sign for equal, with one stroke, stands at the end, because it stores the result.",
          text: "This is the whole order. The single `=` stands at the end, because it stores the result.",
          cue: "rank:6",
        },
      ],
      stop: {
        question: "What is `20 - 3 * 5 / 4`?",
        say: "Work out this expression with whole numbers. What is the result?",
        choices: ["17", "16.25", "21", "18"],
        answer: 0,
        because:
          "3 * 5 is 15, and 15 / 4 is 3 with whole numbers. Then 20 - 3 = 17.",
      },
    },
    {
      id: "steps",
      title: "Use it, or change it first",
      lines: [
        {
          say: "Operators are also named by how many values they take. Unary takes one, binary takes two, and ternary takes three.",
          text: "Operators are also named by how many values they take. **Unary** takes one, **binary** takes two, and **ternary** takes three.",
          cue: "kinds:3",
        },
        {
          say: "The ternary one is a short if. When the condition is true, it takes the first value, and otherwise the second.",
          text: "The ternary one is a short `if`. When the condition is true, it takes the first value, and otherwise the second.",
          cue: "kinds:3",
          formula: "\\texttt{max = a > b ? a : b;}",
        },
        {
          say: "Plus plus adds one. Behind the name, the old value is used first, and then x grows.",
          text: "`++` adds one. Behind the name, the old value is used first, and then `x` grows.",
          cue: "step:after",
          formula: "",
        },
        {
          say: "In front of the name, x grows first, and the new value is used.",
          text: "In front of the name, `x` grows first, and the new value is used.",
          cue: "step:before",
        },
        {
          say: "Trace it with a table: the value before, the value that is used, and the value after.",
          cue: "trace:3",
        },
        {
          say: "Never change one variable twice in the same expression. C gives no rule for that, so two compilers may differ.",
          text: "Never change one variable twice in the same expression. C gives no rule for that. If an exam does it, go from left to right and say so.",
          cue: "trace:3",
          formula: "\\texttt{b = --b + b--;} \\;?",
        },
      ],
      stop: {
        question:
          "`x` is 7 and `y` is 3. What do `z` and `x` hold after `z = x-- * y;`?",
        say: "x holds seven, and y holds three. The minus signs stand behind x. What do z and x hold after this line?",
        choices: [
          "`z` = 18, `x` = 6",
          "`z` = 21, `x` = 7",
          "`z` = 21, `x` = 6",
          "`z` = 18, `x` = 7",
        ],
        answer: 2,
        because:
          "The minus signs stand behind the name, so the old 7 is used: 7 times 3 is 21. After that, `x` becomes 6.",
      },
    },
    {
      id: "bits",
      title: "Working on single bits",
      lines: [
        {
          say: "Some operators look at the bits, one column at a time. And gives one only where both have a one.",
          text: "Some operators look at the bits, one column at a time. `&` gives 1 only where both have a 1.",
          cue: "logic:in,and",
        },
        {
          say: "Or gives one where at least one of them has it. Exclusive or gives one where they differ.",
          text: "`|` gives 1 where at least one of them has it. `^`, exclusive or, gives 1 where they differ.",
          cue: "logic:in,or,xor",
        },
        {
          say: "A shift to the left moves all bits, and zeros come in from the right. Each place doubles the number.",
          text: "A shift to the left moves all bits, and zeros come in from the right. Each place doubles the number.",
          cue: "shift:start,left",
          formula: "13 \\ll 2 = 13 \\cdot 2^2 = 52",
        },
        {
          say: "A shift to the right halves it at each place. The bit that falls out is the rest, and it is lost.",
          cue: "shift:start,right",
          formula: "13 \\gg 1 = 6",
        },
        {
          say: "So you can multiply by eight without a star, and divide by four without a slash. Exams like to ask for that.",
          text: "So `x << 3` multiplies by 8 without a star, and `x >> 2` divides by 4 without a slash. Exams like to ask for that.",
          cue: "shift:left,right",
          formula: "2^3 = 8, \\quad 2^2 = 4",
        },
      ],
    },
    {
      id: "swap",
      title: "Swap without a third variable",
      lines: [
        {
          say: "To swap two numbers, you normally need a third variable. Without it, keep the sum in one of them.",
          cue: "swap:2",
        },
        {
          say: "The sum minus the old b is the old a. Then the sum minus that gives the old b.",
          text: "The sum minus the old `b` is the old `a`. Then the sum minus that gives the old `b`.",
          cue: "swap:4",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Write one line for each step of an expression. Then a small mistake costs only one mark.",
          cue: "write:2",
        },
        {
          say: "For plus plus and minus minus, note the value that is used, and the value after it.",
          text: "For `++` and `--`, note the value that is used, and the value after it.",
          cue: "write:3",
        },
        {
          say: "For bits, write the numbers below each other in eight columns. A shift is times or divided by a power of two.",
          cue: "write:4",
        },
        {
          say: "Learn the three lines of the swap by heart, and trace them with two numbers.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const a = rand.of([13, 17, 19]);
    const b = rand.of([4, 5, 6]);
    const c = rand.of([2, 3]);
    const x = rand.of([4, 6, 9]);
    const y = rand.of([5, 8]);
    const big = rand.of([11, 14, 22]);
    const n = rand.of([2, 3]);
    const [p, q] = rand.of([
      [13, 11],
      [14, 7],
      [21, 25],
    ]);
    const mark = rand.of([35, 62]);
    const result = Math.floor(a / b) * c + (a % b);
    return [
      number(
        `What does this program print?${listing(`
#include <stdio.h>
int main() {
  int a = ${a}, b = ${b};
  printf("%d", a / b * ${c} + a % b);
  return 0;
}`)}`,
        result,
        "",
        `${a} / ${b} is ${Math.floor(a / b)}, times ${c} is ${Math.floor(a / b) * c}. The rest ${a} % ${b} is ${a % b}. Together ${result}.`,
        0.5,
      ),
      number(
        `What does this program print?${listing(`
#include <stdio.h>
int main() {
  int x = ${x}, y = ${y}, z;
  z = ++x + y--;
  printf("%d", z * 100 + x * 10 + y);
  return 0;
}`)}`,
        (x + 1 + y) * 100 + (x + 1) * 10 + y - 1,
        "",
        `\`++x\` makes ${x + 1} and uses it. \`y--\` uses ${y} and leaves ${y - 1}. So \`z\` is ${x + 1 + y}, and the output is ${(x + 1 + y) * 100} + ${(x + 1) * 10} + ${y - 1}.`,
        0.001,
      ),
      number(
        `What does this program print?${listing(`
#include <stdio.h>
int main() {
  int p = ${p}, q = ${q};
  printf("%d", p & q);
  return 0;
}`)}`,
        p & q,
        "",
        `${p} is \`${p.toString(2).padStart(5, "0")}\` and ${q} is \`${q.toString(2).padStart(5, "0")}\`. Both have a 1 only in \`${(p & q).toString(2).padStart(5, "0")}\`, and that is ${p & q}.`,
        0.5,
      ),
      choice(
        rand,
        `Which line multiplies a small whole number \`x\` by ${2 ** n} without a star?`,
        [
          `\`x = x << ${n};\``,
          `\`x = x << ${2 ** n};\``,
          `\`x = x >> ${n};\``,
          `\`x = x & ${2 ** n};\``,
        ],
        `Each place to the left doubles the number, and 2 to the power ${n} is ${2 ** n}. A shift to the right would divide.`,
      ),
      number(
        `What is \`${big * 2 + 1} >> ${n}\`?`,
        (big * 2 + 1) >> n,
        "",
        `A shift by ${n} places divides by ${2 ** n}: ${big * 2 + 1} / ${2 ** n} = ${tidy((big * 2 + 1) / 2 ** n, 3)}. The fraction is lost, so it is ${(big * 2 + 1) >> n}.`,
        0.5,
      ),
      sort(
        rand,
        "Unary, binary or ternary?",
        {
          Unary: ["`!found`", "`n--`", "`~mask`"],
          Binary: ["`a % b`", "`a == b`", "`a << 2`"],
          Ternary: ["`t > 80 ? 1 : 0`"],
        },
        "Count the values that the operator works on. One, two or three.",
      ),
      order(
        rand,
        "Swap `a` and `b` without a third variable. Put the lines in order.",
        ["`a = a + b;`", "`b = a - b;`", "`a = a - b;`"],
        "First the sum goes into `a`. Then `b` can take the old `a`, and only after that `a` takes the old `b`.",
      ),
      choice(
        rand,
        `\`int m = ${mark};\` What does \`printf("%s", m >= 40 ? "pass" : "fail");\` print?`,
        mark >= 40
          ? ["`pass`", "`fail`", "`1`", "`pass : fail`"]
          : ["`fail`", "`pass`", "`0`", "`pass : fail`"],
        `The question is whether ${mark} is at least 40. ${mark >= 40 ? "It is, so the value before the colon is taken" : "It is not, so the value behind the colon is taken"}.`,
      ),
    ];
  },
  written: [
    (rand) => {
      const [a, b] = rand.of([
        [15, 8],
        [23, 9],
        [36, 11],
      ]);
      return {
        ask: `Write a C program that reads two whole numbers and swaps them without a third variable. Trace it for ${a} and ${b}.`,
        guide: [
          [
            1,
            "Reading both numbers with `scanf` and `&`, and printing them at the end",
          ],
          [
            2,
            `The three lines in the right order${listing(`
#include <stdio.h>
int main() {
  int a, b;
  scanf("%d %d", &a, &b);
  a = a + b;
  b = a - b;
  a = a - b;
  printf("%d %d", a, b);
  return 0;
}`)}`,
          ],
          [
            1,
            `The trace: \`a\` is ${a + b}, then \`b\` is ${a + b} - ${b} = ${a}, then \`a\` is ${a + b} - ${a} = ${b}. It prints \`${b} ${a}\``,
          ],
        ],
      };
    },
    (rand) => {
      const [a, b, c] = rand.of([
        [6, 10, 3],
        [8, 5, 4],
        [9, 7, 2],
      ]);
      const r = a + (b - 1);
      const s = (c + 1) * a;
      return {
        ask: `What does this program print? Explain each line.${listing(`
#include <stdio.h>
int main() {
  int a = ${a}, b = ${b}, c = ${c}, r, s, t;
  r = a-- + --b;
  printf("%d %d %d\\n", a, b, r);
  s = ++c * (a + 1);
  printf("%d %d\\n", c, s);
  t = s % 5 + (r >> 1);
  printf("%d", t);
  return 0;
}`)}`,
        guide: [
          [
            2,
            `\`a--\` uses ${a}, and \`--b\` uses ${b - 1}. So \`r\` is ${r}, and the first line is \`${a - 1} ${b - 1} ${r}\``,
          ],
          [
            1,
            `\`c\` grows to ${c + 1} first, and \`a + 1\` is ${a}. So \`s\` is ${s}, and the second line is \`${c + 1} ${s}\``,
          ],
          [
            2,
            `\`${s} % 5\` is ${s % 5}, and \`${r} >> 1\` is ${r >> 1}. The last line is \`${(s % 5) + (r >> 1)}\``,
          ],
        ],
      };
    },
  ],
  past: {
    test: [
      "16b331d1-5367-4fa0-ab85-3f06dc13dbfa",
      "8c09a2f9-370f-4121-b764-8c578903cb0c",
      "075f1921-d262-499e-b440-afea53096ebb",
      "f30814e6-92d2-4591-b9a1-d89aa0012315",
    ],
    final: [
      "82b2cdb5-1ed3-4f04-a917-e2fd60ddf3e1",
      "8da1f379-3071-4311-883b-de2fbf82f56d",
      "f78cd26b-f145-4e42-b4f9-b87478457aff",
      "256f2a00-2143-4ef0-9d01-5c3c7389bda1",
      "cddd7300-fc38-4997-a03c-9879d1f90901",
      "ede40128-7339-4e37-adcf-11f436ef5b7b",
    ],
  },
};
export default lesson;
