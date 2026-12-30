import { arrow, box, line, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  battery,
  diode,
  electron,
  hole,
  junction,
  sign,
  tidy,
} from "./parts-diodes";

const names = [
  text(205, 28, "p", { part: "p" }),
  text(475, 28, "n", { part: "n" }),
];

/** The junction in a loop with a battery. Plus is left, or right with `back`. */
const biased = (half: number, back: boolean) => [
  junction(half),
  names,
  path("M70 165H30V350H200M480 350H650V165H610", { part: "battery" }),
  battery(200, 350, 280, "", { part: "battery", back }),
  text(340, 396, "V", { part: "battery" }),
];

const lesson: Lesson = {
  id: "pn-junction",
  course: "EEE 2187",
  title: "How a p-n junction works",
  topics: ["Operational principle of p-n junction"],
  asked:
    "In four of the ten finals, for 4 marks: describe the junction in forward and reverse bias, or say how a diode works. Every question about diodes builds on it.",
  recap: "write",
  stages: {
    before: {
      label:
        "A crystal whose left half is p type, full of holes, and whose right half is n type, full of free electrons.",
      draw: [
        junction(0),
        names,
        arrow(420, 213, 268, 213, {
          part: "cross",
          tone: "action",
          only: true,
        }),
        arrow(260, 117, 412, 117, { part: "cross", only: true }),
        hole(110, 330, { part: "holes" }),
        text(130, 330, "hole", { part: "holes", at: "start" }),
        electron(400, 330, { part: "electrons", tone: "action" }),
        text(420, 330, "free electron", {
          part: "electrons",
          tone: "action",
          at: "start",
        }),
      ],
    },
    rest: {
      label:
        "The junction without a battery. Around the border there is a layer without free carriers. It has minus ions on the p side and plus ions on the n side.",
      draw: [
        junction(42),
        names,
        text(340, 310, "depletion region", {
          part: "depletion",
          tone: "action",
        }),
        arrow(382, 350, 298, 350, { part: "field" }),
        text(340, 388, "field", { part: "field" }),
      ],
    },
    forward: {
      label:
        "Forward bias: the plus side of the battery is on the p side. The depletion region is thin, and holes and electrons cross it.",
      draw: [
        biased(30, false),
        path("M200 350H30V165H650V350H480", {
          part: "flow",
          only: true,
          moves: true,
        }),
        arrow(255, 117, 425, 117, { part: "cross", only: true }),
        arrow(425, 213, 255, 213, {
          part: "cross",
          tone: "action",
          only: true,
        }),
      ],
    },
    reverse: {
      label:
        "Reverse bias: the plus side of the battery is on the n side. The depletion region is wide. Only a few minority carriers cross it.",
      draw: [
        biased(95, true),
        arrow(150, 213, 450, 213, {
          part: "drift",
          tone: "action",
          only: true,
        }),
        arrow(530, 165, 230, 165, { part: "drift", only: true }),
      ],
    },
    light: {
      label:
        "A free electron falls from the conduction band into a hole of the valence band. Its energy comes out as light.",
      draw: [
        line(120, 90, 430, 90),
        text(450, 90, "conduction", { at: "start" }),
        line(120, 300, 430, 300),
        text(450, 300, "valence", { at: "start" }),
        electron(210, 78, { tone: "action" }),
        arrow(210, 92, 210, 288, { tone: "action" }),
        hole(210, 300, { tone: "action" }),
        path(
          "M240 195q10 -18 20 0t20 0t20 0t20 0t20 0t20 0l16 0m0 0l-13 -8m13 8l-13 8",
          { tone: "action" },
        ),
        text(400, 195, "light or heat", { tone: "action", at: "start" }),
      ],
    },
    symbol: {
      label:
        "Above, the junction with its p side and n side. Below, the symbol of a diode. The arrow is the p side, called the anode. The bar is the n side, called the cathode.",
      draw: [
        box(180, 40, 160, 100, "p", { part: "anode" }),
        box(340, 40, 160, 100, "n", { part: "cathode" }),
        line(80, 90, 180, 90),
        line(500, 90, 600, 90),
        diode(80, 230, 520),
        path("M80 230H600", { part: "flow", only: true, moves: true }),
        sign(100, 195, true, { part: "flow" }, 11),
        sign(580, 195, false, { part: "flow" }, 11),
        text(205, 300, "anode", { part: "anode" }),
        text(475, 300, "cathode", { part: "cathode" }),
        arrow(240, 360, 440, 360, { part: "flow", tone: "action" }),
        text(470, 360, "I", { part: "flow", tone: "action", at: "start" }),
      ],
    },
    compare: {
      head: ["", "Forward", "Reverse"],
      rows: [
        ["Plus on the", "p side", "n side"],
        ["Depletion region", "thinner", "wider"],
        ["Barrier", "lower", "higher"],
        ["Carriers", "majority, by diffusion", "minority, by drift"],
        ["Current", "big, in mA", "tiny, in nA or µA"],
      ],
    },
    write: {
      steps: [
        "Draw the junction, its ions and the depletion region",
        "Forward: plus on p, thinner region",
        "Above the barrier: a big current",
        "Reverse: plus on n, wider region",
        "Only $I_S$ is left, by minority carriers",
      ],
    },
  },
  scenes: [
    {
      id: "rest",
      title: "Where p meets n",
      lines: [
        {
          say: "Here is one crystal with two halves. The p side has many holes, and the n side has many free electrons.",
          cue: "before:holes,electrons,p,n",
        },
        {
          say: "Near the border, electrons wander over and fall into holes, and holes wander the other way. This spreading is called diffusion.",
          cue: "before:cross",
        },
        {
          say: "What stays behind are ions, and they can't move. They are positive on the n side, and negative on the p side.",
          cue: "rest:depletion",
        },
        {
          say: "So around the border there is a thin layer without free carriers. It is called the depletion region.",
          cue: "rest:depletion",
        },
        {
          say: "Its ions make an electric field, which pushes carriers back. This is the barrier. It is about zero point seven volts in silicon.",
          cue: "rest:depletion,field",
          formula:
            "\\text{Si: } 0.7\\text{ V} \\qquad \\text{Ge: } 0.3\\text{ V}",
        },
      ],
      stop: {
        question: "Why does the depletion region stop growing?",
        choices: [
          "All electrons of the n side are used up",
          "Its ions make a field that holds the majority carriers back",
          "The ions move back to where they came from",
          "The crystal is too cold for diffusion",
        ],
        answer: 1,
        because:
          "Each carrier that crosses leaves one more ion. The field grows until it stops the next ones.",
      },
    },
    {
      id: "forward",
      title: "Forward bias",
      lines: [
        {
          say: "Now connect a battery, with plus on the p side. This is called forward bias.",
          cue: "forward:battery",
          formula: "",
        },
        {
          say: "It pushes holes and electrons towards the junction. The depletion region gets thinner, and the barrier gets lower.",
          cue: "forward:holes,electrons,depletion",
          formula: "\\text{barrier} = 0.7\\text{ V} - V",
        },
        {
          say: "Once the battery beats the barrier, both kinds stream across. Now a big current flows.",
          cue: "forward:flow,cross,battery",
        },
        {
          say: "An electron that falls into a hole gives its energy away. In silicon that is heat. In an LED, made of another material, it is light.",
          cue: "light",
          formula: "",
        },
      ],
    },
    {
      id: "reverse",
      title: "Reverse bias",
      lines: [
        {
          say: "Turn the battery around, so that plus is on the n side. This is reverse bias.",
          cue: "reverse:battery",
        },
        {
          say: "It pulls holes and electrons away from the junction. The depletion region gets wider, and the barrier gets higher.",
          cue: "reverse:depletion,holes,electrons",
          formula: "\\text{barrier} = 0.7\\text{ V} + V",
        },
        {
          say: "The majority can't cross any more. But the field sweeps the few minority carriers over. This is called drift.",
          cue: "reverse:minority,drift",
        },
        {
          say: "They make the reverse saturation current. It is tiny: nanoamperes in silicon, and microamperes in germanium.",
          cue: "reverse:minority,drift",
          formula: "I_S",
        },
      ],
      stop: {
        question:
          "The reverse voltage grows from 5 V to 20 V. What happens to $I_S$?",
        say: "The reverse voltage grows from five to twenty volts. What happens to the reverse saturation current?",
        choices: [
          "It gets four times as big",
          "It falls to zero, because the region gets wider",
          "It turns around and gets big",
          "It hardly changes",
        ],
        answer: 3,
        because:
          "Minority carriers are made by heat, and not by the voltage. All that are made already cross. That is why it is called saturation. Only warmth makes it bigger.",
      },
    },
    {
      id: "symbol",
      title: "One way only",
      lines: [
        {
          say: "So a junction lets current through in one direction only. With two wires on it, we call it a diode.",
          cue: "symbol",
          formula: "",
        },
        {
          say: "In its symbol, the arrow is the p side, called the anode. The bar is the n side, called the cathode. Current flows with the arrow.",
          cue: "symbol:anode,cathode,flow",
        },
        {
          say: "This table is a full answer when you have to compare both directions.",
          cue: "compare",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Start with a drawing: p, n, the ions, and the depletion region between them.",
          cue: "write:1",
        },
        {
          say: "Then forward bias. Plus on p makes the region thinner.",
          cue: "write:2",
        },
        {
          say: "Above the barrier voltage, majority carriers cross, and the current is big.",
          cue: "write:3",
        },
        {
          say: "Then reverse bias. Plus on n makes the region wider.",
          cue: "write:4",
        },
        {
          say: "Only minority carriers cross now, so there is almost no current.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const volts = rand.of([4, 5, 9, 12]);
    const small = rand.of([0.2, 0.3, 0.5]);
    return [
      sort(
        rand,
        "Forward or reverse bias?",
        {
          Forward: [
            "Plus of the battery on the p side",
            "The depletion region gets thinner",
            "Majority carriers cross",
          ],
          Reverse: [
            "Plus of the battery on the n side",
            "The barrier gets higher",
            "Only minority carriers cross",
          ],
        },
        "Plus on p pushes the holes towards the junction. Plus on n pulls the electrons away from it.",
      ),
      order(
        rand,
        "How does the depletion region form? Put the steps in order.",
        [
          "p type and n type meet in one crystal",
          "Electrons and holes near the border diffuse across",
          "Ions that can’t move stay behind",
          "The field of the ions stops the diffusion",
        ],
        "It takes no battery. The region is there as soon as the crystal is made.",
      ),
      number(
        `The barrier of a silicon junction is 0.7 V. A battery of ${volts} V is connected in reverse. How high is the barrier now?`,
        volts + 0.7,
        "V",
        `In reverse the battery helps the barrier: $0.7 + ${volts} = ${tidy(volts + 0.7)}$ V.`,
      ),
      number(
        `The barrier of a silicon junction is 0.7 V. A forward voltage of ${small} V is put on it. How much of the barrier is left?`,
        0.7 - small,
        "V",
        `Forward voltage lowers the barrier: $0.7 - ${small} = ${tidy(0.7 - small)}$ V. So only a very small current flows yet.`,
      ),
      choice(
        rand,
        "What is inside the depletion region?",
        [
          "Fixed ions, and almost no free carriers",
          "Free electrons and holes in equal numbers",
          "Nothing at all, because it is a gap in the crystal",
          "Only free electrons that wait to cross",
        ],
        "The free carriers met and vanished. The donor and acceptor ions are part of the crystal, so they stay.",
      ),
      choice(
        rand,
        "A diode lights a lamp in a DC circuit. Which end of the diode is on the plus side?",
        [
          "The anode, which is its p side",
          "The cathode, which is its p side",
          "The anode, which is its n side",
          "The cathode, where the bar of the symbol is",
        ],
        "The lamp is on, so the diode is forward biased: plus on p. The p side is the anode, the arrow of the symbol.",
      ),
      choice(
        rand,
        "Where does the light of an LED come from?",
        [
          "Electrons fall into holes and give off their energy",
          "The big current makes the crystal glow, as in a lamp",
          "Ions of the depletion region hit each other",
          "The reverse voltage tears electrons out of their bonds",
        ],
        "In silicon the same energy becomes heat. Materials such as GaAsP give it off as light, and their gap sets the colour.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "A silicon p-n junction gets a battery with its plus side on p. Then the battery is turned around. Explain with a drawing for each case what happens to the depletion region and to the current.",
      guide: [
        [1, "Drawing for forward bias: plus on p, and a thin depletion region"],
        [
          1,
          "Holes and electrons are pushed to the junction, and above about 0.7 V the majority carriers cross: a big current",
        ],
        [1, "Drawing for reverse bias: plus on n, and a wide depletion region"],
        [
          1,
          "Majority carriers are pulled away. Only minority carriers drift across: $I_S$, tiny and almost constant",
        ],
      ],
      figure: {
        label:
          "The junction without a battery. Around the border there is a depletion region with minus ions on the p side and plus ions on the n side.",
        draw: [junction(42), names],
      },
    }),
    () => ({
      ask: "How does the depletion region of a p-n junction form, and why does it not grow over the whole crystal?",
      guide: [
        [
          1,
          "Electrons diffuse from n to p, and holes from p to n. Near the border they recombine",
        ],
        [
          1,
          "Ions stay behind, plus on the n side and minus on the p side, so a layer has no free carriers",
        ],
        [
          1,
          "The ions make an electric field against the diffusion. At about 0.7 V in silicon (0.3 V in germanium) it stops",
        ],
      ],
    }),
  ],
  past: {
    test: [],
    final: [
      "3332f71d-c9e8-4f09-abeb-b249dde4f9de",
      "478be432-aa91-492b-84e4-0c2f13103d16",
    ],
  },
};
export default lesson;
