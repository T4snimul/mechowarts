import { arrow, box, dot, line, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { code, listing } from "../cse-2187/parts-cpp";
import { diamond, slant } from "./parts-cse1288-lab";

const lesson: Lesson = {
  id: "lab-conditionals",
  course: "CSE 1288",
  title: "Decisions in C: if, else, and joined conditions",
  topics: ["Study of Conditional Statement, Relational and Logical Operators"],
  asked:
    "The third experiment in the lab manual of the course. You think of a real problem that needs a condition, a comparison and a logical operator, and solve it in C. We have no list of the viva, so our questions follow from the manual.",
  recap: "board",
  stages: {
    range: {
      label:
        "A line of temperatures with marks at 0 and 45 degrees. The condition t at least 0 holds to the right of 0, the condition t at most 45 to the left of 45. Both hold between the marks. Below 0 or above 45 at least one of them fails.",
      draw: [
        line(40, 246, 650, 246, { part: "axis" }),
        line(172, 234, 172, 258, { part: "axis" }),
        line(424, 234, 424, 258, { part: "axis" }),
        text(172, 284, "0", { part: "axis" }),
        text(424, 284, "45", { part: "axis" }),
        text(630, 284, "t in °C", { part: "axis", tone: "soft", at: "end" }),
        dot(424, 58, { part: "high" }),
        arrow(424, 58, 44, 58, { part: "high" }),
        text(234, 28, "t <= 45", { part: "high" }),
        dot(172, 128, { part: "low" }),
        arrow(172, 128, 640, 128, { part: "low" }),
        text(406, 98, "t >= 0", { part: "low" }),
        box(172, 178, 252, 50, "charge", {
          part: "and",
          only: true,
          tone: "action",
        }),
        text(340, 350, "t >= 0 && t <= 45", {
          part: "and",
          only: true,
          tone: "action",
        }),
        box(40, 178, 132, 50, "stop", {
          part: "or",
          only: true,
          tone: "action",
        }),
        box(424, 178, 216, 50, "stop", {
          part: "or",
          only: true,
          tone: "action",
        }),
        text(340, 350, "t < 0 || t > 45", {
          part: "or",
          only: true,
          tone: "action",
        }),
      ],
    },
    signs: {
      head: ["You write", "True when", "For `7` and `4`"],
      rows: [
        ["`a == b`", "equal", "0"],
        ["`a != b`", "not equal", "1"],
        ["`a > b`", "greater", "1"],
        ["`a <= b`", "at most", "0"],
      ],
    },
    joined: {
      head: ["You write", "True when"],
      rows: [
        ["`a && b`", "both are true"],
        ["`a || b`", "at least one is true"],
        ["`!a`", "`a` is false"],
      ],
    },
    ladder: {
      label:
        "Three questions below each other. Is t below 0? Yes: too cold. If not: is t above 45? Yes: too hot. If not: is the charge at least 100? Yes: full. If all answers are no: charging.",
      draw: [
        [
          ["t < 0?", "too cold"],
          ["t > 45?", "too hot"],
          ["charge ≥ 100?", "full"],
        ].map(([ask, says], i) => {
          const y = 40 + i * 116;
          const part = `q${i + 1}`;
          return [
            diamond(186, y, 330, 82, ask, { part }),
            arrow(351, y, 446, y, { part, tone: "action" }),
            text(396, y - 24, "yes", { part, tone: "action" }),
            slant(552, y, 176, says, { part }),
            arrow(186, y + 41, 186, y + 73, { part: `q${i + 2}` }),
            text(222, y + 56, "no", { part: `q${i + 2}` }),
          ];
        }),
        slant(186, 376, 176, "charging", { part: "q4" }),
      ],
    },
    code: {
      steps: code(
        "if (t < 0)",
        '  printf("too cold");',
        "else if (t > 45)",
        '  printf("too hot");',
        "else if (charge >= 100)",
        '  printf("full");',
        "else",
        '  printf("charging");',
      ),
    },
    braces: {
      steps: code("if (t > 45) {", '  printf("too hot");', "  fan = 1;", "}"),
    },
    wrong: {
      head: ["You wrote", "What it does"],
      rows: [
        ["`if (t = 45)`", "puts 45 into `t`, always true"],
        ["`0 <= t <= 45`", "always true"],
        ["`if (t > 45);`", "the `if` ends at the `;`"],
        ["two lines, no braces", "the second one always runs"],
      ],
    },
    tests: {
      head: ["`t`", "`charge`", "It prints"],
      rows: [
        ["`-1`", "`50`", "too cold"],
        ["`0`", "`50`", "charging"],
        ["`45`", "`99`", "charging"],
        ["`46`", "`100`", "too hot"],
        ["`20`", "`100`", "full"],
      ],
    },
    board: {
      points: [
        "`==` compares, `=` stores",
        "True is 1, false is 0. Any other number counts as true",
        "`&&` for inside, `||` for outside",
        "The first true branch wins, the rest is skipped",
        "Test the limits themselves",
      ],
    },
  },
  scenes: [
    {
      id: "problem",
      title: "A problem with a limit",
      lines: [
        {
          say: "The manual wants a real problem of your own. Here is ours. A battery may only be charged between zero and forty five degrees.",
          text: "The manual wants a real problem of your own. Here is ours. A battery may only be charged between 0 °C and 45 °C.",
          cue: "range:axis",
        },
        {
          say: "To compare two values, C has six signs. The answer is a number: one for true, and zero for false.",
          text: "To compare two values, C has six signs: `==`, `!=`, `<`, `>`, `<=`, `>=`. The answer is a number: 1 for true, and 0 for false.",
          cue: "signs:4",
        },
        {
          say: "Two equal signs compare. One alone stores a value. Mixing them up is the most common mistake of this lab.",
          text: "`==` compares. `=` alone stores a value. Mixing them up is the most common mistake of this lab.",
          cue: "signs:1",
        },
      ],
    },
    {
      id: "join",
      title: "Two conditions at once",
      lines: [
        {
          say: "Our battery has two limits. At least zero is true from here to the right.",
          text: "Our battery has two limits. `t >= 0` is true from here to the right.",
          cue: "range:axis,low",
        },
        {
          say: "At most forty five is true from here to the left.",
          text: "`t <= 45` is true from here to the left.",
          cue: "range:axis,high",
        },
        {
          say: "We may charge where both are true. So join them with and.",
          text: "We may charge where both are true. So join them with **and**, `&&`.",
          cue: "range:axis,low,high,and",
        },
        {
          say: "Outside, one wrong value is enough to stop. So there it is or.",
          text: "Outside, one wrong value is enough to stop. So there it is **or**, `||`.",
          cue: "range:axis,or",
        },
        {
          say: "The third one is not. It stands in front of a condition and turns it around.",
          text: "The third one is **not**, `!`. It stands in front of a condition and turns it around.",
          cue: "joined:3",
        },
      ],
      stop: {
        question:
          "Somebody writes `if (0 <= t <= 45)`, as in mathematics. What happens for `t` = 90?",
        say: "Somebody writes the condition as in mathematics: zero, less or equal t, less or equal forty five. What happens for ninety degrees?",
        choices: [
          "It doesn't compile",
          "It is false, as it should be",
          "It is true, and the battery is charged",
          "The program crashes",
        ],
        answer: 2,
        because:
          "C works from the left. `0 <= 90` gives 1, and then `1 <= 45` is true. So it is true for every `t`. With `-Wall` the compiler warns you.",
      },
    },
    {
      id: "ladder",
      title: "One question after another",
      lines: [
        {
          say: "Now each case should print its own message. Ask the first question. If the answer is yes, print, and you are done.",
          cue: "ladder:q1",
        },
        {
          say: "Only if it is no, the next question is asked. So here t can no longer be below zero.",
          text: "Only if it is no, the next question is asked. So here `t` can no longer be below 0.",
          cue: "ladder:q2",
        },
        {
          say: "The last else takes everything that is left. It has no condition of its own.",
          text: "The last `else` takes everything that is left. It has no condition of its own.",
          cue: "ladder:q3,q4",
        },
        {
          say: "In C, that is if, else if, and else. Exactly one of the four messages is printed.",
          text: "In C, that is `if`, `else if`, `else`. Exactly one of the four messages is printed.",
          cue: "code:8",
        },
        {
          say: "Do two lines belong to one if? Then put braces around them.",
          text: "Do two lines belong to one `if`? Then put braces around them.",
          cue: "braces:4",
        },
      ],
      stop: {
        question: "`t` is 60 and `charge` is 100. What does the program print?",
        say: "It has sixty degrees, and the charge is one hundred. What does the program print?",
        choices: ["too hot", "full", "too hot full", "charging"],
        answer: 0,
        because:
          "`t > 45` is asked first and is true. All that comes after it is skipped, so nobody looks at the charge.",
      },
    },
    {
      id: "wrong",
      title: "It compiles, and is still wrong",
      lines: [
        {
          say: "These mistakes compile. With one equal sign, t becomes forty five, and the condition is always true.",
          text: "These mistakes compile. With one equal sign, `t` becomes 45, and the condition is always true.",
          cue: "wrong:1",
        },
        {
          say: "A semicolon behind the bracket ends the if. The next line runs in every case.",
          text: "A semicolon behind the bracket ends the `if`. The next line runs in every case.",
          cue: "wrong:3",
        },
        {
          say: "So test both sides of each limit, and the limit itself.",
          cue: "tests:5",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Say what your real problem is, and where each sign stands in the code.",
          cue: "board:1",
        },
        {
          say: "Say why you took and, and not or. A number line explains it best.",
          text: "Say why you took `&&`, and not `||`. A number line explains it best.",
          cue: "board:3",
        },
        {
          say: "And show the output for a value on the limit.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [low, high] = rand.of([
      [10, 60],
      [5, 40],
      [15, 80],
    ]);
    const [speed, load] = rand.of([
      [1200, 90],
      [900, 40],
      [1500, 60],
      [400, 95],
    ]);
    const fast = speed > 1000;
    const heavy = load > 80;
    const [x, y, z] = rand.of([
      [6, 9, 4],
      [8, 3, 5],
      [7, 7, 2],
    ]);
    const truth = [x > y, x !== y, z <= x, y === z || x > z].map(Number);
    const total = truth[0] * 1 + truth[1] * 2 + truth[2] * 4 + truth[3] * 8;
    const mass = rand.of([12, 20, 35]);
    return [
      choice(
        rand,
        `A pump may run when the pressure \`p\` is from ${low} to ${high}, with both limits. Which condition is right?`,
        [
          `\`p >= ${low} && p <= ${high}\``,
          `\`p >= ${low} || p <= ${high}\``,
          `\`${low} <= p <= ${high}\``,
          `\`p > ${low} && p < ${high}\``,
        ],
        "It has to be above the low limit and below the high one at the same time, so `&&`. With `||` it is always true. Without the equal signs, the limits themselves are shut out.",
      ),
      choice(
        rand,
        `What does this program print?${listing(`
int main() {
  int speed = ${speed}, load = ${load};
  if (speed > 1000)
    printf("fast ");
  else if (load > 80)
    printf("heavy ");
  else
    printf("fine ");
  printf("end");
}`)}`,
        fast
          ? ["`fast end`", "`fast heavy end`", "`fast`", "`fine end`"]
          : heavy
            ? ["`heavy end`", "`fine end`", "`heavy`", "`fast heavy end`"]
            : ["`fine end`", "`heavy end`", "`fine`", "`end`"],
        `${fast ? "The first condition is true, so the others are not even looked at" : heavy ? "The first condition is false, the second one is true" : "Both conditions are false, so `else` runs"}. The last \`printf\` stands outside and always runs.`,
      ),
      number(
        `Each comparison gives 1 or 0. What does this program print?${listing(`
int main() {
  int x = ${x}, y = ${y}, z = ${z};
  int a = x > y;
  int b = x != y;
  int c = z <= x;
  int d = y == z || x > z;
  printf("%d", a + 2 * b + 4 * c + 8 * d);
}`)}`,
        total,
        "",
        `\`a\` = ${truth[0]}, \`b\` = ${truth[1]}, \`c\` = ${truth[2]}, \`d\` = ${truth[3]}. So $${truth[0]} + 2 \\cdot ${truth[1]} + 4 \\cdot ${truth[2]} + 8 \\cdot ${truth[3]} = ${total}$.`,
        0.5,
      ),
      sort(
        rand,
        "`t` is 20 before each line. Is the condition true or false?",
        {
          True: ["`t != 45`", "`t = 45`", "`!(t > 45)`", "`t > 0 || t > 45`"],
          False: ["`t == 45`", "`t < 0 || t > 45`", "`!t`"],
        },
        "`t = 45` stores 45, and any number that is not 0 counts as true. `!t` is only true when `t` is 0.",
      ),
      order(
        rand,
        "Read a mass and say if a lift may go. Put the lines of the program in order.",
        [
          "`#include <stdio.h>`",
          "`int main() {`",
          "`int kg;`",
          '`scanf("%d", &kg);`',
          "`if (kg > 400)`",
          '`printf("alarm");`',
          "`else`",
          '`printf("go");`',
          "`}`",
        ],
        "The variable has to exist before `scanf` fills it, and it has to be filled before `if` looks at it. The `else` follows directly after the one line of its `if`.",
      ),
      rand.of([
        () =>
          choice(
            rand,
            `\`kg\` is ${mass}. What does this print?${listing(`
if (kg > 50);
  printf("heavy ");
printf("done");`)}`,
            [
              "`heavy done`",
              "`done`",
              "`heavy`",
              "Nothing, it doesn't compile",
            ],
            "The semicolon is an empty statement, and that is all the `if` decides about. The line below it always runs.",
          ),
        () =>
          choice(
            rand,
            `\`kg\` is ${mass}. What does this print?${listing(`
if (kg > 50)
  printf("heavy ");
  printf("stop ");
printf("done");`)}`,
            ["`stop done`", "`done`", "`heavy stop done`", "`heavy done`"],
            "Without braces, only the first line belongs to the `if`. The spaces in front of a line mean nothing to C.",
          ),
      ])(),
    ];
  },
  viva: [
    {
      ask: "What does an if statement do?",
      say: "It tests a condition, and runs its statement only when the condition is true.",
    },
    {
      ask: "What is the difference between one equal sign and two?",
      say: "One stores a value in a variable. Two compare two values and give one or zero.",
    },
    {
      ask: "What is true and what is false in C?",
      say: "Zero is false. Every other number is true, also a negative one. A comparison gives exactly one or zero.",
    },
    {
      ask: "Name the relational operators.",
      say: "Equal, not equal, greater, less, greater or equal, and less or equal.",
    },
    {
      ask: "Which logical operator needs only one operand?",
      say: "Not, the exclamation mark. And and or need two.",
    },
    {
      ask: "Why can't you write zero less than t less than forty five?",
      say: "C compares from the left. The first part gives one or zero, and that is always less than forty five. So it needs two comparisons joined with and.",
    },
    {
      ask: "What is the difference between several ifs and else if?",
      say: "Several ifs are all tested. With else if, the first true one runs and the rest is skipped.",
    },
    {
      ask: "When do you need braces?",
      say: "When more than one statement belongs to the if or to the else. I write them always, because then nothing goes wrong later.",
    },
    {
      ask: "What happens when the left side of and is already false?",
      say: "The right side is not looked at any more, because the result is false anyway. That is called short circuit.",
    },
    {
      ask: "Why is there an ampersand in scan f?",
      say: "The function has to change my variable, so it needs the address of it. The ampersand gives the address.",
    },
    {
      ask: "Which inputs did you test?",
      say: "One value in each branch, and the limits themselves with their neighbours.",
    },
  ],
};
export default lesson;
