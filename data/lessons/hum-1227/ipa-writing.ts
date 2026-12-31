import { arrow, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";

const pair = [
  text(130, 110, "ship", { part: "word" }),
  arrow(200, 110, 450, 110, { part: "ipa", tone: "action" }),
  text(130, 170, "4 letters", { part: "word" }),
  text(520, 110, "/ʃɪp/", { part: "ipa", tone: "action" }),
  text(520, 170, "3 sounds", { part: "ipa", tone: "action" }),
  text(340, 300, "sh is one sound, and i is short here", { part: "ipa" }),
];

const sounds: [string, number][] = [
  ["fish", 3],
  ["chair", 2],
  ["night", 3],
  ["box", 4],
  ["ring", 3],
  ["quick", 4],
];

const lesson: Lesson = {
  id: "ipa-writing",
  course: "Hum 1227",
  title: "Writing words and sentences in IPA",
  topics: ["International Phonetics Alphabet"],
  asked:
    "In five finals, from 2014 to 2019, for 3 to 6 marks: transcribe four to twelve common words, or one short sentence, into IPA. Later finals of the bank ask about the sounds instead.",
  recap: "write",
  stages: {
    pair: {
      label:
        "The word ship has four letters but only three sounds: sh is one sound, written with the symbol for sh, then the short i, then p.",
      draw: pair,
    },
    patterns: {
      head: ["Letters", "Sound", "Example"],
      rows: [
        ["sh", "ʃ", "ship"],
        ["ch", "tʃ", "chair"],
        ["th", "θ or ð", "think, this"],
        ["ph", "f", "phone"],
        ["ng", "ŋ", "ring"],
        ["c, g", "k or s, g or dʒ", "cat, city, go, gem"],
      ],
    },
    vowel: {
      points: [
        "Long i sound: see, machine, people",
        "Short i sound: sit, busy, women",
        "Schwa in weak syllables: about, teacher",
        "RP says r only before a vowel: red, very, but not car, park",
        "Silent gh: night, though, brought",
      ],
    },
    stress: {
      head: ["Word", "IPA", "Stress"],
      rows: [
        ["teacher", "ˈtiːtʃə", "first of two"],
        ["calculator", "ˈkælkjəleɪtə", "first of four"],
        ["begin", "bɪˈɡɪn", "second of two"],
        ["engineering", "ˌendʒɪˈnɪərɪŋ", "third of four"],
      ],
    },
    write: {
      steps: [
        "Say the word aloud and count its syllables",
        "Mark the main stress with a raised mark before that syllable",
        "Write one symbol for each sound, not each letter",
        "Check silent letters, schwa and final r",
        "Read your symbols back and compare with the word",
      ],
    },
  },
  scenes: [
    {
      id: "pair",
      title: "Letters are not sounds",
      lines: [
        {
          say: "English spelling is old, so one letter may have many sounds, and one sound may have many spellings. IPA writes one symbol for each sound.",
          cue: "pair:word",
        },
        {
          say: "Take ship. It has four letters, but only three sounds: sh, the short i, and p.",
          cue: "pair:word,ipa",
        },
        {
          say: "So we write slash, the symbol for sh, the symbol for short i, and p, slash. Two letters sh have become one symbol.",
          text: "So we write /ʃɪp/: two letters sh have become one symbol, and i is short.",
          cue: "pair:ipa",
        },
        {
          say: "A phonemic transcription goes between slashes and uses no capital letters and no punctuation from the sentence.",
          cue: "pair:ipa",
        },
      ],
    },
    {
      id: "patterns",
      title: "Common letter groups",
      lines: [
        {
          say: "Some letter groups are regular. The letters sh give the sound in ship, and ch give the sound in chair.",
          cue: "patterns:1",
        },
        {
          say: "The letters th give two sounds: the quiet one in think and the voiced one in this.",
          cue: "patterns:3",
        },
        {
          say: "The letters ph sound like f, as in phone. The letters ng give one nasal sound, as at the end of ring.",
          cue: "patterns:5",
        },
        {
          say: "The letter c gives k before a, o and u, but s before e, i and y. The letter g gives hard g in go and the j sound in gem.",
          cue: "patterns:6",
        },
      ],
      stop: {
        question:
          "Which IPA symbol stands for the letters ph in the word graph?",
        choices: ["/p/", "/f/", "/v/", "/h/"],
        answer: 1,
        because:
          "The letters ph together give the sound /f/. The p and the h are not said separately.",
      },
    },
    {
      id: "vowels",
      title: "Vowels and silent letters",
      lines: [
        {
          say: "The same letter can spell a long or a short vowel. The i in machine is long, and the i in sit is short.",
          cue: "vowel:2",
        },
        {
          say: "In a weak syllable the vowel often becomes the neutral schwa, as the a in about and the er at the end of teacher.",
          cue: "vowel:3",
        },
        {
          say: "RP says the letter r only before a vowel sound, as in red and very. So car has no r sound, and neither does park.",
          cue: "vowel:4",
        },
        {
          say: "The letters gh are often silent, as in night and though. Always say the word to yourself before you write its symbols.",
          cue: "vowel:5",
        },
      ],
      stop: {
        question: "In RP, which sound do the letters ar make in the word park?",
        choices: [
          "The long a sound, with no r",
          "The short a sound, with an r",
          "The long a sound, followed by r",
          "The schwa sound only",
        ],
        answer: 0,
        because:
          "RP pronounces r only before a vowel sound. Park is transcribed with the long back a and then k.",
      },
    },
    {
      id: "stress",
      title: "Stress and syllables",
      lines: [
        {
          say: "A long word is divided into syllables, and one of them is stronger. Put a small raised mark before it, as before the first syllable of teacher.",
          cue: "stress:1",
        },
        {
          say: "A longer word may also have a weaker stress, marked with a low mark, as in engineering.",
          cue: "stress:4",
        },
        {
          say: "The stress changes the sound of the vowels. The strong syllable keeps its full vowel, and the weak ones often turn to schwa.",
          cue: "stress:2",
        },
      ],
      stop: {
        question: "Where is the main stress in the word engineering?",
        choices: [
          "On the second syllable",
          "On the third syllable",
          "On the first syllable",
          "On the last syllable",
        ],
        answer: 1,
        because:
          "Engineering has four syllables, en, gi, near and ing, and the stress mark stands before the third, near.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "First say each word aloud and count its syllables. This keeps you from writing a letter for a sound that is not there.",
          cue: "write:1",
        },
        {
          say: "Put the stress mark before the strong syllable, then write one symbol for each sound, between slashes.",
          cue: "write:3",
        },
        {
          say: "Watch for silent letters, for schwa in weak syllables, and for an r that RP does not say. Read your symbols back once.",
          cue: "write:5",
        },
        {
          say: "For a sentence, transcribe word by word, using the weak form of words such as the and and when they are not stressed.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [word, count] = rand.of(sounds);
    return [
      choice(
        rand,
        "Which is the correct RP transcription of the word chair?",
        ["/tʃeə/", "/tʃer/", "/ʃeə/", "/tʃɪə/"],
        "Ch is /tʃ/ and air is the centring diphthong /eə/ in RP. The r is not pronounced, and /tʃɪə/ is the word cheer.",
      ),
      choice(
        rand,
        "Which word is transcribed as /θɪŋk/?",
        ["thank", "thick", "think", "thing"],
        "The vowel is short i and the last sound is k, so the word is think. Thing ends in the /ŋ/ sound and no k.",
      ),
      choice(
        rand,
        "In RP, which letter is not pronounced in the word park?",
        ["r", "p", "k", "a"],
        "RP pronounces r only before a vowel sound, and here k follows. Park ends with the long back a and k.",
      ),
      sort(
        rand,
        "Which sound do these words have?",
        {
          "/ʃ/": ["ship", "shop"],
          "/tʃ/": ["chair", "church"],
          "/θ/": ["think", "thin"],
          "/ŋ/": ["ring", "sing"],
        },
        "Sh spells /ʃ/, ch spells /tʃ/, th can be /θ/, and ng is /ŋ/. Say each word aloud to check.",
      ),
      order(
        rand,
        "How do you transcribe a word into IPA? Put the steps in order.",
        [
          "Say the word aloud",
          "Hear which syllable is the strongest",
          "Write the symbols, with a stress mark before that syllable",
          "Read the symbols back and compare them with the word",
        ],
        "Speech comes before spelling, so say the word first and write the symbols of the sounds you hear.",
      ),
      number(
        `How many phonemes (sound units) are in the word ${word}?`,
        count,
        "phonemes",
        "Count each sound, not each letter. The letters sh, ch and ng are one sound each, a diphthong counts as one, qu is k and w, and x is k and s.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Transcribe the following words into RP phonemic symbols: chair, phone, night, sing, quick, measure.",
      guide: [
        [1, "chair: /tʃeə/"],
        [1, "phone: /fəʊn/"],
        [1, "night: /naɪt/"],
        [1, "sing: /sɪŋ/"],
        [1, "quick: /kwɪk/"],
        [1, "measure: /ˈmeʒə/"],
        [1, "Slashes, no capitals, and a stress mark on the two-syllable word"],
      ],
    }),
    () => ({
      ask: "Make a phonemic transcription of this sentence: The robotic arm lifts the heavy box.",
      guide: [
        [1, "The robotic: /ðə rəʊˈbɒtɪk/ with a weak form for the"],
        [
          1,
          "arm lifts: /ɑːm lɪfts/ with no r in arm, and the verb ending s said as /s/",
        ],
        [1, "the heavy box: /ðə ˈhevi bɒks/"],
        [1, "Stress marks on robotic and heavy"],
        [
          1,
          "Every sound written with one symbol, no capitals and no full stop",
        ],
      ],
    }),
  ],
  past: {
    test: [],
    final: [
      "1073b78a-b0bb-447b-a51c-8a528b9252c6",
      "d301b8bb-42c4-47d3-8907-3266975427ef",
      "d9b6c6ae-f5d0-4521-870c-9d13a331f701",
      "dd422721-cf12-480a-bd5f-0cc1a74c9e05",
      "eec8f85a-04bf-473c-8de2-2db6534b2e97",
    ],
  },
};
export default lesson;
