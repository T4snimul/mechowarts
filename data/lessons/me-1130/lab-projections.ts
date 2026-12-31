import { arrow, box, line, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  bracket,
  bracketSize,
  centre,
  chainLine,
  eyeAt,
  eyeSign,
  oblique,
  symbol,
  thick,
  three,
  view,
} from "./parts-me1130-lab";

/** An edge of 140, the sheet in front of it, and what the rays leave there. */
const rays: Draw = [
  box(600, 20, 34, 140, [], { part: "meet" }),
  line(320, 6, 320, 176, { part: "meet sheet" }),
  path("M54 90L600 20M54 90L600 160", { part: "meet" }),
  eyeSign([34, 90], { part: "meet eye" }),
  thick(
    [
      [320, 90 - (70 * 266) / 546],
      [320, 90 + (70 * 266) / 546],
    ],
    { part: "meet", tone: "action" },
    4,
  ),
  text(120, 156, "eye", { part: "meet eye" }),
  box(600, 236, 34, 140, [], { part: "same" }),
  line(320, 220, 320, 392, { part: "same sheet" }),
  arrow(600, 236, 60, 236, { part: "same" }),
  arrow(600, 306, 60, 306, { part: "same" }),
  arrow(600, 376, 60, 376, { part: "same" }),
  thick(
    [
      [320, 236],
      [320, 376],
    ],
    { part: "same", tone: "action" },
    4,
  ),
  text(343, 198, "sheet", { part: "sheet" }),
  text(600, 198, "part", { part: "meet same" }),
];

/** The hole of the bracket has its centre lines in all three views. */
const axesOf = (
  { front, top, right }: ReturnType<typeof three>,
  r: number,
  tag: string,
): Draw => [
  chainLine(front.at(85, 0, -7), front.at(85, 0, 37), { part: `front${tag}` }),
  centre(top.at(85, 35, 0), r, { part: `top${tag}` }),
  chainLine(right.at(0, 35, -7), right.at(0, 35, 37), { part: `right${tag}` }),
];

const flat = three(bracket, bracketSize, {
  x: 60,
  y: 160,
  scale: 0.85,
  gap: 20,
  tag: " ortho",
});
const gallery: Draw = [
  flat.draw,
  axesOf(flat, 20, " ortho"),
  text(170, 188, "orthographic", { part: "ortho" }),
  view(bracket, "iso", {
    at: [428, 86],
    scale: 0.85,
    part: "iso",
    hidden: false,
  }).draw,
  text(510, 188, "isometric", { part: "iso" }),
  view(bracket, oblique(45, 0.5), {
    at: [100, 364],
    scale: 1.2,
    part: "oblique",
    hidden: false,
  }).draw,
  text(170, 396, "oblique", { part: "oblique" }),
  view(bracket, eyeAt([210, -190, 150]), {
    at: [428, 364],
    scale: 1.2,
    part: "persp",
    hidden: false,
  }).draw,
  text(510, 396, "perspective", { part: "persp" }),
];

const planes: Draw = [
  thick(
    [
      [340, 20],
      [340, 404],
    ],
    { part: "planes" },
  ),
  thick(
    [
      [70, 210],
      [610, 210],
    ],
    { part: "planes" },
  ),
  text(360, 26, "vertical plane", { part: "planes", at: "start" }),
  text(640, 210, "HP", { part: "planes" }),
  text(110, 60, "1", { part: "first" }),
  text(570, 90, "2", { part: "planes" }),
  text(570, 370, "3", { part: "third" }),
  text(110, 370, "4", { part: "planes" }),
  box(190, 90, 60, 60, [], { part: "first" }),
  eyeSign([40, 120], { part: "first" }),
  arrow(60, 120, 184, 120, { part: "first" }),
  path("M250 90H336M250 150H336", { part: "first", dashed: true }),
  thick(
    [
      [340, 90],
      [340, 150],
    ],
    { part: "first", tone: "action" },
    6,
  ),
  eyeSign([220, 14], { part: "first" }, true),
  arrow(220, 34, 220, 84, { part: "first" }),
  path("M190 150V206M250 150V206", { part: "first", dashed: true }),
  thick(
    [
      [190, 210],
      [250, 210],
    ],
    { part: "first", tone: "action" },
    6,
  ),
  box(430, 280, 60, 60, [], { part: "third" }),
  eyeSign([40, 310], { part: "third" }),
  arrow(60, 310, 326, 310, { part: "third" }),
  path("M344 280H430M344 340H430", { part: "third", dashed: true }),
  thick(
    [
      [340, 280],
      [340, 340],
    ],
    { part: "third", tone: "action" },
    6,
  ),
  eyeSign([460, 76], { part: "third" }, true),
  arrow(460, 98, 460, 198, { part: "third" }),
  path("M430 214V280M490 214V280", { part: "third", dashed: true }),
  thick(
    [
      [430, 210],
      [490, 210],
    ],
    { part: "third", tone: "action" },
    6,
  ),
];

const third = three(bracket, bracketSize, {
  x: 30,
  y: 250,
  scale: 1.05,
  gap: 26,
  tag: "3",
});
const first = three(bracket, bracketSize, {
  x: 520,
  y: 164,
  scale: 1.05,
  gap: 26,
  first: true,
  tag: "1",
});
const angles: Draw = [
  text(130, 28, "third angle", { part: "third", tone: "action" }),
  third.draw,
  axesOf(third, 24, "3"),
  text(200, 116, "top", { part: "top3" }),
  text(92, 282, "front", { part: "front3" }),
  text(219, 282, "right", { part: "right3" }),
  symbol(130, 364, false, { part: "sign third" }),
  text(540, 28, "first angle", { part: "first", tone: "action" }),
  first.draw,
  axesOf(first, 24, "1"),
  text(456, 196, "right", { part: "right1" }),
  text(618, 104, "front", { part: "front1" }),
  text(540, 288, "top", { part: "top1" }),
  symbol(540, 364, true, { part: "sign first" }),
];

const lesson: Lesson = {
  id: "lab-projections",
  course: "ME 1130",
  title: "Types of projection, first and third angle",
  topics: ["Theory of projection", "Study of different types of projection"],
  asked:
    "The fifth experiment of the lab manual: the types of projection, with first and third angle. The sheets of the 19 series ask for third angle projection. We have no list of the viva, so our questions follow from the manual and the slides.",
  recap: "board",
  stages: {
    rays: {
      label:
        "Above, rays run from both ends of a part to one eye. On the sheet between them they leave a smaller picture. Below, the rays run parallel, and the picture on the sheet is as high as the part.",
      draw: rays,
    },
    gallery: {
      label:
        "The same bracket four times: three flat views in orthographic projection, an isometric picture, an oblique picture with its front in true shape, and a perspective where the far side is smaller.",
      draw: gallery,
    },
    table: {
      head: ["Projection", "Rays", "Good for"],
      rows: [
        ["Orthographic", "parallel, square", "making the part"],
        ["Isometric", "same, part tilted", "seeing its shape"],
        ["Oblique", "parallel, slanted", "round fronts"],
        ["Perspective", "meet in the eye", "showing a building"],
      ],
    },
    planes: {
      label:
        "A vertical and a horizontal plane from the side. They cut space into four quarters. In the first, the part lies between the eye and the plane, and its picture falls behind it. In the third, the plane lies between the eye and the part.",
      draw: planes,
    },
    angles: {
      label:
        "The same three views of a bracket. Third angle: top view above the front view, right view at its right. First angle: top view below, right view at its left. Below each stands its sign, a cut cone with two circles.",
      draw: angles,
    },
    board: {
      points: [
        "Parallel rays keep sizes, meeting rays don't",
        "Orthographic: rays square to the sheet",
        "First angle: eye, part, plane",
        "Third angle: eye, plane, part",
        "Third angle: each view stands where you look from",
        "The views are the same, only their places differ",
      ],
    },
  },
  scenes: [
    {
      id: "rays",
      title: "From a part to a flat sheet",
      lines: [
        {
          say: "Hold a sheet of glass between your eye and a part. Trace what you see, and you have a projection.",
          cue: "rays:meet,eye,sheet",
        },
        {
          say: "But all rays run into your eye. So the picture is smaller than the part, and you can't measure it.",
          cue: "rays:meet,eye",
        },
        {
          say: "Now think of an eye very far away. The rays run parallel, and the picture is as big as the part.",
          cue: "rays:same,sheet",
        },
        {
          say: "That is why drawings for a workshop use parallel rays. They hit the sheet at a right angle.",
          cue: "rays:same",
        },
      ],
      stop: {
        question: "Why does a workshop drawing not use perspective?",
        choices: [
          "It needs a bigger sheet",
          "Lengths in it are not true",
          "It shows only one side",
          "It has no visible edges",
        ],
        answer: 1,
        because:
          "What lies further away is drawn smaller, so you can’t take a size from the picture. Parallel rays keep it.",
      },
    },
    {
      id: "types",
      title: "One part, four pictures",
      lines: [
        {
          say: "Here is one bracket in four ways. Orthographic views are flat, and you need two or three of them.",
          cue: "gallery:ortho",
        },
        {
          say: "Isometric tilts the part, so that three sides show at once. All three axes are treated alike.",
          cue: "gallery:iso",
        },
        {
          say: "Oblique keeps the front as it is, and lets the depth run off to the side.",
          cue: "gallery:oblique",
        },
        {
          say: "Perspective looks most like a photo. Lines that run away from you come closer to each other.",
          cue: "gallery:persp",
        },
        {
          say: "The last three show the shape in one look. But the workshop needs the first.",
          cue: "table:4",
        },
      ],
    },
    {
      id: "planes",
      title: "Two planes, four quarters",
      lines: [
        {
          say: "An upright plane and a level one cut space into four quarters. Each plane catches one view.",
          cue: "planes:planes",
        },
        {
          say: "First angle puts the part in the first quarter. Look from the eye: first the part, then the plane behind it.",
          cue: "planes:first",
        },
        {
          say: "Third angle uses the third quarter. Now the plane comes first, like a window, and the part is behind it.",
          cue: "planes:third",
        },
      ],
      stop: {
        question: "In third angle projection, what is the order from the eye?",
        choices: [
          "Eye, part, plane",
          "Part, eye, plane",
          "Eye, plane, part",
          "Plane, eye, part",
        ],
        answer: 2,
        because:
          "The plane is like a glass between you and the part. In first angle the part comes before the plane.",
      },
    },
    {
      id: "angles",
      title: "Where the views land",
      lines: [
        {
          say: "Open the planes flat. In third angle, the view from above lands above, and the view from the right lands on the right.",
          cue: "angles:third,top3,front3,right3",
        },
        {
          say: "In first angle each one lands on the far side. So the top view is below, and the right view is on the left.",
          cue: "angles:first,top1,front1,right1",
        },
        {
          say: "Look closely: each view itself is the same. Only its place has changed.",
          cue: "angles:top1,top3,right1,right3",
        },
        {
          say: "The sign is a cone seen in the same way. In third angle, the circles stand at the small end.",
          cue: "angles:sign",
        },
        {
          say: "In our lab we use third angle, as most drawings in Bangladesh do.",
          cue: "angles:third,front3,top3,right3",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Name the types of projection, and say for each one how its rays run.",
          cue: "board:2",
        },
        {
          say: "Explain first and third angle by the order of eye, part and plane.",
          cue: "board:4",
        },
        {
          say: "Then place the views, and draw both signs.",
          cue: "board:6",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [which, side, other] = rand.of([
      ["third angle", "right", "left"],
      ["first angle", "left", "right"],
    ] as const);
    const [w, d, h] = rand.of([
      [90, 40, 60],
      [70, 50, 30],
      [120, 60, 80],
    ] as const);
    const [far, sheet, high] = rand.of([
      [4, 1, 3],
      [5, 2, 4],
      [10, 4, 5],
    ] as const);
    return [
      choice(
        rand,
        `Your sheet is in ${which} projection. Where does the view from the right stand?`,
        [
          `To the ${side} of the front view`,
          `To the ${other} of the front view`,
          "Above the front view",
          "Below the front view",
        ],
        which === "third angle"
          ? "In third angle, a view stands on the side from which you look."
          : "In first angle, a view stands on the far side, opposite to where you look from.",
      ),
      number(
        `A block is ${w} mm wide, ${d} mm deep and ${h} mm high. You draw its front, top and right view in full size, with 30 mm between the views. How high are front and top view together with their gap?`,
        h + d + 30,
        "mm",
        `The front view is as high as the block and the top view as high as its depth: $${h} + 30 + ${d} = ${h + d + 30}$ mm.`,
        0.5,
      ),
      number(
        `Your eye is ${far} m in front of a door that is ${high} m high. A glass stands ${sheet} m in front of your eye, parallel to the door. How high is the picture of the door on the glass, in metres?`,
        (high * sheet) / far,
        "m",
        `The rays make two similar triangles: $${high} \\times ${sheet}/${far} = ${(high * sheet) / far}$ m.`,
        1,
      ),
      sort(
        rand,
        "Do the rays run parallel, or do they meet?",
        {
          Parallel: ["Isometric", "Oblique", "Third angle views"],
          "They meet": ["Two-point perspective", "A photo"],
        },
        "Only perspective, and a camera, has rays that meet in one point.",
      ),
      order(
        rand,
        "First angle projection: put these in order, starting with the eye.",
        ["The eye", "The part", "The plane with the picture"],
        "In first angle the part stands in front of the plane. In third angle these two are swapped.",
      ),
      choice(
        rand,
        "On a sign, two circles stand beside the small end of a cut cone. What does it mean?",
        [
          "Third angle projection",
          "First angle projection",
          "Isometric projection",
          "A tapered hole",
        ],
        "You see both circles only from the small end. In third angle this view stands at that end.",
      ),
      choice(
        rand,
        "What changes when you redraw a sheet from first to third angle?",
        [
          "The places of the views",
          "The shape of each view",
          "The size of the part",
          "The number of dimensions",
        ],
        "A top view is a top view. It only moves from below the front view to above it.",
      ),
    ];
  },
  viva: [
    {
      ask: "What is a projection?",
      say: "The picture of a thing on a plane, made by rays that run from the thing to the plane.",
    },
    {
      ask: "Which types of projection do you know?",
      say: "Parallel and perspective. Parallel ones are orthographic, with first and third angle and axonometric, and oblique.",
    },
    {
      ask: "What makes a projection orthographic?",
      say: "Its rays are parallel, and they hit the plane at a right angle.",
    },
    {
      ask: "Is isometric an orthographic projection?",
      say: "In theory yes. The rays are still square to the sheet, but the part is tilted so that all three axes look alike.",
    },
    {
      ask: "What is the difference between isometric, dimetric and trimetric?",
      say: "In isometric all three axes are shortened equally, in dimetric only two of them, and in trimetric each one differently.",
    },
    {
      ask: "What is the difference between first and third angle?",
      say: "In first angle the part is between the eye and the plane. In third angle the plane is between the eye and the part.",
    },
    {
      ask: "Where does the top view stand in each?",
      say: "In first angle below the front view, in third angle above it.",
    },
    {
      ask: "Why not second or fourth angle?",
      say: "When the planes are opened flat, front and top view would fall on each other there.",
    },
    {
      ask: "Who uses which one?",
      say: "First angle is common in Europe and India, third angle in the United States. In Bangladesh we mostly use third angle.",
    },
    {
      ask: "Draw the sign of third angle.",
      say: "A cut cone lying on its side, and two circles in each other beside its small end.",
    },
    {
      ask: "Which plane carries which view?",
      say: "The vertical plane carries the front view, the horizontal plane the top view, and the profile plane the side view.",
    },
  ],
};
export default lesson;
