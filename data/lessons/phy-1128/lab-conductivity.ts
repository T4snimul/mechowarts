import { arrow, dot, line, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { battery } from "../eee-2187/parts-diodes";
import { rise, span, tidy } from "../phy-1127/parts-phy1127-c";
import { aslant, label, needle } from "./parts-phy1127-c";

/** The bridge, with the letters of the box at its corners. */
const [A, B, C, D]: [number, number][] = [
  [510, 170],
  [330, 40],
  [150, 170],
  [330, 300],
];
const bridge: Draw = [
  aslant(C, B, { part: "p ratio" }),
  aslant(B, A, { part: "q ratio" }),
  aslant(C, D, { part: "r", tone: "action" }),
  aslant(A, D, { part: "s" }),
  text(210, 84, "P", { part: "p ratio" }),
  text(450, 84, "Q", { part: "q ratio" }),
  text(210, 262, "R", { part: "r", tone: "action" }),
  text(450, 262, "S", { part: "s" }),
  line(330, 40, 330, 136, { part: "g" }),
  needle(330, 170, 34, 0, { part: "g" }),
  line(330, 204, 330, 300, { part: "g" }),
  text(382, 170, "G", { part: "g" }),
  path("M150 170H70V370H200", { part: "supply" }),
  path("M360 370H590V170H510", { part: "supply" }),
  battery(200, 370, 160, "", { part: "supply" }),
  [A, B, C, D].map(([x, y]) => dot(x, y, { part: "corners" })),
  text(530, 146, "A", { part: "corners", at: "start" }),
  text(330, 14, "B", { part: "corners" }),
  text(130, 146, "C", { part: "corners", at: "end" }),
  text(330, 328, "D", { part: "corners" }),
];

/** A row of brass blocks with plugs. An empty hole is a resistance in use. */
const row = (y: number, names: string[], open: number[], part: string): Draw =>
  names.map((name, i) => {
    const x = 128 + i * 72;
    return [
      path(`M${x} ${y}h56v30h-56z`, { part }),
      path(
        `M${x + 56} ${y + 6}h16v18h-16z`,
        open.includes(i)
          ? { part, tone: "action" }
          : { part, fill: true, tone: "soft" },
      ),
      text(x + 64, y - 18, name, {
        part,
        tone: open.includes(i) ? "action" : "ink",
      }),
    ];
  });

const boxOf: Draw = [
  path("M60 40H640V330H60z", { part: "case" }),
  row(80, ["1000", "100", "10", "10", "100", "1000"], [2, 3], "ratio"),
  path("M560 80h40v30h-40z", { part: "ratio" }),
  text(228, 132, "P", { part: "ratio" }),
  text(500, 132, "Q", { part: "ratio" }),
  row(194, ["1", "2", "2", "5", "10", "20"], [1, 2], "r"),
  path("M560 194h40v30h-40z", { part: "r" }),
  row(274, ["50", "100", "200", "500", "1000", "2000"], [], "r"),
  path("M560 274h40v30h-40z", { part: "r" }),
];

const screw: Draw = [
  path("M150 250V130H190V150M150 250q0 70 90 70q90 0 90 -70V130H290", {
    part: "frame",
  }),
  path("M190 110v40h-24v-40z", { part: "frame", fill: true }),
  path("M222 118h68v24h-68z", { part: "screw" }),
  path("M290 106h110v48h-110z", { part: "scale" }),
  path("M300 130h100M310 130v-10M330 130v-10M350 130v-10M370 130v-10", {
    part: "scale",
  }),
  path("M400 96l20 -8h100v84h-100l-20 -8z", { part: "thimble" }),
  path("M400 130h14M400 114h10M400 146h10", { part: "thimble" }),
  path("M520 114h34v32h-34z", { part: "thimble" }),
];

const lesson: Lesson = {
  id: "lab-conductivity",
  course: "Phy 1128",
  title: "Conductivity with a post office box",
  topics: [
    "Determination of the electrical conductivity of the given conductor (wire) using post office box",
  ],
  asked:
    "It is the last experiment of the present list. A list of viva questions from an older student asks how the post office box works, where its name comes from, and how many decimals it gives.",
  recap: "board",
  stages: {
    bridge: {
      label:
        "A Wheatstone bridge as a diamond. P lies between C and B, Q between B and A, R between C and D, and the wire S between A and D. The battery is joined to C and A, the galvanometer to B and D.",
      draw: bridge,
    },
    box: {
      label:
        "The box from above: three rows of brass blocks with plugs between them. The first row holds the two ratio arms, each with 10, 100 and 1000 ohms. The other rows hold the resistances of R. Where a plug is out, the resistance under it counts.",
      draw: [boxOf],
    },
    ratio: {
      head: ["Q : P", "R", "Pointer", "S lies"],
      rows: [
        ["10 : 10", "4", "left", ""],
        ["10 : 10", "5", "right", "4 to 5 Ω"],
        ["10 : 100", "46", "left", ""],
        ["10 : 100", "47", "right", "4.6 to 4.7 Ω"],
        ["10 : 1000", "468", "zero", "4.68 Ω"],
      ],
    },
    wire: {
      label:
        "The wire with its length l and its diameter d. The cross section is a circle.",
      draw: [
        path("M90 130H560M90 190H560", { part: "wire" }),
        path("M90 130a16 30 0 1 0 0 60a16 30 0 1 0 0 -60z", { part: "wire" }),
        path("M560 130a16 30 0 0 1 0 60", { part: "wire" }),
        span(90, 560, 240, "l = 120 cm", { part: "l" }),
        rise(610, 130, 190, "d", { part: "d" }),
        arrow(230, 160, 420, 160, { part: "flow", tone: "action" }),
        text(210, 160, "I", { part: "flow", tone: "action" }),
      ],
    },
    screw: {
      label:
        "A screw gauge. The wire sits between the fixed stop and the screw. The main scale is on the sleeve, and the circular scale on the thimble.",
      draw: [
        screw,
        dot(206, 130, { part: "wire", tone: "action" }),
        text(206, 76, "wire", { part: "wire", tone: "action" }),
        line(206, 92, 206, 118, { part: "wire", tone: "soft" }),
        text(344, 62, "main scale", { part: "scale" }),
        label(430, 206, "circular scale", "thimble"),
      ],
    },
    steps: {
      steps: [
        "Wire $S$ between A and D, all plugs tight",
        "$P = Q = 10$, find two neighbours for $R$",
        "$P = 100$, then $P = 1000$",
        "Measure the length between the terminals",
        "Diameter at five places, twice at each",
        "Work out $\\rho$, then $\\sigma$",
      ],
    },
    board: {
      points: [
        "Balance: $\\dfrac{P}{Q} = \\dfrac{R}{S}$, so $S = R\\,\\dfrac{Q}{P}$",
        "$P/Q$ of 1, 10, 100: whole ohms, tenths, hundredths",
        "$\\rho = \\dfrac{S\\pi d^2}{4l}$ and $\\sigma = \\dfrac{1}{\\rho}$",
        "Battery key first, then the galvanometer key",
        "A loose plug adds resistance",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "Compare instead of measure",
      lines: [
        {
          say: "How well does a wire conduct? That depends on the metal, and the number for it is the conductivity.",
          cue: "wire:wire,flow",
          formula: "\\sigma = \\dfrac{1}{\\rho}",
        },
        {
          say: "A long wire resists more, a thick one less. So we need its resistance, its length and its diameter.",
          cue: "wire:wire,l,d",
          formula: "S = \\rho\\,\\dfrac{l}{A}",
        },
        {
          say: "The resistance is only a few ohms. We find it with a Wheatstone bridge, four resistances in a diamond.",
          cue: "bridge:p,q,r,s,corners",
          formula: "",
        },
        {
          say: "The battery sends current through both sides. If B and D are at the same voltage, no current flows through the galvanometer.",
          cue: "bridge:supply,g,corners",
        },
        {
          say: "Then the two ratios are equal. The bridge is balanced, and the battery voltage doesn't matter at all.",
          cue: "bridge:p,q,r,s,g",
          formula: "\\dfrac{P}{Q} = \\dfrac{R}{S}",
        },
      ],
      stop: {
        question:
          "The bridge is balanced. The battery gets weaker during the lab. What does the galvanometer do?",
        choices: [
          "It moves to the left",
          "It moves to the right",
          "It swings to and fro",
          "It stays at zero",
        ],
        answer: 3,
        because:
          "Both sides divide the voltage in the same ratio, whatever it is. That is why a bridge is so exact.",
      },
    },
    {
      id: "box",
      title: "The bridge in a box",
      lines: [
        {
          say: "The post office once used this box to find faults in its telegraph lines. Three arms of the bridge are inside, and you add the wire.",
          cue: "box:case,ratio,r",
          formula: "",
        },
        {
          say: "Under each hole lies a coil. A plug bridges it with thick brass, so it doesn't count. Pull the plug out, and it does.",
          cue: "box:r",
        },
        {
          say: "The first row holds the two ratio arms, P and Q, each with ten, a hundred and a thousand ohms.",
          cue: "box:ratio",
        },
        {
          say: "Start with ten and ten. At four ohms the pointer goes left, at five it goes right. So the wire lies in between.",
          cue: "ratio:2",
          formula: "S = R\\,\\dfrac{Q}{P}",
        },
        {
          say: "Now make P ten times larger. R has to grow ten times too, and you see one more digit.",
          cue: "ratio:4",
        },
        {
          say: "Again ten times, and the pointer stands at zero. The wire has four point six eight ohms.",
          cue: "ratio",
          formula: "S = 468 \\times \\dfrac{10}{1000} = 4.68\\ \\Omega",
        },
      ],
      stop: {
        question:
          "With $Q = 10$ and $P = 100$ the bridge is balanced at $R = 73$ Ω. How big is $S$?",
        say: "Q has ten ohms, P has one hundred, and the bridge is balanced at seventy three ohms. How big is S?",
        choices: ["73 Ω", "7.3 Ω", "730 Ω", "0.73 Ω"],
        answer: 1,
        because: "$S = R\\,Q/P = 73 \\times 10/100 = 7.3$ Ω.",
      },
    },
    {
      id: "work",
      title: "In the lab",
      lines: [
        {
          say: "Press the battery key first, and then the key of the galvanometer. The current needs a moment to settle, and the pointer would jump.",
          cue: "bridge:supply,g",
          formula: "",
        },
        {
          say: "Press only for a moment. A current that flows for long warms the wire, and its resistance grows.",
          cue: "bridge:supply,s",
        },
        {
          say: "Turn every plug a little when you put it in. A loose one adds resistance that you don't know.",
          cue: "box:ratio,r",
        },
        {
          say: "Then the diameter, with a screw gauge. Measure at five places, and at each place in two directions.",
          cue: "screw:wire,scale,thimble,screw,frame",
        },
        {
          say: "The diameter is squared. So an error of two percent there becomes four percent in the result.",
          cue: "wire:d",
          formula: "A = \\dfrac{\\pi d^2}{4}",
        },
      ],
    },
    {
      id: "result",
      title: "From ohms to conductivity",
      lines: [
        {
          say: "Our wire is one hundred and twenty centimetres long and zero point four millimetres thick. That gives the resistivity.",
          text: "Our wire is 120 cm long and 0.4 mm thick. That gives the resistivity.",
          cue: "wire:l,d,wire",
          formula:
            "\\rho = \\dfrac{SA}{l} = 4.9\\times 10^{-7}\\ \\Omega\\text{ m}",
        },
        {
          say: "One over it is the conductivity. The value fits constantan. Copper conducts almost thirty times better.",
          cue: "wire:wire,flow",
          formula: "\\sigma = 2.04\\times 10^{6}\\text{ S/m}",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Draw the diamond, and write the condition of balance.",
          cue: "board:1",
        },
        {
          say: "Explain why P goes from ten to a hundred and a thousand: one more digit each time.",
          cue: "board:2",
        },
        {
          say: "Then the formula with the diameter, and the order of the two keys.",
          cue: "board:4",
        },
      ],
    },
  ],
  practice: (rand) => {
    const found = rand.of([326, 547, 618, 892]);
    const hundred = rand.of([34, 58, 71]);
    const s = rand.of([3.2, 4.5, 6.4]);
    const long = rand.of([80, 100, 125]);
    const d = rand.of([0.3, 0.4, 0.5]);
    const section = (Math.PI * d * d) / 4;
    const resist = (s * section * 100) / long;
    const each = rand.of([4.4, 4.8, 5]);
    const off = rand.of([2, 3]);
    return [
      number(
        `$Q = 10$ Ω and $P = 1000$ Ω. The bridge is balanced at $R = ${found}$ Ω. How big is $S$?`,
        found / 100,
        "Ω",
        `$S = R\\,Q/P = ${found} \\times 10/1000 = ${found / 100}$ Ω.`,
        0.5,
      ),
      number(
        `With $Q = 10$ and $P = 100$ the pointer goes left at $R = ${hundred}$ Ω and right at ${hundred + 1} Ω. Now you set $P = 1000$. Between which value and ${(hundred + 1) * 10} Ω do you look for $R$?`,
        hundred * 10,
        "Ω",
        `$S$ is between ${tidy(hundred / 10, 1)} and ${tidy((hundred + 1) / 10, 1)} Ω. With $P/Q = 100$, $R$ is 100 times as big, so between ${hundred * 10} and ${(hundred + 1) * 10} Ω.`,
        0.5,
      ),
      number(
        `A wire has ${s} Ω and is ${long} cm long. Its cross section is ${tidy(section, 4)} mm², because it is ${d} mm thick. What is the resistivity, in units of $10^{-8}$ Ω m?`,
        resist * 100,
        "× 10⁻⁸ Ω m",
        `$\\dfrac{${s} \\times ${tidy(section, 4)}\\times 10^{-6}}{${long / 100}} = ${tidy(resist * 100, 1)}\\times 10^{-8}$ Ω m.`,
      ),
      number(
        `A wire has a resistivity of $${each}\\times 10^{-7}$ Ω m. What is its conductivity, in units of $10^6$ S/m?`,
        10 / each,
        "× 10⁶ S/m",
        `$1/(${each}\\times 10^{-7}) = ${tidy(10 / each)}\\times 10^{6}$ S/m.`,
      ),
      choice(
        rand,
        `You read the diameter ${off}% too large. What happens to the conductivity?`,
        [
          `It comes out about ${2 * off}% too small`,
          `It comes out about ${2 * off}% too large`,
          `It comes out about ${off}% too small`,
          "Nothing, because it depends only on the metal",
        ],
        `$\\sigma = \\dfrac{4l}{\\pi d^2S}$. The diameter is squared and stands below, so the result is about ${2 * off}% too small.`,
      ),
      sort(
        rand,
        "You change the wire. Which of its values change?",
        {
          "Only the resistance": ["A wire twice as long", "A thicker wire"],
          "The conductivity too": [
            "A wire of another metal",
            "The same wire, but much hotter",
          ],
        },
        "Length and thickness belong to the piece of wire. The conductivity belongs to the metal and its temperature.",
      ),
      order(
        rand,
        "Find an unknown resistance with the box: put it in order.",
        [
          "Join the wire to A and D and press all plugs in",
          "Take out 10 Ω in both ratio arms",
          "Find two neighbours of $R$ with opposite deflections",
          "Set $P$ to 100 Ω, then to 1000 Ω",
          "Calculate $S = R\\,Q/P$",
        ],
        "The equal arms give a rough value first. It tells you where to look with the finer ratios.",
      ),
    ];
  },
  viva: [
    {
      ask: "On which principle does the post office box work?",
      say: "On the Wheatstone bridge. When no current flows through the galvanometer, $P/Q = R/S$.",
    },
    {
      ask: "Why is it called post office box?",
      say: "Post offices used it to find the resistance of telegraph lines, and so the place of a fault.",
    },
    {
      ask: "Why are the ratio arms 10, 100 and 1000 ohms?",
      say: "The box only has whole ohms. With $P/Q = 10$ or 100, $R$ gets 10 or 100 times $S$, and you read tenths and hundredths of an ohm.",
    },
    {
      ask: "Why do you press the battery key first?",
      say: "When a current starts, coils make a voltage of their own for a moment. The galvanometer should only see the steady current.",
    },
    {
      ask: "What is conductivity?",
      say: "One over the resistivity: $\\sigma = \\dfrac{l}{SA}$. Its unit is siemens per metre.",
    },
    {
      ask: "Do length and thickness change the conductivity?",
      say: "No, they change the resistance. The conductivity belongs to the metal and to its temperature.",
    },
    {
      ask: "Why are the coils in the box wound with a doubled wire?",
      say: "The current runs there and back beside itself. So the magnetic fields cancel, and the coil has almost no inductance.",
    },
    {
      ask: "Why must the current not flow for long?",
      say: "It warms the wire. The resistance of a metal grows with the temperature, so the reading would drift.",
    },
    {
      ask: "Why is the diameter the most important reading?",
      say: "It is squared in the formula, and it is small. So its error counts twice.",
    },
    {
      ask: "Can you swap the battery and the galvanometer?",
      say: "Yes, the condition of balance stays the same. Only the sensitivity changes.",
    },
    {
      ask: "Can you measure a very small resistance with it?",
      say: "Not well. Below about one ohm the leads and plugs count too much. For that there is the Kelvin double bridge.",
    },
  ],
};
export default lesson;
