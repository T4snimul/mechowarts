import {
  arrow,
  box,
  path,
  text,
  type Draw,
  type Look,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { code, listing } from "./parts-cpp";
import { above, link, node, places } from "./parts-java";

const on = (part: string, look: Look = {}): Look => ({
  part,
  only: true,
  ...look,
});
const hot: Look = { tone: "action" };
const soft: Look = { tone: "soft" };

/** The middle of a place in the array of the stack. */
const level = (place: number) => 318 - place * 68;
const cell = (place: number, value: string, look: Look): Draw =>
  text(340, level(place), value, look);
const top = (place: number, part: string): Draw => [
  text(620, level(place), `top = ${place}`, { ...on(part, hot), at: "end" }),
  arrow(486, level(place), 418, level(place), on(part, hot)),
];

/** A pile with its first value at the bottom. */
const pile = [
  ["third", "second", "first"].map((name, i) =>
    box(230, 150 + i * 76, 220, 72, name, { part: "pile" }),
  ),
  path("M120 60H290V140m-8 -14l8 14l8 -14", { part: "in", tone: "action" }),
  text(110, 60, "push", { part: "in", tone: "action", at: "end" }),
  path("M390 140V60H560m-14 -8l14 8l-14 8", { part: "out", tone: "action" }),
  text(572, 60, "pop", { part: "out", tone: "action", at: "start" }),
];
/** A row with its first value at the left. */
const row = [
  ["first", "second", "third"].map((name, i) =>
    box(130 + i * 140, 170, 136, 76, name, { part: "row" }),
  ),
  arrow(124, 208, 20, 208, { part: "out", tone: "action" }),
  text(72, 150, "dequeue", { part: "out", tone: "action" }),
  arrow(666, 208, 552, 208, { part: "in", tone: "action" }),
  text(610, 150, "enqueue", { part: "in", tone: "action" }),
  text(198, 290, "front", { part: "row" }),
  text(478, 290, "rear", { part: "row" }),
];

const lesson: Lesson = {
  id: "stacks-queues",
  course: "CSE 2187",
  title: "Stacks and queues",
  topics: ["Queues and stacks"],
  asked:
    "One final, in 2019, asked for a stack and a queue as C++ classes, for 4 marks. A class test in 2023 gave 10 marks for a stack alone.",
  recap: "write",
  stages: {
    pile: {
      label:
        "Three boxes in a pile: first at the bottom, then second, then third on top. Push comes in at the top, and pop goes out at the top.",
      draw: pile,
    },
    stack: {
      label:
        "An array with the places 0 to 4, drawn upwards. The arrow top shows the place of the highest value. It is below place 0 when the stack is empty.",
      draw: [
        [0, 1, 2, 3, 4].map((place) => [
          box(270, level(place) - 34, 140, 68),
          text(244, level(place), String(place), {
            small: true,
            tone: "soft",
            at: "end",
          }),
        ]),
        text(110, level(4), "int a[5]", soft),
        cell(0, "4", on("four")),
        cell(1, "9", on("nine")),
        cell(1, "9", on("ghost", soft)),
        top(-1, "empty"),
        top(0, "one"),
        top(1, "two"),
      ],
    },
    push: {
      steps: code(
        "void push(int x) {",
        "  if (top == 4)",
        '    cout << "full";',
        "  else",
        "    a[++top] = x;",
        "}",
      ),
    },
    pop: {
      steps: code(
        "int pop() {",
        "  if (top == -1) {",
        '    cout << "empty";',
        "    return -1;",
        "  }",
        "  return a[top--];",
        "}",
      ),
    },
    row: {
      label:
        "Three boxes in a row: first at the front, then second, then third at the rear. Enqueue adds one at the rear, and dequeue takes one at the front.",
      draw: row,
    },
    ring: {
      label:
        "An array with the places 0 to 4. The values 7, 3 and 8 are at the places 2, 3 and 4, and the places 0 and 1 are empty. The next value, 6, goes around to place 0.",
      draw: [
        places(90, 180, ["", "", "7", "3", "8"]),
        text(340, 116, "front", { part: "front" }),
        arrow(340, 136, 340, 174, { part: "front" }),
        text(540, 116, "rear", { part: "rear" }),
        arrow(540, 136, 540, 174, { part: "rear" }),
        text(190, 150, "empty", on("empty", soft)),
        text(140, 212, "6", on("wrap", hot)),
        text(140, 116, "rear", on("wrap", hot)),
        arrow(140, 136, 140, 174, on("wrap", hot)),
        path("M594 212H640V330H50V212H84m-14 -8l14 8l-14 8", on("wrap", hot)),
        text(340, 366, "around to place 0", on("wrap", hot)),
      ],
    },
    enqueue: {
      steps: code(
        "void enqueue(int x) {",
        "  if (n == 5)",
        '    cout << "full";',
        "  else {",
        "    a[(front + n) % 5] = x;",
        "    n++;",
        "  }",
        "}",
      ),
    },
    dequeue: {
      steps: code(
        "int dequeue() {",
        "  if (n == 0) return -1;",
        "  int x = a[front];",
        "  front = (front + 1) % 5;",
        "  n--;",
        "  return x;",
        "}",
      ),
    },
    head: {
      label:
        "A stack made of nodes. The pointer top leads to 9, the last value, and 9 leads to 4. After a push, the new node 2 leads to 9, and top leads to 2.",
      draw: [
        above(301, 170, "top", on("was")),
        node(270, 170, "9"),
        link(270, 170, 476, 198),
        node(480, 170, "4", { last: true }),
        node(60, 170, "2", on("now", hot)),
        link(60, 170, 266, 198, on("now", hot)),
        above(91, 170, "top", on("now", hot)),
        text(112, 262, "new", on("now", hot)),
      ],
    },
    alone: {
      label:
        "A queue with one node, 5. Both pointers, front and rear, lead to it.",
      draw: [
        node(290, 210, "5", { ...hot, last: true }),
        box(170, 80, 100, 54, "front"),
        arrow(230, 138, 310, 204),
        box(410, 80, 100, 54, "rear"),
        arrow(450, 138, 370, 204),
      ],
    },
    ends: {
      label:
        "A queue made of nodes with 7, 3 and a new node 8. The pointer front leads to 7. The pointer rear leads to 3, and after enqueue it leads to 8. With dequeue, front moves on to 3.",
      draw: [
        node(60, 200, "7", on("before")),
        link(60, 200, 266, 228, on("before")),
        above(91, 200, "front", on("before"), 96),
        node(60, 200, "7", on("taken", { tone: "soft", dashed: true })),
        text(112, 300, "deleted", on("taken", soft)),
        above(301, 200, "front", on("taken", hot), 96),
        node(270, 200, "3"),
        link(270, 200, 476, 228, hot),
        node(480, 200, "8", { ...hot, last: true }),
        above(511, 200, "rear", hot),
      ],
    },
    compare: {
      head: ["", "Stack", "Queue"],
      rows: [
        ["Order", "LIFO", "FIFO"],
        ["Put in", "`push`", "`enqueue`"],
        ["Take out", "`pop`", "`dequeue`"],
        ["Time", "$O(1)$", "$O(1)$"],
        ["For", "undo, calls", "print jobs"],
      ],
    },
    write: {
      steps: [
        "Stack: last in, first out. One end",
        "Empty: `top = -1`",
        "`push`: `a[++top] = x;`",
        "`pop`: `return a[top--];`",
        "Check full and empty first",
        "Queue: first in, first out. Two ends",
        "Circle: `(front + n) % size`",
      ],
    },
  },
  scenes: [
    {
      id: "lifo",
      title: "Last in, first out",
      lines: [
        {
          say: "Think of plates in a pile. You put a plate on top, and you also take one from the top.",
          cue: "pile:pile",
        },
        {
          say: "So the last one in is the first one out. That is a stack.",
          text: "So the last one in is the first one out, LIFO. That is a **stack**.",
          cue: "pile:pile,out",
        },
        {
          say: "Push puts a value on top, and pop takes the top one off. Nobody can reach the values below.",
          text: "`push` puts a value on top, and `pop` takes the top one off. Nobody can reach the values below.",
          cue: "pile:pile,in,out",
        },
      ],
    },
    {
      id: "array",
      title: "A stack in an array",
      lines: [
        {
          say: "You need an array, and a number called top. It says where the highest value is. Minus one means empty.",
          text: "You need an array, and a number called `top`. It says where the highest value is. $-1$ means empty.",
          cue: "stack:empty",
        },
        {
          say: "To push, first check that there is room. Then top goes up by one, and the value goes in there.",
          text: "To push, first check that there is room. Then `top` goes up by one, and the value goes in there.",
          cue: "push:6",
        },
        {
          say: "Push a four: it goes to place zero. Push a nine: it goes to place one. Now top is one.",
          text: "Push 4: it goes to place 0. Push 9: it goes to place 1. Now `top` is 1.",
          cue: "stack:four,nine,two",
        },
        {
          say: "To pop, first check that something is there. Then give back the value at the top, and top goes down by one.",
          text: "To pop, first check that something is there. Then give back the value at the top, and `top` goes down by one.",
          cue: "pop:7",
        },
        {
          say: "The nine is still in the array, but it doesn't count any more. The next push writes over it.",
          text: "The 9 is still in the array, but it doesn't count any more. The next `push` writes over it.",
          cue: "stack:four,ghost,one",
        },
      ],
      stop: {
        question:
          "A stack is empty. Then: push 6, push 1, pop, push 8, push 3, pop. Which value is on top now?",
        say: "A stack is empty. Push six, push one, pop, push eight, push three, pop. Which value is on top now?",
        choices: ["6", "3", "8", "1"],
        answer: 2,
        because:
          "The first `pop` takes the 1, and the second one takes the 3. So 6 and 8 are left, and 8 came later.",
      },
    },
    {
      id: "queue",
      title: "First in, first out",
      lines: [
        {
          say: "A queue is like people at a counter. New ones stand at the rear, and the one at the front is served first.",
          text: "A **queue** is like people at a counter. New ones stand at the rear, and the one at the front is served first.",
          cue: "row:row",
        },
        {
          say: "So the first one in is the first one out. Enqueue adds a value at the rear, and dequeue takes the one at the front.",
          text: "So the first one in is the first one out, FIFO. `enqueue` adds a value at the rear, and `dequeue` takes the one at the front.",
          cue: "row:row,in,out",
        },
        {
          say: "In an array, both ends move to the right. Soon the rear is at the last place, and there are empty places at the front.",
          cue: "ring:front,rear,empty",
        },
        {
          say: "So let it go in a circle. After the last place comes place zero again. The remainder of a division does that.",
          text: "So let it go in a circle. After place 4 comes place 0 again. The remainder of a division does that: $(2 + 3) \\bmod 5 = 0$.",
          cue: "ring:front,wrap",
          formula: "\\text{place} = (\\text{front} + n) \\bmod 5",
        },
        {
          say: "Here n counts the values inside. So you can always tell a full queue from an empty one.",
          text: "Here `n` counts the values inside. So you can always tell a full queue from an empty one.",
          cue: "enqueue:8",
          formula: "",
        },
        {
          say: "To take one out, read the value at the front, and move front by one place, also in the circle.",
          text: "To take one out, read the value at the front, and move `front` by one place, also in the circle.",
          cue: "dequeue:7",
        },
      ],
      stop: {
        question:
          "A circular queue has 6 places, 0 to 5. `front` is 4, and 3 values are inside. Where does the next one go?",
        say: "A circular queue has six places, zero to five. Front is four, and three values are inside. Where does the next one go?",
        choices: ["Place 7", "Place 1", "Place 0", "Place 3"],
        answer: 1,
        because:
          "$(4 + 3) \\bmod 6 = 1$. The three values are at the places 4, 5 and 0.",
      },
    },
    {
      id: "nodes",
      title: "With nodes",
      lines: [
        {
          say: "An array has a fixed size, and nodes have no limit. A stack is then a linked list, and top leads to its first node.",
          text: "An array has a fixed size, and nodes have no limit. A stack is then a linked list, and `top` leads to its first node.",
          cue: "head:was",
        },
        {
          say: "To push, put the new node in front, and move top to it. To pop, let top move on, and delete the old node.",
          text: "To push, put the new node in front, and move `top` to it. To pop, let `top` move on, and delete the old node.",
          cue: "head:now",
          formula: "\\texttt{n->next = top; top = n;}",
        },
        {
          say: "A queue needs two pointers, front and rear. A new node goes behind the last one, and rear moves to it.",
          text: "A queue needs two pointers, `front` and `rear`. A new node goes behind the last one, and `rear` moves to it.",
          cue: "ends:before",
          formula: "\\texttt{rear->next = n; rear = n;}",
        },
        {
          say: "In an empty queue there is no last one. Then both pointers go to the new node.",
          cue: "alone",
          formula: "\\texttt{front = rear = n;}",
        },
        {
          say: "To take one out, keep the first node, let front move on, and delete the old one. If none is left, rear is null too.",
          text: "To take one out, keep the first node, let `front` move on, and delete the old one. If none is left, `rear` is null too.",
          cue: "ends:taken",
          formula: "\\texttt{front = front->next;}",
        },
        {
          say: "Every step takes the same time, however many values are inside.",
          text: "Every step takes the same time, however many values are inside: $O(1)$.",
          cue: "compare:5",
          formula: "",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Say the order in words, and draw the pile with an arrow for push and one for pop.",
          cue: "write:1",
        },
        {
          say: "Write the class: the array and top, the constructor, push and pop.",
          text: "Write the class: the array and `top`, the constructor, `push` and `pop`.",
          cue: "write:4",
        },
        {
          say: "Don't forget the two checks, for full and for empty.",
          cue: "write:5",
        },
        {
          say: "For a queue, draw the row with front and rear, and use the circle in both functions.",
          cue: "write:7",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [a, b, c, d] = rand.mix([2, 5, 7, 8, 9]);
    const size = rand.of([5, 6, 8]);
    const front = size - rand.of([1, 2]);
    const inside = rand.of([2, 3, 4]);
    const next = (front + inside) % size;
    const pushed = rand.of([5, 6, 7]);
    const popped = rand.of([2, 3]);
    return [
      number(
        `A stack is empty. Then: \`push(${a})\`, \`push(${b})\`, \`pop()\`, \`push(${c})\`, \`push(${d})\`, \`pop()\`, \`pop()\`. Which value does the last \`pop\` give?`,
        c,
        "",
        `The first \`pop\` gives ${b}. Then ${a}, ${c} and ${d} are inside. The next \`pop\` gives ${d}, and the last one gives ${c}. Only ${a} is left.`,
        0.5,
      ),
      number(
        `A queue is empty. Then: \`enqueue(${a})\`, \`enqueue(${b})\`, \`dequeue()\`, \`enqueue(${c})\`, \`enqueue(${d})\`, \`dequeue()\`. Which value does the last \`dequeue\` give?`,
        b,
        "",
        `They leave in the order in which they came: ${a} first, then ${b}. After that, ${c} and ${d} are left.`,
        0.5,
      ),
      number(
        `A circular queue has ${size} places, 0 to ${size - 1}. \`front\` is ${front}, and ${inside} values are inside. At which place does the next value go in?`,
        next,
        "",
        `$(${front} + ${inside}) \\bmod ${size} = ${front + inside} \\bmod ${size} = ${next}$.`,
        0.5,
      ),
      number(
        `A stack in an array starts with \`top = -1\`. After ${pushed} times \`push\` and ${popped} times \`pop\`, how big is \`top\`? The array is big enough.`,
        pushed - popped - 1,
        "",
        `${pushed} - ${popped} = ${pushed - popped} values are inside. The first one is at place 0, so the last one is at place ${pushed - popped - 1}.`,
        0.5,
      ),
      order(
        rand,
        "Plates A, B and C are pushed on a stack, in this order. Then: pop, push D, and pop until the stack is empty. In which order do the plates come out?",
        ["C", "D", "B", "A"],
        "The first pop gives C. D then lies on top of B, so it is the next one. A went in first and comes out last.",
      ),
      sort(
        rand,
        "Stack or queue?",
        {
          Stack: [
            "Undo in a drawing program",
            "Functions that call each other",
            "Check that each bracket is closed",
          ],
          Queue: [
            "Documents that wait for a printer",
            "Keys that you typed while the program was busy",
          ],
        },
        "When the newest comes first, take a stack. When it has to be fair and in the order of arrival, take a queue.",
      ),
      choice(
        rand,
        "`top` starts with -1. Somebody writes `a[top++] = x;` in `push`, and not `a[++top] = x;`. What goes wrong?",
        [
          "The first value goes to place -1, outside the array",
          "The first value goes to place 1, so place 0 stays empty",
          "Nothing, because both lines do the same",
          "`top` never changes, so each value replaces the last one",
        ],
        "`top++` gives the old value first, and that is -1. C++ does not check this. The value lands in memory that belongs to something else.",
      ),
    ];
  },
  written: [
    (rand) => {
      const size = rand.of([5, 8, 10]);
      const [a, b, c] = rand.mix([14, 23, 37, 41, 52]);
      return {
        ask: `Write a C++ class for a stack of at most ${size} whole numbers, with \`push\` and \`pop\`. It has to notice when it is full or empty. In \`main\`, push ${a}, ${b} and ${c}, and then pop two of them.`,
        guide: [
          [
            1,
            "What comes in last goes out first. A drawing with the array and `top`",
          ],
          [
            1,
            `The data, and a constructor for the empty stack${listing(`
#include <iostream>
using namespace std;
class Stack {
  int a[${size}], top;
public:
  Stack() { top = -1; }`)}`,
          ],
          [
            1,
            `\`push\`, with the check for a full stack${listing(`
  void push(int x) {
    if (top == ${size - 1}) {
      cout << "full" << endl;
      return;
    }
    a[++top] = x;
  }`)}`,
          ],
          [
            1,
            `\`pop\`, with the check for an empty one${listing(`
  int pop() {
    if (top == -1) {
      cout << "empty" << endl;
      return -1;
    }
    return a[top--];
  }
};`)}`,
          ],
          [
            1,
            `\`main\` prints \`${c}\` and then \`${b}\`${listing(`
int main() {
  Stack s;
  s.push(${a});
  s.push(${b});
  s.push(${c});
  cout << s.pop() << endl;
  cout << s.pop() << endl;
  return 0;
}`)}`,
          ],
        ],
        figure: {
          label: "A pile with push and pop at the top.",
          draw: pile,
        },
      };
    },
    (rand) => {
      const size = rand.of([4, 6]);
      const [a, b, c] = rand.mix([11, 26, 35, 48]);
      return {
        ask: `Write a C++ class for a queue in an array with ${size} places. It should use empty places at the front again. In \`main\`, put ${a}, ${b} and ${c} in, and take two of them out.`,
        guide: [
          [
            1,
            `The array, the front and the number of values${listing(`
#include <iostream>
using namespace std;
class Queue {
  int a[${size}], front, n;
public:
  Queue() { front = 0; n = 0; }`)}`,
          ],
          [
            1,
            `\`enqueue\`: the next free place, counted in a circle${listing(`
  void enqueue(int x) {
    if (n == ${size}) {
      cout << "full" << endl;
      return;
    }
    a[(front + n) % ${size}] = x;
    n++;
  }`)}`,
          ],
          [
            1,
            `\`dequeue\`: the value at the front, then \`front\` moves on${listing(`
  int dequeue() {
    if (n == 0) {
      cout << "empty" << endl;
      return -1;
    }
    int x = a[front];
    front = (front + 1) % ${size};
    n--;
    return x;
  }
};`)}`,
          ],
          [
            1,
            `\`main\` prints \`${a}\` and then \`${b}\`${listing(`
int main() {
  Queue q;
  q.enqueue(${a});
  q.enqueue(${b});
  q.enqueue(${c});
  cout << q.dequeue() << endl;
  cout << q.dequeue() << endl;
  return 0;
}`)}`,
          ],
        ],
      };
    },
  ],
  past: {
    test: ["48f69f9f-0517-4ccc-8cd3-b24277fdd7cc"],
    final: ["0b8ff39e-1237-4f8c-80c2-65d953bc98c0"],
  },
};
export default lesson;
