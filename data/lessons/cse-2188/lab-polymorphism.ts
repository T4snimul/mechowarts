import { arrow, box, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { classBox, code, isA, listing } from "../cse-2187/parts-cpp";

const lesson: Lesson = {
  id: "lab-polymorphism",
  course: "CSE 2188",
  title: "One base class, two children, one list",
  topics: ["Inheritance and polymorphism in C++"],
  asked:
    "The second experiment in the reports of the 23 series: a base class with two children. An assignment of the 24 series asked for a family of robots in the same way, with marks also for an array of objects and for your reasons.",
  recap: "board",
  stages: {
    tree: {
      label:
        "The base class Machine has a name and the function report. Two children point up to it: Pump, which adds a flow, and Press, which adds a force.",
      draw: [
        classBox(210, 14, 260, "Machine", ["name", "report( )"], {
          part: "base",
        }),
        isA(150, 256, 275, 168, { part: "is" }),
        isA(530, 256, 405, 168, { part: "is" }),
        classBox(30, 262, 240, "Pump", ["flow"], {
          part: "own",
          tone: "action",
        }),
        classBox(410, 262, 240, "Press", ["force"], {
          part: "own",
          tone: "action",
        }),
        text(340, 330, "is a", { part: "is" }),
      ],
    },
    words: {
      head: ["The sheet says", "You write"],
      rows: [
        ["a pump **is a** machine", "`: public Machine`"],
        ["each **has** a name", "`name` in `Machine`"],
        ["a pump **has** a flow", "`flow` in `Pump`"],
        ["each reports **in its own way**", "`virtual`"],
        ["**all of them** in one list", "`Machine *hall[3]`"],
      ],
    },
    base: {
      steps: code(
        "class Machine {",
        "protected:",
        "  string name;",
        "public:",
        "  Machine(string n);",
        "  virtual void report();",
        "};",
      ),
    },
    child: {
      steps: code(
        "class Pump : public Machine {",
        "  double flow;",
        "public:",
        "  Pump(string n, double f)",
        "    : Machine(n) { flow = f; }",
        "  void report() override;",
        "};",
      ),
    },
    hall: {
      steps: code(
        'Pump a("P1", 40);',
        'Press b("H1", 12.5);',
        'Pump c("P2", 65);',
        "Machine *hall[3] = {&a,&b,&c};",
        "for (int i = 0; i < 3; i++)",
        "  hall[i]->report();",
      ),
    },
    array: {
      label:
        "Three pointers in a row, hall 0 to 2. Each leads down to an object: a pump, a press and a pump. Every object has a machine part on top and its own part below.",
      draw: [
        [0, 1, 2].map((i) => {
          const x = 30 + i * 220;
          return [
            box(x, 40, 180, 62, `hall[${i}]`, { part: "pointers" }),
            arrow(x + 90, 106, x + 90, 182, { part: "pointers" }),
            box(x, 188, 180, 66, "Machine", { part: "objects machine" }),
            path(`M${x} 254v66h180v-66`, {
              part: "objects own",
              tone: "action",
            }),
            text(x + 90, 287, i === 1 ? "force" : "flow", {
              part: "objects own",
              tone: "action",
            }),
            text(x + 90, 358, ["pump a", "press b", "pump c"][i], {
              part: "objects",
              tone: "soft",
            }),
          ];
        }),
      ],
    },
    errors: {
      head: ["g++ says", "Look for"],
      rows: [
        ["`is private within this context`", "`protected:` in the base"],
        [
          "`no matching function for call to 'Machine::Machine()'`",
          "`Machine(n)` after the colon",
        ],
        ["`marked 'override', but does not override`", "a typo in the name"],
        ["nothing, but the wrong text", "`virtual` is missing"],
      ],
    },
    board: {
      points: [
        "**Base:** what all have. **Child:** what one adds",
        "`protected`: open for children, closed for `main`",
        "`virtual`: the object decides",
        "Array of **pointers**, so nothing is cut off",
        "A new machine: one more class, same loop",
      ],
    },
  },
  scenes: [
    {
      id: "words",
      title: "What goes up, what stays down",
      lines: [
        {
          say: "Our sheet: a hall has pumps and presses, and one list has to report on all of them. Both are machines. So Machine is the base.",
          cue: "tree:base,is",
        },
        {
          say: "What every machine has goes up: the name, and a function that reports.",
          cue: "tree:base",
        },
        {
          say: "What only one kind has stays below: the flow of a pump, the force of a press.",
          cue: "tree:own",
        },
        {
          say: "The words of a sheet tell you the tool. Is a means inheritance. Has means data.",
          text: "The words of a sheet tell you the tool. **Is a** means inheritance. **Has** means data.",
          cue: "words:3",
        },
        {
          say: "And each in its own way asks for a virtual function.",
          text: "And **each in its own way** asks for a `virtual` function.",
          cue: "words:4",
        },
      ],
    },
    {
      id: "build",
      title: "The base first",
      lines: [
        {
          say: "Write the base alone. Make one machine in main, and let it report. Go on only when that works.",
          text: "Write the base alone. Make one machine in `main`, and let it report. Go on only when that works.",
          cue: "base:7",
        },
        {
          say: "The children print the name, so it is protected. For main it stays closed.",
          text: "The children print the name, so it is `protected`. For `main` it stays closed.",
          cue: "base:3",
        },
        {
          say: "Now one child. It hands the name up to the base, and keeps the flow for itself.",
          cue: "child:5",
        },
        {
          say: "Write override behind the function. Then the compiler checks that the base really has it.",
          text: "Write `override` behind the function. Then the compiler checks that the base really has it.",
          cue: "child:6",
        },
        {
          say: "Test the pump. The second child is built the same way, so write it only now.",
          cue: "child:7",
        },
      ],
      stop: {
        question:
          "You leave out `override`, and by mistake you write `reprot` in `Pump`. What happens?",
        say: "You leave out the word override, and you mistype the name of the function in the pump. What happens?",
        choices: [
          "The compiler reports the typo",
          "The pump prints nothing",
          "It runs, and the pump prints the text of the base",
          "It runs, and the pump prints its own text",
        ],
        answer: 2,
        because:
          "For the compiler, `reprot` is just one more function. Nothing replaces `report`, so the version of `Machine` runs. With `override` you get an error, and find the typo at once.",
      },
    },
    {
      id: "hall",
      title: "One list for all",
      lines: [
        {
          say: "Can one array hold different machines? Its places all have one type and one size, but a pump is bigger than a plain machine.",
          cue: "array:objects",
        },
        {
          say: "So store pointers to the base. Pointers are all alike, and each one may lead to another kind of machine.",
          cue: "array:pointers,objects",
        },
        {
          say: "The loop says the same to everyone. The object decides which report runs.",
          cue: "hall:6",
        },
        {
          say: "An array of plain machines would compile too. But it copies only the machine part, and the flow is cut off. That is called slicing.",
          text: "An array `Machine hall[3]` would compile too. But it copies only the machine part, and the flow is cut off. That is called **slicing**.",
          cue: "array:machine",
        },
      ],
      stop: {
        question:
          "`report` is virtual. Somebody writes `Machine hall[2] = {a, b};` and calls `hall[0].report()`. `a` is a pump. Whose text appears?",
        say: "Report is virtual. Somebody uses an array of plain machines, puts the pump into it, and calls report. Whose text appears?",
        choices: [
          "The one of `Pump`, because `report` is virtual",
          "First the one of `Machine`, then the one of `Pump`",
          "None, it doesn't compile",
          "The one of `Machine`, because only that part was copied",
        ],
        answer: 3,
        because:
          "The place in the array is a real `Machine`, and nothing more. `virtual` helps only through a pointer or a reference to the pump itself.",
      },
    },
    {
      id: "errors",
      title: "What goes wrong",
      lines: [
        {
          say: "No matching function for the constructor of the base: the child forgot to hand the name up.",
          cue: "errors:2",
        },
        {
          say: "The worst mistake gives no message: no virtual, and no override either. Then the list prints only the short text of the base.",
          text: "The worst mistake gives no message: no `virtual`, and no `override` either. Then the list prints only the short text of the base.",
          cue: "errors:4",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Draw the family, and say why each value stands where it does.",
          cue: "board:1",
        },
        {
          say: "Point at the line that shows polymorphism. It is the call in the loop, and not the word virtual alone.",
          cue: "board:3",
        },
        {
          say: "And give the reason for all this. A new kind of machine needs one new class, and the loop stays as it is.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [w, h] = rand.of([
      [6, 4],
      [8, 3],
      [7, 5],
    ]);
    const side = rand.of([3, 5, 9]);
    const base = rand.of([2, 4, 6]);
    const pumps = rand.of([3, 4, 5]);
    const carts = rand.of([2, 6, 7]);
    return [
      sort(
        rand,
        "A sheet asks for lathes and drills. Where does each thing go?",
        {
          "In `Machine`": [
            "the name",
            "the hours it has run",
            "`virtual void report()`",
          ],
          "In one child": [
            "the length of the lathe bed",
            "the size of the drill bit",
          ],
        },
        "What both have goes into the base, so you write it once. What only one of them has stays in that child.",
      ),
      number(
        `What does this program print?${listing(`
class Part {
public:
  virtual int cost() { return ${base}; }
};
class Plate : public Part {
  int w, h;
public:
  Plate(int a, int b) { w = a; h = b; }
  int cost() override { return w * h; }
};
class Rod : public Part {
  int len;
public:
  Rod(int l) { len = l; }
  int cost() override { return 2 * len; }
};
int main() {
  Plate a(${w}, ${h});
  Rod b(${side});
  Part c;
  Part *list[3] = {&a, &b, &c};
  int sum = 0;
  for (int i = 0; i < 3; i++)
    sum += list[i]->cost();
  cout << sum;
}`)}`,
        w * h + 2 * side + base,
        "",
        `The object decides each time: the plate gives ${w} × ${h} = ${w * h}, the rod 2 × ${side} = ${2 * side}, and the plain part ${base}. Together ${w * h + 2 * side + base}.`,
        0.5,
      ),
      number(
        `A list of \`Machine *\` leads to ${pumps} pumps and ${carts} presses. \`Pump\` overrides the virtual function \`report\`, but \`Press\` has no \`report\` of its own. The loop calls it for all of them. How often does the version of \`Machine\` run?`,
        carts,
        "times",
        `A press has nothing of its own, so it uses what it inherited: ${carts} times. The ${pumps} pumps run their own version.`,
        0.5,
      ),
      choice(
        rand,
        "`Machine` has only the constructor `Machine(string n)`. The compiler says `no matching function for call to 'Machine::Machine()'` at the constructor of `Pump`. How do you repair it?",
        [
          "`Pump(string n, double f) : Machine(n) { flow = f; }`",
          "`Pump(string n, double f) { Machine(n); flow = f; }`",
          "`Pump(string n, double f) { name = n; flow = f; }`",
          "`Pump(string n, double f) : Pump(n) { flow = f; }`",
        ],
        "The machine part is built before the braces of `Pump` begin. So the name has to be handed on after the colon. Inside the braces it is too late.",
      ),
      order(
        rand,
        "In which order do you build and test the program?",
        [
          "Mark on the sheet what all kinds share",
          "Write the base, and test it with one object",
          "Write the first child, and test it",
          "Write the second child, and test it",
          "Put pointers to all of them into an array",
          "Let a loop call the virtual function",
        ],
        "Each step stands on one that already works. When something breaks, it is in what you wrote last.",
      ),
      rand.of([
        () =>
          choice(
            rand,
            "`Pump` has a function `prime()`, but `Machine` hasn't. What does `hall[0]->prime();` do, when `hall[0]` leads to a pump?",
            [
              "It doesn't compile, because `Machine` has no `prime`",
              "It runs the `prime` of the pump",
              "It compiles, but does nothing",
              "It compiles, and the program stops there",
            ],
            "The compiler only knows the type of the pointer. `hall[0]` is a `Machine *`, so only what `Machine` has may be called.",
          ),
        () =>
          choice(
            rand,
            "`Machine *m = new Pump(...); delete m;` Which line belongs into `Machine`, so that the destructor of the pump runs too?",
            [
              "`virtual ~Machine() { }`",
              "`~Machine() { }`",
              "`virtual Machine() { }`",
              "`~Pump() { }`",
            ],
            "`delete` sees a pointer to `Machine`. Only a virtual destructor lets the object decide, so first the pump cleans up, and then the machine. A constructor can't be virtual.",
          ),
      ])(),
    ];
  },
  viva: [
    {
      ask: "Why did you choose Machine as the base class?",
      say: "Because a pump is a machine and a press is a machine. What they share is written once, in the base.",
    },
    {
      ask: "What is polymorphism?",
      say: "One name, many forms. I call the same function for every object, and each kind answers in its own way.",
    },
    {
      ask: "Where in your program is the polymorphism?",
      say: "In the loop. The call is the same for each pointer, but another version runs, depending on the object.",
    },
    {
      ask: "What does the word virtual do?",
      say: "It tells the program to look at the object while it runs, and not only at the type of the pointer.",
    },
    {
      ask: "What happens if you delete the word virtual?",
      say: "It still compiles. But through the pointer, every object uses the version of the base. When I wrote override, the compiler complains.",
    },
    {
      ask: "Why is the name protected and not private?",
      say: "The children print it in their own report. With private they couldn't use it. With public, main could change it.",
    },
    {
      ask: "Why an array of pointers, and not of objects?",
      say: "An array of base objects keeps only the base part of each one. A pointer leads to the whole object.",
    },
    {
      ask: "Which constructor runs first when you make a pump?",
      say: "The one of the base, then the one of the pump. The destructors run the other way round.",
    },
    {
      ask: "What is the difference between overloading and overriding?",
      say: "Overloading means one name with different arguments. Overriding means a child writes a virtual function of the base again, with the same arguments.",
    },
    {
      ask: "A third kind of machine arrives. What do you change?",
      say: "I write one new class with its own report, and put a pointer to it into the array. The loop stays as it is, only its number of rounds grows.",
    },
    {
      ask: "When would you make the base class abstract?",
      say: "When a plain machine makes no sense. Then I write equals zero after the function, and nobody can make an object of the base.",
    },
  ],
};
export default lesson;
