import { box, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { bits } from "./parts-cse-a";

/** Column addition of five and three, with the carries shown. */
const sum = [
  text(80, 100, "carry", { small: true, part: "carry" }),
  text(226, 100, "1", { small: true, part: "carry" }),
  text(302, 100, "1", { small: true, part: "carry" }),
  text(378, 100, "1", { small: true, part: "carry" }),
  text(80, 151, "a", { part: "a" }),
  ...bits(195, 125, 62, 52, 14, ["0", "1", "0", "1"], { part: "a" }),
  text(80, 219, "b", { part: "b" }),
  ...bits(195, 193, 62, 52, 14, ["0", "0", "1", "1"], { part: "b" }),
  text(80, 301, "sum", { part: "sum" }),
  ...bits(195, 275, 62, 52, 14, ["1", "0", "0", "0"], {
    part: "sum",
    tone: "action",
  }),
];

/** Five minus three as five plus the two's complement of three. */
const sub = [
  text(45, 100, "carry", { small: true, part: "carry" }),
  text(146, 100, "1", { small: true, part: "carry" }),
  text(226, 100, "1", { small: true, part: "carry" }),
  text(378, 100, "1", { small: true, part: "carry" }),
  text(45, 151, "5", { part: "a" }),
  ...bits(195, 125, 62, 52, 14, ["0", "1", "0", "1"], { part: "a" }),
  text(45, 219, "-3", { part: "b" }),
  ...bits(195, 193, 62, 52, 14, ["1", "1", "0", "1"], { part: "b" }),
  text(45, 301, "sum", { part: "sum" }),
  box(115, 275, 62, 52, "1", { part: "carry", tone: "action" }),
  ...bits(195, 275, 62, 52, 14, ["0", "0", "1", "0"], {
    part: "sum",
    tone: "action",
  }),
];

const lesson: Lesson = {
  id: "binary-arithmetic",
  course: "CSE 1287",
  title: "Binary arithmetic and complements",
  topics: ["Number System"],
  asked:
    "One final asked 5 marks for the two's complement of three decimal numbers. Adding, subtracting and overflow are not in the papers we have, so learn them to the depth of 3 to 5 marks.",
  recap: "write",
  stages: {
    sum: {
      label:
        "Column addition of binary 0101 and 0011. Carries pass through three columns and the four-bit sum is 1000, which is eight.",
      draw: sum,
    },
    sub: {
      label:
        "Five minus three shown as 0101 plus the two's complement of three, 1101. The sum is 10010; dropping the carry out leaves 0010, which is two.",
      draw: sub,
    },
    forms: {
      head: ["Form", "Rule", "Minus five in 4 bits"],
      rows: [
        ["Sign and magnitude", "Sign bit, then size", "1101"],
        ["One's complement", "Flip every bit", "1010"],
        ["Two's complement", "Flip every bit, add one", "1011"],
      ],
    },
    range: {
      head: ["Bits", "Two's complement range"],
      rows: [
        ["4", "-8 to +7"],
        ["8", "-128 to +127"],
        ["16", "-32768 to +32767"],
      ],
    },
    twos: {
      steps: [
        "Write the number in binary with the chosen bit width",
        "Flip every bit: zeros become ones and ones become zeros",
        "Add one to the flipped bits",
        "Drop any carry past the width, as for zero",
      ],
    },
    write: {
      steps: [
        "Write the positive number in the fixed bit width",
        "Flip every bit to get the one's complement",
        "Add one to get the two's complement",
        "To subtract, add the two's complement and drop the carry out",
        "Give the range for n bits and state the overflow rule",
      ],
    },
  },
  scenes: [
    {
      id: "add",
      title: "Adding in binary",
      lines: [
        {
          say: "In binary, adding zero changes nothing. One plus one writes zero and carries one.",
          cue: "sum:a,b",
          formula: "0+1=1,\\quad 1+1=10_2",
        },
        {
          say: "Start at the right. Add both bits and any incoming carry.",
          cue: "sum:carry",
          formula: "",
        },
        {
          say: "Write the sum bit and carry left, repeating as needed.",
          cue: "sum:sum",
        },
        {
          say: "For unsigned numbers, five plus three gives one zero zero zero, or eight.",
          cue: "sum",
        },
      ],
      stop: {
        question:
          "The binary numbers 0011 and 0110 are added. What is the result in decimal?",
        say: "The binary numbers zero zero one one and zero one one zero are added. What is the result in decimal?",
        choices: ["9", "8", "10", "7"],
        answer: 0,
        because:
          "$0011_2 = 3$ and $0110_2 = 6$, so the sum is 9, which is $1001_2$.",
      },
    },
    {
      id: "sign",
      title: "Signed numbers",
      lines: [
        {
          say: "Sign and magnitude uses the first bit for sign and the rest for size.",
          cue: "forms:1",
          formula: "",
        },
        {
          say: "In one's complement, every bit of the positive number is flipped. That gives two patterns for zero, one positive and one negative.",
          cue: "forms:2",
          formula: "\\overline{x} = (2^n-1)-x",
        },
        {
          say: "In two's complement, flip every bit and then add one. This leaves a single zero and gives a clean way to add signed numbers.",
          cue: "forms:3",
          formula: "\\overline{x} + 1 = 2^n-x",
        },
        {
          say: "Look at minus five in four bits. Sign and magnitude gives one one zero one, one's complement gives one zero one zero, and two's complement gives one zero one one.",
          cue: "forms:3",
          formula: "",
        },
      ],
      stop: {
        question: "Which 4-bit pattern represents $-$5 in two's complement?",
        say: "Which four-bit pattern represents minus five in two's complement?",
        choices: ["1011", "1101", "1010", "0101"],
        answer: 0,
        because:
          "$+5 = 0101$. Flip every bit for the one's complement: 1010. Add one: 1011.",
      },
    },
    {
      id: "sub",
      title: "Subtraction by complement",
      lines: [
        {
          say: "To subtract, change the second number to its two's complement and add it to the first. Subtraction becomes the same addition you already know.",
          cue: "twos:4",
          formula: "",
        },
        {
          say: "Flipping every bit gives the one's complement. Adding one then gives the two's complement.",
          cue: "twos:3",
          formula: "",
        },
        {
          say: "Look at five minus three. Three is zero zero one one, its two's complement is one one zero one, and five plus one one zero one gives one zero zero one zero.",
          cue: "sub:a,b,carry",
          formula: "0101_2 + 1101_2 = 1\\,0010_2",
        },
        {
          say: "The carry out of the sign column is dropped. The four bits that remain are zero zero one zero, which is two.",
          cue: "sub:sum,carry",
          formula: "",
        },
        {
          say: "For a decimal number, first write it in the chosen number of bits. Then flip every bit and add one, and keep exactly that many bits for the answer.",
          cue: "twos:4",
        },
      ],
      stop: {
        question:
          "Take 0110 minus 0010 in 4-bit two's complement. Which pattern is the result?",
        say: "Take six minus two in four-bit two's complement. Which pattern is the result?",
        choices: ["0100", "1000", "0010", "1110"],
        answer: 0,
        because:
          "$0010$ becomes $1110$ in two's complement. $0110 + 1110 = 1\\,0100$; drop the carry out and the answer is $0100 = 4$.",
      },
    },
    {
      id: "range",
      title: "Range and overflow",
      lines: [
        {
          say: "With n bits in two's complement, the leftmost bit has weight minus two to the n minus one. All the other bits have positive weights.",
          cue: "range:2",
          formula: "-2^{n-1} \\le x \\le 2^{n-1}-1",
        },
        {
          say: "So four bits run from minus eight to plus seven. Eight bits run from minus one hundred twenty eight to plus one hundred twenty seven.",
          cue: "range:3",
          formula: "",
        },
        {
          say: "Overflow happens when the true sum lies outside that range. Adding two positive numbers can then produce a pattern that looks negative.",
          cue: "range:3",
        },
        {
          say: "The practical rule: overflow occurs when two inputs with the same sign give a result with the opposite sign.",
          cue: "sum",
          formula: "5 + 3 \\rightarrow 1000_2 = -8",
        },
      ],
      stop: {
        question:
          "What is the smallest number that 8-bit two's complement can hold?",
        say: "What is the smallest number that eight-bit two's complement can hold?",
        choices: ["-128", "-127", "-255", "0"],
        answer: 0,
        because:
          "The leftmost bit has weight $-2^7 = -128$, and the other seven bits have zero weight in the smallest number, so the range starts at $-128$.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Write the positive number in the fixed number of bits first. State that width clearly.",
          cue: "write:1",
        },
        {
          say: "Flip every bit for the one's complement, then add one for the two's complement.",
          cue: "write:2",
        },
        {
          say: "Show the flip and the addition as two separate lines, so the method is easy to follow.",
          cue: "write:3",
        },
        {
          say: "For subtraction, add the two's complement and drop the carry out of the sign column.",
          cue: "write:4",
        },
        {
          say: "To finish, give the range for n bits and state the rule for overflow.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const a = rand.of(["0011", "0101", "0110", "1001"]);
    const b = rand.of(["0100", "0011", "0111", "1010"]);
    const n = rand.of([4, 6, 8]);
    const dec = rand.of([25, 90, 200, 240]);
    const sa = parseInt(a, 2);
    const sb = parseInt(b, 2);
    return [
      number(
        `Add the binary numbers ${a} and ${b}. Give the result in decimal.`,
        sa + sb,
        "",
        `$(${a})_2 = ${sa}$ and $(${b})_2 = ${sb}$, so the sum is $${sa} + ${sb} = ${sa + sb}$.`,
      ),
      number(
        `What is the smallest number that ${n}-bit two's complement can hold?`,
        -(2 ** (n - 1)),
        "",
        `The range starts at $-2^{${n - 1}} = ${-(2 ** (n - 1))}$.`,
      ),
      number(
        `Take the 8-bit binary pattern for decimal ${dec}. Find its two's complement, and give the result as an unsigned 8-bit value in decimal.`,
        256 - dec,
        "",
        `Flip the 8 bits of ${dec} to get ${255 - dec}, then add 1: $${255 - dec} + 1 = ${256 - dec}$.`,
      ),
      choice(
        rand,
        "Which statement about two's complement is right?",
        [
          "It has one pattern for zero and adds like ordinary binary",
          "It has two patterns for zero",
          "It stores the sign in the leftmost bit and the size in the rest",
          "It cannot represent negative numbers",
        ],
        "Two's complement has a single zero and turns subtraction into addition, which is why processors use it.",
      ),
      sort(
        rand,
        "Each sum is done in 4-bit two's complement. What happens in it?",
        {
          "Fits, no carry out": ["0010 + 0011", "0011 + 0100"],
          "Overflow, wrong sign": ["0101 + 0101", "0110 + 0100"],
          "Fits, carry out is dropped": ["1111 + 0001", "0110 + 1110"],
        },
        "$5 + 5$ and $6 + 4$ pass $+7$, so they overflow and the result looks negative. $-1 + 1 = 0$ and $6 + (-2) = 4$ are right after the carry out is dropped. A positive and a negative number can never overflow.",
      ),
      order(
        rand,
        "Put the steps to find the 8-bit two's complement of a positive number in order.",
        [
          "Write the number as an 8-bit binary pattern",
          "Flip every bit to get the one's complement",
          "Add one to the flipped pattern",
          "Keep the low 8 bits if a carry goes out",
        ],
        "Negating in two's complement means flipping every bit and adding one, then keeping the chosen width.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Find the 8-bit two's complement of (i) 90, (ii) 200 and (iii) 128. Show the binary pattern and the flip step for each.",
      guide: [
        [
          1,
          "(i) $90 = 0101\\,1010$; flip: $1010\\,0101$; add one: $1010\\,0110$",
        ],
        [
          1,
          "(ii) $200 = 1100\\,1000$; flip: $0011\\,0111$; add one: $0011\\,1000$",
        ],
        [
          1,
          "(iii) $128 = 1000\\,0000$; flip: $0111\\,1111$; add one: $1000\\,0000$, the same pattern again",
        ],
        [
          1,
          "Every answer has exactly 8 bits. Check: a number and its two's complement add up to $2^8 = 256$, such as $90 + 166$",
        ],
      ],
    }),
    () => ({
      ask: "Using 4-bit two's complement, work out 5 minus 3 by adding the two's complement of 3. Show the addition and explain why the carry out is dropped and how overflow is detected.",
      guide: [
        [1, "$5 = 0101$ and $3 = 0011$ in 4 bits"],
        [1, "One's complement of 3: $1100$; add one: $1101$"],
        [
          1,
          "Add: $0101 + 1101 = 1\\,0010$; dropping the carry out gives $0010 = 2$",
        ],
        [
          1,
          "The carry out is beyond the chosen 4 bits, so it is discarded; the low 4 bits are the signed result",
        ],
        [
          1,
          "Overflow is when two inputs of the same sign give a result of the other sign, because the true sum is outside $-8$ to $+7$",
        ],
      ],
    }),
  ],
  past: {
    test: [],
    final: [
      "314a83e7-5884-4463-8385-689dce29fbb6",
      "fb8081b2-fa12-4ea0-ae8f-510fb96904bf",
    ],
  },
};
export default lesson;
