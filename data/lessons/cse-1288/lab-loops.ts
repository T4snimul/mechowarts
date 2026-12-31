import { arrow, box, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { code, listing } from "../cse-2187/parts-cpp";
import { diamond, oval, slant, step } from "./parts-cse1288-lab";

const lesson: Lesson = {
  id: "lab-loops",
  course: "CSE 1288",
  title: "Loops: for, while, do while, and patterns",
  topics: ["Study of Loop"],
  asked:
    "The fourth and the fifth lab of the course. The sheet has more than twenty tasks: sums, tables, patterns of stars and digits, primes, factorials. We have no list of the viva, so our questions follow from the sheet.",
  recap: "board",
  stages: {
    cycle: {
      label:
        "The cycle of a loop. i starts at 1. The question is: is i at most 5? Yes: print i, then add 1 to i, and go back to the question. No: go on after the loop.",
      draw: [
        step(84, 100, 140, "i = 1", { part: "first" }),
        arrow(154, 100, 214, 100, { part: "first" }),
        diamond(322, 100, 208, 116, "i <= 5?", { part: "test" }),
        arrow(426, 100, 484, 100, { part: "body" }),
        text(452, 72, "yes", { part: "body" }),
        slant(576, 100, 164, "print i", { part: "body" }),
        arrow(576, 126, 576, 262, { part: "change" }),
        step(576, 292, 164, "i++", { part: "change", tone: "action" }, 56),
        path("M494 292H184V108M176 122L184 108L192 122", {
          part: "change",
          tone: "action",
        }),
        arrow(322, 158, 322, 200, { part: "out" }),
        text(356, 180, "no", { part: "out" }),
        oval(322, 226, 150, "go on", { part: "out" }),
      ],
    },
    whileLoop: {
      steps: code(
        "int i = 1;",
        "while (i <= 5) {",
        '  printf("%d ", i);',
        "  i++;",
        "}",
      ),
    },
    forLoop: {
      steps: code("for (int i = 1; i <= 5; i++)", '  printf("%d ", i);'),
    },
    two: {
      label:
        "Two flowcharts. With while, the test comes first and then the body, so the body can run zero times. With do while, the body comes first and then the test, so the body runs at least once.",
      draw: [
        arrow(170, -4, 170, 40, { part: "while" }),
        diamond(170, 94, 180, 100, "test", { part: "while" }),
        arrow(170, 144, 170, 192, { part: "while" }),
        text(204, 168, "yes", { part: "while" }),
        step(170, 222, 150, "body", { part: "while", tone: "action" }, 56),
        path("M95 222H36V18H160M146 10L160 18L146 26", { part: "while" }),
        path("M260 94H300V280M292 266L300 280L308 266", { part: "while" }),
        text(284, 66, "no", { part: "while" }),
        text(170, 330, "while", { part: "while" }),
        text(170, 376, "0 rounds or more", { part: "while", small: true }),
        arrow(520, -4, 520, 40, { part: "do" }),
        step(520, 72, 150, "body", { part: "do", tone: "action" }, 56),
        arrow(520, 100, 520, 142, { part: "do" }),
        diamond(520, 196, 180, 100, "test", { part: "do" }),
        path("M430 196H380V18H510M496 10L510 18L496 26", { part: "do" }),
        text(412, 168, "yes", { part: "do" }),
        arrow(520, 246, 520, 288, { part: "do" }),
        text(552, 266, "no", { part: "do" }),
        text(520, 330, "do while", { part: "do" }),
        text(520, 376, "1 round or more", { part: "do", small: true }),
      ],
    },
    doLoop: {
      steps: code(
        "int n;",
        "do {",
        '  printf("1 to 9: ");',
        '  scanf("%d", &n);',
        "} while (n < 1 || n > 9);",
      ),
    },
    stars: {
      label:
        "A triangle of stars. Row 1 has one star, row 2 has two, and so on up to row 5 with five stars. i counts the rows, j counts the stars in a row.",
      draw: [
        [1, 2, 3, 4, 5].map((i) => [
          text(150, 92 + (i - 1) * 64, `i = ${i}`, {
            part: `r${i} rows`,
            at: "end",
          }),
          Array.from({ length: i }, (_, j) =>
            box(190 + j * 64, 64 + (i - 1) * 64, 56, 56, "*", {
              part: `r${i}`,
              tone: "action",
            }),
          ),
        ]),
        arrow(196, 28, 510, 28, { part: "columns" }),
        text(540, 28, "j", { part: "columns" }),
      ],
    },
    nested: {
      steps: code(
        "for (int i = 1; i <= 5; i++) {",
        "  for (int j = 1; j <= i; j++)",
        '    printf("*");',
        '  printf("\\n");',
        "}",
      ),
    },
    leave: {
      label:
        "Two rows of boxes for i from 1 to 6, with a special case at 4. With break, 1, 2, 3 are printed and the loop is over. With continue, only the 4 is missing.",
      draw: [
        ["break", "continue"].map((name, row) => [
          text(20, 60 + row * 200, `if (i == 4) ${name};`, {
            part: name,
            at: "start",
          }),
          [1, 2, 3, 4, 5, 6].map((i) => {
            const gone = row ? i === 4 : i > 3;
            return box(
              20 + (i - 1) * 100,
              94 + row * 200,
              84,
              64,
              gone ? "" : String(i),
              gone
                ? { part: name, dashed: true, tone: "soft" }
                : { part: name, tone: "action" },
            );
          }),
        ]),
      ],
    },
    never: {
      head: ["You wrote", "What happens"],
      rows: [
        ["no `i++`", "prints 1 for ever"],
        ["`while (i <= 5);`", "hangs, prints nothing"],
        ["`for (...);`", "the body runs once, after the loop"],
        ["`while (i = 5)`", "always true, never ends"],
      ],
    },
    board: {
      points: [
        "Every loop: first value, test, body, change",
        "`for`, `while`: test first, maybe 0 rounds",
        "`do while`: body first, at least 1 round",
        "Outer loop: rows. Inner loop: one row",
        "`break` leaves, `continue` skips one round",
      ],
    },
  },
  scenes: [
    {
      id: "cycle",
      title: "Four things in every loop",
      lines: [
        {
          say: "Print the numbers one to five. A loop needs four things for that. First, a counter with a first value.",
          text: "Print the numbers 1 to 5. A loop needs four things for that. First, a counter with a first value.",
          cue: "cycle:first",
        },
        {
          say: "Then a test. While it is true, the body runs.",
          cue: "cycle:test,body",
        },
        {
          say: "And then the counter has to change, or the test stays true for ever. After that, it asks again.",
          cue: "cycle:change,test",
        },
        {
          say: "In a while loop, you write the four things in four places. The last one is easily forgotten.",
          text: "In a `while` loop, you write the four things in four places. The last one is easily forgotten.",
          cue: "whileLoop:4",
        },
        {
          say: "A for loop has three of them in one line. Take it when you know how many rounds you need.",
          text: "A `for` loop has three of them in one line. Take it when you know how many rounds you need.",
          cue: "forLoop:2",
        },
      ],
    },
    {
      id: "two",
      title: "Test first, or work first?",
      lines: [
        {
          say: "While and for ask before the body. If the answer is no at once, the body never runs.",
          text: "`while` and `for` ask before the body. If the answer is no at once, the body never runs.",
          cue: "two:while",
        },
        {
          say: "A do while loop works first and asks later. So the body runs at least once.",
          text: "`do while` works first and asks later. So the body runs at least once.",
          cue: "two:do",
        },
        {
          say: "That is right for an input. You have to read a number before you can say that it is wrong. Then ask again.",
          cue: "doLoop:5",
        },
      ],
      stop: {
        question:
          '`int i = 9; do { printf("%d ", i); i++; } while (i < 5);` What is printed?',
        say: "The counter i starts at nine. The body prints i and adds one. The loop goes on while i is less than five. It is a do while loop. What is printed?",
        choices: ["Nothing", "`9`", "`9 10 11` and so on", "`5`"],
        answer: 1,
        because:
          "The body runs before the first test. Then `i` is 10, the test is false, and the loop is over. A `while` loop would print nothing.",
      },
    },
    {
      id: "pattern",
      title: "A loop inside a loop",
      lines: [
        {
          say: "Nearly every sheet asks for a pattern. Look at one row first. Row three has three stars.",
          text: "Nearly every sheet asks for a pattern. Look at one row first. Row 3 has 3 stars.",
          cue: "stars:r3",
        },
        {
          say: "So the outer loop counts the rows, and the inner loop prints the stars of this row, from one to i.",
          text: "So the outer loop counts the rows, and the inner loop prints the stars of this row, from 1 to `i`.",
          cue: "stars",
        },
        {
          say: "The inner loop runs to its end in each round of the outer one. Then comes a new line, outside the inner loop.",
          cue: "nested:4",
        },
        {
          say: "Print j in place of the star, and row three shows one, two, three. Print i, and it shows three threes.",
          text: "Print `j` in place of the star, and row 3 shows `123`. Print `i`, and it shows `333`.",
          cue: "nested:3",
        },
      ],
      stop: {
        question: "How many stars does this program print for 5 rows?",
        say: "How many stars does this program print for five rows?",
        choices: ["5", "10", "25", "15"],
        answer: 3,
        because:
          "The rows have 1, 2, 3, 4 and 5 stars, and $1 + 2 + 3 + 4 + 5 = 15$. It would be 25 if the inner loop always ran to 5.",
      },
    },
    {
      id: "leave",
      title: "Leave early, or never",
      lines: [
        {
          say: "Break leaves the loop at once. That is useful when a search has found something.",
          text: "`break` leaves the loop at once. That is useful when a search has found something.",
          cue: "leave:break",
        },
        {
          say: "Continue only skips the rest of this round. The next round comes as usual.",
          text: "`continue` only skips the rest of this round. The next round comes as usual.",
          cue: "leave:continue",
        },
        {
          say: "Does your program hang? Press control and C. Then look for a counter that nobody changes, or a semicolon behind the while.",
          text: "Does your program hang? Press Ctrl + C. Then look for a counter that nobody changes, or a semicolon behind the `while`.",
          cue: "never:2",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Point at the four parts in your own loop, and say how many rounds it runs.",
          cue: "board:1",
        },
        {
          say: "Say which loops test first, and why the third one always runs once.",
          cue: "board:3",
        },
        {
          say: "For a pattern, say what the outer loop does and what the inner one does.",
          cue: "board:4",
        },
      ],
    },
  ],
  practice: (rand) => {
    const by = rand.of([2, 3, 4]);
    const end = rand.of([12, 14, 17]);
    const seen: number[] = [];
    for (let i = 1; i <= end; i += by) seen.push(i);
    const sum = seen.reduce((a, b) => a + b, 0);
    const [rows, columns] = rand.of([
      [3, 4],
      [4, 6],
      [5, 3],
    ]);
    const stop = rand.of([3, 4, 5]);
    const upTo = stop + 2;
    const all = Array.from({ length: upTo }, (_, i) => i + 1);
    const n = rand.of([4, 5, 6]);
    const product = Array.from({ length: n }, (_, i) => i + 1).reduce(
      (a, b) => a * b,
      1,
    );
    const word = rand.of(["break", "continue"]);
    const before = all.filter((i) => i < stop).join(" ");
    const without = all.filter((i) => i !== stop).join(" ");
    return [
      number(
        `What does this program print?${listing(`
int main() {
  int i = 1, sum = 0;
  while (i <= ${end}) {
    sum += i;
    i += ${by};
  }
  printf("%d", sum);
}`)}`,
        sum,
        "",
        `\`i\` takes the values ${seen.join(", ")}. The next one would be ${seen[seen.length - 1] + by}, and the test stops it. The sum is ${sum}.`,
        0.5,
      ),
      number(
        `How many stars does this program print?${listing(`
int main() {
  for (int i = 0; i < ${rows}; i++) {
    for (int j = 0; j <= ${columns}; j++)
      printf("*");
    printf("\\n");
  }
}`)}`,
        rows * (columns + 1),
        "stars",
        `The outer loop runs ${rows} times. The inner one goes from 0 to ${columns}, with both ends, so ${columns + 1} times. $${rows} \\times ${columns + 1} = ${rows * (columns + 1)}$.`,
        0.5,
      ),
      choice(
        rand,
        `What does this loop print?${listing(`
for (int i = 1; i <= ${upTo}; i++) {
  if (i == ${stop}) ${word};
  printf("%d ", i);
}`)}`,
        word === "break"
          ? [
              `\`${before}\``,
              `\`${before} ${stop}\``,
              `\`${without}\``,
              `\`${all.join(" ")}\``,
            ]
          : [
              `\`${without}\``,
              `\`${before}\``,
              `\`${before} ${stop}\``,
              `\`${all.join(" ")}\``,
            ],
        word === "break"
          ? `At ${stop} the loop is left before the \`printf\`, so ${stop} itself is not printed either.`
          : `At ${stop} only the rest of the round is skipped. The loop goes on with ${stop + 1}.`,
      ),
      choice(
        rand,
        `You want \`****\`, \`***\`, \`**\`, \`*\` below each other. The outer loop is \`for (int i = 1; i <= 4; i++)\`. Which inner loop is right?`,
        [
          "`for (int j = i; j <= 4; j++)`",
          "`for (int j = 1; j <= i; j++)`",
          "`for (int j = 1; j <= 4; j++)`",
          "`for (int j = 4; j <= i; j++)`",
        ],
        "In row 1 you need 4 stars, and in row 4 only one. From `i` to 4 gives 4, 3, 2 and 1 rounds.",
      ),
      sort(
        rand,
        "`i` is 1 before each loop. Does it end?",
        {
          "It ends": [
            "`while (i < 5) i++;`",
            "`do { i++; } while (i < 5);`",
            "`for (i = 9; i > 0; i -= 2) { }`",
          ],
          "It never ends": [
            "`while (i < 5);`",
            "`while (i = 5) i++;`",
            "`for ( ; ; ) { i = 1; }`",
          ],
        },
        "Ask what makes the test false one day. A lonely semicolon is an empty body, so nothing changes. `i = 5` stores 5, which counts as true. An empty test counts as true as well.",
      ),
      rand.of([
        () =>
          number(
            `What does this program print?${listing(`
int main() {
  int f = 1;
  for (int i = ${n}; i > 1; i--)
    f = f * i;
  printf("%d", f);
}`)}`,
            product,
            "",
            `It multiplies from ${n} down to 2. That is the factorial of ${n}: ${product}. A product has to start at 1, not at 0.`,
            0.1,
          ),
        () =>
          order(
            rand,
            "Put in order what a `for` loop does.",
            [
              "The counter gets its first value",
              "The test is done for the first time",
              "The body runs",
              "`i++` changes the counter",
              "The test is done again",
            ],
            "The change stands in the head of the loop, but it is done after the body. The first value is set only once.",
          ),
      ])(),
    ];
  },
  viva: [
    {
      ask: "Why do we need loops?",
      say: "To repeat statements without writing them again, also when the number of rounds is only known while the program runs.",
    },
    {
      ask: "Which loops are entry controlled, and which is exit controlled?",
      say: "For and while test before the body, so they are entry controlled. Do while tests after the body, so it is exit controlled.",
    },
    {
      ask: "When do you take a do while loop?",
      say: "When the body has to run at least once, for example to read an input and ask again while it is wrong.",
    },
    {
      ask: "Can you write every for loop as a while loop?",
      say: "Yes. The first value goes before the loop, and the change goes to the end of the body.",
    },
    {
      ask: "What is an infinite loop?",
      say: "A loop whose test never gets false. Mostly somebody forgot to change the counter.",
    },
    {
      ask: "What is the difference between break and continue?",
      say: "Break leaves the loop. Continue skips the rest of this round and goes on with the next one.",
    },
    {
      ask: "Which loop does break leave when two are nested?",
      say: "Only the inner one, in which it stands.",
    },
    {
      ask: "How do you find the loops for a pattern?",
      say: "The outer loop counts the rows. For the inner one, I count what stands in row one, two and three, and write that with i.",
    },
    {
      ask: "How do you check if a number is prime?",
      say: "I divide it by two, three and so on, up to its square root. If one of them leaves no rest, it is not prime, and I break.",
    },
    {
      ask: "What does the loop do if you leave the test of a for loop empty?",
      say: "An empty test counts as true. So it runs until something inside breaks out of it.",
    },
    {
      ask: "Why does a semicolon behind the for line cause trouble?",
      say: "It is an empty body. The loop runs with nothing in it, and my real body runs once after it.",
    },
  ],
};
export default lesson;
