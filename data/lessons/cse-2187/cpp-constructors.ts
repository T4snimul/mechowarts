import { arrow, box, line, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { code, listing, object } from "./parts-cpp";

const lesson: Lesson = {
  id: "cpp-constructors",
  course: "CSE 2187",
  title: "Constructors and destructors",
  topics: ["Class and Object", "OPP with C++"],
  asked:
    "In five of the eight finals, for 2 to 5 marks a part, and once in a class test for 7. They ask for a small program, or when objects are destroyed.",
  recap: "write",
  stages: {
    birth: {
      label:
        "An object without a constructor holds an unknown value. The constructor Tank sets litres to 0. At the end the destructor runs, and the object is gone.",
      draw: [
        object(20, 90, 210, "no constructor", ["litres = ?"], { part: "raw" }),
        arrow(320, 119, 422, 119, { part: "made", tone: "action" }),
        text(364, 82, "Tank( )", { part: "made", tone: "action" }),
        object(430, 90, 220, "a", ["litres = 0"], { part: "made life" }),
        arrow(540, 153, 540, 292, { part: "gone", tone: "action" }),
        text(520, 222, "~Tank( )", { part: "gone", tone: "action", at: "end" }),
        box(430, 300, 220, 58, "gone", {
          part: "gone",
          tone: "soft",
          dashed: true,
        }),
      ],
    },
    tank: {
      steps: code(
        "class Tank {",
        "  int litres;",
        "public:",
        "  Tank() { litres = 0; }",
        "  Tank(int l) { litres = l; }",
        '  ~Tank() { cout << "gone "; }',
        "};",
      ),
    },
    make: {
      head: ["You write", "What runs"],
      rows: [
        ["`Tank a;`", "`Tank()`"],
        ["`Tank b(40);`", "`Tank(int)`"],
        ["`Tank c = 40;`", "`Tank(int)`"],
        ["`int x = 10;`", "`x` starts at 10"],
        ["`int x(10);`", "`x` starts at 10"],
      ],
    },
    life: {
      label:
        "Three bars over time. The global object lives from before main until after main. The local one lives from its line to the end of main. The one in an inner block lives only inside that block.",
      draw: [
        line(140, 30, 140, 340, { dashed: true, tone: "soft", part: "main" }),
        line(550, 30, 550, 340, { dashed: true, tone: "soft", part: "main" }),
        box(50, 50, 590, 56, "global", { part: "global" }),
        box(210, 150, 340, 56, "local", { part: "local" }),
        box(300, 250, 130, 56, "inner", { part: "inner", tone: "action" }),
        arrow(30, 340, 660, 340),
        text(140, 374, "main starts", { part: "main" }),
        text(550, 374, "main ends", { part: "main" }),
      ],
    },
    log: {
      head: ["What happens", "Prints"],
      rows: [
        ["`Tank g(1);` global", "`+1`"],
        ["`Tank a(2);` in `main`", "`+2`"],
        ["`Tank b(3);` in `main`", "`+3`"],
        ["last `}` of `main`", "`-3 -2`"],
        ["the program ends", "`-1`"],
      ],
    },
    address: {
      head: ["", "Function", "Constructor"],
      rows: [
        ["Who calls it", "you", "the compiler"],
        ["Return type", "yes", "none"],
        ["Address", "`&Tank::get`", "not allowed"],
      ],
    },
    write: {
      steps: [
        "Constructor: name of the class, no return type",
        "It runs by itself, so no value stays unknown",
        "Code: `Tank()` and `Tank(int l)`",
        "Destructor: `~Tank()`, no arguments",
        "Local: dies at `}`. Global: after `main`",
      ],
    },
  },
  scenes: [
    {
      id: "why",
      title: "The first value",
      lines: [
        {
          say: "You make a tank and forget to set its litres. Then it holds whatever was in that memory before.",
          cue: "birth:raw",
        },
        {
          say: "A constructor takes care of that. It is a function that runs by itself when an object is made.",
          text: "A **constructor** takes care of that. It is a function that runs by itself when an object is made.",
          cue: "birth:made",
        },
        {
          say: "It has the same name as the class, and no return type, not even void.",
          text: "It has the same name as the class, and no return type, not even `void`.",
          cue: "tank:4",
        },
        {
          say: "A destructor is its partner. It runs when the object dies, and it can close a file or give memory back.",
          text: "A **destructor** is its partner. It runs when the object dies, and it can close a file or give memory back.",
          cue: "birth:gone,life",
        },
        {
          say: "Its name has a tilde in front. It takes no arguments, so a class has only one.",
          text: "Its name has a tilde in front: `~Tank`. It takes no arguments, so a class has only one.",
          cue: "tank:6",
        },
      ],
    },
    {
      id: "values",
      title: "Constructors with values",
      lines: [
        {
          say: "Often you know the first value. A parameterized constructor takes it as an argument.",
          text: "Often you know the first value. A **parameterized constructor** takes it as an argument.",
          cue: "make:2",
        },
        {
          say: "A class can have several constructors, when their arguments differ. The compiler takes the one that fits.",
          cue: "make:3",
        },
        {
          say: "Even a plain int can be written like this. With an equals sign or with brackets, x starts at ten.",
          text: "Even a plain `int` can be written like this. With `=` or with brackets, `x` starts at 10.",
          cue: "make:5",
        },
        {
          say: "The body may stand below the class. Then write the name of the class, two colons, and the name again.",
          cue: "tank:5",
          formula: "\\texttt{Tank::Tank(int l)}",
        },
        {
          say: "Without any constructor, the compiler gives you an empty one. As soon as you write your own, that gift is gone.",
          cue: "tank:5",
          formula: "",
        },
      ],
      stop: {
        question:
          "A class `Fan` has only the constructor `Fan(int v)`. What does `Fan f;` do?",
        say: "A class has only one constructor, and it takes a whole number. What happens when you make an object without any value?",
        choices: [
          "`v` becomes 0",
          "`v` gets a random value",
          "It doesn't compile",
          "It makes `f` without a constructor",
        ],
        answer: 2,
        because:
          "You wrote a constructor, so the compiler adds no empty one. Nothing fits `Fan f;`. Write `Fan()` as well, or `Fan f(3);`.",
      },
    },
    {
      id: "life",
      title: "When objects die",
      lines: [
        {
          say: "A global object is made before main starts. It is destroyed after main has ended, when the program closes.",
          text: "A **global** object is made before `main` starts. It is destroyed after `main` has ended, when the program closes.",
          cue: "life:global,main",
        },
        {
          say: "A local object is made when the program reaches its line. It dies at the closing brace of its block.",
          text: "A **local** object is made when the program reaches its line. It dies at the closing brace of its block.",
          cue: "life:local,inner",
        },
        {
          say: "So a declaration is an action statement in C plus plus. It really does something, because a constructor may run.",
          text: "So a declaration is an **action statement** in C++. It really does something, because a constructor may run.",
          cue: "life:local,inner",
        },
        {
          say: "Several objects in one block die in reverse. The last one made goes first, like plates in a pile.",
          cue: "log:4",
        },
        {
          say: "Here each constructor prints a plus, and each destructor a minus. The global tank is made first, and dies last.",
          cue: "log:5",
        },
      ],
      stop: {
        question:
          "The constructor prints `+` and the number, the destructor `-` and the number. What does `{ Tank a(1); Tank b(2); }` print?",
        say: "The constructor prints a plus and the number, and the destructor a minus and the number. What does this block print?",
        choices: ["`+1 +2 -1 -2`", "`+1 +2 -2 -1`", "`+1 -1 +2 -2`", "`+1 +2`"],
        answer: 1,
        because:
          "Both live until the brace. There `b` dies first, because it was made last.",
      },
    },
    {
      id: "address",
      title: "No address",
      lines: [
        {
          say: "Can you take the address of a constructor? No. The same is true for a destructor.",
          cue: "address:3",
        },
        {
          say: "You never call a constructor on an object that is there. It belongs to the making of the object, so the language gives no address for it.",
          cue: "address:3",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Say what a constructor is: the name of the class, no return type, and it runs by itself.",
          cue: "write:1",
        },
        {
          say: "Say why we need it. No object starts with an unknown value.",
          cue: "write:2",
        },
        {
          say: "Then write a class with an empty constructor, and one with an argument. Add the destructor with its tilde.",
          cue: "write:4",
        },
        {
          say: "For the life of objects, let both of them print. Then the output proves what you say.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [a, b, c] = rand.mix([3, 5, 8, 11, 14]);
    const rounds = rand.of([3, 4, 6]);
    return [
      number(
        `What does this program print?${listing(`
int load = 0;
class Box {
  int kg;
public:
  Box(int k) { kg = k; load += kg; }
  ~Box() { load -= kg; }
};
int main() {
  Box a(${a});
  {
    Box b(${b});
  }
  Box c(${c});
  cout << load;
}`)}`,
        a + c,
        "",
        `\`b\` dies at the inner brace and takes its ${b} away again. At the output \`a\` and \`c\` are alive: ${a} + ${c} = ${a + c}.`,
        0.5,
      ),
      order(
        rand,
        `Every constructor and destructor prints a line. Put the lines in order.${listing(`
Tank g("g");
int main() {
  Tank a("a");
  { Tank b("b"); }
  Tank c("c");
}`)}`,
        [
          "g made",
          "a made",
          "b made",
          "b gone",
          "c made",
          "c gone",
          "a gone",
          "g gone",
        ],
        "The global one is first and last. `b` lives only in its block. At the end of `main`, the last one made goes first.",
      ),
      choice(
        rand,
        "A class `Pump` has a member `flow`. Which of these is a right constructor?",
        [
          "`Pump(int f) { flow = f; }`",
          "`void Pump(int f) { flow = f; }`",
          "`Pump::int(f) { flow = f; }`",
          "`~Pump(int f) { flow = f; }`",
        ],
        "A constructor has no return type, not even `void`. With a tilde it would be a destructor, and that one takes no arguments.",
      ),
      sort(
        rand,
        "A class has the constructors `Plate()`, `Plate(int)` and `Plate(int, float)`. Which one runs?",
        {
          "`Plate()`": ["`Plate p;`", "`Plate q[3];`"],
          "`Plate(int)`": ["`Plate p(4);`", "`Plate p = 7;`"],
          "`Plate(int, float)`": ["`Plate p(2, 1.5f);`"],
        },
        "The number and the types of the values choose the constructor. An array without values uses the empty one for each object.",
      ),
      number(
        `The constructor adds 1 to \`born\`, the destructor adds 1 to \`dead\`. How big is \`dead\` right after this loop?${listing(`
Tank first;
for (int i = 0; i < ${rounds}; i++) {
  Tank t;
}`)}`,
        rounds,
        "",
        `\`t\` is made and destroyed in each of the ${rounds} rounds, because the brace of the loop closes its block. \`first\` is still alive.`,
        0.5,
      ),
      choice(
        rand,
        "Can a program take the address of a constructor?",
        [
          "No, and it can't take that of a destructor",
          "Yes, with `&` like any member function",
          "No, but it can take that of a destructor",
          "Only when the constructor is public",
        ],
        "The compiler calls both of them, when an object is made and when it dies. The language gives no address for them.",
      ),
    ];
  },
  written: [
    (rand) => {
      const side = rand.of([4, 5, 6]);
      const [w, h] = rand.of([
        [2.5, 1.5],
        [3.5, 2.5],
        [1.5, 0.5],
      ]);
      return {
        ask: "Write a C++ program with a class `Rect` whose constructor is overloaded: without a value the sides are 1, one `int` makes a square, and two `float` values give both sides. A function gives the area. Write the bodies outside the class with the scope resolution operator.",
        guide: [
          [
            2,
            `The class, with three constructors that differ in their arguments${listing(`
#include <iostream>
using namespace std;
class Rect {
  float w, h;
public:
  Rect();
  Rect(int a);
  Rect(float a, float b);
  float area();
};`)}`,
          ],
          [
            2,
            `The bodies, each with \`Rect::\` in front and without a return type for the constructors${listing(`
Rect::Rect() { w = h = 1; }
Rect::Rect(int a) { w = h = a; }
Rect::Rect(float a, float b) {
  w = a;
  h = b;
}
float Rect::area() { return w * h; }`)}`,
          ],
          [
            1,
            `One object for each constructor${listing(`
int main() {
  Rect r1, r2(${side}), r3(${w}f, ${h}f);
  cout << r1.area() << endl;
  cout << r2.area() << endl;
  cout << r3.area() << endl;
  return 0;
}`)}\n\nIt prints 1 ${side * side} ${w * h}, each on its own line.`,
          ],
        ],
      };
    },
    () => ({
      ask: "When is a local object destroyed, and when a global one? Prove it with a program and its output.",
      guide: [
        [
          1,
          "A local object dies when the program leaves the block it was made in. A global one lives until the program ends, after `main`",
        ],
        [
          2,
          `A class whose constructor and destructor print${listing(`
#include <iostream>
using namespace std;
class Lamp {
  int id;
public:
  Lamp(int i) {
    id = i;
    cout << "on " << id << endl;
  }
  ~Lamp() {
    cout << "off " << id << endl;
  }
};`)}`,
        ],
        [
          1,
          `One global object, one in \`main\` and one in an inner block${listing(`
Lamp g(1);
int main() {
  Lamp a(2);
  {
    Lamp b(3);
  }
  cout << "end of main" << endl;
  return 0;
}`)}`,
        ],
        [
          2,
          "The output:\n\n```text\non 1\non 2\non 3\noff 3\nend of main\noff 2\noff 1\n```\n\nLamp 3 dies at the inner brace, lamp 2 at the end of `main`, and the global lamp 1 last",
        ],
      ],
    }),
  ],
  past: {
    test: ["37159d22-78f1-421c-af97-ae73cd7b8006"],
    final: [
      "616a4855-1a8e-4956-99ed-0ece65fb118a",
      "5cff156b-85d5-4dad-a8c9-79ab335089fa",
      "16a01f26-2548-49b6-bee7-987e4a3ee99d",
      "1a815a07-dd81-4a14-a8c3-a57b687668ee",
      "4e701b0c-3de8-42bd-9dd0-784c7a640675",
      "aa4be751-b76c-467b-943e-5f7a5ce2abc2",
    ],
  },
};
export default lesson;
