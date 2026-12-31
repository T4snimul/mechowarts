import { arrow, box, line, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { code } from "./parts-cse1287-b";

/** What stands on what, from the wires up. */
const tower: Draw = [
  ["Application", "app"],
  ["High level language", "high"],
  ["Assembly language", "asm"],
  ["Machine language", "machine"],
  ["Logic gates", "gates"],
  ["Transistors", "transistors"],
].map(([name, part], i) => box(150, 8 + i * 66, 340, 58, name, { part }));

const lesson: Lesson = {
  id: "language-levels",
  course: "CSE 1287",
  title: "Machine, assembly and high level language",
  topics: [
    "Assembly level language and Machine level language",
    "High level language",
  ],
  asked:
    "Six of the ten finals ask to compare the levels or to explain one of them, for 2 to 4 marks a part. A class test gave 5 marks for assembly against high level.",
  recap: "write",
  stages: {
    levels: {
      label:
        "The same instruction three times. In C it is x = x + 3. A compiler turns it into the assembly line add eax, 3. An assembler turns that into three bytes of machine code.",
      draw: [
        text(20, 50, "C", { part: "c", at: "start", small: true }),
        box(230, 18, 260, 64, "x = x + 3;", { part: "c" }),
        arrow(360, 86, 360, 164, { part: "compile", tone: "action" }),
        text(378, 125, "compiler", {
          part: "compile",
          tone: "action",
          at: "start",
          small: true,
        }),
        text(20, 200, "Assembly", { part: "asm", at: "start", small: true }),
        box(230, 168, 260, 64, "add eax, 3", { part: "asm" }),
        arrow(360, 236, 360, 304, { part: "assemble", tone: "action" }),
        text(378, 270, "assembler", {
          part: "assemble",
          tone: "action",
          at: "start",
          small: true,
        }),
        text(20, 276, "Machine", { part: "bits", at: "start", small: true }),
        ["10000011", "11000000", "00000011"].map((byte, i) =>
          box(20 + i * 215, 310, 205, 64, byte, { part: "bits" }),
        ),
      ],
    },
    fields: {
      label:
        "The three bytes 10000011, 11000000 and 00000011. In the second one, the bits 000 in the middle mean add, and the last 000 mean the register eax. The third byte is the number 3.",
      draw: [
        box(10, 140, 200, 70, "10000011", { part: "bytes" }),
        box(230, 140, 200, 70, [], { part: "bytes" }),
        line(290, 140, 290, 210, { part: "bytes" }),
        line(360, 140, 360, 210, { part: "bytes" }),
        text(260, 175, "11", { part: "bytes" }),
        text(325, 175, "000", { part: "op bytes" }),
        text(395, 175, "000", { part: "reg bytes" }),
        box(450, 140, 200, 70, "00000011", { part: "num bytes" }),
        line(325, 134, 325, 82, { part: "op", tone: "action" }),
        text(325, 56, "add", { part: "op", tone: "action" }),
        line(395, 216, 395, 270, { part: "reg", tone: "action" }),
        text(395, 296, "register eax", { part: "reg", tone: "action" }),
        line(550, 134, 550, 82, { part: "num", tone: "action" }),
        text(550, 56, "3", { part: "num", tone: "action" }),
      ],
    },
    logic: {
      steps: code(
        "if (a > b) m = a;",
        "mov eax, [a]",
        "cmp eax, [b]",
        "jle skip",
        "mov [m], eax",
        "skip:",
      ),
    },
    compare: {
      head: ["", "Machine, assembly", "High level"],
      rows: [
        ["Made of", "bits, or short words", "words, formulas"],
        ["Readable", "hardly", "yes"],
        ["Portable", "no", "yes"],
        ["Needs", "nothing, or an assembler", "a compiler or interpreter"],
        ["Speed", "highest", "often a little lower"],
      ],
    },
    middle: {
      head: ["C, like a high level", "C, like assembly"],
      rows: [
        ["`if`, loops, functions", "addresses, with pointers"],
        ["the same text for many machines", "single bits, with `&` and `<<`"],
        ["readable names", "small and fast programs"],
      ],
    },
    tower: {
      label:
        "Six levels on top of each other. At the bottom transistors, then logic gates, machine language, assembly language, high level language, and the application on top.",
      draw: [
        tower,
        arrow(560, 392, 560, 20, { part: "hide", tone: "action" }),
        text(576, 206, "less", { part: "hide", tone: "action", at: "start" }),
        text(576, 238, "detail", { part: "hide", tone: "action", at: "start" }),
      ],
    },
    choose: {
      points: [
        "Speed and memory: how much is there?",
        "Hardware: must it reach registers and bits?",
        "Portability: one machine or many?",
        "Libraries and tools that already exist",
        "How easy it is to write, read and repair",
      ],
    },
    write: {
      steps: [
        "Machine: 0 and 1, runs directly, only for one kind of processor",
        "Assembly: mnemonics such as `add`, needs an assembler",
        "High level: like English, portable, needs a compiler or an interpreter",
        "C is mid level: functions and loops, but also addresses and bits",
        "Abstraction: each level hides the details below it",
      ],
    },
  },
  scenes: [
    {
      id: "machine",
      title: "What the processor understands",
      lines: [
        {
          say: "A processor knows only two voltages, high and low. We write them as one and zero.",
          text: "A processor knows only two voltages, high and low. We write them as 1 and 0.",
          cue: "levels:bits",
        },
        {
          say: "Instructions made of such bits are machine language. It is the only language that a processor runs directly.",
          text: "Instructions made of such bits are **machine language**. It is the only language that a processor runs directly.",
          cue: "levels:bits",
        },
        {
          say: "This one adds three to a register, a small store inside the processor. Some bits mean add, some name the register, and the last byte is the number.",
          text: "This one adds 3 to a register, a small store inside the processor. Some bits mean add, some name the register, and the last byte is the number.",
          cue: "fields:op,reg,num",
        },
        {
          say: "Each family of processors has its own patterns. So machine code for a laptop means nothing to a small microcontroller.",
          cue: "fields:bytes",
        },
      ],
    },
    {
      id: "assembly",
      title: "Short words instead of bits",
      lines: [
        {
          say: "Nobody can read bits for long. Assembly language gives each instruction a short word, called a mnemonic, such as add.",
          text: "Nobody can read bits for long. **Assembly language** gives each instruction a short word, called a mnemonic, such as `add`.",
          cue: "levels:asm",
        },
        {
          say: "A program called the assembler turns the words into bits. Normally, one line becomes one instruction.",
          text: "A program called the **assembler** turns the words into bits. Normally, one line becomes one instruction.",
          cue: "levels:asm,assemble,bits",
        },
        {
          say: "But you still have to think like the processor. This single line of C needs a comparison, a jump and two moves.",
          cue: "logic:6",
        },
        {
          say: "So complex logic gets long and hard to follow, and another processor needs everything new.",
          cue: "logic:6",
        },
      ],
      stop: {
        question:
          "An assembly program for a laptop should run on a microcontroller of another family. What has to be done?",
        choices: [
          "Assemble the same text again",
          "Copy the machine code",
          "Write it again with the other instructions",
          "Nothing, because assembly is portable",
        ],
        answer: 2,
        because:
          "A mnemonic stands for an instruction of one processor family. The other one has different instructions and registers, so a new text is needed.",
      },
    },
    {
      id: "high",
      title: "Closer to people",
      lines: [
        {
          say: "A high level language looks like English and mathematics. You write x plus three, and never think of registers.",
          text: "A **high level language** looks like English and mathematics. You write `x + 3`, and never think of registers.",
          cue: "levels:c",
        },
        {
          say: "A compiler or an interpreter translates it. The same text works on many machines, because each one has its own translator.",
          cue: "levels:c,compile,asm",
        },
        {
          say: "Now compare. Low levels control the hardware and can be very fast. High levels are easier to read, to repair and to move.",
          cue: "compare:5",
        },
        {
          say: "C is called a mid level language. It has loops and functions, but it also reaches addresses and single bits.",
          text: "C is called a **mid level** language. It has loops and functions, but it also reaches addresses and single bits.",
          cue: "middle:3",
        },
      ],
      stop: {
        question: "Which part of C is closer to assembly than to Python?",
        choices: [
          "`for` loops that count",
          "Pointers that hold an address",
          "Functions with a name",
          "Formulas such as `a * b + c`",
        ],
        answer: 1,
        because:
          "A pointer works with addresses of the memory, as an instruction of the processor does. Loops, functions and formulas belong to every high level language.",
      },
    },
    {
      id: "layers",
      title: "Each level hides the one below",
      lines: [
        {
          say: "Put the levels on top of each other. Transistors make gates, and gates make a processor that understands machine language.",
          cue: "tower:transistors,gates,machine",
        },
        {
          say: "Above it stand assembly, the high level language, and the application. Each level hides the details below. That is abstraction.",
          text: "Above it stand assembly, the high level language, and the application. Each level hides the details below. That is **abstraction**.",
          cue: "tower:asm,high,app,hide",
        },
        {
          say: "Which language is the right one? Look at speed, memory and hardware, and also at libraries and at how easy it is to repair.",
          cue: "choose:5",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Machine language: only bits, no translator, and only for one kind of processor.",
          cue: "write:1",
        },
        {
          say: "Assembly: mnemonics, an assembler, and still only one kind of processor.",
          cue: "write:2",
        },
        {
          say: "High level: like English, portable, with a compiler or an interpreter.",
          cue: "write:3",
        },
        {
          say: "Compare them in a table with the same points for each one, and add one line of code for each level.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const value = rand.of([9, 13, 21, 26]);
    const bits = rand.of([3, 4, 5]);
    const count = rand.of([120, 250, 400]);
    const size = rand.of([2, 4]);
    return [
      sort(
        rand,
        "Which level is each line?",
        {
          Machine: ["`10110000 00000101`", "`11101011 00000010`"],
          Assembly: ["`sub ecx, 2`", "`jmp start`"],
          "High level": ["`area = w * h;`", "`while (t < 80)`"],
        },
        "Only bits is machine language. A short word with a register or a place to jump to is assembly. Formulas and loops are high level.",
      ),
      number(
        `The last byte of an instruction is \`${value.toString(2).padStart(8, "0")}\`. It is the number that \`add\` adds. Which decimal number does the assembly line show?`,
        value,
        "",
        `The ones stand for ${[16, 8, 4, 2, 1].filter((one) => value & one).join(" + ")} = ${value}, so the line is \`add eax, ${value}\`.`,
        0.5,
      ),
      number(
        `In every instruction of a processor, ${bits} bits name the register. How many registers can they tell apart?`,
        2 ** bits,
        "registers",
        `Each bit doubles the number of patterns: 2 to the power ${bits} is ${2 ** bits}.`,
        0.5,
      ),
      number(
        `An assembly program has ${count} instructions. On this processor each one takes ${size} bytes. How many bytes of machine code does the assembler make?`,
        count * size,
        "bytes",
        `One line becomes one instruction, so there are ${count} times ${size} bytes = ${count * size} bytes.`,
        0.5,
      ),
      order(
        rand,
        "Put the levels in order. Begin with the one closest to the hardware.",
        [
          "Transistors",
          "Logic gates",
          "Machine language",
          "Assembly language",
          "High level language",
        ],
        "Gates are built from transistors, and the processor from gates. Its bits are machine language, assembly gives them names, and a high level language hides them.",
      ),
      choice(
        rand,
        "Why can the same C program run on a laptop and on a microcontroller?",
        [
          "Each machine has a compiler that translates it",
          "Both processors understand C directly",
          "Both use the same machine code",
          "The assembler changes the processor",
        ],
        "The text stays the same, and the compiler makes different machine code for each processor. That is portability.",
      ),
      choice(
        rand,
        rand.of([
          "What does an assembler do?",
          "What is the work of an assembler?",
        ]),
        [
          "It turns mnemonics into machine code",
          "It turns C into assembly",
          "It runs a program line by line",
          "It joins object files into one program",
        ],
        "C needs a compiler, an interpreter runs line by line, and joining files is the work of the linker.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Compare machine language with assembly language: how easy they are to read, whether they are portable, which translator they need, and how fast they run. Then explain why a program with much logic is harder to write in assembly than in C.",
      guide: [
        [
          1,
          "Machine: only bits. Assembly: short words such as `add` and `mov`, so it is easier to read",
        ],
        [1, "Portable: neither of them. Both belong to one processor family"],
        [
          1,
          "Translator: machine language needs none, assembly needs an assembler. Speed: the same, because one line is one instruction",
        ],
        [
          2,
          "An `if` or a loop is one line of C. In assembly you write comparisons, jumps and moves by yourself, and choose the registers. The program gets long, and a mistake is hard to find",
        ],
      ],
    }),
    () => ({
      ask: "Explain the hierarchy of abstraction of a computer. Which points decide which programming language is right for a project?",
      guide: [
        [
          1,
          "Abstraction: each level hides the details below it, so that you can use it without knowing them",
        ],
        [
          2,
          "The levels in order: transistors, logic gates, machine language, assembly, high level language, application",
        ],
        [
          1,
          "At least three points: speed and memory, access to the hardware, portability, libraries, how easy it is to write and to repair",
        ],
      ],
      figure: {
        label:
          "The levels from the bottom: transistors, logic gates, machine language, assembly language, high level language, application.",
        draw: tower,
      },
    }),
  ],
  past: {
    test: ["9c74b353-75f4-4e83-b9d7-09d707fec8e8"],
    final: [
      "c1d12cf6-08bd-4c19-85ab-2f821b9d8317",
      "870f096b-a4a4-43fb-9c00-4a4fb2852d41",
      "9fb5a4a0-e1c2-4110-a77e-160e7e4c3517",
      "90c6a6a1-a5f6-45dd-8f92-a14ca4acaafa",
      "81a37eb1-2b2c-4c51-9529-cc48d6c0a0af",
      "5a7f3aac-59d8-4153-a267-313d7d516988",
    ],
  },
};
export default lesson;
