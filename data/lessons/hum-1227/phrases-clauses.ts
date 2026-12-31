import { box, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";

const pair = [
  box(20, 110, 300, 110, ["in the lab", "phrase"], {
    part: "phrase",
    tone: "action",
  }),
  box(360, 110, 300, 110, ["the pump runs", "clause"], {
    part: "clause",
    tone: "action",
  }),
  text(340, 300, "phrase: no subject and predicate", { part: "phrase" }),
  text(340, 350, "clause: subject and predicate", { part: "clause" }),
];

const dependent = [
  box(8, 90, 270, 100, "the pump stopped", {
    part: "main",
    tone: "action",
  }),
  box(312, 90, 360, 100, ["because the wire broke", "dependent"], {
    part: "dep",
    tone: "action",
  }),
  text(340, 250, "one main clause and one dependent clause", {
    part: "main dep",
  }),
  text(340, 310, "complex sentence", { part: "dep" }),
];

const clauseCounts: [string, number][] = [
  ["The team tested the circuit before the rain came.", 2],
  ["The relay opened, so the motor stopped.", 2],
  ["When the load rose and the fan failed, the unit shut down.", 3],
  ["The student who won the prize works in this lab.", 2],
];

const lesson: Lesson = {
  id: "phrases-clauses",
  course: "Hum 1227",
  title: "Phrases and clauses: types and functions",
  topics: ["Sentence", "Review of Basic Grammar"],
  asked:
    "In most finals for 5 to 7 marks: define and classify phrases or clauses, name the bolded part of a sentence, or explain the functions of noun and prepositional phrases. A 2025 class test asked to distinguish the two with examples for 10 marks.",
  recap: "write",
  stages: {
    pair: {
      label:
        "On the left, the phrase in the lab has no subject and no predicate. On the right, the clause the pump runs has both.",
      draw: pair,
    },
    phrases: {
      head: ["Phrase", "Its head", "Example"],
      rows: [
        ["Noun", "noun", "the old pump"],
        ["Verb", "main verb", "has been running"],
        ["Adjective", "adjective", "very reliable"],
        ["Adverb", "adverb", "too slowly"],
        ["Prepositional", "preposition", "in the lab"],
      ],
    },
    nonfinite: {
      head: ["Phrase", "Built from", "Example"],
      rows: [
        ["Infinitive", "to with a verb", "to test the pump"],
        ["Gerund", "an ing verb doing noun work", "Testing pumps takes time."],
        [
          "Participial",
          "a participle doing adjective work",
          "Broken in the test, it leaked.",
        ],
      ],
    },
    dependent: {
      label:
        "A main clause, the pump stopped, and a dependent clause, because the wire broke, forming a complex sentence.",
      draw: dependent,
    },
    clauses: {
      head: ["Dependent clause", "Starts with", "Works like a"],
      rows: [
        ["Noun clause", "that, what, whether", "noun (subject or object)"],
        ["Adjective clause", "who, which, whose, where", "adjective on a noun"],
        ["Adverb clause", "because, when, if, although", "adverb on a verb"],
      ],
    },
    write: {
      steps: [
        "Define phrase: a group with no subject and predicate",
        "Classify phrases with one example each",
        "Define clause: a group with subject and predicate",
        "Independent and dependent: noun, adjective, adverb",
        "For the given sentence, mark each phrase or clause and name its work",
      ],
    },
  },
  scenes: [
    {
      id: "pair",
      title: "Phrase and clause",
      lines: [
        {
          say: "A phrase is a small group of words that adds meaning to a word. It cannot be a sentence on its own.",
          cue: "pair:phrase",
        },
        {
          say: "It has no subject and predicate. So in the lab is a phrase, even though it means something in a sentence.",
          cue: "pair:phrase",
        },
        {
          say: "A clause has a subject and a predicate, as the pump runs. A sentence is made of one or more clauses.",
          cue: "pair:clause",
        },
        {
          say: "So look for the predicate. A clause that can stand alone and express a complete idea is an independent clause.",
          cue: "pair:clause,phrase",
        },
      ],
      stop: {
        question: "Which of these is a phrase?",
        choices: [
          "The motor stopped",
          "The pump runs",
          "the old pump",
          "the wire broke",
        ],
        answer: 2,
        because:
          "The old pump has no verb, so it is a noun phrase. The other three each have a subject and a verb.",
      },
    },
    {
      id: "phrases",
      title: "Common kinds of phrases",
      lines: [
        {
          say: "A noun phrase is a noun with its modifiers. It does the work of a noun, so it can be a subject, object or complement.",
          cue: "phrases:1",
        },
        {
          say: "A verb phrase is the main verb with its auxiliary verbs, as has been running. It is the centre of the predicate.",
          cue: "phrases:2",
        },
        {
          say: "An adjective phrase has an adjective as its head, as very reliable. It describes a noun or pronoun.",
          cue: "phrases:3",
        },
        {
          say: "An adverb phrase has an adverb as its head, as too slowly. It tells how, when or where a verb acts.",
          cue: "phrases:4",
        },
        {
          say: "A prepositional phrase starts with a preposition and ends with its object, as in the lab. It works as an adjective or an adverb.",
          cue: "phrases:5",
        },
      ],
    },
    {
      id: "nonfinite",
      title: "Phrases with verb forms",
      lines: [
        {
          say: "An infinitive phrase begins with to and a verb, as to test the pump. It can work as a noun, an adjective or an adverb.",
          cue: "nonfinite:1",
        },
        {
          say: "A gerund phrase begins with an ing verb and does noun work, as in testing pumps takes time.",
          cue: "nonfinite:2",
        },
        {
          say: "A participial phrase begins with a participle and does adjective work, as in broken in the test, it leaked.",
          cue: "nonfinite:3",
        },
      ],
      stop: {
        question:
          "In the sentence, To err is human, what kind of phrase is To err?",
        choices: [
          "Participial phrase",
          "Infinitive phrase",
          "Gerund phrase",
          "Prepositional phrase",
        ],
        answer: 1,
        because:
          "It begins with to and a verb, so it is an infinitive phrase, and here it works as the subject of the sentence.",
      },
    },
    {
      id: "clauses",
      title: "Clauses and their work",
      lines: [
        {
          say: "A clause is either independent, which can stand alone, or dependent, which needs a main clause to complete it.",
          cue: "dependent:main,dep",
        },
        {
          say: "A noun clause does noun work, as what the data shows in The question is what the data shows.",
          cue: "clauses:1",
        },
        {
          say: "An adjective clause describes a noun, as who designed the motor in The engineer who designed the motor resigned.",
          cue: "clauses:2",
        },
        {
          say: "An adverb clause tells why, when or on what condition, as because the wire broke.",
          cue: "clauses:3",
        },
      ],
      stop: {
        question:
          "In the sentence, the pump stopped because the wire broke, what is because the wire broke?",
        choices: [
          "Adverb clause",
          "Noun clause",
          "Prepositional phrase",
          "Adjective clause",
        ],
        answer: 0,
        because:
          "It has a subject and a verb, and it tells the reason for the main clause, so it is an adverb clause of reason.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Begin with the difference. A phrase has no subject and predicate, while a clause has both.",
          cue: "write:1",
        },
        {
          say: "For phrases, list the kinds in a table with one example each. Then say what each can do: subject, object, complement, adjective or adverb.",
          cue: "write:2",
        },
        {
          say: "For clauses, give independent and dependent, then the three dependent kinds: noun, adjective and adverb.",
          cue: "write:4",
        },
        {
          say: "If a sentence is given, mark each part and name it, for example a noun phrase acting as the subject.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [counted, clauses] = rand.of(clauseCounts);
    return [
      choice(
        rand,
        "Look at this sentence: The old pump in the shed works well. What is **in the shed**?",
        [
          "A prepositional phrase",
          "A noun phrase",
          "An adverb clause",
          "A verb phrase",
        ],
        "It starts with a preposition, in, and ends with its object, the shed. So it is a prepositional phrase.",
      ),
      choice(
        rand,
        "What work does the noun phrase **the new sensor** do in this sentence? The new sensor failed.",
        [
          "Subject of the verb",
          "Object of the verb",
          "Subject complement",
          "Adverbial of time",
        ],
        "The new sensor comes before the verb failed and names who or what failed, so it is the subject.",
      ),
      sort(
        rand,
        "Phrase or clause?",
        {
          Phrase: [
            "in the control room",
            "very hot weather",
            "to test the relay",
          ],
          Clause: [
            "the relay failed",
            "when the load rose",
            "what the meter shows",
          ],
        },
        "Only a clause has a subject and a predicate.",
      ),
      sort(
        rand,
        "Which kind of dependent clause does each sentence hold?",
        {
          Noun: [
            "I copied what the record shows.",
            "We know that the wire broke.",
          ],
          Adjective: [
            "The man who repaired the motor left.",
            "Take the box which has a red cover.",
          ],
          Adverb: [
            "It slowed because the load rose.",
            "We ran when the alarm rang.",
          ],
        },
        "The noun clauses are objects of copied and know, the adjective clauses describe the man and the box, and the adverb clauses give a reason and a time.",
      ),
      order(
        rand,
        "How do you identify a phrase or clause? Put the steps in order.",
        [
          "Look for a subject and a finite verb",
          "Call it a clause when both are there, and a phrase when not",
          "For a clause, decide whether it can stand alone",
          "For a dependent clause, name its work: noun, adjective or adverb",
        ],
        "The subject and predicate decide between clause and phrase. Standing alone decides whether a clause is independent.",
      ),
      number(
        `How many clauses does this sentence have? ${counted}`,
        clauses,
        "clauses",
        "Each finite verb heads one clause. Joining words such as when, because, so and and show where a new clause starts.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Distinguish between a phrase and a clause. Classify phrases and explain the functions they can perform, with examples.",
      guide: [
        [
          1,
          "Phrase: a group of words with no subject and predicate, not a complete sentence",
        ],
        [
          1,
          "Clause: a group with subject and predicate, independent or dependent",
        ],
        [
          2,
          "Kinds: noun, verb, adjective, adverb, prepositional, infinitive, gerund, participial, with an example each",
        ],
        [
          1,
          "Noun phrase as subject, object or complement; verb phrase as the centre of the predicate",
        ],
        [
          1,
          "Prepositional phrase as adjective or adverb, participial as adjective, gerund as noun, infinitive as any of the three",
        ],
      ],
    }),
    () => ({
      ask: "Identify the phrases and clauses in this sentence, and state the function of each: Although the old sensor failed during the long test, the team replaced it because the record showed the fault.",
      guide: [
        [
          1,
          "Dependent adverb clauses: Although the old sensor failed during the long test, and because the record showed the fault",
        ],
        [1, "Independent clause: the team replaced it"],
        [
          1,
          "Complex sentence: only one independent clause, with two dependent clauses",
        ],
        [
          1,
          "Noun phrases: the old sensor as subject, the long test as object of a preposition, the team as subject, the record as subject, the fault as object",
        ],
        [
          1,
          "Prepositional phrase during the long test as adverbial of time, and the adjective old modifies sensor",
        ],
      ],
    }),
  ],
  past: {
    test: ["242e26ca-c11e-489a-8d12-c954095a6173"],
    final: [
      "0bcb96a0-2a8c-4526-89ff-8faedea4d6fe",
      "3e28e877-9b77-454c-a1c7-75f2eefd2935",
      "9f968ba8-2728-4155-b44c-9230c66a4b87",
      "f1c93a0a-3480-4372-835e-1943fc8cf6bb",
      "3a078553-50d1-4df3-9f4d-2ddf23a558c3",
    ],
  },
};
export default lesson;
