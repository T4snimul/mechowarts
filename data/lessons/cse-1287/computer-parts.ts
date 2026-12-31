import { arrow, box, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";

/** The block diagram: input and output on the left, CPU and memory in the middle. */
const block = [
  box(20, 108, 140, 70, "Input", { part: "input" }),
  arrow(160, 143, 224, 143, { part: "input" }),
  box(230, 36, 220, 204, [], { part: "cpu" }),
  text(340, 60, "CPU", { part: "cpu" }),
  box(244, 82, 92, 54, "ALU", { part: "alu" }),
  box(344, 82, 92, 54, "CU", { part: "cu" }),
  box(244, 158, 192, 54, "Registers", { part: "reg" }),
  box(495, 60, 170, 70, ["Main", "memory"], { part: "memory" }),
  arrow(452, 86, 491, 86, { part: "memory" }),
  arrow(491, 104, 452, 104, { part: "memory" }),
  box(495, 186, 170, 68, ["Secondary", "storage"], { part: "storage" }),
  arrow(568, 134, 568, 182, { part: "storage" }),
  arrow(592, 182, 592, 134, { part: "storage" }),
  box(20, 290, 140, 70, "Output", { part: "output" }),
  path("M300 240V325H190", { part: "output" }),
  arrow(192, 325, 164, 325, { part: "output" }),
];

const lesson: Lesson = {
  id: "computer-parts",
  course: "CSE 1287",
  title: "The parts of a computer",
  topics: ["Main parts like I/O devices", "Memory unit and CPU"],
  asked:
    "Most finals ask it for 3 to 5 marks: the block diagram with its parts, or what happens after the power button is pressed. Class tests ask 4 to 6 marks on the characteristics, the CPU, cores and registers.",
  recap: "write",
  stages: {
    block: {
      label:
        "Block diagram of a computer: input devices feed the CPU and memory unit; the CPU holds the ALU, control unit and registers; results go to output devices; secondary storage keeps files.",
      draw: block,
    },
    table: {
      head: ["Part", "Job"],
      rows: [
        ["Input", "Brings data and instructions in"],
        ["Output", "Takes results out"],
        ["Memory", "Holds the running program and data"],
        ["CPU", "Fetches, decodes and runs instructions"],
        ["Secondary storage", "Keeps files when power is off"],
      ],
    },
    traits: {
      points: [
        "Speed: billions of steps in a second",
        "Accuracy: the same input gives the same result",
        "Diligence: it never gets tired or bored",
        "Storage: it keeps huge amounts of data",
        "Versatility: a new program gives it a new job",
        "No thinking of its own: it only follows instructions",
      ],
    },
    start: {
      steps: [
        "The power supply gives steady voltages",
        "The CPU runs the BIOS from a ROM chip",
        "The BIOS tests the parts: power on self test (POST)",
        "The BIOS loads the boot loader from the disk",
        "The boot loader copies the OS into RAM",
        "The OS takes over and shows its screen",
      ],
    },
    write: {
      steps: [
        "Draw four blocks: input, CPU, memory unit, output",
        "Inside the CPU draw ALU, control unit and registers",
        "Explain input and output devices with two examples each",
        "Explain memory: main memory now, secondary storage later",
        "Say how the CPU fetches, decodes and executes",
        "Power button: give the steps in order",
      ],
    },
  },
  scenes: [
    {
      id: "block",
      title: "One picture of a computer",
      lines: [
        {
          say: "Every computer, from a phone to a server, does the same four jobs. Draw them as four blocks.",
          cue: "block",
        },
        {
          say: "Input devices bring data and instructions in. A keyboard, a mouse or a sensor sends signals to the processor.",
          cue: "block:input",
          formula: "",
        },
        {
          say: "The central processing unit is the brain. It works with the memory unit to run the program.",
          cue: "block:cpu,memory",
        },
        {
          say: "Output devices take results out. A screen, a printer or a motor shows what the computer has done.",
          cue: "block:output",
        },
        {
          say: "Secondary storage keeps files for later, because main memory loses its contents when the power goes off.",
          cue: "block:storage",
        },
      ],
      stop: {
        question: "Which unit carries out arithmetic and logic operations?",
        choices: ["ALU", "Control unit", "Main memory", "Input unit"],
        answer: 0,
        because:
          "The arithmetic logic unit does sums, comparisons and logic. The control unit only directs the other parts.",
      },
    },
    {
      id: "units",
      title: "Input, output and memory",
      lines: [
        {
          say: "Input and output devices are the links between the computer and the outside world.",
          cue: "table:2",
        },
        {
          say: "The memory unit holds the program and the data that the computer is using right now.",
          cue: "table:3",
        },
        {
          say: "Before a program can run, its instructions and data must be copied from the disk into main memory.",
          cue: "table:5",
        },
        {
          say: "Exams also ask for the characteristics of a computer: speed, accuracy, storage, many uses, and that it never gets tired.",
          cue: "traits:5",
        },
        {
          say: "Its weakness is that it can't think. It only follows the instructions that a person has written.",
          cue: "traits",
        },
      ],
      stop: {
        question:
          "A program is saved on a hard disk. Where must it be before the CPU can run it?",
        choices: [
          "In main memory",
          "On the hard disk itself",
          "In the output device",
          "In a keyboard buffer",
        ],
        answer: 0,
        because:
          "The CPU reads instructions from main memory. A copy of the program is loaded there first.",
      },
    },
    {
      id: "cpu",
      title: "Inside the CPU",
      lines: [
        {
          say: "Inside the processor, the control unit directs traffic. It fetches each instruction and decodes what it means.",
          cue: "block:cu",
          formula: "",
        },
        {
          say: "The arithmetic logic unit does sums, comparisons and logic on whole numbers. A floating point unit does the same for numbers with a decimal point.",
          text: "The arithmetic logic unit (ALU) does sums, comparisons and logic on whole numbers. A floating point unit (FPU) works on numbers with a decimal point.",
          cue: "block:alu",
        },
        {
          say: "Registers are tiny, very fast pockets that hold the operands and results being worked on now.",
          cue: "block:reg",
        },
        {
          say: "A core is one complete processor inside the chip. A modern chip has several cores, and a clock sets their pace.",
          cue: "block:cpu",
        },
        {
          say: "The processor repeats a simple cycle: fetch an instruction, decode it, execute it, and store the result.",
          cue: "block:cpu,alu,cu,reg",
        },
      ],
      stop: {
        question:
          "A chip has 4 cores, each running at 3 GHz. How many billion cycles per second can all cores make together?",
        say: "A chip has four cores, each running at three gigahertz. How many billion cycles per second can all the cores make together?",
        choices: ["12", "7", "3", "4"],
        answer: 0,
        because:
          "Each core makes 3 billion cycles in a second. Four cores make $4 \\times 3 = 12$ billion cycles.",
      },
    },
    {
      id: "start",
      title: "When you press the power button",
      lines: [
        {
          say: "Press the power button, and the power supply gives steady voltages to all the parts. The CPU starts, but main memory is still empty.",
          cue: "start:1",
        },
        {
          say: "So the first program comes from a ROM chip, which keeps its contents without power. This program is called the BIOS.",
          cue: "start:2",
        },
        {
          say: "The BIOS tests the memory, the keyboard and the other parts. This is the power on self test.",
          cue: "start:3",
        },
        {
          say: "Then it finds the startup disk and loads a small program from it, the boot loader.",
          cue: "start:4",
        },
        {
          say: "The boot loader copies the operating system into main memory. The operating system takes over and shows its screen.",
          cue: "start:6",
        },
      ],
      stop: {
        question: "Why does the first program at startup come from a ROM chip?",
        choices: [
          "Main memory is empty after a power cut, and ROM is not",
          "ROM is faster than main memory",
          "The CPU can never read from main memory",
          "The operating system is too large for a disk",
        ],
        answer: 0,
        because:
          "RAM loses everything without power, so it has nothing to run yet. ROM keeps the BIOS all the time.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "In an exam, draw the block diagram first. Four blocks and clean arrows earn their marks.",
          cue: "write:1",
        },
        {
          say: "Open the CPU and show the arithmetic logic unit, the control unit and the registers.",
          cue: "write:2",
        },
        {
          say: "Explain input and output devices, and give two examples of each.",
          cue: "write:3",
        },
        {
          say: "Explain memory in two levels: main memory for now, secondary storage for later.",
          cue: "write:4",
        },
        {
          say: "Then say how the CPU fetches, decodes and executes an instruction.",
          cue: "write:5",
        },
        {
          say: "For the power button, give the steps in order: power, BIOS, self test, boot loader, operating system.",
          cue: "write:6",
        },
      ],
    },
  ],
  practice: (rand) => {
    const cores = rand.of([2, 4, 6, 8]);
    const ghz = rand.of([2, 3, 4]);
    const word = rand.of([16, 32, 64]);
    return [
      number(
        `A processor has ${cores} cores, each running at ${ghz} GHz. How many billion clock cycles can all the cores make in one second?`,
        cores * ghz,
        "billion cycles/s",
        `Each core makes ${ghz} billion cycles in a second, so the total is $${cores} \\times ${ghz} = ${cores * ghz}$.`,
      ),
      number(
        `A computer has a ${word}-bit word. How many bytes are in one word?`,
        word / 8,
        "bytes",
        `One byte is 8 bits, so $${word} / 8 = ${word / 8}$ bytes.`,
      ),
      choice(
        rand,
        "Why does a computer need input devices?",
        [
          "To bring data and instructions into the computer",
          "To show the results of a program",
          "To store files when the power is off",
          "To do arithmetic on the data",
        ],
        "Input devices turn outside information into signals that the computer can store and process.",
      ),
      choice(
        rand,
        "Which part decodes an instruction and sends control signals to the other units?",
        [
          "The control unit",
          "The arithmetic logic unit",
          "Main memory",
          "An input device",
        ],
        "The control unit fetches and decodes each instruction, then directs the other parts to carry it out.",
      ),
      sort(
        rand,
        "Put each part in its main group.",
        {
          Input: ["Keyboard", "Scanner", "Microphone"],
          Output: ["Printer", "Speaker", "Monitor"],
          Memory: ["RAM chip", "ROM chip", "Cache"],
        },
        "Input devices bring data in, output devices send results out, and memory holds data or instructions.",
      ),
      order(
        rand,
        "Put the steps of the processor cycle in order.",
        [
          "Fetch the instruction from memory",
          "Decode what the instruction means",
          "Execute the instruction",
          "Store the result in a register or memory",
        ],
        "The control unit fetches and decodes, the ALU or another unit executes, and only then is there a result to store.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Draw the block diagram of a computer. Explain the job of the memory unit, the ALU, the control unit and the input and output devices.",
      guide: [
        [
          1,
          "Block diagram with input, CPU (ALU, control unit, registers), memory unit and output",
        ],
        [
          1,
          "Input devices bring data and instructions in; output devices present results, with examples",
        ],
        [
          1,
          "Main memory holds the running program and data; secondary storage keeps files when power is off",
        ],
        [
          1,
          "The ALU performs arithmetic and logic; the control unit fetches, decodes and directs execution",
        ],
        [1, "Registers hold operands and results close to the ALU"],
      ],
    }),
    () => ({
      ask: "A computer is switched off. Explain, step by step, what happens from the moment its power button is pressed until the operating system is ready to use.",
      guide: [
        [
          1,
          "The power supply gives steady voltages to the parts, and the CPU starts",
        ],
        [
          1,
          "RAM is empty, so the CPU runs the BIOS (UEFI in newer computers) from a ROM or flash chip",
        ],
        [
          1,
          "Power on self test: the BIOS checks the memory, keyboard, display and other parts, and reports a fault",
        ],
        [
          1,
          "The BIOS finds the startup disk and loads the boot loader from it into RAM",
        ],
        [
          1,
          "The boot loader copies the operating system into RAM, which takes over, loads its drivers and shows the login screen or desktop",
        ],
      ],
    }),
  ],
  past: {
    test: [
      "86000caa-cd3d-4536-a6f9-405a96680b5a",
      "efbe534c-62c1-4ad4-9496-fef272f54aee",
      "52cbb801-3a1b-4515-b1ba-66adf9cafdc6",
      "aa8d1078-3713-449c-a598-6c984372ab4a",
    ],
    final: [
      "e0aa9e3b-18bd-44ac-890b-289bc9b8e1c3",
      "e724bb95-878f-4f82-9482-5ad0b711be53",
      "1b34bcb4-2652-40cc-855f-cf231ffdb2f5",
      "1cf0b60e-be26-441e-beb2-341b8458ab64",
      "5e1abe13-efe4-4992-bffd-8d2e0feadb5f",
    ],
  },
};
export default lesson;
