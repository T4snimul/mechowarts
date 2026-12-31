import { arrow, box, circle, path, text } from "@/lib/lessons/draw";
import { choice, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { factory } from "./parts-hum1127-b";

const twoWay = [
  box(6, 130, 236, 100, ["Society", "people, culture"], { part: "society" }),
  box(420, 130, 254, 100, ["Built form", "homes, streets"], {
    part: "form",
  }),
  arrow(250, 158, 412, 158, { part: "society", tone: "action" }),
  text(331, 128, "build", { part: "society", tone: "action" }),
  arrow(412, 204, 250, 204, { part: "form", tone: "action" }),
  text(331, 236, "shape", { part: "form", tone: "action" }),
];

const examples = [
  path(
    "M50 220v-70h130v70zM80 150q-14 -50 35 -72q49 22 35 72M115 78v-16M100 220v-30a15 15 0 0 1 30 0v30M24 220V96h14V220M24 96l7 -20l7 20M192 220V96h14V220M192 96l7 -20l7 20",
    { part: "mosque" },
  ),
  text(115, 256, "mosque", { part: "mosque" }),
  text(115, 296, "faith", { part: "mosque", small: true }),
  text(115, 328, "community", { part: "mosque", small: true }),
  factory(255, 220, 170, { part: "factory" }),
  text(340, 256, "factory", { part: "factory" }),
  text(340, 296, "work", { part: "factory", small: true }),
  text(340, 328, "class", { part: "factory", small: true }),
  // The openings of the parliament house in Dhaka: circles and triangles.
  path(
    "M472 220V112h188V220zM496 112V90h50V112M586 112V90h50V112M543 196l23 -50l23 50z",
    { part: "parliament" },
  ),
  circle(511, 170, 22, [], { part: "parliament" }),
  circle(621, 170, 22, [], { part: "parliament" }),
  text(566, 256, "parliament", { part: "parliament" }),
  text(566, 296, "power", { part: "parliament", small: true }),
  text(566, 328, "identity", { part: "parliament", small: true }),
];

const lesson: Lesson = {
  id: "sociology-architecture",
  course: "Hum 1127",
  title: "Sociology of architecture",
  topics: ["Sociology of architecture"],
  asked:
    "The question bank has no paper for this course, so this is kept short, at the depth of a 3 to 5 mark definition with examples.",
  recap: "write",
  stages: {
    twoway: {
      label:
        "Two boxes, society on the left and built form on the right. An arrow labelled build goes from society to built form, and an arrow labelled shape comes back.",
      draw: twoWay,
    },
    asks: {
      head: ["Question", "What it looks at"],
      rows: [
        ["Who builds, and who decides?", "power, money, the state"],
        ["Who uses the space?", "daily life, access, exclusion"],
        ["How does the plan shape contact?", "privacy, mixing, control"],
        ["What does the building say?", "identity, memory, values"],
      ],
    },
    examples: {
      label:
        "Three buildings in a row: a mosque with a dome for faith and community, a factory with a chimney for work and class, and the parliament house for power and identity.",
      draw: examples,
    },
    dhaka: {
      head: ["Place", "What it shows"],
      rows: [
        ["Apartment block", "nuclear family, dear land"],
        ["Slum", "shared space, insecure tenure"],
        ["Gated estate", "private services, exclusion"],
        ["Street", "public life, classes meet"],
      ],
    },
    write: {
      steps: [
        "Define the field: the two-way link between society and built form",
        "Show both directions: society makes buildings, buildings shape society",
        "Give two examples, one house or mosque and one city space",
        "Name the social effect: access, contact, separation or identity",
        "End with the point: design is never only a technical matter",
      ],
    },
  },
  scenes: [
    {
      id: "twoway",
      title: "Buildings and people",
      lines: [
        {
          say: "Look at a building. It is not only bricks and steel. It is also a way in which people live together.",
          cue: "twoway",
        },
        {
          say: "Society shapes architecture. Families, faith, work and the state decide what is built, and for whom.",
          cue: "twoway:society",
        },
        {
          say: "Architecture also shapes society. Walls, doors, streets and stairs decide who meets, who is seen and who is kept out.",
          cue: "twoway:form",
        },
        {
          say: "Sociology of architecture studies this two-way link between people and the built environment.",
          cue: "twoway:society,form",
        },
      ],
      stop: {
        question:
          "A new student hostel puts a shared kitchen and a common room between every two blocks. Which result fits the sociological view of architecture?",
        choices: [
          "The building costs more, so the design is only economic",
          "Residents from different years meet more often",
          "Residents become more isolated from each other",
          "The building has no effect on social life",
        ],
        answer: 1,
        because:
          "Layout shapes contact. Shared rooms bring people together, while separate doors keep them apart.",
      },
    },
    {
      id: "asks",
      title: "What it studies",
      lines: [
        {
          say: "The first question is who builds and who decides. A monument tells us who held power and what the state wished to remember.",
          cue: "asks:1",
        },
        {
          say: "The second is who uses a space, and who cannot. A ramp lets a wheelchair user enter. A high wall keeps poor families away.",
          cue: "asks:2",
        },
        {
          say: "The third is how the plan shapes contact. A long corridor makes chance meetings, and separate gates make separation.",
          cue: "asks:3",
        },
        {
          say: "And a building speaks. A language monument or a parliament house carries memory and identity.",
          cue: "asks:4",
        },
      ],
      stop: {
        question:
          "A city builds a flyover that cuts a poor neighbourhood off from a new shopping mall. Which question comes first in sociology of architecture?",
        choices: [
          "What mix of concrete is strongest?",
          "Who gains access, and who is left out?",
          "How many cars use the flyover at noon?",
          "How tall is the shopping mall?",
        ],
        answer: 1,
        because:
          "The flyover is a social arrangement as well as a road. It changes who can reach the mall, the jobs and the services.",
      },
    },
    {
      id: "examples",
      title: "Three buildings, three meanings",
      lines: [
        {
          say: "A mosque or a temple is more than a hall. It makes a community visible, and its design teaches what people hold sacred.",
          cue: "examples:mosque",
        },
        {
          say: "A factory is planned around production. Its gates, clocks and workrooms arrange the lives of owners and workers.",
          cue: "examples:factory",
        },
        {
          say: "A parliament or a national monument shows the power and history of the state. Its scale and place in the city send a message.",
          cue: "examples:parliament",
        },
        {
          say: "The same holds for a house. Its size and its rooms show how a family lives, and what the market lets it afford.",
          cue: "examples",
        },
      ],
    },
    {
      id: "dhaka",
      title: "Reading a city",
      lines: [
        {
          say: "In a crowded city like Dhaka, land is dear. Flats become smaller, and many families share one block and its stairs.",
          cue: "dhaka:1",
        },
        {
          say: "Slums grow on empty or risky land, because poor families cannot pay rent elsewhere. Shared taps and narrow lanes shape daily life.",
          cue: "dhaka:2",
        },
        {
          say: "Gated estates offer private water, guards and parks. They also keep the rich apart from the street outside.",
          cue: "dhaka:3",
        },
        {
          say: "The street itself is public space. Vendors, rickshaws and pedestrians bring different classes face to face.",
          cue: "dhaka:4",
        },
      ],
      stop: {
        question:
          "Two housing areas stand side by side. One has guarded gates and private parks. The other has shared taps and narrow lanes. What does this contrast best show?",
        choices: [
          "Architecture has no link with class",
          "Built space can express and deepen inequality",
          "Both areas have the same access to services",
          "Only climate decides the size of a house",
        ],
        answer: 1,
        because:
          "Walls, gates and services divide people and their chances in life. The built environment shows and also widens class differences.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Start with a clear definition: the study of how society and the built environment shape each other.",
          cue: "write:1",
        },
        {
          say: "Then show both directions. Give one example of people shaping a building, and one of a building shaping people.",
          cue: "write:2",
        },
        {
          say: "Choose examples you know: a courtyard house, a mosque, a factory, a gated estate or a city street.",
          cue: "write:3",
        },
        {
          say: "End with the social effect: access, contact, separation or identity. This earns the last marks.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => [
    choice(
      rand,
      "Which pair best states the central idea of sociology of architecture?",
      [
        "Society shapes buildings, and buildings shape social life",
        "Buildings show only the taste of the architect",
        "Architecture belongs only to structural engineering",
        "Social life is fixed by climate, never by buildings",
      ],
      "The field studies a two-way relation: people build for their needs, and the result then shapes how they live.",
    ),
    choice(
      rand,
      "A ramp is added at a college entrance so that wheelchair users can enter. Which social value does this mainly express?",
      [
        "Access and inclusion",
        "Profit and competition",
        "Secrecy and control",
        "Tradition and rank",
      ],
      "A ramp changes who can take part in college life, so it carries the value of access and inclusion.",
    ),
    choice(
      rand,
      "An office removes private cabins and gives all staff one open floor and one canteen. Which sociological question is most direct?",
      [
        "How does this layout change contact between managers and workers?",
        "How much paint is needed for the office walls?",
        "Which brand of computer is fastest for the staff?",
        "How many visitors can park in front of the office?",
      ],
      "Open space changes who meets whom and how visible each person is, which is a direct social effect of the plan.",
    ),
    sort(
      rand,
      "Does society shape the building, or does the building shape society?",
      {
        "Society shapes architecture": [
          "Rising land prices make new flats smaller",
          "The state builds a monument to the language movement",
          "A growing middle class builds more flats",
        ],
        "Architecture shapes society": [
          "A long corridor brings chance meetings",
          "A high wall keeps a poor area out",
          "A ramp lets wheelchair users enter",
        ],
      },
      "One side is how social needs and power decide what is built. The other is how the finished space changes daily social life.",
    ),
    order(
      rand,
      "In the order a short answer should take them, arrange the steps for analysing one building sociologically.",
      [
        "Name the building and who uses it",
        "Describe its layout, gates and shared spaces",
        "Ask who gains access and who is left out",
        "Explain the effect on contact, identity or inequality",
      ],
      "You begin with the users and the plan, then ask about access, and finish with the social effect.",
    ),
    choice(
      rand,
      "Which of these is a sociological question about architecture, not a technical one?",
      [
        "How does a wall decide who belongs inside?",
        "How thick must the wall be to carry the roof?",
        "Which cement sets fastest in humid weather?",
        "How many bricks are needed for one wall?",
      ],
      "Technical questions ask how to make the wall stand. Sociology asks what the wall does to the people on its two sides.",
    ),
  ],
  written: [
    () => ({
      ask: "Define sociology of architecture. Explain with two examples how buildings both reflect and shape society.",
      guide: [
        [
          1,
          "Definition: the study of the two-way relation between society and the built environment",
        ],
        [
          1,
          "Buildings reflect society: needs, culture, economy, power and identity decide what is built",
        ],
        [
          1,
          "Buildings shape society: layout and access affect contact, privacy, inclusion and separation",
        ],
        [
          1,
          "One example of society shaping a building, such as a factory or a national monument",
        ],
        [
          1,
          "One example of a building shaping social life, such as a corridor, a ramp or a gated wall",
        ],
      ],
    }),
    () => ({
      ask: "What questions does a sociologist ask about a new housing project? Explain access, contact and identity with one example each.",
      guide: [
        [
          1,
          "Who the housing is for, who paid for it and who decided the design",
        ],
        [1, "Access: who can enter and use the flats, and who is left out"],
        [1, "Contact: how stairs, yards and common rooms change who meets"],
        [
          1,
          "Identity: what the design says about the residents and their place in society",
        ],
      ],
    }),
  ],
  past: { test: [], final: [] },
};
export default lesson;
