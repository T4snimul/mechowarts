import { box, text } from "@/lib/lessons/draw";
import { choice, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";

const idea = [
  text(20, 40, "Active: the subject acts", { part: "act", at: "start" }),
  box(20, 78, 410, 76, "The team tested the pump", {
    part: "act",
    tone: "action",
  }),
  text(20, 210, "Passive: the subject receives", {
    part: "pass",
    at: "start",
  }),
  box(20, 248, 490, 76, "The pump was tested by the team", {
    part: "pass",
    tone: "action",
  }),
  text(340, 370, "what was the object is now the subject", { part: "pass" }),
];

const two = [
  text(20, 40, "Two objects, two passives", { part: "one", at: "start" }),
  box(20, 78, 380, 76, "The lab gave him a medal", { part: "one" }),
  box(20, 196, 380, 76, "He was given a medal", {
    part: "one",
    tone: "action",
  }),
  box(20, 314, 420, 76, "A medal was given to him", {
    part: "two",
    tone: "action",
  }),
];

const lesson: Lesson = {
  id: "active-passive",
  course: "Hum 1227",
  title: "Active and passive voice",
  topics: ["Voice"],
  asked:
    "One final of 2018 asked for 4 marks how active and passive voice differ. No other paper of the bank asks about voice alone.",
  recap: "write",
  stages: {
    idea: {
      label:
        "In the active sentence, the team tested the pump, the subject acts. In the passive sentence, the pump was tested by the team, the subject receives the action.",
      draw: idea,
    },
    rules: {
      points: [
        "Present simple: writes, is written",
        "Past simple: wrote, was written",
        "Future: will write, will be written",
        "Continuous: is writing, is being written",
        "Perfect: has written, has been written",
        "Modal: can write, can be written",
      ],
    },
    steps: {
      steps: [
        "Find the object of the active verb",
        "Make that object the subject of the passive",
        "Keep the tense: put be in that tense, then the third form",
        "Put the old subject after by, with the object pronoun",
        "Drop the by phrase when the doer is unknown or unimportant",
      ],
    },
    two: {
      label:
        "One active sentence with two objects gives two passives: He was given a medal, and A medal was given to him.",
      draw: two,
    },
    special: {
      head: ["Sentence", "Passive"],
      rows: [
        ["Shut the door.", "Let the door be shut."],
        ["Did she write it?", "Was it written by her?"],
        ["The alarm rang.", "none: there is no object"],
        ["He resembles his father.", "none, although it has an object"],
      ],
    },
    use: {
      points: [
        "The doer is unknown: the lock was broken last night",
        "The doer is unimportant: the samples were heated",
        "The object matters more: the bridge was designed in 1990",
        "Scientific and technical writing prefers the passive",
      ],
    },
    write: {
      steps: [
        "Define both voices by what the subject does",
        "Show the object becoming the subject, with one pair of sentences",
        "Give the be plus third form rule, with one example per tense",
        "Add two special cases: two objects and the imperative",
        "Say when the by phrase is left out",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "Who acts, who receives",
      lines: [
        {
          say: "In the active voice, the subject does the action. The team tested the pump: the team acts, and the pump receives the action.",
          cue: "idea:act",
        },
        {
          say: "In the passive voice, the subject receives the action. The pump was tested by the team: the pump is now the subject.",
          cue: "idea:pass",
        },
        {
          say: "So the object of the active sentence becomes the subject of the passive, and the old subject moves after by.",
          cue: "idea:act,pass",
        },
      ],
      stop: {
        question: "Which sentence is in the passive voice?",
        choices: [
          "The operator stopped the pump.",
          "The pump stopped suddenly.",
          "The pump was stopped by the operator.",
          "The operator gave the pump a check.",
        ],
        answer: 2,
        because:
          "In the pump was stopped by the operator, the subject pump receives the action. The pump stopped is active, because the pump acts by itself.",
      },
    },
    {
      id: "rules",
      title: "How to change the voice",
      lines: [
        {
          say: "First find the object of the verb. Only a transitive verb, one that takes an object, can go into the passive.",
          cue: "steps:1",
        },
        {
          say: "Make that object the new subject, then keep the same tense and use be with the third form of the verb.",
          cue: "steps:3",
        },
        {
          say: "The old subject becomes the object of by. Change its pronoun if needed: she becomes by her, and he becomes by him.",
          cue: "steps:4",
        },
        {
          say: "Here are the forms for the main tenses. Notice that the tense never changes, only the form of be does.",
          cue: "rules:6",
        },
      ],
      stop: {
        question:
          "Which is the correct passive form of: The team has finished the test?",
        choices: [
          "The test has been finished by the team.",
          "The test has finished by the team.",
          "The test was finished by the team.",
          "The test is being finished by the team.",
        ],
        answer: 0,
        because:
          "The active verb, has finished, is present perfect. So be takes the same tense: the test has been finished.",
      },
    },
    {
      id: "special",
      title: "Special cases",
      lines: [
        {
          say: "When a verb has two objects, either one can become the subject. Usually the person comes first: he was given a medal.",
          cue: "two:one",
        },
        {
          say: "The other passive keeps the thing as subject and adds to before the person: a medal was given to him.",
          cue: "two:two",
        },
        {
          say: "For an imperative, use let with the object: shut the door becomes let the door be shut.",
          cue: "special:1",
        },
        {
          say: "For a question, keep the question order: did she write it becomes was it written by her. A verb without an object has no passive, as in the alarm rang.",
          cue: "special:4",
        },
      ],
    },
    {
      id: "use",
      title: "When the passive is better",
      lines: [
        {
          say: "We use the passive when the doer is unknown or not important. The lock was broken last night tells us what matters.",
          cue: "use:2",
        },
        {
          say: "We also use it when the object is the topic, or in scientific writing, where the process matters more than the person.",
          cue: "use:4",
        },
        {
          say: "So we often drop the by phrase. Keep it only when the reader needs to know who did the action.",
          cue: "use:2",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Begin with the difference. In the active voice the subject acts; in the passive voice the subject receives the action.",
          cue: "write:1",
        },
        {
          say: "Then show the change on one pair of sentences: the object becomes the subject, and be with the third form carries the tense.",
          cue: "write:3",
        },
        {
          say: "Add a small table of forms across the tenses, and give one example of each.",
          cue: "write:3",
        },
        {
          say: "Finish with two special cases, the two objects and the imperative, and say when the by phrase may be left out.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => [
    choice(
      rand,
      "Choose the correct passive form of: The operator stopped the pump.",
      [
        "The pump was stopped by the operator.",
        "The pump was stopping by the operator.",
        "The pump has stopped by the operator.",
        "The pump is stopped by the operator.",
      ],
      "The active verb stopped is past simple, so the passive is was with the third form stopped.",
    ),
    choice(
      rand,
      "Choose the correct passive form of: They are testing the new motor.",
      [
        "The new motor is being tested.",
        "The new motor is tested.",
        "The new motor was being tested.",
        "The new motor is being testing.",
      ],
      "Are testing is present continuous. The motor is one thing, so the passive verb is: is being tested, with the third form.",
    ),
    choice(
      rand,
      "Which sentence cannot be changed into the passive voice?",
      [
        "The alarm rang at noon.",
        "The lab sent a letter.",
        "The student answered the question.",
        "The company offered him a post.",
      ],
      "The alarm rang has no object, so there is nothing to become the subject of a passive sentence.",
    ),
    sort(
      rand,
      "Active or passive?",
      {
        Active: [
          "The technician repaired the meter.",
          "The team has designed a new circuit.",
          "They will publish the report.",
        ],
        Passive: [
          "The meter was repaired by the technician.",
          "A new circuit has been designed.",
          "The report will be published.",
        ],
      },
      "The passive puts the receiver of the action in the subject place, and its verb has be with the third form.",
    ),
    order(
      rand,
      "How do you turn an active sentence into the passive? Put the steps in order.",
      [
        "Find the object of the verb",
        "Make the object the new subject",
        "Put be in the same tense, and add the third form of the verb",
        "Add the old subject after by, with the right pronoun",
      ],
      "The object moves to the subject place, the tense stays the same, and the doer goes after by.",
    ),
  ],
  written: [
    () => ({
      ask: "How do you differentiate between active and passive voice? Then change these sentences into the passive: (i) The lab has tested the sample. (ii) They will announce the result. (iii) Open the valve slowly. (iv) The operator is checking the wiring.",
      guide: [
        [
          1,
          "Active: the subject does the action; passive: the subject receives the action",
        ],
        [
          1,
          "The object of the active becomes the subject; the verb becomes be with the third form in the same tense",
        ],
        [
          1,
          "The old subject goes after by, or is left out when unknown or unimportant",
        ],
        [1, "(i) The sample has been tested by the lab."],
        [1, "(ii) The result will be announced."],
        [1, "(iii) Let the valve be opened slowly."],
        [1, "(iv) The wiring is being checked by the operator."],
      ],
    }),
    () => ({
      ask: "What is the passive voice? Why is it used in technical writing, and when can a verb not be put into the passive?",
      guide: [
        [
          1,
          "The subject receives the action of the verb, and the doer may follow by",
        ],
        [
          1,
          "Used when the doer is unknown or unimportant, or when the action matters more than the doer",
        ],
        [
          1,
          "Common in technical and scientific writing, as the samples were heated",
        ],
        [
          1,
          "Only transitive verbs take the passive; intransitive verbs such as ring or arrive have no passive",
        ],
        [
          1,
          "A verb such as resemble or lack has no passive even when it has an object",
        ],
      ],
    }),
  ],
  past: {
    test: [],
    final: ["2f0714e5-18fc-4546-96c6-2e1b6a4ef77e"],
  },
};
export default lesson;
