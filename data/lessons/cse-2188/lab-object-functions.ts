import { arrow, box, line, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { code, listing } from "../cse-2187/parts-cpp";

const lesson: Lesson = {
  id: "lab-object-functions",
  course: "CSE 2188",
  title: "Objects in functions: copy, address, friend",
  topics: ["Object assignment, objects in functions and friends"],
  asked:
    "The fourth experiment in the reports of the 23 series: three short programs, one for the assignment of objects, one for an object in a function, and one for a friend function. We have no list of the viva, so our questions follow from the code.",
  recap: "board",
  stages: {
    assign: {
      steps: code(
        "Tank a(30), b(5);",
        "b = a;",
        "b.fill(20);",
        'cout << a.get() << " ";',
        "cout << b.get();",
      ),
    },
    apart: {
      label:
        "Two objects side by side. After b = a both hold 30. After b.fill(20) the first still holds 30, and the second holds 50.",
      draw: [
        text(170, 124, "a"),
        text(510, 124, "b"),
        box(70, 156, 200, 76, "30"),
        box(410, 156, 200, 76),
        text(510, 194, "30", { part: "copied", only: true, tone: "action" }),
        arrow(276, 194, 402, 194, {
          part: "copied",
          only: true,
          tone: "action",
        }),
        text(340, 300, "b = a;", { part: "copied", only: true }),
        text(510, 194, "50", { part: "changed", only: true, tone: "action" }),
        text(340, 300, "b.fill(20);", { part: "changed", only: true }),
      ],
    },
    ways: {
      label:
        "On the left main with its tank a. On the right the function refill with t. As a copy, t is a second tank, and a keeps 30. As a pointer, t holds the address of a, and a becomes 50. As a reference, t is a second name for a, and a becomes 50.",
      draw: [
        text(145, 40, "main", { tone: "soft" }),
        text(535, 40, "refill", { tone: "soft" }),
        box(45, 80, 200, 80),
        text(145, 120, "a: 30", { part: "copy", only: true }),
        text(145, 120, "a: 50", {
          part: "pointer reference",
          only: true,
          tone: "action",
        }),
        box(435, 80, 200, 80, [], { part: "copy pointer", only: true }),
        box(435, 80, 200, 80, [], {
          part: "reference",
          only: true,
          dashed: true,
          tone: "soft",
        }),
        text(535, 120, "t: 50", { part: "copy", only: true, tone: "action" }),
        text(535, 120, "t: address", { part: "pointer", only: true }),
        text(535, 120, "t = a", { part: "reference", only: true }),
        arrow(251, 120, 427, 120, { part: "copy", only: true }),
        text(340, 90, "copy", { part: "copy", only: true }),
        arrow(429, 120, 253, 120, {
          part: "pointer",
          only: true,
          tone: "action",
        }),
        path("M251 120H427", {
          part: "reference",
          only: true,
          dashed: true,
          tone: "action",
        }),
        text(340, 90, "same", { part: "reference", only: true }),
        text(340, 250, "refill(Tank t)", { part: "copy", only: true }),
        text(340, 250, "refill(Tank *t)", { part: "pointer", only: true }),
        text(340, 250, "refill(Tank &t)", { part: "reference", only: true }),
        text(340, 310, "main still has 30", { part: "copy", only: true }),
        text(340, 310, "main has 50", {
          part: "pointer reference",
          only: true,
        }),
      ],
    },
    calls: {
      head: ["Header", "Inside", "Call"],
      rows: [
        ["`Tank t`", "`t.fill(5)`", "`refill(a)`"],
        ["`Tank &t`", "`t.fill(5)`", "`refill(a)`"],
        ["`Tank *t`", "`t->fill(5)`", "`refill(&a)`"],
      ],
    },
    tanks: {
      label:
        "Two tanks with private litres. Between them, outside both, stands the function pour. As a friend it reaches into both tanks and moves the water from a to b.",
      draw: [
        [60, 460].map((x, i) => [
          path(`M${x} 100V330H${x + 160}V100`),
          line(x + 4, i ? 270 : 210, x + 156, i ? 270 : 210, {
            tone: "action",
          }),
          text(x + (i ? 130 : 30), 66, i ? "b" : "a"),
          text(x + 80, 302, "litres"),
          text(x + 80, 366, "private", { tone: "soft", part: "private" }),
        ]),
        box(265, 180, 150, 64, "pour( )", { part: "pour", tone: "action" }),
        arrow(259, 212, 172, 246, { part: "pour", tone: "action" }),
        arrow(421, 212, 508, 236, { part: "pour", tone: "action" }),
        path("M140 160V120C140 20 540 20 540 120V250", {
          part: "water",
          only: true,
          moves: true,
        }),
      ],
    },
    friend: {
      steps: code(
        "class Tank {",
        "  int litres;",
        "  friend void pour(",
        "    Tank &a, Tank &b);",
        "};  // and the rest",
        "void pour(Tank &a, Tank &b) {",
        "  b.litres += a.litres;",
        "  a.litres = 0; }",
      ),
    },
    errors: {
      head: ["g++ says", "Look for"],
      rows: [
        ["`cannot convert 'Tank' to 'Tank*'`", "`&` in the call"],
        ["`which is of pointer type`", "`->` in place of the dot"],
        ["`is private within this context`", "the `friend` line"],
        ["`has no member named 'pour'`", "a call with a dot"],
      ],
    },
    board: {
      points: [
        "`b = a`: values copied, still two objects",
        "`Tank t`: a copy, `main` sees no change",
        "`Tank &t`, `Tank *t`: the real one",
        "**Friend:** named in the class, but no member",
        "Print before and after, or nothing is proved",
      ],
    },
  },
  scenes: [
    {
      id: "assign",
      title: "One object into another",
      lines: [
        {
          say: "The first program is about an assignment. So it needs two objects. With only one, it shows nothing.",
          cue: "assign:1",
        },
        {
          say: "Give b what is in a. All values are copied, so both hold thirty litres.",
          text: "Give `b` what is in `a`. All values are copied, so both hold 30 litres.",
          cue: "apart:copied",
        },
        {
          say: "Now comes the line that many forget. Change one of them after the copy.",
          cue: "assign:3",
        },
        {
          say: "Only then the output proves it: thirty and fifty. They have the same class and once had the same values, but they are two tanks.",
          text: "Only then the output proves it: 30 and 50. They have the same class and once had the same values, but they are two tanks.",
          cue: "apart:changed",
        },
      ],
    },
    {
      id: "ways",
      title: "How a tank gets into a function",
      lines: [
        {
          say: "Now a function that adds twenty litres. Write just the type, and it gets a copy. It fills the copy, and main still has thirty.",
          text: "Now a function that adds 20 litres. Write just the type, and it gets a copy. It fills the copy, and `main` still has 30.",
          cue: "ways:copy",
        },
        {
          say: "With a star, it gets the address. It follows the address to the real tank, and main has fifty.",
          text: "With a star, it gets the address. It follows the address to the real tank, and `main` has 50.",
          cue: "ways:pointer",
        },
        {
          say: "With an ampersand, t is a second name for the same tank. Again main has fifty, and the call stays simple.",
          text: "With `&`, `t` is a second name for the same tank. Again `main` has 50, and the call stays simple.",
          cue: "ways:reference",
        },
        {
          say: "Look at the call. Only for a pointer, main has to hand over the address. Inside, a pointer needs the arrow.",
          text: "Look at the call. Only for a pointer, `main` has to hand over the address. Inside, a pointer needs the arrow.",
          cue: "calls:3",
        },
        {
          say: "The copy is an object too. So when refill ends, its destructor prints a goodbye, although no constructor of yours said hello.",
          text: "The copy is an object too. So when `refill` ends, its destructor prints a goodbye, although no constructor of yours said hello.",
          cue: "calls:1",
        },
      ],
      stop: {
        question:
          "The constructor `Tank(int)` prints `+`, the destructor prints `-`. `main` has only `Tank a(30); refill(a);`, and the header is `refill(Tank t)`. What is printed?",
        say: "The constructor prints a plus, the destructor a minus. Main makes one tank and hands it to refill as a copy. What is printed in the whole program?",
        choices: ["`+-`", "`+--`", "`++--`", "`+`"],
        answer: 1,
        because:
          "Two tanks die: the copy at the end of `refill`, and `a` at the end of `main`. The copy was not made by `Tank(int)`, but by the copy constructor that the compiler adds. That one prints nothing.",
      },
    },
    {
      id: "friend",
      title: "A friend for two tanks",
      lines: [
        {
          say: "Pour all water of one tank into another. The function needs the private litres of both, and belongs to neither.",
          cue: "tanks:private,pour,water",
        },
        {
          say: "So the class lets this one function in. Write its header into the class, with the word friend in front.",
          text: "So the class lets this one function in. Write its header into the class, with the word `friend` in front.",
          cue: "friend:4",
        },
        {
          say: "The body stands outside, without friend and without the class name. It is a normal function with special rights.",
          text: "The body stands outside, without `friend` and without `Tank::`. It is a normal function with special rights.",
          cue: "friend:8",
        },
        {
          say: "Take references here. With copies, you would only pour between two tanks that disappear at once.",
          cue: "friend:6",
        },
      ],
      stop: {
        question: "How does `main` call the friend function for `x` and `y`?",
        say: "How does main call the friend function pour for the tanks x and y?",
        choices: [
          "`x.pour(y);`",
          "`Tank::pour(x, y);`",
          "`pour(x, y);`",
          "`friend pour(x, y);`",
        ],
        answer: 2,
        because:
          "A friend is no member, so there is no object before a dot. It gets both tanks as arguments. The word `friend` stands only in the class.",
      },
    },
    {
      id: "errors",
      title: "What the compiler means",
      lines: [
        {
          say: "Cannot convert a tank to a pointer: the function wants an address. Put the ampersand into the call.",
          text: "Cannot convert `Tank` to `Tank*`: the function wants an address. Put the `&` into the call.",
          cue: "errors:1",
        },
        {
          say: "Private, and that inside your friend? Then the friend line is missing, or its arguments differ from the body.",
          cue: "errors:3",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Say what is copied in an assignment, and prove with two outputs that there are still two objects.",
          cue: "board:1",
        },
        {
          say: "Change the header from a copy to a reference in front of the board, and say what the output does.",
          cue: "board:3",
        },
        {
          say: "Say why you need a friend: private data of two objects, and one function outside the class.",
          cue: "board:4",
        },
      ],
    },
  ],
  practice: (rand) => {
    const start = rand.of([20, 40, 60]);
    const add = rand.of([5, 15, 25]);
    const twice = rand.of([3, 4, 8]);
    const [p, q] = rand.of([
      [12, 7],
      [9, 16],
      [14, 5],
    ]);
    const calls = rand.of([2, 3, 4]);
    return [
      number(
        `What does this program print?${listing(`
class Motor {
  int rpm;
public:
  Motor(int r) { rpm = r; }
  void more(int r) { rpm += r; }
  int get() { return rpm; }
};
void test(Motor m) { m.more(${add}); }
void tune(Motor &m) { m.more(${twice}); }
int main() {
  Motor a(${start});
  test(a);
  tune(a);
  tune(a);
  cout << a.get();
}`)}`,
        start + 2 * twice,
        "",
        `\`test\` gets a copy, so its ${add} are lost. \`tune\` gets the real motor, twice: ${start} + ${twice} + ${twice} = ${start + 2 * twice}.`,
        0.5,
      ),
      number(
        `What does this program print?${listing(`
class Box {
  int kg;
  friend void swap(Box &a, Box &b);
public:
  Box(int k) { kg = k; }
  int get() { return kg; }
};
void swap(Box &a, Box &b) {
  int old = a.kg;
  a.kg = b.kg;
  b.kg = old;
}
int main() {
  Box x(${p}), y(${q});
  swap(x, y);
  Box z = x;
  swap(z, y);
  cout << 10 * x.get() + z.get();
}`)}`,
        10 * q + p,
        "",
        `After the first \`swap\`, \`x\` has ${q} and \`y\` has ${p}. \`z\` starts as a copy of \`x\`. The second \`swap\` gives \`z\` the ${p}, and \`x\` keeps its ${q}. So $10 \\times ${q} + ${p} = ${10 * q + p}$.`,
        0.1,
      ),
      number(
        `The header is \`void check(Tank t)\`, and the destructor of \`Tank\` prints one line. \`main\` makes one tank \`a\` and calls \`check(a);\` ${calls} times. How many lines does the destructor print in the whole program?`,
        calls + 1,
        "lines",
        `Each call makes a copy, and each copy dies when the function ends: ${calls} lines. The last line comes from \`a\` at the end of \`main\`.`,
        0.5,
      ),
      sort(
        rand,
        "The function changes its argument `t`. Does `main` see the change?",
        {
          "`main` sees it": [
            "`void f(Tank &t)`",
            "`void f(Tank *t)`",
            "`friend void f(Tank &t);`",
          ],
          "`main` sees nothing": [
            "`void f(Tank t)`",
            "`friend void f(Tank t);`",
          ],
        },
        "Only the sign behind the type counts. `friend` opens private data, but a friend that gets a copy still changes only the copy.",
      ),
      choice(
        rand,
        "`void empty(Tank *t) { t.fill(-10); }` The compiler says `request for member 'fill' in 't', which is of pointer type 'Tank*'`. What do you write?",
        [
          "`t->fill(-10);`",
          "`*t.fill(-10);`",
          "`&t.fill(-10);`",
          "`t::fill(-10);`",
        ],
        "`t` holds an address, and the arrow follows it. `*t.fill` doesn't help, because the dot is done before the star. `(*t).fill(-10)` would work.",
      ),
      rand.of([
        () =>
          order(
            rand,
            "`fits` needs private data of `Tank` and of `Cart`. Put the parts of the file in order.",
            [
              "`class Cart;`",
              "`class Tank { ... };` with the `friend` line",
              "`class Cart { ... };` with the `friend` line",
              "`bool fits(Tank &t, Cart &c) { ... }`",
              "`int main() { ... }`",
            ],
            "`Tank` already speaks of `Cart`, so that name has to be announced first. The body needs the inside of both classes. Without the first line you read `'Cart' has not been declared`.",
          ),
        () =>
          choice(
            rand,
            "You wrote the body as `friend void pour(Tank &a, Tank &b) { ... }` below the class. What do you read?",
            [
              "`'friend' used outside of class`",
              "`cannot convert 'Tank' to 'Tank*'`",
              "`has no member named 'pour'`",
              "Nothing, it compiles",
            ],
            "Only the class can say who its friend is. So the word stands in the class, and not in front of the body.",
          ),
      ])(),
    ];
  },
  viva: [
    {
      ask: "What happens in the assignment b equals a?",
      say: "Every value of a is copied into b. After that they are still two objects, and changing one doesn't touch the other.",
    },
    {
      ask: "How does your program prove that?",
      say: "I change b after the assignment and print both. The values differ, so there are two objects.",
    },
    {
      ask: "Can you assign an object of another class?",
      say: "No. Both need the same class. Otherwise the compiler finds no matching operator for the equals sign.",
    },
    {
      ask: "What is the difference between call by value and call by reference?",
      say: "By value, the function gets a copy, and main sees no change. By reference, it works with the object of main itself.",
    },
    {
      ask: "Reference or pointer, which one do you take?",
      say: "A reference, when there is always an object. A pointer, when there may be none, or when it has to move on to another one.",
    },
    {
      ask: "Why does the destructor print more often than the constructor?",
      say: "The function got a copy. The copy is made by the copy constructor, which prints nothing, but it dies like every other object.",
    },
    {
      ask: "What is a friend function?",
      say: "A function outside the class that may use its private data. The class has to name it, with the word friend in front.",
    },
    {
      ask: "Does a friend break encapsulation?",
      say: "It opens a door, but only for one function that the class itself chose. So I use it rarely.",
    },
    {
      ask: "Why does a friend need the object as an argument?",
      say: "It is no member, so it has no object of its own and no this pointer. It has to be told which object to use.",
    },
    {
      ask: "Does it matter if the friend line is in the private or the public part?",
      say: "No. The words private and public have no effect on it.",
    },
    {
      ask: "Why are big objects often passed as a const reference?",
      say: "Nothing is copied, so it is fast. And const promises that the function doesn't change the object.",
    },
  ],
};
export default lesson;
