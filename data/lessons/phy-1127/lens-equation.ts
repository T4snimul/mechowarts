import { arrow, dot, line, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { imaging, lens, ray, span, tidy } from "./parts-phy1127-c";

/** An object at two and a half focal lengths. */
const far = { x: 340, y: 190, f: 90, u: 225, h: 95 };
const real = imaging(far);
/** An object inside the focus. */
const near = { x: 330, y: 250, f: 130, u: 75, h: 55 };
const virtual = imaging(near, 540);
/** A diverging lens. */
const spread = { x: 330, y: 220, f: -130, u: 200, h: 110 };
const small = imaging(spread, 560);

const axis = (y: number) => line(20, y, 660, y, { tone: "soft", dashed: true });

const realImage: Draw = [
  axis(far.y),
  lens(far.x, far.y, 100, { part: "lens" }),
  real.rays.map(({ light }, i) =>
    ray(light, { part: `r${i + 1}`, tone: "action" }),
  ),
  arrow(115, 190, ...real.tip, { part: "object" }),
  text(115, 222, "object", { part: "object" }),
  arrow(490, 190, ...real.image, { part: "image" }),
  dot(250, 190, { part: "focus" }),
  dot(430, 190, { part: "focus" }),
  text(230, 218, "F", { part: "focus" }),
  text(454, 164, "F", { part: "focus" }),
];

const lesson: Lesson = {
  id: "lens-equation",
  course: "Phy 1127",
  title: "The lens equation and ray diagrams",
  topics: ["Lens Equation"],
  asked:
    "The bank has no question of this course. From the syllabus, expect the ray diagram, the derivation of the lens equation, and one problem with numbers, for 3 to 6 marks.",
  recap: "write",
  stages: {
    real: {
      label:
        "A converging lens with an object on the left, two and a half focal lengths away. Three rays from the tip of the object meet again on the right at one point, the tip of an upside down image.",
      draw: [
        realImage,
        text(490, 284, "image", { part: "image" }),
        span(115, 338, 340, "u", { part: "u" }),
        span(342, 490, 340, "v", { part: "v" }),
      ],
    },
    triangles: {
      label:
        "The same picture with its triangles. The ray through the centre makes one pair, with the sides u and v. The ray through the right focus makes the other pair, with the sides f and v minus f.",
      draw: [
        axis(far.y),
        lens(far.x, far.y, 100),
        arrow(115, 190, 115, 95),
        arrow(490, 190, ...real.image),
        text(92, 142, "h", { part: "sizes" }),
        text(510, 222, "h′", { part: "sizes", at: "start" }),
        path("M115 95V190H340z", { part: "centre", tone: "action" }),
        path(`M490 ${real.image[1]}V190H340z`, {
          part: "centre",
          tone: "action",
        }),
        path("M340 95V190H430z", { part: "focus", tone: "action" }),
        path(`M490 ${real.image[1]}V190H430z`, {
          part: "focus",
          tone: "action",
        }),
        span(340, 430, 306, "f", { part: "focus" }),
        span(430, 490, 306, "v−f", { part: "focus" }),
        span(115, 340, 362, "u", { part: "centre" }),
        span(340, 490, 362, "v", { part: "centre" }),
      ],
    },
    inside: {
      label:
        "The object stands between the focus and the lens. The rays leave the lens spreading apart. Dashed lines behind them meet on the left, at a bigger image that stands upright.",
      draw: [
        axis(near.y),
        lens(near.x, near.y, 125, { part: "lens" }),
        virtual.rays
          .slice(0, 2)
          .map(({ light, back }) => [
            ray(light, { part: "rays", tone: "action" }),
            ray(back, { part: "back", dashed: true, tone: "action" }, false),
          ]),
        arrow(255, 250, ...virtual.tip, { part: "object" }),
        arrow(virtual.image[0], 250, ...virtual.image, { part: "image" }),
        text(262, 282, "object", { part: "object" }),
        text(virtual.image[0], 92, "image", { part: "image" }),
        dot(200, 250, { part: "focus" }),
        dot(460, 250, { part: "focus" }),
        text(188, 282, "F", { part: "focus" }),
        text(482, 226, "F", { part: "focus" }),
      ],
    },
    concave: {
      label:
        "A diverging lens. The ray that comes in parallel bends away from the axis, as if it came from the focus on the left. The image is between that focus and the lens, small and upright.",
      draw: [
        axis(spread.y),
        lens(spread.x, spread.y, 125, { concave: true, part: "lens" }),
        small.rays
          .slice(0, 2)
          .map(({ light }) => ray(light, { part: "rays", tone: "action" })),
        ray(
          [
            [330, 110],
            [200, 220],
          ],
          { part: "back", dashed: true, tone: "action" },
          false,
        ),
        arrow(130, 220, ...small.tip, { part: "object" }),
        arrow(small.image[0], 220, ...small.image, { part: "image" }),
        dot(200, 220, { part: "focus" }),
        text(200, 252, "F", { part: "focus" }),
        text(124, 252, "object", { part: "object" }),
        text(264, 252, "image", { part: "image" }),
      ],
    },
    cases: {
      head: ["Object at", "Image", "Size"],
      rows: [
        ["beyond 2F", "real", "smaller"],
        ["2F", "real, at 2F", "equal"],
        ["2F to F", "real", "bigger"],
        ["F", "none, parallel rays", ""],
        ["inside F", "virtual", "bigger"],
        ["diverging", "virtual", "smaller"],
      ],
    },
    maker: {
      label:
        "A lens is the part that two circles share. The left surface has its centre C one on the right, at the distance R one. The right surface has its centre C two on the left, at the distance R two.",
      draw: [
        path("M50 200a170 170 0 1 0 340 0a170 170 0 1 0 -340 0z", {
          tone: "soft",
          dashed: true,
          part: "two",
        }),
        path("M290 200a170 170 0 1 0 340 0a170 170 0 1 0 -340 0z", {
          tone: "soft",
          dashed: true,
          part: "one",
        }),
        path("M340 79.6A170 170 0 0 1 340 320.4", {
          tone: "action",
          part: "two",
        }),
        path("M340 320.4A170 170 0 0 1 340 79.6", {
          tone: "action",
          part: "one",
        }),
        dot(460, 200, { part: "one" }),
        dot(220, 200, { part: "two" }),
        arrow(460, 200, 301, 142, { part: "one" }),
        arrow(220, 200, 379, 258, { part: "two" }),
        text(424, 146, "R_1", { part: "one" }),
        text(256, 254, "R_2", { part: "two" }),
        text(488, 216, "C_1", { part: "one" }),
        text(192, 184, "C_2", { part: "two" }),
      ],
    },
    write: {
      steps: [
        "Draw the lens, the axis, both F and the object",
        "Two rays from its tip: parallel, and through the centre",
        "$\\dfrac{1}{u} + \\dfrac{1}{v} = \\dfrac{1}{f}$, virtual means minus",
        "$m = -\\dfrac{v}{u}$, minus means upside down",
        "$P = \\dfrac{1}{f}$ in dioptres, with $f$ in metres",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "Where the light meets again",
      lines: [
        {
          say: "Every point of an object sends light in all directions. A lens catches some of it and bends it together again.",
          cue: "real:object,lens,r1,r2,r3",
        },
        {
          say: "Where the light of one point meets again, there is the image of this point. A screen at that place shows a sharp picture.",
          cue: "real:image,r1,r2,r3",
        },
        {
          say: "To find the place we follow rays whose way we know. A ray that comes in parallel to the axis leaves through the focus F.",
          cue: "real:r1,focus",
        },
        {
          say: "A ray through the centre of the lens goes straight on. And a ray through the first focus leaves parallel.",
          cue: "real:r2,r3,focus",
        },
        {
          say: "Two rays are enough. The third one is a check: it has to go through the same point.",
          cue: "real:r1,r2,r3,image",
        },
      ],
    },
    {
      id: "equation",
      title: "The lens equation",
      lines: [
        {
          say: "We call the distance of the object u, and the distance of the image v. Both are counted from the lens.",
          text: "We call the distance of the object $u$, and the distance of the image $v$. Both are counted from the lens.",
          cue: "real:u,v",
        },
        {
          say: "The ray through the centre makes two triangles of the same shape. So the sizes are in the same ratio as the distances.",
          cue: "triangles:centre,sizes",
          formula: "\\dfrac{h'}{h} = \\dfrac{v}{u}",
        },
        {
          say: "The ray through the focus makes another pair. It gives the same ratio a second time.",
          cue: "triangles:focus,sizes",
          formula: "\\dfrac{h'}{h} = \\dfrac{v - f}{f}",
        },
        {
          say: "Set both equal and divide by v. This is the lens equation.",
          text: "Set both equal and divide by $v$. This is the lens equation.",
          cue: "triangles:centre,focus",
          formula: "\\dfrac{1}{u} + \\dfrac{1}{v} = \\dfrac{1}{f}",
        },
      ],
      stop: {
        question:
          "A lens has f = 12 cm. The object is 36 cm away. Where is the image?",
        say: "A lens has a focal length of twelve centimetres. The object is thirty six centimetres away. Where is the image?",
        choices: ["9 cm", "18 cm", "24 cm", "48 cm"],
        answer: 1,
        because:
          "$\\dfrac{1}{v} = \\dfrac{1}{12} - \\dfrac{1}{36} = \\dfrac{2}{36}$, so $v = 18$ cm. Whoever adds the fractions gets 9 cm.",
      },
    },
    {
      id: "inside",
      title: "The magnifying glass",
      lines: [
        {
          say: "Now bring the object closer than the focus. The lens is too weak to bring this light together.",
          cue: "inside:object,focus,lens",
          formula: "",
        },
        {
          say: "Behind the lens the rays spread. But an eye there thinks that they came from one point on the left.",
          cue: "inside:rays,back",
        },
        {
          say: "That is a virtual image: upright and bigger. No screen can catch it. In the equation, v comes out negative.",
          text: "That is a virtual image: upright and bigger. No screen can catch it. In the equation, $v$ comes out negative.",
          cue: "inside:image",
          formula: "u < f \\;\\Rightarrow\\; v < 0",
        },
        {
          say: "The magnification says how many times bigger the image is. With this minus sign, a negative m means upside down.",
          text: "The magnification says how many times bigger the image is. With this minus sign, a negative $m$ means upside down.",
          cue: "inside:object,image",
          formula: "m = -\\dfrac{v}{u}",
        },
      ],
      stop: {
        question:
          "You want the picture of a small insect on a wall, much bigger than it is. The lens has f = 10 cm. Where do you put the insect?",
        say: "You want the picture of a small insect on a wall, much bigger than it is. The lens has a focal length of ten centimetres. Where do you put the insect?",
        choices: [
          "At 8 cm, inside the focus",
          "Exactly at 10 cm",
          "At 25 cm, beyond 2F",
          "At 11 cm, just outside the focus",
        ],
        answer: 3,
        because:
          "A wall needs a real image, so $u > f$. Just outside the focus $v$ is large: $v = 110$ cm, and the picture is 10 times bigger. At 8 cm it is bigger too, but virtual.",
      },
    },
    {
      id: "diverging",
      title: "Lenses that spread light",
      lines: [
        {
          say: "A diverging lens is thin in the middle. It bends a parallel ray away, as if the light came from the focus in front.",
          cue: "concave:lens,rays,back,focus",
          formula: "f < 0",
        },
        {
          say: "The equation is the same, only f is negative. Then v is always negative too: a small, upright, virtual image.",
          text: "The equation is the same, only $f$ is negative. Then $v$ is always negative too: a small, upright, virtual image.",
          cue: "concave:image,rays",
          formula: "\\dfrac{1}{v} = -\\dfrac{1}{|f|} - \\dfrac{1}{u}",
        },
        {
          say: "Here are all cases together. Nearer to the focus means a bigger image, until it is no longer real.",
          cue: "cases",
          formula: "",
        },
      ],
    },
    {
      id: "maker",
      title: "What decides the focal length",
      lines: [
        {
          say: "Each side of a lens is a piece of a sphere. The smaller its radius, the more it bends the light.",
          cue: "maker:one,two",
        },
        {
          say: "The glass counts too: its refractive index n. A radius is positive when its centre lies behind the lens, as for the first side here.",
          text: "The glass counts too: its refractive index $n$. A radius is positive when its centre lies behind the lens, as for the first side here.",
          cue: "maker:one",
          formula:
            "\\dfrac{1}{f} = (n-1)\\left(\\dfrac{1}{R_1} - \\dfrac{1}{R_2}\\right)",
        },
        {
          say: "The second radius is negative here, so both sides help. This is the lens maker's equation.",
          cue: "maker:two",
        },
        {
          say: "The power of a lens is one over f, with f in metres. Its unit is the dioptre, as on glasses.",
          text: "The power of a lens is one over $f$, with $f$ in metres. Its unit is the dioptre, as on glasses.",
          cue: "maker",
          formula:
            "P = \\dfrac{1}{f} \\qquad f = 0.2\\text{ m: } P = 5\\text{ D}",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Begin with the drawing: lens, axis, both focal points, and the object as an arrow.",
          cue: "write:1",
        },
        {
          say: "Two rays from its tip show the image. Say whether it is real, upright and bigger.",
          cue: "write:2",
        },
        {
          say: "Then the lens equation. A minus sign belongs to a virtual image and to a diverging lens.",
          cue: "write:3",
        },
        {
          say: "The magnification follows from both distances, and the power from the focal length.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const f = rand.of([10, 12, 15, 20]);
    const times = rand.of([1.5, 3, 4, 5]);
    const u = times * f;
    const v = (u * f) / (u - f);
    const close = rand.of([12, 18, 24]);
    const share = rand.of([
      { of: 1 / 2, m: 2 },
      { of: 2 / 3, m: 3 },
    ]);
    const [away, spreads, seen] = rand.of([
      [20, 20, 10],
      [30, 20, 12],
      [60, 20, 15],
      [20, 30, 12],
      [60, 30, 20],
    ]);
    const radius = rand.of([10, 20, 25, 40]);
    const [wall, big] = rand.of([
      [120, 5],
      [180, 5],
      [220, 10],
      [160, 7],
    ]);
    return [
      number(
        `A converging lens has a focal length of ${f} cm. An object stands ${u} cm in front of it. How far behind the lens is the image, in cm?`,
        v,
        "cm",
        `$\\dfrac{1}{v} = \\dfrac{1}{${f}} - \\dfrac{1}{${u}}$, so $v = \\dfrac{${u} \\times ${f}}{${u} - ${f}} = ${tidy(v)}$ cm.`,
      ),
      number(
        `You look at a stamp through a magnifying glass of ${close} cm focal length, from ${tidy(close * share.of)} cm away. How many times bigger does it look? Leave out the sign.`,
        share.m,
        "",
        `$v = \\dfrac{${tidy(close * share.of)} \\times ${close}}{${tidy(close * share.of)} - ${close}} = -${tidy(close * share.of * share.m)}$ cm. Then $m = -v/u = ${share.m}$, positive, so it stands upright.`,
      ),
      number(
        `A diverging lens has $f = -${spreads}$ cm. The object is ${away} cm away. How far from the lens is the virtual image, in cm? Give the distance without a sign.`,
        seen,
        "cm",
        `$\\dfrac{1}{v} = -\\dfrac{1}{${spreads}} - \\dfrac{1}{${away}}$ gives $v = -${seen}$ cm. The minus says: on the side of the object.`,
      ),
      number(
        `Both sides of a glass lens bulge out with a radius of ${radius} cm. The glass has $n = 1.5$. What is its power in dioptres?`,
        100 / radius,
        "D",
        `$\\dfrac{1}{f} = 0.5 \\times \\left(\\dfrac{1}{${radius}} + \\dfrac{1}{${radius}}\\right) = \\dfrac{1}{${radius}}$ per cm. So $f = ${radius}$ cm $= ${radius / 100}$ m and $P = ${tidy(100 / radius)}$ D.`,
      ),
      number(
        `A lens throws a picture on a wall ${wall} cm behind it. The picture is ${big} times as big as the slide. What is the focal length, in cm?`,
        wall / (big + 1),
        "cm",
        `$u = ${wall}/${big} = ${tidy(wall / big)}$ cm. Then $\\dfrac{1}{f} = \\dfrac{${big}}{${wall}} + \\dfrac{1}{${wall}} = \\dfrac{${big + 1}}{${wall}}$, so $f = ${tidy(wall / (big + 1))}$ cm.`,
      ),
      sort(
        rand,
        "Is the image real or virtual?",
        {
          Real: [
            "Converging lens, object at 3F",
            "Converging lens, object just outside F",
            "The picture on the sensor of a camera",
          ],
          Virtual: [
            "Converging lens, object inside F",
            "Diverging lens, object at 3F",
          ],
        },
        "Light really meets in a real image, so a screen or a sensor can catch it. Inside F, and with a diverging lens, the rays only seem to come from one point.",
      ),
      choice(
        rand,
        "An object walks from far away towards the focus of a converging lens. What does its real image do?",
        [
          "It moves away from the lens and grows",
          "It moves towards the lens and grows",
          "It moves away from the lens and shrinks",
          "It stays at the focus and grows",
        ],
        "$1/v = 1/f - 1/u$. When $u$ falls, $1/v$ gets smaller, so $v$ grows, and with it $v/u$.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Draw how a thin converging lens makes a real image of an object that stands beyond 2F. Derive from it the relation between the object distance $u$, the image distance $v$ and the focal length $f$.",
      guide: [
        [
          2,
          "The drawing: lens, axis, both F, the object as an arrow, one ray parallel then through F, one ray through the centre, and the image where they cross",
        ],
        [
          1,
          "The triangles at the centre of the lens: $\\dfrac{h'}{h} = \\dfrac{v}{u}$",
        ],
        [1, "The triangles at the focus: $\\dfrac{h'}{h} = \\dfrac{v - f}{f}$"],
        [
          1,
          "Equal, so $\\dfrac{v}{u} = \\dfrac{v}{f} - 1$. Dividing by $v$ gives $\\dfrac{1}{u} + \\dfrac{1}{v} = \\dfrac{1}{f}$",
        ],
      ],
      figure: {
        label:
          "The rays of a converging lens, and the lengths h, h prime, u, v and f.",
        draw: [
          realImage,
          text(92, 142, "h"),
          text(510, 222, "h′", { at: "start" }),
          span(115, 340, 340, "u"),
          span(340, 490, 340, "v"),
        ],
      },
    }),
    (rand) => {
      const f = rand.of([12, 15, 18, 30]);
      const h = rand.of([2, 3, 4]);
      const [first, second] = [3 * f, (2 * f) / 3];
      return {
        ask: `A converging lens has a focal length of ${f} cm. An object ${h} cm high stands (a) ${first} cm and (b) ${second} cm in front of it. Find the place, the size and the kind of the image each time.`,
        guide: [
          [
            2,
            `(a) $v = \\dfrac{${first} \\times ${f}}{${first} - ${f}} = ${tidy(1.5 * f)}$ cm behind the lens, and $m = -${tidy(1.5 * f)}/${first} = -0.5$`,
          ],
          [1, `So it is real, upside down, and ${tidy(h / 2)} cm high`],
          [
            2,
            `(b) $v = \\dfrac{${second} \\times ${f}}{${second} - ${f}} = -${2 * f}$ cm, and $m = ${2 * f}/${second} = 3$`,
          ],
          [
            1,
            `So it is virtual, on the side of the object, upright, and ${3 * h} cm high`,
          ],
        ],
      };
    },
  ],
  past: { test: [], final: [] },
};
export default lesson;
