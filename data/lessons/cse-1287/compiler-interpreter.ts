import { arrow, box, chain, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";

/** The files on the way from the source to the program. */
const build = (name: string): Draw => [
  box(10, 90, 160, 80, `${name}.c`, { part: "source" }),
  text(90, 202, "source", { part: "source", small: true }),
  arrow(176, 130, 254, 130, { part: "compile", tone: "action" }),
  text(212, 56, "compiler", { part: "compile", tone: "action", small: true }),
  box(260, 90, 160, 80, `${name}.o`, { part: "object" }),
  text(340, 202, "object", { part: "object", small: true }),
  arrow(426, 130, 504, 130, { part: "link", tone: "action" }),
  text(465, 56, "linker", { part: "link", tone: "action", small: true }),
  box(510, 90, 160, 80, `${name}.exe`, { part: "program" }),
  text(590, 202, "program", { part: "program", small: true }),
  arrow(465, 306, 465, 140, { part: "library", tone: "action" }),
  box(365, 310, 200, 70, "library", { part: "library" }),
];

const lesson: Lesson = {
  id: "compiler-interpreter",
  course: "CSE 1287",
  title: "Compiler, interpreter and object code",
  topics: ["Compiler", "Interpreter", "Source and Object programs"],
  asked:
    "Compiler against interpreter came in seven of the ten finals and in two class tests, mostly for 3 or 4 marks. Source and object code came in six finals.",
  recap: "write",
  stages: {
    build: {
      label:
        "The compiler turns the source file gear.c into the object file gear.o. The linker joins it with the library and makes the program gear.exe.",
      draw: build("gear"),
    },
    codes: {
      head: ["", "Source code", "Object code"],
      rows: [
        ["Made by", "a person", "the compiler"],
        ["Written in", "C, for example", "machine code"],
        ["File", "`.c`", "`.o` or `.obj`"],
        ["Read it?", "yes", "hardly"],
        ["Change it?", "yes, in an editor", "no, build it again"],
      ],
    },
    phases: {
      label:
        "Two rows. The front end looks at words, then grammar, then meaning. An arrow leads down to the back end, which improves the code and then writes it for the processor.",
      draw: [
        text(10, 40, "Front end", { part: "front", at: "start" }),
        ["words", "grammar", "meaning"].map((name, i) => [
          box(10 + i * 230, 76, 190, 74, name, { part: "front" }),
          i
            ? arrow(203 + (i - 1) * 230, 113, 236 + (i - 1) * 230, 113, {
                part: "front",
              })
            : [],
        ]),
        arrow(565, 156, 565, 282, { part: "back", tone: "action" }),
        text(10, 250, "Back end", { part: "back", at: "start" }),
        box(470, 286, 190, 74, "improve", { part: "back" }),
        arrow(466, 323, 434, 323, { part: "back" }),
        box(180, 286, 250, 74, "write the code", { part: "back" }),
      ],
    },
    inter: {
      label:
        "A source text with four lines. The interpreter takes the second line, does it at once and shows the result. Then it goes on to the next line.",
      draw: [
        ["line 1", "line 2", "line 3", "line 4"].map((name, i) =>
          box(10, 60 + i * 72, 150, 72, name, {
            part: i === 1 ? "lines now" : i ? "lines after" : "lines",
            tone: i === 1 ? "action" : "ink",
          }),
        ),
        arrow(166, 168, 256, 168, { part: "now", tone: "action" }),
        box(262, 116, 200, 104, "interpreter", { part: "now" }),
        arrow(468, 168, 540, 168, { part: "now", tone: "action" }),
        text(604, 168, "done", { part: "now", tone: "action" }),
        text(362, 268, "then the next one", { part: "after" }),
      ],
    },
    compare: {
      head: ["", "Compiler", "Interpreter"],
      rows: [
        ["Takes", "all lines", "one line"],
        ["Makes", "object code", "no file"],
        ["Run", "fast", "slower"],
        ["Errors", "a list, before the run", "stops at the first"],
        ["Needs", "only the program", "also the source"],
        ["Like", "C, C++", "Python, BASIC"],
      ],
    },
    java: {
      label:
        "Java text goes to a compiler, which makes byte code. A virtual machine runs the byte code.",
      draw: chain(["Java text", "byte code", ["virtual", "machine"]], {
        gap: 60,
      }),
    },
    old: {
      label:
        "The new source file says speed is 8. The program on the disk was built before, and still holds speed 10. The arrow between them is cut, because nobody has built it again.",
      draw: [
        text(130, 70, "gear.c"),
        box(20, 100, 220, 110, ["speed = 8", "saved"], {
          part: "new",
          tone: "action",
        }),
        arrow(246, 155, 434, 155, { part: "cut", dashed: true, tone: "soft" }),
        text(340, 120, "not built", { part: "cut" }),
        text(550, 70, "gear.exe"),
        box(440, 100, 220, 110, ["speed = 10", "old"], { part: "exe" }),
        arrow(550, 216, 550, 296, { part: "exe" }),
        text(550, 330, "prints 10", { part: "exe" }),
      ],
    },
    write: {
      steps: [
        "Compiler: translates the whole program before it runs, and makes object code",
        "Interpreter: translates and runs one line after the other",
        "`.c` to `.o` or `.obj` with the compiler, to `.exe` with the linker",
        "Compiler: fast runs, all errors at once. But build again after each change",
        "Interpreter: easy to try and to debug. But slow, and the source must be there",
      ],
    },
  },
  scenes: [
    {
      id: "build",
      title: "From a text to a program",
      lines: [
        {
          say: "You write a program in C, in a file that ends with dot c. This text is the source code.",
          text: "You write a program in C, in a file that ends with `.c`. This text is the **source code**.",
          cue: "build:source",
        },
        {
          say: "The compiler reads all of it, and translates it into machine code. The result is the object code, in a new file.",
          text: "The compiler reads all of it, and translates it into machine code. The result is the **object code**, in a new file: `.o` or `.obj`.",
          cue: "build:source,compile,object",
        },
        {
          say: "That can't run yet. The code of print f, for example, is missing. It lies in a library.",
          text: "That can't run yet. The code of `printf`, for example, is missing. It lies in a library.",
          cue: "build:object,library",
        },
        {
          say: "The linker joins them, and makes the program that you start.",
          text: "The **linker** joins them, and makes the program that you start. On Windows it ends with `.exe`.",
          cue: "build:object,library,link,program",
        },
        {
          say: "So people write and change source code. Object code is made by the compiler, and only for one kind of processor.",
          cue: "codes:5",
        },
      ],
      stop: {
        question:
          "A friend gets only `gear.exe` from you. What else does the friend need to run it on the same kind of computer?",
        say: "A friend gets only the finished program from you. What else does the friend need to run it on the same kind of computer?",
        choices: [
          "Nothing else",
          "The source file `gear.c`",
          "A C compiler",
          "The object file `gear.o`",
        ],
        answer: 0,
        because:
          "The program is finished machine code. Source, object file and compiler were only needed to build it.",
      },
    },
    {
      id: "inside",
      title: "Inside the compiler",
      lines: [
        {
          say: "A compiler works in two parts. The front end cuts the text into words, checks the grammar, and then the meaning, such as the types.",
          cue: "phases:front",
        },
        {
          say: "If something is wrong, it lists the errors with their line numbers, and makes no object code.",
          cue: "phases:front",
        },
        {
          say: "The back end improves the code, so that it runs faster, and then writes it for one kind of processor.",
          cue: "phases:back",
        },
      ],
    },
    {
      id: "interpreter",
      title: "An interpreter works at once",
      lines: [
        {
          say: "An interpreter makes no such file. It takes one line, finds out what it means, does it, and goes on to the next.",
          cue: "inter:lines,now",
        },
        {
          say: "So you can change a line and try it at once. An error shows up when its line is reached, and the lines before it have already run.",
          cue: "inter:now,after",
        },
        {
          say: "But it is slower. In a loop, the same line is translated again in every turn.",
          cue: "inter:now",
        },
        {
          say: "Put the differences in a table. The most important ones are what they take, what they make, the speed, and the errors.",
          cue: "compare:6",
        },
        {
          say: "Java uses both. A compiler makes byte code, and a virtual machine then runs it on any computer.",
          cue: "java",
        },
      ],
      stop: {
        question:
          "A program without loops has a spelling mistake in line 40. What happens?",
        say: "A program without loops has a spelling mistake in line forty. What happens?",
        choices: [
          "Both run lines 1 to 39 first",
          "The compiler runs lines 1 to 39, the interpreter runs none",
          "The interpreter runs lines 1 to 39, the compiler makes no program",
          "Both refuse to run any line",
        ],
        answer: 2,
        because:
          "The compiler reads everything before anything runs. The interpreter meets line 40 only after it has done the lines before it.",
      },
    },
    {
      id: "old",
      title: "Saved is not built",
      lines: [
        {
          say: "Here is a trap. You change ten to eight in the source, save it, and start the program again. It still prints ten.",
          text: "Here is a trap. You change 10 to 8 in the source, save it, and start the program again. It still prints 10.",
          cue: "old:new,exe",
        },
        {
          say: "The program on the disk was made from the old text. Only a new build brings the change in.",
          cue: "old:cut,exe",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define both in one sentence. The compiler translates everything before the run. The interpreter translates and runs line by line.",
          cue: "write:2",
        },
        {
          say: "For source and object code, name the files, and who makes them.",
          cue: "write:3",
        },
        {
          say: "Then give both sides. A compiled program is fast, but has to be built again. An interpreter is easy to try, but slow.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const compile = rand.of([12, 18, 24]);
    const once = rand.of([1, 2]);
    const slow = once + rand.of([2, 3]);
    const runs = rand.of([20, 30]);
    const difference = runs * slow - (compile + runs * once);
    const bad = rand.of([14, 23, 31]);
    const [before, after] = rand.of([
      [24, 30],
      [15, 12],
      [40, 45],
    ]);
    return [
      sort(
        rand,
        "Compiler or interpreter?",
        {
          Compiler: [
            "Makes a file with object code",
            "Shows all errors of the grammar in one list",
            "The program runs without the source",
          ],
          Interpreter: [
            "Translates a line again in each turn of a loop",
            "Needs the source at every run",
            "Has already run some lines when it meets an error",
          ],
        },
        "A compiler does all its work once, before the run. An interpreter does it during the run, line by line.",
      ),
      order(
        rand,
        "How does `gear.c` become a running program? Put the steps in order.",
        [
          "You save the text in `gear.c`",
          "The compiler checks the grammar",
          "The compiler writes `gear.o`",
          "The linker adds the code of `printf`",
          "`gear.exe` starts",
        ],
        "Object code is only written when the grammar is right. The linker needs it, and the program is the last thing to be made.",
      ),
      number(
        `A program takes ${compile} s to compile, and then ${once} s for each run. An interpreter needs ${slow} s for each run. How many seconds does the compiler save in ${runs} runs, with its own time counted?`,
        difference,
        "s",
        `Interpreter: ${runs} times ${slow} = ${runs * slow} s. Compiler: ${compile} + ${runs} times ${once} = ${compile + runs * once} s. The difference is ${difference} s.`,
        0.5,
      ),
      number(
        `A program has 50 lines, without loops, jumps or functions. Line ${bad} and line ${bad + 8} have mistakes. How many lines has an interpreter run before it stops?`,
        bad - 1,
        "lines",
        `It works line by line and stops at the first mistake, in line ${bad}. So ${bad - 1} lines have run. It doesn't know about line ${bad + 8} yet. A compiler would report both.`,
        0.5,
      ),
      number(
        `A C program sets \`teeth = ${before}\` and prints it. It was built and runs well. Then somebody writes ${after} instead, saves the file, and starts the old \`.exe\` again. What does it print?`,
        before,
        "",
        `The \`.exe\` was built from the old text, so it prints ${before}. For ${after} it has to be built again.`,
        0.5,
      ),
      choice(
        rand,
        "`int lift(int m);` is declared and called in `main`, but nobody wrote its body. Who complains?",
        [
          "The linker, because it can't find the code",
          "The front end, because the grammar is wrong",
          "The editor, because the file can't be saved",
          "The program, when it reaches the call",
        ],
        "The call fits the declaration, so the compiler is content and makes object code. The linker searches for the body of `lift`, and doesn't find it.",
      ),
      choice(
        rand,
        "Which part of a compiler depends most on the processor?",
        [
          "The one that writes the machine code",
          "The one that cuts the text into words",
          "The one that checks the grammar",
          "The one that checks the types",
        ],
        "The front end looks at the language, and the back end at the processor. So one front end can work with several back ends.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Define compiler and interpreter. Give four differences between them.",
      guide: [
        [
          1,
          "Compiler: a program that translates the whole source code into machine code before it runs. Interpreter: a program that translates and runs it line by line",
        ],
        [
          0.5,
          "Result: the compiler makes object code, the interpreter makes no file",
        ],
        [
          0.5,
          "Speed: a compiled program runs faster. An interpreted one is translated during every run",
        ],
        [
          0.5,
          "Errors: a compiler lists them all before the run. An interpreter stops at the first one it reaches",
        ],
        [
          0.5,
          "For the run: only the program, or the source and the interpreter. C is compiled, Python is interpreted",
        ],
      ],
    }),
    (rand) => {
      const name = rand.of(["pump", "crane", "lift"]);
      return {
        ask: `Explain with a diagram how the source file \`${name}.c\` becomes a program that runs. Name the files and their endings. Why does a change in \`${name}.c\` have no effect until the program is built again?`,
        guide: [
          [
            1,
            `Source code: the text \`${name}.c\`, written by a person in an editor`,
          ],
          [
            1,
            `The compiler checks it and makes the object code \`${name}.o\`, or \`${name}.obj\``,
          ],
          [
            1,
            `The linker adds the code from the libraries and makes \`${name}.exe\``,
          ],
          [
            1,
            `\`${name}.exe\` is a file of its own, made from the old text. Only compiling and linking makes a new one`,
          ],
        ],
        figure: {
          label:
            "Source file, compiler, object file, linker with the library, and the program.",
          draw: build(name),
        },
      };
    },
  ],
  past: {
    test: [
      "435a5d5a-f81f-429a-b6cd-7fed559ed264",
      "ee8bf708-8c88-4dce-8836-6f1bb9fab080",
    ],
    final: [
      "9c09ab39-a148-43ed-a1f4-57bd3ee851b1",
      "3904d53c-ce0a-41cb-a820-f0bab613192b",
      "a7a241b8-7584-427c-b14d-1a9fa1cabbfa",
      "1d497c9d-180b-4d97-8e85-4714acda2b54",
      "00399edb-448c-422d-aa94-6e1e37106c61",
      "66751941-e579-4896-9b8b-efd2b7e5f405",
    ],
  },
};
export default lesson;
