import {
  arrow,
  box,
  circle,
  dot,
  ground,
  line,
  path,
  resistor,
  text,
  type Draw,
} from "@/lib/lessons/draw";
import { choice, number, order } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { code, listing, tidy, way } from "./parts-cse1287-c";

/** A source and four resistors around two nodes. */
const circuit = (volt: number, [r1, r2, r3, r4]: number[]): Draw => [
  path("M110 60V150M110 210V300", { part: "rest" }),
  circle(110, 180, 30, [], { part: "rest" }),
  text(110, 167, "+", { small: true, part: "rest" }),
  text(110, 193, "-", { small: true, part: "rest" }),
  text(40, 180, `${volt} V`, { part: "rest" }),
  resistor(110, 60, 180, `${r1} Ω`, { part: "rest r1" }),
  resistor(290, 60, 210, `${r2} Ω`, { part: "rest r2" }),
  resistor(290, 60, 240, `${r3} Ω`, { down: true, part: "rest r3" }),
  resistor(500, 60, 240, `${r4} Ω`, { down: true, part: "rest r4" }),
  path("M110 300H500", { part: "rest" }),
  ground(290, 300, { part: "rest" }),
  dot(290, 60, { part: "v1", tone: "action" }),
  text(290, 24, "V_1", { part: "v1", tone: "action" }),
  dot(500, 60, { part: "v2", tone: "action" }),
  text(500, 24, "V_2", { part: "v2", tone: "action" }),
];

const readings = [82, 97, 104, 100, 118];
/** Height of a temperature in the drawing. */
const high = (t: number) => 330 - (t - 60) * 4.4;

const lesson: Lesson = {
  id: "c-engineering-problems",
  course: "CSE 1287",
  title: "C for engineering problems",
  topics: [
    "Application of computer programming for solving Mechatronics Engineering problems",
  ],
  asked:
    "Six of the ten finals from 2014 to 2024 asked for it, for 3 to 7 marks: a program for the node voltages of a circuit, a robot in a grid, sensor readings or text files, or why robots are programmed in C.",
  recap: "write",
  stages: {
    control: {
      label:
        "A loop. The robot has a sensor. Its value goes to the C program on the controller. The program decides and drives the motor, and the motor moves the robot.",
      draw: [
        box(30, 60, 170, 76, "sensor", { part: "sensor" }),
        arrow(200, 98, 250, 98, { part: "sensor" }),
        box(254, 60, 170, 76, "C program", { part: "program", tone: "action" }),
        arrow(424, 98, 474, 98, { part: "motor" }),
        box(478, 60, 170, 76, "motor", { part: "motor" }),
        way(
          [
            [563, 136],
            [563, 270],
            [456, 270],
          ],
          { part: "robot" },
        ),
        path("M260 230h190v70h-190z", { part: "robot" }),
        circle(300, 316, 20, [], { part: "robot" }),
        circle(410, 316, 20, [], { part: "robot" }),
        text(355, 264, "robot", { part: "robot" }),
        way(
          [
            [256, 270],
            [115, 270],
            [115, 142],
          ],
          { part: "robot" },
        ),
        text(340, 380, "again and again", { part: "robot", small: true }),
      ],
    },
    why: {
      points: [
        "Fast: it is compiled to machine code",
        "Small: fits a controller with little memory",
        "Close to the hardware: pins, registers, bits",
        "Runs on nearly every controller",
        "Many libraries for sensors and motors",
      ],
    },
    circuit: {
      label:
        "A source of 12 volts, plus on top. From its plus, 2 ohms lead to node V1. From V1, 8 ohms go down to ground, and 4 ohms lead to node V2. From V2, 4 ohms go down to ground.",
      draw: circuit(12, [2, 4, 8, 4]),
    },
    equations: {
      head: ["Equation", "$a$", "$b$", "$c$"],
      rows: [
        ["$7V_1 - 2V_2 = 48$", "7", "-2", "48"],
        ["$-V_1 + 2V_2 = 0$", "-1", "2", "0"],
      ],
    },
    solve: {
      steps: code(
        "D = a1 * b2 - a2 * b1;",
        "if (D != 0) {",
        "  V1 = (c1*b2 - c2*b1) / D;",
        "  V2 = (a1*c2 - a2*c1) / D;",
        "}",
      ),
    },
    grid: {
      label:
        "A grid with four rows and four columns. The robot starts in row 2, column 2. It goes right, down, down and left, and ends in row 4, column 2.",
      draw: [
        [1, 2, 3, 4].map((k) => [
          text(140 + k * 80, 6, String(k), { small: true, part: "column" }),
          text(154, -13 + k * 86, String(k), { small: true, part: "row" }),
          [1, 2, 3, 4].map((j) =>
            box(100 + j * 80, -56 + k * 86, 80, 86, [], {
              part: "cells",
              tone: "soft",
            }),
          ),
        ]),
        text(66, 202, "row r", { part: "row" }),
        text(600, 6, "column c", { part: "column" }),
        circle(300, 159, 20, [], { part: "start" }),
        way(
          [
            [320, 159],
            [380, 159],
            [380, 331],
            [326, 331],
          ],
          { part: "way", tone: "action" },
        ),
        circle(300, 331, 20, [], { part: "end", tone: "action" }),
        text(600, 159, "start (2, 2)", { part: "start", small: true }),
        text(600, 331, "end (4, 2)", {
          part: "end",
          tone: "action",
          small: true,
        }),
      ],
    },
    keys: {
      steps: code(
        "switch (key) {",
        "  case 'U': if (r > 1) r--;",
        "            break;",
        "  case 'D': if (r < N) r++;",
        "            break;",
        "  case 'L': if (c > 1) c--;",
        "            break;",
        "  case 'R': if (c < N) c++;",
        "}",
      ),
    },
    alarm: {
      label:
        "Five temperatures as bars: 82, 97, 104, 100 and 118. A dashed line marks the limit of 100. Only 104 and 118 are above it.",
      draw: [
        line(60, 330, 640, 330),
        readings.map((t, i) => {
          const over = t > 100;
          return [
            path(
              `M${90 + i * 108} 330V${high(t)}h64V330`,
              over ? { part: "over", tone: "action" } : { part: "fine" },
            ),
            text(
              122 + i * 108,
              304,
              String(t),
              over ? { part: "over", tone: "action" } : { part: "fine" },
            ),
            text(122 + i * 108, 358, String(i), { small: true, part: "index" }),
          ];
        }),
        line(60, high(100), 640, high(100), { dashed: true, part: "limit" }),
        text(150, high(100) - 26, "limit 100", { part: "limit" }),
        text(340, 396, "index", { small: true, part: "index" }),
      ],
    },
    count: {
      steps: code(
        "int alarms(float *t, int n) {",
        "  int i, k = 0;",
        "  for (i = 0; i < n; i++)",
        "    if (*(t + i) > 100)",
        "      k++;",
        "  return k;",
        "}",
      ),
    },
    files: {
      label:
        "The file in.txt with a list of names, an arrow to the program, and an arrow to the file out.txt. fscanf reads from the first, and fprintf writes into the second.",
      draw: [
        path("M30 110h110l30 30v170h-140zM140 110v30h30", { part: "in" }),
        [180, 215, 250].map((y) => line(52, y, 148, y, { part: "in" })),
        text(100, 344, "in.txt", { part: "in" }),
        arrow(182, 210, 256, 210, { part: "in", tone: "action" }),
        text(218, 172, "fscanf", { part: "in", small: true, tone: "action" }),
        box(262, 160, 156, 100, "program", { part: "program" }),
        arrow(424, 210, 500, 210, { part: "out", tone: "action" }),
        text(462, 172, "fprintf", { part: "out", small: true, tone: "action" }),
        path("M510 110h110l30 30v170h-140zM620 110v30h30", { part: "out" }),
        [180, 215, 250].map((y) => line(532, y, 628, y, { part: "out" })),
        text(580, 344, "out.txt", { part: "out" }),
      ],
    },
    fileCode: {
      steps: code(
        "FILE *in, *out;",
        'in = fopen("in.txt", "r");',
        'out = fopen("out.txt", "w");',
        'while (fscanf(in, "%s", s) == 1)',
        '  fprintf(out, "%s\\n", s);',
        "fclose(in);",
        "fclose(out);",
      ),
    },
    write: {
      steps: [
        "Put the problem in formulas, by hand",
        "Read the values with `scanf`, and check them",
        "Work it out, with `float`",
        "Print it with its unit",
        "Test it with one case that you know",
      ],
    },
  },
  scenes: [
    {
      id: "why",
      title: "Why C in a robot?",
      lines: [
        {
          say: "A robot does one thing over and over. It reads a sensor, decides, and drives a motor. The deciding is a program.",
          cue: "control:sensor,program,motor",
        },
        {
          say: "The motor moves the robot, the sensor sees something new, and the loop starts again, many times in a second.",
          cue: "control:robot,sensor",
        },
        {
          say: "So the program has to be fast and small. C is compiled to machine code, and it fits a chip with little memory.",
          cue: "why:2",
        },
        {
          say: "It can also set a single pin or bit directly, and it runs on nearly every controller.",
          cue: "why:5",
        },
      ],
    },
    {
      id: "circuit",
      title: "Node voltages",
      lines: [
        {
          say: "Here is a circuit with two unknown voltages. A program can't look at it. It needs numbers.",
          cue: "circuit:v1,v2,rest",
        },
        {
          say: "So do the first part by hand. At node one, the three currents that leave it add up to zero.",
          text: "So do the first part by hand. At node $V_1$, the three currents that leave it add up to zero.",
          cue: "circuit:v1,r1,r2,r3",
          formula: "\\frac{V_1-12}{2}+\\frac{V_1}{8}+\\frac{V_1-V_2}{4}=0",
        },
        {
          say: "At node two, there are only two of them.",
          text: "At node $V_2$, there are only two of them.",
          cue: "circuit:v2,r2,r4",
          formula: "\\frac{V_2-V_1}{4}+\\frac{V_2}{4}=0",
        },
        {
          say: "Tidy up, and you get two equations. Each has a number before V one, a number before V two, and one on the right side.",
          text: "Tidy up, and you get two equations. Each has a number before $V_1$, a number before $V_2$, and one on the right side.",
          cue: "equations:2",
          formula: "a_1V_1 + b_1V_2 = c_1",
        },
        {
          say: "These six numbers go into the program. Cramer's rule solves them with three lines.",
          cue: "solve:4",
          formula: "",
        },
        {
          say: "If D is zero, there is no single answer, so check that before you divide.",
          text: "If `D` is 0, there is no single answer, so check that before you divide.",
          cue: "solve:5",
        },
        {
          say: "Here D is twelve. V one comes out as eight volts and V two as four. Put them into the equations to check.",
          text: "Here $D = 7\\cdot 2 - (-1)(-2) = 12$. $V_1$ comes out as 8 V and $V_2$ as 4 V. Put them into the equations to check.",
          cue: "circuit:v1,v2",
          formula: "V_1 = \\dfrac{48 \\cdot 2 - 0}{12} = 8\\text{ V}",
        },
      ],
      stop: {
        question:
          "$2V_1 - V_2 = 10$ and $-V_1 + 3V_2 = 0$. What is `D = a1*b2 - a2*b1`?",
        say: "Look at these two equations. What is the value of D?",
        choices: ["5", "7", "6", "-5"],
        answer: 0,
        because:
          "2 × 3 - (-1) × (-1) = 6 - 1 = 5. Take the minus signs along: they belong to the numbers that you give to the program.",
      },
    },
    {
      id: "robot",
      title: "A robot in a grid",
      lines: [
        {
          say: "A robot in a grid only has a row and a column. Two whole numbers are enough to know where it is.",
          cue: "grid:row,column,cells,start",
        },
        {
          say: "Down means that the row grows, because rows are counted from the top. Right means that the column grows.",
          cue: "grid:row,column,cells",
        },
        {
          say: "So each key changes one number by one. That is a switch, with a test that keeps the robot inside.",
          text: "So each key changes one number by 1. That is a `switch`, with a test that keeps the robot inside.",
          cue: "keys:9",
        },
        {
          say: "Right, down, down, left takes it from row two, column two to row four, column two.",
          text: "Right, down, down, left takes it from (2, 2) to (4, 2).",
          cue: "grid:start,way,end,cells",
        },
      ],
      stop: {
        question:
          "The robot is at row 1, column 3 of this 4 × 4 grid. The keys are U, L, D. Where is it, when it can't leave the grid?",
        say: "The robot is at row one, column three of this grid. The keys are up, left, down. Where is it, when it can't leave the grid?",
        choices: [
          "Row 1, column 2",
          "Row 2, column 4",
          "Row 2, column 2",
          "Row 0, column 2",
        ],
        answer: 2,
        because:
          "U is not possible in row 1, so nothing happens. L takes it to column 2, and D to row 2.",
      },
    },
    {
      id: "sensor",
      title: "Watch a sensor",
      lines: [
        {
          say: "Store the readings of a sensor in an array. Then a loop compares each one with the limit.",
          cue: "alarm:fine,over,index,limit",
        },
        {
          say: "Two of them exceed one hundred. The value of exactly one hundred doesn't, so be careful with the sign.",
          text: "Two of them exceed 100. The value of exactly 100 doesn't, so take `>` and not `>=`.",
          cue: "alarm:over,limit",
        },
        {
          say: "As a function, it gets the address of the first reading, and how many there are. It returns the number of alarms.",
          cue: "count:7",
        },
      ],
    },
    {
      id: "files",
      title: "Text files",
      lines: [
        {
          say: "Data often comes in a file. Open it with f open: r to read, w to write. Then use f scan f and f print f.",
          text: "Data often comes in a file. Open it with `fopen`: `r` to read, `w` to write. Then use `fscanf` and `fprintf`.",
          cue: "files:in,program,out",
        },
        {
          say: "How long is the file? You don't need to know. The loop goes on while f scan f still reads one word.",
          text: "How long is the file? You don't need to know. The loop goes on while `fscanf` still reads one word.",
          cue: "fileCode:5",
        },
        {
          say: "At the end, close both files, or the last lines may be missing. And take care: w deletes what was in the file.",
          text: "At the end, close both files, or the last lines may be missing. And take care: `w` deletes what was in the file.",
          cue: "fileCode:7",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "First show the engineering: the equations, the formula, or the drawing with row and column. It earns marks by itself.",
          cue: "write:1",
        },
        {
          say: "Then read, check, work out and print, with the unit.",
          cue: "write:4",
        },
        {
          say: "Test the program on paper with one case. If it is a circuit, put the result back into the equations.",
          cue: "write:5",
        },
        {
          say: "And if they ask why C: fast, small, close to the hardware, and at home on every controller.",
          cue: "why:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const v1 = rand.of([4, 6, 10]);
    const v2 = rand.of([2, 3, 5]);
    const [a1, b1, a2, b2] = rand.of([
      [3, -1, -1, 2],
      [5, -2, -2, 3],
      [4, -1, -3, 5],
    ]);
    const c1 = a1 * v1 + b1 * v2;
    const c2 = a2 * v1 + b2 * v2;
    const keys = rand.of(["RRDL", "DDRU", "LLDR", "UURR", "DRRR"]);
    let r = 2;
    let c = 2;
    for (const key of keys) {
      if (key === "U" && r > 1) r--;
      if (key === "D" && r < 4) r++;
      if (key === "L" && c > 1) c--;
      if (key === "R" && c < 4) c++;
    }
    const temps = rand.mix([91, 100, 103, 97, 112, 108]).slice(0, 5);
    const over = temps.filter((t) => t > 100);
    const [out, input] = rand.of([
      [450, 600],
      [320, 400],
      [90, 150],
    ]);
    const share = Math.round((out / input) * 100);
    const u = rand.of([12, 20, 24]);
    return [
      number(
        `What does this program print for the equations $${a1}V_1 - ${b1 === -1 ? "" : -b1}V_2 = ${c1}$ and $-${a2 === -1 ? "" : -a2}V_1 + ${b2}V_2 = ${c2}$?${listing(`
#include <stdio.h>
int main() {
  float a1 = ${a1}, b1 = ${b1}, c1 = ${c1};
  float a2 = ${a2}, b2 = ${b2}, c2 = ${c2};
  float D = a1 * b2 - a2 * b1;
  printf("%.0f",
         (c1 * b2 - c2 * b1) / D);
  return 0;
}`)}`,
        v1,
        "",
        `It prints $V_1$. $D = ${a1} \\cdot ${b2} - (${a2})(${b1}) = ${a1 * b2 - a2 * b1}$. The top is $${c1} \\cdot ${b2} - (${c2})(${b1}) = ${c1 * b2 - c2 * b1}$, so $V_1 = ${v1}$.`,
        0.5,
      ),
      number(
        `The robot starts at row 2, column 2 of a 4 × 4 grid. Rows are counted from the top. What does this program print?${listing(`
#include <stdio.h>
int main() {
  char *k = "${keys}";
  int r = 2, c = 2, i;
  for (i = 0; k[i] != '\\0'; i++)
    switch (k[i]) {
      case 'U': if (r > 1) r--; break;
      case 'D': if (r < 4) r++; break;
      case 'L': if (c > 1) c--; break;
      case 'R': if (c < 4) c++;
    }
  printf("%d", r * 10 + c);
  return 0;
}`)}`,
        r * 10 + c,
        "",
        `U and D change the row, L and R the column. A key that would lead out of the grid changes nothing. After ${[...keys].join(", ")} it is at row ${r}, column ${c}. That prints ${r} × 10 + ${c} = ${r * 10 + c}.`,
        0.5,
      ),
      number(
        `What does this program print?${listing(`
#include <stdio.h>
int alarms(int *t, int n) {
  int i, k = 0;
  for (i = 0; i < n; i++)
    if (*(t + i) > 100)
      k++;
  return k;
}
int main() {
  int t[5] = {${temps.join(", ")}};
  printf("%d", alarms(t, 5));
  return 0;
}`)}`,
        over.length,
        "",
        `Above 100 are ${over.join(", ")}. A value of exactly 100 would not count, because the test is \`>\`.`,
        0.5,
      ),
      choice(
        rand,
        `A machine takes ${input} W and gives ${out} W. \`int out = ${out}, in = ${input}; printf("%d", out / in * 100);\` What is printed?`,
        ["0", String(share), String(out / input), "100"],
        `Both are whole numbers, so \`out / in\` is 0, and 0 × 100 is 0. The efficiency is ${share}%. Take \`float\`, or write \`100 * out / in\`.`,
      ),
      order(
        rand,
        "A program reads numbers from a text file and prints their sum. Put the lines in order.",
        [
          '`f = fopen("data.txt", "r");`',
          "`if (f == NULL) return 1;`",
          '`while (fscanf(f, "%d", &x) == 1) sum += x;`',
          "`fclose(f);`",
        ],
        "Check that the file could be opened before you read from it. Close it only after the last value has been read.",
      ),
      choice(
        rand,
        'A file `log.txt` has 200 lines. The program calls `fopen("log.txt", "w")` and writes one line. What is in the file after `fclose`?',
        ["Only the new line", "201 lines", "The 200 old lines", "Nothing"],
        'Mode `w` starts with an empty file, so the old lines are lost. `"a"` adds to the end, and `"r"` only reads.',
      ),
      number(
        `A source of ${u} V feeds $R_1$ = 2 Ω and, behind it, $R_2$ = 6 Ω to ground. The node between them has the voltage $V$. Its equation is $\\frac{V - ${u}}{2} + \\frac{V}{6} = 0$. What should a right program print for $V$?`,
        tidy(u * 0.75),
        "V",
        `Times 6: $3V - ${3 * u} + V = 0$, so $V = ${3 * u} / 4 = ${tidy(u * 0.75)}$ V. It is the voltage divider, ${u} × 6 / 8. A case like this is good for a test.`,
      ),
    ];
  },
  written: [
    (rand) => {
      const [volt, r1, r2, r3, r4, v1, v2] = rand.of([
        [18, 4, 2, 12, 4, 9, 6],
        [20, 5, 5, 10, 5, 10, 5],
        [24, 2, 6, 12, 6, 18, 9],
      ]);
      return {
        ask: `A source of ${volt} V feeds node 1 through $R_1$ = ${r1} Ω. $R_2$ = ${r2} Ω joins node 1 and node 2. $R_3$ = ${r3} Ω leads from node 1 to ground, and $R_4$ = ${r4} Ω from node 2 to ground. The minus side of the source is ground. Write a C program that reads the source and the four resistances and prints the node voltages $V_1$ and $V_2$. What does it print here?`,
        guide: [
          [
            2,
            "The two node equations: $\\left(\\frac{1}{R_1}+\\frac{1}{R_2}+\\frac{1}{R_3}\\right)V_1 - \\frac{1}{R_2}V_2 = \\frac{V_s}{R_1}$ and $-\\frac{1}{R_2}V_1 + \\left(\\frac{1}{R_2}+\\frac{1}{R_4}\\right)V_2 = 0$",
          ],
          [
            1,
            `Read the values, and make the six numbers${listing(`
#include <stdio.h>
int main() {
  float vs, r1, r2, r3, r4, D;
  float a1, b1, c1, a2, b2, c2;
  scanf("%f", &vs);
  scanf("%f %f", &r1, &r2);
  scanf("%f %f", &r3, &r4);
  a1 = 1/r1 + 1/r2 + 1/r3;
  b1 = -1/r2;
  c1 = vs/r1;
  a2 = -1/r2;
  b2 = 1/r2 + 1/r4;
  c2 = 0;`)}`,
          ],
          [
            1,
            `Cramer's rule${listing(`
  D = a1 * b2 - a2 * b1;
  printf("V1 = %.2f V\\n",
         (c1 * b2 - c2 * b1) / D);
  printf("V2 = %.2f V\\n",
         (a1 * c2 - a2 * c1) / D);
  return 0;
}`)}`,
          ],
          [
            1,
            `It prints \`V1 = ${v1.toFixed(2)} V\` and \`V2 = ${v2.toFixed(2)} V\`. Check at node 1: ${volt - v1} V over ${r1} Ω bring ${tidy((volt - v1) / r1)} A, and ${tidy(v1 / r3)} A + ${tidy((v1 - v2) / r2)} A leave`,
          ],
        ],
        figure: {
          label: `A source of ${volt} volts, ${r1} ohms to node V1, ${r3} ohms from V1 to ground, ${r2} ohms from V1 to V2, and ${r4} ohms from V2 to ground.`,
          draw: circuit(volt, [r1, r2, r3, r4]),
        },
      };
    },
    (rand) => {
      const limit = rand.of([40, 60, 80]);
      return {
        ask: `A text file \`temp.txt\` holds the names of an unknown number of motors, each with its temperature, such as \`pump 52.5\`. Write a C program that writes the names of all motors above ${limit} °C into a second file \`hot.txt\`, and prints how many there are.`,
        guide: [
          [
            1.5,
            `Open one file to read and one to write, and check the first${listing(`
#include <stdio.h>
int main() {
  FILE *in, *out;
  char name[30];
  float t;
  int k = 0;
  in = fopen("temp.txt", "r");
  if (in == NULL) {
    printf("No file");
    return 1;
  }
  out = fopen("hot.txt", "w");`)}`,
          ],
          [
            1.5,
            `Read until the end: \`fscanf\` returns 2 as long as it finds a name and a number${listing(`
  while (fscanf(in, "%29s %f",
                name, &t) == 2)`)}`,
          ],
          [
            1,
            `Compare, write and count${listing(`
    if (t > ${limit}) {
      fprintf(out, "%s\\n", name);
      k++;
    }`)}`,
          ],
          [
            1,
            `Close both files, and print the number${listing(`
  fclose(in);
  fclose(out);
  printf("%d", k);
  return 0;
}`)}`,
          ],
        ],
      };
    },
  ],
  past: {
    test: [],
    final: [
      "17282307-3593-4a67-bbdc-14558216e0c5",
      "fade837b-4692-4431-9f42-1be6464ba0f1",
      "e3847157-62b0-443f-af85-ec0ca4643050",
      "a8c96f2f-0519-4725-8478-e8ce993ab332",
      "e22722fb-15ae-4c7a-b999-4e8df43e5dae",
      "98d1f052-db22-4f2b-93ee-37b7e66a1fbf",
    ],
  },
};
export default lesson;
