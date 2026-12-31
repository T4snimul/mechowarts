import { arrow, box, circle, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";

/** What stands beside the open case while a part is pointed at. */
const named = (part: string, y: number, name: string, job: string) => [
  text(565, y, name, { part, only: true, tone: "action" }),
  text(565, y + 36, job, { part, only: true, small: true }),
];
const CONTROL = { part: "cu", dashed: true } as const;

const lesson: Lesson = {
  id: "lab-computer-parts",
  course: "CSE 1288",
  title: "What is inside a computer, and what it does",
  topics: ["Study of fundamental components of a computer system"],
  asked:
    "The first experiment in the lab manual of the course. You name the parts, write down their jobs, and draw the block diagram. We have no list of the viva, so our questions follow from the manual.",
  recap: "board",
  stages: {
    pc: {
      label:
        "An open computer case. On top left the power supply, below it the disk. On the right the motherboard, with the processor under a fan, three sticks of RAM, a coin battery and three expansion slots.",
      draw: [
        box(14, 6, 420, 398, [], { tone: "soft" }),
        box(34, 28, 124, 96, [], { part: "psu" }),
        circle(96, 76, 32, [], { part: "psu" }),
        path("M158 76H186", { part: "psu" }),
        box(34, 296, 124, 80, "disk", { part: "disk" }),
        path("M158 336H186", { part: "disk", dashed: true }),
        box(186, 28, 230, 354, [], { part: "board" }),
        box(206, 54, 108, 108, [], { part: "cpu" }),
        circle(260, 108, 42, [], { part: "cpu" }),
        path("M260 108L286 82M260 108L286 134M260 108L234 134M260 108L234 82", {
          part: "cpu",
        }),
        [334, 360, 386].map((x) => box(x, 48, 14, 128, [], { part: "ram" })),
        circle(376, 222, 18, [], { part: "battery" }),
        [262, 298, 334].map((y) => box(208, y, 150, 16, [], { part: "slots" })),
        named("board", 40, "motherboard", "joins all parts"),
        named("cpu", 130, "processor", "runs the program"),
        named("ram", 220, "RAM", "holds it for now"),
        named("disk", 310, "disk", "keeps the files"),
        named("psu", 130, "power supply", "12 V, 5 V, 3.3 V"),
        named("battery", 40, "coin battery", "keeps the clock"),
        named("slots", 130, "slots", "for extra cards"),
      ],
    },
    block: {
      label:
        "Block diagram. Data goes from the input unit to the memory, from there to the ALU and back, and to the output unit. Dashed arrows go from the control unit to all other units. ALU and control unit together are the CPU. The disk stands below the memory.",
      draw: [
        box(160, 42, 360, 136, [], { part: "cpu", tone: "soft" }),
        text(340, 66, "CPU", { part: "cpu", tone: "soft" }),
        box(182, 92, 130, 66, "control", { part: "cu" }),
        box(368, 92, 130, 66, "ALU", { part: "alu" }),
        box(250, 246, 180, 62, "memory", { part: "memory" }),
        box(6, 246, 140, 62, "input", { part: "input" }),
        box(534, 246, 140, 62, "output", { part: "output" }),
        box(250, 358, 180, 56, "disk", { part: "store" }),
        arrow(150, 277, 244, 277, { part: "input", tone: "action" }),
        arrow(434, 277, 528, 277, { part: "output", tone: "action" }),
        arrow(388, 242, 388, 164, { part: "alu", tone: "action" }),
        arrow(416, 162, 416, 240, { part: "alu", tone: "action" }),
        arrow(324, 354, 324, 314, { part: "store", tone: "action" }),
        arrow(356, 312, 356, 352, { part: "store", tone: "action" }),
        arrow(312, 125, 362, 125, CONTROL),
        arrow(272, 158, 272, 240, CONTROL),
        path("M182 125H76V240M68 226L76 240L84 226", CONTROL),
        path("M247 92V8H604V240M596 226L604 240L612 226", CONTROL),
      ],
    },
    memory: {
      head: ["Memory", "Holds", "Power off"],
      rows: [
        ["RAM", "the running program", "all is lost"],
        ["ROM", "the start program", "stays"],
        ["Disk, pen drive", "files and programs", "stays"],
      ],
    },
    layers: {
      label:
        "Four layers. On top the user, then application software, then system software, and at the bottom the hardware.",
      draw: [
        [
          ["user", "you"],
          ["application", "editor, your C program"],
          ["system", "Windows, Linux"],
          ["hardware", "what you can touch"],
        ].map(([part, words], i) => [
          box(20, 20 + i * 98, 210, 70, part, { part }),
          text(256, 55 + i * 98, words, { part, at: "start" }),
          i ? arrow(110, 92 + (i - 1) * 98, 110, 114 + (i - 1) * 98) : [],
          i ? arrow(140, 116 + (i - 1) * 98, 140, 94 + (i - 1) * 98) : [],
        ]),
      ],
    },
    board: {
      points: [
        "Point at a part: name, then job",
        "**Diagram:** input, memory, ALU, control, output",
        "Data solid, control dashed",
        "**CPU** = control unit + ALU + registers",
        "RAM forgets, ROM and disk don't",
      ],
    },
  },
  scenes: [
    {
      id: "case",
      title: "Open the case",
      lines: [
        {
          say: "Open the case, and there are only a few parts. Learn each one as a pair: its name and its job.",
          cue: "pc",
        },
        {
          say: "The motherboard is the big plate. Everything is plugged into it, and its thin copper lines carry the data from part to part.",
          cue: "pc:board,slots",
        },
        {
          say: "The processor sits under a fan, because it gets hot. It runs the program, one instruction after another.",
          cue: "pc:cpu",
        },
        {
          say: "The long sticks beside it are the RAM. Here lies everything that the computer works on right now.",
          cue: "pc:ram",
        },
        {
          say: "The disk keeps your files, also without power. It is slower than the RAM, but it has much more room.",
          cue: "pc:disk",
        },
        {
          say: "The power supply makes small direct voltages out of the mains voltage.",
          cue: "pc:psu",
        },
        {
          say: "A coin battery keeps the clock going when the computer is unplugged. Is the date wrong every morning? Then look here.",
          cue: "pc:battery",
        },
      ],
    },
    {
      id: "block",
      title: "Draw how the data goes",
      lines: [
        {
          say: "The manual asks for a block diagram. It shows which way the data goes. Let's follow two plus three.",
          text: "The manual asks for a block diagram. It shows which way the data goes. Let's follow 2 + 3.",
          cue: "block",
        },
        {
          say: "You type it. The keyboard is an input unit, and what you type goes into the memory.",
          cue: "block:input,memory",
        },
        {
          say: "The arithmetic logic unit takes the numbers from there, adds them, and puts the five back.",
          text: "The arithmetic logic unit, the **ALU**, takes the numbers from there, adds them, and puts the 5 back.",
          cue: "block:memory,alu",
        },
        {
          say: "The output unit brings the five to you, on a monitor or a printer.",
          text: "The output unit brings the 5 to you, on a monitor or a printer.",
          cue: "block:memory,output",
        },
        {
          say: "The control unit does no sums. It reads each instruction and tells the others when to act. So its arrows are dashed.",
          cue: "block:cu",
        },
      ],
      stop: {
        question: "Which unit finds out if 5 is greater than 3?",
        say: "Which unit finds out if five is greater than three?",
        choices: [
          "The control unit",
          "The memory",
          "The ALU",
          "The input unit",
        ],
        answer: 2,
        because:
          "Comparing is logic, and the L in ALU stands for logic. The control unit only tells the ALU to do it.",
      },
    },
    {
      id: "memory",
      title: "What forgets, and what stays",
      lines: [
        {
          say: "RAM and ROM are primary memory. The processor reaches them directly.",
          cue: "memory:2",
        },
        {
          say: "RAM is empty after a power cut. ROM keeps the small program that starts the computer.",
          cue: "memory:2",
        },
        {
          say: "Disk, pen drive and memory card are secondary memory. A program on them has to be loaded into the RAM before it can run.",
          cue: "memory:3",
        },
      ],
      stop: {
        question:
          "The power fails before you have saved your report. Why is the new text gone?",
        choices: [
          "A disk forgets without power",
          "It was only in the RAM",
          "The ROM was erased",
          "The coin battery was empty",
        ],
        answer: 1,
        because:
          "What you type lies in the RAM until you save it. Saving copies it to the disk, and there it stays.",
      },
    },
    {
      id: "software",
      title: "Hardware, software and you",
      lines: [
        {
          say: "What you can touch is hardware. The programs are software. The manual counts a third part of the system: the user.",
          cue: "layers:hardware,user",
        },
        {
          say: "System software runs the computer itself: Windows or Linux, and small tools that clean the disk or look for viruses.",
          cue: "layers:system",
        },
        {
          say: "Application software does your work. The C programs that you write in this lab belong here.",
          text: "Application software does your work. The `C` programs that you write in this lab belong here.",
          cue: "layers:application",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "The board points at a part. Say its name, and then in one sentence what it does.",
          cue: "board:1",
        },
        {
          say: "Draw the diagram without looking. Data in solid arrows, control in dashed ones.",
          cue: "board:3",
        },
        {
          say: "Say what is inside the CPU, and which memory forgets.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const drive = rand.of([8, 16, 32, 64]);
    const photo = rand.of([4, 5, 8]);
    const slots = rand.of([2, 3, 4]);
    const stick = rand.of([4, 8, 16]);
    const used = rand.of([2.5, 3.5, 5.5]);
    const [symptom, right, why] = rand.of([
      [
        "After each night without power, the date is wrong. Everything else works.",
        "The coin battery on the motherboard",
        "This battery keeps the clock running while there is no power. It costs little and is changed by hand.",
      ],
      [
        "The computer starts well, but it gets very hot and switches off after some minutes.",
        "The fan on the processor",
        "Without cooling the processor gets too hot, and the computer switches off to protect it.",
      ],
      [
        "You press the button. No fan turns, no light goes on, and the cable is fine.",
        "The power supply",
        "When nothing at all gets power, look first at the part that hands it out.",
      ],
    ] as const);
    return [
      choice(
        rand,
        `${symptom} Which part do you look at first?`,
        [
          right,
          ...[
            "The coin battery on the motherboard",
            "The fan on the processor",
            "The power supply",
            "The disk",
          ].filter((one) => one !== right),
        ],
        why,
      ),
      sort(
        rand,
        "Which way does the data go?",
        {
          "Into the computer": rand
            .mix(["Scanner", "Microphone", "Bar code reader", "Light pen"])
            .slice(0, 3),
          "Out of it": rand
            .mix(["Plotter", "Projector", "Speaker", "Printer"])
            .slice(0, 3),
          Both: ["Touch screen"],
        },
        "Stand inside the computer and ask who talks. A touch screen shows the picture and feels the finger, so it does both.",
      ),
      order(
        rand,
        "In a calculator program you type 4 × 6. Put in order what happens.",
        [
          "The keyboard sends the keys",
          "The numbers are put into the memory",
          "The ALU gets the numbers and multiplies them",
          "The 24 goes back into the memory",
          "The monitor shows 24",
        ],
        "Input, memory, ALU, memory, output. The control unit gives the sign for each of these steps.",
      ),
      sort(
        rand,
        "Primary or secondary memory?",
        {
          Primary: ["RAM", "ROM"],
          Secondary: rand
            .mix(["Hard disk", "Pen drive", "DVD", "Memory card"])
            .slice(0, 3),
        },
        "Primary memory is reached by the processor directly. From the others, a program is loaded into the RAM first.",
      ),
      number(
        `A computer has ${slots} memory slots with a stick of ${stick} GB in each. The running programs use ${used} GB. How many GB of RAM are free?`,
        slots * stick - used,
        "GB",
        `$${slots} \\times ${stick} = ${slots * stick}$ GB are there, and $${slots * stick} - ${used} = ${slots * stick - used}$ GB are free. All that is in them is lost when the power goes.`,
      ),
      number(
        `A photo needs ${photo} MB. How many photos fit on an empty pen drive of ${drive} GB? Count 1 GB as 1000 MB.`,
        (drive * 1000) / photo,
        "photos",
        `The drive has $${drive} \\times 1000 = ${drive * 1000}$ MB, and $${drive * 1000} / ${photo} = ${(drive * 1000) / photo}$.`,
      ),
    ];
  },
  viva: [
    {
      ask: "What is a computer?",
      say: "An electronic machine that takes data, works on it as a program says, shows the result, and can store it.",
    },
    {
      ask: "What are its four basic functions?",
      say: "Input, processing, output and storage.",
    },
    {
      ask: "What is inside the CPU?",
      say: "The arithmetic logic unit, which calculates and compares, the control unit, which directs all the others, and a few very fast registers.",
    },
    {
      ask: "What does the control unit do?",
      say: "It reads each instruction, finds out what it means, and sends signals to the other units. It does no sums itself.",
    },
    {
      ask: "What is the difference between RAM and ROM?",
      say: "RAM can be read and written, and it is empty without power. ROM is mostly only read, and it keeps the program that starts the computer.",
    },
    {
      ask: "Why do we need a disk when we have RAM?",
      say: "RAM loses everything without power, and it is small and expensive. The disk keeps the files and has much more room.",
    },
    {
      ask: "What is the motherboard for?",
      say: "It holds the processor, the memory and the cards, and connects them all.",
    },
    {
      ask: "Name two devices that are input and output at once.",
      say: "A touch screen shows a picture and feels the finger. A network card sends and receives.",
    },
    {
      ask: "What is the difference between system and application software?",
      say: "System software runs the computer, like Windows or Linux. Application software does a job for the user, like a word processor.",
    },
    {
      ask: "What is a peripheral device?",
      say: "A device around the computer that is connected to it, such as a printer, a scanner or a modem.",
    },
  ],
};
export default lesson;
