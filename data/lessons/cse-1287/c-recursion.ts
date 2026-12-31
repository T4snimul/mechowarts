import { arrow, box, circle, line, path, text } from "@/lib/lessons/draw";
import { choice, number, order } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { code, hot, listing, on, program } from "./parts-cse1287-c";

/** The calls of fact(4), one on top of the other. The first one is below. */
const calls: [n: number, waits: string, back: string][] = [
  [4, "4 * fact(3)", "4 * 6 = 24"],
  [3, "3 * fact(2)", "3 * 2 = 6"],
  [2, "2 * fact(1)", "2 * 1 = 2"],
  [1, "", "returns 1"],
];

/** The calls that f(4) makes: the number of each, its place and its parent. */
const tree: [x: number, y: number, n: number, px?: number, py?: number][] = [
  [340, 30, 4],
  [200, 130, 3, 340, 30],
  [510, 130, 2, 340, 30],
  [110, 230, 2, 200, 130],
  [290, 230, 1, 200, 130],
  [430, 230, 1, 510, 130],
  [590, 230, 0, 510, 130],
  [50, 330, 1, 110, 230],
  [170, 330, 0, 110, 230],
];

const lesson: Lesson = {
  id: "c-recursion",
  course: "CSE 1287",
  title: "Recursion and the call stack",
  topics: ["Recursion"],
  asked:
    "Eight of the ten finals from 2014 to 2024 asked for it, for 2 to 5 marks: define it, write factorial, sum or Fibonacci, say why the stack overflows, or find the output of a program.",
  recap: "write",
  stages: {
    stairs: {
      label:
        "A staircase down: 4 factorial is 4 times 3 factorial, that is 3 times 2 factorial, that is 2 times 1 factorial, and 1 factorial is 1. On the way back up, the values 1, 2 and 6 are filled in.",
      draw: [
        ["4! = 4 × 3!", "3! = 3 × 2!", "2! = 2 × 1!", "1! = 1"].map((one, i) =>
          text(20 + i * 130, 40 + i * 100, one, {
            at: "start",
            part: `s${i} ${i === 3 ? "base" : "down"}`,
            tone: i === 3 ? "action" : "ink",
          }),
        ),
        [0, 1, 2].map((i) => [
          path(
            `M${110 + i * 130} ${62 + i * 100}V${140 + i * 100}H${140 + i * 130}m-14 -7l14 7l-14 7`,
            { part: "down" },
          ),
          path(
            `M${240 + i * 130} ${118 + i * 100}V${40 + i * 100}H${200 + i * 130}m14 -7l-14 7l14 7`,
            { part: "up", tone: "action" },
          ),
          text(264 + i * 130, 76 + i * 100, ["6", "2", "1"][i], {
            part: "up",
            tone: "action",
          }),
        ]),
      ],
    },
    code: {
      steps: code(
        "int fact(int n) {",
        "  if (n <= 1)",
        "    return 1;",
        "  return n * fact(n - 1);",
        "}",
      ),
    },
    stack: {
      label:
        "The stack while fact of 4 runs. Below lies main, on it fact(4), fact(3), fact(2) and fact(1). Each waits for the one above it. fact(1) returns 1, then fact(2) returns 2, fact(3) returns 6 and fact(4) returns 24.",
      draw: [
        path("M50 20V400H310V20", { tone: "soft" }),
        box(60, 332, 240, 58, "main", { part: "main" }),
        calls.map(([n, waits, back], i) => [
          box(60, 266 - i * 64, 240, 58, `fact(${n})`, {
            ...on(`f${n}`),
            tone: n === 1 ? "action" : "ink",
          }),
          waits
            ? text(340, 296 - i * 64, waits, { at: "start", ...on(`w${n}`) })
            : [],
          text(340, 296 - i * 64, back, { at: "start", ...on(`r${n}`, hot) }),
        ]),
      ],
    },
    full: {
      label:
        "Without a base case, fact(2), fact(1), fact(0), fact(-1) and so on lie on top of each other, until they reach the end of the stack.",
      draw: [
        path("M210 40V400H470V40", { tone: "soft" }),
        ["fact(2)", "fact(1)", "fact(0)", "fact(-1)", "fact(-2)", ". . ."].map(
          (name, i) =>
            box(220, 340 - i * 54, 240, 50, name, {
              part: i > 1 ? "more" : "ok",
              tone: i > 1 ? "action" : "ink",
            }),
        ),
        line(150, 56, 530, 56, { part: "end", dashed: true }),
        text(340, 26, "stack is full", { part: "end" }),
        arrow(560, 380, 560, 90, { part: "more", tone: "action" }),
      ],
    },
    vee: {
      label:
        "The calls f(3), f(2), f(1), f(0) go down, and then back up. A print before the call gives 3 2 1 on the way down. A print after the call gives 1 2 3 on the way up.",
      draw: [
        [3, 2, 1].map((n, i) => [
          text(70 + i * 90, 50 + i * 90, `f(${n})`),
          arrow(98 + i * 90, 70 + i * 90, 130 + i * 90, 118 + i * 90, {
            part: "down",
          }),
          text(20 + i * 90, 102 + i * 90, String(n), {
            part: "down",
            tone: "action",
          }),
          arrow(550 - i * 90, 118 + i * 90, 582 - i * 90, 70 + i * 90, {
            part: "up",
          }),
          text(660 - i * 90, 102 + i * 90, String(n), {
            part: "up",
            tone: "action",
          }),
        ]),
        text(340, 320, "f(0)"),
        text(150, 392, "before: 3 2 1", { part: "down" }),
        text(530, 392, "after: 1 2 3", { part: "up" }),
      ],
    },
    static: {
      label:
        "A function with a static i that starts with 1. It prints i, and calls itself while plus plus i is below 4. All calls share one i, so 1, 2 and 3 are printed.",
      draw: [
        program(
          30,
          40,
          ["static int i = 1;", 'printf("%d", i);', "if (++i < 4)", "    f();"],
          64,
        ),
        ["f()", "f()", "f()"].map((one, i) =>
          box(400, 230 - i * 62, 110, 56, one, { part: "calls" }),
        ),
        box(570, 168, 80, 56, "i", { part: "i", tone: "action" }),
        [0, 1, 2].map((i) =>
          arrow(512, 258 - i * 62, 566, 214 - i * 18, {
            part: "i",
            tone: "action",
          }),
        ),
        text(200, 340, "prints 123", { part: "out", tone: "action" }),
        text(560, 340, "one i for all", { part: "i", small: true }),
      ],
    },
    fibCode: {
      steps: code(
        "int fib(int n) {",
        "  if (n <= 1)",
        "    return n;",
        "  return fib(n - 1)",
        "       + fib(n - 2);",
        "}",
      ),
    },
    tree: {
      label:
        "The tree of the calls for fib of 4. It calls fib of 3 and fib of 2. Fib of 3 calls 2 and 1, and each fib of 2 calls 1 and 0. These are nine calls, and fib of 2 is worked out twice.",
      draw: tree.map(([x, y, n, px, py], i) => [
        px !== undefined && py !== undefined
          ? line(
              px + (x - px) * 0.24,
              py + (y - py) * 0.3 + 4,
              x - (x - px) * 0.18,
              y - 30,
              { part: "all" },
            )
          : [],
        circle(x, y, 28, String(n), {
          part: n === 2 ? "all twice" : n < 2 ? "all base" : "all",
          tone: i === 2 || i === 3 ? "action" : "ink",
        }),
      ]),
    },
    write: {
      steps: [
        "Recursion: a function that calls itself",
        "Base case: ends without a new call",
        "Each step has to come closer to it",
        "Every call has its own variables",
        "No base case: stack overflow",
        "Factorial: `return n * fact(n - 1);`",
        "Sum: `return n + sum(n - 1);`",
        "Fibonacci: `return fib(n - 1) + fib(n - 2);`",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "The same problem, but smaller",
      lines: [
        {
          say: "Four factorial is four times three times two times one. But the last part is just three factorial.",
          text: "$4! = 4 \\cdot 3 \\cdot 2 \\cdot 1$. But the last part is just $3!$.",
          cue: "stairs:s0",
        },
        {
          say: "So the problem hides a smaller one of the same kind. And that one hides a smaller one again.",
          cue: "stairs:down",
        },
        {
          say: "At one, you know the answer without asking further. This is the base case.",
          text: "At $1!$, you know the answer without asking further. This is the **base case**.",
          cue: "stairs:base",
        },
        {
          say: "Then the answers go back up: one, two, six, and four times six is twenty four.",
          text: "Then the answers go back up: 1, 2, 6, and $4 \\cdot 6 = 24$.",
          cue: "stairs:up,s0",
        },
        {
          say: "In C, the function calls itself with n minus one. A function that calls itself is called recursive.",
          text: "In C, the function calls itself with `n - 1`. A function that calls itself is called **recursive**.",
          cue: "code:5",
        },
      ],
    },
    {
      id: "stack",
      title: "What happens in memory",
      lines: [
        {
          say: "Every call gets its own place in memory, with its own n. These places lie on each other like plates. This is the stack.",
          text: "Every call gets its own place in memory, with its own `n`. These places lie on each other like plates. This is the **stack**.",
          cue: "stack:main,f4,w4",
        },
        {
          say: "Fact of four can't finish. It waits for fact of three, which waits for fact of two.",
          text: "`fact(4)` can't finish. It waits for `fact(3)`, which waits for `fact(2)`.",
          cue: "stack:main,f4,w4,f3,w3,f2,w2",
        },
        {
          say: "Fact of one is the base case. It returns one at once, and its place is free again.",
          text: "`fact(1)` is the base case. It returns 1 at once, and its place is free again.",
          cue: "stack:main,f4,w4,f3,w3,f2,w2,f1,r1",
        },
        {
          say: "Now fact of two can finish. Two times one is two.",
          text: "Now `fact(2)` can finish. 2 times 1 is 2.",
          cue: "stack:main,f4,w4,f3,w3,f2,r2",
        },
        {
          say: "Then three times two is six, and four times six is twenty four. The last call that came is the first one to go.",
          text: "Then $3 \\cdot 2 = 6$, and $4 \\cdot 6 = 24$. The last call that came is the first one to go.",
          cue: "stack:main,f4,r4,f3,r3",
        },
      ],
      stop: {
        question:
          "`int f(int n) { if (n == 0) return 0; return n + f(n - 1); }` What does `f(4)` return?",
        say: "This function returns zero for zero. Otherwise it returns n plus the same for n minus one. What does it return for four?",
        choices: ["0", "24", "10", "4"],
        answer: 2,
        because:
          "4 + 3 + 2 + 1 + 0 = 10. The 0 of the base case is only the last part of the sum. The waiting calls add their own `n` on the way back.",
      },
    },
    {
      id: "overflow",
      title: "Without an end",
      lines: [
        {
          say: "Now forget the base case. Then fact of one calls fact of zero, and that calls minus one.",
          text: "Now forget the base case. Then `fact(1)` calls `fact(0)`, and that calls `fact(-1)`.",
          cue: "full:ok,more",
        },
        {
          say: "No call ever finishes, so no place gets free. But the stack has only a few megabytes.",
          cue: "full:ok,more,end",
        },
        {
          say: "When it is full, the program crashes. This is called stack overflow.",
          text: "When it is full, the program crashes. This is called **stack overflow**.",
          cue: "full:end",
        },
        {
          say: "It also happens when the steps jump over the base case, or when there are simply too many calls. A loop needs no stack for that.",
          cue: "full:ok,more,end",
        },
      ],
      stop: {
        question:
          "`int g(int n) { if (n == 0) return 0; return 1 + g(n - 2); }` Which call never ends by itself?",
        say: "This function stops at zero, and it goes down in steps of two. Which call never ends by itself?",
        choices: ["`g(7)`", "`g(8)`", "`g(0)`", "`g(100)`"],
        answer: 0,
        because:
          "7, 5, 3, 1, -1, -3: an odd number jumps over 0. The base case is there, but it is never reached. `if (n <= 0)` would catch it.",
      },
    },
    {
      id: "output",
      title: "Find the output",
      lines: [
        {
          say: "A print before the call works on the way down. So f of three prints three, two, one.",
          text: "A `printf` before the call works on the way down. So `f(3)` prints 3, 2, 1.",
          cue: "vee:down",
        },
        {
          say: "A print after the call has to wait. It works on the way back, so the smallest number comes first.",
          text: "A `printf` after the call has to wait. It works on the way back, so the smallest number comes first.",
          cue: "vee:up",
        },
        {
          say: "Exams also like a static variable here. It is made once, so all calls share it.",
          text: "Exams also like a `static` variable here. It is made once, so all calls share it.",
          cue: "static:l1,calls,i",
        },
        {
          say: "It grows to four, and then the question is false. So this prints one, two, three, and stops.",
          text: "It grows to 4, and `4 < 4` is false. So this prints `123` and stops.",
          cue: "static:l2,l3,l4,out",
        },
      ],
    },
    {
      id: "fibonacci",
      title: "Two calls in one",
      lines: [
        {
          say: "A Fibonacci number is the sum of the two before it. So the function calls itself twice, and it has two base cases.",
          text: "A Fibonacci number is the sum of the two before it. So the function calls itself twice, and it has two base cases, 0 and 1.",
          cue: "fibCode:6",
        },
        {
          say: "The calls form a tree. For four, there are nine of them, and the value for two is worked out twice.",
          text: "The calls form a tree. For 4, there are 9 of them, and `fib(2)` is worked out twice.",
          cue: "tree:twice",
        },
        {
          say: "So this program is short, but slow for large n. A loop with two variables is much faster.",
          text: "So this program is short, but slow for large `n`. A loop with two variables is much faster.",
          cue: "tree:all",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define it in one sentence, and name both parts: the base case, and the step that comes closer to it.",
          cue: "write:3",
        },
        {
          say: "For the overflow, draw the stack with calls that never finish.",
          cue: "full:ok,more,end",
        },
        {
          say: "Learn these three. Factorial, sum and Fibonacci differ only in the base case and in the last line.",
          cue: "write:8",
        },
        {
          say: "For an output, write one line for each call, down to the base case. Then go back up.",
          cue: "stairs:down,base,up",
        },
      ],
    },
  ],
  practice: (rand) => {
    const by = rand.of([3, 4]);
    const rounds = rand.of([3, 4, 5]);
    const from = by * rounds;
    const steps = Array.from({ length: rounds }, (_, i) => from - i * by);
    const base = rand.of([2, 3, 5]);
    const power = rand.of([3, 4]);
    const n = rand.of([3, 4]);
    const up = Array.from({ length: n }, (_, i) => i + 1);
    const s = rand.of([4, 5, 6]);
    const f = rand.of([5, 6, 7]);
    const odd = rand.of([5, 9, 11]);
    return [
      number(
        `What does this program print?${listing(`
#include <stdio.h>
int f(int n) {
  if (n <= 0)
    return 0;
  return n + f(n - ${by});
}
int main() {
  printf("%d", f(${from}));
  return 0;
}`)}`,
        steps.reduce((a, b) => a + b, 0),
        "",
        `The calls are for ${steps.join(", ")} and 0. So it is ${steps.join(" + ")} + 0 = ${steps.reduce((a, b) => a + b, 0)}.`,
        0.5,
      ),
      number(
        `What does this program print?${listing(`
#include <stdio.h>
int f(int a, int b) {
  if (b == 0)
    return 1;
  return a * f(a, b - 1);
}
int main() {
  printf("%d", f(${base}, ${power}));
  return 0;
}`)}`,
        base ** power,
        "",
        `Each call multiplies by ${base}, and that happens ${power} times until \`b\` is 0. So $${base}^${power} = ${base ** power}$. If the base case returned 0, the whole product would be 0.`,
        0.5,
      ),
      number(
        `What does this program print?${listing(`
#include <stdio.h>
void f() {
  static int i = ${s};
  printf("%d", i);
  i = i - 1;
  if (i > 1)
    f();
}
int main() {
  f();
  return 0;
}`)}`,
        Number(Array.from({ length: s - 1 }, (_, i) => s - i).join("")),
        "",
        `All calls share the same \`i\`. It is printed as ${Array.from({ length: s - 1 }, (_, i) => s - i).join(", ")}. After the 2, it becomes 1, and 1 > 1 is false.`,
        0.01,
      ),
      choice(
        rand,
        `What does \`show(${n})\` print?${listing(`
void show(int n) {
  if (n == 0)
    return;
  show(n - 1);
  printf("%d ", n);
}`)}`,
        [
          `\`${up.join(" ")}\``,
          `\`${up.toReversed().join(" ")}\``,
          `\`0 ${up.join(" ")}\``,
          `\`${n}\``,
        ],
        `The \`printf\` stands behind the call. So \`show(${n})\` has to wait until \`show(${n - 1})\` is done, and 1 is printed first. For 0, it returns before the \`printf\`.`,
      ),
      number(
        `\`fact\` returns 1 for \`n <= 1\` and \`n * fact(n - 1)\` for all others. \`main\` calls \`fact(${f})\`. How many calls of \`fact\` lie on the stack at most?`,
        f,
        "calls",
        `\`fact(${f})\` is still waiting while \`fact(${f - 1})\` runs, and so on down to \`fact(1)\`. These are ${f} calls. Then they finish one after the other.`,
        0.5,
      ),
      choice(
        rand,
        `\`int f(int n) { if (n == 1) return 1; return n + f(n - 2); }\` Which call ends in a stack overflow?`,
        [`\`f(${odd + 1})\``, `\`f(${odd})\``, "`f(1)`", `\`f(${odd + 2})\``],
        `${odd + 1} is even, so the steps go ${odd + 1}, ${odd - 1}, and at last 2, 0, -2. They jump over 1, and the base case is never reached.`,
      ),
      order(
        rand,
        "`main` calls `fact(3)`. Put in order what happens.",
        [
          "`fact(3)` calls `fact(2)` and waits",
          "`fact(2)` calls `fact(1)` and waits",
          "`fact(1)` returns 1",
          "`fact(2)` returns 2",
          "`fact(3)` returns 6",
        ],
        "The last call on the stack finishes first. Only then can the one below it multiply.",
      ),
    ];
  },
  written: [
    (rand) => {
      const n = rand.of([427, 385, 936]);
      const digits = [...String(n)].map(Number);
      const sum = digits.reduce((a, b) => a + b, 0);
      return {
        ask: `Define recursion. Write a C program with a recursive function that adds the digits of a whole number. Show the calls for ${n}.`,
        guide: [
          [
            1,
            "Recursion: a function calls itself for a smaller part of the problem, until a base case ends it",
          ],
          [
            2,
            `The function. No digit left is the base case. Otherwise: the last digit, plus the sum of the rest${listing(`
#include <stdio.h>
int digits(int n) {
  if (n == 0)
    return 0;
  return n % 10 + digits(n / 10);
}`)}`,
          ],
          [
            1,
            `The call in \`main\`. For ${n} it prints \`${sum}\`${listing(`
int main() {
  int n;
  scanf("%d", &n);
  printf("%d", digits(n));
  return 0;
}`)}`,
          ],
          [
            1,
            `\`digits(${n})\` waits with ${digits[2]}, \`digits(${Math.floor(n / 10)})\` with ${digits[1]}, \`digits(${digits[0]})\` with ${digits[0]}, and \`digits(0)\` returns 0. Back up: ${digits[0]}, ${digits[0] + digits[1]}, ${sum}`,
          ],
        ],
      };
    },
    () => ({
      ask: "What is the base case of a recursion? Explain with an example why a stack overflow can happen, and how to avoid it.",
      guide: [
        [
          1,
          "The base case is the case with a known answer. The function returns there without calling itself again",
        ],
        [
          1,
          "Every call puts its parameters, its local variables and the place to return to on the stack. They stay until the call has finished",
        ],
        [
          1,
          `Example without a base case: no call can finish, so the stack fills up and the program crashes${listing(`
int fact(int n) {
  return n * fact(n - 1);
}`)}`,
        ],
        [
          1,
          "Avoid it with a base case that every call reaches, such as `if (n <= 1) return 1;`, and take a loop when there would be too many calls",
        ],
      ],
      figure: {
        label:
          "Calls of fact on top of each other, from fact(2) to fact(-1) and on, until they reach the end of the stack.",
        draw: [
          path("M210 40V400H470V40"),
          ["fact(2)", "fact(1)", "fact(0)", "fact(-1)", ". . ."].map(
            (name, i) => box(220, 336 - i * 62, 240, 56, name),
          ),
          line(150, 56, 530, 56, { dashed: true }),
          text(340, 26, "stack is full"),
        ],
      },
    }),
  ],
  past: {
    test: [
      "136a3ac5-056a-4506-b558-363577a0e1ef",
      "53979b6c-4aef-4079-9b03-0aee8a2931b8",
    ],
    final: [
      "4cc7f686-6f6b-4c2f-a681-7eac9bb4c1a9",
      "8ac5ffeb-2488-4e04-97fc-95a6943a5603",
      "7af6a80b-5557-4caf-994b-f9257855d5e7",
      "c024b6ee-9953-4e6d-89cb-5c5511bdb3d7",
      "ad8d3aae-e4d0-4e3a-82d4-0b996cee68b8",
      "aa920034-638b-49f3-8c28-de91d1fc9223",
    ],
  },
};
export default lesson;
