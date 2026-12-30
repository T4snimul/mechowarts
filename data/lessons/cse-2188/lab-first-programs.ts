import { arrow, box, circle, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { code, listing } from "../cse-2187/parts-cpp";
import { grid } from "./parts-lab-cse";

const A = [
  [2, 1, 0],
  [1, 3, 2],
];
const B = [
  [3, 1],
  [2, 0],
  [1, 4],
];
const C = A.map((row) =>
  B[0].map((_, j) => row.reduce((sum, a, k) => sum + a * B[k][j], 0)),
);

const lesson: Lesson = {
  id: "lab-first-programs",
  course: "CSE 2188",
  title: "From a task sheet to a program that runs",
  topics: ["Solving problems with C++"],
  asked:
    "The first experiment in the reports of the 23 series: four small programs with an input, a check, a loop and a matrix. We have no list of the viva, so our questions follow from the code.",
  recap: "board",
  stages: {
    way: {
      label:
        "Four boxes in a row: read, check, compute, print. Above them stand what comes in, what is not allowed, the rule, and what goes out. From check an arrow goes down to the box message and stop.",
      draw: [
        ["read", "check", "compute", "print"].map((name, i) => [
          box(4 + i * 177, 160, 142, 90, name, { part: String(i + 1) }),
          i
            ? arrow(149 + (i - 1) * 177, 205, 177 + (i - 1) * 177, 205, {
                part: String(i + 1),
              })
            : [],
        ]),
        ["comes in", "not allowed", "the rule", "goes out"].map((name, i) =>
          text(75 + i * 177, 122, name, { small: true, part: String(i + 1) }),
        ),
        arrow(252, 254, 252, 312, { part: "2" }),
        box(120, 318, 264, 60, "message, stop", { part: "2" }),
      ],
    },
    train: {
      label:
        "A motor turns with 240 r p m. Three gear stages divide the speed by 2, by 3 and by 4. After them the speed is 120, 40 and 10. Together they divide by 24.",
      draw: [
        circle(52, 180, 42, "M", { part: "gears" }),
        [2, 3, 4].map((ratio, i) =>
          box(168 + i * 164, 136, 86, 88, `: ${ratio}`, {
            part: "gears",
            tone: "action",
          }),
        ),
        [240, 120, 40, 10].map((speed, i) => {
          const from = i ? 94 + i * 164 : 98;
          return [
            arrow(from, 180, i < 3 ? 162 + i * 164 : 650, 180, {
              part: "speeds",
            }),
            text(from + 32, 148, String(speed), { part: "speeds" }),
          ];
        }),
        text(340, 300, "2 × 3 × 4 = 24", { part: "total", tone: "action" }),
        text(340, 350, "240 rpm : 24 = 10 rpm", { part: "total" }),
      ],
    },
    input: {
      steps: code(
        "int n;",
        "cin >> n;",
        "if (n < 1) {",
        '  cout << "no gears";',
        "  return 0;",
        "}",
      ),
    },
    loop: {
      steps: code(
        "double total = 1, r;",
        "for (int i = 1; i <= n; i++) {",
        "  cin >> r;",
        "  total *= r;",
        "}",
        "cout << total;",
      ),
    },
    tests: {
      head: ["You type", "It prints", "Why"],
      rows: [
        ["`0`", "no gears", "just too small"],
        ["`1 5`", "5", "the smallest job"],
        ["`3 2 3 4`", "24", "solved by hand"],
      ],
    },
    trace: {
      head: ["Round `i`", "`r`", "`total`"],
      rows: [
        ["before", "", "1"],
        ["1", "2", "2"],
        ["2", "3", "6"],
        ["3", "4", "24"],
      ],
    },
    matrix: {
      label:
        "A matrix of 2 rows and 3 columns times one of 3 rows and 2 columns gives one of 2 rows and 2 columns. Row 2 of the first, 1 3 2, and column 1 of the second, 3 2 1, give the place in row 2 and column 1: 11.",
      draw: [
        grid(24, 140, 60, A, (i) => (i === 1 ? "all row" : "all")),
        text(238, 200, "×", { part: "all" }),
        grid(272, 110, 60, B, (_, j) => (j === 0 ? "all column" : "all")),
        text(426, 200, "=", { part: "all" }),
        grid(
          460,
          140,
          60,
          C,
          (i, j) => (i === 1 && j === 0 ? "all result" : "all"),
          (i, j) => (i === 1 && j === 0 ? { tone: "action" } : {}),
        ),
        text(114, 66, "2 × 3", { part: "sizes", tone: "action" }),
        text(332, 66, "3 × 2", { part: "sizes", tone: "action" }),
        text(520, 66, "2 × 2", { part: "sizes", tone: "action" }),
        text(114, 296, "row i", { part: "row", tone: "action" }),
        text(332, 326, "column j", { part: "column", tone: "action" }),
        text(340, 384, "1·3 + 3·2 + 2·1 = 11", {
          part: "result",
          tone: "action",
        }),
      ],
    },
    three: {
      steps: code(
        "for (int i = 0; i < r1; i++)",
        " for (int j = 0; j < c2; j++) {",
        "  c[i][j] = 0;",
        "  for (int k = 0; k < c1; k++)",
        "   c[i][j] += a[i][k]*b[k][j];",
        " }",
      ),
    },
    errors: {
      head: ["g++ says", "Look for"],
      rows: [
        ["`expected ';' before`", "the end of this line or the one above"],
        ["`was not declared in this scope`", "a typo, or made inside a loop"],
        ["`no match for 'operator<<'`", "`cin <<` in place of `cin >>`"],
        ["`expected '}' at end of input`", "a brace you never closed"],
      ],
    },
    silent: {
      head: ["Wrong result", "Reason"],
      rows: [
        ["always 0", "the product starts at 0"],
        ["the last one is missing", "`<` in place of `<=`"],
        ["3 in place of 3.33", "`int` divided by `int`"],
        ["negative or strange", "too big for an `int`"],
      ],
    },
    board: {
      points: [
        "**Four blocks:** read, check, compute, print",
        "A sum starts at 0, a product at 1",
        "Say how often the loop runs, and why",
        "**Matrix:** columns of A = rows of B",
        "Show a wrong input yourself",
      ],
    },
  },
  scenes: [
    {
      id: "sheet",
      title: "Read the sheet twice",
      lines: [
        {
          say: "Every task sheet tells you four things: what comes in, what is not allowed, the rule, and what goes out.",
          cue: "way:1,2,3,4",
        },
        {
          say: "Write them down before any code. They become the four blocks of your program: read, check, compute, print.",
          cue: "way:1,2,3,4",
        },
        {
          say: "Here is our own task. A motor drives a gear train, and each stage divides the speed.",
          cue: "train:gears,speeds",
        },
        {
          say: "The stages multiply. Two, three and four make twenty four. So the rule is a product, and the sheet will ask for any number of stages.",
          text: "The stages multiply: 2, 3 and 4 make 24. So the rule is a product, and the sheet will ask for any number of stages.",
          cue: "train:total,gears",
        },
      ],
    },
    {
      id: "code",
      title: "One block after the other",
      lines: [
        {
          say: "First read how many stages there are. Compile now, even if the program does nothing useful yet.",
          cue: "input:2",
        },
        {
          say: "Then the check. Say what is wrong, and leave with return. After this block, every line can trust the number.",
          text: "Then the check. Say what is wrong, and leave with `return`. After this block, every line can trust `n`.",
          cue: "input:6",
        },
        {
          say: "A sum starts at zero, but a product starts at one. If it starts at zero, it stays zero.",
          text: "A sum starts at 0, but a product starts at 1. If it starts at 0, it stays 0.",
          cue: "loop:1",
        },
        {
          say: "The loop reads one stage and multiplies it in. It counts from one, so less or equal lets the last stage in.",
          text: "The loop reads one stage and multiplies it in. It counts from 1, so `<=` lets the last stage in.",
          cue: "loop:5",
        },
        {
          say: "Print after the loop. Inside it, you would see every step.",
          cue: "loop:6",
        },
      ],
      stop: {
        question:
          "`total` starts at 1 and the user types 3, then 2, 3 and 4. But the loop says `i < n`. What is printed?",
        say: "The total starts at one, and the user types three, then two, three and four. But the loop says less than n. What is printed?",
        choices: ["24", "6", "0", "9"],
        answer: 1,
        because:
          "The loop only runs for `i` = 1 and 2, so the 4 is never read. The product is $2 \\times 3 = 6$. Nothing warns you, only a test does.",
      },
    },
    {
      id: "test",
      title: "Test it before you show it",
      lines: [
        {
          say: "Choose inputs whose answer you already know. Begin just outside the limit, because mistakes love that place.",
          cue: "tests:1",
        },
        {
          say: "Then take the smallest real job, and after it one that you worked out by hand.",
          cue: "tests:3",
        },
        {
          say: "Is a number wrong? Trace the loop on paper: a row for each round, and a column for each variable.",
          cue: "trace:3",
        },
        {
          say: "Then print the same variables inside the loop. The first row that differs shows you the wrong line.",
          cue: "trace:4",
        },
      ],
    },
    {
      id: "matrix",
      title: "A matrix needs three loops",
      lines: [
        {
          say: "The first sheet also asks for a matrix product. Check it first: the columns of A have to match the rows of B.",
          cue: "matrix:sizes,all",
        },
        {
          say: "One place of the result needs a row of A and a column of B. Multiply them pair by pair, and add.",
          cue: "matrix:row,column,result",
        },
        {
          say: "So there are three loops. The first picks the row, the second the column, and k walks along both.",
          text: "So there are three loops. `i` picks the row, `j` the column, and `k` walks along both.",
          cue: "three:5",
        },
        {
          say: "Set each place to zero before k starts. It is a sum.",
          text: "Set each place to 0 before `k` starts. It is a sum.",
          cue: "three:3",
        },
      ],
      stop: {
        question:
          "A has 2 rows and 3 columns, B has 3 rows and 4 columns. How often does the line in the `k` loop run?",
        say: "A has two rows and three columns, B has three rows and four columns. How often does the line in the innermost loop run?",
        choices: ["8 times", "12 times", "18 times", "24 times"],
        answer: 3,
        because:
          "The result has $2 \\times 4 = 8$ places, and each of them needs 3 products. So $2 \\times 4 \\times 3 = 24$.",
      },
    },
    {
      id: "errors",
      title: "When it breaks",
      lines: [
        {
          say: "Read the first error only. The others often come from it. It names the line where the compiler got lost.",
          cue: "errors:1",
        },
        {
          say: "Not declared in this scope means a typo, or a variable that lived only inside a loop.",
          cue: "errors:2",
        },
        {
          say: "Some mistakes give no message at all. The program runs, and the number is wrong. Only your tests find these.",
          cue: "silent:4",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Explain your program in four blocks, and point at the lines of each one.",
          cue: "board:1",
        },
        {
          say: "Say why the total starts where it does, and how often the loop runs.",
          cue: "board:3",
        },
        {
          say: "For the matrix, say the rule about rows and columns before anybody asks.",
          cue: "board:4",
        },
        {
          say: "And type a wrong input yourself. It shows that your program is ready for it.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const n = rand.of([4, 5, 6]);
    const step = rand.of([3, 5, 7]);
    const row = rand.of([
      [2, 1, 4],
      [3, 0, 5],
      [1, 4, 2],
    ]);
    const column = rand.of([
      [5, 2, 3],
      [4, 6, 1],
      [2, 3, 7],
    ]);
    const cell = row.reduce((sum, a, k) => sum + a * column[k], 0);
    const [r, m, c] = rand.of([
      [2, 3, 5],
      [3, 2, 4],
      [4, 3, 3],
    ]);
    const sum = (step * n * (n + 1)) / 2;
    return [
      number(
        `A conveyor takes more boxes each minute. What does this program print?${listing(`
int main() {
  int total = 0;
  for (int i = 1; i <= ${n}; i++) {
    total += ${step} * i;
  }
  cout << total;
}`)}`,
        sum,
        "",
        `The rounds add ${Array.from({ length: n }, (_, i) => step * (i + 1)).join(", ")}. The \`<=\` lets round ${n} in as well. The sum is ${sum}.`,
        0.5,
      ),
      number(
        `Row 1 of A is ${row.join(", ")}. Column 2 of B is ${column.join(", ")}. Which number stands in row 1, column 2 of the product A × B?`,
        cell,
        "",
        `Pair by pair: $${row.map((a, k) => `${a} \\cdot ${column[k]}`).join(" + ")} = ${cell}$.`,
        0.5,
      ),
      number(
        `A is ${r} × ${m} and B is ${m} × ${c}. You use three loops. How many products of two numbers does the computer work out?`,
        r * m * c,
        "",
        `The result has $${r} \\times ${c} = ${r * c}$ places. Each one needs ${m} products, so $${r * c} \\times ${m} = ${r * m * c}$.`,
        0.5,
      ),
      order(
        rand,
        "Read the masses of `n` parts and print their sum. Put the lines of `main` in order.",
        [
          "`int n; double sum = 0, mass;`",
          "`cin >> n;`",
          "`if (n < 1) return 0;`",
          "`for (int i = 0; i < n; i++) {`",
          "`cin >> mass;`",
          "`sum += mass; }`",
          "`cout << sum;`",
        ],
        "Read, check, compute, print. Inside the loop, a mass has to be read before it can be added.",
      ),
      sort(
        rand,
        "Who finds the mistake?",
        {
          "The compiler": [
            "A semicolon is missing",
            "`totl` in place of `total`",
            "`cin << n;`",
          ],
          "Only a test": [
            "A product starts at 0",
            "`i < n` in place of `i <= n`",
            "`7 / 2` should give 3.5",
          ],
        },
        "The compiler only knows the language. It can't know which number you wanted. That is why you need a case with a known answer.",
      ),
      rand.of([
        () =>
          choice(
            rand,
            `The compiler stops at the last line and says \`'mean' was not declared in this scope\`. What is wrong?${listing(`
for (int i = 0; i < 4; i++) {
  double mean = total / 4;
}
cout << mean;`)}`,
            [
              "`mean` is made inside the loop and is gone after it",
              "`mean` has no first value",
              "`mean` has to be an `int`",
              "`cout` has to stand inside a function of its own",
            ],
            "A variable lives only inside the braces where it is made. Declare it before the loop when you need it after the loop.",
          ),
        () =>
          choice(
            rand,
            "`int sum = 10, n = 4;` You want the mean 2.5. Which line gives it?",
            [
              "`double mean = double(sum) / n;`",
              "`double mean = sum / n;`",
              "`double mean = double(sum / n);`",
              "`int mean = sum / n;`",
            ],
            "Two `int` values divide to a whole number, here 2. It doesn't help to store that in a `double`. One of the two has to be a `double` before the division.",
          ),
      ])(),
    ];
  },
  viva: [
    {
      ask: "How do you begin when you get a task sheet?",
      say: "I write down what comes in, what is not allowed, the rule, and what goes out. Then I write one block of code for each.",
    },
    {
      ask: "What do the include line and using namespace std do?",
      say: "The include line brings in the input and output. With using namespace std I can write cout, and not std colon colon cout.",
    },
    {
      ask: "Why does a product start at one and a sum at zero?",
      say: "Because one changes nothing when I multiply, and zero changes nothing when I add.",
    },
    {
      ask: "What happens when you forget the first value of a sum?",
      say: "Then it holds whatever was in that memory before, and the result can be anything. The compiler often says nothing.",
    },
    {
      ask: "When can you multiply two matrices?",
      say: "When the first one has as many columns as the second one has rows. The result has the rows of the first and the columns of the second.",
    },
    {
      ask: "Why do you need three loops for a matrix product?",
      say: "Two loops go to every place of the result. The third one adds up the products for that place.",
    },
    {
      ask: "Which inputs did you test, and why?",
      say: "One that is not allowed, the smallest one that is allowed, and one whose answer I worked out by hand.",
    },
    {
      ask: "Your result gets too big for an int. What do you see, and what do you do?",
      say: "I see a strange or negative number, and no error. I use long long, or double when I don't need every digit.",
    },
    {
      ask: "What is the difference between a compile error and a logic error?",
      say: "With a compile error there is no program yet. With a logic error it runs, but the result is wrong.",
    },
    {
      ask: "When do you take a for loop, and when a while loop?",
      say: "A for loop when I know how many rounds there are. A while loop when it depends on something, for example until the input is right.",
    },
    {
      ask: "Why does ten divided by four give two?",
      say: "Both are whole numbers, so C plus plus drops the rest. If one of them is a double, I get two point five.",
    },
  ],
};
export default lesson;
