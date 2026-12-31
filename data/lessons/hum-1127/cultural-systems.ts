import {
  arrow,
  box,
  circle,
  graph,
  path,
  placeIn,
  text,
  type Draw,
  type Graph,
} from "@/lib/lessons/draw";
import { choice, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";

/** Small rings joined to one in their middle. */
const cluster = (
  x: number,
  y: number,
  far: number,
  r: number,
  part: string,
  tone?: "action",
): Draw => {
  const around = [0, 1, 2, 3, 4].map((i) => {
    const angle = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
    return [Math.cos(angle), Math.sin(angle)] as const;
  });
  return [
    circle(x, y, r, [], { part, tone }),
    around.map(([c, s]) => [
      path(
        `M${x + c * r} ${y + s * r}L${x + c * (far - r)} ${y + s * (far - r)}`,
        { part, tone },
      ),
      circle(x + c * far, y + s * far, r, [], { part, tone }),
    ]),
  ];
};
const joined: Draw = [
  circle(80, 180, 14, [], { part: "trait", tone: "action" }),
  text(80, 300, "trait", { part: "trait" }),
  text(80, 340, "a net", { part: "trait", small: true, tone: "action" }),
  arrow(115, 180, 165, 180, { part: "complex" }),
  cluster(250, 185, 58, 14, "complex", "action"),
  text(250, 300, "complex", { part: "complex" }),
  text(250, 340, "fishing", { part: "complex", small: true, tone: "action" }),
  arrow(330, 180, 380, 180, { part: "pattern" }),
  circle(530, 180, 24, [], { part: "pattern" }),
  [0, 1, 2, 3, 4].map((i) => {
    const angle = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
    const x = 530 + 96 * Math.cos(angle);
    const y = 180 + 96 * Math.sin(angle);
    return [
      cluster(x, y, 24, 6, "pattern", i ? undefined : "action"),
      path(
        `M${530 + 24 * Math.cos(angle)} ${180 + 24 * Math.sin(angle)}L${530 + 62 * Math.cos(angle)} ${180 + 62 * Math.sin(angle)}`,
        { part: "pattern" },
      ),
    ];
  }),
  text(530, 324, "pattern", { part: "pattern" }),
  text(530, 362, "life by the river", {
    part: "pattern",
    small: true,
    tone: "action",
  }),
];

const layers: Draw = [
  box(20, 30, 330, 84, "ideas", { part: "ideas" }),
  box(20, 168, 330, 84, "social relations", { part: "social" }),
  box(20, 306, 330, 84, "technology", { part: "tools", tone: "action" }),
  arrow(185, 303, 185, 256, { part: "tools", tone: "action" }),
  arrow(185, 165, 185, 118, { part: "social" }),
  text(374, 56, "beliefs, art,", { part: "ideas", at: "start" }),
  text(374, 90, "science", { part: "ideas", at: "start" }),
  text(374, 194, "family, law,", { part: "social", at: "start" }),
  text(374, 228, "work, politics", { part: "social", at: "start" }),
  text(374, 332, "tools, energy", {
    part: "tools",
    tone: "action",
    at: "start",
  }),
  text(374, 366, "a deep tube-well", {
    part: "tools",
    tone: "action",
    at: "start",
  }),
];

const plot: Graph = { at: [60, 60, 500, 290], x: [0, 40], y: [0, 1.15] };
const at = placeIn(plot);
const rise = (middle: number) => (t: number) =>
  1 / (1 + Math.exp(-(t - middle) / 2.6));
const [ax, ay] = at(11, 0.5);
const [bx] = at(26, 0.5);
const lagDraw: Draw = [
  graph({
    ...plot,
    xName: "years",
    curves: [
      { f: rise(11), part: "things", tone: "action", to: 38 },
      { f: rise(26), part: "rules", to: 38 },
    ],
  }),
  text(150, 88, "things", { part: "things", tone: "action" }),
  text(484, 220, "rules, habits", { part: "rules", at: "start" }),
  path(`M${ax} ${ay}H${bx}`, { part: "lag", dashed: true }),
  arrow(ax + 40, ay, bx - 2, ay, { part: "lag" }),
  arrow(ax + 40, ay, ax + 2, ay, { part: "lag" }),
  text((ax + bx) / 2, ay - 30, "lag", { part: "lag" }),
];

const lesson: Lesson = {
  id: "cultural-systems",
  course: "Hum 1127",
  title: "Cultural systems, their parts and cultural lag",
  topics: ["Cultural systems and sub-systems", "Lag"],
  asked:
    "The question bank has no paper of this course yet, so this goes as deep as a question of 5 marks: the parts of a cultural system, and cultural lag with examples.",
  recap: "write",
  stages: {
    joined: {
      label:
        "Three pictures from left to right. One ring is a trait, a fishing net. Six joined rings are a complex, fishing. Many complexes joined together are a pattern, life by the river.",
      draw: joined,
    },
    layers: {
      label:
        "Three layers of a cultural system. Technology is at the bottom, social relations are in the middle, and ideas are on top. Arrows lead upwards from each layer to the next.",
      draw: layers,
    },
    subs: {
      head: ["Inside a culture", "Meaning", "Example"],
      rows: [
        ["Sub-culture", "own ways, same main values", "tea garden workers"],
        ["Counterculture", "against the main values", "a criminal gang"],
      ],
    },
    lag: {
      label:
        "Two curves over the years. The curve of things rises first. The curve of rules and habits rises many years later. The distance between them is the lag.",
      draw: lagDraw,
    },
    cases: {
      head: ["The thing came", "What was late"],
      rows: [
        ["Machines in factories", "pay for injured workers"],
        ["Motorcycles", "helmets, safe driving"],
        ["Social media", "privacy laws, manners"],
        ["Battery rickshaws", "safety rules, licences"],
      ],
    },
    cure: {
      points: [
        "Ask about effects before a thing is sold",
        "Make rules early, and review them",
        "Teach people how to use it well",
        "Let engineers and lawmakers talk to each other",
      ],
    },
    write: {
      steps: [
        "Cultural system: traits joined into complexes and patterns",
        "Sub-systems after White: technology, social relations, ideas",
        "Lag: rules and habits change later than things. Ogburn, 1922",
        "Draw the two curves, and mark the distance",
        "Two examples, the problem each one causes, and a way to shorten it",
      ],
    },
  },
  scenes: [
    {
      id: "system",
      title: "Parts that hang together",
      lines: [
        {
          say: "The smallest piece of a culture is a trait: one object, one act or one idea. A fishing net is a trait.",
          cue: "joined:trait",
        },
        {
          say: "A net needs a boat, a market, a season and some songs. Traits that belong together are a complex.",
          cue: "joined:trait,complex",
        },
        {
          say: "Many complexes together make the pattern of a whole people, such as life by the river.",
          cue: "joined:complex,pattern",
        },
        {
          say: "That is why we call culture a system. Change one part, and the others feel it.",
          cue: "joined",
        },
      ],
      stop: {
        question:
          "Rice farming has the plough, the seedbed, the harvest feast and rules about sharing water. What is it in a cultural system?",
        choices: [
          "A culture trait",
          "A culture complex",
          "A counterculture",
          "A cultural lag",
        ],
        answer: 1,
        because:
          "Many traits belong together around one activity, so it is a complex. The plough alone would be a trait.",
      },
    },
    {
      id: "layers",
      title: "Three sub-systems",
      lines: [
        {
          say: "Leslie White saw three layers in each culture. At the bottom is technology: tools, and the energy that people can use.",
          cue: "layers:tools",
        },
        {
          say: "On it rest social relations: family, law, work and politics. On top are ideas, such as beliefs, art and science.",
          cue: "layers:social,ideas",
        },
        {
          say: "Take a deep tube-well in a dry field. Farmers must now share water, so they form a group with rules.",
          cue: "layers:tools,social",
        },
        {
          say: "Later their ideas change too. Water is no longer luck from the sky. It is something that one can plan.",
          cue: "layers:social,ideas",
        },
        {
          say: "White held that technology drives the rest. Many disagree, because ideas can also change technology.",
          cue: "layers",
        },
      ],
    },
    {
      id: "subs",
      title: "Cultures inside a culture",
      lines: [
        {
          say: "A large culture also holds smaller ones. A sub-culture has its own ways, but accepts the main values.",
          cue: "subs:1",
        },
        {
          say: "A counterculture turns against the main values themselves.",
          cue: "subs:2",
        },
      ],
      stop: {
        question:
          "Students of a campus have their own slang, jokes and songs, and still respect the law and their families. What is this?",
        choices: [
          "A counterculture",
          "A culture trait",
          "A sub-culture",
          "Ethnocentrism",
        ],
        answer: 2,
        because:
          "They have ways of their own but share the values of the large society. A counterculture would reject those values.",
      },
    },
    {
      id: "lag",
      title: "Cultural lag",
      lines: [
        {
          say: "Not all parts change at the same speed. A new thing spreads fast, because it is useful and we can buy it.",
          cue: "lag:things",
        },
        {
          say: "Rules, habits and values follow later. People have to learn, to argue and to agree.",
          cue: "lag:rules",
        },
        {
          say: "The time between is the cultural lag. William Ogburn gave it this name in nineteen twenty-two.",
          text: "The time between is the cultural lag. William Ogburn gave it this name in 1922.",
          cue: "lag:lag,things,rules",
        },
        {
          say: "His own example was the factory. Machines hurt workers for many years before a law made owners pay for it.",
          cue: "cases:1",
        },
        {
          say: "Today we see it with motorcycles without helmets, and with social media before there were laws on privacy.",
          cue: "cases:4",
        },
        {
          say: "The lag never disappears. We can shorten it, if we think about the effects early, teach people and write rules in time.",
          cue: "cure:4",
        },
      ],
      stop: {
        question: "Which case is a cultural lag?",
        choices: [
          "Drones are everywhere, but there is no rule on filming neighbours",
          "A village has its own songs, which the next village does not know",
          "A company sells fewer phones, because the price went up",
          "A student prefers tea, and her brother prefers coffee",
        ],
        answer: 0,
        because:
          "The thing has come, and the rule for it has not. The other cases have no thing that runs ahead of its rules.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "For the system, go from trait to complex to pattern, and name the three sub-systems of White.",
          cue: "write:2",
        },
        {
          say: "For lag, define it with Ogburn, and draw two curves with the distance between them.",
          cue: "write:4",
        },
        {
          say: "Then two examples. For each, say what came first, what was late, and which problem that made.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => [
    order(
      rand,
      "Put these in order, from the smallest part of a culture to the largest.",
      [
        "Culture trait: a cricket bat",
        "Culture complex: the game with its rules, clubs and fans",
        "Culture pattern: the way of life of a whole people",
      ],
      "Traits join to a complex, and complexes join to a pattern.",
    ),
    sort(
      rand,
      "To which sub-system of White does it belong?",
      {
        Technology: ["Solar panels", "A power tiller"],
        "Social relations": ["The courts", "Marriage rules"],
        Ideas: ["Poetry", "A belief about the origin of the world"],
      },
      "Tools and energy are technology. How people are organised is the social layer. What they think and feel is the layer of ideas.",
    ),
    choice(
      rand,
      "According to Ogburn, what usually changes first?",
      [
        "Material culture, such as machines",
        "Non-material culture, such as values",
        "Both of them, always at the same speed",
        "Religion, and after it the technology",
      ],
      "Ogburn saw inventions run ahead, while laws, habits and values have to adapt to them.",
    ),
    order(
      rand,
      "Put the steps of a cultural lag in order.",
      [
        "A new device is invented",
        "Many people buy and use it",
        "Problems appear that no rule covers",
        "The public asks for rules",
        "Laws and habits fit the device again",
      ],
      "The lag is the time between the wide use of the thing and the rules that fit it.",
    ),
    choice(
      rand,
      rand.of([
        "Banking by phone spreads fast. Many users do not yet know that a PIN must be kept secret, and lose money. What is the best name for it?",
        "Factories use robots, but the safety training is still from the time before robots. What is the best name for it?",
        "Everyone has a smartphone, but schools still have no idea how to deal with it in class. What is the best name for it?",
      ]),
      ["Cultural lag", "Counterculture", "Culture complex", "Ethnocentrism"],
      "The thing is already in use, and the habits or rules that it needs are still missing.",
    ),
    sort(
      rand,
      "In each pair, one side runs ahead and the other lags. Which is it?",
      {
        "Runs ahead": [
          "Cars that drive themselves",
          "Programs that write essays",
          "Online shops",
        ],
        Lags: [
          "The law on who pays after a crash",
          "Exam rules about such programs",
          "Laws to protect online buyers",
        ],
      },
      "The invention is there first. The law or the rule that fits it comes later.",
    ),
  ],
  written: [
    () => ({
      ask: "What is cultural lag? Explain it with a drawing and with two examples from Bangladesh. How can it be reduced?",
      figure: {
        label:
          "The curve of things rises first, the curve of rules and habits later. The distance between them is the lag.",
        draw: lagDraw,
      },
      guide: [
        [
          2,
          "Definition: non-material culture (rules, habits, values) changes later than material culture. Ogburn, 1922",
        ],
        [1, "Drawing: two rising curves, with the lag as the distance in time"],
        [
          2,
          "Two examples, each with the thing, the late rule and the problem, such as motorcycles and helmets",
        ],
        [
          2,
          "Reducing it: study the effects early, make rules in time, teach the users",
        ],
      ],
    }),
    () => ({
      ask: "Explain culture as a system. Use the words trait, complex, pattern and sub-culture, and describe the three sub-systems of Leslie White.",
      guide: [
        [1, "A system: its parts depend on each other"],
        [
          2,
          "Trait, complex and pattern, with one example that runs through all three",
        ],
        [
          2,
          "White: technology at the base, social relations on it, ideas on top",
        ],
        [1, "Sub-culture: own ways, but the main values are shared"],
      ],
    }),
  ],
  past: { test: [], final: [] },
};
export default lesson;
