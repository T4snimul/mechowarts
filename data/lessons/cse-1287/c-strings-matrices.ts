import { arrow, box, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { code, hot, listing, on, row } from "./parts-cse1287-c";

const m = [
  [5, 1, 8],
  [2, 7, 4],
];

/** A matrix in square brackets. Each place has its row and its column as parts. */
const matrix = (
  x: number,
  y: number,
  name: string,
  rows: (string | number)[][],
  { w = 56, h = 54, part = name } = {},
): Draw => {
  const width = rows[0].length * w;
  const height = rows.length * h;
  return [
    path(
      `M${x + 10} ${y}H${x}V${y + height}H${x + 10}M${x + width - 10} ${y}H${x + width}V${y + height}H${x + width - 10}`,
      { part: `${part}` },
    ),
    rows.map((line, i) =>
      line.map((value, j) =>
        text(x + j * w + w / 2, y + i * h + h / 2, String(value), {
          part: `${part}r${i} ${part}c${j} ${part}${i}${j}`,
        }),
      ),
    ),
  ];
};

const lesson: Lesson = {
  id: "c-strings-matrices",
  course: "CSE 1287",
  title: "Strings and matrices",
  topics: ["Arrays and pointer"],
  asked:
    "All finals from 2014 to 2024 but one asked for it, for 2 to 6 marks: transpose, add or multiply matrices, palindromes and other string programs, or the string functions. A class test gave 10 marks for finding one string in another.",
  recap: "write",
  stages: {
    string: {
      label:
        "Eight boxes of char s[8]. They hold M, O, T, O, R and then backslash zero. The last two are not used. The indexes are 0 to 7.",
      draw: [
        text(30, 50, "char s[8]", { at: "start", part: "size" }),
        row(30, 150, 77, ["M", "O", "T", "O", "R", "\\0", "", ""], {
          part: "s",
          looks: {
            5: { part: "end", tone: "action" },
            6: { part: "free", tone: "soft", dashed: true },
            7: { part: "free", tone: "soft", dashed: true },
          },
        }),
        path("M34 270v14h377v-14", { part: "len" }),
        text(222, 316, "strlen gives 5", { part: "len" }),
        text(454, 110, "the end", { part: "end", tone: "action" }),
      ],
    },
    read: {
      head: ["You type `Rail gate`", "`s` gets"],
      rows: [
        ['`scanf("%s", s)`', "`Rail`"],
        ['`scanf("%7s", s)`', "`Rail`, never above 7 letters"],
        ["`fgets(s, 20, stdin)`", "the line, with the Enter"],
      ],
    },
    functions: {
      head: ["", "What it does"],
      rows: [
        ["`strlen(s)`", "counts the letters, without `\\0`"],
        ["`strcpy(a,b)`", "copies `b` into `a`"],
        ["`strcat(a,b)`", "puts `b` at the end of `a`"],
        ["`strcmp(a,b)`", "compares, 0 when they are equal"],
      ],
    },
    walk: {
      steps: code("n = 0;", "while (s[n] != '\\0')", "  n++;"),
    },
    copy: {
      steps: code(
        "for (i = 0; s[i] != '\\0'; i++)",
        "  t[i] = s[i];",
        "t[i] = '\\0';",
      ),
    },
    mirror: {
      label:
        "The word LEVEL in five boxes. i starts at the first letter, j at the last one. Arcs join the two L and the two E. They move towards each other.",
      draw: [
        row(100, 160, 96, ["L", "E", "V", "E", "L"], { part: "w" }),
        path("M148 150C200 40 480 40 532 150", {
          part: "outer",
          tone: "action",
        }),
        path("M244 150C270 96 410 96 436 150", {
          part: "inner",
          tone: "action",
        }),
        arrow(148, 296, 236, 296, { part: "i", tone: "action" }),
        arrow(532, 296, 444, 296, { part: "j", tone: "action" }),
        text(148, 332, "i", { part: "i", tone: "action" }),
        text(532, 332, "j", { part: "j", tone: "action" }),
      ],
    },
    mirrorCode: {
      steps: code(
        "j = strlen(s) - 1;",
        "for (i = 0; i < j; i++, j--)",
        "  if (s[i] != s[j])",
        "    same = 0;",
      ),
    },
    find: {
      label:
        "The word MOTOR, and below it the word TOR at three places. At place 0 the first letter differs. At place 1 it differs too. At place 2 all three letters fit, so the answer is 2.",
      draw: [
        row(200, 30, 72, ["M", "O", "T", "O", "R"], { part: "s" }),
        ["T", "O", "R"].map((one, i) =>
          box(200 + i * 72, 170, 72, 56, one, on("zero")),
        ),
        text(100, 198, "place 0", on("zero")),
        text(520, 198, "M is not T", on("zero")),
        ["T", "O", "R"].map((one, i) =>
          box(344 + i * 72, 170, 72, 56, one, on("two", hot)),
        ),
        text(100, 198, "place 2", on("two", hot)),
        text(452, 270, "all three fit", on("two", hot)),
        text(200, 340, "gives 2", on("two", hot)),
        text(200, 340, "go on", on("zero")),
      ],
    },
    letters: {
      head: ["In C", "Value"],
      rows: [
        ["`'a'`", "97, and `'b'` is 98"],
        ["`'c' - 'a'`", "2, its place in the alphabet"],
        ["`'c' - 'a' + 'A'`", "`'C'`, the capital letter"],
        ["`n[s[i] - 'a']++`", "counts each letter"],
      ],
    },
    memory: {
      label:
        "A matrix with two rows and three columns: 5, 1, 8 and 2, 7, 4. In memory, the first row comes first and then the second one: 5, 1, 8, 2, 7, 4, at the addresses 1000 to 1020.",
      draw: [
        [0, 1, 2].map((j) =>
          text(266 + j * 74, 10, String(j), { small: true, part: "col" }),
        ),
        m.map((line, i) => [
          text(196, 62 + i * 62, String(i), { small: true, part: "row" }),
          line.map((value, j) =>
            box(230 + j * 74, 32 + i * 62, 74, 62, String(value), {
              part: `r${i} m${i}${j}`,
              tone: i ? "action" : "ink",
            }),
          ),
        ]),
        m.flat().map((value, k) => [
          box(70 + k * 90, 262, 90, 62, String(value), {
            part: `r${Math.floor(k / 3)} m${Math.floor(k / 3)}${k % 3}`,
            tone: k > 2 ? "action" : "ink",
          }),
          text(115 + k * 90, 350, String(1000 + 4 * k), {
            small: true,
            part: `at m${Math.floor(k / 3)}${k % 3}`,
          }),
        ]),
        text(340, 396, "address", { part: "at", small: true }),
        arrow(174, 66, 142, 254, { part: "r0" }),
        arrow(460, 126, 520, 254, { part: "r1", tone: "action" }),
      ],
    },
    turn: {
      label:
        "The matrix with the rows 5, 1, 8 and 2, 7, 4. Its transpose has the rows 5, 2 and 1, 7 and 8, 4. The first row has become the first column.",
      draw: [
        text(120, 60, "a", { part: "a" }),
        matrix(30, 96, "a", m),
        arrow(238, 150, 330, 150, hot),
        text(462, 20, "t", { part: "t" }),
        matrix(
          400,
          60,
          "t",
          [0, 1, 2].map((j) => m.map((line) => line[j])),
        ),
        text(340, 330, "t[j][i] = a[i][j]", { part: "rule", tone: "action" }),
      ],
    },
    times: {
      label:
        "The product of two matrices with two rows and two columns. a has the rows 1, 2 and 3, 4. b has the rows 5, 6 and 7, 8. The first row of a and the first column of b give 1 times 5 plus 2 times 7, that is 19. The product has the rows 19, 22 and 43, 50.",
      draw: [
        text(86, 60, "a", { part: "a" }),
        matrix(
          20,
          100,
          "a",
          [
            [1, 2],
            [3, 4],
          ],
          { w: 66, h: 64 },
        ),
        text(190, 164, "×"),
        text(294, 60, "b", { part: "b" }),
        matrix(
          228,
          100,
          "b",
          [
            [5, 6],
            [7, 8],
          ],
          { w: 66, h: 64 },
        ),
        text(396, 164, "="),
        text(530, 60, "c", { part: "c" }),
        matrix(
          434,
          100,
          "c",
          [
            [19, 22],
            [43, 50],
          ],
          { w: 96, h: 64 },
        ),
        path("M26 106h120v52h-120z", on("first", hot)),
        path("M234 106h54v116h-54z", on("first", hot)),
        path("M440 106h84v52h-84z", on("first", hot)),
        text(340, 300, "1 × 5 + 2 × 7 = 19", on("first", hot)),
        path("M26 170h120v52h-120z", on("last", hot)),
        path("M300 106h54v116h-54z", on("last", hot)),
        path("M536 170h84v52h-84z", on("last", hot)),
        text(340, 300, "3 × 6 + 4 × 8 = 50", on("last", hot)),
      ],
    },
    product: {
      steps: code(
        "for (i = 0; i < R; i++)",
        "  for (j = 0; j < C; j++) {",
        "    c[i][j] = 0;",
        "    for (k = 0; k < N; k++)",
        "      c[i][j] +=",
        "        a[i][k] * b[k][j];",
        "  }",
      ),
    },
    write: {
      steps: [
        "String: letters in a `char` array, `\\0` at the end",
        "Loop while `s[i] != '\\0'`",
        "Palindrome: `s[i]` against `s[j]`, both move in",
        "`a[row][column]`, stored row by row",
        "Transpose: `t[j][i] = a[i][j];`",
        "Product: three loops, `c[i][j]` starts with 0",
      ],
    },
  },
  scenes: [
    {
      id: "string",
      title: "A string has an end",
      lines: [
        {
          say: "A string is an array of letters. Here is the word MOTOR, one letter in each box.",
          text: "A **string** is an array of letters. Here is the word `MOTOR`, one letter in each box.",
          cue: "string:size,s",
        },
        {
          say: "Behind the last letter stands a special sign, the null character. Without it, no function would know where the word ends.",
          text: "Behind the last letter stands a special sign, `\\0`, the **null character**. Without it, no function would know where the word ends.",
          cue: "string:s,end",
        },
        {
          say: "So five letters need six boxes at least. The length is still five, because the end isn't counted.",
          text: "So 5 letters need 6 boxes at least. The length is still 5, because the end isn't counted.",
          cue: "string:s,end,len",
        },
        {
          say: "Scan f stops at the first space. It also writes past the array when the word is too long. So read a line with f gets.",
          text: "`scanf` stops at the first space. It also writes past the array when the word is too long. So read a line with `fgets`.",
          cue: "read:3",
        },
        {
          say: "Four functions do most of the work: length, copy, join and compare. You find them in string dot h.",
          text: "Four functions do most of the work: length, copy, join and compare. You find them in `string.h`.",
          cue: "functions:4",
        },
      ],
      stop: {
        question:
          '`char s[20] = "DIODE";` What is `s[5]`, and what is `strlen(s)`?',
        say: "The word diode is stored in an array of twenty boxes. What is in the box with index five, and what is the length of the string?",
        choices: ["`E`, and 5", "`\\0`, and 20", "`\\0`, and 5", "`E`, and 6"],
        answer: 2,
        because:
          "The five letters have the indexes 0 to 4, so the end sign is in `s[5]`. `strlen` counts only up to there, however large the array is.",
      },
    },
    {
      id: "programs",
      title: "Walk to the end sign",
      lines: [
        {
          say: "Without the functions, you walk through the string until the end sign comes. That counts the letters.",
          cue: "walk:3",
        },
        {
          say: "A copy works in the same way, letter by letter. Don't forget the end sign in the new string.",
          cue: "copy:3",
        },
        {
          say: "For a palindrome, take two indexes. One starts at the front and one at the back.",
          text: "For a palindrome, take two indexes. `i` starts at the front and `j` at the back.",
          cue: "mirror:w,i,j",
        },
        {
          say: "Compare, move both one step to the middle, and compare again. One wrong pair is enough to say no.",
          cue: "mirror:w,outer,inner",
        },
        {
          say: "To turn a word around, use the same walk, but swap the two letters instead of comparing them.",
          cue: "mirrorCode:4",
        },
        {
          say: "To find one word in another, lay it at place zero and compare letter by letter. The first wrong one ends this try.",
          text: "To find one word in another, lay it at place 0 and compare letter by letter. The first wrong one ends this try.",
          cue: "find:s,zero",
        },
        {
          say: "Then move it one place on. When all its letters fit, that place is the answer. If no place fits, return minus one.",
          text: "Then move it one place on. When all its letters fit, that place is the answer. If no place fits, return -1.",
          cue: "find:s,two",
        },
        {
          say: "Letters are numbers in a row. So c minus a is two, and you can use it as an index to count them.",
          text: "Letters are numbers in a row. So `'c' - 'a'` is 2, and you can use it as an index to count them.",
          cue: "letters:4",
        },
      ],
    },
    {
      id: "matrix",
      title: "Rows and columns",
      lines: [
        {
          say: "A matrix needs two indexes, first the row, then the column. Here a, one, zero is the value two.",
          text: "A matrix needs two indexes, first the row, then the column. Here `a[1][0]` is the value 2.",
          cue: "memory:row,col,m10",
          formula: "\\texttt{int a[2][3];}",
        },
        {
          say: "But memory is one long line. So C stores the whole first row, and then the second one behind it.",
          text: "But memory is one long line. So C stores the whole first row, and then the second one behind it.",
          cue: "memory:r0,r1,at",
        },
        {
          say: "To find a place, count the full rows before it and then the columns. With C columns, that makes i times C plus j values.",
          text: "To find a place, count the full rows before it and then the columns. With $C$ columns, that makes $iC + j$ values.",
          cue: "memory:m10,at",
          formula: "\\text{start} + (iC + j)\\cdot\\text{size}",
        },
      ],
      stop: {
        question:
          "`int a[4][5];` starts at 2000, and an `int` has 4 bytes. Where does `a[2][1]` start?",
        say: "This matrix has four rows and five columns, and starts at address two thousand. Where does the value in row two and column one start?",
        choices: ["2044", "2036", "2012", "2011"],
        answer: 0,
        because:
          "Two full rows with 5 values lie before it, and then one more: 2 × 5 + 1 = 11 values. 11 × 4 = 44 bytes. The number of rows, 4, isn't needed.",
      },
    },
    {
      id: "product",
      title: "Transpose and multiply",
      lines: [
        {
          say: "To transpose a matrix, turn its rows into columns. So the two indexes change places.",
          text: "To **transpose** a matrix, turn its rows into columns. So the two indexes change places.",
          cue: "turn:a,ar0,t,tc0,rule",
          formula: "",
        },
        {
          say: "To multiply, take a row of a and a column of b. Multiply the pairs, and add them up.",
          text: "To multiply, take a row of `a` and a column of `b`. Multiply the pairs, and add them up.",
          cue: "times:a,ar0,b,bc0,c,c00,first",
        },
        {
          say: "Row and column of the result say which ones to take. The second row and the second column give fifty.",
          text: "Row and column of the result say which ones to take. The second row and the second column give 50.",
          cue: "times:a,ar1,b,bc1,c,c11,last",
        },
        {
          say: "So there are three loops: row, column, and k for the pairs. The sum has to start with zero.",
          text: "So there are three loops: row, column, and `k` for the pairs. The sum has to start with 0.",
          cue: "product:7",
        },
        {
          say: "It only works when a has as many columns as b has rows. That is the number N here.",
          text: "It only works when `a` has as many columns as `b` has rows. That is the number `N` here.",
          cue: "product:4",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "For a string, draw the boxes with the end sign. That explains why it needs one more.",
          cue: "string:size,s,end",
        },
        {
          say: "In each string program, walk until the end sign, and put one at the end of what you build.",
          cue: "write:3",
        },
        {
          say: "For a matrix, say that it is stored row by row, and give the address of one value.",
          cue: "write:4",
        },
        {
          say: "Learn the three loops of the product by heart. Transpose and sum need only two.",
          cue: "write:6",
        },
      ],
    },
  ],
  practice: (rand) => {
    const word = rand.of(["GEAR", "PISTON", "SENSOR", "CLUTCH"]);
    const cut = rand.of([1, 2, 3]);
    const rows = rand.of([4, 6]);
    const columns = rand.of([5, 7, 10]);
    const i = rand.of([1, 2, 3]);
    const j = rand.of([2, 3, 4]);
    const a = rand.mix([1, 2, 3, 5]);
    const b = rand.mix([2, 4, 6, 7]);
    const flip = rand.of(["LOAD", "GRID", "BOLT"]);
    const back = [...flip].toReversed().join("");
    return [
      number(
        `What does this program print?${listing(`
#include <stdio.h>
#include <string.h>
int main() {
  char s[30] = "${word}";
  s[${word.length - cut}] = '\\0';
  printf("%d", (int) strlen(s));
  return 0;
}`)}`,
        word.length - cut,
        "",
        `The end sign now stands at index ${word.length - cut}, so the string is only \`${word.slice(0, -cut)}\`. The letters behind it are still in memory, but nobody counts them.`,
        0.5,
      ),
      number(
        `\`int a[${rows}][${columns}];\` starts at the address 1000, and an \`int\` takes 4 bytes. At which address does \`a[${i}][${j}]\` start?`,
        1000 + 4 * (i * columns + j),
        "",
        `${i} full rows with ${columns} values each lie before it, and then ${j} more: ${i * columns + j} values. 1000 + 4 × ${i * columns + j} = ${1000 + 4 * (i * columns + j)}.`,
        0.01,
      ),
      number(
        `The matrix \`a\` has the rows ${a[0]}, ${a[1]} and ${a[2]}, ${a[3]}. \`b\` has the rows ${b[0]}, ${b[1]} and ${b[2]}, ${b[3]}. What is \`c[1][0]\` of the product \`c\` = \`a\` × \`b\`?`,
        a[2] * b[0] + a[3] * b[2],
        "",
        `Index 1 is the second row of \`a\`, and index 0 the first column of \`b\`: ${a[2]} × ${b[0]} + ${a[3]} × ${b[2]} = ${a[2] * b[0] + a[3] * b[2]}.`,
        0.5,
      ),
      choice(
        rand,
        `What does this program print?${listing(`
#include <stdio.h>
#include <string.h>
int main() {
  char s[] = "${flip}";
  int i;
  for (i = strlen(s) - 1; i >= 0; i--)
    printf("%c", s[i]);
  return 0;
}`)}`,
        [
          `\`${back}\``,
          `\`${flip}\``,
          `\`${back.slice(0, -1)}\``,
          `\`${flip[3]}\``,
        ],
        `\`strlen(s) - 1\` is 3, the index of the last letter. The loop goes down to index 0, so the word comes out backwards: ${back}.`,
      ),
      sort(
        rand,
        "Which function of `string.h` do you need?",
        {
          "`strcmp`": [
            "Is the password right?",
            "Which of two names comes first?",
          ],
          "`strcat`": ["Add `.txt` to a file name"],
          "`strcpy`": ["Store a name in a second array"],
          "`strlen`": ["How many letters does a name have?"],
        },
        "Strings are arrays, so `a = b` can't copy them, and `a == b` compares only where they are stored. That's what these functions are for.",
      ),
      order(
        rand,
        "The program multiplies two matrices. Put the lines in order, from the outside to the inside.",
        [
          "`for (i = 0; i < 2; i++)`",
          "`for (j = 0; j < 2; j++) {`",
          "`c[i][j] = 0;`",
          "`for (k = 0; k < 2; k++)`",
          "`c[i][j] += a[i][k] * b[k][j]; }`",
        ],
        "Rows outside, then columns. Each place of `c` starts with 0 once, before `k` adds up its pairs.",
      ),
      choice(
        rand,
        '`char s[10]; scanf("%s", s);` and the user types `Dhaka Rajshahi`. What is in `s`?',
        ["`Dhaka`", "`Dhaka Raj`", "`Dhaka Rajshahi`", "`Rajshahi`"],
        "`%s` stops at the first space. The rest waits for the next `scanf`. To read the whole line, use `fgets(s, 10, stdin)` with an array that is large enough.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Write a C program that reads a word and says whether it is a palindrome, that is, whether it reads the same from both sides.",
      guide: [
        [
          1,
          `Read the word into a \`char\` array${listing(`
#include <stdio.h>
#include <string.h>
int main() {
  char s[50];
  int i, j, same = 1;
  scanf("%49s", s);`)}`,
        ],
        [
          2,
          `One index from the front, one from the back, until they meet${listing(`
  j = strlen(s) - 1;
  for (i = 0; i < j; i++, j--)
    if (s[i] != s[j]) {
      same = 0;
      break;
    }`)}`,
        ],
        [
          1,
          `Print the answer${listing(`
  if (same)
    printf("Palindrome");
  else
    printf("Not a palindrome");
  return 0;
}`)}`,
        ],
        [
          1,
          "Test: for `LEVEL`, L and L, then E and E are equal, and the V in the middle needs no partner",
        ],
      ],
      figure: {
        label:
          "The word LEVEL. Arcs join the first and the last letter, and the second and the fourth.",
        draw: [
          row(100, 160, 96, ["L", "E", "V", "E", "L"]),
          path("M148 150C200 40 480 40 532 150", hot),
          path("M244 150C270 96 410 96 436 150", hot),
          text(148, 290, "i"),
          text(532, 290, "j"),
        ],
      },
    }),
    (rand) => {
      const [p, q, r, s] = rand.mix([1, 2, 3, 4]);
      const two = [
        [2, 0, 1],
        [1, 3, 2],
      ];
      const c = [
        [p, q],
        [r, s],
      ].map((line) =>
        [0, 1, 2].map((j) => line[0] * two[0][j] + line[1] * two[1][j]),
      );
      return {
        ask: `Write a C program that multiplies the matrix $A = \\begin{bmatrix} ${p} & ${q} \\\\ ${r} & ${s} \\end{bmatrix}$ by $B = \\begin{bmatrix} 2 & 0 & 1 \\\\ 1 & 3 & 2 \\end{bmatrix}$. When can two matrices be multiplied, and what is the result here?`,
        guide: [
          [
            1,
            "The first matrix needs as many columns as the second has rows. Here both are 2. The result has 2 rows and 3 columns",
          ],
          [
            1,
            `The matrices${listing(`
#include <stdio.h>
int main() {
  int a[2][2] = {{${p}, ${q}}, {${r}, ${s}}};
  int b[2][3] = {{2, 0, 1}, {1, 3, 2}};
  int c[2][3], i, j, k;`)}`,
          ],
          [
            2,
            `Three loops, and a sum that starts with 0${listing(`
  for (i = 0; i < 2; i++) {
    for (j = 0; j < 3; j++) {
      c[i][j] = 0;
      for (k = 0; k < 2; k++)
        c[i][j] += a[i][k] * b[k][j];
      printf("%d ", c[i][j]);
    }
    printf("\\n");
  }
  return 0;
}`)}`,
          ],
          [
            1,
            `$C = \\begin{bmatrix} ${c[0].join(" & ")} \\\\ ${c[1].join(" & ")} \\end{bmatrix}$, for example $${p} \\cdot 2 + ${q} \\cdot 1 = ${c[0][0]}$`,
          ],
        ],
      };
    },
  ],
  past: {
    test: [
      "1047971a-3d7d-4e01-b074-87bdce6cde6f",
      "3e0087f5-03e6-43e5-a42a-1e510dccdc2e",
    ],
    final: [
      "16a83c0e-4a3e-4449-ba7c-78849671c050",
      "222db618-4def-4056-8612-cccceae0e79b",
      "7a5907ca-ced9-4f9d-b2ac-ade115423a5b",
      "6aafe7ba-69ad-493c-a9fe-668c54e93fa3",
      "7adf46d7-b4c1-42e3-8aae-8dfaa07bcdac",
      "2e4f8dfa-3c9a-4da6-a0e5-45480ab42dc0",
    ],
  },
};
export default lesson;
