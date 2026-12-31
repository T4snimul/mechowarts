import { box, line, path, text } from "@/lib/lessons/draw";
import { choice, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";

// Front to the left, close at the top: the tongue seen from the left side.
const heights: [number, string][] = [
  [70, "close"],
  [163, "half close"],
  [257, "half open"],
  [350, "open"],
];
const vowel = (part: "long" | "short", x: number, y: number, symbol: string) =>
  text(x, y, symbol, { part, tone: part === "long" ? "action" : undefined });

const chart = [
  path("M190 70H610V350H340Z", { part: "chart" }),
  [163, 257].map((y) =>
    line(190 + ((y - 70) * 150) / 280, y, 610, y, {
      part: "chart",
      tone: "soft",
    }),
  ),
  heights.map(([y, name]) =>
    text(165, y, name, { part: "chart", small: true, at: "end" }),
  ),
  text(200, 30, "front", { part: "chart", small: true }),
  text(400, 30, "central", { part: "chart", small: true }),
  text(600, 30, "back", { part: "chart", small: true }),
  vowel("long", 240, 104, "iː"),
  vowel("short", 305, 125, "ɪ"),
  vowel("short", 300, 210, "e"),
  vowel("short", 355, 298, "æ"),
  vowel("long", 395, 210, "ɜː"),
  vowel("short", 455, 210, "ə"),
  vowel("short", 430, 290, "ʌ"),
  vowel("long", 505, 315, "ɑː"),
  vowel("short", 575, 305, "ɒ"),
  vowel("long", 565, 210, "ɔː"),
  vowel("short", 505, 125, "ʊ"),
  vowel("long", 570, 104, "uː"),
];

const voice = [
  box(20, 120, 300, 110, ["voiceless", "p t k s"], {
    part: "voiceless",
    tone: "action",
  }),
  box(360, 120, 300, 110, ["voiced", "b d g z"], {
    part: "voiced",
    tone: "action",
  }),
  line(60, 300, 270, 300, { part: "voiceless" }),
  text(165, 340, "no vibration", { part: "voiceless" }),
  path("M380 300q15 -24 30 0t30 0t30 0t30 0t30 0t30 0", {
    part: "voiced",
  }),
  text(470, 340, "vocal cords vibrate", { part: "voiced" }),
];

const lesson: Lesson = {
  id: "english-sounds",
  course: "Hum 1227",
  title: "The sounds of English: vowels and consonants",
  topics: ["International Phonetics Alphabet"],
  asked:
    "In most finals for 2 to 9 marks: define phoneme, IPA, RP and diphthong; describe the RP vowels with a monophthong diagram; or classify the consonants by place, manner and voicing.",
  recap: "write",
  stages: {
    terms: {
      head: ["Term", "What it studies or means"],
      rows: [
        ["Phonetics", "speech sounds as physical sounds"],
        ["Phonology", "how a language organises its sounds"],
        ["Phoneme", "the smallest sound that changes meaning"],
        ["Allophone", "a variant of one phoneme"],
      ],
    },
    chart: {
      label:
        "The RP monophthong chart. Front vowels lie on the left and back vowels on the right, close vowels at the top and open vowels at the bottom. The long vowels are i, alpha, er, o and u with length marks, and the short vowels are small i, e, ash, turned v, turned script a, upsilon and schwa. Er and schwa stand in the middle.",
      draw: chart,
    },
    vowels: {
      points: [
        "12 monophthongs: 7 short and 5 long",
        "Short: ɪ e æ ʌ ɒ ʊ ə",
        "Long: iː ɑː ɔː uː ɜː",
        "8 diphthongs: 5 closing and 3 centring",
        "Closing: eɪ aɪ ɔɪ aʊ əʊ; centring: ɪə eə ʊə",
      ],
    },
    voice: {
      label:
        "Voiceless sounds such as p, t, k and s are made without vibration of the vocal cords. Voiced sounds such as b, d, g and z are made with vibration.",
      draw: voice,
    },
    place: {
      head: ["Place", "Consonants"],
      rows: [
        ["Bilabial", "p b m w"],
        ["Labiodental", "f v"],
        ["Dental", "θ ð"],
        ["Alveolar", "t d s z n l"],
        ["Palato-alveolar", "ʃ ʒ tʃ dʒ"],
        ["Post-alveolar and palatal", "r, j"],
        ["Velar and glottal", "k g ŋ, h"],
      ],
    },
    manner: {
      head: ["Manner", "Consonants"],
      rows: [
        ["Plosive", "p b t d k g"],
        ["Fricative", "f v θ ð s z ʃ ʒ h"],
        ["Affricate", "tʃ dʒ"],
        ["Nasal", "m n ŋ"],
        ["Lateral, approximant", "l, r j w"],
      ],
    },
    write: {
      steps: [
        "Define phonetics and phonology, and name the three branches",
        "Define phoneme, allophone, IPA and RP in one line each",
        "Draw the monophthong chart with long and short vowels marked",
        "List the eight diphthongs in their two groups with a word for each",
        "Classify the 24 consonants by place, manner and voicing",
      ],
    },
  },
  scenes: [
    {
      id: "terms",
      title: "Phonetics, phonology, phoneme",
      lines: [
        {
          say: "Phonetics studies speech sounds as physical sounds: how we make them, how they travel, and how we hear them.",
          cue: "terms:1",
        },
        {
          say: "Its three branches are articulatory phonetics, for how the mouth makes them, acoustic phonetics, for the sound waves, and auditory phonetics, for how the ear hears them.",
          cue: "terms:1",
        },
        {
          say: "Phonology studies how a language organises its sounds to carry meaning. A phoneme is the smallest sound unit that can change a word's meaning.",
          cue: "terms:3",
        },
        {
          say: "An allophone is a variant of the same phoneme, such as the two p sounds in pin and spin. IPA is the alphabet that writes every sound with one symbol.",
          cue: "terms:4",
        },
      ],
      stop: {
        question:
          "Which branch of phonetics studies how the tongue and lips produce speech sounds?",
        choices: [
          "Acoustic phonetics",
          "Articulatory phonetics",
          "Auditory phonetics",
          "Phonology",
        ],
        answer: 1,
        because:
          "Articulatory phonetics studies the organs of speech and how they make each sound. Acoustic studies the waves and auditory the hearing.",
      },
    },
    {
      id: "chart",
      title: "The vowel sounds",
      lines: [
        {
          say: "A vowel is a sound made without blocking the air in the mouth. RP, the standard British accent, has twenty vowel sounds: twelve monophthongs and eight diphthongs.",
          cue: "vowels:1",
        },
        {
          say: "A monophthong keeps one quality from start to finish. The twelve are shown on this chart, placed by the height and part of the tongue.",
          cue: "chart",
        },
        {
          say: "Five are long and seven are short. The difference can change a word, as in ship and sheep.",
          text: "Five are long and seven are short. The difference can change a word, as in ship /ʃɪp/ and sheep /ʃiːp/.",
          cue: "chart:long",
        },
        {
          say: "Note the lips too: spread for front vowels, neutral for central ones, and rounded for back ones, except the vowel in car.",
          cue: "chart",
        },
      ],
      stop: {
        question: "Which of these vowel sounds is a diphthong?",
        choices: ["/æ/", "/eɪ/", "/iː/", "/ʌ/"],
        answer: 1,
        because:
          "A diphthong glides from one vowel to another within one syllable. The other three are monophthongs, single steady vowels.",
      },
    },
    {
      id: "diphthongs",
      title: "The eight diphthongs",
      lines: [
        {
          say: "A diphthong is a glide from one vowel to another inside one syllable. It has two parts, and the first is longer and stronger.",
          cue: "vowels:4",
        },
        {
          say: "Five are closing diphthongs: day, high, boy, now and go. Three centre towards the neutral vowel: near, hair and tour.",
          cue: "vowels:5",
        },
        {
          say: "So the closing diphthongs end in short i or short u, and the centring ones end in the neutral vowel.",
          cue: "vowels:5",
        },
      ],
      stop: {
        question: "Which diphthong is a centring diphthong?",
        choices: ["/əʊ/", "/aʊ/", "/eə/", "/ɔɪ/"],
        answer: 2,
        because:
          "Centring diphthongs glide towards the central vowel /ə/. The other three glide towards /ɪ/ or /ʊ/.",
      },
    },
    {
      id: "consonants",
      title: "The consonant sounds",
      lines: [
        {
          say: "A consonant is made with a complete or partial block of the air. RP has twenty four consonant phonemes.",
          cue: "voice",
        },
        {
          say: "Voiced sounds vibrate the vocal cords, as b, d, g and z. Voiceless sounds do not, as p, t, k and s.",
          cue: "voice:voiced",
        },
        {
          say: "We name a consonant by three things: whether it is voiced, where the block is, and how the air comes out.",
          cue: "place:1",
        },
        {
          say: "By place, the main groups are bilabial, labiodental, dental, alveolar, palato-alveolar, post-alveolar and palatal, and velar or glottal.",
          cue: "place:7",
        },
        {
          say: "By manner, they are plosive, fricative, affricate, nasal, and the lateral and gliding sounds.",
          cue: "manner:5",
        },
      ],
      stop: {
        question: "Which of these is a voiced consonant?",
        choices: ["/s/", "/z/", "/t/", "/p/"],
        answer: 1,
        because:
          "The vocal cords vibrate for /z/ and not for /s/. The pairs /t/ and /d/, and /p/ and /b/, show the same difference.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Start with the definitions, one line each, and add the three branches of phonetics. Then draw the monophthong diagram.",
          cue: "write:1",
        },
        {
          say: "On the diagram, write close to open down the side, and front, central and back along the top. Then place the twelve symbols.",
          cue: "write:3",
        },
        {
          say: "Write the eight diphthongs in two groups, closing and centring, each with an example word.",
          cue: "write:4",
        },
        {
          say: "For the consonants, draw a table of place against manner, showing the voiced and voiceless pairs. Give one example word for each.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => [
    choice(
      rand,
      "How many monophthongs are there in RP?",
      ["12", "8", "20", "24"],
      "There are 12 monophthongs: 7 short and 5 long. The 8 diphthongs and the 24 consonants are separate counts.",
    ),
    choice(
      rand,
      "Which of these is a long monophthong?",
      ["/iː/", "/ɪ/", "/æ/", "/ə/"],
      "The length mark shows a long vowel. The other three are short monophthongs.",
    ),
    choice(
      rand,
      "What is the place of articulation of /f/ and /v/?",
      ["Labiodental", "Bilabial", "Alveolar", "Velar"],
      "The lower lip touches the upper front teeth, which is labiodental.",
    ),
    sort(
      rand,
      "Long or short monophthong?",
      {
        Long: ["/iː/", "/ɑː/", "/uː/", "/ɜː/"],
        Short: ["/ɪ/", "/æ/", "/ʊ/", "/ʌ/"],
      },
      "The five long vowels carry the length mark. The short vowels do not.",
    ),
    sort(
      rand,
      "Voiced or voiceless?",
      {
        Voiceless: ["/p/", "/t/", "/s/", "/ʃ/"],
        Voiced: ["/b/", "/d/", "/z/", "/ʒ/"],
      },
      "In each pair the first is voiceless and the second is voiced; the vocal cords vibrate only for the voiced one.",
    ),
    order(
      rand,
      "How do you describe a consonant? Put the steps in order.",
      [
        "Say whether it is voiced or voiceless",
        "Name the place where the air is blocked",
        "Name the manner in which the air comes out",
        "Give one example word",
      ],
      "Voicing, place and manner are the three labels of every consonant.",
    ),
  ],
  written: [
    () => ({
      ask: "Define the phoneme. Describe the vowel phonemes of RP with a diagram, and name the two groups of diphthongs.",
      guide: [
        [
          1,
          "A phoneme is the smallest unit of sound that distinguishes one word from another, written between slashes",
        ],
        [1, "RP has 20 vowel phonemes: 12 monophthongs and 8 diphthongs"],
        [
          2,
          "The diagram: close, half close, half open and open for height; front, central and back for tongue position",
        ],
        [
          1,
          "The 12 monophthongs placed correctly: 7 short and 5 long, with two example words",
        ],
        [
          1,
          "The 8 diphthongs in two groups: closing (towards /ɪ/ or /ʊ/) and centring (towards /ə/), with examples",
        ],
      ],
    }),
    () => ({
      ask: "Classify the consonant phonemes of RP by place and manner of articulation, and explain voicing with pairs of examples.",
      guide: [
        [
          1,
          "RP has 24 consonant phonemes; a consonant is made with a complete or partial closure of the air",
        ],
        [
          2,
          "Place: bilabial, labiodental, dental, alveolar, palato-alveolar, palatal, velar and glottal, with the sounds of each",
        ],
        [
          2,
          "Manner: plosive, fricative, affricate, nasal, lateral, frictionless continuant and glide, with the sounds of each",
        ],
        [
          1,
          "Voicing: voiced sounds vibrate the vocal cords and voiceless ones do not",
        ],
        [
          1,
          "The pairs: p b, t d, k g, f v, θ ð, s z, ʃ ʒ, tʃ dʒ, each inside a word",
        ],
      ],
    }),
  ],
  past: {
    test: [],
    final: [
      "22aec027-2e84-47a5-a9bf-ceb72491e9b1",
      "26a693f8-f33c-43d1-ba11-06d8de4f6db7",
      "590129df-e2c4-40e2-907a-a5153ecc042f",
      "5bef1d1d-5837-4eea-bcc8-2368327f8a64",
      "5e461ad3-a854-4277-9e97-79a27e78f785",
      "8359b3bb-53ce-40d7-a719-a67115d537cf",
    ],
  },
};
export default lesson;
