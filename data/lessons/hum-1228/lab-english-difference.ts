import { box, line, path, text } from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";

/** The same thing in Britain and in America. */
const words = [
  ["lift", "elevator"],
  ["lorry", "truck"],
  ["petrol", "gas"],
  ["flat", "apartment"],
  ["holiday", "vacation"],
  ["torch", "flashlight"],
  ["spanner", "wrench"],
  ["pavement", "sidewalk"],
  ["queue", "line"],
] as const;
/** British, American, and wrong in both. */
const spellings = [
  ["colour", "color", "coulor"],
  ["centre", "center", "centr"],
  ["theatre", "theater", "theather"],
  ["travelled", "traveled", "travled"],
  ["defence", "defense", "defens"],
  ["catalogue", "catalog", "catalouge"],
  ["aluminium", "aluminum", "alluminum"],
] as const;
const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const lesson: Lesson = {
  id: "lab-english-difference",
  course: "Hum 1228",
  title: "British and American English",
  topics: ["Difference between British and American English"],
  asked:
    "The last topic in the syllabus of this sessional. We have no old papers of it. Such differences are usually asked in a few lines: sounds, spelling, words and grammar, with examples.",
  recap: "keep",
  stages: {
    date: {
      label:
        "The date 05/08 in the middle. To the left the British reading: 5 August. To the right the American reading: May 8.",
      draw: [
        box(230, 20, 220, 90, "05/08", { part: "date" }),
        line(290, 114, 160, 190, { part: "uk", tone: "action" }),
        line(390, 114, 520, 190, { part: "us" }),
        box(20, 196, 270, 90, "5 August", { part: "uk", tone: "action" }),
        box(390, 196, 270, 90, "May 8", { part: "us" }),
        text(155, 326, "British:", { part: "uk", tone: "action" }),
        text(155, 360, "day first", { part: "uk", tone: "action" }),
        text(525, 326, "American:", { part: "us" }),
        text(525, 360, "month first", { part: "us" }),
      ],
    },
    house: {
      label:
        "A house with three floors above each other. At the left the British names: ground floor, first floor, second floor. At the right the American ones: first, second, third floor.",
      draw: [
        path("M240 110H440V380H240ZM240 200H440M240 290H440", {}),
        path("M220 110L340 30L460 110Z", {}),
        path("M320 380V322H360V380", {}),
        text(20, 340, "ground floor", {
          part: "uk",
          tone: "action",
          at: "start",
        }),
        text(20, 250, "first floor", {
          part: "uk",
          tone: "action",
          at: "start",
        }),
        text(20, 160, "second floor", {
          part: "uk",
          tone: "action",
          at: "start",
        }),
        text(464, 340, "first floor", { part: "us", at: "start" }),
        text(464, 250, "second floor", { part: "us", at: "start" }),
        text(464, 160, "third floor", { part: "us", at: "start" }),
        text(20, 60, "British", { part: "uk", tone: "action", at: "start" }),
        text(500, 60, "American", { part: "us", at: "start" }),
      ],
    },
    sounds: {
      head: ["Word", "British", "American"],
      rows: [
        ["car", "/kɑː/", "/kɑːr/"],
        ["bath", "/bɑːθ/", "/bæθ/"],
        ["hot", "/hɒt/", "/hɑːt/"],
        ["water", "clear t", "soft t, like d"],
        ["schedule", "/ˈʃedjuːl/", "/ˈskedʒuːl/"],
      ],
    },
    spelling: {
      head: ["Pattern", "British", "American"],
      rows: [
        ["our, or", "colour", "color"],
        ["re, er", "centre", "center"],
        ["ise, ize", "organise, -ize", "organize"],
        ["ll, l", "travelled", "traveled"],
        ["ce, se", "defence", "defense"],
      ],
    },
    words: {
      head: ["British", "American"],
      rows: [
        ["lift", "elevator"],
        ["lorry", "truck"],
        ["petrol", "gas"],
        ["flat", "apartment"],
        ["spanner", "wrench"],
        ["torch", "flashlight"],
      ],
    },
    grammar: {
      head: ["British", "American"],
      rows: [
        ["I've just eaten.", "I just ate."],
        ["Have you got a pen?", "Do you have a pen?"],
        ["at the weekend", "on the weekend"],
        ["The team are happy.", "The team is happy."],
        ["get, got, got", "get, got, gotten"],
      ],
    },
    keep: {
      points: [
        "Sounds: r after a vowel, a in bath, t in water",
        "Spelling: our, re, ise, ll, ce",
        "Words: lift and elevator, lorry and truck",
        "Grammar: have got, just, at the weekend",
        "Choose one of them, and stay with it",
      ],
    },
  },
  scenes: [
    {
      id: "date",
      title: "When is the meeting?",
      lines: [
        {
          say: "A firm writes: we meet on the fifth of the eighth, but only in numbers. When do you go?",
          text: "A firm writes: we meet on 05/08. When do you go?",
          cue: "date:date",
        },
        {
          say: "In London it is the fifth of August. In New York it is the eighth of May.",
          cue: "date:uk,us",
        },
        {
          say: "So write the name of the month. Small differences between the two kinds of English can cost a machine, or a train.",
          cue: "date",
        },
        {
          say: "The floors of a house are the same trap. The British count starts one floor higher.",
          cue: "house:uk,us",
        },
      ],
      stop: {
        question:
          "An American says: my office is on the second floor. How does a British person call that floor?",
        choices: [
          "The ground floor",
          "The second floor",
          "The third floor",
          "The first floor",
        ],
        answer: 3,
        because:
          "In America the floor at the street is already the first. In Britain it is the ground floor, so the next one up is called the first.",
      },
    },
    {
      id: "sounds",
      title: "How they sound",
      lines: [
        {
          say: "Listen for the r. Americans say it in car and in water. In standard British speech, it is silent unless a vowel follows.",
          cue: "sounds:1",
        },
        {
          say: "In bath, most British speakers in the south have a long a, as in father. Americans have the a of cat.",
          cue: "sounds:2",
        },
        {
          say: "Between two vowels, Americans often make a t so soft that water sounds almost as if it had a d.",
          cue: "sounds:4",
        },
        {
          say: "And some words differ completely, such as schedule. Many British speakers begin it with sh, and Americans with sk.",
          cue: "sounds:5",
        },
      ],
    },
    {
      id: "spelling",
      title: "How they are written",
      lines: [
        {
          say: "American spelling is often shorter. Colour loses its u, and centre ends in e r.",
          cue: "spelling:2",
        },
        {
          say: "Organise with s is British. With z, both can write it.",
          cue: "spelling:3",
        },
        {
          say: "Travelled has two l in Britain, and one in America. Defence has a c in Britain, and an s in America.",
          cue: "spelling:5",
        },
      ],
      stop: {
        question: "Which of these is British spelling?",
        choices: [
          "The color of the center",
          "The colour of the centre",
          "The colour of the center",
          "The color of the centre",
        ],
        answer: 1,
        because:
          "British English keeps the u in colour, and writes centre with re. The last two mix both, which looks like a mistake everywhere.",
      },
    },
    {
      id: "words",
      title: "Other words, other grammar",
      lines: [
        {
          say: "Everyday and workshop words differ. A British spanner is an American wrench.",
          cue: "words:5",
        },
        {
          say: "Some words are traps. In America gas is what you put in a car, and a flat can be an empty tyre.",
          cue: "words:4",
        },
        {
          say: "In grammar, the British like the perfect: I've just eaten. Americans often say: I just ate.",
          cue: "grammar:1",
        },
        {
          say: "Have got is more British, and gotten is American. The British may also say: the team are happy.",
          cue: "grammar:5",
        },
      ],
    },
    {
      id: "keep",
      title: "What to remember",
      lines: [
        {
          say: "Name four fields: sounds, spelling, words and grammar, each with two examples.",
          cue: "keep:4",
        },
        {
          say: "Both are correct English. In our schools and offices, British spelling is more usual.",
          cue: "keep:2",
        },
        {
          say: "Whichever you choose, stay with it in the whole text.",
          cue: "keep:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [pair, second, third] = rand.mix(words);
    const [british, american, neither] = rand.of(spellings);
    const sorted = rand.mix(spellings).slice(0, 3);
    const day = rand.of([2, 4, 6, 9, 11]);
    const month = rand.of([3, 5, 7, 10, 12]);
    const floor = rand.of([2, 3, 5, 8]);
    const two = (n: number) => String(n).padStart(2, "0");
    return [
      choice(
        rand,
        `Which American word means the same as the British "${pair[0]}"?`,
        [
          pair[1][0].toUpperCase() + pair[1].slice(1),
          ...[second[1], third[1], "It is the same word"].map(
            (name) => name[0].toUpperCase() + name.slice(1),
          ),
        ],
        `British ${pair[0]} is American ${pair[1]}.`,
      ),
      sort(
        rand,
        "British or American?",
        {
          British: sorted.map(([uk]) => uk),
          American: sorted.map(([, us]) => us),
        },
        "British spelling keeps our, re, the double l and the c. American spelling is mostly shorter.",
      ),
      choice(
        rand,
        `An American supplier writes: delivery on ${two(day)}/${two(month)}. When does it come?`,
        [
          `${months[day - 1]} ${month}`,
          `${months[month - 1]} ${day}`,
          `${months[day - 1]} ${day}`,
          `${months[month - 1]} ${month}`,
        ],
        `Americans write the month first: ${two(day)} is ${months[day - 1]}, and ${month} is the day. A British reader would expect it on ${day} ${months[month - 1]}.`,
      ),
      number(
        `In a British hotel, your room is on floor ${floor}. Which number would an American hotel give to that floor?`,
        floor + 1,
        "",
        `The British count starts with the ground floor, which Americans already call the first. So it is one more: ${floor + 1}.`,
        0.5,
      ),
      choice(
        rand,
        `Your report is in American English. Which word fits?`,
        [american, british, neither],
        `American: ${american}. British: ${british}. Don't mix the two in one text.`,
      ),
      sort(
        rand,
        "Who is more likely to say it?",
        {
          British: ["Have you got a minute?", "See you at the weekend."],
          American: ["She has gotten better.", "See you on the weekend."],
        },
        "Have got and at the weekend are British. Gotten and on the weekend are American.",
      ),
      choice(
        rand,
        "In which word does a speaker of standard British English NOT say the r?",
        ["Car", "Red", "Very", "Three"],
        "After a vowel, and with no vowel following, the r is silent. Before a vowel, as in red, very and three, everybody says it.",
      ),
    ];
  },
  viva: [
    {
      ask: "In which fields do British and American English differ?",
      say: "In pronunciation, spelling, vocabulary, grammar, and in how dates are written.",
    },
    {
      ask: "Give three words that differ.",
      say: "Lift and elevator, lorry and truck, petrol and gas. The British word comes first.",
    },
    {
      ask: "Give three spelling differences.",
      say: "Colour with u and color without, centre with r e and center with e r, travelled with two l and traveled with one.",
    },
    {
      ask: "What is the main difference in the sound of r?",
      say: "Americans say every r, as in car. In standard British English it is silent unless a vowel follows.",
    },
    {
      ask: "How is the word schedule said?",
      say: "Many British speakers begin it with sh, and Americans with sk.",
    },
    {
      ask: "Name one difference in grammar.",
      say: "The British say I have just eaten, where Americans often say I just ate.",
    },
    {
      ask: "How do the two write the date 7 March in numbers?",
      say: "The British write 07/03, day first. Americans write 03/07, month first. So it is safer to write the month as a word.",
    },
    {
      ask: "Which one should we use?",
      say: "Both are correct. I choose one, here mostly British, and use it in the whole text.",
    },
    {
      ask: "What is RP?",
      say: "Received Pronunciation, the standard British accent that many dictionaries and course books show.",
    },
  ],
};
export default lesson;
