import {
  arrow,
  coil,
  dot,
  graph,
  line,
  path,
  placeIn,
  resistor,
  source,
  text,
  type Draw,
  type Graph,
  type Look,
} from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  angleOf,
  asAngle,
  core,
  middle,
  over,
  plus,
  polar,
  sizeOf,
  tidy,
  times,
  turns,
  winding,
  type Complex,
} from "./parts-eee1287-c";

const ring = { x: 205, y: 80, w: 270, h: 270, t: 60 };

/** The mirror image of `turns`: the ends of this coil are on its right. */
const facing = (x: number, y: number, count: number, look: Look): Draw => {
  const [left, right] = [x - 9, x + ring.t + 9];
  let d = `M${right + 61} ${y}H${right}`;
  for (let i = 0; i < count; i++) {
    const top = y + i * 24;
    d += `M${right} ${top}L${left} ${top + 12}q-6 6 4 8`;
    d += `M${right} ${top + 24}q6 -6 -4 -8`;
  }
  return path(`${d}M${right} ${y + count * 24}h61`, look);
};

/** Two coils side by side. Coil two has its dot at the top or at the bottom. */
const pair = (x: number, low: boolean, part: string): Draw => [
  winding([x, 110], [x, 280], { part }),
  winding([x + 80, 110], [x + 80, 280], { part }, true),
  path(`M${x - 70} 110H${x}M${x - 70} 280H${x}`, { part }),
  path(`M${x + 80} 110h60M${x + 80} 280h60`, { part }),
  dot(x - 18, 146, { part, tone: "action" }),
  dot(x + 98, low ? 244 : 146, { part, tone: "action" }),
  arrow(x - 66, 110, x - 26, 110, { part, tone: "action" }),
  text(x - 46, 80, "i_1", { part, tone: "action" }),
  text(x + 40, 80, "M", { part }),
  text(x + 158, 110, "+", { part }),
  text(x + 148, 195, "v_2", { part }),
  text(x + 158, 280, "−", { part }),
];

/** Two coils in one wire. The second one can be turned round. */
const inLine = (y: number, round: boolean, sum: string, part: string): Draw => [
  arrow(20, y, 62, y, { part, tone: "action" }),
  text(38, y - 30, "i", { part, tone: "action" }),
  coil(62, y, 150, "L_1", { part }),
  coil(212, y, 150, "L_2", { part }),
  dot(84, y - 20, { part, tone: "action" }),
  dot(round ? 340 : 234, y - 20, { part, tone: "action" }),
  text(400, y, sum, { part, at: "start" }),
];

/** A source with R1 and coil one, and coil two with R2. */
const loops = (names: string[]): Draw => [
  source(80, 100, 210, "V", { down: true, part: "source" }),
  resistor(80, 100, 230, names[0], { part: "one" }),
  winding([310, 100], [310, 310], { part: "one" }),
  line(80, 310, 310, 310, { part: "one" }),
  text(286, 205, names[1], { part: "one", at: "end" }),
  winding([400, 100], [400, 310], { part: "two" }, true),
  text(424, 205, names[2], { part: "two", at: "start" }),
  line(400, 100, 590, 100, { part: "two" }),
  line(400, 310, 590, 310, { part: "two" }),
  resistor(590, 100, 210, names[3], { down: true, part: "two" }),
  text(355, 54, names[4], { part: "m", tone: "action" }),
  path(
    "M326 88q29 -14 58 0M326 88l12 2M326 88l5 -11M384 88l-12 2M384 88l-5 -11",
    { part: "m", tone: "action" },
  ),
  dot(292, 146, { part: "dots", tone: "action" }),
  dot(418, 146, { part: "dots", tone: "action" }),
  [172, 528].map((x, i) => [
    path(`M${x - 34} 205a34 34 0 1 1 34 34l12 -8M${x} 239l12 8`, {
      part: "currents",
      tone: "action",
    }),
    text(x, 205, `I_${i + 1}`, { part: "currents", tone: "action" }),
  ]),
];

/** First one current rises, then the other. */
const steps: Graph = {
  at: [70, 60, 540, 230],
  x: [0, 3],
  y: [0, 1.2],
  xName: "t",
};
const place = placeIn(steps);
const [then, floor] = place(1.3, 0);

/** The impedance of a loop, and of what the other coil adds to it. */
const solve = (
  volts: number,
  [r1, x1, r2, x2, xm]: readonly number[],
): { total: Complex; one: Complex; two: Complex } => {
  const second: Complex = [r2, x2];
  const total = plus([r1, x1], over([xm ** 2, 0], second));
  const one = over([volts, 0], total);
  return { total, one, two: over(times([0, xm], one), second) };
};

const lesson: Lesson = {
  id: "coupled-coils",
  course: "EEE 1287",
  title: "Coupled coils: mutual inductance and dots",
  topics: ["Solution of magnetic circuits"],
  asked:
    "In seven of the nine finals, mostly for 3 to 6 marks: the definitions, a proof with the coupling coefficient or the stored energy, or a circuit with two currents to find. No class test of the bank has it.",
  recap: "write",
  stages: {
    link: {
      label:
        "An iron ring with a coil on each side. The current of coil one makes a flux. Most of it runs round through coil two, and a small part closes through the air inside the ring.",
      draw: [
        core(ring, 0, { part: "iron" }),
        middle(ring, { part: "flux", tone: "action", dashed: true }),
        path("M334 101l14 9l-14 9", { part: "flux", tone: "action" }),
        text(340, 52, "Φ_{12}", { part: "flux", tone: "action" }),
        path("M250 165C350 165 350 275 250 275", {
          part: "leak",
          tone: "action",
          dashed: true,
        }),
        text(360, 220, "Φ_{11}", { part: "leak", tone: "action" }),
        turns(205, 155, 60, 5, { part: "one" }),
        arrow(82, 155, 134, 155, { part: "one", tone: "action" }),
        text(106, 125, "i_1", { part: "one", tone: "action" }),
        text(150, 215, "N_1", { part: "one" }),
        facing(415, 155, 5, { part: "two" }),
        text(530, 215, "N_2", { part: "two" }),
        text(564, 155, "+", { part: "two" }),
        text(600, 215, "v_2", { part: "two" }),
        text(564, 275, "−", { part: "two" }),
      ],
    },
    dots: {
      label:
        "Two pairs of coils. In both, the current goes into the dot of coil one, at the top. Left, coil two has its dot at the top, where v2 has its plus. Right, it has its dot at the bottom, where v2 has its minus.",
      draw: [
        pair(100, false, "same"),
        text(140, 350, "v_2 is positive", { part: "same" }),
        pair(440, true, "other"),
        text(480, 350, "v_2 is negative", { part: "other" }),
      ],
    },
    series: {
      label:
        "Two coils in series, twice. Above, the current goes into both dots, and 2M is added. Below, coil two is turned round, so the current comes out of its dot, and 2M is taken away.",
      draw: [
        text(62, 50, "aiding", { part: "aid", at: "start" }),
        inLine(130, false, "L_1 + L_2 + 2M", "aid"),
        text(62, 235, "opposing", { part: "against", at: "start" }),
        inLine(315, true, "L_1 + L_2 − 2M", "against"),
      ],
    },
    circuit: {
      label:
        "Two loops side by side. Left, a source of 100 volts, 6 ohms and a coil of j8 ohms. Right, a coil of j4 ohms and 4 ohms. Between the coils is a mutual reactance of j4 ohms. Both dots are at the top, and both currents turn clockwise.",
      draw: loops(["6 Ω", "j8 Ω", "j4 Ω", "4 Ω", "j4 Ω"]),
    },
    energy: {
      label:
        "Two currents against time. First I1 rises and then stays. After that I2 rises and stays too.",
      draw: [
        graph({
          ...steps,
          curves: [
            { f: (t) => Math.min(t, 1), part: "one", tone: "action" },
            {
              f: (t) => Math.min(t - 1.3, 1) * 0.6,
              from: 1.3,
              part: "two",
            },
          ],
        }),
        line(then, floor, then, 60, { tone: "soft", dashed: true }),
        text(place(2.6, 1)[0], place(0, 1)[1] - 24, "I_1", {
          part: "one",
          tone: "action",
        }),
        text(place(2.6, 1)[0], place(0, 0.6)[1] - 24, "I_2", { part: "two" }),
        text(186, 350, "½L_1I_1^2", { part: "one", tone: "action" }),
        text(400, 350, "½L_2I_2^2", { part: "two" }),
        text(550, 350, "+ MI_1I_2", { part: "both" }),
      ],
    },
    write: {
      steps: [
        "$M = k\\sqrt{L_1L_2}$, with $0 \\le k \\le 1$",
        "Current into one dot: plus at the other dot",
        "In series: $L = L_1 + L_2 \\pm 2M$",
        "Each loop: $j\\omega L$ with its own current, $\\pm j\\omega M$ with the other",
        "$w = \\frac12L_1i_1^2 + \\frac12L_2i_2^2 \\pm Mi_1i_2$",
      ],
    },
  },
  scenes: [
    {
      id: "mutual",
      title: "One coil feels the other",
      lines: [
        {
          say: "Send a changing current through coil one. Its flux changes too, and that gives a voltage in its own turns.",
          cue: "link:one,iron",
          formula: "v_1=L_1\\dfrac{di_1}{dt}",
        },
        {
          say: "A second coil sits on the same iron. Most of the flux runs through it too. So it gets a voltage, without any wire.",
          cue: "link:two,flux",
        },
        {
          say: "The mutual inductance M tells how much: the voltage in coil two, for each ampere per second in coil one.",
          cue: "link:one,two",
          formula: "v_2=M\\dfrac{di_1}{dt}",
        },
        {
          say: "It works in the other direction too, with the same M. Transformers and wireless chargers are built on this.",
          cue: "link:two,one,flux",
          formula: "v_1=M\\dfrac{di_2}{dt}",
        },
      ],
    },
    {
      id: "coupling",
      title: "How much gets across",
      lines: [
        {
          say: "Some of the flux closes through the air, and never reaches coil two. This is leakage.",
          cue: "link:leak",
          formula: "\\Phi_1=\\Phi_{11}+\\Phi_{12}",
        },
        {
          say: "The share that arrives is the coupling coefficient k. It lies between zero and one.",
          cue: "link:flux,two",
          formula:
            "k=\\dfrac{\\Phi_{12}}{\\Phi_1}=\\dfrac{\\Phi_{21}}{\\Phi_2}",
        },
        {
          say: "Now the proof they ask for. Write M once from each side, and multiply. That gives both inductances.",
          cue: "link:one,two,flux",
          formula:
            "M^2=k^2\\cdot\\dfrac{N_1\\Phi_1}{i_1}\\cdot\\dfrac{N_2\\Phi_2}{i_2}",
        },
        {
          say: "Take the root. M is k, times the root of L one times L two.",
          cue: "write:1",
          formula: "M=k\\sqrt{L_1L_2}",
        },
      ],
      stop: {
        question:
          "Two coils have $L_1 = 4$ H and $L_2 = 9$ H. Between them, $M = 3$ H. How big is $k$?",
        say: "Two coils have four henry and nine henry. Between them, M is three henry. How big is k?",
        choices: ["0.23", "0.5", "0.083", "2"],
        answer: 1,
        because:
          "$k = \\dfrac{M}{\\sqrt{L_1L_2}} = \\dfrac{3}{\\sqrt{36}} = 0.5$. It can never be more than 1.",
      },
    },
    {
      id: "dots",
      title: "What the dots say",
      lines: [
        {
          say: "Which end gets the plus? A circuit does not show how the coils are wound. So each coil gets a dot.",
          cue: "dots",
        },
        {
          say: "The rule: when a current goes into the dot of one coil, the mutual voltage in the other coil has its plus at the dot.",
          cue: "dots:same",
          formula: "v_2=+M\\dfrac{di_1}{dt}",
        },
        {
          say: "Here the second dot is at the bottom, but v two has its plus at the top. So it gets a minus.",
          cue: "dots:other",
          formula: "v_2=-M\\dfrac{di_1}{dt}",
        },
        {
          say: "In series, with the current into both dots, the fluxes help each other. Two M is added.",
          cue: "series:aid",
          formula: "L=L_1+L_2+2M",
        },
        {
          say: "Into one dot and out of the other, they work against each other. Two M is taken away.",
          cue: "series:against",
          formula: "L=L_1+L_2-2M",
        },
      ],
      stop: {
        question:
          "Two coils in series measure 20 mH. With one of them turned round, they measure 12 mH. How big is $M$?",
        say: "Two coils in series measure twenty millihenry. With one of them turned round, they measure twelve. How big is M?",
        choices: ["8 mH", "4 mH", "16 mH", "2 mH"],
        answer: 3,
        because:
          "One has $+2M$ and the other $-2M$, so they differ by $4M$: $M = \\dfrac{20 - 12}{4} = 2$ mH.",
      },
    },
    {
      id: "circuit",
      title: "Two loops, joined by M",
      lines: [
        {
          say: "A source drives the first loop. The second one has no source. It lives from M alone.",
          cue: "circuit:source,m",
          formula: "\\omega M=4\\;\\Omega",
        },
        {
          say: "I one goes into its dot, and I two comes out. So the part with M gets a minus in both loops.",
          cue: "circuit:dots,currents",
          formula: "(6+j8)I_1-j4I_2=100",
        },
        {
          say: "The second loop gives I two as a part of I one.",
          cue: "circuit:two",
          formula: "(4+j4)I_2=j4I_1",
        },
        {
          say: "Put it into the first loop. There, the second one looks like two minus j two ohms.",
          cue: "circuit:one",
          formula: "Z=6+j8+\\dfrac{4^2}{4+j4}=8+j6",
        },
        {
          say: "So I one is ten amperes, and I two is about seven.",
          cue: "circuit:currents",
          formula:
            "I_1=10\\angle{-36.9^\\circ},\\;I_2\\approx7.07\\angle{8.1^\\circ}",
        },
      ],
    },
    {
      id: "energy",
      title: "The energy in both fields",
      lines: [
        {
          say: "For the stored energy, switch the currents on one after the other. First I one rises alone.",
          cue: "energy:one",
          formula: "w_1=\\frac12L_1I_1^2",
        },
        {
          say: "Then I two rises. Coil two stores its part. But it also makes a voltage in coil one, where I one is flowing. That adds the part with M.",
          cue: "energy:two,both",
          formula: "w_2=\\frac12L_2I_2^2+MI_1I_2",
        },
        {
          say: "The plus is for two currents that both go into their dots, or both come out. Otherwise it is a minus.",
          cue: "energy:both",
          formula: "w=\\frac12L_1I_1^2+\\frac12L_2I_2^2\\pm MI_1I_2",
        },
        {
          say: "Stored energy is never negative. So M can't be bigger than this root, and k stops at one.",
          cue: "energy:one,two,both",
          formula: "w\\ge0\\;\\Rightarrow\\;M\\le\\sqrt{L_1L_2}",
        },
      ],
      stop: {
        question:
          "Both currents go into their dots. Now $I_2$ is turned round, with the same size. What happens to the stored energy?",
        say: "Both currents go into their dots. Now I two is turned round, with the same size. What happens to the stored energy?",
        choices: [
          "It falls by $2MI_1I_2$",
          "It falls by $MI_1I_2$",
          "It stays the same",
          "It becomes zero",
        ],
        answer: 0,
        because:
          "The last part goes from $+MI_1I_2$ to $-MI_1I_2$. The two squares stay as they are.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define M by the voltage, and k by the share of the flux.",
          cue: "write:1",
        },
        {
          say: "Mark the dots. Then each loop gets one part from its own current, and one from the other.",
          cue: "write:4",
        },
        {
          say: "For the energy at a moment, first find both currents at that moment. Omega t is in radians.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [l1, l2] = rand.of([
      [4, 16],
      [2, 8],
      [5, 20],
      [9, 16],
    ] as const);
    const root = Math.sqrt(l1 * l2);
    const share = rand.of([0.3, 0.45, 0.6, 0.75]);
    const m = tidy(share * root);
    const mutual = rand.of([15, 25, 40]);
    const [amps, ms] = rand.of([
      [3, 10],
      [2, 5],
      [6, 20],
      [4, 50],
    ] as const);
    const apart = rand.of([3, 5, 7]);
    const rest = rand.of([22, 26, 34]);
    const [a, b] = rand.of([
      [2, 3],
      [4, 1],
      [3, 2],
    ] as const);
    const [la, lb, lm] = rand.of([
      [3, 2, 1],
      [4, 5, 2],
      [6, 2, 3],
    ] as const);
    const sign = rand.of([1, -1]);
    const w = (la * a * a) / 2 + (lb * b * b) / 2 + sign * lm * a * b;
    const [r, x, z] = rand.of([
      [3, 4, 5],
      [8, 6, 10],
      [5, 12, 13],
    ] as const);
    const xm = rand.of([2, 3, 4]);
    const first = rand.of([5, 8, 12]);
    return [
      number(
        `Two coils have $L_1 = ${l1}$ mH and $L_2 = ${l2}$ mH, and $M = ${m}$ mH. How big is $k$?`,
        m / root,
        "",
        `$k = \\dfrac{M}{\\sqrt{L_1L_2}} = \\dfrac{${m}}{\\sqrt{${l1} \\times ${l2}}} = \\dfrac{${m}}{${root}} = ${tidy(m / root)}$.`,
      ),
      number(
        `Between two coils, $M = ${mutual}$ mH. The current in one rises evenly by ${amps} A in ${ms} ms. How big is the voltage in the other, in V?`,
        (mutual * amps) / ms,
        "V",
        `$v_2 = M\\dfrac{di_1}{dt} = ${mutual} \\times 10^{-3} \\times \\dfrac{${amps}}{${ms} \\times 10^{-3}} = ${tidy((mutual * amps) / ms)}$ V.`,
      ),
      number(
        `Two coils in series measure ${rest + 2 * apart} mH. With one of them turned round, they measure ${rest - 2 * apart} mH. How big is $M$, in mH?`,
        apart,
        "mH",
        `The two differ by $4M$, so $M = \\dfrac{${rest + 2 * apart} - ${rest - 2 * apart}}{4} = ${apart}$ mH.`,
      ),
      choice(
        rand,
        "A rising current $i_1$ comes out of the dot of coil 1. Coil 2 is open. Where does its voltage have its plus?",
        [
          "At the end without a dot",
          "At the end with the dot",
          "At neither end, because no current flows in coil 2",
          "At the end that is nearer to coil 1",
        ],
        "Into the dot gives a plus at the other dot. Out of the dot is just the opposite. An open coil has a voltage too.",
      ),
      number(
        `Two coils have $L_1 = ${la}$ H, $L_2 = ${lb}$ H and $M = ${lm}$ H. At one moment $i_1 = ${a}$ A goes into its dot, and $i_2 = ${b}$ A ${sign > 0 ? "goes into its dot too" : "comes out of its dot"}. How much energy is stored, in J?`,
        w,
        "J",
        `$w = \\frac12 \\times ${la} \\times ${a}^2 + \\frac12 \\times ${lb} \\times ${b}^2 ${sign > 0 ? "+" : "-"} ${lm} \\times ${a} \\times ${b} = ${tidy(w)}$ J.`,
      ),
      sort(
        rand,
        "Which sign does the part $Mi_1i_2$ have in the stored energy?",
        {
          Plus: [
            "Both currents go into their dots",
            "Both currents come out of their dots",
          ],
          Minus: [
            "$i_1$ goes into its dot, $i_2$ comes out of its dot",
            "$i_1$ comes out of its dot, $i_2$ goes into its dot",
          ],
        },
        "The same way at both dots means that the fluxes help each other. That is more energy.",
      ),
      number(
        `The second loop of a coupled circuit has no source, only $${r} + j${x}$ Ω in all. In the first loop, $I_1 = ${first}$ A, and $\\omega M = ${xm}$ Ω. How big is $I_2$, in A?`,
        (xm * first) / z,
        "A",
        `$I_2 = \\dfrac{\\omega M\\,I_1}{|Z_2|} = \\dfrac{${xm} \\times ${first}}{\\sqrt{${r}^2 + ${x}^2}} = \\dfrac{${xm * first}}{${z}} = ${tidy((xm * first) / z, 3)}$ A.`,
      ),
    ];
  },
  written: [
    () => ({
      ask: "Two coils have the inductances $L_1$ and $L_2$ and the mutual inductance $M$. Derive the energy that they store when their currents are $I_1$ and $I_2$. Use it to show how big $M$ can be, and define the coupling coefficient.",
      guide: [
        [
          1,
          "First only $i_1$ rises, from 0 to $I_1$, with $i_2 = 0$: $w_1 = \\int_0^{I_1} L_1i_1\\,di_1 = \\frac12L_1I_1^2$",
        ],
        [
          2,
          "Then $i_2$ rises, while $I_1$ stays. Coil 2 takes $\\frac12L_2I_2^2$. In coil 1 there is $v_1 = M\\dfrac{di_2}{dt}$, and it takes $\\int_0^{I_2} MI_1\\,di_2 = MI_1I_2$",
        ],
        [
          1,
          "$w = \\frac12L_1I_1^2 + \\frac12L_2I_2^2 \\pm MI_1I_2$, with plus when both currents go into their dots or both come out, and otherwise minus",
        ],
        [
          1,
          "It can't be negative, also with the minus: $\\frac12(\\sqrt{L_1}I_1 - \\sqrt{L_2}I_2)^2 + I_1I_2(\\sqrt{L_1L_2} - M) \\ge 0$. The square can be zero, so $M \\le \\sqrt{L_1L_2}$",
        ],
        [
          1,
          "$k = \\dfrac{M}{\\sqrt{L_1L_2}}$ tells how near $M$ comes to this limit, so $0 \\le k \\le 1$. It is the share of the flux of one coil that reaches the other",
        ],
      ],
      figure: {
        label:
          "Two coupled coils with their dots at the top. The current of coil one goes into its dot.",
        draw: pair(270, false, "same"),
      },
    }),
    (rand) => {
      const omega = rand.of([2, 4]);
      const volts = rand.of([40, 60, 80]);
      const t = rand.of([0.5, 1]);
      const parts = rand.of([
        [5, 9, 6, 6, 6],
        [2, 5, 1, 1, 2],
        [4, 10, 8, 8, 8],
      ] as const);
      const [r1, x1, r2, x2, xm] = parts;
      const [l1, l2, m] = [x1 / omega, x2 / omega, xm / omega];
      const { total, one, two } = solve(volts, parts);
      const size = [one, two].map((i) => tidy(sizeOf(i)));
      const angle = [one, two].map((i) => tidy(angleOf(i), 1));
      const turn = tidy((omega * t * 180) / Math.PI, 1);
      const [i1, i2] = size.map((peak, i) =>
        tidy(polar(peak, turn + angle[i])[0]),
      );
      const wave = (i: number) =>
        `${size[i]}\\cos(${turn}^\\circ ${angle[i] < 0 ? "-" : "+"} ${Math.abs(angle[i])}^\\circ)`;
      const w = tidy((l1 * i1 ** 2) / 2 + (l2 * i2 ** 2) / 2 - m * i1 * i2);
      return {
        ask: `A source $v = ${volts}\\cos ${omega}t$ V and $${r1}$ Ω in series feed a coil of ${l1} H. A second coil of ${l2} H feeds $${r2}$ Ω. Between the coils, $M = ${m}$ H. $I_1$ goes into the dot of the first coil, and $I_2$ comes out of the dot of the second. Find $k$, both currents, and the energy stored in the coils at $t = ${t}$ s.`,
        guide: [
          [
            1,
            `$k = \\dfrac{M}{\\sqrt{L_1L_2}} = \\dfrac{${m}}{\\sqrt{${l1} \\times ${l2}}} \\approx ${tidy(m / Math.sqrt(l1 * l2), 3)}$`,
          ],
          [
            1,
            `With $\\omega = ${omega}$: $(${r1} + j${x1})I_1 - j${xm}I_2 = ${volts}$ and $-j${xm}I_1 + (${r2} + j${x2})I_2 = 0$`,
          ],
          [
            1,
            `$Z = ${r1} + j${x1} + \\dfrac{${xm}^2}{${r2} + j${x2}} = ${tidy(total[0])} + j${tidy(total[1])}$ Ω, so $I_1 = \\dfrac{${volts}}{Z} = ${asAngle(size[0], angle[0])}$ A`,
          ],
          [
            1,
            `$I_2 = \\dfrac{j${xm}I_1}{${r2} + j${x2}} \\approx ${asAngle(size[1], angle[1])}$ A`,
          ],
          [
            1,
            `At $t = ${t}$ s, $\\omega t = ${omega * t}$ rad $\\approx ${turn}^\\circ$: $i_1 = ${wave(0)} \\approx ${i1}$ A and $i_2 = ${wave(1)} \\approx ${i2}$ A`,
          ],
          [
            1,
            `One goes into its dot and one comes out, so minus: $w = \\frac12L_1i_1^2 + \\frac12L_2i_2^2 - Mi_1i_2 \\approx ${w}$ J`,
          ],
        ],
        figure: {
          label:
            "The two loops with their coils. Both dots are at the top, and both currents turn clockwise.",
          draw: loops(["R_1", "L_1", "L_2", "R_2", "M"]),
        },
      };
    },
  ],
  past: {
    test: [],
    final: [
      "3f3f039c-008c-4835-b457-471b5cd64ce4",
      "d94dd11a-9c63-4379-97d0-3a6e37d8b4c4",
      "be23878f-11a0-4dbf-b620-dfd1e06796da",
      "dd311621-9854-480c-a8a3-866026adbd8a",
      "b1ccbb8a-1851-408d-9f9e-eeddcb58ce59",
      "e8f4cf5c-5595-426f-9068-5643aff7ab89",
    ],
  },
};
export default lesson;
