import { box, line, path, text } from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { bytes, code, hot, listing, sizeOf, sizes } from "./parts-cse1287-c";

const people = [
  ["1", "Rafi", "3.61"],
  ["2", "Mitu", "3.84"],
  ["3", "Jui", "3.47"],
];

const lesson: Lesson = {
  id: "c-structures",
  course: "CSE 1287",
  title: "Structures and unions",
  topics: ["Structure abdominal"],
  asked:
    "Every final from 2016 to 2024 asked for it, for 3 to 6 marks: how a structure differs from a union or an array, the size of a structure, or a program that keeps the data of students or players.",
  recap: "write",
  stages: {
    card: {
      label:
        "One variable r with three members of different types: id with 7, speed with 1.5 and name with Rover.",
      draw: [
        text(340, 14, "struct Robot r", { part: "r" }),
        path("M130 46h420v320h-420z", { part: "r" }),
        [
          ["id", "7", 110],
          ["speed", "1.5", 110],
          ["name", "Rover", 220],
        ].map(([name, value, w], i) => [
          text(162, 104 + i * 102, String(name), {
            at: "start",
            part: String(name),
          }),
          box(280, 72 + i * 102, Number(w), 64, String(value), {
            part: String(name),
            tone: "action",
          }),
        ]),
        text(100, 104, "int", { at: "end", part: "types", small: true }),
        text(100, 206, "float", { at: "end", part: "types", small: true }),
        text(100, 308, "char", { at: "end", part: "types", small: true }),
      ],
    },
    declare: {
      steps: code(
        "struct Robot {",
        "  int id;",
        "  float speed;",
        "  char name[20];",
        "};",
        "struct Robot r;",
      ),
    },
    access: {
      head: ["You have", "Write"],
      rows: [
        ["the variable `r`", "`r.speed = 1.5;`"],
        ["a string in it", '`strcpy(r.name, "Rover");`'],
        ["a pointer `p = &r`", "`p->speed = 1.5;`"],
        ["both mean the same", "`(*p).speed`"],
      ],
    },
    list: {
      label:
        "An array s with three students. Each has a roll number, a name and a CGPA. s[1] is the second row: 2, Mitu, 3.84. The dot picks one box of it.",
      draw: [
        ["roll", "name", "cgpa"].map((one, j) =>
          text(160 + j * 160 + 80, 50, one, { part: `head ${one}` }),
        ),
        people.map((one, i) => [
          text(126, 118 + i * 80, `s[${i}]`, { part: `s${i}`, at: "end" }),
          one.map((value, j) =>
            box(160 + j * 160, 84 + i * 80, 160, 68, value, {
              part: `s${i} v${i}${j}`,
              tone: i === 1 && j === 2 ? "action" : "ink",
            }),
          ),
        ]),
        text(560, 366, "s[1].cgpa", { part: "v12", tone: "action" }),
      ],
    },
    loop: {
      steps: code(
        "struct Student s[3];",
        "for (i = 0; i < 3; i++)",
        '  scanf("%d %s %f",',
        "    &s[i].roll, s[i].name,",
        "    &s[i].cgpa);",
        "for (i = 0; i < 3; i++)",
        "  if (s[i].roll == 2)",
        '    printf("%s", s[i].name);',
      ),
    },
    padding: {
      label:
        "The bytes of two structures in rows of eight. In the order char c, double d, int i, there are seven unused bytes behind c and four behind i, 24 bytes in all. In the order d, i, c only three bytes are unused, 16 in all.",
      draw: [
        text(20, 62, "c, d, i", { at: "start", part: "one" }),
        bytes(150, 6, "c.......ddddddddiiii....", "one one"),
        text(600, 90, "24", { part: "one", tone: "action" }),
        line(20, 208, 660, 208, { tone: "soft" }),
        text(20, 292, "d, i, c", { at: "start", part: "two" }),
        bytes(150, 238, "ddddddddiiiic...", "two two"),
        text(600, 294, "16", { part: "two", tone: "action" }),
        text(330, 384, "dashed: not used", { part: "one two", small: true }),
      ],
    },
    union: {
      label:
        "A structure with int i, float f and char c has a place for each of them, side by side, 12 bytes. A union with the same members has one place of 4 bytes, which i, f and c share.",
      draw: [
        text(20, 100, "struct", { at: "start", part: "struct" }),
        [
          ["i", 4],
          ["f", 4],
          ["c", 1],
        ].map(([name, size], i) =>
          box(150 + i * 152, 68, Number(size) * 38, 64, String(name), {
            part: "struct",
          }),
        ),
        box(492, 68, 114, 64, [], {
          part: "struct",
          dashed: true,
          tone: "soft",
        }),
        text(378, 166, "12 bytes", { part: "struct", small: true }),
        text(20, 290, "union", { at: "start", part: "union" }),
        box(150, 258, 152, 64, "i, f, c", { part: "union", tone: "action" }),
        path("M150 246V226H302V246", { part: "union", tone: "action" }),
        text(226, 356, "4 bytes", {
          part: "union",
          tone: "action",
          small: true,
        }),
        text(480, 290, "one shared place", { part: "union" }),
      ],
    },
    versus: {
      head: ["", "`struct`", "`union`"],
      rows: [
        ["Places", "one for each", "one for all"],
        ["Size", "sum + padding", "largest member"],
        ["Valid", "all at once", "the last written"],
        ["Use", "data of a robot", "a register in two ways"],
      ],
    },
    array: {
      head: ["", "Array", "Structure"],
      rows: [
        ["Types", "all the same", "may differ"],
        ["Picked by", "index, `a[2]`", "name, `r.speed`"],
        ["`b = a;`", "not allowed", "copies all"],
      ],
    },
    words: {
      head: ["Word", "What for"],
      rows: [
        ["`struct`", "a type made of members"],
        ["`typedef`", "a new, short name for a type"],
        ["`enum`", "names for whole numbers: 0, 1, 2"],
        ["`int a : 3;`", "a member with only 3 bits, from -4 to 3"],
      ],
    },
    write: {
      steps: [
        "One name, members of different types",
        "`struct Name { ... };` with the semicolon",
        "`r.id`, and `p->id` for a pointer",
        "Many: `struct Student s[50];`, then `s[i].cgpa`",
        "Size: large members first saves bytes",
        "Union: one shared place, as large as the largest",
      ],
    },
  },
  scenes: [
    {
      id: "card",
      title: "One card for one robot",
      lines: [
        {
          say: "A robot has a number, a speed and a name. They belong together, but they have three different types.",
          cue: "card:id,speed,name,types",
        },
        {
          say: "An array can't hold them, because it has one type only. A structure can. Its parts are called members.",
          text: "An array can't hold them, because it has one type only. A **structure** can. Its parts are called **members**.",
          cue: "card:r,id,speed,name",
        },
        {
          say: "First describe the type, and don't forget the semicolon behind the brace. This takes no memory yet.",
          cue: "declare:5",
        },
        {
          say: "Then make a variable of it. Only now there is a box in memory.",
          cue: "declare:6",
        },
        {
          say: "A dot picks one member. With a pointer to the structure, you write an arrow instead.",
          text: "A dot picks one member. With a pointer to the structure, you write `->` instead.",
          cue: "access:4",
        },
      ],
    },
    {
      id: "many",
      title: "A whole list of them",
      lines: [
        {
          say: "For many students, make an array of structures. Each row is one student.",
          cue: "list:s0,s1,s2,head",
        },
        {
          say: "First pick the row with the index, then the member with the dot. This is the grade of the second student.",
          text: "First pick the row with the index, then the member with the dot. `s[1].cgpa` is the grade of the second student.",
          cue: "list:s1,v12,cgpa",
        },
        {
          say: "A loop reads all of them. A name is an array already, so scan f gets it without the and sign.",
          text: "A loop reads all of them. A name is an array already, so `scanf` gets it without the `&`.",
          cue: "loop:5",
        },
        {
          say: "A second loop looks for the right row and prints from it.",
          cue: "loop:8",
        },
      ],
      stop: {
        question:
          "`struct Student s[50];` How do you write the `name` of the first student?",
        say: "The array s holds fifty students. How do you write the name of the first one?",
        choices: ["`s.name[0]`", "`s[0].name`", "`s[1].name`", "`name.s[0]`"],
        answer: 1,
        because:
          "`s` is an array, so the index belongs to it: `s[0]` is the first student. Then the dot picks the member. Indexes start at 0.",
      },
    },
    {
      id: "size",
      title: "How large is it?",
      lines: [
        {
          say: "Take a char, a double and an int. Together they have thirteen bytes. But the structure takes twenty four.",
          text: "Take a `char`, a `double` and an `int`. Together they have 13 bytes. But the structure takes 24.",
          cue: "padding:one",
        },
        {
          say: "The processor reads memory in steps. So a double starts only at a multiple of eight. Seven bytes behind c stay empty.",
          text: "The processor reads memory in steps. So a `double` starts only at a multiple of 8. Seven bytes behind `c` stay empty.",
          cue: "padding:onec,onefree,oned",
        },
        {
          say: "The end is filled up too, to a multiple of the largest member. In an array, the next one then starts at the right place.",
          cue: "padding:onei,onefree,one",
        },
        {
          say: "Put the largest members first, and the small ones fit into the gaps. Now it takes only sixteen bytes.",
          text: "Put the largest members first, and the small ones fit into the gaps. Now it takes only 16 bytes.",
          cue: "padding:two,twod,twoi,twoc,twofree",
        },
        {
          say: "These unused bytes are called padding. In the exam, add the members first, and then say where padding comes.",
          text: "These unused bytes are called **padding**. In the exam, add the members first, and then say where padding comes.",
          cue: "padding:onefree,twofree",
        },
      ],
      stop: {
        question:
          "`struct { char a; int b; char c; }` An `int` has 4 bytes and starts at a multiple of 4. How many bytes does it take?",
        say: "This structure has a char, an int and another char. An int has four bytes, and starts at a multiple of four. How many bytes does it take?",
        choices: ["6", "8", "9", "12"],
        answer: 3,
        because:
          "1 byte and 3 unused ones, then 4, then 1 byte and 3 unused ones at the end. With `b` first, it would be 4 + 1 + 1 + 2 = 8.",
      },
    },
    {
      id: "union",
      title: "Union: one place for all",
      lines: [
        {
          say: "In a structure, every member has a place of its own. So all of them are valid at the same time.",
          cue: "union:struct",
        },
        {
          say: "In a union, all members share one place. It is as large as the largest of them.",
          text: "In a **union**, all members share one place. It is as large as the largest of them.",
          cue: "union:union",
        },
        {
          say: "So write f, and the value of i is gone. Only the member that you wrote last is valid.",
          text: "So write `f`, and the value of `i` is gone. Only the member that you wrote last is valid.",
          cue: "versus:3",
        },
        {
          say: "It saves memory in a small controller. It also shows the same bytes in two ways, as one register or as its single bytes.",
          cue: "versus:4",
        },
        {
          say: "These words belong here too. A bit field with three bits can't hold seven: with a sign, the bits one, one, one mean minus one.",
          text: "These words belong here too. A **bit field** with 3 bits can't hold 7: with a sign, the bits 111 mean -1.",
          cue: "words:4",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define a structure, declare one, and use the dot. That is the first half of nearly every question.",
          cue: "write:3",
        },
        {
          say: "Against an array, say: different types, picked by name, and one line copies all of it.",
          cue: "array:3",
        },
        {
          say: "Against a union, draw both in memory. Then size, valid members and use.",
          cue: "union:struct,union",
        },
        {
          say: "In a program: the type above main, an array of it, one loop to read and one to print.",
          text: "In a program: the type above `main`, an array of it, one loop to read and one to print.",
          cue: "write:4",
        },
      ],
    },
  ],
  practice: (rand) => {
    const members = rand.of([
      ["char", "int"],
      ["char", "double", "char"],
      ["int", "double", "char"],
      ["double", "char", "int"],
      ["char", "char", "int"],
    ]);
    const size = sizeOf(members);
    const sum = members.reduce((all, one) => all + sizes[one], 0);
    const long = rand.of([10, 18, 26]);
    const speeds = rand.mix([12, 25, 31, 18]);
    const limit = rand.of([15, 20]);
    const fast = speeds.filter((one) => one > limit);
    const first = rand.of([3, 5, 10]);
    const [x, y] = rand.of([
      [4, 9],
      [6, 2],
      [8, 5],
    ]);
    return [
      number(
        `What does this program print? A \`double\` has 8 bytes and an \`int\` 4, and both start at a multiple of their size.${listing(`
#include <stdio.h>
struct Part {
${members.map((one, i) => `  ${one} ${"abc"[i]};`).join("\n")}
};
int main() {
  printf("%d",
    (int) sizeof(struct Part));
  return 0;
}`)}`,
        size,
        "bytes",
        `The members have ${sum} bytes. Each one starts at a multiple of its own size, and the whole is filled up to a multiple of the largest, ${Math.max(...members.map((one) => sizes[one]))}. That makes ${size}, with ${size - sum} unused bytes.`,
        0.5,
      ),
      number(
        `\`union Data { int id; float speed; char code[${Math.floor(long / 4) * 4}]; };\` How many bytes does a variable of this type take?`,
        Math.floor(long / 4) * 4,
        "bytes",
        `All members share one place, so it is as large as the largest one, the array with ${Math.floor(long / 4) * 4} letters. A structure would take ${Math.floor(long / 4) * 4 + 8}.`,
        0.5,
      ),
      number(
        `What does this program print?${listing(`
#include <stdio.h>
struct Motor {
  int id;
  int speed;
};
int main() {
  struct Motor m[4] = {
    {1, ${speeds[0]}}, {2, ${speeds[1]}},
    {3, ${speeds[2]}}, {4, ${speeds[3]}}};
  int i, s = 0;
  for (i = 0; i < 4; i++)
    if (m[i].speed > ${limit})
      s = s + m[i].speed;
  printf("%d", s);
  return 0;
}`)}`,
        fast.reduce((a, b) => a + b, 0),
        "",
        `Only the speeds above ${limit} count: ${fast.join(" + ")} = ${fast.reduce((a, b) => a + b, 0)}.`,
        0.5,
      ),
      number(
        `What does this program print?${listing(`
#include <stdio.h>
struct Point {
  int x, y;
};
int main() {
  struct Point a = {${x}, ${y}}, b;
  struct Point *p = &a;
  b = a;
  p->x = 1;
  printf("%d", b.x * 10 + a.x);
  return 0;
}`)}`,
        x * 10 + 1,
        "",
        `\`b = a\` copies all members, so \`b.x\` stays ${x}. The pointer leads to \`a\`, so \`a.x\` becomes 1. ${x} × 10 + 1 = ${x * 10 + 1}.`,
        0.5,
      ),
      choice(
        rand,
        "`struct Robot r, *p = &r;` Which line sets the speed through the pointer?",
        [
          "`p->speed = 2;`",
          "`p.speed = 2;`",
          "`*p.speed = 2;`",
          "`r->speed = 2;`",
        ],
        "`p->speed` is short for `(*p).speed`. In `*p.speed`, the dot comes before the star, and `p` itself has no members. `r` is no pointer, so it needs the dot.",
      ),
      sort(
        rand,
        "Array, structure or union?",
        {
          Array: ["All values have the same type", "Picked by an index"],
          Structure: [
            "Members of different types, all valid",
            "At least as large as all members together",
          ],
          Union: [
            "All members share one place",
            "Writing one member destroys the others",
          ],
        },
        "An array has one type and an index. A structure has a place for each member. A union has a single one for all of them.",
      ),
      number(
        `\`enum Mode { STOP, SLOW = ${first}, FAST, TURN };\` What is the value of \`TURN\`?`,
        first + 2,
        "",
        `The names count on by one. \`STOP\` is 0. \`SLOW\` is set to ${first}, so \`FAST\` is ${first + 1} and \`TURN\` is ${first + 2}.`,
        0.5,
      ),
    ];
  },
  written: [
    (rand) => {
      const n = rand.of([4, 6]);
      return {
        ask: `A plant has ${n} machines. Each one has a number, a name and a temperature. Write a C program that keeps them in an array of structures, reads the data from the keyboard, and prints the number and the name of the hottest machine.`,
        guide: [
          [
            1,
            `The structure, above \`main\`${listing(`
#include <stdio.h>
struct Machine {
  int id;
  char name[20];
  float temp;
};`)}`,
          ],
          [
            2,
            `The array, and a loop that reads. \`name\` is an array, so it gets no \`&\`${listing(`
int main() {
  struct Machine m[${n}];
  int i, hot = 0;
  for (i = 0; i < ${n}; i++)
    scanf("%d %19s %f", &m[i].id,
          m[i].name, &m[i].temp);`)}`,
          ],
          [
            1,
            `Keep the index of the hottest one${listing(`
  for (i = 1; i < ${n}; i++)
    if (m[i].temp > m[hot].temp)
      hot = i;`)}`,
          ],
          [
            1,
            `Print two of its members${listing(`
  printf("%d %s", m[hot].id,
         m[hot].name);
  return 0;
}`)}`,
          ],
        ],
      };
    },
    (rand) => {
      const letters = rand.of([10, 30, 50]);
      // 8 for the double, 4 for each of the others, and the text.
      const plain = 1 + 8 + 4 + letters;
      const at = Math.ceil((16 + 4 + letters) / 8) * 8;
      const better = Math.ceil((8 + 4 + 1 + letters) / 8) * 8;
      return {
        ask: `How does a structure differ from a union? Find the size of a variable of this type, and say how the unused bytes can be reduced. A \`double\` has 8 bytes, an \`int\` 4 and a \`char\` 1, and each member starts at a multiple of its size.${listing(`
struct Arm {
  char mode;
  double angle;
  int joints;
  char name[${letters}];
};`)}`,
        guide: [
          [
            1,
            "Structure: a place of its own for each member, and all are valid at once. Union: one shared place, and only the member written last is valid",
          ],
          [
            1,
            "Size: a structure takes the sum of its members plus unused bytes, a union only as much as the largest one, filled up when needed",
          ],
          [1, `The members alone: 1 + 8 + 4 + ${letters} = ${plain} bytes`],
          [
            1.5,
            `With padding: 1 and 7 unused, 8, 4, ${letters}, that is ${20 + letters}. Filled up to a multiple of 8, it is ${at} bytes`,
          ],
          [
            0.5,
            `Put the largest first: \`angle\`, \`joints\`, \`mode\`, \`name\`. Then it takes ${better} bytes`,
          ],
        ],
        figure: {
          label:
            "The first 16 bytes: mode takes one byte and seven are unused, then angle takes eight. Then come joints and name.",
          draw: [
            bytes(180, 60, "m.......aaaaaaaajjjjnnnn"),
            text(150, 88, "mode", { at: "end" }),
            text(150, 144, "angle", { at: "end" }),
            text(150, 200, "joints", { at: "end" }),
            text(456, 262, "name goes on", { small: true, ...hot }),
          ],
        },
      };
    },
  ],
  past: {
    test: ["8ca5cee3-4df7-4cfd-8527-964d11a5640a"],
    final: [
      "05c96ebf-40ac-4b1d-8f4c-7edfcc3c88f7",
      "b80ab7fd-1122-4a9a-bdd4-1ac7817949ae",
      "3228c72d-498c-4bc1-aa24-9fd68e32164d",
      "acd6cab5-da22-45e7-b948-2910299ab081",
      "f7518d02-d333-4c87-a942-43a5a9b3ea7b",
      "77c0c389-314c-4813-a150-d67104a83379",
    ],
  },
};
export default lesson;
