import {
  arrow,
  box,
  path,
  text,
  type Draw,
  type Look,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { cut, edge, hatch, rect, tag } from "./parts";

/** Where the tracks lie, as shares of the width of the board. */
const tracks = [
  [0.1, 0.28],
  [0.41, 0.57],
  [0.72, 0.92],
];
/** The gaps between them. */
const gaps = [
  [0, 0.1],
  [0.28, 0.41],
  [0.57, 0.72],
  [0.92, 1],
];

const names = ["clad", "coat", "light", "develop", "etch", "strip"] as const;
type State = (typeof names)[number];

/**
 * The board, cut through, after a step. The top of its plate lies at `y`, and
 * `k` makes all layers thinner. `only` gives every layer one name.
 */
function board(
  state: State,
  [x, y, w]: [number, number, number],
  k = 1.25,
  only?: string,
): Draw {
  const step = names.indexOf(state);
  const look = (part: string, more: Look = {}): Look => ({
    part: only ?? part,
    ...more,
  });
  const [copper, resist] = [28 * k, 28 * k];
  const block = ([from, to]: number[], top: number, high: number, more: Look) =>
    path(
      `M${x + from * w} ${top}H${x + to * w}V${top + high}H${x + from * w}z`,
      {
        ...more,
        fill: true,
      },
    );
  const [low, high] = [y - copper, y - copper - resist];
  // The etchant also eats sideways, most at the top.
  const track = ([from, to]: number[]) => {
    const [a, b, bite] = [x + from * w, x + to * w, 9 * k];
    return path(
      `M${a} ${y}Q${a + 3 * k} ${low + 8 * k} ${a + bite} ${low}H${b - bite}Q${b - 3 * k} ${low + 8 * k} ${b} ${y}z`,
      { ...look("copper tracks", { tone: "action" }), fill: true },
    );
  };
  const film = high - 34 * k;
  return [
    cut([rect(x, y, w, 80 * k)], { ...look("base"), gap: 20 * Math.sqrt(k) }),
    step < 4
      ? block([0, 1], low, copper, look("copper", { tone: "action" }))
      : tracks.map(track),
    step >= 4
      ? gaps.map(([from, to]) =>
          path(`M${x + from * w} ${low}H${x + to * w}`, {
            ...look("gone"),
            dashed: true,
          }),
        )
      : [],
    step === 1
      ? edge([rect(x, high, w, resist)], look("resist"))
      : step === 2
        ? edge([rect(x, high, w, resist)], look("soft"))
        : [],
    step >= 2 && step < 5
      ? tracks.map((one) =>
          block(one, high, resist, look("hard", { tone: "soft" })),
        )
      : [],
    step === 2
      ? [
          edge([rect(x, film, w, 14 * k)], look("film")),
          gaps.map((one) => block(one, film, 14 * k, look("film"))),
          tracks.map(([from, to]) => {
            const at = x + ((from + to) / 2) * w;
            return arrow(at, film - 48 * k, at, high - 4, {
              ...look("uv", { tone: "action" }),
            });
          }),
          gaps.slice(1, 3).map(([from, to]) => {
            const at = x + ((from + to) / 2) * w;
            return path(
              `M${at} ${film - 48 * k}V${film - 5}`,
              look("uv", { tone: "action" }),
            );
          }),
        ]
      : [],
  ];
}

const place: [number, number, number] = [30, 250, 410];
const name = (y: number, words: string, part: string, look: Look = {}) =>
  text(462, y, words, { part, at: "start", ...look });
const base = name(300, "glass, epoxy", "base");
const copper = name(232, "copper", "copper", { tone: "action" });

const clad: Draw = [board("clad", place), base, copper];
const coat: Draw = [
  board("coat", place),
  base,
  copper,
  name(193, "photoresist", "resist"),
];
const expose: Draw = [
  board("light", place),
  base,
  copper,
  name(194, "hard resist", "hard"),
  name(148, "film", "film"),
  name(102, "UV light", "uv", { tone: "action" }),
];
const develop: Draw = [
  board("develop", place),
  base,
  copper,
  name(194, "hard resist", "hard"),
];
const etch: Draw = [
  board("etch", place),
  base,
  name(232, "copper", "copper tracks", { tone: "action" }),
  name(194, "hard resist", "hard"),
  [0.345, 0.645].map((at) =>
    arrow(30 + at * 410, 120, 30 + at * 410, 240, { part: "gone" }),
  ),
  text(232, 92, "etchant", { part: "gone" }),
];
const strip: Draw = [
  board("strip", place),
  base,
  name(232, "tracks", "tracks", { tone: "action" }),
];

/** All six steps on one sheet, to draw in an exam. */
const words = ["copper", "resist", "light", "develop", "etch", "strip"];
const six: Draw = names.map((state, i) => {
  const [x, y] = [12 + (i % 3) * 228, i < 3 ? 120 : 316];
  return [
    board(state, [x, y, 200], 0.56, String(i + 1)),
    text(x + 100, y + 72, `${i + 1} ${words[i]}`, { part: String(i + 1) }),
  ];
});

/** A board with copper on both sides, cut through a hole. */
function hole(x: number, part: string, plated: boolean, etched: boolean): Draw {
  const [top, bottom] = [150, 230];
  const layer = (from: number, to: number, y: number, h: number) =>
    path(`M${x + from} ${y}H${x + to}V${y + h}H${x + from}z`, {
      part,
      tone: "action",
      fill: true,
    });
  const sides = etched
    ? [
        [48, 80],
        [120, 152],
        [170, 200],
      ]
    : [
        [0, 80],
        [120, 200],
      ];
  return [
    hatch([rect(x, top, 80, 80), rect(x + 120, top, 80, 80)], {
      part,
      gap: 16,
    }),
    path(
      `M${x} ${top}V${bottom}M${x + 200} ${top}V${bottom}M${x + 80} ${top}V${bottom}M${x + 120} ${top}V${bottom}M${x} ${top}h80m40 0h80M${x} ${bottom}h80m40 0h80`,
      { part },
    ),
    sides.map(([from, to]) => [
      layer(from, to, top - 14, 14),
      layer(from, to, bottom, 14),
    ]),
    plated
      ? [layer(78, 89, top - 14, 108), layer(111, 122, top - 14, 108)]
      : [],
  ];
}
const holes: Draw = [
  hole(12, "drill", false, false),
  path("M98 52H126V214L112 232L98 214z", { part: "drill" }),
  path("M98 90L126 74M98 124L126 108M98 158L126 142M98 192L126 176", {
    part: "drill",
  }),
  hole(240, "plate", true, false),
  hole(468, "etch", true, true),
  text(112, 290, "1 drill", { part: "drill" }),
  text(340, 290, "2 plate", { part: "plate" }),
  text(568, 290, "3 etch", { part: "etch" }),
];

/** A ring of copper around a hole. */
const pad = (x: number, y: number) =>
  path(
    `M${x - 24} ${y}a24 24 0 1 0 48 0a24 24 0 1 0 -48 0zM${x - 9} ${y}a9 9 0 1 1 18 0a9 9 0 1 1 -18 0z`,
    { part: "pad", tone: "action", fill: true },
  );
const free = (x: number, y: number) => rect(x - 27, y - 27, 54, 54);
const track = (d: string) =>
  path(d, { part: "track", tone: "action", fill: true });
const pads: [number, number][] = [
  [110, 130],
  [350, 130],
  [110, 270],
  [350, 270],
];
const finish: Draw = [
  hatch(
    [
      rect(30, 60, 420, 280),
      ...pads.map(([x, y]) => free(x, y)),
      rect(176, 100, 108, 60),
      rect(176, 240, 108, 60),
    ],
    { part: "mask", gap: 24 },
  ),
  edge([rect(30, 60, 420, 280)], { part: "mask" }),
  track("M103 150H117V250H103z"),
  track("M343 150H357V196H437V210H343z"),
  track("M343 250H357V236H437V222H343z"),
  track("M30 123H92V137H30zM30 263H92V277H30z"),
  pads.map(([x, y]) => pad(x, y)),
  path("M134 130H176M284 130H326M134 270H176M284 270H326", { part: "name" }),
  box(176, 100, 108, 60, "R1", { part: "name" }),
  box(176, 240, 108, 60, "R2", { part: "name" }),
  text(462, 90, "solder mask", { part: "mask", at: "start" }),
  tag(492, 140, "pad", [462, 140, 366, 134], { part: "pad", at: "start" }),
  text(462, 209, "track", { part: "track", at: "start", tone: "action" }),
  tag(492, 318, "name", [482, 316, 244, 290], { part: "name", at: "start" }),
];

const lesson: Lesson = {
  id: "pcb-making",
  course: "ME 2255",
  title: "How a printed circuit board is made",
  topics: ["Fabrication process for PCB making"],
  asked:
    "No paper in our bank asked for it so far. It is in the syllabus, so know the steps from the copper clad board to the tracks, with sketches, for 4 or 5 marks.",
  recap: "write",
  stages: {
    six: {
      label:
        "Six cuts through a board. One: copper on the plate. Two: resist on the copper. Three: light through a film. Four: only the hard resist is left. Five: the free copper is gone. Six: the resist is gone, and copper tracks are left.",
      draw: six,
    },
    clad: {
      label: "A plate of glass fibre and epoxy with a copper foil on top.",
      draw: clad,
    },
    coat: {
      label: "The same plate. A layer of photoresist now covers the copper.",
      draw: coat,
    },
    expose: {
      label:
        "A film with clear and black parts lies over the resist. Ultraviolet light passes only through the clear parts, and the resist below them gets hard.",
      draw: expose,
    },
    develop: {
      label:
        "The soft resist is washed away. Hard resist covers the copper in three places.",
      draw: develop,
    },
    etch: {
      label:
        "The etchant has dissolved the copper between the pieces of hard resist. It has also eaten a little sideways under them.",
      draw: etch,
    },
    strip: {
      label:
        "The resist is gone. Three copper tracks lie on the plate, and dashed lines show where copper was before.",
      draw: strip,
    },
    holes: {
      label:
        "A board with copper on both sides. First a drill makes a hole. Then copper covers the wall of the hole and joins both sides. At last the tracks are etched, and a ring of copper stays around the hole.",
      draw: holes,
    },
    finish: {
      label:
        "A finished board from above. Solder mask covers it with its tracks. Only the round pads are free. The names R1 and R2 are printed between them.",
      draw: finish,
    },
    kinds: {
      head: ["Board", "Copper", "Such as"],
      rows: [
        ["Single sided", "one layer", "lamps, toys"],
        ["Double sided", "two, plated holes", "controllers"],
        ["Multilayer", "four or more", "phones"],
      ],
    },
    write: {
      steps: [
        "Copper clad board, cleaned",
        "Photoresist on the copper",
        "UV light through a film, develop",
        "Etch with $\\mathrm{FeCl_3}$, strip the resist",
        "Drill. Plated holes come before 2",
        "Solder mask, names, finish, test",
      ],
    },
  },
  scenes: [
    {
      id: "board",
      title: "Tracks instead of wires",
      lines: [
        {
          say: "In a printed circuit board, flat copper tracks replace the wires between the parts.",
          cue: "finish:track,pad",
        },
        {
          say: "It starts as a copper clad board: glass fibre and epoxy, called F R four, with a thin copper foil on it.",
          text: "It starts as a copper clad board: glass fibre and epoxy, called FR4, with a thin copper foil on it.",
          cue: "clad:base,copper",
        },
        {
          say: "The foil covers everything. So you only have to take away the copper between the tracks.",
          cue: "strip:tracks,gone",
        },
      ],
    },
    {
      id: "print",
      title: "Draw with light",
      lines: [
        {
          say: "First clean the copper, so that the next layer sticks. Then cover it with photoresist, which reacts to light.",
          cue: "coat:resist,copper",
        },
        {
          say: "Lay a film on top, which shows the circuit in clear and black, and switch on ultraviolet light.",
          cue: "expose:film,uv",
        },
        {
          say: "This is a negative resist: it gets hard where light falls. So the clear parts become the tracks.",
          cue: "expose:hard,uv",
        },
        {
          say: "Then a weak soda solution washes the soft resist away. This is called developing.",
          cue: "develop:hard,copper",
        },
      ],
      stop: {
        question:
          "A black speck of dirt lies on a clear line of the film. What will the board have there?",
        choices: [
          "A gap in the track",
          "A bridge to the next track",
          "A track that is too thick",
          "Hard resist that can't be removed",
        ],
        answer: 0,
        because:
          "No light falls below the speck, so the resist stays soft and is washed away. Then the etchant takes the copper.",
      },
    },
    {
      id: "etch",
      title: "Take the rest away",
      lines: [
        {
          say: "Now the board goes into an etchant, such as ferric chloride. It dissolves all copper without a cover.",
          cue: "etch:gone,hard",
          formula: "\\mathrm{Cu + 2FeCl_3 \\to CuCl_2 + 2FeCl_2}",
        },
        {
          say: "It also eats sideways, under the resist. So take the board out in time, or the tracks get too thin.",
          cue: "etch:copper,hard",
        },
        {
          say: "At the end, a stronger solution strips the hard resist, and the tracks lie open.",
          cue: "strip:tracks,base",
          formula: "",
        },
      ],
      stop: {
        question: "What is the job of the hard resist in the etchant?",
        choices: [
          "It makes the etchant faster",
          "It joins the copper to the plate",
          "It keeps the etchant away from the tracks",
          "It becomes the insulation of the board",
        ],
        answer: 2,
        because:
          "The etchant would dissolve all of the copper. The resist covers what has to stay, and it is removed after that.",
      },
    },
    {
      id: "holes",
      title: "Holes and a coat",
      lines: [
        {
          say: "The legs of the parts need holes. With copper on both sides, a hole must also join the two.",
          cue: "holes:drill",
        },
        {
          say: "So the wall of the hole is plated with copper. This needs a current to every hole.",
          cue: "holes:plate",
        },
        {
          say: "For that, the copper must still be in one piece. So drill and plate first, and etch later.",
          cue: "holes:etch,plate",
        },
        {
          say: "Solder mask, the green coat, covers all but the pads. So solder can't join two tracks.",
          cue: "finish:mask,pad",
        },
        {
          say: "Silk screen printing adds the names of the parts. A finish of tin or gold keeps the pads from oxidising.",
          cue: "finish:name,pad",
        },
        {
          say: "Last, a test looks for broken tracks, and for tracks that touch.",
          cue: "finish:track,pad",
        },
        {
          say: "Copper can lie on one side, on both, or in many layers, which are etched one by one and pressed together.",
          cue: "kinds",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw the cut through the board six times, with one sentence below each.",
          cue: "six",
        },
        {
          say: "Say why each step is there: light draws, the resist protects, and the etchant removes.",
          cue: "write:4",
        },
        {
          say: "Then add the holes, the mask, the names, the finish and the test.",
          cue: "write:6",
        },
      ],
    },
  ],
  practice: (rand) => {
    const wide = rand.of([0.3, 0.4, 0.5]);
    const bite = rand.of([20, 30, 40]);
    const left = Number((wide - (2 * bite) / 1000).toFixed(2));
    const foil = rand.of([35, 70]);
    const rate = rand.of([5, 7]);
    return [
      order(
        rand,
        "A copper clad board gets its tracks. Put the steps in order.",
        [
          "Clean the copper",
          "Cover it with photoresist",
          "Send UV light through the film",
          "Wash the soft resist away",
          "Dissolve the free copper",
          "Strip the hard resist",
        ],
        "The picture goes from the film into the resist, and from the resist into the copper.",
      ),
      sort(
        rand,
        "Which bath takes it away?",
        {
          Developer: ["Resist that got no light"],
          Etchant: ["Copper between two tracks", "Copper without a cover"],
          Stripper: ["Hard resist on the tracks"],
        },
        "The developer opens the copper, the etchant dissolves it, and the stripper takes the cover off at the end. The resist here is negative.",
      ),
      choice(
        rand,
        "A positive resist works the other way round: light makes it soft. How must the film look?",
        [
          "The tracks are black, and the rest is clear",
          "The tracks are clear, and the rest is black",
          "The holes are black, and the rest is clear",
          "All of it is clear",
        ],
        "Now the resist stays where no light falls. So the tracks have to lie in the shadow.",
      ),
      choice(
        rand,
        "Why is a board with plated holes drilled and plated before it is etched?",
        [
          "The current for plating has to reach every hole through the copper",
          "The drill would melt the resist",
          "Etched copper is too hard for a drill",
          "The etchant makes the holes wider",
        ],
        "After etching, the tracks are single islands. A current could no longer reach all of the holes.",
      ),
      number(
        `A line on the film is ${wide} mm wide. The etchant eats ${bite} µm under the resist on each side. How wide is the copper at its top?`,
        left,
        "mm",
        `Both sides lose ${bite} µm, so $2 \\times ${bite / 1000} = ${(2 * bite) / 1000}$ mm. This leaves $${wide} - ${(2 * bite) / 1000} = ${left}$ mm.`,
        1,
      ),
      number(
        `A copper foil is ${foil} µm thick. The etchant takes off ${rate} µm a minute. After how many minutes is the free copper gone?`,
        foil / rate,
        "min",
        `$${foil}/${rate} = ${foil / rate}$ min. With more time it only eats the tracks from the side.`,
      ),
      choice(
        rand,
        "After soldering, a drop of solder joins two pads that lie close to each other. Which layer was missing between them?",
        ["Solder mask", "Silk screen", "Photoresist", "The gold finish"],
        "Solder only sticks to bare metal. The mask between two pads keeps the drops apart.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Describe with sketches how the copper tracks of a printed circuit board are made from a copper clad board.",
      guide: [
        [2, "Sketches: cuts through the board after the steps"],
        [1, "Clean the copper clad board (FR4), and cover it with photoresist"],
        [
          1,
          "UV light through a film hardens the negative resist, and the developer washes off the soft part",
        ],
        [
          1,
          "Ferric chloride dissolves the free copper. Then the hard resist is stripped",
        ],
      ],
      figure: { label: "The six steps as cuts through the board.", draw: six },
    }),
    () => ({
      ask: "The tracks of a board are ready. What are plated holes, solder mask, silk screen and surface finish for?",
      guide: [
        [
          1,
          "Plated holes join the copper of both sides. They are made before the etching",
        ],
        [
          1,
          "Solder mask covers all but the pads: no bridges of solder, no oxidation",
        ],
        [1, "Silk screen prints the names and the places of the parts"],
        [
          1,
          "A finish of tin or gold on the pads stops oxidation, so that solder sticks",
        ],
      ],
    }),
  ],
  past: { test: [], final: [] },
};
export default lesson;
