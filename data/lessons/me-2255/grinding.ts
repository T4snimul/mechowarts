import {
  arrow,
  box,
  circle,
  dot,
  path,
  text,
  type Draw,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { cut, melt, oval, rect, sand, tag, turn, type Point } from "./parts";

const rad = Math.PI / 180;
/** Grains have no regular form. This one has its tip below. */
const FORM: Point[] = [
  [90, 1.12],
  [146, 0.92],
  [204, 1],
  [262, 0.84],
  [318, 1],
  [24, 0.94],
];
const grain = (
  [x, y]: Point,
  r: number,
  part: string,
  { by = 0, flat }: { by?: number; flat?: boolean } = {},
): Draw => {
  const ring = FORM.map(([angle, far]): Point => [
    x + r * far * Math.cos((angle + by) * rad),
    y + r * far * Math.sin((angle + by) * rad),
  ]);
  const worn: Point[] = [
    [x + r * 0.62, y + r * 0.62],
    [x - r * 0.62, y + r * 0.62],
  ];
  return cut([flat ? [...worn, ...ring.slice(1)] : ring], { part, gap: 13 });
};
/** The bond is a bridge between two grains. */
const bridge = (
  [x1, y1]: Point,
  [x2, y2]: Point,
  r: number,
  part: string,
): Draw => {
  const long = Math.hypot(x2 - x1, y2 - y1);
  const [u, v] = [(x2 - x1) / long, (y2 - y1) / long];
  const [a, b, w] = [r * 0.93, long - r * 0.93, r * 0.26];
  return path(
    `M${x1 + u * a - v * w} ${y1 + v * a + u * w}L${x1 + u * b - v * w} ${y1 + v * b + u * w}L${x1 + u * b + v * w} ${y1 + v * b - u * w}L${x1 + u * a + v * w} ${y1 + v * a - u * w}z`,
    { part, tone: "soft", fill: true },
  );
};

const low: Point[] = [
  [130, 214],
  [270, 219],
  [410, 224],
  [550, 229],
];
const mid: Point[] = [
  [60, 128],
  [200, 124],
  [340, 130],
  [480, 132],
  [620, 138],
];
const top: Point[] = [
  [130, 36],
  [270, 34],
  [410, 40],
  [550, 44],
];
/** The face of a wheel from very close, on its way to the left. */
const grains: Draw = [
  low.map((one, i) => [
    bridge(mid[i], one, 46, "bond"),
    bridge(one, mid[i + 1], 46, "bond"),
    bridge(top[i], mid[i], 46, "bond"),
    bridge(top[i], mid[i + 1], 46, "bond"),
  ]),
  top.map((one, i) => grain(one, 46, "grain", { by: 40 + i * 37 })),
  mid.map((one, i) => grain(one, 46, "grain", { by: 75 + i * 29 })),
  low.map((one) => grain(one, 46, "grain edge")),
  low.map(([x, y]) =>
    path(
      `M${x - 8} ${y + 54}L${x - 44} ${y + 28}Q${x - 54} ${y + 12} ${x - 64} ${y + 20}q-6 12 8 12`,
      {
        part: "chip",
        tone: "action",
      },
    ),
  ),
  cut(
    [
      [
        [14, 258],
        [122, 258],
        [130, 266],
        [262, 263],
        [270, 271],
        [402, 268],
        [410, 276],
        [542, 273],
        [550, 281],
        [666, 281],
        [666, 330],
        [14, 330],
      ],
    ],
    { part: "work" },
  ),
  tag(92, 376, "chip", [90, 358, 80, 238], { part: "chip", tone: "action" }),
  text(340, 376, "work", { part: "work" }),
  arrow(600, 376, 500, 376, { part: "move", tone: "action" }),
];

const SIGNS: [string, string, string, string[]][] = [
  [
    "A",
    "grain",
    "grain",
    ["A: aluminium oxide, for steel", "C: silicon carbide, for iron"],
  ],
  ["46", "grit", "grit", ["10 is coarse and fast", "600 is fine and smooth"]],
  [
    "K",
    "grade",
    "grade",
    ["A is soft, Z is hard", "how tightly grains are held"],
  ],
  [
    "5",
    "structure",
    "structure",
    ["1 is dense, 15 is open", "space for the chips"],
  ],
  ["V", "bond", "bond", ["V: glass, made from clay", "B: resin, R: rubber"]],
];
const marks: Draw = SIGNS.map(([sign, name, part, more], i): Draw => {
  const x = 72 + i * 134;
  const half = more[0].length * 6;
  return [
    box(x - 50, 60, 100, 76, sign, { part, tone: "action" }),
    text(x, 172, name, { part, small: true }),
    more.map((words, row) =>
      text(340, 260 + row * 48, words, { part, only: true }),
    ),
    // Down to the words, wherever they begin.
    path(`M${x} 194V214H${Math.max(340 - half, Math.min(x, 340 + half))}V234`, {
      part,
      only: true,
      tone: "soft",
    }),
  ];
});

/** A small piece of the face: sharp, worn flat, or full of metal. */
const face = (x: number, name: string, kind: "sharp" | "flat" | "full") => {
  const r = 29;
  const rows: Point[][] = [
    [-70, 0, 70].map((dx): Point => [x + dx, 196]),
    [-35, 35].map((dx): Point => [x + dx, 128]),
    [-70, 0, 70].map((dx): Point => [x + dx, 62]),
  ];
  return [
    rows[1].flatMap(([a, b], i) => [
      bridge([a, b], rows[0][i], r, name),
      bridge([a, b], rows[0][i + 1], r, name),
      bridge(rows[2][i], [a, b], r, name),
      bridge(rows[2][i + 1], [a, b], r, name),
    ]),
    rows[2].map((one, i) => grain(one, r, name, { by: 30 + i * 50 })),
    rows[1].map((one, i) => grain(one, r, name, { by: 80 + i * 40 })),
    rows[0].map((one) => grain(one, r, name, { flat: kind === "flat" })),
    kind === "full"
      ? [-35, 35].map((dx) => melt(oval(x + dx, 204, 13, 24), { part: name }))
      : [],
    kind === "flat"
      ? path(
          `M${x - 90} 214H${x - 50}M${x - 20} 214H${x + 20}M${x + 50} 214H${x + 90}`,
          {
            part: name,
            tone: "action",
          },
        )
      : [],
    text(x, 290, name, { part: name }),
  ];
};
const states: Draw = [
  face(112, "sharp", "sharp"),
  face(340, "glazed", "flat"),
  face(568, "loaded", "full"),
];

const dress: Draw = [
  sand(
    [
      [
        [150, 50],
        [530, 50],
        [530, 208],
        [500, 222],
        [460, 214],
        [420, 226],
        [380, 216],
        [345, 206],
        [330, 186],
        [150, 186],
      ],
    ],
    { part: "wheel", gap: 13 },
  ),
  path(
    "M330 186H150V50H530V208L500 222L460 214L420 226L380 216L345 206L330 186",
    { part: "wheel" },
  ),
  path("M150 96H80V140H150M530 96H600V140H530", { part: "wheel" }),
  path("M150 186H330", { part: "new", tone: "action" }),
  path("M330 188L314 236H346z", {
    part: "diamond",
    tone: "action",
    fill: true,
  }),
  path("M310 236H350V390H310z", { part: "diamond" }),
  arrow(370, 330, 460, 330, { part: "diamond", tone: "action" }),
  text(230, 330, "diamond", { part: "diamond" }),
  text(340, 20, "wheel, seen on its edge", { part: "wheel" }),
  text(226, 220, "new face", { part: "new", tone: "action" }),
];

const kinds: Draw = [
  circle(165, 112, 84, [], { part: "surface wheel" }),
  dot(165, 112, { part: "surface wheel" }),
  turn(165, 112, 56, 200, 335, { part: "surface speed", tone: "action" }),
  text(165, 152, "v", { part: "speed", tone: "action", only: true }),
  cut([rect(60, 198, 210, 40)], { part: "surface" }),
  path("M20 238H310V262H20z", { part: "surface" }),
  arrow(150, 290, 60, 290, { part: "surface", tone: "action" }),
  arrow(180, 290, 270, 290, { part: "surface", tone: "action" }),
  text(165, 344, "surface", { part: "surface" }),
  path("M480 20H556V204H480z", { part: "round wheel" }),
  path("M462 96H480M462 128H480M556 96H574M556 128H574", {
    part: "round wheel",
  }),
  cut([rect(410, 206, 216, 52)], { part: "round" }),
  path("M410 232L374 214V250zM626 232L662 214V250z", { part: "round" }),
  path("M360 192A13 40 0 0 0 360 272M347 262L360 272L363 256", {
    part: "round",
    tone: "action",
  }),
  arrow(500, 290, 410, 290, { part: "round", tone: "action" }),
  arrow(530, 290, 620, 290, { part: "round", tone: "action" }),
  text(518, 344, "cylindrical", { part: "round" }),
];

const centreless: Draw = [
  circle(200, 200, 130, ["grinding", "wheel"], { part: "fast" }),
  circle(516, 200, 90, ["regulating", "wheel"], { part: "slow" }),
  turn(200, 200, 146, 232, 306, { part: "fast", tone: "action" }),
  turn(516, 200, 106, 232, 306, { part: "slow", tone: "action" }),
  circle(378, 175, 50, [], { part: "work", tone: "action" }),
  turn(378, 175, 28, 20, -200, { part: "work", tone: "action" }),
  cut(
    [
      [
        [345, 214.7],
        [385, 233.4],
        [385, 390],
        [345, 390],
      ],
    ],
    { part: "rest", gap: 14 },
  ),
  tag(378, 40, "work", [378, 60, 378, 136], { part: "work" }),
  tag(496, 366, "work rest", [424, 366, 368, 340], { part: "rest" }),
];

const lesson: Lesson = {
  id: "grinding",
  course: "ME 2255",
  title: "Grinding: the wheel and its marks",
  topics: ["Grinding"],
  asked:
    "No paper in our bank asked for grinding itself so far. It is in the syllabus, so know the marks of a wheel, glazing and loading, and centreless grinding for 3 to 5 marks.",
  recap: "write",
  stages: {
    grains: {
      label:
        "The face of a grinding wheel, much enlarged. Hard grains with many corners are held by bridges of bond, with empty pores between them. Each grain in the lowest row takes a tiny chip off the work.",
      draw: grains,
    },
    marks: {
      label:
        "The marking A 46 K 5 V in five boxes: grain, grit, grade, structure and bond.",
      draw: marks,
    },
    states: {
      label:
        "Three pieces of a wheel. In the first one the grains have sharp tips. In the second they are worn flat. In the third the pores are full of metal.",
      draw: states,
    },
    dress: {
      label:
        "A wheel, seen on its edge. A diamond moves along its uneven face and leaves a straight new one behind.",
      draw: dress,
    },
    kinds: {
      label:
        "Two kinds of grinding. In surface grinding a flat block on a table moves to and fro below the wheel. In cylindrical grinding a bar turns between two centres and moves along the wheel.",
      draw: kinds,
    },
    centreless: {
      label:
        "Centreless grinding. The work lies on a slanted blade, the work rest, between a large grinding wheel and a smaller regulating wheel.",
      draw: centreless,
    },
    write: {
      points: [
        "Many grains, tiny chips, sharpens itself",
        "Grain, grit, grade, structure, bond",
        "Hard metal: soft wheel",
        "Glazed: blunt. Loaded: full of metal",
        "Dressing: diamond gives fresh grains",
        "Centreless: two wheels, work rest",
      ],
    },
  },
  scenes: [
    {
      id: "grain",
      title: "Thousands of small tools",
      lines: [
        {
          say: "A grinding wheel is a tool with thousands of edges. Each hard grain cuts off a tiny chip.",
          cue: "grains:edge,chip,move",
        },
        {
          say: "The chips are so thin that the surface gets smooth and exact. And the grains are hard enough for hardened steel.",
          cue: "grains:chip,work",
        },
        {
          say: "The grains point in all directions, and most have a negative rake. So grinding makes more heat than turning.",
          cue: "grains:grain,edge,move",
        },
        {
          say: "The bond holds the grains. A blunt grain feels more force, until it breaks or falls out. A fresh one takes over.",
          cue: "grains:bond,edge",
        },
        {
          say: "So the wheel sharpens itself. A tool on a lathe can't do that.",
          cue: "grains",
        },
      ],
    },
    {
      id: "marks",
      title: "Reading the marks",
      lines: [
        {
          say: "Five signs tell what a wheel is made of. The first is the grain: aluminium oxide for steel, silicon carbide for cast iron.",
          cue: "marks:grain",
        },
        {
          say: "Then comes the grit, the size of the grains. It counts the holes in a sieve, so a large number means fine grains.",
          cue: "marks:grit",
        },
        {
          say: "The grade is a letter. It tells how tightly the bond holds the grains, and nothing about the grain itself.",
          cue: "marks:grade",
        },
        {
          say: "The structure is the space between the grains. A higher number leaves more room for chips.",
          cue: "marks:structure",
        },
        {
          say: "The last letter is the bond. V is a kind of glass, B is resin, and R is rubber.",
          cue: "marks:bond",
        },
        {
          say: "Now an odd rule: hard metal needs a soft wheel. It blunts the grains quickly, so the bond has to let them go early.",
          cue: "grains:bond,edge",
        },
      ],
      stop: {
        question: "You grind soft steel. Which grade is right, and why?",
        choices: [
          "A hard one, since the grains stay sharp for long",
          "A soft one, since soft goes with soft",
          "A soft one, since the grains get blunt at once",
          "Any one, since only the grit counts",
        ],
        answer: 0,
        because:
          "Soft metal hardly wears the grains. A soft wheel would lose good grains and get small for nothing.",
      },
    },
    {
      id: "dull",
      title: "When a wheel stops cutting",
      lines: [
        {
          say: "If the wheel is too hard, blunt grains stay in it. Its face gets smooth and shiny, and burns the work. It is glazed.",
          cue: "states:glazed",
        },
        {
          say: "If soft metal sticks in the pores, there is no space for chips. The wheel is loaded.",
          cue: "states:loaded",
        },
        {
          say: "The cure is dressing. A diamond cuts a thin layer off, and fresh, sharp grains appear.",
          cue: "dress:diamond,new",
        },
        {
          say: "Truing uses the same diamond, but its aim is the shape. It makes the wheel round and straight again.",
          cue: "dress:wheel,diamond",
        },
      ],
      stop: {
        question:
          "After grinding aluminium, the face of the wheel is full of small bright spots of metal. What is this?",
        choices: ["Glazing", "Truing", "Loading", "Self sharpening"],
        answer: 2,
        because:
          "Metal from the work fills the pores. In glazing nothing sticks, the grains themselves are worn flat.",
      },
    },
    {
      id: "kinds",
      title: "Kinds of grinding",
      lines: [
        {
          say: "In surface grinding, a table moves flat work below the wheel. In cylindrical grinding, a bar turns between centres.",
          cue: "kinds:surface,round",
        },
        {
          say: "The face of the wheel runs at about thirty metres a second, many times faster than the cut on a lathe.",
          cue: "kinds:speed,wheel",
          formula: "v = \\dfrac{\\pi D N}{60}",
        },
        {
          say: "Pins and rollers have no room for centres. In centreless grinding, they lie on a blade between two wheels.",
          cue: "centreless:work,rest",
          formula: "",
        },
        {
          say: "The fast wheel grinds. The slow regulating wheel holds the work back and turns it. Tilted a little, it also feeds it along.",
          cue: "centreless:fast,slow,work",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Sketch a few grains with their bond, and explain how a wheel sharpens itself.",
          cue: "write:1",
        },
        {
          say: "Read the marks place by place, and give the rule: soft wheel for hard metal.",
          cue: "write:3",
        },
        {
          say: "Keep glazing and loading apart. For centreless grinding, draw both wheels, the work and the blade.",
          cue: "write:6",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [wide, rpm] = rand.of([
      [200, 2800],
      [250, 2400],
      [300, 2000],
      [350, 1500],
    ]);
    const v = (Math.PI * wide * rpm) / 60000;
    const [limit, size] = rand.of([
      [30, 250],
      [30, 300],
      [35, 350],
      [35, 400],
    ]);
    const most = (60000 * limit) / (Math.PI * size);
    return [
      number(
        `A grinding wheel has a diameter of ${wide} mm and runs at ${rpm} rpm. How fast is its face?`,
        v,
        "m/s",
        `$v = \\pi \\times ${wide / 1000} \\times ${rpm}/60 = ${v.toFixed(1)}$ m/s.`,
      ),
      number(
        `The label of a wheel allows ${limit} m/s. The wheel has a diameter of ${size} mm. At how many turns a minute does it reach this limit?`,
        most,
        "rpm",
        `$N = 60v/(\\pi D) = 60 \\times ${limit}/(\\pi \\times ${size / 1000}) = ${most.toFixed(0)}$ rpm. A faster wheel can burst.`,
      ),
      choice(
        rand,
        "A cutter of hardened steel needs a smooth surface. Which wheel do you take?",
        ["A 60 H 8 V", "A 60 T 8 V", "C 60 H 8 V", "A 16 H 8 V"],
        "Steel wants A, aluminium oxide. Hard metal wants a soft grade, so H and not T. A smooth surface wants fine grains, so 60 and not 16.",
      ),
      sort(
        rand,
        "Glazed or loaded?",
        {
          Glazed: [
            "The grains are worn flat",
            "The face is shiny, and nothing sticks to it",
            "The grade was too hard",
          ],
          Loaded: ["Metal fills the pores", "It happens with soft aluminium"],
        },
        "A glazed wheel has blunt grains that stay in the bond. A loaded wheel has no space left for the chips.",
      ),
      order(
        rand,
        "How does a wheel sharpen itself? Put it in order.",
        [
          "A sharp grain cuts chips",
          "Its tip wears flat",
          "The force on this grain grows",
          "The grain cracks or leaves the bond",
          "A fresh edge cuts on",
        ],
        "The grade decides when the bond lets go. Too early, and the wheel wears out. Too late, and it glazes.",
      ),
      choice(
        rand,
        rand.of([
          "What does the regulating wheel of a centreless grinder do?",
          "Why does a centreless grinder have a second, slower wheel?",
        ]),
        [
          "It controls how fast the work turns, and feeds it along",
          "It takes the finishing cut after the grinding wheel",
          "It carries the weight of the work from below",
          "It dresses the grinding wheel while it runs",
        ],
        "The grinding wheel alone would spin the work up to its own speed. The slow wheel holds it back. The work rest carries it.",
      ),
      choice(
        rand,
        "A wheel is marked C 24 M 7 B. What does this mean?",
        [
          "Silicon carbide, coarse grains, medium grade, resin bond",
          "Aluminium oxide, coarse grains, medium grade, rubber bond",
          "Silicon carbide, fine grains, hard grade, glass bond",
          "Carbon steel grains, 24 mm wide, magnesium bond",
        ],
        "C is silicon carbide, 24 is coarse, M lies in the middle between A and Z, 7 is the structure, and B is resin.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "A grinding wheel is marked A 46 K 5 V. Explain each sign. Why is a soft wheel used for hard materials?",
      guide: [
        [1, "A: aluminium oxide. 46: grit, medium size of the grains"],
        [1, "K: grade, how tightly the bond holds the grains, rather soft"],
        [1, "5: structure, the space between the grains. V: vitrified bond"],
        [
          2,
          "Hard work blunts the grains quickly. A soft bond lets them go, fresh ones appear, and the wheel does not glaze",
        ],
      ],
    }),
    () => ({
      ask: "Explain centreless grinding with a neat sketch. Give two advantages over grinding between centres.",
      guide: [
        [
          2,
          "Sketch: grinding wheel, regulating wheel, work above the line of their centres, slanted work rest",
        ],
        [
          1,
          "The regulating wheel sets the speed of the work, and its tilt feeds the work along",
        ],
        [
          1,
          "No centre holes and no clamping, so many parts run through. A long thin bar can’t bend away",
        ],
      ],
      figure: {
        label: "The work lies on its rest between the two wheels.",
        draw: centreless,
      },
    }),
  ],
  past: { test: [], final: [] },
};
export default lesson;
