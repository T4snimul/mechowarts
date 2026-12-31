import {
  arrow,
  dot,
  graph,
  line,
  path,
  placeIn,
  resistor,
  text,
  type Draw,
  type Graph,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { bridge, galvanometer, size, through, tidy } from "./parts-phy1127-b";

const flow = (from: number, y: number, to: number, y2: number, part: string) =>
  arrow(from, y, to, y2, { part, tone: "action" });

const balanced: Draw = [
  bridge(["P", "Q", "R", "S"]),
  // Beside the ends of the arms, so that they don't lie on the resistors.
  flow(120, 142, 168, 111, "i1"),
  flow(396, 34, 444, 65, "i1"),
  text(130, 104, "i_1", { part: "i1", tone: "action", at: "end" }),
  text(436, 20, "i_1", { part: "i1", tone: "action", at: "start" }),
  flow(120, 218, 168, 249, "i2"),
  flow(396, 326, 444, 295, "i2"),
  text(140, 270, "i_2", { part: "i2", tone: "action", at: "end" }),
  text(452, 330, "i_2", { part: "i2", tone: "action", at: "start" }),
];

const uneven: Draw = bridge(
  ["100 Ω", "200 Ω", "150 Ω", "450 Ω"],
  // From D to B, so upwards.
  [
    galvanometer(340, 180, -0.6, { part: "meter" }),
    arrow(392, 214, 392, 146, { part: "meter", tone: "action" }),
  ],
);

const fallFrame: Graph = { at: [100, 40, 500, 300], x: [0, 2], y: [0, 6.6] };
const fallAt = placeIn(fallFrame);
const fall: Draw = [
  graph({
    ...fallFrame,
    yName: "V",
    yMarks: [[6, "6"]],
  }),
  through([fallAt(0, 6), fallAt(1, 4), fallAt(2, 0)], { part: "top" }),
  through([fallAt(0, 6), fallAt(1, 4.5), fallAt(2, 0)], {
    part: "low",
    tone: "action",
  }),
  dot(...fallAt(1, 4), { part: "top" }),
  dot(...fallAt(1, 4.5), { part: "low", tone: "action" }),
  text(...fallAt(0.94, 3.2), "B: 4 V", { part: "top", at: "end" }),
  text(...fallAt(1.08, 4.9), "D: 4.5 V", {
    part: "low",
    tone: "action",
    at: "start",
  }),
  text(...fallAt(0.03, -0.6), "C"),
  text(...fallAt(2, -0.6), "A"),
];

const wireAt = (cm: number) => 80 + 5.2 * cm;
const metre: Draw = [
  resistor(80, 70, 260, "R", { part: "known" }),
  resistor(340, 70, 260, "S", { part: "unknown", tone: "action" }),
  path("M80 70V240M600 70V240"),
  dot(340, 70),
  line(80, 240, 600, 240, { part: "wire" }),
  Array.from({ length: 11 }, (_, i) =>
    path(`M${wireAt(i * 10)} 240v${i % 5 ? 8 : 14}`, { part: "wire" }),
  ),
  path("M340 70V118", { part: "meter" }),
  galvanometer(340, 152, 0, { part: "meter" }),
  arrow(340, 186, wireAt(40), 236, { part: "meter" }),
  size(80, 284, wireAt(40), 284, "l", { part: "left" }, -1),
  size(wireAt(40), 284, 600, 284, "100 − l", { part: "right" }, -1),
  path("M80 240V366H323M323 342v48M337 354v24M337 366H600V240", {
    part: "source",
  }),
];

const lesson: Lesson = {
  id: "wheatstone-bridge",
  course: "Phy 1127",
  title: "The Wheatstone bridge",
  topics: ["Wheatstone bridge"],
  asked:
    "The bank has no question of this course yet. At first-year level, expect the circuit with the balance condition derived from Kirchhoff's laws, and one unknown resistor, for 3 to 5 marks.",
  recap: "write",
  stages: {
    balanced: {
      label:
        "Four resistors as a diamond. P goes from C up to B, Q from B to A, R from C down to D, and S from D to A. A meter lies between B and D, and a battery between C and A, with plus at C. The current i one runs through P and Q, and i two through R and S.",
      draw: balanced,
    },
    uneven: {
      label:
        "The same bridge with 100 ohms for P, 200 for Q, 150 for R and 450 for S. A current runs through the meter from D up to B.",
      draw: uneven,
    },
    fall: {
      label:
        "The voltage on the way from C to A. It starts at 6 volts and ends at zero on both ways. In the middle, B is at 4 volts and D at 4.5 volts.",
      draw: fall,
    },
    metre: {
      label:
        "A metre bridge. The known resistor R and the unknown S lie side by side on top. Below them is a wire of one metre. A meter goes from the middle between R and S to a contact that slides along the wire. It touches at the length l from the left.",
      draw: metre,
    },
    write: {
      steps: [
        "Draw the diamond: meter between $B$ and $D$, cell between $C$ and $A$",
        "Balance: no current in the meter, so $B$ and $D$ are at the same potential",
        "$i_1P = i_2R$ and $i_1Q = i_2S$",
        "Divide: $\\dfrac{P}{Q} = \\dfrac{R}{S}$, so $S = R\\,\\dfrac{Q}{P}$",
        "Metre bridge: $\\dfrac{R}{S} = \\dfrac{l}{100 - l}$",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "Measure without a reading",
      lines: [
        {
          say: "You want to know a resistor exactly. A normal ohmmeter can be wrong by a few percent, because its scale is not perfect.",
          cue: "balanced:s",
        },
        {
          say: "Wheatstone's idea: compare the unknown resistor with three known ones. The current from the battery splits into two ways, from C to A.",
          text: "Wheatstone's idea: compare the unknown resistor with three known ones. The current from the battery splits into two ways, from $C$ to $A$.",
          cue: "balanced:p,q,r,s,source,ends",
        },
        {
          say: "A sensitive meter joins the middle of both ways. If B and D have the same potential, nothing flows through it.",
          text: "A sensitive meter joins the middle of both ways. If $B$ and $D$ have the same potential, nothing flows through it.",
          cue: "balanced:meter,middle",
        },
        {
          say: "Change R until the needle stands at zero. The bridge is balanced. The meter only has to show zero, so its scale does not matter.",
          text: "Change $R$ until the needle stands at zero. The bridge is balanced. The meter only has to show zero, so its scale does not matter.",
          cue: "balanced:r,meter",
        },
      ],
    },
    {
      id: "balance",
      title: "The balance condition",
      lines: [
        {
          say: "At balance, the meter takes no current. So the same current flows through P and Q, and another one through R and S.",
          text: "At balance, the meter takes no current. So the same current flows through $P$ and $Q$, and another one through $R$ and $S$.",
          cue: "balanced:i1,i2,p,q,r,s",
        },
        {
          say: "B and D are at the same potential. So P and R take the same voltage, seen from C.",
          text: "$B$ and $D$ are at the same potential. So $P$ and $R$ take the same voltage, seen from $C$.",
          cue: "balanced:p,r,i1,i2,middle",
          formula: "i_1P = i_2R",
        },
        {
          say: "And Q and S take the same voltage too, down to A.",
          text: "And $Q$ and $S$ take the same voltage too, down to $A$.",
          cue: "balanced:q,s,i1,i2,middle",
          formula: "i_1Q = i_2S",
        },
        {
          say: "Divide the two equations, and both currents drop out. This is the balance condition.",
          cue: "balanced:p,q,r,s",
          formula: "\\dfrac{P}{Q} = \\dfrac{R}{S}",
        },
        {
          say: "The battery is not in it. A weaker one makes the needle move less, but the balance stays where it is.",
          cue: "balanced:source",
          formula: "S = R\\,\\dfrac{Q}{P}",
        },
      ],
      stop: {
        question:
          "At balance P = 1000 Ω, Q = 10 Ω and R = 3420 Ω. How big is S?",
        say: "At balance, P is one thousand ohms, Q is ten ohms, and R is three thousand four hundred and twenty ohms. How big is S?",
        choices: ["342 kΩ", "3420 Ω", "34.2 Ω", "3.42 Ω"],
        answer: 2,
        because:
          "$S = R\\,Q/P = 3420 \\times 10/1000 = 34.2$ Ω. A big ratio $P/Q$ gives more digits of a small resistor.",
      },
    },
    {
      id: "uneven",
      title: "When it is not balanced",
      lines: [
        {
          say: "Here six volts lie between C and A. Is this bridge balanced? Leave the meter out, and look at each way alone.",
          text: "Here 6 V lie between $C$ and $A$. Is this bridge balanced? Leave the meter out, and look at each way alone.",
          cue: "uneven:p,q,r,s",
          formula: "",
        },
        {
          say: "P and Q share the voltage as one to two. So the point B is at four volts.",
          text: "$P$ and $Q$ share the voltage as one to two. So the point $B$ is at four volts.",
          cue: "fall:top",
          formula: "V_B = 6 \\times \\dfrac{200}{100 + 200} = 4\\text{ V}",
        },
        {
          say: "R and S share it as one to three. So D is at four and a half.",
          text: "$R$ and $S$ share it as one to three. So $D$ is at four and a half.",
          cue: "fall:low",
          formula: "V_D = 6 \\times \\dfrac{450}{150 + 450} = 4.5\\text{ V}",
        },
        {
          say: "D is higher, so a current runs from D through the meter to B. For balance, S has to be three hundred ohms.",
          text: "$D$ is higher, so a current runs from $D$ through the meter to $B$. For balance, $S$ has to be 300 Ω.",
          cue: "uneven:meter,s,middle",
          formula: "S = 150 \\times \\dfrac{200}{100} = 300\\ \\Omega",
        },
      ],
      stop: {
        question:
          "A balanced bridge gets a stronger battery. What does the meter do?",
        choices: [
          "It still shows zero",
          "It moves, because more current flows",
          "It moves, but the other way",
          "It moves only while the battery is new",
        ],
        answer: 0,
        because:
          "All voltages grow in the same ratio, so $B$ and $D$ stay equal. The battery is not in $P/Q = R/S$.",
      },
    },
    {
      id: "metre",
      title: "The metre bridge",
      lines: [
        {
          say: "In a metre bridge, two of the resistors are the two parts of one even wire. You slide the contact until the meter shows zero.",
          cue: "metre:wire,meter,left,right",
          formula: "",
        },
        {
          say: "An even wire has a resistance that goes with its length. So lengths take the place of P and Q.",
          text: "An even wire has a resistance that goes with its length. So lengths take the place of $P$ and $Q$.",
          cue: "metre:left,right,known,unknown",
          formula: "\\dfrac{R}{S} = \\dfrac{l}{100 - l}",
        },
        {
          say: "Pick R so that the balance comes near the middle. There an error of one millimetre does the least harm.",
          text: "Pick $R$ so that the balance comes near the middle. There an error of one millimetre does the least harm.",
          cue: "metre:known,meter",
        },
        {
          say: "The post office box in the lab is the same bridge again, with plugs for P, Q and R.",
          text: "The post office box in the lab is the same bridge again, with plugs for $P$, $Q$ and $R$.",
          cue: "balanced:p,q,r",
          formula: "\\dfrac{P}{Q} = \\dfrac{R}{S}",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw the diamond with its four letters, the meter and the cell.",
          cue: "write:1",
        },
        {
          say: "Say what balance means before you calculate.",
          cue: "write:2",
        },
        {
          say: "Two equations, one for each side of the meter.",
          cue: "write:3",
        },
        {
          say: "Divide them, and solve for the unknown.",
          cue: "write:4",
        },
        {
          say: "With a wire, use the two lengths.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const p = rand.of([10, 100, 1000]);
    const q = 10;
    const r = rand.of([526, 784, 1230, 2450]);
    const ohms = rand.of([5, 10, 20]);
    const l = rand.of([37.5, 40, 60, 62.5]);
    const metreS = (ohms * (100 - l)) / l;
    const volts = rand.of([6, 9, 12]);
    const [a, b] = rand.of([
      [100, 200],
      [200, 100],
      [300, 600],
    ]);
    const [c, d] = rand.of([
      [100, 100],
      [150, 50],
      [100, 300],
    ]);
    const vB = (volts * b) / (a + b);
    const vD = (volts * d) / (c + d);
    const known = rand.of([20, 30, 40]);
    const unknown = rand.of([60, 80, 90]);
    return [
      number(
        `A bridge is balanced with P = ${p} Ω, Q = ${q} Ω and R = ${r} Ω. P and R meet at one end of the battery. How big is S, in Ω?`,
        (r * q) / p,
        "Ω",
        `$S = R\\dfrac{Q}{P} = ${r} \\times \\dfrac{${q}}{${p}} = ${tidy((r * q) / p, 2)}$ Ω.`,
      ),
      number(
        `A metre bridge has ${ohms} Ω in the left gap. It balances at ${l} cm from the left end. How big is the resistor in the right gap, in Ω?`,
        metreS,
        "Ω",
        `$S = R\\dfrac{100 - l}{l} = ${ohms} \\times \\dfrac{${100 - l}}{${l}} = ${tidy(metreS, 2)}$ Ω.`,
      ),
      number(
        `Two resistors are in the gaps of a metre bridge: ${known} Ω on the left and ${unknown} Ω on the right. How far from the left end is the balance point, in cm?`,
        (100 * known) / (known + unknown),
        "cm",
        `$\\dfrac{l}{100 - l} = \\dfrac{${known}}{${unknown}}$, so $l = \\dfrac{100 \\times ${known}}{${known} + ${unknown}} = ${tidy((100 * known) / (known + unknown), 1)}$ cm.`,
      ),
      number(
        `${volts} V lie between C (plus) and A. P = ${a} Ω goes from C to B, Q = ${b} Ω from B to A, R = ${c} Ω from C to D and S = ${d} Ω from D to A. No meter is connected. How big is $V_B - V_D$, in V, with its sign?`,
        vB - vD,
        "V",
        `$V_B = ${volts} \\times \\dfrac{${b}}{${a + b}} = ${tidy(vB)}$ V and $V_D = ${volts} \\times \\dfrac{${d}}{${c + d}} = ${tidy(vD)}$ V. The difference is ${tidy(vB - vD)} V.`,
      ),
      choice(
        rand,
        "You swap the battery and the meter of a balanced bridge. What happens?",
        [
          "It stays balanced",
          "The meter now shows the full battery current",
          "It is balanced only if all four resistors are equal",
          "The needle goes to the other side",
        ],
        "Now $P/R = Q/S$ has to be true. That is the same condition: $PS = QR$ in both cases.",
      ),
      sort(
        rand,
        "Does it move the balance point of a bridge?",
        {
          "Moves it": [
            "One of the four resistors gets warm",
            "The unknown resistor is swapped for a bigger one",
          ],
          "Leaves it": [
            "The battery gets weaker",
            "A more sensitive meter is used",
            "A resistor is put in series with the meter",
          ],
        },
        "Only the four arms are in $P/Q = R/S$. The rest decides how far the needle moves when it is not balanced.",
      ),
      order(
        rand,
        "Derive the balance condition. Put the steps in order.",
        [
          "Set the current in the meter to zero",
          "Conclude that $B$ and $D$ have the same potential",
          "Write $i_1P = i_2R$ and $i_1Q = i_2S$",
          "Divide the equations to get $P/Q = R/S$",
        ],
        "The equal potential follows from the zero current, and the two equations follow from the equal potential.",
      ),
    ];
  },
  written: [
    (rand) => {
      const p = rand.of([100, 200]);
      const q = rand.of([300, 400]);
      const r = rand.of([150, 250]);
      const s = (r * q) / p;
      return {
        ask: `Draw a Wheatstone bridge and derive its balance condition. Then P = ${p} Ω, Q = ${q} Ω and R = ${r} Ω are given, with P and R at the plus end of the battery. Which S balances the bridge? Which way does the current flow through the meter if S is a little too big?`,
        guide: [
          [
            1,
            "The diamond: P and Q on one way, R and S on the other, the meter between the middle points $B$ and $D$, the battery across the ends",
          ],
          [
            1,
            "Balance means no current in the meter, so $V_B = V_D$. P and Q share $i_1$, and R and S share $i_2$",
          ],
          [1, "$i_1P = i_2R$ and $i_1Q = i_2S$"],
          [1, "Divided: $\\dfrac{P}{Q} = \\dfrac{R}{S}$"],
          [1, `$S = ${r} \\times \\dfrac{${q}}{${p}} = ${tidy(s)}$ Ω`],
          [
            1,
            "A bigger S takes a bigger share of the voltage, so $D$ is higher than $B$: from $D$ (between R and S) to $B$ (between P and Q)",
          ],
        ],
        figure: {
          label:
            "The bridge with P, Q, R and S, a meter between B and D and a battery between C and A.",
          draw: bridge(["P", "Q", "R", "S"]),
        },
      };
    },
  ],
  past: { test: [], final: [] },
};
export default lesson;
