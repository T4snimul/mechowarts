import { arrow, circle, line, path, text } from "@/lib/lessons/draw";
import { choice, number, order } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { arc, force, shape, tidy, turn } from "../me-2155/parts-statics";
import { beltRig, slipsAt } from "./parts-lab-me";

const rad = (degrees: number) => (degrees * Math.PI) / 180;
const sin = (degrees: number) => Math.sin(rad(degrees));

const lesson: Lesson = {
  id: "lab-belt-friction",
  course: "ME 2156",
  title: "Belt friction: flat, round and V-belt",
  topics: ["Friction coefficients of a flat, a round and a V-belt"],
  asked:
    "The second experiment of the manual. You fill three tables, for 45°, 60° and 90° of contact, and the report ends with the coefficient of each belt.",
  recap: "board",
  stages: {
    rig: {
      label:
        "A pulley with a belt over its left side. The load F 1 hangs on the belt, and a peg holds its other end at the top. The load F hangs on the right, on a thin rope around the pulley.",
      draw: [
        beltRig([320, 170], 104, 90),
        turn(320, 170, 62, 150, 30, { part: "drive slip", tone: "action" }),
        text(182, 70, "belt", { part: "belt", at: "end" }),
        text(350, 28, "peg", { part: "peg", at: "start" }),
        text(480, 100, "pulley", { part: "pulley" }),
        text(156, 316, "preload", { part: "preload", at: "end" }),
        text(474, 316, "drive", { part: "drive", tone: "action", at: "start" }),
      ],
    },
    forces: {
      label:
        "The belt alone. F 1 pulls down on the left. The peg pulls at the top with F 1 minus F. The friction of the pulley helps the peg, along the arc.",
      draw: [
        circle(300, 230, 110, [], { part: "pulley", dashed: true }),
        path("M183 300V230A117 117 0 0 1 300 113", { part: "belt" }),
        force(183, 300, 270, 80, { part: "one" }),
        text(160, 350, "F_1", { part: "one", at: "end" }),
        arrow(300, 113, 420, 113, { part: "peg" }),
        text(440, 113, "F_1 − F", { part: "peg", at: "start" }),
        turn(300, 230, 146, 165, 108, { part: "friction", tone: "action" }),
        text(120, 62, "friction F", {
          part: "friction",
          tone: "action",
        }),
        line(300, 230, 190, 230, { part: "angle", dashed: true }),
        line(300, 230, 300, 120, { part: "angle", dashed: true }),
        arc(300, 230, 46, 180, 90, { part: "angle" }),
        text(246, 176, "α", { part: "angle" }),
      ],
    },
    groove: {
      label:
        "Two belts cut through. The flat belt lies on the rim, which pushes straight back. The V-belt sits between two slanted sides, and each side pushes on it.",
      draw: [
        path("M40 330V250H270V330", { part: "flat" }),
        shape(
          [
            [75, 214],
            [235, 214],
            [235, 248],
            [75, 248],
          ],
          { part: "flat" },
        ),
        arrow(155, 120, 155, 208, { part: "flat" }),
        arrow(155, 330, 155, 256, { part: "flat", tone: "action" }),
        text(155, 372, "flat", { part: "flat" }),
        path("M370 330V130H407L466 272H534L593 130H630V330", { part: "vee" }),
        shape(
          [
            [420, 158],
            [580, 158],
            [545, 242],
            [455, 242],
          ],
          { part: "vee" },
        ),
        arrow(500, 60, 500, 150, { part: "vee" }),
        arrow(380, 234, 432, 212, { part: "vee sides", tone: "action" }),
        arrow(620, 234, 568, 212, { part: "vee sides", tone: "action" }),
        text(500, 300, "θ", { part: "angle" }),
        text(500, 372, "V-belt", { part: "vee" }),
      ],
    },
    steps: {
      steps: [
        "Set the peg to the lap angle",
        "Lay the belt over the pulley, one end on the peg",
        "Hang the preload $F_1$ on the belt",
        "Add small weights to the rope, and wait 5 to 10 s",
        "Note $F$ when the pulley begins to turn",
        "Repeat it for each belt and angle",
      ],
    },
    board: {
      points: [
        "Tight side: the preload $F_1$. Slack side: ${F_1 - F}$",
        "$\\mu = \\dfrac{1}{\\alpha}\\ln\\dfrac{F_1}{F_1 - F}$, with $\\alpha$ in radians",
        "V-belt: the same, times $\\sin\\dfrac{\\theta}{2}$ with $\\theta = 45°$",
        "More angle or a groove: more grip",
        "Width and radius don't stand in the formula",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "What we measure",
      lines: [
        {
          say: "A belt pulls a pulley only by friction. How much can it pull before it slips? That is what we measure.",
          cue: "rig:belt,pulley",
        },
        {
          say: "One end of the belt hangs on a peg. The other end carries a known load, F one. It presses the belt on the pulley.",
          cue: "rig:peg,preload,belt",
        },
        {
          say: "On the right, a thin rope is wound on the pulley. We add small weights to it, until the pulley slips under the belt.",
          cue: "rig:drive,pulley",
        },
        {
          say: "At this moment, the load on the rope is just as big as the friction of the belt.",
          cue: "rig:drive,slip",
        },
      ],
    },
    {
      id: "formula",
      title: "From the load to the coefficient",
      lines: [
        {
          say: "Look at the belt alone. F one pulls it down. The friction helps to hold it, so the peg has less to do.",
          cue: "forces:one,friction,peg",
        },
        {
          say: "So the tight side of the belt has F one, and the slack side has F one minus F.",
          cue: "forces:one,peg",
          formula: "T_{tight} = F_1 \\qquad T_{slack} = F_1 - F",
        },
        {
          say: "For a belt that is about to slip, the theory gives the ratio of these two. Alpha is the angle where the belt touches.",
          cue: "forces:angle,belt",
          formula: "\\dfrac{F_1}{F_1 - F} = e^{\\mu\\alpha}",
        },
        {
          say: "Solve it for the coefficient. Alpha has to be in radians here.",
          cue: "forces:angle",
          formula: "\\mu = \\dfrac{1}{\\alpha}\\ln\\dfrac{F_1}{F_1 - F}",
        },
        {
          say: "Take a load of twenty newtons, and ninety degrees. A flat belt slips at six and a half newtons. So its coefficient is a quarter.",
          text: "Take a load of 20 N, and 90°. A flat belt slips at 6.5 N. So its coefficient is 0.25.",
          cue: "forces:one,friction,angle",
          formula: "\\mu = \\dfrac{1}{\\pi/2}\\ln\\dfrac{20}{13.5} = 0.25",
        },
      ],
      stop: {
        question:
          "The lap angle is 60°. Which value do you put into the formula for $\\alpha$?",
        say: "The lap angle is sixty degrees. Which value do you put into the formula for alpha?",
        choices: ["60", "1.05", "0.87", "0.17"],
        answer: 1,
        because:
          "$60° \\times \\pi/180 = 1.05$ rad. With 60 the coefficient would come out almost sixty times too small.",
      },
    },
    {
      id: "vee",
      title: "Why a V-belt grips better",
      lines: [
        {
          say: "A flat belt lies on the rim, and the rim pushes back with the same force.",
          cue: "groove:flat",
        },
        {
          say: "A V-belt is pulled into a groove like a wedge. Its two sides are pressed much harder than the belt is pulled in.",
          cue: "groove:vee,sides",
        },
        {
          say: "Friction grows with this pressure. So the angle of the groove comes into the formula.",
          cue: "groove:sides,angle",
          formula:
            "\\mu = \\dfrac{1}{\\alpha}\\ln\\dfrac{F_1}{F_1 - F}\\;\\sin\\dfrac{\\theta}{2}",
        },
        {
          say: "Our groove has forty five degrees. The same rubber then acts as if its coefficient were two point six times bigger.",
          text: "Our groove has 45°. The same rubber then acts as if its coefficient were 2.6 times bigger.",
          cue: "groove:vee,angle",
          formula: "\\dfrac{1}{\\sin 22.5°} = 2.61",
        },
      ],
      stop: {
        question:
          "A flat belt and a V-belt of the same rubber have the same preload and the same angle. What do you expect?",
        choices: [
          "The V-belt slips at a bigger F",
          "The flat belt slips at a bigger F",
          "Both slip at the same F",
          "The V-belt never slips",
        ],
        answer: 0,
        because:
          "The groove presses harder on the V-belt, so there is more friction. It still slips at the end: F can never reach the preload.",
      },
    },
    {
      id: "work",
      title: "At the machine",
      lines: [
        {
          say: "Set the peg to the angle of the table, lay the belt over the pulley, and hang the preload on it.",
          cue: "steps:3",
        },
        {
          say: "Then add small weights. Wait a few seconds after each one, because a belt can start to creep slowly.",
          cue: "steps:4",
        },
        {
          say: "Don't drop a weight on the hook. The jerk makes the pulley slip too early, and the coefficient comes out too small.",
          cue: "steps:5",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Show on a sketch which side is tight and which is slack, and why F is their difference.",
          cue: "board:1",
        },
        {
          say: "Write the formula, and say that alpha is in radians. For the V-belt, multiply by the sine of half the groove angle.",
          cue: "board:3",
        },
        {
          say: "And know what gives more grip: more contact angle, more friction, or a groove.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [preload, lap] = rand.of([
      [10, 45],
      [15, 60],
      [20, 90],
    ] as const);
    const flat = rand.of([0.2, 0.3, 0.35]);
    const f = tidy(slipsAt(preload, flat, lap), 1);
    const mu = Math.log(preload / (preload - f)) / rad(lap);
    const [vLoad, vLap, vMu] = rand.of([
      [10, 60, 0.3],
      [15, 90, 0.2],
      [20, 60, 0.25],
    ] as const);
    const vf = tidy(slipsAt(vLoad, vMu, vLap, 45), 1);
    const v = (Math.log(vLoad / (vLoad - vf)) / rad(vLap)) * sin(22.5);
    const [load, drive] = rand.of([
      [12, 4],
      [18, 7],
      [25, 9],
    ] as const);
    const turned = rand.of([75, 120, 135]);
    return [
      number(
        `A flat belt has a preload of ${preload} N and a lap angle of ${lap}°. The pulley slips at F = ${f} N. How big is μ? Give two or three decimals.`,
        mu,
        "",
        `$\\alpha = ${tidy(rad(lap), 3)}$ rad, and $\\ln\\dfrac{${preload}}{${tidy(preload - f, 1)}} = ${tidy(Math.log(preload / (preload - f)), 3)}$. So $\\mu = ${tidy(mu, 3)}$.`,
        4,
      ),
      number(
        `A V-belt in a groove of 45° has a preload of ${vLoad} N and a lap angle of ${vLap}°. The pulley slips at F = ${vf} N. How big is μ?`,
        v,
        "",
        `$\\dfrac{1}{${tidy(rad(vLap), 3)}}\\ln\\dfrac{${vLoad}}{${tidy(vLoad - vf, 1)}} = ${tidy(v / sin(22.5), 3)}$. Times $\\sin 22.5° = 0.383$ this is $\\mu = ${tidy(v, 3)}$.`,
        4,
      ),
      number(
        `The preload is ${load} N, and the pulley slips at F = ${drive} N. Which force holds the belt at the peg?`,
        load - drive,
        "N",
        `Friction carries ${drive} N of the preload. The peg carries the rest: $${load} - ${drive} = ${load - drive}$ N.`,
      ),
      number(
        `A belt touches the pulley over ${turned}°. How many radians is that?`,
        rad(turned),
        "rad",
        `$${turned} \\times \\pi/180 = ${tidy(rad(turned), 3)}$ rad.`,
      ),
      order(
        rand,
        "Put the work for one reading in order.",
        [
          "Set the peg to the lap angle",
          "Lay the belt over the pulley and on the peg",
          "Hang the preload on the belt",
          "Add small weights to the rope, and wait each time",
          "Note the load when the pulley starts to turn",
          "Work out the coefficient",
        ],
        "The belt and its preload have to be ready before you load the rope. The load at the first slip is the reading.",
      ),
      choice(
        rand,
        "You double the preload, and keep the belt and the angle. What happens to F and to μ?",
        [
          "F doubles, and μ stays the same",
          "F and μ both double",
          "F stays the same, and μ halves",
          "Both stay the same",
        ],
        "The ratio $F_1/(F_1 - F)$ depends only on μ and α. So F grows like the preload, and μ belongs to the two surfaces.",
      ),
    ];
  },
  viva: [
    {
      ask: "What is the aim of this experiment?",
      say: "To find the coefficient of friction between a pulley and a flat, a round and a V-belt, for different angles of contact.",
    },
    {
      ask: "What is the lap angle?",
      say: "The angle at the centre of the pulley over which the belt touches it. In the formula it has to be in radians.",
    },
    {
      ask: "What are the tight side and the slack side?",
      say: "The tight side has the bigger tension. Here it is the side with the preload. The slack side is at the peg.",
    },
    {
      ask: "Why is the tension at the peg F one minus F?",
      say: "The friction between belt and pulley carries a part of the preload, and at the moment of slipping this part is F.",
    },
    {
      ask: "Why does a V-belt grip better than a flat belt?",
      say: "It is wedged into the groove. The two sides press harder on it than the belt is pulled in, so the friction is bigger.",
    },
    {
      ask: "Where does the sine of half the groove angle come from?",
      say: "From the balance on the wedge. The two sides push at a slant, so only a part of each push works against the pull. The push itself has to be bigger, by one over that sine.",
    },
    {
      ask: "Does the radius of the pulley matter?",
      say: "Not for the ratio of the tensions. That depends on the coefficient and the angle. The radius matters for the torque.",
    },
    {
      ask: "Where are flat belts and V-belts used?",
      say: "Flat belts for conveyors and for shafts that are far apart. V-belts for short distances and more power, as from a motor to a compressor.",
    },
    {
      ask: "Why do you add the weights slowly?",
      say: "We want the load at which it just slips. A jerk or a big step would give a wrong value.",
    },
    {
      ask: "What happens if there is oil on the pulley?",
      say: "The coefficient falls, so the belt slips at a smaller load.",
    },
    {
      ask: "Can F ever be as big as the preload?",
      say: "No. Then the tension at the peg would be zero, and that needs an endless angle or an endless coefficient.",
    },
  ],
};
export default lesson;
