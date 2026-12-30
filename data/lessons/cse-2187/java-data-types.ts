import { arrow, box, dot, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { code, object } from "./parts-cpp";
import { bits, java } from "./parts-java";

/** A type as long as its bytes. */
const size = (name: string, bytes: number, y: number, part: string) => [
  text(150, y + 28, name, { at: "end", part }),
  Array.from({ length: bytes }, (_, i) =>
    path(`M${170 + i * 58} ${y}h58v56h-58z`, { part, tone: "action" }),
  ),
  text(186 + bytes * 58, y + 28, bytes === 8 ? "" : `${bytes * 8} bits`, {
    at: "start",
    part,
  }),
];
const row = (name: string, value: number, y: number, part: string) => [
  text(230, y + 28, name, { at: "end", part }),
  bits(260, y, value, 4, { part }),
  text(500, y + 28, String(value), { at: "start", part }),
];

/** Works through n++, --n and so on from left to right, as Java does. */
const trace = (start: number, parts: string[]) => {
  let n = start;
  const rows = parts.map((part) => {
    const change = part.includes("++") ? 1 : -1;
    const before = part.startsWith("n");
    const old = n;
    n += change;
    return { part, value: before ? old : n, after: n };
  });
  return { rows, sum: rows.reduce((all, { value }) => all + value, 0), n };
};

const lesson: Lesson = {
  id: "java-data-types",
  course: "CSE 2187",
  title: "Java variables, types and operators",
  topics: ["Variable", "Operator and Data Types"],
  asked:
    "In four of the eight finals, for 2 to 5 marks, and in two class tests for 6 to 8: the output of a short program, swapping two numbers, number literals, keywords and the types.",
  recap: "write",
  stages: {
    sizes: {
      label:
        "Four types for whole numbers, drawn as long as they are in memory: byte has 8 bits, short 16, int 32 and long 64.",
      draw: [
        size("byte", 1, 20, "byte"),
        size("short", 2, 110, "short"),
        size("int", 4, 200, "int"),
        size("long", 8, 290, "long"),
        text(402, 384, "64 bits", { part: "long" }),
      ],
    },
    types: {
      head: ["For", "Type", "Bits"],
      rows: [
        ["whole", "`byte`, `short`", "8, 16"],
        ["whole", "`int`, `long`", "32, 64"],
        ["fractions", "`float`, `double`", "32, 64"],
        ["one letter", "`char`", "16"],
        ["yes or no", "`boolean`", "not fixed"],
      ],
    },
    leads: {
      label:
        "The variable n has the type int and holds the number 5 itself. The variable s has the type String, and an arrow leads from it to an object with the text Hi.",
      draw: [
        object(70, 70, 170, "int n", ["5"], { part: "value" }),
        object(70, 270, 170, "String s", [""], { part: "object" }),
        dot(155, 299, { part: "object", tone: "action" }),
        arrow(155, 299, 414, 299, { part: "object", tone: "action" }),
        box(420, 254, 190, 90, "Hi", { part: "object", tone: "action" }),
        text(515, 222, "object", { part: "object" }),
      ],
    },
    literals: {
      head: ["In the code", "It means"],
      rows: [
        ["`26`", "decimal"],
        ["`032`", "octal, 26"],
        ["`0x1A`", "hexadecimal, 26"],
        ["`0b11010`", "binary, 26"],
        ["`26L`", "26 as a `long`"],
        ["`1_000`", "1000"],
      ],
    },
    trace: {
      head: ["Part", "Its value", "`n` after it"],
      rows: [
        ["`n++`", "3", "4"],
        ["`n++`", "4", "5"],
        ["`--n`", "4", "4"],
        ["all", "`k` = 11", "`n` = 4"],
      ],
    },
    bits: {
      label:
        "The numbers 6 and 3 in bits: 0110 and 0011. And gives 0010, or gives 0111, and exclusive or gives 0101.",
      draw: [
        row("a", 6, 0, "both"),
        row("b", 3, 74, "both"),
        row("a & b", 6 & 3, 178, "and"),
        row("a | b", 6 | 3, 252, "or"),
        row("a ^ b", 6 ^ 3, 326, "xor"),
      ],
    },
    shift: {
      label:
        "The number 6 in 8 bits. Shifted to the left by 2 it is 24. Shifted to the right by 2 it is 1.",
      draw: [
        text(340, 14, "a = 6", { part: "a" }),
        bits(132, 44, 6, 8, { part: "a" }),
        text(340, 144, "a << 2  is 24", { part: "left", tone: "action" }),
        bits(132, 174, 24, 8, { part: "left", tone: "action" }),
        text(340, 274, "a >> 2  is 1", { part: "right", tone: "action" }),
        bits(132, 304, 1, 8, { part: "right", tone: "action" }),
      ],
    },
    swap: {
      head: ["Line", "`a`", "`b`"],
      rows: [
        ["start", "9", "4"],
        ["`a = a + b;`", "13", "4"],
        ["`b = a - b;`", "13", "9"],
        ["`a = a - b;`", "4", "9"],
      ],
    },
    words: {
      head: ["Keyword", "Not a keyword"],
      rows: [
        ["`boolean`", "`Boolean`"],
        ["`this`", "`This`"],
        ["`implements`", "`implement`"],
        ["`synchronized`", "`synchronise`"],
        ["`goto`, unused", "`go to`"],
      ],
    },
    write: {
      steps: code(
        "26  032  0x1A  0b11010  26L",
        "k = n++ + n++ + --n;",
        "a |= 4;  // a = a | 4;",
        "a = a + b; b = a - b;",
        "a = a - b;",
      ),
    },
  },
  scenes: [
    {
      id: "types",
      title: "Eight simple types",
      lines: [
        {
          say: "A variable is a place in memory with a name. In Java it also has a type, and the type never changes.",
          text: "A **variable** is a place in memory with a name. In Java it also has a **type**, and the type never changes.",
          cue: "sizes:int",
        },
        {
          say: "Four types hold whole numbers. The longer the type, the bigger the number that fits. Most of the time, take an int.",
          text: "Four types hold whole numbers. The longer the type, the bigger the number that fits. Most of the time, take an `int`.",
          cue: "sizes",
        },
        {
          say: "Float and double hold fractions, char holds one letter, and boolean holds true or false. That makes eight.",
          text: "`float` and `double` hold fractions, `char` holds one letter, and `boolean` holds true or false. That makes eight.",
          cue: "types:5",
        },
        {
          say: "Everything else, such as a string or an array, is an object, and the variable only leads to it.",
          cue: "leads:object",
        },
      ],
    },
    {
      id: "literals",
      title: "Numbers in the code",
      lines: [
        {
          say: "A number that you write into the code is a literal. You can write the same one in four ways.",
          text: "A number that you write into the code is a **literal**. You can write the same one in four ways.",
          cue: "literals:1",
        },
        {
          say: "A zero in front makes it octal, with base eight. So this is not thirty two. It is three times eight, plus two.",
          text: "A zero in front makes it octal, with base 8. So `032` is not 32. It is $3 \\times 8 + 2 = 26$.",
          cue: "literals:2",
        },
        {
          say: "Zero x means hexadecimal, with base sixteen. Zero b means binary.",
          text: "`0x` means hexadecimal, with base 16. `0b` means binary.",
          cue: "literals:4",
        },
        {
          say: "A capital L makes it a long. And the small lines between digits are only there for your eyes.",
          text: "A capital `L` makes it a `long`. And the small lines between digits are only there for your eyes.",
          cue: "literals:6",
        },
        {
          say: "Keywords are fixed words of the language, all in small letters. Look at the endings, because exams change them a little.",
          text: "**Keywords** are fixed words of the language, all in small letters. Look at the endings, because exams change them a little.",
          cue: "words:5",
        },
      ],
      stop: {
        question: "`int x = 021;` How big is `x`?",
        say: "An int x is set to zero two one, with the zero in front. How big is x?",
        choices: ["21", "33", "It doesn't compile", "17"],
        answer: 3,
        because:
          "The zero in front means base 8: $2 \\times 8 + 1 = 17$. In base 16 it would be 33, but then you write `0x21`.",
      },
    },
    {
      id: "count",
      title: "Plus plus, step by step",
      lines: [
        {
          say: "Exams love plus plus. In front of the name, it counts first and then gives the value. Behind the name, it gives the old value and counts after that.",
          text: "Exams love `++`. In `++n` it counts first and then gives the value. In `n++` it gives the old value and counts after that.",
          cue: "trace:1",
          formula: "\\texttt{int n = 3;}",
        },
        {
          say: "Java always goes from left to right. So make a table, with one row for each part.",
          cue: "trace:3",
          formula: "\\texttt{int k = n++ + n++ + --n;}",
        },
        {
          say: "At the end, add the values. The last row also shows what is left in n.",
          text: "At the end, add the values: $3 + 4 + 4 = 11$. The last row also shows what is left in `n`.",
          cue: "trace:4",
        },
      ],
      stop: {
        question: "`int m = 7; int k = m-- - --m;` How big is `k`?",
        say: "m is seven. Then k is m minus minus, minus, minus minus m. How big is k?",
        choices: ["2", "0", "1", "12"],
        answer: 0,
        because:
          "`m--` gives 7 and leaves 6. `--m` makes it 5 and gives 5. So $7 - 5 = 2$. In C++ such a line has no fixed result, in Java it has.",
      },
    },
    {
      id: "bits",
      title: "Bits and shifts",
      lines: [
        {
          say: "Some operators work on the single bits. The and sign gives a one only where both numbers have one. The bar needs just one of them.",
          text: "Some operators work on the single bits. `&` gives a 1 only where both numbers have one. `|` needs just one of them.",
          cue: "bits:both,and,or",
        },
        {
          say: "The small roof gives a one where the two bits are different.",
          text: "`^` gives a 1 where the two bits are different.",
          cue: "bits:both,xor",
        },
        {
          say: "Two arrows to the left push all bits to the left. Each place doubles the number. To the right, each place halves it.",
          text: "`<<` pushes all bits to the left. Each place doubles the number. `>>` halves it for each place, and drops the rest.",
          cue: "shift:a,left,right",
        },
        {
          say: "With an equals sign behind it, the result goes back into the same variable.",
          text: "With an `=` behind it, the result goes back into the same variable: `a <<= 2` means `a = a << 2`.",
          cue: "shift:a,left",
        },
      ],
    },
    {
      id: "swap",
      title: "Swap without a third variable",
      lines: [
        {
          say: "Two variables should swap their values, and you may not use a third one. First put the sum into the first one.",
          text: "Two variables should swap their values, and you may not use a third one. First put the sum into `a`.",
          cue: "swap:2",
        },
        {
          say: "The sum minus the second number is the first number. That one goes into b. Then the same trick again.",
          text: "The sum minus `b` is the old `a`. That one goes into `b`. Then the same trick again.",
          cue: "swap:4",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "For literals, write the same number in every base, and don't forget the capital L.",
          cue: "write:1",
        },
        {
          say: "For an output, draw the table with one row for each part. Then you can't lose a step.",
          cue: "write:2",
        },
        {
          say: "Write short forms out before you work with them, and put the bits below each other.",
          cue: "write:3",
        },
        {
          say: "To swap: the sum, minus, minus. Test it with two small numbers beside your code.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const start = rand.of([4, 6, 8]);
    const parts = rand.of([
      ["++n", "n++", "--n"],
      ["n--", "n--", "++n"],
      ["n++", "++n", "n--"],
    ]);
    const done = trace(start, parts);
    const [literal, base, value] = rand.of([
      ["0x2C", 16, 44],
      ["0x1F", 16, 31],
      ["054", 8, 44],
      ["037", 8, 31],
      ["0b10011", 2, 19],
      ["0b101100", 2, 44],
    ]);
    const digits = String(literal).replace(/^0[xb]?/, "");
    const places = [...digits]
      .map((digit, i) => [parseInt(digit, 16), digits.length - 1 - i])
      .filter(([digit]) => digit)
      .map(([digit, power]) => `${digit} \\times ${Number(base) ** power}`);
    const a = rand.of([9, 10, 12]);
    const b = rand.of([3, 5, 6]);
    const by = rand.of([1, 2]);
    const mixed = a ^ b;
    const [p, q] = rand.of([
      [15, 40],
      [22, 7],
      [30, 12],
    ]);
    return [
      number(
        `What does this program print?${java(`
public class Test {
  public static void main(String[] args) {
    int n = ${start};
    int k = ${parts.join(" + ")};
    System.out.println(k);
  }
}`)}`,
        done.sum,
        "",
        `From left to right: ${done.rows.map((one) => `\`${one.part}\` gives ${one.value} and leaves ${one.after}`).join(", ")}. The sum is ${done.sum}.`,
        0.5,
      ),
      number(
        `\`int x = ${literal};\` Which decimal number is in \`x\`?`,
        Number(value),
        "",
        `${base === 16 ? "`0x` means base 16" : base === 8 ? "The zero in front means base 8" : "`0b` means base 2"}: $${places.join(" + ")} = ${value}$.`,
        0.5,
      ),
      number(
        `\`int a = ${a}, b = ${b};\` Then \`a ^= b;\` and \`a <<= ${by};\` How big is \`a\` now?`,
        mixed << by,
        "",
        `In bits, ${a} is ${a.toString(2).padStart(4, "0")} and ${b} is ${b.toString(2).padStart(4, "0")}. They differ in ${mixed.toString(2).padStart(4, "0")}, and that is ${mixed}. A shift by ${by} makes it ${by === 1 ? "twice" : "four times"} as big: ${mixed << by}.`,
        0.5,
      ),
      sort(
        rand,
        "Which of these are keywords of Java?",
        {
          Keyword: ["`final`", "`super`", "`extends`", "`static`"],
          "Not a keyword": ["`Class`", "`extend`", "`constant`"],
        },
        "Keywords have only small letters. It is `extends` with an s, and a constant is made with `final`. `Class` is the name of a ready made class.",
      ),
      order(
        rand,
        `Swap ${p} and ${q} without a third variable, and print them. Put the lines in order.`,
        [
          `\`int a = ${p}, b = ${q};\``,
          "`a = a + b;`",
          "`b = a - b;`",
          "`a = a - b;`",
          '`System.out.println(a + " " + b);`',
        ],
        `After the first step \`a\` is ${p + q}. Then \`b\` is ${p + q} - ${q} = ${p}, and \`a\` is ${p + q} - ${p} = ${q}.`,
      ),
      choice(
        rand,
        "Which line does the Java compiler refuse?",
        [
          "`int a = 2.5;`",
          "`double b = 2;`",
          "`long c = 2;`",
          "`float d = 2.5f;`",
        ],
        "2.5 is a `double`, and its fraction would get lost in an `int`. From a smaller to a bigger type, Java changes a number by itself.",
      ),
      choice(
        rand,
        "`byte b = 127; b++;` What is in `b` now?",
        ["-128", "128", "0", "127"],
        "A `byte` has 8 bits and goes from -128 to 127. One more than the biggest value jumps to the smallest one, without any warning.",
      ),
    ];
  },
  written: [
    (rand) => {
      const start = rand.of([6, 9, 12]);
      const { rows, sum, n } = trace(start, ["--n", "n++", "++n"]);
      const c = rand.of([3, 5, 7]);
      const or = c | 8;
      return {
        ask: `Write the output of this program, and show how you get it.${java(`
public class Trace {
  public static void main(String[] args) {
    int n = ${start}, c = ${c};
    int k = --n + n++ + ++n;
    c |= 8;
    c >>= 1;
    System.out.println(n);
    System.out.println(k);
    System.out.println(c);
  }
}`)}`,
        guide: [
          [
            2,
            `The parts from left to right\n\n| Part | Value | \`n\` after it |\n| --- | --- | --- |\n${rows.map((one) => `| \`${one.part}\` | ${one.value} | ${one.after} |`).join("\n")}`,
          ],
          [1, `So \`k\` is ${sum}, and \`n\` is ${n}`],
          [
            1,
            `\`c |= 8\`: ${c.toString(2).padStart(4, "0")} or 1000 is ${or.toString(2)}, so \`c\` is ${or}. Then \`c >>= 1\` halves it and drops the rest: ${or >> 1}`,
          ],
          [
            1,
            `The output has three lines: \`${n}\`, \`${sum}\` and \`${or >> 1}\``,
          ],
        ],
      };
    },
    (rand) => {
      const value = rand.of([45, 58, 75, 92]);
      return {
        ask: `What is an integer literal in Java? Name all the kinds, and write the number ${value} in each of them.`,
        guide: [
          [
            1,
            "An integer literal is a whole number that is written into the code. It is an `int`, if nothing else is said",
          ],
          [1, `Decimal: \`${value}\`. It never starts with a zero`],
          [1, `Octal, base 8, with a zero in front: \`0${value.toString(8)}\``],
          [
            1,
            `Hexadecimal, base 16: \`0x${value.toString(16).toUpperCase()}\``,
          ],
          [1, `Binary, base 2: \`0b${value.toString(2)}\``],
          [
            1,
            `With an \`L\` it is a \`long\`: \`${value}L\`. Underscores between the digits are allowed, as in \`1_000\``,
          ],
        ],
      };
    },
  ],
  past: {
    test: [
      "1cddb1d6-c588-46c6-b955-20315d7c934b",
      "2ac049a0-317e-48aa-a634-c73de32aaecd",
      "7179266f-bb39-44c4-b48a-275c9feb8ba2",
    ],
    final: [
      "6b5b3751-a07a-41be-ae07-96bad4ce8c26",
      "6d2be111-1e03-41de-8c4d-34b41220cac2",
      "9d84c676-7915-4689-99d1-76ed8979e32b",
      "d1ff1a6c-5f7a-49c5-84da-e285f6cf3ac4",
      "27565021-ed69-49f7-b07d-a55459a8f0b3",
      "558d5a45-8325-4e13-91dd-5193d46ec362",
    ],
  },
};
export default lesson;
