import { arrow, box, line, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";

/** Five steps down, each with an arrow to the next one. */
const stairs = ["analysis", "design", "code", "test", "support"].map(
  (name, i) => {
    const [x, y] = [8 + i * 129, 18 + i * 78];
    const part = `s${i + 1} ${["wish", "", "", "test", "late"][i]}`.trim();
    return [
      box(x, y, 148, 58, name, { part }),
      i
        ? path(
            `M${x + 22} ${y - 49}H${x + 74}V${y - 4}M${x + 65} ${y - 18}L${x + 74} ${y - 4}L${x + 83} ${y - 18}`,
            { part, tone: "action" },
          )
        : [],
    ];
  },
);

const levels = [
  ["requirements", "system test", "top"],
  ["architecture", "integration", "mid"],
  ["modules", "unit test", "low"],
];
/** The V: design going down on the left, tests going up on the right. */
const vee = [
  levels.map(([left, right, part], i) => {
    const [x, y] = [10 + i * 35, 20 + i * 98];
    const far = 680 - x;
    return [
      box(x, y, 210, 58, left, { part: `${part} left` }),
      box(far - 210, y, 210, 58, right, {
        part: `${part} right`,
        tone: "action",
      }),
      line(x + 214, y + 29, far - 214, y + 29, {
        part: `${part} pair`,
        dashed: true,
      }),
      arrow(x + 150, y + 61, x + 150, y + 95, { part: `${part} left` }),
      arrow(far - 150, y + 95, far - 150, y + 61, {
        part: `${part} right`,
        tone: "action",
      }),
    ];
  }),
  box(205, 314, 270, 58, "code", { part: "code" }),
];

/** Three increments, each a small waterfall that starts later than the last. */
const slices = [
  ["core", "one"],
  ["more", "two"],
  ["all", "three"],
].map(([name, part], i) => {
  const [x, y] = [20 + i * 130, 40 + i * 104];
  return [
    ["A", "D", "C", "T"].map((letter, j) =>
      box(x + j * 62, y, 62, 60, letter, { part }),
    ),
    arrow(x + 251, y + 30, x + 290, y + 30, { part, tone: "action" }),
    text(x + 302, y + 30, name, { part, tone: "action", at: "start" }),
  ];
});
const increments = [
  slices,
  arrow(20, 366, 660, 366),
  text(660, 396, "time", { at: "end" }),
];

/** Three teams side by side, and one place where their parts are joined. */
const rad = [
  [1, 2, 3].map((team, i) => {
    const y = 20 + i * 96;
    return [
      text(10, y + 35, `team ${team}`, { part: "teams", at: "start" }),
      box(125, y, 170, 70, "model", { part: "teams model" }),
      arrow(298, y + 35, 331, y + 35, { part: "teams build" }),
      box(335, y, 130, 70, "build", { part: "teams build" }),
      arrow(468, y + 35, 511, y + 35, { part: "join" }),
    ];
  }),
  box(515, 20, 155, 262, ["join", "test", "hand over"], {
    part: "join",
    tone: "action",
  }),
  arrow(125, 330, 670, 330, { part: "time" }),
  text(398, 368, "60 to 90 days", { part: "time" }),
];

const lesson: Lesson = {
  id: "waterfall-models",
  course: "CSE 2187",
  title: "Waterfall, V, incremental and RAD models",
  topics: ["Software Life-cycle Models"],
  asked:
    "Every one of the eight finals asks about life-cycle models, for 2 to 7 marks. For the models here: describe RAD, compare it with the waterfall, give the limits of the waterfall, or choose a model for a project.",
  recap: "write",
  stages: {
    stairs: {
      label:
        "The waterfall: five boxes like stairs going down, analysis, design, code, test and support, with an arrow from each to the next.",
      draw: stairs,
    },
    limits: {
      points: [
        "Real projects don't run in one straight line",
        "The customer has to know every wish at the start",
        "Nothing runs until near the end",
        "Teams wait for each other: blocking states",
      ],
    },
    vee: {
      label:
        "The V model. On the left, going down: requirements, architecture, modules. At the bottom the code. On the right, going up: unit test, integration, system test. Dashed lines join each step with its test.",
      draw: vee,
    },
    increments: {
      label:
        "Three increments over time. Each goes through analysis, design, code and test, and starts later than the one before. The first delivers the core, the next more, and the last all of it.",
      draw: increments,
    },
    rad: {
      label:
        "RAD: three teams work side by side. Each models its part and builds it. Then all parts are joined, tested and handed over, in 60 to 90 days.",
      draw: rad,
    },
    phases: {
      steps: [
        "Business modelling: which information flows where",
        "Data modelling: the objects and their links",
        "Process modelling: what is done with the data",
        "Application generation: from ready parts and tools",
        "Testing and turnover",
      ],
    },
    pick: {
      head: ["The task says", "Take"],
      rows: [
        ["All is clear and will stay so", "Waterfall"],
        ["Every step must be proven", "V model"],
        ["New functions in each release", "Incremental"],
        ["Clear, small, due in 2 or 3 months, many people", "RAD"],
      ],
    },
    write: {
      steps: [
        "Find the clue in the story",
        "Name the model, and draw it",
        "One sentence for each step",
        "Say why it fits, with words of the story",
        "Two limits",
      ],
    },
  },
  scenes: [
    {
      id: "waterfall",
      title: "The waterfall",
      lines: [
        {
          say: "Nobody builds a house without a plan. A life-cycle model is the plan for software: which steps, and in which order.",
          cue: "stairs",
        },
        {
          say: "Before all of them comes the feasibility study. Can we build it, and does it pay? Skip it, and years of work may be lost.",
          text: "Before all of them comes the **feasibility study**. Can we build it, and does it pay? Skip it, and years of work may be lost.",
          cue: "stairs:s1",
        },
        {
          say: "The oldest model is the waterfall, or linear sequential model. One step ends, and only then the next one begins.",
          cue: "stairs:s1,s2,s3,s4,s5",
        },
        {
          say: "It's simple, and each step leaves a document. When all wishes are clear and stay the same, it works well.",
          cue: "stairs:s1,s2",
        },
        {
          say: "But few customers know every wish on the first day.",
          cue: "limits:2",
        },
        {
          say: "They see nothing run until the end. And teams wait for each other. That is called a blocking state.",
          cue: "limits:4",
        },
      ],
      stop: {
        question:
          "In a waterfall project, a wish was misunderstood in the first step. When does the customer notice?",
        choices: [
          "In the analysis, from the first screens",
          "Near the end, when it first runs",
          "In the design, before any code",
          "Never, because every step is checked",
        ],
        answer: 1,
        because:
          "The first thing that runs comes after the code. Then analysis, design and code all have to change, and this is very expensive.",
      },
    },
    {
      id: "vee",
      title: "The V model",
      lines: [
        {
          say: "Bend the waterfall upward at the code, and you get the V model.",
          text: "Bend the waterfall upward at the code, and you get the **V model**.",
          cue: "vee:left,code,right",
        },
        {
          say: "Every step on the left has its own test on the right, at the same height. The system test checks the requirements.",
          cue: "vee:top",
        },
        {
          say: "The integration test checks the architecture, and the unit test checks each module.",
          cue: "vee:mid,low",
        },
        {
          say: "So tests are planned while you design. It suits work that must be proven, such as a medical device. But a late change is still hard.",
          cue: "vee:pair,left",
        },
      ],
    },
    {
      id: "increment",
      title: "Slice by slice",
      lines: [
        {
          say: "Now cut the product into slices. Each slice gets a small waterfall of its own: analysis, design, code and test.",
          cue: "increments:one",
        },
        {
          say: "The first one is the core product. The customer can already work with it, and tells you what is missing.",
          text: "The first one is the **core product**. The customer can already work with it, and tells you what is missing.",
          cue: "increments:one",
        },
        {
          say: "Each new slice adds functions, and each one runs. At the start, few people are enough.",
          cue: "increments:two,three",
        },
        {
          say: "But plan the whole first, or later slices won't fit to the core.",
          cue: "increments",
        },
      ],
      stop: {
        question:
          "What does the customer get from the first increment of a shop system?",
        choices: [
          "A drawing of all its screens",
          "A list of all requirements",
          "A finished design for the whole shop",
          "A small shop that already sells",
        ],
        answer: 3,
        because:
          "Every increment is a working product. The first one is the core, with the most important functions only.",
      },
    },
    {
      id: "rad",
      title: "RAD, the fast one",
      lines: [
        {
          say: "RAD means rapid application development. It is a waterfall at high speed, because several teams work side by side.",
          text: "**RAD** means rapid application development. It is a waterfall at high speed, because several teams work side by side.",
          cue: "rad:teams",
        },
        {
          say: "Each team models the business, then the data, then the process. After that it builds with ready parts and tools.",
          cue: "phases:4",
        },
        {
          say: "At the end, the parts are joined, tested and handed over. All of it takes sixty to ninety days.",
          cue: "rad:join,time",
        },
        {
          say: "It needs clear wishes, many people, and a product that can be divided. For new technology and high risk it's a bad choice.",
          cue: "rad:teams",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Most questions tell a story, and you choose the model. So look for the clue first.",
          cue: "pick:4",
        },
        {
          say: "Name the model and draw it, with one sentence for each step.",
          cue: "write:3",
        },
        {
          say: "Say why it fits, with the words of the story. Then give two limits, even when nobody asks for them.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const teams = rand.of([3, 4, 5]);
    const build = rand.of([40, 50, 60]);
    const join = rand.of([15, 20, 25]);
    const [story, model] = rand.of([
      [
        "A ministry wants a program for its old, well known forms. Nothing in them will change, and all rules are written down.",
        "Waterfall",
      ],
      [
        "A firm sells a drawing program. This year it can draw, next year it shall also print in 3D, and the year after simulate.",
        "Incremental",
      ],
      [
        "Four teams with experience build a known kind of stock system. It splits into clear parts, and it's due in 80 days.",
        "RAD",
      ],
      [
        "A pump for a hospital needs software. The law wants a planned test against each step of the design.",
        "V model",
      ],
    ]);
    const others = ["Waterfall", "Incremental", "RAD", "V model"].filter(
      (one) => one !== model,
    );
    return [
      order(
        rand,
        "Put the steps of the linear sequential model in order.",
        ["Analysis", "Design", "Code", "Test", "Support"],
        "First what, then how, then the program, then the search for errors. Support lasts as long as the software is used.",
      ),
      choice(
        rand,
        `${story} Which model fits best?`,
        [model, ...others],
        {
          Waterfall:
            "Clear and fixed requirements are the one case where a single straight run is enough.",
          Incremental:
            "Each release works and adds functions. So each one is an increment.",
          RAD: "Clear wishes, a product that splits, enough people and less than 90 days: all that RAD asks for is there.",
          "V model":
            "The V puts a test beside each step of the design, and plans it at the same time.",
        }[model]!,
      ),
      number(
        `A system has ${teams} parts of the same size. One team needs ${build} days to model and build one part. Joining and testing all of them takes ${join} days. How many days does it take with RAD, with one team for each part?`,
        build + join,
        "days",
        `The teams work side by side, so only one part counts: $${build} + ${join} = ${build + join}$ days. One single team would need $${teams} \\times ${build} + ${join} = ${teams * build + join}$.`,
        0.5,
      ),
      sort(
        rand,
        "Waterfall or RAD?",
        {
          Waterfall: [
            "One team goes from step to step",
            rand.of([
              "The first version that runs comes at the very end",
              "Everything is delivered once, after a long time",
            ]),
          ],
          RAD: [
            "Parts are built side by side",
            "It depends on ready components and tools",
            rand.of([
              "It needs enough people for several teams",
              "It aims at 60 to 90 days",
            ]),
          ],
        },
        "RAD keeps the order of the waterfall in each team, but runs the teams at the same time and builds with ready parts.",
      ),
      choice(
        rand,
        ...rand.of<[string, string[], string]>([
          [
            "In the V model, which test belongs to the design of a single module?",
            ["Unit test", "System test", "Integration test", "Beta test"],
            "Both stand at the same height, just above the code. The integration test belongs to the architecture.",
          ],
          [
            "In the V model, what does the integration test check?",
            [
              "The architecture",
              "The requirements",
              "One single module",
              "The user manual",
            ],
            "Integration joins the modules, so it shows whether the architecture works. Requirements are checked by the system test.",
          ],
        ]),
      ),
      order(
        rand,
        "Put the phases of RAD in order.",
        [
          "Business modelling",
          "Data modelling",
          "Process modelling",
          "Application generation",
          "Testing and turnover",
        ],
        "First the flow of information, then the objects in it, then what is done with them. Only then something is built.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Describe the RAD model with a drawing. When should it not be used?",
      guide: [
        [
          1,
          "Rapid application development: an incremental, high-speed form of the linear sequential model, built from components in 60 to 90 days",
        ],
        [1, "The drawing: several teams side by side, joined at the end"],
        [
          2,
          "The five phases with a few words each: business, data and process modelling, application generation, testing and turnover",
        ],
        [
          1,
          "Not when people are few, when the system can't be divided, or when the technical risk is high",
        ],
      ],
      figure: { label: "Three RAD teams side by side.", draw: rad },
    }),
    (rand) => {
      const [product, first, next, last] = rand.of([
        [
          "a program for weather stations",
          "measuring and storing",
          "maps",
          "forecasts",
        ],
        [
          "a control program for greenhouses",
          "watering by the clock",
          "sensors for moisture",
          "control by phone",
        ],
      ]);
      return {
        ask: `A company sells ${product}. The first version offers ${first}. A year later come ${next}, and in the third year ${last}. Which process model fits? Explain it with a drawing, and give its limits.`,
        guide: [
          [
            1,
            `The incremental model, because each version works and adds functions: first ${first}, then ${next}, then ${last}`,
          ],
          [1, "The drawing: small waterfalls that start one after the other"],
          [
            1,
            "Each increment runs through analysis, design, code and test. The first one is the core product",
          ],
          [
            1,
            "What it brings: early use, feedback for the next version, few people at the start",
          ],
          [
            1,
            "Its limits: the whole must be planned early, or later parts don't fit. The total cost can be higher than with one single run",
          ],
        ],
        figure: {
          label: "Three increments, each a small waterfall.",
          draw: increments,
        },
      };
    },
  ],
  past: {
    test: [
      "fafcd36e-fab1-4e49-80a0-810de86fd4b4",
      "5ab3f597-04d4-477f-bff1-dc3c809a02c7",
    ],
    final: [
      "ae1243ec-c437-4d65-833b-9d58b2f9e11d",
      "fa1bb450-7bc6-43d9-a56f-23b80a6d13f7",
      "0c1ffe25-e58e-4766-a8a8-e3d30cb1348f",
      "2ef48ccb-24e3-4e3a-be42-2abb2134a157",
      "4f7952ad-0660-40ed-8f71-06502d3fb369",
      "b66b1d55-0ebb-43cf-92f9-f7e41965ce41",
    ],
  },
};
export default lesson;
