import { box, circle, dot, line, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { places } from "./parts-cse1287-b";

/** From the hardware in the middle to the programs outside. */
const rings: Draw = [
  circle(340, 205, 64, [], { part: "hardware" }),
  text(340, 205, "hardware", { part: "hardware", small: true }),
  circle(340, 205, 106, [], { part: "kernel", tone: "action" }),
  text(340, 121, "kernel", { part: "kernel", tone: "action" }),
  circle(340, 205, 148, [], { part: "shell" }),
  text(340, 79, "shell", { part: "shell" }),
  circle(340, 205, 206, [], { part: "programs" }),
  text(340, 31, "programs", { part: "programs" }),
];

const rights = (signs: string): Draw => [
  places(40, 150, signs.slice(0, 3), { part: "owner" }, 60),
  places(250, 150, signs.slice(3, 6), { part: "group" }, 60),
  places(460, 150, signs.slice(6), { part: "others" }, 60),
  text(130, 240, "owner", { part: "owner" }),
  text(340, 240, "group", { part: "group" }),
  text(550, 240, "others", { part: "others" }),
];

const lesson: Lesson = {
  id: "unix-linux",
  course: "CSE 1287",
  title: "UNIX and Linux",
  topics: ["Linux", "UNIX operating systems"],
  asked:
    "Three finals: a short note on Linux, 2 marks for why it is a good choice, and 4 marks for comparing DOS, Linux, Windows and UNIX. No class test so far.",
  recap: "write",
  stages: {
    time: {
      label:
        "A line of time with four points. 1969: UNIX at Bell Labs. 1973: written again in C. 1991: Linux. 2001: the system of the Mac is built on UNIX.",
      draw: [
        line(30, 200, 650, 200),
        [
          ["1969", "UNIX", "unix"],
          ["1973", "in C", "c"],
          ["1991", "Linux", "linux"],
          ["2001", "Mac", "mac"],
        ].map(([year, name, part], i) => [
          dot(90 + i * 165, 200, { part, tone: "action" }),
          text(90 + i * 165, 154, year, { part, tone: "action" }),
          text(90 + i * 165, 248, name, { part }),
        ]),
      ],
    },
    rings: {
      label:
        "Four rings. The hardware is in the middle, the kernel around it, then the shell, and the programs outside.",
      draw: rings,
    },
    tree: {
      label:
        "The tree of folders. At the top is the root, a slash. Below it are bin, home and etc. Below home are the folders of two users, nadia and rafi. In the one of nadia lies the file arm.c.",
      draw: [
        box(300, 14, 80, 56, "/", { part: "root", tone: "action" }),
        [
          ["bin", 120],
          ["home", 340],
          ["etc", 560],
        ].map(([name, x]) => [
          line(340, 70, Number(x), 122, {
            part: name === "home" ? "way" : "rest",
          }),
          box(Number(x) - 65, 124, 130, 56, String(name), {
            part: name === "home" ? "way" : "rest",
          }),
        ]),
        line(340, 180, 220, 232, { part: "way" }),
        box(150, 234, 140, 56, "nadia", { part: "way" }),
        line(340, 180, 460, 232, { part: "rest" }),
        box(390, 234, 140, 56, "rafi", { part: "rest" }),
        line(220, 290, 220, 342, { part: "way" }),
        box(150, 344, 140, 56, "arm.c", { part: "way" }),
      ],
    },
    commands: {
      head: ["Command", "What it does"],
      rows: [
        ["`ls`", "lists the files of a folder"],
        ["`cd home`", "goes into a folder"],
        ["`mkdir lab`", "makes a new folder"],
        ["`cp a.c b.c`", "copies a file"],
        ["`rm b.c`", "removes a file"],
        ["`chmod`", "changes the rights of a file"],
      ],
    },
    rights: {
      label:
        "Nine places in three groups: r w x for the owner, r - x for the group, and three dashes for all others.",
      draw: rights("rwxr-x---"),
    },
    why: {
      points: [
        "Free, and everybody may read and change the source",
        "Many users and many programs at the same time",
        "Stable: servers run for months without a restart",
        "Safe: rights for every file, and few viruses",
        "Small computers too, such as the one in a robot",
      ],
    },
    but: {
      points: [
        "Commands take time to learn",
        "Some programs, such as many CAD systems, are not made for it",
        "New hardware sometimes has no driver yet",
      ],
    },
    compare: {
      head: ["", "Interface", "Tasks", "Security"],
      rows: [
        ["DOS", "commands", "one", "almost none"],
        ["Windows", "windows, mouse", "many", "many viruses"],
        ["Linux", "both", "many", "few viruses"],
        ["UNIX", "mostly commands", "many", "rights"],
      ],
    },
    write: {
      steps: [
        "UNIX: Bell Labs, 1969, many users, many programs, written in C",
        "Draw hardware, kernel, shell, programs",
        "Kernel: shares the hardware. Shell: reads the commands",
        "Linux: Linus Torvalds, 1991, works like UNIX, free source",
        "Why Linux: free, stable, safe, portable",
      ],
    },
  },
  scenes: [
    {
      id: "unix",
      title: "One system for many users",
      lines: [
        {
          say: "Around nineteen seventy, one computer was as expensive as a house. So many people had to work on it at the same time.",
          text: "Around 1970, one computer was as expensive as a house. So many people had to work on it at the same time.",
          cue: "time:unix",
        },
        {
          say: "Ken Thompson and Dennis Ritchie made a system for that at Bell Labs: UNIX. It serves many users, and runs many programs at once.",
          cue: "time:unix",
        },
        {
          say: "In nineteen seventy three they wrote it again in C. Until then, a system was written in assembly, for one machine only.",
          text: "In 1973 they wrote it again in C. Until then, a system was written in assembly, for one machine only.",
          cue: "time:c",
        },
        {
          say: "So UNIX could move to other computers. It is portable, and many systems of today come from its ideas.",
          cue: "time:c,linux,mac",
        },
      ],
    },
    {
      id: "inside",
      title: "Kernel, shell, programs",
      lines: [
        {
          say: "In the middle is the hardware. Around it lies the kernel. It shares the processor, the memory and the devices.",
          text: "In the middle is the hardware. Around it lies the **kernel**. It shares the processor, the memory and the devices.",
          cue: "rings:hardware,kernel",
        },
        {
          say: "The shell reads the commands that you type, and asks the kernel to do them. Outside are the programs.",
          text: "The **shell** reads the commands that you type, and asks the kernel to do them. Outside are the programs.",
          cue: "rings:shell,programs",
        },
        {
          say: "All files hang in one tree. It begins at the root, which is written as a slash. Every user has a folder there.",
          cue: "tree:root,way",
          formula: "\\texttt{/home/nadia/arm.c}",
        },
        {
          say: "The commands are short. For example, l s lists the files, and c p copies one.",
          text: "The commands are short. For example, `ls` lists the files, and `cp` copies one.",
          cue: "commands:6",
          formula: "",
        },
        {
          say: "Each file knows who may do what: read, write, and run it as a program. Here the owner may do all three.",
          text: "Each file knows who may do what: read `r`, write `w`, and run it as a program `x`. Here the owner may do all three.",
          cue: "rights:owner",
        },
        {
          say: "The group may read it and run it, but not change it. All others get nothing.",
          cue: "rights:group,others",
        },
      ],
      stop: {
        question:
          "A file has the rights `rwxr--r--`. What may somebody do who is neither owner nor in the group?",
        say: "Look at the rights of this file. What may somebody do who is neither the owner nor in the group?",
        choices: [
          "Everything",
          "Read it and run it",
          "Only read it",
          "Nothing",
        ],
        answer: 2,
        because:
          "The last three places belong to all others. There is `r--`, so they may read, and nothing more.",
      },
    },
    {
      id: "linux",
      title: "Linux: free for everybody",
      lines: [
        {
          say: "UNIX cost a lot of money. In nineteen ninety one, a student in Finland, Linus Torvalds, wrote a new kernel that works like it.",
          text: "UNIX cost a lot of money. In 1991, a student in Finland, Linus Torvalds, wrote a new kernel that works like it.",
          cue: "time:linux",
        },
        {
          say: "He gave it away with its source code, and people all over the world improve it. That is Linux.",
          text: "He gave it away with its source code, and people all over the world improve it. That is **Linux**.",
          cue: "why:1",
        },
        {
          say: "The kernel together with tools and programs is a distribution, such as Ubuntu or Fedora.",
          cue: "rings:kernel,shell,programs",
        },
        {
          say: "Why choose it? It is free, stable and safe, and it runs on a big server just like on the small computer in a robot.",
          cue: "why:5",
        },
        {
          say: "But the commands take time to learn, and some programs for engineers run only on Windows.",
          cue: "but:3",
        },
      ],
      stop: {
        question: "How is Linux related to UNIX?",
        choices: [
          "It works like UNIX, but its code is new",
          "It is the old UNIX with a new name",
          "It is a program that runs inside UNIX",
          "It is the shell of UNIX",
        ],
        answer: 0,
        because:
          "Torvalds wrote his own kernel and followed the ideas of UNIX. That is why it can be free, and why the same commands work.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "For UNIX, say where it comes from, and draw the four rings with their names.",
          cue: "write:3",
        },
        {
          say: "For Linux, name Linus Torvalds and the free source, and give three or four reasons.",
          cue: "write:5",
        },
        {
          say: "To compare systems, make a table with the points of the question, such as the interface, multitasking and security.",
          cue: "compare:4",
        },
      ],
    },
  ],
  practice: (rand) => {
    const mode = rand.of(["rwxr-xr--", "rw-rw-r--", "rwxr-x---", "rw-r-----"]);
    const allowed = [...mode].filter((one) => one !== "-").length;
    const user = rand.of(["karim", "mitu", "tania"]);
    const file = rand.of(["pump.c", "gear.c"]);
    const [users, each] = rand.of([
      [12, 3],
      [15, 4],
      [8, 5],
    ]);
    return [
      order(
        rand,
        "Put the parts of UNIX in order, from the middle to the outside.",
        ["Hardware", "Kernel", "Shell", "Programs of the users"],
        "Only the kernel touches the hardware. The shell asks the kernel, and users work with the shell and with programs.",
      ),
      number(
        `A file has the rights \`${mode}\`. The nine places are for owner, group and others. How many things are allowed in total?`,
        allowed,
        "",
        `Each letter is something allowed, and each dash something refused. \`${mode}\` has ${allowed} letters.`,
        0.5,
      ),
      sort(
        rand,
        "Kernel or shell?",
        {
          Kernel: [
            "Gives a program its turn on the processor",
            "Contains the driver of a disk",
            "Shares out the memory",
          ],
          Shell: [
            "Reads the line `cp a.c b.c`",
            "Shows a sign that it waits for a command",
          ],
        },
        "The shell is the part that talks to you. The kernel is the part that talks to the hardware.",
      ),
      choice(
        rand,
        `The file \`${file}\` lies in the folder of the user ${user}. What is its full path?`,
        [
          `\`/home/${user}/${file}\``,
          `\`C:\\home\\${user}\\${file}\``,
          `\`/${file}/${user}/home\``,
          `\`home/${file}\``,
        ],
        "A full path starts at the root, the first slash. Then come the folders from the top down, and the file at the end.",
      ),
      choice(
        rand,
        "Why did UNIX spread to so many kinds of computers?",
        [
          "It was written in C, so only a compiler was needed",
          "It was written in the machine code of all of them",
          "It works without a kernel",
          "It allows only one user, so it is small",
        ],
        "A program in assembly belongs to one processor. C can be compiled for each new one, and only a small part has to be written again.",
      ),
      choice(
        rand,
        `Nadia sits in the folder \`lab\` and wants to see which files are there. What does she type?`,
        ["`ls`", "`cd`", "`rm`", "`mkdir`"],
        "`ls` lists. `cd` goes to another folder, `mkdir` makes one, and `rm` removes files without asking.",
      ),
      number(
        `${users} users work on one Linux server, and each of them runs ${each} programs. How many programs share the processor?`,
        users * each,
        "programs",
        `UNIX and Linux are multi user and multitasking, so all ${users} times ${each} = ${users * each} run in turns.`,
        0.5,
      ),
    ];
  },
  written: [
    () => ({
      ask: "Compare DOS, Windows, Linux and UNIX in their user interface, multitasking and security.",
      guide: [
        [
          1,
          "DOS: typed commands, one program at a time, one user, almost no protection",
        ],
        [
          1,
          "Windows: graphical, multitasking, accounts with passwords, but the favourite target of viruses",
        ],
        [
          1,
          "Linux: a shell and a graphical interface, multitasking, many users, rights for every file, few viruses",
        ],
        [
          1,
          "UNIX: mostly a shell, multitasking and many users from the start, rights for every file",
        ],
      ],
    }),
    () => ({
      ask: "Describe the structure of UNIX with a diagram. Then give three reasons for using Linux on the computer of a robot.",
      guide: [
        [
          1,
          "The diagram: hardware in the middle, then kernel, shell and programs",
        ],
        [
          1,
          "Kernel: shares processor, memory and devices. Shell: reads commands and passes them on",
        ],
        [
          2,
          "Three reasons, each with a few words: free, with open source. Stable for a long time. Runs on small processors. Safe through rights. Many programs at once, such as camera and motors",
        ],
      ],
      figure: {
        label:
          "Four rings: hardware in the middle, kernel, shell, and programs outside.",
        draw: rings,
      },
    }),
  ],
  past: {
    test: [],
    final: [
      "98df4ce1-bfe1-4ecc-8b42-752864bbf31c",
      "e1182bb2-cefe-48b0-a576-313421bfad47",
      "0b0a7273-4ed6-463f-82af-12673947bdc9",
    ],
  },
};
export default lesson;
