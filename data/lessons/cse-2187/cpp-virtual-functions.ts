import { arrow, box, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { code, listing, object } from "./parts-cpp";

/** An object with its hidden pointer, the table of its class, and functions. */
const table = [
  box(10, 86, 70, 58, "p", { part: "p" }),
  arrow(84, 115, 154, 115, { part: "p", tone: "action" }),
  object(160, 86, 180, "Arm a", ["vptr", "reach"], { part: "object" }),
  arrow(344, 115, 424, 115, { part: "vptr", tone: "action" }),
  object(430, 86, 220, "table of Arm", ["work"], {
    part: "table",
    tone: "action",
  }),
  arrow(540, 148, 540, 272, { part: "found", tone: "action" }),
  box(430, 280, 220, 62, "Arm::work( )", { part: "found", tone: "action" }),
  box(130, 280, 240, 62, "Robot::work( )", { part: "base", tone: "soft" }),
];

const lesson: Lesson = {
  id: "cpp-virtual-functions",
  course: "CSE 2187",
  title: "Virtual functions",
  topics: ["Polymorphism"],
  asked:
    "In seven of the eight finals, for 2 to 6 marks, and in a class test. Polymorphism with code comes most often, then overloading against overriding, and abstract classes.",
  recap: "write",
  stages: {
    point: {
      label:
        "A pointer p of the type Robot leads to an object of the class Arm. Without the word virtual, the call p->work() runs the function of Robot. With it, the function of Arm.",
      draw: [
        object(20, 70, 170, "Robot *p", ["address"], { part: "p" }),
        arrow(194, 99, 434, 99, { part: "p" }),
        object(440, 70, 210, "Arm a", ["an arm"], { part: "object" }),
        text(105, 200, "p->work( )", { part: "call" }),
        arrow(105, 224, 105, 288, {
          part: "early",
          only: true,
          tone: "action",
        }),
        arrow(182, 218, 470, 290, {
          part: "late",
          only: true,
          tone: "action",
        }),
        box(20, 296, 250, 62, "Robot::work( )", { part: "early base" }),
        box(420, 296, 230, 62, "Arm::work( )", { part: "late" }),
        text(330, 396, "by the type of the pointer", {
          part: "pointer",
          only: true,
          tone: "soft",
        }),
        text(340, 396, "by the type of the object", {
          part: "decides",
          only: true,
          tone: "soft",
        }),
      ],
    },
    base: {
      steps: code(
        "class Robot {",
        "public:",
        "  virtual void work()",
        '  { cout << "wait "; }',
        "};",
      ),
    },
    arm: {
      steps: code(
        "class Arm : public Robot {",
        "public:",
        "  void work()",
        '  { cout << "lift "; }',
        "};",
      ),
    },
    use: {
      steps: code("Arm a;", "Robot *p = &a;", "p->work();"),
    },
    table: {
      label:
        "The object a holds a hidden pointer called vptr. It leads to the table of the class Arm. The table holds the address of Arm::work. The function Robot::work is not used.",
      draw: table,
    },
    times: {
      head: ["", "Compile time", "Run time"],
      rows: [
        ["Done with", "overloading", "virtual functions"],
        ["Chosen by", "the compiler", "the object"],
        ["Binding", "early", "late"],
        ["Speed", "faster", "a bit slower"],
      ],
    },
    over: {
      head: ["", "Overloading", "Overriding"],
      rows: [
        ["Where", "one class, or none", "base and derived"],
        ["Arguments", "different", "the same"],
        ["Needs a base", "no", "yes"],
        ["Chosen at", "compile time", "run time"],
      ],
    },
    shape: {
      steps: code(
        "class Shape {",
        "public:",
        "  virtual double area() = 0;",
        "};",
        "Shape s;      // error",
        "Shape *p;     // fine",
      ),
    },
    square: {
      steps: code(
        "class Square : public Shape {",
        "  double a;",
        "public:",
        "  Square(double s) { a = s; }",
        "  double area()",
        "  { return a * a; }",
        "};",
      ),
    },
    write: {
      steps: [
        "One name, many forms",
        "`virtual void work()` in the base",
        "The same function again in the derived class",
        "`p->work();` through a base pointer",
        "`= 0` makes the class abstract: no objects",
      ],
    },
  },
  scenes: [
    {
      id: "problem",
      title: "The wrong function runs",
      lines: [
        {
          say: "Tell every robot to work, and each one does it in its own way. One order, many forms. That is polymorphism.",
          text: "Tell every robot to work, and each one does it in its own way. One order, many forms. That is **polymorphism**.",
          cue: "point:call,early,late",
        },
        {
          say: "The tool for it is a pointer of the base class. It may also lead to an object of a derived class, because an arm is a robot.",
          cue: "point:p,object",
        },
        {
          say: "But try it, and you are surprised. The arm waits like a plain robot, and doesn't lift anything.",
          cue: "point:p,object,call,early,pointer",
        },
        {
          say: "The compiler chose the function before the program ran. All it could see was the type of the pointer.",
          cue: "point:p,call,early,pointer",
        },
      ],
    },
    {
      id: "virtual",
      title: "The word virtual",
      lines: [
        {
          say: "Write virtual in front of the function in the base class. Now the object decides.",
          text: "Write `virtual` in front of the function in the base class. Now the object decides.",
          cue: "base:3",
        },
        {
          say: "The derived class writes the same function again, with the same arguments. That is called overriding.",
          text: "The derived class writes the same function again, with the same arguments. That is called **overriding**.",
          cue: "arm:4",
        },
        {
          say: "The call looks as before, but now the arm lifts.",
          cue: "point:p,object,call,late,decides",
        },
        {
          say: "How does it find the right one? Each object carries a hidden pointer to a table of its class.",
          text: "How does it find the right one? Each object carries a hidden pointer to a table of its class, the **vtable**.",
          cue: "table:p,object,vptr,table",
        },
        {
          say: "In the table is the address of the function of the arm. The program looks it up when the call happens. That is late binding.",
          text: "In the table is the address of `Arm::work`. The program looks it up when the call happens. That is **late binding**.",
          cue: "table:object,vptr,table,found",
        },
      ],
      stop: {
        question:
          "`Robot *p = &a;`, where `a` is an `Arm`. `work` is not virtual. Which function does `p->work();` run?",
        say: "A robot pointer leads to an arm. The function work is not virtual. Which version runs, when you call it through the pointer?",
        choices: [
          "The one of `Arm`",
          "The one of `Robot`",
          "First `Robot`, then `Arm`",
          "None, it doesn't compile",
        ],
        answer: 1,
        because:
          "Without `virtual` the type of the pointer decides, and that is `Robot`. With `virtual` it would be the one of `Arm`.",
      },
    },
    {
      id: "kinds",
      title: "Two kinds, two words",
      lines: [
        {
          say: "Overloaded functions are chosen by the compiler. That is compile time polymorphism, with early binding.",
          text: "Overloaded functions are chosen by the compiler. That is **compile time** polymorphism, with early binding.",
          cue: "times:3",
        },
        {
          say: "Virtual functions are chosen while the program runs. It costs a little time, but new classes fit in without changing old code.",
          text: "Virtual functions are chosen at **run time**. It costs a little time, but new classes fit in without changing old code.",
          cue: "times:4",
        },
        {
          say: "Don't mix up two words. Overloading has different arguments. Overriding has the same ones, in a base and in a derived class.",
          text: "Don't mix up two words. **Overloading** has different arguments. **Overriding** has the same ones, in a base and in a derived class.",
          cue: "over:4",
        },
      ],
    },
    {
      id: "abstract",
      title: "A function without a body",
      lines: [
        {
          say: "What is the area of a shape? Nobody knows, until it is a square or a circle.",
          cue: "shape:1",
        },
        {
          say: "Then write equals zero in place of the body. It is a pure virtual function, and it makes the class abstract.",
          text: "Then write `= 0` in place of the body. It is a **pure virtual function**, and it makes the class **abstract**.",
          cue: "shape:4",
        },
        {
          say: "An abstract class has no objects of its own. A pointer of its type is fine, and leads to squares and circles.",
          cue: "shape:6",
        },
        {
          say: "Each derived class has to write the missing function. If it forgets, it is abstract too.",
          cue: "square:6",
        },
      ],
      stop: {
        question:
          "`Shape` has `virtual double area() = 0;`. The class `Circle : public Shape` is empty. What does `Circle c;` do?",
        say: "The class shape has a pure virtual function. The class circle inherits from it, and adds nothing. What happens when you make a circle?",
        choices: [
          "It works, and `c.area()` gives 0",
          "It works, but `c.area()` stops the program",
          "It works, because `Circle` is not abstract",
          "It doesn't compile",
        ],
        answer: 3,
        because:
          "`Circle` inherits a function without a body, so it is abstract as well. Write `area` in `Circle`, and it compiles.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define polymorphism: one name, many forms. Name both kinds.",
          cue: "write:1",
        },
        {
          say: "Then write a base class with a virtual function, and a derived class that overrides it.",
          cue: "write:3",
        },
        {
          say: "In main you need the pointer of the base. Without it, you show nothing about run time.",
          text: "In `main` you need the pointer of the base. Without it, you show nothing about run time.",
          cue: "write:4",
        },
        {
          say: "Let it lead to one object after the other, and write what each call prints.",
          cue: "write:4",
        },
        {
          say: "And equals zero makes the class abstract. If its function is missing below, write it there.",
          text: "And `= 0` makes the class abstract. If its function is missing in the derived class, write it there.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const virtual = rand.of([true, false]);
    const volts = rand.of([4, 6, 9]);
    const more = rand.of([10, 20]);
    const side = rand.of([3, 5, 6]);
    const [w, h] = rand.of([
      [4, 7],
      [2, 9],
      [3, 8],
    ]);
    return [
      number(
        `What does this program print?${listing(`
class Meter {
public:
  ${virtual ? "virtual " : ""}int read() { return ${volts}; }
};
class Probe : public Meter {
public:
  int read() { return ${volts + more}; }
};
int main() {
  Probe a;
  Meter *p = &a;
  cout << p->read() + a.read();
}`)}`,
        virtual ? 2 * (volts + more) : 2 * volts + more,
        "",
        virtual
          ? `\`read\` is virtual, so the object decides in both calls: ${volts + more} + ${volts + more} = ${2 * (volts + more)}.`
          : `\`read\` is not virtual. Through the pointer you get the version of \`Meter\`, which is ${volts}. \`a.read()\` gives ${volts + more}. The sum is ${2 * volts + more}.`,
        0.5,
      ),
      number(
        `What does this program print?${listing(`
class Shape {
public:
  virtual int area() = 0;
};
class Square : public Shape {
  int a;
public:
  Square(int s) { a = s; }
  int area() { return a * a; }
};
class Plate : public Shape {
  int w, h;
public:
  Plate(int x, int y) { w = x; h = y; }
  int area() { return w * h; }
};
int main() {
  Square s(${side});
  Plate q(${w}, ${h});
  Shape *p[2] = {&s, &q};
  int sum = 0;
  for (int i = 0; i < 2; i++)
    sum += p[i]->area();
  cout << sum;
}`)}`,
        side * side + w * h,
        "",
        `One loop, two forms. The first object gives ${side} times ${side} = ${side * side}, the second one ${w} times ${h} = ${w * h}. Together ${side * side + w * h}.`,
        0.5,
      ),
      sort(
        rand,
        "Compile time or run time polymorphism?",
        {
          "Compile time": [
            "Two functions `area` with different arguments",
            "`operator+` for your own class",
            "Early binding",
          ],
          "Run time": [
            "`virtual void work()`, written again in `Arm`",
            "A base pointer that leads to different objects",
          ],
        },
        "What the compiler can choose from the arguments is compile time. What depends on the object behind a pointer is run time.",
      ),
      choice(
        rand,
        "`Robot` has `virtual void work()`. Which function in `Arm` overrides it?",
        [
          "`void work()`",
          "`void work(int hours)`",
          "`void Work()`",
          "`void robot_work()`",
        ],
        "The name and the arguments have to be the same. With another argument it is a new function, and through the pointer you still get the one of `Robot`.",
      ),
      choice(
        rand,
        "The class `Valve` has a pure virtual function. Which line does the compiler refuse?",
        [
          "`Valve v;`",
          "`Valve *p;`",
          "`class Tap : public Valve { };`",
          "`Valve *list[5];`",
        ],
        "An abstract class can't have objects. Pointers are fine, and a derived class is what it was made for. Only objects of an unfinished derived class are refused too.",
      ),
      order(
        rand,
        "A program calls `p->work();`, and `work` is virtual. How does it find the function?",
        [
          "Follow `p` to the object",
          "Take the hidden pointer in the object",
          "Go to the table of its class",
          "Read the address of `work` there",
          "Run the function at this address",
        ],
        "All of this happens while the program runs. That is why it is called late binding.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [word, digits, other] = rand.of([
        ["pump", "48215", "bolt9"],
        ["gear", "70536", "axle2"],
        ["valve", "61904", "nut4"],
      ]);
      const answer = (s: string) =>
        `${s.length >= 5 ? "yes" : "no"} ${/^\d+$/.test(s) ? "yes" : "no"}`;
      return {
        ask: "A base class has a virtual function `check` that takes a string and says if it has 5 characters or more. In the derived class it says if the string holds only digits. Write the C++ program. Call both versions through a pointer of the base class.",
        guide: [
          [
            1,
            `The base class, with \`virtual\`${listing(`
#include <iostream>
#include <string>
using namespace std;
class Text {
public:
  virtual bool check(string s) {
    return s.length() >= 5;
  }
};`)}`,
          ],
          [
            2,
            `The derived class overrides it. One wrong sign is enough for false${listing(`
class Digits : public Text {
public:
  bool check(string s) {
    for (int i = 0; i < s.length(); i++)
      if (s[i] < '0' || s[i] > '9')
        return false;
    return true;
  }
};`)}`,
          ],
          [
            2,
            `One pointer, first to one object and then to the other${listing(`
int main() {
  Text t;
  Digits d;
  Text *p;
  string s;
  cin >> s;
  p = &t;
  cout << (p->check(s) ? "yes " : "no ");
  p = &d;
  cout << (p->check(s) ? "yes" : "no");
  return 0;
}`)}`,
          ],
          [
            1,
            `Sample runs: \`${word}\` gives \`${answer(word)}\`, \`${digits}\` gives \`${answer(digits)}\`, and \`${other}\` gives \`${answer(other)}\``,
          ],
        ],
      };
    },
    () => ({
      ask: "What is a virtual function? Explain with a drawing how a base pointer finds the right function, and say what a pure virtual function is.",
      guide: [
        [
          1,
          "A virtual function is written with `virtual` in the base class, and again in the derived class. When it is called through a base pointer, the object decides which version runs",
        ],
        [
          1,
          "The drawing: the pointer, the object with its hidden pointer, the table of its class",
        ],
        [
          1,
          "The program reads the address of the function in the table while it runs: late binding, so run time polymorphism",
        ],
        [
          1,
          "A pure virtual function has `= 0` and no body. Its class is abstract: no objects, and each derived class has to write the function",
        ],
      ],
      figure: {
        label:
          "A pointer, an object with a hidden pointer, the table of its class and the function that it finds.",
        draw: table,
      },
    }),
  ],
  past: {
    test: ["583468f5-7ad6-4a1d-919f-00ead8cab813"],
    final: [
      "cbe25dd7-4783-4157-b9e3-a63dcbaf2348",
      "8000bc45-6431-404a-92f9-3fe558a236dd",
      "96667ab4-b0bd-43e4-b6f3-895f8a2b21e4",
      "6b5c7d3f-2a8e-4027-b604-aadd84f9ce1d",
      "66ce0170-8f14-4241-be9a-0d6c7456f24d",
      "dcb307c9-ec6e-4a2a-90a0-20e5e6b35eac",
    ],
  },
};
export default lesson;
