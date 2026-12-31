import { arrow, circle, line, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { person } from "./parts-hum1127-b";

const iceberg: Draw = [
  path("M10 170q16 -12 32 0t32 0t32 0t32 0t32 0t32 0", { tone: "soft" }),
  path("M470 170q16 -12 32 0t32 0t32 0t32 0t32 0t32 0", { tone: "soft" }),
  path("M210 170L268 92L340 26L404 98L466 170z", {
    part: "seen",
    tone: "action",
  }),
  path("M210 170L140 252L196 352L340 410L486 350L540 250L466 170", {
    part: "unseen",
  }),
  text(480, 66, "food, dress,", { part: "seen", tone: "action", at: "start" }),
  text(480, 102, "songs", { part: "seen", tone: "action", at: "start" }),
  text(110, 90, "seen", { part: "seen", tone: "action" }),
  text(76, 230, "unseen", { part: "unseen" }),
  text(340, 220, "values", { part: "unseen" }),
  text(340, 270, "beliefs", { part: "unseen" }),
  text(340, 320, "unwritten rules", { part: "unseen" }),
];

const handed: Draw = [
  person(110, 260, 130, { part: "old" }),
  person(340, 260, 130, { part: "mid" }),
  person(570, 260, 130, { part: "new" }),
  arrow(170, 195, 280, 195, { part: "mid", tone: "action" }),
  arrow(400, 195, 510, 195, { part: "new", tone: "action" }),
  text(110, 90, "grandmother", { part: "old" }),
  text(340, 90, "mother", { part: "mid" }),
  text(570, 90, "daughter", { part: "new" }),
  text(110, 305, "pitha recipe", { part: "old", tone: "action" }),
  text(340, 305, "+ gas stove", { part: "mid", tone: "action" }),
  text(570, 305, "+ video call", { part: "new", tone: "action" }),
];

const ring = (r: number, name: string, y: number, part: string): Draw => [
  circle(210, 205, r, [], { part }),
  text(210, y, name, { part }),
];
const example = (x: number, y: number, words: string, part: string): Draw => [
  line(x, y, 432, y, { part, tone: "action" }),
  text(444, y, words, { part, tone: "action", at: "start" }),
];
const rings: Draw = [
  ring(198, "symbols", 34, "symbols"),
  ring(150, "heroes", 82, "heroes"),
  ring(102, "rituals", 130, "rituals"),
  ring(54, "values", 205, "values"),
  example(320, 60, "flag, jamdani", "symbols"),
  example(338, 135, "Nazrul", "heroes"),
  example(294, 255, "Pohela Boishakh", "rituals"),
  path("M240 225L300 330H432", { part: "values", tone: "action" }),
  text(444, 330, "respect for age", {
    part: "values",
    tone: "action",
    at: "start",
  }),
];

const lesson: Lesson = {
  id: "culture-elements",
  course: "Hum 1127",
  title: "Culture and its elements",
  topics: ["Culture", "Elements of culture"],
  asked:
    "The question bank has no paper of this course yet, so this goes as deep as a question of 5 marks: define culture, give its features and explain its elements.",
  recap: "write",
  stages: {
    iceberg: {
      label:
        "An iceberg. The small tip above the water is what we see of a culture: food, dress and songs. The large part under the water holds values, beliefs and unwritten rules.",
      draw: iceberg,
    },
    handed: {
      label:
        "A grandmother, a mother and a daughter in a row. The recipe of a pitha passes from one to the next, and each adds something: a gas stove, then a video call.",
      draw: handed,
    },
    features: {
      points: [
        "Learned, never inherited in the blood",
        "Shared by a group",
        "Passed on by language and by copying",
        "Grows: each generation adds to it",
        "Changes, and differs from society to society",
      ],
    },
    rings: {
      label:
        "Four rings, one inside the other. From outside to the centre: symbols such as the flag, heroes such as Nazrul, rituals such as Pohela Boishakh, and values such as respect for age.",
      draw: rings,
    },
    elements: {
      head: ["Element", "Example"],
      rows: [
        ["Symbols", "flag, shaking hands"],
        ["Language", "Bangla, sign language"],
        ["Values and beliefs", "honesty, faith"],
        ["Norms", "stand up for a teacher"],
        ["Material objects", "nakshi kantha, boat, phone"],
      ],
    },
    norms: {
      head: ["Norm", "Example", "If you break it"],
      rows: [
        ["Folkways", "greet first", "a strange look"],
        ["Mores", "respect your parents", "shame, anger"],
        ["Laws", "do not steal", "court, prison"],
      ],
    },
    judge: {
      head: ["View", "How it judges others"],
      rows: [
        ["Ethnocentrism", "by our own culture: ours is the best"],
        ["Cultural relativism", "by their own culture: first understand"],
      ],
    },
    write: {
      steps: [
        "Define: the whole way of life that people learn and share. Add Tylor, 1871",
        "Features: learned, shared, passed on, growing, changing",
        "Two kinds: material and non-material",
        "Elements: symbols, language, values, norms, objects, with examples",
        "Folkways, mores and laws, and ethnocentrism if asked",
      ],
    },
  },
  scenes: [
    {
      id: "iceberg",
      title: "What is culture?",
      lines: [
        {
          say: "When you visit another people, you first notice the food, the dress and the songs. That is only the tip.",
          cue: "iceberg:seen",
        },
        {
          say: "Under the water is the larger part: values, beliefs, and rules that nobody ever wrote down.",
          cue: "iceberg:unseen",
        },
        {
          say: "Culture is all of this together: the whole way of life that people learn as members of a society.",
          cue: "iceberg",
        },
        {
          say: "Edward Tylor gave the classic definition in eighteen seventy-one: a complex whole of knowledge, belief, art, morals, law and custom.",
          text: "Edward Tylor gave the classic definition in 1871: a complex whole of knowledge, belief, art, morals, law and custom.",
          cue: "iceberg",
        },
      ],
      stop: {
        question: "Which of these belongs to culture?",
        choices: [
          "Closing your eyes when dust flies in",
          "Feeling hungry at noon",
          "Eating rice with the right hand",
          "Having brown eyes",
        ],
        answer: 2,
        because:
          "You learned it from the people around you. A reflex, hunger and the colour of your eyes come from the body, so everybody has them without being taught.",
      },
    },
    {
      id: "features",
      title: "Its features",
      lines: [
        {
          say: "A child is not born with a culture. She learns it, by language and by copying others.",
          cue: "handed:old,mid",
        },
        {
          say: "Each generation adds something of its own. So culture is passed on, and it also grows.",
          cue: "handed:mid,new",
        },
        {
          say: "Write these five features. Culture is learned, shared, passed on, growing, and always changing.",
          cue: "features:5",
        },
      ],
    },
    {
      id: "layers",
      title: "From symbols to values",
      lines: [
        {
          say: "Geert Hofstede compared culture to an onion. The outer ring is symbols: words, pictures or objects with a meaning for the group, such as a flag.",
          cue: "rings:symbols",
        },
        {
          say: "Next come heroes, the people whom a culture admires. They may be real, or only in a story.",
          cue: "rings:heroes",
        },
        {
          say: "Then rituals, things that people do together for their own sake, such as greeting the new year.",
          cue: "rings:rituals",
        },
        {
          say: "In the centre are values: what people feel is good or bad. They change slowest of all.",
          cue: "rings:values",
        },
      ],
      stop: {
        question:
          "A village stops using the plough and starts using tractors, but still thinks that sharing food with a guest is a duty. What changed, and what did not?",
        choices: [
          "A value changed, a symbol did not",
          "A material object changed, a value did not",
          "A ritual changed, a hero did not",
          "The whole culture changed at once",
        ],
        answer: 1,
        because:
          "A tractor is a thing that one can touch and buy. The duty towards a guest is a value, near the centre, and it stays much longer.",
      },
    },
    {
      id: "elements",
      title: "The elements",
      lines: [
        {
          say: "Give the elements in a list. Start with symbols and language. Without language, little could be passed on.",
          cue: "elements:2",
        },
        {
          say: "Then values and beliefs, and norms. A value says what is good. A norm says what to do.",
          cue: "elements:4",
        },
        {
          say: "Objects are material culture. All the rest cannot be touched, so we call it non-material culture.",
          cue: "elements:5",
        },
        {
          say: "Norms are not equally strong. Break a folkway, and people only look at you. Break the mores, and they are angry.",
          cue: "norms:2",
        },
        {
          say: "A law is a norm that the state wrote down, and it punishes. William Sumner named folkways and mores in nineteen hundred and six.",
          text: "A law is a norm that the state wrote down, and it punishes. William Sumner named folkways and mores in 1906.",
          cue: "norms:3",
        },
      ],
      stop: {
        question:
          "You enter the room of a teacher without greeting. Nobody punishes you, but it looks odd. Which kind of norm did you break?",
        choices: ["A law", "The mores", "A value", "A folkway"],
        answer: 3,
        because:
          "A folkway is a habit of polite life. Breaking it brings a strange look, and neither deep anger nor a court.",
      },
    },
    {
      id: "judge",
      title: "Judging another culture",
      lines: [
        {
          say: "Ethnocentrism means that you measure others by your own culture, and find yours better.",
          cue: "judge:1",
        },
        {
          say: "Cultural relativism says: first understand a custom inside its own culture. The anthropologist Franz Boas stood for this view.",
          cue: "judge:2",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define culture in one sentence, and add the name of Tylor. Then give the features.",
          cue: "write:2",
        },
        {
          say: "Divide it into material and non-material culture, and explain the elements, each with an example from Bangladesh.",
          cue: "write:4",
        },
        {
          say: "A small drawing, the iceberg or the rings, saves many words.",
          cue: "rings",
        },
      ],
    },
  ],
  practice: (rand) => [
    choice(
      rand,
      "Which sentence says best that culture is learned?",
      [
        "A Bangladeshi baby who grows up in Japan speaks Japanese first",
        "Children often have the same eye colour as their parents",
        "People in every country sleep at night and eat by day",
        "A newborn baby can hold a finger without any practice",
      ],
      "The child takes the language of the people around it, whoever its parents are. The other three come from the body.",
    ),
    sort(
      rand,
      "Material or non-material culture?",
      {
        Material: ["A nakshi kantha", "The Shaheed Minar", "A country boat"],
        "Non-material": [
          "Respect for elders",
          "The Bangla language",
          "A rule about gifts at weddings",
        ],
      },
      "What people make and can touch is material. Ideas, words and rules are non-material, even when a thing reminds us of them.",
    ),
    sort(
      rand,
      "Folkways, mores or laws?",
      {
        Folkways: ["Say salam when you come in", "Cover your mouth to yawn"],
        Mores: ["Never insult your old parents", "Do not betray a friend"],
        Laws: ["Pay income tax", "Drive only with a licence"],
      },
      "A folkway is a polite habit, mores touch right and wrong, and a law is written and enforced by the state.",
    ),
    order(
      rand,
      "Put the layers of culture in order, from the outside to the core.",
      ["Symbols", "Heroes", "Rituals", "Values"],
      "Symbols can be seen by everyone and change quickly. Values are at the centre, and they change slowest.",
    ),
    choice(
      rand,
      "A tourist says: they eat with their hands, so they are backward. What is this?",
      [
        "Ethnocentrism",
        "Cultural relativism",
        "Cultural diffusion",
        "Socialization",
      ],
      "The tourist measures another people by the habits of home, and puts home above them.",
    ),
    choice(
      rand,
      "How does a value differ from a norm?",
      [
        "A value says what is good, a norm says how to behave",
        "A value is written by the state, a norm is not",
        "A value can be touched, a norm cannot be touched",
        "A value holds for one person, a norm for one family",
      ],
      "Honesty is a value. Do not copy in the exam is a norm that follows from it.",
    ),
  ],
  written: [
    () => ({
      ask: "What is culture? Describe its main features, and explain its elements with examples from Bangladesh.",
      guide: [
        [
          2,
          "Definition: the whole way of life that people learn and share as members of a society. Tylor, 1871: a complex whole of knowledge, belief, art, morals, law and custom",
        ],
        [
          2,
          "Features: learned, shared, passed on, growing and changing, with a word on each",
        ],
        [1, "Material and non-material culture, told apart"],
        [
          3,
          "Elements: symbols, language, values and beliefs, norms, material objects, each with a local example",
        ],
      ],
    }),
    () => ({
      ask: "Distinguish between (a) folkways and mores, and (b) ethnocentrism and cultural relativism.",
      guide: [
        [1, "Folkway: a polite habit. Breaking it brings only a strange look"],
        [
          1,
          "Mores: norms about right and wrong. Breaking them brings anger and shame",
        ],
        [
          1,
          "Ethnocentrism: to judge others by one's own culture, and hold it to be the best",
        ],
        [
          1,
          "Relativism: to understand a custom inside the culture it belongs to",
        ],
        [1, "One example for each pair"],
      ],
    }),
  ],
  past: { test: [], final: [] },
};
export default lesson;
