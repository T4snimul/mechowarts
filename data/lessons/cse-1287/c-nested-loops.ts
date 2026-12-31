import { arrow, box, line, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { code, hot, listing, program, row, way } from "./parts-cse1287-c";

/** Three rows with four boxes, numbered in the order in which they come. */
const table: Draw = [1, 2, 3].map((i) => [
  text(166, 58 + i * 86, `i = ${i}`, { part: `r${i} i`, at: "end" }),
  [1, 2, 3, 4].map((j) =>
    box(110 + j * 90, 28 + i * 86, 90, 60, String((i - 1) * 4 + j), {
      part: `r${i} body`,
    }),
  ),
]);

/** One small triangle: the words of each row, below the thing it prints. */
const triangle = (
  x: number,
  part: string,
  name: string,
  rows: string[],
): Draw => [
  text(x, 60, name, { at: "start", part, tone: "action" }),
  rows.map((one, i) => text(x, 140 + i * 56, one, { at: "start", part })),
];

/** Four rows of a pyramid: a dot for a space, and a star. */
const pyramid: Draw = [1, 2, 3, 4].map((i) => [
  Array.from({ length: 4 - i + 2 * i - 1 }, (_, k) =>
    k < 4 - i
      ? box(30 + k * 46, 40 + i * 62, 46, 54, "", {
          part: `spaces p${i}`,
          tone: "soft",
          dashed: true,
        })
      : text(53 + k * 46, 70 + i * 62, "*", {
          part: `stars p${i}`,
          tone: "action",
        }),
  ),
  text(440, 67 + i * 62, String(i), { part: `p${i} is` }),
  text(520, 67 + i * 62, String(4 - i), { part: `spaces p${i}` }),
  text(620, 67 + i * 62, String(2 * i - 1), {
    part: `stars p${i}`,
    tone: "action",
  }),
]);

const lesson: Lesson = {
  id: "c-nested-loops",
  course: "CSE 1287",
  title: "Loops in loops, break and continue",
  topics: ["Loops"],
  asked:
    "Eight of the ten finals from 2014 to 2024 gave 3 or 4 marks for a pattern of numbers or stars, or for the difference between break and continue. Class tests ask for the output of such loops too.",
  recap: "write",
  stages: {
    grid: {
      label:
        "A table with three rows, for i equal to 1, 2 and 3. Each row has four boxes, for j from 1 to 4. The numbers 1 to 12 in the boxes show the order: first the whole row 1, then row 2, then row 3.",
      draw: [
        text(380, 6, "j", { part: "j" }),
        [1, 2, 3, 4].map((j) =>
          text(155 + j * 90, 48, String(j), { part: "j" }),
        ),
        table,
        [144, 230].map((y) =>
          way(
            [
              [566, y],
              [590, y],
              [590, y + 43],
              [180, y + 43],
              [180, y + 86],
              [197, y + 86],
            ],
            { part: "next", tone: "action" },
          ),
        ),
        text(380, 388, "3 rows × 4 = 12 times", { part: "count" }),
      ],
    },
    code: {
      steps: code(
        "for (i = 1; i <= 3; i++) {",
        "  for (j = 1; j <= i; j++)",
        '    printf("*");',
        '  printf("\\n");',
        "}",
      ),
    },
    stars: {
      label:
        "A triangle of stars. Row 1 has one star, row 2 has two, row 3 has three. After each row comes a new line.",
      draw: [1, 2, 3].map((i) => [
        text(130, 20 + i * 90, `i = ${i}`, { part: `s${i}` }),
        Array.from({ length: i }, (_, j) =>
          box(210 + j * 76, -8 + i * 90, 76, 60, "*", {
            part: `s${i}`,
            tone: "action",
          }),
        ),
        text(236 + i * 76, 22 + i * 90, "new line", {
          at: "start",
          small: true,
          part: "new",
          tone: "soft",
        }),
      ]),
    },
    what: {
      label:
        "Three triangles with the same loops. Printing i gives 1, 22, 333. Printing j gives 1, 12, 123. Printing k and adding one gives 1, 2 3, 4 5 6.",
      draw: [
        triangle(60, "pi", "print i", ["1", "2 2", "3 3 3"]),
        triangle(280, "pj", "print j", ["1", "1 2", "1 2 3"]),
        triangle(490, "pk", "print k++", ["1", "2 3", "4 5 6"]),
        line(20, 96, 660, 96, { tone: "soft" }),
        text(340, 350, "k = 1 before both loops", { part: "pk", small: true }),
      ],
    },
    pyramid: {
      label:
        "A pyramid with four rows of stars. Row 1 has three spaces and one star, row 2 two spaces and three stars, row 3 one space and five stars, row 4 no space and seven stars.",
      draw: [
        text(440, 50, "i", { part: "is" }),
        text(520, 50, "spaces", { small: true, part: "spaces" }),
        text(620, 50, "stars", { small: true, part: "stars", tone: "action" }),
        pyramid,
        text(520, 376, "4 - i", { part: "spaces" }),
        text(620, 376, "2i - 1", { part: "stars", tone: "action" }),
      ],
    },
    jumps: {
      label:
        "Two rows with the numbers 1 to 6. In the upper one, continue at 4 skips only the 4, and 1 2 3 5 6 are printed. In the lower one, break at 4 ends the loop, and only 1 2 3 are printed.",
      draw: [
        text(20, 100, "continue", { at: "start", part: "go" }),
        row(180, 70, 76, ["1", "2", "3", "4", "5", "6"], {
          part: "go",
          index: [],
          looks: { 3: { part: "go", tone: "soft", dashed: true } },
        }),
        path("M370 62C390 10 480 10 502 58m-14 -8l14 8l4 -16", {
          part: "go",
          tone: "action",
        }),
        text(408, 160, "only 4 is skipped", {
          part: "go",
          tone: "action",
          small: true,
        }),
        text(20, 300, "break", { at: "start", part: "stop" }),
        row(180, 270, 76, ["1", "2", "3", "4", "5", "6"], {
          part: "stop",
          index: [],
          looks: Object.fromEntries(
            [3, 4, 5].map((i) => [
              i,
              { part: "stop", tone: "soft" as const, dashed: true },
            ]),
          ),
        }),
        path("M370 262C400 210 620 210 662 258m-15 -6l15 6l2 -16", {
          part: "stop",
          tone: "action",
        }),
        text(408, 360, "the loop is over", {
          part: "stop",
          tone: "action",
          small: true,
        }),
      ],
    },
    endless: {
      label:
        "A while loop from 1 to 5. When i is 3, continue jumps back to the question, past the line with i plus plus. So i stays 3 forever.",
      draw: [
        program(
          90,
          16,
          [
            "i = 1;",
            "while (i <= 5) {",
            "    if (i == 3)",
            "        continue;",
            '    printf("%d ", i);',
            "    i++;",
            "}",
          ],
          60,
        ),
        way(
          [
            [150, 196],
            [44, 196],
            [44, 76],
            [82, 76],
          ],
          { part: "back", tone: "action" },
        ),
        way(
          [
            [230, 316],
            [430, 316],
            [430, 76],
            [320, 76],
          ],
          { part: "fine" },
        ),
        text(560, 150, "i = 3", { part: "back", tone: "action" }),
        text(560, 194, "forever", { part: "back", tone: "action" }),
      ],
    },
    inner: {
      label:
        "Three rows for i, three columns for j. A break at j equal to 2 ends the row, but the outer loop goes on with the next row. So only 11, 21 and 31 are printed.",
      draw: [
        [1, 2, 3].map((j) =>
          text(155 + j * 110, 20, `j = ${j}`, { part: "j" }),
        ),
        [1, 2, 3].map((i) => [
          text(100, 14 + i * 90, `i = ${i}`),
          box(210, -18 + i * 90, 110, 64, `${i}1`, {
            part: "first",
            tone: "action",
          }),
          box(320, -18 + i * 90, 110, 64, "break", { part: "cut" }),
          box(430, -18 + i * 90, 110, 64, "", {
            part: "never",
            tone: "soft",
            dashed: true,
          }),
        ]),
        text(380, 366, "prints 11 21 31", { part: "first", tone: "action" }),
      ],
    },
    write: {
      steps: [
        "Outer loop `i`: rows. Inner loop `j`: one row",
        "Runs: rows × columns",
        "Count spaces and signs for each `i`",
        '`printf("\\n")` after the inner loop',
        "`break` ends the loop, `continue` ends the round",
        "Both act on the nearest loop only",
      ],
    },
  },
  scenes: [
    {
      id: "grid",
      title: "Rows and columns",
      lines: [
        {
          say: "To read this table, you finish one row and then start the next. Two loops do the same.",
          cue: "grid:r1,r2,r3,next",
        },
        {
          say: "The outer loop counts the rows with i. The inner loop counts the places in one row with j.",
          text: "The outer loop counts the rows with `i`. The inner loop counts the places in one row with `j`.",
          cue: "grid:i,j",
        },
        {
          say: "While i is one, j runs from one to four. Only then does i move on, and j starts again at one.",
          text: "While `i` is 1, `j` runs from 1 to 4. Only then does `i` move on, and `j` starts again at 1.",
          cue: "grid:r1,j,next",
        },
        {
          say: "So the body runs three times four, that is twelve times.",
          text: "So the body runs 3 times 4, that is 12 times.",
          cue: "grid:body,count",
        },
      ],
    },
    {
      id: "patterns",
      title: "Draw a pattern",
      lines: [
        {
          say: "For a triangle, the rows get longer. Row one has one star, row two has two, row three has three.",
          cue: "stars:s1,s2,s3",
        },
        {
          say: "So the inner loop doesn't stop at a fixed number. It stops at i.",
          text: "So the inner loop doesn't stop at a fixed number. It stops at `i`.",
          cue: "code:3",
        },
        {
          say: "After the inner loop comes the new line. Inside it, every star would stand on a line of its own.",
          cue: "stars:new",
        },
        {
          say: "Now change only what is printed. With i, each row repeats its number. With j, each row counts from one.",
          text: "Now change only what is printed. With `i`, each row repeats its number. With `j`, each row counts from 1.",
          cue: "what:pi,pj",
        },
        {
          say: "A counter k that starts before both loops never goes back. So its numbers run on from row to row.",
          text: "A counter `k` that starts before both loops never goes back. So its numbers run on from row to row.",
          cue: "what:pk",
        },
        {
          say: "A pyramid needs spaces first. Count them for each row. With four rows, there are four minus i.",
          text: "A pyramid needs spaces first. Count them for each row. With 4 rows, there are $4 - i$.",
          cue: "pyramid:is,spaces",
        },
        {
          say: "The stars are one, three, five, seven. That is two i minus one. So one loop for spaces, one for stars.",
          text: "The stars are 1, 3, 5, 7. That is $2i - 1$. So one loop for spaces, one for stars.",
          cue: "pyramid:is,stars",
        },
      ],
      stop: {
        question:
          "Six rows, and the last one has no space in front. The rows look like 1, then 2 2, then 3 3 3, all pushed to the right side. How many spaces come before row `i`?",
        say: "Six rows are pushed to the right side, and the last one has no space in front. How many spaces come before row i?",
        choices: ["`i - 1`", "`6 - i`", "`2 * i - 1`", "`i`"],
        answer: 1,
        because:
          "Row 6 needs none and row 5 needs one, so it is 6 - `i`. Check with the first row: 5 spaces and one number fill six places.",
      },
    },
    {
      id: "break",
      title: "break and continue",
      lines: [
        {
          say: "Continue ends only this round. The number four is not printed, and the loop goes on with five.",
          text: "`continue` ends only this round. The number 4 is not printed, and the loop goes on with 5.",
          cue: "jumps:go",
        },
        {
          say: "Break ends the whole loop. After three, nothing more is printed.",
          text: "`break` ends the whole loop. After 3, nothing more is printed.",
          cue: "jumps:stop",
        },
        {
          say: "In a for loop, continue goes to the step first, so i still grows. In a while loop, it jumps straight to the question.",
          text: "In a `for` loop, `continue` goes to the step first, so `i` still grows. In a `while` loop, it jumps straight to the question.",
          cue: "endless:l2,l4,back",
        },
        {
          say: "Here it jumps past i plus plus. So i stays three, and the loop never ends. That is the danger in a robot's loop.",
          text: "Here it jumps past `i++`. So `i` stays 3, and the loop never ends. That is the danger in a robot's loop.",
          cue: "endless:l3,l4,l6,back",
        },
        {
          say: "Break leaves only the nearest loop. Here it cuts each row short, but the outer loop goes on with the next row.",
          text: "`break` leaves only the nearest loop. Here it cuts each row short, but the outer loop goes on with the next row.",
          cue: "inner:first,cut",
        },
      ],
      stop: {
        question:
          '`for (i = 1; i <= 5; i++) { if (i % 2 == 0) continue; if (i == 5) break; printf("%d ", i); }` What does it print?',
        say: "This loop goes from one to five, with a continue and a break. What does it print?",
        choices: ["`1 3 5`", "`1`", "`2 4`", "`1 3`"],
        answer: 3,
        because:
          "2 and 4 are skipped by `continue`. At 5, `break` ends the loop before the `printf`. So only 1 and 3 are left.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "For a pattern, first write a small table: the row, its spaces, its signs. Then turn each column into a loop.",
          cue: "pyramid:is,spaces,stars",
        },
        {
          say: "The new line comes after the inner loop, before the outer one ends.",
          cue: "write:4",
        },
        {
          say: "For an output, look for lines behind a continue or a break. They may never run.",
          text: "For an output, look for lines behind a `continue` or a `break`. They may never run.",
          cue: "write:5",
        },
        {
          say: "For the difference, print the numbers from one to six twice, once with each of them.",
          text: "For the difference, print the numbers from 1 to 6 twice, once with each of them.",
          cue: "jumps:go,stop",
        },
      ],
    },
  ],
  practice: (rand) => {
    const n = rand.of([5, 6, 7, 8]);
    const last = rand.of([4, 5, 6, 7]);
    const skip = rand.of([2, 3]);
    const end = rand.of([8, 10, 11]);
    const kept = Array.from({ length: end - 1 }, (_, i) => i + 1).filter(
      (i) => i % skip,
    );
    const outer = rand.of([3, 4, 5]);
    const cut = rand.of([3, 4]);
    const total = rand.of([5, 6, 7]);
    const line = rand.of([2, 3, 4]);
    return [
      number(
        `How many stars does this program print?${listing(`
int i, j;
for (i = 1; i <= ${n}; i++) {
  for (j = i; j <= ${n}; j++)
    printf("*");
  printf("\\n");
}`)}`,
        (n * (n + 1)) / 2,
        "stars",
        `Row 1 has ${n} stars, row 2 has ${n - 1}, and the last row has one. ${Array.from({ length: n }, (_, i) => n - i).join(" + ")} = ${(n * (n + 1)) / 2}.`,
        0.5,
      ),
      number(
        `The rows are \`1\`, then \`2 3\`, then \`4 5 6\`, and so on. What is the last number of row ${last}?`,
        (last * (last + 1)) / 2,
        "",
        `Row number $i$ holds $i$ numbers, and they run on. So ${last} rows hold ${Array.from({ length: last }, (_, i) => i + 1).join(" + ")} = ${(last * (last + 1)) / 2} numbers, and the last one is that.`,
        0.5,
      ),
      number(
        `What does this program print?${listing(`
#include <stdio.h>
int main() {
  int i, sum = 0;
  for (i = 1; i <= 20; i++) {
    if (i % ${skip} == 0)
      continue;
    if (i >= ${end})
      break;
    sum += i;
  }
  printf("%d", sum);
  return 0;
}`)}`,
        kept.reduce((a, b) => a + b, 0),
        "",
        `Numbers that ${skip} divides are skipped. The first other number from ${end} on ends the loop. So ${kept.join(" + ")} = ${kept.reduce((a, b) => a + b, 0)}.`,
        0.5,
      ),
      number(
        `What does this program print?${listing(`
#include <stdio.h>
int main() {
  int i, j, n = 0;
  for (i = 1; i <= ${outer}; i++)
    for (j = 1; j <= 10; j++) {
      if (j == ${cut})
        break;
      n++;
    }
  printf("%d", n);
  return 0;
}`)}`,
        outer * (cut - 1),
        "",
        `In each row, \`n\` grows for ${Array.from({ length: cut - 1 }, (_, i) => `\`j = ${i + 1}\``).join(" and ")}. Then \`break\` leaves the inner loop only. There are ${outer} rows, so ${outer} × ${cut - 1} = ${outer * (cut - 1)}.`,
        0.5,
      ),
      choice(
        rand,
        `A triangle has ${total} rows. Row 1 has ${total} stars, and each row has one star less. Row \`i\` starts at \`i = 1\`. Which inner loop is right?`,
        [
          `\`for (j = 1; j <= ${total + 1} - i; j++)\``,
          `\`for (j = 1; j <= ${total} - i; j++)\``,
          `\`for (j = 1; j <= i; j++)\``,
          `\`for (j = 1; j <= ${total}; j++)\``,
        ],
        `Test it with the first row: ${total + 1} - 1 = ${total} stars. And with the last: ${total + 1} - ${total} = 1 star. With ${total} - \`i\`, the last row would be empty.`,
      ),
      choice(
        rand,
        `Two loops with \`i\` and \`j\` make a triangle, \`j\` from 1 to \`i\`. They print \`(i + j) % 2\`. What stands in row ${line}?`,
        [
          Array.from({ length: line }, (_, j) => (line + j + 1) % 2).join(" "),
          Array.from({ length: line }, (_, j) => (line + j) % 2).join(" "),
          Array.from({ length: line + 1 }, (_, j) => (line + j + 1) % 2).join(
            " ",
          ),
          Array.from({ length: line }, () => 1).join(" "),
        ],
        `In row ${line}, \`j\` runs from 1 to ${line}, so \`i + j\` is ${Array.from({ length: line }, (_, j) => line + j + 1).join(", ")}. An even sum gives 0, an odd one gives 1.`,
      ),
      sort(
        rand,
        "The robot reads 100 values in a loop. Does it need `break` or `continue`?",
        {
          "`break`": [
            "The stop button is pressed",
            "The value it looked for is found",
            "The battery is empty",
          ],
          "`continue`": [
            "This value is an error, take the next",
            "Leave out all negative values",
            "Skip every value that is zero",
          ],
        },
        "`break` when the rest of the loop makes no sense any more. `continue` when only this one round should be left out.",
      ),
    ];
  },
  written: [
    (rand) => {
      const n = rand.of([4, 5]);
      const rows = Array.from({ length: n }, (_, k) => {
        const i = k + 1;
        const down = Array.from({ length: i }, (_, j) => i - j);
        return (
          " ".repeat(n - i) +
          [...down, ...down.slice(0, -1).toReversed()].join("")
        );
      });
      return {
        ask: `Write a C program with loops that prints this pattern:${listing(rows.join("\n"))}`,
        guide: [
          [
            1,
            `The table: row \`i\` has ${n} - \`i\` spaces, then the numbers from \`i\` down to 1, then from 2 up to \`i\``,
          ],
          [
            1,
            `The outer loop for the rows, and the spaces first${listing(`
#include <stdio.h>
int main() {
  int i, j, n = ${n};
  for (i = 1; i <= n; i++) {
    for (j = 1; j <= n - i; j++)
      printf(" ");`)}`,
          ],
          [
            1,
            `Down to 1, and up again from 2${listing(`
    for (j = i; j >= 1; j--)
      printf("%d", j);
    for (j = 2; j <= i; j++)
      printf("%d", j);`)}`,
          ],
          [
            1,
            `The new line, once for each row${listing(`
    printf("\\n");
  }
  return 0;
}`)}`,
          ],
        ],
      };
    },
    () => ({
      ask: "Explain the difference between `break` and `continue` with an example. A robot reads its sensors in an endless `while` loop. Why can a `continue` be dangerous there?",
      guide: [
        [
          1,
          "`break` ends the nearest loop at once. `continue` ends only this round, and the loop goes on",
        ],
        [
          1,
          `Example: the first loop prints \`1 2 \`, the second prints \`1 2 4 5 \`${listing(`
#include <stdio.h>
int main() {
  int i;
  for (i = 1; i <= 5; i++) {
    if (i == 3) break;
    printf("%d ", i);
  }
  printf("\\n");
  for (i = 1; i <= 5; i++) {
    if (i == 3) continue;
    printf("%d ", i);
  }
  return 0;
}`)}`,
        ],
        [
          1,
          "In a `while` loop, `continue` jumps past everything below it, also past the line that reads the sensor again or checks the stop button. Then the robot goes on with an old value and may never stop",
        ],
      ],
      figure: {
        label:
          "continue at 4 skips only the 4. break at 4 ends the loop after 3.",
        draw: [
          text(20, 100, "continue", { at: "start" }),
          row(180, 70, 76, ["1", "2", "3", "4", "5", "6"], {
            index: [],
            looks: { 3: { tone: "soft", dashed: true } },
          }),
          arrow(180, 160, 636, 160, hot),
          text(20, 280, "break", { at: "start" }),
          row(180, 250, 76, ["1", "2", "3", "4", "5", "6"], {
            index: [],
            looks: Object.fromEntries(
              [3, 4, 5].map((i) => [
                i,
                { tone: "soft" as const, dashed: true },
              ]),
            ),
          }),
          arrow(180, 340, 408, 340, hot),
        ],
      },
    }),
  ],
  past: {
    test: [
      "273c5316-5596-4052-9966-0a620d4e71b9",
      "79f7476c-3dc0-42b8-ab3c-896dfd1a6abd",
      "fb29ea3c-a9fd-4e8d-aafd-da95af84be2e",
    ],
    final: [
      "55b2dc53-b78d-4fa7-a0fb-0fd7d5f3dd15",
      "9257e0b0-183a-4166-bb32-9b29fd69c1ea",
      "63ff7268-c175-4732-b8db-f71998fab70f",
      "b4516fdc-5b07-453c-9ce3-ca0d1a41232a",
      "284c9909-b577-43b3-9780-f39cf4ad29f2",
    ],
  },
};
export default lesson;
