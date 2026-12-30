import { arrow, dot, line, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  bar,
  force,
  pin,
  push,
  roller,
  sin,
  span,
  tidy,
  wallPin,
} from "./parts-statics";

// Three bays of 4 m, 3 m high: 46 units for each metre.
const [ax, cx, ex, gx, low, high] = [64, 248, 432, 616, 262, 124];
const bridge = [
  line(ax, low, gx, low),
  line(ax, low, cx, high),
  line(cx, high, ex, high, { part: "top" }),
  line(cx, low, ex, high, { part: "slant" }),
  line(cx, low, ex, low, { part: "bottom" }),
  line(cx, low, cx, high),
  line(ex, low, ex, high),
  line(ex, high, gx, low),
  [
    [ax, low],
    [cx, low],
    [ex, low],
    [gx, low],
    [cx, high],
    [ex, high],
  ].map(([x, y]) => dot(x, y)),
  text(46, 238, "A"),
  text(cx, 94, "B"),
  text(226, 290, "C", { at: "end" }),
  text(ex, 94, "D"),
  text(ex, 292, "E"),
  text(636, 238, "G"),
  pin(ax, low),
  roller(gx, low),
  force(cx, low, 270, 76, { part: "load" }),
  text(226, 324, "18 kN", { part: "load", at: "end" }),
  line(326, 40, 326, 340, { part: "cut", tone: "action", dashed: true }),
  text(348, 40, "cut", { part: "cut", tone: "action", at: "start" }),
  span(ax, 372, cx, 372, "4 m", { part: "sizes" }),
  span(cx, 372, ex, 372, "4 m", { part: "sizes" }),
  span(ex, 372, gx, 372, "4 m", { part: "sizes" }),
  text(ex + 14, 222, "3 m", { part: "sizes", at: "start" }),
];

/** The right part, with the forces of the three cut bars. */
const right = [
  line(340, 90, 340, 300),
  line(340, 300, 620, 300),
  line(340, 90, 620, 300),
  dot(340, 90),
  dot(340, 300),
  dot(620, 300),
  text(364, 66, "D", { at: "start" }),
  text(364, 326, "E", { at: "start" }),
  text(646, 286, "G"),
  dot(60, 300, { part: "c" }),
  text(60, 334, "C", { part: "c" }),
  line(60, 300, 240, 300, { part: "c", dashed: true, tone: "soft" }),
  line(60, 300, 236, 168, { part: "c", dashed: true, tone: "soft" }),
  force(340, 90, 180, 130, { part: "top", tone: "action" }),
  text(196, 90, "F_{BD}", { part: "top", tone: "action", at: "end" }),
  force(340, 90, 216.87, 130, { part: "slant", tone: "action" }),
  text(214, 146, "F_{CD}", { part: "slant", tone: "action", at: "end" }),
  force(340, 300, 180, 100, { part: "bottom", tone: "action" }),
  text(286, 270, "F_{CE}", { part: "bottom", tone: "action" }),
  push(620, 306, 90, 96, { part: "g" }),
  text(600, 372, "6 kN", { part: "g", at: "end" }),
  text(356, 220, "3 m", { part: "sizes", at: "start" }),
  text(480, 328, "4 m", { part: "sizes" }),
  text(190, 332, "4 m", { part: "sizes" }),
];

/** A bracket: a beam on a wall, held by a strut from below. */
const bracket = (load: string) => [
  wallPin(190, 120),
  wallPin(190, 330),
  line(160, 152, 160, 298),
  bar(190, 120, 620, 120, 20, { part: "beam" }),
  bar(190, 330, 470, 120, 14, { part: "strut" }),
  dot(190, 120),
  dot(190, 330),
  dot(470, 120),
  text(206, 84, "B"),
  text(214, 356, "A"),
  text(470, 84, "C"),
  text(610, 84, "D"),
  force(610, 132, 270, 104, { part: "load", tone: "action" }),
  text(592, 216, load, { part: "load", tone: "action", at: "end" }),
  span(190, 40, 470, 40, "2 m", { other: true }),
  span(470, 40, 610, 40, "1 m", { other: true }),
  span(116, 120, 116, 330, "1.5 m", { other: true }),
];

/** The beam and the strut, taken apart. */
const apart = [
  bar(100, 110, 530, 110, 20, { part: "beam" }),
  dot(100, 110, { part: "beam" }),
  dot(380, 110, { part: "beam" }),
  text(122, 74, "B", { part: "beam" }),
  text(380, 74, "C", { part: "beam" }),
  text(520, 74, "D", { part: "beam" }),
  push(88, 110, 0, 76, { part: "b", tone: "action" }),
  text(40, 78, "B_x", { part: "b", tone: "action" }),
  push(100, 122, 90, 90, { part: "b", tone: "action" }),
  text(122, 190, "B_y", { part: "b", tone: "action", at: "start" }),
  push(380, 122, 36.87, 110, { part: "f", tone: "action" }),
  text(320, 140, "F", { part: "f", tone: "action", at: "end" }),
  force(520, 122, 270, 96, { part: "load" }),
  text(542, 180, "600 N", { part: "load", at: "start" }),
  bar(280, 370, 400, 280, 14, { part: "strut" }),
  dot(280, 370, { part: "strut" }),
  dot(400, 280, { part: "strut" }),
  text(304, 390, "A", { part: "strut", at: "start" }),
  text(380, 254, "C", { part: "strut", at: "end" }),
  arrow(468, 229, 406, 275.5, { part: "f other", tone: "action" }),
  text(486, 254, "F", { part: "f other", tone: "action", at: "start" }),
  arrow(224, 412, 274, 374.5, { part: "other", tone: "action" }),
  text(214, 380, "F", { part: "other", tone: "action", at: "end" }),
];

const lesson: Lesson = {
  id: "truss-sections",
  course: "ME 2155",
  title: "Trusses by sections, and frames",
  topics: ["Forces in truss and frames"],
  asked:
    "Frames came in the finals of 2017 and 2021 for 6 marks each: find the forces on their members. The final of 2023 asked for the difference between truss, frame and machine, for 4 marks. No paper has asked for the method of sections by name.",
  recap: "write",
  stages: {
    bridge: {
      label:
        "A truss of three bays. A, C, E and G are at the bottom, B and D on top. A load of 18 kilonewtons hangs at C. A dashed line cuts the bars BD, CD and CE.",
      draw: bridge,
    },
    right: {
      label:
        "The part to the right of the cut. The three cut bars pull on it to the left, and the support at G pushes up with 6 kilonewtons.",
      draw: right,
    },
    compare: {
      head: ["", "Members", "What for"],
      rows: [
        [
          "Truss",
          "Two forces each, loads at the joints",
          "Stands still: bridge, roof",
        ],
        [
          "Frame",
          "One or more with three forces or more",
          "Stands still: bracket, crane",
        ],
        [
          "Machine",
          "One or more with three forces or more",
          "Moves, and changes a force: pliers",
        ],
      ],
    },
    bracket: {
      label:
        "A beam BCD is pinned to a wall at B. A strut from the wall at A holds it at C. A load of 600 newtons hangs at its end D.",
      draw: bracket("600 N"),
    },
    apart: {
      label:
        "The beam and the strut, drawn apart. At C the strut pushes the beam up to the right with F, and the beam pushes the strut down to the left with F.",
      draw: apart,
    },
    write: {
      steps: [
        "Few bars wanted: cut through at most three unknown ones",
        "Draw one part, with the cut bars as tension",
        "Moments about the point where two of them meet",
        "Frame: reactions of the whole, then take it apart. Which members have only two forces?",
        "At each pin, equal and opposite forces on both members",
      ],
    },
  },
  scenes: [
    {
      id: "cut",
      title: "Cut it",
      lines: [
        {
          say: "Sometimes the question wants just one bar in the middle of a long truss. Going joint by joint would take too long.",
          cue: "bridge:top,load",
        },
        {
          say: "So find the reactions, and then cut the truss in two. The cut may pass through three unknown bars at most.",
          cue: "bridge:cut,top,slant,bottom,sizes",
          formula: "G = \\dfrac{18 \\times 4}{12} = 6\\ \\text{kN}",
        },
        {
          say: "Keep the simpler part, and draw it free. Each cut bar becomes a force. Again we guess that it pulls.",
          cue: "right:top,slant,bottom,g",
        },
      ],
    },
    {
      id: "equations",
      title: "Three equations",
      lines: [
        {
          say: "This part is a rigid body, so it gives three equations. Choose them so that each one holds just one unknown.",
          cue: "right",
          formula: "\\sum F_x = \\sum F_y = \\sum M = 0",
        },
        {
          say: "For the top bar, take moments about C. The other two cut bars go through C, so they drop out.",
          cue: "right:c,top,g,sizes",
          formula: "48 + 3F_{BD} = 0, \\quad F_{BD} = -16",
        },
        {
          say: "For the bottom bar, take moments about D.",
          cue: "right:bottom,g,sizes",
          formula: "24 - 3F_{CE} = 0, \\quad F_{CE} = 8",
        },
        {
          say: "The slanting bar is the only one with an up and down part. So the vertical sum gives it.",
          cue: "right:slant,g",
          formula: "6 - \\tfrac{3}{5}F_{CD} = 0, \\quad F_{CD} = 10",
        },
        {
          say: "Minus means compression again. The top of this bridge is pushed together, and the bottom is pulled.",
          cue: "bridge:top,bottom,slant",
          formula:
            "\\text{BD: 16 C} \\quad \\text{CD: 10 T} \\quad \\text{CE: 8 T}",
        },
      ],
      stop: {
        question:
          "You cut three bars. Two of them meet at a point K. What does the moment equation about K give?",
        choices: [
          "The force in the third bar",
          "The forces in the two bars that meet at K",
          "The reaction of the support",
          "All three forces together",
        ],
        answer: 0,
        because:
          "Two of the forces go through K and have no arm there. So only the third force is left as an unknown.",
      },
    },
    {
      id: "frames",
      title: "Frames",
      lines: [
        {
          say: "Now a bracket on a wall. The strut pushes up on the beam at C, and the load hangs at its end. So the beam also bends.",
          cue: "bracket",
        },
        {
          say: "This is a frame. At least one of its members carries three forces or more, so its force does not run along it.",
          cue: "compare:2",
        },
        {
          say: "A machine is built in the same way. But its parts move, and it changes a force, like pliers do.",
          cue: "compare:3",
        },
        {
          say: "Does any member have only two pins, and no load between them? The strut does. So it is a two-force member, and its force runs from A to C.",
          cue: "bracket:strut",
        },
      ],
    },
    {
      id: "apart",
      title: "Take it apart",
      lines: [
        {
          say: "Take the frame apart at its pins, and draw each member alone.",
          cue: "apart",
        },
        {
          say: "At C, the strut pushes the beam with F. So the beam pushes the strut with F too, in the opposite direction. That is Newton's third law.",
          cue: "apart:f,strut",
        },
        {
          say: "Take moments about B on the beam. The slope of the strut is three to four, so three fifths of F point up.",
          cue: "apart:beam,f,load",
          formula: "\\tfrac{3}{5}F \\times 2 = 600 \\times 3, \\quad F = 1500",
        },
        {
          say: "So at C the beam feels twelve hundred newtons to the right, and nine hundred up.",
          cue: "apart:f,beam",
          formula: "C_x = 1200\\ \\text{N}, \\quad C_y = 900\\ \\text{N}",
        },
        {
          say: "The two sums give the wall. Both come out negative, so the wall pulls the beam to the left, and down.",
          cue: "apart:b,beam",
          formula: "B_x = -1200\\ \\text{N}, \\quad B_y = -300\\ \\text{N}",
        },
      ],
      stop: {
        question:
          "At a pin, member 1 gets 400 N to the right from member 2. What does member 2 get from member 1?",
        say: "At a pin, the first member gets four hundred newtons to the right from the second one. What does the second member get from the first?",
        choices: [
          "400 N to the right",
          "200 N to the left",
          "Nothing, the pin takes it",
          "400 N to the left",
        ],
        answer: 3,
        because:
          "Action and reaction are equal and opposite. Drawing the same direction on both members is the most common mistake in frames.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "For a few bars of a truss, cut through the bar you want, and through three unknown bars at most.",
          cue: "write:1",
        },
        {
          say: "Draw one of the two parts, with tension in every cut bar.",
          cue: "write:2",
        },
        {
          say: "Take moments about the point where two of these bars meet.",
          cue: "write:3",
        },
        {
          say: "For a frame, draw all members apart. Mark the ones with only two forces first.",
          cue: "write:4",
        },
        {
          say: "Turn the arrows around on the second member of each pin. Give every force as its two components, on each member.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const r = rand.of([12, 15, 20]);
    const away = rand.of([4, 6, 8]);
    const tall = rand.of([2, 3, 4]);
    const shear = rand.of([9, 14, 22]);
    const slope = rand.of([40, 45, 60]);
    const load = rand.of([200, 350, 500]);
    const inner = rand.of([1, 1.2, 1.5]);
    const outer = rand.of([0.5, 1]);
    const lean = rand.of([30, 40, 45]);
    const strut = (load * (inner + outer)) / (inner * sin(lean));
    return [
      number(
        `A truss is cut, and you keep the right part. The only other force on it is a reaction of ${r} kN up. It acts ${away} m to the right of the point where two of the cut bars meet. The third cut bar is horizontal, ${tall} m above that point. How big is its force, without the sign?`,
        (r * away) / tall,
        "kN",
        `Moments about that point: $${r} \\times ${away} = F \\times ${tall}$, so $F = ${tidy((r * away) / tall)}$ kN. It is a compression, because the bar is on top.`,
      ),
      number(
        `The cut part of a truss gets ${shear} kN up from its support, and no load. Two of the cut bars are horizontal. The third makes ${slope}° with the horizontal. How big is its force?`,
        shear / sin(slope),
        "kN",
        `Only the slanting bar has a vertical part: $F\\sin ${slope}^\\circ = ${shear}$, so $F = ${tidy(shear / sin(slope))}$ kN.`,
      ),
      sort(
        rand,
        "Truss, frame or machine?",
        {
          Truss: ["A bridge of bars with loads at the joints"],
          Frame: [
            "A shelf bracket with a load in the middle of its beam",
            "A crane that stands still, with a boom that bends",
          ],
          Machine: ["A pair of pliers", "A bench vice"],
        },
        "Look for a member with three forces or more. Without one it is a truss. With one, ask whether it stands still or passes a force on by moving.",
      ),
      choice(
        rand,
        "You want the force in one lower bar of a truss. You cut this bar, the top bar and a diagonal. Where do you take moments?",
        [
          "Where the top bar and the diagonal meet",
          "Where the lower bar and the diagonal meet",
          "At the support",
          "In the middle of the lower bar",
        ],
        "There the top bar and the diagonal have no arm. So the lower bar is the only unknown.",
      ),
      number(
        `A beam is pinned to a wall at B. A strut holds it at C, ${inner} m from B, and makes ${lean}° with the beam. A load of ${load} N hangs ${tidy(inner + outer, 2)} m from B. How big is the force in the strut?`,
        strut,
        "N",
        `Moments about B: $F\\sin ${lean}^\\circ \\times ${inner} = ${load} \\times ${tidy(inner + outer, 2)}$, so $F = ${tidy(strut)}$ N.`,
      ),
      order(
        rand,
        "Find the forces on every member of a frame. Put the steps in order.",
        [
          "Draw the whole frame, and find what you can of its reactions",
          "Take it apart, and see which members have only two forces",
          "Draw each member with opposite forces at the common pins",
          "Write the three equations of a member with a known load",
          "Carry the forces that you found over to the next member",
        ],
        "The two-force members come early, because they tell you directions for free.",
      ),
      choice(
        rand,
        "Why can't you use the method of joints on a frame?",
        [
          "Some members bend, so their force does not run along them",
          "A frame has too many joints",
          "A frame has no pins",
          "The supports of a frame give no reactions",
        ],
        "The method of joints needs bars with just two forces. A member with three forces or more has to be drawn as a whole body.",
      ),
    ];
  },
  written: [
    (rand) => {
      const w = rand.of([400, 800, 1000]);
      const f = (w * 3) / (2 * 0.6);
      return {
        ask: `A load W = ${w} N hangs at the end of the frame. A, B and C are pins. Find the components of all forces on the member BCD.`,
        guide: [
          [
            1,
            "AC has pins at its ends and no load. So it is a two-force member, and its force F runs along AC, with the slope 3 to 4",
          ],
          [
            1.5,
            `Free body diagram of BCD: $B_x$ and $B_y$ at B, F at C up to the right, ${w} N down at D`,
          ],
          [
            1.5,
            `Moments about B: $0.6F \\times 2 = ${w} \\times 3$, so $F = ${f}$ N, compression in AC`,
          ],
          [
            1,
            `At C: $C_x = 0.8F = ${tidy(0.8 * f)}$ N to the right, $C_y = 0.6F = ${tidy(0.6 * f)}$ N up`,
          ],
          [
            1,
            `At B: $B_x = ${tidy(0.8 * f)}$ N to the left, $B_y = ${tidy(0.6 * f)} - ${w} = ${tidy(0.6 * f - w)}$ N down`,
          ],
        ],
        figure: {
          label:
            "A beam BCD pinned to a wall at B, held at C by the strut AC from below, with a load at D.",
          draw: bracket("W"),
        },
      };
    },
    () => ({
      ask: "What is a truss? Give the differences between a truss, a frame and a machine, with an example of each.",
      guide: [
        [
          1,
          "Truss: straight members, pinned at their ends, loaded only at the joints. Example: a roof or a bridge",
        ],
        [
          1,
          "In a truss every member has two forces, so there is only tension or compression. A frame and a machine have at least one member with three forces or more, which also bends",
        ],
        [
          1,
          "Truss and frame stand still and carry loads. A machine has moving parts, and passes on and changes forces",
        ],
        [
          1,
          "Method: joints or sections for a truss. A frame or a machine is taken apart, member by member. Examples: a crane or bracket, and pliers",
        ],
      ],
    }),
  ],
  past: {
    test: [],
    final: [
      "2ff62088-30da-400b-b1f8-b2109538e71a",
      "a289f59c-6e14-4a48-8fac-b7c7c4e280ef",
      "5d0743e1-4419-444a-8bc9-d2d4b350a821",
    ],
  },
};
export default lesson;
