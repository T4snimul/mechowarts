import { arrow, box, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { code, hot, listing, on, row } from "./parts-cse1287-c";

const series = ["0", "1", "1", "2", "3", "5", "8", "13"];

/** The names a, b and the sum, above three neighbours of the series. */
const three = (from: number, part: string): Draw => {
  const x = (i: number) => 36 + (from + i) * 76 + 38;
  return [
    text(x(0), 116, "a", on(part, hot)),
    text(x(1), 116, "b", on(part, hot)),
    path(
      `M${x(0)} 244C${x(0) + 20} 310 ${x(2) - 30} 310 ${x(2) - 6} 248m-14 6l14 -6l5 14M${x(1)} 244C${x(1) + 8} 290 ${x(2) - 30} 300 ${x(2) - 6} 248`,
      on(part, hot),
    ),
    text(x(1), 326, "a + b", on(part, hot)),
  ];
};

const lesson: Lesson = {
  id: "c-loop-problems",
  course: "CSE 1287",
  title: "Loop programs: digits, primes, Fibonacci, binary",
  topics: ["Loops"],
  asked:
    "The finals of 2014, 2015, 2022 and 2023 asked for a whole program of this kind, for 4 to 6 marks: primes, Fibonacci, palindrome, Armstrong or binary numbers. Class tests of 2020 and 2023 gave 5 and 10 marks.",
  recap: "write",
  stages: {
    split: {
      label:
        "The number 472 is split. Divided by 10 without the rest, it gives 47. The rest is the last digit, 2.",
      draw: [
        box(250, 20, 180, 70, "472", { part: "n" }),
        arrow(300, 94, 200, 186, { part: "rest" }),
        text(150, 136, "n / 10", { part: "rest" }),
        box(110, 190, 170, 70, "47", { part: "rest" }),
        arrow(400, 94, 478, 186, { part: "digit", tone: "action" }),
        text(536, 136, "n % 10", { part: "digit", tone: "action" }),
        box(436, 190, 90, 70, "2", { part: "digit", tone: "action" }),
        text(195, 300, "goes on", { part: "rest", small: true }),
        text(481, 300, "last digit", {
          part: "digit",
          small: true,
          tone: "action",
        }),
      ],
    },
    reverse: {
      steps: code(
        "while (n > 0) {",
        "  d = n % 10;",
        "  r = r * 10 + d;",
        "  n = n / 10;",
        "}",
      ),
    },
    trace: {
      head: ["`n`", "`d`", "`r = r * 10 + d`"],
      rows: [
        ["472", "2", "0 + 2 = 2"],
        ["47", "7", "20 + 7 = 27"],
        ["4", "4", "270 + 4 = 274"],
        ["0", "", "the end"],
      ],
    },
    uses: {
      head: ["", "In the loop", "After it"],
      rows: [
        ["Reverse", "`r = r*10 + d;`", "print `r`"],
        ["Palindrome", "the same", "`r == copy`"],
        ["Armstrong", "`s += d*d*d;`", "`s == copy`"],
        ["Digit sum", "`s += d;`", "print `s`"],
      ],
    },
    pairs: {
      label:
        "The divisors of 36 in a row: 2, 3, 4, 6, 9, 12, 18. Arcs join 2 with 18, 3 with 12 and 4 with 9. The 6 stands alone in the middle. It is enough to look at 2 to 6.",
      draw: [
        row(88, 190, 72, ["2", "3", "4", "6", "9", "12", "18"], {
          part: "d",
          index: [],
          looks: { 3: { part: "d mid", tone: "action" } },
        }),
        [0, 1, 2].map((i) =>
          path(
            `M${124 + i * 72} 182C${150 + i * 72} ${20 + i * 46} ${530 - i * 72} ${20 + i * 46} ${556 - i * 72} 182`,
            { part: "arcs", tone: "action" },
          ),
        ),
        path("M88 274v16h288v-16", { part: "half", tone: "action" }),
        text(232, 322, "i * i <= 36", { part: "half", tone: "action" }),
        text(508, 322, "no need", { part: "rest", tone: "soft" }),
      ],
    },
    prime: {
      steps: code(
        "prime = (n > 1);",
        "for (i = 2; i * i <= n; i++)",
        "  if (n % i == 0) {",
        "    prime = 0;",
        "    break;",
        "  }",
      ),
    },
    test: {
      head: ["`i`", "`i * i <= 29`", "`29 % i`"],
      rows: [
        ["2", "4, true", "1"],
        ["3", "9, true", "2"],
        ["4", "16, true", "1"],
        ["5", "25, true", "4"],
        ["6", "36, false", "end: 29 is prime"],
      ],
    },
    fib: {
      label:
        "The Fibonacci series 0, 1, 1, 2, 3, 5, 8, 13. The names a and b stand on two neighbours, and their sum is the next number. Then both names move one place to the right.",
      draw: [
        row(36, 170, 76, series, { part: "f", index: [] }),
        three(2, "now"),
        three(3, "later"),
      ],
    },
    slide: {
      steps: code(
        "for (i = 1; i <= n; i++) {",
        '  printf("%lld ", a);',
        "  next = a + b;",
        "  a = b;",
        "  b = next;",
        "}",
      ),
    },
    halve: {
      label:
        "13 is divided by 2 again and again. 13 gives 6 and the rest 1. 6 gives 3 and the rest 0. 3 gives 1 and the rest 1. 1 gives 0 and the rest 1. Read from the bottom up, the rests are 1101.",
      draw: [
        text(130, 20, "n", { part: "n" }),
        text(300, 20, "n / 2", { part: "n" }),
        text(470, 20, "n % 2", { part: "bits", tone: "action" }),
        [
          ["13", "6", "1"],
          ["6", "3", "0"],
          ["3", "1", "1"],
          ["1", "0", "1"],
        ].map(([n, half, bit], i) => [
          text(130, 86 + i * 62, n, { part: "n" }),
          text(300, 86 + i * 62, half, { part: "n" }),
          text(470, 86 + i * 62, bit, { part: "bits", tone: "action" }),
        ]),
        path("M96 52H510", { tone: "soft" }),
        arrow(540, 290, 540, 72, { part: "up", tone: "action" }),
        text(380, 368, "13 is 1101 in binary", { part: "up", tone: "action" }),
      ],
    },
    binary: {
      steps: code(
        "place = 1;",
        "while (n > 0) {",
        "  b = b + n % 2 * place;",
        "  place = place * 10;",
        "  n = n / 2;",
        "}",
      ),
    },
    back: {
      steps: code(
        "weight = 1;",
        "while (b > 0) {",
        "  n = n + b % 10 * weight;",
        "  weight = weight * 2;",
        "  b = b / 10;",
        "}",
      ),
    },
    write: {
      steps: [
        "`n % 10` last digit, `n / 10` the rest",
        "Keep a copy: `n` is 0 after the loop",
        "Prime: try `i` from 2 while `i * i <= n`",
        "1 is not prime",
        "Fibonacci: `next = a + b; a = b; b = next;`",
        "Binary: `% 2` and `/ 2`, places times 10",
      ],
    },
  },
  scenes: [
    {
      id: "digits",
      title: "Digit by digit",
      lines: [
        {
          say: "How do you get the last digit of a number? Divide by ten. The rest is the last digit, here two.",
          text: "How do you get the last digit of a number? Divide by 10. The rest is the last digit, here 2.",
          cue: "split:n,digit",
        },
        {
          say: "Both numbers are whole, so the division itself drops that digit. Forty seven is left, and you can do the same again.",
          text: "Both numbers are whole, so the division itself drops that digit. 47 is left, and you can do the same again.",
          cue: "split:n,rest",
        },
        {
          say: "To turn the number around, shift the result one place with times ten, and add the digit.",
          cue: "reverse:5",
        },
        {
          say: "Two becomes twenty seven, and then two hundred and seventy four. When n is zero, no digit is left.",
          text: "2 becomes 27, and then 274. When `n` is 0, no digit is left.",
          cue: "trace:4",
        },
        {
          say: "A palindrome is the same from both sides. But n is zero now. So keep a copy of it before the loop.",
          text: "A **palindrome** is the same from both sides. But `n` is 0 now. So keep a copy of it before the loop.",
          cue: "uses:2",
        },
        {
          say: "An Armstrong number with three digits is the sum of their cubes. Only the line in the middle changes.",
          text: "An **Armstrong number** with three digits is the sum of their cubes, like $371 = 27 + 343 + 1$. Only the line in the middle changes.",
          cue: "uses:4",
        },
      ],
      stop: {
        question:
          "Somebody reverses `n` in this loop and then writes `if (r == n)` to find palindromes. What happens for 121?",
        say: "Somebody reverses n in this loop, and then compares r with n to find palindromes. What happens for one hundred and twenty one?",
        choices: [
          "It says palindrome, and that is right",
          "The loop never ends",
          "It says no palindrome, because `n` is 0 now",
          "It says no palindrome, because `r` is 112",
        ],
        answer: 2,
        because:
          "`r` is 121, as it should be. But the loop divided `n` down to 0. Compare with a copy that was made before the loop.",
      },
    },
    {
      id: "primes",
      title: "Is it a prime?",
      lines: [
        {
          say: "A prime is above one, and only one and itself divide it. So try all numbers from two on, and look for a rest of zero.",
          text: "A **prime** is above 1, and only 1 and itself divide it. So try all numbers from 2 on, and look for a rest of 0.",
          cue: "prime:3",
        },
        {
          say: "How far do you have to go? Look at thirty six. Its divisors come in pairs. Two needs eighteen, three needs twelve.",
          text: "How far do you have to go? Look at 36. Its divisors come in pairs. 2 needs 18, 3 needs 12.",
          cue: "pairs:d,arcs",
        },
        {
          say: "One of each pair is never above the root, here six. So stop when i times i is larger than n.",
          text: "One of each pair is never above the root, here 6. So stop when `i * i` is larger than `n`.",
          cue: "pairs:d0,d1,d2,mid,half,rest",
        },
        {
          say: "For twenty nine, only two, three, four and five are tried. None of them divides it, so it is a prime.",
          text: "For 29, only 2, 3, 4 and 5 are tried. None of them divides it, so it is a prime.",
          cue: "test:5",
        },
        {
          say: "When one divides it, the answer is clear. Set prime to zero, and break. For all primes up to a hundred, put a loop over n around it.",
          text: "When one divides it, the answer is clear. Set `prime` to 0, and `break`. For all primes up to 100, put a loop over `n` around it.",
          cue: "prime:6",
        },
      ],
      stop: {
        question:
          "Which numbers do you have to try to show that 53 is a prime?",
        say: "Which numbers do you have to try to show that fifty three is a prime?",
        choices: ["2 to 52", "2 to 26", "2 to 8", "2 to 7"],
        answer: 3,
        because:
          "7 × 7 = 49 is still at most 53, but 8 × 8 = 64 is not. A divisor above 7 would need a partner below 8, and you have tried all of those.",
      },
    },
    {
      id: "fibonacci",
      title: "Fibonacci",
      lines: [
        {
          say: "The Fibonacci series starts with zero and one. Each number after that is the sum of the two before it.",
          text: "The **Fibonacci series** starts with 0 and 1. Each number after that is the sum of the two before it.",
          cue: "fib:f,now",
        },
        {
          say: "So you only need the last two of them, a and b. Add them, and then move both names one place on.",
          text: "So you only need the last two of them, `a` and `b`. Add them, and then move both names one place on.",
          cue: "fib:f,later",
        },
        {
          say: "Store the sum first. Then b moves into a, and the sum moves into b. In another order, a value is lost.",
          text: "Store the sum first. Then `b` moves into `a`, and the sum moves into `b`. In another order, a value is lost.",
          cue: "slide:6",
        },
        {
          say: "The numbers grow fast. The forty eighth is too large for an int, so take long long for fifty of them.",
          text: "The numbers grow fast. The 48th is too large for an `int`, so take `long long` for 50 of them.",
          cue: "slide:2",
        },
      ],
    },
    {
      id: "binary",
      title: "Decimal and binary",
      lines: [
        {
          say: "For binary, do the same as with the digits, but divide by two. Each rest is one bit.",
          cue: "halve:n,bits",
        },
        {
          say: "The first rest is the last bit. So thirteen, read from the bottom up, is one one zero one.",
          text: "The first rest is the last bit. So 13, read from the bottom up, is 1101.",
          cue: "halve:bits,up",
        },
        {
          say: "To store the bits in the right order, give each one a place that is worth ten times as much as the one before.",
          cue: "binary:6",
        },
        {
          say: "The way back is the same loop. Now ten cuts off a bit, and its weight doubles: one, two, four, eight.",
          text: "The way back is the same loop. Now 10 cuts off a bit, and its weight doubles: 1, 2, 4, 8.",
          cue: "back:6",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Rest and division by ten take a number apart. Keep a copy when you need the number later.",
          cue: "write:2",
        },
        {
          say: "For primes, start at two, and go on while i times i is at most n. One is not a prime.",
          text: "For primes, start at 2, and go on while `i * i` is at most `n`. 1 is not a prime.",
          cue: "write:4",
        },
        {
          say: "For Fibonacci, two variables and their sum are enough. For binary, divide by two.",
          cue: "write:6",
        },
        {
          say: "Then show that it works. Take a small number, and write the table of its rounds.",
          cue: "trace:4",
        },
      ],
    },
  ],
  practice: (rand) => {
    const n = rand.of([358, 527, 649, 836]);
    const digits = [...String(n)].map(Number);
    const p = rand.of([31, 47, 61, 97]);
    const root = Math.floor(Math.sqrt(p));
    const a = rand.of([1, 2, 3]);
    const b = rand.of([4, 5, 6]);
    const run = [a, b];
    while (run.length < 7) run.push(run.at(-1)! + run.at(-2)!);
    const d = rand.of([10, 18, 21, 25]);
    const strong = rand.of([153, 370, 407]);
    const cubes = [...String(strong)].map((one) => Number(one) ** 3);
    const bits = rand.of(["1010", "1101", "10011", "11010"]);
    return [
      number(
        `What does this program print?${listing(`
#include <stdio.h>
int main() {
  int n = ${n}, s = 0;
  while (n > 0) {
    s = s * 10 + n % 10;
    n = n / 10;
  }
  printf("%d", s);
  return 0;
}`)}`,
        Number(digits.toReversed().join("")),
        "",
        `The rests are ${digits.toReversed().join(", ")}. Each time, \`s\` moves one place to the left and takes the next digit. So ${n} comes out as ${digits.toReversed().join("")}.`,
        0.5,
      ),
      number(
        `The loop \`for (i = 2; i * i <= n; i++)\` looks for a divisor of the prime ${p}. How many values of \`i\` does it try?`,
        root - 1,
        "",
        `${root} × ${root} = ${root * root} is still at most ${p}, and ${root + 1} × ${root + 1} = ${(root + 1) ** 2} is not. So \`i\` runs from 2 to ${root}, and these are ${root - 1} values.`,
        0.5,
      ),
      number(
        `A series starts with ${a} and ${b}. Each number after that is the sum of the two before it. What is the 7th number?`,
        run[6],
        "",
        `The series is ${run.join(", ")}.`,
        0.5,
      ),
      number(
        `What does this program print?${listing(`
#include <stdio.h>
int main() {
  int n = ${d}, b = 0, place = 1;
  while (n > 0) {
    b = b + n % 2 * place;
    place = place * 10;
    n = n / 2;
  }
  printf("%d", b);
  return 0;
}`)}`,
        Number(d.toString(2)),
        "",
        `It writes ${d} in binary. The rests of the divisions by 2 are ${[...d.toString(2)].toReversed().join(", ")}, and the first one is the last digit. So ${d.toString(2)}.`,
        0.5,
      ),
      choice(
        rand,
        "Which of these is an Armstrong number: the sum of the cubes of its three digits?",
        [String(strong), "135", "317", "470"],
        `${cubes.join(" + ")} = ${strong}. For 135 the sum is 153, for 317 it is 371, and for 470 it is 407, so none of these gives itself.`,
      ),
      order(
        rand,
        "The program reads `n` and says whether it is a palindrome. Put the parts in order.",
        [
          "`copy = n; r = 0;`",
          "`while (n > 0) {`",
          "`r = r * 10 + n % 10;`",
          "`n = n / 10; }`",
          "`if (r == copy)`",
        ],
        "The copy has to be made while `n` still has its value. In the loop, the digit is taken before the division drops it.",
      ),
      number(
        `The binary number ${bits} is turned into a decimal number with \`n = n + b % 10 * weight;\` and weights of 1, 2, 4 and so on. What comes out?`,
        parseInt(bits, 2),
        "",
        `Take the bits from the right: ${[...bits]
          .toReversed()
          .map((bit, i) => `${bit} × ${2 ** i}`)
          .join(" + ")} = ${parseInt(bits, 2)}.`,
        0.5,
      ),
    ];
  },
  written: [
    (rand) => {
      const [low, high] = rand.of([
        [10, 40],
        [30, 60],
        [50, 80],
      ]);
      const primes = Array.from(
        { length: high - low + 1 },
        (_, i) => low + i,
      ).filter((n) => {
        for (let i = 2; i * i <= n; i++) if (n % i === 0) return false;
        return true;
      });
      return {
        ask: `Write a C program that prints all prime numbers between ${low} and ${high}. Explain how far you have to look for a divisor.`,
        guide: [
          [
            1,
            `One loop takes every number. A flag says that it is prime, until a divisor is found${listing(`
#include <stdio.h>
int main() {
  int n, i, prime;
  for (n = ${low}; n <= ${high}; n++) {
    prime = 1;`)}`,
          ],
          [
            2,
            `The inner loop tries the divisors from 2${listing(`
    for (i = 2; i * i <= n; i++)
      if (n % i == 0) {
        prime = 0;
        break;
      }`)}`,
          ],
          [
            1,
            `Print when no divisor was found${listing(`
    if (prime)
      printf("%d ", n);
  }
  return 0;
}`)}`,
          ],
          [
            1,
            "Divisors come in pairs, and one of each pair is at most $\\sqrt{n}$. So it is enough to try while `i * i <= n`",
          ],
          [1, `It prints \`${primes.join(" ")}\``],
        ],
      };
    },
    (rand) => {
      const n = rand.of([11, 14, 19, 22]);
      const rounds: string[] = [];
      for (let k = n; k > 0; k = Math.floor(k / 2))
        rounds.push(`${k} gives ${Math.floor(k / 2)}, rest ${k % 2}`);
      return {
        ask: `Write a C program that reads a whole number and prints it in binary. Show the steps for ${n}.`,
        guide: [
          [
            1,
            `Read the number. The result and the place start with 0 and 1${listing(`
#include <stdio.h>
int main() {
  long long b = 0, place = 1;
  int n;
  scanf("%d", &n);`)}`,
          ],
          [
            2,
            `Divide by 2 until 0 is left. Each rest goes to the next place on the left${listing(`
  while (n > 0) {
    b = b + n % 2 * place;
    place = place * 10;
    n = n / 2;
  }`)}`,
          ],
          [
            1,
            `Print it${listing(`
  printf("%lld", b);
  return 0;
}`)}`,
          ],
          [
            1,
            `${rounds.join("; ")}. From the last rest to the first: ${n.toString(2)}`,
          ],
        ],
      };
    },
  ],
  past: {
    test: [
      "1d8e4f52-52b2-47fd-8909-9aa5fcd3adb9",
      "c642ce78-5182-4859-8d4b-2205b00f6901",
    ],
    final: [
      "d96cb807-4d04-4566-a6ae-8dee4d5a7378",
      "dd6229bf-76bd-4f54-9bcb-0ba6eef0ef29",
      "d2788b8b-dd5e-489e-af9f-c22d7f42b401",
      "dd5e9dc8-ca81-4f7d-8777-089a13964b4c",
      "a54c04c9-1f16-4354-82c5-e7873552695e",
      "7105eef7-b748-4be0-b9fa-7b520ef53919",
    ],
  },
};
export default lesson;
