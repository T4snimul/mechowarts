import { arrow, box, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { code, listing } from "./parts-cse1287-b";

/** The pieces of one statement: the piece, its kind, and how wide it is. */
const pieces: [string, string, number][] = [
  ["int", "keyword", 84],
  ["sum", "name", 96],
  ["=", "operator", 62],
  ["gap", "name", 96],
  ["+", "operator", 62],
  ["5", "constant", 62],
  [";", "symbol", 62],
];

const lesson: Lesson = {
  id: "c-first-program",
  course: "CSE 1287",
  title: "A C program and its smallest parts",
  topics: ["Preliminaries", "Program construction and data types"],
  asked:
    "Five of the ten finals ask for identifiers, keywords, tokens, comments or `main`, with 2 to 4 marks each. In three class tests you had to find or judge names.",
  recap: "write",
  stages: {
    program: {
      steps: code(
        "/* volume of a plate */",
        "#include <stdio.h>",
        "#define THICK 2",
        "int main() {",
        "  int w = 30, h = 20, v;",
        "  v = w * h * THICK;",
        '  printf("%d", v);',
        "  return 0;",
        "}",
      ),
    },
    run: {
      label:
        "The operating system calls main. Main calls printf, and printf comes back. At the end main gives 0 back to the operating system.",
      draw: [
        box(10, 130, 190, 120, ["operating", "system"], { part: "system" }),
        box(290, 130, 140, 120, "main", { part: "main", tone: "action" }),
        box(530, 130, 140, 120, "printf", { part: "other" }),
        arrow(206, 165, 284, 165, { part: "call", tone: "action" }),
        text(245, 136, "start", { part: "call", tone: "action", small: true }),
        arrow(284, 215, 206, 215, { part: "back" }),
        text(245, 246, "0", { part: "back", small: true }),
        arrow(436, 165, 524, 165, { part: "other" }),
        arrow(524, 215, 436, 215, { part: "other" }),
      ],
    },
    sections: {
      head: ["Section", "What is in it"],
      rows: [
        ["Documentation", "comments: name, date, purpose"],
        ["Link", "`#include` lines"],
        ["Definition", "`#define` lines"],
        ["Global", "variables for all functions"],
        ["`main`", "declarations, then statements"],
        ["Subprograms", "your own functions"],
      ],
    },
    tokens: {
      label:
        "The statement int sum = gap + 5; cut into seven boxes. int is a keyword. sum and gap are identifiers. The equals sign and the plus are operators. 5 is a constant, and the semicolon is a special symbol.",
      draw: [
        pieces.map(([piece, kind, wide], i) => {
          const x =
            38 +
            pieces
              .slice(0, i)
              .reduce((sum, [, , before]) => sum + before + 13, 0);
          return box(x, 80, wide, 70, piece, { part: kind });
        }),
        text(80, 196, "keyword", { part: "keyword", tone: "action" }),
        text(285, 260, "identifiers", { part: "name", tone: "action" }),
        arrow(262, 238, 192, 158, { part: "name", tone: "action" }),
        arrow(308, 238, 352, 158, { part: "name", tone: "action" }),
        text(292, 34, "operators", { part: "operator", tone: "action" }),
        text(500, 196, "constant", { part: "constant", tone: "action" }),
        text(540, 260, "special symbol", { part: "symbol", tone: "action" }),
        arrow(606, 238, 606, 158, { part: "symbol", tone: "action" }),
      ],
    },
    words: {
      steps: [
        "Types: `int char float double void short long signed unsigned`",
        "Choice, loop: `if else switch case default for while do`",
        "Jumps: `break continue goto return`",
        "Storage: `const static extern volatile register auto`",
        "Own types: `struct union enum typedef sizeof`",
      ],
    },
    rules: {
      steps: [
        "Only letters, digits and `_`",
        "No digit at the beginning",
        "No keyword",
        "`Speed` and `speed` are two names",
      ],
    },
    names: {
      head: ["Name", "Valid?", "Why"],
      rows: [
        ["`arm_2`", "yes", "letters, `_`, digit"],
        ["`2nd_arm`", "no", "begins with a digit"],
        ["`arm speed`", "no", "a space"],
        ["`arm-speed`", "no", "`-` is minus"],
        ["`float`", "no", "a keyword"],
        ["`Float`", "yes", "a capital is different"],
      ],
    },
    comments: {
      steps: code(
        "/* This one can run",
        "   over several lines */",
        "v = w * h;  // to the end",
      ),
    },
    write: {
      steps: [
        "Sections: comments, `#include`, `#define`, global variables, `main`, own functions",
        "`main`: the program starts there, so each program has exactly one",
        "Tokens: keyword, identifier, constant, string, operator, special symbol",
        "Identifier: letters, digits, `_`. No digit first, no keyword",
        "Comments: `/* ... */` and `//`",
      ],
    },
  },
  scenes: [
    {
      id: "program",
      title: "Line by line",
      lines: [
        {
          say: "This program finds the volume of a plate. The first line is a comment. It is a note for people, and the compiler skips it.",
          cue: "program:1",
        },
        {
          say: "Include brings in a header file. Without it, the compiler would not know print f.",
          text: "`#include` brings in a header file. Without it, the compiler would not know `printf`.",
          cue: "program:2",
        },
        {
          say: "Define gives a constant a name. Before the compiler works, every THICK is replaced by two.",
          text: "`#define` gives a constant a name. Before the compiler works, every `THICK` is replaced by 2.",
          cue: "program:3",
        },
        {
          say: "Then comes main. Between its braces you first declare the variables, and then write the statements.",
          text: "Then comes `main`. Between its braces you first declare the variables, and then write the statements.",
          cue: "program:5",
        },
        {
          say: "A statement is one complete instruction, and it ends with a semicolon.",
          text: "A **statement** is one complete instruction, and it ends with a semicolon.",
          cue: "program:7",
        },
        {
          say: "The program prints twelve hundred. Then return zero says that all went well.",
          text: "The program prints 1200. Then `return 0` says that all went well.",
          cue: "program:9",
        },
      ],
    },
    {
      id: "main",
      title: "Why there is a main",
      lines: [
        {
          say: "A program can have many functions. The operating system has to know where to begin, so it always calls main.",
          text: "A program can have many functions. The operating system has to know where to begin, so it always calls `main`.",
          cue: "run:system,call,main",
        },
        {
          say: "Main calls the others. When main ends, the program ends.",
          text: "`main` calls the others. When `main` ends, the program ends.",
          cue: "run:main,other,back",
        },
        {
          say: "Books call the parts of a program sections. Only main is always needed.",
          text: "Books call the parts of a program sections. Only `main` is always needed.",
          cue: "sections:6",
        },
      ],
      stop: {
        question:
          "In a file, the function `test` stands first, and `main` stands at the end. Where does the program start?",
        say: "In a file, the function test stands first, and main stands at the end. Where does the program start?",
        choices: [
          "In the first line of the file",
          "In `test`, because it comes first",
          "In `main`, wherever it stands",
          "It doesn't compile",
        ],
        answer: 2,
        because:
          "The place in the file doesn't matter. `test` runs only when somebody calls it.",
      },
    },
    {
      id: "tokens",
      title: "Cut into tokens",
      lines: [
        {
          say: "The compiler cuts the text into its smallest pieces. They are called tokens. This statement has seven.",
          text: "The compiler cuts the text into its smallest pieces. They are called **tokens**. This statement has seven.",
          cue: "tokens",
        },
        {
          say: "The first one is a keyword. C has thirty two, with a fixed meaning. They have only small letters, and no space inside.",
          text: "The first one is a **keyword**. C has 32, with a fixed meaning. They have only small letters, and no space inside.",
          cue: "words:5",
        },
        {
          say: "Sum and gap are identifiers. That means names, and you choose them yourself.",
          text: "`sum` and `gap` are **identifiers**. That means names, and you choose them yourself.",
          cue: "tokens:name",
        },
        {
          say: "Then there are operators, constants and special symbols. The sixth kind is a string, a text between quotes.",
          text: 'Then there are operators, constants and special symbols. The sixth kind is a string, such as `"hello"`.',
          cue: "tokens:operator,constant,symbol",
        },
      ],
    },
    {
      id: "names",
      title: "Which names are allowed?",
      lines: [
        {
          say: "A name may hold letters, digits and the underscore, and nothing else. Some compilers take a dollar sign, but the rules of C do not.",
          cue: "rules:1",
        },
        {
          say: "It must not begin with a digit, and it must not be a keyword.",
          cue: "rules:3",
        },
        {
          say: "Capital letters count. So Float with a capital F is allowed, but nobody should use such a name.",
          text: "Capital letters count. So `Float` is allowed, but nobody should use such a name.",
          cue: "names:6",
        },
        {
          say: "Comments have two forms. One goes from slash star to star slash. The other begins with two slashes, and ends with the line.",
          cue: "comments:3",
        },
      ],
      stop: {
        question: "Which one is a valid identifier?",
        choices: ["`_step3`", "`3step`", "`step 3`", "`return`"],
        answer: 0,
        because:
          "An underscore may stand first. A digit may not, a space is never allowed, and `return` is a keyword.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "For the structure, write a short program and name its sections beside the lines.",
          cue: "write:1",
        },
        {
          say: "Main: say that the operating system starts the program there.",
          text: "`main`: say that the operating system starts the program there.",
          cue: "write:2",
        },
        {
          say: "For tokens, name the six kinds, and give an example for each.",
          cue: "write:3",
        },
        {
          say: "When you judge names, give the rule that is broken. The question asks for the reason too.",
          cue: "write:4",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [statement, tokens, why] = rand.of([
      ["area = w * h + 2;", 8, "`area`, `=`, `w`, `*`, `h`, `+`, `2` and `;`"],
      [
        "int i = 0, j = 9;",
        9,
        "`int`, `i`, `=`, `0`, `,`, `j`, `=`, `9` and `;`",
      ],
      [
        "if (t > 80) stop();",
        10,
        "`if`, `(`, `t`, `>`, `80`, `)`, `stop`, `(`, `)` and `;`",
      ],
    ] as [string, number, string][]);
    const [a, b, c] = rand.of([
      [6, 7, 5],
      [8, 4, 9],
      [12, 3, 7],
    ]);
    const good = rand.of([
      ["`Void_1`", "`_max`"],
      ["`mainLoop`", "`For`"],
    ]);
    const bad = rand.of([
      ["`5axis`", "`motor-1`", "`double`"],
      ["`#pin`", "`left wheel`", "`static`"],
    ]);
    return [
      sort(
        rand,
        "Which names may a variable have in standard C?",
        { Valid: good, Invalid: bad },
        `Valid: only letters, digits and \`_\`, and capitals make a new word. Invalid: ${bad[2]} is a keyword, and the other two break the rules for signs, spaces or the first letter.`,
      ),
      number(
        `How many tokens does this statement have?${listing(statement)}`,
        tokens,
        "tokens",
        `They are ${why}. Spaces don't count.`,
        0.5,
      ),
      sort(
        rand,
        "Which kind of token is it?",
        {
          Keyword: ["`while`", "`sizeof`"],
          Constant: ["`3.5`", "`'k'`"],
          Operator: ["`==`", "`%`"],
        },
        "A keyword has a fixed meaning. A constant is a value, also a letter between single quotes. An operator does something with values.",
      ),
      order(
        rand,
        "Put the lines of the program in order.",
        [
          "`#include <stdio.h>`",
          "`int main() {`",
          "`int n = 4;`",
          '`printf("%d", n * n);`',
          "`return 0; }`",
        ],
        "The header first, so that `printf` is known. Then `main`, and in it the variable before it is used. Nothing after `return` would run.",
      ),
      number(
        `What does this program print?${listing(`
#include <stdio.h>
#define STEP ${c}
int main() {
  int x = ${a};
  x = x + STEP;
  // x = x * 10;
  /* x = 0; */
  x = x + ${b};
  printf("%d", x);
  return 0;
}`)}`,
        a + b + c,
        "",
        `The two comments do nothing. ${a} + ${c} + ${b} = ${a + b + c}.`,
        0.5,
      ),
      choice(
        rand,
        "Which line has no mistake?",
        ["`int x_2 = 5;`", "`Int x2 = 5;`", "`int 2x = 5;`", "`int x2 = 5`"],
        "`Int` is not the keyword `int`, `2x` begins with a digit, and in the last one the semicolon is missing.",
      ),
      choice(
        rand,
        "Somebody forgets the line `#include <stdio.h>`. Who misses it?",
        [
          "The compiler, when it comes to `printf`",
          "The operating system, when it calls `main`",
          "The user, because nothing can be typed in",
          "Nobody, because it is only a comment",
        ],
        "The header tells the compiler what `printf` looks like. Without it you get a warning or an error at that line.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [statement, kinds] = rand.of([
        [
          "float v = 3.5 * t;",
          "`float` keyword, `v` and `t` identifiers, `=` and `*` operators, `3.5` constant, `;` special symbol",
        ],
        [
          "while (n < 10) n = n + k;",
          "`while` keyword, `n` and `k` identifiers, `<`, `=` and `+` operators, `10` constant, `(`, `)` and `;` special symbols",
        ],
      ]);
      return {
        ask: `What is a token? Name the kinds of tokens in C with an example for each. Then cut \`${statement}\` into its tokens.`,
        guide: [
          [
            1,
            "The smallest piece of a program that has a meaning for the compiler",
          ],
          [
            1,
            '`int` keyword, `speed` identifier, `25` constant, `"ok"` string, `+` operator, `;` special symbol',
          ],
          [1, kinds],
        ],
      };
    },
    (rand) => {
      const [x, y] = rand.of([
        [14, 5],
        [22, 3],
        [16, 4],
      ]);
      return {
        ask: `Describe the structure of a C program with a small example that prints the product of ${x} and ${y}. Why does every program need \`main\`?`,
        guide: [
          [
            1,
            "The sections in order: comments, `#include`, `#define`, global variables, `main`, own functions",
          ],
          [
            2,
            `A program that is complete and right${listing(`
/* product of two numbers */
#include <stdio.h>
int main() {
  int a = ${x}, b = ${y}, p;
  p = a * b;
  printf("%d", p);
  return 0;
}`)}\n\nIt prints \`${x * y}\``,
          ],
          [
            1,
            "The operating system calls `main` first, wherever it stands in the file. When it ends, the program ends. So there is exactly one",
          ],
        ],
      };
    },
  ],
  past: {
    test: [
      "fa894f2c-9216-4864-8152-d0bd7e509e3b",
      "0b4c21c6-3a3c-4824-8e41-e3f1e4bec74a",
      "302f3166-3fae-4415-934b-fa65478a4f1e",
    ],
    final: [
      "29f0c3fa-7b52-46e5-8524-7d628b0cb05f",
      "be663250-6ff0-4ab1-b52a-57e60905718c",
      "ceb5547c-e4a5-4721-b135-ed2e4e9ae48d",
      "da62cf3e-00e9-459a-ba9d-36d9bbf74d7c",
      "f9e9b17a-3562-4104-ac4c-c03c5967b39a",
      "8190ee70-ab43-4ad3-9f20-6169e2bcf941",
    ],
  },
};
export default lesson;
