import { arrow, box, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { classBox, code, listing, object } from "./parts-cpp";

const lesson: Lesson = {
  id: "cpp-oop-ideas",
  course: "CSE 2187",
  title: "The ideas of OOP, friends and statics",
  topics: ["OPP with C++"],
  asked:
    "In every one of the eight finals, for 2 to 4 marks a part: the four ideas, friend functions, static members, C against C++. A class test gave 7 marks for C against C++.",
  recap: "write",
  stages: {
    styles: {
      label:
        "On the left the structured style: three functions around shared data, and all of them reach it. On the right the object oriented style: two objects, each with its own data inside and its functions around it.",
      draw: [
        text(150, 24, "structured", { part: "old" }),
        box(80, 170, 140, 62, "data", { part: "old", tone: "action" }),
        box(20, 60, 110, 54, "f( )", { part: "old" }),
        box(170, 60, 110, 54, "g( )", { part: "old" }),
        box(95, 300, 110, 54, "h( )", { part: "old" }),
        arrow(80, 118, 120, 162, { part: "old" }),
        arrow(222, 118, 182, 162, { part: "old" }),
        arrow(150, 296, 150, 240, { part: "old" }),
        text(510, 24, "object oriented", { part: "new" }),
        path("M370 60H650V200H370z", { part: "new" }),
        box(390, 78, 110, 104, "data", { part: "new", tone: "action" }),
        text(575, 106, "f( )", { part: "new" }),
        text(575, 156, "g( )", { part: "new" }),
        path("M370 250H650V390H370z", { part: "new" }),
        box(390, 268, 110, 104, "data", { part: "new", tone: "action" }),
        text(575, 320, "h( )", { part: "new" }),
        arrow(510, 246, 510, 206, { part: "new" }),
      ],
    },
    four: {
      head: ["Idea", "In one line"],
      rows: [
        ["Encapsulation", "data and functions in one unit"],
        ["Abstraction", "show what it does, hide how"],
        ["Inheritance", "a new class from an old one"],
        ["Polymorphism", "one name, many forms"],
      ],
    },
    pals: {
      label:
        "Two classes, Arm with a private load and Cart with a private limit. The function fits stands outside both, and arrows lead from it to the private data of both.",
      draw: [
        classBox(50, 60, 220, "Arm", ["load"], { part: "arm" }),
        classBox(410, 60, 220, "Cart", ["limit"], { part: "cart" }),
        text(160, 206, "private", { part: "arm", tone: "soft" }),
        text(520, 206, "private", { part: "cart", tone: "soft" }),
        box(230, 310, 220, 64, "fits( )", { part: "friend", tone: "action" }),
        arrow(290, 304, 215, 232, { part: "one", tone: "action" }),
        arrow(390, 304, 465, 232, { part: "two", tone: "action" }),
        text(340, 262, "friend", { part: "friend", tone: "action" }),
      ],
    },
    friend: {
      steps: code(
        "class Cart;",
        "class Arm {",
        "  int load;",
        "  friend bool fits(Arm, Cart);",
        "};",
        "class Cart {",
        "  int limit;",
        "  friend bool fits(Arm, Cart);",
        "};",
      ),
    },
    shared: {
      label:
        "Three robots, each with its own id: 1, 2 and 3. Above them stands one value made = 3, which all three share.",
      draw: [
        box(220, 50, 240, 70, "made = 3", { part: "one", tone: "action" }),
        text(340, 20, "static", { part: "one", tone: "action" }),
        arrow(120, 246, 262, 126, { part: "one", tone: "soft" }),
        arrow(340, 246, 340, 126, { part: "one", tone: "soft" }),
        arrow(560, 246, 418, 126, { part: "one", tone: "soft" }),
        object(40, 306, 160, "a", ["id = 1"], { part: "own" }),
        object(260, 306, 160, "b", ["id = 2"], { part: "own" }),
        object(480, 306, 160, "c", ["id = 3"], { part: "own" }),
      ],
    },
    count: {
      steps: code(
        "class Robot {",
        "  static int made;",
        "public:",
        "  Robot() { made++; }",
        "  static int count()",
        "  { return made; }",
        "};",
        "int Robot::made = 0;",
      ),
    },
    versions: {
      head: ["C", "C++"],
      rows: [
        ["functions and `struct`", "also classes"],
        ["one function per name", "overloading"],
        ["`printf`, `scanf`", "`cout`, `cin`"],
        ["`malloc`, `free`", "`new`, `delete`"],
        ["pointers", "also references"],
        ["error codes", "`try`, `catch`"],
      ],
    },
    inline: {
      steps: code(
        "inline int twice(int x)",
        "{ return 2 * x; }",
        "cout << twice(4);",
        "cout << 2 * 4;  // may be left",
      ),
    },
    keywords: {
      head: ["Keyword", "Not a keyword"],
      rows: [
        ["`friend`", "`Friend`"],
        ["`const_cast`", "`const cast`"],
        ["`throw`", "`throws`"],
      ],
    },
    guard: {
      steps: code(
        "try {",
        "  if (d == 0) throw d;",
        "  cout << 100 / d;",
        "}",
        "catch (int e) {",
        '  cout << "divided by " << e;',
        "}",
      ),
    },
    write: {
      steps: [
        "Four ideas, one line of code for each",
        "`friend`: not a member, but may see private data",
        "`static`: once for the whole class",
        "C++ is C with classes and more",
        "Not pure: `main` stands outside every class",
      ],
    },
  },
  scenes: [
    {
      id: "ideas",
      title: "Why objects?",
      lines: [
        {
          say: "In structured programming, functions work on shared data. When a value is wrong, any of them can be the one who changed it.",
          text: "In **structured programming**, functions work on shared data. When a value is wrong, any of them can be the one who changed it.",
          cue: "styles:old",
        },
        {
          say: "Object oriented programming gives each object its own data. Others have to ask its functions. So a mistake is found in one place.",
          text: "**Object oriented programming** gives each object its own data. Others have to ask its functions. So a mistake is found in one place.",
          cue: "styles:new",
        },
        {
          say: "Four ideas carry it. Encapsulation keeps data and functions together. Abstraction shows what a thing does, and hides how.",
          text: "Four ideas carry it. **Encapsulation** keeps data and functions together. **Abstraction** shows what a thing does, and hides how.",
          cue: "four:2",
        },
        {
          say: "Inheritance makes a new class from an old one. And polymorphism gives one name many forms.",
          text: "**Inheritance** makes a new class from an old one. And **polymorphism** gives one name many forms.",
          cue: "four:4",
        },
      ],
    },
    {
      id: "friend",
      title: "A friend of the class",
      lines: [
        {
          say: "Can this cart carry this arm? The answer needs two private values, from two classes.",
          cue: "pals:arm,cart",
        },
        {
          say: "With the word friend, a class lets one chosen function see its private data.",
          text: "With the word `friend`, a class lets one chosen function see its private data.",
          cue: "pals:arm,friend,one",
        },
        {
          say: "One function can be a friend of two classes. Each of them has to name it.",
          cue: "pals:arm,cart,friend,one,two",
        },
        {
          say: "The first line only announces the cart, because the arm already speaks of it.",
          text: "The first line only announces `Cart`, because `Arm` already speaks of it.",
          cue: "friend:4",
        },
        {
          say: "A friend is no member. So it is called without a dot, and it gets the objects as arguments.",
          cue: "friend:9",
          formula: "\\texttt{if (fits(a, c))}",
        },
        {
          say: "A whole class can be a friend too. But friendship goes one way. Your friend sees your data, and you don't see his.",
          text: "A whole class can be a friend too, with `friend class Cart;`. But friendship goes one way. `Cart` sees the data of `Arm`, and not the other way round.",
          cue: "pals:arm,cart",
          formula: "",
        },
      ],
      stop: {
        question:
          "`Arm` contains `friend class Cart;`. Whose private data can be used by whom?",
        say: "The class arm says that the class cart is its friend. Whose private data can be used by whom?",
        choices: [
          "`Cart` can use that of `Arm`",
          "`Arm` can use that of `Cart`",
          "Each can use that of the other",
          "`main` can use that of both",
        ],
        answer: 0,
        because:
          "The class that writes `friend` opens its own door. `Arm` opened it for `Cart`, and `Cart` has not opened anything.",
      },
    },
    {
      id: "static",
      title: "One value for all",
      lines: [
        {
          say: "Normally every object has its own values. A static member exists only once, and all objects share it.",
          text: "Normally every object has its own values. A **static member** exists only once, and all objects share it.",
          cue: "shared:one,own",
        },
        {
          say: "That is how a class can count its objects. Every constructor adds one to the same number.",
          cue: "count:4",
        },
        {
          say: "Below the class, write it once more with its first value. That line gives it memory.",
          cue: "count:8",
        },
        {
          say: "A static function belongs to the class, so you call it without an object.",
          text: "A `static` function belongs to the class, so you call it without an object.",
          cue: "count:6",
          formula: "\\texttt{cout << Robot::count();}",
        },
        {
          say: "It has no object, so there are limits. It has no this pointer, it can use only static members directly, and it can't be virtual.",
          text: "It has no object, so there are limits: no `this` pointer, only static members directly, and it can't be `virtual`.",
          cue: "count:6",
        },
      ],
      stop: {
        question:
          "The constructor does `made++`, and `made` is static. After `Robot a, b, c;`, how big is `a.made`, if it is public?",
        say: "The constructor adds one to a static member. Three robots are made. How big is this member, when you look at it through the first robot?",
        choices: ["1", "0", "3", "Each robot has another value"],
        answer: 2,
        because:
          "There is only one `made` for the whole class. All three constructors added to it, and every robot shows the same 3.",
      },
    },
    {
      id: "versions",
      title: "C, C++ and small words",
      lines: [
        {
          say: "C plus plus grew out of C. Nearly all of C still works, and classes came on top. These pairs answer the question for the differences.",
          text: "C++ grew out of C. Nearly all of C still works, and classes came on top. These pairs answer the question for the differences.",
          cue: "versions:6",
        },
        {
          say: "It is not purely object oriented. Main and other functions stand outside every class, a plain int is no object, and a friend gets around the walls.",
          text: "It is not purely object oriented. `main` stands outside every class, a plain `int` is no object, and a friend gets around the walls.",
          cue: "write:5",
        },
        {
          say: "An inline function is a wish. The compiler may copy its short body into the place of the call, and save the jump.",
          text: "An `inline` function is a wish. The compiler may copy its short body into the place of the call, and save the jump.",
          cue: "inline:4",
        },
        {
          say: "For errors, put the risky code into try. When something is wrong, throw jumps out of it, and catch takes over.",
          text: "For errors, put the risky code into `try`. When something is wrong, `throw` jumps out of it, and `catch` takes over.",
          cue: "guard:7",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Name the four ideas, and give each one a line of code or an example.",
          cue: "write:1",
        },
        {
          say: "For a friend, write a class with private data, the friend line, and the function outside.",
          cue: "write:2",
        },
        {
          say: "For static, count the objects of a class. For the two languages, write the pairs, and say why it isn't pure.",
          text: "For `static`, count the objects of a class. For C and C++, write the pairs, and say why C++ isn't pure.",
          cue: "write:5",
        },
        {
          say: "And if you are asked for keywords: they are all in small letters, and without a space.",
          cue: "keywords:3",
        },
      ],
    },
  ],
  practice: (rand) => {
    const loop = rand.of([4, 5, 7]);
    const start = rand.of([10, 20, 100]);
    const a = rand.of([6, 8, 9]);
    const b = rand.of([3, 5, 7]);
    return [
      number(
        `What does this program print?${listing(`
class Bolt {
public:
  static int made;
  Bolt() { made++; }
};
int Bolt::made = ${start};
int main() {
  Bolt x;
  for (int i = 0; i < ${loop}; i++)
    Bolt y;
  cout << Bolt::made;
}`)}`,
        start + 1 + loop,
        "",
        `\`made\` exists once and starts at ${start}. One constructor runs for \`x\`, and one in each of the ${loop} rounds: ${start} + 1 + ${loop} = ${start + 1 + loop}.`,
        0.5,
      ),
      number(
        `What does this program print?${listing(`
class R;
class L {
  int n;
public:
  L(int k) { n = k; }
  friend int mix(L p, R q);
};
class R {
  int n;
public:
  R(int k) { n = k; }
  friend int mix(L p, R q);
};
int mix(L p, R q) {
  return p.n * q.n;
}
int main() {
  L p(${a});
  R q(${b});
  cout << mix(p, q);
}`)}`,
        a * b,
        "",
        `\`mix\` is a friend of both classes, so it may read both private values: ${a} times ${b} = ${a * b}.`,
        0.5,
      ),
      choice(
        rand,
        "`count` is a static function of `Robot`, and `id` is a normal member. What is not allowed inside `count`?",
        [
          "`return id;`",
          "`return made;`, where `made` is static",
          "`int n = 0;`",
          "`cout << made;`, where `made` is static",
        ],
        "A static function runs without an object. So nobody knows whose `id` is meant. A static member has no owner, so it is fine.",
      ),
      sort(
        rand,
        "Which of the four ideas is it?",
        {
          Encapsulation: ["`private` data with public functions around it"],
          Inheritance: ["`class Arm : public Robot`"],
          Polymorphism: [
            "`p->work();` does something else for each object",
            "Two functions `area` with different arguments",
          ],
          Abstraction: ["You call `sort()` without knowing how it sorts"],
        },
        "Encapsulation binds and protects, abstraction leaves out the inside, inheritance builds on a class, and polymorphism gives one name many forms.",
      ),
      sort(
        rand,
        "Is it a keyword of C++?",
        {
          Keyword: ["`mutable`", "`friend`", "`static_cast`"],
          "Not a keyword": ["`Virtual`", "`pointer`", "`const cast`"],
        },
        "Keywords have only small letters and no space. `const_cast` is one, but with an underscore. `pointer` is a normal word that you may use as a name.",
      ),
      rand.of([
        () =>
          choice(
            rand,
            "Which sentence shows best that C++ is not purely object oriented?",
            [
              "`main` is a function outside every class",
              "A class can have a constructor",
              "The data of a class can be private",
              "A class can inherit from two classes",
            ],
            "In a pure language everything is an object or part of one. In C++ you can write a whole program without any class.",
          ),
        () =>
          choice(
            rand,
            "How far can you follow the ideas of OOP in plain C?",
            [
              "Partly: a `struct` can hold data and pointers to functions",
              "Fully: C has the word `class` as well",
              "Fully: every C function can be `private`",
              "Not at all: C can't keep two values together",
            ],
            "A structure with pointers to functions looks a little like an object. But C has no private members, no inheritance and no virtual functions, so you have to do all of it by hand.",
          ),
      ])(),
      order(
        rand,
        "`fits` is a friend of `Arm` and of `Cart`. Put the parts of the file in order.",
        [
          "`class Cart;`",
          "`class Arm { ... friend bool fits(Arm, Cart); };`",
          "`class Cart { ... friend bool fits(Arm, Cart); };`",
          "`bool fits(Arm a, Cart c) { ... }`",
          "`int main() { ... }`",
        ],
        "`Arm` speaks of `Cart`, so `Cart` is announced first. The body of `fits` uses the data of both, so it comes after both classes.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [load, limit] = rand.of([
        [40, 65],
        [80, 50],
        [30, 30],
      ]);
      return {
        ask: "Can one function be a friend of two classes? Write a C++ program with a class `Arm`, which has a private load, and a class `Cart`, which has a private limit. A friend of both says if the cart can carry the arm.",
        guide: [
          [
            1,
            "Yes. Each class has to name the function as its friend. A friend is not a member, but it may use private data",
          ],
          [
            2,
            `Announce the second class, then write both. The \`friend\` line stands in each of them${listing(`
#include <iostream>
using namespace std;
class Cart;
class Arm {
  int load;
public:
  Arm(int l) { load = l; }
  friend bool fits(Arm a, Cart c);
};
class Cart {
  int limit;
public:
  Cart(int l) { limit = l; }
  friend bool fits(Arm a, Cart c);
};`)}`,
          ],
          [
            1,
            `The function without \`friend\` and without a class name, and \`main\`. It prints \`${load <= limit ? "it fits" : "too heavy"}\`${listing(`
bool fits(Arm a, Cart c) {
  return a.load <= c.limit;
}
int main() {
  Arm a(${load});
  Cart c(${limit});
  if (fits(a, c)) cout << "it fits";
  else cout << "too heavy";
  return 0;
}`)}`,
          ],
        ],
      };
    },
    () => ({
      ask: "What does a static member mean? Show it with a program that counts objects, and name two limits of a static function.",
      guide: [
        [
          1,
          "A static member exists once for the whole class. All objects share it, and it is there even without an object",
        ],
        [
          2,
          `A program that counts. It prints \`0 3\`${listing(`
#include <iostream>
using namespace std;
class Robot {
  static int made;
public:
  Robot() { made++; }
  static int count() { return made; }
};
int Robot::made = 0;
int main() {
  cout << Robot::count() << " ";
  Robot a, b, c;
  cout << Robot::count();
  return 0;
}`)}`,
        ],
        [
          1,
          "Two of these: it has no `this` pointer, it can use only static members directly, it can't be `virtual`",
        ],
      ],
    }),
  ],
  past: {
    test: [
      "247e02d7-e3f9-4911-82ec-427ebbe8db79",
      "1935ee33-0caf-457f-9ad4-5c7e86fe15cb",
    ],
    final: [
      "b14cc5fd-2777-4648-bc6a-ea0e4f5af081",
      "bd870e49-468e-4d0c-9d8b-507c0d2e35c7",
      "300a2d9f-597e-40e1-8eb1-b63acaa741d3",
      "6f742ef9-a296-424f-8e17-1b8bd3e12ca8",
      "f70e4037-4e03-4777-9a36-6c5e1db0ed71",
      "66932d66-8c50-4c0a-ae61-eeb89962088b",
    ],
  },
};
export default lesson;
