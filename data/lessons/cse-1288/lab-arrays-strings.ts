import { arrow, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { code, listing } from "../cse-2187/parts-cpp";
import { strip } from "./parts-cse1288-lab";

const temps = [31, 28, 35, 30, 26];
const word = ["P", "U", "M", "P", "\\0"];
const codes = [80, 85, 77, 80, 0];

const lesson: Lesson = {
  id: "lab-arrays-strings",
  course: "CSE 1288",
  title: "Arrays and strings, walked through with a loop",
  topics: ["Study of Loop, Array & String"],
  asked:
    "The sixth lab of the course: store values in an array, walk through it forwards and backwards, and do the same with a string. An older manual has 36 exercises on it. We have no list of the viva, so our questions follow from the sheets.",
  recap: "board",
  stages: {
    array: {
      label:
        "Five boxes in a row with the temperatures 31, 28, 35, 30 and 26. Below them are the indexes 0 to 4.",
      draw: [
        strip(40, 150, 120, temps),
        text(340, 60, "int a[5]", { part: "name" }),
        text(340, 330, "a[2] is 35", {
          part: "third",
          only: true,
          tone: "action",
        }),
        path(
          "M100 122V96H580V122M92 108L100 122L108 108M572 108L580 122L588 108",
          {
            part: "ends",
            only: true,
            tone: "action",
          },
        ),
        text(100, 330, "first", { part: "ends", only: true, tone: "action" }),
        text(580, 330, "last", { part: "ends", only: true, tone: "action" }),
        arrow(60, 290, 620, 290, {
          part: "forward",
          only: true,
          tone: "action",
        }),
        text(340, 330, "i = 0, 1, 2, 3, 4", {
          part: "forward",
          only: true,
          tone: "action",
        }),
        arrow(620, 290, 60, 290, { part: "back", only: true, tone: "action" }),
        text(340, 330, "i = 4, 3, 2, 1, 0", {
          part: "back",
          only: true,
          tone: "action",
        }),
      ],
    },
    walk: {
      steps: code(
        "int a[5], sum = 0;",
        "for (int i = 0; i < 5; i++) {",
        '  scanf("%d", &a[i]);',
        "  sum += a[i];",
        "}",
        'printf("%d\\n", sum);',
        "for (int i = 4; i >= 0; i--)",
        '  printf("%d ", a[i]);',
      ),
    },
    text: {
      label:
        "The string PUMP in memory. Five boxes: P, U, M, P, and a zero that marks the end. As numbers they are 80, 85, 77, 80 and 0.",
      draw: [
        text(340, 50, 'char s[] = "PUMP";', { part: "name" }),
        strip(40, 130, 120, word, (i) =>
          i === 4 ? { part: "c4 end", tone: "action" } : {},
        ),
        codes.map((n, i) =>
          text(100 + i * 120, 262, String(n), {
            part: "codes",
            only: true,
            tone: "action",
          }),
        ),
        text(580, 262, "the end", { part: "end", only: true, tone: "action" }),
        path("M44 300V316H516V300", { part: "length", only: true }),
        text(280, 344, "strlen(s) is 4", { part: "length", only: true }),
        path("M44 300V316H636V300", { part: "size", only: true }),
        text(340, 344, "sizeof(s) is 5", { part: "size", only: true }),
      ],
    },
    reading: {
      head: ["You write", "`s` gets"],
      rows: [
        ['`scanf("%s", s)`', "`step`"],
        ['`scanf("%[^\\n]", s)`', "`step motor`"],
        ["`fgets(s, 20, stdin)`", "`step motor` and the Enter"],
      ],
    },
    reverse: {
      steps: code(
        "char s[20];",
        'scanf("%19[^\\n]", s);',
        "int n = strlen(s);",
        "for (int i = n - 1; i >= 0; i--)",
        '  printf("%c", s[i]);',
      ),
    },
    wrong: {
      head: ["You wrote", "What happens"],
      rows: [
        ["`i <= 5` for `a[5]`", "reads a box that isn't yours"],
        ['`s = "gear";`', "error: use `strcpy`"],
        ['`if (s == "gear")`', "never true: use `strcmp`"],
        ['`scanf("%s", &s)`', "a warning: leave the `&` out"],
      ],
    },
    board: {
      points: [
        "Index: first is 0, last is size − 1",
        "C doesn't check the index. You do",
        "A string ends with `'\\0'`",
        "`strlen` leaves the end out, `sizeof` counts it",
        "`%s` stops at a space",
      ],
    },
  },
  scenes: [
    {
      id: "array",
      title: "Many values, one name",
      lines: [
        {
          say: "Five temperatures would need five variables. An array keeps them in a row, under one name.",
          cue: "array:c0,c1,c2,c3,c4,name",
        },
        {
          say: "The number below each box is its index. It starts at zero. So a of two is the third box.",
          text: "The number below each box is its index. It starts at 0. So `a[2]` is the third box.",
          cue: "array:c2,third",
        },
        {
          say: "And the last index is one less than the size. Nothing in C stops you from going further.",
          cue: "array:c0,c4,ends",
        },
      ],
      stop: {
        question: "The array is `int a[8]`. Which one is the last value?",
        say: "An array of ints has the size eight. Which one is the last value?",
        choices: ["`a[8]`", "`a[9]`", "`a[-1]`", "`a[7]`"],
        answer: 3,
        because:
          "Eight boxes have the indexes 0 to 7. `a[8]` is outside. It compiles, and then reads or destroys somebody else's memory.",
      },
    },
    {
      id: "walk",
      title: "Forwards, and backwards",
      lines: [
        {
          say: "An array and a loop belong together. The counter of the loop is the index.",
          cue: "array:c0,c1,c2,c3,c4,forward",
        },
        {
          say: "Read each value into its box, with an ampersand in front. In the same round, add it to a sum.",
          text: "Read each value into its box, with `&` in front. In the same round, add it to `sum`.",
          cue: "walk:5",
        },
        {
          say: "To print it in reverse, only the loop changes. Start at the last index, go down, and let zero still be in.",
          text: "To print it in reverse, only the loop changes. Start at the last index, go down, and let 0 still be in.",
          cue: "array:c0,c1,c2,c3,c4,back",
        },
        {
          say: "Here the last index is four, because the size is five.",
          text: "Here the last index is 4, because the size is 5.",
          cue: "walk:8",
        },
      ],
    },
    {
      id: "string",
      title: "A string is an array too",
      lines: [
        {
          say: "C has no type for text. A string is an array of characters, one letter in each box.",
          cue: "text:c0,c1,c2,c3,name",
        },
        {
          say: "After the last letter comes a zero character. It says: the text ends here. So you need one box more.",
          text: "After the last letter comes `'\\0'`. It says: the text ends here. So you need one box more.",
          cue: "text:c4,end",
        },
        {
          say: "String length walks up to this zero and leaves it out.",
          text: "`strlen` counts up to this zero and leaves it out.",
          cue: "text:c0,c1,c2,c3,length",
        },
        {
          say: "Size of gives the bytes of the whole array. A character takes one byte, so here it counts all boxes.",
          text: "`sizeof` gives the bytes of the whole array. A `char` takes 1 byte, so here it counts all boxes.",
          cue: "text:c0,c1,c2,c3,c4,size",
        },
        {
          say: "In memory, each letter is a small number. So you can copy letters into an array of ints and get their codes.",
          text: "In memory, each letter is a small number. So you can copy letters into an `int` array and get their codes.",
          cue: "text:c0,c1,c2,c3,c4,codes",
        },
      ],
      stop: {
        question: '`char s[] = "gear";` What is `sizeof(s)`?',
        say: "A character array without a size gets the text gear. What is the size of the array?",
        choices: ["3", "4", "5", "6"],
        answer: 2,
        because:
          "Four letters and the `'\\0'`. The compiler counts them for you when the brackets are empty. `strlen(s)` would be 4.",
      },
    },
    {
      id: "reading",
      title: "Reading a line with spaces",
      lines: [
        {
          say: "Somebody types step motor. Scan f with percent s stops at the space, and only step arrives.",
          text: "Somebody types `step motor`. `scanf` with `%s` stops at the space, and only `step` arrives.",
          cue: "reading:1",
        },
        {
          say: "This form reads everything up to the enter key. F gets does it too, but keeps the enter in the string.",
          text: "`%[^\\n]` reads everything up to the Enter key. `fgets` does it too, but keeps the Enter in the string.",
          cue: "reading:3",
        },
        {
          say: "Then reverse it, as before: start at the length minus one, because there is the last letter.",
          cue: "reverse:5",
        },
        {
          say: "Never put a text into an array with an equal sign, and never compare two texts with two of them.",
          text: "Never put a text into an array with `=`, and never compare two texts with `==`.",
          cue: "wrong:3",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Say the first and the last index, and what happens beyond them.",
          cue: "board:2",
        },
        {
          say: "Draw a short word in boxes, and don't forget the end.",
          cue: "board:3",
        },
        {
          say: "Say why the length and the size differ by one, and why a space can cut an input.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const a = rand.of([
      [4, 9, 2, 7, 5],
      [8, 3, 6, 1, 9],
      [5, 2, 8, 4, 7],
    ]);
    const odd = a[1] + a[3];
    const size = rand.of([6, 10, 12]);
    const name = rand.of(["bearing", "sensor", "gearbox", "relay"]);
    const cap = rand.of([20, 30, 40]);
    const start = rand.of([1, 2]);
    const letters = "ROBOT";
    const step = rand.of([3, 4, 5]);
    const total = a.reduce((sum, one) => sum + one, 0);
    const backwards = letters.split("").reverse().join("");
    return [
      number(
        `What does this program print?${listing(`
int main() {
  int a[5] = {${a.join(", ")}};
  int s = 0;
  for (int i = 1; i < 5; i += 2)
    s += a[i];
  printf("%d", s);
}`)}`,
        odd,
        "",
        `\`i\` is 1 and 3. \`a[1]\` is ${a[1]} and \`a[3]\` is ${a[3]}, because the index starts at 0. The sum is ${odd}.`,
        0.5,
      ),
      choice(
        rand,
        `\`int a[${size}];\` is full. Which line starts a loop that goes through all of it in reverse?`,
        [
          `\`for (int i = ${size - 1}; i >= 0; i--)\``,
          `\`for (int i = ${size}; i >= 0; i--)\``,
          `\`for (int i = ${size}; i > 0; i--)\``,
          `\`for (int i = ${size - 1}; i > 0; i--)\``,
        ],
        `The last index is ${size - 1}, and index 0 has to be in it. Starting at ${size} reads outside the array, and \`i > 0\` forgets the first value.`,
      ),
      number(
        `\`char s[${cap}] = "${name}";\` What is \`strlen(s)\`?`,
        name.length,
        "",
        `It counts the letters up to the \`'\\0'\`: ${name.length}. The other boxes don't matter. \`sizeof(s)\` is ${cap}.`,
        0.5,
      ),
      choice(
        rand,
        `What does this program print?${listing(`
int main() {
  char s[] = "${letters}";
  for (int i = strlen(s) - 1; i >= ${start}; i--)
    printf("%c", s[i]);
}`)}`,
        [
          `\`${backwards.slice(0, letters.length - start)}\``,
          `\`${backwards}\``,
          `\`${letters.slice(start)}\``,
          `\`${backwards.slice(0, letters.length - start - 1)}\``,
        ],
        `It starts at index 4, the last letter, and stops after index ${start}. The first ${start === 1 ? "letter is" : `${start} letters are`} left out.`,
      ),
      sort(
        rand,
        "Do these lines give a string `s` with the text `pump` in it?",
        {
          Yes: [
            '`char s[] = "pump";`',
            '`char s[5] = "pump";`',
            '`char s[9]; strcpy(s, "pump");`',
          ],
          No: [
            '`char s[9]; s = "pump";`',
            '`char s = "pump";`',
            "`char s[] = {'p', 'u', 'm', 'p'};`",
          ],
        },
        "An array can't stand to the left of `=` after its declaration. A single `char` holds one letter. And four letters in braces have no `'\\0'`, so nothing says where the text ends.",
      ),
      rand.of([
        () =>
          number(
            `The code of \`'A'\` is 65, and the letters follow each other. What does \`printf("%d", 'A' + ${step});\` print?`,
            65 + step,
            "",
            `A letter is a number in memory, so $65 + ${step} = ${65 + step}$. With \`%c\` the same value prints \`${String.fromCharCode(65 + step)}\`.`,
            0.1,
          ),
        () =>
          number(
            `The array is \`{${a.join(", ")}}\`. What does the program print?${listing(`
int main() {
  int a[5] = {${a.join(", ")}}, sum = 0;
  for (int i = 0; i < 5; i++)
    sum += a[i];
  printf("%d", sum / 5);
}`)}`,
            Math.trunc(total / 5),
            "",
            `The sum is ${total}. Both numbers are \`int\`, so $${total} / 5$ drops the rest and gives ${Math.trunc(total / 5)}. For the real mean, divide by \`5.0\` and print with \`%f\`.`,
            0.5,
          ),
        () =>
          order(
            rand,
            "Read a word and print it in reverse. Put the lines of `main` in order.",
            [
              "`char s[30];`",
              '`scanf("%29s", s);`',
              "`int i = strlen(s) - 1;`",
              "`while (i >= 0) {`",
              '`printf("%c", s[i]);`',
              "`i--; }`",
            ],
            "The array has to exist before it is filled, and it has to be filled before you can ask for its length. Print the letter first, and then go one down.",
          ),
      ])(),
    ];
  },
  viva: [
    {
      ask: "What is an array?",
      say: "A row of values of the same type, side by side in memory, under one name. Each one is reached with its index.",
    },
    {
      ask: "Why does the index start at zero?",
      say: "It says how far a box is away from the start of the array. The first one is zero steps away.",
    },
    {
      ask: "What happens when the index is too big?",
      say: "C doesn't check it. The program reads or changes memory that isn't part of the array, so the result can be anything, or it crashes.",
    },
    {
      ask: "What is in an array that you didn't fill?",
      say: "Inside a function, whatever was in that memory before. So I give it values first.",
    },
    {
      ask: "How do you get the number of elements with size of?",
      say: "I divide the size of the whole array by the size of its first element.",
    },
    {
      ask: "What is a string in C?",
      say: "An array of characters that ends with a zero character.",
    },
    {
      ask: "What is the difference between string length and size of?",
      say: "String length counts the letters up to the zero character. Size of gives the bytes of the whole array.",
    },
    {
      ask: "Why is there no ampersand for a string in scan f?",
      say: "The name of an array already stands for the address of its first box.",
    },
    {
      ask: "How do you read a name with a space in it?",
      say: "With f gets, or with scan f and a format that reads up to the end of the line. Percent s stops at the space.",
    },
    {
      ask: "How do you compare two strings?",
      say: "With string compare. It gives zero when they are the same. Two equal signs only compare the addresses.",
    },
    {
      ask: "Can you copy a character into an int?",
      say: "Yes. A character is a small number, its code. Capital A is sixty five.",
    },
  ],
};
export default lesson;
