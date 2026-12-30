import { box, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { classBox, code, isA, listing } from "./parts-cpp";

/** Device on top, Arm and Cart below it, and Robot built from both. */
const diamond = [
  classBox(250, 10, 180, "Device", ["id"], { part: "top", tone: "action" }),
  isA(175, 190, 275, 120, { part: "arms", tone: "action" }),
  isA(505, 190, 405, 120, { part: "arms", tone: "action" }),
  box(70, 194, 180, 54, "Arm", { part: "middle" }),
  box(430, 194, 180, 54, "Cart", { part: "middle" }),
  isA(285, 336, 175, 254, { part: "legs" }),
  isA(395, 336, 505, 254, { part: "legs" }),
  box(250, 340, 180, 54, "Robot", { part: "bottom" }),
];

const lesson: Lesson = {
  id: "cpp-virtual-base",
  course: "CSE 2187",
  title: "Many bases and the diamond",
  topics: ["Inheritance"],
  asked:
    "In three of the eight finals, for 3 or 4 marks each: multiple against multilevel inheritance, virtual inheritance with an example, and how a call becomes ambiguous.",
  recap: "write",
  stages: {
    kinds: {
      label:
        "On the left a chain: Welder inherits from Robot, and Robot from Device. That is multilevel. On the right Robot inherits from Arm and Cart at the same time. That is multiple.",
      draw: [
        box(30, 30, 190, 54, "Device", { part: "level" }),
        isA(125, 150, 125, 90, { part: "level", tone: "action" }),
        box(30, 152, 190, 54, "Robot", { part: "level" }),
        isA(125, 272, 125, 212, { part: "level", tone: "action" }),
        box(30, 274, 190, 54, "Welder", { part: "level" }),
        text(125, 374, "multilevel", { part: "level", tone: "action" }),
        box(310, 80, 150, 54, "Arm", { part: "multi" }),
        box(510, 80, 150, 54, "Cart", { part: "multi" }),
        isA(455, 246, 385, 140, { part: "multi", tone: "action" }),
        isA(515, 246, 585, 140, { part: "multi", tone: "action" }),
        box(395, 250, 180, 54, "Robot", { part: "multi" }),
        text(485, 374, "multiple", { part: "multi", tone: "action" }),
      ],
    },
    multi: {
      steps: code(
        "class Robot : public Arm,",
        "              public Cart {",
        "public:",
        "  void halt() { Arm::stop(); }",
        "};",
      ),
    },
    clash: {
      label:
        "Arm and Cart both have a function stop. Robot inherits from both. A call r.stop could mean either of them.",
      draw: [
        classBox(60, 30, 200, "Arm", ["stop( )"], {
          part: "arm",
          tone: "action",
        }),
        classBox(420, 30, 200, "Cart", ["stop( )"], {
          part: "cart",
          tone: "action",
        }),
        isA(270, 256, 170, 144, { part: "robot" }),
        isA(410, 256, 510, 144, { part: "robot" }),
        box(240, 260, 200, 54, "Robot", { part: "robot" }),
        text(340, 200, "?", { part: "robot" }),
        text(340, 360, "r.stop( );", { part: "robot" }),
      ],
    },
    diamond: {
      label:
        "Device on top with a member id. Arm and Cart inherit from it. Robot inherits from Arm and Cart. The four boxes form a diamond.",
      draw: diamond,
    },
    copies: {
      label:
        "A Robot object in memory. Without the word virtual it has five parts: Device, Arm, a second Device, Cart and Robot. With virtual it has four: Arm, Cart, Robot and one Device.",
      draw: [
        text(170, 24, "without", { part: "two" }),
        ["Device id", "Arm", "Device id", "Cart", "Robot"].map((name, i) =>
          box(50, 56 + i * 62, 240, 62, name, {
            part: name === "Device id" ? "two extra" : "two",
            tone: name === "Device id" ? "action" : "ink",
          }),
        ),
        text(510, 24, "virtual", { part: "one" }),
        ["Arm", "Cart", "Robot", "Device id"].map((name, i) =>
          box(390, 56 + i * 62, 240, 62, name, {
            part: "one",
            tone: name === "Device id" ? "action" : "ink",
          }),
        ),
        text(170, 396, "two devices", { part: "two extra", tone: "action" }),
        text(510, 396, "one device", { part: "one", tone: "action" }),
      ],
    },
    virt: {
      steps: code(
        "class Device {",
        "public: int id; };",
        "class Arm :",
        "  virtual public Device { };",
        "class Cart :",
        "  virtual public Device { };",
        "class Robot :",
        "  public Arm, public Cart { };",
      ),
    },
    write: {
      steps: [
        "Multilevel: a chain. Multiple: several bases at once",
        "Constructors run from left to right, then the own one",
        "Same name twice: `r.Arm::stop();`",
        "Diamond: the common base is there twice",
        "`virtual public Device` in both: only one copy",
      ],
    },
  },
  scenes: [
    {
      id: "kinds",
      title: "A chain or two bases",
      lines: [
        {
          say: "A class can build on more than one other class. There are two ways, and exams ask for the difference.",
          cue: "kinds",
        },
        {
          say: "Multilevel is a chain. A robot is a device, and a welder is a robot. So the welder has the parts of both.",
          text: "**Multilevel** is a chain. A robot is a device, and a welder is a robot. So the welder has the parts of both.",
          cue: "kinds:level",
        },
        {
          say: "Multiple means several bases at once. This robot is an arm on wheels, so it inherits from arm and from cart.",
          text: "**Multiple** means several bases at once. This robot is an arm on wheels, so it inherits from `Arm` and from `Cart`.",
          cue: "kinds:multi",
        },
        {
          say: "Write both bases after the colon, with a comma. Each one needs its own word public.",
          text: "Write both bases after the colon, with a comma. Each one needs its own `public`.",
          cue: "multi:2",
        },
        {
          say: "Constructors run in this order: arm, cart, and then robot. The destructors run in reverse.",
          text: "Constructors run in this order: `Arm`, `Cart`, and then `Robot`. The destructors run in reverse.",
          cue: "multi:2",
        },
      ],
      stop: {
        question:
          "`class Robot : public Cart, public Arm { };` Which constructor runs first?",
        say: "A robot inherits from cart and arm, and cart stands first in the list. Which constructor runs first?",
        choices: [
          "The one of `Robot`",
          "The one of `Arm`",
          "The one of `Cart`",
          "It depends on the compiler",
        ],
        answer: 2,
        because:
          "The order of the list decides, from left to right. The one of `Robot` comes last, when both bases are ready.",
      },
    },
    {
      id: "clash",
      title: "The same name twice",
      lines: [
        {
          say: "The arm can stop, and the cart can stop. Now you tell the robot to stop. Which one do you mean?",
          cue: "clash:arm,cart",
        },
        {
          say: "The compiler does not guess. It says that the call is ambiguous, and the program doesn't compile.",
          text: "The compiler does not guess. It says that the call is **ambiguous**, and the program doesn't compile.",
          cue: "clash:robot",
        },
        {
          say: "So say it. Put the name of the base and two colons in front of the function.",
          cue: "clash:robot,arm",
          formula: "\\texttt{r.Arm::stop();}",
        },
      ],
    },
    {
      id: "diamond",
      title: "The diamond",
      lines: [
        {
          say: "It gets harder when both bases come from the same class. On paper this looks like a diamond.",
          cue: "diamond",
        },
        {
          say: "The arm has a device inside, and the cart has one too. So the robot holds the device twice, with two numbers.",
          cue: "copies:two",
        },
        {
          say: "Now r dot id is ambiguous as well. And when you change one number, the other keeps its old value.",
          text: "Now `r.id` is ambiguous as well. And when you change one number, the other keeps its old value.",
          cue: "copies:extra",
        },
        {
          say: "The cure is called virtual inheritance. Write virtual in front of the common base, in both classes in the middle.",
          text: "The cure is called **virtual inheritance**. Write `virtual` in front of the common base, in both classes in the middle.",
          cue: "virt:6",
        },
        {
          say: "Now arm and cart share one device. The robot has one number, and r dot id is clear again.",
          text: "Now `Arm` and `Cart` share one `Device`. The robot has one number, and `r.id` is clear again.",
          cue: "copies:one",
        },
        {
          say: "The shared base is built first of all, and only once. The last class in the diamond calls its constructor.",
          text: "The shared base is built first of all, and only once. The last class, `Robot`, calls its constructor.",
          cue: "diamond:top,bottom",
        },
      ],
      stop: {
        question:
          "Only `Arm` inherits `Device` with `virtual`. `Cart` forgets the word. How many `Device` parts does a `Robot` have?",
        say: "Only the arm inherits the device with the word virtual, and the cart forgets it. How many device parts does a robot have?",
        choices: ["One", "Two", "Three", "None"],
        answer: 1,
        because:
          "Only those that say `virtual` share a part. `Cart` still brings its own, so there are two, and `r.id` stays ambiguous.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw both kinds, the chain and the two bases, with one line of code for each.",
          cue: "write:1",
        },
        {
          say: "For multiple inheritance, name the order of the constructors, and show how to pick one of two equal names.",
          cue: "write:3",
        },
        {
          say: "For virtual inheritance, draw the diamond first, and say that the common base is there twice.",
          cue: "write:4",
        },
        {
          say: "Then add virtual in both middle classes, and show that one copy is left.",
          text: "Then add `virtual` in both middle classes, and show that one copy is left.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [all, shared] = rand.of([
      [3, 0],
      [3, 2],
      [4, 0],
      [4, 2],
      [4, 4],
      [5, 3],
    ]);
    const x = rand.of([3, 5, 7]);
    const y = rand.of([4, 6, 9]);
    const virtual = rand.of([true, false]);
    return [
      number(
        `\`Unit\` is a base class. ${all} classes inherit from it, ${shared === 0 ? "none of them" : shared === all ? "all of them" : `${shared} of them`} with the word \`virtual\`. The class \`Plant\` inherits from all ${all}. How many \`Unit\` parts does a \`Plant\` object have?`,
        all - shared + (shared ? 1 : 0),
        "",
        shared
          ? `Those with \`virtual\` share one part. ${shared === all ? "Nobody else brings one, so it stays at 1." : `The other ${all - shared === 1 ? "one brings its" : `${all - shared} bring their`} own: $1 + ${all - shared} = ${all - shared + 1}$.`}`
          : `Nobody shares, so each of the ${all} classes brings its own part.`,
        0.5,
      ),
      number(
        `What does this program print?${listing(`
class Base { public: int n; };
class L : ${virtual ? "virtual " : ""}public Base { };
class R : ${virtual ? "virtual " : ""}public Base { };
class End : public L, public R { };
int main() {
  End e;
  e.L::n = ${x};
  e.R::n = ${y};
  cout << e.L::n + e.R::n;
}`)}`,
        virtual ? 2 * y : x + y,
        "",
        virtual
          ? `With \`virtual\` there is only one \`n\`. The second line overwrites it with ${y}, so the sum is ${y} + ${y} = ${2 * y}.`
          : `There are two \`n\`, one in the \`L\` part and one in the \`R\` part. So the sum is ${x} + ${y} = ${x + y}.`,
        0.5,
      ),
      order(
        rand,
        "`Arm` and `Cart` inherit from `Device` with `virtual`. Then `class Robot : public Arm, public Cart`. A robot is made and destroyed. What runs, in which order?",
        [
          "`Device()`",
          "`Arm()`",
          "`Cart()`",
          "`Robot()`",
          "`~Robot()`",
          "`~Cart()`",
          "`~Arm()`",
          "`~Device()`",
        ],
        "The shared base comes first and only once. Then the list from left to right, then the class itself. Destructors run in reverse.",
      ),
      choice(
        rand,
        "`Arm` and `Cart` both have a function `stop()`, and `r` is a `Robot` with both as bases. How do you stop the cart?",
        [
          "`r.Cart::stop();`",
          "`r.stop(Cart);`",
          "`Cart::r.stop();`",
          "`r::Cart.stop();`",
        ],
        "First the object and the dot, as always. Then the name of the base and two colons say which `stop` you mean.",
      ),
      sort(
        rand,
        "Multilevel or multiple inheritance?",
        {
          Multilevel: [
            "`A`, then `B : public A`, then `C : public B`",
            "Grandparent, parent, child",
            "Each class has one direct base",
          ],
          Multiple: [
            "`C : public A, public B`",
            "Two names can clash in one object",
          ],
        },
        "Count the direct bases of the last class. One base makes a chain, two or more make multiple inheritance.",
      ),
      choice(
        rand,
        "Where does the word `virtual` go, so that `Robot` has only one `Device`?",
        [
          "Before `Device`, in `Arm` and in `Cart`",
          "Before `Arm` and `Cart`, in `Robot`",
          "Before the constructor of `Device`",
          "Before every function of `Device`",
        ],
        "The two classes in the middle have to agree to share their base. In `Robot` it is too late: they already have a part each.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [kg, speed] = rand.of([
        [5, 2],
        [8, 3],
        [12, 4],
      ]);
      return {
        ask: "What is the difference between multilevel and multiple inheritance? Write a program with multiple inheritance.",
        guide: [
          [
            1,
            "Multilevel: a chain, where a derived class is the base of the next one. `class B : public A` and `class C : public B`",
          ],
          [
            1,
            "Multiple: one class has several direct bases. `class C : public A, public B`. Both small drawings help",
          ],
          [
            1,
            `Two bases${listing(`
#include <iostream>
using namespace std;
class Lifter {
protected:
  int kg;
public:
  Lifter(int k) { kg = k; }
};
class Mover {
protected:
  int speed;
public:
  Mover(int s) { speed = s; }
};`)}`,
          ],
          [
            1,
            `One class from both, with a value for each base. The output is \`${kg} kg at ${speed} m/s\`${listing(`
class Forklift : public Lifter,
                 public Mover {
public:
  Forklift(int k, int s)
    : Lifter(k), Mover(s) { }
  void show() {
    cout << kg << " kg at ";
    cout << speed << " m/s";
  }
};
int main() {
  Forklift f(${kg}, ${speed});
  f.show();
  return 0;
}`)}`,
          ],
        ],
      };
    },
    (rand) => {
      const id = rand.of([17, 42, 60]);
      return {
        ask: "What is virtual inheritance, and which problem does it solve? Explain it with a drawing and a small program.",
        guide: [
          [
            1,
            "The problem: `Arm` and `Cart` both inherit from `Device`, and `Robot` from both. The object holds `Device` twice, so `r.id` is ambiguous",
          ],
          [1, "The drawing of the diamond"],
          [
            1,
            `\`virtual\` in both middle classes makes them share one \`Device\`${listing(`
#include <iostream>
using namespace std;
class Device { public: int id; };
class Arm : virtual public Device { };
class Cart : virtual public Device { };
class Robot : public Arm, public Cart { };`)}`,
          ],
          [
            1,
            `Now \`r.id\` means one thing, and the program prints ${id}${listing(`
int main() {
  Robot r;
  r.id = ${id};
  cout << r.id;
  return 0;
}`)}`,
          ],
        ],
        figure: {
          label: "The diamond of Device, Arm, Cart and Robot.",
          draw: diamond,
        },
      };
    },
  ],
  past: {
    test: [],
    final: [
      "6d173a94-d508-4ec4-a08d-f3acd0dfedce",
      "a60e3138-1ebd-4c7a-be56-b385e12fa75e",
      "be0437f8-cac6-4220-9af0-01d1663b8c99",
      "da5a2663-d34e-4b07-bac3-8532f4c3fb91",
    ],
  },
};
export default lesson;
