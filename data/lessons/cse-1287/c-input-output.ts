import { arrow, box, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { code, listing, places } from "./parts-cse1287-b";

/** What C prints for a whole number and a format. */
const field = (format: string, value: number) => {
  const [, left, wide = "0"] = format.match(/^%(-?)(\d*)d$/)!;
  const digits = String(value);
  return left ? digits.padEnd(Number(wide)) : digits.padStart(Number(wide));
};

const lesson: Lesson = {
  id: "c-input-output",
  course: "CSE 1287",
  title: "printf, scanf and files",
  topics: ["I/O statements"],
  asked:
    "Six of the ten finals have a part on it, for 3 to 5 marks: format specifiers, a text to print, and three times data files. Class tests ask what a `printf` inside a `printf` prints.",
  recap: "write",
  stages: {
    match: {
      label:
        "The line printf of the text n = %d, v = %.1f with the values n and v. The value of n, 3, goes into the gap %d. The value of v, 7.5, goes into the gap %.1f. On the screen stands n = 3, v = 7.5.",
      draw: [
        text(340, 24, 'printf("n = %d, v = %.1f", n, v);', { part: "format" }),
        text(142, 116, "n =", { part: "format" }),
        box(196, 86, 90, 60, "%d", { part: "format" }),
        text(350, 116, ", v =", { part: "format" }),
        box(410, 86, 110, 60, "%.1f", { part: "format" }),
        [
          [241, "3", "n"],
          [465, "7.5", "v"],
        ].map(([x, value, name]) => [
          box(Number(x) - 45, 206, 90, 60, String(value), {
            part: "values",
            tone: "action",
          }),
          text(Number(x) + 72, 236, String(name), {
            part: "values",
            tone: "action",
          }),
          arrow(Number(x), 202, Number(x), 152, {
            part: "values",
            tone: "action",
          }),
        ]),
        text(20, 360, "screen", { at: "start", part: "screen", tone: "soft" }),
        box(140, 324, 420, 72, "n = 3, v = 7.5", { part: "screen" }),
      ],
    },
    formats: {
      head: ["Format", "For", "Example"],
      rows: [
        ["`%d`", "a whole number", "42"],
        ["`%f`", "with a point", "3.140000"],
        ["`%.2f`", "two digits after it", "3.14"],
        ["`%c`", "one letter", "A"],
        ["`%s`", "a text", "RUET"],
        ["`%x`", "hexadecimal", "2a"],
      ],
    },
    escapes: {
      head: ["In the text", "On the screen"],
      rows: [
        ["`\\n`", "a new line"],
        ["`\\t`", "a jump to the next tab"],
        ['`\\"`', "the quote itself"],
        ["`\\\\`", "one backslash"],
        ["`%%`", "a percent sign"],
      ],
    },
    width: {
      label:
        "Four formats with eight places each. %d prints 482 in three places. %6d puts three empty places before it. %-6d puts them behind it. %8.2f prints 27.46 with three empty places before it.",
      draw: [
        ["%d", "482", "plain"],
        ["%6d", "   482", "wide"],
        ["%-6d", "482   ", "left"],
        ["%8.2f", "   27.46", "point"],
      ].map(([format, signs, part], i) => [
        text(20, 48 + i * 96, format, { at: "start", part }),
        places(170, 20 + i * 96, signs, { part, tone: "action" }, 60),
      ]),
    },
    scan: {
      label:
        "Somebody types 3 and 7.5 on the keyboard. scanf puts 3 into the variable n and 7.5 into the variable v, because it gets their addresses.",
      draw: [
        text(20, 40, "keyboard", { at: "start", tone: "soft", part: "keys" }),
        box(20, 70, 180, 76, "3   7.5", { part: "keys" }),
        arrow(206, 108, 274, 108, { part: "scan", tone: "action" }),
        box(280, 70, 130, 76, "scanf", { part: "scan", tone: "action" }),
        arrow(416, 92, 536, 92, { part: "put" }),
        text(476, 60, "&n", { part: "address", tone: "action" }),
        box(542, 60, 118, 64, "3", { part: "put" }),
        text(601, 32, "n", { part: "put" }),
        path("M345 152V250H532m-14 -7l14 7l-14 7", { part: "put" }),
        text(440, 218, "&v", { part: "address", tone: "action" }),
        box(542, 218, 118, 64, "7.5", { part: "put" }),
        text(601, 190, "v", { part: "put" }),
      ],
    },
    missing: {
      steps: code(
        'scanf("%d", &n);      // right',
        'scanf("%d", n);       // crash',
        'scanf("%lf", &mass);  // double',
        'scanf("%s", name);    // no &',
      ),
    },
    inner: {
      label:
        "A printf inside a printf. First the inner one prints 64 and gives back 2, the number of signs. Then the outer one prints this 2. Together 642.",
      draw: [
        text(340, 40, 'printf("%d", printf("%d", 64));', { part: "all" }),
        box(60, 110, 250, 76, "inner: prints 64", { part: "inner" }),
        arrow(316, 148, 404, 148, { part: "back", tone: "action" }),
        text(360, 118, "2", { part: "back", tone: "action" }),
        box(410, 110, 240, 76, "outer: prints 2", { part: "outer" }),
        places(268, 270, "642", { part: "result", tone: "action" }),
      ],
    },
    letters: {
      head: ["Read", "Write", "What"],
      rows: [
        ["`c = getchar();`", "`putchar(c);`", "one letter"],
        ["`gets(s);`", "`puts(s);`", "a line, with spaces"],
        ['`scanf("%s", s);`', '`printf("%s", s);`', "one word"],
      ],
    },
    disk: {
      label:
        "The program writes with fprintf into the file marks.txt on the disk. It stays there when the program ends. Later fscanf reads it again.",
      draw: [
        box(20, 120, 180, 110, "program", { part: "program" }),
        path(
          "M470 110v160c0 28 180 28 180 0v-160c0 -28 -180 -28 -180 0c0 28 180 28 180 0",
          { part: "disk" },
        ),
        text(560, 190, "marks.txt", { part: "disk" }),
        text(560, 336, "disk", { part: "disk", tone: "soft" }),
        arrow(206, 150, 462, 150, { part: "write", tone: "action" }),
        text(334, 118, "fprintf", { part: "write", tone: "action" }),
        arrow(462, 214, 206, 214, { part: "read", tone: "action" }),
        text(334, 246, "fscanf", { part: "read", tone: "action" }),
      ],
    },
    file: {
      steps: code(
        "FILE *f;",
        'f = fopen("marks.txt", "w");',
        "if (f == NULL) return 1;",
        'fprintf(f, "%d\\n", mark);',
        "fclose(f);",
      ),
    },
    write: {
      steps: [
        "One format for each value, in the same order",
        "`%8.2f`: 8 places in all, 2 after the point",
        "`scanf` needs `&`, except for a text",
        "`printf` gives back the number of signs, `scanf` the number of values read",
        "File: `fopen`, check for `NULL`, `fprintf` or `fscanf`, `fclose`",
      ],
    },
  },
  scenes: [
    {
      id: "print",
      title: "A text with gaps",
      lines: [
        {
          say: "Print f writes a text on the screen. Where the text has a percent sign, a value is filled in.",
          text: "`printf` writes a text on the screen. Where the text has a percent sign, a value is filled in.",
          cue: "match:format,screen",
        },
        {
          say: "The values stand behind the text, in the same order. The first one goes into the first gap.",
          cue: "match:format,values,screen",
        },
        {
          say: "The letter tells how to write the value. It is called the format specifier: d for whole numbers, f for numbers with a point.",
          text: "The letter tells how to write the value. It is called the **format specifier**: `%d` for whole numbers, `%f` for numbers with a point.",
          cue: "formats:6",
        },
        {
          say: "A backslash gives the next sign a special meaning. With n it starts a new line. Before a quote, it prints the quote.",
          text: 'A backslash gives the next sign a special meaning. `\\n` starts a new line, and `\\"` prints a quote.',
          cue: "escapes:5",
        },
        {
          say: "A number in the format sets the width. Six places for three digits leave three of them empty.",
          text: "A number in the format sets the width. With `%6d`, three digits leave three places empty.",
          cue: "width:plain,wide",
        },
        {
          say: "A minus sign moves the number to the left. And point two rounds to two digits after the point.",
          text: "A minus sign moves the number to the left. And `.2` rounds to two digits after the point.",
          cue: "width:left,point",
        },
      ],
      stop: {
        question: 'What does `printf("%7.1f", 23.46);` print?',
        say: "Look at this line. How many places are empty, and how is the number rounded?",
        choices: [
          "7 empty places, then 23.5",
          "3 empty places, then 23.5",
          "3 empty places, then 23.4",
          "23.4600, without empty places",
        ],
        answer: 1,
        because:
          "23.5 needs four places, and the point is one of them. 7 places in all leave three empty ones in front.",
      },
    },
    {
      id: "scan",
      title: "Reading from the keyboard",
      lines: [
        {
          say: "Scan f works the other way. It reads what somebody types, and puts it into variables.",
          text: "`scanf` works the other way. It reads what somebody types, and puts it into variables.",
          cue: "scan:keys,scan,put",
        },
        {
          say: "For that it needs their addresses. So write the and sign before each name. Without it, the program usually crashes.",
          text: "For that it needs their addresses. So write `&` before each name. Without it, the program usually crashes.",
          cue: "scan:scan,address,put",
        },
        {
          say: "Two things are special. A double needs l f here. And a text needs no and sign, because its name already is an address.",
          text: "Two things are special. A `double` needs `%lf` here. And a text needs no `&`, because its name already is an address.",
          cue: "missing:4",
        },
        {
          say: "With s, reading ends at the first space. Gets takes the whole line, but it doesn't check the length. Today, use f gets.",
          text: "With `%s`, reading ends at the first space. `gets` takes the whole line, but it doesn't check the length. Today, use `fgets`.",
          cue: "letters:3",
        },
      ],
    },
    {
      id: "back",
      title: "Both give something back",
      lines: [
        {
          say: "Here is a favourite of class tests: a print f inside another one. The inner one has to work first.",
          text: "Here is a favourite of class tests: a `printf` inside another one. The inner one has to work first.",
          cue: "inner:all,inner",
        },
        {
          say: "It prints sixty four, and gives back how many signs it printed: two. The outer one prints that two.",
          text: "It prints 64, and gives back how many signs it printed: 2. The outer one prints that 2.",
          cue: "inner:back,outer,result",
        },
        {
          say: "Scan f gives back how many values it could read. If you type two good numbers, that is two.",
          text: "`scanf` gives back how many values it could read. If you type two good numbers, that is 2.",
          cue: "scan:keys,scan",
        },
      ],
      stop: {
        question: 'What appears for `printf("%d", printf("%d", 905));`?',
        say: "The inner one prints nine hundred and five. What appears on the screen in the end?",
        choices: ["905", "3905", "9053", "905905"],
        answer: 2,
        because:
          "The inner call prints 905 and gives back 3, because these are three signs. The outer one prints the 3 behind it.",
      },
    },
    {
      id: "files",
      title: "Data that stays",
      lines: [
        {
          say: "What is in a variable is lost when the program ends. A file on the disk stays, and it can hold much more.",
          cue: "disk:program,disk,write",
        },
        {
          say: "F open opens it. The letter w is for writing, r for reading, and a for adding at the end. It gives null if that fails.",
          text: '`fopen` opens it: `"w"` for writing, `"r"` for reading, `"a"` for adding at the end. It gives `NULL` if that fails.',
          cue: "file:3",
        },
        {
          say: "F print f works like print f, only that its first argument is the file. At the end, close it.",
          text: "`fprintf` works like `printf`, only that its first argument is the file. At the end, `fclose` closes it.",
          cue: "file:5",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "In a program, check that each value has its own format, and that scan f has its and signs.",
          text: "In a program, check that each value has its own format, and that `scanf` has its `&`.",
          cue: "write:3",
        },
        {
          say: "For an output, write every sign that appears, also the empty places.",
          cue: "write:4",
        },
        {
          say: "For a file, the four steps earn the marks: open, check, write or read, close.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const value = rand.of([58, 317, 2046, 90]);
    const wide = rand.of([6, 7, 8]);
    const small = rand.of([45, 380, 7]);
    const empty = wide - String(small).length;
    const letter = rand.of(["d", "k", "r"]);
    const capital = letter.toUpperCase();
    const [first, second] = rand.of([
      [12, 30],
      [7, 45],
      [25, 8],
    ]);
    const joined = Number(`${value}${String(value).length}`);
    return [
      number(
        `What does this program print? Write the digits as they appear.${listing(`
#include <stdio.h>
int main() {
  int m = ${value};
  printf("%d", printf("%d", m));
  return 0;
}`)}`,
        joined,
        "",
        `The inner \`printf\` writes ${value} and gives back ${String(value).length}, the number of its signs. The outer one writes that behind it.`,
        0.001,
      ),
      choice(
        rand,
        `Here \`_\` stands for an empty place. What does \`printf("%${wide}d", ${small});\` print?`,
        [
          `\`${field(`%${wide}d`, small).replaceAll(" ", "_")}\``,
          `\`${field(`%-${wide}d`, small).replaceAll(" ", "_")}\``,
          `\`${"_".repeat(wide)}${small}\``,
          `\`${String(small).padStart(wide, "0")}\``,
        ],
        `The number gets ${wide} places in all. ${small} fills ${String(small).length}, so ${empty} stay empty in front. A minus sign would put them behind, and a zero in the format would fill them.`,
      ),
      sort(
        rand,
        "Which format does `printf` need?",
        {
          "`%d`": ["the number of robots", "the value of `7 / 2`"],
          "`%f`": ["a mean of 3.75", "the value of `7 / 2.0`"],
          "`%c`": ["the grade `'B'`", "the second letter of a name"],
        },
        "`7 / 2` has two whole numbers, so it stays whole. With `2.0` the result is a `double`.",
      ),
      number(
        `Somebody types \`${first} ${second} stop\`. What does the program print?${listing(`
#include <stdio.h>
int main() {
  int a, b, c = 0;
  int n = scanf("%d %d %d", &a, &b, &c);
  printf("%d", n);
  return 0;
}`)}`,
        2,
        "",
        `\`scanf\` reads ${first} and ${second}. The word \`stop\` is no number, so it ends there, and gives back 2.`,
        0.5,
      ),
      choice(
        rand,
        `\`char c = '${letter}';\` holds a small letter. Which line prints the capital \`${capital}\`? The code of \`'a'\` is 97, and of \`'A'\` it is 65.`,
        [
          '`printf("%c", c - 32);`',
          '`printf("%c", c + 32);`',
          '`printf("%d", c - 32);`',
          '`printf("%s", c - 32);`',
        ],
        `Capitals stand 97 - 65 = 32 places earlier. \`%d\` would print the number ${capital.charCodeAt(0)}, and \`%s\` waits for a text. \`toupper(c)\` from \`ctype.h\` does it too.`,
      ),
      order(
        rand,
        "A program saves one number in a file. Put the lines in order.",
        [
          "`FILE *f;`",
          '`f = fopen("log.txt", "w");`',
          "`if (f == NULL) return 1;`",
          '`fprintf(f, "%d", n);`',
          "`fclose(f);`",
        ],
        "Check the pointer after opening and before writing. After `fclose` nothing can be written any more.",
      ),
      choice(
        rand,
        "`double r;` has to get a value from the keyboard. Which line is right?",
        [
          '`scanf("%lf", &r);`',
          '`scanf("%lf", r);`',
          '`scanf("%d", &r);`',
          '`scanf("%f", &r);`',
        ],
        "`scanf` has to know how many bytes to fill. `%f` fills only the four of a `float`. And it needs the address, so `&`.",
      ),
    ];
  },
  written: [
    (rand) => {
      const count = rand.of([5, 6, 8]);
      return {
        ask: `Write a C program that reads ${count} temperatures from the keyboard and stores them in a text file, one in each line and with one digit after the point.`,
        guide: [
          [1, 'Open the file with `fopen` and `"w"`, and check for `NULL`'],
          [1, "A loop that reads each value with `scanf` and `&`"],
          [1, "`fprintf` with the file first, `%.1f` and `\\n`"],
          [
            1,
            `\`fclose\`, and the rest of the program${listing(`
#include <stdio.h>
int main() {
  FILE *f = fopen("temp.txt", "w");
  float t;
  if (f == NULL) {
    printf("no file");
    return 1;
  }
  for (int i = 0; i < ${count}; i++) {
    scanf("%f", &t);
    fprintf(f, "%.1f\\n", t);
  }
  fclose(f);
  return 0;
}`)}`,
          ],
        ],
      };
    },
    (rand) => {
      const [price, name] = rand.of([
        [48.257, "bolt"],
        [16.349, "gear"],
        [92.618, "belt"],
      ]);
      const shown = price.toFixed(2);
      return {
        ask: `What is a format specifier? Name four of them. Then write one \`printf\` that prints \`"${name}"\` with its quotes, and in the next line the price ${price} with two digits after the point, in 8 places.`,
        guide: [
          [
            1,
            "It stands in the text of `printf` or `scanf`, begins with `%`, and says how a value is written or read",
          ],
          [
            1,
            "`%d` for `int`, `%f` for `float`, `%c` for one letter, `%s` for a text",
          ],
          [
            2,
            `The quotes need a backslash, and \`\\n\` starts the next line${listing(`
printf("\\"${name}\\"\\n%8.2f", ${price});`)}\n\nThe price appears as ${shown}, with ${8 - shown.length} empty places before it`,
          ],
        ],
      };
    },
  ],
  past: {
    test: [
      "26290af2-73cc-436d-92f5-7f7483abc784",
      "3b54118c-873e-481f-a7fe-0e2f412d55ec",
      "d6558631-0804-43f8-89bb-b9c02d3b4bc7",
    ],
    final: [
      "def7fdd6-994a-423c-888f-0543b0374bfb",
      "f479e08e-77e4-4485-a6d7-a32e65fe4d03",
      "9c95cab9-2cf4-4765-99fa-190506dbeb05",
      "f98521ba-4162-44cd-a81b-2063fe9ea0ec",
      "bc8be362-4b24-4cd5-b5fa-f1bd5860308d",
      "8421c265-d668-4c70-8fd0-b4e7a4546400",
    ],
  },
};
export default lesson;
