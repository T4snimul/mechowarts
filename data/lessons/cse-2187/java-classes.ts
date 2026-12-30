import { arrow, box, dot, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { classBox, code, isA, object } from "./parts-cpp";
import { java } from "./parts-java";

/** A variable with the start of the arrow that leads to its object. */
const reference = (y: number, name: string, part: string, only = false) => [
  text(60, y + 32, name, { part, only }),
  box(90, y, 70, 64, [], { part, only }),
  dot(125, y + 32, { part, only, tone: "action" }),
];

const lesson: Lesson = {
  id: "java-classes",
  course: "CSE 2187",
  title: "Classes in Java",
  topics: ["Classes"],
  asked:
    "No paper asked for this topic alone, so it goes as deep as a part of 3 to 5 marks. But every Java program needs a class, and the final of 2022 asked for polymorphism in Java with an example.",
  recap: "write",
  stages: {
    plan: {
      label:
        "The class Arm has a private load, a function getLoad and a function lift. From this plan come two objects, one with load 5 and one with load 8.",
      draw: [
        classBox(30, 80, 230, "Arm", ["load", "getLoad( )", "lift( )"], {
          part: "class",
        }),
        text(145, 40, "the plan", { part: "class", tone: "soft" }),
        arrow(266, 140, 424, 120, { part: "made", tone: "action" }),
        arrow(266, 210, 424, 270, { part: "made", tone: "action" }),
        box(430, 80, 200, 70, "load = 5", { part: "made", tone: "action" }),
        box(430, 240, 200, 70, "load = 8", { part: "made", tone: "action" }),
        text(530, 40, "two objects", { part: "made", tone: "soft" }),
      ],
    },
    arm: {
      steps: code(
        "class Arm {",
        "  private int load;",
        "  Arm(int load) {",
        "    this.load = load;",
        "  }",
        "  int getLoad() {",
        "    return load;",
        "  }",
        "}",
      ),
    },
    one: {
      label:
        "The variable p leads to an object with the load 5. After q = p, q leads to the same object. When the load is changed through q, there is still only one object, now with load 8.",
      draw: [
        reference(90, "p", "p"),
        reference(270, "q", "q", true),
        arrow(125, 122, 424, 190, { part: "p", tone: "action" }),
        arrow(125, 302, 424, 230, { part: "q", only: true, tone: "action" }),
        text(530, 142, "the object", { tone: "soft" }),
        box(430, 170, 200, 80, "load = 5", { part: "five", only: true }),
        box(430, 170, 200, 80, "load = 8", {
          part: "eight",
          only: true,
          tone: "action",
        }),
      ],
    },
    shared: {
      label:
        "Three arms with their own loads 5, 8 and 3. Above them is one value, made = 3, that belongs to the class.",
      draw: [
        box(200, 50, 280, 70, "made = 3", { part: "one", tone: "action" }),
        text(340, 20, "static", { part: "one", tone: "action" }),
        ["load = 5", "load = 8", "load = 3"].map((load, i) => [
          arrow(120 + i * 220, 260, 240 + i * 100, 128, {
            part: "one",
            tone: "soft",
          }),
          box(30 + i * 220, 268, 180, 70, load, { part: "own" }),
        ]),
      ],
    },
    words: {
      head: ["Word", "It means"],
      rows: [
        ["`private`", "only for this class"],
        ["`static`", "one for the whole class"],
        ["`final`", "set once, then fixed"],
        ["`this`", "the object itself"],
        ["`super`", "the base class"],
      ],
    },
    family: {
      label:
        "Two classes, Arm and Cart, point up to their base class Robot. Robot has a function work that prints wait. Arm has its own one that prints lift, and Cart has one that prints roll.",
      draw: [
        classBox(220, 20, 240, "Robot", ["work( ): wait"], { part: "robot" }),
        isA(150, 256, 280, 134, { part: "arm cart" }),
        isA(530, 256, 400, 134, { part: "arm cart" }),
        classBox(40, 260, 230, "Arm", ["work( ): lift"], {
          part: "arm",
          tone: "action",
        }),
        classBox(410, 260, 230, "Cart", ["work( ): roll"], { part: "cart" }),
      ],
    },
    child: {
      steps: code(
        "class Arm extends Robot {",
        "  Arm(int id) { super(id); }",
        "  void work() {",
        "    System.out.print(",
        '      "lift ");',
        "  }",
        "}",
      ),
    },
    write: {
      steps: [
        "Class: `private` data, a constructor, functions",
        "`this.load = load;`",
        "`Arm p = new Arm(5);` leads to an object",
        "`static`: one for the class",
        "`extends` and `super`, then override. The object decides",
      ],
    },
  },
  scenes: [
    {
      id: "class",
      title: "A plan for objects",
      lines: [
        {
          say: "A class is a plan. It says what an object knows, and what it can do. From one plan you make as many objects as you want.",
          text: "A **class** is a plan. It says what an object knows, and what it can do. From one plan you make as many objects as you want.",
          cue: "plan",
        },
        {
          say: "In Java you write private in front of each member that others shouldn't touch. They ask a function for the value.",
          text: "In Java you write `private` in front of each member that others shouldn't touch. They ask a function for the value.",
          cue: "arm:2",
        },
        {
          say: "The constructor has the name of the class. This dot load is the one in the object, and load alone is the argument.",
          text: "The constructor has the name of the class. `this.load` is the one in the object, and `load` alone is the argument.",
          cue: "arm:5",
        },
        {
          say: "There is no semicolon after the last brace, and no destructor. The garbage collector cleans up.",
          cue: "arm:9",
        },
      ],
    },
    {
      id: "reference",
      title: "The variable only leads there",
      lines: [
        {
          say: "New makes the object. The variable p holds no arm, it only leads to one. That is called a reference.",
          text: "`new` makes the object. The variable `p` holds no arm, it only leads to one. That is called a **reference**.",
          cue: "one:p,five",
          formula: "\\texttt{Arm p = new Arm(5);}",
        },
        {
          say: "With q equals p you copy the way, and not the arm. Now both lead to the same object.",
          text: "With `q = p` you copy the way, and not the arm. Now both lead to the same object.",
          cue: "one:p,q,five",
          formula: "\\texttt{Arm q = p;}",
        },
        {
          say: "So if q changes the load, p sees the new one too. In C plus plus, the same line would have made a second arm.",
          text: "So if `q` changes the load, `p` sees the new one too. In C++, the same line would have made a second arm.",
          cue: "one:p,q,eight",
        },
      ],
      stop: {
        question:
          "`p` leads to a tank with `level = 20`. Then `Tank q = p; q.level = 35;` How big is `p.level`?",
        say: "The variable p leads to a tank with the level twenty. Then q is set to p, and q sets the level to thirty five. Which level does p see?",
        choices: ["20", "35", "55", "0"],
        answer: 1,
        because:
          "There is only one tank, because `new` ran only once. `p` and `q` are two ways to it.",
      },
    },
    {
      id: "static",
      title: "One for the whole class",
      lines: [
        {
          say: "Each arm has its own load. A static member is different: it belongs to the class, so there is only one.",
          text: "Each arm has its own load. A **static** member is different: it belongs to the class, so there is only one.",
          cue: "shared:one,own",
        },
        {
          say: "That is good for counting how many arms were made. You reach it with the name of the class.",
          cue: "shared:one",
          formula: "\\texttt{Arm.made++;}",
        },
        {
          say: "Final makes a constant. It gets its value once, and the compiler refuses every change.",
          text: "`final` makes a constant. It gets its value once, and the compiler refuses every change.",
          cue: "words:3",
          formula: "\\texttt{final int MAX = 10;}",
        },
      ],
    },
    {
      id: "extends",
      title: "A class from a class",
      lines: [
        {
          say: "With extends, a new class takes over what its base class has. Super calls the constructor of the base.",
          text: "With `extends`, a new class takes over what its base class has. `super` calls the constructor of the base.",
          cue: "child:2",
        },
        {
          say: "Write work again in the new class, and you override it. Name and arguments stay the same.",
          text: "Write `work` again in the new class, and you **override** it. Name and arguments stay the same.",
          cue: "child:7",
        },
        {
          say: "A variable of the type Robot may lead to an arm. The object decides which work runs. This one lifts.",
          text: "A variable of the type `Robot` may lead to an `Arm`. The object decides which `work` runs. This one lifts.",
          cue: "family:robot,arm",
          formula: "\\texttt{Robot r = new Arm(7);}",
        },
        {
          say: "That is polymorphism. Java does it by itself. You need no word virtual, as you do in C plus plus.",
          text: "That is **polymorphism**. Java does it by itself. You need no word `virtual`, as you do in C++.",
          cue: "family",
          formula: "\\texttt{r.work();}",
        },
      ],
      stop: {
        question:
          "`Robot r = new Cart(3); r.work();` All three classes have their own `work`. Which one runs?",
        say: "A variable of the type Robot leads to a new cart. Then it calls work. All three classes have their own work. Which one runs?",
        choices: [
          "The one of `Robot`, the type of `r`",
          "Both, first `Robot` and then `Cart`",
          "The one of `Cart`",
          "None, because the types differ",
        ],
        answer: 2,
        because:
          "The type of the variable only says what may be called. Which version runs is decided by the object, while the program runs.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Write the class with private data first, then the constructor, then the functions.",
          cue: "write:2",
        },
        {
          say: "In main, make objects with new, and say that the variable is a reference.",
          text: "In `main`, make objects with `new`, and say that the variable is a reference.",
          cue: "write:3",
        },
        {
          say: "For something that all objects share, take static, and say that it belongs to the class.",
          text: "For something that all objects share, take `static`, and say that it belongs to the class.",
          cue: "write:4",
        },
        {
          say: "For polymorphism, two small classes are enough. Override one function, and call it through the base.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const first = rand.of([10, 15, 20]);
    const second = rand.of([30, 40]);
    const more = rand.of([3, 4, 6]);
    const loops = rand.of([4, 6, 9]);
    const w = rand.of([3, 5, 7]);
    const h = rand.of([4, 6]);
    return [
      number(
        `What does \`main\` print?${java(`
class Tank {
  int level;
  Tank(int level) { this.level = level; }
  void fill(int more) { level += more; }
}
public class Test {
  public static void main(String[] args) {
    Tank p = new Tank(${first});
    Tank q = new Tank(${second});
    q = p;
    q.fill(${more});
    p.fill(1);
    System.out.println(p.level);
  }
}`)}`,
        first + more + 1,
        "",
        `After \`q = p\` both lead to the first tank, with ${first}. So both calls fill the same one: ${first} + ${more} + 1 = ${first + more + 1}.`,
        0.5,
      ),
      number(
        `What does this program print?${java(`
class Bolt {
  static int made = 0;
  Bolt() { made++; }
}
public class Test {
  public static void main(String[] args) {
    for (int i = 0; i < ${loops}; i++)
      new Bolt();
    Bolt b = new Bolt();
    Bolt c = b;
    System.out.println(Bolt.made);
  }
}`)}`,
        loops + 1,
        "",
        `The constructor runs once for each \`new\`: ${loops} times in the loop, and once for \`b\`. \`c = b\` makes no object. All of them share one \`made\`, so it is ${loops + 1}.`,
        0.5,
      ),
      number(
        `What does this program print?${java(`
class Shape {
  int area() { return 0; }
}
class Plate extends Shape {
  int w, h;
  Plate(int w, int h) {
    this.w = w;
    this.h = h;
  }
  int area() { return w * h; }
}
public class Test {
  public static void main(String[] args) {
    Shape s = new Plate(${w}, ${h});
    System.out.println(s.area());
  }
}`)}`,
        w * h,
        "",
        `\`s\` has the type \`Shape\`, but the object is a \`Plate\`. The object decides, so its own \`area\` runs: ${w} times ${h} = ${w * h}.`,
        0.5,
      ),
      sort(
        rand,
        "Should it be `static` or belong to each object?",
        {
          "`static`": [
            "How many robots were made so far",
            "The highest speed that is allowed for all robots",
            "`main`, where the program starts",
          ],
          "Each object": ["The id of a robot", "How full its battery is"],
        },
        "What is the same for all belongs to the class. What can differ from robot to robot belongs to the object.",
      ),
      choice(
        rand,
        "`Arm p; p.lift();` stands in `main`, and `lift` is a normal function of `Arm`. What happens?",
        [
          "The compiler refuses it, because `p` has no value yet",
          "A new arm is made by itself, and it lifts",
          "It runs with an arm whose load is 0",
          "It runs, but `lift` is skipped",
        ],
        "In C++, `Arm p;` would make an object. In Java it only makes a variable that can lead to one. Without `new` there is no arm.",
      ),
      order(
        rand,
        "Write a class `Cart` with the base class `Robot`. Put the lines in order.",
        [
          "`class Cart extends Robot {`",
          "`private int wheels;`",
          "`Cart(int id, int wheels) {`",
          "`super(id);`",
          "`this.wheels = wheels;`",
          "`} }`",
        ],
        "First the data, then the constructor. In it, `super` comes first, so that the base is ready before the rest.",
      ),
      choice(
        rand,
        "`final int MAX = 10; MAX = 12;` What happens?",
        [
          "The compiler refuses the second line",
          "`MAX` is 12, and nothing is said",
          "`MAX` stays 10, and nothing is said",
          "The program stops with an error while it runs",
        ],
        "A `final` variable gets its value once. The compiler sees the second try, so the program doesn't even start.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [start, out] = rand.of([
        [80, 30],
        [60, 45],
        [90, 25],
      ]);
      return {
        ask: `Write a Java class \`Tank\` with a private level, a constructor, a function \`drain\` that takes water out but never more than there is, and a function that gives the level. In \`main\`, make a tank with ${start} litres, drain ${out} litres twice, and print the level after each time.`,
        guide: [
          [
            2,
            `The class with its private data and its constructor${java(`
class Tank {
  private int level;
  Tank(int level) {
    this.level = level;
  }`)}`,
          ],
          [
            1,
            `The functions. \`drain\` stops at zero${java(`
  void drain(int out) {
    level -= out;
    if (level < 0) level = 0;
  }
  int getLevel() {
    return level;
  }
}`)}`,
          ],
          [
            2,
            `\`main\` in a public class. It prints ${start - out} and then ${Math.max(0, start - 2 * out)}${java(`
public class Test {
  public static void main(String[] args) {
    Tank t = new Tank(${start});
    t.drain(${out});
    System.out.println(t.getLevel());
    t.drain(${out});
    System.out.println(t.getLevel());
  }
}`)}`,
          ],
        ],
      };
    },
    () => ({
      ask: "What is polymorphism in Java? Explain it with two classes and a few lines in `main`. What is different in C++?",
      guide: [
        [
          1,
          "One call, many forms: a variable of the base class can lead to objects of different classes, and each does it in its own way",
        ],
        [
          2,
          `Two classes, where the second one overrides \`work\`${java(`
class Robot {
  void work() {
    System.out.print("wait ");
  }
}
class Arm extends Robot {
  void work() {
    System.out.print("lift ");
  }
}`)}`,
        ],
        [
          1,
          `The object decides, so this prints \`wait lift\`${java(`
public class Test {
  public static void main(String[] args) {
    Robot r = new Robot();
    r.work();
    r = new Arm();
    r.work();
  }
}`)}`,
        ],
        [
          1,
          "In C++ the function needs the word `virtual`, and you call it through a pointer or a reference. In Java, normal functions work this way by themselves",
        ],
      ],
    }),
  ],
  past: {
    test: [],
    final: ["523036f1-0bca-448a-bf4c-aeed754455df"],
  },
};
export default lesson;
