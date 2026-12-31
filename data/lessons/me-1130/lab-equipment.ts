import { arrow, dot, line, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  arc,
  centre,
  setSquare,
  thin,
  toward,
  type Point,
} from "./parts-me1130-lab";

const desk: Draw = [
  path("M96 6H650V404H96z", { part: "board" }),
  // The blade lies over the paper, so its edges are not drawn there.
  path("M190 296V24H590V296M190 346V384H590V346", { part: "paper" }),
  path("M176 44L210 10M570 10L604 44M604 364L570 398M210 398L176 364", {
    part: "tape",
  }),
  path("M56 226H96V414M56 226V414H96M96 296H630V346H96", { part: "tee" }),
  // The corner of 90 degrees stands on the blade.
  thin(
    [
      [320, 296],
      [320, 88],
      [440, 296],
      [320, 296],
    ],
    { part: "square" },
  ),
  thin(
    [
      [344, 272],
      [344, 178],
      [398, 272],
      [344, 272],
    ],
    { part: "square" },
  ),
  arrow(311, 290, 311, 84, { part: "up", tone: "action" }),
  arrow(204, 284, 298, 284, { part: "flat", tone: "action" }),
  text(500, 321, "T-square", { part: "tee" }),
  text(424, 190, "set square", { part: "square", at: "start" }),
  text(252, 62, "paper", { part: "paper" }),
];

const P: Point = [200, 350];
const angles: Draw = [
  line(60, 350, 640, 350, { part: "blade" }),
  text(590, 384, "blade", { part: "blade" }),
  setSquare(P, 30, 0, 330, { part: "first" }, 0.27),
  setSquare(P, 45, 30, 250, { part: "second" }, 0.27),
  line(...P, ...toward(P, 75, 372), { part: "sum", tone: "action" }),
  arc(P, 100, 1, 29, { part: "first" }),
  text(...toward(P, 14, 140), "30°", { part: "first" }),
  arc(P, 68, 31, 74, { part: "second" }),
  text(...toward(P, 52, 100), "45°", { part: "second" }),
  text(222, 60, "75°", { part: "sum", tone: "action", at: "end" }),
];

/** The needle at (130, 330), the lead 150 away, and so the circle is as big. */
const compass: Draw = [
  line(40, 330, 330, 330, { part: "paper" }),
  // The needle leg ends in a point a little below the paper.
  path("M196 84L134 296L130 338L144 298L208 88", { part: "needle" }),
  path("M208 88L262 292L268 292L280 330L284 290L276 286L222 84", {
    part: "lead",
  }),
  path("M196 84H222V64H196zM202 64V22H216V64", { part: "handle" }),
  arrow(150, 368, 130, 368, { part: "opening" }),
  arrow(260, 368, 280, 368, { part: "opening" }),
  line(150, 368, 178, 368, { part: "opening" }),
  line(232, 368, 260, 368, { part: "opening" }),
  text(205, 368, "R", { part: "opening" }),
  arc([500, 210], 150, 90, -210, { part: "circle", tone: "action" }),
  centre([500, 210], 168, { part: "cross" }),
  dot(500, 210, { part: "cross" }),
  line(500, 210, ...toward([500, 210], 45, 150), { part: "opening" }),
  text(526, 146, "R", { part: "opening" }),
];

/** A2 with its halves, at a scale of 0.9. */
const paper: Draw = [
  path("M72 14H606.6V392H72z", { part: "a2" }),
  line(339.3, 14, 339.3, 392, { part: "a3" }),
  line(339.3, 203, 606.6, 203, { part: "a4" }),
  text(205, 180, "A3", { part: "a3" }),
  text(205, 222, "297 × 420", { part: "a3" }),
  text(473, 88, "A4", { part: "a4" }),
  text(473, 130, "210 × 297", { part: "a4" }),
  text(473, 298, "A4", { part: "a4" }),
];

const lesson: Lesson = {
  id: "lab-equipment",
  course: "ME 1130",
  title: "Drawing instruments and how to use them",
  topics: ["Drawing equipment and use of instruments"],
  asked:
    "The second experiment of the lab manual. For each instrument the report wants three things: what it is, a sketch, and what you use it for. We have no list of the viva, so our questions follow from the manual and the slides.",
  recap: "board",
  stages: {
    desk: {
      label:
        "A drawing board seen from above. The paper is taped at its corners. The head of the T-square lies against the left edge of the board, and its blade lies across the paper. A set square stands on the blade, with its upright edge on the left.",
      draw: desk,
    },
    fix: {
      steps: [
        "Lay the paper near the left edge",
        "Turn it until its edge follows the blade",
        "Tape the two upper corners",
        "Move the blade down to smooth the paper",
        "Tape the lower corners",
      ],
    },
    angles: {
      label:
        "On the blade of the T-square lies a set square with its angle of 30 degrees. On its long side lies the other set square with 45 degrees at the same corner. The upper edge stands at 75 degrees.",
      draw: angles,
    },
    compass: {
      label:
        "Left, a compass on the paper. Its needle goes a little deeper than its lead, and the distance between them is the radius R. Right, the circle it draws, around the point where two centre lines cross.",
      draw: compass,
    },
    pencils: {
      head: ["Pencil", "Lead", "For"],
      rows: [
        ["4H, 3H, 2H", "hard, pale", "thin lines"],
        ["H, HB", "medium", "thick lines, letters"],
        ["B, 2B", "soft, black", "sketches"],
      ],
    },
    others: {
      head: ["Instrument", "What it is for"],
      rows: [
        ["Divider", "carries a length, divides a line"],
        ["Protractor", "angles like 37°"],
        ["French curve", "curves that are no arc"],
        ["Scale", "measures, never guides a pencil"],
        ["Erasing shield", "covers the lines beside it"],
      ],
    },
    paper: {
      label:
        "A sheet of size A2 is cut in the middle into two A3 sheets. One of them is cut in the middle again, into two A4 sheets. A3 is 297 by 420, A4 is 210 by 297 millimetres.",
      draw: paper,
    },
    board: {
      points: [
        "T-square: lines from left to right",
        "Set square on the blade: upright and slanted lines",
        "Both set squares: every 15°",
        "Needle a little longer than the lead",
        "H is hard, B is black",
        "Half an A3 is an A4",
      ],
    },
  },
  scenes: [
    {
      id: "desk",
      title: "Board, T-square and set square",
      lines: [
        {
          say: "Everything starts at one edge. The head of the T-square slides along the left edge of the board.",
          cue: "desk:board,tee",
        },
        {
          say: "So its blade is always level, wherever you push it. Draw lines from left to right along it.",
          cue: "desk:tee,flat",
        },
        {
          say: "For upright lines, put a set square on the blade. Draw along its edge, from the bottom up.",
          cue: "desk:square,up",
        },
        {
          say: "Hold both with your left hand while you draw. If the head leaves the edge, the line is wrong.",
          cue: "desk:tee,square",
        },
      ],
      stop: {
        question: "How do you draw an upright line on the board?",
        choices: [
          "With the T-square against the upper edge of the board",
          "Along the scale, by eye",
          "Along a set square that stands on the blade",
          "With the protractor",
        ],
        answer: 2,
        because:
          "The left edge gives the direction of the blade, and the right angle of the set square does the rest. The upper edge may not be square to the left one.",
      },
    },
    {
      id: "fix",
      title: "Before the first line",
      lines: [
        {
          say: "The paper has to lie straight too. Turn it until its edge runs along the blade.",
          cue: "fix:2",
        },
        {
          say: "Then tape the upper corners first. The blade smooths the paper, and the lower corners come last.",
          cue: "fix:5",
        },
        {
          say: "Which size? Cut a sheet in the middle, and you get two of the next size. So half an A three is an A four.",
          text: "Which size? Cut a sheet in the middle, and you get two of the next size. So half an A3 is an A4.",
          cue: "paper",
        },
      ],
    },
    {
      id: "angles",
      title: "Angles from two set squares",
      lines: [
        {
          say: "One set square has angles of thirty and sixty degrees. The other one has forty five twice.",
          text: "One set square has angles of 30° and 60°. The other one has 45° twice.",
          cue: "angles:first,second",
        },
        {
          say: "Put one on the other, and the angles add up. Thirty and forty five make seventy five.",
          text: "Put one on the other, and the angles add up: $30° + 45° = 75°$.",
          cue: "angles:sum,first,second",
        },
        {
          say: "You can also take one away from the other. In this way you get every step of fifteen degrees.",
          text: "You can also take one away from the other. In this way you get every step of 15°.",
          cue: "angles:sum",
          formula: "45° - 30° = 15°",
        },
      ],
      stop: {
        question:
          "Which angle can you not draw with the T-square and two set squares?",
        choices: ["105°", "15°", "50°", "135°"],
        answer: 2,
        because:
          "Everything is a multiple of 15°. For 50° you need a protractor.",
      },
    },
    {
      id: "compass",
      title: "The compass",
      lines: [
        {
          say: "First draw two centre lines. The needle goes where they cross.",
          cue: "compass:cross",
        },
        {
          say: "The needle stands out a little more than the lead, because it sinks into the paper.",
          cue: "compass:needle,lead",
        },
        {
          say: "Open it to the radius, never to the diameter. Then turn it by its handle, in one go.",
          cue: "compass:opening,handle,circle",
        },
      ],
    },
    {
      id: "pencils",
      title: "Pencils and small helpers",
      lines: [
        {
          say: "H means hard. A hard lead gives thin, pale lines, and you start every drawing with it.",
          cue: "pencils:1",
        },
        {
          say: "Then finish the edges with a softer one, so that they are dark and thick. Keep it sharp.",
          cue: "pencils:2",
        },
        {
          say: "Each of the other instruments does one thing that the big ones can't.",
          cue: "others",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "For each instrument, say what it is and what it does. Be ready to sketch it.",
          cue: "board:2",
        },
        {
          say: "Show how two set squares make seventy five degrees, and fifteen.",
          text: "Show how two set squares make 75°, and 15°.",
          cue: "board:3",
        },
        {
          say: "And know your pencils and the sizes of the paper.",
          cue: "board:6",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [one, two, sign] = rand.of([
      [60, 45, "+"],
      [30, 45, "+"],
      [60, 45, "-"],
      [90, 45, "+"],
    ] as const);
    const angle = sign === "+" ? one + two : one - two;
    const across = rand.of([36, 48, 64, 90]);
    const [big, long, short, next] = rand.of([
      ["A3", 420, 297, "A4"],
      ["A2", 594, 420, "A3"],
      ["A1", 841, 594, "A2"],
    ] as const);
    return [
      number(
        sign === "+"
          ? `A set square stands with its angle of ${one}° on the blade. On its upper edge lies the other one with ${two}° at the same corner. At which angle to the blade is the new edge?`
          : `A set square stands with its angle of ${one}° on the blade. You lay the other one over it, so that it takes ${two}° away from the upper edge. At which angle to the blade is the new edge?`,
        angle,
        "°",
        `$${one}° ${sign} ${two}° = ${angle}°$.`,
        0.5,
      ),
      number(
        `You need a circle with a diameter of ${across} mm. How wide do you open the compass?`,
        across / 2,
        "mm",
        `The compass takes the radius: $${across}/2 = ${across / 2}$ mm.`,
        0.5,
      ),
      sort(
        rand,
        "Hard lead or medium lead?",
        {
          "2H to 4H": [
            "The first pale lines of a view",
            "Guide lines for letters",
          ],
          "H or HB": ["The finished outline", "The letters themselves"],
        },
        "Hard leads give thin lines that disappear beside the finished ones. Outlines and letters have to be dark.",
      ),
      order(
        rand,
        "Put the paper on the board in the right order.",
        [
          "Lay the paper near the left edge of the board",
          "Turn it until its edge follows the blade",
          "Tape the upper corners",
          "Slide the blade down to smooth the paper",
          "Tape the lower corners",
        ],
        "First its direction, then the upper corners. If all four were taped before smoothing, the paper would keep its waves.",
      ),
      number(
        `An ${big} sheet is ${long} mm by ${short} mm. You cut it in the middle of its long side and get two ${next} sheets. How long is the short side of one ${next}, to the nearest mm?`,
        Math.floor(long / 2),
        "mm",
        `$${long}/2 = ${long / 2}$, and the long side of ${next} is ${short} mm.${long % 2 ? " The standard drops the half." : ""}`,
        0.5,
      ),
      choice(
        rand,
        "A smooth curve goes through seven points, but it is no arc of a circle. What do you use?",
        ["A French curve", "A compass", "A divider", "A circle template"],
        "Compass and template only make circles. You turn the French curve until it fits three or four points at a time.",
      ),
      choice(
        rand,
        "You want to step off the same length eight times. What is best?",
        ["A divider", "A protractor", "A French curve", "A T-square"],
        "The divider keeps its opening. Measuring eight times with a scale adds up small errors.",
      ),
    ];
  },
  viva: [
    {
      ask: "What is a T-square for?",
      say: "It draws level lines. Its head slides along the left edge of the board, and set squares stand on its blade.",
    },
    {
      ask: "Which angles do the two set squares have?",
      say: "One has thirty, sixty and ninety degrees. The other has forty five twice, and ninety.",
    },
    {
      ask: "How do you draw a line at 75° without a protractor?",
      say: "I put thirty degrees on the blade and forty five degrees on top of it. Together they make seventy five.",
    },
    {
      ask: "And one at 15°?",
      say: "I take thirty away from forty five, or forty five away from sixty.",
    },
    {
      ask: "Why does the needle of a compass stand out more than the lead?",
      say: "It sinks into the paper a little. Then both legs stand at the same height, and the circle stays even.",
    },
    {
      ask: "What is the difference between a compass and a divider?",
      say: "A compass has a lead and draws circles. A divider has two needles and only carries lengths.",
    },
    {
      ask: "What do H and B mean on a pencil?",
      say: "H is for hard and B for black. The higher the number before H, the harder and paler it is. HB lies in the middle.",
    },
    {
      ask: "Which pencil do you use for which line?",
      say: "A hard one, such as two H, for thin lines. H or HB for the finished outlines and letters.",
    },
    {
      ask: "Why don't you draw along the scale?",
      say: "Its edge wears off and gets dirty, and then the marks are lost. The scale is only for measuring.",
    },
    {
      ask: "What is an erasing shield?",
      say: "A thin plate with holes. I lay it over the drawing and rub out one line through a hole, and the others stay.",
    },
    {
      ask: "How big are A3 and A4?",
      say: "A three is 297 by 420 millimetres, and A four is 210 by 297. Two A four sheets make one A three.",
    },
    {
      ask: "What does a mini drafter do?",
      say: "It does the work of T-square, set squares, scale and protractor in one. Two scales at a right angle move over the board and keep their direction.",
    },
  ],
};
export default lesson;
