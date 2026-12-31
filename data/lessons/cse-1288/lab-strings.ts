import { arrow, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { code, listing } from "../cse-2187/parts-cpp";
import { diamond, slant, step, strip } from "./parts-cse1288-lab";

const isVowel = (letter: string) => "aeiou".includes(letter.toLowerCase());
const isLetter = (one: string) => /[a-z]/i.test(one);
/** What the counting program of the lesson finds. */
const count = (line: string) => {
  const letters = [...line].filter(isLetter);
  const vowels = letters.filter(isVowel).length;
  return { vowels, consonants: letters.length - vowels };
};

const lesson: Lesson = {
  id: "lab-strings",
  course: "CSE 1288",
  title: "Strings by hand: length, vowels, palindrome",
  topics: [
    "C Program for String Length without Library Function, Vowel & Consonant Counts and Palindrome Test",
  ],
  asked:
    "The ninth lab of the 24 series: three programs, for the length of a string without strlen, for its vowels and consonants, and for a palindrome. An older manual asks for the first two as well. We have no list of the viva, so our questions follow from the tasks.",
  recap: "board",
  stages: {
    line: {
      label:
        "What fgets puts into the array after somebody typed MOTOR: the five letters, then the Enter as backslash n, then backslash zero.",
      draw: [
        text(340, 40, "typed: MOTOR and Enter", { part: "typed" }),
        strip(25, 120, 90, ["M", "O", "T", "O", "R", "", ""], (i) =>
          i > 4 ? { part: `c${i} tail`, tone: "action" } : {},
        ),
        text(520, 152, "\\n", { part: "raw", only: true, tone: "action" }),
        text(520, 152, "\\0", { part: "cut", only: true, tone: "action" }),
        text(610, 152, "\\0", { part: "raw", only: true, tone: "action" }),
        text(610, 152, "\\0", {
          part: "cut",
          only: true,
          tone: "soft",
        }),
        arrow(520, 300, 520, 256, { part: "cut", only: true, tone: "action" }),
        text(520, 328, "n = 5", { part: "cut", only: true, tone: "action" }),
      ],
    },
    length: {
      steps: code("int n = 0;", "while (s[n] != '\\0')", "  n++;"),
    },
    cut: {
      steps: code(
        "char s[100];",
        "fgets(s, 100, stdin);",
        "int n = 0;",
        "while (s[n] && s[n] != '\\n')",
        "  n++;",
        "s[n] = '\\0';",
      ),
    },
    sorting: {
      label:
        "A flowchart for one character. First: is it a letter? No: skip it. Yes: is it a vowel? Yes: add 1 to vowels. No: add 1 to consonants.",
      draw: [
        step(130, 40, 220, "tolower(s[i])", { part: "lower" }),
        arrow(130, 66, 130, 104, { part: "lower" }),
        diamond(130, 160, 220, 108, "a to z?", { part: "letter" }),
        path("M240 160H330M316 152L330 160L316 168", { part: "yes" }),
        text(272, 134, "yes", { part: "yes" }),
        diamond(445, 160, 220, 108, "vowel?", { part: "yes" }),
        arrow(130, 214, 130, 286, { part: "skip", tone: "action" }),
        text(162, 246, "no", { part: "skip", tone: "action" }),
        slant(130, 316, 160, "skip it", { part: "skip" }),
        path("M400 192V286M392 272L400 286L408 272", {
          part: "vowel",
          tone: "action",
        }),
        text(364, 246, "yes", { part: "vowel", tone: "action" }),
        step(364, 316, 164, "vowels++", { part: "vowel" }),
        path("M555 160H596V286M588 272L596 286L604 272", {
          part: "other",
          tone: "action",
        }),
        text(628, 220, "no", { part: "other", tone: "action" }),
        step(566, 316, 208, "consonants++", { part: "other" }),
      ],
    },
    count: {
      steps: code(
        "char c = tolower(s[i]);",
        "if (c >= 'a' && c <= 'z') {",
        "  if (c == 'a' || c == 'e' ||",
        "      c == 'i' || c == 'o' ||",
        "      c == 'u')",
        "    vowels++;",
        "  else",
        "    consonants++;",
        "}",
      ),
    },
    pairs: {
      label:
        "The word REFER in five boxes. The first R is compared with the last R, the first E with the last E. The F in the middle has no partner.",
      draw: [
        strip(40, 160, 120, [..."REFER"]),
        path(
          "M100 154V80H580V154M92 140L100 154L108 140M572 140L580 154L588 140",
          { part: "outer", tone: "action" },
        ),
        text(340, 50, "i and n - 1 - i", { part: "outer", tone: "action" }),
        path(
          "M220 266V300H460V266M212 280L220 266L228 280M452 280L460 266L468 280",
          { part: "inner", tone: "action" },
        ),
        text(340, 332, "same again", { part: "inner", tone: "action" }),
      ],
    },
    palindrome: {
      steps: code(
        "int same = 1;",
        "for (int i = 0; i < n / 2; i++)",
        "  if (s[i] != s[n - 1 - i]) {",
        "    same = 0;",
        "    break;",
        "  }",
        "if (same)",
        '  printf("palindrome");',
      ),
    },
    tests: {
      head: ["You type", "`n`", "Vowels, consonants", "Palindrome"],
      rows: [
        ["`NOON`", "4", "2, 2", "yes"],
        ["`Gear 2!`", "7", "2, 2", "no"],
        ["`Noon`", "4", "2, 2", "no: `N` is not `n`"],
        ["only Enter", "0", "0, 0", "yes"],
      ],
    },
    board: {
      points: [
        "Count until `'\\0'`, and don't count it",
        "`fgets` keeps the Enter: cut it off first",
        "Ask for a letter first, then for a vowel",
        "Palindrome: `s[i]` with `s[n - 1 - i]`, up to `n / 2`",
        "`'N'` and `'n'` have different codes",
      ],
    },
  },
  scenes: [
    {
      id: "length",
      title: "Count it yourself",
      lines: [
        {
          say: "The first program finds the length of a string without the library. So walk along the letters until the zero character comes.",
          text: "The first program finds the length of a string without `strlen`. So walk along the letters until `'\\0'` comes.",
          cue: "length:3",
        },
        {
          say: "But first, look at what you have read. F gets takes the whole line, and also the enter key at its end.",
          text: "But first, look at what you have read. `fgets` takes the whole line, and also the Enter at its end.",
          cue: "line:typed,c0,c1,c2,c3,c4,tail,raw",
        },
        {
          say: "So the word motor would get the length six. Stop at the enter, and put the zero character there.",
          text: "So the word MOTOR would get the length 6. Stop at the `'\\n'`, and put the `'\\0'` there.",
          cue: "line:c0,c1,c2,c3,c4,c5,cut",
        },
        {
          say: "Now one loop does both. It counts, and it stops where the line ends.",
          cue: "cut:6",
        },
        {
          say: "The first half of the test needs no sign. The zero character counts as false, and every other one as true.",
          text: "`s[n]` alone is already a test. The `'\\0'` counts as false, and every other character as true.",
          cue: "cut:4",
        },
      ],
      stop: {
        question:
          "You read `PUMP` with `fgets` and don't cut anything off. What length does the simple loop find?",
        say: "You read the word pump with f gets, and don't cut anything off. What length does the simple loop find?",
        choices: ["3", "4", "5", "6"],
        answer: 2,
        because:
          "Four letters and the `'\\n'` stand before the `'\\0'`. `strlen` would give 5 as well.",
      },
    },
    {
      id: "count",
      title: "Vowel, consonant, or neither",
      lines: [
        {
          say: "For the second program, take one character after another. First make it small, so that a capital A counts too.",
          cue: "sorting:lower",
        },
        {
          say: "Is it a letter at all? A space, a digit or a comma is skipped.",
          cue: "sorting:letter,skip",
        },
        {
          say: "Only then ask for the five vowels. What is a letter and no vowel is a consonant.",
          cue: "sorting:yes,vowel,other",
        },
        {
          say: "Watch the braces. The else belongs to the inner if. If it hangs on the outer one, it counts the spaces, and never the consonants.",
          text: "Watch the braces. The `else` belongs to the inner `if`. If it hangs on the outer one, it counts the spaces, and never the consonants.",
          cue: "count:9",
        },
      ],
    },
    {
      id: "palindrome",
      title: "The same from both ends",
      lines: [
        {
          say: "A palindrome reads the same from both ends. Compare the first letter with the last one.",
          cue: "pairs:c0,c4,outer",
        },
        {
          say: "Then the second with the second last. One pair that differs is enough to say no.",
          cue: "pairs:c1,c3,inner",
        },
        {
          say: "Half of the word is enough. The letter in the middle has no partner.",
          cue: "pairs:c2",
        },
        {
          say: "Start by believing that it is one. The loop can only prove the opposite. Say yes after the loop, when no pair has failed.",
          cue: "palindrome:8",
        },
      ],
      stop: {
        question:
          "You read `NOON` with `fgets` and forget to cut the Enter off. What does the palindrome test say?",
        say: "You read noon with f gets, and forget to cut the enter off. What does the palindrome test say?",
        choices: [
          "It is no palindrome",
          "It is a palindrome",
          "It doesn't compile",
          "It never ends",
        ],
        answer: 0,
        because:
          "With the Enter, the length is 5. So the first `N` is compared with `'\\n'`, and that is not the same.",
      },
    },
    {
      id: "tests",
      title: "Inputs that find mistakes",
      lines: [
        {
          say: "Test an even and an odd length, a line with a digit, and an empty line.",
          cue: "tests:4",
        },
        {
          say: "Capital N and small n are different characters. Make the letters small first, if both should count as the same.",
          text: "`N` and `n` are different characters. Make the letters small first, if both should count as the same.",
          cue: "tests:3",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Say how your loop knows where the string ends, and what happens to the enter.",
          cue: "board:2",
        },
        {
          say: "Say why a space is no consonant in your program.",
          cue: "board:3",
        },
        {
          say: "Trace the palindrome on paper: write i, and the two letters that it compares.",
          text: "Trace the palindrome on paper: write `i`, and the two letters that it compares.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const line = rand.of(["Robot arm", "Gear 42", "Oil pump 7", "Step motor"]);
    const { vowels, consonants } = count(line);
    const word = rand.of(["sensor", "relay", "piston", "gearbox"]);
    const pair = rand.of(["ROTATOR", "REFER", "DEIFIED", "NOON"]);
    const wrong = rand.of(["TRUST", "LEVER", "RENTER", "RELAYER"]);
    const i = rand.of([1, 2]);
    const n = rand.of([6, 7, 9, 10]);
    const cap = rand.of(["PUMP", "GEAR", "VALVE"]);
    const failAt = [...wrong].findIndex(
      (one, at) => one !== wrong[wrong.length - 1 - at],
    );
    return [
      number(
        `The user types \`${word}\` and presses Enter. What does this program print?${listing(`
int main() {
  char s[50];
  int n = 0;
  fgets(s, 50, stdin);
  while (s[n] != '\\0')
    n++;
  printf("%d", n);
}`)}`,
        word.length + 1,
        "",
        `The word has ${word.length} letters, and \`fgets\` also stores the \`'\\n'\` of the Enter. Nobody cuts it off here, so it is ${word.length + 1}.`,
        0.5,
      ),
      number(
        `Your program skips everything that is no letter. How many consonants does it find in \`${line}\`?`,
        consonants,
        "",
        `The consonants are ${[...line]
          .filter((one) => isLetter(one) && !isVowel(one))
          .join(
            ", ",
          )}. There are also ${vowels} vowels. Spaces and digits belong to neither.`,
        0.5,
      ),
      number(
        `A word has ${n} letters, and the palindrome test compares \`s[i]\` with \`s[n - 1 - i]\`. Which index does it compare with index ${i}?`,
        n - 1 - i,
        "",
        `$${n} - 1 - ${i} = ${n - 1 - i}$. The last index is ${n - 1}, and it goes ${i} back from there.`,
        0.5,
      ),
      number(
        `The test runs on \`${wrong}\` and stops at the first pair that differs. What is \`i\` then?`,
        failAt,
        "",
        `${
          failAt
            ? `The first ${failAt === 1 ? "pair is" : `${failAt} pairs are`} the same. `
            : ""
        }At \`i\` = ${failAt} it compares \`${wrong[failAt]}\` with \`${wrong[wrong.length - 1 - failAt]}\`, and stops.`,
        0.5,
      ),
      sort(
        rand,
        "The program first turns each character into a small letter. Where does it count it?",
        {
          Vowel: ["`'E'`", "`'o'`"],
          Consonant: ["`'y'`", "`'R'`"],
          Neither: ["`' '`", "`'7'`", "`'\\n'`"],
        },
        "Only `a`, `e`, `i`, `o`, `u` are vowels here, so `y` is a consonant. A space, a digit and the Enter are no letters.",
      ),
      rand.of([
        () =>
          order(
            rand,
            "Read a line and find its length without the Enter. Put the lines in order.",
            [
              "`char s[80]; int n = 0;`",
              "`fgets(s, 80, stdin);`",
              "`while (s[n] != '\\0' && s[n] != '\\n')`",
              "`n++;`",
              "`s[n] = '\\0';`",
            ],
            "The array comes first, because `fgets` fills it. The loop has to be over before `n` is the place of the Enter.",
          ),
        () =>
          choice(
            rand,
            "Which of these words would the test call a palindrome?",
            [`\`${pair}\``, "`Level`", "`ROBOT`", "`MOTOR`"],
            `\`${pair}\` is the same from both ends. In \`Level\`, a capital \`L\` meets a small \`l\`, and their codes differ.`,
          ),
        () =>
          choice(
            rand,
            `What does this program print?${listing(`
int main() {
  char s[] = "${cap}";
  for (int i = 0; s[i] != '\\0'; i++)
    printf("%c", tolower(s[i]));
  printf("%c", s[0]);
}`)}`,
            [
              `\`${cap.toLowerCase()}${cap[0]}\``,
              `\`${cap.toLowerCase()}${cap[0].toLowerCase()}\``,
              `\`${cap}${cap[0]}\``,
              `\`${cap[0]}${cap.slice(1).toLowerCase()}${cap[0]}\``,
            ],
            "`tolower` gives back the small letter, but it changes nothing in the array. `s[0]` is still a capital letter.",
          ),
      ])(),
    ];
  },
  viva: [
    {
      ask: "How do you find the length of a string without the library?",
      say: "I count the characters in a loop until I meet the zero character. The zero itself isn't counted.",
    },
    {
      ask: "Why did you use f gets and not scan f?",
      say: "Scan f with percent s stops at a space. F gets reads the whole line, and never more than the size I give it.",
    },
    {
      ask: "What does f gets leave in the string that you don't want?",
      say: "The new line character of the enter key. I replace it with the zero character.",
    },
    {
      ask: "What does to lower do, and which header does it need?",
      say: "It gives the small letter for a capital one, and everything else as it is. It is in c type dot h.",
    },
    {
      ask: "How do you test if a character is a letter?",
      say: "After making it small, it has to be at least small a and at most small z. Characters are numbers, so I can compare them.",
    },
    {
      ask: "Why don't you count every other character as a consonant?",
      say: "Then spaces, digits and commas would be consonants too. So I ask for a letter first.",
    },
    {
      ask: "What is a palindrome?",
      say: "A word that reads the same from the front and from the back.",
    },
    {
      ask: "Why does the loop only run to half of the length?",
      say: "Each step compares two letters. After the middle, the same pairs would come again.",
    },
    {
      ask: "What does your variable for the answer start with?",
      say: "With one, for yes. The first pair that differs sets it to zero, and I break.",
    },
    {
      ask: "Is an empty line a palindrome in your program?",
      say: "Yes. The loop doesn't run at all, so nothing says no.",
    },
    {
      ask: "How would you ignore spaces and capital letters?",
      say: "I would first copy only the letters into a second array, all of them small, and test that one.",
    },
  ],
};
export default lesson;
