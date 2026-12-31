import { path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { diamond, loop, oval, slanted, way, work } from "./parts-cse1287-b";

/** Tries to divide n by 2, 3, 4 and so on. */
const prime: Draw = [
  oval(82, 60, "Start", { part: "first" }),
  way(
    [
      [82, 84],
      [82, 132],
    ],
    { part: "first" },
  ),
  slanted(82, 160, 140, "Read n", { part: "first" }),
  way(
    [
      [82, 186],
      [82, 232],
    ],
    { part: "first" },
  ),
  work(82, 260, 120, "i = 2", { part: "first" }),
  way(
    [
      [142, 260],
      [188, 260],
    ],
    { part: "first" },
  ),
  way(
    [
      [270, 376],
      [192, 376],
      [192, 4],
      [345, 4],
      [345, 28],
    ],
    { part: "step", tone: "action" },
  ),
  diamond(345, 80, 230, "i * i <= n?", { part: "ask1" }),
  way(
    [
      [345, 130],
      [345, 196],
    ],
    { part: "ask1" },
  ),
  text(361, 162, "yes", { part: "ask1", small: true, at: "start" }),
  way(
    [
      [460, 80],
      [510, 80],
    ],
    { part: "prime" },
  ),
  text(482, 58, "no", { part: "prime", small: true }),
  slanted(590, 80, 172, ["Print", "prime"], { part: "prime" }),
  way(
    [
      [590, 122],
      [590, 142],
    ],
    { part: "prime" },
  ),
  oval(590, 166, "Stop", { part: "prime found" }, 116, 44),
  diamond(345, 248, 260, "n % i == 0?", { part: "ask2" }),
  way(
    [
      [475, 248],
      [510, 248],
    ],
    { part: "found" },
  ),
  text(490, 226, "yes", { part: "found", small: true }),
  slanted(590, 252, 176, ["Print", "not prime"], { part: "found" }),
  way(
    [
      [590, 210],
      [590, 191],
    ],
    { part: "found" },
  ),
  way(
    [
      [345, 298],
      [345, 348],
    ],
    { part: "step" },
  ),
  text(361, 322, "no", { part: "step", small: true, at: "start" }),
  work(345, 376, 150, "i = i + 1", { part: "step" }),
];

const gcd = loop({
  read: "Read a, b",
  ask: "b != 0?",
  body: ["r = a % b", "a = b", "b = r"],
  print: "Print a",
});

/** How often Euclid divides, and what is left at the end. */
const euclid = (a: number, b: number) => {
  const rounds: [number, number, number][] = [];
  while (b) {
    rounds.push([a, b, a % b]);
    [a, b] = [b, a % b];
  }
  return { rounds, gcd: a };
};

const lesson: Lesson = {
  id: "flowchart-loops",
  course: "CSE 1287",
  title: "Flowcharts that repeat",
  topics: ["Flow chart", "Algorithm"],
  asked:
    "Two finals asked for one: the test for a prime number for 3 marks, and the greatest common divisor for 4. A class test hid the prime test in a longer problem.",
  recap: "write",
  stages: {
    sum: {
      label:
        "A flowchart with a loop. Read n, set i to 1 and sum to 0. The diamond asks whether i is at most n. Yes leads to the box where i is added to sum and i grows by 1. From there an arrow goes back to the diamond. No leads to print sum, and stop.",
      draw: loop({
        read: "Read n",
        first: ["i = 1", "sum = 0"],
        ask: "i <= n?",
        body: ["sum = sum + i", "i = i + 1"],
        print: "Print sum",
      }),
    },
    turns: {
      head: ["i", "`i <= 4`?", "sum after it"],
      rows: [
        ["1", "yes", "1"],
        ["2", "yes", "3"],
        ["3", "yes", "6"],
        ["4", "yes", "10"],
        ["5", "no", "10, so print it"],
      ],
    },
    prime: {
      label:
        "The flowchart for a prime number. Read n and set i to 2. The first diamond asks whether i times i is at most n. No leads to print prime. Yes leads to the second diamond, which asks whether i divides n. Yes leads to print not prime. No leads to i = i + 1, and back to the first diamond.",
      draw: prime,
    },
    rods: {
      label:
        "A rod of 84 centimetres cut into fourteen equal pieces, and a rod of 30 centimetres cut into five pieces of the same length, 6 centimetres.",
      draw: [
        text(40, 70, "84 cm", { at: "start", part: "rods" }),
        path("M40 100h588v56h-588z", { part: "rods" }),
        path(
          Array.from({ length: 13 }, (_, i) => `M${82 + i * 42} 100v56`).join(
            "",
          ),
          { part: "cuts", tone: "action" },
        ),
        text(40, 230, "30 cm", { at: "start", part: "rods" }),
        path("M40 260h210v56h-210z", { part: "rods" }),
        path(
          Array.from({ length: 4 }, (_, i) => `M${82 + i * 42} 260v56`).join(
            "",
          ),
          { part: "cuts", tone: "action" },
        ),
        text(290, 288, "pieces of 6 cm", {
          at: "start",
          part: "cuts",
          tone: "action",
        }),
      ],
    },
    gcd: {
      label:
        "The flowchart for the greatest common divisor. Read a and b. As long as b is not zero: r is the remainder of a divided by b, a becomes b, and b becomes r. An arrow goes back to the question. When b is zero, print a.",
      draw: gcd,
    },
    trace: {
      head: ["a", "b", "`r = a % b`"],
      rows: [
        ["84", "30", "24"],
        ["30", "24", "6"],
        ["24", "6", "0"],
        ["6", "0", "stop, print 6"],
      ],
    },
    write: {
      steps: [
        "Three things in every loop: start value, question, change",
        "The arrow goes back to above the diamond",
        "Prime: divide by `i = 2, 3, ...` while `i * i <= n`",
        "GCD: `r = a % b`, `a = b`, `b = r`, until `b` is 0",
        "Trace it in a table, one row for each turn",
      ],
    },
  },
  scenes: [
    {
      id: "loop",
      title: "An arrow that goes back",
      lines: [
        {
          say: "To add the numbers from one to a hundred, nobody draws a hundred boxes. One arrow goes back up, and the same box works again.",
          text: "To add the numbers from 1 to 100, nobody draws 100 boxes. One arrow goes back up, and the same box works again.",
          cue: "sum:body,back",
        },
        {
          say: "Every loop needs three things. The first is a start value. Here i begins with one, and the sum with zero.",
          text: "Every loop needs three things. The first is a start value. Here `i` begins with 1, and `sum` with 0.",
          cue: "sum:first",
        },
        {
          say: "The second is a question that can end it. As long as i is not above n, the answer is yes. After that, print.",
          text: "The second is a question that can end it. As long as `i` is not above `n`, the answer is yes. After that, print.",
          cue: "sum:ask,out",
        },
        {
          say: "The third is a change. Add i to the sum, and then make i one larger. Without that, it would never end.",
          text: "The third is a change. Add `i` to `sum`, and then make `i` one larger. Without that, it would never end.",
          cue: "sum:body,back",
        },
        {
          say: "For n equal to four, the box works four times. But the question comes five times, because the last answer has to be no.",
          text: "For $n = 4$ the box works four times. But the question comes five times, because the last answer has to be no.",
          cue: "turns:5",
        },
      ],
      stop: {
        question:
          "In the body, somebody swaps the two lines: first `i = i + 1`, then `sum = sum + i`. What is printed for `n = 4`?",
        say: "In the body, somebody swaps the two lines, so i grows before it is added. What is printed when n is four?",
        choices: [
          "10, because the same numbers are added",
          "14, because 2, 3, 4 and 5 are added",
          "9, because 1 is left out",
          "Nothing, because the loop never ends",
        ],
        answer: 1,
        because:
          "`i` is already 2 when it is added for the first time. In the last turn `i` is 4, becomes 5, and 5 is added too.",
      },
    },
    {
      id: "prime",
      title: "Is it a prime number?",
      lines: [
        {
          say: "Is ninety one a prime number? Try to divide it by two, by three, by four, and so on.",
          text: "Is 91 a prime number? Try to divide it by 2, by 3, by 4, and so on.",
          cue: "prime:first,ask2",
        },
        {
          say: "When a remainder is zero, you found a divisor. So it is not prime, and you can stop at once.",
          cue: "prime:ask2,found",
        },
        {
          say: "Otherwise take the next number, and go back.",
          cue: "prime:step",
        },
        {
          say: "How far? Divisors come in pairs, and the smaller one is never above the square root. For ninety one, nine is far enough.",
          text: "How far? Divisors come in pairs, and the smaller one is never above the square root. For 91, trying up to 9 is enough.",
          cue: "prime:ask1",
          formula: "91 = 7 \\times 13, \\quad \\sqrt{91} \\approx 9.5",
        },
        {
          say: "So when i times i is above n, and nothing was found, the number is prime.",
          text: "So when `i * i` is above `n`, and nothing was found, the number is prime.",
          cue: "prime:ask1,prime",
        },
        {
          say: "Only the number one is special. It is not prime, but this chart says it is. So write that n has to be two or more.",
          text: "Only the number 1 is special. It is not prime, but this chart says it is. So write that `n` has to be 2 or more.",
          cue: "prime:first",
          formula: "",
        },
      ],
      stop: {
        question:
          "Somebody writes `i * i < n` instead of `i * i <= n`. For which number is the answer wrong?",
        say: "In the first question, somebody forgets the equals sign. For which number is the answer wrong?",
        choices: ["47", "48", "51", "49"],
        answer: 3,
        because:
          "49 is 7 times 7. The loop would stop before it tries 7, and call 49 prime. 48 and 51 are found by 2 and 3.",
      },
    },
    {
      id: "gcd",
      title: "The greatest common divisor",
      lines: [
        {
          say: "Cut two rods into equal pieces, as long as possible, with nothing left over. That length is the greatest common divisor.",
          text: "Cut two rods into equal pieces, as long as possible, with nothing left over. That length is the **greatest common divisor**, the GCD.",
          cue: "rods:rods,cuts",
        },
        {
          say: "Euclid's idea: take the remainder of the two lengths. Every piece that fits into both rods also fits into this rest.",
          cue: "gcd:first,body",
          formula: "84 = 2 \\times 30 + 24",
        },
        {
          say: "So go on with the shorter rod and the rest. The numbers get smaller in every turn.",
          cue: "gcd:body,back",
        },
        {
          say: "When the rest is zero, the last length fits exactly. That is the answer: six centimetres.",
          text: "When the rest is zero, the last length fits exactly. That is the answer: 6 cm.",
          cue: "trace:4",
          formula: "",
        },
        {
          say: "The order in the box matters. The remainder comes first, because in the next line the old value is gone.",
          text: "The order in the box matters. `r` comes first, because after `a = b` the old `a` is gone.",
          cue: "gcd:body",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "For every loop, check three things: the start value, the question, and the change.",
          cue: "write:1",
        },
        {
          say: "Draw the way back with an arrow. It ends above the diamond, so the question is asked again.",
          cue: "write:2",
        },
        {
          say: "For a prime number, go up to the square root. For the common divisor, swap in the remainder until it is zero.",
          cue: "write:4",
        },
        {
          say: "Then trace one example in a table. It earns a mark, and it shows whether the last turn is right.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const from = rand.of([2, 3, 5]);
    const step = rand.of([2, 3]);
    const turns = rand.of([3, 4, 5]);
    // One above the last value, so that "at most" matters.
    const last = from + step * (turns - 1) + rand.of([0, 1]);
    const added = Array.from({ length: turns }, (_, i) => from + i * step);
    const sum = added.reduce((all, one) => all + one, 0);
    const [a, b] = rand.of([
      [72, 42],
      [96, 60],
      [105, 45],
      [90, 66],
    ]);
    const cut = euclid(a, b);
    const p = rand.of([29, 47, 61, 83]);
    const top = Math.floor(Math.sqrt(p));
    const q = rand.of([77, 65, 121, 143, 51]);
    let found = 2;
    while (q % found) found++;
    const n = rand.of([6, 9, 12, 20]);
    const [c, d] = rand.of([
      [48, 18],
      [56, 24],
      [70, 25],
    ]);
    return [
      number(
        `An algorithm: $s = 0$ and $i = ${from}$. As long as $i \\le ${last}$, add $i$ to $s$, and then add ${step} to $i$. What is $s$ at the end?`,
        sum,
        "",
        `It adds ${added.join(" + ")} = ${sum}. Then $i$ is ${from + turns * step}, which is above ${last}, and it stops.`,
        0.5,
      ),
      number(
        `The chart that adds 1 to $n$ runs with $n = ${n}$. How often is the question \`i <= n?\` asked?`,
        n + 1,
        "times",
        `${n} times the answer is yes. Then $i$ is ${n + 1}, the question comes once more, and the answer is no.`,
        0.5,
      ),
      number(
        `Euclid's algorithm starts with ${a} and ${b}. What does it print?`,
        cut.gcd,
        "",
        `${cut.rounds.map(([x, y, r]) => `${x} % ${y} = ${r}`).join(", then ")}. The remainder is zero, so ${cut.gcd} is the greatest common divisor.`,
        0.5,
      ),
      number(
        `The prime test divides $n = ${p}$ by 2, 3, 4 and so on, while \`i * i <= n\`. How many divisions does it try before it prints "prime"?`,
        top - 1,
        "",
        `${top} times ${top} is ${top * top}, and ${top + 1} times ${top + 1} is ${(top + 1) ** 2}, which is above ${p}. So it tries 2 to ${top}, and that is ${top - 1} divisions.`,
        0.5,
      ),
      number(
        `The prime test runs with $n = ${q}$ and prints "not prime". What is \`i\` at that moment?`,
        found,
        "",
        `${found} is the smallest number above 1 that divides ${q}: ${found} times ${q / found}. The test stops there.`,
        0.5,
      ),
      order(
        rand,
        "Print the numbers from 10 down to 1. Put the steps in order.",
        [
          "`i = 10`",
          "If `i < 1`, stop",
          "Print `i`",
          "`i = i - 1`",
          "Go back to the question",
        ],
        "Start value, question, work, change, and back. If `i` went down before it is printed, the 10 would be missing.",
      ),
      choice(
        rand,
        `Somebody writes the body of Euclid's loop as \`a = b\`, \`r = a % b\`, \`b = r\`. What is printed for \`a = ${c}\` and \`b = ${d}\`?`,
        [String(d), String(euclid(c, d).gcd), String(c), "0"],
        `After \`a = b\` both are ${d}, so the remainder is 0 at once. The loop ends after one turn and prints ${d}. The right result is ${euclid(c, d).gcd}.`,
      ),
    ];
  },
  written: [
    (rand) => {
      const [yes, no, divisor] = rand.of([
        [53, 55, 5],
        [59, 57, 3],
        [67, 77, 7],
      ]);
      const top = Math.floor(Math.sqrt(yes));
      return {
        ask: `A locker opens only if the number on the student card, which is 2 or more, is prime. Draw a flowchart that reads the number and prints "open" or "closed". Trace it for ${yes} and for ${no}.`,
        guide: [
          [1, "Start, read `n` in a slanted box, and the start value `i = 2`"],
          [
            1,
            "The loop: while `i * i <= n`, ask whether `n % i == 0`. If not, `i = i + 1`, and an arrow back to above the first diamond. While `i < n` is right too, only slower",
          ],
          [
            1,
            "Both ends: a divisor was found, so print closed. The loop ran out, so print open. Yes and no at both diamonds",
          ],
          [
            1,
            `${yes}: 2 to ${top} leave a remainder, and ${top + 1} times ${top + 1} is ${(top + 1) ** 2}, so it is open. ${no}: ${divisor} divides it, so it is closed`,
          ],
        ],
        figure: {
          label:
            "The flowchart of the prime test. In this problem, prime means open and not prime means closed.",
          draw: prime,
        },
      };
    },
    (rand) => {
      const [a, b] = rand.of([
        [420, 270],
        [360, 210],
        [500, 320],
      ]);
      const { rounds, gcd: side } = euclid(a, b);
      return {
        ask: `A floor of $a$ by $b$ centimetres gets square tiles, as large as possible, and no tile may be cut. Write an algorithm and draw a flowchart that finds the side of a tile. Trace it for ${a} and ${b}.`,
        guide: [
          [
            2,
            "The side is the greatest common divisor. The steps: 1. Start. 2. Read `a`, `b`. 3. If `b` is 0, go to step 7. 4. `r = a % b`. 5. `a = b`, then `b = r`. 6. Go to step 3. 7. Print `a`. 8. Stop",
          ],
          [
            1,
            "The flowchart with one diamond, yes and no, and the arrow that goes back to it",
          ],
          [
            1,
            `${rounds.map(([x, y, r]) => `${x} % ${y} = ${r}`).join(", ")}. So the tiles have ${side} cm`,
          ],
        ],
        figure: {
          label:
            "The flowchart for the greatest common divisor, with the question whether b is not zero, and the three steps in the loop.",
          draw: gcd,
        },
      };
    },
  ],
  past: {
    test: [
      "503bd8ba-34cd-450a-95a6-a03642f5d20d",
      "7e126a91-4b3f-4a08-9836-a630198e9cf8",
    ],
    final: [
      "ee41496c-0faa-425a-95de-b96cdcaa1a92",
      "b5d372a1-95a8-4a14-b5a8-a477c18aba0a",
    ],
  },
};
export default lesson;
