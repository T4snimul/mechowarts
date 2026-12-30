import {
  arrow,
  box,
  circle,
  dot,
  line,
  path,
  text,
  type Draw,
} from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { arc, cos, name, sin, tidy, toward } from "../me-2155/parts-statics";
import { paper, spot } from "./parts-lab-me";

const from = spot(2, 2);
const to = spot(6, 5);
const flat = spot(6, 2);

const compass = (angle: number, words: string, look = {}): Draw => [
  arrow(340, 210, ...toward(340, 210, angle, 104), { part: "round", ...look }),
  name(340, 210, angle, 132, words, { part: "round", ...look }),
];

const lesson: Lesson = {
  id: "cad-coordinates",
  course: "ME 2130",
  title: "The CAD window, and how to type a point",
  topics: ["CAD tool", "Graphic coordinate system"],
  asked:
    "Two topics of the syllabus. In the lab you type a point for almost every line you draw. The slides of the course use distances and angles for it.",
  recap: "board",
  stages: {
    window: {
      label:
        "The window of AutoCAD. At the top is the ribbon with the tools. In the middle is the drawing area with a cross for the mouse and a small sign for the axes. Below are the command line and the status bar.",
      draw: [
        box(20, 20, 640, 380, [], { part: "all" }),
        line(20, 88, 660, 88, { part: "all" }),
        text(340, 54, "ribbon", { part: "ribbon" }),
        [50, 100, 150, 530, 580, 630].map((x) =>
          box(x - 14, 40, 28, 28, [], { part: "ribbon" }),
        ),
        path("M420 130V250M360 190H480M412 182h16v16h-16z", { part: "area" }),
        text(210, 160, "drawing area", { part: "area" }),
        arrow(56, 270, 116, 270, { part: "ucs", tone: "action" }),
        arrow(56, 270, 56, 210, { part: "ucs", tone: "action" }),
        text(136, 270, "x", { part: "ucs", tone: "action" }),
        text(80, 214, "y", { part: "ucs", tone: "action" }),
        line(20, 296, 660, 296, { part: "all" }),
        text(40, 322, "command line", { part: "command", at: "start" }),
        line(20, 348, 660, 348, { part: "all" }),
        text(40, 374, "status bar", { part: "status", at: "start" }),
        [450, 500, 550, 600].map((x) =>
          box(x, 362, 24, 24, [], { part: "status" }),
        ),
      ],
    },
    points: {
      label:
        "Two axes with marks. The first point is at 2, 2 and the second at 6, 5. The second lies 4 to the right and 3 up, in a straight distance of 5, at an angle of 37 degrees.",
      draw: [
        paper({ part: "grid" }),
        dot(...spot(0, 0), { part: "zero" }),
        line(...spot(0, 5), ...to, { part: "whole", dashed: true }),
        line(...spot(6, 0), ...flat, { part: "whole", dashed: true }),
        line(...from, ...flat, { part: "step" }),
        line(...flat, ...to, { part: "step" }),
        text(...spot(4, 1.4), "4", { part: "step" }),
        text(...spot(6.4, 3.5), "3", { part: "step", at: "start" }),
        line(...from, ...to, { part: "far", tone: "action" }),
        arc(...from, 70, 0, 36.9, { part: "far", tone: "action" }),
        text(...spot(3.6, 4), "5", { part: "far", tone: "action" }),
        circle(...from, 8, [], { part: "first" }),
        dot(...to, { part: "second" }),
        text(...spot(1.8, 2.7), "2,2", { part: "first", at: "end" }),
        text(...spot(6.4, 5.4), "6,5", { part: "second", at: "start" }),
      ],
    },
    compass: {
      label:
        "Directions in AutoCAD. Zero degrees points to the right, 90 up, 180 to the left and 270 down. Angles grow against the clock.",
      draw: [
        compass(0, "0°"),
        compass(90, "90°"),
        compass(180, "180°"),
        compass(270, "270° or -90°"),
        compass(40, "40°", { part: "one", tone: "action" }),
        arc(340, 210, 58, 0, 40, { part: "one", tone: "action" }),
      ],
    },
    ways: {
      head: ["Way", "You type", "Counted from"],
      rows: [
        ["absolute", "`6,5`", "the origin"],
        ["relative", "`@4,3`", "the last point"],
        ["polar", "`@5<37`", "the last point"],
      ],
    },
    board: {
      points: [
        "`x,y` counts from the origin",
        "`@x,y` counts from the last point",
        "`@distance<angle`: 0° is right, 90° is up",
        "`F8` is ortho, `F3` is object snap",
        "`Enter` ends a command, `Esc` stops it",
      ],
    },
  },
  scenes: [
    {
      id: "window",
      title: "Find your way in the window",
      lines: [
        {
          say: "At the top is the ribbon. It holds the tools in groups, such as draw, modify and annotate.",
          cue: "window:ribbon",
        },
        {
          say: "The big part is the drawing area. The small sign in its corner shows where x and y point.",
          cue: "window:area,ucs",
        },
        {
          say: "Below is the command line. It takes what you type, and it always tells you what AutoCAD wants next. Read it.",
          cue: "window:command",
        },
        {
          say: "In the status bar you switch helpers on and off. Ortho allows only straight lines, object snap catches exact points.",
          cue: "window:status",
        },
      ],
    },
    {
      id: "absolute",
      title: "Count from the origin",
      lines: [
        {
          say: "Every point has an x and a y. X counts to the right, y counts up, and both begin at the origin.",
          cue: "points:grid,zero",
        },
        {
          say: "Type both with a comma between them. This is an absolute coordinate, because it always counts from zero.",
          cue: "points:second,whole,zero",
          formula: "\\texttt{6,5}",
        },
      ],
    },
    {
      id: "relative",
      title: "Count from the last point",
      lines: [
        {
          say: "On a real part, you know how long an edge is, and seldom where it ends on the paper.",
          cue: "points:first,second,far",
          formula: "",
        },
        {
          say: "So put an at sign in front. Now the numbers count from the last point: four to the right, and three up.",
          cue: "points:first,step,second",
          formula: "\\texttt{@4,3}",
        },
        {
          say: "Or give the distance and the angle. This is the polar way: five long, at thirty seven degrees.",
          cue: "points:first,far,second",
          formula: "\\texttt{@5<37}",
        },
        {
          say: "All three lead to the same point. They only count in a different way.",
          cue: "ways:3",
          formula: "",
        },
      ],
      stop: {
        question:
          "Your last point is `3,1`. You type `@2,4`. Where is the new point?",
        say: "You know your last point, and you type a relative coordinate. Where is the new point?",
        choices: ["`2,4`", "`5,5`", "`1,-3`", "`6,4`"],
        answer: 1,
        because:
          "The at sign adds to the last point: $3 + 2 = 5$ and $1 + 4 = 5$.",
      },
    },
    {
      id: "angles",
      title: "Which way is zero?",
      lines: [
        {
          say: "Zero degrees points to the right. From there, angles grow against the clock.",
          cue: "compass:round",
        },
        {
          say: "So up is ninety degrees, left is one hundred and eighty, and down is two hundred and seventy.",
          text: "So up is 90°, left is 180°, and down is 270°.",
          cue: "compass:round",
        },
        {
          say: "A minus turns with the clock. Minus ninety also points down.",
          cue: "compass:one,round",
        },
        {
          say: "Do you know the distance and the angle, but need x and y? Then use cosine and sine.",
          cue: "points:far,step",
          formula: "x = r\\cos\\theta \\qquad y = r\\sin\\theta",
        },
      ],
      stop: {
        question:
          "You draw a line that starts at some point and goes straight down for 30 units. What do you type for its end?",
        say: "You draw a line that goes straight down from its start. What do you type for its end?",
        choices: ["`@30<90`", "`@30<270`", "`30<-90`", "`@30,0`"],
        answer: 1,
        because:
          "Down is 270° or -90°. Without the at sign, the distance counts from the origin.",
      },
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Say the difference between absolute, relative and polar, and type one of each.",
          cue: "board:3",
        },
        {
          say: "One trap: with dynamic input switched on, AutoCAD takes the second point as relative, even without the at sign.",
          cue: "board:3",
        },
        {
          say: "Then a hash sign in front makes it absolute again.",
          cue: "board:3",
          formula: "\\texttt{\\#6,5}",
        },
        {
          say: "And know the keys that you need every minute.",
          cue: "board:5",
          formula: "",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [ax, ay] = rand.of([
      [12, 8],
      [20, 15],
      [35, 10],
    ] as const);
    const [dx, dy] = rand.of([
      [30, 18],
      [25, -6],
      [16, 22],
    ] as const);
    const [r, angle] = rand.of([
      [40, 30],
      [50, 60],
      [80, 25],
    ] as const);
    const [w, h, far] = rand.of([
      [30, 40, 50],
      [60, 25, 65],
      [48, 36, 60],
    ] as const);
    const [bx, by, bw, bh] = rand.of([
      [10, 20, 60, 35],
      [15, 5, 45, 70],
      [25, 30, 80, 20],
    ] as const);
    return [
      number(
        `Your last point is \`${ax},${ay}\`. You type \`@${dx},${dy}\`. What is the x of the new point?`,
        ax + dx,
        "",
        `$${ax} + ${dx} = ${ax + dx}$. The y becomes $${ay} ${dy < 0 ? "-" : "+"} ${Math.abs(dy)} = ${ay + dy}$.`,
        0.1,
      ),
      number(
        `You type \`@${r}<${angle}\`. How far does the line go to the right?`,
        r * cos(angle),
        "units",
        `$${r}\\cos ${angle}° = ${tidy(r * cos(angle), 2)}$. It also goes up by $${r}\\sin ${angle}° = ${tidy(r * sin(angle), 2)}$.`,
        1,
      ),
      number(
        `A sloped edge goes ${w} mm to the right and ${h} mm up. Which distance do you type in the polar way?`,
        far,
        "mm",
        `$\\sqrt{${w}^2 + ${h}^2} = ${far}$ mm.`,
        1,
      ),
      number(
        `An edge goes ${w} mm to the right and ${h} mm up. Which angle belongs to it, in degrees?`,
        (Math.atan2(h, w) * 180) / Math.PI,
        "°",
        `$\\tan\\theta = ${h}/${w}$, so $\\theta = ${tidy((Math.atan2(h, w) * 180) / Math.PI, 1)}°$.`,
        1.5,
      ),
      choice(
        rand,
        `A rectangle starts at \`${bx},${by}\`. It should be ${bw} wide and ${bh} high. What do you type for the opposite corner?`,
        [
          `\`@${bw},${bh}\``,
          `\`${bw},${bh}\``,
          `\`@${bx + bw},${by + bh}\``,
          `\`@${bw}<${bh}\``,
        ],
        `Counted from the first corner, it is ${bw} to the right and ${bh} up. As an absolute point it would be \`${bx + bw},${by + bh}\`.`,
      ),
      sort(
        rand,
        "From where do these count?",
        {
          "From the origin": ["`20,35`", "`#12,8`"],
          "From the last point": ["`@20,35`", "`@40<15`", "`@0,-10`"],
        },
        "The at sign means the last point. The hash sign says absolute, also when dynamic input is on.",
      ),
      choice(
        rand,
        "You want the end of a line exactly on the middle of another line. What helps you?",
        [
          "Object snap, with `F3`",
          "Ortho, with `F8`",
          "A closer zoom, and a steady hand",
          "A thicker line",
        ],
        "Object snap catches the exact point. By eye, there is always a small gap that you only see later.",
      ),
    ];
  },
  viva: [
    {
      ask: "What is CAD, and why do we use it?",
      say: "Computer aided design. A drawing is exact, easy to change and to copy, and a machine can use it directly.",
    },
    {
      ask: "What is an absolute coordinate?",
      say: "A point counted from the origin. You type x, a comma, and y.",
    },
    {
      ask: "What does the at sign do?",
      say: "It makes the coordinate relative. The numbers then count from the last point.",
    },
    {
      ask: "How do you type a polar coordinate?",
      say: "The at sign, the distance, the less than sign, and the angle.",
    },
    {
      ask: "Where is zero degrees, and which way do angles grow?",
      say: "To the right, along x. They grow against the clock, unless you change it in the units.",
    },
    {
      ask: "What is the UCS?",
      say: "The user coordinate system. You can move and turn it, to draw on another face of a part. The world system stays where it is.",
    },
    {
      ask: "What does ortho do?",
      say: "It allows only lines along x and y. You switch it with F eight.",
    },
    {
      ask: "What is the difference between grid snap and object snap?",
      say: "Grid snap jumps to the points of the grid. Object snap catches real points of what you drew, such as ends, middles and centres.",
    },
    {
      ask: "Your line ends in a strange place, though you typed the right numbers. Why?",
      say: "Dynamic input was probably on. It takes the second point as relative. A hash sign makes it absolute.",
    },
    {
      ask: "Where do you set the units of a drawing?",
      say: "With the command units, or U N for short. You choose the kind, how exact it is, and the unit, such as millimetres.",
    },
    {
      ask: "Why do we draw at full size?",
      say: "Then every size is the real one, and you never convert. The scale only comes in when you print.",
    },
  ],
};
export default lesson;
