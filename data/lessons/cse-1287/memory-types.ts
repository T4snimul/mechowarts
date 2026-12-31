import {
  arrow,
  box,
  circle,
  dot,
  ground,
  line,
  path,
  text,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";

/** Data goes both ways between two boxes. */
const both = (x: number, part: string) => [
  arrow(x + 4, 145, x + 31, 145, { part }),
  arrow(x + 31, 145, x + 4, 145, { part }),
];
/** The memory staircase from the CPU out to main memory. */
const levels = [
  box(10, 100, 92, 90, "CPU", { part: "cpu" }),
  both(102, "l1"),
  box(137, 100, 92, 90, "L1", { part: "l1" }),
  both(229, "l2"),
  box(264, 100, 92, 90, "L2", { part: "l2" }),
  both(356, "l3"),
  box(391, 100, 92, 90, "L3", { part: "l3" }),
  both(483, "main"),
  box(518, 100, 152, 90, ["Main", "memory"], { part: "main" }),
  text(246, 66, "each core", { small: true, part: "l1 l2" }),
  text(437, 66, "shared", { small: true, part: "l3" }),
  arrow(137, 232, 666, 232, { part: "l1 l2 l3 main", tone: "action" }),
  text(400, 268, "larger, slower, cheaper", {
    small: true,
    part: "l1 l2 l3 main",
    tone: "action",
  }),
];

/**
 * A transistor on a wire that runs from left to right at `y`. Its gate goes up
 * to the word line.
 */
const access = (x: number, y: number, top: number, part: string) => [
  path(`M${x - 25} ${y}v-14h50v14`, { part }),
  line(x - 25, y - 26, x + 25, y - 26, { part }),
  line(x, y - 26, x, top, { part: `${part} wl` }),
];

/** A 6-transistor SRAM cell: two inverters in a loop, two access transistors. */
const sram = [
  line(110, 60, 570, 60, { part: "wl" }),
  text(610, 60, "WL", { part: "wl" }),
  line(40, 100, 40, 330, { part: "bl" }),
  line(640, 100, 640, 330, { part: "blb" }),
  text(40, 356, "BL", { part: "bl" }),
  text(636, 356, "BL'", { part: "blb" }),
  line(40, 220, 95, 220, { part: "bl" }),
  access(120, 220, 60, "t1"),
  text(120, 252, "T1", { part: "t1" }),
  line(145, 220, 200, 220, { part: "q" }),
  line(585, 220, 640, 220, { part: "blb" }),
  access(560, 220, 60, "t2"),
  text(560, 252, "T2", { part: "t2" }),
  line(480, 220, 535, 220, { part: "qbar" }),
  // Q goes into inverter 1 and comes out of inverter 2.
  path("M306 160H200V290H308", { part: "q" }),
  dot(200, 220, { part: "q" }),
  path("M374 160H480V290H374", { part: "qbar" }),
  dot(480, 220, { part: "qbar" }),
  path("M306 134V186L360 160z", { part: "inv1" }),
  circle(367, 160, 7, "", { part: "inv1" }),
  text(333, 112, "Inv 1", { part: "inv1" }),
  path("M374 264V316L322 290z", { part: "inv2" }),
  circle(315, 290, 7, "", { part: "inv2" }),
  text(347, 340, "Inv 2", { part: "inv2" }),
  text(228, 220, "Q", { part: "q", tone: "action" }),
  text(448, 220, "Q'", { part: "qbar", tone: "action" }),
];

/** One DRAM cell: one access transistor and one storage capacitor. */
const dram = [
  line(100, 110, 100, 320, { part: "bl" }),
  line(130, 70, 450, 70, { part: "wl" }),
  access(190, 186, 70, "t"),
  text(190, 222, "T", { part: "t" }),
  line(100, 186, 165, 186, { part: "bl" }),
  line(215, 186, 300, 186, { part: "cap" }),
  line(300, 148, 300, 224, { part: "cap", tone: "action" }),
  line(326, 148, 326, 224, { part: "cap", tone: "action" }),
  line(326, 186, 400, 186, { part: "cap" }),
  ground(400, 186, { part: "cap" }),
  text(100, 355, "BL", { part: "bl" }),
  text(500, 70, "WL", { part: "wl" }),
  text(313, 258, "C", { part: "cap", tone: "action" }),
  text(340, 330, "one transistor, one capacitor", {
    small: true,
    part: "cap",
    tone: "action",
  }),
];

const lesson: Lesson = {
  id: "memory-types",
  course: "CSE 1287",
  title: "RAM, ROM and cache",
  topics: ["Different memory types"],
  asked:
    "Almost every final asks 2 to 5 marks: RAM and ROM, volatile and non-volatile memory, why cache is fast and how its three levels work, or the SRAM and DRAM cell. Class tests ask 4 to 6 marks on cache and main memory.",
  recap: "write",
  stages: {
    levels: {
      label:
        "CPU connected to level 1 cache, then level 2, then level 3, then main memory. Each core has its own L1 and L2, and L3 is shared. Every step to the right is larger, slower and cheaper.",
      draw: levels,
    },
    sram: {
      label:
        "A 6-transistor SRAM cell: two inverters in a loop between the nodes Q and Q'. Access transistor T1 joins Q to the bit line BL, and T2 joins Q' to the bit line BL'. The word line WL drives both gates.",
      draw: sram,
    },
    dram: {
      label:
        "One DRAM cell: the word line turns on transistor T so that the bit line can charge or read the capacitor C, which stores one bit as charge.",
      draw: dram,
    },
    kinds: {
      head: ["Type", "Cell", "Main use"],
      rows: [
        ["SRAM", "6 transistors, two inverters", "Cache, no refresh"],
        ["DRAM", "1 transistor, 1 capacitor", "RAM, needs refresh"],
        ["ROM", "Fixed links or floating gate", "Firmware, keeps data"],
        ["Flash", "Floating gate transistor", "SSD, memory card"],
      ],
    },
    rom: {
      points: [
        "Mask ROM: written in the factory, never changed",
        "PROM: blank when made, written once by the user",
        "EPROM: erased with ultraviolet light, then written again",
        "EEPROM: erased and rewritten by electric signals, byte by byte",
        "Flash: a kind of EEPROM, erased in blocks, for SSDs and memory cards",
      ],
    },
    write: {
      steps: [
        "Draw the three-level cache between the CPU and main memory",
        "Say why cache works: data used just now is likely to be used again",
        "Compare SRAM (6 transistors) with DRAM (1, and a capacitor)",
        "Describe ROM types: PROM, EPROM, EEPROM, flash",
        "Volatile forgets without power (RAM), non-volatile keeps (ROM)",
      ],
    },
  },
  scenes: [
    {
      id: "levels",
      title: "Cache between CPU and memory",
      lines: [
        {
          say: "Main memory is large, but it is slow compared with the processor. A cache is a small, fast memory placed beside the CPU.",
          cue: "levels:cpu,main",
        },
        {
          say: "When the CPU asks for a word, it looks in the cache first. If the word is there, that is a hit, and the wait is short.",
          cue: "levels:cpu,l1",
        },
        {
          say: "A modern chip has three cache levels. Level one is the smallest and fastest, and each core has its own.",
          cue: "levels:l1",
        },
        {
          say: "Level two is larger and slower. Level three is the largest and slowest cache, and it is shared by all cores.",
          cue: "levels:l2,l3",
        },
        {
          say: "On a miss, the next level is tried, and main memory comes last. A copy then stays in the cache for the next time.",
          cue: "levels:l2,l3,main",
        },
        {
          say: "Cache works because programs tend to reuse the same data and nearby instructions again and again.",
          cue: "levels",
        },
      ],
      stop: {
        question: "Why does a cache make a program run faster?",
        choices: [
          "It keeps often used data in memory closer and faster than main memory",
          "It increases the size of main memory",
          "It stores data without power so nothing is loaded again",
          "It slows the clock so the memory can keep up",
        ],
        answer: 0,
        because:
          "A hit gives the data in less time than a main memory access. The cache does not add main memory or keep data without power.",
      },
    },
    {
      id: "sram",
      title: "The 6-transistor SRAM cell",
      lines: [
        {
          say: "Static RAM stores one bit in two cross-coupled inverters. The output of each inverter feeds the input of the other.",
          cue: "sram:inv1,inv2",
        },
        {
          say: "That loop keeps one node at a high voltage and the other at a low voltage. Those two nodes are called Q and Q prime.",
          cue: "sram:q,qbar",
        },
        {
          say: "Two access transistors connect the nodes to the bit lines. The word line switches both transistors on for a read or a write.",
          cue: "sram:t1,t2,wl,bl,blb",
          formula: "2 \\times 2 + 2 = 6 \\text{ transistors}",
        },
        {
          say: "Because the inverters hold the state, SRAM needs no refresh. It is fast, but six transistors per bit make it costly, so it is used for cache.",
          cue: "sram:inv1,inv2",
          formula: "",
        },
      ],
      stop: {
        question:
          "A memory uses 1024 SRAM cells. How many transistors does it have?",
        say: "A memory uses one thousand and twenty four static RAM cells. How many transistors does it have?",
        choices: ["6144", "2048", "4096", "1024"],
        answer: 0,
        because:
          "Each cell has 6 transistors, so $1024 \\times 6 = 6144$ transistors.",
      },
    },
    {
      id: "dram",
      title: "DRAM and the memory types",
      lines: [
        {
          say: "Dynamic RAM stores one bit as charge on a tiny capacitor. One transistor connects that capacitor to the bit line when the word line is on.",
          cue: "dram:cap,t",
        },
        {
          say: "The capacitor slowly leaks, so every cell must be refreshed many times a second. That is why it is called dynamic.",
          cue: "dram",
        },
        {
          say: "One transistor and one capacitor per bit are small and cheap. So DRAM is used for main memory, while fast SRAM is used for cache.",
          cue: "kinds:2",
        },
        {
          say: "RAM means random access memory. Any address can be reached directly, in about the same time.",
          cue: "kinds:2",
        },
        {
          say: "A program uses logical addresses. The memory management unit turns each one into a physical address, the real place in RAM.",
          cue: "levels:cpu,main",
        },
      ],
    },
    {
      id: "rom",
      title: "ROM and flash",
      lines: [
        {
          say: "Read only memory, or ROM, keeps its data without power. It holds the first program that a computer runs at startup.",
          cue: "kinds",
        },
        {
          say: "PROM is blank when made and can be written only once. EPROM can be erased with ultraviolet light and used again.",
          cue: "rom:3",
        },
        {
          say: "EEPROM is erased and rewritten by electric signals, even byte by byte. Flash is a kind of EEPROM that is erased in whole blocks, for SSDs and memory cards.",
          cue: "rom:5",
        },
      ],
      stop: {
        question:
          "Which memory can be erased and rewritten electrically, byte by byte?",
        choices: ["EEPROM", "PROM", "EPROM", "DRAM"],
        answer: 0,
        because:
          "PROM can't be erased, EPROM needs ultraviolet light, and DRAM forgets everything without power. EEPROM is erased electrically, one byte at a time.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "For cache, draw the CPU and main memory, with the three cache levels between them, and mark the fastest and the largest.",
          cue: "write:1",
        },
        {
          say: "Say that cache keeps often used data close to the CPU, so most reads are hits.",
          cue: "write:2",
        },
        {
          say: "For RAM, compare SRAM and DRAM: transistors per bit, refresh and use.",
          cue: "write:3",
        },
        {
          say: "For ROM, name PROM, EPROM, EEPROM and flash, with one line on each.",
          cue: "write:4",
        },
        {
          say: "End with volatile memory, which forgets without power, such as RAM. Non-volatile memory keeps its data, such as ROM.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const cells = rand.of([256, 512, 1024]);
    const l1 = rand.of([32, 64, 128]);
    const l3 = rand.of([2, 4, 8]);
    return [
      number(
        `An SRAM array has ${cells} cells. Each cell uses 6 transistors. How many transistors are in the array?`,
        cells * 6,
        "transistors",
        `$6 \\times ${cells} = ${cells * 6}$ transistors.`,
      ),
      number(
        `A cache has ${l1} KB in level 1 and ${l3} MB in level 3. Taking 1 MB as 1024 KB, how many times larger is level 3 than level 1?`,
        (l3 * 1024) / l1,
        "times",
        `Level 3 is $${l3} \\times 1024 = ${l3 * 1024}$ KB. Divide by ${l1}: $${(l3 * 1024) / l1}$ times.`,
      ),
      choice(
        rand,
        "Which memory needs to be refreshed again and again while it holds data?",
        ["DRAM", "SRAM", "ROM", "Flash memory"],
        "A DRAM cell stores its bit as charge on a capacitor, and that charge leaks away, so it must be refreshed.",
      ),
      choice(
        rand,
        "Why is SRAM used for cache instead of DRAM?",
        [
          "SRAM is faster and holds its bit without refresh",
          "SRAM is denser and cheaper per bit",
          "SRAM keeps data after the power is off",
          "SRAM needs only one transistor per bit",
        ],
        "SRAM uses six transistors per cell, so it is expensive and not dense, but it is fast and needs no refresh. Cache needs speed more than density.",
      ),
      sort(
        rand,
        "Volatile or non-volatile?",
        {
          Volatile: ["SRAM cell", "DRAM cell", "CPU register"],
          "Non-volatile": ["Mask ROM", "EEPROM", "Flash memory"],
        },
        "Volatile memory loses its contents without power. ROM, EEPROM and flash keep their data.",
      ),
      order(
        rand,
        "Put these memories in order from fastest to slowest.",
        ["CPU registers", "L1 cache", "L2 cache", "Main memory", "Hard disk"],
        "Registers are fastest, then cache levels in order, then main memory, and secondary storage is slowest.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Why is cache used in a computer? With a diagram, explain how the three-level cache organization works between the CPU and main memory.",
      guide: [
        [
          1,
          "Cache is a small fast memory close to the CPU; it reduces the average time to fetch data and instructions",
        ],
        [1, "Diagram with CPU, L1, L2, L3 and main memory in the right order"],
        [
          1,
          "L1 is smallest and fastest, private to each core; L2 is larger and slower",
        ],
        [
          1,
          "L3 is the largest and slowest cache and is shared by the cores; main memory is outside the cache levels",
        ],
        [
          1,
          "On a cache hit the word comes from cache; on a miss it is fetched from main memory and a copy is kept for later",
        ],
      ],
    }),
    () => ({
      ask: "Draw the block diagram of a 6-transistor SRAM cell. Explain how it stores one bit, why it needs no refresh, and why it is used for cache rather than main memory.",
      guide: [
        [
          1,
          "Diagram with two cross-coupled inverters and two access transistors",
        ],
        [
          1,
          "Word line to the gates of both access transistors; one joins Q to BL, the other joins Q' to BL'",
        ],
        [
          1,
          "Nodes Q and Q' hold opposite voltages, one high and one low, while power is on",
        ],
        [
          1,
          "Each inverter drives the input of the other, so the bit holds itself and no refresh is needed",
        ],
        [
          1,
          "Six transistors per bit make SRAM fast but costly and less dense, so it is used for cache, not main memory",
        ],
      ],
    }),
  ],
  past: {
    test: [
      "9492fecd-89ad-402e-b221-1e45b18669fc",
      "aa8d1078-3713-449c-a598-6c984372ab4a",
    ],
    final: [
      "1795c9ff-9c20-48e7-87a2-185b080ac722",
      "81e720d8-65f5-4668-8ac7-544574c09ac7",
      "842245c7-0411-4420-aaa0-da74f9fc7866",
      "a30e49ab-7098-46c6-969d-d6443d5c308c",
      "4cb73a3b-c770-4d28-82f1-8944765bf408",
      "07fc20d7-da50-4510-8804-7c71ce8b6dd9",
    ],
  },
};
export default lesson;
