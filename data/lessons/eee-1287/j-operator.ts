import { arrow, dot, line, path, resistor, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  arc,
  capacitor,
  coil,
  frameOf,
  phasor,
  post,
  rad,
  tidy,
  waves,
} from "./parts-eee1287-b";

/** A coil with its resistance, beside a capacitor, seen from two terminals. */
const beside = ([ohms, henry, farad]: string[]) => [
  post(110, 70, { part: "ends" }),
  post(110, 370, { part: "ends" }),
  line(116, 70, 480, 70),
  line(116, 370, 480, 370),
  dot(300, 70),
  dot(300, 370),
  resistor(300, 70, 140, ohms, { down: true, part: "coil" }),
  coil(300, 210, 160, henry, { down: true, part: "coil" }),
  capacitor(480, 70, 300, farad, { down: true, part: "capacitor" }),
  arrow(140, 220, 205, 220, { part: "ends", tone: "action" }),
  text(110, 220, "Z_{in}", { part: "ends", tone: "action", at: "end" }),
];

const lesson: Lesson = {
  id: "j-operator",
  course: "EEE 1287",
  title: "The j operator, phasors and impedance",
  topics: ["The j operator", "Complex representation of impedances"],
  asked:
    "In four of nine finals, for 3 or 4 marks: which of two waves leads, the terms, the impedance of a circuit, or why a capacitor blocks DC. Class tests give 4 to 10 marks.",
  recap: "write",
  stages: {
    plane: {
      label:
        "Four arrows of the same length from one point. 1 points right, j points up, minus 1 points left, and minus j points down. Each is a quarter turn to the left of the one before.",
      draw: [
        phasor(340, 205, 140, 0, "1", { part: "one" }),
        phasor(340, 205, 140, 90, "j", { part: "j", tone: "action" }),
        phasor(340, 205, 140, 180, "−1", { part: "minus" }),
        phasor(340, 205, 140, 270, "−j", { part: "down" }),
        arc(340, 205, 60, 6, 84, { part: "j", tone: "action" }),
        arc(340, 205, 60, 96, 174, { part: "minus", tone: "action" }),
        text(420, 135, "× j", { part: "j", tone: "action", at: "start" }),
        text(260, 135, "× j", { part: "minus", tone: "action", at: "end" }),
      ],
    },
    waves: {
      label:
        "Two waves of the same frequency. The voltage v reaches its peak at 20 degrees, the current i at 50 degrees. So v leads by 30 degrees.",
      draw: [
        waves(frameOf(400), [
          { f: (a) => Math.cos(rad(a - 20)), part: "v", tone: "action" },
          { f: (a) => 0.625 * Math.cos(rad(a - 50)), part: "i" },
        ]),
        path("M97 60V350M137.5 108V350", {
          part: "peaks",
          dashed: true,
          tone: "soft",
        }),
        text(84, 376, "20°", { part: "peaks", small: true }),
        text(152, 376, "50°", { part: "peaks", small: true }),
        text(140, 44, "v", { part: "v", tone: "action" }),
        text(190, 100, "i", { part: "i" }),
      ],
    },
    phasors: {
      label:
        "The same two as arrows: V at minus 20 degrees and I at minus 50 degrees. V stands 30 degrees further to the left, so it leads.",
      draw: [
        line(120, 110, 600, 110, { dashed: true, tone: "soft" }),
        phasor(120, 110, 380, -20, "V", { part: "v", tone: "action" }),
        phasor(120, 110, 237, -50, "I", { part: "i" }),
        arc(120, 110, 190, -50, -20, { part: "angle" }),
        text(302, 236, "30°", { part: "angle", at: "start" }),
        path("M330 110A210 210 0 0 1 317.3 181.8", {
          part: "v",
          tone: "soft",
        }),
        text(350, 146, "−20°", { part: "v", at: "start", small: true }),
      ],
    },
    elements: {
      head: ["", "In time", "Impedance $Z$"],
      rows: [
        ["R", "$v = Ri$", "$R$"],
        ["L", "$v = L\\dfrac{di}{dt}$", "$j\\omega L$"],
        [
          "C",
          "$i = C\\dfrac{dv}{dt}$",
          "$\\dfrac{1}{j\\omega C} = -\\dfrac{j}{\\omega C}$",
        ],
      ],
    },
    impedance: {
      label:
        "The impedances as arrows. R points right, j omega L points straight up, and minus j over omega C points straight down.",
      draw: [
        phasor(230, 200, 200, 0, "R", { part: "r" }),
        phasor(230, 200, 150, 90, "", { part: "l", tone: "action" }),
        text(250, 60, "jωL", { part: "l", tone: "action", at: "start" }),
        phasor(230, 200, 150, 270, "", { part: "c", tone: "action" }),
        text(250, 345, "−j/ωC", { part: "c", tone: "action", at: "start" }),
        text(205, 60, "coil", { part: "l", tone: "action", at: "end" }),
        text(205, 345, "capacitor", { part: "c", tone: "action", at: "end" }),
        text(330, 235, "resistor", { part: "r" }),
      ],
    },
    circuit: {
      label:
        "Two terminals. Between them lie two branches: 10 ohms in line with 10 millihenries, and beside them a capacitor of 100 microfarads.",
      draw: beside(["10 Ω", "10 mH", "100 µF"]),
    },
    write: {
      steps: [
        "$j^2 = -1$, $\\dfrac1j = -j$. Times $j$: turn by $+90^\\circ$",
        "Compare waves as cosines. A sine: $-90^\\circ$. A minus in front: $\\pm180^\\circ$",
        "$Z_R = R$, $Z_L = j\\omega L$, $Z_C = \\dfrac{1}{j\\omega C}$",
        "Add in $a + jb$. Multiply and divide in $r\\angle\\theta$",
        "KVL: $\\sum V = 0$. KCL: $\\sum I = 0$, with phasors",
      ],
    },
  },
  scenes: [
    {
      id: "turn",
      title: "j turns an arrow",
      lines: [
        {
          say: "Take an arrow of length one that points to the right. Multiply it by j, and it turns a quarter to the left.",
          cue: "plane:one,j",
          formula: "j = 1\\angle90^\\circ",
        },
        {
          say: "Multiply by j again. Now it points the other way, and that is minus one. So j squared is minus one.",
          cue: "plane:j,minus",
          formula: "j^2 = -1",
        },
        {
          say: "Dividing by j turns it a quarter back. That gives minus j.",
          cue: "plane:down",
          formula: "\\dfrac1j = -j = 1\\angle{-90^\\circ}",
        },
        {
          say: "So any arrow can be written in two ways: how far right and how far up, or how long and at which angle.",
          cue: "plane",
          formula:
            "a + jb = \\sqrt{a^2 + b^2}\\ \\angle\\tan^{-1}\\dfrac{b}{a}",
        },
      ],
    },
    {
      id: "phasor",
      title: "A wave becomes an arrow",
      lines: [
        {
          say: "In an AC circuit, every voltage and current has the same frequency. Only its size and its angle are its own.",
          cue: "waves:v,i",
          formula: "v = V_m\\cos(\\omega t + \\phi)",
        },
        {
          say: "Write the size and the angle as one arrow. That is a phasor.",
          cue: "phasors:v",
          formula: "\\mathbf V = V_m\\angle\\phi",
        },
        {
          say: "Which of two waves leads? First write both as a cosine. Take ninety degrees from a sine. For a minus in front, turn the angle by one hundred and eighty.",
          cue: "waves:v",
          formula: "8\\sin(\\omega t + 70^\\circ) \\to 8\\angle{-20^\\circ}",
        },
        {
          say: "The current is already a cosine, with minus fifty degrees.",
          cue: "waves:i",
          formula: "i = 5\\cos(\\omega t - 50^\\circ)",
        },
        {
          say: "Minus twenty is thirty more than minus fifty. So the voltage leads by thirty degrees: its peak comes earlier.",
          cue: "phasors:v,i,angle",
          formula: "-20^\\circ - (-50^\\circ) = 30^\\circ",
        },
      ],
      stop: {
        question:
          "$i_1 = 4\\cos(\\omega t + 30^\\circ)$ and $i_2 = 5\\sin(\\omega t + 100^\\circ)$. Which one leads?",
        say: "Look at these two currents. The first is a cosine, the second is a sine. Which one leads?",
        choices: [
          "$i_2$, by 70°",
          "$i_1$, by 20°",
          "$i_2$, by 10°",
          "$i_1$, by 130°",
        ],
        answer: 1,
        because:
          "$i_2 = 5\\cos(\\omega t + 10^\\circ)$, because a sine is a cosine 90° later. Then 30° is 20° ahead of 10°.",
      },
    },
    {
      id: "impedance",
      title: "Impedance",
      lines: [
        {
          say: "Why all this? Because the slope of such an arrow is the same arrow, times j omega. So calculus turns into multiplying.",
          text: "Why all this? Because the slope of such an arrow is the same arrow, times $j\\omega$. So calculus turns into multiplying.",
          cue: "elements",
          formula: "\\dfrac{d}{dt} \\;\\to\\; j\\omega",
        },
        {
          say: "The voltage phasor over the current phasor is called the impedance, in ohms. One over it is the admittance.",
          cue: "elements",
          formula:
            "\\mathbf Z = \\dfrac{\\mathbf V}{\\mathbf I},\\quad \\mathbf Y = \\dfrac{1}{\\mathbf Z}",
        },
        {
          say: "A coil points up, because its voltage leads its current by ninety degrees. The faster the wave, the larger it gets.",
          cue: "impedance:l",
          formula: "Z_L = j\\omega L",
        },
        {
          say: "A capacitor points down, and gets smaller with the frequency.",
          cue: "impedance:c",
          formula: "Z_C = \\dfrac{1}{j\\omega C} = -\\dfrac{j}{\\omega C}",
        },
        {
          say: "DC has a frequency of zero. Then the capacitor has an endless impedance: it is an open circuit. The coil is only a wire.",
          cue: "impedance:l,c",
          formula:
            "\\omega \\to 0:\\quad |Z_C| = \\dfrac{1}{\\omega C} \\to \\infty",
        },
      ],
      stop: {
        question:
          "A capacitor has a reactance of 40 Ω at 50 Hz. How much is it at 100 Hz?",
        say: "A capacitor has a reactance of forty ohms at fifty hertz. How much is it at one hundred hertz?",
        choices: ["80 Ω", "40 Ω", "20 Ω", "10 Ω"],
        answer: 2,
        because:
          "$X_C = \\dfrac{1}{2\\pi fC}$. Twice the frequency gives half of the reactance. A coil would do the opposite.",
      },
    },
    {
      id: "circuit",
      title: "The impedance of a circuit",
      lines: [
        {
          say: "Now treat impedances like resistors. Here omega is one thousand. First the coil branch, with ten ohms of its own.",
          cue: "circuit:coil",
          formula: "Z_1 = 10 + j\\omega L = 10 + j10",
        },
        {
          say: "Then the capacitor.",
          cue: "circuit:capacitor",
          formula: "Z_2 = -\\dfrac{j}{1000 \\times 10^{-4}} = -j10",
        },
        {
          say: "They stand side by side: product over sum. In the sum, the two j parts cancel.",
          cue: "circuit:coil,capacitor",
          formula: "Z_{in} = \\dfrac{(10 + j10)(-j10)}{10 + j10 - j10}",
        },
        {
          say: "On top, minus j times j gives plus one. So the answer is ten minus j ten ohms.",
          cue: "circuit:ends",
          formula: "Z_{in} = \\dfrac{100 - j100}{10} = 10 - j10\\ \\Omega",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "j is a quarter turn, and j squared is minus one.",
          cue: "write:1",
        },
        {
          say: "To compare two waves, make both a cosine with a plus. The larger angle leads.",
          cue: "write:2",
        },
        {
          say: "Then the three impedances. The coil has plus j, the capacitor minus j.",
          cue: "write:3",
        },
        {
          say: "Kirchhoff's laws stay the same, but you add phasors: around a loop the voltages, at a node the currents.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const henry = rand.of([20, 50, 100]);
    const farad = rand.of([10, 40, 100]);
    const f = rand.of([50, 60]);
    const xl = (2 * Math.PI * f * henry) / 1000;
    const xc = 1e6 / (2 * Math.PI * f * farad);
    const a = rand.of([120, 130, 150]);
    const b = rand.of([10, 20, 25]);
    const [r, x, z] = rand.of([
      [30, 40, 50],
      [12, 5, 13],
      [8, 15, 17],
      [60, 80, 100],
    ]);
    const size = rand.of([5, 8, 12]);
    const turn = rand.of([20, 35, 50]);
    return [
      number(
        `A coil has ${henry} mH. How big is its reactance at ${f} Hz, in Ω?`,
        xl,
        "Ω",
        `$X_L = 2\\pi fL = 2\\pi \\times ${f} \\times ${henry / 1000} = ${tidy(xl)}$ Ω. Its impedance is $j${tidy(xl)}$ Ω.`,
      ),
      number(
        `A capacitor has ${farad} µF. How big is its reactance at ${f} Hz, in Ω? Give it without a sign.`,
        xc,
        "Ω",
        `$X_C = \\dfrac{1}{2\\pi fC} = \\dfrac{1}{2\\pi \\times ${f} \\times ${farad} \\times 10^{-6}} = ${tidy(xc)}$ Ω. Its impedance is $-j${tidy(xc)}$ Ω.`,
      ),
      number(
        `$v = 20\\sin(\\omega t + ${a}^\\circ)$ and $i = 3\\cos(\\omega t - ${b}^\\circ)$. By how many degrees does $v$ lead $i$?`,
        a - 90 + b,
        "°",
        `$v = 20\\cos(\\omega t + ${a - 90}^\\circ)$. So $v$ leads by $${a - 90} - (-${b}) = ${a - 90 + b}$°.`,
      ),
      number(
        `A resistor and a coil in series have $Z = ${r} + j${x}\\ \\Omega$. How long is this arrow, in Ω?`,
        z,
        "Ω",
        `$|Z| = \\sqrt{${r}^2 + ${x}^2} = ${z}$ Ω. Adding the two numbers would be wrong, because the arrows stand at a right angle.`,
      ),
      choice(
        rand,
        `What is $j \\times ${size}\\angle${turn}^\\circ$?`,
        [
          `$${size}\\angle${turn + 90}^\\circ$`,
          `$${size}\\angle{${turn - 90}}^\\circ$`,
          `$${size}\\angle${turn}^\\circ$`,
          `$${size}\\angle${turn + 180}^\\circ$`,
        ],
        "Times $j$ turns the arrow by +90° and keeps its length. Dividing by $j$ turns it by −90°.",
      ),
      order(
        rand,
        "Two waves are given, one as a sine and one as a cosine. Which one leads? Put the steps in order.",
        [
          "Take 90° from the angle of the sine, so that both are a cosine",
          "Read the angle of each phasor",
          "Subtract the two angles",
          "The one with the larger angle leads",
        ],
        "Angles can be compared only between two waves of the same kind and frequency.",
      ),
      sort(
        rand,
        "A coil or a capacitor?",
        {
          Coil: [
            "Impedance $j\\omega L$",
            "A wire for DC",
            "Lets less current through when the frequency rises",
          ],
          Capacitor: [
            "Impedance $-j/(\\omega C)$",
            "An open circuit for DC",
            "Lets more current through when the frequency rises",
          ],
        },
        "$\\omega$ stands above the line for a coil, and below it for a capacitor.",
      ),
    ];
  },
  written: [
    (rand) => {
      const size = rand.of([15, 30, 50]);
      const a = rand.of([70, 80]);
      const b = rand.of([110, 125]);
      return {
        ask: `State KVL and KCL in phasor form. Then find which of these leads, and by how much: $v = ${size}\\sin(314t + ${a}^\\circ)$ V and $i = -4\\cos(314t + ${b}^\\circ)$ A.`,
        guide: [
          [
            1,
            "KVL: $V_1 + V_2 + \\dots + V_n = 0$ around a loop. KCL: $I_1 + I_2 + \\dots + I_n = 0$ at a node. All are phasors of one frequency",
          ],
          [
            1,
            `$v = ${size}\\cos(314t + ${a}^\\circ - 90^\\circ) = ${size}\\cos(314t - ${90 - a}^\\circ)$`,
          ],
          [
            1,
            `The minus is a half turn: $i = 4\\cos(314t + ${b}^\\circ - 180^\\circ) = 4\\cos(314t - ${180 - b}^\\circ)$`,
          ],
          [
            1,
            `$-${90 - a}^\\circ - (-${180 - b}^\\circ) = ${90 - b + a}^\\circ$, so $v$ leads $i$ by ${90 - b + a}°`,
          ],
        ],
      };
    },
    (rand) => {
      const [r, x] = rand.of([
        [20, 40],
        [25, 50],
        [10, 20],
      ]);
      const farad = 1000 / x;
      const real = (x * x) / r;
      return {
        ask: `Two branches lie side by side between two terminals. The first is ${r} Ω in series with a coil of ${x} mH. The second is a capacitor of ${farad} µF. Find the input impedance at $\\omega$ = 1000 rad/s. Then explain with an equation why the capacitor is an open circuit for DC.`,
        guide: [
          [
            1,
            `$Z_L = j \\times 1000 \\times ${x / 1000} = j${x}$ Ω and $Z_C = \\dfrac{1}{j \\times 1000 \\times ${farad} \\times 10^{-6}} = -j${x}$ Ω`,
          ],
          [
            1,
            `$Z_{in} = \\dfrac{(${r} + j${x})(-j${x})}{${r} + j${x} - j${x}} = \\dfrac{${x * x} - j${r * x}}{${r}}$`,
          ],
          [1, `$Z_{in} = ${tidy(real)} - j${x}\\ \\Omega$`],
          [
            2,
            "$Z_C = \\dfrac{1}{j\\omega C}$. For DC $\\omega = 0$, so $|Z_C| \\to \\infty$ and no current flows. In time: $i = C\\,dv/dt = 0$ for a constant voltage",
          ],
        ],
        figure: {
          label: `${r} ohms in line with ${x} millihenries, and a capacitor of ${farad} microfarads beside them.`,
          draw: beside([`${r} Ω`, `${x} mH`, `${farad} µF`]),
        },
      };
    },
  ],
  past: {
    test: [
      "d0ed2e86-5e37-4d9d-a39b-8e503f790380",
      "9b691f68-977b-4bc1-9888-c19bb5f5be8e",
      "2637aa42-a2c1-41fa-8a54-71fe8f21cea0",
      "e7ab9f7e-4f3d-408f-ac47-1e34ab689ada",
    ],
    final: [
      "01a6b41f-d302-4186-8186-a99d0ce757fb",
      "431dff25-7942-4176-955b-636d3271f135",
      "c9b5f651-d679-404a-9a12-5c63b940be9a",
      "26ff9c30-0190-4bf2-8dea-e4f9ee9a4481",
      "e437b215-c4bf-4853-9764-4b715bc68614",
    ],
  },
};
export default lesson;
