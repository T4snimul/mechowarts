import { arrow, box, chain, dot, line, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { code } from "./parts-cpp";
import { java } from "./parts-java";

/** From the source to the byte code, and to a JVM on every system. */
const road = [
  box(10, 165, 140, 64, "Arm.java", { part: "source" }),
  text(80, 262, "source", { part: "source", tone: "soft" }),
  arrow(154, 197, 256, 197, { part: "compiler", tone: "action" }),
  text(204, 164, "javac", { part: "compiler", tone: "action" }),
  box(260, 165, 156, 64, "Arm.class", { part: "class" }),
  text(338, 262, "byte code", { part: "class", tone: "action" }),
  ["Windows", "Linux", "Mac"].map((system, i) => [
    arrow(420, 197, 514, 74 + i * 123, { part: "jvm" }),
    box(520, 30 + i * 123, 150, 88, ["JVM", system], { part: "jvm" }),
  ]),
];

const lesson: Lesson = {
  id: "java-platform",
  course: "CSE 2187",
  title: "JVM, byte code and the JDK",
  topics: [
    "Introduction to Java",
    "Java Development Environment",
    "JVM",
    "Byte Codes",
  ],
  asked:
    "Byte code or the JVM is in four of the eight finals, for 2 to 5 marks, and in two class tests for 6. A short Java program came in five finals and in two class tests.",
  recap: "write",
  stages: {
    cpp: {
      label:
        "The file Arm.cpp goes through one compiler for Windows and through another one for Linux. Each makes machine code for its own system.",
      draw: [
        box(10, 165, 140, 64, "Arm.cpp"),
        arrow(154, 184, 290, 102),
        arrow(154, 210, 290, 292),
        box(296, 65, 150, 64, "compiler"),
        box(296, 265, 150, 64, "compiler"),
        arrow(450, 97, 504, 97, { tone: "action" }),
        arrow(450, 297, 504, 297, { tone: "action" }),
        box(510, 65, 160, 64, "Windows", { tone: "action" }),
        box(510, 265, 160, 64, "Linux", { tone: "action" }),
        text(580, 197, "machine code", { tone: "action" }),
      ],
    },
    road: {
      label:
        "The compiler javac turns Arm.java into Arm.class, which holds byte code. The same file runs on the JVM of Windows, of Linux and of a Mac.",
      draw: road,
    },
    inside: {
      label:
        "Inside the JVM: the class loader, then the verifier, then the interpreter. Below the interpreter, the JIT compiler takes what runs often.",
      draw: [
        chain([["class", "loader"], "verifier", "interpreter"], { y: 120 }),
        arrow(573, 174, 573, 272, { part: "jit", tone: "action" }),
        box(477, 278, 193, 70, "JIT compiler", { part: "jit", tone: "action" }),
        text(548, 224, "what runs often", { part: "jit", at: "end" }),
      ],
    },
    kit: {
      label:
        "Three boxes inside each other. The JVM is inside the JRE, which adds the classes String, Math and Scanner. The JRE is inside the JDK, which adds javac and other tools.",
      draw: [
        path("M20 0H660V400H20z", { part: "jdk" }),
        text(46, 36, "JDK", { part: "jdk", at: "start", tone: "action" }),
        text(634, 36, "javac and other tools", { part: "jdk", at: "end" }),
        path("M50 72H630V376H50z", { part: "jre" }),
        text(76, 108, "JRE", { part: "jre", at: "start", tone: "action" }),
        text(604, 108, "String, Math, Scanner", { part: "jre", at: "end" }),
        path("M80 146H600V350H80z", { part: "jvm" }),
        text(106, 182, "JVM", { part: "jvm", at: "start", tone: "action" }),
        text(340, 262, "runs the byte code", { part: "jvm" }),
      ],
    },
    frame: {
      steps: code(
        "public class Reach {",
        "  public static void main(",
        "      String[] args) {",
        '    System.out.println("Hi");',
        "  }",
        "}",
      ),
    },
    hand: {
      label:
        "A right triangle. The base of a robot is at one corner, x goes to the right, y goes up to the hand, and r is the straight line from the base to the hand.",
      draw: [
        line(130, 330, 500, 330, { part: "sides" }),
        line(500, 330, 500, 90, { part: "sides" }),
        path("M476 330v-24h24", { part: "sides" }),
        line(130, 330, 500, 90, { part: "root", tone: "action" }),
        dot(130, 330),
        dot(500, 90),
        text(130, 370, "base"),
        text(500, 54, "hand"),
        text(330, 364, "x", { part: "sides" }),
        text(530, 214, "y", { part: "sides" }),
        text(290, 186, "r", { part: "root", tone: "action" }),
      ],
    },
    reach: {
      steps: code(
        "Scanner in =",
        "  new Scanner(System.in);",
        "double x = in.nextDouble();",
        "double y = in.nextDouble();",
        "double r =",
        "  Math.sqrt(x * x + y * y);",
        "System.out.println(r);",
      ),
    },
    run: {
      head: ["You type", "What happens"],
      rows: [
        ["`javac Reach.java`", "makes `Reach.class`"],
        ["`java Reach`", "the JVM runs it"],
      ],
    },
    write: {
      steps: [
        "Byte code: instructions for the JVM, in a `.class` file",
        "Draw: `.java`, `javac`, `.class`, JVM",
        "JVM runs it. JRE = JVM + classes. JDK = JRE + tools",
        "Program: `import`, class, `main`",
        "Then: read, work out, print",
      ],
    },
  },
  scenes: [
    {
      id: "bytecode",
      title: "One file for every computer",
      lines: [
        {
          say: "A C plus plus compiler makes machine code for one kind of computer. For another kind you have to compile again.",
          text: "A C++ compiler makes machine code for one kind of computer. For another kind you have to compile again.",
          cue: "cpp",
        },
        {
          say: "Java puts a step in between. Its compiler makes byte code, and saves it in a dot class file.",
          text: "Java puts a step in between. Its compiler `javac` makes **byte code**, and saves it in a `.class` file.",
          cue: "road:source,compiler,class",
        },
        {
          say: "Byte code is a list of small instructions. They are for no real processor, but for a machine that is only a program.",
          cue: "road:class",
        },
        {
          say: "That program is the Java virtual machine, the JVM. Every system has its own one, and all of them read the same byte code.",
          text: "That program is the **Java virtual machine**, the JVM. Every system has its own one, and all of them read the same byte code.",
          cue: "road:class,jvm",
        },
      ],
      stop: {
        question:
          "You compile `Arm.java` on Windows. What do you need to run the program on Linux?",
        say: "You compile a Java file on Windows. What do you need to run the program on Linux?",
        choices: [
          "The file `Arm.java`, compiled again on Linux",
          "The JVM of Windows, copied to Linux",
          "The file `Arm.class` and a JVM for Linux",
          "The file `Arm.exe` and a JVM for Linux",
        ],
        answer: 2,
        because:
          "The byte code stays the same everywhere. Only the JVM is made for one system, so Linux brings its own.",
      },
    },
    {
      id: "jvm",
      title: "Inside the JVM",
      lines: [
        {
          say: "What does the JVM do with the file? First, the class loader brings it into memory.",
          cue: "inside:1",
        },
        {
          say: "Then the verifier checks the byte code. When something is broken or not allowed, it doesn't run. That makes Java safer.",
          cue: "inside:2",
        },
        {
          say: "Now the interpreter runs it, one instruction after the other.",
          cue: "inside:3",
        },
        {
          say: "That is slow. So the just in time compiler turns the parts that run often into real machine code.",
          text: "That is slow. So the **just in time** compiler, JIT, turns the parts that run often into real machine code.",
          cue: "inside:jit",
        },
      ],
    },
    {
      id: "kit",
      title: "JVM, JRE and JDK",
      lines: [
        {
          say: "Three short names are easy to mix up. Think of boxes inside each other. The smallest one is the JVM.",
          cue: "kit:jvm",
        },
        {
          say: "Add the ready made classes, and you have the runtime environment, the JRE. It is enough to run a program.",
          text: "Add the ready made classes, and you have the **runtime environment**, the JRE. It is enough to run a program.",
          cue: "kit:jre,jvm",
        },
        {
          say: "Add the compiler and other tools, and you have the development kit, the JDK. You need it to write programs.",
          text: "Add the compiler and other tools, and you have the **development kit**, the JDK. You need it to write programs.",
          cue: "kit:jdk,jre,jvm",
        },
        {
          say: "Java home is a setting of your computer. It holds the folder of the JDK, so that other programs find it.",
          text: "`JAVA_HOME` is a setting of your computer. It holds the folder of the JDK, so that other programs find it.",
          cue: "kit:jdk",
        },
      ],
      stop: {
        question:
          "A computer in the lab only has to run your finished program. What is enough for it?",
        choices: [
          "The JDK, because it has the compiler",
          "The JRE",
          "Only the JVM, without the classes",
          "Only `javac`",
        ],
        answer: 1,
        because:
          "Nothing has to be compiled there. But the JVM alone is not enough, because every program uses classes such as `String` and `System`.",
      },
    },
    {
      id: "program",
      title: "A first program",
      lines: [
        {
          say: "Java has no functions outside a class. So main stands in a class too, and a public class gives the file its name.",
          text: "Java has no functions outside a class. So `main` stands in a class too, and a public class gives the file its name: `Reach.java`.",
          cue: "frame:3",
        },
        {
          say: "Static lets the JVM call main without making an object first. And print line writes a line on the screen.",
          text: "`static` lets the JVM call `main` without making an object first. And `println` writes a line on the screen.",
          cue: "frame:6",
        },
        {
          say: "Now a real task. The hand of a robot is x to the side and y above its base. How far away is it?",
          cue: "hand:sides,root",
          formula: "r = \\sqrt{x^2 + y^2}",
        },
        {
          say: "A scanner reads numbers from the keyboard. It needs an import line at the top of the file.",
          text: "A `Scanner` reads numbers from the keyboard. It needs `import java.util.Scanner;` at the top of the file.",
          cue: "reach:4",
          formula: "",
        },
        {
          say: "Then use the square root from the class Math, and print the result.",
          text: "Then use the square root from the class `Math`, and print the result.",
          cue: "reach:7",
        },
        {
          say: "To start it, compile the file. Then call java with the name of the class, without any ending.",
          text: "To start it, compile the file. Then call `java` with the name of the class, without any ending.",
          cue: "run:2",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define byte code in one sentence. Say who makes it, who runs it, and where it is saved.",
          cue: "write:1",
        },
        {
          say: "Then draw the way from the source to the JVM. The drawing answers half of the questions.",
          cue: "write:2",
        },
        {
          say: "For the three names, write what each one adds to the one before.",
          cue: "write:3",
        },
        {
          say: "Start every program with the import, the class and main. Then read, work out and print.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [a, b, c] = rand.of([
      [3, 4, 5],
      [5, 12, 13],
      [8, 15, 17],
      [20, 21, 29],
    ]);
    const times = rand.of([1, 2, 3]);
    const n = rand.of([4, 5, 6]);
    const rows = Array.from({ length: n - 1 }, (_, i) => i + 2);
    const product = rows.reduce((all, one) => all * one, 1);
    return [
      order(
        rand,
        "From an idea to a result on the screen. Put the steps in order.",
        [
          "You write `Pump.java`",
          "`javac` checks the text and compiles it",
          "The file `Pump.class` is there",
          "You type `java Pump`",
          "The class loader brings the byte code into memory",
          "The verifier checks the byte code",
          "The interpreter runs `main`",
        ],
        "`javac` works with the `.java` file, and the JVM works with the `.class` file. The JVM first loads, then checks, then runs.",
      ),
      number(
        `What number does this program print?${java(`
public class Reach {
  public static void main(String[] args) {
    double x = ${a * times};
    double y = ${b * times};
    double r = Math.sqrt(x * x + y * y);
    System.out.println(r);
  }
}`)}`,
        c * times,
        "",
        `$r = \\sqrt{${a * times}^2 + ${b * times}^2} = \\sqrt{${(c * times) ** 2}} = ${c * times}$. Java shows a \`double\` with its point, so on the screen it is \`${c * times}.0\`.`,
        0.5,
      ),
      sort(
        rand,
        "What do you find only in the JDK, and what is in the JRE already?",
        {
          "Only in the JDK": [
            "The compiler `javac`",
            "The debugger, which looks for mistakes",
          ],
          "In the JRE already": [
            "The class `String`",
            "The class `Math`",
            "The interpreter for byte code",
          ],
        },
        "The JRE has everything that a finished program needs: the JVM and the classes. The JDK adds the tools of a programmer.",
      ),
      choice(
        rand,
        "Somebody builds a new kind of computer. What has to be made first, so that old `.class` files run on it?",
        [
          "A JVM for this computer",
          "New byte code for its processor",
          "A new version of each source file",
          "A C++ version of each program",
        ],
        "All byte code stays as it is. The JVM is the only part that knows the real computer, so it has to be made once for each kind.",
      ),
      number(
        `In how many orders can ${n} parts go on a belt? This program works it out. What does it print?${java(`
public class Belt {
  public static void main(String[] args) {
    int f = 1;
    for (int i = 2; i <= ${n}; i++)
      f = f * i;
    System.out.println(f);
  }
}`)}`,
        product,
        "",
        `The loop multiplies all numbers up to ${n}: $${["1", ...rows].join(" \\times ")} = ${product}$. This is the factorial, $${n}!$.`,
        0.1,
      ),
      choice(
        rand,
        "What is byte code?",
        [
          "Instructions for the JVM, the same on every system",
          "Machine code for the processor of your computer",
          "The source text, packed into a smaller file",
          "Text that the JVM turns back into Java",
        ],
        "`javac` translates the source into byte code. No processor understands it by itself, and it doesn't change from system to system.",
      ),
      sort(
        rand,
        "Which part does it?",
        {
          "`javac`": [
            "Finds a missing semicolon",
            "Makes the `.class` file from the source",
          ],
          JVM: [
            "Loads a `.class` file",
            "Turns parts that run often into machine code",
            "Differs from system to system",
          ],
        },
        "The compiler works before the program runs, and the JVM while it runs. The JIT compiler is a part of the JVM.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "What is byte code? Show with a drawing how a Java program gets from its source to a running program on two different systems. Then say what JVM, JRE and JDK mean.",
      guide: [
        [
          1,
          "Byte code is a set of instructions for the Java virtual machine. `javac` makes it from the source and saves it in a `.class` file",
        ],
        [
          1,
          "The drawing: `.java`, `javac`, `.class`, and then one JVM for each system. The `.class` file is the same for all of them",
        ],
        [
          1,
          "JVM: the program that loads, checks and runs byte code. Each system has its own one",
        ],
        [1, "JRE: the JVM and the ready made classes. It runs programs"],
        [
          1,
          "JDK: the JRE and the tools, such as `javac`. It is for writing programs. New versions of Java mostly come only as a JDK",
        ],
      ],
      figure: {
        label:
          "From Arm.java over javac to Arm.class, and to the JVM of three systems.",
        draw: road,
      },
    }),
    (rand) => {
      const [x, y, r] = rand.of([
        [6, 8, 10],
        [9, 12, 15],
        [10, 24, 26],
        [16, 30, 34],
      ]);
      return {
        ask: "The hand of a robot is `x` cm to the side of its base and `y` cm above it. Write a Java program that reads `x` and `y` from the keyboard, and prints how far the hand is from the base.",
        guide: [
          [
            1,
            `The import, the class and \`main\`${java(`
import java.util.Scanner;

public class Reach {
  public static void main(String[] args) {`)}`,
          ],
          [
            1,
            `Read both numbers from the keyboard${java(`
    Scanner in = new Scanner(System.in);
    double x = in.nextDouble();
    double y = in.nextDouble();`)}`,
          ],
          [
            1,
            `By Pythagoras, $r = \\sqrt{x^2 + y^2}$${java(`
    double r = Math.sqrt(x * x + y * y);`)}`,
          ],
          [
            1,
            `Print it, and close both braces. For \`${x}\` and \`${y}\` it shows \`${r}.0\`${java(`
    System.out.println(r);
  }
}`)}`,
          ],
        ],
      };
    },
  ],
  past: {
    test: [
      "1db3fea8-5666-4bed-84ba-a5ff09875eb0",
      "fc233d38-aa8d-42bd-9ce9-f4c9fb7663d9",
      "6ab383db-192f-4f06-98b7-ae1bb3c5f34b",
    ],
    final: [
      "ac7cc13b-7548-47ee-b586-8e3f3eb2774f",
      "f3b220aa-2e4e-4f24-895e-6900724b7af2",
      "6f1168ac-775a-44c6-a82e-17669b4cd222",
      "e9bec39a-d1df-454f-8194-e85e323b5934",
      "fadbe511-bce0-4223-b85c-dc6034b5f012",
      "2bc9ccca-1a61-427b-95c8-dd223e6ffc91",
    ],
  },
};
export default lesson;
