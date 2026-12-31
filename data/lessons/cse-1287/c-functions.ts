import { arrow, box, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { code, hot, listing, on, program, way } from "./parts-cse1287-c";

/** The variables of main on top, those of the function below them. */
const memory = (
  names: [string, string],
  inside: [string, string],
  { a, b, x, y }: { a: Draw; b: Draw; x: Draw; y: Draw },
): Draw => [
  text(70, 78, "main", { part: "main" }),
  path("M140 0h500v136h-500z", { part: "main" }),
  text(265, 28, names[0], { part: "main" }),
  text(515, 28, names[1], { part: "main" }),
  a,
  b,
  text(70, 316, "swap", { part: "swap" }),
  path("M140 248h500v136h-500z", { part: "swap" }),
  text(265, 356, inside[0], { part: "swap" }),
  text(515, 356, inside[1], { part: "swap" }),
  x,
  y,
];
const top = (x: number, value: string, look = {}) =>
  box(x, 54, 130, 60, value, look);
const low = (x: number, value: string, look = {}) =>
  box(x, 270, 130, 60, value, look);

const byValue = memory(["a", "b"], ["x", "y"], {
  a: top(200, "5", { part: "main" }),
  b: top(450, "8", { part: "main" }),
  x: [low(200, "5", on("start")), low(200, "8", on("done", hot))],
  y: [low(450, "8", on("start")), low(450, "5", on("done", hot))],
});
const byAddress = memory(["a, at 1000", "b, at 1004"], ["p", "q"], {
  a: [top(200, "5", on("start")), top(200, "8", on("done", hot))],
  b: [top(450, "8", on("start")), top(450, "5", on("done", hot))],
  x: low(200, "1000", { part: "swap" }),
  y: low(450, "1004", { part: "swap" }),
});

const lesson: Lesson = {
  id: "c-functions",
  course: "CSE 1287",
  title: "Functions, and what a call can change",
  topics: ["Function and its Calling procedure"],
  asked:
    "All ten finals from 2014 to 2024 asked for it, for 2 to 5 marks a part. Call by value and by reference, local and global variables, prototypes, and the output of a small program come most often.",
  recap: "write",
  stages: {
    machine: {
      label:
        "A box called area. Two numbers go in, 3 and 4. One number comes out, 12.",
      draw: [
        text(80, 130, "3", { part: "in" }),
        arrow(110, 130, 226, 160, { part: "in" }),
        text(80, 270, "4", { part: "in" }),
        arrow(110, 270, 226, 240, { part: "in" }),
        box(230, 110, 220, 180, ["area", "w * h"], { part: "body" }),
        arrow(450, 200, 560, 200, { part: "out", tone: "action" }),
        text(600, 200, "12", { part: "out", tone: "action" }),
        text(80, 330, "arguments", { part: "in", small: true }),
        text(600, 250, "return", { part: "out", small: true, tone: "action" }),
      ],
    },
    header: {
      label:
        "The first line of a function: float, area, and in brackets float w and float h. These are the return type, the name and the parameters.",
      draw: [
        box(14, 130, 110, 66, "float", { part: "type" }),
        text(90, 230, "return type", { part: "type", small: true }),
        text(180, 163, "area", { part: "name" }),
        text(180, 90, "name", { part: "name", small: true }),
        text(238, 163, "("),
        box(256, 130, 160, 66, "float w", { part: "params", tone: "action" }),
        text(426, 172, ","),
        box(442, 130, 160, 66, "float h", { part: "params", tone: "action" }),
        text(616, 163, ")"),
        text(430, 230, "parameters", {
          part: "params",
          small: true,
          tone: "action",
        }),
      ],
    },
    call: {
      label:
        "A program with the prototype of area on top, then main with the call area of 3 and 4, and below it the definition of area. An arrow leads from the call to the definition, and another one brings the result back.",
      draw: [
        program(
          90,
          14,
          [
            "float area(float w, float h);",
            "int main() {",
            "    s = area(3, 4);",
            "}",
            "float area(float w, float h) {",
            "    return w * h;",
            "}",
          ],
          60,
        ),
        way(
          [
            [116, 134],
            [40, 134],
            [40, 254],
            [82, 254],
          ],
          { part: "go", tone: "action" },
        ),
        way(
          [
            [330, 314],
            [560, 314],
            [560, 134],
            [350, 134],
          ],
          { part: "back", tone: "action" },
        ),
        text(610, 224, "12", { part: "back", tone: "action" }),
        text(590, 14, "prototype", { part: "l1", small: true }),
      ],
    },
    value: {
      label:
        "Memory with two frames. In main, a is 5 and b is 8. In swap, x and y got copies of them. After the swap, x is 8 and y is 5, but a and b are still 5 and 8.",
      draw: [
        byValue,
        [265, 515].map((x) => arrow(x, 114, x, 264, on("copy", hot))),
        text(390, 192, "copies", on("copy", hot)),
        text(390, 192, "not changed", on("same", hot)),
      ],
    },
    address: {
      label:
        "Memory with two frames. In main, a at address 1000 is 5, and b at 1004 is 8. In swap, p holds 1000 and points to a, and q holds 1004 and points to b. After the swap, a is 8 and b is 5.",
      draw: [
        byAddress,
        [265, 515].map((x) =>
          arrow(x, 268, x, 118, { part: "point", tone: "action" }),
        ),
      ],
    },
    swap: {
      steps: code(
        "void swap(int *p, int *q) {",
        "  int t = *p;",
        "  *p = *q;",
        "  *q = t;",
        "}",
        "swap(&a, &b);",
      ),
    },
    versus: {
      head: ["", "By value", "By reference"],
      rows: [
        ["Gets", "a copy", "the address"],
        ["Call", "`f(a)`", "`f(&a)`"],
        ["Parameter", "`int x`", "`int *p`"],
        ["Changes `a`?", "no", "yes"],
        ["Known from", "`printf`", "`scanf`"],
      ],
    },
    count: {
      steps: code(
        "int total = 0;",
        "void count() {",
        "  int k = 0;",
        "  static int n = 0;",
        "  k++; n++; total++;",
        "}",
      ),
    },
    calls: {
      head: ["After call", "`k`", "`n`", "`total`"],
      rows: [
        ["1", "1", "1", "1"],
        ["2", "1", "2", "2"],
        ["3", "1", "3", "3"],
      ],
    },
    places: {
      label:
        "Memory in two parts. The local k is on the stack, and it is only there during the call. The static n and the global total lie in a fixed place and stay until the program ends.",
      draw: [
        path("M20 60h280v280h-280z", { part: "k" }),
        text(160, 30, "stack", { part: "k" }),
        box(80, 160, 160, 70, "k", { part: "k", dashed: true }),
        text(160, 268, "local", { part: "k", small: true }),
        text(160, 300, "during the call", { part: "k", small: true }),
        path("M370 60h290v280h-290z", { part: "n total" }),
        text(515, 30, "fixed place", { part: "n total" }),
        box(435, 90, 160, 70, "n", { part: "n", tone: "action" }),
        text(515, 188, "static, for count", {
          part: "n",
          small: true,
          tone: "action",
        }),
        box(435, 216, 160, 70, "total", { part: "total" }),
        text(515, 314, "global, for all", { part: "total", small: true }),
      ],
    },
    storage: {
      head: ["Storage class", "Lives", "Starts with"],
      rows: [
        ["`auto`: each local", "during its block", "any old value"],
        ["`register`", "the same, asks for a CPU register", "any old value"],
        ["`static`", "the whole program", "0"],
        ["`extern`", "global, defined elsewhere", "0"],
      ],
    },
    write: {
      steps: [
        "`type name(type p, type q) { ... }`",
        "Prototype: the first line and a `;`, above `main`",
        "Argument: value in the call. Parameter: variable that gets it",
        "By value: a copy, the original is safe",
        "By reference: `&a` in the call, `*p` inside",
        "Local: in its block. Global: everywhere",
        "`static`: local, but keeps its value",
      ],
    },
  },
  scenes: [
    {
      id: "machine",
      title: "A small machine",
      lines: [
        {
          say: "A function is a piece of program with a name. You give it values, and it gives one back.",
          text: "A **function** is a piece of program with a name. You give it values, and it gives one back.",
          cue: "machine:in,body,out",
        },
        {
          say: "You write it once and use it often. The program gets shorter, and each part can be tested alone.",
          cue: "machine:body",
        },
        {
          say: "Its first line says three things: the type of the result, the name, and the parameters with their types.",
          cue: "header:type,name,params",
        },
        {
          say: "Each parameter has its own type, and a comma stands between them. A function that gives nothing back is void.",
          text: "Each parameter has its own type, and a comma stands between them. A function that gives nothing back is `void`.",
          cue: "header:params",
        },
        {
          say: "Functions like printf come with C, in a library. Others you define yourself. In C, no two of them can have the same name.",
          text: "Functions like `printf` come with C, in a **library**. Others you define yourself. In C, no two of them can have the same name.",
          cue: "machine:body",
        },
      ],
    },
    {
      id: "call",
      title: "Call and return",
      lines: [
        {
          say: "At the call, main stops. The arguments three and four go into the parameters w and h.",
          text: "At the call, `main` stops. The **arguments** 3 and 4 go into the **parameters** `w` and `h`.",
          cue: "call:l3,go,l5",
        },
        {
          say: "Then the body runs. Return ends the function and puts its value in the place of the call.",
          text: "Then the body runs. `return` ends the function and puts its value in the place of the call.",
          cue: "call:l6,back,l3",
        },
        {
          say: "The compiler reads from top to bottom. At the call, it has not seen the function yet.",
          cue: "call:l3,l5",
        },
        {
          say: "So write its first line above main, with a semicolon. This prototype lets the compiler check types and number of the arguments.",
          text: "So write its first line above `main`, with a semicolon. This **prototype** lets the compiler check types and number of the arguments.",
          cue: "call:l1",
        },
      ],
      stop: {
        question:
          "In `s = area(3, 4);` and `float area(float w, float h)`, what are 3 and `w`?",
        say: "Area is called with three and four, and it has w and h in its first line. What are three and w?",
        choices: [
          "3 is a parameter, `w` is an argument",
          "3 is a return value, `w` is a prototype",
          "3 is an argument, `w` is a parameter",
          "Both are global variables",
        ],
        answer: 2,
        because:
          "The value in the call is the argument, also called actual argument. The variable that receives it is the parameter, or formal argument.",
      },
    },
    {
      id: "change",
      title: "Can it change my variable?",
      lines: [
        {
          say: "Here is the question that exams love. A function shall swap a and b. Does it work?",
          cue: "value:main,swap,start",
        },
        {
          say: "C passes values. The function gets copies of five and eight, in variables of its own.",
          text: "C passes values. The function gets **copies** of 5 and 8, in variables of its own.",
          cue: "value:main,swap,start,copy",
        },
        {
          say: "It swaps the copies. But a and b in main stay as they were. This is call by value.",
          text: "It swaps the copies. But `a` and `b` in `main` stay as they were. This is **call by value**.",
          cue: "value:main,swap,done,same",
        },
        {
          say: "Now pass the addresses instead. Then p and q point to the real a and b.",
          text: "Now pass the **addresses** instead. Then `p` and `q` point to the real `a` and `b`.",
          cue: "address:main,swap,start,point",
          formula: "\\texttt{swap(\\&a, \\&b);}",
        },
        {
          say: "What the function writes through them lands in main. Now a is eight and b is five. This is call by reference.",
          text: "What the function writes through them lands in `main`. Now `a` is 8 and `b` is 5. This is **call by reference**.",
          cue: "address:main,swap,done,point",
        },
        {
          say: "In the code, a star in front of p means: the variable that p points to.",
          text: "In the code, `*p` means: the variable that `p` points to.",
          cue: "swap:6",
          formula: "",
        },
        {
          say: "You know this from scanf. It has to write into your variable, so you give it the address.",
          text: "You know this from `scanf`. It has to write into your variable, so you give it the address.",
          cue: "versus:5",
        },
      ],
      stop: {
        question:
          '`void add(int x) { x = x + 10; }` In `main`: `int n = 7; add(n); printf("%d", n);` What is printed?',
        say: "The function adds ten to its parameter. In main, n is seven and is passed to it. What is printed after the call?",
        choices: ["17", "10", "Nothing, it is an error", "7"],
        answer: 3,
        because:
          "`x` is a copy. It becomes 17 and disappears when the function ends. `n` never changes. With `int *x` and `add(&n)`, it would.",
      },
    },
    {
      id: "life",
      title: "Where a variable lives",
      lines: [
        {
          say: "A local variable is made inside a function. It is there during the call, and nobody else can see it.",
          text: "A **local** variable is made inside a function. It is there during the call, and nobody else can see it.",
          cue: "places:k",
        },
        {
          say: "A global one stands outside of all functions. It lives until the program ends, and every function below it can use it.",
          text: "A **global** one stands outside of all functions. It lives until the program ends, and every function below it can use it.",
          cue: "places:total",
        },
        {
          say: "Static is between the two. Only its function can use it, but it keeps its value for the next call.",
          text: "`static` is between the two. Only its function can use it, but it keeps its value for the next call.",
          cue: "places:n",
        },
        {
          say: "This function has all three of them, and adds one to each. Call it three times.",
          text: "This function has all three of them, and adds one to each. Call it 3 times.",
          cue: "count:6",
        },
        {
          say: "The local k starts again each time, so it is always one. The other two count to three.",
          text: "The local `k` starts again each time, so it is always 1. The other two count to 3.",
          cue: "calls:3",
        },
        {
          say: "Where a variable lives and for how long is its storage class. There are four of them.",
          text: "Where a variable lives and for how long is its **storage class**. There are four of them.",
          cue: "storage:4",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Say what a prototype is, and that the compiler needs it when the function stands below main.",
          text: "Say what a prototype is, and that the compiler needs it when the function stands below `main`.",
          cue: "write:3",
        },
        {
          say: "For value and reference, write swap twice, and draw the memory. The arrows are the answer.",
          cue: "address:main,swap,done,point",
        },
        {
          say: "Compare what is passed, whether the original changes, and how the call looks.",
          cue: "versus:5",
        },
        {
          say: "In an output question, look for static, and for a parameter with the name of a global variable. Inside, the parameter wins.",
          text: "In an output question, look for `static`, and for a parameter with the name of a global variable. Inside, the parameter wins.",
          cue: "write:7",
        },
      ],
    },
  ],
  practice: (rand) => {
    const a = rand.of([2, 3, 5]);
    const b = rand.of([4, 6, 9]);
    const plus = rand.of([1, 10]);
    const start = rand.of([1, 3, 4]);
    const by = rand.of([2, 5]);
    const calls = rand.of([3, 4]);
    const v = rand.of([4, 6, 7]);
    const times = rand.of([2, 3]);
    return [
      number(
        `What does this program print?${listing(`
#include <stdio.h>
void work(int x, int *p) {
  x = x + ${plus};
  *p = *p + x;
}
int main() {
  int a = ${a}, b = ${b};
  work(a, &b);
  printf("%d", a * 100 + b);
  return 0;
}`)}`,
        a * 100 + b + a + plus,
        "",
        `\`x\` is a copy and becomes ${a + plus}, but \`a\` stays ${a}. \`*p\` is \`b\` itself, so \`b\` = ${b} + ${a + plus} = ${b + a + plus}. That gives ${a} × 100 + ${b + a + plus} = ${a * 100 + b + a + plus}.`,
        0.1,
      ),
      number(
        `What does this program print?${listing(`
#include <stdio.h>
int next() {
  static int s = ${start};
  int k = 0;
  k = k + ${by};
  s = s + k;
  return s;
}
int main() {
  int i, r;
  for (i = 1; i <= ${calls}; i++)
    r = next();
  printf("%d", r);
  return 0;
}`)}`,
        start + by * calls,
        "",
        `\`k\` starts with 0 in every call, so it is always ${by}. \`s\` is \`static\`: it starts with ${start} only once and keeps its value. After ${calls} calls: ${start} + ${calls} × ${by} = ${start + by * calls}.`,
        0.5,
      ),
      number(
        `What does this program print?${listing(`
#include <stdio.h>
int v = ${v};
int change(int v) {
  v = v * ${times};
  return v;
}
int main() {
  int r = change(v);
  printf("%d", r + v);
  return 0;
}`)}`,
        v * times + v,
        "",
        `Inside \`change\`, \`v\` is the parameter, so the global \`v\` stays ${v}. The function returns ${v * times}, and ${v * times} + ${v} = ${v * times + v}.`,
        0.5,
      ),
      choice(
        rand,
        "Which first line of a function definition is right? It takes two decimal numbers and gives one back.",
        [
          "`float mean(float a, float b) {`",
          "`float mean(float a; float b) {`",
          "`mean float(float a, float b) {`",
          "`void mean(float a, float b) {`",
        ],
        "First the type of the result, then the name, then the parameters with commas between them. `void` would give nothing back.",
      ),
      sort(
        rand,
        "Local, `static` or global? All three variables are used in a function `count`.",
        {
          "Plain local": [
            "Made anew in each call",
            "Holds any old value if you don't set it",
          ],
          "`static` in `count`": ["Keeps its value, but only `count` sees it"],
          Global: ["Stands outside of all functions", "`main` can use it too"],
        },
        "A plain local variable lives during one call. `static` changes how long it lives, but not who can see it.",
      ),
      order(
        rand,
        "`s = area(3, 4);` Put in order what happens.",
        [
          "3 and 4 are copied into `w` and `h`",
          "The body of `area` works out 12",
          "`return` ends the function",
          "`s` gets the value 12",
        ],
        "The copies come first, because the body needs them. The value is stored in `s` only after the function has ended.",
      ),
      choice(
        rand,
        "A function `next()` uses `count++`. The line `int count = 0;` stands outside of all functions, but below `next`. What happens?",
        [
          "It is not compiled: `count` is not known there yet",
          "It works, because global variables are known everywhere",
          "`next` makes a local variable `count` by itself",
          "It works, but `count` starts with an old value",
        ],
        "The compiler reads from top to bottom. A global variable is known only from its own line on. Move it above the function.",
      ),
    ];
  },
  written: [
    (rand) => {
      const a = rand.of([12, 40, 65]);
      return {
        ask: `Define call by value and call by reference. Show both with a function that shall add 5 to a variable \`n\` of \`main\`, where \`n\` starts with ${a}, and say what is printed.`,
        guide: [
          [
            1,
            "Call by value: the function gets a copy of the argument. What it does to the copy doesn't change the original",
          ],
          [
            1,
            "Call by reference: the function gets the address. Through the pointer it works with the original itself",
          ],
          [
            1,
            `Both functions${listing(`
#include <stdio.h>
void one(int x) {
  x = x + 5;
}
void two(int *p) {
  *p = *p + 5;
}`)}`,
          ],
          [
            1,
            `It prints \`${a} ${a + 5}\`. \`one\` changes only its copy, \`two\` changes \`n\`${listing(`
int main() {
  int n = ${a};
  one(n);
  printf("%d ", n);
  two(&n);
  printf("%d", n);
  return 0;
}`)}`,
          ],
        ],
        figure: {
          label: `In main, n at address 1000 is ${a}. The parameter x is a copy of it. The parameter p holds 1000 and points to n.`,
          draw: [
            text(340, 28, "n, at 1000"),
            box(275, 54, 130, 60, String(a)),
            text(70, 84, "main"),
            text(70, 300, "called"),
            box(130, 270, 130, 60, String(a)),
            text(195, 356, "x, a copy"),
            box(430, 270, 130, 60, "1000", hot),
            text(495, 356, "p", hot),
            arrow(480, 266, 398, 120, hot),
          ],
        },
      };
    },
    (rand) => {
      const base = rand.of([2, 3, 5]);
      const n = rand.of([3, 4]);
      return {
        ask: `What is a function prototype, and why is it needed? Write a function \`power\` that finds $b^n$ with a loop, for a whole number $n \\ge 0$. Call it from \`main\` for $${base}^${n}$.`,
        guide: [
          [
            1,
            "A prototype is the first line of the function with a semicolon: return type, name, types of the parameters",
          ],
          [
            1,
            "It stands above the first call. So the compiler knows the function before its definition, and can check number and types of the arguments",
          ],
          [
            1,
            `The prototype and the call. It prints \`${base ** n}\`${listing(`
#include <stdio.h>
int power(int b, int n);
int main() {
  printf("%d", power(${base}, ${n}));
  return 0;
}`)}`,
          ],
          [
            2,
            `The definition: multiply \`n\` times, starting with 1${listing(`
int power(int b, int n) {
  int i, r = 1;
  for (i = 1; i <= n; i++)
    r = r * b;
  return r;
}`)}`,
          ],
        ],
      };
    },
  ],
  past: {
    test: [
      "45dad7ff-6758-4af9-8bef-4094032b8566",
      "52dc376a-1132-4ea4-b1c8-aa3cb55f7fd6",
      "0593f86a-4f28-4137-8cd4-449ce060ac67",
    ],
    final: [
      "c817b0a3-d9da-4794-929c-9a277d636a5a",
      "cc86e1c8-dc91-4fef-9a1e-83d6e16da432",
      "e2b721c5-f96d-4c80-b91c-b64e95ea5e3e",
      "7b8359f3-c2b2-4b1f-97a6-2f76862dfed0",
      "25756cb0-b5bf-4779-a4b3-2c9943be783d",
      "d2bcd7de-808e-4194-80a9-b475ba17d371",
    ],
  },
};
export default lesson;
