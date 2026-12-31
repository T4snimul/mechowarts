import { box, circle, dot, line, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { code, listing } from "../cse-2187/parts-cpp";
import { GRADES, marker, tidy } from "./parts-cse1288-lab";

/** Where a mark stands on the line of grades. */
const at = (mark: number) => 40 + (mark - 30) * 10;
const isLeap = (y: number) => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;

const lesson: Lesson = {
  id: "lab-calculations",
  course: "CSE 1288",
  title: "Three small programs: circle, grade, leap year",
  topics: [
    "Basic C Programming: Calculations, Grading Systems and Leap Year Logic",
  ],
  asked:
    "The seventh lab of the 24 series: the area of a circle, the grade of a student, and a check for leap years. Older weekly sheets ask for the same three. We have no list of the viva, so our questions follow from the tasks.",
  recap: "board",
  stages: {
    circle: {
      label: "A circle with its radius r drawn from the middle to the edge.",
      draw: [
        circle(340, 200, 150, [], { part: "area" }),
        dot(340, 200),
        line(340, 200, 446, 94, { part: "r", tone: "action" }),
        text(420, 166, "r", { part: "r", tone: "action" }),
        text(340, 280, "area", { part: "area" }),
      ],
    },
    area: {
      steps: code(
        "#define PI 3.14159",
        "int main() {",
        "  double r;",
        '  scanf("%lf", &r);',
        "  double area = PI * r * r;",
        '  printf("%.2f", area);',
        "}",
      ),
    },
    formats: {
      head: ["Type", "`scanf`", "`printf`"],
      rows: [
        ["`int`", "`%d`", "`%d`"],
        ["`float`", "`%f`", "`%f`"],
        ["`double`", "`%lf`", "`%f`"],
        ["`char`", "`%c`", "`%c`"],
      ],
    },
    division: {
      head: ["You write", "You get"],
      rows: [
        ["`9 / 5`", "1"],
        ["`9.0 / 5`", "1.8"],
        ["`9 % 5`", "4, the rest"],
        ["`5 / 9 * 90`", "0"],
        ["`5.0 / 9 * 90`", "50"],
      ],
    },
    grades: {
      label:
        "A line of marks. Below 40 is F. From 40 on, every 5 marks bring the next grade: D, C, C plus, B minus, B, B plus, A minus, A, and from 80 on A plus. A mark of 67 falls into B plus.",
      draw: [
        GRADES.map(([from, name], i) => {
          const left = i ? at(from) : at(30);
          const right = i + 1 < GRADES.length ? at(GRADES[i + 1][0]) : at(90);
          return [
            box(left, 190, right - left, 62, name, {
              part: name === "B+" ? "found" : name === "A+" ? "top" : "rest",
              tone: name === "B+" ? "action" : "ink",
            }),
            from >= 40 && from % 10 === 0
              ? text(left, 280, String(from), { small: true, part: "limits" })
              : [],
          ];
        }),
        marker(at(67), 186, "67", {
          part: "found",
          only: true,
          tone: "action",
        }),
        path(
          `M${at(88)} 150H${at(69)}M${at(69) + 14} 142L${at(69)} 150L${at(69) + 14} 158`,
          {
            part: "way",
            only: true,
            tone: "action",
          },
        ),
        text(at(81), 118, "from the top", {
          part: "way",
          only: true,
          tone: "action",
        }),
      ],
    },
    ladder: {
      steps: code(
        "if (m < 0 || m > 100)",
        '  printf("wrong mark");',
        "else if (m >= 80)",
        '  printf("A+");',
        "else if (m >= 75)",
        '  printf("A");',
        "// and so on, down to",
        "else",
        '  printf("F");',
      ),
    },
    years: {
      label:
        "Three boxes inside each other. The outer one: years that 4 divides are leap years, such as 2028. Inside it: years that 100 divides are no leap years, such as 2100. Inside that: years that 400 divides are leap years again, such as 2000.",
      draw: [
        box(20, 6, 640, 398, [], { part: "four" }),
        text(46, 44, "by 4: leap", { part: "four", at: "start" }),
        text(634, 44, "2028", { part: "four", at: "end", tone: "action" }),
        box(76, 86, 528, 292, [], { part: "hundred" }),
        text(102, 126, "by 100: not leap", { part: "hundred", at: "start" }),
        text(578, 126, "2100", { part: "hundred", at: "end", tone: "action" }),
        box(132, 170, 416, 180, [], { part: "most" }),
        text(158, 210, "by 400: leap", { part: "most", at: "start" }),
        text(522, 210, "2000", { part: "most", at: "end", tone: "action" }),
      ],
    },
    leap: {
      steps: code(
        "if ((y % 4 == 0 && y % 100 != 0)",
        "    || y % 400 == 0)",
        '  printf("leap year");',
        "else",
        '  printf("not a leap year");',
      ),
    },
    tests: {
      head: ["Year", "by 4", "by 100", "by 400", "Leap?"],
      rows: [
        ["2026", "no", "no", "no", "no"],
        ["2028", "yes", "no", "no", "yes"],
        ["2100", "yes", "yes", "no", "no"],
        ["2000", "yes", "yes", "yes", "yes"],
      ],
    },
    board: {
      points: [
        "Read a `double` with `%lf`, print it with `%.2f`",
        "`int` divided by `int` drops the rest",
        "Grades: ask from the highest limit down",
        "`y % 4 == 0`: 4 divides `y` without a rest",
        "Test 2028, 2100 and 2000",
      ],
    },
  },
  scenes: [
    {
      id: "circle",
      title: "A number in, a number out",
      lines: [
        {
          say: "The first task is the area of a circle. Write the formula first, then see what you need: only the radius.",
          cue: "circle:r,area",
          formula: "A = \\pi r^2",
        },
        {
          say: "A radius can have a point in it, so take a double. C has no sign for a square. Multiply r by itself.",
          text: "A radius can have a point in it, so take a `double`. C has no sign for a square. Multiply `r` by itself.",
          cue: "area:5",
        },
        {
          say: "Print two digits after the point. For a radius of two you get twelve point five seven.",
          text: "`%.2f` prints two digits after the point. For a radius of 2 you get 12.57.",
          cue: "area:7",
        },
        {
          say: "Mind the letters after the percent sign. To read a double, you need l f. With only f, the radius stays wrong.",
          text: "Mind the letters after `%`. To read a `double`, you need `%lf`. With `%f`, the radius stays wrong.",
          cue: "formats:3",
          formula: "",
        },
      ],
    },
    {
      id: "division",
      title: "The trap in every formula",
      lines: [
        {
          say: "Two whole numbers divide to a whole number. The rest is thrown away. So nine by five gives one.",
          text: "Two whole numbers divide to a whole number. The rest is thrown away. So `9 / 5` gives 1.",
          cue: "division:1",
        },
        {
          say: "Write one of them with a point, and you get one point eight.",
          text: "Write one of them with a point, and you get 1.8.",
          cue: "division:2",
        },
        {
          say: "The percent sign gives you the rest itself. We need it soon, for the years.",
          text: "The `%` sign gives you the rest itself. We need it soon, for the years.",
          cue: "division:3",
        },
      ],
      stop: {
        question:
          "`f` is 212.0. What does `5 / 9 * (f - 32)` give? The right answer would be 100.",
        say: "Water boils at two hundred and twelve degrees Fahrenheit. The program writes five by nine, with whole numbers, times f minus thirty two. What does it give, where one hundred would be right?",
        choices: ["100", "0", "180", "55.6"],
        answer: 1,
        because:
          "C works from the left. `5 / 9` are two whole numbers and give 0, and 0 times anything is 0. Write `5.0 / 9`.",
      },
    },
    {
      id: "grade",
      title: "From a mark to a grade",
      lines: [
        {
          say: "Every five marks bring the next grade. Below forty is an F, and from eighty on it is an A plus.",
          text: "Every 5 marks bring the next grade. Below 40 is an F, and from 80 on it is an A+.",
          cue: "grades",
        },
        {
          say: "Ask from the top. Is it at least eighty? At least seventy five? The first yes is the grade.",
          text: "Ask from the top. Is it at least 80? At least 75? The first yes is the grade.",
          cue: "grades:rest,found,top,limits,way",
        },
        {
          say: "So sixty seven stops at sixty five, a B plus. You don't have to write that it is below seventy. The question before has said so.",
          text: "So 67 stops at 65: a B+. You don't have to write that it is below 70. The question before has said so.",
          cue: "grades:limits,found",
        },
        {
          say: "Before all that, turn away marks that can't exist.",
          cue: "ladder:2",
        },
        {
          say: "Then comes the ladder, with else in front of each if.",
          text: "Then comes the ladder, with `else` in front of each `if`.",
          cue: "ladder:9",
        },
      ],
      stop: {
        question:
          "Somebody asks from the bottom: `if (m >= 40)` prints D, `else if (m >= 45)` prints C, and so on. What does a student with 90 get?",
        say: "Somebody asks from the bottom. If the mark is at least forty, it prints D. Else, if it is at least forty five, it prints C, and so on. What does a student with ninety marks get?",
        choices: ["D", "A+", "All grades from D to A+", "F"],
        answer: 0,
        because:
          "90 is at least 40, so the first question is already true, and the rest is skipped. From the bottom, everybody who passes gets a D.",
      },
    },
    {
      id: "leap",
      title: "When is a year a leap year?",
      lines: [
        {
          say: "Every fourth year has one day more. But that is a little too often.",
          cue: "years:four",
        },
        {
          say: "So the full hundreds are left out. Twenty one hundred will be a normal year.",
          text: "So the full hundreds are left out. 2100 will be a normal year.",
          cue: "years:hundred",
        },
        {
          say: "And every fourth hundred is taken in again. Two thousand was a leap year.",
          text: "And every fourth hundred is taken in again. 2000 was a leap year.",
          cue: "years:most",
        },
        {
          say: "In C, no rest means that it divides. By four and not by one hundred, or by four hundred.",
          text: "In C, a rest of 0 means that it divides. By 4 and not by 100, or by 400.",
          cue: "leap:5",
        },
        {
          say: "Test one year from each box, and one from outside.",
          cue: "tests:4",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Say why you took a double, and which letters read and print it.",
          text: "Say why you took a `double`, and which letters read and print it.",
          cue: "board:2",
        },
        {
          say: "Say why the grades are asked from the top.",
          cue: "board:3",
        },
        {
          say: "And explain the year twenty one hundred. It passes the first test and fails the second.",
          text: "And explain the year 2100. It passes the first test and fails the second.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const celsius = rand.of([20, 35, 60]);
    const [side, hole] = rand.of([
      [10, 4],
      [12, 6],
      [20, 10],
    ]);
    const plate = side * side - (3.1416 * hole * hole) / 4;
    const mark = rand.of([80, 79, 75, 71, 69]);
    const grade =
      mark >= 80 ? "A+" : mark >= 75 ? "A" : mark >= 70 ? "A-" : "lower";
    const yes = rand.of([1600, 2000, 2400]);
    const no = rand.mix([1700, 1800, 1900, 2100, 2200, 2300]).slice(0, 2);
    const plain = rand.of([2022, 2026, 2030]);
    const year = rand.of([1996, 2004, 2024, 2036]);
    const limit = year + rand.of([9, 12, 15]);
    const leaps = Array.from(
      { length: limit - year + 1 },
      (_, i) => year + i,
    ).filter(isLeap);
    return [
      number(
        `The program should turn Celsius into Fahrenheit. What does it really print?${listing(`
int main() {
  int c = ${celsius};
  int f = 9 / 5 * c + 32;
  printf("%d", f);
}`)}`,
        celsius + 32,
        "",
        `\`9 / 5\` gives 1, so it prints $${celsius} + 32 = ${celsius + 32}$. Right would be $1.8 \\times ${celsius} + 32 = ${tidy(1.8 * celsius + 32)}$. Write \`9 * c / 5 + 32\`, or \`9.0 / 5\`.`,
        0.5,
      ),
      number(
        `A square plate is ${side} cm wide and has a round hole of ${hole} cm diameter. Your program should print the area that is left. Which number do you expect, in cm²? Round to one place.`,
        tidy(plate, 1),
        "cm²",
        `$${side}^2 - \\pi \\cdot ${hole / 2}^2 = ${side * side} - ${tidy((3.1416 * hole * hole) / 4)} = ${tidy(plate)}$. The radius is half of the diameter. Work out one case by hand like this before you trust the program.`,
        1,
      ),
      choice(
        rand,
        `What does this program print?${listing(`
int main() {
  int m = ${mark};
  if (m >= 80) printf("A+");
  else if (m >= 75) printf("A");
  else if (m >= 70) printf("A-");
  else printf("lower");
}`)}`,
        [
          grade,
          ...["A+", "A", "A-", "lower"].filter((one) => one !== grade),
        ].map((one) => `\`${one}\``),
        `The first limit that ${mark} reaches decides. ${mark === 80 || mark === 75 ? "It stands exactly on a limit, and `>=` lets the limit in." : mark < 70 ? "It reaches none of them, so `else` runs." : "All limits above it have already said no."}`,
      ),
      choice(
        rand,
        "Which of these is a leap year?",
        [String(yes), String(no[0]), String(no[1]), String(plain)],
        `${yes} is divided by 400 without a rest. ${no[0]} and ${no[1]} are full hundreds, but 400 doesn't divide them. ${plain} is not even divided by 4.`,
      ),
      order(
        rand,
        "The same check as a ladder. Put the branches in order.",
        [
          "`if (y % 400 == 0)` leap",
          "`else if (y % 100 == 0)` not leap",
          "`else if (y % 4 == 0)` leap",
          "`else` not leap",
        ],
        "Begin with the rarest case. If you asked about 4 first, 2100 would be called a leap year, and nobody would look at 100 any more.",
      ),
      sort(
        rand,
        "What is the value?",
        {
          "2.5": ["`5 / 2.0`", "`(double) 5 / 2`", "`5 * 0.5`"],
          "2": ["`5 / 2`", "`(double) (5 / 2)`"],
          "1": ["`5 % 2`"],
        },
        "One number with a point is enough, but it has to be there before the division is done. In `(double) (5 / 2)` the half is already lost.",
      ),
      rand.of([
        () =>
          number(
            `How many leap years are there from ${year} to ${limit}, with both ends?`,
            leaps.length,
            "",
            `They are ${leaps.join(", ")}. None of them is a full hundred that breaks the rule.`,
            0.5,
          ),
        () =>
          choice(
            rand,
            '`double r;` is read with `scanf("%f", &r);`. You type 2, and the area is wrong. What do you change?',
            [
              "`%f` into `%lf`",
              "`&r` into `r`",
              "`double` into `int`",
              "`%f` into `%.2f`",
            ],
            "`%f` tells `scanf` to fill a `float`, which is only half as long as a `double`. The compiler warns you about it with `-Wall`.",
          ),
      ])(),
    ];
  },
  viva: [
    {
      ask: "Why did you take double, and not int, for the radius?",
      say: "A radius can have digits after the point. An int would cut them off.",
    },
    {
      ask: "What does the define line do?",
      say: "It gives a name to a constant. Before compiling, PI is replaced by the number everywhere.",
    },
    {
      ask: "Which formats read and print a double?",
      say: "Percent l f reads it with scan f. Percent f prints it with print f.",
    },
    {
      ask: "How do you print only two digits after the point?",
      say: "I write percent point two f. It rounds the output, and the variable keeps all its digits.",
    },
    {
      ask: "What is nine divided by five in C?",
      say: "One, because both are whole numbers. With nine point zero, it is one point eight.",
    },
    {
      ask: "What does the percent sign do between two numbers?",
      say: "It gives the rest of a whole number division. If the rest is zero, the second number divides the first.",
    },
    {
      ask: "Why do you test the highest grade first?",
      say: "The first true branch ends the ladder. From the bottom, a very good student would already stop at the lowest passing grade.",
    },
    {
      ask: "Why don't you need the upper limit in each branch?",
      say: "The branch above has already asked for it. If I am here, the mark is below that limit.",
    },
    {
      ask: "What is the rule for a leap year?",
      say: "It is divided by four, but not by one hundred, or it is divided by four hundred.",
    },
    {
      ask: "Was nineteen hundred a leap year?",
      say: "No. One hundred divides it, but four hundred doesn't.",
    },
    {
      ask: "What if somebody types a mark of one hundred and twenty?",
      say: "The first condition catches it and prints a message, so it never gets to the grades.",
    },
  ],
};
export default lesson;
