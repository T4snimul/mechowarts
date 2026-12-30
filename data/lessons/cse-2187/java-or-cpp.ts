import { arrow, box, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { isA } from "./parts-cpp";
import { java } from "./parts-java";

const lesson: Lesson = {
  id: "java-or-cpp",
  course: "CSE 2187",
  title: "What Java does differently",
  topics: ["Advances of Java Over Computer Programming"],
  asked:
    "In each of the last four finals, 2022 to 2025, for 2 to 5 marks: Java against C++, garbage collection, and write once, run anywhere. A class test asked for the last one too.",
  recap: "write",
  stages: {
    layers: {
      label:
        "Two piles of boxes. Left, C++: the program is machine code and stands straight on the computer. Right, Java: the program is byte code, below it is the JVM, and below that the computer.",
      draw: [
        text(160, 24, "C++", { part: "cpp" }),
        box(30, 60, 260, 170, ["program in", "machine code"], {
          part: "cpp",
          tone: "action",
        }),
        box(30, 290, 260, 80, "one computer", { part: "cpp" }),
        arrow(160, 236, 160, 284, { part: "cpp" }),
        text(520, 24, "Java", { part: "java jvm" }),
        box(390, 60, 260, 80, "byte code", { part: "java", tone: "action" }),
        arrow(520, 144, 520, 170, { part: "java jvm" }),
        box(390, 175, 260, 70, "JVM", { part: "jvm java" }),
        arrow(520, 249, 520, 284, { part: "jvm" }),
        box(390, 290, 260, 80, "any computer", { part: "jvm" }),
      ],
    },
    heap: {
      label:
        "Two variables, a and b. Two robots lie on the heap, with id 1 and id 2. First a leads to robot 1 and b to robot 2. Later a leads to robot 2 as well, and no variable leads to robot 1 any more.",
      draw: [
        box(30, 90, 90, 60, "a", { part: "vars" }),
        box(30, 270, 90, 60, "b", { part: "vars" }),
        text(75, 30, "variables", { part: "vars", tone: "soft" }),
        text(520, 30, "heap", { part: "vars", tone: "soft" }),
        path("M390 60H650V390H390z", { dashed: true, tone: "soft" }),
        box(430, 90, 180, 60, "id = 1", { part: "one", only: true }),
        arrow(124, 120, 424, 120, { part: "first", only: true }),
        box(430, 270, 180, 60, "id = 2", { part: "two" }),
        arrow(124, 300, 424, 300, { part: "two" }),
        arrow(124, 132, 424, 286, {
          part: "moved",
          only: true,
          tone: "action",
        }),
        box(430, 90, 180, 60, "id = 1", {
          part: "garbage",
          only: true,
          dashed: true,
          tone: "action",
        }),
        text(520, 182, "garbage", {
          part: "garbage",
          only: true,
          tone: "action",
        }),
        text(520, 120, "free again", {
          part: "free",
          only: true,
          tone: "soft",
        }),
      ],
    },
    root: {
      label:
        "The classes Robot, Tank and String all come from one class called Object. The values int 5 and double 2.5 stand alone beside it.",
      draw: [
        box(230, 60, 220, 70, "Object", { part: "root", tone: "action" }),
        box(40, 300, 160, 70, "Robot", { part: "own" }),
        box(260, 300, 160, 70, "Tank", { part: "own" }),
        box(480, 300, 160, 70, "String", { part: "own" }),
        isA(120, 296, 280, 134, { part: "root" }),
        isA(340, 296, 340, 134, { part: "root" }),
        isA(560, 296, 400, 134, { part: "root" }),
        box(20, 60, 170, 70, "int 5", { part: "plain", only: true }),
        box(490, 60, 170, 70, "double 2.5", { part: "plain", only: true }),
      ],
    },
    differ: {
      head: ["", "C++", "Java"],
      rows: [
        ["Program", "machine", "byte code"],
        ["Memory", "`delete`", "collector"],
        ["Pointers", "yes", "references"],
        ["Functions", "also alone", "in classes"],
        ["Bases", "many", "one"],
        ["`operator+`", "yes", "no"],
      ],
    },
    words: {
      head: ["Java is", "Because of"],
      rows: [
        ["portable", "same byte code"],
        ["robust", "many checks"],
        ["secure", "the verifier"],
        ["multithreaded", "threads built in"],
        ["distributed", "networks built in"],
      ],
    },
    write: {
      steps: [
        "C++: machine code. Java: byte code and a JVM",
        "C++: `delete`. Java: garbage collector",
        "C++: pointers, many bases. Java: references, one base",
        "Garbage: no variable leads to the object",
        "WORA: one `.class` file for every JVM",
      ],
    },
  },
  scenes: [
    {
      id: "once",
      title: "Write once, run anywhere",
      lines: [
        {
          say: "Java looks a lot like C plus plus, because it took over most of the way C plus plus is written. The difference is below.",
          text: "Java looks a lot like C++, because it took over most of the way C++ is written. The difference is below.",
          cue: "layers",
        },
        {
          say: "A C plus plus program becomes machine code. It fits one kind of processor and one system, and it is fast.",
          text: "A C++ program becomes machine code. It fits one kind of processor and one system, and it is fast.",
          cue: "layers:cpp",
        },
        {
          say: "A Java program stands on the JVM. It never touches the computer below, so it doesn't matter which one it is.",
          cue: "layers:java,jvm",
        },
        {
          say: "You compile once, and the same class file runs on every JVM. Write once, run anywhere.",
          text: "You compile once, and the same `.class` file runs on every JVM: **write once, run anywhere**, or WORA.",
          cue: "layers:java,jvm",
        },
        {
          say: "For this, the types are the same everywhere too. An int in Java always has thirty two bits. In C plus plus the compiler decides.",
          text: "For this, the types are the same everywhere too. An `int` in Java always has 32 bits. In C++ the compiler decides.",
          cue: "layers",
        },
      ],
    },
    {
      id: "garbage",
      title: "Nobody calls delete",
      lines: [
        {
          say: "In C plus plus, you make an object with new and remove it with delete. Forget it, and its memory stays lost.",
          text: "In C++, you make an object with `new` and remove it with `delete`. Forget it, and its memory stays lost.",
          cue: "differ:2",
        },
        {
          say: "Java has no delete. Objects lie in a part of the memory called the heap, and the variables lead to them.",
          text: "Java has no `delete`. Objects lie in a part of the memory called the **heap**, and the variables lead to them.",
          cue: "heap:vars,one,first,two",
        },
        {
          say: "Now a is sent to the second robot. Nothing leads to the first one any more, so the program can never use it again.",
          text: "Now `a` is sent to the second robot. Nothing leads to the first one any more, so the program can never use it again.",
          cue: "heap:vars,moved,two,garbage",
          formula: "\\texttt{a = b;}",
        },
        {
          say: "Such an object is garbage. The garbage collector, a part of the JVM, finds it and takes the memory back.",
          text: "Such an object is garbage. The **garbage collector**, a part of the JVM, finds it and takes the memory back.",
          cue: "heap:vars,moved,two,free",
        },
        {
          say: "It works when the JVM wants. You may ask for it with this line, but you can't force it.",
          cue: "heap:vars,moved,two,free",
          formula: "\\texttt{System.gc();}",
        },
      ],
      stop: {
        question:
          "`Robot a = new Robot(); Robot b = a; a = null;` Is the robot garbage now?",
        say: "The variable a has a new robot, and b is the same as a. Then a is set to null. Is the robot garbage now?",
        choices: [
          "Yes, because `a` made it",
          "No, because `b` still leads to it",
          "Yes, because `null` removes the object",
          "No, garbage needs a call of `System.gc()`",
        ],
        answer: 1,
        because:
          "`b = a` copies the way to the object, so two variables lead to one robot. It is garbage only when the last one is gone.",
      },
    },
    {
      id: "oop",
      title: "More object oriented",
      lines: [
        {
          say: "People call Java more object oriented. In C plus plus, you can write a whole program without one class. In Java you can't.",
          text: "People call Java more object oriented. In C++, you can write a whole program without one class. In Java you can't.",
          cue: "differ:4",
        },
        {
          say: "Every class in Java comes from one class, called Object. So all objects can do a few things, such as to string.",
          text: "Every class in Java comes from one class, called `Object`. So all objects can do a few things, such as `toString()`.",
          cue: "root:root,own",
        },
        {
          say: "Still, Java isn't pure either. An int or a double is only a value, and not an object.",
          text: "Still, Java isn't pure either. An `int` or a `double` is only a value, and not an object.",
          cue: "root:plain",
        },
        {
          say: "Java also leaves things out that cause mistakes: free pointers, own operators, and more than one base class.",
          cue: "differ:6",
        },
      ],
      stop: {
        question: "Which class does Java refuse?",
        choices: [
          "One with two interfaces",
          "One without any base class written",
          "One with two base classes",
          "One with two constructors",
        ],
        answer: 2,
        because:
          "After `extends` there is room for one class only. After `implements` you can list many interfaces. A class without `extends` gets `Object` as its base.",
      },
    },
    {
      id: "net",
      title: "Made for networks",
      lines: [
        {
          say: "Java grew up with the internet. So a program that is spread over several computers, a distributed one, is easy to write.",
          text: "Java grew up with the internet. So a program that is spread over several computers, a **distributed** one, is easy to write.",
          cue: "words:5",
        },
        {
          say: "It has ready classes for web addresses and connections. An object can even call a method on another computer.",
          text: "It has ready classes for web addresses and connections. An object can even call a method on another computer: RMI.",
          cue: "words:5",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "To compare Java and C plus plus, make a table. Start with how the two programs run.",
          text: "To compare Java and C++, make a table. Start with how the two programs run.",
          cue: "write:1",
        },
        {
          say: "Go on with memory, pointers and base classes. Four or five rows are enough.",
          cue: "write:3",
        },
        {
          say: "For garbage collection, show two variables, and say which object nobody can reach any more.",
          cue: "write:4",
        },
        {
          say: "For write once, run anywhere, name the class file and the JVM, and say which of them stays the same.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const n = rand.of([5, 8, 12, 20]);
    const kept = rand.of([true, false]);
    const values = rand.of([250, 500, 750]);
    // Who leads where after each line, worked out below by hand.
    const [lines, lost, reason] = rand.of<[string, number, string]>([
      [
        "Robot a = new Robot(1);\nRobot b = new Robot(2);\nRobot c = new Robot(3);\na = b;\nc = null;",
        2,
        "`a` moves to robot 2, so robot 1 is lost. `c` lets go of robot 3. Robot 2 has `a` and `b`.",
      ],
      [
        "Robot a = new Robot(1);\nRobot b = new Robot(2);\nRobot c = a;\na = b;\nb = null;",
        0,
        "`c` still leads to robot 1, and `a` leads to robot 2. So nothing is lost.",
      ],
      [
        "Robot a = new Robot(1);\nRobot b = a;\na = new Robot(2);\nb = a;\na = null;",
        1,
        "At the end `b` leads to robot 2, and nobody leads to robot 1.",
      ],
      [
        "Robot a = new Robot(1);\nRobot b = new Robot(2);\nRobot c = new Robot(3);\na = c;\nb = c;\nc = null;",
        2,
        "`a` and `b` both lead to robot 3. Nobody leads to robot 1 or robot 2.",
      ],
    ]);
    return [
      number(
        `How many robots are garbage after these lines?${java(lines)}`,
        lost,
        "",
        reason,
        0.5,
      ),
      number(
        kept
          ? `How many robots are garbage after this loop?${java(`
Robot r = null;
for (int i = 0; i < ${n}; i++)
  r = new Robot(i);`)}`
          : `How many robots are garbage after this loop?${java(`
for (int i = 0; i < ${n}; i++) {
  Robot r = new Robot(i);
  r.work();
}`)}`,
        kept ? n - 1 : n,
        "",
        kept
          ? `Each new robot takes the variable from the one before. Only the last one can still be reached, so ${n} - 1 = ${n - 1} are garbage.`
          : `\`r\` lives only inside the braces. After the loop no variable is left, so all ${n} robots are garbage.`,
        0.5,
      ),
      sort(
        rand,
        "C++ or Java?",
        {
          "C++": [
            "You free old objects with `delete`",
            "A class may have two base classes",
            "The compiler makes machine code for one system",
          ],
          Java: [
            "An `int` has 32 bits on every computer",
            "`main` has to stand in a class",
            "All classes come from `Object`",
          ],
        },
        "C++ gives you more freedom and more ways to make mistakes. Java fixes more things, so that one program behaves the same everywhere.",
      ),
      choice(
        rand,
        "A Java program keeps every measured value in a list and never removes one. After a week it has no memory left. Why didn't the garbage collector help?",
        [
          "The list still leads to all the values",
          "Nobody called `System.gc()` during the week",
          "It only works when the program ends",
          "It can't remove objects from a list of this size",
        ],
        "The collector takes only what the program can't reach. Memory can still run out in Java, when you hold on to things that you don't need.",
      ),
      choice(
        rand,
        "Which point shows best that C++ is not purely object oriented?",
        [
          "A program can run with functions and no class at all",
          "Its classes can't hide their data",
          "It has no polymorphism while the program runs",
          "A class can't have more than one base class",
        ],
        "C++ grew out of C and kept its style. In Java, even `main` is a part of a class. But Java has values that are not objects too, such as `int`.",
      ),
      order(
        rand,
        "The life of an object in Java. Put it in order.",
        [
          "`Robot a = new Robot(7);`",
          "The program uses it through `a`",
          "`a = null;`, and no other variable leads to it",
          "The garbage collector finds it",
          "Its memory is free for new objects",
        ],
        "The line `a = null;` removes nothing by itself. It only takes the last way to the object. When the collector comes is up to the JVM.",
      ),
      number(
        `An array \`int[]\` in Java holds ${values} numbers. How many bytes do the numbers take, on any computer?`,
        values * 4,
        "bytes",
        `An \`int\` always has 32 bits, and that is 4 bytes. So ${values} times 4 = ${values * 4}. In C++ the size of an \`int\` depends on the compiler.`,
        0.5,
      ),
    ];
  },
  written: [
    () => ({
      ask: "Write five differences between C++ and Java. Why do people say that Java is more object oriented than C++?",
      guide: [
        [
          1,
          "C++ is compiled to machine code for one system. Java is compiled to byte code, which runs on the JVM of every system",
        ],
        [
          1,
          "In C++ you free memory with `delete`. In Java the garbage collector does it",
        ],
        [
          2,
          "Three more: C++ has pointers that you can move, Java has only references. A C++ class can have many base classes, a Java class only one, and many interfaces. C++ lets you define operators for your classes, Java doesn't",
        ],
        [
          1,
          "In Java every function stands in a class, and every class comes from `Object`. C++ allows programs without any class. But `int` and the other simple types are no objects in Java either",
        ],
      ],
    }),
    (rand) => {
      const [first, second] = rand.of([
        [4, 9],
        [12, 15],
        [31, 32],
      ]);
      return {
        ask: "What is garbage collection in Java? Show with a few lines of code when an object becomes garbage. Can a program force the collector to run?",
        guide: [
          [
            1,
            "The JVM finds objects that the program can't reach any more, and frees their memory by itself. There is no `delete`",
          ],
          [
            2,
            `After the last line no variable leads to robot ${first}, so it is garbage. \`a\` and \`b\` both lead to robot ${second}${java(`
Robot a = new Robot(${first});
Robot b = new Robot(${second});
a = b;`)}`,
          ],
          [
            1,
            "No. `System.gc()` only asks for it. The JVM decides when it runs, or if it runs at all",
          ],
        ],
      };
    },
  ],
  past: {
    test: ["fc233d38-aa8d-42bd-9ce9-f4c9fb7663d9"],
    final: [
      "523036f1-0bca-448a-bf4c-aeed754455df",
      "d124559b-fd5a-4e3f-b4a2-601b5aa9f90b",
      "47dc0090-7789-4baf-8b24-be56a958d7fb",
      "a611f103-0f71-44e8-a1c2-e6f3e9b23089",
      "66932d66-8c50-4c0a-ae61-eeb89962088b",
      "4dc93864-d5d3-4233-a6fb-2a2946cdde58",
    ],
  },
};
export default lesson;
