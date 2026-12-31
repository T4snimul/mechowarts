import { arrow, box, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { code, listing } from "../cse-2187/parts-cpp";
import { marker, strip } from "./parts-cse1288-lab";

const masses = [14, 9, 22, 17, 8];
/** The middle of a box of the strips below. */
const mid = (i: number) => 100 + i * 120;

const lesson: Lesson = {
  id: "lab-search",
  course: "CSE 1288",
  title: "An array with a menu: max, count, reverse, search",
  topics: ["Array Manipulation and Search Algorithm using Switch-Case Logic"],
  asked:
    "The eighth lab of the 24 series: one program with a menu that finds the maximum and minimum, counts even and odd numbers, reverses the array, and searches in it. We have no list of the viva, so our questions follow from the task.",
  recap: "board",
  stages: {
    menu: {
      label:
        "The choice on the left, five boxes on the right: case 1 max and min, case 2 even and odd, case 3 reverse, case 4 search, and default. Choice 2 jumps straight to the second box. Without break, the program falls into the boxes below it.",
      draw: [
        box(16, 164, 170, 70, "choice", { part: "choice" }),
        [
          "1: max, min",
          "2: even, odd",
          "3: reverse",
          "4: search",
          "default",
        ].map((name, i) => [
          box(380, 4 + i * 82, 250, 52, name, {
            part: i === 1 ? "one all" : i > 1 ? "all below" : "all",
          }),
          i > 1
            ? arrow(505, 58 + (i - 1) * 82, 505, 84 + (i - 1) * 82, {
                part: "below",
                only: true,
                tone: "action",
              })
            : [],
        ]),
        path("M186 199H270V112H372M358 104L372 112L358 120", {
          part: "one",
          tone: "action",
        }),
        text(280, 80, "2", { part: "one", tone: "action" }),
      ],
    },
    switch: {
      steps: code(
        "switch (choice) {",
        "case 1:",
        "  // max and min",
        "  break;",
        "case 2:",
        "  // even and odd",
        "  break;",
        "default:",
        '  printf("1 to 4, please");',
        "}",
      ),
    },
    walk: {
      label:
        "Five boxes with the masses 14, 9, 22, 17 and 8. The marker max stands first over 14, and moves to 22. The marker min ends over 8.",
      draw: [
        strip(40, 160, 120, masses),
        marker(mid(0), 154, "max", { part: "m0", only: true, tone: "action" }),
        marker(mid(2), 154, "max", { part: "m2", only: true, tone: "action" }),
        marker(mid(4), 154, "min", { part: "m4", only: true, tone: "action" }),
        text(340, 330, "22 > 14: new max", {
          part: "m2",
          only: true,
          tone: "action",
        }),
        masses.map((m, i) =>
          text(mid(i), 130, m % 2 ? "odd" : "even", {
            part: "rest",
            only: true,
            tone: "action",
          }),
        ),
        text(340, 330, "3 even, 2 odd", {
          part: "rest",
          only: true,
          tone: "action",
        }),
      ],
    },
    extremes: {
      steps: code(
        "int max = a[0], min = a[0];",
        "for (int i = 1; i < n; i++) {",
        "  if (a[i] > max) max = a[i];",
        "  if (a[i] < min) min = a[i];",
        "}",
      ),
    },
    swap: {
      label:
        "The array 14, 9, 22, 17, 8. The first and the last box change places, then the second and the second last. The middle one stays. After that it is 8, 17, 22, 9, 14.",
      draw: [
        strip(40, 110, 120, masses, () => ({}), { index: false }),
        path(
          `M${mid(0)} 104V52H${mid(4)}V104M${mid(0) - 8} 90L${mid(0)} 104L${mid(0) + 8} 90M${mid(4) - 8} 90L${mid(4)} 104L${mid(4) + 8} 90`,
          { part: "outer", tone: "action" },
        ),
        path(
          `M${mid(1)} 180V222H${mid(3)}V180M${mid(1) - 8} 194L${mid(1)} 180L${mid(1) + 8} 194M${mid(3) - 8} 194L${mid(3)} 180L${mid(3) + 8} 194`,
          { part: "inner", tone: "action" },
        ),
        strip(40, 290, 120, masses.toReversed(), () => ({ tone: "action" }), {
          index: false,
          part: "after d",
        }),
      ],
    },
    reverse: {
      steps: code(
        "for (int i = 0; i < n/2; i++) {",
        "  int t = a[i];",
        "  a[i] = a[n - 1 - i];",
        "  a[n - 1 - i] = t;",
        "}",
      ),
    },
    look: {
      label:
        "Searching for 17. The boxes 14, 9 and 22 are looked at and are not it. The fourth box, with index 3, is it. The last box is never looked at.",
      draw: [
        text(340, 24, "key = 17", { part: "key" }),
        strip(40, 160, 120, masses),
        [0, 1, 2].map((i) =>
          text(mid(i), 130, "no", { part: "no", only: true }),
        ),
        text(mid(3), 130, "yes", { part: "yes", only: true, tone: "action" }),
        text(mid(3), 320, "at = 3", {
          part: "yes",
          only: true,
          tone: "action",
        }),
        [0, 1, 2, 3, 4].map((i) =>
          text(mid(i), 130, "no", { part: "none", only: true }),
        ),
        text(340, 320, "key = 5: at stays -1", {
          part: "none",
          only: true,
          tone: "action",
        }),
      ],
    },
    search: {
      steps: code(
        "int at = -1;",
        "for (int i = 0; i < n; i++)",
        "  if (a[i] == key) {",
        "    at = i;",
        "    break;",
        "  }",
        "if (at < 0)",
        '  printf("not found");',
      ),
    },
    ways: {
      head: ["", "Linear", "Binary"],
      rows: [
        ["Looks", "one by one", "in the middle, then in one half"],
        ["Array", "any order", "has to be sorted"],
        ["1000 values", "up to 1000 looks", "up to 10 looks"],
      ],
    },
    board: {
      points: [
        "`switch` jumps, `break` leaves it",
        "Max starts with `a[0]`, not with 0",
        "Reverse: swap only up to `n / 2`",
        '"Not found" comes after the loop',
        "Linear: any array. Binary: only a sorted one",
      ],
    },
  },
  scenes: [
    {
      id: "menu",
      title: "One program, four jobs",
      lines: [
        {
          say: "The program reads an array once, and then a menu asks what to do with it. Switch looks at the number and jumps to the right case.",
          text: "The program reads an array once, and then a menu asks what to do with it. `switch` looks at the number and jumps to the right `case`.",
          cue: "menu:choice,one",
        },
        {
          say: "At the end of each case stands break. It leaves the switch. Without it, the program simply runs on into the next case.",
          text: "At the end of each case stands `break`. It leaves the `switch`. Without it, the program simply runs on into the next case.",
          cue: "menu:choice,one,below",
        },
        {
          say: "Default catches everything else, for example a seven.",
          text: "`default` catches everything else, for example a 7.",
          cue: "switch:10",
        },
      ],
      stop: {
        question:
          "Case 1 prints `A` and has no `break`. Case 2 prints `B` and then breaks. Case 3 prints `C`. The choice is 1. What is printed?",
        say: "Case one prints an A and has no break. Case two prints a B and then breaks. Case three prints a C. The choice is one. What is printed?",
        choices: ["`A`", "`ABC`", "`AB`", "`B`"],
        answer: 2,
        because:
          "It jumps to case 1, prints `A`, and falls into case 2, whose number isn't checked any more. There the `break` ends it.",
      },
    },
    {
      id: "walk",
      title: "The largest, and the even ones",
      lines: [
        {
          say: "To find the largest, take the first value as the best so far.",
          cue: "walk:c0,m0",
        },
        {
          say: "Then walk on. Whenever a value is larger, it is the new best.",
          cue: "walk:c2,m2",
        },
        {
          say: "The smallest works the same way, with the other sign. Here it ends at the eight.",
          text: "The smallest works the same way, with `<` in place of `>`. Here it ends at the 8.",
          cue: "walk:c4,m4",
        },
        {
          say: "Don't start with zero. If all values are negative, zero would win, and it isn't even in the array.",
          text: "Don't start with 0. If all values are negative, 0 would win, and it isn't even in the array.",
          cue: "extremes:1",
        },
        {
          say: "Counting is the same walk with another question: is there a rest after dividing by two?",
          text: "Counting is the same walk with another question: `a[i] % 2 == 0`, is there no rest after dividing by 2?",
          cue: "walk:c0,c1,c2,c3,c4,rest",
        },
      ],
    },
    {
      id: "reverse",
      title: "Turn it around, in its own place",
      lines: [
        {
          say: "To reverse the array, change the first with the last, and the second with the second last. The middle one can stay.",
          cue: "swap",
        },
        {
          say: "To swap two boxes you need a helper. Otherwise the first value is gone before you can use it.",
          cue: "reverse:4",
        },
        {
          say: "And look where the loop ends: at half of the array. One swap already puts two values right.",
          cue: "reverse:5",
        },
      ],
      stop: {
        question:
          "Somebody writes `i < n` in place of `i < n / 2`. What comes out?",
        say: "Somebody lets the loop run through the whole array, and not only through half of it. What comes out?",
        choices: [
          "The reversed array",
          "The array as it was",
          "A sorted array",
          "Only the first half, reversed",
        ],
        answer: 1,
        because:
          "In the second half, every pair is swapped again. That undoes the first half, and it looks as if nothing had happened.",
      },
    },
    {
      id: "search",
      title: "Is it in there?",
      lines: [
        {
          say: "A linear search looks at one box after the other. When it finds the key, it notes the index and stops.",
          cue: "look:key,c0,c1,c2,c3,no,yes",
        },
        {
          say: "Only after the last box can you say that it isn't there. So this message stands behind the loop, never inside.",
          cue: "look:key,c0,c1,c2,c3,c4,none",
        },
        {
          say: "Start the place at minus one. No index is negative, so minus one means: not found.",
          text: "Start `at` with $-1$. No index is negative, so $-1$ means: not found.",
          cue: "search:8",
        },
        {
          say: "Is the array sorted? Then a binary search looks in the middle, and drops one half each time.",
          cue: "ways:3",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Take one break out in front of the board, and say what happens.",
          text: "Take one `break` out in front of the board, and say what happens.",
          cue: "board:1",
        },
        {
          say: "Say why the largest starts with the first value, and why the swap loop stops in the middle.",
          cue: "board:3",
        },
        {
          say: "Search for something that isn't there, and compare the two ways to search.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const a = rand.of([
      [7, 12, 5, 20, 9, 14],
      [18, 3, 11, 6, 15, 8],
      [4, 13, 10, 21, 2, 17],
    ]);
    const place = rand.of([2, 3, 4]);
    const n = rand.of([7, 8, 9, 10, 11]);
    const pick = rand.of([1, 2, 3]);
    const says = ["5 ", "10 ", "20 "];
    const first = rand.of([-12, -7, -9]);
    const cold = [first, first + 4, first - 3, first + 2];
    const [size, looks] = rand.of([
      [15, 4],
      [100, 7],
      [500, 9],
    ]);
    const even = a.filter((one) => one % 2 === 0);
    // Case 2 has no break, so it runs on into case 3.
    const printed = [says[0], says[1] + says[2], says[2]][pick - 1].trim();
    return [
      choice(
        rand,
        `What does this program print?${listing(`
int main() {
  int choice = ${pick};
  switch (choice) {
  case 1: printf("5 "); break;
  case 2: printf("10 ");
  case 3: printf("20 "); break;
  default: printf("0 ");
  }
}`)}`,
        [
          printed,
          ...["5", "10", "10 20", "20", "20 0"]
            .filter((one) => one !== printed)
            .slice(0, 3),
        ].map((one) => `\`${one}\``),
        pick === 2
          ? "Case 2 has no `break`, so the program falls into case 3 and prints both."
          : `It jumps straight to case ${pick}, prints, and the \`break\` ends the \`switch\`.`,
      ),
      number(
        `The array is \`{${a.join(", ")}}\`, and a linear search looks for ${a[place]}. How many boxes does it look at before it stops?`,
        place + 1,
        "boxes",
        `${a[place]} has the index ${place}. The search has looked at the indexes 0 to ${place}, and that makes ${place + 1} boxes.`,
        0.5,
      ),
      number(
        `An array has ${n} values. How many swaps does it take to reverse it in its own place?`,
        Math.floor(n / 2),
        "swaps",
        `\`${n} / 2\` in whole numbers is ${Math.floor(n / 2)}. ${n % 2 ? "The middle value stays where it is." : "Each value has a partner."}`,
        0.5,
      ),
      number(
        `What does this program print?${listing(`
int main() {
  int a[4] = {${cold.join(", ")}};
  int max = 0;
  for (int i = 0; i < 4; i++)
    if (a[i] > max) max = a[i];
  printf("%d", max);
}`)}`,
        0,
        "",
        `No value is larger than 0, so \`max\` never changes. The largest value is really ${Math.max(...cold)}. Start with \`a[0]\`.`,
        0.5,
      ),
      number(
        `What does this program print?${listing(`
int main() {
  int a[6] = {${a.join(", ")}};
  int sum = 0;
  for (int i = 0; i < 6; i++)
    if (a[i] % 2 == 0) sum += a[i];
  printf("%d", sum);
}`)}`,
        even.reduce((x, y) => x + y, 0),
        "",
        `Only even values are added: $${even.join(" + ")} = ${even.reduce((x, y) => x + y, 0)}$. The condition asks about the value, not about the index.`,
        0.5,
      ),
      rand.of([
        () =>
          choice(
            rand,
            `Where does \`printf("not found")\` belong in a linear search?`,
            [
              "After the loop, if nothing was found",
              "In the loop, in an `else` of the comparison",
              "Before the loop, as a first message",
              "In the loop, behind the `break`",
            ],
            `With an \`else\` in the loop, it would print the message for every box that comes before the right one.`,
          ),
        () =>
          number(
            `A sorted array has ${size} values. How many looks does a binary search need at most?`,
            looks,
            "looks",
            `Each look leaves at most half: ${size === 15 ? "15, 7, 3, 1" : size === 100 ? "100, 50, 25, 12, 6, 3, 1" : "500, 250, 125, 62, 31, 15, 7, 3, 1"}. That makes ${looks} looks. A linear search could need ${size}.`,
            0.5,
          ),
        () =>
          order(
            rand,
            "Swap `a[i]` with its partner at the other end. Put the lines in order.",
            [
              "`for (int i = 0; i < n / 2; i++) {`",
              "`int t = a[i];`",
              "`a[i] = a[n - 1 - i];`",
              "`a[n - 1 - i] = t;`",
              "`}`",
            ],
            "The helper saves `a[i]` first. Then that box may be written over, and at the end the partner gets the saved value.",
          ),
        () =>
          sort(
            rand,
            "Does the job need all boxes every time, or can the loop stop early?",
            {
              "All boxes": [
                "Find the maximum",
                "Count the even values",
                "Add all values",
              ],
              "Can stop early": [
                "Search for a key",
                "Find out if there is a negative value",
              ],
            },
            "The largest value could always be the last one. But one hit is enough to say yes, and then `break` saves the rest.",
          ),
      ])(),
    ];
  },
  viva: [
    {
      ask: "What does switch do?",
      say: "It compares one whole number with the cases and jumps to the one that fits.",
    },
    {
      ask: "What happens when you forget a break?",
      say: "The program runs on into the next case, until it meets a break or the end of the switch.",
    },
    {
      ask: "When can't you use switch in place of if?",
      say: "When I need a range or a double. A case needs one fixed whole number or character.",
    },
    {
      ask: "Your search stands inside a switch and has a break in its loop. What does this break leave?",
      say: "Only the loop, because that is the innermost one. The case needs a break of its own after it.",
    },
    {
      ask: "Why is the menu inside a do while loop?",
      say: "It has to be shown at least once, and again after each job, until the user chooses the exit.",
    },
    {
      ask: "Why does the maximum start with the first element?",
      say: "It has to be a value of the array. Zero would be wrong when all values are negative.",
    },
    {
      ask: "How do you find out if a number is even?",
      say: "I divide by two and look at the rest. If it is zero, the number is even.",
    },
    {
      ask: "Why does the reverse loop only run to the half?",
      say: "Each swap puts two values right. If I went on, I would swap them back.",
    },
    {
      ask: "How does a linear search work?",
      say: "It compares the key with each element from the start, and stops when they are equal or the array ends.",
    },
    {
      ask: "When is a binary search better?",
      say: "When the array is sorted and large. For a thousand values, it needs at most ten looks.",
    },
    {
      ask: "What if the key is in the array twice?",
      say: "With the break, I find the first one. To get all of them, I leave the break out and print each index.",
    },
  ],
};
export default lesson;
