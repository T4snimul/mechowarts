import { arrow, box, circle, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";

/** CPU, main memory and secondary storage, with data moving by copies. */
const store = [
  box(30, 150, 150, 80, "CPU", { part: "cpu" }),
  arrow(184, 175, 246, 175, { part: "primary" }),
  arrow(246, 205, 184, 205, { part: "primary" }),
  box(250, 135, 170, 110, ["Main", "memory"], { part: "primary" }),
  text(335, 285, "fast and small", {
    small: true,
    part: "primary",
    tone: "action",
  }),
  arrow(424, 175, 476, 175, { part: "secondary" }),
  arrow(476, 205, 424, 205, { part: "secondary" }),
  box(480, 135, 170, 110, ["Hard disk", "CD or DVD", "SSD or tape"], {
    part: "secondary",
  }),
  text(565, 285, "large, permanent", {
    small: true,
    part: "secondary",
    tone: "action",
  }),
];

/** A magnetic platter: spindle, tracks, one sector and the head on its arm. */
const disk = [
  circle(230, 205, 125, "", { part: "platter" }),
  circle(230, 205, 95, "", { part: "track" }),
  circle(230, 205, 65, "", { part: "track" }),
  circle(230, 205, 35, "", { part: "track" }),
  circle(230, 205, 12, "", { part: "spindle" }),
  // One arc of the ring between the radii 65 and 95, from 30 to 60 degrees.
  path(
    "M312.3 252.5A95 95 0 0 1 277.5 287.3L262.5 261.3A65 65 0 0 0 286.3 237.5z",
    { part: "sector", tone: "action", fill: true },
  ),
  path("M302 143L432 98", { part: "track" }),
  text(502, 98, "track", { part: "track" }),
  path("M242 205H432", { part: "spindle" }),
  text(502, 205, "spindle", { part: "spindle" }),
  path("M302 274L432 312", { part: "sector", tone: "action" }),
  text(502, 312, "sector", { part: "sector", tone: "action" }),
  circle(52, 60, 14, "", { part: "head" }),
  path("M62 70L163 162", { part: "head" }),
  box(153, 152, 22, 22, "", { part: "head" }),
  text(140, 40, "head", { part: "head" }),
];

/** A CD or DVD track: pits and lands of different lengths, read by a laser. */
const optical = [
  text(340, 50, "CD or DVD track", { part: "track" }),
  box(50, 150, 580, 90, [], { part: "track" }),
  [
    [90, 46],
    [186, 96],
    [342, 46],
    [418, 76],
    [544, 46],
  ].map(([x, w]) => box(x, 172, w, 46, [], { part: "pit", tone: "action" })),
  text(113, 122, "pit", { small: true, part: "pit", tone: "action" }),
  text(312, 122, "land", { small: true, part: "land" }),
  arrow(567, 306, 567, 224, { part: "laser", tone: "action" }),
  circle(567, 320, 14, "", { part: "laser", tone: "action" }),
  text(630, 322, "laser", { small: true, part: "laser", tone: "action" }),
];

const lesson: Lesson = {
  id: "storage-devices",
  course: "CSE 1287",
  title: "Primary and secondary storage",
  topics: ["Primary and secondary storage devices"],
  asked:
    "Two finals asked 5 marks on how a hard disk and a CD or DVD store data, and others ask 2 to 4 marks comparing primary and secondary memory. A class test asked 6 marks on primary memory and that difference.",
  recap: "write",
  stages: {
    path: {
      label:
        "CPU connected directly to main memory, which is fast and small. Main memory connects to secondary storage, which is large and keeps data without power.",
      draw: store,
    },
    disk: {
      label:
        "A magnetic disk platter with circular tracks around a spindle. One short arc of a track is marked as a sector, and a head on an arm reaches over a track.",
      draw: disk,
    },
    optical: {
      label:
        "A track on an optical disc, made of pits and lands. A laser shines on the track and reads the reflected light.",
      draw: optical,
    },
    table: {
      head: ["", "Primary memory", "Secondary storage"],
      rows: [
        ["Reached by", "CPU directly", "Input and output"],
        ["Speed", "Very fast", "Much slower"],
        ["Size", "Small", "Very large"],
        ["Cost per byte", "High", "Low"],
        ["Power off", "RAM loses data", "Keeps the data"],
      ],
    },
    write: {
      steps: [
        "Define primary memory and give RAM as the main example",
        "Define secondary storage and name a disk and an SSD",
        "Compare speed, cost, size and what happens when power is off",
        "For a hard disk, draw platter, track, sector, spindle and head",
        "For a CD or DVD, explain pits and lands read by a laser",
      ],
    },
  },
  scenes: [
    {
      id: "path",
      title: "Close and far memory",
      lines: [
        {
          say: "The processor needs its instructions and data at once, so it works from main memory. We call that primary memory.",
          cue: "path:cpu,primary",
        },
        {
          say: "Primary memory is very fast and sits close to the CPU. RAM is the usual main memory, and it loses its contents when power goes.",
          cue: "path:primary",
        },
        {
          say: "Secondary storage is far larger and cheaper, but much slower. A hard disk, an optical disc, an SSD and tape all belong here.",
          cue: "path:secondary",
        },
        {
          say: "The CPU cannot run a program from a disk directly. The program is copied into main memory first.",
          cue: "path:primary,secondary",
        },
        {
          say: "So the two kinds of memory work as a team: small and fast near the CPU, large and permanent for keeping files.",
          cue: "table",
        },
      ],
      stop: {
        question:
          "Which pair correctly describes primary and secondary storage?",
        choices: [
          "Primary is faster and costlier per byte; secondary is larger and keeps data without power",
          "Primary is larger and cheaper; secondary is faster and smaller",
          "Primary keeps data without power; secondary loses data when power is off",
          "Both are read directly by the ALU at the same speed",
        ],
        answer: 0,
        because:
          "Primary memory sits next to the CPU and is fast and costly. Secondary storage is slower, bigger, cheaper per byte and non-volatile.",
      },
    },
    {
      id: "disk",
      title: "The magnetic disk",
      lines: [
        {
          say: "A hard disk stores bits as magnetised spots on round platters. The platters turn on one spindle.",
          cue: "disk:platter,spindle",
        },
        {
          say: "Data is written on circles called tracks. Each track is cut into small arcs called sectors, and a stack of tracks is a cylinder.",
          cue: "disk:track,sector",
        },
        {
          say: "To read a sector, the head first moves to its track. Then the disk turns until the sector arrives, and the data is transferred.",
          cue: "disk:head,sector",
        },
        {
          say: "Those three waits are the seek time, the rotational delay and the transfer time. Together they make up the access time.",
          cue: "disk",
        },
      ],
      stop: {
        question:
          "A disk turns at 6000 revolutions per minute. What is its average rotational delay?",
        say: "A disk turns at six thousand revolutions per minute. What is its average rotational delay?",
        choices: ["5 ms", "10 ms", "2.5 ms", "20 ms"],
        answer: 0,
        because:
          "One turn takes $60/6000 = 0.01$ s $= 10$ ms. On average the sector is half a turn away, so the wait is 5 ms.",
      },
    },
    {
      id: "optical",
      title: "Optical discs and flash",
      lines: [
        {
          say: "A CD or DVD stores data along one long spiral track. Along it lie pits and flat lands.",
          cue: "optical:track,pit",
        },
        {
          say: "A laser beam shines onto the track. The change between a pit and a land changes the reflected light, and that gives the bits.",
          cue: "optical:laser,pit,land",
        },
        {
          say: "A CD holds about seven hundred megabytes. A DVD with one layer holds about four point seven gigabytes.",
          cue: "optical:track",
        },
        {
          say: "An SSD uses flash memory with no moving parts, so it is faster than a disk. Magnetic tape is cheap and large, but it is read in order.",
          cue: "optical",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "For a comparison, write what each memory is and which one the CPU uses directly.",
          cue: "write:1",
        },
        {
          say: "Then give one example of each: RAM for primary, a hard disk or SSD for secondary.",
          cue: "write:2",
        },
        {
          say: "Add a short table for speed, cost, size and whether power removes the data.",
          cue: "table",
        },
        {
          say: "For a hard disk, draw the platter and label track, sector and spindle. Say how the head reaches a sector.",
          cue: "write:4",
        },
        {
          say: "For a CD or DVD, say that a laser reads pits and lands along a spiral track, and the reflection carries the data.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const rpm = rand.of([3600, 5400, 7200]);
    const sectors = rand.of([4, 8, 16, 32]);
    return [
      number(
        `A hard disk turns at ${rpm} revolutions per minute. How many revolutions does it make in one second?`,
        rpm / 60,
        "rev/s",
        `Divide by 60 seconds in a minute: $${rpm} / 60 = ${rpm / 60}$ revolutions per second.`,
      ),
      number(
        `One sector holds 512 bytes. How many kilobytes do ${sectors} sectors hold, taking 1 KB as 1024 bytes?`,
        (sectors * 512) / 1024,
        "KB",
        `Total bytes $= ${sectors} \\times 512 = ${sectors * 512}$. Divide by 1024: $${(sectors * 512) / 1024}$ KB.`,
      ),
      choice(
        rand,
        "Which memory keeps its data after the power is switched off?",
        [
          "A solid state drive",
          "A DRAM module",
          "The CPU register file",
          "The L1 cache",
        ],
        "Flash memory in an SSD is non-volatile. DRAM, registers and cache need power and lose their contents.",
      ),
      choice(
        rand,
        "Why is main memory not replaced by secondary storage?",
        [
          "Secondary storage is much slower and is not read directly by the CPU",
          "Secondary storage holds much less data than main memory",
          "Secondary storage is volatile and loses data quickly",
          "Secondary storage cannot store programs",
        ],
        "A disk is tens of thousands of times slower than main memory. Programs are copied to RAM before the CPU runs them.",
      ),
      sort(
        rand,
        "Primary or secondary?",
        {
          Primary: ["RAM module", "CPU register", "ROM chip"],
          Secondary: ["Hard disk", "CD-RW disc", "Magnetic tape"],
        },
        "Primary memory is directly reached by the CPU and is fast; secondary storage keeps data and is reached through input and output.",
      ),
      order(
        rand,
        "Put the steps to read one sector from a hard disk in order.",
        [
          "Move the head to the right track",
          "Wait while the platter brings the sector under the head",
          "Read the bytes of the sector as it passes",
          "Send the data to main memory",
        ],
        "The waits are seek time, rotational delay and transfer time, in that order.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "What is primary memory? Explain why RAM is used as main memory, and give four differences between primary memory and secondary storage.",
      guide: [
        [
          1,
          "Primary memory is the fast memory connected directly to the CPU and holds the running program and its data",
        ],
        [
          1,
          "RAM is fast and randomly accessible in the same time for any address, so the CPU can fetch instructions and data quickly",
        ],
        [
          1,
          "Speed: primary is much faster; secondary is slower because it is reached through input and output",
        ],
        [
          1,
          "Cost and size: primary is costly per byte and small; secondary is cheap per byte and very large",
        ],
        [
          1,
          "Volatility: RAM loses data when power is off; secondary storage such as a disk or SSD keeps it",
        ],
      ],
    }),
    () => ({
      ask: "Describe how data is stored on (i) a hard disk drive and (ii) a CD or DVD. In each case explain how the stored data is read.",
      guide: [
        [
          1,
          "Hard disk: magnetic platters turning on a spindle, coated with magnetic material",
        ],
        [
          1,
          "Bits are magnetised spots along circular tracks, with tracks cut into sectors",
        ],
        [
          1,
          "A read head moves to the track and waits for the sector; seek time, rotational delay and transfer time make the access time",
        ],
        [
          1,
          "Optical disc: one spiral track of pits and lands, read by a laser beam from the reflective layer",
        ],
        [
          1,
          "The reflected light is different for a pit and a land; a detector turns that change into bits",
        ],
      ],
    }),
  ],
  past: {
    test: ["9492fecd-89ad-402e-b221-1e45b18669fc"],
    final: [
      "cceacfb1-bbc5-43bc-9e27-37d09681d492",
      "07fc20d7-da50-4510-8804-7c71ce8b6dd9",
      "4cb73a3b-c770-4d28-82f1-8944765bf408",
      "a30e49ab-7098-46c6-969d-d6443d5c308c",
      "ebf33d5e-0f19-4e88-94e0-073071ba5208",
    ],
  },
};
export default lesson;
