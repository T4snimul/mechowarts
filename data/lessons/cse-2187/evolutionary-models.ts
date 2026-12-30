import { arrow, box, line, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { tidy } from "./parts-software";

/** Listen, build, try, and around again. */
const prototype = [
  box(220, 20, 240, 90, ["listen to", "the customer"], { part: "listen" }),
  box(430, 270, 240, 90, ["build, revise", "the mock-up"], { part: "build" }),
  box(10, 270, 240, 90, ["the customer", "tries it"], { part: "try" }),
  arrow(440, 114, 545, 264, { part: "build", tone: "action" }),
  arrow(424, 315, 256, 315, { part: "try", tone: "action" }),
  arrow(135, 264, 240, 114, { part: "listen", tone: "action" }),
];

const [CX, CY, OUT] = [340, 205, 150];
/** A point of the spiral. Zero is the axis on the left, where it starts. */
const at = (degrees: number, r: number) => {
  const angle = ((degrees + 180) * Math.PI) / 180;
  return [CX + r * Math.cos(angle), CY + r * Math.sin(angle)];
};
/** One turn clockwise, from the end of the turn before it. */
const turn = (n: number) => {
  const points = Array.from({ length: 61 }, (_, i) =>
    at(i * 6, 24 + ((n - 1 + i / 60) * (OUT - 34)) / 3),
  );
  const [x, y] = points[60];
  const head =
    n === 3 ? `M${x - 10} ${y + 14}L${x} ${y}L${x + 10} ${y + 14}` : "";
  return `M${points.map((one) => one.map((v) => v.toFixed(1)).join(" ")).join("L")}${head}`;
};
/** The six regions of the spiral, clockwise, each with its name. */
const regions: [name: string, part: string, x: number, y: number][] = [
  ["talk", "talk", 150, 90],
  ["plan", "plan", 340, 22],
  ["analyse risk", "risk", 580, 90],
  ["engineer", "engineer", 570, 320],
  ["build, release", "release", 340, 392],
  ["customer judges", "judge", 118, 320],
];
const spiral = [
  regions.map(([name, part, x, y], i) => [
    line(CX, CY, ...(at(i * 60, OUT + 8) as [number, number]), {
      tone: "soft",
      dashed: true,
    }),
    text(x, y, name, { part, tone: part === "risk" ? "action" : "ink" }),
  ]),
  [1, 2, 3].map((n) =>
    path(turn(n), { part: `loop${n} loops`, tone: "action" }),
  ),
];

/** Almost a whole circle, clockwise, with a head at its end. */
const round = (() => {
  const on = (degrees: number, r: number) => {
    const angle = (degrees * Math.PI) / 180;
    return `${(340 + r * Math.cos(angle)).toFixed(1)} ${(192 + r * Math.sin(angle)).toFixed(1)}`;
  };
  return `M${on(115, 98)}A98 98 0 1 1 ${on(65, 98)}M${on(58, 90)}L${on(65, 98)}L${on(57, 105)}`;
})();
const agile = [
  box(10, 140, 150, 100, ["list of", "wishes"], { part: "list" }),
  arrow(163, 192, 234, 192, { part: "sprint" }),
  path(round, { part: "sprint", tone: "action" }),
  text(340, 176, "sprint", { part: "sprint", tone: "action" }),
  text(340, 212, "1 to 4 weeks", { part: "sprint", small: true }),
  arrow(444, 192, 511, 192, { part: "runs" }),
  box(515, 140, 155, 100, ["software", "that runs"], { part: "runs" }),
  path("M592 246V350H85V250M76 264L85 248L94 264", { part: "back" }),
  text(340, 382, "what users say", { part: "back" }),
];

const lesson: Lesson = {
  id: "evolutionary-models",
  course: "CSE 2187",
  title: "Prototype, spiral and agile",
  topics: ["Software Life-cycle Models", "Software process"],
  asked:
    "In four of the eight finals, for 4 to 6 marks: draw and explain prototyping, the spiral or agile, or say which one fits a project. One class test gave 12 marks for such a choice.",
  recap: "write",
  stages: {
    prototype: {
      label:
        "Prototyping as a circle of three boxes: listen to the customer, build or change a mock-up, the customer tries it, and back to listening.",
      draw: prototype,
    },
    danger: {
      points: [
        "The customer thinks that it's finished",
        "Quick, bad choices stay in the product",
        "Without a rule for the end, it goes round for ever",
      ],
    },
    spiral: {
      label:
        "The spiral model. A line starts in the middle and goes round clockwise three times. It passes six regions: talk with the customer, plan, analyse risk, engineer, build and release, and the customer judges.",
      draw: spiral,
    },
    loops: {
      head: ["Loop", "May give", "Like"],
      rows: [
        ["1", "a paper with the idea", "a study"],
        ["2", "a prototype", "prototyping"],
        ["3", "the first version", "a waterfall"],
        ["4", "a better version", "an increment"],
      ],
    },
    agile: {
      label:
        "Agile: from a list of wishes the most important ones go into a sprint of one to four weeks. It ends with software that runs. What users say goes back into the list.",
      draw: agile,
    },
    values: {
      head: ["Counts more", "Counts less"],
      rows: [
        ["People who talk", "Processes and tools"],
        ["Software that runs", "Thick documents"],
        ["Work with the customer", "Contracts"],
        ["Reacting to change", "Following a plan"],
      ],
    },
    pick: {
      head: ["The task says", "Take"],
      rows: [
        ["The customer can't say what is needed", "Prototype"],
        ["Large, new, and a failure would be a disaster", "Spiral"],
        ["The market changes each week", "Agile"],
      ],
    },
    write: {
      steps: [
        "Name the model, with the clue from the story",
        "Prototype: the circle. Spiral: six regions. Agile: the sprint",
        "Two or three good points for this project",
        "Two limits",
      ],
    },
  },
  scenes: [
    {
      id: "prototype",
      title: "Show it first",
      lines: [
        {
          say: "A hotel wants an app. Which pages, which buttons? The owner can't tell you. But show one, and the ideas will come.",
          cue: "prototype",
        },
        {
          say: "So listen, and build a quick mock-up. It has screens to click, but little behind them.",
          cue: "prototype:listen,build",
        },
        {
          say: "The customer tries it, and says what is wrong. You change it, and go around until the wishes are clear.",
          cue: "prototype:try,listen,build",
        },
        {
          say: "Then the real product is built. Often the prototype is thrown away.",
          cue: "prototype",
        },
        {
          say: "Two dangers. The customer sees it run, and wants to have it now. And a quick bad choice may stay for ever.",
          cue: "danger:2",
        },
      ],
      stop: {
        question:
          "The hotel owner loves your mock-up and wants to use it from tomorrow. What is the right answer?",
        choices: [
          "Yes, the wishes are clear now",
          "Yes, faults can be repaired later",
          "No, first we need another mock-up",
          "No, it has only screens and no solid design",
        ],
        answer: 3,
        because:
          "A mock-up is built fast, to find out the wishes. Quality, safety and later changes were never thought of. They need a proper design.",
      },
    },
    {
      id: "spiral",
      title: "Risk first",
      lines: [
        {
          say: "Other projects are large, new and dangerous, such as software for a satellite. For these, Boehm made the spiral model.",
          text: "Other projects are large, new and dangerous, such as software for a satellite. For these, Boehm made the **spiral model**.",
          cue: "spiral",
        },
        {
          say: "Start in the middle, and go around clockwise. Talk with the customer, make a plan, and then ask what could go wrong.",
          cue: "spiral:talk,plan,risk",
        },
        {
          say: "Engineer it, build and release it, and let the customer judge. Then the next loop begins.",
          cue: "spiral:engineer,release,judge",
        },
        {
          say: "The first loop may give only a paper. The next gives a prototype, and later ones better and better versions.",
          cue: "loops:4",
        },
        {
          say: "So the other models are inside. A prototype lowers the risk early, and each loop runs its steps in order, like a waterfall.",
          cue: "spiral:loop1,loop2,loop3",
        },
        {
          say: "After each risk analysis you can still change the plan, or stop. That saves money.",
          cue: "spiral:risk",
        },
        {
          say: "But it needs people who can find risks, and for a small project it costs too much.",
          cue: "spiral:risk,loops",
        },
      ],
      stop: {
        question: "What makes the spiral different from the incremental model?",
        choices: [
          "It has no customer feedback",
          "It delivers only one version",
          "Each loop has a risk analysis",
          "It leaves out the design",
        ],
        answer: 2,
        because:
          "Both go in rounds, and both deliver versions. Only the spiral stops in every round to look for risks before the money is spent.",
      },
    },
    {
      id: "agile",
      title: "Short steps",
      lines: [
        {
          say: "Some products change every week. A plan for a whole year is old before it's finished.",
          cue: "agile",
        },
        {
          say: "Agile teams keep a list of wishes. They take the most important ones, and build them in a sprint of one to four weeks.",
          text: "**Agile** teams keep a list of wishes. They take the most important ones, and build them in a **sprint** of one to four weeks.",
          cue: "agile:list,sprint",
        },
        {
          say: "Every sprint ends with software that runs. Users try it, and the list changes.",
          cue: "agile:runs,back",
        },
        {
          say: "These are the four values of agile. The right side still counts, but the left side counts more.",
          cue: "values",
        },
        {
          say: "It fits small teams close to their users, such as a startup. It fits badly where everything must be proven on paper first.",
          cue: "agile:list,back",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "First find the clue. Wishes unclear: prototype. High risk: spiral. Fast change: agile.",
          cue: "pick:3",
        },
        {
          say: "Then draw the model, and name each of its steps.",
          cue: "write:2",
        },
        {
          say: "Say what is good for this very project, and close with two limits.",
          cue: "write:4",
        },
      ],
    },
  ],
  practice: (rand) => {
    const speed = rand.of([12, 16, 24]);
    const sprints = rand.of([4, 6, 8]);
    const weeks = rand.of([2, 3]);
    const extra = rand.of([1, 2]);
    const [story, model, why] = rand.of([
      [
        "A farmer wants a screen for the sensors in the field, but doesn't know what it should show. Ideas come only when there is something to look at.",
        "Prototyping",
        "The wishes are unclear, and the customer needs to see something. A mock-up is the quickest way to the real requirements.",
      ],
      [
        "A team writes the control of a new kind of reactor. Nobody has built one before, and a failure would cost lives.",
        "Spiral",
        "New technology and a terrible price of failure: the risks have to be studied in each round.",
      ],
      [
        "A startup has a game online. Players ask for something new every week, and rivals copy each idea.",
        "Agile",
        "The wishes change all the time. Short sprints bring something new to the players every few weeks.",
      ],
    ]);
    return [
      choice(
        rand,
        `${story} Which model fits best?`,
        [
          model,
          ...["Prototyping", "Spiral", "Agile", "Waterfall"].filter(
            (one) => one !== model,
          ),
        ],
        why,
      ),
      order(
        rand,
        "One loop of the spiral model starts with the customer. Put its regions in order.",
        [
          "Customer communication",
          "Planning",
          "Risk analysis",
          "Engineering",
          "Construction and release",
          "Customer evaluation",
        ],
        "Know the wishes, plan, and look for risks before anything is built. The customer has the last word, and the next loop starts.",
      ),
      sort(
        rand,
        "Prototyping, spiral or agile?",
        {
          Prototyping: [
            "A mock-up is shown, changed, and often thrown away",
            "The customer may take it for the final product",
          ],
          Spiral: [
            "Every round has an analysis of the risks",
            rand.of([
              "It is made for large and dangerous projects",
              "It needs experts who can judge risks",
            ]),
          ],
          Agile: [
            rand.of([
              "A list of wishes is worked off in short sprints",
              "Software that runs counts more than documents",
            ]),
          ],
        },
        "Prototyping clears up wishes, the spiral keeps risks small, and agile keeps up with change.",
      ),
      number(
        `An agile team finishes ${speed} points in a sprint of ${weeks} weeks. Its list has ${speed * sprints} points. After the first sprint, users add ${speed * extra} new points. How many weeks does the whole list take?`,
        (sprints + extra) * weeks,
        "weeks",
        `$(${speed * sprints} + ${speed * extra}) / ${speed} = ${tidy(sprints + extra)}$ sprints of ${weeks} weeks each. In agile the list may grow at any time, and the end moves with it.`,
        0.5,
      ),
      choice(
        rand,
        rand.of([
          "How does a prototype help inside the spiral model?",
          "Why does an early loop of the spiral often build a prototype?",
        ]),
        [
          "It answers open questions before much money is spent",
          "It replaces the risk analysis of that loop",
          "It is sold to the customer as version one",
          "It makes the later loops unnecessary",
        ],
        "An unclear wish or an untried technique is a risk. A prototype shows early whether it works.",
      ),
      order(
        rand,
        "Put the way of an agile team in order.",
        [
          "Write all wishes in a list",
          "Take the most important ones",
          "Build and test them in a sprint",
          "Show software that runs",
          "Change the list after what users said",
        ],
        "The last step leads back to the list. So each sprint works on what matters most now.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Draw the spiral model and explain it. How do the waterfall model and prototyping fit into it?",
      guide: [
        [1, "The spiral from the middle outwards, clockwise, with its regions"],
        [
          2,
          "The regions: customer communication, planning, risk analysis, engineering, construction and release, customer evaluation",
        ],
        [
          1,
          "Each loop gives a more complete version, and the plan is changed after it",
        ],
        [
          1,
          "Waterfall: inside a loop, the steps follow each other in a fixed order. With one loop only, it's close to a waterfall",
        ],
        [
          1,
          "Prototyping: early loops build prototypes to lower the risk, and the customer judges each of them",
        ],
      ],
      figure: {
        label: "The spiral model with its six regions.",
        draw: spiral,
      },
    }),
    (rand) => {
      const [who, what] = rand.of([
        [
          "A museum wants a guide for the phones of its visitors",
          "how people will move through it, or what each page should show",
        ],
        [
          "A clinic wants a program for its waiting room",
          "which steps patients need, or how the screens should look",
        ],
      ]);
      return {
        ask: `${who}. It can't say ${what}. It asks to see something soon. Choose a process model, explain it, and discuss its good and bad sides.`,
        guide: [
          [1, "Prototyping, because the customer can't state the requirements"],
          [
            2,
            "The circle: listen to the customer, build or change a mock-up, the customer tries it, until the wishes are clear",
          ],
          [
            2,
            "Good: early feedback, clear requirements, fewer expensive changes later, users who feel heard",
          ],
          [
            2,
            "Bad: the customer may take it for the finished product, and quick bad choices may stay in the final one",
          ],
          [
            1,
            "So both sides agree at the start that the prototype only finds the requirements, and that the product is built properly after it",
          ],
        ],
        figure: {
          label: "The circle of prototyping.",
          draw: prototype,
        },
      };
    },
  ],
  past: {
    test: [
      "f1669b24-5549-4fe0-b908-6044e2b702e7",
      "fafcd36e-fab1-4e49-80a0-810de86fd4b4",
    ],
    final: [
      "916458a9-6985-42db-8f15-49c9d02b403a",
      "2ec93b93-2674-4898-82e5-78e3956d3186",
      "a3b28aa2-1ee8-49bc-8f7b-69cb518aca26",
      "cc55931a-b1a0-405a-a2c6-301fedf79191",
      "632b1339-4a5e-4e6a-bb86-67b00dd22fa9",
      "6d23ff8f-40d0-48f7-910b-6ec2d4834c18",
    ],
  },
};
export default lesson;
