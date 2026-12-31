import { arrow, box, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { code, listing } from "../cse-2187/parts-cpp";
import { strip } from "./parts-cse1288-lab";

const parts = [
  ["12", "servo", "450"],
  ["15", "relay", "90"],
  ["21", "gear", "120"],
];
const members = ["id", "name", "price"];

const lesson: Lesson = {
  id: "lab-structures",
  course: "CSE 1288",
  title: "Structures: a list of parts, read and printed",
  topics: ["Structures: input and output of records"],
  asked:
    "The tenth lab of the 24 series: define a structure with a number, a text and a price, read several of them, and print them all. We have no list of the viva, so our questions follow from the task.",
  recap: "board",
  stages: {
    record: {
      label:
        "One variable p of the type struct Part. It has three members: id with 12, name with servo, and price with 450.",
      draw: [
        text(200, 26, "struct Part p", { part: "name" }),
        box(60, 60, 280, 290, [], { part: "name" }),
        members.map((member, i) => [
          box(80, 82 + i * 86, 240, 66, parts[0][i], { part: member }),
          text(376, 115 + i * 86, `p.${member}`, {
            part: member,
            at: "start",
            tone: "action",
          }),
          text(520, 115 + i * 86, ["int", "char [20]", "float"][i], {
            part: member,
            at: "start",
            tone: "soft",
          }),
        ]),
      ],
    },
    type: {
      steps: code(
        "struct Part {",
        "  int id;",
        "  char name[20];",
        "  float price;",
        "};",
        "struct Part p[50];",
      ),
    },
    list: {
      label:
        "Three records side by side: p 0 with 12, servo, 450, then p 1 with 15, relay, 90, then p 2 with 21, gear, 120.",
      draw: [
        parts.map((values, i) => [
          text(196 + i * 180, 40, `p[${i}]`, { part: `p${i}` }),
          values.map((value, j) =>
            box(116 + i * 180, 76 + j * 78, 160, 64, value, {
              part: `p${i} ${members[j]}${i}`,
            }),
          ),
        ]),
        members.map((member, j) =>
          text(100, 108 + j * 78, member, {
            part: "members",
            tone: "soft",
            at: "end",
          }),
        ),
        text(340, 360, "p[1].price is 90", {
          part: "price1",
          only: true,
          tone: "action",
        }),
        text(340, 360, "p[2].name is gear", {
          part: "name2",
          only: true,
          tone: "action",
        }),
      ],
    },
    read: {
      steps: code(
        "for (int i = 0; i < n; i++) {",
        '  scanf("%d", &p[i].id);',
        "  getchar();",
        "  fgets(p[i].name, 20, stdin);",
        '  scanf("%f", &p[i].price);',
        "}",
      ),
    },
    waiting: {
      label:
        "What waits at the keyboard: 1, 2, Enter, s, e, r, v, o, Enter. Scanf takes the 1 and the 2. The Enter after them stays and waits. Fgets would stop at it at once. Getchar takes it away.",
      draw: [
        strip(
          25,
          120,
          70,
          ["1", "2", "\\n", "s", "e", "r", "v", "o", "\\n"],
          (i) => ({
            part: i < 2 ? `c${i} id` : i === 2 ? "c2 enter" : `c${i} text`,
            tone: i === 2 ? "action" : "ink",
          }),
          { index: false },
        ),
        text(95, 60, "scanf", { part: "id" }),
        arrow(95, 78, 95, 114, { part: "id" }),
        text(200, 290, "still waits here", {
          part: "wait",
          only: true,
          tone: "action",
        }),
        arrow(200, 266, 200, 192, { part: "wait", only: true, tone: "action" }),
        text(200, 290, "getchar", { part: "take", only: true, tone: "action" }),
        arrow(200, 266, 200, 192, { part: "take", only: true, tone: "action" }),
        text(445, 60, "fgets", { part: "text" }),
        arrow(445, 78, 445, 114, { part: "text" }),
      ],
    },
    print: {
      steps: code(
        "for (int i = 0; i < n; i++) {",
        '  printf("%d ", p[i].id);',
        '  printf("%s", p[i].name);',
        '  printf("%.2f\\n", p[i].price);',
        "}",
      ),
    },
    best: {
      steps: code(
        "int best = 0;",
        "for (int i = 1; i < n; i++)",
        "  if (p[i].price >",
        "      p[best].price)",
        "    best = i;",
        'printf("%s", p[best].name);',
      ),
    },
    errors: {
      head: ["gcc says", "Look for"],
      rows: [
        ["`expected ';'` near the structure", "the `;` after the last brace"],
        ["`unknown type name 'Part'`", "the word `struct` is missing"],
        ["`has no member named`", "a typo behind the dot"],
        [
          "`assignment to expression with array type`",
          "use `strcpy` for a text",
        ],
      ],
    },
    board: {
      points: [
        "A structure: different types under one name",
        "Dot for a member: `p[i].price`",
        "`&` for numbers in `scanf`, none for the text",
        "`getchar()` takes the waiting Enter away",
        "Structures copy with `=`, but don't compare with `==`",
      ],
    },
  },
  scenes: [
    {
      id: "record",
      title: "What belongs together",
      lines: [
        {
          say: "Our store has parts. Each part has a number, a name and a price. These are three types, so one array can't hold them.",
          cue: "record:id,name,price",
        },
        {
          say: "A structure puts them under one name. The three things inside are its members.",
          cue: "record",
        },
        {
          say: "You reach a member with a dot: first the variable, then the dot, then the member.",
          text: "You reach a member with a dot: first the variable, then the dot, then the member, such as `p.price`.",
          cue: "record:price",
        },
        {
          say: "Define the type above main. It takes no memory yet, it is only the plan. And don't forget the semicolon at its end.",
          text: "Define the type above `main`. It takes no memory yet, it is only the plan. And don't forget the `;` at its end.",
          cue: "type:5",
        },
      ],
    },
    {
      id: "list",
      title: "Many records",
      lines: [
        {
          say: "Now make an array of them. Each box of the array is a whole record.",
          cue: "list:p0,p1,p2",
        },
        {
          say: "So first the index picks the record, and then the dot picks the member.",
          cue: "list:price1,members",
        },
        {
          say: "And p of two is the third part, because the index starts at zero. Its name is gear.",
          text: "And `p[2]` is the third part, because the index starts at 0. Its name is `gear`.",
          cue: "list:name2,members",
        },
        {
          say: "In the loop, the index is i. Read one member after another, and then the next record.",
          text: "In the loop, the index is `i`. Read one member after another, and then the next record.",
          cue: "read:6",
        },
      ],
      stop: {
        question: "How do you read the price of the third part?",
        choices: [
          '`scanf("%f", &p.price[2]);`',
          '`scanf("%f", &p[3].price);`',
          '`scanf("%f", &p[2].price);`',
          '`scanf("%f", p[2].price);`',
        ],
        answer: 2,
        because:
          "The third record has the index 2, and the index belongs to `p`, not to the member. The price is a number, so `scanf` needs its address.",
      },
    },
    {
      id: "waiting",
      title: "The name that stays empty",
      lines: [
        {
          say: "Here is the trap of this lab. You type twelve and press enter. Scan f takes the twelve, and leaves the enter.",
          text: "Here is the trap of this lab. You type 12 and press Enter. `scanf` takes the 12, and leaves the Enter.",
          cue: "waiting:id,enter,wait",
        },
        {
          say: "F gets reads until an enter. It finds one at once, and so the name is empty before you can type.",
          text: "`fgets` reads until an Enter. It finds one at once, and so the name is empty before you can type.",
          cue: "waiting:enter,wait",
        },
        {
          say: "So take the enter away first. Get char reads exactly one character.",
          text: "So take the Enter away first. `getchar()` reads exactly one character.",
          cue: "waiting:enter,take,text",
        },
        {
          say: "Numbers don't have this problem. Scan f skips blanks and enters in front of a number.",
          text: "Numbers don't have this problem. `scanf` skips spaces and Enters in front of a number.",
          cue: "read:5",
        },
      ],
      stop: {
        question:
          "`getchar()` is missing. The user types 12, Enter, servo, Enter. What is in `name`?",
        say: "The call of get char is missing. The user types twelve, enter, servo, enter. What is in the name?",
        choices: [
          "`servo`",
          "Only the Enter, `\\n`",
          "`12`",
          "Whatever was there before",
        ],
        answer: 1,
        because:
          "`fgets` stops at the Enter that was left behind, and stores it. Then the `scanf` for the price meets `servo`, which is no number, and the price isn't read either.",
      },
    },
    {
      id: "use",
      title: "Print, and find something",
      lines: [
        {
          say: "Printing is the same loop. The name brings its own enter from f gets, so don't add a second one.",
          text: "Printing is the same loop. The name brings its own Enter from `fgets`, so don't add a second one.",
          cue: "print:5",
        },
        {
          say: "To find the most expensive part, compare the prices, but remember the index. With it, you can print the name.",
          cue: "best:6",
        },
        {
          say: "If gcc complains, look at the end of the structure first, and at the word struct.",
          text: "If `gcc` complains, look at the end of the structure first, and at the word `struct`.",
          cue: "errors:2",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Say why three arrays would be worse: the values of one part could get apart.",
          cue: "board:1",
        },
        {
          say: "Explain the dot, and which members need an ampersand.",
          cue: "board:3",
        },
        {
          say: "Take get char out in front of the board, and explain what you see.",
          text: "Take `getchar()` out in front of the board, and explain what you see.",
          cue: "board:4",
        },
      ],
    },
  ],
  practice: (rand) => {
    const price = rand.mix([120, 450, 90, 300]).slice(0, 3);
    const pieces = rand.mix([2, 3, 5]);
    const total = price.reduce((sum, one, i) => sum + one * pieces[i], 0);
    const [x, y] = rand.of([
      [40, 75],
      [60, 25],
      [30, 90],
    ]);
    const letters = rand.of([12, 16, 24]);
    const id = rand.of([7, 15, 31]);
    return [
      number(
        `What does this program print?${listing(`
struct Part { int price; int pieces; };
int main() {
  struct Part p[3] = {{${price[0]}, ${pieces[0]}}, {${price[1]}, ${pieces[1]}}, {${price[2]}, ${pieces[2]}}};
  int sum = 0;
  for (int i = 0; i < 3; i++)
    sum += p[i].price * p[i].pieces;
  printf("%d", sum);
}`)}`,
        total,
        "",
        `Price times pieces, for each record: $${price.map((one, i) => `${one} \\cdot ${pieces[i]}`).join(" + ")} = ${total}$.`,
        0.1,
      ),
      number(
        `What does this program print?${listing(`
struct Tank { int litres; };
int main() {
  struct Tank a = {${x}}, b;
  b = a;
  a.litres = ${y};
  printf("%d", a.litres + b.litres);
}`)}`,
        x + y,
        "",
        `\`b = a\` copies all members, so \`b\` has ${x}. After that they are two records. Changing \`a\` to ${y} doesn't touch \`b\`: $${y} + ${x} = ${x + y}$.`,
        0.5,
      ),
      number(
        `An \`int\` and a \`float\` take 4 bytes each, a \`char\` takes 1. How many bytes do the members of \`struct Tool { int id; char name[${letters}]; float price; };\` need together?`,
        8 + letters,
        "bytes",
        `$4 + ${letters} + 4 = ${8 + letters}$. \`sizeof\` can give more when the compiler leaves gaps. With \`char name[10]\` it gives 20 and not 18, because the \`float\` starts at a multiple of 4.`,
        0.5,
      ),
      sort(
        rand,
        "`struct Part` has `int id`, `char name[20]` and `float price`. `p` and `q` are two of them. Does the line compile?",
        {
          "It compiles": [
            "`p = q;`",
            '`strcpy(p.name, "gear");`',
            "`p.id = q.id + 1;`",
          ],
          "It doesn't": [
            '`p.name = "gear";`',
            "`if (p == q) p.id = 0;`",
            "`Part.id = 3;`",
          ],
        },
        "Whole records can be copied, but not compared. An array can't be assigned, not even inside a record. And `Part` is the plan, not a variable.",
      ),
      order(
        rand,
        "Read one part and print it. Put the lines in order.",
        [
          "`struct Part { int id; char name[20]; };`",
          "`int main() {`",
          "`struct Part p;`",
          '`scanf("%d", &p.id);`',
          "`getchar();`",
          "`fgets(p.name, 20, stdin);`",
          '`printf("%d %s", p.id, p.name);`',
          "`}`",
        ],
        "The type comes before the variable, and the variable before the input. The number is asked for first, because `getchar` clears the Enter behind it, and only then comes the text.",
      ),
      rand.of([
        () =>
          choice(
            rand,
            `The user types \`${id}\`, Enter, \`step motor\`, Enter. \`id\` is read with \`scanf("%d", &p.id);\` and then the name with \`scanf("%s", p.name);\`. What is in \`p.name\`?`,
            ["`step`", "`step motor`", "Only the Enter", "`motor`"],
            "`%s` skips the waiting Enter, but it stops at the first space. `motor` waits for the next input, and spoils it.",
          ),
        () =>
          choice(
            rand,
            "Which line prints the name of the last of `n` parts?",
            [
              '`printf("%s", p[n - 1].name);`',
              '`printf("%s", p[n].name);`',
              '`printf("%s", p.name[n - 1]);`',
              '`printf("%c", p[n - 1].name);`',
            ],
            "The last index is `n - 1`, and it belongs to the array `p`. A text is printed with `%s`.",
          ),
      ])(),
    ];
  },
  viva: [
    {
      ask: "What is a structure?",
      say: "A type of my own that puts variables of different types under one name.",
    },
    {
      ask: "What is the difference between an array and a structure?",
      say: "An array has values of one type, reached with an index. A structure has members of different types, reached with their names.",
    },
    {
      ask: "Does the definition of a structure take memory?",
      say: "No. It is only the plan. Memory is taken when I declare a variable of this type.",
    },
    {
      ask: "How do you reach a member through a pointer?",
      say: "With an arrow, made of a minus and a greater sign. It is short for a star, brackets and a dot.",
    },
    {
      ask: "Why do you call get char after reading the number?",
      say: "Scan f leaves the enter key in the input. Without get char, f gets would read only that enter.",
    },
    {
      ask: "Why is there no ampersand before the name?",
      say: "The name is an array, so it already stands for an address. The number and the price need the ampersand.",
    },
    {
      ask: "Why can't you write a text into the name with an equal sign?",
      say: "An array can't be assigned. I copy the letters with string copy.",
    },
    {
      ask: "Can you copy one structure into another?",
      say: "Yes, with an equal sign. All members are copied. But to compare two, I have to compare the members one by one.",
    },
    {
      ask: "What happens if the user wants more books or parts than your array has?",
      say: "The loop would write outside the array. So I check the number first and refuse one that is too big.",
    },
    {
      ask: "What is the difference between a structure and a union?",
      say: "In a structure, each member has its own memory. In a union, all members share the same memory, so only one is valid at a time.",
    },
    {
      ask: "Why can size of give more than the sum of the members?",
      say: "The compiler leaves small gaps, so that each member starts at an address that fits its type.",
    },
  ],
};
export default lesson;
