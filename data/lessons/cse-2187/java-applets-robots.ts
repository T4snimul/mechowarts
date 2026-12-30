import { arrow, box, line, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { code } from "./parts-cpp";

/** What an applet does while somebody visits its page. */
const life = [
  box(10, 40, 150, 70, "init( )", { part: "init", tone: "action" }),
  arrow(164, 75, 259, 75, { part: "init start" }),
  box(265, 40, 150, 70, "start( )", { part: "start", tone: "action" }),
  arrow(419, 75, 514, 75, { part: "start paint" }),
  box(520, 40, 150, 70, "paint( )", { part: "paint", tone: "action" }),
  arrow(565, 114, 420, 264, { part: "stop" }),
  text(520, 200, "you leave", { part: "stop", at: "start" }),
  box(265, 270, 150, 70, "stop( )", { part: "stop", tone: "action" }),
  arrow(330, 266, 330, 116, { part: "start stop" }),
  text(312, 190, "you come back", { part: "stop", at: "end" }),
  arrow(419, 305, 514, 305, { part: "destroy" }),
  text(466, 370, "page closes", { part: "destroy" }),
  box(520, 270, 150, 70, "destroy( )", { part: "destroy", tone: "action" }),
];

const lesson: Lesson = {
  id: "java-applets-robots",
  course: "CSE 2187",
  title: "Applets, UNIX and robot software",
  topics: [
    "Introduction to Applets",
    "Execution of Java Programs in UNIX Operating System",
    "Introduction to application software for Robot Programming",
  ],
  asked:
    "One of the eight finals, in 2021, asked for the advantages of applets and the ways to run them, for 3 marks. No paper has asked for UNIX or robot software yet, so both stay short.",
  recap: "write",
  stages: {
    page: {
      label:
        "A server on the left holds the file Hello.class. On the right a browser shows a page with some lines of text and an applet in a box. The byte code goes from the server into the applet. The way from the applet to your files is crossed out.",
      draw: [
        box(10, 40, 200, 110, ["server", "Hello.class"], { part: "server" }),
        path("M390 0H665V400H390z", { part: "page" }),
        text(527, 34, "web page", { part: "page" }),
        line(420, 80, 635, 80, { part: "page", tone: "soft" }),
        line(420, 104, 635, 104, { part: "page", tone: "soft" }),
        line(420, 128, 570, 128, { part: "page", tone: "soft" }),
        box(430, 170, 195, 190, "applet", { part: "applet", tone: "action" }),
        arrow(214, 110, 424, 220, { part: "way", tone: "action" }),
        text(300, 80, "byte code", { part: "way", tone: "action" }),
        box(10, 290, 200, 80, "your files", { part: "files", only: true }),
        line(424, 325, 216, 330, { part: "files", only: true, dashed: true }),
        path("M304 310l32 32m0 -32l-32 32", {
          part: "files",
          only: true,
          tone: "action",
        }),
      ],
    },
    good: {
      points: [
        "Runs on every system with a JVM",
        "No program to install",
        "Always the newest version",
        "Takes work off the server",
        "Locked in, so it can't harm the computer",
      ],
    },
    life: {
      label:
        "The life of an applet: init, then start, then paint. When you leave the page, stop. When you come back, start again. When the page closes, destroy.",
      draw: life,
    },
    hello: {
      steps: code(
        "import java.applet.Applet;",
        "import java.awt.Graphics;",
        "public class Hello",
        "    extends Applet {",
        "  public void paint(",
        "      Graphics g) {",
        '    g.drawString("Hi", 20, 30);',
        "  }",
        "}",
      ),
    },
    run: {
      steps: [
        "Compile: `javac Hello.java`",
        "Page `Hello.html` with an `<applet>` tag: `code`, `width`, `height`",
        "Way one: open the page in a browser with Java",
        "Way two: `appletviewer Hello.html`",
      ],
    },
    unix: {
      steps: code(
        "JAVA_HOME=/opt/jdk",
        "PATH=$JAVA_HOME/bin:$PATH",
        "javac Hello.java",
        "java Hello",
      ),
    },
    script: {
      head: ["In the terminal", "It means"],
      rows: [
        ["`cat run.sh`", "shows `java Hello`"],
        ["`chmod +x run.sh`", "it may run now"],
        ["`./run.sh`", "runs the program"],
      ],
    },
    levels: {
      label:
        "Four levels of a robot. On top the task: sort the parts. Below it the path of the hand. Below that the controller with the motor speeds. At the bottom the arm itself.",
      draw: [
        ["task: sort the parts", "path of the hand", "speed of each motor"].map(
          (name, i) => [
            box(130, 10 + i * 102, 420, 66, name, {
              part: ["task", "path", "control"][i],
              tone: i ? "ink" : "action",
            }),
            arrow(340, 80 + i * 102, 340, 107 + i * 102, {
              part: ["task", "path", "control"][i],
            }),
          ],
        ),
        box(130, 316, 420, 66, "the arm", { part: "arm", tone: "soft" }),
      ],
    },
    ways: {
      head: ["", "Online", "Offline"],
      rows: [
        ["Where", "at the robot", "at a desk"],
        ["With", "teach pendant", "simulation"],
        ["Robot", "has to stop", "works on"],
        ["Best for", "few points", "long paths"],
      ],
    },
    tools: {
      head: ["Software", "What for"],
      rows: [
        ["RAPID", "language of ABB"],
        ["KRL", "language of KUKA"],
        ["RobotStudio", "simulation of ABB"],
        ["ROS", "open, many robots"],
        ["Gazebo", "open simulation"],
      ],
    },
    write: {
      steps: [
        "Applet: a small Java program in a web page",
        "Any system, no setup, locked in, less work for the server",
        "Run: browser with the `<applet>` tag, or `appletviewer`",
        "UNIX: `javac Hello.java`, then `java Hello`",
        "Robots: online at the robot, offline in a simulation",
      ],
    },
  },
  scenes: [
    {
      id: "applet",
      title: "A program in a web page",
      lines: [
        {
          say: "In the nineties, a web page was only text and pictures. An applet was a small Java program that ran inside the page.",
          text: "In the nineties, a web page was only text and pictures. An **applet** was a small Java program that ran inside the page.",
          cue: "page:page,applet",
        },
        {
          say: "The browser loaded its byte code from the server. Then the JVM on your own computer ran it.",
          cue: "page:server,way,applet",
        },
        {
          say: "So it ran on every system, nobody had to install the program, and the server had less work.",
          cue: "good:4",
        },
        {
          say: "It was also locked in. A normal applet could not read or change the files on your computer.",
          cue: "page:applet,files",
        },
        {
          say: "Today this is history. Browsers don't run applets any more, and the newest Java has removed them. But the papers can still ask.",
          cue: "page:page,applet",
        },
      ],
      stop: {
        question: "Where did the code of an applet run?",
        choices: [
          "On the server, which sent back pictures",
          "On the computer of the visitor",
          "On the computer of the programmer",
          "Half on the server, half in the browser",
        ],
        answer: 1,
        because:
          "The server only sent the `.class` file. The JVM in the browser of the visitor ran it. That is why it took work off the server.",
      },
    },
    {
      id: "life",
      title: "The life of an applet",
      lines: [
        {
          say: "An applet has no main. The browser calls its functions. First comes init, once, to get everything ready.",
          text: "An applet has no `main`. The browser calls its functions. First comes `init`, once, to get everything ready.",
          cue: "life:init",
        },
        {
          say: "Then start, when it begins to run, and paint, to draw it on the screen.",
          text: "Then `start`, when it begins to run, and `paint`, to draw it on the screen.",
          cue: "life:start,paint",
        },
        {
          say: "Leave the page, and stop is called. Close it, and destroy cleans up at the end.",
          text: "Leave the page, and `stop` is called. Close it, and `destroy` cleans up at the end.",
          cue: "life:stop,destroy",
        },
        {
          say: "In the code, you extend the class Applet, and write only the functions that you need.",
          text: "In the code, you extend the class `Applet`, and write only the functions that you need.",
          cue: "hello:9",
        },
        {
          say: "There were two ways to run it: a page with an applet tag, opened in a browser, or a tool called applet viewer.",
          text: "There were two ways to run it: a page with an `<applet>` tag, opened in a browser, or the tool `appletviewer`.",
          cue: "run:4",
        },
      ],
    },
    {
      id: "unix",
      title: "Java on UNIX",
      lines: [
        {
          say: "On UNIX, and so on Linux, you work in a terminal. The system has to know the folder of the JDK. The path tells it.",
          text: "On UNIX, and so on Linux, you work in a terminal. The system has to know the folder of the JDK. `PATH` tells it.",
          cue: "unix:2",
        },
        {
          say: "Then it is the same as everywhere: compile the file, and run the class. Even the class file from Windows works.",
          cue: "unix:4",
        },
        {
          say: "UNIX cares about capital letters. Hello with a small h is a different name, and java would not find it.",
          text: "UNIX cares about capital letters. `hello` with a small h is a different name, and `java` would not find it.",
          cue: "unix:4",
        },
        {
          say: "To save typing, put the line into a small script, and allow it to run.",
          cue: "script:3",
        },
      ],
      stop: {
        question:
          "A folder on Linux has the file `Hello.class`. Which command runs it?",
        say: "A folder on Linux has the class file of Hello, with a capital H. Which command runs it?",
        choices: [
          "`java Hello.class`",
          "`javac Hello`",
          "`java hello`",
          "`java Hello`",
        ],
        answer: 3,
        because:
          "`java` wants the name of the class, with the right capital letters and without `.class`. `javac` is only for the source.",
      },
    },
    {
      id: "robot",
      title: "Software for robots",
      lines: [
        {
          say: "A robot has software on several levels. At the bottom, the controller sets the speed of each motor, many times in a second.",
          cue: "levels:control,arm",
        },
        {
          say: "Above it, a planner finds the path. On top is your program, which only says what has to be done.",
          cue: "levels:task,path",
        },
        {
          say: "You can write it online: you move the real arm with a hand held panel, and save the points. The robot can't work meanwhile.",
          text: "You can write it **online**: you move the real arm with a teach pendant, and save the points. The robot can't work meanwhile.",
          cue: "ways:3",
        },
        {
          say: "Or offline: you write and test it in a simulation, while the robot goes on working.",
          text: "Or **offline**: you write and test it in a simulation, while the robot goes on working.",
          cue: "ways:4",
        },
        {
          say: "Each maker has a language of its own. An open one for many robots is ROS, with programs in C plus plus or Python.",
          text: "Each maker has a language of its own. An open system for many robots is ROS, with programs in C++ or Python.",
          cue: "tools:5",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define an applet, and give three advantages. Then add one line on why it is gone.",
          cue: "write:2",
        },
        {
          say: "For the ways to run it, name the applet tag and the viewer.",
          cue: "write:3",
        },
        {
          say: "For UNIX, write the two commands, and watch the capital letters.",
          cue: "write:4",
        },
        {
          say: "For robots, compare online with offline.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const back = rand.of([2, 3, 4, 5]);
    return [
      sort(
        rand,
        "Applet or normal Java program?",
        {
          Applet: [
            "The browser calls its `init()`",
            "Its class extends `Applet`",
            "It can't open the files of the visitor",
          ],
          "Normal program": [
            "It begins with `main`",
            "You start it with `java Name`",
          ],
        },
        "An applet is a guest in a page, so the browser decides when its functions run and what it may do. A normal program runs by itself.",
      ),
      order(
        rand,
        "Somebody opens a page with an applet, reads it and closes it. In which order are the functions called?",
        ["`init()`", "`start()`", "`paint()`", "`stop()`", "`destroy()`"],
        "First it gets ready, then it runs and draws. Before it is destroyed, it is stopped.",
      ),
      number(
        `A page with an applet stays loaded. The visitor opens it, goes to another page and comes back ${back} times. How often is \`start()\` called?`,
        back + 1,
        "times",
        `Once at the beginning, and once each time the visitor comes back: 1 + ${back} = ${back + 1}. \`init()\` is called only once.`,
        0.5,
      ),
      choice(
        rand,
        "Why does nobody write applets any more?",
        [
          "Browsers don't run them, and new versions of Java have removed them",
          "They only ever worked on Windows",
          "Java can't draw on the screen any more",
          "Their byte code was too big for the internet",
        ],
        "Pages use JavaScript today, which every browser runs by itself. For applets, a browser needed an extra part from Java, and that part had many security holes.",
      ),
      choice(
        rand,
        "On Linux, `java pump` says that it can't find the class. `Pump.class` is in the folder. What is wrong?",
        [
          "The capital letter: it has to be `java Pump`",
          "The ending: it has to be `java pump.class`",
          "The file comes from Windows, so compile it again",
          "The tool: it has to be `javac pump`",
        ],
        "UNIX sees `pump` and `Pump` as two names, and so does Java. The byte code itself is the same on every system.",
      ),
      sort(
        rand,
        "Robot programming: online or offline?",
        {
          Online: [
            "You move the real arm to each point",
            "The robot can't work in the meantime",
          ],
          Offline: [
            "You test a new path in a simulation",
            "You can start before the robot is delivered",
            "You need a good model of the workplace",
          ],
        },
        "Online means at the real robot. Offline means on a computer. After offline programming, you still have to check the points at the real robot.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "What was a Java applet? Give three advantages and two ways to run one. Why are applets not used today?",
      guide: [
        [
          1,
          "A small Java program inside a web page. The browser loaded its byte code from the server and ran it on the computer of the visitor",
        ],
        [
          1,
          "Three of these: it ran on every system with a JVM, needed no installation, was always the newest version, took work off the server, and could not harm the files of the visitor",
        ],
        [
          1,
          "In a page with an `<applet>` tag, opened in a browser with Java, or with the tool `appletviewer` from the JDK",
        ],
        [
          1,
          "Browsers stopped running them for reasons of safety. `appletviewer` is gone since Java 11, and the class `Applet` since Java 26",
        ],
      ],
    }),
    (rand) => {
      const name = rand.of(["Pump", "Valve", "Belt"]);
      return {
        ask: `The file \`${name}.java\` lies on a Linux computer. Write the commands that compile and run it. What does \`PATH\` have to do with it? Would \`${name}.class\` from a Windows computer work too?`,
        guide: [
          [1, `\`javac ${name}.java\` makes \`${name}.class\``],
          [
            1,
            `\`java ${name}\` runs it, without an ending and with the same capital letters`,
          ],
          [
            1,
            "`PATH` lists the folders where the system looks for commands. The folder `bin` of the JDK has to be in it, or `javac` is not found",
          ],
          [1, "Yes. Byte code is the same for every JVM"],
        ],
      };
    },
  ],
  past: {
    test: [],
    final: ["e2e22375-74c4-49da-9081-7a41a7130bba"],
  },
};
export default lesson;
