import { arrow, line, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  CORE,
  degrees,
  fibre,
  inFibre,
  lens,
  MIDDLE,
  radians,
  ray,
  tidy,
} from "./parts-phy1127-c";

/** A camera from the side, with a tree in front. The image is worked out. */
const [glass, chip] = [420, 540];
const tree = { x: 60, foot: 290, top: 120 };
/** A ray through the middle of the lens goes straight on to the sensor. */
const onChip = (y: number) =>
  205 + ((205 - y) * (chip - glass)) / (glass - tree.x);
const camera: Draw = [
  path("M362 100H580V310H362V258M362 100V152", { part: "body" }),
  path("M362 152H402M362 258H402", { part: "body" }),
  lens(glass, 205, 52, { part: "lens" }),
  path("M448 130V178M448 232V280", { part: "aperture" }),
  path("M496 118V200M504 200V292", { part: "shutter" }),
  line(chip, 124, chip, 286, { part: "sensor", tone: "action" }),
  path(
    `M${tree.x} ${tree.foot}V200M${tree.x} ${tree.top}L${tree.x - 38} 200H${tree.x + 38}z`,
    { part: "tree" },
  ),
  // The image, upside down.
  arrow(chip - 9, onChip(tree.foot), chip - 9, onChip(tree.top), {
    part: "sensor",
    tone: "action",
  }),
  [tree.top, tree.foot].map((y) =>
    ray(
      [
        [tree.x, y],
        [glass, 205],
        [chip, onChip(y)],
      ],
      { part: "rays", tone: "action" },
    ),
  ),
  text(300, 74, "lens", { part: "lens", at: "end" }),
  path("M308 78L408 160", { part: "lens", tone: "soft" }),
  text(440, 70, "aperture", { part: "aperture" }),
  path("M448 88V122", { part: "aperture", tone: "soft" }),
  text(464, 348, "shutter", { part: "shutter" }),
  path("M500 298L484 328", { part: "shutter", tone: "soft" }),
  text(600, 348, "sensor", { part: "sensor", tone: "action" }),
  path("M544 292L578 328", { part: "sensor", tone: "soft" }),
];

/** The blades of an aperture, open as wide as f/N says. */
const opening = (x: number, n: number, part: string): Draw => {
  const r = 160 / n;
  return [
    path(`M${x - 66} 190a66 66 0 1 0 132 0a66 66 0 1 0 -132 0z`, { part }),
    path(
      "M" +
        [0, 1, 2, 3, 4, 5]
          .map((i) => {
            const a = radians(i * 60);
            return `${x + r * Math.cos(a)} ${190 + r * Math.sin(a)}`;
          })
          .join("L") +
        "z",
      { part, tone: "action", fill: true },
    ),
    [0, 1, 2, 3, 4, 5].map((i) => {
      const [a, b] = [radians(i * 60), radians(i * 60 + 50)];
      return line(
        x + r * Math.cos(a),
        190 + r * Math.sin(a),
        x + 66 * Math.cos(b),
        190 + 66 * Math.sin(b),
        { part, tone: "soft" },
      );
    }),
    text(x, 296, `f/${n}`, { part }),
  ];
};

const guided = inFibre(32, 1.3);
const lost = inFibre(62, 1.3);

const lesson: Lesson = {
  id: "camera-fiber",
  course: "Phy 1127",
  title: "Cameras and optical fibres",
  topics: ["Camera and photographic techniques", "Fiber Optics"],
  asked:
    "The bank has no question of this course. From the syllabus, expect the parts of a camera, how a fibre guides light, and a calculation of the numerical aperture, for 3 to 5 marks.",
  recap: "write",
  stages: {
    camera: {
      label:
        "A camera from the side with a tree in front. Behind the lens come the aperture, the shutter and the sensor. Two rays through the middle of the lens make a small upside down image of the tree on the sensor.",
      draw: camera,
    },
    stops: {
      label:
        "Four apertures from the front, each a hole between thin blades. From f 2.8 to f 4 to f 5.6 to f 8 the hole gets smaller, and its area halves each time.",
      draw: [
        [2.8, 4, 5.6, 8].map((n, i) => opening(86 + i * 168, n, `s${i + 1}`)),
        [0, 1, 2].map((i) =>
          text(170 + i * 168, 90, "÷ 2", { part: "half", tone: "action" }),
        ),
      ],
    },
    exposure: {
      head: ["Setting", "More light", "Price"],
      rows: [
        ["Aperture", "low $N$", "thin sharp zone"],
        ["Shutter time $t$", "longer", "moving things blur"],
        ["ISO", "higher number", "noise in the picture"],
      ],
    },
    guided: {
      label:
        "A fibre from the side: a core between two layers of cladding. A ray enters at 32 degrees from the axis, and then goes zigzag along the core. At each wall all of it is reflected.",
      draw: [
        fibre,
        ray(guided.points, { part: "ray", tone: "action" }),
        path("M84 205A46 46 0 0 0 91 229.4", { part: "angle" }),
        text(36, 232, "θ", { part: "angle", at: "end" }),
        text(560, 124, "cladding, n_2", { part: "cladding" }),
        text(540, 172, "core, n_1", { part: "core" }),
      ],
    },
    lost: {
      label:
        "The same fibre with a ray that enters at 62 degrees. It meets the wall too steeply, and leaves into the cladding.",
      draw: [
        fibre,
        ray(lost.points, { part: "ray", tone: "action" }),
        text(560, 124, "cladding, n_2", { part: "cladding" }),
        text(590, 236, "core, n_1", { part: "core" }),
        path(
          `M${lost.points[2][0]} ${MIDDLE - CORE - 46}V${MIDDLE - CORE + 54}`,
          { part: "normal", dashed: true },
        ),
      ],
    },
    kinds: {
      label:
        "Three fibres from the side. Multimode step index: a thick core with many zigzag ways. Graded index: rays bend in smooth waves. Single mode: a very thin core with one straight way.",
      draw: [
        [
          { y: 70, name: "step index", part: "step" },
          { y: 205, name: "graded index", part: "graded" },
          { y: 340, name: "single mode", part: "single" },
        ].map(({ y, name, part }) => [
          path(`M230 ${y - 50}H660M230 ${y + 50}H660`, { part }),
          text(210, y, name, { part, at: "end" }),
        ]),
        path("M230 40H660M230 100H660", { part: "step", tone: "soft" }),
        path(
          "M230 70L290 40L410 100L530 40L650 100M230 70L265 100L335 40L405 100L475 40L545 100L615 40L650 70",
          {
            part: "step",
            tone: "action",
          },
        ),
        [26, 14].map((high) =>
          path(
            "M" +
              Array.from({ length: 87 }, (_, i) => {
                const x = 230 + i * 5;
                return `${x} ${205 - high * Math.sin(((x - 230) / 143) * 2 * Math.PI)}`;
              }).join("L"),
            { part: "graded", tone: "action" },
          ),
        ),
        path("M230 334H660M230 346H660", { part: "single", tone: "soft" }),
        line(230, 340, 660, 340, { part: "single", tone: "action" }),
      ],
    },
    write: {
      steps: [
        "Camera: lens, aperture, shutter, sensor",
        "$N = \\dfrac{f}{D}$, light $\\propto \\dfrac{t}{N^2}$",
        "Fibre: a core with $n_1$ in a cladding with $n_2 < n_1$",
        "Total reflection above $\\theta_c$, with $\\sin\\theta_c = \\dfrac{n_2}{n_1}$",
        "$NA = \\sin\\theta_a = \\sqrt{n_1^2 - n_2^2}$",
      ],
    },
  },
  scenes: [
    {
      id: "camera",
      title: "What a camera is made of",
      lines: [
        {
          say: "A camera is a dark box with a converging lens. The object is far away, so the image is real, small and upside down.",
          cue: "camera:body,tree,lens,rays",
        },
        {
          say: "The sensor lies where the light meets again. To focus on something nearer, the lens moves away from the sensor.",
          cue: "camera:sensor,lens",
        },
        {
          say: "The aperture is a hole that you can make wide or narrow. The shutter opens only for a moment, to let the light in.",
          cue: "camera:aperture,shutter",
        },
        {
          say: "The focal length decides how much fits in. A short one sees a wide view, a long one brings far things near.",
          cue: "camera:lens,rays,tree",
        },
      ],
    },
    {
      id: "exposure",
      title: "The right amount of light",
      lines: [
        {
          say: "The aperture is given as f number N: the focal length over the width of the hole. A low N is a wide hole.",
          text: "The aperture is given as f-number $N$: the focal length over the width of the hole. A low $N$ is a wide hole.",
          cue: "stops:s1,s4",
          formula: "N = \\dfrac{f}{D}",
        },
        {
          say: "The light goes with the area of the hole. That is why the steps look so odd: each one lets in half as much light.",
          cue: "stops",
          formula: "\\text{light} \\propto \\dfrac{t}{N^2}",
        },
        {
          say: "Close the aperture by one step, and you need twice the time. The picture is as bright as before.",
          cue: "exposure:2",
          formula:
            "\\dfrac{1}{200}\\text{ s at f/4} = \\dfrac{1}{100}\\text{ s at f/5.6}",
        },
        {
          say: "But it is not the same picture. Each setting has its price, and choosing the price is the art of photography.",
          cue: "exposure:3",
          formula: "",
        },
      ],
      stop: {
        question:
          "A photo is right at f/2.8 and 1/400 s. You want more depth and take f/5.6. Which time gives the same brightness?",
        say: "A photo is right at f two point eight and one four hundredth of a second. You want more depth and take f five point six. Which time gives the same brightness?",
        choices: ["1/200 s", "1/800 s", "1/1600 s", "1/100 s"],
        answer: 3,
        because:
          "$N$ doubles, so the area of the hole is a quarter. That takes four times the time: $4/400 = 1/100$ s.",
      },
    },
    {
      id: "fibre",
      title: "Light in a glass thread",
      lines: [
        {
          say: "An optical fibre is a thread of glass, about as thin as a hair. In the middle is the core. Around it lies the cladding, with a slightly smaller refractive index.",
          cue: "guided:core,cladding",
        },
        {
          say: "Light that runs along the core meets the wall at a flat angle. Then nothing gets out. All of it is reflected, again and again.",
          cue: "guided:ray,core",
        },
        {
          say: "This is total internal reflection. The angle to the normal has to be larger than the critical angle.",
          cue: "guided:ray",
          formula: "\\sin\\theta_c = \\dfrac{n_2}{n_1}",
        },
        {
          say: "A ray that comes in too steeply meets the wall below this angle. Part of it leaves at every bounce, and soon it is gone.",
          cue: "lost:ray,normal",
        },
      ],
    },
    {
      id: "aperture",
      title: "Which light gets in",
      lines: [
        {
          say: "So the front of the fibre only accepts light from a cone. Its half angle is the acceptance angle.",
          cue: "guided:angle,ray",
          formula: "",
        },
        {
          say: "Snell's law at the front, and the critical angle at the wall, give this result. We call it the numerical aperture.",
          cue: "guided:angle,core,cladding",
          formula: "NA = \\sin\\theta_a = \\sqrt{n_1^2 - n_2^2}",
        },
        {
          say: "In a real fibre both indices are close together. One point five and one point four seven give about seventeen degrees.",
          cue: "guided:core,cladding",
          formula: "\\sqrt{1.50^2 - 1.47^2} \\approx 0.30",
        },
        {
          say: "In a thick core, light takes many ways of different length, and short pulses get blurred. A graded core bends the rays gently, so they arrive together.",
          cue: "kinds:step,graded",
          formula: "",
        },
        {
          say: "In a very thin core there is only one way. Such single mode fibres carry the internet through the sea.",
          cue: "kinds:single",
        },
      ],
      stop: {
        question: "What must be true for a fibre to guide light?",
        choices: [
          "The core has a larger refractive index than the cladding",
          "The cladding has a larger refractive index than the core",
          "Core and cladding have the same refractive index",
          "The cladding is a mirror of metal",
        ],
        answer: 0,
        because:
          "Total reflection only happens on the way from the denser glass to the thinner one, so $n_1 > n_2$. No metal is needed.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw the camera with its four parts, and say what each one controls.",
          cue: "write:1",
        },
        {
          say: "The f number and the time belong together: the light goes with t over N squared.",
          text: "The f-number and the time belong together: the light goes with $t/N^2$.",
          cue: "write:2",
        },
        {
          say: "For the fibre, draw core, cladding and a zigzag ray. Name total internal reflection and its condition.",
          cue: "write:4",
        },
        {
          say: "Then the numerical aperture, and the angle that belongs to it.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const a = rand.of([1.48, 1.5, 1.52]);
    const b = tidy(a - rand.of([0.02, 0.03, 0.05]));
    const na = Math.sqrt(a * a - b * b);
    const [n0, time, next, factor] = rand.of([
      [4, 100, 8, 4],
      [2, 1000, 4, 4],
      [2, 800, 8, 16],
      [4, 400, 16, 16],
    ]);
    const loss = rand.of([0.2, 0.25, 0.5]);
    const far = rand.of([20, 40, 60]);
    return [
      number(
        `The core of a fibre has $n_1 = ${a}$ and the cladding $n_2 = ${b}$. What is its numerical aperture?`,
        na,
        "",
        `$\\sqrt{${a}^2 - ${b}^2} = \\sqrt{${tidy(a * a - b * b, 4)}} = ${tidy(na, 3)}$.`,
      ),
      number(
        `A fibre has a numerical aperture of ${tidy(na, 2)}. Up to which angle from its axis does it accept light from air, in degrees?`,
        degrees(Math.asin(tidy(na, 2))),
        "°",
        `$\\theta_a = \\sin^{-1}(${tidy(na, 2)}) = ${tidy(degrees(Math.asin(tidy(na, 2))), 1)}$°.`,
      ),
      number(
        `Core $n_1 = ${a}$, cladding $n_2 = ${b}$. What is the critical angle at the wall between them, in degrees?`,
        degrees(Math.asin(b / a)),
        "°",
        `$\\sin\\theta_c = ${b}/${a}$ gives $${tidy(degrees(Math.asin(b / a)), 1)}$°. It is measured from the normal, so the light has to run almost along the wall.`,
      ),
      number(
        `A photo is right at f/${n0} and 1/${time} s. You change to f/${next}. How many times longer does the shutter have to be open?`,
        factor,
        "",
        `The light falls by $(${next}/${n0})^2 = ${factor}$, so the time has to be ${factor} times longer, $${factor}/${time}$ s.`,
      ),
      number(
        `A fibre loses ${loss} dB in each kilometre. A loss of $x$ dB leaves $10^{-x/10}$ of the light. How many percent are left after ${far} km?`,
        100 * 10 ** ((-loss * far) / 10),
        "%",
        `The loss is $${loss} \\times ${far} = ${tidy(loss * far)}$ dB. $10^{-${tidy((loss * far) / 10)}} = ${tidy(100 * 10 ** ((-loss * far) / 10), 1)}$%.`,
      ),
      sort(
        rand,
        "Which fibre is it?",
        {
          "Single mode": [
            "A core of about 9 µm",
            "Long distances, one way for the light",
          ],
          Multimode: [
            "A core of 50 µm or more",
            "Many ways, so pulses get wider",
          ],
        },
        "One way means no difference in travel time. That is why long lines use single mode fibres.",
      ),
      choice(
        rand,
        "You want to freeze a running player in a sharp picture. What do you do first?",
        [
          "Take a very short time and a wide aperture",
          "Take a very long time and a narrow aperture",
          "Take a narrow aperture and a low ISO",
          "Take a very short time and a narrow aperture",
        ],
        "A short time stops the motion. It lets in little light, so the aperture has to be wide, or the ISO high.",
      ),
    ];
  },
  written: [
    (rand) => {
      const a = rand.of([1.48, 1.5, 1.52]);
      const b = rand.of([1.44, 1.45, 1.46]);
      const na = Math.sqrt(a * a - b * b);
      return {
        ask: `Explain with a sketch how an optical fibre guides light. A fibre has $n_1 = ${a}$ and $n_2 = ${b}$. Find its critical angle, its numerical aperture and its acceptance angle in air.`,
        guide: [
          [1, "The sketch: core, cladding, and a ray that goes zigzag"],
          [
            1,
            "Total internal reflection: from the larger index to the smaller one, at more than the critical angle",
          ],
          [
            1,
            `$\\theta_c = \\sin^{-1}\\dfrac{${b}}{${a}} = ${tidy(degrees(Math.asin(b / a)), 1)}$°`,
          ],
          [1, `$NA = \\sqrt{${a}^2 - ${b}^2} = ${tidy(na, 3)}$`],
          [
            1,
            `$\\theta_a = \\sin^{-1}(NA) = ${tidy(degrees(Math.asin(tidy(na, 3))), 1)}$°`,
          ],
        ],
        figure: {
          label:
            "A fibre from the side with core, cladding and a zigzag ray, and the angle theta at which it enters.",
          draw: [
            fibre,
            ray(guided.points, { tone: "action" }),
            path("M84 205A46 46 0 0 0 91 229.4"),
            text(36, 232, "θ", { at: "end" }),
            text(560, 124, "cladding, n_2"),
            text(540, 172, "core, n_1"),
          ],
        },
      };
    },
    () => ({
      ask: "Sketch a camera and name its main parts. What do the aperture, the shutter time and the ISO do to a photograph?",
      guide: [
        [
          2,
          "The sketch: a dark box, lens, aperture, shutter and sensor, with a small upside down real image",
        ],
        [
          1,
          "Aperture: how wide the hole is. Wide gives more light and less depth of field",
        ],
        [
          1,
          "Shutter time: how long light comes in. Long gives more light, but moving things blur",
        ],
        [
          1,
          "ISO: how strongly the signal of the sensor is raised. High gives a bright picture with noise",
        ],
      ],
      figure: {
        label:
          "A camera from the side with lens, aperture, shutter and sensor.",
        draw: camera,
      },
    }),
  ],
  past: { test: [], final: [] },
};
export default lesson;
