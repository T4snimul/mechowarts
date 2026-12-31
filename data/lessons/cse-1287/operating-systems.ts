import { arrow, box, line, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { places } from "./parts-cse1287-b";

/** Who stands on whom in a computer. */
const layers: Draw = [
  [["You", "you"]],
  [["Programs", "programs"]],
  [["Operating system", "os"]],
  [["Hardware", "hardware"]],
].map(([[name, part]], i) => [
  box(150, 14 + i * 104, 380, 70, name, {
    part,
    tone: part === "os" ? "action" : "ink",
  }),
  i
    ? path(
        `M340 ${14 + i * 104 - 32}v30m-8 -10l8 10l8 -10m-16 -10l8 -10l8 10`,
        { part: "links" },
      )
    : [],
]);

const lesson: Lesson = {
  id: "operating-systems",
  course: "CSE 1287",
  title: "Operating systems: DOS, Windows, macOS",
  topics: ["Overview of DOS", "Windows", "MAC"],
  asked:
    "Six of the ten finals ask what an operating system does, or for short notes on DOS, Windows or macOS, for 2 to 5 marks. No class test has asked it yet.",
  recap: "write",
  stages: {
    layers: {
      label:
        "Four layers. You are on top, then the programs, then the operating system, and the hardware is at the bottom. Each layer talks only to its neighbours.",
      draw: layers,
    },
    jobs: {
      points: [
        "**Processes**: which program runs now",
        "**Memory**: which part belongs to whom",
        "**Files**: names, folders, and where they lie",
        "**Devices**: keyboard, disk, printer, with drivers",
        "**Security**: passwords and rights",
        "**User interface**: commands, or windows and a mouse",
      ],
    },
    dos: {
      label:
        "The screen of DOS. After the sign C:\\> somebody has typed DIR, and DOS answers with a list of two files. Then the sign comes again.",
      draw: [
        box(60, 20, 560, 370),
        text(90, 70, "C:\\>", { at: "start" }),
        text(166, 70, "DIR", { at: "start", part: "typed", tone: "action" }),
        text(90, 140, "ROBOT.TXT", { at: "start", part: "answer" }),
        text(330, 140, "1204 bytes", { at: "start", part: "answer" }),
        text(90, 190, "GEAR.EXE", { at: "start", part: "answer" }),
        text(330, 190, "8640 bytes", { at: "start", part: "answer" }),
        text(90, 260, "C:\\>", { at: "start" }),
        line(168, 274, 190, 274, { part: "typed", tone: "action" }),
      ],
    },
    names: {
      label:
        "The file name ROBOTARM.TXT in boxes: eight letters for the name, a dot, and three letters for the kind of file.",
      draw: [
        places(40, 150, "ROBOTARM", { part: "name" }),
        text(445, 178, ".", {}),
        places(466, 150, "TXT", { part: "kind", tone: "action" }),
        path("M44 230v14h376v-14", { part: "name" }),
        text(232, 276, "at most 8", { part: "name" }),
        path("M470 230v14h136v-14", { part: "kind", tone: "action" }),
        text(538, 276, "at most 3", { part: "kind", tone: "action" }),
      ],
    },
    commands: {
      head: ["Command", "What it does", "Kind"],
      rows: [
        ["`DIR`", "lists the files", "internal"],
        ["`COPY`", "copies a file", "internal"],
        ["`CLS`", "clears the screen", "internal"],
        ["`FORMAT`", "prepares a disk", "external"],
        ["`CHKDSK`", "checks a disk", "external"],
      ],
    },
    windows: {
      label:
        "A desktop with two windows that lie on each other, a mouse pointer, and a bar at the bottom with the start button and the open programs.",
      draw: [
        box(60, 10, 560, 380),
        box(100, 50, 300, 190, [], { part: "back" }),
        line(100, 90, 400, 90, { part: "back" }),
        text(116, 70, "Drawing", { at: "start", part: "back", small: true }),
        path("M400 150H560v170H250v-80", { part: "front", tone: "action" }),
        path("M400 190H560", { part: "front", tone: "action" }),
        text(416, 170, "Report", {
          at: "start",
          part: "front",
          tone: "action",
          small: true,
        }),
        path("M486 236v44l11 -10l8 18l8 -4l-8 -17h15z", {
          part: "mouse",
          tone: "action",
        }),
        line(60, 344, 620, 344, { part: "bar" }),
        text(80, 367, "Start", { at: "start", part: "bar", small: true }),
        text(200, 367, "Drawing", { at: "start", part: "bar", small: true }),
        text(340, 367, "Report", { at: "start", part: "bar", small: true }),
      ],
    },
    share: {
      label:
        "Three rows over time for an editor, music and a browser. One processor works for each of them in short turns, one after the other, and then begins again.",
      draw: [
        ["Editor", "Music", "Browser"].map((name, row) => [
          text(20, 80 + row * 90, name, { at: "start" }),
          line(170, 102 + row * 90, 650, 102 + row * 90, { tone: "soft" }),
          [0, 1, 2].map((turn) =>
            box(170 + (turn * 3 + row) * 53, 60 + row * 90, 53, 42, [], {
              part: "turns",
              tone: "action",
            }),
          ),
        ]),
        arrow(170, 330, 655, 330),
        text(650, 362, "time", { at: "end" }),
      ],
    },
    pc: {
      head: ["Windows: good", "Windows: bad"],
      rows: [
        ["easy to use, with a mouse", "the licence costs money"],
        ["most programs and games", "most viruses are written for it"],
        ["runs on PCs of many makers", "needs much memory, can get slow"],
      ],
    },
    mac: {
      head: ["macOS: good", "macOS: bad"],
      rows: [
        ["stable, it rarely crashes", "runs only on Apple computers"],
        ["fewer viruses", "these are expensive"],
        ["strong in graphics and sound", "fewer games and CAD programs"],
      ],
    },
    compare: {
      head: ["", "DOS", "Windows", "macOS"],
      rows: [
        ["Made by", "Microsoft", "Microsoft", "Apple"],
        ["You use", "typed words", "windows, mouse", "windows, mouse"],
        ["At once", "one program", "many", "many"],
        ["Users", "one", "many", "many"],
        ["Rights", "none", "for each user", "for each user"],
      ],
    },
    write: {
      steps: [
        "**Operating system**: software between user and hardware. It controls the computer",
        "Aims: easy to use, share the hardware",
        "Functions: processes, memory, files, devices, security, user interface",
        "DOS: commands, one user, one program",
        "Windows: graphical, many programs",
        "macOS: only for Apple, built on UNIX",
      ],
    },
  },
  scenes: [
    {
      id: "between",
      title: "Between you and the hardware",
      lines: [
        {
          say: "A program wants to print a page. It doesn't know your printer, and it shouldn't have to. Something in between takes care of that.",
          cue: "layers:programs,hardware,links",
        },
        {
          say: "That is the operating system. It is the software between you with your programs, and the hardware.",
          text: "That is the **operating system**. It is the software between you with your programs, and the hardware.",
          cue: "layers:os,links",
        },
        {
          say: "It has two aims. It makes the computer easy to use, and it shares the hardware well among all programs.",
          cue: "layers:os",
        },
        {
          say: "So it decides which program runs now, and which memory it gets. It also keeps the files in order.",
          cue: "jobs:3",
        },
        {
          say: "It talks to the devices, protects your data with passwords and rights, and gives you a way to command it.",
          cue: "jobs:6",
        },
      ],
      stop: {
        question:
          "One program tries to write into the memory of another one. Who stops it?",
        choices: [
          "The other program, because it owns the memory",
          "The operating system, because it shares out the memory",
          "The compiler, because it knows both programs",
          "The hard disk, because the memory is on it",
        ],
        answer: 1,
        because:
          "It gives each program its own part of the memory, and guards the borders with the help of the processor. DOS didn't do that yet.",
      },
    },
    {
      id: "dos",
      title: "DOS: you type, it answers",
      lines: [
        {
          say: "DOS means disk operating system. It came in nineteen eighty one with the first PC of IBM.",
          text: "DOS means disk operating system. It came in 1981 with the first PC of IBM.",
          cue: "dos",
        },
        {
          say: "There is no mouse. You type a command, and it answers with text. It serves one user, and runs one program at a time.",
          cue: "dos:typed,answer",
        },
        {
          say: "A file name has at most eight letters, a dot, and three more letters that tell the kind of file.",
          cue: "names:name,kind",
        },
        {
          say: "Some commands always stay in memory. They are internal. Others are small programs on the disk. They are external.",
          cue: "commands:5",
        },
      ],
    },
    {
      id: "windows",
      title: "Windows: point and click",
      lines: [
        {
          say: "Windows began as a layer on top of DOS. Now you point and click. That is a graphical user interface.",
          text: "Windows began as a layer on top of DOS. Now you point and click. That is a **graphical user interface**, a GUI.",
          cue: "windows:back,front,mouse",
        },
        {
          say: "And several programs are open at once. The bar at the bottom shows them.",
          cue: "windows:back,front,bar",
        },
        {
          say: "How can one processor do that? It gives each program a short turn, again and again, so fast that you don't notice. That is multitasking.",
          text: "How can one processor do that? It gives each program a short turn, again and again, so fast that you don't notice. That is **multitasking**.",
          cue: "share:turns",
        },
        {
          say: "Windows is easy, and most programs are made for it. But it costs money, and most viruses are made for it too.",
          cue: "pc:3",
        },
      ],
    },
    {
      id: "mac",
      title: "macOS: made for one computer",
      lines: [
        {
          say: "Apple makes both, the computer and its system. In nineteen eighty four, the Macintosh made windows and a mouse popular.",
          text: "Apple makes both, the computer and its system. In 1984, the Macintosh made windows and a mouse popular.",
          cue: "windows:mouse,back,front",
        },
        {
          say: "Since two thousand and one it is built on UNIX. It is stable, and fewer viruses are written for it.",
          text: "Since 2001 it is built on UNIX. It is stable, and fewer viruses are written for it.",
          cue: "mac:2",
        },
        {
          say: "But it runs only on Apple computers. They are expensive, and some programs for engineers are missing.",
          cue: "mac:3",
        },
      ],
      stop: {
        question: "Which one belongs to DOS?",
        choices: [
          "Many users with their own accounts",
          "A graphical user interface",
          "Multitasking with short turns",
          "Commands, and one program at a time",
        ],
        answer: 3,
        because:
          "DOS was made for one person at one small computer. Accounts, windows and multitasking came with the later systems.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define it first: the software between the user and the hardware. Then name its two aims.",
          cue: "write:2",
        },
        {
          say: "Explain at least four functions, each with one short sentence.",
          cue: "write:3",
        },
        {
          say: "To compare systems, use the same points for each one: the interface, multitasking, users and security.",
          cue: "compare:5",
        },
        {
          say: "For a short note, say who made it, how you use it, and give one good and one bad side.",
          cue: "write:6",
        },
      ],
    },
  ],
  practice: (rand) => {
    const programs = rand.of([4, 5, 6]);
    const turn = rand.of([10, 15, 20]);
    const year = rand.of([2, 3]);
    return [
      sort(
        rand,
        "Which job of the operating system is it?",
        {
          Memory: [
            "Gives a program a free place when it starts",
            "Takes the place back when the program ends",
          ],
          Files: ["Finds the folder of a report", "Renames a drawing"],
          Security: [
            "Asks for a password",
            "Refuses to show another user's data",
          ],
        },
        "Memory is for running programs, files stay on the disk, and security decides who may do what.",
      ),
      number(
        `${programs} programs share one processor. Each one gets a turn of ${turn} ms, always in the same order. How long does a program wait between two of its turns?`,
        (programs - 1) * turn,
        "ms",
        `The other ${programs - 1} programs come first, with ${turn} ms each: ${(programs - 1) * turn} ms. That is too short for you to notice.`,
        0.5,
      ),
      choice(
        rand,
        "Which file name is allowed in DOS?",
        [
          rand.of(["PUMP24.TXT", "MOTOR12.BAT"]),
          rand.of(["TEMPERATURE.TXT", "CONTROLLER.EXE"]),
          rand.of(["REPORT.DOCX", "PAGE.HTML"]),
          rand.of(["MY FILE.TXT", "LAB ONE.TXT"]),
        ],
        "At most eight signs, a dot, at most three signs, and no space.",
      ),
      sort(
        rand,
        "To which system does it belong?",
        {
          DOS: ["The command `DIR` after `C:\\>`", "Names of 8 and 3 letters"],
          Windows: [
            "Began as a layer on top of DOS",
            "Graphical, on PCs of many makers",
          ],
          macOS: ["Runs only on Apple computers", "Built on UNIX since 2001"],
        },
        "DOS works with typed commands. Windows and macOS are both graphical, but macOS belongs to the computers of one maker.",
      ),
      choice(
        rand,
        "Why is `FORMAT` an external command of DOS?",
        [
          "It is a program on the disk, loaded only when needed",
          "It works only on disks outside the computer",
          "It was not made by Microsoft",
          "It stays in memory from the start",
        ],
        "Rarely used commands are kept on the disk to save memory. Internal ones such as `DIR` are loaded together with DOS.",
      ),
      order(
        rand,
        "You double click on a drawing. Put the work of the operating system in order.",
        [
          "It sees the double click of the mouse",
          "It finds the program for this kind of file",
          "It gives the program a place in memory",
          "It gives the program its first turn on the processor",
        ],
        "A program has to be in memory before it can run, and the system has to know which program it is before that.",
      ),
      number(
        `A computer runs ${programs * year} programs and has ${rand.of([1, 2])} users. How many of these programs could MS-DOS run at the same time?`,
        1,
        "",
        "Only one. DOS starts the next program when the first one has ended. Windows and macOS share the time of the processor.",
        0.5,
      ),
    ];
  },
  written: [
    () => ({
      ask: "What is an operating system? Describe its objectives and its main functions.",
      guide: [
        [
          1,
          "The software between the user with the programs and the hardware. It controls all parts of the computer",
        ],
        [
          1,
          "Objectives: it makes the computer easy to use, and it shares processor, memory and devices well among the programs",
        ],
        [
          3,
          "At least four functions, each in one sentence: processes, memory, files, devices, security, user interface",
        ],
      ],
      figure: {
        label:
          "User, programs, operating system and hardware as layers, with arrows in both directions.",
        draw: layers,
      },
    }),
    () => ({
      ask: "Write short notes on MS-DOS and Windows, and compare the two in their user interface, multitasking and security.",
      guide: [
        [
          1,
          "MS-DOS: from Microsoft, 1981, for the PC of IBM. You type commands. File names have at most 8 letters and 3 for the kind",
        ],
        [
          1,
          "Windows: from Microsoft too, first as a layer on top of DOS. You work with windows, icons and a mouse",
        ],
        [1, "Multitasking: DOS runs one program at a time, Windows runs many"],
        [
          1,
          "Security: DOS has no accounts and no protected memory. Windows has users with passwords and rights, but many viruses are written for it",
        ],
      ],
    }),
  ],
  past: {
    test: [],
    final: [
      "b58cb6c3-8136-498c-b3ea-e1b4305c88fe",
      "b95eb5fe-ab43-4cd9-b388-e1eccf0931e9",
      "0b0a7273-4ed6-463f-82af-12673947bdc9",
      "3103c521-91f6-432d-8737-aad7ffb58749",
      "acfc9ac3-6b45-4fb6-9517-6f0ce2354ff1",
      "98df4ce1-bfe1-4ecc-8b42-752864bbf31c",
    ],
  },
};
export default lesson;
