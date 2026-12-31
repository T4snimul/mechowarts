import { arrow, circle, line, path, text, type Draw } from "@/lib/lessons/draw";
import { number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  degrees,
  radians,
  ray,
  tidy,
  type Point,
} from "../phy-1127/parts-phy1127-c";
import { bow, label } from "./parts-phy1127-c";

/** Where sodium light goes behind our grating of 6000 lines per cm. */
const order1 = degrees(Math.asin(5893e-8 * 6000));
const order2 = degrees(Math.asin(2 * 5893e-8 * 6000));

/** The table of the spectrometer from above. */
const [X, Y] = [330, 200];
const out = (angle: number, far: number): Point => [
  X + far * Math.cos(radians(angle)),
  Y - far * Math.sin(radians(angle)),
];
/** The telescope, a tube that points at the grating. */
function telescope(angle: number, part: string): Draw {
  const [c, s] = [Math.cos(radians(angle)), -Math.sin(radians(angle))];
  const at = (far: number, side: number) =>
    `${X + far * c - side * s} ${Y + far * s + side * c}`;
  return path(
    `M${at(136, -20)}L${at(136, 20)}L${at(214, 20)}L${at(214, 12)}L${at(240, 12)}L${at(240, -12)}L${at(214, -12)}L${at(214, -20)}z`,
    { part },
  );
}
const table: Draw = [
  circle(40, Y, 20, [], { part: "lamp", tone: "action" }),
  text(40, 162, "Na", { part: "lamp" }),
  path(`M84 ${Y - 24}v18M84 ${Y + 24}v-18`, { part: "slit" }),
  text(92, 248, "slit", { part: "slit" }),
  path(`M100 ${Y - 24}H196V${Y + 24}H100z`, { part: "collimator" }),
  text(150, 150, "collimator", { part: "collimator" }),
  circle(X, Y, 94, [], { part: "circle" }),
  path(`M${X} ${Y - 46}v92`, { part: "grating" }),
  text(X, Y - 118, "grating", { part: "grating" }),
];

/** Two slits of the grating, far too large, with rays at 30 degrees. */
const closeUp = (): Draw => {
  const [c, s] = [Math.cos(radians(30)), Math.sin(radians(30))];
  const [high, low] = [120, 280];
  // The foot of the line from the upper slit onto the lower ray.
  const far = (low - high) * s;
  const foot: Point = [300 + far * c, low - far * s];
  return [
    [30, high + 20, low + 20].map((y, i) =>
      path(`M300 ${y}V${[high - 20, low - 20, 380][i]}`, { part: "grating" }),
    ),
    [high, low].map((y) => [
      ray(
        [
          [110, y],
          [300, y],
        ],
        { part: "rays" },
      ),
      ray(
        [
          [300, y],
          [300 + 300 * c, y - 300 * s],
        ],
        { part: "rays", tone: "action" },
      ),
    ]),
    line(300, high, ...foot, { part: "path", dashed: true }),
    path(`M300 ${low}L${foot.join(" ")}`, { part: "path", tone: "action" }),
    line(300, low, 460, low, { part: "angle", tone: "soft", dashed: true }),
    bow(300, low, 118, 0, 30, { part: "angle" }),
    text(444, 252, "θ", { part: "angle" }),
    path(
      `M250 ${high}V${low}M244 ${high + 11}L250 ${high}L256 ${high + 11}M244 ${low - 11}L250 ${low}L256 ${low - 11}`,
      { part: "constant" },
    ),
    text(228, 200, "a + b", { part: "constant", at: "end" }),
    label(424, 330, "the extra way", "path"),
    line(416, 322, 348, 264, { part: "path", tone: "soft" }),
  ];
};

const rad = (order: number) => (order === 1 ? order1 : order2);

const lesson: Lesson = {
  id: "lab-wavelength",
  course: "Phy 1128",
  title: "Wavelength with a diffraction grating",
  topics: [
    "To determine the wavelength of sodium light by a spectrometer using a plane diffraction grating",
  ],
  asked:
    "It is the fifth experiment of the present list. The manual asks for the first and the second order, each on both sides.",
  recap: "board",
  stages: {
    table: {
      label:
        "The spectrometer from above. Light of a sodium lamp goes through a slit and the collimator to the grating on a round table. The telescope looks at the grating from the other side, straight on.",
      draw: [
        table,
        telescope(0, "telescope"),
        text(516, 150, "telescope", { part: "telescope" }),
        arrow(200, Y, 318, Y, { part: "light", tone: "action" }),
        arrow(342, Y, 458, Y, { part: "light", tone: "action" }),
        text(X, 344, "circle with degrees", { part: "circle" }),
      ],
    },
    orders: {
      label:
        "Behind the grating the light leaves in five directions: straight on, at 20.7 degrees and at 45 degrees to both sides.",
      draw: [
        line(40, Y, 220, Y, { part: "light" }),
        arrow(40, Y, 206, Y, { part: "light" }),
        path("M220 110v180", { part: "grating" }),
        [0, 1, 2].map((n) =>
          (n ? [1, -1] : [1]).map((side) => {
            const angle = radians((n ? rad(n) : 0) * side);
            const far = n === 2 ? 236 : 330;
            const [ex, ey] = [
              220 + far * Math.cos(angle),
              Y - far * Math.sin(angle),
            ];
            return [
              arrow(220, Y, ex, ey, { part: `n${n}`, tone: "action" }),
              text(ex + 14, ey, `n = ${n}`, { part: `n${n}`, at: "start" }),
            ];
          }),
        ),
        bow(220, Y, 190, -order1, order1, { part: "both" }),
        text(424, 178, "2θ", { part: "both", at: "start" }),
      ],
    },
    slits: {
      label:
        "Two neighbouring slits of the grating, drawn very large. They are a plus b apart. Both send light out at the angle theta. The light of the lower slit has a longer way, by a plus b times sine theta.",
      draw: closeUp(),
    },
    double: {
      label:
        "Two rays of the telescope positions, to the left and to the right of the middle. The angle between them is two theta.",
      draw: [
        table,
        telescope(order1, "left"),
        telescope(-order1, "right"),
        ray([[X, Y], out(order1, 130)], { part: "left", tone: "action" }),
        ray([[X, Y], out(-order1, 130)], { part: "right", tone: "action" }),
        text(620, 84, "102.55°", { part: "left" }),
        text(620, 316, "61.10°", { part: "right" }),
        line(X, Y, 580, Y, { part: "both", tone: "soft", dashed: true }),
        bow(X, Y, 84, -order1, order1, { part: "both" }),
        label(596, Y, "2θ", "both"),
      ],
    },
    readings: {
      head: ["Order", "Left", "Right", "$\\theta$", "$\\lambda$ (Å)"],
      rows: [
        ["1", "102.55°", "61.10°", "20.73°", "5898"],
        ["2", "126.90°", "36.85°", "45.03°", "5895"],
      ],
    },
    steps: {
      steps: [
        "Focus the telescope on something far away",
        "Slit narrow and sharp, table level",
        "Grating on the table, facing the light",
        "Cross wire on the first line at the left, read",
        "Then the same at the right, and order 2",
        "Subtract: $2\\theta$, and halve it",
      ],
    },
    board: {
      points: [
        "$(a+b)\\sin\\theta = n\\lambda$",
        "$N = \\dfrac{1}{a+b}$, so $\\lambda = \\dfrac{\\sin\\theta}{nN}$",
        "$2\\theta$ = left minus right, from the same vernier",
        "Sodium: 5890 and 5896 Å",
        "Never touch the lines of the grating",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "Thousands of slits",
      lines: [
        {
          say: "A grating is a piece of glass with thousands of fine lines. Between the lines light can pass, so it is a row of narrow slits.",
          cue: "slits:grating",
        },
        {
          say: "a is the width of a slit, b the width of a line. Together they are the grating constant.",
          text: "$a$ is the width of a slit, $b$ the width of a line. Together they are the grating constant.",
          cue: "slits:grating,constant",
          formula: "a + b = \\dfrac{1}{N}",
        },
        {
          say: "Each slit sends light out in all directions. Look at one angle. The light from the lower slit has a longer way.",
          cue: "slits:rays,angle,path",
          formula: "(a+b)\\sin\\theta",
        },
        {
          say: "If this extra way is one whole wave, or two, all slits help each other, and you see a bright line.",
          cue: "slits:path,rays",
          formula: "(a+b)\\sin\\theta = n\\lambda",
        },
        {
          say: "In between, the thousands of slits cancel each other. That is why the lines are so sharp.",
          cue: "orders:n0,n1,n2,grating",
        },
      ],
      stop: {
        question:
          "You take a grating with more lines per centimetre. What happens to the first order?",
        choices: [
          "It moves closer to the middle",
          "It stays where it is, but gets brighter",
          "It moves further away from the middle",
          "It splits into two orders",
        ],
        answer: 2,
        because:
          "More lines make $a+b$ smaller. To get the same extra way of one wave, $\\sin\\theta$ has to be larger.",
      },
    },
    {
      id: "spectrometer",
      title: "The spectrometer",
      lines: [
        {
          say: "Sodium light enters through a narrow slit. The collimator is a tube with a lens, and it makes the light parallel.",
          cue: "table:lamp,slit,collimator",
          formula: "",
        },
        {
          say: "The grating stands on the round table, and faces the light exactly. Otherwise the angles on both sides are not equal.",
          cue: "table:grating,light",
        },
        {
          say: "You look through the telescope, and turn it around the table. A vernier on the circle shows where it stands.",
          cue: "table:telescope,circle",
        },
        {
          say: "Straight on you see a bright yellow line, order zero. On both sides comes the first order, and further out the second.",
          cue: "orders:n0,n1,n2",
        },
      ],
    },
    {
      id: "measure",
      title: "Measure the double angle",
      lines: [
        {
          say: "Don't measure from the middle. Read the position of the line at the left, then of the same line at the right.",
          cue: "double:left,right",
        },
        {
          say: "The difference is two theta. A wrong zero of the circle falls out by this trick.",
          cue: "double:both,left,right",
          formula: "2\\theta = 102.55° - 61.10° = 41.45°",
        },
        {
          say: "Our grating has six thousand lines for each centimetre. Put it in, and the wavelength comes out.",
          cue: "readings",
          formula: "\\lambda = \\dfrac{\\sin\\theta}{nN}",
        },
        {
          say: "The second order gives nearly the same. Its angle is larger, so a small error of reading matters less.",
          cue: "readings",
          formula: "\\lambda \\approx 5.90\\times 10^{-5}\\text{ cm}",
        },
      ],
      stop: {
        question:
          "A student puts $2\\theta$ into the formula instead of $\\theta$. What happens to the wavelength?",
        say: "A student puts two theta into the formula instead of theta. What happens to the wavelength?",
        choices: [
          "It comes out almost twice as big",
          "It comes out half as big",
          "It stays the same",
          "It comes out four times as big",
        ],
        answer: 0,
        because:
          "$\\sin 41.45° = 0.662$, and $\\sin 20.73° = 0.354$. Never forget to halve the difference.",
      },
    },
    {
      id: "work",
      title: "In the lab",
      lines: [
        {
          say: "First focus the telescope on something far away. Then it is ready for parallel light, and you must not turn it again.",
          cue: "steps:1",
          formula: "",
        },
        {
          say: "Make the slit so narrow that you see one sharp line. Put the cross wire on it, and fix the telescope before you read.",
          cue: "steps:4",
        },
        {
          say: "Hold the grating only at its edges. A finger on the lines ruins it.",
          cue: "steps:6",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Derive the equation of the grating from the extra way.",
          cue: "board:1",
        },
        {
          say: "Know the two yellow lines of sodium. They are so close that we take their mean.",
          cue: "board:4",
          formula: "\\bar\\lambda = 5893\\text{ Å}",
        },
        {
          say: "And say why you read on both sides.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const lines = rand.of([5000, 5500, 6000, 6500]);
    const degree = rand.of([18.5, 19.2, 20.4]);
    const left = rand.of([98.4, 104.2, 111.5]);
    const twice = rand.of([38.6, 40.2, 41.4]);
    const nm = rand.of([546, 589, 633]);
    const most = Math.floor(1e7 / 6000 / nm);
    const few = rand.of([3000, 4000, 5000]);
    const theta = degrees(Math.asin(2 * few * 5893e-8));
    return [
      number(
        `A grating has ${lines} lines per cm. How big is $a + b$, in units of $10^{-4}$ cm?`,
        1e4 / lines,
        "× 10⁻⁴ cm",
        `$1/${lines} = ${tidy(1e4 / lines, 3)}\\times 10^{-4}$ cm.`,
      ),
      number(
        `The line of an order stands at ${left.toFixed(1)}° on the left and at ${(left - twice).toFixed(1)}° on the right. What is $\\theta$?`,
        twice / 2,
        "°",
        `$2\\theta = ${left.toFixed(1)} - ${(left - twice).toFixed(1)} = ${twice}$, so $\\theta = ${tidy(twice / 2)}°$.`,
        1,
      ),
      number(
        `The first order of a grating with 5800 lines per cm is at ${degree}°. What is the wavelength in Å?`,
        (Math.sin(radians(degree)) / 5800) * 1e8,
        "Å",
        `$\\dfrac{\\sin ${degree}°}{5800} = ${tidy((Math.sin(radians(degree)) / 5800) * 1e5, 3)}\\times 10^{-5}$ cm $= ${tidy((Math.sin(radians(degree)) / 5800) * 1e8, 0)}$ Å.`,
        1,
      ),
      number(
        `Sodium light, 5893 Å, falls on a grating with ${few} lines per cm. At which angle is the second order?`,
        theta,
        "°",
        `$\\sin\\theta = nN\\lambda = 2 \\times ${few} \\times 5.893\\times 10^{-5} = ${tidy(2 * few * 5893e-8, 3)}$, so $\\theta = ${tidy(theta, 1)}°$.`,
      ),
      number(
        `Light of ${nm} nm falls on a grating with 6000 lines per cm. What is the highest order that you can see?`,
        most,
        "",
        `$\\sin\\theta$ can't be more than 1, so $n$ is at most $\\dfrac{1}{N\\lambda} = ${tidy(1e7 / 6000 / nm, 2)}$. The highest whole order is ${most}.`,
      ),
      sort(
        rand,
        "What does it do to the angle of the first order?",
        {
          "Bigger angle": ["Red light instead of yellow", "More lines per cm"],
          "Smaller angle": [
            "Blue light instead of yellow",
            "Fewer lines per cm",
          ],
        },
        "$\\sin\\theta = N\\lambda$: long waves and close lines bend more.",
      ),
      order(
        rand,
        "Set the spectrometer up: put it in order.",
        [
          "Focus the telescope on something far away",
          "Point it at the collimator and make the slit sharp",
          "Put the grating on the table, facing the light",
          "Turn the telescope to the first order and read",
          "Halve the difference of left and right",
        ],
        "The telescope must be ready for parallel light first. Only then can you see if the light of the collimator is parallel.",
      ),
    ];
  },
  viva: [
    {
      ask: "What is a diffraction grating?",
      say: "A plate with very many narrow slits, all equal and equally far apart. Ours has 6000 for each centimetre.",
    },
    {
      ask: "What is the grating constant?",
      say: "The width of a slit plus the width of a line, $a + b$. It is one over the number of lines per centimetre.",
    },
    {
      ask: "What is diffraction?",
      say: "Light spreads out when it passes a narrow opening or an edge. It is strong when the opening is about as small as the wave.",
    },
    {
      ask: "Is this Fraunhofer or Fresnel diffraction?",
      say: "Fraunhofer. The light arrives parallel, from the collimator, and the telescope collects parallel light.",
    },
    {
      ask: "What do the collimator and the telescope do?",
      say: "The collimator makes the light of the slit parallel. The telescope collects parallel light into a sharp image of the slit.",
    },
    {
      ask: "Why do you read on both sides?",
      say: "The difference is $2\\theta$. We need no zero position, and the error of reading is halved too.",
    },
    {
      ask: "Why does the circle have two verniers?",
      say: "The axis of the telescope is never exactly in the middle of the circle. The mean of two verniers on opposite sides removes this error.",
    },
    {
      ask: "How do you find the vernier constant?",
      say: "Divide the smallest division of the main scale by the number of vernier divisions. Half a degree over 30 is one minute.",
    },
    {
      ask: "What are the D lines of sodium?",
      say: "Two yellow lines at 5890 and 5896 ångström. Our grating can show them apart in the second order.",
    },
    {
      ask: "Why is there no third order here?",
      say: "$\\sin\\theta$ would have to be $3 \\times 0.354 = 1.06$, and a sine is never greater than one.",
    },
    {
      ask: "What would white light show?",
      say: "A white line in the middle, and a spectrum at each side. Violet is the closest to the middle, red the furthest.",
    },
  ],
};
export default lesson;
