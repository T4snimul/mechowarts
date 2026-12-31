import { box, path, text, type Draw, type Look } from "@/lib/lessons/draw";
import { choice, number, order } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { code, listing, on, row, tidy } from "./parts-cse1287-c";

const values = [12, 7, 25, 9, 18];
const sorted = [4, 9, 13, 21, 28, 35, 42, 57, 66];

/** The array after each comparison of the first pass, and what was compared. */
const pass: [word: string, at: number, all: number[]][] = [
  ["start", -5, [12, 7, 25, 9, 18]],
  ["swap", 0, [7, 12, 25, 9, 18]],
  ["stays", 1, [7, 12, 25, 9, 18]],
  ["swap", 2, [7, 12, 9, 25, 18]],
  ["swap", 3, [7, 12, 9, 18, 25]],
];

/** One look of a binary search: what is still open, and the middle. */
const look = (y: number, low: number, high: number, part: string): Draw => {
  const mid = Math.floor((low + high) / 2);
  const names: [number, string][] =
    low === high
      ? [[mid, "found"]]
      : [
          [low, "low"],
          [mid, "mid"],
          [high, "high"],
        ];
  return [
    sorted.map((value, i) => {
      const look: Look =
        i === mid
          ? { part, tone: "action" }
          : i < low || i > high
            ? { part, tone: "soft", dashed: true }
            : { part };
      return box(25 + i * 70, y, 70, 56, String(value), look);
    }),
    names.map(([i, name]) =>
      text(60 + i * 70, y + 80, name, {
        small: true,
        part,
        tone: i === mid ? "action" : "ink",
      }),
    ),
  ];
};

/** How often a binary search looks into an array of this length. */
function looks(length: number, place: number) {
  let low = 0;
  let high = length - 1;
  const seen: number[] = [];
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    seen.push(mid);
    if (mid === place) break;
    if (mid < place) low = mid + 1;
    else high = mid - 1;
  }
  return seen;
}

const lesson: Lesson = {
  id: "c-arrays",
  course: "CSE 1287",
  title: "Arrays: walk, sort and search",
  topics: ["Arrays and pointer"],
  asked:
    "Finals asked for a program that sorts in 2018, 2019 and 2021, for 4 marks each. Binary search came in 2021 and 2022 and gave 10 marks in a class test of 2023. Others ask what an array is, or for a mean.",
  recap: "write",
  stages: {
    cells: {
      label:
        "Five boxes side by side with 12, 7, 25, 9 and 18. Their indexes are 0 to 4, and their addresses are 1000, 1004, 1008, 1012 and 1016. Behind the last one lies memory that doesn't belong to the array.",
      draw: [
        text(40, 40, "int a[5]", { at: "start", part: "name" }),
        row(40, 150, 96, values.map(String), {
          part: "a",
          looks: { 2: { part: "a a2", tone: "action" } },
        }),
        values.map((_, i) =>
          text(88 + i * 96, 120, String(1000 + 4 * i), {
            small: true,
            part: "at",
          }),
        ),
        box(520, 150, 96, 64, "?", on("out", { dashed: true })),
        text(568, 238, "5", { small: true, ...on("out") }),
        text(568, 296, "not yours", on("out")),
        text(280, 308, "index", { part: "index" }),
        path("M70 268v10h426v-10", { part: "index" }),
        text(280, 60, "address", { part: "at" }),
      ],
    },
    read: {
      steps: code(
        "for (i = 0; i < n; i++)",
        '  scanf("%d", &a[i]);',
        "for (i = 0; i < n; i++)",
        "  sum = sum + a[i];",
        "mean = (float) sum / n;",
      ),
    },
    max: {
      steps: code(
        "max = a[0];",
        "for (i = 1; i < n; i++)",
        "  if (a[i] > max)",
        "    max = a[i];",
      ),
    },
    pass: {
      label:
        "The first pass of bubble sort. 12 and 7 are swapped, 12 and 25 stay, 25 and 9 are swapped, 25 and 18 are swapped. Now the largest value, 25, is at the end.",
      draw: pass.map(([word, at, all], i) => [
        text(110, 28 + i * 80, word, { part: `s${i}` }),
        all.map((value, j) =>
          box(190 + j * 84, i * 80, 84, 56, String(value), {
            part: j === 4 && i === 4 ? `s${i} big` : `s${i}`,
            tone: j === at || j === at + 1 ? "action" : "ink",
          }),
        ),
      ]),
    },
    sort: {
      steps: code(
        "for (i = 0; i < n-1; i++)",
        "  for (j = 0; j < n-1-i; j++)",
        "    if (a[j] > a[j+1]) {",
        "      t = a[j];",
        "      a[j] = a[j+1];",
        "      a[j+1] = t;",
        "    }",
      ),
    },
    half: {
      label:
        "Nine sorted values from 4 to 66. The search is for 35. First look in the middle at 28, too small. Then only the right half is left, and its middle is 42, too large. Then only 35 is left, and it is found.",
      draw: [
        look(4, 0, 8, "one"),
        look(142, 5, 8, "two"),
        look(280, 5, 5, "three"),
      ],
    },
    search: {
      steps: code(
        "while (low <= high) {",
        "  mid = (low + high) / 2;",
        "  if (a[mid] == x)",
        "    return mid;",
        "  if (a[mid] < x)",
        "    low = mid + 1;",
        "  else high = mid - 1;",
        "}",
        "return -1;",
      ),
    },
    limits: {
      points: [
        "The size is fixed, too small or too large",
        "All values have the same type",
        "To put one in, others have to move",
        "Nobody checks the index",
      ],
    },
    write: {
      steps: [
        "Values of one type, side by side",
        "First index 0, last index `n - 1`",
        "`a[i]` at start + `i` × size",
        "Swap: `t = x; x = y; y = t;`",
        "Bubble sort: neighbours, two loops",
        "Binary search: only when sorted",
        "In a function, the array itself is changed",
      ],
    },
  },
  scenes: [
    {
      id: "cells",
      title: "Boxes side by side",
      lines: [
        {
          say: "Five sensors give five numbers. You could take five variables. An array does it with one name.",
          cue: "cells:name,a",
        },
        {
          say: "An array holds values of the same type, side by side in memory. Each one has a number, its index.",
          text: "An **array** holds values of the same type, side by side in memory. Each one has a number, its **index**.",
          cue: "cells:a,index",
        },
        {
          say: "The index starts at zero. So a of two is the third value, twenty five.",
          text: "The index starts at 0. So `a[2]` is the third value, 25.",
          cue: "cells:a2",
        },
        {
          say: "Why zero? It is the distance from the start. An int takes four bytes, so a of two lies eight bytes further.",
          text: "Why 0? It is the distance from the start. An `int` takes 4 bytes, so `a[2]` lies 8 bytes further.",
          cue: "cells:at,a2",
          formula: "\\text{address of } a[i] = \\text{start} + 4i",
        },
        {
          say: "With five values, the last index is four. Behind it lies memory of something else, and C doesn't warn you.",
          text: "With 5 values, the last index is 4. Behind it lies memory of something else, and C doesn't warn you.",
          cue: "cells:a4,out",
          formula: "",
        },
      ],
    },
    {
      id: "walk",
      title: "Walk through it",
      lines: [
        {
          say: "A loop with i as the index visits all values. Start at zero, and stay below n.",
          text: "A loop with `i` as the index visits all values. Start at 0, and stay below `n`.",
          cue: "read:2",
        },
        {
          say: "The same loop adds them up. For the mean, turn the sum into a decimal number first, or the part behind the point is lost.",
          cue: "read:5",
        },
        {
          say: "The standard deviation needs a second loop. It adds the squares of the distances from the mean m.",
          text: "The standard deviation needs a second loop. It adds the squares of the distances from the mean $m$.",
          cue: "read:5",
          formula: "s = \\sqrt{\\dfrac{\\sum (a_i - m)^2}{n}}",
        },
        {
          say: "For the largest value, take the first one as a start. Whenever a larger one comes, keep that. Don't start with zero: all could be negative.",
          text: "For the largest value, take the first one as a start. Whenever a larger one comes, keep that. Don't start with 0: all could be negative.",
          cue: "max:4",
          formula: "",
        },
      ],
      stop: {
        question:
          "`int a[4] = {5, 8, 2, 6};` and `for (i = 0; i <= 4; i++) sum += a[i];` What is wrong?",
        say: "An array has four values, and this loop adds them up. What is wrong with it?",
        choices: [
          "Nothing, `sum` is 21",
          "It reads `a[4]`, which is behind the array",
          "It leaves out the first value",
          "It leaves out the last value",
        ],
        answer: 1,
        because:
          "The indexes of four values are 0 to 3. With `<=`, `i` becomes 4 too, and some other value from memory gets into the sum. Write `i < 4`.",
      },
    },
    {
      id: "sort",
      title: "Sort it",
      lines: [
        {
          say: "Bubble sort only compares neighbours. Twelve is larger than seven, so they change places.",
          text: "**Bubble sort** only compares neighbours. 12 is larger than 7, so they change places.",
          cue: "pass:s0,s1",
        },
        {
          say: "Then go on to the next two. Twelve and twenty five are in order. Twenty five and nine are not.",
          text: "Then go on to the next two. 12 and 25 are in order. 25 and 9 are not.",
          cue: "pass:s2,s3",
        },
        {
          say: "After one pass, the largest value is at the end, like a bubble that went up.",
          cue: "pass:s4,big",
        },
        {
          say: "So the next pass can stop one place earlier. With n values, n minus one passes are enough.",
          text: "So the next pass can stop one place earlier. With `n` values, `n - 1` passes are enough.",
          cue: "sort:3",
        },
        {
          say: "To swap, keep one value in a third variable. For the other direction, from large to small, turn the sign around.",
          text: "To swap, keep one value in a third variable. For the other direction, from large to small, write `<` instead of `>`.",
          cue: "sort:7",
        },
      ],
    },
    {
      id: "search",
      title: "Search by halves",
      lines: [
        {
          say: "In a sorted array you can search like in a dictionary. Open it in the middle. Let's look for thirty five.",
          text: "In a sorted array you can search like in a dictionary. Open it in the middle. Let's look for 35.",
          cue: "half:one",
        },
        {
          say: "Twenty eight is too small. So everything on its left is too small as well, and half of the work is gone.",
          text: "28 is too small. So everything on its left is too small as well, and half of the work is gone.",
          cue: "half:one,two",
        },
        {
          say: "The new middle is forty two, too large. Now only one value is left, and that is it.",
          text: "The new middle is 42, too large. Now only one value is left, and that is it.",
          cue: "half:two,three",
        },
        {
          say: "In code, low or high jumps past the middle. When low is larger than high, the value isn't there.",
          text: "In code, `low` or `high` jumps past the middle. When `low` is larger than `high`, the value isn't there.",
          cue: "search:9",
        },
        {
          say: "A thousand values need ten looks at most. But without order, you can't know in which half to go on.",
          text: "1000 values need 10 looks at most. But without order, you can't know in which half to go on.",
          cue: "search:7",
        },
      ],
      stop: {
        question:
          "The array is 40, 10, 30, 20, 50, and somebody searches 40 with binary search. What happens?",
        say: "This array is not sorted, and somebody searches the first value with binary search. What happens?",
        choices: [
          "It is found at the first look",
          "It is found, but only after five looks",
          "The array gets sorted on the way",
          "It goes to the right half and doesn't find it",
        ],
        answer: 3,
        because:
          "The middle is 30, and 40 is larger. So the search goes on with 20 and 50, although 40 stands on the left. Only order makes that step right.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define it: values of one type, side by side, under one name. Draw the boxes with index and address.",
          cue: "write:3",
        },
        {
          say: "To sort, write two loops and a swap, and show the array after each pass.",
          cue: "write:5",
        },
        {
          say: "For binary search, say first that the array has to be sorted. Then show low, middle and high.",
          cue: "write:6",
        },
        {
          say: "A function gets only the address of an array. So it can change the values, and it needs n as well.",
          text: "A function gets only the address of an array. So it can change the values, and it needs `n` as well.",
          cue: "write:7",
        },
        {
          say: "And these are the limits of an array, when somebody asks for them.",
          cue: "limits:4",
        },
      ],
    },
  ],
  practice: (rand) => {
    const base = rand.of([2000, 3000, 5000]);
    const place = rand.of([3, 6, 7, 9]);
    const list = rand.mix([31, 14, 27, 8, 45]);
    const one = [...list];
    for (let j = 0; j < 4; j++)
      if (one[j] > one[j + 1]) [one[j], one[j + 1]] = [one[j + 1], one[j]];
    const shown = rand.of([1, 2, 3]);
    const target = rand.of([1, 3, 5, 8, 12]);
    const seen = looks(15, target);
    const four = rand.mix([6, 3, 9, 4]);
    const five = rand.mix([12, 15, 21, 24, 30]);
    const mean = tidy(five.reduce((a, b) => a + b, 0) / 5);
    return [
      number(
        `\`int a[20];\` starts at the address ${base}, and an \`int\` takes 4 bytes. At which address does \`a[${place}]\` start?`,
        base + 4 * place,
        "",
        `\`a[${place}]\` is ${place} values away from the start: ${base} + ${place} × 4 = ${base + 4 * place}.`,
        0.01,
      ),
      number(
        `What does this program print?${listing(`
#include <stdio.h>
int main() {
  int a[4] = {${four.join(", ")}};
  int i;
  for (i = 1; i < 4; i++)
    a[i] = a[i] + a[i - 1];
  printf("%d", a[3]);
  return 0;
}`)}`,
        four.reduce((a, b) => a + b, 0),
        "",
        `Each value takes the new value on its left with it: ${four
          .map((_, i) => four.slice(0, i + 1).reduce((a, b) => a + b, 0))
          .join(", ")}. So \`a[3]\` is the sum of all four.`,
        0.5,
      ),
      number(
        `This is one pass of bubble sort. What does it print?${listing(`
#include <stdio.h>
int main() {
  int a[5] = {${list.join(", ")}};
  int j, t;
  for (j = 0; j < 4; j++)
    if (a[j] > a[j + 1]) {
      t = a[j];
      a[j] = a[j + 1];
      a[j + 1] = t;
    }
  printf("%d", a[${shown}]);
  return 0;
}`)}`,
        one[shown],
        "",
        `After the pass, the array is ${one.join(", ")}. 45 has gone to the end, and \`a[${shown}]\` is ${one[shown]}.`,
        0.5,
      ),
      number(
        `15 values are sorted, with the indexes 0 to 14. Binary search uses \`mid = (low + high) / 2\` and looks for the value at index ${target}. How often does it look at a middle value, with the one that it finds?`,
        seen.length,
        "times",
        `The middle is at ${seen.join(", then ")}. That makes ${seen.length}.`,
        0.5,
      ),
      number(
        `An array holds ${five.join(", ")}. What is the mean of its values?`,
        mean,
        "",
        `The sum is ${five.reduce((a, b) => a + b, 0)}, and there are 5 values: ${five.reduce((a, b) => a + b, 0)} / 5 = ${mean}. In C, write \`(float) sum / 5\`, or you get ${Math.floor(mean)}.`,
        0.5,
      ),
      order(
        rand,
        "The values of `a[j]` and `a[j+1]` have to change places. Put the lines in order.",
        ["`t = a[j];`", "`a[j] = a[j+1];`", "`a[j+1] = t;`"],
        "`a[j]` is overwritten in the second line. So its old value has to be safe in `t` before that.",
      ),
      choice(
        rand,
        "A function gets an array and sets all its values to zero. What is true for the array of `main` after the call?",
        [
          "Its values are zero, the function got its address",
          "It is unchanged, the function got a copy",
          "Only the first value is zero",
          "It is gone, because the function has ended",
        ],
        "The name of an array stands for the address of its first value. So the function works on the same boxes as `main`. A single `int` would be copied.",
      ),
    ];
  },
  written: [
    (rand) => {
      const list = rand.mix([33, 8, 51, 19, 26]);
      const big = list.toSorted((a, b) => b - a);
      const passes: string[] = [];
      const a = [...list];
      for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 4 - i; j++)
          if (a[j] < a[j + 1]) [a[j], a[j + 1]] = [a[j + 1], a[j]];
        passes.push(a.join(" "));
      }
      return {
        ask: `Write a C program that puts the array ${list.join(", ")} in descending order and prints it. Show the array after the first pass.`,
        guide: [
          [
            1,
            `The array and its length${listing(`
#include <stdio.h>
int main() {
  int a[5] = {${list.join(", ")}};
  int i, j, t, n = 5;`)}`,
          ],
          [
            2,
            `Two loops, and a swap when the left value is smaller${listing(`
  for (i = 0; i < n - 1; i++)
    for (j = 0; j < n - 1 - i; j++)
      if (a[j] < a[j + 1]) {
        t = a[j];
        a[j] = a[j + 1];
        a[j + 1] = t;
      }`)}`,
          ],
          [
            0.5,
            `Print: \`${big.join(" ")}\`${listing(`
  for (i = 0; i < n; i++)
    printf("%d ", a[i]);
  return 0;
}`)}`,
          ],
          [
            0.5,
            `After the first pass, the smallest value is at the end: ${passes[0]}`,
          ],
        ],
      };
    },
    (rand) => {
      const [at, x] = rand.of([
        [1, 9],
        [2, 13],
        [6, 42],
      ]);
      const seen = looks(9, at);
      return {
        ask: `Write a C function that finds the place of a value \`x\` in a sorted array with binary search, and returns -1 when it is not there. Which values does it look at in ${sorted.join(", ")}, when \`x\` is ${x}? Why does it need a sorted array?`,
        guide: [
          [
            1,
            `At the start, the whole array is open${listing(`
int search(int a[], int n, int x) {
  int low = 0, high = n - 1, mid;`)}`,
          ],
          [
            2,
            `Look in the middle, and go on with one half${listing(`
  while (low <= high) {
    mid = (low + high) / 2;
    if (a[mid] == x)
      return mid;
    if (a[mid] < x)
      low = mid + 1;
    else
      high = mid - 1;
  }`)}`,
          ],
          [
            0.5,
            `Nothing is left, so it isn't there${listing(`
  return -1;
}`)}`,
          ],
          [
            1,
            `It looks at ${seen.map((i) => sorted[i]).join(", ")} and returns ${at}`,
          ],
          [
            0.5,
            "One comparison throws away a whole half. That is only right when all smaller values stand on one side, and all larger ones on the other",
          ],
        ],
      };
    },
  ],
  past: {
    test: [
      "d768d828-51d4-4f45-a1a6-e9b575b76b07",
      "b956ed5b-4878-4667-987f-1cdc7d4c2842",
    ],
    final: [
      "0d2d55ca-e6fb-4382-8dc1-fde396ca254f",
      "40214f68-1cba-4d53-a810-fe11ed918023",
      "d900df97-095a-4342-87da-47d83e749369",
      "0dcc1e7e-be55-4d79-9ad5-3ed8a81d17c8",
      "9fd2c058-a526-4e07-969e-28cf9f0c136c",
      "9c2120ca-781a-447e-9af7-022b765b7a36",
    ],
  },
};
export default lesson;
