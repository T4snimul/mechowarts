import { arrow, dot, line, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { shape, tidy, turn } from "../me-2155/parts-statics";
import { gear } from "../me-2156/parts-lab-me";
import { axis, cut, isoAt, isoBlock, robotArm } from "./parts-lab-me";

const put = isoAt(340, 170, 1);

const lesson: Lesson = {
  id: "cad-assembly",
  course: "ME 2130",
  title: "Assemblies and mates: a robot arm and a gripper",
  topics: ["Various applications in mechatronics Engineering."],
  asked:
    "Two labs of the earlier series put parts together: a robot arm with three joints, and a gripper whose jaws are moved by gears.",
  recap: "board",
  stages: {
    free: {
      label:
        "A block in space with three arrows, along x, y and z. Around each arrow it can also turn. So it has six freedoms.",
      draw: [
        isoBlock(put, [-45, -30, -25], [90, 60, 50], { part: "block" }),
        arrow(...put(45, 0, 0), ...put(150, 0, 0), {
          part: "slide",
          tone: "action",
        }),
        arrow(...put(0, 30, 0), ...put(0, 150, 0), {
          part: "slide",
          tone: "action",
        }),
        arrow(...put(0, 0, 25), ...put(0, 0, 130), {
          part: "slide",
          tone: "action",
        }),
        text(492, 262, "x", { part: "slide", tone: "action" }),
        text(188, 262, "y", { part: "slide", tone: "action" }),
        text(364, 44, "z", { part: "slide", tone: "action" }),
        text(120, 150, "3 slides", { part: "slide" }),
        text(560, 150, "3 turns", { part: "turns" }),
        path("M306 66a34 11 0 0 0 68 0m-8 13l8 -13l9 12", {
          part: "turns",
          tone: "action",
        }),
        turn(...put(118, 0, 0), 24, 100, 330, {
          part: "turns",
          tone: "action",
        }),
        turn(...put(0, 118, 0), 24, 80, -150, {
          part: "turns",
          tone: "action",
        }),
      ],
    },
    mates: {
      label:
        "A plate, cut open, with a hole. A pin with a wide head hangs above it on the same axis. Its head will lie on the plate.",
      draw: [
        path("M120 250H300V340H120zM380 250H560V340H380z", { part: "plate" }),
        cut(120, 250, 180, 90, { part: "plate" }),
        cut(380, 250, 180, 90, { part: "plate" }),
        shape(
          [
            [260, 60],
            [420, 60],
            [420, 100],
            [380, 100],
            [380, 200],
            [300, 200],
            [300, 100],
            [260, 100],
          ],
          { part: "pin" },
        ),
        axis(340, 26, 340, 384, { part: "same", tone: "action" }),
        line(262, 100, 298, 100, { part: "touch", tone: "action" }),
        line(382, 100, 418, 100, { part: "touch", tone: "action" }),
        line(230, 250, 300, 250, { part: "touch", tone: "action" }),
        line(380, 250, 450, 250, { part: "touch", tone: "action" }),
        text(452, 80, "pin", { part: "pin", at: "start" }),
        text(584, 296, "plate", { part: "plate", at: "start" }),
        text(196, 158, "faces", { part: "touch", tone: "action", at: "end" }),
        arrow(204, 180, 244, 236, { part: "touch", tone: "action" }),
        arrow(212, 146, 266, 114, { part: "touch", tone: "action" }),
      ],
    },
    table: {
      head: ["Pin in a hole", "Takes", "Left"],
      rows: [
        ["no mate", "", "6"],
        ["concentric", "4", "slide, turn"],
        ["head on plate", "1", "turn only"],
        ["an angle fixed", "1", "nothing"],
      ],
    },
    arm: {
      label:
        "A robot arm. Its base stands on the ground and can turn. Two links follow, each with a hinge, and a small hand sits at the end.",
      draw: [
        robotArm([220, 310], [190, 150], [60, -45], {
          links: "links",
          base: "base",
        }),
        path("M166 344a54 14 0 0 0 108 0m-10 14l10 -14l9 14", {
          part: "one",
          tone: "action",
        }),
        text(146, 344, "1", { part: "one", tone: "action", at: "end" }),
        turn(220, 310, 72, 8, 48, { part: "two", tone: "action" }),
        text(314, 270, "2", { part: "two", tone: "action", at: "start" }),
        turn(315, 145.5, 66, 62, 24, { part: "three", tone: "action" }),
        text(386, 92, "3", { part: "three", tone: "action", at: "start" }),
      ],
    },
    gripper: {
      label:
        "A gripper. Two equal gears mesh. On each of them sits a jaw. When one gear turns, the other turns the other way, and both jaws close.",
      draw: [
        gear(262, 290, 72, 16, { part: "driver" }, 90),
        gear(412, 290, 72, 16, { part: "driven" }, 78.75),
        dot(262, 290, { part: "driver" }),
        dot(412, 290, { part: "driven" }),
        path("M246 224L214 126L268 44H290L246 128L282 218", {
          part: "driver jaws",
        }),
        path("M428 224L460 126L406 44H384L428 128L392 218", {
          part: "driven jaws",
        }),
        turn(262, 290, 40, 340, 200, { part: "way", tone: "action" }),
        turn(412, 290, 40, 200, 340, { part: "way", tone: "action" }),
        text(150, 290, "motor", { part: "driver", at: "end" }),
        text(524, 290, "gear mate", { part: "driven", at: "start" }),
      ],
    },
    board: {
      points: [
        "Free part: 3 slides and 3 turns",
        "Concentric takes 4: a pin on its axis",
        "A hinge keeps 1: it only turns",
        "Fix the first part, and mate the rest to it",
        "Gears: $\\dfrac{n_1}{n_2} = \\dfrac{z_2}{z_1}$, opposite ways",
      ],
    },
  },
  scenes: [
    {
      id: "free",
      title: "Six freedoms",
      lines: [
        {
          say: "A machine is more than its parts. In an assembly, you say how the parts sit on each other, and how they may move.",
          cue: "free:block",
        },
        {
          say: "A loose part can slide in three directions.",
          cue: "free:slide,block",
        },
        {
          say: "And it can turn around each of them. That makes six freedoms.",
          cue: "free:turns,block",
          formula: "3 + 3 = 6",
        },
        {
          say: "The first part you insert is fixed. It is the ground for all others, so choose the base of your machine.",
          cue: "free:block",
          formula: "",
        },
      ],
    },
    {
      id: "mates",
      title: "Mates take freedom away",
      lines: [
        {
          say: "A mate is a rule between two parts. Here, a pin should sit in a hole.",
          cue: "mates:pin,plate",
        },
        {
          say: "Make both round faces concentric. Now they share one axis. The pin can only slide along it, and turn.",
          cue: "mates:same,pin",
        },
        {
          say: "Then make two flat faces coincident: below the head, and on top of the plate. The pin can't slide any more.",
          cue: "mates:touch,pin",
        },
        {
          say: "Does the pin stand on its head now? Then flip the mate, and it turns around.",
          cue: "mates:pin,same",
        },
        {
          say: "One freedom is left: it turns. That is a hinge, and with these two mates you build most joints.",
          cue: "table:3",
        },
      ],
      stop: {
        question: "A wheel should turn on its shaft. Which mates do you need?",
        choices: [
          "Only concentric",
          "Concentric, and one flat face coincident",
          "Concentric, one flat face, and a fixed angle",
          "Only two flat faces coincident",
        ],
        answer: 1,
        because:
          "The first mate gives the axis, the second holds it in place along the shaft. A fixed angle would stop the wheel.",
      },
    },
    {
      id: "arm",
      title: "A robot arm with three joints",
      lines: [
        {
          say: "In this arm, every joint is such a hinge. The base turns on the ground, and the two links turn up and down.",
          cue: "arm:base,links,one,two,three",
        },
        {
          say: "Each hinge leaves one freedom. So three moving parts have three freedoms together.",
          cue: "arm:one,two,three",
          formula: "3 \\times 6 - 3 \\times 5 = 3",
        },
        {
          say: "Three are enough to bring the hand to any point within its reach. You can pull it with the mouse and watch.",
          cue: "arm:links,base",
          formula: "",
        },
      ],
      stop: {
        question:
          "An arm has four moving links in a row, and each hangs on the next with a hinge. How many freedoms does it have?",
        choices: ["1", "4", "20", "24"],
        answer: 1,
        because:
          "Each of the four links has six, and its hinge takes five. One is left for each link.",
      },
    },
    {
      id: "gripper",
      title: "Let gears move a gripper",
      lines: [
        {
          say: "A gripper has two jaws, but only one motor. So the motor turns one gear, and this gear turns the other.",
          cue: "gripper:driver,driven,jaws",
        },
        {
          say: "The gear mate links both turns. You give the ratio, or it takes it from the two circles you click.",
          cue: "gripper:driven,driver,way",
          formula: "\\dfrac{n_1}{n_2} = \\dfrac{z_2}{z_1}",
        },
        {
          say: "Equal gears turn equally far, and against each other. So both jaws meet in the middle.",
          cue: "gripper:jaws,way",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Count the freedoms before and after each mate, and say which motion is left.",
          cue: "board:3",
        },
        {
          say: "Say which part you fixed first, and why.",
          cue: "board:4",
        },
        {
          say: "And before you hand it in, check for interference. Parts that run into each other can't be built.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const loose = rand.of([3, 4, 5]);
    const joints = rand.of([2, 5, 6]);
    const [z1, z2, angle] = rand.of([
      [20, 50, 90],
      [16, 40, 120],
      [24, 36, 60],
    ] as const);
    const [l1, l2] = rand.of([
      [200, 150],
      [240, 160],
      [180, 120],
    ] as const);
    return [
      number(
        `You put ${loose} loose parts into an assembly, besides the fixed base. How many freedoms do they have before the first mate?`,
        6 * loose,
        "",
        `Each has 3 slides and 3 turns: $${loose} \\times 6 = ${6 * loose}$.`,
        0.1,
      ),
      number(
        `A robot arm has ${joints} moving links in a row, each with one hinge. How many freedoms do its mates take away altogether?`,
        5 * joints,
        "",
        `A hinge takes 5 of 6 freedoms, so $${joints} \\times 5 = ${5 * joints}$ are gone, and ${joints} are left.`,
        0.1,
      ),
      number(
        `In a gripper, the gear of the motor has ${z1} teeth, and the gear of the jaw has ${z2}. The motor gear turns by ${angle}°. How far does the jaw gear turn?`,
        (angle * z1) / z2,
        "°",
        `$${angle}° \\times \\dfrac{${z1}}{${z2}} = ${tidy((angle * z1) / z2, 1)}°$, the other way round. The bigger gear turns less.`,
      ),
      number(
        `The two links of an arm are ${l1} mm and ${l2} mm long. How near can its hand come to the first hinge, if the links may fold fully?`,
        l1 - l2,
        "mm",
        `Folded back, the second link lies on the first: $${l1} - ${l2} = ${l1 - l2}$ mm. Stretched, it reaches ${l1 + l2} mm.`,
        0.5,
      ),
      sort(
        rand,
        "Which mate do you need?",
        {
          Concentric: ["A pin in a hole", "A wheel around a shaft"],
          Coincident: ["A cover on a flat box", "A bolt head on a plate"],
          Gear: ["Two jaws that close together"],
        },
        "Round faces share an axis, flat faces lie on each other, and a gear mate links two turns.",
      ),
      choice(
        rand,
        "You inserted all parts, and now the whole robot moves when you pull at one link. What did you forget?",
        [
          "To fix the base",
          "To give the links a material",
          "To make the hinges concentric",
          "To save the parts first",
        ],
        "If nothing is fixed, all of the machine is free in space. Usually the first part is fixed by itself.",
      ),
      order(
        rand,
        "Put the steps for an assembly in order.",
        [
          "Draw and save every part",
          "Insert the base, so that it is fixed",
          "Insert the next part",
          "Mate its axis, then its flat face",
          "Pull it, to see if it moves as it should",
          "Check the machine for interference",
        ],
        "The base is the ground for all mates. Test each joint before you add the next part.",
      ),
    ];
  },
  viva: [
    {
      ask: "How many freedoms does a loose part have?",
      say: "Six. It can slide along three axes and turn around each of them.",
    },
    {
      ask: "What is a mate?",
      say: "A rule between two parts in an assembly, such as a common axis or touching faces. It takes freedoms away.",
    },
    {
      ask: "Which freedoms does concentric leave?",
      say: "Two. The pin can slide along the axis, and turn around it.",
    },
    {
      ask: "Why should the first part be fixed?",
      say: "It is the ground of the machine. All others are mated to it, so the assembly doesn't float in space.",
    },
    {
      ask: "What is the difference between bottom up and top down?",
      say: "Bottom up: I draw all parts first and then put them together. Top down: I draw a part inside the assembly, so that it fits its neighbours.",
    },
    {
      ask: "What does a gear mate do?",
      say: "It links the turns of two parts with a ratio. The teeth don't really push each other. SolidWorks only calculates the angle.",
    },
    {
      ask: "Why do the two gears of the gripper turn against each other?",
      say: "Where the teeth meet, both rims move the same way. As the gears lie on different sides of this point, they turn in opposite directions.",
    },
    {
      ask: "What is an interference check?",
      say: "It finds places where two parts fill the same space. Such a machine could not be built.",
    },
    {
      ask: "What is an exploded view good for?",
      say: "It pulls the parts away from each other, and shows in which order they go together.",
    },
    {
      ask: "You sent an assembly to a friend, and it opens empty. Why?",
      say: "The assembly file only points to its parts. I have to send the parts too, best with pack and go.",
    },
    {
      ask: "Where does a mechatronics engineer use this?",
      say: "For robot arms, grippers, housings of circuit boards and drives. One sees in the computer if everything fits and moves, before it is made.",
    },
  ],
};
export default lesson;
