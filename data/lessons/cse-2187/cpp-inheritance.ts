import { arrow, box, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { classBox, code, isA, listing } from "./parts-cpp";

const lesson: Lesson = {
  id: "cpp-inheritance",
  course: "CSE 2187",
  title: "Inheritance and access",
  topics: ["Inheritance"],
  asked:
    "In most finals, for 3 to 6 marks, and in two class tests. They ask what it is with an example, for the output of a small program, or for a constructor that passes values to the base.",
  recap: "write",
  stages: {
    family: {
      label:
        "A base class Robot with id and start. Below it are the derived classes Arm, which adds reach, and Cart, which adds wheels. An arrow leads from each of them up to Robot.",
      draw: [
        classBox(230, 20, 220, "Robot", ["id", "start( )"], { part: "robot" }),
        isA(170, 280, 290, 176, { part: "arm link", tone: "action" }),
        isA(510, 280, 390, 176, { part: "cart link", tone: "action" }),
        text(150, 215, "is a", { part: "link", tone: "action" }),
        classBox(60, 283, 220, "Arm", ["reach"], { part: "arm" }),
        classBox(400, 283, 220, "Cart", ["wheels"], { part: "cart" }),
      ],
    },
    robot: {
      steps: code(
        "class Robot {",
        "protected:",
        "  int id;",
        "public:",
        "  Robot(int i) { id = i; }",
        "};",
      ),
    },
    arm: {
      steps: code(
        "class Arm : public Robot {",
        "  int reach;",
        "public:",
        "  Arm(int i, int r)",
        "    : Robot(i) { reach = r; }",
        "};",
      ),
    },
    who: {
      head: ["In the base", "Derived class", "`main`"],
      rows: [
        ["`public`", "can use it", "can use it"],
        ["`protected`", "can use it", "locked"],
        ["`private`", "locked", "locked"],
      ],
    },
    kinds: {
      head: ["In the base", "`:\u00a0public`", "`:\u00a0private`"],
      rows: [
        ["`public`", "public", "private"],
        ["`protected`", "protected", "private"],
        ["`private`", "locked", "locked"],
      ],
    },
    inside: {
      label:
        "An Arm object in memory. It has two parts: the Robot part with id, and the Arm part with reach. Constructors run for the Robot part first. Destructors run for the Arm part first.",
      draw: [
        text(480, 32, "an Arm object", { part: "whole" }),
        path("M330 62H630V342H330z", { part: "whole" }),
        box(350, 82, 260, 110, ["Robot part", "id"], { part: "base" }),
        box(350, 212, 260, 110, ["Arm part", "reach"], { part: "own" }),
        text(20, 137, "1. Robot( )", {
          at: "start",
          part: "build",
          only: true,
          tone: "action",
        }),
        text(20, 267, "2. Arm( )", {
          at: "start",
          part: "build",
          only: true,
          tone: "action",
        }),
        text(20, 137, "2. ~Robot( )", {
          at: "start",
          part: "break",
          only: true,
          tone: "action",
        }),
        text(20, 267, "1. ~Arm( )", {
          at: "start",
          part: "break",
          only: true,
          tone: "action",
        }),
        arrow(212, 137, 344, 137, {
          part: "build break",
          only: true,
          tone: "action",
        }),
        arrow(212, 267, 344, 267, {
          part: "build break",
          only: true,
          tone: "action",
        }),
      ],
    },
    write: {
      steps: [
        "New class from an old one: it gets all, and adds its own",
        "`class Arm : public Robot`",
        "`protected`: open to `Arm`, closed to `main`",
        "`Arm(int i, int r) : Robot(i)`",
        "Constructors: base first. Destructors: base last",
      ],
    },
  },
  scenes: [
    {
      id: "family",
      title: "Build on what is there",
      lines: [
        {
          say: "A robot arm and a robot cart have a lot in common. Both have a number, and both can start.",
          cue: "family:arm,cart",
        },
        {
          say: "Write that once, in a base class. The others inherit it: they get all of it, without writing it again.",
          text: "Write that once, in a **base class**. The others **inherit** it: they get all of it, without writing it again.",
          cue: "family:robot,link",
        },
        {
          say: "Then a derived class adds what is its own. The arm has a reach, and the cart has wheels.",
          text: "Then a **derived class** adds what is its own. The arm has a reach, and the cart has wheels.",
          cue: "family:arm,cart,link",
        },
        {
          say: "Read the arrow as is a. An arm is a robot. When that sounds wrong, inheritance is the wrong tool.",
          text: 'Read the arrow as "is a". An arm is a robot. When that sounds wrong, inheritance is the wrong tool.',
          cue: "family:link,arm,robot",
        },
        {
          say: "In the code, a colon makes the link. Then comes the word public, and the name of the base.",
          text: "In the code, a colon makes the link. Then comes `public`, and the name of the base.",
          cue: "arm:1",
        },
      ],
    },
    {
      id: "access",
      title: "Who may use what?",
      lines: [
        {
          say: "What is public in the base can be used by everybody.",
          text: "What is `public` in the base can be used by everybody.",
          cue: "who:1",
        },
        {
          say: "Protected lies between. The derived class can use it, and main can't. Exams like to ask for this one.",
          text: "`protected` lies between. The derived class can use it, and `main` can't. Exams like to ask for this one.",
          cue: "who:2",
        },
        {
          say: "Private stays locked even for the derived class. The value is inside the object, but only functions of the base can touch it.",
          text: "`private` stays locked even for the derived class. The value is inside the object, but only functions of the base can touch it.",
          cue: "who:3",
        },
        {
          say: "The word after the colon counts too. With public inheritance, everything stays as it was.",
          text: "The word after the colon counts too. With `: public`, everything stays as it was.",
          cue: "kinds:2",
        },
        {
          say: "With private inheritance, both become private in the new class. And a class takes private when you write no word at all.",
          text: "With `: private`, both become private in the new class. And a `class` takes `private` when you write no word at all.",
          cue: "kinds:3",
        },
      ],
      stop: {
        question:
          "`main` must not see the member `id`, but the class `Arm` needs it. What do you write before it in `Robot`?",
        say: "Main must not see a member of the base class, but the derived class needs it. Which word do you write before it?",
        choices: ["`public:`", "`private:`", "`protected:`", "`virtual:`"],
        answer: 2,
        because:
          "`private` would lock out `Arm` as well, and `public` would open it to everybody. Only `protected` makes this difference.",
      },
    },
    {
      id: "order",
      title: "Who comes first?",
      lines: [
        {
          say: "Look at an arm in memory. It holds a complete robot, and next to it what the arm adds.",
          cue: "inside:whole,base,own",
        },
        {
          say: "The robot part has to be ready first. So the constructor of the base runs first, and then the one of the arm.",
          cue: "inside:build,base,own",
        },
        {
          say: "Destructors go the other way. First the arm, then the base.",
          cue: "inside:break,base,own",
        },
      ],
      stop: {
        question:
          "`B` inherits from `A`. Each constructor prints its class, each destructor prints `~` and its class. `main` holds only `B b;`. What is printed?",
        say: "B inherits from A. Constructors and destructors print their names. Main only makes one object of B. What is printed?",
        choices: ["`A B ~B ~A`", "`B A ~A ~B`", "`A B ~A ~B`", "`B ~B`"],
        answer: 0,
        because:
          "One object of `B` has a part of `A` inside. It is built from the base down to `B`, and taken apart in reverse.",
      },
    },
    {
      id: "pass",
      title: "Values for the base",
      lines: [
        {
          say: "Here the constructor of the robot wants a number. Who gives it, when you make an arm?",
          cue: "robot:5",
        },
        {
          say: "The constructor of the arm takes both values. After a colon it hands the first one on to the robot.",
          text: "The constructor of `Arm` takes both values. After a colon it hands the first one on to `Robot`.",
          cue: "arm:5",
        },
        {
          say: "This also works for private values of the base. The arm can't set them, but the constructor of the robot can.",
          cue: "arm:5",
        },
        {
          say: "Forget this part, and the compiler looks for an empty constructor in the base. Here there is none, so it reports an error.",
          cue: "robot:5",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define it: a new class gets all members of an old one, and adds its own. Draw the two boxes with the arrow.",
          cue: "write:1",
        },
        {
          say: "Write a base and a derived class, and use the word protected for what they share.",
          cue: "write:3",
        },
        {
          say: "Pass the values of the base on after the colon.",
          cue: "write:4",
        },
        {
          say: "And when you have to give the output, write the constructors from the base down, and the destructors back up.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const a = rand.of([4, 6, 7, 9]);
    const b = rand.of([3, 5, 8]);
    const base = rand.of([2, 3, 5]);
    const own = rand.of([1, 4]);
    return [
      number(
        `What does this program print?${listing(`
class Part {
protected:
  int mass;
public:
  Part(int m) { mass = m; }
};
class Gear : public Part {
  int teeth;
public:
  Gear(int m, int t)
    : Part(2 * m) { teeth = t; }
  int sum() { return mass + teeth; }
};
int main() {
  Gear g(${a}, ${b});
  cout << g.sum();
}`)}`,
        2 * a + b,
        "",
        `\`Part\` gets $2 \\times ${a} = ${2 * a}$, and \`teeth\` is ${b}. \`mass\` is protected, so \`Gear\` may add them: ${2 * a + b}.`,
        0.5,
      ),
      order(
        rand,
        "`Car` inherits from `Vehicle`, and `Racer` inherits from `Car`. `main` holds only `Racer r;`. In which order do they run?",
        [
          "`Vehicle()`",
          "`Car()`",
          "`Racer()`",
          "`~Racer()`",
          "`~Car()`",
          "`~Vehicle()`",
        ],
        "It is built from the oldest base down. The destructors run in exactly the reverse order.",
      ),
      sort(
        rand,
        "`Robot` has a public `start()`, a protected `id` and a private `code`. `Arm` inherits publicly, and `a` is an `Arm`. Which lines does the compiler accept?",
        {
          Accepts: ["`id = 5;` in `Arm`", "`a.start();` in `main`"],
          "Reports an error": ["`code = 5;` in `Arm`", "`a.id = 5;` in `main`"],
        },
        "Protected is open to the derived class and closed to `main`. Private is closed to both.",
      ),
      choice(
        rand,
        "`class Arm : Robot { };` and in `main`: `Arm a; a.start();`, where `start` is public in `Robot`. What happens?",
        [
          "An error: without a word, a class inherits privately",
          "It runs, because `start` is public in `Robot`",
          "An error: `Arm` has no function `start` at all",
          "It runs, but only inside `main`",
        ],
        "`start` is there, but it became private in `Arm`. Write `class Arm : public Robot`. With `: protected` it would be protected in `Arm`, so `main` would be locked out too.",
      ),
      choice(
        rand,
        "`Robot` has only the constructor `Robot(int i)`, and it sets a private `id`. Which constructor of `Arm` is right?",
        [
          "`Arm(int i, int r) : Robot(i) { reach = r; }`",
          "`Arm(int i, int r) : id(i) { reach = r; }`",
          "`Arm(int i, int r) { id = i; reach = r; }`",
          "`Arm(int i, int r) { reach = r; }`",
        ],
        "Only the constructor of the base can set its private value. It has to be named after the colon, because `Robot` has no empty constructor.",
      ),
      number(
        `A base class has ${base} members of type \`int\`, all private. A derived class adds ${own}. One \`int\` takes 4 bytes. How many bytes does an object of the derived class take?`,
        4 * (base + own),
        "bytes",
        `The private members of the base are inside the object too, although the derived class can't touch them. So $4 \\times (${base} + ${own}) = ${4 * (base + own)}$ bytes.`,
        0.5,
      ),
    ];
  },
  written: [
    (rand) => {
      const id = rand.of([7, 12, 21]);
      const watts = rand.of([90, 150, 250]);
      return {
        ask: "Write a C++ program in which the constructor of a derived class gives the private data of its base class a first value. Say in which order the constructors run.",
        guide: [
          [
            1,
            `The base class, with private data and a constructor that sets it${listing(`
#include <iostream>
using namespace std;
class Device {
  int id;
public:
  Device(int i) { id = i; }
  int getId() { return id; }
};`)}`,
          ],
          [
            2,
            `The derived class takes both values, and hands the first one on after the colon${listing(`
class Heater : public Device {
  int watts;
public:
  Heater(int i, int w) : Device(i) {
    watts = w;
  }
  void show() {
    cout << getId() << " " << watts;
  }
};`)}`,
          ],
          [
            1,
            `\`main\`, and its output \`${id} ${watts}\`. \`Device\` runs first, then \`Heater\`${listing(`
int main() {
  Heater h(${id}, ${watts});
  h.show();
  return 0;
}`)}`,
          ],
        ],
      };
    },
    () => ({
      ask: `What is inheritance? Then write the output of this program, and explain the order.${listing(`
#include <iostream>
using namespace std;
class Engine {
public:
  Engine() { cout << "engine in" << endl; }
  ~Engine() { cout << "engine out" << endl; }
};
class Diesel : public Engine {
public:
  Diesel() { cout << "diesel in" << endl; }
  ~Diesel() { cout << "diesel out" << endl; }
};
int main() {
  Diesel d;
  cout << "running" << endl;
}`)}`,
      guide: [
        [
          1,
          "A derived class gets the members of a base class and adds its own. So common code is written once: `class Diesel : public Engine`",
        ],
        [
          2,
          "The output:\n\n```text\nengine in\ndiesel in\nrunning\ndiesel out\nengine out\n```",
        ],
        [
          1,
          "The base part is built first, because the derived class builds on it. At the end of `main` the destructors run in reverse",
        ],
      ],
    }),
  ],
  past: {
    test: [
      "37320928-b8a9-42b2-bd1e-e3d957075785",
      "913717b7-29f8-426d-88d6-5b2709ed2bad",
    ],
    final: [
      "718976c2-12eb-4242-a196-9c8cfb3d21e9",
      "bdfb4263-3cbe-4824-b1ff-8b991919bcc7",
      "f064c16d-1ef2-40d5-a564-70098f439173",
      "618c5567-7dd8-494a-8dc0-be50acd45840",
      "d27a45ea-a3ad-439c-9397-c8927ff1f972",
      "243ed0d1-5c18-43f6-8210-d4ffeb857a8d",
    ],
  },
};
export default lesson;
