import { arrow, box, path, text, type Look } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { code, listing } from "../cse-2187/parts-cpp";
import { page, strip } from "./parts-cse1288-lab";

const NEW: Look = { tone: "action" };

const lesson: Lesson = {
  id: "lab-files",
  course: "CSE 1288",
  title: "Files in C: write, read, copy, count, append",
  topics: ["File Operations Using C Programming Language"],
  asked:
    "The eleventh lab of the 24 series: five short programs that write a line to a file, read a file, copy it, count its characters, words and lines, and append to it. We have no list of the viva, so our questions follow from the tasks.",
  recap: "board",
  stages: {
    flow: {
      label:
        "On the left the program with its variables, on the right the file on the disk. Between them stands the file pointer f. Writing goes from the program to the file, reading from the file to the program.",
      draw: [
        box(20, 130, 190, 130, ["program", "in RAM"], { part: "program" }),
        box(290, 165, 90, 60, "f", { part: "f", tone: "action" }),
        text(335, 256, "FILE *", { part: "f" }),
        page(470, 90, 180, 210, ["log.txt"], { part: "file" }),
        text(560, 336, "on the disk", { part: "file", tone: "soft" }),
        path(
          "M210 182H284M270 174L284 182L270 190M380 182H464M450 174L464 182L450 190",
          {
            part: "write",
          },
        ),
        path(
          "M290 208H216M230 200L216 208L230 216M470 208H386M400 200L386 208L400 216",
          {
            part: "read",
          },
        ),
        text(335, 120, "write", { part: "write", only: true, tone: "action" }),
        text(335, 304, "read", { part: "read", only: true, tone: "action" }),
      ],
    },
    write: {
      steps: code(
        'FILE *f = fopen("log.txt", "w");',
        "if (f == NULL) {",
        '  printf("cannot open");',
        "  return 1;",
        "}",
        "fputs(s, f);",
        "fclose(f);",
      ),
    },
    modes: {
      label:
        "The file holds the line day 1 before. Opened with r, nothing is changed. Opened with w and written to, it only holds day 2. Opened with a, it holds day 1 and then day 2.",
      draw: [
        text(20, 66, "before", { at: "start", tone: "soft", part: "before" }),
        page(140, 6, 170, 116, ["day 1"], { part: "before" }),
        [
          { part: "r", name: '"r"', lines: ["day 1"] },
          { part: "w", name: '"w"', lines: ["day 2"] },
          { part: "a", name: '"a"', lines: ["day 1", "day 2"] },
        ].map(({ part, name, lines }, i) => [
          text(120 + i * 220, 172, name, { part }),
          page(40 + i * 220, 204, 160, 126, lines, { part }, (line) =>
            line === "day 2" ? NEW : {},
          ),
          text(
            120 + i * 220,
            366,
            ["only read", "old is gone", "old stays"][i],
            { part, small: true },
          ),
        ]),
      ],
    },
    read: {
      steps: code(
        "int c;",
        "while ((c = fgetc(f)) != EOF)",
        "  putchar(c);",
        "rewind(f);",
        "char s[200];",
        "while (fgets(s, 200, f))",
        '  printf("%s", s);',
      ),
    },
    copy: {
      steps: code(
        "int c;",
        "while ((c = fgetc(in)) != EOF)",
        "  fputc(c, out);",
        "fclose(in);",
        "fclose(out);",
      ),
    },
    marks: {
      label:
        "The characters g, o, space, space, u, p, backslash n. The words start at g and at u. There are 7 characters, 2 words and 1 line.",
      draw: [
        strip(
          25,
          130,
          90,
          ["g", "o", "", "", "u", "p", "\\n"],
          (i) =>
            i === 0 || i === 4
              ? { part: `c${i} start`, tone: "action" }
              : i === 2 || i === 3
                ? { part: `c${i} space` }
                : i === 6
                  ? { part: "c6 line" }
                  : {},
          { index: false },
        ),
        [70, 430].map((x) => [
          text(x, 60, "word", { part: "start", tone: "action" }),
          arrow(x, 82, x, 124, { part: "start", tone: "action" }),
        ]),
        text(250, 226, "2 spaces", { part: "space", small: true }),
        text(610, 226, "1 line", { part: "line", small: true }),
        text(340, 320, "7 characters, 2 words, 1 line", {
          part: "all",
          only: true,
          tone: "action",
        }),
      ],
    },
    count: {
      steps: code(
        "chars++;",
        "if (c == '\\n') lines++;",
        "if (isspace(c)) in = 0;",
        "else if (!in) {",
        "  in = 1;",
        "  words++;",
        "}",
      ),
    },
    board: {
      points: [
        "Open, check for `NULL`, use, close",
        "`w` empties, `a` adds, `r` needs the file",
        "`fgetc` gives an `int`, because of `EOF`",
        "`fclose` sends the last characters to the disk",
        "A word starts where a space ends",
      ],
    },
  },
  scenes: [
    {
      id: "flow",
      title: "Keep it after the program ends",
      lines: [
        {
          say: "Variables are gone when the program ends. What should stay has to go into a file on the disk.",
          cue: "flow:program,file",
        },
        {
          say: "F open connects the program with the file. It gives you a file pointer, and from now on you only use that.",
          text: "`fopen` connects the program with the file. It gives you a file pointer, and from now on you only use that.",
          cue: "flow:f,write,read",
        },
        {
          say: "Opening can fail. Then the pointer is null, and nothing that you do with it works. The program can even crash. So always check it first.",
          text: "Opening can fail. Then the pointer is `NULL`, and nothing that you do with it works. The program can even crash. So always check it first.",
          cue: "write:5",
        },
        {
          say: "Then write your line, and close the file. What you write waits in the memory for a while. Closing sends the rest to the disk.",
          cue: "write:7",
        },
      ],
    },
    {
      id: "modes",
      title: "Three letters that matter",
      lines: [
        {
          say: "The mode says what you want. With r you only read, and the file must exist.",
          text: 'The mode says what you want. With `"r"` you only read, and the file must exist.',
          cue: "modes:before,r",
        },
        {
          say: "With w you write from the start. The old content is gone as soon as the file is open, even if you write nothing.",
          text: 'With `"w"` you write from the start. The old content is gone as soon as the file is open, even if you write nothing.',
          cue: "modes:before,w",
        },
        {
          say: "With a you append. Everything goes behind what is already there. That is right for a log.",
          text: 'With `"a"` you append. Everything goes behind what is already there. That is right for a log.',
          cue: "modes:before,a",
        },
      ],
      stop: {
        question:
          'A program opens `log.txt` with `"w"`, writes one line and closes it. You run it three times. How many lines are in the file?',
        say: "A program opens a file with w, writes one line and closes it. You run it three times. How many lines are in the file?",
        choices: ["3", "0", "4", "1"],
        answer: 3,
        because:
          'Each run empties the file first, so only the last line is left. With `"a"` there would be three more lines than before.',
      },
    },
    {
      id: "read",
      title: "Read to the end",
      lines: [
        {
          say: "F get c takes the next character. At the end of the file it gives E O F, a number that no character has.",
          text: "`fgetc` takes the next character. At the end of the file it gives `EOF`, a number that no character has.",
          cue: "read:3",
        },
        {
          say: "That is why c is an int here, although it holds characters. In a char, the end could be mixed up with a real one.",
          text: "That is why `c` is an `int` here, although it holds characters. In a `char`, the end could be mixed up with a real one.",
          cue: "read:1",
        },
        {
          say: "F gets reads whole lines. To read the same file twice, rewind goes back to the start.",
          text: "`fgets` reads whole lines. To read the same file twice, `rewind` goes back to the start.",
          cue: "read:7",
        },
        {
          say: "Copying is the same loop with two files. Read from one, and write into the other.",
          cue: "copy:5",
        },
      ],
      stop: {
        question:
          'Your program opens `data.txt` with `"r"`, but the file is in another folder. What does `fopen` give?',
        say: "Your program opens a file with r, but the file is in another folder. What does f open give?",
        choices: ["An empty file", "`EOF`", "`NULL`", "The number 0 as a line"],
        answer: 2,
        because:
          'There is no such file here, and `"r"` never makes one. `EOF` comes later, from reading. Put the file beside the program, or write the whole path.',
      },
    },
    {
      id: "count",
      title: "Characters, words, lines",
      lines: [
        {
          say: "Count every character, and count a line at each new line sign. The words are harder.",
          cue: "marks:line",
        },
        {
          say: "If you count the spaces, two spaces in a row make one word too many.",
          cue: "marks:space",
        },
        {
          say: "Better count where a word starts: at a letter, when we were not in a word before.",
          cue: "marks:start,all",
        },
        {
          say: "A small variable remembers if we are inside a word. A space sets it back to zero.",
          text: "A small variable, `in`, remembers if we are inside a word. A space sets it back to 0.",
          cue: "count:7",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Say the four steps: open, check, use, close. And say what goes wrong without each of them.",
          cue: "board:1",
        },
        {
          say: "Say what each mode does to a file that is already there.",
          cue: "board:2",
        },
        {
          say: "Open the file in an editor in front of the board. That proves more than the message of your program.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const before = rand.of([2, 3, 5]);
    const runs = rand.of([3, 4]);
    const [first, second] = rand.of([
      ["go", "stop"],
      ["pump", "on"],
      ["left", "turn"],
    ]);
    const chars = first.length + 1 + second.length + 1;
    const [said, words] = rand.of([
      ["the  pump is on", 4],
      ["oil   and water", 3],
      ["one  two  three four", 4],
    ] as const);
    const spaces = [...said].filter((one) => one === " ").length;
    const until = rand.of([3, 4, 5]);
    return [
      number(
        `\`log.txt\` has ${before} lines. A program opens it with \`"a"\`, writes one line and closes it. You run it ${runs} times. How many lines does the file have now?`,
        before + runs,
        "lines",
        `\`"a"\` keeps the old lines and adds one in each run: $${before} + ${runs} = ${before + runs}$. With \`"w"\` it would be 1.`,
        0.5,
      ),
      number(
        `A file has exactly two lines, \`${first}\` and \`${second}\`, and each of them ends with \`'\\n'\`. How many characters does this loop count? \`while ((c = fgetc(f)) != EOF) chars++;\``,
        chars,
        "",
        `$${first.length} + ${second.length} = ${first.length + second.length}$ letters and two \`'\\n'\`, so ${chars}. \`EOF\` is a signal and no character of the file.`,
        0.5,
      ),
      number(
        `A file has one line: \`${said.replaceAll(" ", "_")}\`. Each \`_\` stands for a space. How many words does the program with the variable \`in\` count?`,
        words,
        "",
        `It counts the places where a word starts: ${words}. Somebody who counts spaces and adds 1 gets ${spaces + 1}, because of the spaces in a row.`,
        0.5,
      ),
      sort(
        rand,
        "`data.txt` exists and has text in it. Is the old text still there after the call?",
        {
          "Still there": [
            '`fopen("data.txt", "r")`',
            '`fopen("data.txt", "a")`',
            '`fopen("data.txt", "a")`, then `fputs`',
          ],
          Gone: [
            '`fopen("data.txt", "w")`',
            '`fopen("data.txt", "w")`, then `fclose` at once',
          ],
        },
        '`"w"` empties the file in the moment of opening. That has nothing to do with what you write later.',
      ),
      order(
        rand,
        "Copy `a.txt` into `b.txt`. Put the steps in order.",
        [
          '`in = fopen("a.txt", "r");`',
          "`if (in == NULL) return 1;`",
          '`out = fopen("b.txt", "w");`',
          "`while ((c = fgetc(in)) != EOF)`",
          "`fputc(c, out);`",
          "`fclose(in); fclose(out);`",
        ],
        "Check the source before you open the target. Otherwise an old `b.txt` is emptied, although there is nothing to copy.",
      ),
      rand.of([
        () =>
          choice(
            rand,
            `What is in \`n.txt\` after this program?${listing(`
int main() {
  FILE *f = fopen("n.txt", "w");
  for (int i = 1; i <= ${until}; i++)
    fprintf(f, "%d ", i * i);
  fclose(f);
}`)}`,
            [
              `\`${Array.from({ length: until }, (_, i) => (i + 1) ** 2).join(" ")}\``,
              `\`${until * until}\``,
              `\`${Array.from({ length: until }, (_, i) => i + 1).join(" ")}\``,
              "Nothing, the numbers are on the screen",
            ],
            `The file is opened only once, before the loop. So nothing is emptied in between, and all ${until} numbers stay. \`fprintf\` writes to the file, not to the screen.`,
          ),
        () =>
          choice(
            rand,
            "Why should `c` be an `int` in `while ((c = fgetc(f)) != EOF)`?",
            [
              "`EOF` has to differ from every character",
              "`fgetc` reads four bytes at once",
              "`putchar` can only print numbers",
              "The file could have more than 127 characters",
            ],
            "`fgetc` gives 0 to 255 for a character and a negative number, `EOF`, for the end. A `char` has no room for one value more.",
          ),
      ])(),
    ];
  },
  viva: [
    {
      ask: "Why do we need files?",
      say: "Variables are lost when the program ends. A file on the disk stays, and other programs can read it.",
    },
    {
      ask: "What does f open give back?",
      say: "A pointer to a file structure. All other file functions need it. If the file can't be opened, it is null.",
    },
    {
      ask: "What is the difference between the modes w and a?",
      say: "Both write, and both make the file if there is none. W empties an old file first. A writes behind the old content.",
    },
    {
      ask: "What happens if you open a file with r that doesn't exist?",
      say: "F open gives null. If I go on without a check, nothing is read, and the program can crash.",
    },
    {
      ask: "Why do you have to close a file?",
      say: "What I wrote may still wait in the memory. Closing sends it to the disk and sets the file free.",
    },
    {
      ask: "What is E O F?",
      say: "A negative number that the reading functions give at the end of the file. It isn't stored in the file.",
    },
    {
      ask: "What is the difference between f get c and f gets?",
      say: "F get c reads one character. F gets reads a line, up to the size that I give it, and gives null at the end.",
    },
    {
      ask: "What does rewind do?",
      say: "It sets the position back to the start of the file, so that I can read it again.",
    },
    {
      ask: "How do you count the words?",
      say: "I count each change from a space to a letter. So several spaces in a row do no harm.",
    },
    {
      ask: "What if the last line has no new line sign at its end?",
      say: "Then my line count is one too small. I look at the last character, and add one if it isn't a new line.",
    },
    {
      ask: "Where does your program look for the file?",
      say: "In the folder where the program runs, unless I write a whole path.",
    },
  ],
};
export default lesson;
