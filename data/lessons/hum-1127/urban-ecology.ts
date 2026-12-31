import { circle, dot, line, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { house, tidy, tower } from "./parts-hum1127-b";

const zone = (r: number, n: number, name: string, tone?: "action"): Draw => {
  const part = `z${n}`;
  return [
    circle(205, 206, r, [], { part, tone }),
    text(205, n === 1 ? 206 : 206 - r + 20, String(n), { part, tone }),
    text(428, 46 + (n - 1) * 80, `${n} ${name}`, {
      part,
      tone,
      small: true,
      at: "start",
    }),
  ];
};
const burgess: Draw = [
  zone(198, 5, "commuters"),
  zone(159, 4, "better homes"),
  zone(120, 3, "workers"),
  zone(81, 2, "transition", "action"),
  zone(42, 1, "business"),
];

const wedge = (from: number, to: number, r: number, part: string): Draw => {
  const at = (deg: number) => {
    const a = (deg * Math.PI) / 180;
    return `${170 + r * Math.cos(a)} ${190 + r * Math.sin(a)}`;
  };
  return path(
    `M170 190L${at(from)}A${r} ${r} 0 ${to - from > 180 ? 1 : 0} 1 ${at(to)}z`,
    { part },
  );
};
const others: Draw = [
  wedge(-60, 0, 150, "sector"),
  wedge(0, 100, 150, "sector"),
  wedge(100, 180, 150, "sector"),
  wedge(180, 300, 150, "sector"),
  circle(170, 190, 34, [], { part: "sector", tone: "action" }),
  text(170, 380, "sectors, 1939", { part: "sector" }),
  path(
    "M380 200Q370 70 500 50Q640 40 660 170Q672 330 520 340Q390 340 380 200z",
    { part: "nuclei" },
  ),
  (
    [
      [450, 150],
      [580, 200],
      [500, 270],
    ] as const
  ).map(([x, y]) => [
    circle(x, y, 26, [], { part: "nuclei", tone: "action" }),
    dot(x, y, { part: "nuclei", tone: "action" }),
  ]),
  path("M471 166L558 186M568 224L516 250M458 176L490 246", {
    part: "nuclei",
    dashed: true,
  }),
  text(520, 380, "many centres, 1945", { part: "nuclei" }),
];

const invade: Draw = [
  line(10, 300, 670, 300),
  house(34, 300, 60, 44, { part: "before" }),
  house(130, 300, 60, 44, { part: "before" }),
  text(110, 344, "homes", { part: "before" }),
  house(262, 300, 60, 44, { part: "invasion" }),
  tower(352, 300, 66, 120, 4, { part: "invasion", tone: "action" }),
  text(340, 344, "invasion", { part: "invasion", tone: "action" }),
  tower(496, 300, 62, 190, 6, { part: "succession", tone: "action" }),
  tower(582, 300, 62, 140, 5, { part: "succession", tone: "action" }),
  text(570, 344, "succession", { part: "succession", tone: "action" }),
  text(385, 146, "clinic", { part: "invasion", tone: "action" }),
  text(570, 76, "offices", { part: "succession", tone: "action" }),
];

const lesson: Lesson = {
  id: "urban-ecology",
  course: "Hum 1127",
  title: "Urban culture and the ecology of the city",
  topics: ["Urban culture", "Ecology"],
  asked:
    "The question bank has no paper of this course yet, so this goes as deep as a question of 5 marks: life in a city, and the zones of a city with a drawing.",
  recap: "write",
  stages: {
    wirth: {
      head: ["Cause", "What it does to people"],
      rows: [
        ["Many people", "you know few of them, and most only by their job"],
        ["Living densely", "competition, noise, but also tolerance"],
        ["Very different people", "old customs lose their hold"],
      ],
    },
    culture: {
      head: ["", "Village", "City"],
      rows: [
        ["Ties", "kin, neighbours", "work, clubs"],
        ["Control", "what people say", "police, law"],
        ["Work", "mostly farming", "many kinds"],
        ["Pace", "the season", "the clock"],
      ],
    },
    burgess: {
      label:
        "Five rings of a city. In the centre is business, then the zone of transition, the homes of workers, better homes, and the ring of commuters.",
      draw: burgess,
    },
    others: {
      label:
        "Two other models. On the left a city cut into sectors like slices of a cake, after Hoyt. On the right a city with several centres joined by roads, after Harris and Ullman.",
      draw: others,
    },
    invade: {
      label:
        "A street in three stages. First there are only homes. Then a clinic comes among them, which is invasion. At last offices stand where all the homes were, which is succession.",
      draw: invade,
    },
    process: {
      points: [
        "Concentration: people crowd into one place",
        "Centralization: business gathers in the centre",
        "Segregation: groups live apart, rich from poor",
        "Invasion: a new use enters an area",
        "Succession: the new use has taken it over",
      ],
    },
    env: {
      points: [
        "Filled wetlands: rain has nowhere to go",
        "Concrete and few trees: hotter nights",
        "Traffic and brick kilns: dirty air",
        "Waste in rivers such as the Buriganga",
      ],
    },
    write: {
      steps: [
        "Urban culture after Wirth, 1938: size, density, difference",
        "City life: loose ties, formal control, many jobs",
        "Human ecology: how people share out the space of a city",
        "Draw the five rings of Burgess, 1925, then name the two others",
        "Processes, above all invasion and succession, with a street you know",
      ],
    },
  },
  scenes: [
    {
      id: "culture",
      title: "Life in a city",
      lines: [
        {
          say: "In a village you know the driver, his father and his field. In a city you only know that he drives the bus.",
          cue: "culture:1",
        },
        {
          say: "Louis Wirth called this urbanism as a way of life, in nineteen thirty-eight. He found three causes.",
          text: "Louis Wirth called this urbanism as a way of life, in 1938. He found three causes.",
          cue: "wirth",
        },
        {
          say: "There are too many people to know them all, they live close together, and they are very different.",
          cue: "wirth:3",
        },
        {
          say: "So ties are loose, and police and law do the work that neighbours do in a village. But you are also more free.",
          cue: "culture:2",
        },
        {
          say: "Work has many kinds, and the clock decides the day.",
          cue: "culture:4",
        },
      ],
      stop: {
        question: "What are Wirth's three causes of the urban way of life?",
        say: "What are the three causes that Wirth gave for the urban way of life?",
        choices: [
          "Money, machines and media",
          "Family, faith and farming",
          "Size, density and difference of people",
          "Centre, transition and suburb",
        ],
        answer: 2,
        because:
          "Many people, close together, and unlike each other. The rest of city life follows from these three.",
      },
    },
    {
      id: "rings",
      title: "The rings of a city",
      lines: [
        {
          say: "Ecology studies how living things share a space. Human ecology asks the same about people in a city.",
          cue: "burgess",
        },
        {
          say: "Ernest Burgess drew five rings, from the city of Chicago. In the centre is business, where land costs most.",
          text: "Ernest Burgess drew five rings in 1925, from the city of Chicago. In the centre is business, where land costs most.",
          cue: "burgess:z1",
        },
        {
          say: "Around it lies the zone of transition. Old houses wait for new offices, so rents are low and newcomers live there.",
          cue: "burgess:z2",
        },
        {
          say: "Then come the homes of workers, then better homes, and outside live those who travel in every day.",
          cue: "burgess:z3,z4,z5",
        },
      ],
      stop: {
        question:
          "An area near the centre has old houses with many tenants, workshops, and owners who wait to sell to a bank. Which ring is it?",
        choices: [
          "The zone of transition",
          "The business centre",
          "The ring of commuters",
          "The zone of better homes",
        ],
        answer: 0,
        because:
          "It lies beside the centre and is changing its use. The owners do not repair, because they expect to sell.",
      },
    },
    {
      id: "others",
      title: "Two other models",
      lines: [
        {
          say: "Homer Hoyt saw slices and not rings. An area grows outwards along a railway or a main road.",
          cue: "others:sector",
        },
        {
          say: "Harris and Ullman saw cities with several centres. Dhaka looks like this: Motijheel, Karwan Bazar and Gulshan all have offices.",
          cue: "others:nuclei",
        },
        {
          say: "No real city fits one model fully. Use them as three pairs of glasses.",
          cue: "others",
        },
      ],
    },
    {
      id: "process",
      title: "How an area changes",
      lines: [
        {
          say: "Take a quiet street with homes. Then a clinic opens in one house. A new use has come in: that is invasion.",
          cue: "invade:before,invasion",
        },
        {
          say: "Rents rise, families leave and offices follow. When the new use has taken over, we speak of succession.",
          cue: "invade:succession",
        },
        {
          say: "Three more words describe a city: concentration, centralization, and segregation, when rich and poor live apart.",
          cue: "process:3",
        },
        {
          say: "Ecology also means nature. When a city fills its wetlands and cuts its trees, it gets floods and hot nights.",
          cue: "env:4",
        },
      ],
      stop: {
        question:
          "In a street of homes, the first two houses are now a coaching centre and a restaurant. The families still live in the others. What is this?",
        choices: ["Succession", "Invasion", "Centralization", "Concentration"],
        answer: 1,
        because:
          "The new use has entered, but it has not taken over. It would be succession when nearly all the homes are gone.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "For urban culture, give the three causes of Wirth, and then what they do to ties, control and work.",
          cue: "write:2",
        },
        {
          say: "For ecology, draw the five rings and write the name beside each. A clear drawing is easy to mark.",
          cue: "burgess",
        },
        {
          say: "Add sectors and many centres in one line each, and end with invasion and succession in a street that you know.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const people = rand.of([24, 36, 45, 60]);
    const area = rand.of([1.5, 2, 3]);
    const towns = rand.of([36, 45, 54]);
    const all = rand.of([150, 180]);
    return [
      order(
        rand,
        "Put the rings of Burgess in order, from the centre outwards.",
        [
          "Central business district",
          "Zone of transition",
          "Homes of workers",
          "Better homes",
          "Commuters' zone",
        ],
        "Land is dearest in the centre, so business stands there. People with more money can afford to live farther out and to travel.",
      ),
      sort(
        rand,
        "More typical of a village or of a city?",
        {
          Village: [
            "Everybody knows your grandfather",
            "The harvest decides the calendar",
            "Gossip punishes bad behaviour",
          ],
          City: [
            "You know people only by their job",
            "Many faiths and dialects in one street",
            "The clock decides the day",
          ],
        },
        "Wirth: size, density and difference make ties in a city short and tied to one role.",
      ),
      number(
        `A ward of ${area} square kilometres has ${people} thousand people. What is its density, in thousand people per square kilometre?`,
        tidy(people / area),
        "thousand per km²",
        `$${people}/${area} = ${tidy(people / area)}$ thousand people on each square kilometre.`,
      ),
      number(
        `A country has ${all} million people, and ${towns} million of them live in towns. What is its level of urbanization, in percent?`,
        tidy((100 * towns) / all),
        "%",
        `The level of urbanization is the share of people who live in towns: $${towns}/${all} \\times 100 = ${tidy((100 * towns) / all)}\\%$.`,
      ),
      choice(
        rand,
        "Rich flats stand on one side of a lake, and a slum on the other. Which ecological process shows here?",
        ["Segregation", "Succession", "Centralization", "Invasion"],
        "Groups live apart although they are close on the map. Invasion and succession are about an area that changes its use.",
      ),
      choice(
        rand,
        "Factories stand in a long strip along the railway, and the homes of their workers beside it, from the centre to the edge. Which model fits best?",
        [
          "The sectors of Hoyt",
          "The rings of Burgess",
          "The many centres of Harris and Ullman",
          "The zone of transition",
        ],
        "A strip from the centre to the edge is a slice. Rings would have the same use all around the centre.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Explain the concentric zone model of a city with a drawing. Name two other models, and say which one fits Dhaka best and why.",
      figure: {
        label:
          "Five rings: business, transition, workers, better homes, commuters.",
        draw: burgess,
      },
      guide: [
        [2, "Drawing: five rings with their names in the right order"],
        [
          2,
          "What each ring is, with the zone of transition explained. Burgess, 1925",
        ],
        [
          1,
          "Hoyt, 1939: sectors along roads and railways. Harris and Ullman, 1945: several centres",
        ],
        [
          2,
          "Dhaka has several centres, such as Motijheel, Karwan Bazar and Gulshan, so the last model fits best",
        ],
      ],
    }),
    () => ({
      ask: "What did Louis Wirth mean by urbanism as a way of life? Compare city and village in three points.",
      guide: [
        [
          2,
          "Three causes: a large number of people, high density, great differences between them. Wirth, 1938",
        ],
        [
          2,
          "Effects: short ties that rest on one role, formal control, more freedom, more loneliness",
        ],
        [3, "Three points of comparison, such as ties, control and work"],
      ],
    }),
  ],
  past: { test: [], final: [] },
};
export default lesson;
