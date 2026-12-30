import {
  arrow,
  box,
  dot,
  path,
  text,
  type Draw,
  type Look,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { code, listing } from "./parts-cpp";
import { above, link, node } from "./parts-java";

const on = (part: string, look: Look = {}): Look => ({
  part,
  only: true,
  ...look,
});
const cut: Look = { tone: "soft", dashed: true };
const hot: Look = { tone: "action" };

/** From the pointer of 20 below 30 and up to 40. */
const jump = (look: Look): Draw => [
  dot(273, 178, look),
  path("M273 178V290H557V214m-7 14l7 -14l7 14", look),
];

/** The list 10, 20, 30, 40, when 30 is on its way out. */
const removed = [
  above(53, 150, "head"),
  node(22, 150, "10"),
  link(22, 150, 186, 178),
  above(221, 150, "p"),
  node(190, 150, "20"),
  link(190, 150, 354, 178, cut),
  above(389, 150, "old"),
  node(358, 150, "30", cut),
  link(358, 150, 522, 178, cut),
  node(526, 150, "40", { last: true }),
  jump(hot),
];

const lesson: Lesson = {
  id: "linked-lists",
  course: "CSE 2187",
  title: "Linked lists",
  topics: ["Linked lists"],
  asked:
    "One class test, in 2023, gave 12 marks for it: build a list, delete an item, and say how long both take. No final has asked for it yet.",
  recap: "write",
  stages: {
    array: {
      label:
        "An array with 10, 20 and 40 and one empty place at the end. To put 5 in at the front, each of the three values has to move one place to the right.",
      draw: [
        ["10", "20", "40", ""].map((value, i) =>
          box(140 + i * 110, 200, 110, 72, value, { part: "values" }),
        ),
        [0, 1, 2].map((i) =>
          path(
            `M${200 + i * 110} 190C${215 + i * 110} 130 ${285 + i * 110} 130 ${298 + i * 110} 186m-16 -8l16 8l3 -18`,
            { part: "move", tone: "action" },
          ),
        ),
        text(345, 100, "each one moves", { part: "move", tone: "action" }),
        box(10, 204, 70, 64, "5", { part: "move" }),
        arrow(84, 236, 134, 236, { part: "move" }),
      ],
    },
    list: {
      label:
        "Three nodes with the values 10, 20 and 40. Each node has a pointer that leads to the next one. A line across the last pointer means null. The pointer head leads to the first node.",
      draw: [
        above(61, 170, "head", { part: "head", tone: "action" }),
        node(30, 170, "10", { part: "nodes" }),
        link(30, 170, 236, 198, { part: "links", tone: "action" }),
        node(240, 170, "20", { part: "nodes" }),
        link(240, 170, 446, 198, { part: "links", tone: "action" }),
        node(450, 170, "40", { part: "nodes", last: true }),
        text(532, 256, "null", { part: "links" }),
        text(61, 256, "value", { part: "nodes" }),
        text(150, 256, "next", { part: "links" }),
      ],
    },
    node: {
      steps: code("struct Node {", "  int value;", "  Node *next;", "};"),
    },
    insert: {
      label:
        "The list 10, 20, 40. The pointer p leads to 20. The new node n has the value 30. First its pointer goes to 40, then the pointer of 20 goes to the new node.",
      draw: [
        above(61, 150, "head"),
        node(30, 150, "10"),
        link(30, 150, 236, 178),
        above(271, 150, "p", on("p", hot)),
        node(240, 150, "20"),
        link(240, 150, 446, 178, on("old")),
        link(240, 150, 446, 178, on("cut", cut)),
        node(450, 150, "40", { last: true }),
        box(210, 302, 80, 52, "n", on("new", hot)),
        arrow(294, 328, 350, 328, on("new", hot)),
        node(355, 300, "30", on("new", hot)),
        link(355, 300, 492, 212, on("to", hot)),
        link(240, 150, 384, 295, on("from", hot)),
        dot(438, 328, on("self", hot)),
        path("M438 328V392H386V362m-7 14l7 -14l7 14", on("self", hot)),
        text(600, 178, "lost", on("self", hot)),
      ],
    },
    front: {
      label:
        "The list 10, 20 and a new node with 5. Its pointer goes to 10. Then head moves from 10 to the new node.",
      draw: [
        node(60, 230, "5", hot),
        box(50, 340, 84, 52, "n", hot),
        arrow(92, 336, 92, 291, hot),
        link(60, 230, 266, 258, on("to", hot)),
        node(270, 230, "10"),
        link(270, 230, 476, 258),
        node(480, 230, "20", { last: true }),
        box(170, 40, 92, 56, "head"),
        arrow(216, 100, 300, 225, on("was")),
        arrow(216, 100, 92, 225, on("now", hot)),
      ],
    },
    delete: {
      label:
        "The list 10, 20, 30, 40. The pointer p leads to 20, and old leads to 30. The pointer of 20 jumps over 30 to 40. Then 30 is deleted.",
      draw: [
        above(53, 150, "head"),
        node(22, 150, "10"),
        link(22, 150, 186, 178),
        above(221, 150, "p", on("p", hot)),
        node(190, 150, "20"),
        link(190, 150, 354, 178, on("link")),
        link(190, 150, 354, 178, on("cut", cut)),
        above(389, 150, "old", on("old", hot)),
        node(358, 150, "30", on("there")),
        node(358, 150, "30", on("gone", cut)),
        link(358, 150, 522, 178, on("there")),
        text(410, 110, "free again", on("gone", { tone: "soft" })),
        node(526, 150, "40", { last: true }),
        jump(on("jump", hot)),
      ],
    },
    first: {
      label:
        "The list 10, 20, 30. The pointer old keeps the first node, and head moves from 10 to 20. Then 10 is deleted.",
      draw: [
        node(60, 230, "10", on("was")),
        node(60, 230, "10", on("now", cut)),
        box(50, 340, 84, 52, "old", hot),
        arrow(92, 336, 92, 291, hot),
        link(60, 230, 266, 258, on("was")),
        link(60, 230, 266, 258, on("now", cut)),
        node(270, 230, "20"),
        link(270, 230, 476, 258),
        node(480, 230, "30", { last: true }),
        box(170, 40, 92, 56, "head"),
        arrow(216, 100, 92, 225, on("was")),
        arrow(216, 100, 92, 225, on("now", cut)),
        arrow(216, 100, 300, 225, on("now", hot)),
      ],
    },
    walk: {
      steps: code(
        "Node *p = head;",
        "while (p != NULL) {",
        '  cout << p->value << " ";',
        "  p = p->next;",
        "}",
      ),
    },
    cost: {
      head: ["", "Array", "List"],
      rows: [
        ["Visit all", "$O(n)$", "$O(n)$"],
        ["Find a value", "$O(n)$", "$O(n)$"],
        ["Take it out there", "$O(n)$", "$O(1)$"],
        ["Put in at the front", "$O(n)$", "$O(1)$"],
        ["Value number $i$", "$O(1)$", "$O(n)$"],
      ],
    },
    write: {
      steps: [
        "Node: `int value;` and `Node *next;`",
        "`n->next = p->next;` copy the way",
        "`p->next = n;` then change it",
        "`old = p->next;` keep it",
        "`p->next = old->next;` jump",
        "`delete old;` free it",
        "First node: move `head`",
        "Find $O(n)$, cut $O(1)$, visit $O(n)$",
      ],
    },
  },
  scenes: [
    {
      id: "nodes",
      title: "Boxes that know the next one",
      lines: [
        {
          say: "In an array, all values lie side by side. To put one in at the front, every other value has to move.",
          cue: "array:values,move",
        },
        {
          say: "A linked list is made of small boxes, called nodes. They may lie anywhere in memory.",
          text: "A **linked list** is made of small boxes, called nodes. They may lie anywhere in memory.",
          cue: "list:nodes",
        },
        {
          say: "Each node holds a value and a pointer to the next node. The last pointer is null, so the list ends there.",
          cue: "list:nodes,links",
        },
        {
          say: "One more pointer, called head, leads to the first node. Lose it, and the whole list is lost.",
          text: "One more pointer, called `head`, leads to the first node. Lose it, and the whole list is lost.",
          cue: "list:head,nodes",
        },
        {
          say: "In code, that is a structure with two members. The pointer has the type of the node itself.",
          cue: "node:4",
        },
      ],
    },
    {
      id: "insert",
      title: "Put one in",
      lines: [
        {
          say: "Put thirty between twenty and forty. First, p walks to the node before this place.",
          text: "Put 30 between 20 and 40. First, `p` walks to the node before this place.",
          cue: "insert:p,old",
        },
        {
          say: "Then make the new node. The pointer n leads to it.",
          text: "Then make the new node. The pointer `n` leads to it.",
          cue: "insert:p,old,new",
          formula: "\\texttt{Node *n = new Node;}",
        },
        {
          say: "Now the order matters. The new node first gets the way to forty. It is still stored in the node with twenty.",
          text: "Now the order matters. The new node first gets the way to 40. It is still stored in the node with 20.",
          cue: "insert:p,old,new,to",
          formula: "\\texttt{n->next = p->next;}",
        },
        {
          say: "Then twenty gets the way to the new node. The old arrow is gone, and the list is whole again.",
          text: "Then 20 gets the way to the new node. The old arrow is gone, and the list is whole again.",
          cue: "insert:p,cut,new,to,from",
          formula: "\\texttt{p->next = n;}",
        },
        {
          say: "The other way round, twenty forgets forty too early. The new node then points to itself, and the rest is lost.",
          text: "The other way round, 20 forgets 40 too early. The new node then points to itself, and the rest is lost.",
          cue: "insert:p,cut,new,from,self",
          formula: "",
        },
        {
          say: "At the front, no node comes before. The way to the first node is in head, so the new node copies it from there.",
          text: "At the front, no node comes before. The way to the first node is in `head`, so the new node copies it from there.",
          cue: "front:to,was",
          formula: "\\texttt{n->next = head;}",
        },
        {
          say: "Then head moves to the new node, and it is the first one now.",
          text: "Then `head` moves to the new node, and it is the first one now.",
          cue: "front:to,now",
          formula: "\\texttt{head = n;}",
        },
      ],
      stop: {
        question:
          "`p` leads to 20 in the list 20, 40. Which lines put the new node `n` between them?",
        say: "The pointer p leads to twenty, in a list with twenty and forty. Which lines put the new node n between them?",
        choices: [
          "`p->next = n; n->next = p->next;`",
          "`n->next = p; p->next = n;`",
          "`n->next = p->next; p->next = n;`",
          "`p = n; n->next = p->next;`",
        ],
        answer: 2,
        because:
          "The way to 40 is stored only in `p->next`. So `n` has to copy it before `p->next` gets a new value.",
      },
    },
    {
      id: "delete",
      title: "Take one out",
      lines: [
        {
          say: "To take thirty out, p stops at the node before it again. A second pointer, old, keeps the node that has to go.",
          text: "To take 30 out, `p` stops at the node before it again. A second pointer, `old`, keeps the node that has to go.",
          cue: "delete:p,there,link,old",
          formula: "\\texttt{Node *old = p->next;}",
        },
        {
          say: "Now twenty jumps over it. It gets the way to forty, which is stored in the old node.",
          text: "Now 20 jumps over it. It gets the way to 40, which is stored in the old node.",
          cue: "delete:p,there,cut,jump,old",
          formula: "\\texttt{p->next = old->next;}",
        },
        {
          say: "Then give its memory back. Without the pointer old, nobody could find the node any more.",
          text: "Then give its memory back. Without the pointer `old`, nobody could find the node any more.",
          cue: "delete:p,gone,jump",
          formula: "\\texttt{delete old;}",
        },
        {
          say: "When the first node has to go, there is no node before it. Keep it in old.",
          text: "When the first node has to go, there is no node before it. Keep it in `old`.",
          cue: "first:was",
          formula: "\\texttt{Node *old = head;}",
        },
        {
          say: "Then head moves on to the second node, and the old one can be deleted.",
          text: "Then `head` moves on to the second node, and the old one can be deleted.",
          cue: "first:now",
          formula: "\\texttt{head = head->next;}",
        },
      ],
      stop: {
        question:
          "Somebody writes only `p->next = p->next->next;`. The list looks right. What is wrong?",
        say: "Somebody lets p jump over a node, and writes nothing more. The list looks right. What is wrong?",
        choices: [
          "The node stays in memory, and nobody can reach it",
          "The rest of the list is lost",
          "`head` leads to a deleted node",
          "The last node has no null any more",
        ],
        answer: 0,
        because:
          "C++ has no garbage collector. Keep the node in `old` first, and call `delete old;`, or its memory is lost until the program ends.",
      },
    },
    {
      id: "cost",
      title: "How long does it take?",
      lines: [
        {
          say: "To visit the list, follow the pointers until null comes. That is one step for each node, so with n nodes it takes n steps.",
          text: "To visit the list, follow the pointers until null comes. That is one step for each node, so $n$ nodes take $n$ steps: $O(n)$.",
          cue: "walk:5",
        },
        {
          say: "To cut out one node, you change only one pointer. That takes the same time in every list, however long it is.",
          text: "To cut out one node, you change only one pointer. That takes the same time in every list, however long it is: $O(1)$.",
          cue: "delete:p,there,cut,jump,old",
        },
        {
          say: "But first you have to find the node before it. In the worst case you walk through the whole list.",
          text: "But first you have to find the node before it. In the worst case you walk through the whole list, so $O(n)$.",
          cue: "cost:5",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Start with the node, and draw three of them with head and null.",
          cue: "write:1",
        },
        {
          say: "To insert, first the arrow of the new node, then the arrow to it. Draw both steps.",
          cue: "write:3",
        },
        {
          say: "To delete: keep it, jump over it, free it.",
          cue: "write:6",
        },
        {
          say: "Never forget the first node, where head has to move.",
          cue: "write:7",
        },
        {
          say: "For the time, say what is counted: the steps to find the place, and the pointers that change.",
          cue: "write:8",
        },
      ],
    },
  ],
  practice: (rand) => {
    const values = rand.mix([12, 25, 31, 44, 58]).slice(0, 4);
    const many = rand.of([120, 250, 400]);
    const k = rand.of([5, 6, 8, 9]);
    const gone = rand.of([1, 2]);
    const left = values.filter((_, i) => i !== gone);
    return [
      number(
        `What does this program print?${listing(`
struct Node {
  int value;
  Node *next;
};
int main() {
  int v[4] = {${values.join(", ")}};
  Node *head = NULL;
  for (int i = 0; i < 4; i++) {
    Node *n = new Node;
    n->value = v[i];
    n->next = head;
    head = n;
  }
  cout << head->next->next->value;
}`)}`,
        values[1],
        "",
        `Each new node goes to the front, so the list is ${values.toReversed().join(", ")}. \`head\` leads to ${values[3]}, and two steps further is ${values[1]}.`,
        0.5,
      ),
      order(
        rand,
        "Delete the value 30 from the middle of a list. Put the steps in order.",
        [
          "Walk with `p` to the node before 30",
          "`Node *old = p->next;`",
          "`p->next = old->next;`",
          "`delete old;`",
        ],
        "First keep the node, or you can't find it later. After `delete old;` you may not use `old->next` any more, so the jump comes before it.",
      ),
      number(
        `\`Node *p = head;\` leads to node number 1. How often do you need \`p = p->next;\`, until \`p\` is at the node before number ${k}?`,
        k - 2,
        "times",
        `The node before number ${k} is number ${k - 1}. From number 1 that is ${k - 1} - 1 = ${k - 2} steps.`,
        0.5,
      ),
      number(
        `An array holds ${many} values, and a new one has to go to the front. How many values have to move?`,
        many,
        "",
        `All ${many} of them, each by one place. In a linked list no value moves. Only two pointers change: \`n->next\` and \`head\`.`,
        0.5,
      ),
      sort(
        rand,
        "Which steps take the same time however long the list is, and which grow with it?",
        {
          "$O(1)$, always the same": [
            "Put a node in at the front",
            "Cut out the node behind `p`",
          ],
          "$O(n)$, grows with the list": [
            "Print all values",
            "Find the value 30",
            "Reach the last node from `head`",
          ],
        },
        "Changing pointers doesn't depend on the length. Walking does, because a list can only be followed from node to node.",
      ),
      choice(
        rand,
        "A list has only one node, and you delete it with `old = head; head = head->next; delete old;`. What is in `head` now?",
        [
          "Null, because the last pointer was null",
          "The address of the deleted node",
          "The address of a new, empty node",
          "Nothing useful, so you have to set it by hand",
        ],
        "The only node is also the last one, so its `next` is null. `head` copies it, and that is just how an empty list looks.",
      ),
      number(
        `The list is ${values.join(", ")}. \`p\` leads to the node with ${values[gone - 1]}. Then \`p->next = p->next->next;\` runs. What is the sum of the values that are still in the list?`,
        left.reduce((sum, one) => sum + one, 0),
        "",
        `\`p\` jumps over the next node, and that is ${values[gone]}. What is left is ${left.join(" + ")} = ${left.reduce((sum, one) => sum + one, 0)}.`,
        0.5,
      ),
    ];
  },
  written: [
    (rand) => {
      const values = rand.mix([15, 28, 36, 47]);
      const gone = rand.of([0, 1, 2]);
      return {
        ask: `Write a C++ program with a class for a linked list. It can add a value at the end, delete a value, and print the list. In \`main\`, add ${values.slice(0, 3).join(", ")} and ${values[3]}, and then delete ${values[gone]}.`,
        guide: [
          [
            2,
            `The node, and an empty list${listing(`
#include <iostream>
using namespace std;
struct Node {
  int value;
  Node *next;
};
class List {
  Node *head;
public:
  List() { head = NULL; }`)}`,
          ],
          [
            2,
            `Add: the first node goes into \`head\`. All others go behind the last one${listing(`
  void add(int x) {
    Node *n = new Node;
    n->value = x;
    n->next = NULL;
    if (head == NULL) {
      head = n;
      return;
    }
    Node *p = head;
    while (p->next != NULL)
      p = p->next;
    p->next = n;
  }`)}`,
          ],
          [
            3,
            `Delete: the first node moves \`head\`. For all others, \`p\` stops before the node${listing(`
  void remove(int x) {
    if (head == NULL) return;
    if (head->value == x) {
      Node *old = head;
      head = head->next;
      delete old;
      return;
    }
    Node *p = head;
    while (p->next != NULL
           && p->next->value != x)
      p = p->next;
    if (p->next == NULL) return;
    Node *old = p->next;
    p->next = old->next;
    delete old;
  }`)}`,
          ],
          [
            1,
            `Print: walk until null comes${listing(`
  void show() {
    Node *p = head;
    while (p != NULL) {
      cout << p->value << " ";
      p = p->next;
    }
    cout << endl;
  }
};`)}`,
          ],
          [
            1,
            `\`main\` prints \`${values.join(" ")}\` and then \`${values.filter((_, i) => i !== gone).join(" ")}\`${listing(`
int main() {
  List l;
  l.add(${values[0]});
  l.add(${values[1]});
  l.add(${values[2]});
  l.add(${values[3]});
  l.show();
  l.remove(${values[gone]});
  l.show();
  return 0;
}`)}`,
          ],
        ],
      };
    },
    () => ({
      ask: "Show with a drawing how a node is deleted from the middle of a linked list. How long does it take to visit the whole list, and how long to delete one item?",
      guide: [
        [
          2,
          "The drawing: `p` at the node before, `old` at the node that goes, and the new arrow that jumps over it",
        ],
        [
          1,
          "The three lines: `old = p->next;`, `p->next = old->next;`, `delete old;`",
        ],
        [1, "Visit: one step for each of the $n$ nodes, so $O(n)$"],
        [
          1,
          "Delete: finding the node before it takes up to $n$ steps, so $O(n)$. Changing the pointer alone is $O(1)$, also when the node is the first one",
        ],
      ],
      figure: {
        label:
          "The list 10, 20, 30, 40. The pointer of 20 jumps over 30 and leads to 40. The node 30 is cut out.",
        draw: removed,
      },
    }),
  ],
  past: {
    test: ["c7d72e75-ec73-405b-a7eb-3bc7db8a5505"],
    final: [],
  },
};
export default lesson;
