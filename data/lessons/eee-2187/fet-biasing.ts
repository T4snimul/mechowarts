import {
  dot,
  graph,
  line,
  placeIn,
  text,
  type Graph,
} from "@/lib/lessons/draw";
import { choice, number, order } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { tidy } from "./parts-diodes";
import { around, settled } from "./parts-transistors";

/** The JFET of this lesson: 9 mA and −6 V. Another sample: 5 mA and −4 V. */
const shockley = (volts: number, most = 9, pinch = -6) =>
  volts < pinch ? 0 : most * (1 - volts / pinch) ** 2;
const plot: Graph = {
  at: [50, 50, 580, 290],
  x: [-7, 3],
  y: [0, 10],
  xMarks: [
    [-6, "−6"],
    [-2, "−2"],
    [2, "2"],
  ],
  yMarks: [],
};
const at = placeIn(plot);
const [q, zero] = [at(-2, 4), at(0, 0)];

const lesson: Lesson = {
  id: "fet-biasing",
  course: "EEE 2187",
  title: "FET biasing",
  topics: ["FET DC and AC analysis"],
  asked:
    "In seven of ten finals, for 4 or 5 marks: one JFET or MOSFET circuit, and you find VGS, ID and all voltages. No class test has asked it.",
  recap: "write",
  stages: {
    transfer: {
      label:
        "The transfer curve of the JFET, from 9 milliamperes at 0 volts to nothing at minus 6 volts. Three straight lines go through the same point Q, at minus 2 volts and 4 milliamperes: fixed bias is vertical, self bias comes from the origin, and the divider comes from plus 2 volts.",
      draw: [
        graph({
          ...plot,
          curves: [
            { f: shockley, from: -6, to: 0, part: "curve", tone: "action" },
            { f: (v) => -2 * v, from: -4.9, to: 0, part: "self" },
            { f: (v) => 2 - v, from: -6.4, to: 2, part: "divider" },
          ],
        }),
        line(q[0], zero[1], q[0], 60, { part: "fixed" }),
        text(zero[0] + 16, 34, "I_D", { at: "start" }),
        text(zero[0] + 16, at(0, 9)[1], "9 mA", { at: "start", small: true }),
        text(664, 302, "V_{GS} (V)", { at: "end" }),
        dot(...q, { part: "q fixed self divider" }),
        text(q[0] + 18, q[1] - 14, "Q", {
          part: "q fixed self divider",
          at: "start",
        }),
        dot(...zero, { part: "self" }),
        dot(...at(2, 0), { part: "divider" }),
      ],
    },
    fixed: {
      label:
        "Fixed bias. A battery of 2 volts with its minus side up feeds the gate through 1 megohm. The drain gets 20 volts through 2 kilohms. The source is on ground.",
      draw: around({
        supply: "+20 V",
        r2: "1 MΩ",
        bias: "2 V",
        rc: "2 kΩ",
        device: "jfet",
      }),
    },
    self: {
      label:
        "Self bias. The gate goes to ground through 1 megohm. The drain resistor is 2 kilohms on 20 volts, and the source goes to ground through 500 ohms.",
      draw: around({
        supply: "+20 V",
        r2: "1 MΩ",
        rc: "2 kΩ",
        re: "500 Ω",
        device: "jfet",
      }),
    },
    divider: {
      label:
        "Voltage divider bias. 900 and 100 kilohms divide 20 volts for the gate. The drain resistor is 2 kilohms, the source resistor 1 kilohm.",
      draw: around({
        supply: "+20 V",
        r1: "900 kΩ",
        r2: "100 kΩ",
        rc: "2 kΩ",
        re: "1 kΩ",
        device: "jfet",
      }),
    },
    swap: {
      head: ["Circuit", "First JFET", "Second JFET"],
      rows: [
        ["Data", "9 mA, −6 V", "5 mA, −4 V"],
        ["Fixed", "4 mA", "1.3 mA"],
        ["Self", "4 mA", "2.4 mA"],
        ["Divider", "4 mA", "2.9 mA"],
      ],
    },
    write: {
      steps: [
        "$I_G = 0$: find $V_G$, from the divider or zero",
        "$V_{GS} = V_G - I_DR_S$",
        "Put it in Shockley's equation: two answers",
        "Keep the one with $V_{GS}$ between $V_P$ and 0",
        "$V_S = I_DR_S$, $V_D = V_{DD} - I_DR_D$",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "Begin at the gate",
      lines: [
        {
          say: "With a BJT you began with the base current. A FET has no gate current, so you begin with a voltage: V G S.",
          text: "With a BJT you began with the base current. A FET has no gate current, so you begin with a voltage: $V_{GS}$.",
          cue: "self:q,base",
          formula: "I_G = 0 \\qquad I_D = I_S",
        },
        {
          say: "Shockley's equation links it with the drain current. Our JFET has nine milliamperes and minus six volts.",
          cue: "transfer:curve",
          formula: "I_D = 9\\left(1 - \\dfrac{V_{GS}}{-6}\\right)^2",
        },
        {
          say: "The circuit around it gives a second equation, a straight line. Where the two meet is Q.",
          cue: "transfer:curve,self,q",
          formula: "",
        },
      ],
    },
    {
      id: "fixed",
      title: "Fixed bias",
      lines: [
        {
          say: "Here a battery makes the gate negative. No current runs through the gate resistor, so no voltage is lost in it.",
          cue: "fixed:bias,r2,base",
          formula: "V_{GS} = -V_{GG} = -2\\text{ V}",
        },
        {
          say: "Shockley's equation gives four milliamperes at once.",
          cue: "fixed:q,id",
          formula: "I_D = 9\\left(1 - \\dfrac{2}{6}\\right)^2 = 4\\text{ mA}",
        },
        {
          say: "Then the drain loop. The source is on ground, so this is also the voltage of the drain.",
          cue: "fixed:supply,rc,q",
          formula: "V_{DS} = 20 - 4 \\times 2 = 12\\text{ V}",
        },
      ],
      stop: {
        question:
          "You take a gate resistor of 2 MΩ instead of 1 MΩ. What happens to $V_{GS}$?",
        say: "You take a gate resistor of two mega ohms instead of one. What happens to V G S?",
        choices: [
          "It doesn't change",
          "It gets twice as big",
          "It falls to one half",
          "It goes to zero",
        ],
        answer: 0,
        because:
          "$I_G = 0$, so the resistor has no voltage across it, no matter how big it is. It is there for the signal.",
      },
    },
    {
      id: "self",
      title: "Self bias",
      lines: [
        {
          say: "Self bias needs no second battery. The drain current runs through a resistor at the source, and lifts the source above the gate.",
          cue: "self:re,is,q",
          formula: "V_S = I_DR_S",
        },
        {
          say: "The gate is at zero volts. So V G S is negative, and it depends on the current that you are looking for.",
          text: "The gate is at zero volts. So $V_{GS}$ is negative, and it depends on the current that you are looking for.",
          cue: "self:r2,base,re",
          formula: "V_{GS} = -I_DR_S = -0.5I_D",
        },
        {
          say: "Put this into Shockley's equation. You get a quadratic equation, and it has two answers.",
          cue: "transfer:curve,self,q",
          formula: "I_D^2 - 40I_D + 144 = 0",
        },
        {
          say: "Thirty six is more than the nine that this JFET can give. So it is four, and V G S is minus two volts.",
          text: "Thirty six is more than the nine that this JFET can give. So it is four, and $V_{GS}$ is minus two volts.",
          cue: "transfer:self,q",
          formula: "I_D = 4\\text{ mA} \\quad (\\text{not } 36\\text{ mA})",
        },
        {
          say: "Now the drain loop has two resistors in it.",
          cue: "self:supply,rc,q,re",
          formula: "V_{DS} = 20 - 4(2 + 0.5) = 10\\text{ V}",
        },
      ],
    },
    {
      id: "divider",
      title: "Voltage divider",
      lines: [
        {
          say: "Two resistors can lift the gate, here to two volts. The source has to lie above that.",
          cue: "divider:r1,r2,base",
          formula: "V_G = \\dfrac{100}{900 + 100} \\times 20 = 2\\text{ V}",
        },
        {
          say: "So the line begins at plus two volts, and is flatter. It meets the curve at the same Q.",
          cue: "transfer:curve,divider,q",
          formula: "V_{GS} = 2 - 1 \\times I_D",
        },
        {
          say: "Why all these resistors? No two JFETs are equal. Put in another one, and the current changes least with the flattest line.",
          cue: "swap",
          formula: "",
        },
      ],
      stop: {
        question:
          "A voltmeter shows $V_S$ = 3 V across $R_S$ = 1.5 kΩ. How big is $I_D$?",
        say: "A voltmeter shows three volts across a source resistor of one and a half kilo ohms. How big is the drain current?",
        choices: ["4.5 mA", "0.5 mA", "2 mA", "You need Shockley's equation"],
        answer: 2,
        because:
          "$I_D = I_S = \\dfrac{3}{1.5\\text{ kΩ}} = 2$ mA. When a voltage in the circuit is given, start with Ohm's law.",
      },
    },
    {
      id: "others",
      title: "Other circuits",
      lines: [
        {
          say: "If the gate is joined to the source, V G S is zero. Then the full current, I D S S, flows, and only the drain loop is left.",
          text: "If the gate is joined to the source, $V_{GS}$ is zero. Then the full current, $I_{DSS}$, flows, and only the drain loop is left.",
          cue: "transfer:curve",
          formula: "V_{GS} = 0 \\;\\Rightarrow\\; I_D = I_{DSS}",
        },
        {
          say: "A MOSFET of the depletion type works in the same way, and V G S may even be positive. For the enhancement type, take its own equation with k.",
          text: "A MOSFET of the depletion type works in the same way, and $V_{GS}$ may even be positive. For the enhancement type, take its own equation with $k$.",
          cue: "transfer:curve,divider",
          formula: "I_D = k(V_{GS} - V_T)^2",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Say that no current runs into the gate, and find the gate voltage.",
          cue: "write:1",
          formula: "",
        },
        {
          say: "Write V G S with the drain current in it, and put it into Shockley's equation.",
          text: "Write $V_{GS}$ with the drain current in it, and put it into Shockley's equation.",
          cue: "write:3",
        },
        {
          say: "Give both answers, and say why one of them is impossible.",
          cue: "write:4",
        },
        {
          say: "Then all the voltages. Instead of the equation you may also draw the curve and the line, if you use graph paper.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [idss, vp] = rand.of([
      [8, 4],
      [10, 5],
      [12, 4],
    ]);
    const back = rand.of([1, 2]);
    const amps = idss * (1 - back / vp) ** 2;
    const rd = rand.of([1, 1.2, 1.5]);
    const milli = rand.of([2, 2.5, 3]);
    const [top, low] = rand.of([
      [2.2, 1],
      [3.3, 1.2],
      [2.7, 0.8],
    ]);
    const [r1, r2] = rand.of([
      [910, 110],
      [820, 180],
      [750, 150],
    ]);
    const over = rand.of([2, 3, 4]);
    const vg = (24 * r2) / (r1 + r2);
    const rs = rand.of([0.4, 0.5, 1]);
    const best = settled(0, rs, 12, -6);
    const drop = rand.of([4, 6, 8]);
    const kilo = rand.of([1, 2]);
    return [
      number(
        `Fixed bias: $V_{GG}$ = ${back} V makes the gate negative. $I_{DSS}$ = ${idss} mA, $V_P$ = −${vp} V, $V_{DD}$ = 16 V, $R_D$ = ${rd} kΩ. How big is $V_{DS}$, in V?`,
        16 - amps * rd,
        "V",
        `$I_D = ${idss}\\left(1 - \\dfrac{${back}}{${vp}}\\right)^2 = ${tidy(amps, 3)}$ mA, and $V_{DS} = 16 - ${tidy(amps, 3)} \\times ${rd} = ${tidy(16 - amps * rd)}$ V.`,
      ),
      number(
        `Self bias: $I_D$ is ${milli} mA, $V_{DD}$ = 18 V, $R_D$ = ${top} kΩ, $R_S$ = ${low} kΩ, and the gate goes to ground through 1 MΩ. How big is $V_{GS}$, in V? Mind the sign.`,
        -milli * low,
        "V",
        `$V_G = 0$ and $V_S = ${milli} \\times ${low} = ${tidy(milli * low)}$ V. So $V_{GS} = -${tidy(milli * low)}$ V. $R_D$ has nothing to do with it.`,
      ),
      number(
        `Self bias: $I_{DSS}$ = 12 mA, $V_P$ = −6 V, $R_S$ = ${rs * 1000} Ω. How big is $I_D$, in mA?`,
        best.low,
        "mA",
        `$I_D = 12\\left(1 - \\dfrac{${rs}I_D}{6}\\right)^2$ has the answers ${tidy(best.low)} mA and ${tidy(best.high)} mA. The second one would need $V_{GS} = -${tidy(rs * best.high)}$ V, but at −6 V the channel is already closed.`,
      ),
      number(
        `Voltage divider: $V_{DD}$ = 24 V, $R_1$ = ${r1} kΩ, $R_2$ = ${r2} kΩ, $R_S$ = 2 kΩ, and $V_{GS}$ is −${over} V. How big is $I_D$, in mA?`,
        (vg + over) / 2,
        "mA",
        `$V_G = 24 \\times \\dfrac{${r2}}{${r1 + r2}} = ${tidy(vg)}$ V. The source lies ${over} V higher, so $I_D = \\dfrac{${tidy(vg)} + ${over}}{2} = ${tidy((vg + over) / 2)}$ mA.`,
      ),
      number(
        `A JFET with $V_{DD}$ = 20 V and $R_D$ = ${kilo} kΩ has ${20 - drop} V at its drain. How big is $I_D$, in mA?`,
        drop / kilo,
        "mA",
        `Across $R_D$ are $20 - ${20 - drop} = ${drop}$ V. So $I_D = \\dfrac{${drop}}{${kilo}} = ${tidy(drop / kilo)}$ mA. No equation of the FET is needed.`,
      ),
      choice(
        rand,
        "The quadratic equation of an n-channel JFET gives two currents. How do you see which one is right?",
        [
          "Its $V_{GS}$ lies between $V_P$ and 0",
          "It is the larger one of the two",
          "Its $V_{GS}$ is more negative than $V_P$",
          "It is larger than $I_{DSS}$",
        ],
        "Shockley's equation is only true from $V_P$ to 0. The other root belongs to the half of the parabola that doesn't exist.",
      ),
      order(
        rand,
        "In which order do you solve a voltage divider circuit with a JFET?",
        [
          "$V_G$ from $R_1$ and $R_2$",
          "$V_{GS} = V_G - I_DR_S$",
          "$I_D$ from the quadratic equation",
          "$V_{DS}$ from the drain loop",
        ],
        "$V_G$ is exact here, because the gate takes no current. A test as for the BJT isn't needed.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [most, pinch] = rand.of([
        [8, 4],
        [10, 4],
        [12, 5],
      ]);
      const rs = rand.of([0.75, 1]);
      const rd = rand.of([2.2, 2.4]);
      const { low, high, a, b, c } = settled(0, rs, most, -pinch);
      return {
        ask: `The JFET has $I_{DSS}$ = ${most} mA and $V_P$ = −${pinch} V. Find $I_D$, $V_{GS}$, $V_S$, $V_D$ and $V_{DS}$.`,
        guide: [
          [1, `$I_G = 0$, so $V_G = 0$ and $V_{GS} = -${tidy(rs)}I_D$`],
          [
            2,
            `$I_D = ${most}\\left(1 - \\dfrac{${tidy(rs)}I_D}{${pinch}}\\right)^2$, so $${tidy(a, 4)}I_D^2 - ${tidy(-b, 3)}I_D + ${tidy(c)} = 0$, with $I_D$ = ${tidy(low)} or ${tidy(high)} mA`,
          ],
          [
            1,
            `${tidy(high)} mA would need $V_{GS} = -${tidy(rs * high)}$ V, which is beyond $V_P$. So $I_D = ${tidy(low)}$ mA and $V_{GS} = -${tidy(rs * low)}$ V`,
          ],
          [
            1,
            `$V_S = ${tidy(rs * low)}$ V, $V_D = 18 - ${tidy(low)} \\times ${rd} = ${tidy(18 - low * rd)}$ V, $V_{DS} = ${tidy(18 - low * (rd + rs))}$ V`,
          ],
        ],
        figure: {
          label: `Self bias on 18 volts: ${rd} kilohms at the drain, ${rs * 1000} ohms at the source, and 1 megohm from the gate to ground.`,
          draw: around({
            supply: "+18 V",
            r2: "1 MΩ",
            rc: `${rd} kΩ`,
            re: `${rs * 1000} Ω`,
            device: "jfet",
          }),
        },
      };
    },
    (rand) => {
      const drain = rand.of([12, 14, 15]);
      const rd = rand.of([2, 2.5]);
      const rs = rand.of([1, 1.2]);
      const [r1, r2] = rand.of([
        [910, 90],
        [900, 100],
      ]);
      const amps = (22 - drain) / rd;
      const vg = (22 * r2) / (r1 + r2);
      return {
        ask: `The drain of the circuit is at ${drain} V. Find $I_D$, $V_S$, $V_{DS}$, $V_G$ and $V_{GS}$.`,
        guide: [
          [
            1,
            `$I_D = \\dfrac{22 - ${drain}}{${rd}} = ${tidy(amps)}$ mA, from the drain resistor`,
          ],
          [
            1,
            `$V_S = ${tidy(amps)} \\times ${rs} = ${tidy(amps * rs)}$ V, and $V_{DS} = ${drain} - ${tidy(amps * rs)} = ${tidy(drain - amps * rs)}$ V`,
          ],
          [
            1,
            `$V_G = 22 \\times \\dfrac{${r2}}{${r1 + r2}} = ${tidy(vg)}$ V, because $I_G = 0$`,
          ],
          [
            1,
            `$V_{GS} = ${tidy(vg)} - ${tidy(amps * rs)} = ${tidy(vg - amps * rs)}$ V`,
          ],
        ],
        figure: {
          label: `Voltage divider bias on 22 volts: ${r1} and ${r2} kilohms at the gate, ${rd} kilohms at the drain and ${rs} kilohms at the source.`,
          draw: around({
            supply: "+22 V",
            r1: `${r1} kΩ`,
            r2: `${r2} kΩ`,
            rc: `${rd} kΩ`,
            re: `${rs} kΩ`,
            device: "jfet",
          }),
        },
      };
    },
  ],
  past: {
    test: [],
    final: [
      "06e5f4b2-393f-450d-a9b0-6a6e8b52f594",
      "33737474-bc1d-45d3-adc6-e2e493b1b573",
      "10e77024-9049-490d-8682-778618379520",
      "c38d99c6-5dc7-4c16-89ac-e291a88bcba9",
      "b80006cc-9a64-4862-b0dd-2d2ae4c40d93",
      "099e51ae-79de-491e-ad53-afc8f64aec52",
    ],
  },
};
export default lesson;
