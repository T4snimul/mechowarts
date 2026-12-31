import {
  arrow,
  box,
  circle,
  graph,
  line,
  path,
  text,
  type Draw,
  type Graph,
} from "@/lib/lessons/draw";
import { choice, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { person, tower } from "./parts-hum1127-b";

const building: Draw = [
  line(20, 380, 660, 380, { tone: "soft" }),
  tower(240, 380, 200, 180, 4, { part: "legal" }),
  tower(240, 200, 200, 180, 4, { part: "added", tone: "action" }),
  path("M300 380L284 330L312 300L292 250L318 214", {
    part: "crack",
    tone: "action",
  }),
  path("M396 380L410 340L388 300", { part: "crack", tone: "action" }),
  text(226, 110, "upper floors", { part: "added", tone: "action", at: "end" }),
  text(226, 146, "not allowed", { part: "added", tone: "action", at: "end" }),
  text(226, 296, "cracks", { part: "crack", tone: "action", at: "end" }),
  text(226, 332, "the day before", { part: "crack", at: "end" }),
  [492, 540, 588, 636].map((x) => person(x, 376, 76, { part: "people" })),
  text(564, 250, "sent back", { part: "people" }),
  text(564, 282, "to work", { part: "people" }),
];

const lamps: Draw = [
  box(250, 300, 180, 70, "my design", { part: "act" }),
  (
    [
      [110, "results"],
      [340, "duty"],
      [570, "character"],
    ] as const
  ).map(([x, part]) => [
    path(`M${x - 40} 96L${x - 20} 50H${x + 20}L${x + 40} 96z`, {
      part,
      tone: "action",
    }),
    path(
      `M${x - 26} 104L${x === 110 ? 246 : x === 340 ? 300 : 380} 290M${x + 26} 104L${x === 110 ? 300 : x === 340 ? 380 : 434} 290`,
      { part, dashed: true, tone: "action" },
    ),
    text(x, 26, part, { part }),
  ]),
  text(100, 220, "Bentham,", { part: "results", at: "middle" }),
  text(100, 254, "Mill", { part: "results", at: "middle" }),
  text(420, 150, "Kant", { part: "duty" }),
  text(580, 220, "Aristotle", { part: "character" }),
];

const dilemma: Graph = { at: [60, 60, 540, 280], x: [0, 10], y: [0, 1.1] };
const know = (t: number) => 1 / (1 + Math.exp(-(t - 5) * 0.8));
const collingridge: Draw = [
  graph({
    ...dilemma,
    xName: "years in use",
    curves: [
      { f: know, part: "know", tone: "action" },
      { f: (t) => 1 - know(t), part: "control" },
    ],
  }),
  text(500, 60, "what we know", { part: "know", tone: "action" }),
  text(76, 58, "easy to change", { part: "control", at: "start" }),
  circle(330, 213, 14, [], { part: "act", tone: "action" }),
  text(330, 306, "act here", { part: "act", tone: "action" }),
  arrow(330, 288, 330, 232, { part: "act", tone: "action" }),
];

const lesson: Lesson = {
  id: "tech-ethics",
  course: "Hum 1127",
  title: "Ethics of technology and the duty of engineers",
  topics: ["Ethical Perspectives of Technology"],
  asked:
    "The question bank has no paper of this course yet, so this goes as deep as a question of 5 to 7 marks: ethical theories, the duties of an engineer, and a case to judge.",
  recap: "write",
  stages: {
    building: {
      label:
        "Rana Plaza as a drawing: a building of eight floors, the upper ones added without a permit, with cracks in the walls. Four workers in front of it were sent back to work.",
      draw: building,
    },
    lamps: {
      label:
        "Three lamps shine on one box, my design. The first lamp is results, after Bentham and Mill. The second is duty, after Kant. The third is character, after Aristotle.",
      draw: lamps,
    },
    theories: {
      head: ["Theory", "It asks", "Weak point"],
      rows: [
        ["Results", "What does most good for all?", "a few may be hurt"],
        ["Duty", "Could it be a rule for all?", "duties can collide"],
        ["Character", "What would an honest engineer do?", "no clear rule"],
      ],
    },
    code: {
      points: [
        "Safety and health of the public come first",
        "Work only in the field that you know",
        "Tell the truth, also about faults",
        "No bribe, no hidden interest",
        "Keep secrets, but never about danger",
        "Protect the environment",
      ],
    },
    collingridge: {
      label:
        "Two curves over the years of use. What we know about the effects rises. How easily we can change the technology falls. They cross in the middle, and there one has to act.",
      draw: collingridge,
    },
    early: {
      points: [
        "Ask who could be hurt, also those who do not buy it",
        "Test small, and keep a way to switch it off",
        "Take care when harm is possible, even without full proof",
        "Collect only the data that you need, and ask first",
      ],
    },
    steps: {
      steps: [
        "Get the facts: what do we know, and what not?",
        "Who is touched by it?",
        "Which options are there? There are more than two",
        "Look at each with results, duty and character",
        "Decide, write down why, and check later",
      ],
    },
    write: {
      steps: [
        "Ethics of technology: what we should build, and how to use it",
        "Three theories: results, duty, character, each with its question",
        "Code of engineers: safety of the public comes first",
        "Control dilemma of Collingridge, 1980, with the two curves",
        "A case step by step: facts, people, options, theories, decision",
      ],
    },
  },
  scenes: [
    {
      id: "case",
      title: "One day in Savar",
      lines: [
        {
          say: "On the twenty-fourth of April, twenty thirteen, the Rana Plaza building in Savar fell down. More than eleven hundred people died.",
          text: "On 24 April 2013, the Rana Plaza building in Savar fell down. More than 1,100 people died.",
          cue: "building",
        },
        {
          say: "Upper floors had been added without a permit, and heavy machines ran on them.",
          cue: "building:added",
        },
        {
          say: "The day before, cracks appeared and the building was cleared. A bank on a lower floor stayed closed.",
          cue: "building:crack,legal",
        },
        {
          say: "The garment workers were sent back in. Nobody lacked knowledge that morning. Somebody made a choice.",
          cue: "building:people,crack",
        },
        {
          say: "Ethics asks about such choices: not what we can do, but what we should do.",
          cue: "building",
        },
      ],
      stop: {
        question:
          "Why is this case an ethical one, and not only a technical one?",
        choices: [
          "The concrete was too weak for the load",
          "Nobody could know that the building was in danger",
          "The danger was known, and people were still sent in",
          "The building was in a small town",
        ],
        answer: 2,
        because:
          "Weak concrete is a technical cause. To know of the danger and put others into it is a decision about right and wrong.",
      },
    },
    {
      id: "lamps",
      title: "Three lamps",
      lines: [
        {
          say: "How do we judge a choice? Think of three lamps that shine on the same design. Each shows something else.",
          cue: "lamps",
        },
        {
          say: "The first looks at results: do the most good for the most people. Bentham and Mill taught this.",
          cue: "lamps:results,act",
        },
        {
          say: "The second looks at duty. Immanuel Kant said: never use a person only as a tool, even for a good result.",
          cue: "lamps:duty,act",
        },
        {
          say: "The third looks at character. Aristotle would ask: what would an honest and brave engineer do?",
          cue: "lamps:character,act",
        },
        {
          say: "Each lamp leaves a shadow. So use all three, and then decide.",
          cue: "theories:3",
        },
      ],
      stop: {
        question:
          "A firm hides a small fault, because telling it would cost many jobs. An engineer answers: a lie is wrong, whatever it saves. Which theory does she follow?",
        choices: [
          "Results",
          "Technological determinism",
          "The control dilemma",
          "Duty",
        ],
        answer: 3,
        because:
          "She looks at the act itself. Someone who counts jobs against harm would argue with results.",
      },
    },
    {
      id: "code",
      title: "The code of engineers",
      lines: [
        {
          say: "Engineers have codes of ethics, and nearly all begin the same: the safety of the public comes first.",
          cue: "code:1",
        },
        {
          say: "It comes before the wish of the client, and before the order of your boss.",
          cue: "code:1",
        },
        {
          say: "Then honesty: sign only what you have checked and understand, and take no bribe.",
          cue: "code:4",
        },
        {
          say: "If nobody listens and people are in danger, you may have to tell those outside. This is called whistleblowing.",
          cue: "code:5",
        },
      ],
      stop: {
        question:
          "Your boss orders you to sign a test of brakes that was never done. What does the code of engineers ask of you first?",
        choices: [
          "Refuse, and report the missing test inside the firm",
          "Sign, because the boss carries the responsibility",
          "Sign, and test the brakes after the delivery",
          "Put it on the internet at once, without telling anybody",
        ],
        answer: 0,
        because:
          "Public safety is above an order. One first speaks up inside. Going outside is the step when that fails and danger remains.",
      },
    },
    {
      id: "early",
      title: "Early, when we know little",
      lines: [
        {
          say: "New technology has a trap. At the start it is easy to change, but we do not know its effects.",
          cue: "collingridge:control",
        },
        {
          say: "Later we know them well, but by then it is everywhere, and hard to change.",
          cue: "collingridge:know",
        },
        {
          say: "David Collingridge described this dilemma in nineteen eighty. Look early, and keep a way back.",
          text: "David Collingridge described this dilemma in 1980. Look early, and keep a way back.",
          cue: "collingridge:act,know,control",
        },
        {
          say: "Think of face recognition. Who is stored, who agreed to it, and who can delete it? Ask before you build.",
          cue: "early:4",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "When a case is given, go step by step: facts, people, options, theories, decision.",
          cue: "steps:5",
        },
        {
          say: "Name each theory with its thinker, and apply it to the case. A theory without the case is only half an answer.",
          cue: "write:2",
        },
        {
          say: "Quote the first rule of engineers: the safety of the public comes first.",
          cue: "write:3",
        },
      ],
    },
  ],
  practice: (rand) => [
    sort(
      rand,
      "Which theory speaks here?",
      {
        Results: [
          "Close the plant: it helps a few and harms thousands",
          "Choose the design that saves the most lives",
        ],
        Duty: [
          "I promised it, so I have to do it, even at a loss",
          "Never test on people who have not agreed",
        ],
        Character: ["A brave and honest engineer would speak now"],
      },
      "Results count good and harm. Duty looks at the act and the rights of people. Character asks what a good person would do.",
    ),
    order(
      rand,
      "Put the steps of an ethical decision in order.",
      [
        "Collect the facts",
        "List the people who are touched by it",
        "List the options",
        "Judge the options with the three theories",
        "Decide, and write down why",
      ],
      "You cannot judge options that you have not listed, and you find them only when you know facts and people.",
    ),
    choice(
      rand,
      "What does Collingridge's dilemma say?",
      [
        "Early we can still change it but do not know the effects, later the other way round",
        "Early we know all the effects but may not speak about them, later nobody listens",
        "A technology is always harmful early, and always useful when it has become old",
        "Good results and strict duties can never both be reached with the same machine",
      ],
      "Knowledge rises with use while control falls. So one has to look for effects early and keep a way back.",
    ),
    choice(
      rand,
      rand.of([
        "An engineer owns shares in a firm. He should choose the best pump for the city, and this firm offers one. What should he do first?",
        "An engineer should judge offers for a bridge. One comes from her brother's firm. What should she do first?",
      ]),
      [
        "Tell it openly, and let somebody else decide",
        "Say nothing, and try to judge as fairly as possible",
        "Choose that offer, because the firm is well known",
        "Throw that offer away in secret, to be safe",
      ],
      "This is a conflict of interest. Even a fair choice would look unfair, so it has to be open, and another person decides.",
    ),
    sort(
      rand,
      "Does it follow the code of engineers?",
      {
        "Follows it": [
          "She says that she has no experience with boilers",
          "He reports a crack that may be dangerous",
          "They tell the client about a fault in their own design",
        ],
        "Breaks it": [
          "He signs a drawing that he never read",
          "She takes a gift from a supplier before the choice",
        ],
      },
      "Safety, work only in your field, honesty, and no hidden interest.",
    ),
    choice(
      rand,
      "A safe design costs 5% more. The client wants the cheap one, which breaks the safety rules. What is right?",
      [
        "Refuse the unsafe one, and explain the risk and the cost of a failure",
        "Build the cheap one, because the client pays and decides",
        "Build the cheap one, and write a warning in the last page of the file",
        "Say yes, and build the safe one in secret at your own cost",
      ],
      "The client may choose the colour, but not to put others in danger. Secret changes and hidden warnings are not honest either.",
    ),
  ],
  written: [
    () => ({
      ask: "An engineer finds that a lift which her firm sells can fail in rare cases. Her manager tells her to be silent. Discuss what she should do, with two ethical theories and the code of engineers.",
      guide: [
        [
          1,
          "Facts and people: users, owners, firm, workers. How likely and how bad is a failure?",
        ],
        [
          1,
          "Results: a few saved costs against possible deaths, so the harm weighs more",
        ],
        [
          1,
          "Duty: people have a right to the truth, and are not a tool for profit. Kant",
        ],
        [1, "Code: public safety above the order of a manager"],
        [
          2,
          "Options and decision: report in writing inside, stop the sale, repair. Go outside if nothing happens and danger remains",
        ],
      ],
    }),
    () => ({
      ask: "Why is it hard to control a new technology? Explain the dilemma of control with a drawing, and give two ways to act responsibly.",
      figure: {
        label:
          "Knowledge about the effects rises with the years, the chance to change the technology falls.",
        draw: collingridge,
      },
      guide: [
        [
          2,
          "Drawing: knowledge rises, ease of change falls, over the time of use",
        ],
        [
          1,
          "Explained: early we do not know, late we cannot easily change. Collingridge, 1980",
        ],
        [
          2,
          "Two ways: test small with a way back, ask those who are touched, be careful when harm is possible, collect little data",
        ],
      ],
    }),
  ],
  past: { test: [], final: [] },
};
export default lesson;
