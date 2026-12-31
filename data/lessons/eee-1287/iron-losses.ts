import { graph, path, text, type Draw, type Graph } from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { loop, loopPath, tidy } from "./parts-eee1287-c";

const small: Pick<Graph, "x" | "y"> = { x: [-3.2, 3.2], y: [-1.15, 1.15] };
/** One loop with thin lines through its area. */
const filled = (
  at: [number, number, number, number],
  coercive: number,
  name: string,
  part: string,
): Draw => {
  const frame: Graph = { at, ...small };
  const shape = loop(coercive, 3, 0.75);
  const [left, top, w, h] = at;
  const x = (value: number) => left + ((value + 3.2) / 6.4) * w;
  const y = (value: number) => top + h - ((value + 1.15) / 2.3) * h;
  const lines = Array.from({ length: 25 }, (_, i) => -2.88 + i * 0.24)
    .filter((value) => shape.down(value) - shape.up(value) > 0.06)
    .map(
      (value) => `M${x(value)} ${y(shape.down(value))}V${y(shape.up(value))}`,
    )
    .join("");
  return [
    graph(frame),
    path(lines || "M0 0", { part: `${part} area`, tone: "action" }),
    loopPath(frame, shape, { part }),
    text(left + w / 2 + 14, top - 10, "B", { at: "start", small: true }),
    text(left + w + 14, top + h / 2 + 26, "H", { small: true }),
    text(left + w / 2, 390, name, { part }),
  ];
};

/** A coil end of current that runs round inside a rectangle. */
const eddy = (x: number, y: number, w: number, h: number, part: string) =>
  path(`M${x} ${y}h${w}v${h}h${-w}z`, { part, tone: "action" });
const flux = (x: number, y: number, part: string) =>
  path(`M${x - 6} ${y - 6}l12 12m0 -12l-12 12`, { part, tone: "soft" });

const plates: Draw = [
  path("M50 60H270V320H50z", { part: "solid" }),
  [0, 1, 2].map((i) =>
    eddy(66 + i * 32, 78 + i * 36, 188 - i * 64, 224 - i * 72, "solid"),
  ),
  path("M168 70l-14 8l14 8", { part: "solid", tone: "action" }),
  flux(160, 190, "solid"),
  text(160, 360, "solid iron", { part: "solid" }),
  [0, 1, 2, 3, 4].map((i) => {
    const x = 390 + i * 46;
    return [
      path(`M${x} 60h38v260h-38z`, { part: "sheets" }),
      eddy(x + 9, 78, 20, 224, "sheets"),
    ];
  }),
  text(502, 360, "thin sheets", { part: "sheets" }),
];

const lesson: Lesson = {
  id: "iron-losses",
  course: "EEE 1287",
  title: "Iron losses: hysteresis and eddy currents",
  topics: ["Hysteresis and eddy current losses"],
  asked:
    "Two finals asked what hysteresis is, as half of a question for 3 marks. No paper has asked for eddy currents yet, so this lesson stays short.",
  recap: "write",
  stages: {
    loops: {
      label:
        "Two hysteresis loops of B against H, with their areas marked. The left one is narrow: silicon steel. The right one is wide: hard steel.",
      draw: [
        filled([30, 50, 270, 290], 0.22, "silicon steel", "narrow"),
        filled([370, 50, 270, 290], 1.2, "hard steel", "wide"),
      ],
    },
    plates: {
      label:
        "Iron cut across, with the flux going into the sheet. In solid iron, big rings of current run around the flux. In five thin insulated sheets, each has only a narrow ring.",
      draw: plates,
    },
    compare: {
      head: ["", "Hysteresis", "Eddy currents"],
      rows: [
        ["Cause", "domains resist turning", "voltage in the iron itself"],
        ["Grows with", "$f$ and $B_m^{1.6}$", "$f^2$, $B_m^2$ and $t^2$"],
        [
          "Make it small",
          "silicon steel, narrow loop",
          "thin insulated sheets",
        ],
      ],
    },
    write: {
      steps: [
        "Iron loss = hysteresis + eddy currents, only when the flux changes",
        "Hysteresis: $B$ lags behind $H$. The area of the loop is lost in every period",
        "$P_h = K_hfB_m^{1.6}$. Use soft steel with silicon",
        "Eddy currents: rings of current in the iron, round the flux",
        "$P_e = K_ef^2B_m^2t^2$. Use thin sheets",
      ],
    },
  },
  scenes: [
    {
      id: "hysteresis",
      title: "Turning domains costs energy",
      lines: [
        {
          say: "Touch a transformer, and it is warm, even without a load. Its iron makes heat, because its flux changes all the time.",
          cue: "loops:narrow",
        },
        {
          say: "One reason is hysteresis. The small magnetic domains have to turn around, again and again. That takes energy, and it becomes heat.",
          cue: "loops:narrow,wide",
        },
        {
          say: "So B comes later than H, and the curve becomes a loop. The area inside is the energy that is lost in one period, for each cubic metre.",
          cue: "loops:area",
          formula: "W_h=\\oint H\\,dB",
        },
        {
          say: "Fifty periods in a second means fifty loops in a second. That gives the power.",
          cue: "loops:area",
          formula: "P_h=\\text{area}\\times\\text{volume}\\times f",
        },
        {
          say: "Steinmetz measured how it grows with the highest flux density. The exponent is about one point six.",
          cue: "loops:narrow,wide",
          formula: "P_h=K_hfB_m^{1.6}",
        },
        {
          say: "To make it small, take a steel with a narrow loop. A little silicon in it helps.",
          cue: "loops:narrow",
        },
      ],
      stop: {
        question:
          "The loop of a steel has an area of 150 J/m³. The core has 0.002 m³, at 50 Hz. How big is the hysteresis loss?",
        say: "The loop of a steel has an area of one hundred and fifty joules for each cubic metre. The core has zero point zero zero two cubic metres, at fifty hertz. How big is the hysteresis loss?",
        choices: ["0.3 W", "7.5 W", "15 W", "750 W"],
        answer: 2,
        because:
          "One loop costs $150 \\times 0.002 = 0.3$ J. Fifty of them in a second are 15 W.",
      },
    },
    {
      id: "eddy",
      title: "Currents in the iron",
      lines: [
        {
          say: "The second reason: iron conducts. The changing flux makes a voltage in it, just as in a coil.",
          cue: "plates:solid",
          formula: "",
        },
        {
          say: "This drives currents in closed rings, around the flux. They are called eddy currents, and they heat the iron.",
          cue: "plates:solid",
        },
        {
          say: "Now cut the iron into thin sheets, with varnish between them. Each ring gets a tiny voltage, and a long thin way.",
          cue: "plates:sheets",
        },
        {
          say: "Half the thickness leaves only a quarter of the loss. That is why cores are stacks of sheets.",
          cue: "plates:solid,sheets",
          formula: "P_e=K_ef^2B_m^2t^2",
        },
        {
          say: "The sheets have to lie along the flux. Then they cut the rings, and the flux still has iron all the way.",
          cue: "plates:sheets",
        },
      ],
      stop: {
        question:
          "The frequency doubles, and $B_m$ stays. What happens to the two losses?",
        say: "The frequency doubles, and the highest flux density stays. What happens to the two losses?",
        choices: [
          "Both become twice as big",
          "Hysteresis times 2, eddy currents times 4",
          "Hysteresis times 4, eddy currents times 2",
          "Both become four times as big",
        ],
        answer: 1,
        because:
          "Hysteresis counts the loops in a second, so it goes with $f$. For eddy currents both the voltage and the current grow, so it is $f^2$.",
      },
    },
    {
      id: "compare",
      title: "Side by side",
      lines: [
        {
          say: "Together they are the iron loss, or core loss. This is how they differ.",
          cue: "compare",
          formula: "P_{iron}=P_h+P_e",
        },
        {
          say: "Both need a flux that changes. In a magnet with steady direct current there is no iron loss.",
          cue: "compare",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        { say: "Name both parts of the iron loss.", cue: "write:1" },
        {
          say: "For hysteresis, draw the loop and say what its area means.",
          cue: "write:2",
        },
        {
          say: "Write how it grows, and how to make it small.",
          cue: "write:3",
        },
        {
          say: "For eddy currents, draw the rings in solid iron and in thin sheets.",
          cue: "write:4",
        },
        { say: "Square everything in this formula.", cue: "write:5" },
      ],
    },
  ],
  practice: (rand) => {
    const area = rand.of([120, 180, 240, 300]);
    const litres = rand.of([1.5, 2, 4]);
    const f = rand.of([50, 60]);
    const eddyLoss = rand.of([24, 36, 80]);
    const [t1, t2] = rand.of([
      [1, 0.5],
      [0.7, 0.35],
      [0.9, 0.3],
    ] as const);
    const loss = rand.of([30, 45, 60]);
    const [f1, f2] = rand.of([
      [50, 60],
      [50, 75],
      [40, 60],
    ] as const);
    const [ph, pe] = rand.of([
      [40, 20],
      [30, 25],
      [60, 15],
    ] as const);
    return [
      number(
        `The hysteresis loop of a steel has an area of ${area} J/m³. A core of ${litres} litres works at ${f} Hz. How big is its hysteresis loss, in W? (1000 litres are 1 m³.)`,
        (area * litres * f) / 1000,
        "W",
        `$${area} \\times ${litres / 1000} \\times ${f} = ${tidy((area * litres * f) / 1000)}$ W.`,
      ),
      number(
        `A core of ${t1} mm sheets has an eddy current loss of ${eddyLoss} W. How big is it with sheets of ${t2} mm and the same flux and frequency, in W?`,
        eddyLoss * (t2 / t1) ** 2,
        "W",
        `$P_e$ goes with $t^2$: $${eddyLoss} \\times \\left(\\dfrac{${t2}}{${t1}}\\right)^2 = ${tidy(eddyLoss * (t2 / t1) ** 2)}$ W.`,
      ),
      number(
        `The eddy current loss of a core is ${loss} W at ${f1} Hz. How big is it at ${f2} Hz with the same $B_m$, in W?`,
        loss * (f2 / f1) ** 2,
        "W",
        `$P_e$ goes with $f^2$: $${loss} \\times \\left(\\dfrac{${f2}}{${f1}}\\right)^2 = ${tidy(loss * (f2 / f1) ** 2)}$ W.`,
      ),
      number(
        `At 50 Hz a core loses ${ph} W by hysteresis and ${pe} W by eddy currents. How big is the whole iron loss at 100 Hz with the same $B_m$, in W?`,
        2 * ph + 4 * pe,
        "W",
        `Hysteresis doubles and eddy currents become four times as big: $${2 * ph} + ${4 * pe} = ${2 * ph + 4 * pe}$ W.`,
      ),
      sort(
        rand,
        "Hysteresis or eddy currents?",
        {
          Hysteresis: [
            "Domains need energy to turn",
            "The area of a loop is lost",
            "Smaller with a narrow loop",
          ],
          "Eddy currents": [
            "The flux makes a voltage in the iron",
            "Smaller with thin insulated sheets",
            "Grows with the square of the frequency",
          ],
        },
        "Hysteresis is about how the material magnetizes, eddy currents are about how it conducts.",
      ),
      choice(
        rand,
        "Why is the core of a transformer made of thin insulated sheets?",
        [
          "To cut the paths of the eddy currents",
          "To make the hysteresis loop narrow",
          "To make its reluctance bigger",
          "To let the flux leak out more easily",
        ],
        "The sheets leave only thin rings for the currents. The loop depends on the material, and not on its thickness.",
      ),
      choice(
        rand,
        "The coil of a magnet with a solid iron core gets a steady direct current. How big is the iron loss?",
        [
          "Zero, because the flux does not change",
          "Very big, because the core is solid",
          "Only the hysteresis loss is left",
          "Only the eddy current loss is left",
        ],
        "Both losses need a changing flux. Only the wire of the coil gets warm.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "What is hysteresis? Explain hysteresis loss and eddy current loss in an iron core, and how each of them is made small.",
      guide: [
        [
          1,
          "Hysteresis: $B$ lags behind $H$ when iron is magnetized back and forth, so the curve is a loop",
        ],
        [
          1,
          "Hysteresis loss: the domains need energy to turn. The area of the loop is lost in each period, $P_h = K_hfB_m^{1.6}$. Smaller with silicon steel",
        ],
        [
          1,
          "Eddy current loss: the changing flux makes a voltage in the iron, and the currents heat it, $P_e = K_ef^2B_m^2t^2$. Smaller with thin insulated sheets",
        ],
      ],
      figure: {
        label: "Eddy currents in solid iron and in thin sheets.",
        draw: plates,
      },
    }),
  ],
  past: {
    test: ["1e15cdf4-8f46-49b5-8145-4032907dbabf"],
    final: [
      "94702383-82c7-45ed-8ec2-efe8638afffc",
      "fb871019-99de-48be-b34f-2e0c6837d48f",
    ],
  },
};
export default lesson;
