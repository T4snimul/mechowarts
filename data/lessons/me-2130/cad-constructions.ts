import { circle, dot, line, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { arc, cos, tan, tidy, toward } from "../me-2155/parts-statics";
import { square } from "../me-2155/parts-dynamics";
import { axis, polygon } from "./parts-lab-me";

// A circle of 100 and a point 260 away: the tangent is 240 long.
const touch = 67.38;
const far = toward(180, 210, touch, 100);
const low = toward(180, 210, -touch, 100);

const lesson: Lesson = {
  id: "cad-constructions",
  course: "ME 2130",
  title: "Basic constructions: middle, tangent and polygon",
  topics: [
    "Basic geometrical Constructions",
    "Understanding and drawing simple 2D objects.",
  ],
  asked:
    "A topic of the syllabus, and part of almost every 2D sheet in the lab: tangent lines, hexagons and parts that are the same on both sides.",
  recap: "board",
  stages: {
    bisect: {
      label:
        "A line from A to B. Two arcs with the same radius around A and B cross above and below the line. The line through both crossings cuts AB in its middle M, at a right angle.",
      draw: [
        line(180, 210, 500, 210, { part: "base" }),
        dot(180, 210, { part: "base" }),
        dot(500, 210, { part: "base" }),
        text(156, 210, "A", { part: "base", at: "end" }),
        text(524, 210, "B", { part: "base", at: "start" }),
        arc(180, 210, 200, 24, 50, { part: "arcs" }),
        arc(180, 210, 200, -50, -24, { part: "arcs" }),
        arc(500, 210, 200, 130, 156, { part: "arcs" }),
        arc(500, 210, 200, 204, 230, { part: "arcs" }),
        dot(340, 90, { part: "cross" }),
        dot(340, 330, { part: "cross" }),
        line(340, 40, 340, 384, { part: "middle", tone: "action" }),
        path("M340 192h18v18", { part: "middle", tone: "action" }),
        text(316, 240, "M", { part: "middle", tone: "action", at: "end" }),
      ],
    },
    tangent: {
      label:
        "A circle around O and a point P outside. Two lines from P touch the circle, one at T. The radius to T stands at a right angle on the tangent.",
      draw: [
        circle(180, 210, 100, [], { part: "circle" }),
        dot(180, 210, { part: "circle" }),
        text(156, 210, "O", { part: "circle", at: "end" }),
        line(440, 210, ...far, { part: "line", tone: "action" }),
        line(440, 210, ...low, { part: "line", tone: "action" }),
        dot(440, 210, { part: "point" }),
        text(464, 210, "P", { part: "point", at: "start" }),
        line(180, 210, ...far, { part: "radius" }),
        axis(180, 210, 440, 210, { part: "radius" }),
        square(...far, touch + 180, { part: "radius" }),
        dot(...far, { part: "touch", tone: "action" }),
        text(232, 92, "T", { part: "touch", tone: "action", at: "start" }),
        text(218, 178, "r", { part: "radius", at: "start" }),
        text(320, 240, "d", { part: "radius" }),
      ],
    },
    belt: {
      label:
        "Two pulleys of different size. Two straight lines touch both circles, like an open belt.",
      draw: [
        circle(180, 210, 100, [], { part: "circles" }),
        circle(500, 210, 56, [], { part: "circles" }),
        dot(180, 210, { part: "circles" }),
        dot(500, 210, { part: "circles" }),
        [1, -1].map((way) => [
          line(
            ...toward(180, 210, way * 82.1, 100),
            ...toward(500, 210, way * 82.1, 56),
            { part: "lines", tone: "action" },
          ),
          dot(...toward(180, 210, way * 82.1, 100), {
            part: "ends",
            tone: "action",
          }),
          dot(...toward(500, 210, way * 82.1, 56), {
            part: "ends",
            tone: "action",
          }),
        ]),
        text(340, 62, "TAN", { part: "ends", tone: "action" }),
      ],
    },
    polygon: {
      label:
        "Two hexagons with the same dashed circle. The left one lies in the circle, with its corners on it. The right one lies around the circle, and its flat sides touch it.",
      draw: [
        circle(170, 180, 100, [], { part: "in", dashed: true }),
        polygon(170, 180, 100, 6, { part: "in" }),
        line(170, 180, 270, 180, { part: "in inside", tone: "action" }),
        text(220, 206, "r", { part: "in inside", tone: "action" }),
        text(170, 326, "inscribed", { part: "in" }),
        circle(500, 180, 100, [], { part: "out", dashed: true }),
        polygon(500, 180, 100 / cos(30), 6, { part: "out" }),
        line(500, 180, 500, 80, { part: "out outside", tone: "action" }),
        text(518, 136, "r", {
          part: "out outside",
          tone: "action",
          at: "start",
        }),
        text(500, 326, "circumscribed", { part: "out" }),
      ],
    },
    snaps: {
      head: ["Snap", "Type", "Catches"],
      rows: [
        ["Endpoint", "`END`", "end of a line"],
        ["Midpoint", "`MID`", "middle of a line"],
        ["Center", "`CEN`", "centre of a circle"],
        ["Tangent", "`TAN`", "touching point"],
        ["Perpendicular", "`PER`", "right angle"],
      ],
    },
    board: {
      points: [
        "Bisector: two arcs with one radius",
        "Tangent: at a right angle to the radius",
        "Its length: $\\sqrt{d^2 - r^2}$",
        "Hexagon in a circle: its side is $r$",
        "Nut: circumscribed, $r$ = half the key",
      ],
    },
  },
  scenes: [
    {
      id: "bisect",
      title: "The middle of a line",
      lines: [
        {
          say: "How do you find the middle of a line without measuring? Take a compass, wider than half of the line.",
          cue: "bisect:base",
        },
        {
          say: "Draw an arc around A, and one with the same radius around B. They cross twice.",
          cue: "bisect:arcs,cross",
        },
        {
          say: "Both crossings are equally far from A and B. So the line through them hits the middle, at a right angle.",
          cue: "bisect:cross,middle",
        },
        {
          say: "In CAD, a snap does this for you. But you still have to know which point you need.",
          cue: "snaps:2",
        },
      ],
      stop: {
        question:
          "The line AB is 80 mm long. Which radius is too small for the two arcs?",
        say: "You know how long the line is. Which radius is too small for the two arcs?",
        choices: ["35 mm", "45 mm", "60 mm", "80 mm"],
        answer: 0,
        because:
          "The arcs have to reach over the middle, which is 40 mm away. With 35 mm they never meet.",
      },
    },
    {
      id: "tangent",
      title: "A line that only touches",
      lines: [
        {
          say: "A tangent touches a circle in one point, and doesn't cut it. From a point outside there are two of them.",
          cue: "tangent:circle,point,line",
        },
        {
          say: "Remember one thing: the radius to the touching point stands at a right angle on the tangent.",
          cue: "tangent:radius,touch,line",
        },
        {
          say: "So O, T and P make a triangle with a right angle, and you can work out how long the tangent is.",
          cue: "tangent:radius,line,touch",
          formula: "\\overline{PT} = \\sqrt{d^2 - r^2}",
        },
        {
          say: "Two pulleys with a belt are the same thing twice. Start a line, use the tangent snap on one circle, and again on the other.",
          cue: "belt:circles,lines,ends",
          formula: "",
        },
      ],
      stop: {
        question:
          "A point lies 13 mm from the middle of a circle, whose radius is 5 mm. How long is the tangent?",
        say: "You know the radius of a circle, and how far a point is from its middle. How long is the tangent?",
        choices: ["8 mm", "12 mm", "13.9 mm", "18 mm"],
        answer: 1,
        because:
          "$\\sqrt{13^2 - 5^2} = \\sqrt{144} = 12$ mm. The 13 mm are the longest side of the triangle.",
      },
    },
    {
      id: "polygon",
      title: "Hexagons and other polygons",
      lines: [
        {
          say: "The polygon command asks for the number of sides, the centre, and then one letter: I or C.",
          cue: "polygon:in,out",
        },
        {
          say: "I means inscribed. The corners lie on the circle, and the side of a hexagon is as long as the radius.",
          cue: "polygon:in",
          formula: "s = r",
        },
        {
          say: "C means circumscribed. The flat sides touch the circle, so the radius is half the way from flat to flat.",
          cue: "polygon:out",
          formula: "s = \\dfrac{2r}{\\sqrt{3}}",
        },
        {
          say: "A nut is given by the size of its key, from flat to flat. So for a nut you always take C.",
          cue: "polygon:outside,out",
        },
      ],
    },
    {
      id: "snaps",
      title: "Let the snap find the point",
      lines: [
        {
          say: "All of this only works with exact points. Never place them by eye.",
          cue: "snaps:1",
          formula: "",
        },
        {
          say: "Switch object snap on with F three. Or type three letters while a command waits for a point.",
          cue: "snaps:5",
        },
        {
          say: "Does it catch the wrong point, because many lie close together? Zoom in, or type the letters of the one you want.",
          cue: "snaps:5",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Explain the bisector, and why the arcs need the same radius.",
          cue: "board:1",
        },
        {
          say: "Draw a tangent, and show its right angle.",
          cue: "board:3",
        },
        {
          say: "And say when you take an inscribed polygon, and when a circumscribed one.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [r, d] = rand.of([
      [15, 39],
      [20, 52],
      [16, 34],
      [21, 35],
    ] as const);
    const long = Math.sqrt(d * d - r * r);
    const key = rand.of([13, 17, 19, 24]);
    const inside = rand.of([12, 18, 25]);
    const part = rand.of([70, 90, 110]);
    return [
      number(
        `A point lies ${d} mm from the middle of a circle with a radius of ${r} mm. How long is the tangent from the point to the circle?`,
        long,
        "mm",
        `$\\sqrt{${d}^2 - ${r}^2} = ${tidy(long, 2)}$ mm.`,
        1,
      ),
      number(
        `A hexagon nut is ${key} mm wide from flat to flat. You draw it circumscribed. Which radius do you type?`,
        key / 2,
        "mm",
        `The circle touches both flats, so its radius is half of ${key} mm: ${key / 2} mm.`,
        0.5,
      ),
      number(
        `A hexagon nut is ${key} mm wide from flat to flat. How far is it from corner to corner? One decimal is enough.`,
        key / cos(30),
        "mm",
        `$${key}/\\cos 30° = ${tidy(key / cos(30), 1)}$ mm. One side is half of that, ${tidy(key * tan(30), 1)} mm.`,
        1,
      ),
      number(
        `A hexagon is inscribed in a circle with a radius of ${inside} mm. How long is one of its sides?`,
        inside,
        "mm",
        "The hexagon consists of six triangles with three equal sides. So its side is as long as the radius.",
        0.5,
      ),
      choice(
        rand,
        `You want the middle of a line of ${part} mm with a compass. Which radius works for both arcs?`,
        [
          `${tidy(part * 0.7, 0)} mm`,
          `${tidy(part * 0.3, 0)} mm`,
          `${tidy(part * 0.4, 0)} mm`,
          `${tidy(part * 0.2, 0)} mm`,
        ],
        `The radius has to be bigger than half of the line, which is ${part / 2} mm. Only then do the arcs cross.`,
      ),
      sort(
        rand,
        "Which object snap do you need?",
        {
          Endpoint: ["To close a rectangle at its corner"],
          Midpoint: ["To start an axis halfway along an edge"],
          Tangent: ["To lay a belt around two pulleys"],
          Center: ["To put a second hole into the first one"],
        },
        "Each snap catches one kind of point. Two holes in each other share their middle.",
      ),
      order(
        rand,
        "Put the steps for a belt around two pulleys in order.",
        [
          "Draw both circles at their distance",
          "Start a line with the tangent snap on the first circle",
          "End it with the tangent snap on the second circle",
          "Mirror this line at the axis of the two pulleys",
          "Trim the inner parts of the circles",
        ],
        "The circles come first, because the snap needs them. What you mirror has to exist before.",
      ),
    ];
  },
  viva: [
    {
      ask: "What is a perpendicular bisector?",
      say: "A line that cuts another one exactly in its middle, at a right angle. Each of its points is equally far from both ends.",
    },
    {
      ask: "Why must the compass be wider than half of the line?",
      say: "Otherwise the two arcs don't reach each other, and there is no crossing.",
    },
    {
      ask: "What is a tangent?",
      say: "A line that touches a circle in exactly one point. There it stands at a right angle to the radius.",
    },
    {
      ask: "How many tangents can you draw from a point to a circle?",
      say: "Two from outside, one if the point lies on the circle, and none from inside.",
    },
    {
      ask: "What is the difference between inscribed and circumscribed?",
      say: "An inscribed polygon has its corners on the circle. A circumscribed one has its sides on it, so it is a bit bigger.",
    },
    {
      ask: "Which one do you take for a bolt head?",
      say: "The circumscribed one, because the size of the key is measured from flat to flat.",
    },
    {
      ask: "How do you draw a hexagon with only a compass?",
      say: "Draw a circle, and step around it with the same radius. After six steps you are back at the start.",
    },
    {
      ask: "What is an object snap?",
      say: "It catches exact points of things that are already drawn, such as ends, middles, centres or tangent points.",
    },
    {
      ask: "How do you find the middle of a circle that is already drawn?",
      say: "In CAD with the center snap. On paper, take the bisectors of two chords. They cross in the middle.",
    },
    {
      ask: "How do you round a corner with a compass?",
      say: "Draw two lines inside, parallel to both edges and one radius away. They cross in the middle of the arc.",
    },
  ],
};
export default lesson;
