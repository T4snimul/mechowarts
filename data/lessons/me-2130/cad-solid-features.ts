import { arrow, circle, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { tidy, toward } from "../me-2155/parts-statics";
import { axis, cross, isoAt, isoBlock, isoCircle, loop } from "./parts-lab-me";

const flat = isoAt(170, 190, 1.35);
const solid = isoAt(500, 190, 1.35);

const lesson: Lesson = {
  id: "cad-solid-features",
  course: "ME 2130",
  title: "From a sketch to a solid: extrude, revolve, sweep, pattern",
  topics: [
    "Drawing simple 2D and 3D objects.",
    "Practice of various commands in Solid works",
  ],
  asked:
    "The lab sheets of the earlier series go this way: plates and blocks first, then turned parts, then springs, bolts and flanges.",
  recap: "board",
  stages: {
    extrude: {
      label:
        "Left, a flat rectangle with a circle in it, lying on a plane. Right, the solid block that comes from it, 25 high, with a hole.",
      draw: [
        loop(
          [flat(0, 0, 0), flat(100, 0, 0), flat(100, 70, 0), flat(0, 70, 0)],
          {
            part: "sketch",
          },
        ),
        isoCircle(flat, [50, 35, 0], 18, { part: "sketch inner" }),
        text(170, 350, "sketch", { part: "sketch" }),
        arrow(310, 240, 366, 240, { part: "solid" }),
        isoBlock(solid, [0, 0, 0], [100, 70, 25], { part: "solid" }),
        isoCircle(solid, [50, 35, 25], 18, { part: "solid hole" }),
        arrow(...solid(100, 0, 0), ...solid(100, 0, 62), {
          part: "way",
          tone: "action",
        }),
        text(644, 160, "25", { part: "way", tone: "action" }),
        text(520, 350, "solid", { part: "solid" }),
      ],
    },
    revolve: {
      label:
        "Left, half of a shape beside an axis. Right, the shaft with a wide foot that comes out when this half turns all the way around the axis.",
      draw: [
        axis(100, 20, 100, 330, { part: "axis" }),
        path("M100 70H144V210H208V290H100", { part: "half" }),
        path("M60 42a40 12 0 0 0 80 0m-9 14l9 -14l9 14", {
          part: "turn",
          tone: "action",
        }),
        text(170, 372, "half and axis", { part: "half axis" }),
        arrow(268, 210, 334, 210, { part: "round" }),
        path(
          "M456 70a44 13 0 1 0 88 0a44 13 0 1 0 -88 0zM456 70V206M544 70V206",
          { part: "round" },
        ),
        path(
          "M456 176.8A108 32 0 1 0 544 176.8M456 206a44 13 0 0 0 88 0M392 206V290a108 32 0 0 0 216 0V206",
          { part: "round" },
        ),
        text(500, 372, "solid", { part: "round" }),
      ],
    },
    sweep: {
      label:
        "Left, a small circle at the start of a bent path. Right, the pipe that comes out when the circle runs along the path.",
      draw: [
        path("M60 300V190A90 90 0 0 1 150 100H270", { part: "way" }),
        path("M36 300a24 8 0 1 0 48 0a24 8 0 1 0 -48 0z", {
          part: "circle",
          tone: "action",
        }),
        text(110, 356, "circle", { part: "circle", tone: "action" }),
        text(200, 60, "path", { part: "way" }),
        path("M380 300V190A118 118 0 0 1 498 72H620", { part: "pipe" }),
        path("M436 300V190A62 62 0 0 1 498 128H620", { part: "pipe" }),
        path("M380 300a28 9 0 0 0 56 0a28 9 0 0 0 -56 0", { part: "pipe" }),
        path("M620 72a9 28 0 0 1 0 56a9 28 0 0 1 0 -56", { part: "pipe" }),
        text(500, 356, "pipe", { part: "pipe" }),
      ],
    },
    pattern: {
      label:
        "A round flange from the front. One hole at the top is teal. Five copies stand on the same circle, 60 degrees apart.",
      draw: [
        circle(300, 210, 180, [], { part: "disc" }),
        circle(300, 210, 60, [], { part: "disc" }),
        circle(300, 210, 122, [], { part: "ring", dashed: true }),
        [90, 30, -30, -90, -150, -210].map((angle, i) =>
          circle(...toward(300, 210, angle, 122), 24, [], {
            part: i ? "copies" : "one",
            ...(i ? {} : { tone: "action" }),
          }),
        ),
        cross(300, 210, 78, { part: "disc" }),
        text(560, 190, "6 holes", { part: "copies" }),
        text(560, 236, "60° apart", { part: "copies" }),
      ],
    },
    features: {
      head: ["Feature", "Needs", "Good for"],
      rows: [
        ["Extrude", "outline, depth", "plates, blocks"],
        ["Cut", "outline, depth", "holes, slots"],
        ["Revolve", "half, axis", "shafts, wheels"],
        ["Sweep", "outline, path", "pipes, springs"],
        ["Fillet", "edge, radius", "round edges"],
      ],
    },
    board: {
      points: [
        "Extrude pulls, revolve turns",
        "Revolve: draw one half, beside the axis",
        "Spring or thread: sweep along a helix",
        "Pattern: make it once, then repeat it",
        "Fillets come last",
      ],
    },
  },
  scenes: [
    {
      id: "extrude",
      title: "Pull a sketch into space",
      lines: [
        {
          say: "Every solid starts with a flat, closed outline. Here it is a rectangle, with a circle in it.",
          cue: "extrude:sketch,inner",
        },
        {
          say: "Extrude pulls it straight out of the plane. You only give the depth.",
          cue: "extrude:solid,way",
        },
        {
          say: "The circle inside becomes a hole. If you need the hole later, sketch it on the top face, and use extruded cut.",
          cue: "extrude:hole,inner",
        },
        {
          say: "Is the outline open somewhere? Then there is no solid, but only a thin wall or an error. So close it exactly.",
          cue: "extrude:sketch",
        },
      ],
      stop: {
        question:
          "You click on extrude, but SolidWorks doesn't make a solid block out of your rectangle. What do you check first?",
        choices: [
          "If the outline is closed",
          "If the rectangle has a colour",
          "If the depth is a round number",
          "If the sketch lies on the top plane",
        ],
        answer: 0,
        because:
          "A small gap at a corner is enough. Without a closed outline, there is no inside to fill.",
      },
    },
    {
      id: "revolve",
      title: "Turn it around an axis",
      lines: [
        {
          say: "Shafts, wheels and bottles are round. For them you draw only one half, beside an axis.",
          cue: "revolve:half,axis",
        },
        {
          say: "Revolve turns this half once around, and the part is ready. It is what a lathe does.",
          cue: "revolve:turn,round",
        },
        {
          say: "The outline may touch the axis, but it must not cross it. Otherwise the part would run into itself.",
          cue: "revolve:half,axis",
        },
      ],
      stop: {
        question:
          "You want a shaft with a diameter of 30 mm, and you revolve half of it. How far from the axis is the edge of your sketch?",
        say: "You want a round shaft, and you know its diameter. You revolve half of it. How far from the axis is the edge of your sketch?",
        choices: ["30 mm", "15 mm", "60 mm", "7.5 mm"],
        answer: 1,
        because:
          "The sketch shows only one side, so it takes the radius. 30 mm would give a shaft of 60 mm.",
      },
    },
    {
      id: "sweep",
      title: "Follow a path",
      lines: [
        {
          say: "A sweep needs two sketches: an outline, and a path. The outline runs along the path, and leaves a pipe behind it.",
          cue: "sweep:circle,way,pipe",
        },
        {
          say: "Take a helix as the path, and you get a spring. Cut along it, and you get a thread.",
          cue: "sweep:way,pipe",
        },
        {
          say: "The outline stands at the beginning of the path, on a plane that is square to it.",
          cue: "sweep:circle,way",
        },
      ],
    },
    {
      id: "pattern",
      title: "Make it once, repeat it",
      lines: [
        {
          say: "This flange has six holes. Cut only one of them.",
          cue: "pattern:one,disc,ring",
        },
        {
          say: "Then a circular pattern puts the others around the axis. Change the first hole, and all of them change.",
          cue: "pattern:copies,one,ring",
          formula: "\\dfrac{360°}{6} = 60°",
        },
      ],
    },
    {
      id: "choose",
      title: "Which feature for which part?",
      lines: [
        {
          say: "Look at your part, and ask how it could be made with the fewest steps.",
          cue: "features:5",
          formula: "",
        },
        {
          say: "Is it the same on both sides? Build one half, and mirror it, as you do in a sketch.",
          cue: "features:5",
        },
        {
          say: "Fillets come last. They change edges, and other features then lose the edge they were built on.",
          cue: "features:5",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "They may show you a part, and ask with which features you would build it.",
          cue: "board:2",
        },
        {
          say: "For a spring, say helix first, then a small circle at its end, and then sweep.",
          cue: "board:3",
        },
        {
          say: "And say why patterns are better than copies by hand: one change is enough for all.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [a, b, h, d] = rand.of([
      [80, 50, 12, 20],
      [100, 60, 10, 30],
      [60, 60, 20, 24],
    ] as const);
    const volume = a * b * h - (Math.PI * d * d * h) / 4;
    const [ring, width, high] = rand.of([
      [40, 10, 20],
      [30, 8, 25],
      [50, 12, 10],
    ] as const);
    const round = 2 * Math.PI * ring * width * high;
    const holes = rand.of([5, 8, 12]);
    const [turns, pitch] = rand.of([
      [8, 5],
      [12, 4],
      [10, 6.5],
    ] as const);
    return [
      number(
        `You extrude a rectangle of ${a} by ${b} mm by ${h} mm. A circle of Ø${d} mm lies inside it. How big is the volume in cm³?`,
        volume / 1000,
        "cm³",
        `$${a} \\times ${b} \\times ${h} - \\dfrac{\\pi}{4} ${d}^2 \\times ${h} = ${tidy(volume, 0)}$ mm³ $= ${tidy(volume / 1000, 1)}$ cm³. The tool for mass properties shows the same.`,
      ),
      number(
        `You revolve a rectangle around an axis. It is ${width} mm wide and ${high} mm high, and its middle is ${ring} mm away from the axis. How big is the volume of the ring in cm³?`,
        round / 1000,
        "cm³",
        `The middle runs a way of $2\\pi \\times ${ring}$ mm. Times the area of ${width * high} mm² this is ${tidy(round, 0)} mm³, or ${tidy(round / 1000, 1)} cm³.`,
      ),
      number(
        `A flange gets ${holes} equal holes with a circular pattern over 360°. How many degrees are there between two of them?`,
        360 / holes,
        "°",
        `$360°/${holes} = ${360 / holes}°$.`,
      ),
      number(
        `A helix has ${turns} turns and a pitch of ${pitch} mm. How high is it?`,
        turns * pitch,
        "mm",
        `Each turn climbs by the pitch: $${turns} \\times ${pitch} = ${turns * pitch}$ mm.`,
        0.5,
      ),
      sort(
        rand,
        "With which feature do you make the main body?",
        {
          Extrude: ["A plate with holes", "A bar with an L shape"],
          Revolve: ["A stepped shaft", "The rim of a wheel"],
          Sweep: ["A bent pipe", "A coil spring"],
        },
        "Straight parts are pulled, round parts are turned, and long bent parts follow a path.",
      ),
      choice(
        rand,
        "You revolve a half profile, and SolidWorks shows an error. What is the most likely reason?",
        [
          "The profile crosses the axis",
          "The profile touches the axis",
          "The axis is a centre line",
          "The profile has a fillet",
        ],
        "It may touch the axis, but not cross it. Else the two sides would run through each other.",
      ),
      order(
        rand,
        "Put the steps for a flange with holes in order.",
        [
          "Sketch two circles around the origin",
          "Extrude them to a ring",
          "Sketch one hole on the top face",
          "Cut it through the ring",
          "Repeat it with a circular pattern",
          "Round the outer edges with a fillet",
        ],
        "A pattern needs a hole that already exists. Fillets come at the end.",
      ),
    ];
  },
  viva: [
    {
      ask: "What is the difference between a sketch and a feature?",
      say: "A sketch is flat. A feature uses it to add or remove material, such as extrude or cut. Some features, like fillet, need no sketch.",
    },
    {
      ask: "When do you use revolve and not extrude?",
      say: "When the part is round about one axis and changes its diameter, such as a stepped shaft.",
    },
    {
      ask: "What do you need for a sweep?",
      say: "A closed outline and a path. The outline runs along the path.",
    },
    {
      ask: "How do you make a spring?",
      say: "I make a helix with its diameter, pitch and turns, sketch a small circle at its end, and sweep it along the helix.",
    },
    {
      ask: "What is a loft?",
      say: "It joins two or more different outlines on different planes with a smooth body, such as from a square to a circle.",
    },
    {
      ask: "What does through all mean at a cut?",
      say: "The cut goes through the whole part, however thick it is. If the part gets thicker later, the hole still goes through.",
    },
    {
      ask: "Why do you need extra reference planes?",
      say: "To sketch where no flat face exists, such as on a round shaft or at the end of a path.",
    },
    {
      ask: "What is the feature tree?",
      say: "The list of all steps in their order. I can change any step, and SolidWorks builds the part again.",
    },
    {
      ask: "What happens when you delete a sketch that a feature uses?",
      say: "The feature loses its base, and gives an error, or it is deleted too.",
    },
    {
      ask: "What is the difference between fillet and chamfer?",
      say: "A fillet makes a round edge with a radius. A chamfer makes a flat, slanted one.",
    },
    {
      ask: "How do you find the mass of your part?",
      say: "I give it a material, and open mass properties. It multiplies the volume by the density.",
    },
  ],
};
export default lesson;
