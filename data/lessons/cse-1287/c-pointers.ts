import { arrow, box, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { code, hot, listing, on, row } from "./parts-cse1287-c";

const values = [10, 20, 30, 40, 50];

/** The array 10 to 50 in memory, with its addresses. */
const cells = (y: number, part = "a"): Draw => [
  row(90, y, 100, values.map(String), { part }),
  values.map((_, i) =>
    text(140 + i * 100, y - 26, String(1000 + 4 * i), {
      small: true,
      part: "at",
    }),
  ),
];

const lesson: Lesson = {
  id: "c-pointers",
  course: "CSE 1287",
  title: "Pointers",
  topics: ["Arrays and pointer"],
  asked:
    "Nine of the ten finals from 2014 to 2024 asked for pointers, for 2 to 6 marks: define them, find the output of a program with stars, compare them with arrays, or say what malloc and a null pointer are for.",
  recap: "write",
  stages: {
    boxes: {
      label:
        "Two boxes in memory. x lies at address 1000 and holds 5. p lies at address 2000 and holds 1000. An arrow leads from p to x.",
      draw: [
        text(165, 92, "x", { part: "x" }),
        box(90, 120, 150, 70, "5", { part: "x value" }),
        text(165, 218, "at 1000", { part: "x at", small: true }),
        text(505, 92, "p", { part: "p" }),
        box(430, 120, 150, 70, "1000", { part: "p", tone: "action" }),
        text(505, 218, "at 2000", { part: "p", small: true }),
        arrow(426, 155, 246, 155, { part: "point", tone: "action" }),
        text(336, 126, "*p", { part: "point", tone: "action" }),
      ],
    },
    signs: {
      head: ["Write", "Say", "Here"],
      rows: [
        ["`&x`", "address of `x`", "1000"],
        ["`p`", "what `p` holds", "1000"],
        ["`*p`", "value at that address", "5"],
        ["`&p`", "address of `p` itself", "2000"],
      ],
    },
    store: {
      label:
        "p points to x. The line star p equals 9 changes x from 5 to 9. The line y equals star p copies the 9 into y, which is a box of its own.",
      draw: [
        text(125, 72, "x", { part: "x" }),
        box(60, 100, 130, 66, "5", on("old")),
        box(60, 100, 130, 66, "9", on("new", hot)),
        text(385, 72, "p", { part: "p" }),
        box(320, 100, 130, 66, "1000", { part: "p" }),
        arrow(316, 133, 196, 133, { part: "p", tone: "action" }),
        text(585, 72, "y", on("y")),
        box(520, 100, 130, 66, "9", on("y")),
        text(340, 250, "*p = 9;", on("new", hot)),
        text(340, 310, "y = *p;", on("y")),
        text(340, 250, "int *p = &x;", on("old")),
      ],
    },
    walk: {
      label:
        "The array 10, 20, 30, 40, 50 at the addresses 1000 to 1016. p points to the first value and p plus 2 to the third. Star of p plus 2 is 30, but star p plus 2 is 10 plus 2, that is 12.",
      draw: [
        cells(80),
        text(140, 280, "p", { part: "p" }),
        arrow(140, 256, 140, 190, { part: "p" }),
        text(340, 280, "p + 2", { part: "two", tone: "action" }),
        arrow(340, 256, 340, 190, { part: "two", tone: "action" }),
        text(200, 350, "*(p + 2) = 30", on("in", hot)),
        text(500, 350, "*p + 2 = 12", on("out")),
      ],
    },
    rules: {
      head: ["Allowed", "Not allowed"],
      rows: [
        ["`p + 3`, `p - 1`", "`p * 2`, `p / 2`"],
        ["`p++`, `p--`", "`a++` for an array `a`"],
        ["`p - q` in one array", "`p + q`"],
        ["`p < q`, `p == NULL`", "`&5`, address of a number"],
      ],
    },
    loop: {
      steps: code(
        "int *p, max = a[0];",
        "for (p = a; p < a + n; p++)",
        "  if (*p > max)",
        "    max = *p;",
      ),
    },
    versus: {
      head: ["", "Array `a`", "Pointer `p`"],
      rows: [
        ["Holds", "the values", "one address"],
        ["Can move?", "no", "yes, `p++`"],
        ["Memory", "all its values", "4 or 8 bytes"],
        ["`a[2]`", "`*(a + 2)`", "`*(p + 2)`"],
      ],
    },
    chain: {
      label:
        "Three boxes. q holds the address of p, and p holds the address of x. x is 5. Two arrows lead from q to p and from p to x.",
      draw: [
        text(105, 122, "x", { part: "x" }),
        box(40, 150, 130, 66, "5", { part: "x" }),
        text(105, 242, "at 1000", { part: "x", small: true }),
        text(340, 122, "p", { part: "p" }),
        box(275, 150, 130, 66, "1000", { part: "p" }),
        text(340, 242, "at 2000", { part: "p", small: true }),
        text(575, 122, "q", { part: "q", tone: "action" }),
        box(510, 150, 130, 66, "2000", { part: "q", tone: "action" }),
        arrow(506, 183, 411, 183, { part: "q", tone: "action" }),
        arrow(271, 183, 176, 183, { part: "p" }),
      ],
    },
    heap: {
      label:
        "On the left p, on the right the heap with a block of four whole numbers that has no name. Only the pointer p leads to it.",
      draw: [
        text(95, 112, "p", { part: "p" }),
        box(30, 140, 130, 66, "5000", { part: "p" }),
        path("M260 40h400v260h-400z", { part: "heap" }),
        text(460, 72, "heap", { part: "heap" }),
        row(290, 140, 85, ["7", "2", "9", "4"], {
          part: "block",
          looks: Object.fromEntries(
            [0, 1, 2, 3].map((i) => [i, { part: "block", tone: "action" }]),
          ),
        }),
        arrow(164, 173, 284, 173, { part: "block", tone: "action" }),
        text(460, 270, "no name", { part: "block", small: true }),
      ],
    },
    memory: {
      head: ["", "What it does"],
      rows: [
        ["`malloc(n)`", "gives `n` bytes, any old values in them"],
        ["`calloc(n, s)`", "gives `n` times `s` bytes, all zero"],
        ["`realloc(p, n)`", "changes the size of a block"],
        ["`free(p)`", "gives the block back"],
      ],
    },
    get: {
      steps: code(
        "int *p;",
        "p = malloc(n * sizeof(int));",
        "if (p == NULL)",
        "  return 1;",
        "p[0] = 7;",
        "free(p);",
        "p = NULL;",
      ),
    },
    danger: {
      head: ["Pointer", "Points to", "Cure"],
      rows: [
        ["Null", "nothing, on purpose", "test `p != NULL`"],
        ["Wild", "any place, never set", "start with `NULL`"],
        ["Dangling", "memory that is freed", "`p = NULL;` after `free`"],
        ["Past the end", "behind the array", "check the index"],
      ],
    },
    write: {
      steps: [
        "A pointer holds the address of a variable",
        "`&x` address of, `*p` value at",
        "`p + i` moves `i` values, not `i` bytes",
        "`a[i]` is `*(a + i)`",
        "`*p + 2` is not `*(p + 2)`",
        "`malloc`, check `NULL`, use, `free`",
      ],
    },
  },
  scenes: [
    {
      id: "address",
      title: "Where, not what",
      lines: [
        {
          say: "Every variable lies somewhere in memory, and that place has a number: its address. Here x lies at one thousand.",
          text: "Every variable lies somewhere in memory, and that place has a number: its **address**. Here `x` lies at 1000.",
          cue: "boxes:x,at",
        },
        {
          say: "A pointer is a variable that holds an address. So p doesn't hold five. It holds the way to it.",
          text: "A **pointer** is a variable that holds an address. So `p` doesn't hold 5. It holds the way to it.",
          cue: "boxes:p,point",
        },
        {
          say: "Two signs do all the work. The and sign gives the address of a variable. A star goes to an address and takes the value there.",
          text: "Two signs do all the work. `&` gives the address of a variable. `*` goes to an address and takes the value there.",
          cue: "signs:3",
        },
        {
          say: "When you declare p, the star only says: this is a pointer to an int. Then p gets the address of x.",
          text: "When you declare `p`, the star only says: this is a pointer to an `int`. Then `p` gets the address of `x`.",
          cue: "store:x,p,old",
        },
        {
          say: "Now write nine through the pointer. It lands in x, although the line never names x.",
          text: "Now write 9 through the pointer. It lands in `x`, although the line never names `x`.",
          cue: "store:x,p,new",
        },
        {
          say: "But y equals star p only copies the value. After that, y has nothing to do with the pointer.",
          text: "But `y = *p` only copies the value. After that, `y` has nothing to do with the pointer.",
          cue: "store:x,p,new,y",
        },
      ],
      stop: {
        question:
          "`int x = 4, y; int *p = &x; y = *p; *p = 7;` What are `x` and `y` now?",
        say: "First x is four, and p points to it. Then y gets the value behind p, and after that seven is written through p. What are x and y now?",
        choices: [
          "`x` is 4, `y` is 7",
          "both are 7",
          "both are 4",
          "`x` is 7, `y` is 4",
        ],
        answer: 3,
        because:
          "`y` got a copy of 4 before the change. `*p = 7` writes into `x`, because `p` still points there. `y` is a box of its own.",
      },
    },
    {
      id: "arrays",
      title: "Pointers and arrays",
      lines: [
        {
          say: "The name of an array stands for the address of its first value. So p equals a is enough.",
          text: "The name of an array stands for the address of its first value. So `p = a` is enough.",
          cue: "walk:a,p,at",
          formula: "\\texttt{int *p = a;}",
        },
        {
          say: "Add two to p, and it moves two values on, not two bytes. For int, that is eight bytes.",
          text: "Add 2 to `p`, and it moves 2 values on, not 2 bytes. For `int`, that is 8 bytes.",
          cue: "walk:two,at,a2",
        },
        {
          say: "Now the trap. With brackets, you go two values on and take thirty. Without them, you take ten and add two.",
          text: "Now the trap. With brackets, you go 2 values on and take 30. Without them, you take 10 and add 2.",
          cue: "walk:in,out,p,two",
          formula: "",
        },
        {
          say: "In fact, a with an index is only a short way to write this. So both work with arrays and with pointers.",
          text: "In fact, `a[2]` is only a short way to write `*(a + 2)`. So both work with arrays and with pointers.",
          cue: "versus:4",
        },
        {
          say: "A pointer can walk through an array. Start at a, stop before a plus n, and go on with p plus plus.",
          text: "A pointer can walk through an array. Start at `a`, stop before `a + n`, and go on with `p++`.",
          cue: "loop:4",
        },
        {
          say: "Addresses can be compared, and you can add a whole number. But you can't add or multiply two of them.",
          cue: "rules:4",
        },
        {
          say: "A pointer has an address too. So q can point to p, and two stars lead to x.",
          text: "A pointer has an address too. So `q` can point to `p`, and `**q` leads to `x`.",
          cue: "chain:q,p,x",
          formula: "\\texttt{int **q = \\&p;}",
        },
      ],
      stop: {
        question:
          "`int a[4] = {3, 6, 9, 12}; int *p = a;` What are `*(p + 1)` and `*p + 1`?",
        say: "The array holds three, six, nine and twelve, and p points to its start. What are these two values?",
        choices: ["6 and 4", "6 and 6", "4 and 6", "4 and 4"],
        answer: 0,
        because:
          "The brackets move the pointer to the second value, 6. Without them, the star comes first: it takes 3, and then 1 is added.",
      },
    },
    {
      id: "heap",
      title: "Memory when you need it",
      lines: [
        {
          say: "An array has a fixed size. But often you learn only while the program runs how many values there will be.",
          cue: "heap:heap",
        },
        {
          say: "Then ask for memory with malloc. It gives a block without a name, and returns its address. Only p knows where it is.",
          text: "Then ask for memory with `malloc`. It gives a block without a name, and returns its address. Only `p` knows where it is.",
          cue: "heap:p,heap,block",
        },
        {
          say: "Calloc sets all of it to zero, and free gives it back. So you use just as much as you need, for as long as you need it.",
          text: "`calloc` sets all of it to zero, and `free` gives it back. So you use just as much as you need, for as long as you need it.",
          cue: "memory:4",
        },
        {
          say: "Check first that you got the memory. If there is none left, malloc returns the null pointer.",
          text: "Check first that you got the memory. If there is none left, `malloc` returns `NULL`.",
          cue: "get:4",
        },
        {
          say: "Null means: this pointer points to nothing. Never use a star on it, or the program crashes.",
          text: "`NULL` means: this pointer points to nothing. Never use a `*` on it, or the program crashes.",
          cue: "danger:1",
        },
        {
          say: "A pointer that was never set, or whose memory is freed, is worse. It may destroy other data without any message.",
          cue: "danger:3",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define it, and draw the two boxes with their addresses and the arrow. That alone earns marks.",
          cue: "boxes:x,at,value,p,point",
        },
        {
          say: "For an output, draw the array, and write the address and the index at each box.",
          cue: "walk:a,at,p,two",
        },
        {
          say: "Compare with an array: what it holds, whether it can move, and its memory.",
          cue: "versus:4",
        },
        {
          say: "Pointers are good for changing variables of another function, for arrays, and for memory on demand. They are dangerous when they are not set.",
          cue: "write:6",
        },
      ],
    },
  ],
  practice: (rand) => {
    const a = rand.of([4, 6, 9]);
    const b = rand.of([2, 3, 5]);
    const by = rand.of([2, 3]);
    const [type, size] = rand.of([
      ["double", 8],
      ["int", 4],
      ["char", 1],
      ["float", 4],
    ] as const);
    const start = rand.of([2000, 3000, 6000]);
    const step = rand.of([3, 5, 6]);
    const list = rand.mix([15, 40, 25, 60, 35]);
    const i = rand.of([1, 2, 3]);
    const limit = rand.of([2, 3, 4]);
    const word = rand.of(["planet", "orange", "bridge"]);
    const [f, g] = rand.of([
      [1, 4],
      [2, 4],
      [0, 3],
    ]);
    return [
      number(
        `What does this program print?${listing(`
#include <stdio.h>
int main() {
  int a = ${a}, b = ${b};
  int *p = &a, *q = &b;
  *p = *p + *q;
  q = p;
  *q = *q * ${by};
  printf("%d", a - b);
  return 0;
}`)}`,
        (a + b) * by - b,
        "",
        `First \`a\` = ${a} + ${b} = ${a + b}. After \`q = p\`, both point to \`a\`, so \`a\` = ${a + b} × ${by} = ${(a + b) * by}. \`b\` is still ${b}. ${(a + b) * by} - ${b} = ${(a + b) * by - b}.`,
        0.5,
      ),
      number(
        `\`${type} *p;\` holds the address ${start}, and a \`${type}\` takes ${size} byte${size > 1 ? "s" : ""}. Which address is \`p + ${step}\`?`,
        start + step * size,
        "",
        `It moves ${step} values, and each one has ${size} byte${size > 1 ? "s" : ""}: ${start} + ${step} × ${size} = ${start + step * size}.`,
        0.01,
      ),
      number(
        `What does this program print?${listing(`
#include <stdio.h>
int main() {
  int a[] = {${list.join(", ")}};
  int *p = a;
  printf("%d", *(p + ${i}) + *p + ${i});
  return 0;
}`)}`,
        list[i] + list[0] + i,
        "",
        `\`*(p + ${i})\` is \`a[${i}]\` = ${list[i]}. Then \`*p\` = ${list[0]}, and ${i} is only added. ${list[i]} + ${list[0]} + ${i} = ${list[i] + list[0] + i}.`,
        0.5,
      ),
      number(
        `What does this program print?${listing(`
#include <stdio.h>
int main() {
  int a[5] = {1, 2, 3, 4, 5};
  int *p, s = 0;
  for (p = a; p < a + ${limit}; p++)
    s = s + *p;
  printf("%d", s * 10 + *p);
  return 0;
}`)}`,
        ((limit * (limit + 1)) / 2) * 10 + limit + 1,
        "",
        `\`p\` walks over the first ${limit} values, so \`s\` = ${(limit * (limit + 1)) / 2}. After the loop it points to \`a[${limit}]\`, and that is ${limit + 1}.`,
        0.5,
      ),
      choice(
        rand,
        `\`char *s = "${word}"; printf("%c%c", *(s + ${f}), s[${g}]);\` What is printed?`,
        [
          `\`${word[f]}${word[g]}\``,
          `\`${word[f + 1]}${word[g + 1]}\``,
          `\`${word[g]}${word[f]}\``,
          `\`${word[f]}${word[g - 1]}\``,
        ],
        `\`s\` points to the first letter, index 0. \`*(s + ${f})\` is the same as \`s[${f}]\`, so it is \`${word[f]}\`, and \`s[${g}]\` is \`${word[g]}\`.`,
      ),
      sort(
        rand,
        "What kind of pointer is it?",
        {
          "Null pointer": [
            "`int *p = NULL;`",
            "What `malloc` returns when no memory is left",
          ],
          "Wild pointer": ["`int *p;` and then `*p = 5;`"],
          "Dangling pointer": [
            "`free(p);` and then `*p = 5;`",
            "It leads to a local variable of a function that has ended",
          ],
        },
        "Null points to nothing on purpose, so you can test it. A wild pointer was never set. A dangling one led to something that is gone.",
      ),
      order(
        rand,
        "The program needs memory for `n` numbers. Put the lines in order.",
        [
          "`p = malloc(n * sizeof(int));`",
          "`if (p == NULL) return 1;`",
          "`for (i = 0; i < n; i++) p[i] = 0;`",
          "`free(p);`",
          "`p = NULL;`",
        ],
        "Check before the first use. After `free`, the block isn't yours any more, and `p = NULL;` makes sure that nobody uses the old address.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Write a C program that reads 6 whole numbers into an array with a pointer, and finds the smallest one with the same pointer. Don't use an index in square brackets, except to declare the array.",
      guide: [
        [
          1,
          `The array and the pointer${listing(`
#include <stdio.h>
int main() {
  int a[6], min;
  int *p;`)}`,
        ],
        [
          1.5,
          `Read. \`p\` is already an address, so no \`&\`${listing(`
  for (p = a; p < a + 6; p++)
    scanf("%d", p);`)}`,
        ],
        [
          2,
          `Start with the first value, and keep every smaller one${listing(`
  min = *a;
  for (p = a; p < a + 6; p++)
    if (*p < min)
      min = *p;`)}`,
        ],
        [
          0.5,
          `Print it${listing(`
  printf("%d", min);
  return 0;
}`)}`,
        ],
      ],
    }),
    (rand) => {
      const list = rand.mix([14, 32, 9, 27]);
      const base = rand.of([4000, 7000]);
      const k = rand.of([1, 2]);
      return {
        ask: `Define a pointer. \`int b[4] = {${list.join(", ")}}; int *p = b;\` The array starts at the address ${base}, and an \`int\` has 4 bytes. Find (i) \`p + ${k}\` (ii) \`*(p + ${k})\` (iii) \`*p + ${k}\` (iv) \`&b[3]\`.`,
        guide: [
          [
            1,
            "A pointer is a variable that holds the address of another variable. Its type says what lies there",
          ],
          [
            1,
            `(i) ${k} value${k > 1 ? "s" : ""} further: ${base} + ${k} × 4 = ${base + 4 * k}`,
          ],
          [1, `(ii) The value at index ${k}: ${list[k]}`],
          [
            1,
            `(iii) The first value plus ${k}: ${list[0]} + ${k} = ${list[0] + k}`,
          ],
          [1, `(iv) ${base} + 3 × 4 = ${base + 12}`],
        ],
        figure: {
          label: `The array ${list.join(", ")} with its addresses from ${base} to ${base + 12}. p points to the first value.`,
          draw: [
            row(100, 120, 120, list.map(String)),
            list.map((_, i) =>
              text(160 + i * 120, 92, String(base + 4 * i), { small: true }),
            ),
            arrow(160, 300, 160, 232, hot),
            text(160, 326, "p", hot),
          ],
        },
      };
    },
  ],
  past: {
    test: [
      "28fa1480-bcfa-447f-badf-027ba6b1e81c",
      "64de12c9-9ae2-4ede-bbc2-6e76de4e5dcc",
      "2a8b7c17-7cd9-4052-9c90-fe7859f1f7f8",
    ],
    final: [
      "293eac38-e92f-49b6-ab49-11d9c7d018c3",
      "e05a9a78-71bf-4850-8777-be484121cfd1",
      "46cd1fe9-0a24-4749-9f07-965ba1afda35",
      "e52b6135-c03a-4468-b2ec-b00661d8b82a",
      "a6b23a57-8bf6-4214-9021-2eded1b5e702",
      "72efd357-4b2f-46cd-a9e2-484144094711",
    ],
  },
};
export default lesson;
