import { arrow, box, dot, path, text } from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { tidy } from "./parts-cse-a";
import { code, listing } from "./parts-cse1287-b";

const lesson: Lesson = {
  id: "c-data-types",
  course: "CSE 1287",
  title: "Variables and data types in C",
  topics: ["Program construction and data types"],
  asked:
    "Seven of the ten finals ask for the data types with their ranges, for declaration and definition, or for `const`, with 2 to 5 marks. Type conversion came in a class test for 5.",
  recap: "write",
  stages: {
    bytes: {
      label:
        "Four variables in memory. A char fills one byte. An int and a float fill four bytes each. A double fills eight bytes.",
      draw: [
        ["char", 1, "char"],
        ["int", 4, "int"],
        ["float", 4, "float"],
        ["double", 8, "double"],
      ].map(([name, count, part], row) => [
        text(20, 60 + row * 96, String(name), {
          at: "start",
          part: String(part),
        }),
        Array.from({ length: 8 }, (_, i) =>
          i < Number(count)
            ? box(150 + i * 62, 32 + row * 96, 62, 56, [], {
                part: String(part),
                tone: "action",
              })
            : path(`M${150 + i * 62} ${32 + row * 96}h62v56h-62z`, {
                dashed: true,
                tone: "soft",
              }),
        ),
      ]),
    },
    types: {
      head: ["Type", "Bytes", "Range", "`printf`"],
      rows: [
        ["`char`", "1", "-128 to 127", "`%c`"],
        ["`int`", "4", "±2.1 billion", "`%d`"],
        ["`float`", "4", "$10^{38}$, 6 digits", "`%f`"],
        ["`double`", "8", "$10^{308}$, 15 digits", "`%f`"],
      ],
    },
    modify: {
      head: ["Type", "Bytes", "Range"],
      rows: [
        ["`unsigned char`", "1", "0 to 255"],
        ["`short`", "2", "-32768 to 32767"],
        ["`unsigned`", "4", "0 to 4.3 billion"],
        ["`long`", "4 or 8", "at least `int`"],
      ],
    },
    wheel: {
      label:
        "The values of a signed char on a circle. At the top 0, on the right 64, at the bottom 127 and next to it minus 128, on the left minus 64. An arrow at the bottom steps from 127 to minus 128.",
      draw: [
        path("M160 200a180 180 0 1 0 360 0a180 180 0 1 0 -360 0z"),
        [
          [340, 20],
          [520, 200],
          [160, 200],
        ].map(([x, y]) => dot(x, y)),
        text(340, 56, "0"),
        text(486, 200, "64"),
        text(210, 200, "-64"),
        dot(371, 377, { part: "last" }),
        dot(309, 377, { part: "first", tone: "action" }),
        text(420, 318, "127", { part: "last" }),
        text(264, 318, "-128", { part: "first", tone: "action" }),
        path("M368 350Q340 320 316 350m-2 -15l2 15l15 -4", {
          part: "step",
          tone: "action",
        }),
        text(340, 300, "+1", { part: "step", tone: "action" }),
      ],
    },
    declare: {
      steps: code(
        "extern int speed;     // declared",
        "int speed = 40;       // defined",
        "const int TEETH = 24;",
        "TEETH = 30;           // error",
      ),
    },
    fixed: {
      head: ["`#define MAX 52`", "`const int max = 52;`"],
      rows: [
        ["text is replaced", "a real variable"],
        ["before the compiler works", "the compiler checks it"],
        ["no type", "has a type"],
        ["no memory of its own", "usually has memory"],
        ["no semicolon", "ends with a semicolon"],
      ],
    },
    up: {
      label:
        "Four boxes in a row: char, int, float, double. Arrows lead from the smaller type to the larger one, and C does that by itself. A long arrow back from double to int loses the fraction.",
      draw: [
        ["char", "int", "float", "double"].map((name, i) => [
          box(10 + i * 175, 150, 135, 76, name, { part: "types" }),
          i
            ? arrow(148 + (i - 1) * 175, 188, 181 + (i - 1) * 175, 188, {
                part: "up",
                tone: "action",
              })
            : [],
        ]),
        text(340, 96, "implicit: C does it", { part: "up", tone: "action" }),
        path("M602 232V310H252V236m-8 13l8 -13l8 13", { part: "down" }),
        text(427, 346, "the fraction is cut off", { part: "down" }),
      ],
    },
    divide: {
      steps: code(
        "int sum = 7, n = 2;",
        "double m;",
        "m = sum / n;          // 3.0",
        "m = (double)sum / n;  // 3.5",
      ),
    },
    write: {
      steps: [
        "Data type: how many bytes, and how the bits are read",
        "`char` 1, `int` 4, `float` 4, `double` 8 bytes",
        "Signed with $n$ bits: $-2^{n-1}$ to $2^{n-1} - 1$",
        "Declaration: name and type. Definition: also the memory",
        "Implicit: C does it, small to large. Explicit: you write `(type)`",
      ],
    },
  },
  scenes: [
    {
      id: "bytes",
      title: "How much room does it get?",
      lines: [
        {
          say: "A variable is a place in memory with a name. Its data type says how many bytes it gets, and how the bits are read.",
          text: "A variable is a place in memory with a name. Its **data type** says how many bytes it gets, and how the bits are read.",
          cue: "bytes",
        },
        {
          say: "A char has one byte. It holds a letter, or a small whole number.",
          text: "A `char` has one byte. It holds a letter, or a small whole number.",
          cue: "bytes:char",
        },
        {
          say: "An int holds whole numbers. On the computers of today it has four bytes. Old books give it two.",
          text: "An `int` holds whole numbers. On the computers of today it has four bytes. Old books give it two, so -32768 to 32767.",
          cue: "bytes:int",
        },
        {
          say: "Float and double hold numbers with a point. A double takes twice the room, and keeps fifteen digits instead of six.",
          text: "`float` and `double` hold numbers with a point. A `double` takes twice the room, and keeps 15 digits instead of 6.",
          cue: "bytes:float,double",
        },
        {
          say: "So the type decides how much memory you need. A thousand readings take one thousand bytes as char, and eight thousand as double.",
          text: "So the type decides how much memory you need. 1000 readings take 1000 bytes as `char`, and 8000 as `double`.",
          cue: "types:4",
        },
      ],
    },
    {
      id: "range",
      title: "What fits, and what doesn't",
      lines: [
        {
          say: "Eight bits make two hundred and fifty six patterns. Half of them are for the negative numbers, and zero takes one of the others.",
          text: "Eight bits make 256 patterns. Half of them are for the negative numbers, and zero takes one of the others.",
          cue: "wheel:first,last",
          formula: "-2^{n-1} \\;\\dots\\; 2^{n-1} - 1",
        },
        {
          say: "What happens after the last one? The values lie on a circle. One step after a hundred and twenty seven comes minus a hundred and twenty eight.",
          text: "What happens after the last one? The values of a `char` lie on a circle. One step after 127 comes -128.",
          cue: "wheel:first,last,step",
        },
        {
          say: "That is an overflow. The computer gives no warning, and only the result is wrong.",
          text: "That is an **overflow**. The computer gives no warning, and only the result is wrong.",
          cue: "wheel:step",
        },
        {
          say: "With unsigned, there are no negative numbers. So the largest value is about twice as large.",
          text: "With `unsigned`, there are no negative numbers. So the largest value is about twice as large.",
          cue: "modify:3",
          formula: "0 \\;\\dots\\; 2^n - 1",
        },
      ],
      stop: {
        question:
          "An `unsigned char` holds 250, and 10 is added. What does it hold now?",
        say: "An unsigned char holds two hundred and fifty, and ten is added. What does it hold now?",
        choices: ["260", "4", "255", "-124"],
        answer: 1,
        because:
          "It holds 0 to 255. After 255 it begins again at 0, so 260 becomes 260 - 256 = 4.",
      },
    },
    {
      id: "declare",
      title: "Declared, defined, constant",
      lines: [
        {
          say: "A declaration tells the compiler a name and its type. A definition also makes the place in memory.",
          text: "A **declaration** tells the compiler a name and its type. A **definition** also makes the place in memory.",
          cue: "declare:2",
        },
        {
          say: "Inside a function, int speed does both at once. You may declare a variable often, but define it only once.",
          text: "Inside a function, `int speed;` does both at once. You may declare a variable often, but define it only once.",
          cue: "declare:2",
        },
        {
          say: "With const, the variable gets its value at the start and keeps it. The compiler refuses every change.",
          text: "With `const`, the variable gets its value at the start and keeps it. The compiler refuses every change.",
          cue: "declare:4",
        },
        {
          say: "Define makes a constant in another way. It only replaces text, before the compiler works. So it has no type.",
          text: "`#define` makes a constant in another way. It only replaces text, before the compiler works. So it has no type.",
          cue: "fixed:5",
        },
      ],
    },
    {
      id: "convert",
      title: "From one type to another",
      lines: [
        {
          say: "When two types meet, C turns the smaller one into the larger one by itself. That is implicit conversion.",
          text: "When two types meet, C turns the smaller one into the larger one by itself. That is **implicit conversion**.",
          cue: "up:types,up",
        },
        {
          say: "The other way loses something. A double in an int is cut at the point. It is not rounded.",
          text: "The other way loses something. A `double` in an `int` is cut at the point. It is not rounded.",
          cue: "up:types,down",
          formula: "\\texttt{int k = 3.9;} \\;\\rightarrow\\; 3",
        },
        {
          say: "Here is the usual trap. Seven divided by two are two whole numbers, so the result is three, before the double gets it.",
          text: "Here is the usual trap. In `7 / 2` both are whole numbers, so the result is 3, before the `double` gets it.",
          cue: "divide:3",
          formula: "",
        },
        {
          say: "So write the type in brackets. That is a cast, an explicit conversion. Now it is three point five.",
          text: "So write the type in brackets. That is a **cast**, an explicit conversion. Now it is 3.5.",
          cue: "divide:4",
        },
      ],
      stop: {
        question: "What is in `x` after `double x = (double)(9 / 4);`?",
        say: "Look at this line. The cast stands outside the brackets. What is in x?",
        choices: ["2.25", "2.5", "3.0", "2.0"],
        answer: 3,
        because:
          "The brackets come first: 9 / 4 with two whole numbers is 2. The cast comes too late and makes 2.0. Write `(double)9 / 4` instead.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "For the data types, make a table with the bytes, the range and the format. Say that they hold for a computer of today.",
          cue: "write:2",
        },
        {
          say: "If you forget a range, work it out from the bits.",
          cue: "write:3",
        },
        {
          say: "For declaration and definition, the key word is memory. For define and const, it is type.",
          text: "For declaration and definition, the key word is memory. For `#define` and `const`, it is type.",
          cue: "write:4",
        },
        {
          say: "For conversion, show a division with a cast and without it.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const letters = rand.of([10, 20, 30]);
    const ints = rand.of([2, 3, 5]);
    const doubles = rand.of([3, 4]);
    const start = rand.of([240, 245, 250]);
    const more = rand.of([20, 30, 45]);
    const bits = rand.of([10, 12, 14]);
    const [a, b] = rand.of([
      [17, 4],
      [23, 5],
      [15, 8],
    ]);
    const whole = rand.of([7.9, 5.6, 8.7]);
    const factor = rand.of([3, 4]);
    return [
      number(
        `How many bytes do these variables take together? An \`int\` has 4 bytes.${listing(`
char name[${letters}];
int id[${ints}];
double reading[${doubles}];`)}`,
        letters + 4 * ints + 8 * doubles,
        "bytes",
        `${letters} times 1, ${ints} times 4 and ${doubles} times 8: ${letters} + ${4 * ints} + ${8 * doubles} = ${letters + 4 * ints + 8 * doubles}.`,
        0.5,
      ),
      number(
        `What does this program print?${listing(`
#include <stdio.h>
int main() {
  unsigned char c = ${start};
  c = c + ${more};
  printf("%d", c);
  return 0;
}`)}`,
        (start + more) % 256,
        "",
        `${start} + ${more} = ${start + more}, but the largest value is 255. It begins again at 0: ${start + more} - 256 = ${(start + more) % 256}.`,
        0.5,
      ),
      number(
        `A sensor gives a signed whole number of ${bits} bits. What is the largest value?`,
        2 ** (bits - 1) - 1,
        "",
        `${bits} bits make ${2 ** bits} patterns. Half of them are negative, and zero is one of the others: ${2 ** (bits - 1)} - 1 = ${2 ** (bits - 1) - 1}.`,
        0.01,
      ),
      number(
        `What does this program print?${listing(`
#include <stdio.h>
int main() {
  int a = ${a}, b = ${b};
  double x = a / b;
  double y = (double)a / b;
  printf("%.3f", y - x);
  return 0;
}`)}`,
        tidy(a / b - Math.floor(a / b), 3),
        "",
        `\`x\` gets the whole number ${Math.floor(a / b)}. \`y\` is divided with a cast, so it is ${tidy(a / b, 3)}. The difference is ${tidy(a / b - Math.floor(a / b), 3)}.`,
        0.5,
      ),
      number(
        `What does this program print?${listing(`
#include <stdio.h>
int main() {
  int k = ${whole};
  printf("%d", k * ${factor});
  return 0;
}`)}`,
        Math.floor(whole) * factor,
        "",
        `An \`int\` cuts the fraction off, so \`k\` is ${Math.floor(whole)}, and ${Math.floor(whole)} times ${factor} is ${Math.floor(whole) * factor}.`,
        0.5,
      ),
      sort(
        rand,
        "`#define SIZE 20` or `const int size = 20;`?",
        {
          "`#define`": [
            "Replaces text before the compiler works",
            "Has no type",
            "Ends without a semicolon",
          ],
          "`const`": [
            "The compiler checks its type",
            "Is a variable that can't be changed",
          ],
        },
        "`#define` is work for the preprocessor and knows only text. `const` belongs to the language itself.",
      ),
      choice(
        rand,
        "Which declaration is right?",
        [
          "`unsigned int count, limit;`",
          "`float speed; torque;`",
          "`int = a, b;`",
          "`Double mass;`",
        ],
        "In the second one, `torque` has no type after the semicolon. The third has the sign `=` in the wrong place. The fourth begins with a capital, so it is no keyword.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "What is a data type? List the basic data types of C with their size, their range and their format specifier. Why does the choice matter for memory?",
      guide: [
        [
          1,
          "The type of a variable says how many bytes it gets, how its bits are read, and what you can do with it",
        ],
        [
          2,
          "`char`: 1 byte, -128 to 127, `%c`. `int`: 4 bytes, about $\\pm 2.1 \\times 10^9$, `%d`. `float`: 4 bytes, up to $3.4 \\times 10^{38}$, `%f`. `double`: 8 bytes, up to $1.7 \\times 10^{308}$, `%f`, and `%lf` in `scanf`. Two bytes for an `int`, with -32768 to 32767, are right too when you say that this is a 16 bit compiler",
        ],
        [
          1,
          "A large type wastes memory when there are thousands of values. A small one can overflow",
        ],
      ],
    }),
    (rand) => {
      const [sum, n] = rand.of([
        [27, 4],
        [33, 8],
        [19, 4],
      ]);
      return {
        ask: `Explain implicit and explicit type conversion with an example for each. What does \`${sum} / ${n}\` give in C, and how do you get the exact mean of ${sum} over ${n} values?`,
        guide: [
          [
            1,
            "Implicit: C converts by itself, normally from the smaller type to the larger one. In `2 + 3.5` the 2 becomes 2.0",
          ],
          [
            1,
            "Explicit: you write the type in brackets before the value. That is a cast",
          ],
          [
            1,
            `\`${sum} / ${n}\` is ${Math.floor(sum / n)}, because both are whole numbers and the fraction is cut off`,
          ],
          [
            2,
            `With a cast it is ${sum / n}${listing(`
#include <stdio.h>
int main() {
  int sum = ${sum}, n = ${n};
  double mean = (double)sum / n;
  printf("%.3f", mean);
  return 0;
}`)}`,
          ],
        ],
      };
    },
  ],
  past: {
    test: [
      "14310c61-ba30-4029-9eb2-ec2020b4ed73",
      "64a5320f-ee76-406b-8f0f-45cbd5e5886c",
      "8cfb64d0-a874-4feb-9b62-9b7db23db80a",
    ],
    final: [
      "804cfc25-4699-42da-bc45-19c72a99c1b9",
      "356adb4d-cd06-4d61-ba42-ece93049e35c",
      "ccbd2624-a2b0-4e8d-80fe-a9a48c103d97",
      "b04f332a-8ada-4bdb-8e7a-d5b7af5a55a3",
      "3ee76dc5-e7fe-4e49-8735-68d3a00fef53",
      "fde816ea-f82c-496f-ace7-bde24694e985",
    ],
  },
};
export default lesson;
