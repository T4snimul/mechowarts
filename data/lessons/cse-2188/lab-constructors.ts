import { arrow, box, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { code, listing } from "../cse-2187/parts-cpp";
import { screen } from "./parts-lab-cse";

const lesson: Lesson = {
  id: "lab-constructors",
  course: "CSE 2188",
  title: "Constructors and destructors you can watch",
  topics: ["Constructors and destructors at work"],
  asked:
    "The third experiment in the reports of the 23 series: a class with at least two values, a constructor that fills them, and a destructor that prints a message. We have no list of the viva, so our questions follow from the code.",
  recap: "board",
  stages: {
    trace: {
      label:
        "On the left the program: a big block, main, with the claw left, and in it a small block with the claw right. On the right the screen with five lines: left made, right made, right gone, end of main, left gone.",
      draw: [
        text(160, 24, "main", { tone: "soft" }),
        box(20, 48, 280, 340, [], { part: "outer" }),
        text(160, 92, "left", { part: "outer" }),
        box(62, 138, 196, 120, "right", { part: "inner", tone: "action" }),
        text(160, 322, "end of main", { part: "outer" }),
        text(510, 58, "the screen", { tone: "soft" }),
        screen(370, 88, 290, [
          "left made",
          "right made",
          "right gone",
          "end of main",
          "left gone",
        ]),
      ],
    },
    proof: {
      head: ["The sheet wants", "Your proof"],
      rows: [
        ["two values", "`string name; int force;`"],
        ["a constructor that fills them", "`show()` prints them"],
        ["a destructor", "it prints a line, too"],
        ["you know when each one runs", "a second object in `{ }`"],
      ],
    },
    class: {
      steps: code(
        "class Claw {",
        "  string name;",
        "  int force;",
        "public:",
        "  Claw(string n, int f);",
        "  void show();",
        "  ~Claw();",
        "};",
      ),
    },
    bodies: {
      steps: code(
        "Claw::Claw(string n, int f) {",
        "  name = n;",
        "  force = f;",
        '  cout << name << " made\\n";',
        "}",
        "Claw::~Claw() {",
        '  cout << name << " gone\\n";',
        "}",
      ),
    },
    main: {
      steps: code(
        'Claw a("left", 40);',
        "{",
        '  Claw b("right", 25);',
        "}",
        'cout << "end of main\\n";',
        "return 0;",
      ),
    },
    shadow: {
      label:
        "Two boxes with the name force. The upper one is the argument, with 40. The lower one is the member of the object, with an unknown value. The line force = force only goes from the argument to itself. With this and an arrow, the 40 goes down into the member.",
      draw: [
        text(150, 100, "the argument", { part: "argument", tone: "soft" }),
        box(300, 66, 200, 68, "force = 40", { part: "argument" }),
        text(150, 300, "the object", { part: "member", tone: "soft" }),
        box(300, 266, 200, 68, [], { part: "member" }),
        text(400, 300, "force = ?", { part: "unknown", only: true }),
        text(400, 300, "force = 40", {
          part: "this",
          only: true,
          tone: "action",
        }),
        path("M504 84C590 60 590 140 510 118", {
          part: "self",
          only: true,
          tone: "action",
        }),
        path("M526 112L508 117L520 131", {
          part: "self",
          only: true,
          tone: "action",
        }),
        text(400, 24, "force = force;", { part: "self", only: true }),
        arrow(400, 140, 400, 258, { part: "this", only: true, tone: "action" }),
        text(420, 200, "this->force = force;", {
          part: "this",
          only: true,
          at: "start",
          small: true,
        }),
      ],
    },
    errors: {
      head: ["g++ says", "Look for"],
      rows: [
        ["`no matching function for call to`", "values are missing"],
        ["`return type specification for constructor`", "`void` in front"],
        ["`definition of implicitly-declared`", "not named in the class"],
        ["`of non-class type`", "`Claw g();`"],
      ],
    },
    board: {
      points: [
        "Constructor: name of the class, no return type",
        "Destructor: `~`, no arguments, only one",
        "You never call them. They run by themselves",
        "Dies at the `}` of its block, last made goes first",
        "`this->force`: the one in the object",
      ],
    },
  },
  scenes: [
    {
      id: "sheet",
      title: "Make them visible",
      lines: [
        {
          say: "Nobody calls a constructor or a destructor. They run by themselves. So how can you show that they really ran?",
          cue: "proof:2",
        },
        {
          say: "Let each of them print a line. Then the screen tells the story of the object.",
          cue: "proof:3",
        },
        {
          say: "Print the name as well. If two objects only say gone, you can't tell which one it was.",
          cue: "trace:s1,s2,s3,s5",
        },
        {
          say: "And before you run it, write the output on paper. If the screen agrees with you, you have understood it.",
          cue: "proof:4",
        },
      ],
    },
    {
      id: "build",
      title: "Class, bodies, main",
      lines: [
        {
          say: "The sheet asks for two values, so our robot claw gets a name and a force. Then come the constructor, a show function, and the destructor.",
          cue: "class:8",
        },
        {
          say: "The constructor fills both values first, and prints after that. The other way round, the name would still be empty.",
          cue: "bodies:5",
        },
        {
          say: "The destructor can still read the name. The object is there until its last line has run.",
          cue: "bodies:8",
        },
        {
          say: "With one object, the goodbye comes only at the end of the program. Put a second one into braces of its own.",
          cue: "main:4",
        },
      ],
    },
    {
      id: "watch",
      title: "Watch them come and go",
      lines: [
        {
          say: "Left is made. Then the inner block begins, and right is made.",
          cue: "trace:outer,inner,s1,s2",
        },
        {
          say: "At the inner brace, right is gone. Main hasn't even finished.",
          text: "At the inner brace, right is gone. `main` hasn't even finished.",
          cue: "trace:inner,s2,s3",
        },
        {
          say: "Then comes the last print of main, and only after it, left says goodbye. It lives until the closing brace of main.",
          text: "Then comes the last print of `main`, and only after it, left says goodbye. It lives until the closing brace of `main`.",
          cue: "trace:outer,s4,s5",
        },
      ],
      stop: {
        question:
          "You take away the inner braces, so both claws stand directly in `main`. What is the last line on the screen?",
        say: "You take away the inner braces, so both claws stand directly in main. What is the last line on the screen?",
        choices: [
          "`left gone`",
          "`right gone`",
          "`end of main`",
          "`right made`",
        ],
        answer: 0,
        because:
          "Now both live until the end of `main`. The last one made goes first, so right is gone before left.",
      },
    },
    {
      id: "this",
      title: "Two things with one name",
      lines: [
        {
          say: "Many write the argument with the same name as the member. Now there are two things called force.",
          cue: "shadow:argument,member,unknown",
        },
        {
          say: "Inside the constructor, the short name means the argument. So this line copies the argument into itself, and the member stays unknown.",
          cue: "shadow:argument,self,unknown",
        },
        {
          say: "The compiler says nothing. You only see strange numbers on the screen.",
          cue: "shadow:member,self,unknown",
        },
        {
          say: "Write this with an arrow in front, and you mean the member of the object. Or give the argument another name, like f.",
          text: "Write `this->` in front, and you mean the member of the object. Or give the argument another name, like `f`.",
          cue: "shadow:argument,member,this",
        },
      ],
    },
    {
      id: "errors",
      title: "What the compiler means",
      lines: [
        {
          say: "No matching function: you made an object without values, but the only constructor wants two.",
          cue: "errors:1",
        },
        {
          say: "Implicitly declared: you wrote the body of the destructor, but the class doesn't name it.",
          cue: "errors:3",
        },
        {
          say: "And never write empty brackets behind a new object. The compiler takes the line for the announcement of a function.",
          text: "And never write `Claw g();` The compiler takes the line for the announcement of a function. Leave out the brackets.",
          cue: "errors:4",
        },
      ],
      stop: {
        question: "Which line makes an object with the constructor `Lamp()`?",
        say: "The class Lamp has a constructor without arguments. Which line makes an object with it?",
        choices: ["`Lamp a();`", "`Lamp a;`", "`Lamp.a;`", "`Lamp() = a;`"],
        answer: 1,
        because:
          "Without values you write no brackets. `Lamp a();` compiles, but it announces a function `a` that gives back a `Lamp`. The error comes later, when you use `a`.",
      },
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Say what both are, and what is special about their names.",
          cue: "board:2",
        },
        {
          say: "Show the line on the screen that nobody called, and say which brace caused it.",
          cue: "board:4",
        },
        {
          say: "And know the word this. It is the address of the object that the function works for.",
          text: "And know the word `this`. It is the address of the object that the function works for.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [a, b, c] = rand.mix([2, 3, 5, 7]);
    const rounds = rand.of([3, 4, 5]);
    const names = rand.of([
      ["axis", "wrist", "tool"],
      ["base", "elbow", "hand"],
    ]);
    const [x, y, z] = names;
    return [
      order(
        rand,
        `Each constructor prints its name and \`made\`, each destructor its name and \`gone\`. Put the output in order.${listing(`
int main() {
  Joint a("${x}");
  {
    Joint b("${y}");
    Joint c("${z}");
  }
  cout << "end";
}`)}`,
        [
          `${x} made`,
          `${y} made`,
          `${z} made`,
          `${z} gone`,
          `${y} gone`,
          "end",
          `${x} gone`,
        ],
        `The inner brace ends two objects, and the last one made goes first: ${z}, then ${y}. The ${x} lives until \`main\` is over.`,
      ),
      number(
        `What does this program print?${listing(`
int number = 0;
class Step {
  int add;
public:
  Step(int a) { add = a; number = number * 10 + a; }
  ~Step() { number = number * 10 + 9; }
};
int main() {
  Step p(${a});
  {
    Step q(${b});
  }
  Step r(${c});
  cout << number;
}`)}`,
        a * 1000 + b * 100 + 90 + c,
        "",
        `Each event adds a digit: ${a} for \`p\`, ${b} for \`q\`, then a 9 when \`q\` dies at the brace, then ${c} for \`r\`. \`p\` and \`r\` die after the output.`,
        0.01,
      ),
      number(
        `The destructor prints one line. How many lines does it print in the whole program?${listing(`
int main() {
  Claw a("spare", 10);
  for (int i = 0; i < ${rounds}; i++) {
    Claw g("test", i);
  }
  Claw *p = &a;
  p->show();
}`)}`,
        rounds + 1,
        "lines",
        `\`g\` is made and destroyed in each of the ${rounds} rounds. \`a\` dies at the end of \`main\`. The pointer \`p\` is no object, so it adds nothing.`,
        0.5,
      ),
      choice(
        rand,
        "`Motor(int rpm) { rpm = rpm; }` compiles, but `show` prints a strange number. Which line repairs it?",
        [
          "`Motor(int rpm) { this->rpm = rpm; }`",
          "`Motor(int rpm) { rpm = this->rpm; }`",
          "`Motor(int rpm) { int rpm = rpm; }`",
          "`void Motor(int rpm) { rpm = rpm; }`",
        ],
        "The short name means the argument. `this->rpm` is the member of the object, and it has to stand on the left side, because it gets the value.",
      ),
      sort(
        rand,
        "Constructor or destructor?",
        {
          Constructor: [
            "Can take arguments",
            "A class can have several",
            "Fills the first values",
          ],
          Destructor: [
            "Has a `~` in front",
            "Never takes arguments",
            "Runs at the closing brace",
          ],
        },
        "You may make an object in many ways, but it dies in only one. That is why there is just one destructor, without arguments.",
      ),
      choice(
        rand,
        "The compiler says `definition of implicitly-declared 'Claw::~Claw()'`. What did you forget?",
        [
          "The line `~Claw();` in the class",
          "The body of the destructor",
          "To call the destructor in `main`",
          "An argument for the destructor",
        ],
        "The body stands below the class, but the class doesn't know about it. Every function with its body outside has to be named in the class first.",
      ),
    ];
  },
  viva: [
    {
      ask: "What is a constructor?",
      say: "A function with the name of the class and without a return type. It runs by itself when an object is made, and fills the first values.",
    },
    {
      ask: "What is a destructor, and when does it run?",
      say: "It has the name of the class with a tilde in front. It runs by itself when the object dies, for a local object at the closing brace of its block.",
    },
    {
      ask: "Who calls the constructor in your program?",
      say: "I don't call it myself. The compiler puts the call at the line where the object is made.",
    },
    {
      ask: "Why does your last message come after the last line of main?",
      say: "The object lives until the closing brace of main. So its destructor runs after everything that main prints.",
    },
    {
      ask: "Two objects are made in the same block. Which one dies first?",
      say: "The one that was made last. They go in the reverse order.",
    },
    {
      ask: "Can a class have two destructors?",
      say: "No. A destructor takes no arguments, so a second one could not differ from the first.",
    },
    {
      ask: "What do you get when you write no constructor at all?",
      say: "The compiler adds an empty one. The object is made, but an int in it has an unknown value.",
    },
    {
      ask: "What is the this pointer?",
      say: "The address of the object that the function is working for. I need it when an argument has the same name as a member.",
    },
    {
      ask: "What is a destructor good for in a real program?",
      say: "It cleans up. For example, it closes a file, or gives memory back that the object took with new.",
    },
    {
      ask: "Why is there no return type, not even void?",
      say: "A constructor gives nothing back. It only prepares the object. With void in front, the compiler reports an error.",
    },
  ],
};
export default lesson;
