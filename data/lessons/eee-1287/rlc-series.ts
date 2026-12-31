import {
  arrow,
  graph,
  line,
  path,
  placeIn,
  resistor,
  text,
  type Draw,
} from "@/lib/lessons/draw";
import { number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  arc,
  capacitor,
  coil,
  deg,
  frameOf,
  mains,
  phasor,
  plusJ,
  rad,
  tidy,
  waves,
} from "./parts-eee1287-b";

/** Source, resistor, coil and capacitor in one loop. */
const loop = ([volts, ohms, henry, farad]: string[]): Draw => [
  mains(110, 90, 240, volts, { part: "source" }),
  resistor(110, 90, 190, ohms, { part: "r" }),
  coil(300, 90, 210, henry, { part: "l" }),
  capacitor(510, 90, 240, farad, { down: true, part: "c" }),
  line(110, 330, 510, 330),
  arrow(260, 180, 360, 180, { part: "i", tone: "action" }),
  text(310, 214, "I", { part: "i", tone: "action" }),
];

const lift = { at: [110, 30, 500, 120], x: [0, 6], y: [0, 22] } as const;
const drop = { at: [110, 215, 500, 170], x: [0, 6], y: [-110, 70] } as const;
type Frame = {
  at: [number, number, number, number];
  x: [number, number];
  y: [number, number];
};
const through = (
  frame: unknown,
  places: [number, number][],
  part: string,
): Draw =>
  path(
    "M" +
      places.map(([x, y]) => placeIn(frame as Frame)(x, y).join(" ")).join("L"),
    { part, tone: "action" },
  );

const lesson: Lesson = {
  id: "rlc-series",
  course: "EEE 1287",
  title: "R, L and C in series",
  topics: ["Solution of R,L,C series circuits"],
  asked:
    "In three of nine finals, for 3 or 4 marks each: the current of a circuit as a function of time, the current of a capacitor from a drawn voltage, or the properties of coils and capacitors.",
  recap: "write",
  stages: {
    parts: {
      head: ["", "Coil L", "Capacitor C"],
      rows: [
        ["Law", "$v = L\\dfrac{di}{dt}$", "$i = C\\dfrac{dv}{dt}$"],
        ["Stores", "$\\tfrac12Li^2$, magnetic", "$\\tfrac12Cv^2$, electric"],
        ["Can't jump", "its current", "its voltage"],
        ["For DC", "a wire", "an open circuit"],
      ],
    },
    slope: {
      label:
        "Above, the voltage of a capacitor: it climbs from 0 to 20 volts in 2 milliseconds, stays there until 4, and falls to zero at 5. Below, its current: 50 milliamperes, then zero, then minus 100 milliamperes.",
      draw: [
        graph({
          ...(lift as unknown as Frame),
          yName: "v",
          yMarks: [[20, "20 V"]],
        }),
        graph({
          ...(drop as unknown as Frame),
          yName: "i",
          yMarks: [
            [50, "50 mA"],
            [-100, "−100"],
          ],
        }),
        [2, 4, 5].map((t) => {
          const x = placeIn(lift as unknown as Frame)(t, 0)[0];
          return line(x, 150, x, 281, { dashed: true, tone: "soft" });
        }),
        text(264, 182, "2", { small: true, at: "end" }),
        text(430, 182, "4", { small: true, at: "end" }),
        text(560, 182, "5 ms", { small: true, at: "start" }),
        through(
          lift,
          [
            [0, 0],
            [2, 20],
          ],
          "up",
        ),
        through(
          lift,
          [
            [2, 20],
            [4, 20],
          ],
          "flat",
        ),
        through(
          lift,
          [
            [4, 20],
            [5, 0],
          ],
          "down",
        ),
        through(
          drop,
          [
            [0, 0],
            [0, 50],
            [2, 50],
            [2, 0],
          ],
          "up",
        ),
        through(
          drop,
          [
            [2, 0],
            [4, 0],
          ],
          "flat",
        ),
        through(
          drop,
          [
            [4, 0],
            [4, -100],
            [5, -100],
            [5, 0],
            [6, 0],
          ],
          "down",
        ),
      ],
    },
    loop: {
      label:
        "A source of 100 volts peak and 1000 radians per second feeds a resistor of 30 ohms, a coil of 80 millihenries and a capacitor of 25 microfarads, all in one loop.",
      draw: loop(["v", "30 Ω", "80 mH", "25 µF"]),
    },
    impedance: {
      label:
        "The impedance triangle, to scale: 30 ohms to the right, 40 ohms up, and the slanted side of 50 ohms at 53.1 degrees.",
      draw: [
        phasor(180, 350, 210, 0, "", { part: "r" }),
        arrow(390, 350, 390, 70, { part: "x" }),
        arrow(180, 350, 390, 70, { part: "z", tone: "action" }),
        text(285, 384, "R = 30 Ω", { part: "r" }),
        text(410, 210, "X_L − X_C = 40 Ω", { part: "x", at: "start" }),
        text(255, 190, "50 Ω", { part: "z", tone: "action", at: "end" }),
        arc(180, 350, 52, 0, 53.1, { part: "angle" }),
        text(248, 316, "θ", { part: "angle" }),
      ],
    },
    voltages: {
      label:
        "The voltages as arrows, to scale. V R of 60 volts points right, along the current. From its tip V L of 160 volts goes straight up. V C of 80 volts comes down from there. The source voltage of 100 volts joins the start to the end, at 53.1 degrees.",
      draw: [
        phasor(170, 375, 120, 0, "V_R", { part: "r", by: [8, 0] }),
        arrow(290, 375, 290, 55, { part: "l", tone: "action" }),
        text(272, 120, "V_L", { part: "l", tone: "action", at: "end" }),
        line(290, 55, 330, 55, { part: "c", dashed: true, tone: "soft" }),
        arrow(330, 55, 330, 215, { part: "c", tone: "action" }),
        text(350, 130, "V_C", { part: "c", tone: "action", at: "start" }),
        line(330, 215, 290, 215, { part: "c", dashed: true, tone: "soft" }),
        arrow(170, 375, 290, 215, { part: "v" }),
        text(205, 278, "V", { part: "v", at: "end" }),
        text(420, 215, "V_R = 60 V", { part: "r", at: "start" }),
        text(420, 265, "V_L = 160 V", {
          part: "l",
          tone: "action",
          at: "start",
        }),
        text(420, 315, "V_C = 80 V", {
          part: "c",
          tone: "action",
          at: "start",
        }),
      ],
    },
    waves: {
      label:
        "The source voltage and the current. The current reaches its peak 53.1 degrees after the voltage.",
      draw: [
        waves(frameOf(400), [
          { f: (a) => Math.cos(rad(a)), part: "v" },
          {
            f: (a) => 0.6 * Math.cos(rad(a - 53.13)),
            part: "i",
            tone: "action",
          },
        ]),
        path("M141.7 108V350", { part: "i", dashed: true, tone: "soft" }),
        text(141.7, 376, "53.1°", { part: "i", small: true }),
        text(125, 48, "v", { part: "v" }),
        text(200, 104, "i", { part: "i", tone: "action" }),
      ],
    },
    write: {
      steps: [
        "Source as a phasor: $V_m\\angle\\phi$",
        "$Z = R + j\\left(\\omega L - \\dfrac{1}{\\omega C}\\right)$",
        "$\\mathbf I = \\dfrac{\\mathbf V}{\\mathbf Z}$: divide sizes, subtract angles",
        "Back to time: $i = I_m\\cos(\\omega t + \\dots)$",
        "$X_L > X_C$: current lags. $X_L < X_C$: it leads",
      ],
    },
  },
  scenes: [
    {
      id: "parts",
      title: "Coil and capacitor",
      lines: [
        {
          say: "A coil works against every change of its current. So its voltage is the slope of the current, times L.",
          cue: "parts:1",
          formula: "v = L\\dfrac{di}{dt}",
        },
        {
          say: "A capacitor does the same with its voltage: the current is the slope of the voltage, times C.",
          cue: "parts:1",
          formula: "i = C\\dfrac{dv}{dt}",
        },
        {
          say: "Both store energy and give it back. Neither can jump: the coil its current, the capacitor its voltage.",
          cue: "parts:4",
          formula: "",
        },
      ],
    },
    {
      id: "slope",
      title: "From voltage to current",
      lines: [
        {
          say: "Exams draw the voltage of a capacitor and ask for its current. Here it has five microfarads.",
          cue: "slope",
          formula: "i = C\\dfrac{dv}{dt}",
        },
        {
          say: "First the voltage climbs twenty volts in two milliseconds. The slope is constant, so the current is too.",
          cue: "slope:up",
          formula:
            "5\\,\\mu\\text{F} \\times \\dfrac{20\\text{ V}}{2\\text{ ms}} = 50\\text{ mA}",
        },
        {
          say: "Then the voltage stays at twenty volts. No slope, no current.",
          cue: "slope:flat",
          formula: "i = 0",
        },
        {
          say: "Then it falls twice as steeply. The current is twice as big, and negative.",
          cue: "slope:down",
          formula:
            "5\\,\\mu\\text{F} \\times \\dfrac{-20\\text{ V}}{1\\text{ ms}} = -100\\text{ mA}",
        },
      ],
      stop: {
        question:
          "A capacitor is charged to 300 V, and its voltage stays constant. How big is its current?",
        say: "A capacitor is charged to three hundred volts, and its voltage stays constant. How big is its current?",
        choices: [
          "Zero, because the voltage doesn't change",
          "Large, because the voltage is high",
          "It depends on the size of the capacitor",
          "The same as while it was charged",
        ],
        answer: 0,
        because:
          "The current follows the slope of the voltage, and not its height. That is why a capacitor blocks DC.",
      },
    },
    {
      id: "solve",
      title: "All three in one loop",
      lines: [
        {
          say: "Now all three in series, on a source with a peak of one hundred volts. Omega is one thousand.",
          cue: "loop",
          formula: "v = 100\\cos1000t\\text{ V}",
        },
        {
          say: "First the reactances. The coil has eighty ohms, the capacitor has forty.",
          cue: "loop:l,c",
          formula:
            "\\omega L = 80\\ \\Omega,\\quad \\dfrac{1}{\\omega C} = 40\\ \\Omega",
        },
        {
          say: "In series, impedances add. The coil points up and the capacitor down, so forty are left.",
          cue: "impedance:r,x",
          formula: "Z = 30 + j40\\ \\Omega",
        },
        {
          say: "Its length is fifty ohms, and its angle fifty three degrees.",
          cue: "impedance:z,angle",
          formula: "Z = 50\\angle53.1^\\circ\\ \\Omega",
        },
        {
          say: "Voltage over impedance is the current: two amperes, fifty three degrees behind the voltage.",
          cue: "loop:source,i",
          formula:
            "I = \\dfrac{100\\angle0^\\circ}{50\\angle53.1^\\circ} = 2\\angle{-53.1^\\circ}\\text{ A}",
        },
        {
          say: "Then go back to time. The coil wins here, so the current lags.",
          cue: "waves:v,i",
          formula: "i = 2\\cos(1000t - 53.1^\\circ)\\text{ A}",
        },
      ],
    },
    {
      id: "voltages",
      title: "Voltages that don't add up?",
      lines: [
        {
          say: "Multiply the two amperes by each impedance. The coil gets one hundred and sixty volts, more than the source has!",
          cue: "voltages:r,l,c",
          formula: "V_L = 2 \\times 80 = 160\\text{ V}",
        },
        {
          say: "That is possible, because V L and V C point against each other. At every moment, one takes away from the other.",
          text: "That is possible, because $V_L$ and $V_C$ point against each other. At every moment, one takes away from the other.",
          cue: "voltages:l,c",
        },
        {
          say: "As arrows, all three add up to the source.",
          cue: "voltages:r,l,c,v",
          formula: "\\sqrt{60^2 + (160 - 80)^2} = 100\\text{ V}",
        },
      ],
      stop: {
        question:
          "Meters show 30 V across R, 70 V across L and 30 V across C, all in series. What does the source have?",
        say: "Meters show thirty volts across R, seventy volts across L and thirty volts across C, all in series. What does the source have?",
        choices: ["130 V", "50 V", "70 V", "104 V"],
        answer: 1,
        because:
          "$\\sqrt{30^2 + (70 - 30)^2} = 50$ V. Adding 30, 70 and 30 is the usual mistake.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Write the source as a phasor. A sine first has to become a cosine.",
          cue: "write:1",
        },
        {
          say: "Add up the impedance, and turn it into a length and an angle.",
          cue: "write:2",
        },
        {
          say: "Divide, and then write the current as a function of time.",
          cue: "write:4",
        },
        {
          say: "Say who wins. With a larger coil the current lags, with a larger capacitor reactance it leads.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [r, xl, xc, z] = rand.of([
      [40, 50, 20, 50],
      [60, 20, 100, 100],
      [30, 90, 50, 50],
      [80, 100, 40, 100],
    ]);
    const volts = rand.of([50, 100, 200]);
    const farad = rand.of([2, 5, 10]);
    const rise = rand.of([10, 30, 50]);
    const ms = rand.of([2, 4, 5]);
    const [vr, vl, vc, v] = rand.of([
      [60, 120, 40, 100],
      [40, 20, 50, 50],
      [120, 90, 40, 130],
    ]);
    return [
      number(
        `R = ${r} Ω, a coil with $X_L$ = ${xl} Ω and a capacitor with $X_C$ = ${xc} Ω are in series. How big is $|Z|$, in Ω?`,
        z,
        "Ω",
        `$|Z| = \\sqrt{${r}^2 + (${xl} - ${xc})^2} = ${z}$ Ω.`,
      ),
      number(
        `R = ${r} Ω, $X_L$ = ${xl} Ω and $X_C$ = ${xc} Ω are in series on a source of ${volts} V. How big is the voltage across the coil, in V?`,
        (volts / z) * xl,
        "V",
        `$I = ${volts}/${z} = ${tidy(volts / z)}$ A, and $V_L = ${tidy(volts / z)} \\times ${xl} = ${tidy((volts / z) * xl)}$ V.`,
      ),
      number(
        `A series circuit has R = ${r} Ω, $X_L$ = ${xl} Ω and $X_C$ = ${xc} Ω. What is the angle between the source voltage and the current, in degrees? Leave out the sign.`,
        Math.abs(deg(Math.atan2(xl - xc, r))),
        "°",
        `$\\tan\\theta = \\dfrac{|${xl} - ${xc}|}{${r}}$, so the angle is ${tidy(Math.abs(deg(Math.atan2(xl - xc, r))), 1)}°. The current ${xl > xc ? "lags, because $X_L$ is larger" : "leads, because $X_C$ is larger"}.`,
      ),
      number(
        `The voltage of a ${farad} µF capacitor climbs evenly by ${rise} V in ${ms} ms. How big is its current, in mA?`,
        (farad * rise) / ms,
        "mA",
        `$i = C\\dfrac{dv}{dt} = ${farad}\\,\\mu\\text{F} \\times \\dfrac{${rise}\\text{ V}}{${ms}\\text{ ms}} = ${tidy((farad * rise) / ms)}$ mA.`,
      ),
      number(
        `In a series circuit $V_R$ = ${vr} V, $V_L$ = ${vl} V and $V_C$ = ${vc} V. How big is the source voltage, in V?`,
        v,
        "V",
        `$V = \\sqrt{${vr}^2 + (${vl} - ${vc})^2} = ${v}$ V. The arrows of $V_L$ and $V_C$ point against each other.`,
      ),
      order(
        rand,
        "Find the current of a series circuit as a function of time. Put the steps in order.",
        [
          "Write the source voltage as a phasor, and read off $\\omega$",
          "With this $\\omega$, find $\\omega L$ and $1/(\\omega C)$",
          "Add up the impedance and write it as $|Z|\\angle\\theta$",
          "Divide the voltage phasor by the impedance",
          "Write the result as a cosine with the frequency of the source",
        ],
        "The whole calculation is done with phasors. Only the first and the last step have to do with time.",
      ),
      sort(
        rand,
        "A series circuit has a resistor, a coil and a capacitor. Does the current lag or lead the source voltage?",
        {
          Lags: ["$X_L$ is larger than $X_C$", "$Z = 20 + j15\\ \\Omega$"],
          Leads: ["$X_C$ is larger than $X_L$", "$Z = 20 - j15\\ \\Omega$"],
        },
        "A positive angle of the impedance means that the voltage is ahead, so the current lags.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [r, xl, xc, z] = rand.of([
        [40, 50, 20, 50],
        [60, 20, 100, 100],
        [80, 100, 40, 100],
      ]);
      const amps = rand.of([2, 3]);
      const phase = rand.of([15, 25]);
      const theta = tidy(deg(Math.atan2(xl - xc, r)), 1);
      const now = tidy(phase - theta, 1);
      const henry = xl * 2;
      const farad = 2000 / xc;
      return {
        ask: `A source $v = ${amps * z}\\cos(500t + ${phase}^\\circ)$ V feeds ${r} Ω, ${henry} mH and ${farad} µF in series. Find the current as a function of time, the peak voltage of the coil, and say whether the current lags or leads.`,
        guide: [
          [
            1,
            `$X_L = 500 \\times ${henry / 1000} = ${xl}$ Ω and $X_C = \\dfrac{1}{500 \\times ${farad} \\times 10^{-6}} = ${xc}$ Ω`,
          ],
          [1, `$Z = ${r} ${plusJ(xl - xc)} = ${z}\\angle{${theta}^\\circ}$ Ω`],
          [
            1,
            `$I = \\dfrac{${amps * z}\\angle${phase}^\\circ}{${z}\\angle{${theta}^\\circ}} = ${amps}\\angle{${now}^\\circ}$ A, so $i = ${amps}\\cos(500t ${now < 0 ? "-" : "+"} ${Math.abs(now)}^\\circ)$ A`,
          ],
          [
            1,
            `$V_L = ${amps} \\times ${xl} = ${amps * xl}$ V. The current ${xl > xc ? "lags, because $X_L > X_C$" : "leads, because $X_C > X_L$"}`,
          ],
        ],
        figure: {
          label: `A source in series with ${r} ohms, ${henry} millihenries and ${farad} microfarads.`,
          draw: loop(["v", `${r} Ω`, `${henry} mH`, `${farad} µF`]),
        },
      };
    },
    (rand) => {
      const farad = rand.of([10, 20, 50]);
      const peak = rand.of([20, 40]);
      const slow = rand.of([4, 5]);
      return {
        ask: `The voltage of a ${farad} µF capacitor climbs evenly from 0 to ${peak} V between 0 and ${slow} ms, stays at ${peak} V until ${2 * slow} ms, and then falls evenly to zero at ${2 * slow + 2} ms. Find and draw its current. Then name two properties each of coils and capacitors.`,
        guide: [
          [
            1,
            `$i = C\\dfrac{dv}{dt}$. While it climbs: $${farad}\\,\\mu\\text{F} \\times \\dfrac{${peak}\\text{ V}}{${slow}\\text{ ms}} = ${tidy((farad * peak) / slow)}$ mA`,
          ],
          [1, "While the voltage is constant, the current is zero"],
          [
            1,
            `While it falls: $-${farad}\\,\\mu\\text{F} \\times \\dfrac{${peak}\\text{ V}}{2\\text{ ms}} = -${(farad * peak) / 2}$ mA. The drawing shows three flat pieces`,
          ],
          [
            2,
            "Coil: its current can't jump, and it is a wire for DC. Capacitor: its voltage can't jump, and it is open for DC. Both store energy and use up none",
          ],
        ],
      };
    },
  ],
  past: {
    test: [],
    final: [
      "12356c78-b740-46c6-8882-89c71592e8c6",
      "7fb62188-1bae-4dad-92b9-54db0a519bca",
      "feab9753-2963-443f-b342-9d9f5bba72d9",
      "c48485ca-e608-4bae-b02a-e855878d390a",
    ],
  },
};
export default lesson;
