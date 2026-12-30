import { arrow, dot, graph, line, path, text } from "@/lib/lessons/draw";
import { choice, number, order } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { square } from "../me-2155/parts-dynamics";
import {
  cos,
  degrees,
  sin,
  span,
  tidy,
  toward,
  turn,
} from "../me-2155/parts-statics";
import { quickReturn, slider, sliderCrank, strokeAngles } from "./parts-lab-me";

/** The two places where the lever touches the crank circle: r is half of d. */
const [cx, cy, r, d] = [300, 130, 112, 224];
const left = toward(cx, cy, 210, r);
const right = toward(cx, cy, 330, r);

/** How far the top of a lever is to the side, from -1 to 1. */
const ram = (turned: number) => {
  const { forward } = strokeAngles(1, 2);
  const t = turned - forward / 2;
  return 2 * sin(degrees(Math.atan2(sin(t), 2 + cos(t))));
};

const lesson: Lesson = {
  id: "lab-quick-return",
  course: "ME 2156",
  title: "Quick return and slider crank: strokes and times",
  topics: ["Study of the quick return and slider crank mechanisms"],
  asked:
    "The lecture plan has this as a demonstration of its own, and an older data sheet has a table for each of the two. The lab quiz of an earlier series asked for both, with a sketch.",
  recap: "board",
  stages: {
    machine: {
      label:
        "A crank and slotted lever. The crank pin slides in the slot of a lever that turns on a pivot below. The top of the lever moves the ram over a short rod.",
      draw: [
        quickReturn([230, 262], { r: 62, d: 124, l: 222, turned: 170 }),
        turn(230, 262, 88, 235, 195, { part: "crank", tone: "action" }),
        text(100, 250, "crank", { part: "crank", tone: "action" }),
        text(380, 240, "lever", { part: "lever" }),
        text(170, 386, "pivot", { part: "pivot", at: "end" }),
        text(490, 58, "ram", { part: "ram" }),
        arrow(500, 176, 610, 176, { part: "ram", tone: "action" }),
        text(555, 212, "cuts", { part: "ram", tone: "action" }),
      ],
    },
    limits: {
      label:
        "The crank circle, with the pivot of the lever below it. The lever touches the circle at two places. The way over the top is the angle alpha, the way below is beta.",
      draw: [
        path(
          `M${left[0].toFixed(1)} ${left[1].toFixed(1)}A${r} ${r} 0 1 1 ${right[0].toFixed(1)} ${right[1].toFixed(1)}`,
          { part: "cut", tone: "action" },
        ),
        path(
          `M${left[0].toFixed(1)} ${left[1].toFixed(1)}A${r} ${r} 0 0 0 ${right[0].toFixed(1)} ${right[1].toFixed(1)}`,
          { part: "back" },
        ),
        line(cx, cy + d, ...left, { part: "lever" }),
        line(cx, cy + d, ...right, { part: "lever" }),
        line(cx, cy, ...left, { part: "sides" }),
        line(cx, cy, ...right, { part: "sides" }),
        line(cx, cy, cx, cy + d, { part: "sides", dashed: true }),
        square(...left, 300, { part: "square" }),
        square(...right, 150, { part: "square" }),
        dot(cx, cy, { part: "sides cut back" }),
        dot(cx, cy + d, { part: "lever sides" }),
        turn(cx, cy, 40, 200, -20, { part: "cut", tone: "action" }),
        text(cx, cy - 66, "α", { part: "cut", tone: "action" }),
        text(cx - 26, cy + 52, "β", { part: "back" }),
        text(cx + 80, cy + 12, "r", { part: "sides" }),
        text(cx + 14, cy + 140, "d", { part: "sides", at: "start" }),
        text(520, 60, "cuts", { part: "cut", tone: "action" }),
        text(520, 260, "returns", { part: "back" }),
      ],
    },
    curve: {
      label:
        "The place of the ram against the crank angle. It rises slowly over 240 degrees, and falls quickly over the last 120 degrees.",
      draw: [
        graph({
          at: [60, 60, 540, 280],
          x: [0, 360],
          y: [-1.05, 1.05],
          yName: "ram",
          xMarks: [
            [240, "240°"],
            [360, "360°"],
          ],
          curves: [
            { f: ram, to: 240, part: "cut", tone: "action" },
            { f: ram, from: 240, part: "back" },
          ],
        }),
        line(420, 66, 420, 194, { part: "cut back", dashed: true }),
        text(250, 90, "cut", { part: "cut", tone: "action" }),
        text(550, 90, "return", { part: "back" }),
      ],
    },
    slider: {
      label:
        "A slider crank with the crank at the angle theta. The distance x runs from the farthest place of the block to where it is now.",
      draw: [
        sliderCrank([130, 170], 92, 322, 60),
        text(200, 40, "r", { part: "crank", tone: "action", at: "start" }),
        text(330, 104, "l", { part: "rod" }),
        line(130, 170, 200, 170, { part: "angle", dashed: true }),
        turn(130, 170, 44, 0, 54, { part: "angle" }),
        text(192, 146, "θ", { part: "angle" }),
        line(544, 170, 544, 306, { part: "x", dashed: true }),
        line(130 + slider(92, 322, 60), 206, 130 + slider(92, 322, 60), 306, {
          part: "x",
          dashed: true,
        }),
        span(544, 296, 130 + slider(92, 322, 60), 296, "", {
          part: "x",
          tone: "action",
        }),
        text(515, 336, "x", { part: "x", tone: "action" }),
        dot(544, 170, { part: "x" }),
      ],
    },
    halves: {
      label:
        "The slider crank with the crank straight up. The block has already passed the middle of its stroke.",
      draw: [
        sliderCrank([130, 170], 92, 250, 90),
        line(222 + 250, 206, 222 + 250, 330, { part: "ends", dashed: true }),
        line(38 + 250, 206, 38 + 250, 330, { part: "ends", dashed: true }),
        line(380, 206, 380, 290, { part: "middle", dashed: true }),
        text(380, 314, "middle", { part: "middle" }),
        dot(222 + 250, 170, { part: "ends" }),
        dot(38 + 250, 170, { part: "ends" }),
        span(288, 352, 472, 352, "", { part: "ends" }),
        text(380, 388, "stroke = 2r", { part: "ends" }),
      ],
    },
    steps: {
      steps: [
        "Turn the wheel to an end of the stroke: this is 0°",
        "Turn by 20° or 30°, and read the ram",
        "Go on for a full turn, and fill the table",
        "Draw the place against the angle",
        "Compare it with the formula",
      ],
    },
    board: {
      points: [
        "Crank with steady speed, lever in a slot, pivot below",
        "Time ratio: $\\alpha/\\beta$, with $\\cos\\dfrac{\\beta}{2} = \\dfrac{r}{d}$",
        "Longer crank: longer stroke, quicker return",
        "Slider crank: stroke $2r$, both ways take the same time",
        "$x = r\\left[(1 - \\cos\\theta) + \\dfrac{\\sin^2\\theta}{2n}\\right]$",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "Why return quickly",
      lines: [
        {
          say: "A shaper cuts metal only on its way forward. The way back makes nothing, so it should take less time.",
          cue: "machine:ram",
        },
        {
          say: "But the motor turns at a steady speed. How can the same crank push slowly and pull back quickly?",
          cue: "machine:crank",
        },
        {
          say: "The trick is a lever with a slot. Its pivot is below the crank, and the crank pin slides up and down in the slot.",
          cue: "machine:lever,pivot,crank",
        },
        {
          say: "The lever swings like the hand of a clock that goes back and forth. Its top moves the ram.",
          cue: "machine:lever,rod,ram",
        },
      ],
    },
    {
      id: "times",
      title: "The two angles",
      lines: [
        {
          say: "The lever turns back where it only touches the crank circle. So there are two such places.",
          cue: "limits:lever,square",
        },
        {
          say: "Between them, the pin goes the long way over the top for the cut, and the short way below for the return.",
          cue: "limits:cut,back",
        },
        {
          say: "The speed of the crank is steady. So the times are to each other like the two angles.",
          cue: "limits:cut,back",
          formula: "\\dfrac{t_{cut}}{t_{return}} = \\dfrac{\\alpha}{\\beta}",
        },
        {
          say: "The lever makes a right angle with the crank here. So the crank and the distance to the pivot give beta.",
          cue: "limits:sides,square",
          formula: "\\cos\\dfrac{\\beta}{2} = \\dfrac{r}{d}",
        },
        {
          say: "Let the crank be half as long as d. Then beta is a hundred and twenty degrees, and the cut takes twice as long as the return.",
          text: "Let the crank be half as long as $d$. Then $\\beta$ is 120°, and the cut takes twice as long as the return.",
          cue: "limits:cut,back",
          formula: "\\dfrac{\\alpha}{\\beta} = \\dfrac{240°}{120°} = 2",
        },
      ],
      stop: {
        question:
          "You make the crank longer, and leave the pivot where it is. What changes?",
        choices: [
          "The stroke gets longer, and the return gets quicker",
          "The stroke gets longer, and the return gets slower",
          "Only the stroke gets longer",
          "Only the return gets quicker",
        ],
        answer: 0,
        because:
          "A bigger $r/d$ makes β smaller, so the return is quicker. The lever also swings further to both sides, so the stroke is longer.",
      },
    },
    {
      id: "slider",
      title: "The slider crank",
      lines: [
        {
          say: "The slider crank has no slot. When its track points at the crankshaft, both strokes take the same time.",
          cue: "slider:crank,rod,slider",
        },
        {
          say: "The block moves by twice the crank from end to end. That is its stroke.",
          cue: "halves:ends",
          formula: "\\text{stroke} = 2r",
        },
        {
          say: "For the table, we need the distance x from the far end. Here n is the length of the rod over that of the crank.",
          cue: "slider:x,angle",
          formula:
            "x = r\\left[(1 - \\cos\\theta) + \\dfrac{\\sin^2\\theta}{2n}\\right]",
        },
        {
          say: "Look at ninety degrees. The crank stands in the middle, but the block is already past it, because the rod is slanted.",
          text: "Look at 90°. The crank stands in the middle, but the block is already past it, because the rod is slanted.",
          cue: "halves:middle,slider,rod",
        },
      ],
      stop: {
        question:
          "A crank of 40 mm drives a block over a rod of 160 mm. The crank turns by 90° from the far end. How far has the block moved?",
        say: "A crank of forty millimetres drives a block over a rod of a hundred and sixty. The crank turns by ninety degrees from the far end. How far has the block moved?",
        choices: ["35 mm", "40 mm", "45 mm", "80 mm"],
        answer: 2,
        because:
          "$n = 160/40 = 4$, so $x = 40(1 - 0 + 1/8) = 45$ mm. That is 5 mm more than half of the stroke.",
      },
    },
    {
      id: "measure",
      title: "Measure and draw",
      lines: [
        {
          say: "Turn the wheel in equal steps, and read the scale at the ram each time.",
          cue: "steps:3",
        },
        {
          say: "Then draw the place against the angle. For the quick return, the way back is much steeper.",
          cue: "curve:cut,back",
        },
        {
          say: "The number of degrees on each side of the top gives you the time ratio of the real machine.",
          cue: "curve:cut,back",
        },
        {
          say: "For the slider crank, write the value of the formula beside each reading. Play in the joints makes small differences.",
          cue: "steps:5",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Sketch the crank, the slotted lever and the ram, and show the two angles.",
          cue: "board:1",
        },
        {
          say: "Explain the time ratio with these angles, and say what a longer crank does.",
          cue: "board:3",
        },
        {
          say: "For the slider crank, know the stroke, and why the block isn't in the middle at ninety degrees.",
          text: "For the slider crank, know the stroke, and why the block isn't in the middle at 90°.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [short, far] = rand.of([
      [60, 150],
      [75, 150],
      [90, 200],
      [60, 200],
    ] as const);
    const { forward, back } = strokeAngles(short, far);
    const deg = rand.of([210, 216, 225, 240]);
    const total = rand.of([1.2, 1.8, 2.4]);
    const crank = rand.of([30, 40, 50]);
    const n = rand.of([4, 5]);
    const angle = rand.of([60, 120]);
    const x = crank * (1 - cos(angle) + sin(angle) ** 2 / (2 * n));
    return [
      number(
        `A crank of ${short} mm turns ${far} mm above the pivot of the slotted lever. Through which angle does it turn during the return?`,
        back,
        "°",
        `$\\cos(\\beta/2) = ${short}/${far} = ${tidy(short / far, 3)}$, so $\\beta/2 = ${tidy(back / 2)}°$ and $\\beta = ${tidy(back)}°$.`,
      ),
      number(
        `The cut of a quick return takes ${tidy(forward)}° of the crank turn. What is the ratio of the time for the cut to the time for the return?`,
        forward / back,
        "",
        `The return takes $360° - ${tidy(forward)}° = ${tidy(back)}°$. So the ratio is $${tidy(forward)}/${tidy(back)} = ${tidy(forward / back, 2)}$.`,
      ),
      number(
        `The crank needs ${total} s for one turn, and the cut takes ${deg}° of it. How long does the return take?`,
        (total * (360 - deg)) / 360,
        "s",
        `The return has ${360 - deg}° of 360°. So it takes $${total} \\times ${360 - deg}/360 = ${tidy((total * (360 - deg)) / 360, 3)}$ s.`,
      ),
      number(
        `A slider crank has a crank of ${crank} mm and a rod of ${crank * n} mm. The crank is ${angle}° from the far end. How far is the block from that end? Use the formula of the lesson.`,
        x,
        "mm",
        `$n = ${n}$, so $x = ${crank}\\left[(1 - \\cos ${angle}°) + \\dfrac{\\sin^2 ${angle}°}{${2 * n}}\\right] = ${tidy(x)}$ mm.`,
      ),
      order(
        rand,
        "Follow the crank of a quick return for one turn, from the start of the cut.",
        [
          "The lever touches the crank circle on the left",
          "The pin goes the long way over the top",
          "The lever touches the circle on the right",
          "The pin goes the short way below",
          "The ram is back at its start",
        ],
        "The lever turns back where it touches the circle. The long way is the cut, and the short way below is the return.",
      ),
      choice(
        rand,
        "A slotted lever has a crank that is almost as long as the distance to the pivot. What happens?",
        [
          "The return is very quick, with a big jerk",
          "The return takes as long as the cut",
          "The stroke becomes very short",
          "The crank can't turn all the way",
        ],
        "When $r/d$ gets near to 1, β gets near to 0. The lever then flies back in a very short time, which shakes the machine.",
      ),
    ];
  },
  viva: [
    {
      ask: "What is a quick return mechanism?",
      say: "It turns steady rotation into back and forth motion, and the way back takes less time than the way forward.",
    },
    {
      ask: "Why do we want a quick return?",
      say: "The tool cuts only on the way forward. A fast return wastes less time, so more jobs are done in an hour.",
    },
    {
      ask: "Which machines use it?",
      say: "Shapers, slotting machines and power saws.",
    },
    {
      ask: "Name the parts of the crank and slotted lever mechanism.",
      say: "A crank with a sliding block, a slotted lever on a fixed pivot, a connecting rod, and the ram with the tool.",
    },
    {
      ask: "Why is the return faster although the motor speed is the same?",
      say: "During the return the crank only turns through the smaller angle. At a steady speed, a smaller angle takes less time.",
    },
    {
      ask: "How do you change the stroke of a shaper?",
      say: "I move the crank pin away from the centre for a longer stroke, or towards it for a shorter one.",
    },
    {
      ask: "Does the time ratio change with the motor speed?",
      say: "No. It only depends on the length of the crank and the distance to the pivot. A faster motor shortens both times.",
    },
    {
      ask: "What is a slider crank mechanism?",
      say: "A crank, a connecting rod, a slider and the frame. It changes rotation into sliding, or sliding into rotation as in an engine.",
    },
    {
      ask: "What is the stroke of a slider crank?",
      say: "The distance between the two dead centres. It is twice the length of the crank.",
    },
    {
      ask: "Why is the slider past the middle when the crank is at ninety degrees?",
      say: "Because the connecting rod is slanted then, so it reaches less far. The longer the rod, the smaller this effect is.",
    },
    {
      ask: "Why do your readings differ from the formula?",
      say: "There is play in the joints and a reading error on the scale. The formula also leaves out some very small terms.",
    },
  ],
};
export default lesson;
