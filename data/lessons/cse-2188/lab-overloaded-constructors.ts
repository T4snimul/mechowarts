import { arrow, box, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { code, listing } from "../cse-2187/parts-cpp";

const lesson: Lesson = {
  id: "lab-overloaded-constructors",
  course: "CSE 2188",
  title: "new, several constructors, default values",
  topics: [
    "Pointer to an object, constructor overloading and default arguments",
  ],
  asked:
    "The fifth experiment in the reports of the 23 series: three short programs, for a pointer to an object, for constructor overloading, and for default arguments. We have no list of the viva, so our questions follow from the code.",
  recap: "board",
  stages: {
    heap: {
      label:
        "The pointer s in main holds the address of a servo that new made in free memory. The servo has the pin 9 and the angle 90. After delete the servo is gone.",
      draw: [
        text(120, 60, "main", { tone: "soft" }),
        text(500, 60, "free memory", { tone: "soft" }),
        box(50, 150, 140, 80, "s", { part: "pointer" }),
        arrow(196, 190, 382, 190, { part: "pointer way", tone: "action" }),
        box(390, 110, 220, 60, "Servo", { part: "object", only: true }),
        path("M390 170v110h220v-110", { part: "object", only: true }),
        text(500, 200, "pin = 9", { part: "object", only: true }),
        text(500, 246, "angle = 90", { part: "object", only: true }),
        box(390, 110, 220, 170, "gone", {
          part: "gone",
          only: true,
          dashed: true,
          tone: "soft",
        }),
        text(340, 345, "s = new Servo(9);", { part: "make", only: true }),
        text(340, 345, "s->turn(45);", { part: "use", only: true }),
        text(340, 345, "delete s;", { part: "gone", only: true }),
      ],
    },
    pointer: {
      steps: code(
        "Servo *s = new Servo(9);",
        "s->show();",
        "s->turn(45);",
        "s->show();",
        "delete s;",
      ),
    },
    two: {
      steps: code(
        "Servo(int p) {",
        "  pin = p; angle = 90;",
        '  cout << "one value\\n"; }',
        "Servo(int p, int a) {",
        "  pin = p; angle = a;",
        '  cout << "two values\\n"; }',
      ),
    },
    runs: {
      head: ["You write", "What runs"],
      rows: [
        ["`Servo a(9);`", "`Servo(int p)`"],
        ["`Servo b(10, 45);`", "`Servo(int p, int a)`"],
        ["`Servo c;`", "an error: nothing fits"],
      ],
    },
    fill: {
      label:
        "The constructor has two places, pin with the default 9 and angle with the default 90. Servo a uses 9 and 90. Servo b with 10 uses 10 and 90. Servo c with 10 and 45 uses 10 and 45.",
      draw: [
        text(400, 40, "pin = 9", { part: "head" }),
        text(570, 40, "angle = 90", { part: "head" }),
        (
          [
            ["a", "Servo a;", []],
            ["b", "Servo b(10);", ["10"]],
            ["c", "Servo c(10, 45);", ["10", "45"]],
          ] as const
        ).map(([part, call, given], row) => {
          const y = 90 + row * 104;
          return [
            text(20, y + 36, call, { part, at: "start" }),
            ["9", "90"].map((value, i) =>
              box(330 + i * 170, y, 140, 72, given[i] ?? value, {
                part,
                tone: given[i] ? "action" : "soft",
                dashed: !given[i],
              }),
            ),
          ];
        }),
      ],
    },
    headers: {
      head: ["Header", "Is it right?"],
      rows: [
        ["`Servo(int p = 9, int a = 90)`", "yes"],
        ["`Servo(int p, int a = 90)`", "yes, the last ones may have a default"],
        ["`Servo(int p = 9, int a)`", "no, the gap would be on the right"],
      ],
    },
    both: {
      steps: code(
        "Servo(int p);",
        "Servo(int p, int a = 90);",
        "Servo s(9);  // which one?",
      ),
    },
    errors: {
      head: ["g++ says", "Look for"],
      rows: [
        ["`which is of pointer type`", "`->` in place of the dot"],
        ["`no matching function`", "too many or too few values"],
        ["`is ambiguous`", "two constructors fit"],
        ["`default argument given`", "it is written twice"],
      ],
    },
    board: {
      points: [
        "`new` makes it, `->` uses it, `delete` ends it",
        "Overloading: the values choose the constructor",
        "Defaults stand on the right, only in the class",
        "Both together can be ambiguous",
        "Print in each one, so you see which ran",
      ],
    },
  },
  scenes: [
    {
      id: "pointer",
      title: "A servo made by new",
      lines: [
        {
          say: "The first program needs a pointer to an object. New makes a servo in free memory, and the pointer s keeps its address.",
          text: "The first program needs a pointer to an object. `new` makes a servo in free memory, and the pointer `s` keeps its address.",
          cue: "heap:pointer,way,object,make",
        },
        {
          say: "To use the servo, write an arrow. With a dot, the compiler complains, and even asks if you meant the arrow.",
          text: "To use the servo, write `->`. With a dot, the compiler complains, and even asks if you meant `->`.",
          cue: "heap:way,object,use",
        },
        {
          say: "Show it, turn it through the pointer, and show it again. The two outputs prove that you reached the real object.",
          cue: "pointer:4",
        },
        {
          say: "Every new needs a delete. If you forget it, no error appears. Only the goodbye of the destructor is missing.",
          text: "Every `new` needs a `delete`. If you forget it, no error appears. Only the goodbye of the destructor is missing.",
          cue: "heap:pointer,gone",
        },
      ],
      stop: {
        question:
          "`main` has `Servo *s = new Servo(9);` and ends without `delete`. When does the destructor run?",
        say: "Main makes a servo with new, and ends without delete. When does the destructor run?",
        choices: [
          "At the closing brace of `main`",
          "Right after the line with `new`",
          "Never",
          "When the program closes",
        ],
        answer: 2,
        because:
          "At the brace only the pointer `s` dies, and not the object behind it. The system takes the memory back when the program ends, but it calls no destructor.",
      },
    },
    {
      id: "overload",
      title: "Two ways to make one",
      lines: [
        {
          say: "Sometimes you know only the pin of a servo, and sometimes its angle too. So write a constructor for each case.",
          cue: "two:6",
        },
        {
          say: "The compiler looks at the number of values and at their types. One value takes the first, two values take the second.",
          cue: "runs:2",
        },
        {
          say: "Let each constructor print something else. Then the screen shows which one ran, and nobody has to believe you.",
          cue: "two:3",
        },
        {
          say: "Without any value, nothing fits here. You wrote constructors of your own, so the compiler adds no empty one.",
          cue: "runs:3",
        },
      ],
    },
    {
      id: "defaults",
      title: "Or one with default values",
      lines: [
        {
          say: "Both do nearly the same. So one constructor is enough, if its arguments have default values.",
          cue: "fill:head",
        },
        {
          say: "Write no value, and both defaults are used. Write one, and it goes into the first place, the pin.",
          cue: "fill:head,a,b",
        },
        {
          say: "Values fill the places from the left, and defaults fill the rest. So you can't give an angle and leave out the pin.",
          cue: "fill:b,c",
        },
        {
          say: "That is why defaults stand on the right. Not every argument needs one, but behind a default all others need one too.",
          cue: "headers:3",
        },
      ],
      stop: {
        question:
          "The constructor is `Servo(int p = 9, int a = 90)`. What does `Servo s(45);` make?",
        say: "The pin has the default nine, and the angle has the default ninety. What do you get when you write only forty five?",
        choices: [
          "Pin 45 and angle 90",
          "Pin 9 and angle 45",
          "Pin 45 and angle 45",
          "An error, because a value is missing",
        ],
        answer: 0,
        because:
          "The compiler doesn't know what you mean by 45. It fills the first place first, and that is the pin.",
      },
    },
    {
      id: "errors",
      title: "Don't keep both",
      lines: [
        {
          say: "Now the program has the old constructor with one value, and the new one with defaults. With one value, both fit.",
          cue: "both:3",
        },
        {
          say: "The compiler refuses to choose. The call is ambiguous. Delete one of the two.",
          cue: "errors:3",
        },
        {
          say: "Does the body stand below the class? Then write the defaults only in the class, and not again at the body.",
          cue: "errors:4",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Explain the pointer with its three words: new makes the object, the arrow uses it, delete ends it.",
          text: "Explain the pointer in three steps: `new` makes the object, `->` uses it, `delete` ends it.",
          cue: "board:1",
        },
        {
          say: "Say how the compiler picks a constructor, and point at the line on the screen that proves it.",
          cue: "board:2",
        },
        {
          say: "And say when defaults are better: when the constructors would differ only in a missing value.",
          cue: "board:4",
        },
      ],
    },
  ],
  practice: (rand) => {
    const a = rand.of([4, 6, 7]);
    const [w, h] = rand.of([
      [5, 3],
      [8, 2],
      [9, 4],
    ]);
    const each = rand.of([10, 20, 30]);
    const n = rand.of([3, 5, 6]);
    const start = rand.of([15, 25, 35]);
    const turn = rand.of([30, 40, 50]);
    return [
      number(
        `What does this program print?${listing(`
class Plate {
public:
  int area;
  Plate() { area = 1; }
  Plate(int a) { area = a * a; }
  Plate(int w, int h) { area = w * h; }
};
int main() {
  Plate p(${a}), q(${w}, ${h}), r;
  cout << p.area + q.area + r.area;
}`)}`,
        a * a + w * h + 1,
        "",
        `One value makes a square: ${a} × ${a} = ${a * a}. Two values give ${w} × ${h} = ${w * h}. Without a value the area is 1. The sum is ${a * a + w * h + 1}.`,
        0.5,
      ),
      number(
        `What does this program print?${listing(`
class Order {
public:
  int price;
  Order(int n, int each = ${each}, int post = 5) {
    price = n * each + post;
  }
};
int main() {
  Order x(${n});
  Order y(${n}, 2);
  cout << x.price + y.price;
}`)}`,
        n * each + 5 + (n * 2 + 5),
        "",
        `\`x\` uses both defaults: ${n} × ${each} + 5 = ${n * each + 5}. In \`y\` the 2 takes the place of \`each\`, and \`post\` stays 5: ${n} × 2 + 5 = ${n * 2 + 5}. Together ${n * each + n * 2 + 10}.`,
        0.5,
      ),
      number(
        `What does this program print?${listing(`
class Servo {
  int angle;
public:
  Servo(int a) { angle = a; }
  void turn(int a) { angle += a; }
  int get() { return angle; }
};
int main() {
  Servo *s = new Servo(${start});
  Servo *t = s;
  t->turn(${turn});
  s->turn(10);
  cout << t->get();
  delete s;
}`)}`,
        start + turn + 10,
        "",
        `There is only one \`new\`, so there is only one servo. \`t\` holds the same address, and both turns reach it: ${start} + ${turn} + 10 = ${start + turn + 10}.`,
        0.5,
      ),
      sort(
        rand,
        "The only constructor is `Pump(string name, int flow = 40)`. Does the line compile?",
        {
          Compiles: [
            '`Pump a("P1");`',
            '`Pump b("P2", 65);`',
            '`Pump *p = new Pump("P3");`',
          ],
          "Reports an error": ["`Pump c;`", "`Pump d(65);`"],
        },
        "The name has no default, so it has to be there, and it comes first. A 65 in the first place is no name.",
      ),
      choice(
        rand,
        "The class has `Fan(int v)` and `Fan(int v, int w = 2)`. What does the compiler say about `Fan f(3);`?",
        [
          "The call is ambiguous",
          "No matching function for the call",
          "Nothing, it takes `Fan(int v)`",
          "Nothing, it takes the one with the default",
        ],
        "With one value both of them fit equally well, and the compiler doesn't guess. `Fan f(3, 2);` would still work.",
      ),
      rand.of([
        () =>
          choice(
            rand,
            "Which header is not allowed?",
            [
              "`Arm(int id = 1, double reach)`",
              "`Arm(int id, double reach = 0.8)`",
              "`Arm(int id = 1, double reach = 0.8)`",
              "`Arm(int id, double reach)`",
            ],
            "Behind a default, every other argument needs one too. The compiler says `default argument missing for parameter 2`.",
          ),
        () =>
          order(
            rand,
            "Write a program that shows a pointer to an object. Put the lines of `main` in order.",
            [
              "`Servo *s;`",
              "`s = new Servo(9);`",
              "`s->show();`",
              "`s->turn(45);`",
              "`s->show();  // again`",
              "`delete s;`",
            ],
            "The pointer needs an object before you use the arrow. Show it before and after the change, and delete it at the very end.",
          ),
      ])(),
    ];
  },
  viva: [
    {
      ask: "What is in the pointer after new?",
      say: "The address of the new object. The object itself lies in free memory, and not in the pointer.",
    },
    {
      ask: "When do you use the dot, and when the arrow?",
      say: "The dot for an object or a reference, the arrow for a pointer. The arrow follows the address and then takes the member.",
    },
    {
      ask: "Why do you need delete?",
      say: "An object from new doesn't die at the closing brace. Delete runs its destructor and gives the memory back.",
    },
    {
      ask: "What is a memory leak?",
      say: "Memory that was taken with new and never given back. When it happens in a loop, the program needs more and more.",
    },
    {
      ask: "Can a pointer lead to an object that was not made with new?",
      say: "Yes. It can hold the address of a normal object. That one I must not delete, because it dies by itself.",
    },
    {
      ask: "What is constructor overloading?",
      say: "A class has several constructors, which differ in the number or the types of their arguments.",
    },
    {
      ask: "Who decides which constructor runs, and when?",
      say: "The compiler, before the program runs. It compares the values in the line with the arguments of each constructor.",
    },
    {
      ask: "What is a default argument?",
      say: "A value in the header that is used when the call leaves this argument out.",
    },
    {
      ask: "Do all arguments need a default when one of them has it?",
      say: "No, only those to the right of it. The ones before it can stay without.",
    },
    {
      ask: "When does a call become ambiguous?",
      say: "When two constructors fit equally well. For example, one with a single argument, and one whose second argument has a default.",
    },
    {
      ask: "When do you take defaults, and when overloading?",
      say: "Defaults when only a value is missing, and the work is the same. Overloading when the types differ, or the work does.",
    },
  ],
};
export default lesson;
