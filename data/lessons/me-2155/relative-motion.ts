import { arrow, box, circle, dot, line, path, text } from "@/lib/lessons/draw";
import { choice, number, order } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { lift, onCable, vector } from "./parts-dynamics";
import { arc, surface, tidy } from "./parts-statics";

/** A bus and a car on one road. Two pixels for one km/h. */
const road = [
  surface(20, 320, 660, 320, { tone: "soft" }),
  box(60, 200, 200, 92, [], { part: "bus" }),
  path("M80 216h34v30h-34zM128 216h34v30h-34zM176 216h34v30h-34z", {
    part: "bus",
  }),
  circle(104, 302, 17, [], { part: "bus" }),
  circle(214, 302, 17, [], { part: "bus" }),
  text(160, 268, "B", { part: "bus" }),
  arrow(160, 168, 280, 168, { part: "bus" }),
  text(160, 136, "60 km/h", { part: "bus" }),
  path("M400 294V262L426 256L452 228H506L530 256L552 262V294z", {
    part: "car",
  }),
  circle(436, 304, 15, [], { part: "car" }),
  circle(518, 304, 15, [], { part: "car" }),
  text(478, 272, "A", { part: "car" }),
  arrow(456, 196, 636, 196, { part: "car" }),
  text(546, 164, "90 km/h", { part: "car" }),
];

/** The three velocities on one line, five pixels for one km/h. */
const sum = [
  arrow(110, 130, 560, 130, { part: "a" }),
  text(335, 98, "v_A = 90", { part: "a" }),
  arrow(110, 230, 410, 230, { part: "b" }),
  text(260, 264, "v_B = 60", { part: "b" }),
  arrow(410, 230, 560, 230, { part: "rel", tone: "action" }),
  text(486, 264, "30", { part: "rel", tone: "action" }),
  text(486, 312, "A seen from B", { part: "rel", tone: "action" }),
  line(110, 112, 110, 248, { tone: "soft", dashed: true }),
  line(560, 112, 560, 248, { tone: "soft", dashed: true }),
];

/** A fixed frame, and one that moves with B without turning. */
const frames = [
  arrow(90, 360, 240, 360),
  arrow(90, 360, 90, 220),
  text(66, 372, "O", { at: "end" }),
  text(262, 360, "x"),
  text(90, 198, "y"),
  arrow(400, 290, 550, 290, { part: "moving", tone: "action" }),
  arrow(400, 290, 400, 190, { part: "moving", tone: "action" }),
  text(572, 290, "x'", { part: "moving", tone: "action", at: "start" }),
  text(376, 200, "y'", { part: "moving", tone: "action", at: "end" }),
  arrow(90, 360, 393, 292, { part: "rb" }),
  text(306, 344, "r_B", { part: "rb" }),
  arrow(400, 290, 508, 58, { part: "rel", tone: "action" }),
  text(474, 176, "r_{A/B}", { part: "rel", tone: "action", at: "start" }),
  arrow(90, 360, 504, 56, { part: "ra" }),
  text(262, 194, "r_A", { part: "ra" }),
  dot(400, 290, { part: "moving rb" }),
  text(414, 322, "B", { part: "moving rb", at: "start" }),
  dot(510, 52, { part: "ra rel" }),
  text(532, 40, "A", { part: "ra rel", at: "start" }),
];

/** Two cars at a crossing, three pixels for one km/h. */
const crossing = [
  arrow(230, 350, 410, 350, { part: "a" }),
  text(320, 384, "v_A = 60", { part: "a" }),
  arrow(230, 350, 230, 110, { part: "b" }),
  text(212, 230, "v_B = 80", { part: "b", at: "end" }),
  arrow(410, 350, 232, 112, { part: "rel", tone: "action" }),
  text(350, 214, "v_{B/A}", { part: "rel", tone: "action", at: "start" }),
  arc(410, 350, 56, 126.9, 180, { part: "angle" }),
  text(346, 322, "53°", { part: "angle", small: true, at: "end" }),
  dot(230, 350),
  vector(560, 330, 90, 90, "N", { part: "n", tone: "soft" }),
];

const lesson: Lesson = {
  id: "relative-motion",
  course: "ME 2155",
  title: "Relative motion, and blocks on a cable",
  topics: ["Motion relative to frame in translation"],
  asked:
    "In the finals of 2020, 2021, 2023, 2024 and 2025, for 5 or 6 marks each time. Most ask for the velocities of blocks, a lift and pieces of a cable. Once it was two cars on one road.",
  recap: "write",
  stages: {
    road: {
      label:
        "A bus B drives to the right with 60 km/h. In front of it a car A drives to the right with 90 km/h.",
      draw: road,
    },
    sum: {
      label:
        "Arrows on one line. The velocity of A, 90, is as long as the velocity of B, 60, and the velocity of A seen from B, 30, together.",
      draw: sum,
    },
    frames: {
      label:
        "A fixed frame with the origin O, and a second frame that moves with B. Its axes stay parallel to the fixed ones. The position of A is the position of B plus the arrow from B to A.",
      draw: frames,
    },
    crossing: {
      label:
        "From one point, the velocity of A points to the east with 60 and that of B to the north with 80. The arrow from the tip of A to the tip of B is the velocity of B relative to A.",
      draw: crossing,
    },
    cable: {
      label:
        "Block A on a table. Its cable runs over a pulley at the edge, down around a pulley on block B, and up to the ceiling.",
      draw: onCable(),
    },
    write: {
      steps: [
        "Fixed lines, one coordinate for each block",
        "Cable length: count each piece that changes",
        "Differentiate: $v$, and again: $a$",
        "Read the signs: which way is plus?",
        "Relative: $v_{C/B} = v_C - v_B$",
      ],
    },
  },
  scenes: [
    {
      id: "frame",
      title: "Two observers",
      lines: [
        {
          say: "You sit in a bus that drives sixty kilometres per hour. A car in front drives ninety. For you, it moves away with only thirty.",
          text: "You sit in a bus that drives 60 km/h. A car in front drives 90. For you, it moves away with only 30.",
          cue: "road",
        },
        {
          say: "So a velocity depends on who looks. This one is the velocity of A relative to B. That means: A, seen from B.",
          cue: "sum:rel,a,b",
          formula: "v_{A/B} = 90 - 60 = 30\\ \\text{km/h}",
        },
        {
          say: "Let a second pair of axes travel with B, without ever turning. That is a frame in translation.",
          cue: "frames:moving",
          formula: "",
        },
        {
          say: "The position of A is the position of B, plus A seen from B.",
          cue: "frames:ra,rb,rel",
          formula: "\\vec r_A = \\vec r_B + \\vec r_{A/B}",
        },
        {
          say: "Differentiate it, and the same is true for the velocities. Once more, and it is true for the accelerations.",
          cue: "frames:ra,rb,rel",
          formula: "\\vec v_A = \\vec v_B + \\vec v_{A/B}",
        },
      ],
      stop: {
        question:
          "A runs to the right with 5 m/s, and B to the left with 3 m/s. What is $v_{A/B}$?",
        say: "A runs to the right with five metres per second, and B to the left with three. What is the velocity of A relative to B?",
        choices: [
          "2 m/s to the right",
          "8 m/s to the left",
          "8 m/s to the right",
          "2 m/s to the left",
        ],
        answer: 2,
        because:
          "Take right as plus: $v_{A/B} = 5 - (-3) = 8$ m/s. B sees A running away to the right. A sees B with 8 m/s to the left.",
      },
    },
    {
      id: "triangle",
      title: "In two directions",
      lines: [
        {
          say: "A drives east, and B drives north. What does A see? Draw both velocities from one point.",
          cue: "crossing:a,b,n",
        },
        {
          say: "The relative velocity runs from the tip of v A to the tip of v B. Here A sees B move to the north-west with one hundred.",
          text: "The relative velocity runs from the tip of $\\vec v_A$ to the tip of $\\vec v_B$. Here A sees B move to the north-west with 100 km/h.",
          cue: "crossing:rel,a,b,angle",
          formula: "\\vec v_{B/A} = \\vec v_B - \\vec v_A",
        },
        {
          say: "Do two cars share one road? Then measure both from the same origin. They meet when their positions are equal.",
          cue: "road:car,bus",
          formula: "x_A = x_B",
        },
      ],
    },
    {
      id: "cable",
      title: "Blocks on a cable",
      lines: [
        {
          say: "Now the usual exam question. A slides along a table, and its cable pulls B up. How fast is B?",
          cue: "cable:a,b,left,right,top",
        },
        {
          say: "Measure each block from something that never moves. For A it is the pulley at the edge, and for B the ceiling.",
          cue: "cable:coords,a,b",
        },
        {
          say: "The cable can't stretch. Its length is x A once, y B twice, and some pieces that never change.",
          text: "The cable can't stretch. Its length is $x_A$ once, $y_B$ twice, and some pieces that never change.",
          cue: "cable:coords,left,right,top",
          formula: "x_A + 2y_B + \\text{constant} = L",
        },
        {
          say: "Differentiate, and the length and the constant are gone. Do it again for the accelerations.",
          cue: "cable:coords,left,right,top",
          formula: "v_A + 2v_B = 0 \\qquad a_A + 2a_B = 0",
        },
        {
          say: "A moves away from its pulley with four metres per second. So B gets minus two. Our y points down, so minus means up.",
          text: "A moves away from its pulley with 4 m/s. So B gets $-2$ m/s. Our $y$ points down, so minus means up.",
          cue: "cable:a,b,v",
          formula: "v_B = -\\dfrac{v_A}{2} = -2\\ \\text{m/s}",
        },
      ],
      stop: {
        question:
          "Now B hangs from three pieces of the same cable. A moves away with 6 m/s. How fast is B?",
        say: "Now B hangs from three pieces of the same cable. A moves away with six metres per second. How fast is B?",
        choices: ["6 m/s", "18 m/s", "3 m/s", "2 m/s"],
        answer: 3,
        because:
          "$x_A + 3y_B$ is constant, so $v_A + 3v_B = 0$. Three pieces have to get shorter together, and each gets a third.",
      },
    },
    {
      id: "points",
      title: "Points of the cable",
      lines: [
        {
          say: "Exams also ask for pieces of the cable. Piece C runs over the pulley to A. So it goes up as fast as A goes left.",
          cue: "cable:left,top,a",
          formula: "v_C = -4\\ \\text{m/s}",
        },
        {
          say: "Piece D ends at the ceiling. So it does not move at all.",
          cue: "cable:right",
          formula: "v_D = 0",
        },
        {
          say: "How fast is C, seen from B? Subtract, as before. C still goes up, but only with two metres per second.",
          text: "How fast is C, seen from B? Subtract, as before. C still goes up, but only with 2 m/s.",
          cue: "cable:left,b,v",
          formula: "v_{C/B} = -4 - (-2) = -2\\ \\text{m/s}",
        },
      ],
      stop: {
        question: "B moves up with 2 m/s, and D is at rest. What is $v_{D/B}$?",
        say: "B moves up with two metres per second, and D is at rest. What is the velocity of D relative to B?",
        choices: ["2 m/s down", "0", "2 m/s up", "4 m/s down"],
        answer: 0,
        because:
          "With down as plus: $v_{D/B} = 0 - (-2) = +2$ m/s. Somebody who sits on B sees the cable D come down.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw the fixed lines, and give each block its own coordinate, with an arrow for plus.",
          cue: "write:1",
        },
        {
          say: "Write the length of the cable. Count every piece that gets longer or shorter.",
          cue: "write:2",
        },
        {
          say: "Differentiate once for the velocities, and twice for the accelerations.",
          cue: "write:3",
        },
        {
          say: "Then say each direction in words. A minus alone is not an answer.",
          cue: "write:4",
        },
        {
          say: "For a relative velocity, subtract the velocity of the one who looks.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [a, b] = rand.of([
      [80, 60],
      [100, 70],
      [90, 50],
    ]);
    const [e, n] = rand.of([
      [30, 40],
      [50, 120],
      [60, 45],
    ]);
    const strands = rand.of([2, 3]);
    const pull = rand.of([1.2, 1.8, 2.4]);
    const wind = rand.of([0.6, 1.2, 1.8]);
    const time = rand.of([2, 4, 5]);
    const fast = rand.of([10, 15, 20]);
    const meet = rand.of([10, 12, 20]);
    const gap = fast * meet + 0.5 * meet * meet;
    const up = rand.of([1.5, 2, 3]);
    const words = strands === 2 ? "two" : "three";
    return [
      number(
        `Two trains pass each other on parallel tracks. A drives ${a} km/h to the east, and B drives ${b} km/h to the west. How fast is A, seen from B?`,
        a + b,
        "km/h",
        `East is plus: $v_{A/B} = ${a} - (-${b}) = ${a + b}$ km/h.`,
      ),
      number(
        `Boat A goes east with ${e} km/h, and boat B goes north with ${n} km/h. How fast is B, seen from A?`,
        Math.hypot(e, n),
        "km/h",
        `$\\vec v_{B/A} = \\vec v_B - \\vec v_A$ has the parts ${e} to the west and ${n} to the north. So $\\sqrt{${e}^2 + ${n}^2} = ${Math.hypot(e, n)}$ km/h.`,
      ),
      number(
        `A cable runs from a sliding block A over a fixed pulley to a load B. The load hangs from ${words} pieces of the cable. A moves away from the pulley with ${pull} m/s. How fast does the load rise?`,
        pull / strands,
        "m/s",
        `$x_A + ${strands}y_B$ is constant, so $v_A + ${strands}v_B = 0$. The size of $v_B$ is $${pull}/${strands} = ${tidy(pull / strands, 2)}$ m/s.`,
      ),
      number(
        `A winch pulls in cable from rest with ${wind} m/s². The load hangs from ${words} pieces of this cable. How far has the load risen after ${time} s?`,
        (0.5 * (wind / strands) * time * time) as number,
        "m",
        `The load gets $${wind}/${strands} = ${tidy(wind / strands, 2)}$ m/s². So it rises $\\tfrac12 \\times ${tidy(wind / strands, 2)} \\times ${time}^2 = ${tidy(0.5 * (wind / strands) * time * time, 2)}$ m.`,
      ),
      choice(
        rand,
        `A lift E goes up with ${up} m/s. Its counterweight W hangs on the other end of a cable that runs over a fixed pulley. What is $v_{W/E}$?`,
        [`${2 * up} m/s down`, `${up} m/s down`, "0", `${2 * up} m/s up`],
        `$y_E + y_W$ is constant, so W goes down with ${up} m/s. Down is plus: $v_{W/E} = ${up} - (-${up}) = ${2 * up}$ m/s.`,
      ),
      number(
        `Two cars drive towards each other and are ${gap} m apart. A keeps ${fast} m/s. B starts from rest with 1 m/s². After how many seconds do they meet?`,
        meet,
        "s",
        `Measure both from where A starts: $${fast}t = ${gap} - \\tfrac12t^2$. The positive root is $t = ${meet}$ s.`,
      ),
      order(
        rand,
        "How do you find the velocity of a block that hangs on a cable? Put the steps in order.",
        [
          "Choose fixed lines and coordinates",
          "Write the length of the cable",
          "Differentiate it with respect to time",
          "Put in the velocity that you know",
          "Turn the sign into a direction",
        ],
        "The length of the cable is what joins the blocks. It never changes, so its derivative is zero.",
      ),
    ];
  },
  written: [
    (rand) => {
      const v = rand.of([1.2, 1.5, 2.5]);
      return {
        ask: `The lift E moves up with a constant velocity of ${v} m/s. Motor M winds the cable C. Find (i) the velocity of the cable C, (ii) the velocity of the counterweight W, (iii) the velocity of C relative to E, (iv) the velocity of W relative to E.`,
        guide: [
          [
            1,
            "Coordinates down from the ceiling: $y_C$, $y_E$, $y_W$. Down is plus, so $v_E = -" +
              v +
              "$ m/s",
          ],
          [
            1.5,
            `(i) $y_C + 2y_E$ is constant: $v_C = -2v_E = +${2 * v}$ m/s, down`,
          ],
          [1.5, `(ii) $y_W + y_E$ is constant: $v_W = -v_E = +${v}$ m/s, down`],
          [
            1,
            `(iii) $v_{C/E} = ${2 * v} - (-${v}) = ${tidy(3 * v)}$ m/s, down`,
          ],
          [1, `(iv) $v_{W/E} = ${v} - (-${v}) = ${2 * v}$ m/s, down`],
        ],
        figure: {
          label:
            "A motor M on the ground winds the cable C. The cable runs over a pulley at the top, down around a pulley on the lift E, and up to the ceiling. A second cable runs from E over another pulley to the counterweight W.",
          draw: lift,
        },
      };
    },
    (rand) => {
      const a = rand.of([0.8, 1.2, 1.6]);
      const t = rand.of([2, 3, 5]);
      const [vA, vB] = [a * t, (a * t) / 2];
      return {
        ask: `Block A starts from rest and moves away from the pulley with a constant acceleration of ${a} m/s². Find (i) the acceleration of B, (ii) the velocity of B and how far it has moved after ${t} s, (iii) how fast B moves relative to A at that moment.`,
        guide: [
          [1, "$x_A + 2y_B$ = constant, with both coordinates in a sketch"],
          [1, `(i) $a_B = -a_A/2 = -${tidy(a / 2, 2)}$ m/s², so it is up`],
          [
            1.5,
            `(ii) $v_B = ${tidy(a / 2, 2)} \\times ${t} = ${tidy(vB, 2)}$ m/s, up, and $\\tfrac12 \\times ${tidy(a / 2, 2)} \\times ${t}^2 = ${tidy(0.25 * a * t * t, 2)}$ m, up`,
          ],
          [
            1.5,
            `(iii) $v_A = ${tidy(vA, 2)}$ m/s to the left. $\\vec v_{B/A} = \\vec v_B - \\vec v_A$ has the size $\\sqrt{${tidy(vA, 2)}^2 + ${tidy(vB, 2)}^2} = ${tidy(Math.hypot(vA, vB), 2)}$ m/s`,
          ],
        ],
        figure: {
          label:
            "Block A on a table. Its cable runs over a pulley at the edge, down around a pulley on block B, and up to the ceiling.",
          draw: onCable(false),
        },
      };
    },
  ],
  past: {
    test: [],
    final: [
      "09524718-33dd-4852-8a40-2d7439d3bd6d",
      "87209d75-3ded-41e6-91d4-afab68c5905e",
      "efb50395-8c96-4d0e-a9e4-0d7e5488c1e4",
      "8478f26c-5d8d-41b7-b76b-d39a8c5941e8",
      "2a9cc2ed-956a-4d5a-ad22-526a14572084",
    ],
  },
};
export default lesson;
