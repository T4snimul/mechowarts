import {
  arrow,
  box,
  circle,
  dot,
  line,
  path,
  text,
  type Draw,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  imageAt,
  lens,
  radians,
  ray,
  span,
  tidy,
  type Point,
} from "./parts-phy1127-c";

/**
 * A compound microscope that is worked out with the lens equation. The
 * objective makes a real image inside the focus of the eyepiece, and the
 * eyepiece makes a virtual image of it.
 */
const axisY = 140;
const objective = { x: 170, f: 55 };
const eyepiece = { x: 470, f: 160 };
const [first, high] = [200, 20];
const u = (first * objective.f) / (first - objective.f);
const inner = { x: objective.x + first, y: axisY + (high * first) / u };
const ue = eyepiece.x - inner.x;
const ve = imageAt(ue, eyepiece.f);
const last = {
  x: eyepiece.x + ve,
  y: axisY + ((inner.y - axisY) * -ve) / ue,
};
const objectAt = objective.x - u;
/** The parallel ray and the one through the centre of the objective. */
const beams = [axisY - high, axisY].map((hit) => {
  const slope = (inner.y - hit) / first;
  const second = hit + slope * (eyepiece.x - objective.x);
  const out = (second - last.y) / (eyepiece.x - last.x);
  return {
    light: [
      [objectAt, axisY - high],
      [objective.x, hit],
      [eyepiece.x, second],
      [640, second + out * (640 - eyepiece.x)],
    ] as Point[],
    back: [
      [eyepiece.x, second],
      [last.x, last.y],
    ] as Point[],
  };
});
const compound: Draw = [
  line(20, axisY, 660, axisY, { tone: "soft", dashed: true }),
  lens(objective.x, axisY, 60, { part: "objective" }),
  lens(eyepiece.x, axisY, 120, { part: "eyepiece" }),
  beams.map(({ light, back }) => [
    ray(light, { part: "rays", tone: "action" }),
    ray(back, { part: "back", dashed: true, tone: "action" }, false),
  ]),
  arrow(objectAt, axisY, objectAt, axisY - high - 4, { part: "object" }),
  arrow(inner.x, axisY, inner.x, inner.y, { part: "inner" }),
  arrow(last.x, axisY, last.x, last.y, { part: "last" }),
  dot(objective.x - objective.f, axisY, { part: "foci" }),
  dot(eyepiece.x - eyepiece.f, axisY, { part: "foci" }),
  text(objective.x - objective.f, 172, "F_o", { part: "foci" }),
  text(eyepiece.x - eyepiece.f, 112, "F_e", { part: "foci" }),
  text(64, 92, "object", { part: "object" }),
  text(174, 52, "objective", { part: "objective" }),
  text(470, 4, "eyepiece", { part: "eyepiece" }),
  text(376, 108, "I_1", { part: "inner" }),
  text(last.x - 20, last.y - 6, "I_2", { part: "last", at: "end" }),
];

/** The cone of light that an objective takes in, with half its angle. */
const cone = (x: number, half: number, oil: boolean, part: string): Draw => {
  const wide = 130 * Math.tan(radians(half));
  return [
    path(`M${x - 90} 120H${x + 90}L${x + 62} 40H${x - 62}z`, { part }),
    text(x, 80, "objective", { part, small: true }),
    line(x - 120, 262, x + 120, 262, { part }),
    path(`M${x - 120} 250H${x + 120}V262H${x - 120}z`, { part }),
    dot(x, 250, { part, tone: "action" }),
    path(`M${x} 250L${x - wide} 120M${x} 250L${x + wide} 120M${x} 250V120`, {
      part,
      tone: "action",
    }),
    oil
      ? path(
          `M${x - 88} 122Q${x - 104} 186 ${x - 88} 249M${x + 88} 122Q${x + 104} 186 ${x + 88} 249`,
          { part: `${part} drop` },
        )
      : [],
  ];
};

/** Little lines that show how the light swings. */
const swing = (x: number, y: number, turn: number, part: string) => {
  const [c, s] = [20 * Math.cos(radians(turn)), 20 * Math.sin(radians(turn))];
  return path(`M${x - c} ${y + s}L${x + c} ${y - s}`, { part, tone: "action" });
};
/** The way of the light through a polarizing microscope, from below. */
const column = (sample: boolean): Draw => [
  circle(200, 380, 20, [], { part: "lamp" }),
  text(240, 380, "lamp", { part: "lamp", at: "start" }),
  box(120, 300, 160, 24, [], { part: "polariser" }),
  text(300, 312, "polariser", { part: "polariser", at: "start" }),
  box(120, 212, 160, 14, [], { part: "sample" }),
  sample
    ? path("M165 212l14 -20h36l20 20z", { part: "sample", tone: "action" })
    : [],
  text(300, 214, sample ? "crystal" : "empty glass", {
    part: "sample",
    at: "start",
  }),
  box(120, 90, 160, 24, [], { part: "analyser" }),
  text(300, 102, "analyser", { part: "analyser", at: "start" }),
  line(200, 356, 200, 328, { part: "light", tone: "action" }),
  line(200, 296, 200, 230, { part: "light", tone: "action" }),
  line(200, sample ? 188 : 208, 200, 118, { part: "light", tone: "action" }),
  sample ? arrow(200, 86, 200, 50, { part: "seen", tone: "action" }) : [],
  text(200, 20, sample ? "bright" : "dark", { part: "seen" }),
  // The direction that each filter lets through.
  path("M560 312h70m-70 0l10 -6m-10 6l10 6m60 -6l-10 -6m10 6l-10 6", {
    part: "polariser",
  }),
  path("M595 67v70m0 -70l-6 10m6 -10l6 10m-6 60l-6 -10m6 10l6 -10", {
    part: "analyser",
  }),
  swing(200, 262, 0, "light"),
  sample
    ? [swing(200, 158, 45, "light"), swing(200, 158, 135, "light")]
    : swing(200, 164, 0, "light"),
];

const lesson: Lesson = {
  id: "microscopes",
  course: "Phy 1127",
  title: "Microscopes and what they can resolve",
  topics: [
    "Optical instruments: Compound microscope",
    "Polarizing microscope",
    "Resolving power of a microscope",
  ],
  asked:
    "The bank has no question of this course. From the syllabus, expect the ray diagram and the magnification of a compound microscope, and what limits its resolving power, for 3 to 6 marks.",
  recap: "write",
  stages: {
    compound: {
      label:
        "Two lenses on one axis. The object stands just outside the focus of the small objective. The objective makes a real, upside down image I one, inside the focus of the eyepiece. Through the eyepiece the eye sees a much bigger virtual image I two.",
      draw: compound,
    },
    lengths: {
      label:
        "The same microscope with its lengths: the first image is at the distance v o behind the objective, and the object at u o in front of it.",
      draw: [
        compound,
        span(objectAt, objective.x, 356, "u_o", { part: "lengths" }),
        span(objective.x, inner.x, 356, "v_o", { part: "lengths" }),
        span(inner.x, eyepiece.x, 356, "u_e", { part: "lengths" }),
      ],
    },
    cones: {
      label:
        "Two objectives over a slide. The left one, in air, takes in a narrow cone of light from a point. The right one has oil below it and takes in a wide cone.",
      draw: [
        cone(170, 20, false, "air"),
        cone(500, 33, true, "oil"),
        path("M170 190A60 60 0 0 1 190.5 193.6", { part: "air" }),
        text(170, 306, "air", { part: "air" }),
        text(500, 306, "oil, n = 1.5", { part: "oil" }),
        text(170, 354, "small θ", { part: "air" }),
        text(500, 354, "big θ", { part: "oil" }),
      ],
    },
    crossed: {
      label:
        "A column with a lamp, a polariser, an empty slide and an analyser. The polariser lets through light that swings left and right. The analyser only lets through the other direction, so nothing comes out.",
      draw: column(false),
    },
    crystal: {
      label:
        "The same column with a crystal on the slide. Behind the crystal the light swings in both directions, so some of it passes the analyser.",
      draw: column(true),
    },
    kinds: {
      head: ["", "Compound", "Polarizing"],
      rows: [
        ["Light", "ordinary", "polarised"],
        ["Extra parts", "none", "2 filters, a stage that turns"],
        ["Shows", "shape, size", "crystals, stress"],
        ["Used for", "cells, wear", "minerals, plastics, fibres"],
      ],
    },
    write: {
      steps: [
        "Ray diagram: $I_1$ real, inside $F_e$, and $I_2$ virtual",
        "$M = m_o \\times m_e$",
        "$m_o = \\dfrac{v_o}{u_o} \\approx \\dfrac{L}{f_o}$, $m_e = 1 + \\dfrac{D}{f_e}$",
        "$d_{min} = \\dfrac{0.61\\lambda}{n\\sin\\theta}$, resolving power is $1/d_{min}$",
        "Crossed filters: dark, until a crystal turns the light",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "Two lenses in a row",
      lines: [
        {
          say: "One magnifying glass gives you ten or twenty times at most. For more, use two lenses, one after the other.",
          cue: "compound:objective,eyepiece",
        },
        {
          say: "The small lens near the object is the objective. The object lies just outside its focus.",
          cue: "compound:objective,object,foci",
        },
        {
          say: "So the light meets again far behind it, at I one. This image is real, upside down, and already much bigger.",
          text: "So the light meets again far behind it, at $I_1$. This image is real, upside down, and already much bigger.",
          cue: "compound:inner,rays",
        },
        {
          say: "The eyepiece is a magnifying glass for I one. That is why I one has to lie inside its focus.",
          text: "The eyepiece is a magnifying glass for $I_1$. That is why $I_1$ has to lie inside its focus.",
          cue: "compound:eyepiece,inner,foci",
        },
        {
          say: "Your eye sees the image I two: virtual, huge, and upside down against the object.",
          text: "Your eye sees the image $I_2$: virtual, huge, and upside down against the object.",
          cue: "compound:last,back,rays",
        },
      ],
    },
    {
      id: "power",
      title: "How much bigger?",
      lines: [
        {
          say: "Both lenses enlarge, so we multiply. The total magnification is that of the objective times that of the eyepiece.",
          cue: "compound:objective,eyepiece",
          formula: "M = m_o \\times m_e",
        },
        {
          say: "The objective gives v over u. As the object lies almost at the focus, this is about the tube length L over its focal length.",
          text: "The objective gives $v_o/u_o$. As the object lies almost at the focus, this is about the tube length $L$ over its focal length.",
          cue: "lengths:lengths,objective",
          formula: "m_o = \\dfrac{v_o}{u_o} \\approx \\dfrac{L}{f_o}",
        },
        {
          say: "The eyepiece works like a magnifying glass. D is the near point of the eye, twenty five centimetres.",
          text: "The eyepiece works like a magnifying glass. $D$ is the near point of the eye, 25 cm.",
          cue: "compound:eyepiece,last",
          formula: "m_e = 1 + \\dfrac{D}{f_e}",
        },
        {
          say: "An example: a tube of sixteen centimetres, an objective of four millimetres, an eyepiece of two and a half centimetres.",
          cue: "compound",
          formula:
            "\\dfrac{16}{0.4} \\times \\left(1 + \\dfrac{25}{2.5}\\right) \\approx 440",
        },
        {
          say: "When the eye is relaxed, the image is very far away. Then the one falls out, and we get four hundred.",
          cue: "compound:eyepiece",
          formula: "m_e = \\dfrac{D}{f_e}: \\quad 40 \\times 10 = 400",
        },
      ],
      stop: {
        question:
          "Why do both lenses of a strong microscope have short focal lengths?",
        choices: [
          "Then the tube can be made longer",
          "Because $L/f_o$ and $D/f_e$ both grow when $f$ gets smaller",
          "Then the final image is real",
          "Because short lenses let more colours through",
        ],
        answer: 1,
        because:
          "Both magnifications have the focal length below the line. The final image is virtual in any case.",
      },
    },
    {
      id: "resolve",
      title: "The limit of the light",
      lines: [
        {
          say: "Could we enlarge a million times? Yes, but we would only see bigger blur. Diffraction makes a disc of every point.",
          cue: "cones:air",
          formula: "",
        },
        {
          say: "The resolving power says how small a distance can still be seen as two points. It depends on the cone of light that the objective takes in.",
          cue: "cones:air,oil",
          formula: "d_{min} = \\dfrac{0.61\\,\\lambda}{n\\sin\\theta}",
        },
        {
          say: "Theta is half the angle of the cone, and n belongs to what lies between slide and lens. Together they are the numerical aperture.",
          text: "$\\theta$ is half the angle of the cone, and $n$ belongs to what lies between slide and lens. Together they are the numerical aperture.",
          cue: "cones:air",
          formula: "NA = n\\sin\\theta",
        },
        {
          say: "In air it can't be more than one. A drop of oil raises n to one and a half, so more light comes in and smaller things can be seen.",
          text: "In air it can't be more than one. A drop of oil raises $n$ to 1.5, so more light comes in and smaller things can be seen.",
          cue: "cones:oil,drop",
        },
        {
          say: "With green light and the best oil lenses, about a quarter of a micrometre is the end. Electron microscopes go on, with far shorter waves.",
          cue: "cones:oil",
          formula:
            "\\dfrac{0.61 \\times 550\\text{ nm}}{1.3} \\approx 260\\text{ nm}",
        },
      ],
      stop: {
        question:
          "You change the eyepiece from 10 to 20 times. The objective stays. What do you gain?",
        say: "You change the eyepiece from ten to twenty times. The objective stays. What do you gain?",
        choices: [
          "Twice the detail and twice the size",
          "Twice the detail at the same size",
          "Less detail, because the image is virtual",
          "Twice the size, but no new detail",
        ],
        answer: 3,
        because:
          "What can be resolved is decided by $\\lambda$ and by the $NA$ of the objective. The eyepiece only enlarges what is already there, blur too.",
      },
    },
    {
      id: "polar",
      title: "The polarizing microscope",
      lines: [
        {
          say: "Light swings across its way, in all directions. A polariser only lets one direction through.",
          cue: "crossed:lamp,polariser,light",
          formula: "",
        },
        {
          say: "A second filter above, the analyser, stands across the first. Without a sample nothing passes, and the field is dark.",
          cue: "crossed:analyser,seen,light",
        },
        {
          say: "Now lay a crystal on the stage. Most crystals split the light into two parts that swing across each other, with different speeds.",
          cue: "crystal:sample,light",
        },
        {
          say: "So the light behind it has a new direction, and some of it passes. The crystal shines, often in colours, on a dark ground.",
          cue: "crystal:analyser,seen,light",
        },
        {
          say: "Glass and water stay dark. Minerals, fibres, and plastic under stress light up, so engineers use it to see where a part is strained.",
          cue: "kinds",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Start with the ray diagram. The first image is real and inside the focus of the eyepiece, the second one is virtual.",
          cue: "write:1",
        },
        {
          say: "Multiply both magnifications, and say where the final image lies: at the near point, or very far away.",
          cue: "write:3",
        },
        {
          say: "For the resolving power, name the wavelength and the numerical aperture, and what oil does.",
          cue: "write:4",
        },
        {
          say: "For the polarizing microscope: two crossed filters, and a sample that turns the light.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const fo = rand.of([0.4, 0.5, 0.8]);
    const fe = rand.of([2, 2.5, 5]);
    const tube = rand.of([16, 20]);
    const [mo, me] = [tube / fo, 1 + 25 / fe];
    const wave = rand.of([450, 550, 650]);
    const na = rand.of([0.25, 0.65, 0.95, 1.25]);
    const half = rand.of([30, 40, 60]);
    const n = rand.of([1.33, 1.52]);
    const [uo, f1, vo] = rand.of([
      [1.1, 1, 11],
      [0.84, 0.8, 16.8],
      [1.25, 1.2, 30],
    ]);
    return [
      number(
        `A microscope has a tube length of ${tube} cm, an objective of ${fo} cm and an eyepiece of ${fe} cm focal length. The final image is at the near point, 25 cm. How many times does it magnify? Leave out the sign.`,
        mo * me,
        "",
        `$m_o \\approx ${tube}/${fo} = ${tidy(mo)}$ and $m_e = 1 + 25/${fe} = ${tidy(me)}$. Together $${tidy(mo * me)}$.`,
      ),
      number(
        `An objective has $f_o = ${f1}$ cm, and the object lies ${uo} cm in front of it. By how many times does the objective alone enlarge?`,
        vo / uo,
        "",
        `$v_o = \\dfrac{${uo} \\times ${f1}}{${uo} - ${f1}} = ${tidy(vo)}$ cm, so $m_o = ${tidy(vo)}/${uo} = ${tidy(vo / uo, 1)}$.`,
      ),
      number(
        `Light of ${wave} nm and an objective with $NA = ${na}$: how small a distance can be resolved, in nm? Use $0.61\\lambda/NA$.`,
        (0.61 * wave) / na,
        "nm",
        `$\\dfrac{0.61 \\times ${wave}}{${na}} = ${tidy((0.61 * wave) / na, 0)}$ nm.`,
      ),
      number(
        `Between slide and objective there is a liquid with $n = ${n}$. The objective takes in light up to ${half}° on each side of the axis. What is its numerical aperture?`,
        n * Math.sin(radians(half)),
        "",
        `$NA = n\\sin\\theta = ${n} \\times \\sin ${half}° = ${tidy(n * Math.sin(radians(half)))}$.`,
      ),
      order(
        rand,
        "Follow the light through a polarizing microscope with a crystal.",
        [
          "It leaves the lamp and swings in all directions",
          "The polariser lets one direction through",
          "The crystal splits it into two parts",
          "The objective makes an image",
          "The analyser lets a part of it through",
        ],
        "The polariser sits below the stage, the analyser in the tube above the objective.",
      ),
      sort(
        rand,
        "Real or virtual, objective or eyepiece?",
        {
          Objective: [
            "Makes a real image",
            "Its $NA$ decides what can be resolved",
            "The object lies just outside its focus",
          ],
          Eyepiece: ["Makes a virtual image", "Works as a magnifying glass"],
        },
        "The objective does the hard work and takes the light in. The eyepiece looks at its image.",
      ),
      choice(
        rand,
        "Which change lets you see finer details in a light microscope?",
        [
          "Blue light instead of red light",
          "A longer tube",
          "A stronger eyepiece",
          "A brighter lamp",
        ],
        "$d_{min} = 0.61\\lambda/NA$. Only the wavelength and the numerical aperture count.",
      ),
    ];
  },
  written: [
    (rand) => {
      const fo = rand.of([0.5, 0.8, 1]);
      const fe = rand.of([2.5, 5]);
      const vo = rand.of([16, 20]);
      const uo = (vo * fo) / (vo - fo);
      const mo = vo / uo;
      const me = 1 + 25 / fe;
      return {
        ask: `Draw the ray diagram of a compound microscope whose final image lies at the near point. The focal lengths are ${fo} cm and ${fe} cm, and the first image lies ${vo} cm behind the objective. Find the place of the object and the total magnification. Take $D = 25$ cm.`,
        guide: [
          [
            2,
            "The diagram: object just outside $F_o$, a real $I_1$ inside $F_e$, and a virtual, bigger $I_2$, with two rays",
          ],
          [
            1,
            `$\\dfrac{1}{u_o} = \\dfrac{1}{${fo}} - \\dfrac{1}{${vo}}$, so $u_o = ${tidy(uo, 3)}$ cm`,
          ],
          [1, `$m_o = v_o/u_o = ${tidy(mo, 1)}$, upside down`],
          [1, `$m_e = 1 + 25/${fe} = ${tidy(me)}$`],
          [
            1,
            `$M = ${tidy(mo, 1)} \\times ${tidy(me)} \\approx ${tidy(tidy(mo, 1) * me, 0)}$`,
          ],
        ],
        figure: {
          label:
            "The ray diagram of a compound microscope with both of its images.",
          draw: compound,
        },
      };
    },
    () => ({
      ask: "What is meant by the resolving power of a microscope? On what does it depend, and why does oil between the slide and the objective improve it?",
      guide: [
        [
          1,
          "The power to show two close points as two. It is one over the smallest distance $d_{min}$",
        ],
        [
          1,
          "$d_{min} = \\dfrac{0.61\\lambda}{n\\sin\\theta}$ for a sample that shines by itself. With Abbe's rule it is $\\dfrac{\\lambda}{2n\\sin\\theta}$",
        ],
        [
          1,
          "Finer with a shorter $\\lambda$ and a larger $NA = n\\sin\\theta$",
        ],
        [
          1,
          "Oil has an $n$ close to that of glass. Light no longer bends away at the cover glass, so a wider cone gets in and $NA$ exceeds 1",
        ],
      ],
    }),
  ],
  past: { test: [], final: [] },
};
export default lesson;
