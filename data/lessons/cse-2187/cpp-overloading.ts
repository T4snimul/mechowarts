import { arrow, box, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { code, listing, object } from "./parts-cpp";

const calls = [
  ["area(5)", "area(int)"],
  ["area(3, 4)", "area(int, int)"],
  ["area(2.5)", "area(double)"],
];

const lesson: Lesson = {
  id: "cpp-overloading",
  course: "CSE 2187",
  title: "Overloading functions and operators",
  topics: ["Polymorphism", "OPP with C++"],
  asked:
    "In most finals, for 2 to 6 marks a part: overloading, default arguments, templates. An operator to write came for 6 marks in a final, and for 7 in a class test.",
  recap: "write",
  stages: {
    call: {
      label:
        "Three calls on the left and three functions with the name area on the right. The call with one whole number goes to the version for int, the one with two to the version for two, and the one with a point to the version for double.",
      draw: calls.map(([from, to], i) => [
        box(10, 50 + i * 120, 180, 64, from, { part: `c${i}` }),
        arrow(196, 82 + i * 120, 372, 82 + i * 120, {
          part: `c${i}`,
          tone: "action",
        }),
        box(380, 50 + i * 120, 280, 64, to, {
          part: `c${i} names`,
          tone: "action",
        }),
      ]),
    },
    price: {
      head: ["You call", "It becomes", "Result"],
      rows: [
        ["`cost(3,\u00a08)`", "`cost(3,\u00a08)`", "24"],
        ["`cost(3)`", "`cost(3,\u00a05)`", "15"],
        ["`cost()`", "error", "`n` is missing"],
      ],
    },
    unclear: {
      steps: code(
        "float half(float x);",
        "double half(double x);",
        "half(7.0f);   // float",
        "half(7.0);    // double",
        "half(7);      // which one?",
      ),
    },
    plus: {
      label:
        "Two objects a with 2 and 3, and b with 4 and 1. Together they give c with 6 and 4. Below, the call a.operator+(b): a owns the function, and b is the argument.",
      draw: [
        object(30, 80, 160, "a", ["x = 2", "y = 3"], { part: "left" }),
        text(225, 138, "+", { part: "sign" }),
        object(260, 80, 160, "b", ["x = 4", "y = 1"], { part: "right" }),
        text(455, 138, "=", { part: "sign" }),
        object(490, 80, 160, "c", ["x = 6", "y = 4"], {
          part: "sum",
          tone: "action",
        }),
        text(225, 340, "a.operator+(b)", { part: "call", tone: "action" }),
        arrow(110, 200, 132, 312, { part: "call", tone: "action" }),
        arrow(340, 200, 316, 312, { part: "call", tone: "action" }),
        text(560, 340, "gives c", { part: "call sum" }),
      ],
    },
    vec: {
      steps: code(
        "Vec operator+(Vec b) {",
        "  Vec c;",
        "  c.x = x + b.x;",
        "  c.y = y + b.y;",
        "  return c;",
        "}",
      ),
    },
    input: {
      steps: code(
        "istream& operator>>(",
        "    istream &in, Vec &v) {",
        "  in >> v.x >> v.y;",
        "  return in;",
        "}",
      ),
    },
    template: {
      steps: code(
        "template <class T>",
        "T larger(T a, T b) {",
        "  return a > b ? a : b;",
        "}",
        "larger(3, 8);      // int",
        "larger(2.5, 1.5);  // double",
      ),
    },
    write: {
      steps: [
        "One name, different number or type of arguments",
        "Default: `int each = 5`, last in the list",
        "`a + b` is `a.operator+(b)`",
        "`cin >> a` needs a function outside the class",
        "`template <class T>`: one code for many types",
      ],
    },
  },
  scenes: [
    {
      id: "functions",
      title: "One name, several functions",
      lines: [
        {
          say: "The area of a square, and the area of a rectangle. In C you need two names. In C plus plus both can be called area.",
          text: "The area of a square, and the area of a rectangle. In C you need two names. In C++ both can be called `area`.",
          cue: "call:c0,c1",
        },
        {
          say: "That is function overloading. The versions must differ in the number of their arguments, or in the types.",
          text: "That is **function overloading**. The versions must differ in the number of their arguments, or in the types.",
          cue: "call:names",
        },
        {
          say: "The compiler looks at each call and picks the version that fits. So everything is decided before the program runs.",
          cue: "call:c0,c1,c2",
        },
        {
          say: "Another return type alone is not enough. The call does not show which one you want.",
          cue: "call:c0",
        },
      ],
      stop: {
        question: "Which two functions can't live in the same program?",
        choices: [
          "`int f(int a);` and `double f(int a);`",
          "`int f(int a);` and `int f(double a);`",
          "`int f(int a);` and `int f(int a, int b);`",
          "`int f(char a);` and `int f(int a);`",
        ],
        answer: 0,
        because:
          "They differ only in what they give back. For the call `f(3)` the compiler could not choose.",
      },
    },
    {
      id: "defaults",
      title: "Defaults and unclear calls",
      lines: [
        {
          say: "A default argument is a value for the case that the call leaves it out. Here each piece costs five.",
          text: "A **default argument** is a value for the case that the call leaves it out. Here each piece costs 5.",
          cue: "price:2",
          formula: "\\texttt{cost(int n, int each = 5)}",
        },
        {
          say: "So one function does the work of two overloaded ones. A default is a short form of overloading.",
          cue: "price:2",
        },
        {
          say: "Defaults stand at the end of the list. What has no default always has to be given.",
          cue: "price:3",
        },
        {
          say: "Overloading can also go wrong. Seven without a point fits float and double equally well. The call is ambiguous, and it doesn't compile.",
          text: "Overloading can also go wrong. A 7 without a point fits `float` and `double` equally well. The call is **ambiguous**, and it doesn't compile.",
          cue: "unclear:5",
          formula: "",
        },
      ],
    },
    {
      id: "operators",
      title: "Teach plus something new",
      lines: [
        {
          say: "Plus knows numbers, but it does not know your own class. You can teach it.",
          cue: "plus:left,right,sum,sign",
        },
        {
          say: "a plus b is really a call. The left object owns the function, and the right one is its argument.",
          text: "`a + b` is really a call. The left object owns the function, and the right one is its argument.",
          cue: "plus:left,right,call,sum",
        },
        {
          say: "Inside, x belongs to the left object, and b dot x to the right one. Put the sums into a new object, and return it.",
          text: "Inside, `x` belongs to the left object, and `b.x` to the right one. Put the sums into a new object, and return it.",
          cue: "vec:5",
        },
        {
          say: "Smaller than works the same way. It only gives back true or false.",
          text: "The operator `<` works the same way. It only gives back true or false.",
          cue: "plus:left,right",
          formula: "\\texttt{bool operator<(Vec b)}",
        },
        {
          say: "With c in, the left side is a stream. So this function stands outside the class. Both sides are arguments, and it returns the stream.",
          text: "In `cin >> a` the left side is a stream. So this function stands outside the class. Both sides are arguments, and it returns the stream.",
          cue: "input:4",
          formula: "",
        },
        {
          say: "You can't invent new signs, and the order of times before plus stays. The dot and the two colons can't be overloaded.",
          text: "You can't invent new signs, and `*` still comes before `+`. The operators `.`, `::`, `?:` and `sizeof` can't be overloaded.",
          cue: "vec:1",
        },
      ],
      stop: {
        question:
          "`operator-` is a member of `Vec`. In `a - b`, whose `x` is meant by a plain `x` inside the function?",
        say: "The operator minus is a member of the class. In a minus b, whose x is meant by a plain x inside the function?",
        choices: [
          "The one of `b`",
          "The one of the result",
          "The one of `a`",
          "A new one, shared by both",
        ],
        answer: 2,
        because:
          "`a - b` means `a.operator-(b)`. The function works on `a`, and `b` comes in as the argument, so its value is `b.x`.",
      },
    },
    {
      id: "templates",
      title: "One code, many types",
      lines: [
        {
          say: "Sometimes only the type differs, and the code is the same. Then write a template. T stands for the type.",
          text: "Sometimes only the type differs, and the code is the same. Then write a **template**. `T` stands for the type.",
          cue: "template:4",
        },
        {
          say: "The compiler makes a version for each type you use. A whole class can be a template too, with the type in pointed brackets.",
          text: "The compiler makes a version for each type you use. A whole class can be a template too, with the type in `< >`.",
          cue: "template:6",
          formula: "\\texttt{Box<int> b;}",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define overloading, and show two functions with one name and different arguments.",
          cue: "write:1",
        },
        {
          say: "For a default argument, show the call with it and the call without it.",
          cue: "write:2",
        },
        {
          say: "For an operator, write the function in the class, and a main that uses the sign.",
          text: "For an operator, write the function in the class, and a `main` that uses the sign.",
          cue: "write:3",
        },
        {
          say: "Look for c in and c out with your own object. They need a function outside the class.",
          text: "Look for `cin` and `cout` with your own object. They need a function outside the class.",
          cue: "write:4",
        },
        {
          say: "And a template begins with the word template, and T in the place of the type.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [a, b, c, d] = rand.mix([2, 3, 4, 5, 7]);
    const each = rand.of([6, 9, 12]);
    const n = rand.of([3, 4, 5]);
    const more = rand.of([2, 7]);
    return [
      number(
        `What does this program print?${listing(`
int cost(int n, int each = ${each}) {
  return n * each;
}
int main() {
  cout << cost(${n}) + cost(${n}, ${more});
}`)}`,
        n * each + n * more,
        "",
        `The first call takes the default: ${n} times ${each} is ${n * each}. The second one gives its own value: ${n} times ${more} is ${n * more}. Together ${n * each + n * more}.`,
        0.5,
      ),
      number(
        `What does this program print?${listing(`
class Vec {
public:
  int x, y;
  Vec(int a, int b) { x = a; y = b; }
  Vec operator*(Vec b) {
    return Vec(x * b.x, y + b.y);
  }
};
int main() {
  Vec p(${a}, ${b}), q(${c}, ${d});
  Vec r = p * q;
  cout << r.x + r.y;
}`)}`,
        a * c + b + d,
        "",
        `You decide what a sign does. Here \`x\` is ${a} times ${c}, which is ${a * c}, and \`y\` is ${b} + ${d} = ${b + d}. The sum is ${a * c + b + d}.`,
        0.5,
      ),
      choice(
        rand,
        "`void show(float v);` and `void show(double v);` are there. Which call does the compiler refuse?",
        ["`show(4);`", "`show(4.0);`", "`show(4.0f);`", "`show(1.5);`"],
        "4 is an `int`. It can turn into a `float` or into a `double`, and neither is better. A number with a point is a `double`, and an `f` makes it a `float`.",
      ),
      sort(
        rand,
        "Which operators can you overload for your own class?",
        {
          "Can be overloaded": ["`+`", "`<`", "`==`"],
          "Can't be overloaded": ["`::`", "`.`", "`sizeof`"],
        },
        "The dot and the two colons find a member by its name. They and `sizeof` have to mean the same everywhere.",
      ),
      choice(
        rand,
        "`cin >> a;` has to read an object of the class `Vec`. How does the function begin?",
        [
          "`istream& operator>>(istream &in, Vec &v)`",
          "`Vec operator>>(Vec v)`",
          "`void operator>>(istream &in)`",
          "`istream& operator<<(Vec &v, istream &in)`",
        ],
        "The left side is `cin`, an `istream`, so it is the first argument. The object is a reference, because it has to change. The stream comes back, so that `cin >> a >> b` works.",
      ),
      order(
        rand,
        "Write `operator+` as a member of `Vec`. Put the lines in order.",
        [
          "`Vec operator+(Vec b) {`",
          "`Vec c;`",
          "`c.x = x + b.x; c.y = y + b.y;`",
          "`return c;`",
          "`}`",
        ],
        "Make the result first, fill it, and give it back. The object on the left must not change.",
      ),
      choice(
        rand,
        "`template <class T> T larger(T a, T b)` is there. Which call does the compiler refuse?",
        [
          "`larger(3, 2.5)`",
          "`larger(3, 8)`",
          "`larger('a', 'k')`",
          "`larger(3.0, 2.5)`",
        ],
        "Both arguments have the type `T`. With an `int` and a `double` the compiler can't decide what `T` is.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [h1, m1, h2, m2] = rand.of([
        [1, 50, 2, 25],
        [3, 40, 1, 35],
        [2, 45, 4, 30],
      ]);
      const sum = h1 * 60 + m1 + h2 * 60 + m2;
      const first = h1 * 60 + m1 < h2 * 60 + m2;
      return {
        ask: "A class `Time` holds hours and minutes. Write a C++ program in which `cin >> a >> b`, `a + b` and `a < b` work for its objects. Minutes above 59 have to become hours.",
        guide: [
          [
            2,
            `The class with \`+\`. The left object is the one that owns the function${listing(`
#include <iostream>
using namespace std;
class Time {
public:
  int h, m;
  Time operator+(Time b) {
    Time c;
    c.h = h + b.h;
    c.m = m + b.m;
    if (c.m > 59) {
      c.m = c.m - 60;
      c.h++;
    }
    return c;
  }`)}`,
          ],
          [
            1,
            `\`<\` gives back true or false${listing(`
  bool operator<(Time b) {
    if (h != b.h) return h < b.h;
    return m < b.m;
  }
};`)}`,
          ],
          [
            2,
            `\`>>\` stands outside, because the stream is on the left. It returns the stream. If \`h\` and \`m\` were private, it would have to be a \`friend\`${listing(`
istream& operator>>(istream &in, Time &t) {
  in >> t.h >> t.m;
  return in;
}`)}`,
          ],
          [
            1,
            `A \`main\` that uses all three${listing(`
int main() {
  Time a, b, c;
  cin >> a >> b;
  c = a + b;
  cout << c.h << ":" << c.m << endl;
  if (a < b) cout << "a is shorter";
  else cout << "b is shorter or equal";
  return 0;
}`)}\n\nFor the input \`${h1} ${m1} ${h2} ${m2}\` it prints \`${Math.floor(sum / 60)}:${sum % 60}\` and \`${first ? "a is shorter" : "b is shorter or equal"}\``,
          ],
        ],
      };
    },
    () => ({
      ask: "How are default arguments related to function overloading? Then explain with an example how an overloaded function can become ambiguous.",
      guide: [
        [
          1,
          "Overloading: several functions with one name, which differ in the number or the types of their arguments",
        ],
        [
          1,
          "`int cost(int n, int each = 5)` can be called as `cost(3)` and as `cost(3, 8)`. It replaces two overloaded functions, `cost(int)` and `cost(int, int)`",
        ],
        [
          1,
          "Ambiguous means that two versions fit a call equally well, so the compiler stops",
        ],
        [
          1,
          "Example: `half(float)` and `half(double)`, and the call `half(7)`. An `int` can turn into both. `half(7.0)` is clear again",
        ],
      ],
    }),
  ],
  past: {
    test: ["03ebb814-2932-409b-b2e6-05476c8069bb"],
    final: [
      "36b8b58b-9ca0-42ba-ac2b-b0a45b04eed8",
      "04010412-18c7-4ba8-98b5-db2c286d56ff",
      "1f20b5cc-5041-44c0-ade3-b603d5bce9f8",
      "da5a2663-d34e-4b07-bac3-8532f4c3fb91",
      "3a273f8e-610c-4172-951f-15e7d617bcd9",
      "6b5c7d3f-2a8e-4027-b604-aadd84f9ce1d",
    ],
  },
};
export default lesson;
