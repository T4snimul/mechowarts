import { arrow, box, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { code, listing, object } from "./parts-cpp";

const robots = [
  ["id = 11", "kg = 40"],
  ["id = 12", "kg = 25"],
  ["id = 13", "kg = 60"],
  ["id = 14", "kg = 35"],
];

const lesson: Lesson = {
  id: "cpp-object-pointers",
  course: "CSE 2187",
  title: "Arrays of objects and pointers",
  topics: ["Arrays of Objects", "Pointer to Objects"],
  asked:
    "In six of the eight finals, for 3 to 6 marks: pointer against reference, an array of objects filled from the keyboard, and a pointer that walks through it.",
  recap: "write",
  stages: {
    array: {
      label:
        "Four robots side by side in memory, called t[0] to t[3]. Each one holds an id and its kg. Their addresses are 2000, 2008, 2016 and 2024. A pointer p leads to one of them.",
      draw: [
        robots.map((values, i) => [
          object(
            40 + i * 150,
            110,
            150,
            `t[${i}]`,
            values,
            { part: "boxes" },
            50,
          ),
          text(115 + i * 150, 238, String(2000 + 8 * i), {
            part: "address",
            small: true,
          }),
          i < 3
            ? [
                arrow(115 + i * 150, 322, 115 + i * 150, 262, {
                  part: `p${i}`,
                  only: true,
                  tone: "action",
                }),
                box(75 + i * 150, 326, 80, 56, "p", {
                  part: `p${i}`,
                  only: true,
                  tone: "action",
                }),
              ]
            : [],
        ]),
      ],
    },
    fill: {
      steps: code(
        "Robot t[10];",
        "Robot u[3] = {11, 12, 13};",
        "for (int i = 0; i < 10; i++) {",
        "  int id;",
        "  cin >> id;",
        "  t[i] = Robot(id);",
        "}",
      ),
    },
    plain: {
      label:
        "A variable n holds the number 5 and lies at the address 1000. A pointer q holds the address 1000, so it leads to n.",
      draw: [
        object(60, 130, 180, "int *q", ["1000"], {
          part: "pointer",
          tone: "action",
        }),
        arrow(246, 159, 412, 159, { part: "pointer", tone: "action" }),
        object(420, 130, 180, "int n", ["5"], { part: "number" }),
        text(510, 222, "at 1000", { part: "number", tone: "soft" }),
        text(340, 330, "*q is 5", { part: "follow", only: true }),
      ],
    },
    pointer: {
      label:
        "A pointer p holds 2000. That is the address of the robot a, which holds an id and its kg.",
      draw: [
        object(60, 130, 180, "Robot *p", ["2000"], {
          part: "pointer",
          tone: "action",
        }),
        arrow(246, 159, 412, 159, { part: "pointer", tone: "action" }),
        object(420, 130, 180, "a", ["id = 11", "kg = 40"], {
          part: "object",
        }),
        text(510, 280, "at 2000", { part: "object", tone: "soft" }),
      ],
    },
    made: {
      label:
        "A pointer p holds 6000. There lies a robot without a name, made with new.",
      draw: [
        object(60, 130, 180, "Robot *p", ["6000"], {
          part: "pointer",
          tone: "action",
        }),
        arrow(246, 159, 412, 159, { part: "pointer", tone: "action" }),
        object(420, 130, 180, "no name", ["id = 11", "kg = 0"], {
          part: "object",
        }),
        text(510, 280, "at 6000", { part: "object", tone: "soft" }),
      ],
    },
    walk: {
      steps: code(
        "Robot *p = t;",
        "for (int i = 0; i < 4; i++) {",
        "  p->show();",
        "  p++;",
        "}",
      ),
    },
    other: {
      head: ["Pointer", "Reference"],
      rows: [
        ["holds an address", "a second name"],
        ["`int *p = &x;`", "`int &r = x;`"],
        ["`*p = 7;`", "`r = 7;`"],
        ["may change its target", "stays with `x`"],
        ["may be null", "needs `x` at once"],
      ],
    },
    memory: {
      head: ["", "`new`", "`malloc`"],
      rows: [
        ["Constructor", "runs", "doesn't run"],
        ["Size", "found by itself", "you give it"],
        ["Gives", "the right type", "`void *`"],
        ["No room", "an exception", "null"],
        ["Free it with", "`delete`", "`free`"],
      ],
    },
    write: {
      steps: [
        "`Robot t[10];` many objects, one name",
        "Read, then `t[i] = Robot(id);`",
        "Pointer: a variable that holds an address",
        "`p = t;` then `p->show(); p++;`",
        "Reference: a second name, fixed for ever",
      ],
    },
  },
  scenes: [
    {
      id: "array",
      title: "Many objects in a row",
      lines: [
        {
          say: "A factory has many robots, and each one is an object. Put them side by side into an array.",
          text: "A factory has many robots, and each one is an object. Put them side by side into an **array of objects**.",
          cue: "array:boxes",
        },
        {
          say: "The number in square brackets picks one of them. Counting starts at zero.",
          cue: "array:boxes",
        },
        {
          say: "Such an array runs a constructor for every object. So the class needs an empty one, or you write the values in braces.",
          cue: "fill:2",
        },
        {
          say: "To fill it from the keyboard, read the value first. Then build a robot from it, and assign it to its place.",
          cue: "fill:7",
        },
      ],
    },
    {
      id: "pointer",
      title: "A pointer to an object",
      lines: [
        {
          say: "Every variable has a place in memory, its address. A plain int holds a number.",
          text: "Every variable has a place in memory, its **address**. A plain `int` holds a number.",
          cue: "plain:number",
        },
        {
          say: "With a star it becomes a pointer. It holds the address of an int. Put the star in front of it later, and you get the number.",
          text: "With a star it becomes a **pointer**. It holds the address of an `int`. Later, `*q` follows it and gives the number.",
          cue: "plain:pointer,number,follow",
        },
        {
          say: "An object has an address too. The and sign gives it, and the pointer keeps it.",
          text: "An object has an address too. The `&` gives it, and the pointer keeps it.",
          cue: "pointer:pointer,object",
          formula: "\\texttt{Robot *p = \\&a;}",
        },
        {
          say: "To call a function through a pointer, write a small arrow. It means: go to the object, then take the dot.",
          text: "To call a function through a pointer, write an arrow. `p->show()` is short for `(*p).show()`.",
          cue: "pointer:pointer,object",
          formula: "\\texttt{p->show();}",
        },
        {
          say: "The types have to match. A float pointer can't take the address of an int, and the compiler refuses it.",
          text: "The types have to match. A `float` pointer can't take the address of an `int`, and the compiler refuses it.",
          cue: "plain:pointer,number",
          formula: "",
        },
      ],
    },
    {
      id: "walk",
      title: "Walk through the array",
      lines: [
        {
          say: "The name of an array stands for the address of its first object. So p can start there.",
          text: "The name of an array stands for the address of its first object. So `p = t` starts there.",
          cue: "array:p0,boxes,address",
        },
        {
          say: "Add one, and p goes to the next robot. It moves by the size of a whole object, here eight bytes.",
          text: "Add one, and `p` goes to the next robot. It moves by the size of a whole object, here 8 bytes.",
          cue: "array:p1,boxes,address",
          formula: "\\text{address} = \\text{start} + i \\times \\text{size}",
        },
        {
          say: "Put this into a loop, and one pointer reaches every object of the array.",
          cue: "walk:5",
        },
      ],
      stop: {
        question:
          "An object takes 12 bytes, and `p` holds 2000. Which address is `p + 3`?",
        say: "An object takes twelve bytes, and p holds the address two thousand. Which address is p plus three?",
        choices: ["2003", "2012", "2036", "2015"],
        answer: 2,
        because:
          "Each step is one whole object: $2000 + 3 \\times 12 = 2036$. The compiler does this for you.",
      },
    },
    {
      id: "relatives",
      title: "References, new and malloc",
      lines: [
        {
          say: "A reference is a second name for a variable. Change r, and x has changed.",
          text: "A **reference** is a second name for a variable. Change `r`, and `x` has changed.",
          cue: "other:3",
        },
        {
          say: "It gets its variable at once and stays with it. A pointer can move on, or point to nothing.",
          cue: "other:5",
        },
        {
          say: "Sometimes you find out only while the program runs that you need an object. New makes it and gives you its address. Delete removes it.",
          text: "Sometimes you find out only while the program runs that you need an object. `new` makes it and gives you its address. `delete` removes it.",
          cue: "made:pointer,object",
          formula: "\\texttt{Robot *p = new Robot(11);}",
        },
        {
          say: "Malloc from C only finds free bytes. New knows the size and the type, and it runs the constructor.",
          text: "`malloc` from C only finds free bytes. `new` knows the size and the type, and it runs the constructor.",
          cue: "memory:5",
        },
      ],
      stop: {
        question: "`int x = 5; int &r = x; r = r + 2;` How big is `x` now?",
        say: "x is five, and r is a reference to x. Then r grows by two. How big is x now?",
        choices: ["5", "7", "2", "It is an address"],
        answer: 1,
        because:
          "`r` is only another name for `x`. There is one number in memory, and it went from 5 to 7.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define an array of objects as many objects of one class behind one name, and write one line of code.",
          cue: "write:1",
        },
        {
          say: "When the data comes from the keyboard, read it in a loop, and give it to a constructor.",
          cue: "write:2",
        },
        {
          say: "Say what a pointer holds, and draw the arrow to the object.",
          cue: "write:3",
        },
        {
          say: "Let it start at the array, call the function with the arrow, and add one.",
          cue: "write:4",
        },
        {
          say: "And for a reference, write that it is a second name, which never changes its variable.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const start = rand.of([1000, 3000, 5000]);
    const size = rand.of([12, 20, 24]);
    const place = rand.of([4, 5, 6]);
    const [a, b, c, d] = rand.mix([3, 5, 8, 12]);
    const more = rand.of([10, 20]);
    const many = rand.of([4, 6, 8]);
    return [
      number(
        `The array \`t\` starts at the address ${start}, and each object takes ${size} bytes. What is the address of \`t[${place}]\`?`,
        start + place * size,
        "",
        `Counting starts at 0, so ${place} objects lie before it: $${start} + ${place} \\times ${size} = ${start + place * size}$.`,
        0.01,
      ),
      number(
        `What does this program print?${listing(`
class Bin {
  int n;
public:
  Bin(int k) { n = k; }
  void add(int k) { n += k; }
  int get() { return n; }
};
int main() {
  Bin t[4] = {${a}, ${b}, ${c}, ${d}};
  Bin *p = t;
  p++;
  p->add(${more});
  p = p + 2;
  cout << p->get() + t[1].get();
}`)}`,
        d + b + more,
        "",
        `\`p++\` goes to \`t[1]\`, which becomes ${b} + ${more} = ${b + more}. Two more steps lead to \`t[3]\` with ${d}. The sum is ${b + more + d}.`,
        0.5,
      ),
      choice(
        rand,
        "`p` is a pointer to an object. What is the same as `p->get()`?",
        ["`(*p).get()`", "`*p.get()`", "`(&p).get()`", "`p.get()`"],
        "Go to the object with the star, then use the dot. The brackets are needed, because the dot would come first.",
      ),
      choice(
        rand,
        "`int x = 4; float *y; y = &x;` Why does this not compile?",
        [
          "`y` can only hold the address of a `float`",
          "`&x` gives the value 4, and not an address",
          "`y` has to be set in its own line",
          "The address of an `int` can't be taken",
        ],
        "The type of a pointer says what lies at the address. An `int` and a `float` are stored in different ways, so the compiler refuses.",
      ),
      rand.of([
        () =>
          sort(
            rand,
            "Pointer or reference?",
            {
              Pointer: [
                "Can be null",
                "Needs a star to reach the value",
                "Can lead to another variable later",
              ],
              Reference: [
                "A second name for a variable",
                "Must get its variable at once",
              ],
            },
            "A reference is tied to one variable for ever, and you use it like that variable. A pointer is a variable of its own.",
          ),
        () =>
          sort(
            rand,
            "`new` or `malloc`?",
            {
              "`new`": [
                "Runs the constructor",
                "Finds the size by itself",
                "Is undone with `delete`",
              ],
              "`malloc`": [
                "Gives back a `void *`",
                "Gives null when there is no room",
              ],
            },
            "`malloc` only looks for free bytes. `new` builds an object, and reports an exception when there is no room.",
          ),
      ])(),
      number(
        `How often does a constructor of \`Robot\` run here? \`Robot t[${many}];\`, then \`Robot *p = t;\` and \`Robot *q = new Robot;\``,
        many + 1,
        "times",
        `Once for each of the ${many} objects of the array, and once for \`new\`. \`p\` is only a pointer, so it makes no object.`,
        0.5,
      ),
      order(
        rand,
        "Read 10 robots, and then let a pointer show them. Put the lines of `main` in order, and make the pointer only when you need it.",
        [
          "`Robot t[10]; int id;`",
          "`for (int i = 0; i < 10; i++) {`",
          "`cin >> id; t[i] = Robot(id); }`",
          "`Robot *p = t;`",
          "the same `for` line again",
          "`p->show(); p++; }`",
        ],
        "First the array is there, then a loop fills it. Then the pointer starts at the first object, and a second loop walks through.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [a, b, c] = rand.mix([18, 27, 35, 44]);
      const limit = 30;
      const hot = [a, b, c].flatMap((value, i) =>
        value > limit ? [`S${i + 1} ${value}`] : [],
      );
      return {
        ask: `Write a C++ program for 3 sensors. Each has a name and a temperature, both private and set by a constructor. The user types the data in. Then a pointer walks through the array and shows the sensors above ${limit} degrees.`,
        guide: [
          [
            2,
            `The class. It needs an empty constructor for the array, and one that takes both values${listing(`
#include <iostream>
#include <string>
using namespace std;
class Sensor {
  string name;
  int temp;
public:
  Sensor() { temp = 0; }
  Sensor(string n, int t) {
    name = n;
    temp = t;
  }
  int get() { return temp; }
  void show() {
    cout << name << " " << temp << endl;
  }
};`)}`,
          ],
          [
            2,
            `The array, filled from the keyboard${listing(`
int main() {
  Sensor s[3];
  for (int i = 0; i < 3; i++) {
    string n;
    int t;
    cin >> n >> t;
    s[i] = Sensor(n, t);
  }`)}`,
          ],
          [
            2,
            `The pointer starts at the first object and moves on with \`p++\`${listing(`
  Sensor *p = s;
  for (int i = 0; i < 3; i++) {
    if (p->get() > ${limit}) p->show();
    p++;
  }
  return 0;
}`)}\n\nWith \`S1 ${a}\`, \`S2 ${b}\` and \`S3 ${c}\` it shows \`${hot.join("` and `")}\``,
          ],
        ],
      };
    },
    () => ({
      ask: "What is a pointer, and what is a reference? Write three differences, with an example in code.",
      guide: [
        [
          1,
          "A pointer is a variable that holds the address of another variable. A reference is a second name for a variable",
        ],
        [
          2,
          "Three differences: a pointer can change its target, a reference can't. A pointer can be null, a reference needs its variable at once. A pointer needs `*` to reach the value, a reference is used like the variable",
        ],
        [
          1,
          `The example prints 7 and then 9${listing(`
#include <iostream>
using namespace std;
int main() {
  int x = 5;
  int *p = &x;
  int &r = x;
  *p = 7;
  cout << x << endl;
  r = 9;
  cout << x << endl;
  return 0;
}`)}`,
        ],
      ],
    }),
  ],
  past: {
    test: [],
    final: [
      "2d326a74-1e42-4671-a764-23482196270e",
      "3b000f11-e031-41b3-bbf2-d51da12e4428",
      "830cec3e-198c-42e9-8ba6-8669075f7b78",
      "91e07567-a3a3-4e5e-b7a1-64f0f32c9feb",
      "11cb2bc5-3b9e-4cfc-b424-3983c684f52e",
      "8fdcc93c-b85e-4404-b37d-feb2201f4c44",
    ],
  },
};
export default lesson;
