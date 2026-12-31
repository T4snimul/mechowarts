import { dot, line, text } from "@/lib/lessons/draw";
import { choice, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";

const timeline = [
  line(40, 210, 640, 210, { part: "all", tone: "action" }),
  dot(130, 210, { part: "past" }),
  dot(340, 210, { part: "now", tone: "action" }),
  dot(550, 210, { part: "future" }),
  text(130, 150, "Past", { part: "past" }),
  text(340, 150, "Now", { part: "now", tone: "action" }),
  text(550, 150, "Future", { part: "future" }),
  text(130, 260, "V2 or had V3", { part: "past" }),
  text(340, 260, "V1 or has V3", { part: "now", tone: "action" }),
  text(550, 260, "will V1", { part: "future" }),
  text(340, 340, "time runs from left to right", { part: "all" }),
];

const lesson: Lesson = {
  id: "tenses",
  course: "Hum 1227",
  title: "Tenses, conditionals and verb forms",
  topics: ["Tense"],
  asked:
    "In four finals (2014, 2017, 2018 and 2022) for 5 or 6 marks: put the verbs in brackets into the right form, name the types of tense and non-finite verbs, or explain the conditional sentences with examples.",
  recap: "write",
  stages: {
    timeline: {
      label:
        "A time line from past to future. The past uses the second form or had with the third form, the present uses the first form or has with the third, and the future uses will with the first form.",
      draw: timeline,
    },
    simple: {
      head: ["Time", "Simple", "Continuous"],
      rows: [
        ["Present", "V1 or V1-s", "am/is/are V-ing"],
        ["Past", "V2", "was/were V-ing"],
        ["Future", "will V1", "will be V-ing"],
      ],
    },
    perfect: {
      head: ["Time", "Perfect", "Perfect continuous"],
      rows: [
        ["Present", "have/has V3", "have/has been V-ing"],
        ["Past", "had V3", "had been V-ing"],
        ["Future", "will have V3", "will have been V-ing"],
      ],
    },
    right: {
      points: [
        "Find the time word: every day, now, since, yesterday, tomorrow",
        "Read the subject: he, she or it takes V1-s in the present",
        "Of two past actions, the earlier one takes had with V3",
        "With since or for up to now, take have or has with V3",
        "After must, need or can, use be with V3 for a passive infinitive",
      ],
    },
    conditionals: {
      head: ["Type", "If clause", "Main clause"],
      rows: [
        ["Zero", "present", "present"],
        ["First", "present", "will V1"],
        ["Second", "past", "would V1"],
        ["Third", "had V3", "would have V3"],
      ],
    },
    nonfinite: {
      points: [
        "Infinitive: to + V1 (to test, to be tested)",
        "Gerund: V-ing doing noun work (Testing takes time.)",
        "Participle: V-ing or V3 doing adjective work (Broken pipe)",
        "Finite verbs show tense and agree with the subject",
      ],
    },
    write: {
      steps: [
        "Mark the time of each blank from its signal word",
        "Find the subject and make the verb agree with it",
        "For a blank after a modal or preposition, use the non-finite form",
        "Draw the four conditional types in a small table with one example each",
        "For the types of tense, give three times, four aspects and a sentence for each",
      ],
    },
  },
  scenes: [
    {
      id: "map",
      title: "Time and aspect",
      lines: [
        {
          say: "A tense tells the time of an action. English has three times: present, past and future.",
          cue: "timeline:all",
        },
        {
          say: "Each time has four aspects: simple, continuous, perfect and perfect continuous. Simple states the fact, and continuous shows it going on.",
          cue: "timeline:now",
        },
        {
          say: "The perfect shows that the action is complete or that it reaches a point. The perfect continuous shows it going on up to that point.",
          cue: "timeline:past,future",
        },
        {
          say: "Three time references and four aspects give twelve familiar classroom patterns.",
          cue: "timeline:all",
        },
      ],
      stop: {
        question:
          "The pump has been running for two hours. Which tense is this?",
        choices: [
          "Present perfect continuous",
          "Present continuous",
          "Present perfect",
          "Past perfect continuous",
        ],
        answer: 0,
        because:
          "Has been plus the ing form is present perfect continuous. It began in the past and is still going on now.",
      },
    },
    {
      id: "forms",
      title: "The forms of the twelve",
      lines: [
        {
          say: "In the simple present, use the first form, and add s for he, she or it. In the simple past, use the second form.",
          cue: "simple:1",
        },
        {
          say: "The continuous tenses put be in the right time, then the ing form. The simple future uses will with the first form.",
          cue: "simple:3",
        },
        {
          say: "The perfect tenses use have, has or had with the third form. The perfect continuous adds been and the ing form.",
          cue: "perfect:1",
        },
        {
          say: "The future perfect and future perfect continuous use will have and will have been. They are rare, but exams ask for their names.",
          cue: "perfect:3",
        },
      ],
    },
    {
      id: "right",
      title: "Choosing the right form",
      lines: [
        {
          say: "Look for time clues such as yesterday or every day.",
          cue: "right:1",
        },
        {
          say: "Check agreement. She has a pump, while they have two.",
          cue: "right:2",
        },
        {
          say: "Duration up to now often calls for the present perfect.",
          cue: "right:4",
        },
        {
          say: "Use the base form after a modal, as in must be submitted.",
          cue: "right:5",
        },
      ],
      stop: {
        question:
          "Which form correctly fills the blank? When we reached the lab, the test ___ already started.",
        say: "When we reached the lab, the test blank already started. Which form fills the blank?",
        choices: ["has", "had", "have", "will have"],
        answer: 1,
        because:
          "The earlier of two past actions takes the past perfect, had with the third form. The reaching and the starting are both in the past.",
      },
    },
    {
      id: "conditionals",
      title: "Conditional sentences",
      lines: [
        {
          say: "A general condition often uses present forms in both clauses.",
          cue: "conditionals:1",
        },
        {
          say: "For a likely future event, use present after if and will in the result.",
          cue: "conditionals:2",
        },
        {
          say: "An imagined present often pairs a past form with would.",
          cue: "conditionals:3",
        },
        {
          say: "For an unreal past, pair past perfect with would have and a past participle.",
          cue: "conditionals:4",
        },
      ],
    },
    {
      id: "nonfinite",
      title: "Non-finite verbs",
      lines: [
        {
          say: "A finite verb shows tense and agrees with its subject. A non-finite verb does not show tense or person.",
          cue: "nonfinite:4",
        },
        {
          say: "Compare the infinitive to work with the gerund working.",
          cue: "nonfinite:2",
        },
        {
          say: "Participles can describe a noun, as in a broken wire. A verb following a preposition usually takes the ing form.",
          cue: "nonfinite:3",
        },
      ],
      stop: {
        question:
          "In the sentence, the engineer hates waiting for parts, what kind of verb is waiting?",
        choices: ["Gerund", "Infinitive", "Finite verb", "Past participle"],
        answer: 0,
        because:
          "Waiting is the ing form and it does the work of a noun, the object of hates. So it is a gerund.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "For a right form passage, note the time word above each blank and check the subject for agreement.",
          cue: "write:2",
        },
        {
          say: "If the blank follows a modal or a preposition, write the non-finite form that the rule asks for.",
          cue: "write:3",
        },
        {
          say: "For a question on conditionals, draw the four-row table and add one example for each type.",
          cue: "write:4",
        },
        {
          say: "For types of tense, give the three times and four aspects, then one sentence for each tense you name.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => [
    choice(
      rand,
      "Choose the right form: The pump ___ smoothly since morning.",
      ["has been running", "runs", "ran", "is running"],
      "Since morning points to a present perfect continuous, has been running, because it is still going on.",
    ),
    choice(
      rand,
      "Choose the right form: When I reached the lab, the test ___ already started.",
      ["had", "has", "have", "will have"],
      "Two past actions: the earlier one takes the past perfect, had started.",
    ),
    choice(
      rand,
      "Choose the right form: If I ___ the manual, I would have fixed the fault.",
      ["had read", "have read", "would read", "read"],
      "The main clause has would have fixed, so the if clause needs had with the third form: had read.",
    ),
    sort(
      rand,
      "Which tense does each time word usually go with?",
      {
        "Present simple": ["every day", "usually", "on Fridays"],
        "Past simple": ["yesterday", "last year", "two days ago"],
        "Present perfect": ["since morning", "so far", "up to now"],
        Future: ["tomorrow", "next week", "soon"],
      },
      "The time word is the safest clue to the tense of the verb.",
    ),
    sort(
      rand,
      "Finite or non-finite?",
      {
        Finite: ["runs", "has finished", "was tested"],
        "Non-finite": ["to repair", "testing", "broken"],
      },
      "A finite verb has a subject and shows tense. The infinitive, gerund and participle do not.",
    ),
    order(
      rand,
      "How do you fill a verb blank? Put the steps in order.",
      [
        "Read the whole sentence and find its clues",
        "Decide the time and the aspect from the clues",
        "Write the verb in that tense, to agree with its subject",
        "Read the sentence again with the verb in place",
      ],
      "The clues give the tense, the tense and the subject give the form, and the last reading catches a slip.",
    ),
  ],
  written: [
    () => ({
      ask: "Put the verbs in brackets into the correct form: Engineering students (a) (learn) ___ many skills before they graduate. Last year we (b) (build) ___ a small robot for a contest. Since then the team (c) (work) ___ on a better design. If we (d) (get) ___ the grant, we will finish it next month. The final report must (e) (submit) ___ before the deadline.",
      guide: [
        [1, "(a) learn: a general truth, so the simple present"],
        [1, "(b) built: last year asks for the past simple"],
        [
          1,
          "(c) has been working (or has worked): since then leads from the past up to now, so the present perfect or its continuous",
        ],
        [
          1,
          "(d) get: first conditional, present in the if clause with will in the main clause",
        ],
        [1, "(e) be submitted: a passive infinitive after must"],
      ],
    }),
    () => ({
      ask: "Explain the four types of conditional sentences with examples, and mention what non-finite verbs are.",
      guide: [
        [
          1,
          "Zero conditional: present in both clauses, for a general truth or scientific fact",
        ],
        [
          1,
          "First conditional: present in the if clause and will with the base verb in the main clause, for a real future",
        ],
        [
          1,
          "Second conditional: past in the if clause and would with the base verb, for an unreal present",
        ],
        [
          1,
          "Third conditional: had with the third form in the if clause and would have with the third form, for an unreal past",
        ],
        [1, "One correct example of each type"],
        [
          1,
          "Non-finite verbs do not show tense or agree with a subject: infinitive, gerund and participle",
        ],
      ],
    }),
  ],
  past: {
    test: [],
    final: [
      "122745f1-5d65-46fa-a92d-2cf7212773cb",
      "14f83719-ec88-4af9-84ff-13d3b35953a2",
      "caf36f96-016b-491c-9687-0d299b67c0b9",
      "f02e9ffb-ddcc-4efe-a609-68ff98ecc5d8",
    ],
  },
};
export default lesson;
