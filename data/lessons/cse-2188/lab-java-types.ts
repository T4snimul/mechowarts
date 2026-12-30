import { arrow, box, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { code } from "../cse-2187/parts-cpp";
import { java } from "../cse-2187/parts-java";
import { numberRing } from "./parts-lab-cse";

/** What a byte keeps of a whole number. */
const byte = (value: number) => (value << 24) >> 24;

const lesson: Lesson = {
  id: "lab-java-types",
  course: "CSE 2188",
  title: "Java in the lab: blocks, long and casts",
  topics: ["Blocks, long variables and type conversion in Java"],
  asked:
    "The sixth experiment in the reports of the 23 series: three short Java programs, for blocks of code, for a number that needs long, and for type conversion. We have no list of the viva, so our questions follow from the code.",
  recap: "board",
  stages: {
    blocks: {
      label:
        "Two boxes, one inside the other. The outer one is main and holds total. The inner one is the block of the loop and holds pulses. From inside you can use total. From outside you can't use pulses.",
      draw: [
        box(30, 60, 620, 330, [], { part: "outer" }),
        text(56, 28, "main { }", { part: "outer", at: "start" }),
        text(150, 120, "int total", { part: "outer" }),
        box(300, 170, 310, 180, [], { part: "inner", tone: "action" }),
        text(455, 136, "for { }", { part: "inner", tone: "action" }),
        text(455, 220, "int pulses", { part: "inner", tone: "action" }),
        path("M370 300H150V152M142 168L150 150L158 168", {
          part: "ok",
          only: true,
        }),
        text(455, 300, "total: ok", { part: "ok", only: true }),
        path("M196 300H370V246", { part: "no", only: true, dashed: true }),
        path("M270 286l28 28m0 -28l-28 28", {
          part: "no",
          only: true,
          tone: "action",
        }),
        text(116, 300, "pulses ?", { part: "no", only: true }),
      ],
    },
    scope: {
      steps: code(
        "int total = 0;",
        "for (int i = 0; i < 3; i++) {",
        "  int pulses = 500;",
        "  total += pulses;",
        "}",
        "System.out.println(total);",
      ),
    },
    ring: {
      label:
        "All numbers of an int on a ring. Zero is on top. To the right the numbers grow, down to about 2.147 billion at the bottom. There the next number is the smallest one, about minus 2.147 billion.",
      draw: [
        numberRing({ part: "ring" }),
        text(340, 60, "0", { part: "ring" }),
        text(360, 392, "2 147 483 647", { part: "most", at: "start" }),
        text(320, 392, "−2 147 483 648", { part: "least", at: "end" }),
        arrow(368, 360, 312, 360, { part: "jump", tone: "action" }),
        text(340, 215, "int", { part: "ring", tone: "soft" }),
      ],
    },
    long: {
      steps: code(
        "int rate = 50000;",
        "int hours = 24;",
        "long n = rate * 3600L * hours;",
        "System.out.println(n);",
      ),
    },
    casts: {
      head: ["You write", "You get"],
      rows: [
        ["`double d = 7;`", "7.0"],
        ["`int a = (int) 7.9;`", "7"],
        ["`byte b = (byte) 300;`", "44"],
        ["`(double) 7 / 2`", "3.5"],
        ["`(double) (7 / 2)`", "3.0"],
      ],
    },
    errors: {
      head: ["javac says", "Look for"],
      rows: [
        ["`cannot find symbol`", "it lives in an inner block"],
        ["`possible lossy conversion`", "a cast is missing"],
        ["`integer number too large`", "the `L` is missing"],
        ["`should be declared in a file named`", "class and file differ"],
      ],
    },
    board: {
      points: [
        "A variable lives until the `}` of its block",
        "`int`: about ±2.1 billion, then it wraps",
        "`L` in the first product, or it overflows",
        "Small into big: by itself",
        "Big into small: a cast, and digits can go",
      ],
    },
  },
  scenes: [
    {
      id: "blocks",
      title: "What lives in a block",
      lines: [
        {
          say: "A block is everything between two braces. What you declare in it lives only there.",
          cue: "blocks:outer,inner",
        },
        {
          say: "Here an encoder counts pulses. The total stands outside the loop, so the loop can add to it.",
          text: "Here an encoder counts pulses. `total` stands outside the loop, so the loop can add to it.",
          cue: "blocks:outer,inner,ok",
        },
        {
          say: "But after the loop, the pulses are gone. If you print them there, the compiler cannot find the symbol.",
          text: "But after the loop, `pulses` is gone. If you print it there, the compiler says `cannot find symbol`.",
          cue: "blocks:inner,no",
        },
        {
          say: "To show the application of blocks, print the total after the loop. Then put the wrong line in, and show the error.",
          cue: "scope:6",
        },
      ],
    },
    {
      id: "long",
      title: "A number too big for int",
      lines: [
        {
          say: "Our encoder gives fifty thousand pulses in a second. How many are that in a day? More than four billion.",
          text: "Our encoder gives 50 000 pulses in a second. How many are that in a day? More than 4 billion.",
          cue: "ring:ring",
          formula: "50\\,000 \\times 86\\,400 = 4.32 \\times 10^9",
        },
        {
          say: "An int ends at about two billion. The numbers lie on a ring, and after the biggest one comes the smallest.",
          text: "An `int` ends at about 2 billion. The numbers lie on a ring, and after the biggest one comes the smallest.",
          cue: "ring:ring,most,least,jump",
          formula: "",
        },
        {
          say: "Java gives no error for that. The number is just wrong. It can be negative, or look quite normal.",
          cue: "ring:ring,jump",
        },
        {
          say: "A long goes to nine billion billions. But a long on the left is not enough, because two ints are multiplied as ints.",
          text: "A `long` goes up to about $9 \\times 10^{18}$. But a `long` on the left is not enough, because two `int` values are multiplied as `int`.",
          cue: "long:2",
        },
        {
          say: "Put a capital L behind one of the first two numbers. Then the whole product is worked out as long.",
          text: "Put a capital `L` behind one of the first two numbers. Then the whole product is worked out as `long`.",
          cue: "long:4",
        },
      ],
      stop: {
        question: "`int rate = 50000; long n = rate * 86400;` What is in `n`?",
        say: "The rate is an int with fifty thousand. A long n gets the rate times eighty six thousand four hundred. What is in n?",
        choices: [
          "The right number, because `n` is a `long`",
          "Nothing, it doesn't compile",
          "0, because the number is too big",
          "A wrong number, because the product was an `int`",
        ],
        answer: 3,
        because:
          "Both factors are `int`, so the product runs around the ring before it gets to `n`. It prints 25032704, which even looks normal. Write `86400L`.",
      },
    },
    {
      id: "casts",
      title: "From one type to another",
      lines: [
        {
          say: "From a small type to a big one, Java converts by itself. Nothing can get lost. That is widening.",
          text: "From a small type to a big one, Java converts by itself. The value still fits. That is **widening**.",
          cue: "casts:1",
        },
        {
          say: "The other way, you have to say it. The type in brackets is a cast. The digits after the point are cut off, and not rounded.",
          text: "The other way, you have to say it: `(int)` is a **cast**. That is **narrowing**. The digits after the point are cut off, and not rounded.",
          cue: "casts:2",
        },
        {
          say: "A byte only goes to one hundred and twenty seven. Three hundred goes around its ring, and forty four is left.",
          text: "A `byte` only goes to 127. 300 goes around its ring, and 44 is left.",
          cue: "casts:3",
          formula: "300 - 256 = 44",
        },
        {
          say: "Watch where the cast stands. In front of the seven, it divides with a point. Around the division, the half is already lost.",
          text: "Watch where the cast stands. In front of the 7, it divides with a point. Around the division, the half is already lost.",
          cue: "casts:5",
          formula: "",
        },
      ],
      stop: {
        question: "What does `(int) 5.8 + (int) 5.8` give?",
        say: "Five point eight is cast to an int, twice, and then added. What do you get?",
        choices: ["10", "11", "12", "11.6"],
        answer: 0,
        because:
          "The cast belongs to the number right behind it, and it cuts. So $5 + 5 = 10$. With `(int) (5.8 + 5.8)` you get 11.",
      },
    },
    {
      id: "errors",
      title: "What the compiler means",
      lines: [
        {
          say: "Possible lossy conversion: a big type should go into a small one. Write the cast, if you really want that.",
          cue: "errors:2",
        },
        {
          say: "Number too large: you wrote a number above two billion without the L.",
          text: "Number too large: you wrote a number above 2 billion without the `L`.",
          cue: "errors:3",
        },
        {
          say: "And a public class has to stand in a file of the same name, with the same capital letters.",
          cue: "errors:4",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Point at a variable, and say where it is born and at which brace it dies.",
          cue: "board:1",
        },
        {
          say: "Say how far an int goes, and what happens after that. No error, just a wrong number.",
          text: "Say how far an `int` goes, and what happens after that. No error, just a wrong number.",
          cue: "board:3",
        },
        {
          say: "And tell widening from narrowing: which one Java does alone, and which one needs your cast.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const big = rand.of([260, 270, 290, 310]);
    const wrap = rand.of([130, 150, 200]);
    const [x, y] = rand.of([
      [7.9, 2],
      [9.6, 4],
      [5.7, 2],
    ]);
    const n = rand.of([3, 4, 6]);
    const step = rand.of([5, 8, 12]);
    const [p, q] = rand.of([
      [9, 2],
      [7, 4],
      [11, 2],
    ]);
    return [
      number(
        `\`byte b = (byte) ${big};\` Which number is in \`b\`?`,
        byte(big),
        "",
        `A byte has 256 different values. ${big} goes around once: $${big} - 256 = ${byte(big)}$.`,
        0.5,
      ),
      number(
        `\`byte b = (byte) ${wrap};\` Which number is in \`b\`? Mind the sign.`,
        byte(wrap),
        "",
        `A byte ends at 127. ${wrap} is above that, so take one turn away: $${wrap} - 256 = ${byte(wrap)}$.`,
        0.5,
      ),
      number(
        `What does this program print?${java(`
public class Belt {
  public static void main(String[] args) {
    int total = 0;
    for (int i = 0; i < ${n}; i++) {
      int parts = ${step};
      parts++;
      total += parts;
    }
    System.out.println(total);
  }
}`)}`,
        n * (step + 1),
        "",
        `\`parts\` is made new in each round, so it starts at ${step} every time and becomes ${step + 1}. ${n} rounds give ${n} × ${step + 1} = ${n * (step + 1)}.`,
        0.5,
      ),
      number(
        `What does \`(int) ${x} * ${y}\` give?`,
        Math.trunc(x) * y,
        "",
        `The cast comes before the product and cuts: ${Math.trunc(x)}. Then $${Math.trunc(x)} \\times ${y} = ${Math.trunc(x) * y}$. With \`(int) (${x} * ${y})\` it would be ${Math.trunc((x * 10 * y) / 10)}.`,
        0.5,
      ),
      sort(
        rand,
        "Does Java convert it by itself, or do you have to write a cast?",
        {
          "By itself": [
            "`int` to `long`",
            "`int` to `double`",
            "`byte` to `int`",
          ],
          "Needs a cast": [
            "`double` to `int`",
            "`long` to `int`",
            "`int` to `byte`",
          ],
        },
        "From small to big, every value still fits. From big to small, something can get lost, so Java wants to see that you know it.",
      ),
      rand.of([
        () =>
          choice(
            rand,
            `\`int a = ${p}, b = ${q};\` Which line puts ${p / q} into \`d\`?`,
            [
              "`double d = (double) a / b;`",
              "`double d = a / b;`",
              "`double d = (double) (a / b);`",
              "`double d = (int) a / b;`",
            ],
            `Two \`int\` values divide to ${Math.trunc(p / q)}. One of them has to be a \`double\` before the division, and not after it.`,
          ),
        () =>
          choice(
            rand,
            "`int x = 1;` stands in `main`. In a block inside, somebody writes `int x = 2;`. What happens?",
            [
              "Java refuses it, C++ allows it",
              "Both allow it, and `x` is 2 inside",
              "Both refuse it",
              "Java allows it, C++ refuses it",
            ],
            "In Java, `x` of `main` is still alive in the inner block, so the name is taken: `variable x is already defined`. In C++, the inner `x` hides the outer one until the brace.",
          ),
        () =>
          order(
            rand,
            "Count the pulses of a day with 50 000 pulses in a second. Put the lines in order.",
            [
              "`public class Pulses {`",
              "`public static void main(String[] args) {`",
              "`int rate = 50000;`",
              "`long day = rate * 86400L;`",
              "`System.out.println(day);`",
              "`} }`",
            ],
            "In Java, `main` stands inside a class. The rate has to be there before the product, and the product before the output.",
          ),
      ])(),
    ];
  },
  viva: [
    {
      ask: "What is a block, and what is the scope of a variable?",
      say: "A block is the code between two braces. The scope is the part of the program where a variable can be used, from its declaration to the end of its block.",
    },
    {
      ask: "Why can't you use the counter of a for loop after the loop?",
      say: "It is declared in the head of the loop, so it belongs to the loop and is gone after it.",
    },
    {
      ask: "How big are int and long in Java?",
      say: "An int has thirty two bits and goes to about two billion. A long has sixty four bits and goes to about nine billion billions.",
    },
    {
      ask: "What happens when an int gets too big?",
      say: "It wraps around to the smallest number. There is no error and no warning, so the result is just wrong.",
    },
    {
      ask: "Why did you write a capital L behind the number?",
      say: "It makes the number a long. Then the whole product is worked out as long, and doesn't overflow on the way.",
    },
    {
      ask: "What is the difference between widening and narrowing?",
      say: "Widening goes from a small type to a bigger one, and Java does it alone. Narrowing goes the other way and needs a cast, because something can get lost.",
    },
    {
      ask: "Does a cast to int round the number?",
      say: "No, it cuts. Seven point nine becomes seven. For rounding, I use Math dot round.",
    },
    {
      ask: "Why does seven divided by two give three?",
      say: "Both are ints, so the result is an int too. I cast one of them to double, and get three point five.",
    },
    {
      ask: "How do you compile and start a Java program?",
      say: "I compile the file with javac, which makes a class file. Then I start it with java and the name of the class.",
    },
    {
      ask: "Can you put a double into a float without a cast?",
      say: "No. A double is bigger, so this is narrowing. Even a number like two point five needs a small f behind it for a float.",
    },
  ],
};
export default lesson;
