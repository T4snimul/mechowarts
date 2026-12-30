import { arrow, box, line, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { classBox, code, listing, object } from "./parts-cpp";

const lesson: Lesson = {
  id: "cpp-classes",
  course: "CSE 2187",
  title: "Classes and objects in C++",
  topics: ["Class and Object"],
  asked:
    "Every final from 2021 to 2025 has a part on it, for 2 to 4 marks. Often it is one sentence that you explain with a small example.",
  recap: "write",
  stages: {
    plan: {
      label:
        "On the left a class Motor with rpm, set and get. It is only a plan. On the right two objects in memory: m1 with rpm 900 and m2 with rpm 1500.",
      draw: [
        classBox(30, 90, 230, "class Motor", ["int rpm", "set( )", "get( )"], {
          part: "class",
        }),
        text(145, 330, "a plan", { part: "class memory", tone: "soft" }),
        arrow(266, 150, 416, 120, { part: "make" }),
        arrow(266, 215, 416, 255, { part: "make" }),
        object(425, 85, 220, "m1", ["rpm = 900"], {
          part: "objects",
          tone: "action",
        }),
        object(425, 230, 220, "m2", ["rpm = 1500"], {
          part: "objects",
          tone: "action",
        }),
        text(535, 330, "in memory", { part: "objects memory", tone: "soft" }),
      ],
    },
    motor: {
      steps: code(
        "class Motor {",
        "  int rpm;",
        "public:",
        "  void set(int r);",
        "  int get() { return rpm; }",
        "};",
        "void Motor::set(int r)",
        "{ rpm = r; }",
      ),
    },
    use: {
      steps: code(
        "int main() {",
        "  Motor m1, m2;",
        "  m1.set(900);",
        "  m2.set(1500);",
        "  cout << m1.get();",
        "}",
      ),
    },
    copy: {
      label:
        "Two objects. At first m1 has 900 and m2 has 1500. After m2 = m1 both have 900. After m1.set(300) the first has 300 and the second still has 900.",
      draw: [
        object(60, 140, 220, "m1", [""]),
        object(400, 140, 220, "m2", [""]),
        text(170, 169, "rpm = 900", { part: "start after", only: true }),
        text(510, 169, "rpm = 1500", { part: "start", only: true }),
        text(510, 169, "rpm = 900", {
          part: "after",
          only: true,
          tone: "action",
        }),
        arrow(286, 169, 392, 169, {
          part: "after",
          only: true,
          tone: "action",
        }),
        text(340, 280, "m2 = m1;", { part: "after", only: true }),
        text(170, 169, "rpm = 300", {
          part: "later",
          only: true,
          tone: "action",
        }),
        text(510, 169, "rpm = 900", { part: "later", only: true }),
        text(340, 280, "m1.set(300);", { part: "later", only: true }),
      ],
    },
    shared: {
      label:
        "Two objects that hold a pointer. After the assignment both pointers lead to the same data.",
      draw: [
        object(60, 80, 200, "s1", ["pointer"]),
        object(420, 80, 200, "s2", ["pointer"]),
        box(230, 280, 220, 70, "the same data", {
          part: "data",
          tone: "action",
        }),
        arrow(160, 142, 285, 272, { part: "data", tone: "action" }),
        arrow(520, 142, 395, 272, { part: "data", tone: "action" }),
      ],
    },
    capsule: {
      label:
        "An object as a closed box. The speed rpm lies inside. The functions set and get sit in the wall. Main reaches the speed only through them, and the direct way ends at the wall.",
      draw: [
        path("M260 98V40H650V380H260V330M260 270V158", { part: "wall" }),
        box(195, 98, 130, 60, "set( )", { part: "doors", tone: "action" }),
        box(195, 270, 130, 60, "get( )", { part: "doors", tone: "action" }),
        box(470, 184, 130, 60, "rpm", { part: "data" }),
        text(535, 278, "private", { part: "data", tone: "soft" }),
        text(260, 400, "public", { part: "doors", tone: "soft" }),
        box(15, 184, 110, 60, "main"),
        arrow(75, 180, 190, 130, { part: "doors" }),
        arrow(190, 300, 75, 248, { part: "doors" }),
        arrow(329, 130, 464, 200, { part: "doors" }),
        arrow(466, 230, 331, 298, { part: "doors" }),
        line(129, 214, 244, 214, { part: "blocked", only: true, dashed: true }),
        path("M248 202l24 24m0 -24l-24 24", {
          part: "blocked",
          only: true,
          tone: "action",
        }),
      ],
    },
    struct: {
      head: ["", "`struct`", "`class`"],
      rows: [
        ["Members at first", "public", "private"],
        ["Inherits at first", "public", "private"],
        ["Used for", "a few values", "data with rules"],
        ["In C", "values only", "not there"],
      ],
    },
    write: {
      steps: [
        "`class`: the private data first",
        "`public:` the functions that use it",
        "Long bodies below, with `Motor::`",
        "`main`: make objects, use the dot",
        "Say what it prints, and why",
      ],
    },
  },
  scenes: [
    {
      id: "plan",
      title: "A plan and its objects",
      lines: [
        {
          say: "A class is a plan. It says which values every object of it will have, and which functions work on them.",
          text: "A **class** is a plan. It says which values every object of it will have, and which functions work on them.",
          cue: "plan:class",
        },
        {
          say: "This one is the plan of a motor. It has a speed, a function that sets the speed, and one that gives it back.",
          cue: "plan:class",
        },
        {
          say: "An object is a real thing made from the plan. Here are two motors, and each one has its own speed.",
          text: "An **object** is a real thing made from the plan. Here are two motors, and each one has its own speed.",
          cue: "plan:make,objects",
        },
        {
          say: "Only the objects take memory. The class just tells the compiler how to build one.",
          cue: "plan:memory,objects",
        },
        {
          say: "So we call an object a compound variable. One name holds several values, together with the functions that belong to them.",
          text: "So we call an object a **compound variable**. One name holds several values, together with the functions that belong to them.",
          cue: "plan:objects",
        },
      ],
      stop: {
        question: "Which line makes room in memory for the speed of a motor?",
        choices: [
          "`class Motor { int rpm; };`",
          "`int get() { return rpm; }`",
          "`Motor m1;`",
          "`void Motor::set(int r)`",
        ],
        answer: 2,
        because:
          "Only this line makes an object. The other ones describe the class, and a description holds no speed.",
      },
    },
    {
      id: "code",
      title: "Write it in C++",
      lines: [
        {
          say: "In a class, everything is private until you say something else. So only the class itself can use the speed.",
          text: "In a class, everything is `private` until you say something else. So only the class itself can use `rpm`.",
          cue: "motor:2",
        },
        {
          say: "After the word public come the functions that everybody may call.",
          text: "After `public:` come the functions that everybody may call.",
          cue: "motor:4",
        },
        {
          say: "A short body can stand right there. And don't forget the semicolon after the last brace.",
          cue: "motor:6",
        },
        {
          say: "A longer body stands below. The class name and two colons say where it belongs. That is the scope resolution operator.",
          text: "A longer body stands below. `Motor::` says where it belongs. The `::` is the **scope resolution operator**.",
          cue: "motor:8",
        },
        {
          say: "In main, make two motors. The name before the dot says which one you mean.",
          text: "In `main`, make two motors. The name before the dot says which one you mean.",
          cue: "use:4",
        },
        {
          say: "The first motor gives nine hundred. Setting the second one did not touch it.",
          text: "`m1` gives 900. Setting `m2` did not touch it.",
          cue: "use:5",
        },
      ],
      stop: {
        question: "What happens when `main` contains `m1.rpm = 900;`?",
        say: "What happens when main writes to the speed of the motor directly, with a dot and the name of the variable?",
        choices: [
          "It doesn't compile, because `rpm` is private",
          "The speed of `m1` becomes 900",
          "The speed of all motors becomes 900",
          "It compiles, but the line does nothing",
        ],
        answer: 0,
        because:
          "`main` is outside the class. It may only use what stands after `public:`, so it has to call `m1.set(900)`.",
      },
    },
    {
      id: "assign",
      title: "One object into another",
      lines: [
        {
          say: "You can assign one object to another when both have the same class. Here are two motors with different speeds.",
          cue: "copy:start",
        },
        {
          say: "Now every value is copied, one by one. Both motors have the same speed.",
          cue: "copy:after",
        },
        {
          say: "But they did not become one object. Change the first one, and the second keeps its old value.",
          cue: "copy:later",
        },
        {
          say: "Be careful when a value is a pointer. Only the address is copied, so both objects use the same data.",
          cue: "shared:data",
        },
      ],
    },
    {
      id: "hide",
      title: "Why hide the data?",
      lines: [
        {
          say: "Data and the functions that work on it sit together in one unit. That is called encapsulation.",
          text: "Data and the functions that work on it sit together in one unit. That is called **encapsulation**.",
          cue: "capsule:wall,doors,data",
        },
        {
          say: "Nobody outside can reach the speed directly. This is data hiding.",
          text: "Nobody outside can reach the speed directly. This is **data hiding**.",
          cue: "capsule:blocked,data",
        },
        {
          say: "Everybody has to go through a public function. So set can check a value first, and a wrong speed never gets in.",
          text: "Everybody has to go through a public function. So `set` can check a value first, and a wrong speed never gets in.",
          cue: "capsule:doors",
        },
        {
          say: "A structure can do nearly the same. But its members are public at the start, and those of a class are private.",
          text: "A `struct` can do nearly the same. But its members are public at the start, and those of a `class` are private.",
          cue: "struct:2",
        },
        {
          say: "Use a structure for a few values that belong together. In C, it can't hold functions at all.",
          cue: "struct:4",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Whatever the question is, a small class is half of the answer. Begin with the private data.",
          cue: "write:1",
        },
        {
          say: "Then the public functions. Put long bodies below the class, with its name and two colons.",
          cue: "write:3",
        },
        {
          say: "In main, make one or two objects, and call their functions with a dot.",
          text: "In `main`, make one or two objects, and call their functions with a dot.",
          cue: "write:4",
        },
        {
          say: "Last, write down what the program prints, and one sentence that says why.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const first = rand.of([20, 30, 40, 50]);
    const more = rand.of([7, 12, 15]);
    const other = rand.of([4, 6, 9]);
    const values = rand.of([2, 3, 4]);
    const count = rand.of([5, 8, 10]);
    return [
      number(
        `What does this program print?${listing(`
class Cell {
  int charge;
public:
  void set(int c) { charge = c; }
  void add(int c) { charge += c; }
  int get() { return charge; }
};
int main() {
  Cell a, b;
  a.set(${first});
  b = a;
  a.add(${more});
  b.add(${other});
  cout << b.get();
}`)}`,
        first + other,
        "",
        `\`b = a\` copies the ${first}. After that they are two objects again, so the ${more} only goes to \`a\`. In \`b\` there is ${first} + ${other} = ${first + other}.`,
        0.5,
      ),
      number(
        `A class has ${values} members of type \`int\` and 3 functions. One \`int\` takes 4 bytes. How many bytes do ${count} objects of it take together?`,
        4 * values * count,
        "bytes",
        `Each object holds its own values: $${values} \\times 4 = ${4 * values}$ bytes. The functions exist only once and are not part of an object. So $${count} \\times ${4 * values} = ${4 * values * count}$ bytes.`,
        0.5,
      ),
      choice(
        rand,
        "`void set(int r);` stands in the class `Motor`. How does its body begin below the class?",
        [
          "`void Motor::set(int r)`",
          "`void Motor.set(int r)`",
          "`void set::Motor(int r)`",
          "`Motor::void set(int r)`",
        ],
        "First the return type, then the class, two colons and the function. The dot is only for objects.",
      ),
      sort(
        rand,
        "`Motor` has a private `rpm`, and a public `set` and `get`. There is an object `m`. Which lines does the compiler accept in `main`?",
        {
          Accepts: ["`m.set(5);`", "`cout << m.get();`", "`Motor n = m;`"],
          "Reports an error": [
            "`m.rpm = 5;`",
            "`Motor.set(5);`",
            "`cout << rpm;`",
          ],
        },
        "A function needs an object before the dot, because each object has its own speed. And `main` can't use what is private.",
      ),
      choice(
        rand,
        "`struct P { int x; };` and in `main`: `P p; p.x = 4;`. What happens when you write `class` in place of `struct`?",
        [
          "`p.x = 4;` no longer compiles",
          "Nothing, both words mean the same",
          "`P p;` no longer compiles",
          "`x` is 0 before the assignment",
        ],
        "The members of a class are private until you write `public:`. In a structure they are public from the start.",
      ),
      order(
        rand,
        "Build a program where `flow` is private. Put the lines in order.",
        [
          "`#include <iostream>`",
          "`class Pump {`",
          "`int flow;`",
          "`public:`",
          "`void set(int f) { flow = f; }`",
          "`};`",
          "`int main() { Pump p; p.set(3); }`",
        ],
        "What stands before `public:` is private. The class has to be complete before `main` can make an object of it.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [a, b] = rand.of([
        [35, 60],
        [20, 75],
        [45, 80],
      ]);
      return {
        ask: "Write a complete C++ program with a class `Tank`. Its litres are private. A public function sets them, but refuses a negative value. Another one gives them back. Show in `main` that an assignment copies an object, and does not make the two objects one.",
        guide: [
          [
            1,
            `Every program starts with these two lines${listing(`
#include <iostream>
using namespace std;`)}`,
          ],
          [
            2,
            `The class: private data, public functions, and the semicolon at the end${listing(`
class Tank {
  int litres;
public:
  void set(int l);
  int get() { return litres; }
};
void Tank::set(int l) {
  if (l >= 0) litres = l;
}`)}`,
          ],
          [
            1,
            `\`main\` with two objects${listing(`
int main() {
  Tank a, b;
  a.set(${a});
  b = a;
  a.set(${b});
  cout << a.get() << " " << b.get();
  return 0;
}`)}`,
          ],
          [
            1,
            `The output is \`${b} ${a}\`. Only the values were copied, so \`b\` keeps ${a} when \`a\` changes. They are still two objects.`,
          ],
        ],
      };
    },
    () => ({
      ask: "What is the difference between a class and an object? Explain why only one of them takes memory, and why an object is called a compound variable.",
      guide: [
        [
          1,
          "A class is a new type. It describes the data and the functions of its objects",
        ],
        [1, "An object is a variable of this type, made with `Motor m1;`"],
        [
          1,
          "The class is only a description for the compiler. Memory for `rpm` is set aside when an object is made, and each object has its own: `m1.rpm` and `m2.rpm`",
        ],
        [
          1,
          "It is a compound variable, because one name holds several values and the functions for them. You reach them with the dot: `m1.set(900)`",
        ],
      ],
      figure: {
        label: "A class as a plan, and two objects in memory.",
        draw: [
          classBox(30, 90, 230, "class Motor", ["int rpm", "set( )", "get( )"]),
          arrow(266, 150, 416, 120),
          arrow(266, 215, 416, 255),
          object(425, 85, 220, "m1", ["rpm = 900"], { tone: "action" }),
          object(425, 230, 220, "m2", ["rpm = 1500"], { tone: "action" }),
        ],
      },
    }),
  ],
  past: {
    test: ["551ec5a2-6152-412c-bbb4-5d8c61c09fcf"],
    final: [
      "3dd747c3-a088-4ee3-84da-ea1c9157350f",
      "5f46f788-0060-4817-aa57-11d160449488",
      "2eef80da-1e40-4fa9-9885-9e9921fec0e5",
      "712432f2-85ef-4e91-95b8-21ee6b49663e",
      "e9bec39a-d1df-454f-8194-e85e323b5934",
    ],
  },
};
export default lesson;
