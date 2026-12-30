import { arrow, box, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { cells, code, listing } from "./parts-cpp";

/** One row of the triangle. A letter would be too small to see. */
const star = (row: number, y: number) => [
  text(90, y, `i = ${row}`, { at: "start", part: `row${row}` }),
  Array.from({ length: row }, (_, i) =>
    path(`M${290 + i * 80} ${y - 20}v40m-17 -30l34 20m-34 0l34 -20`, {
      part: `row${row}`,
      tone: "action",
    }),
  ),
];

const lesson: Lesson = {
  id: "cpp-streams",
  course: "CSE 2187",
  title: "C++ streams and files",
  topics: ["C++ I/O Libraries", "C++ Streams"],
  asked:
    "No paper asked about file streams. Two finals asked for a pattern of stars with cout, for 5 and 6 marks, one for a namespace, and a class test for old and new headers.",
  recap: "write",
  stages: {
    flow: {
      label:
        "Characters flow from the keyboard through cin into the program, and through cout to the screen. A file is read through an ifstream and written through an ofstream.",
      draw: [
        box(8, 90, 154, 64, "keyboard", { part: "in" }),
        box(8, 280, 154, 64, "file", { part: "from" }),
        path("M272 60h136v314h-136z", { part: "program" }),
        text(340, 217, "program", { part: "program" }),
        box(518, 90, 154, 64, "screen", { part: "out" }),
        box(518, 280, 154, 64, "file", { part: "to" }),
        arrow(166, 122, 266, 122, { part: "in" }),
        arrow(412, 122, 512, 122, { part: "out" }),
        arrow(166, 312, 266, 312, { part: "from" }),
        arrow(412, 312, 512, 312, { part: "to" }),
        text(217, 94, "cin", { part: "in", tone: "action" }),
        text(463, 94, "cout", { part: "out", tone: "action" }),
        text(210, 246, "ifstream", {
          part: "from",
          tone: "action",
          small: true,
        }),
        text(472, 246, "ofstream", { part: "to", tone: "action", small: true }),
      ],
    },
    headers: {
      head: ["", "Old", "New"],
      rows: [
        ["Screen", "`<iostream.h>`", "`<iostream>`"],
        ["From C", "`<math.h>`", "`<cmath>`"],
        ["Names", "open to all", "inside `std`"],
        ["Also write", "nothing", "`using namespace std;`"],
      ],
    },
    names: {
      steps: code(
        "namespace arm { int id = 7; }",
        "namespace cart { int id = 9; }",
        "int main() {",
        "  cout << arm::id;",
        "  cout << cart::id;",
        "}",
      ),
    },
    tools: {
      head: ["You write", "You get"],
      rows: [
        ["`cin >> s`", "one word"],
        ["`getline(cin, s)`", "a whole line"],
        ["`endl`", "a new line"],
        ["`setw(8)`", "8 places"],
        ["`setprecision(2)`", "2 digits"],
      ],
    },
    cells: {
      label:
        "Eight places on the screen. The number 3.14 stands in the last four, and the first four are empty.",
      draw: [
        text(340, 70, "setw(8)", { part: "width" }),
        path("M132 130V108H548V130", { part: "width" }),
        cells(132, 150, 8, "3.14", "value"),
        path("M444 232V250H548V232", { part: "digits" }),
        text(496, 284, "2 digits", { part: "digits" }),
      ],
    },
    files: {
      steps: code(
        'ofstream out("log.txt");',
        'out << 25 << " " << 40;',
        "out.close();",
        'ifstream in("log.txt");',
        'if (!in) cout << "no file";',
        "int t, sum = 0;",
        "while (in >> t) sum += t;",
      ),
    },
    stars: {
      label:
        "Four rows of stars. Row 1 has one star, row 2 has two, row 3 has three and row 4 has four.",
      draw: [star(1, 60), star(2, 150), star(3, 240), star(4, 330)],
    },
    loops: {
      steps: code(
        "for (int i = 1; i <= 4; i++) {",
        "  for (int j = 1; j <= i; j++)",
        '    cout << "* ";',
        "  cout << endl;",
        "}",
      ),
    },
    write: {
      steps: [
        "`#include <iostream>`, `using namespace std;`",
        "`cin >>` reads, `cout <<` writes",
        "`<fstream>`: `ofstream` writes, `ifstream` reads",
        "Outer loop: the rows. Inner loop: one row",
        "`endl` after the inner loop",
      ],
    },
  },
  scenes: [
    {
      id: "flow",
      title: "Characters that flow",
      lines: [
        {
          say: "Data in C plus plus moves in streams. A stream is a row of characters that flows into your program, or out of it.",
          text: "Data in C++ moves in **streams**. A stream is a row of characters that flows into your program, or out of it.",
          cue: "flow",
        },
        {
          say: "The keyboard comes in through c in, and c out leads to the screen. The two small arrows point the way the data goes.",
          text: "The keyboard comes in through `cin`, and `cout` leads to the screen. The arrows `>>` and `<<` point the way the data goes.",
          cue: "flow:in,out,program",
        },
        {
          say: "A file works the same way. An input file stream reads from it, and an output file stream writes to it.",
          text: "A file works the same way. An `ifstream` reads from it, and an `ofstream` writes to it.",
          cue: "flow:from,to,program",
        },
      ],
    },
    {
      id: "headers",
      title: "Headers and namespaces",
      lines: [
        {
          say: "The streams live in a library, so you include its header. Old programs write it with dot h, new ones without.",
          text: "The streams live in a library, so you include its header. Old programs write `<iostream.h>`, new ones `<iostream>`.",
          cue: "headers:2",
        },
        {
          say: "The new headers keep their names in a box called std. That is why you add the line using namespace std.",
          text: "The new headers keep their names in a box called `std`. That is why you add `using namespace std;`.",
          cue: "headers:4",
        },
        {
          say: "Such a box is a namespace. Two parts of a big program can both have an id, and nothing clashes.",
          text: "Such a box is a **namespace**. Two parts of a big program can both have an `id`, and nothing clashes.",
          cue: "names:2",
        },
        {
          say: "Write the name of the box and two colons, and it is clear which one you mean.",
          cue: "names:5",
        },
      ],
      stop: {
        question:
          "A program has `#include <iostream>`, but no `using` line. Which line prints 5?",
        say: "A program includes the new header, but it has no using line. Which line prints a five?",
        choices: [
          "`cout << 5;`",
          "`std::cout << 5;`",
          "`std.cout << 5;`",
          "`cout::std << 5;`",
        ],
        answer: 1,
        because:
          "`cout` lives in the namespace `std`. The two colons take it out. A dot would need an object.",
      },
    },
    {
      id: "format",
      title: "Read and print well",
      lines: [
        {
          say: "Reading with the arrows stops at a space. For a full name or a sentence, take getline.",
          text: "Reading with `>>` stops at a space. For a full name or a sentence, take `getline`.",
          cue: "tools:2",
        },
        {
          say: "For neat tables, include iomanip. Set width gives the next value a fixed number of places.",
          text: "For neat tables, include `<iomanip>`. `setw(8)` gives the next value 8 places.",
          cue: "cells:width,value",
        },
        {
          say: "Fixed, together with set precision, says how many digits come after the point. It stays on for the next values too.",
          text: "`fixed` with `setprecision(2)` gives 2 digits after the point. It stays on for the next values too, and `setw` doesn't.",
          cue: "cells:digits,value",
        },
      ],
    },
    {
      id: "files",
      title: "Write a file, read a file",
      lines: [
        {
          say: "For files, include f stream. Name the file when you make the stream, then use it like c out.",
          text: "For files, include `<fstream>`. Name the file when you make the stream, then use it like `cout`.",
          cue: "files:2",
        },
        {
          say: "Close it at the end, so that everything really lands in the file.",
          cue: "files:3",
        },
        {
          say: "Before you read, check the stream. The file could be missing.",
          cue: "files:5",
        },
        {
          say: "Then read in the condition of the loop. When nothing is left, the loop ends by itself.",
          cue: "files:7",
        },
      ],
      stop: {
        question:
          'The file `log.txt` has 20 lines. What does `ofstream out("log.txt");` do to them?',
        say: "A log file already has twenty lines. What happens to them when you open it with an output file stream?",
        choices: [
          "They stay, and new text comes behind them",
          "They stay, and new text comes before them",
          "They are deleted at once",
          "The stream does not open, because the file exists",
        ],
        answer: 2,
        because:
          'Opening to write empties the file. To add at the end, write `ofstream out("log.txt", ios::app);`.',
      },
    },
    {
      id: "pattern",
      title: "A pattern of stars",
      lines: [
        {
          say: "Exams like one small program with c out, a triangle of stars. Think in rows: row one has one star, row two has two.",
          text: "Exams like one small program with `cout`: a triangle of stars. Think in rows: row 1 has one star, row 2 has two.",
          cue: "stars:row1,row2",
        },
        {
          say: "The outer loop counts the rows. The inner loop prints one row, with as many stars as its number.",
          cue: "loops:3",
        },
        {
          say: "After the inner loop comes the new line. Put it inside, and every star gets a line of its own.",
          cue: "loops:4",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Start every program with the header and the using line. Without them, the compiler doesn't know c out.",
          text: "Start every program with the header and the `using` line. Without them, the compiler doesn't know `cout`.",
          cue: "write:1",
        },
        {
          say: "C in reads, c out writes, and file streams do the same with a file.",
          text: "`cin` reads, `cout` writes, and file streams do the same with a file.",
          cue: "write:3",
        },
        {
          say: "For a pattern, first write down how many signs each row has. Then come the two loops.",
          cue: "write:4",
        },
        {
          say: "And end each row after the inner loop, not inside it.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const rows = rand.of([5, 6, 7, 8]);
    const values = rand.mix([12, 25, 31, 44, 58]).slice(0, 3);
    const limit = 30;
    const sum = values.filter((v) => v > limit).reduce((a, b) => a + b, 0);
    const width = rand.of([7, 8, 9, 10]);
    return [
      number(
        `How many stars does this program print?${listing(`
int main() {
  for (int i = 1; i <= ${rows}; i++) {
    for (int j = 1; j <= i; j++)
      cout << "*";
    cout << endl;
  }
}`)}`,
        (rows * (rows + 1)) / 2,
        "",
        `Row 1 has 1 star, row ${rows} has ${rows}. Together $\\dfrac{${rows} \\times ${rows + 1}}{2} = ${(rows * (rows + 1)) / 2}$.`,
        0.5,
      ),
      number(
        `The file \`log.txt\` holds \`${values.join(" ")}\`. What does this program print?${listing(`
int main() {
  ifstream in("log.txt");
  int t, sum = 0;
  while (in >> t)
    if (t > ${limit}) sum += t;
  cout << sum;
}`)}`,
        sum,
        "",
        `The loop reads one number after the other until the file is empty. Only those above ${limit} count: ${values
          .filter((v) => v > limit)
          .join(
            " + ",
          )}${values.filter((v) => v > limit).length > 1 ? ` = ${sum}` : ""}.`,
        0.5,
      ),
      number(
        `\`cout << fixed << setprecision(2);\` and then \`cout << setw(${width}) << 3.14159;\`. How many empty places stand before the 3?`,
        width - 4,
        "",
        `With two digits after the point it prints 3.14, which takes 4 places. So ${width} - 4 = ${width - 4} stay empty, on the left.`,
        0.5,
      ),
      choice(
        rand,
        "The user types `Drill press` and Enter. `string s; cin >> s;` What is in `s`?",
        [
          "`Drill`",
          "`Drill press`",
          "`press`",
          "Nothing, because of the space",
        ],
        "`>>` stops at the first space. `getline(cin, s)` would take the whole line.",
      ),
      sort(
        rand,
        "Old style or new style?",
        {
          Old: ["`#include <iostream.h>`", "`#include <math.h>`"],
          New: [
            "`#include <iostream>`",
            "`#include <cmath>`",
            "`using namespace std;`",
          ],
        },
        "New headers have no `.h`, and those from C get a `c` in front. Their names are in the namespace `std`.",
      ),
      order(
        rand,
        "Save a number in a file, and read it again. Put the lines in order.",
        [
          "`#include <fstream>`",
          '`ofstream out("a.txt");`',
          "`out << 42;`",
          "`out.close();`",
          '`ifstream in("a.txt");`',
          "`in >> x;`",
        ],
        "Close the file before you read it. Until then a part of the text can still wait in the memory of the program.",
      ),
    ];
  },
  written: [
    (rand) => {
      const n = rand.of([4, 5]);
      const row = (i: number) =>
        Array.from({ length: i }, (_, j) => j + 1).join(" ");
      const picture = Array.from({ length: n }, (_, i) => row(i + 1)).join(
        "\n",
      );
      return {
        ask: `Write a C++ program that prints this pattern, once with \`for\` loops and once with \`while\` loops.\n\n\`\`\`text\n${picture}\n\`\`\``,
        guide: [
          [
            1,
            `Row \`i\` holds the numbers from 1 to \`i\`. So the outer loop counts ${n} rows, and the inner one goes to \`i\``,
          ],
          [
            2,
            `With \`for\`${listing(`
#include <iostream>
using namespace std;
int main() {
  for (int i = 1; i <= ${n}; i++) {
    for (int j = 1; j <= i; j++)
      cout << j << " ";
    cout << endl;
  }
  return 0;
}`)}`,
          ],
          [
            2,
            `With \`while\` the start and the step stand on lines of their own. \`j\` has to go back to 1 in every row${listing(`
#include <iostream>
using namespace std;
int main() {
  int i = 1;
  while (i <= ${n}) {
    int j = 1;
    while (j <= i) {
      cout << j << " ";
      j++;
    }
    cout << endl;
    i++;
  }
  return 0;
}`)}`,
          ],
        ],
      };
    },
    () => ({
      ask: "What is the difference between old-style and new-style headers in C++? What is a namespace good for?",
      guide: [
        [
          1,
          "An old header is the name of a file with `.h`, as in `<iostream.h>`. A new one has no `.h`: `<iostream>`. Headers from C get a `c` in front: `<math.h>` becomes `<cmath>`",
        ],
        [
          1,
          "Names of an old header are open to the whole program. Those of a new one are in the namespace `std`, so you write `std::cout` or `using namespace std;`",
        ],
        [
          2,
          `A namespace is a box for names. The same name can live in two of them. This prints \`7 9\`${listing(`
#include <iostream>
using namespace std;
namespace arm { int id = 7; }
namespace cart { int id = 9; }
int main() {
  cout << arm::id << " " << cart::id;
  return 0;
}`)}`,
        ],
      ],
    }),
  ],
  past: {
    test: ["d8d9082e-3e39-4f78-b2aa-28f28b35017f"],
    final: [
      "1765cc6a-fea0-4851-bb34-a44c005d7daf",
      "17c1e10a-e51e-41d8-b619-448c3ab724b5",
      "449d81cf-68e9-420f-83f6-b222346cd604",
    ],
  },
};
export default lesson;
