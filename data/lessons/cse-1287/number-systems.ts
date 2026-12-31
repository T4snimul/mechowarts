import { line, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { bits } from "./parts-cse-a";

/** A decimal number with its place values. */
const decimal = bits(
  175,
  130,
  90,
  64,
  30,
  ["3", "5", "2"],
  { part: "weight" },
  ["100", "10", "1"],
);

/** The two states of a wire: high for one, low for zero. */
const states = [
  line(120, 90, 640, 90, { tone: "soft", dashed: true }),
  line(120, 230, 640, 230, { tone: "soft", dashed: true }),
  text(100, 90, "on", { at: "end" }),
  text(100, 230, "off", { at: "end" }),
  path("M130 230H210V90H290V230H370V90H530V230H630", { tone: "action" }),
  ["0", "1", "0", "1", "1", "0"].map((bit, i) =>
    text(170 + i * 80 + (i > 4 ? 10 : 0), 280, bit),
  ),
];

/** Four bits with their place values. */
const place = bits(
  115,
  130,
  90,
  64,
  30,
  ["1", "0", "1", "1"],
  { part: "weight" },
  ["8", "4", "2", "1"],
);

/** One byte grouped into nibbles and into threes. */
const groups = [
  text(340, 34, "Hex: four bits per nibble", {
    part: "nibble",
    tone: "action",
  }),
  ...bits(95, 60, 52, 48, 8, ["1", "0", "1", "0"], { part: "nibble" }),
  ...bits(353, 60, 52, 48, 8, ["1", "1", "0", "1"], { part: "nibble" }),
  text(211, 142, "A", { part: "hexdigit", tone: "action" }),
  text(469, 142, "D", { part: "hexdigit", tone: "action" }),
  text(340, 190, "Octal: three bits per group", {
    part: "octgroup",
    tone: "action",
  }),
  ...bits(86, 216, 48, 48, 6, ["0", "1", "0"], { part: "octgroup" }),
  ...bits(262, 216, 48, 48, 6, ["1", "0", "1"], { part: "octgroup" }),
  ...bits(438, 216, 48, 48, 6, ["1", "0", "1"], { part: "octgroup" }),
  text(164, 298, "2", { part: "octdigit", tone: "action" }),
  text(340, 298, "5", { part: "octdigit", tone: "action" }),
  text(516, 298, "5", { part: "octdigit", tone: "action" }),
];

/** Two decimal digits coded in BCD. */
const bcd = [
  text(220, 88, "5", { part: "digit", tone: "action" }),
  text(540, 88, "9", { part: "digit", tone: "action" }),
  ...bits(100, 124, 54, 64, 8, ["0", "1", "0", "1"], { part: "bcdbits" }),
  ...bits(420, 124, 54, 64, 8, ["1", "0", "0", "1"], { part: "bcdbits" }),
  text(340, 240, "each digit uses four bits", {
    small: true,
    part: "bcdbits",
  }),
];

const lesson: Lesson = {
  id: "number-systems",
  course: "CSE 1287",
  title: "Number systems and codes",
  topics: ["Number System"],
  asked:
    "Finals ask 2 to 5 marks almost every year: converting between binary, octal, hex and decimal, counting in hex, nibbles, or the bits needed for a range. Class tests ask 7 to 8 marks on two conversions, such as hex to octal or BCD to decimal.",
  recap: "write",
  stages: {
    decimal: {
      label:
        "The decimal number 352 in three boxes, with the place values 100, 10 and 1 under the digits.",
      draw: decimal,
    },
    divide: {
      head: ["Divide by 2", "Quotient", "Remainder"],
      rows: [
        ["13", "6", "1 (last bit)"],
        ["6", "3", "0"],
        ["3", "1", "1"],
        ["1", "0", "1 (first bit)"],
      ],
    },
    states: {
      label:
        "The voltage on a wire over time. It is either on, which means one, or off, which means zero. It reads 0 1 0 1 1 0.",
      draw: states,
    },
    cover: {
      head: ["Bits", "Patterns", "Largest value"],
      rows: [
        ["2", "4", "3"],
        ["3", "8", "7"],
        ["8", "256", "255"],
        ["$n$", "$2^n$", "$2^n - 1$"],
      ],
    },
    weights: {
      label:
        "Four binary boxes with bits 1, 0, 1, 1 and place values 8, 4, 2, 1 under them. The sum of the weights with a one is 11.",
      draw: place,
    },
    groups: {
      label:
        "The byte 10101101 grouped in fours gives hex digits A and D; grouped in threes with a left zero, 010 101 101 gives octal digits 2, 5, 5.",
      draw: groups,
    },
    bcd: {
      label:
        "Decimal digits 5 and 9 coded in BCD: 5 is 0101 and 9 is 1001, with four bits for each digit.",
      draw: bcd,
    },
    write: {
      steps: [
        "For base b, every place is b times the place on its right",
        "To decimal: multiply each digit by its place value and add",
        "Hex to binary: four bits for each digit",
        "Octal to binary: three bits for each digit. Octal to hex: go through binary",
        "From decimal: divide by the base, read the remainders upwards",
        "BCD: four bits for each decimal digit",
      ],
    },
  },
  scenes: [
    {
      id: "place",
      title: "Place values",
      lines: [
        {
          say: "A number system is built from place values. In our decimal system every place is ten times the one on its right.",
          cue: "decimal",
          formula: "352 = 3 \\times 100 + 5 \\times 10 + 2",
        },
        {
          say: "Binary uses only two digits, zero and one. Each place is two times the place on its right.",
          cue: "weights:weight",
          formula: "1011_2 = 8 + 2 + 1 = 11_{10}",
        },
        {
          say: "To read a binary number, multiply each bit by its place value and add the results. Look at the four weights in the picture.",
          cue: "weights",
          formula: "",
        },
        {
          say: "The same rule works in every base. A digit is always multiplied by a power of the base, then all terms are added.",
          cue: "weights",
          formula: "(d_2d_1d_0)_b = d_2b^2 + d_1b + d_0",
        },
        {
          say: "To go from decimal to binary, divide by two again and again. Read the remainders from the last one to the first.",
          cue: "divide",
          formula: "13_{10} = 1101_2",
        },
      ],
      stop: {
        question: "What is the decimal value of the binary number 11001?",
        say: "What is the decimal value of the binary number one one zero zero one?",
        choices: ["25", "19", "24", "28"],
        answer: 0,
        because:
          "$11001_2 = 16 + 8 + 0 + 0 + 1 = 25$. The place values are 16, 8, 4, 2 and 1.",
      },
    },
    {
      id: "groups",
      title: "Nibbles, bytes and bases",
      lines: [
        {
          say: "Long binary numbers are easier to read in groups. Four bits make a nibble, and eight bits make a byte.",
          cue: "groups:nibble",
          formula: "",
        },
        {
          say: "From the right, split the bits into fours for hexadecimal. Each nibble becomes one digit from zero to F, where ten to fifteen use letters A to F.",
          cue: "groups:nibble,hexdigit",
          formula: "1010\\,1101_2 = AD_{16} = 173_{10}",
        },
        {
          say: "For octal, split into threes from the right and pad the leftmost group with zeros. Each group becomes a digit from zero to seven.",
          cue: "groups:octgroup,octdigit",
          formula: "010\\,101\\,101_2 = 255_8",
        },
        {
          say: "Counting in hexadecimal works like decimal. After nine comes A, and after F the digit goes back to zero and carries one to the left.",
          cue: "groups:hexdigit",
          formula: "2E,\\ 2F,\\ 30,\\ 31",
        },
        {
          say: "Hexadecimal to binary is one direct step: replace each hex digit by its four bits. Octal uses three bits for each digit.",
          cue: "groups",
          formula: "",
        },
      ],
      stop: {
        question: "Which hexadecimal digit matches the binary nibble 1011?",
        say: "Which hexadecimal digit matches the binary nibble one zero one one?",
        choices: ["B", "D", "A", "E"],
        answer: 0,
        because:
          "$1011_2 = 8 + 2 + 1 = 11$, and 11 is written as B in hexadecimal.",
      },
    },
    {
      id: "bcd",
      title: "Binary coded decimal",
      lines: [
        {
          say: "Some decimal devices use binary coded decimal, or BCD. Each decimal digit gets its own group of four bits.",
          cue: "bcd:digit",
        },
        {
          say: "So five is coded as zero one zero one and nine as one zero zero one. A decimal digit never takes a pattern above one zero zero one.",
          cue: "bcd:bcdbits",
          formula: "59 = 0101\\,1001_{\\text{BCD}}",
        },
        {
          say: "BCD makes a display easy to drive, but six of the sixteen four-bit patterns are wasted, so arithmetic is harder than in straight binary.",
          cue: "bcd",
          formula: "",
        },
      ],
    },
    {
      id: "why",
      title: "Why binary, and how many bits",
      lines: [
        {
          say: "Computers use binary because a circuit has two reliable states: on and off. Two clear states are cheap and hard to confuse.",
          cue: "states",
        },
        {
          say: "Every extra bit doubles the number of patterns. Two bits give four, three bits give eight, and eight bits give two hundred fifty six.",
          cue: "cover:3",
          formula: "n \\text{ bits} \\rightarrow 2^n \\text{ patterns}",
        },
        {
          say: "Four bits are a nibble, eight bits are a byte, and the number of bits a processor handles together is its word size.",
          cue: "groups:nibble",
          formula: "",
        },
        {
          say: "To cover values from zero to N, choose the smallest n for which two to the n is greater than N.",
          cue: "cover",
          formula: "2^n > N",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "State the base rule: in base b, every place is b times the place on its right.",
          cue: "write:1",
        },
        {
          say: "To convert to decimal, write the place values, multiply each digit and add.",
          cue: "write:2",
        },
        {
          say: "Between hex and binary, convert each digit to four bits. Between octal and binary, use three bits per digit.",
          cue: "write:4",
        },
        {
          say: "For octal to hex, go through binary, and show every step. From decimal, divide by the base and read the remainders upwards.",
          cue: "write:5",
        },
        {
          say: "For BCD, give four bits to each decimal digit separately. For bits needed, use the smallest n with two to the n greater than N.",
          cue: "write:6",
        },
      ],
    },
  ],
  practice: (rand) => {
    const binary = rand.of(["101101", "110010", "101011", "111001"]);
    const toCover = rand.of([100, 127, 200, 255, 1000, 2000]);
    const d1 = rand.of([1, 2, 3, 4, 5, 6, 7]);
    const d2 = rand.of([0, 2, 4, 5, 7]);
    const d3 = rand.of([1, 3, 4, 6]);
    const octal = `${d1}${d2}${d3}`;
    const need = Math.ceil(Math.log2(toCover + 1));
    return [
      number(
        `What is the decimal value of the binary number ${binary}?`,
        parseInt(binary, 2),
        "",
        `The place values are 32, 16, 8, 4, 2 and 1. Adding the values under the ones gives $${parseInt(binary, 2)}$.`,
      ),
      number(
        `What is the smallest number of bits needed to represent every decimal value from 0 to ${toCover}?`,
        need,
        "bits",
        `There are ${toCover + 1} values to cover. $2^{${need}} = ${2 ** need} \\ge ${toCover + 1}$, while $2^{${need - 1}} = ${2 ** (need - 1)}$ is smaller.`,
      ),
      number(
        `What is the decimal value of the octal number ${octal}?`,
        d1 * 64 + d2 * 8 + d3,
        "",
        `The place values are 64, 8 and 1, so $(${d1} \\times 64) + (${d2} \\times 8) + ${d3} = ${d1 * 64 + d2 * 8 + d3}$.`,
      ),
      choice(
        rand,
        "Why does a computer use binary instead of decimal?",
        [
          "Two clear states are cheap and reliable to build with electronic circuits",
          "Binary numbers are shorter to write than decimal numbers",
          "People find binary easier to read",
          "Binary can store more values per bit than decimal",
        ],
        "A switch can be firmly on or off, so noise is less likely to change a bit. Decimal would need ten well separated levels, which is harder and costlier.",
      ),
      sort(
        rand,
        "Straight binary or BCD?",
        {
          "Straight binary": [
            "1011 means eleven",
            "Each nibble is one hexadecimal digit",
            "All sixteen nibble patterns are used",
          ],
          BCD: [
            "0101 1001 means fifty nine",
            "Only ten of the sixteen nibble patterns are used",
            "Each decimal digit is coded in four bits",
          ],
        },
        "In straight binary the place values go on with powers of two. In BCD each decimal digit is coded separately in four bits.",
      ),
      order(
        rand,
        "Put the steps to change a binary number into hexadecimal in order.",
        [
          "Split the bits into groups of four from the right",
          "Pad the leftmost group with zeros if it is short",
          "Replace each group by its one hex digit",
        ],
        "Each hex digit stands for exactly four bits, so grouping by fours converts in one pass.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Convert $(2D6)_{16}$ to decimal and to binary. Then convert $(463)_8$ to hexadecimal, showing the binary step.",
      guide: [
        [1, "$2D6 = 2 \\times 16^2 + 13 \\times 16 + 6 = 512 + 208 + 6 = 726$"],
        [
          1,
          "Each hex digit to four bits: 0010 1101 0110, so $(2D6)_{16} = (1011010110)_2$",
        ],
        [1, "$(463)_8$ to binary: 100 110 011, so $(100110011)_2$"],
        [1, "Regroup in fours from the right: 0001 0011 0011"],
        [
          1,
          "So $(463)_8 = (133)_{16}$; check: $1 \\times 256 + 3 \\times 16 + 3 = 307$",
        ],
      ],
    }),
    () => ({
      ask: "What is BCD? Convert the decimal number 59 to BCD, and explain why straight binary is used for arithmetic instead of BCD.",
      guide: [
        [1, "BCD codes each decimal digit separately in a group of four bits"],
        [1, "5 becomes 0101 and 9 becomes 1001, so 59 becomes 0101 1001"],
        [
          1,
          "Only ten of the sixteen four-bit patterns are used, so six are wasted",
        ],
        [
          1,
          "BCD addition needs correction when a digit passes 9, so arithmetic is more complex and slower",
        ],
        [
          1,
          "Straight binary uses all patterns and matches the place-value arithmetic of the ALU",
        ],
      ],
    }),
  ],
  past: {
    test: [
      "797a73cd-b0e1-40a0-9a77-2c5ef81e6810",
      "a3ca9469-2948-44bb-9f18-86e83a4116b7",
    ],
    final: [
      "0707a71a-d5e5-4bc8-b3c3-48409c5725d7",
      "1bb0d39c-018a-44cd-a0c7-f40c53e634f5",
      "39a49c3f-f50c-47f8-a444-ff340b7b1a0f",
      "4a2a151e-1e3a-4459-bae2-9f849c115a6e",
      "e252554e-7245-4efd-bb4c-63b8be007808",
      "fb8081b2-fa12-4ea0-ae8f-510fb96904bf",
    ],
  },
};
export default lesson;
