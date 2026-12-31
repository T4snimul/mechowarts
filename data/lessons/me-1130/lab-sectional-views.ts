import { text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  block,
  centre,
  chainLine,
  cut,
  cutOff,
  cuttingLine,
  hatch,
  prism,
  rod,
  thick,
  view,
  type Place,
  type Solid,
} from "./parts-me1130-lab";

const wide: [Place, Place] = [
  [1, 0, 0],
  [0, 0, 1],
];

/** A block of 110 by 60 by 60 with a stepped hole and two small ones. */
const body: Solid = [
  block(0, 110, 0, 60, 0, 60),
  cut(rod([55, 30, -1], [0, 0, 1], 11, 62)),
  cut(rod([55, 30, 36], [0, 0, 1], 24, 25)),
  cut(rod([14, 30, -1], [0, 0, 1], 6, 62)),
  cut(rod([96, 30, -1], [0, 0, 1], 6, 62)),
];
const halved: Solid = [...body, cutOff([0, -1, 0], -30)];
const s = 1.9;
const above = view(body, "top", {
  at: [70, 148],
  scale: s,
  part: "top",
  hidden: false,
});
const section = view(halved, "front", {
  at: [70, 340],
  scale: s,
  part: "section",
  hidden: false,
});
const plain = view(body, "front", { at: [414, 340], scale: s, part: "plain" });
const axesOn = (v: typeof plain, part: string, z0: number, z1: number) =>
  [14, 55, 96].map((x) => chainLine(v.at(x, 0, z0), v.at(x, 0, z1), { part }));
const why: Draw = [
  above.draw,
  centre(above.at(55, 30, 0), 54, { part: "top" }),
  centre(above.at(14, 30, 0), 20, { part: "top" }),
  centre(above.at(96, 30, 0), 20, { part: "top" }),
  cuttingLine([above.at(-14, 30, 0), above.at(124, 30, 0)], "A", {
    part: "plane",
    tone: "action",
  }),
  section.draw,
  hatch(halved, [0, 30.02, 0], wide, 120, section.at, 8, {
    part: "section hatch",
    tone: "action",
  }),
  axesOn(section, "section", -4, 64),
  text(174, 378, "section A-A", { part: "section" }),
  plain.draw,
  axesOn(plain, "plain", -4, 64),
  text(518, 378, "not cut", { part: "plain" }),
];

/** A flange that is the same all around, with a quarter taken away. */
const flange: Solid = [
  rod([0, 0, 0], [0, 0, 1], 52, 18),
  rod([0, 0, 0], [0, 0, 1], 27, 62),
  cut(rod([0, 0, -1], [0, 0, 1], 14, 64)),
];
const quarter: Solid = [
  ...flange,
  {
    faces: [
      [[-1, 0, 0], 0],
      [[0, 1, 0], 0],
    ],
    cut: true,
  },
];
/** Only what lies at the two cut faces, for the hatching. */
const rightFace: Solid = [...quarter, cutOff([-1, 0, 0], 0)];
const leftFace: Solid = [...quarter, cutOff([0, 1, 0], 0)];
const halfView = view(quarter, "front", {
  at: [180, 270],
  scale: 2.5,
  part: "outside cut",
  hidden: false,
  skip: ([x]) => Math.abs(x) < 0.01,
});
const quarterIso = view(quarter, "iso", {
  at: [522, 262],
  scale: 1.75,
  part: "solid",
  hidden: false,
});
const halfDraw: Draw = [
  halfView.draw,
  hatch(rightFace, [0, 0.02, 0], wide, 60, halfView.at, 7, {
    part: "cut",
    tone: "action",
  }),
  chainLine(halfView.at(0, 0, -5), halfView.at(0, 0, 68), { part: "middle" }),
  text(110, 316, "outside", { part: "outside" }),
  text(250, 316, "cut", { part: "cut", tone: "action" }),
  quarterIso.draw,
  hatch(rightFace, [0, 0.02, 0], wide, 60, quarterIso.at, 8, {
    part: "solid",
    tone: "action",
  }),
  hatch(
    leftFace,
    [-0.02, -60, 0],
    [
      [0, 1, 0],
      [0, 0, 1],
    ],
    70,
    quarterIso.at,
    8,
    { part: "solid", tone: "action" },
  ),
  text(522, 376, "a quarter is gone", { part: "solid" }),
];

/** Two holes that don't lie in one line, so the plane takes a step. */
const plate: Solid = [
  block(0, 130, 0, 64, 0, 34),
  cut(rod([32, 18, -1], [0, 0, 1], 11, 40)),
  cut(rod([96, 46, -1], [0, 0, 1], 8, 40)),
  cut(rod([96, 46, 18], [0, 0, 1], 15, 20)),
];
const stepped: Solid = [
  ...plate,
  cut(block(-1, 64, -1, 18, -1, 40)),
  cut(block(64, 131, -1, 46, -1, 40)),
];
const plateTop = view(plate, "top", {
  at: [150, 170],
  scale: 2.2,
  part: "top",
});
const plateCut = view(stepped, "front", {
  at: [150, 330],
  scale: 2.2,
  part: "section",
  hidden: false,
  skip: ([x]) => Math.abs(x - 64) < 0.01,
});
const offset: Draw = [
  plateTop.draw,
  centre(plateTop.at(32, 18, 0), 34, { part: "top" }),
  centre(plateTop.at(96, 46, 0), 42, { part: "top" }),
  cuttingLine(
    [
      plateTop.at(-14, 18, 0),
      plateTop.at(64, 18, 0),
      plateTop.at(64, 46, 0),
      plateTop.at(144, 46, 0),
    ],
    "B",
    { part: "plane", tone: "action" },
  ),
  plateCut.draw,
  hatch(
    [...stepped, cut(block(64, 131, -1, 70, -1, 40))],
    [0, 18.02, 0],
    wide,
    140,
    plateCut.at,
    7,
    { part: "section", tone: "action" },
  ),
  hatch(
    [...stepped, cut(block(-1, 64, -1, 70, -1, 40))],
    [0, 46.02, 0],
    wide,
    140,
    plateCut.at,
    7,
    { part: "section", tone: "action" },
  ),
  chainLine(plateCut.at(32, 0, -4), plateCut.at(32, 0, 38), {
    part: "section",
  }),
  chainLine(plateCut.at(96, 0, -4), plateCut.at(96, 0, 38), {
    part: "section",
  }),
  text(293, 372, "section B-B", { part: "section" }),
];

/** A foot and a wall with a rib of 10 between them, cut along the rib. */
const base: Solid = [block(0, 110, 0, 50, 0, 18), block(0, 20, 0, 50, 0, 90)];
const ribbed: Solid = [
  ...base,
  prism(
    "y",
    [
      [20, 18],
      [96, 18],
      [20, 80],
    ],
    20,
    30,
  ),
];
const ribAt = (x: number, good: boolean): Draw => {
  const part = good ? "good" : "bad";
  const half: Solid = [...ribbed, cutOff([0, -1, 0], -25)];
  const v = view(half, "front", {
    at: [x, 290],
    scale: 2.3,
    part,
    hidden: false,
  });
  return [
    v.draw,
    // The border between the rib and the rest is drawn as an edge.
    good
      ? [
          thick([v.at(20, 0, 18), v.at(96, 0, 18)], { part }),
          thick([v.at(20, 0, 18), v.at(20, 0, 80)], { part }),
        ]
      : [],
    hatch(
      good ? [...base, cutOff([0, -1, 0], -25)] : half,
      [0, 25.02, 0],
      wide,
      130,
      v.at,
      7,
      { part, tone: "action" },
    ),
    text(x + 126, 336, good ? "right" : "wrong", {
      part,
      tone: good ? "action" : "ink",
    }),
  ];
};

const lesson: Lesson = {
  id: "lab-sectional-views",
  course: "ME 1130",
  title: "Sectional views: cut it open",
  topics: ["Sectional views"],
  asked:
    "A topic of the syllabus. The slides explain cutting planes and section lines, and let you find the mistakes in wrong sections. The lab manual gives it no experiment of its own, and we have no list of the viva.",
  recap: "board",
  stages: {
    why: {
      label:
        "A block with a stepped hole and two small holes. In the top view, the line A-A runs through all three holes. Below it stands the section A-A: the cut faces are hatched, and the holes are open and white. On the right the same view without a cut has eight upright dashed lines, and a level one for the step.",
      draw: why,
    },
    rules: {
      points: [
        "Draw the cutting plane, a chain line with thick ends",
        "Put arrows on it, and a letter at each end",
        "Take away the half in front of it",
        "Hatch every face that the plane cuts",
        "Draw the edges behind it, but no hidden ones",
      ],
    },
    half: {
      label:
        "A round flange with a hub and a hole. Left, a half section: the left half shows the outside, the right half the hatched cut. A centre line divides them. Right, the same flange in space, with a quarter taken away.",
      draw: halfDraw,
    },
    offset: {
      label:
        "A plate with a plain hole in front and a stepped hole further back. The line B-B runs through the first hole, takes a step, and goes on through the second. The section below shows both holes, and no line where the step was.",
      draw: offset,
    },
    rib: {
      label:
        "A bracket with a thin rib, cut along the rib, twice. On the left the rib stays white and only foot and wall are hatched. On the right everything is hatched, which is wrong.",
      draw: [ribAt(50, true), ribAt(400, false)],
    },
    kinds: {
      head: ["Section", "Use it for"],
      rows: [
        ["Full", "one cut straight through"],
        ["Half", "parts that are the same on both sides"],
        ["Offset", "holes that are not in one line"],
        ["Revolved", "arms and spokes, turned on the spot"],
        ["Broken-out", "one small place inside"],
      ],
    },
    board: {
      points: [
        "Cut in your mind, hatch what is cut",
        "Hatching: thin, 45°, even gaps",
        "Holes stay white, hidden edges are left out",
        "One part: one direction. Next part: the other",
        "Ribs, shafts and bolts are not hatched lengthwise",
      ],
    },
  },
  scenes: [
    {
      id: "why",
      title: "Why cut at all",
      lines: [
        {
          say: "This block has holes with a step inside. From the front you get only dashed lines, and nobody likes to read them.",
          cue: "why:plain",
        },
        {
          say: "So cut the block in your mind, right through the holes. A chain line in the top view shows where.",
          cue: "why:top,plane",
        },
        {
          say: "Take away the front half, and look in the direction of the arrows. Now the hole is open.",
          cue: "why:section,plane",
        },
        {
          say: "Where the plane went through metal, you draw thin slanted lines. A hole stays white.",
          cue: "why:hatch",
        },
      ],
      stop: {
        question: "What do you hatch in a sectional view?",
        choices: [
          "Everything behind the cutting plane",
          "The holes",
          "Only the faces that the plane cuts",
          "The part that was taken away",
        ],
        answer: 2,
        because:
          "Hatching means: here the saw went through material. In a hole there was nothing to cut.",
      },
    },
    {
      id: "rules",
      title: "The rules of a cut",
      lines: [
        {
          say: "Mark the plane first, with arrows and letters. The section below it gets the same letters.",
          cue: "rules:2",
        },
        {
          say: "Then hatch at forty five degrees, with even gaps. All faces of one part get the same direction.",
          text: "Then hatch at 45°, with even gaps. All faces of one part get the same direction.",
          cue: "rules:4",
        },
        {
          say: "Draw the edges that you see behind the cut. Forgetting them is the most common mistake.",
          cue: "rules:5",
        },
        {
          say: "Look at the step in this hole: its edge runs across the whole opening, because you see the back half of it.",
          cue: "why:section",
        },
      ],
    },
    {
      id: "half",
      title: "Half a cut",
      lines: [
        {
          say: "A flange is the same on both sides. So cut only one half, and keep the outside on the other.",
          cue: "half:outside,cut",
        },
        {
          say: "In space, a quarter of the part is gone. One drawing shows the hub from outside, and the hole inside.",
          cue: "half:solid",
        },
        {
          say: "A centre line divides both halves, never a thick line. There is no edge there.",
          cue: "half:middle",
        },
      ],
      stop: {
        question: "How much of the part do you take away for a half section?",
        choices: ["Half", "A third", "Nothing", "A quarter"],
        answer: 3,
        because:
          "Half of the view is cut, but behind the centre the part is still whole. So only a quarter goes.",
      },
    },
    {
      id: "special",
      title: "A step, and a rib",
      lines: [
        {
          say: "Two holes that don't lie in one line? Let the plane take a step, and go through both.",
          cue: "offset:plane,top",
        },
        {
          say: "The section shows them side by side. The step itself leaves no line, because it was only in your mind.",
          cue: "offset:section",
        },
        {
          say: "Now a trap. When the plane runs along a thin rib, the rib stays white. Hatched, it would look like solid metal.",
          cue: "rib:good,bad",
        },
        {
          say: "Shafts, bolts and pins are not cut lengthwise either. There is nothing to see inside them.",
          cue: "rib:good",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Say why you cut, where the plane is, and which way you look.",
          cue: "board:1",
        },
        {
          say: "Give the rules of hatching, and what stays white.",
          cue: "board:5",
        },
        {
          say: "And know when you take a full, a half and an offset section.",
          cue: "kinds:3",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [long, hole, count] = rand.of([
      [100, 20, 2],
      [120, 15, 3],
      [90, 30, 1],
      [140, 25, 2],
    ] as const);
    const [outer, inner, high] = rand.of([
      [50, 30, 40],
      [80, 50, 30],
      [60, 20, 50],
    ] as const);
    return [
      number(
        `A flat plate is ${long} mm long and has ${count === 1 ? "one hole" : `${count} holes`} of ${hole} mm from top to bottom. The cutting plane runs lengthwise through the middle of ${count === 1 ? "it" : "all of them"}. How much of the length is hatched?`,
        long - hole * count,
        "mm",
        `${count === 1 ? `The hole stays white: $${long} - ${hole}` : `The holes stay white: $${long} - ${count} \\times ${hole}`} = ${long - hole * count}$ mm.`,
        0.5,
      ),
      number(
        `A bush has an outer diameter of ${outer} mm, a hole of ${inner} mm, and a height of ${high} mm. You cut it along its axis. How big is the hatched area, both faces together?`,
        (outer - inner) * high,
        "mm²",
        `Each wall is ${(outer - inner) / 2} mm thick: $2 \\times ${(outer - inner) / 2} \\times ${high} = ${(outer - inner) * high}$ mm².`,
        1,
      ),
      sort(
        rand,
        "The cutting plane runs lengthwise through each of these. Hatched or white?",
        {
          Hatched: ["The wall of a cylinder", "A flange"],
          White: ["A bolt", "A thin rib", "A solid shaft"],
        },
        "Bolts, shafts and ribs are left white by agreement, although the plane goes through them.",
      ),
      choice(
        rand,
        "Two parts lie against each other in one section. How do you hatch them?",
        [
          "In opposite directions",
          "In the same direction with the same gaps",
          "Only the bigger one",
          "One of them with dashed lines",
        ],
        "Then the eye sees at once where one part ends. For a third part, change the gaps or the angle.",
      ),
      order(
        rand,
        "Draw a full section. Put the steps in order.",
        [
          "Draw the cutting plane in the top view",
          "Add arrows and letters to it",
          "Take away the part in front, and draw what is left",
          "Hatch the cut faces",
        ],
        "The plane says what is cut. Hatching comes last, when all borders of the cut faces are there.",
      ),
      choice(
        rand,
        "What separates the two halves of a half section?",
        [
          "A centre line",
          "A thick line",
          "A dashed line",
          "A cutting plane line with arrows",
        ],
        "The cut ends there only in the mind. A thick line would show an edge that the part doesn’t have.",
      ),
      choice(
        rand,
        "The section of a stepped hole shows two hatched sides, but no level line at the step. What is wrong?",
        [
          "The edge behind the cut was forgotten",
          "The hatching has the wrong angle",
          "The hole has to be hatched too",
          "The step needs a dashed line",
        ],
        "The back half of the step is still there, and you see its edge as a line across the hole.",
      ),
    ];
  },
  viva: [
    {
      ask: "Why do we draw sections?",
      say: "To show the inside with visible lines. Many dashed lines are hard to read, and no size should be put on them.",
    },
    {
      ask: "What is a cutting plane?",
      say: "An imagined plane that cuts the part. Its line stands in another view, with arrows that show where I look.",
    },
    {
      ask: "What are section lines?",
      say: "Thin parallel lines at forty five degrees on the faces that are cut. They are also called hatching.",
    },
    {
      ask: "What if the outline itself runs at 45°?",
      say: "Then I change the angle of the hatching, for example to thirty or sixty degrees, so that it isn’t parallel to an edge.",
    },
    {
      ask: "Which sections do you know?",
      say: "Full, half, offset, revolved, removed and broken-out sections.",
    },
    {
      ask: "What is the difference between a full and a half section?",
      say: "In a full section the plane goes through the whole part. In a half section only a quarter is taken away, so one half still shows the outside.",
    },
    {
      ask: "When do you use an offset section?",
      say: "When holes don’t lie in one line. The plane takes a step, and the step isn’t drawn in the section.",
    },
    {
      ask: "Why is a rib not hatched?",
      say: "Because it is thin. Hatched, the part would look solid, like a cone or a block.",
    },
    {
      ask: "Which parts are not cut lengthwise?",
      say: "Shafts, bolts, nuts, rivets, pins, keys and the spokes of a wheel.",
    },
    {
      ask: "Do you draw hidden lines in a section?",
      say: "Normally not. The section was made to get rid of them.",
    },
    {
      ask: "What is a revolved section?",
      say: "The shape of an arm or a bar, turned by ninety degrees and drawn right on the view.",
    },
  ],
};
export default lesson;
