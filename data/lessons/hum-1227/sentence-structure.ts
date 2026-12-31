import { box, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";

const parts = [
  text(170, 70, "Subject", { part: "subject", tone: "action" }),
  text(170, 110, "who or what", { part: "subject" }),
  box(30, 150, 280, 90, "The motor", {
    part: "subject",
    tone: "action",
  }),
  text(470, 70, "Predicate", { part: "predicate" }),
  text(470, 110, "what it does", { part: "predicate" }),
  box(330, 150, 280, 90, "runs every day", {
    part: "predicate",
    tone: "action",
  }),
  text(340, 300, "both parts, and a full sense", { part: "sense" }),
];

const join = [
  box(20, 100, 200, 90, "I waited", { part: "main", tone: "action" }),
  text(260, 145, "but", { part: "join" }),
  box(320, 100, 330, 90, "the bus did not come", {
    part: "second",
    tone: "action",
  }),
  text(340, 260, "two independent clauses", {
    part: "main second",
    tone: "action",
  }),
  text(340, 320, "joined by a coordinator", { part: "join" }),
];

const sent: [string, number][] = [
  ["When the valve opens, the pump starts and the lamp glows.", 3],
  ["The pump starts as the valve opens.", 2],
  ["The operator pressed the button, and the motor stopped.", 2],
  ["The lamp glows because the switch is on.", 2],
];

const lesson: Lesson = {
  id: "sentence-structure",
  course: "Hum 1227",
  title: "Sentences: parts, kinds and structures",
  topics: ["Review of Basic Grammar", "Sentence"],
  asked:
    "In most finals for 5 to 8 marks: name or classify sentences, find the clauses of a given sentence, and write the basic sentence patterns. A class test of 2025 asked for a full clause analysis for 10 marks.",
  recap: "write",
  stages: {
    parts: {
      label:
        "A sentence cut into two parts: the subject, the motor, and the predicate, runs every day. Both are needed, with a complete sense.",
      draw: parts,
    },
    kinds: {
      head: ["Kind", "Shows", "Example"],
      rows: [
        ["Assertive", "a fact", "The pump runs."],
        ["Interrogative", "a question", "Does it run?"],
        ["Imperative", "an order", "Start the pump."],
        ["Optative", "a wish", "May it last!"],
        ["Exclamatory", "a feeling", "How fast it runs!"],
      ],
    },
    structures: {
      head: ["Structure (main = independent)", "Example"],
      rows: [
        ["Simple: 1 main", "The pump runs."],
        ["Compound: 2+ main", "It rained, so we left."],
        ["Complex: 1 main, 1+ dependent", "We left when it rained."],
        [
          "Compound-complex: 2+ main, 1+ dependent",
          "It rained, so we left before it got dark.",
        ],
      ],
    },
    join: {
      label:
        "Two independent clauses, I waited and the bus did not come, joined by the coordinator but.",
      draw: join,
    },
    patterns: {
      head: ["Pattern", "Example"],
      rows: [
        ["S + V", "The motor / runs."],
        ["S + V + O", "The team / tested / it."],
        ["S + V + O + O", "They / sent / him / parts."],
        ["S + V + O + C", "We / made / her / leader."],
        ["S + V + C", "The metal / is / brittle."],
        ["S + V + A", "The lab / is / upstairs."],
      ],
    },
    write: {
      steps: [
        "Define a sentence: subject, finite verb, complete sense",
        "Give the five kinds by function, one example each",
        "Give the four structures by clauses, one example each",
        "Mark the clauses of the given sentence and name each one",
        "Name the clause elements: subject, verb, object, complement, adverbial",
      ],
    },
  },
  scenes: [
    {
      id: "parts",
      title: "What a sentence needs",
      lines: [
        {
          say: "A sentence is the largest unit of grammar. It is a group of words that makes complete sense.",
          cue: "parts",
        },
        {
          say: "Every sentence has two parts. The subject tells who or what it is about. The predicate tells what the subject does or is.",
          cue: "parts:subject,predicate",
        },
        {
          say: "It also needs a finite verb, a verb that shows tense and agrees with the subject. Without one, the words are only a phrase.",
          cue: "parts:predicate,sense",
        },
        {
          say: "So the motor runs is a sentence. The motor, running fast, and because the valve opened are not sentences.",
          cue: "parts:subject,predicate",
        },
      ],
      stop: {
        question: "Which of these is a complete sentence?",
        choices: [
          "The sensor and the long wire",
          "Running down the road",
          "The pump runs.",
          "Because the valve opened",
        ],
        answer: 2,
        because:
          "Only the pump runs has a subject and a finite verb and makes complete sense. The others are phrases or a dependent clause.",
      },
    },
    {
      id: "kinds",
      title: "Five kinds by function",
      lines: [
        {
          say: "By function, we divide sentences into five kinds. An assertive or declarative sentence states a fact.",
          cue: "kinds:1",
        },
        {
          say: "An interrogative sentence asks a question. Usually the auxiliary verb comes before the subject.",
          cue: "kinds:2",
        },
        {
          say: "An imperative sentence gives an order or a request. Its subject, you, is understood and left out.",
          cue: "kinds:3",
        },
        {
          say: "An optative sentence expresses a wish, often with may. An exclamatory sentence shows strong feeling.",
          cue: "kinds:5",
        },
      ],
      stop: {
        question: "What kind of sentence is: May your project succeed?",
        choices: ["Imperative", "Interrogative", "Optative", "Assertive"],
        answer: 2,
        because:
          "It expresses a wish with may, so it is optative. An imperative would order someone, and a question would ask something.",
      },
    },
    {
      id: "structure",
      title: "Four structures by clauses",
      lines: [
        {
          say: "A clause is a group of words with a subject and a predicate. If it can stand alone, it is independent.",
          cue: "join:main,second",
        },
        {
          say: "A simple sentence has one independent clause. A compound sentence joins two or more independent clauses.",
          cue: "join:main,second,join",
        },
        {
          say: "A complex sentence has one independent clause and at least one dependent clause, which cannot stand alone.",
          cue: "structures:3",
        },
        {
          say: "A compound complex sentence has two or more independent clauses and one or more dependent clauses.",
          cue: "structures:4",
        },
      ],
      stop: {
        question:
          "What is the structure of this sentence? The operator pressed the button, and the motor stopped.",
        choices: ["Simple", "Compound-complex", "Compound", "Complex"],
        answer: 2,
        because:
          "It has two independent clauses joined by and, and no dependent clause. So it is compound.",
      },
    },
    {
      id: "patterns",
      title: "Sentence patterns",
      lines: [
        {
          say: "A clause can hold five kinds of element: subject, verb, object, complement and adverbial.",
          cue: "patterns:6",
        },
        {
          say: "The simplest pattern is subject and verb, as the motor runs. Next is subject, verb and object.",
          cue: "patterns:2",
        },
        {
          say: "A transitive verb takes an object. Some take two objects, and some take an object and its complement.",
          cue: "patterns:4",
        },
        {
          say: "A linking verb such as be, seem or become takes a subject complement instead of an object.",
          cue: "patterns:5",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "First define the sentence with its two parts, then add its finite verb and complete sense.",
          cue: "write:1",
        },
        {
          say: "Give the five kinds by function, each with one short example. Marks come with the example.",
          cue: "write:2",
        },
        {
          say: "Then the four structures by clauses. Say how many clauses each has, and whether they are independent or dependent.",
          cue: "write:3",
        },
        {
          say: "For a given long sentence, underline each clause, name its type, and state its pattern with the elements marked.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [counted, clauses] = rand.of(sent);
    return [
      choice(
        rand,
        "Which group of words is a complete sentence?",
        [
          "The battery is flat.",
          "Because the battery is flat",
          "The battery, being flat",
          "A flat battery and a wire",
        ],
        "A sentence needs a subject and a finite verb. The others have no finite verb, or cannot stand alone.",
      ),
      choice(
        rand,
        "What kind of sentence is this? May the new pump last for years.",
        ["Optative", "Imperative", "Interrogative", "Assertive"],
        "May expresses a wish, which makes the sentence optative.",
      ),
      choice(
        rand,
        "What kind of sentence is this? Bring the samples to the lab.",
        ["Imperative", "Assertive", "Optative", "Exclamatory"],
        "It gives a command. The subject you is understood and not written.",
      ),
      sort(
        rand,
        "Simple, compound or complex?",
        {
          Simple: ["The lamp glows.", "The pump runs smoothly."],
          Compound: [
            "The switch is on, and the lamp glows.",
            "He pressed the button, but nothing moved.",
          ],
          Complex: [
            "The pump starts when the valve opens.",
            "Although it rained, the test went on.",
          ],
        },
        "Simple has one clause. Compound joins independent clauses. Complex has a dependent clause.",
      ),
      order(
        rand,
        "How do you analyse a sentence in the exam? Put the steps in order.",
        [
          "Find the finite verb and its subject",
          "Mark every clause and its joining word",
          "Say whether each clause is independent or dependent",
          "Name the structure and the clause pattern",
        ],
        "The verb leads you to the subject and to the next clause. Only then can you name the structure safely.",
      ),
      number(
        `How many clauses does this sentence have? ${counted}`,
        clauses,
        "clauses",
        "Count each finite verb and the clause it belongs to. A joining word such as when, because or and starts another clause.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Classify sentences by structure and by function. Give two examples of each kind.",
      guide: [
        [
          1,
          "A sentence has a subject and a finite verb and makes complete sense",
        ],
        [
          1,
          "By function: assertive or declarative, interrogative, imperative, optative, exclamatory",
        ],
        [1, "Two correct examples for each of the five functional kinds"],
        [
          2,
          "By structure: simple, compound, complex and compound-complex, defined by the number and type of clauses",
        ],
        [1, "Two correct examples for each of the four structures"],
      ],
    }),
    () => ({
      ask: "Identify the clauses in this sentence, name its structure, and state the pattern of each independent clause: Although the sensor failed, the operator restarted the pump and the line resumed work.",
      guide: [
        [
          1,
          "Dependent clause: Although the sensor failed, an adverbial clause of concession",
        ],
        [
          1,
          "Independent clauses: the operator restarted the pump, and the line resumed work",
        ],
        [
          1,
          "The independent clauses are joined by and, so it is a compound-complex sentence",
        ],
        [
          1,
          "Both independent clauses follow S V O: operator, restarted, the pump; the line, resumed, work",
        ],
      ],
    }),
  ],
  past: {
    test: ["0e9570a6-9471-4d08-85dd-674a57abdf1b"],
    final: [
      "2c353126-363e-4a1f-a8eb-26baf7473cc4",
      "46c1d477-de88-4be7-ab1b-c0e634ef162d",
      "d17f5d33-0778-415e-a136-5da5877fdb1e",
      "8de3bb65-ddaa-4672-91bd-31e8217528b2",
      "59dcebca-bf5a-491c-a4be-ced7416cb1b3",
      "ddc47af3-c853-4b24-8906-8890845af1b3",
    ],
  },
};
export default lesson;
