import { arrow, box, dot, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { tidy } from "./parts";

/** The machine from the side: its rotor between two halves of the stator. */
const machine = (y: number): Draw => [
  box(430, y - 125, 200, 50, "stator", { part: "stator" }),
  box(430, y + 75, 200, 50, [], { part: "stator" }),
  box(430, y - 60, 200, 120, "rotor", { part: "rotor", tone: "action" }),
  path(`M630 ${y - 14}h34v28h-34`, { part: "shaft" }),
];

/** Two slip rings on the shaft, a brush on top and one below, with wires. */
const rings = (y: number): Draw => [
  path(
    `M300 ${y - 34}h22v68h-22zM352 ${y - 34}h22v68h-22z` +
      `M322 ${y - 14}h30M322 ${y + 14}h30M374 ${y - 14}h56M374 ${y + 14}h56`,
    { part: "rings", tone: "action" },
  ),
  path(`M302 ${y - 38}v-20h18v20zM354 ${y + 38}v20h18v-20z`, {
    part: "rings",
  }),
];

const brushless: Draw = [
  // What turns with the shaft is teal.
  path("M20 165H120V265H20zM20 215H120", { part: "pilot", tone: "action" }),
  text(70, 190, "N", { part: "pilot", tone: "action" }),
  text(70, 240, "S", { part: "pilot", tone: "action" }),
  path("M20 120H120V150H20zM20 280H120V310H20z", { part: "pilot" }),
  text(70, 346, "pilot", { part: "pilot" }),
  path("M50 120V40H86M74 32L86 40L74 48", { part: "pilot regulator" }),
  box(90, 10, 190, 58, "regulator", { part: "regulator" }),
  arrow(252, 68, 252, 100, { part: "regulator field" }),
  box(182, 104, 140, 46, "field", { part: "field" }),
  box(182, 280, 140, 30, [], { part: "field" }),
  box(182, 165, 140, 100, "coils", { part: "armature", tone: "action" }),
  text(252, 346, "AC exciter", { part: "field armature" }),
  path("M120 201H182M120 229H182", { part: "shaft", tone: "action" }),
  path("M322 201H364M322 229H364M434 201H470M434 229H470", {
    part: "diodes",
    tone: "action",
  }),
  path("M364 165H434V265H364z", { part: "diodes", tone: "action" }),
  path("M372 215H386M412 215H426M386 197V233L412 215zM412 197V233", {
    part: "diodes",
    tone: "action",
  }),
  text(399, 346, "diodes", { part: "diodes" }),
  box(470, 90, 180, 60, "stator", { part: "stator" }),
  box(470, 280, 180, 60, [], { part: "stator" }),
  box(470, 165, 180, 100, "rotor", { part: "rotor", tone: "action" }),
  path("M256 252H640", { part: "flow", only: true, moves: true }),
];

const lesson: Lesson = {
  id: "excitation-systems",
  course: "EEE 2287",
  title: "Excitation: feeding the field of a synchronous machine",
  topics: ["Excitation systems"],
  before: { topics: ["Synchronous motor types and operation"] },
  asked:
    "No paper in our bank asked for these systems so far. They are in the syllabus, so know the three systems with a sketch, and compare them, for 3 or 4 marks.",
  recap: "write",
  stages: {
    brushless: {
      label:
        "A brushless system on one shaft. A pilot exciter with a permanent magnet feeds the regulator, and the regulator feeds the still field of the AC exciter. The coils of the AC exciter turn, and send their current through turning diodes to the rotor of the machine.",
      draw: brushless,
    },
    feed: {
      label:
        "A machine from the side. A source of direct current is joined by two brushes and two slip rings to the coil of its rotor.",
      draw: [
        machine(240),
        rings(240),
        path("M300 226H264V254H300", { part: "shaft" }),
        box(60, 185, 130, 110, ["DC", "source"], { part: "source" }),
        path("M125 185V150H311V182M125 295V330H363V298", { part: "source" }),
        text(330, 112, "slip rings", { part: "rings", tone: "action" }),
        path("M125 185V150H311V182M330 226H430", {
          part: "flow",
          only: true,
          moves: true,
        }),
      ],
    },
    dc: {
      label:
        "A DC generator on the same shaft as the machine. Its commutator sends direct current over two slip rings to the rotor. A regulator sets the field of the small generator.",
      draw: [
        machine(240),
        rings(240),
        box(20, 190, 170, 100, ["DC", "generator"], {
          part: "exciter",
          tone: "action",
        }),
        path("M190 226H206M190 254H206M240 226H300M240 254H300", {
          part: "shaft",
        }),
        path("M206 206H240V274H206zM206 223H240M206 240H240M206 257H240", {
          part: "commutator",
          tone: "action",
        }),
        path("M214 202V184H232V202zM214 278V296H232V278z", {
          part: "commutator",
        }),
        path("M223 184V150H311V182M223 296V330H363V298", { part: "rings" }),
        text(330, 112, "slip rings", { part: "rings", tone: "action" }),
        text(214, 366, "commutator", { part: "commutator", tone: "action" }),
        box(20, 50, 170, 60, "regulator", { part: "regulator" }),
        arrow(105, 110, 105, 186, { part: "regulator" }),
      ],
    },
    static: {
      label:
        "A transformer takes power from the output of the machine. A thyristor rectifier turns it into direct current, and slip rings lead it to the rotor. A regulator controls the thyristors.",
      draw: [
        machine(250),
        rings(250),
        path("M300 236H270V264H300", { part: "shaft" }),
        path("M530 125V36", { part: "stator output" }),
        arrow(530, 36, 660, 36, { part: "stator output" }),
        text(600, 74, "grid", { part: "stator output" }),
        dot(530, 36, { part: "output" }),
        path("M530 36H115V72", { part: "output" }),
        arrow(115, 52, 115, 76, { part: "output" }),
        box(20, 80, 190, 60, "transformer", { part: "transformer" }),
        arrow(115, 140, 115, 186, { part: "transformer" }),
        box(20, 190, 190, 90, ["thyristor", "rectifier"], {
          part: "rectifier",
          tone: "action",
        }),
        path("M210 215H236V170H311V192M210 255H236V340H363V308", {
          part: "rectifier rings",
        }),
        text(330, 132, "slip rings", { part: "rings", tone: "action" }),
        box(20, 330, 190, 60, "regulator", { part: "regulator" }),
        arrow(115, 330, 115, 284, { part: "regulator" }),
      ],
    },
    compare: {
      head: ["System", "Good", "Bad"],
      rows: [
        ["DC exciter", "Needs no grid", "Commutator wears"],
        ["Static", "Very fast", "Slip rings, help at the start"],
        ["Brushless", "Little upkeep", "Slower, diodes hard to check"],
      ],
    },
    write: {
      steps: [
        "Poles must stay N and S: direct current",
        "DC exciter: commutator, slip rings",
        "Static: transformer, thyristors, slip rings",
        "Brushless: AC exciter, turning diodes",
        "Regulator: holds the output voltage",
      ],
    },
  },
  scenes: [
    {
      id: "need",
      title: "A current for the rotor",
      lines: [
        {
          say: "In a synchronous machine, the north pole of the rotor has to stay a north pole. So the coil of the rotor needs direct current.",
          cue: "feed:rotor",
        },
        {
          say: "The excitation system makes this current and controls it. It takes only about one percent of the power of the machine.",
          cue: "feed:source",
          formula: "I_f = \\dfrac{V_f}{R_f}",
        },
        {
          say: "But the rotor turns. So carbon brushes slide on two slip rings, and lead the current in. They wear, and make dust.",
          cue: "feed:rings,flow,source",
        },
      ],
    },
    {
      id: "dc",
      title: "The DC exciter",
      lines: [
        {
          say: "The oldest way is a small DC generator on the same shaft. We call it the exciter.",
          cue: "dc:exciter",
        },
        {
          say: "Its current leaves over the commutator, and the slip rings lead it to the rotor.",
          cue: "dc:commutator,rings,rotor",
        },
        {
          say: "A regulator watches the output voltage. When it falls, the regulator makes the field of the exciter stronger.",
          cue: "dc:regulator,exciter",
        },
        {
          say: "But a commutator sparks and wears, and can't carry a very big current. You find this only in old plants.",
          cue: "dc:commutator",
        },
      ],
    },
    {
      id: "static",
      title: "Static excitation",
      lines: [
        {
          say: "Static means that no part of the exciter turns. A transformer takes a little power from the output.",
          cue: "static:output,transformer,stator",
        },
        {
          say: "Thyristors make direct current of it. A thyristor is a diode that waits for a signal. The later the signal, the lower the voltage.",
          cue: "static:rectifier",
        },
        {
          say: "The regulator only shifts this signal. So the field voltage changes in milliseconds. Big generators need that.",
          cue: "static:regulator,rectifier",
        },
        {
          say: "But it still needs slip rings. And a generator has no output before it has a field, so a battery gives the first current.",
          cue: "static:rings,output",
        },
      ],
      stop: {
        question: "Why does a static system react faster than a DC exciter?",
        choices: [
          "Its slip rings turn faster",
          "Thyristors act at once, without a second machine in between",
          "Its transformer gives a higher voltage",
          "Its battery always helps",
        ],
        answer: 1,
        because:
          "In a DC exciter, the field of the small generator has to change first, and its coils make that slow. The battery is only there for the start.",
      },
    },
    {
      id: "brushless",
      title: "Without brushes",
      lines: [
        {
          say: "How do we get rid of the brushes? We make the current on the shaft itself.",
          cue: "brushless:armature,diodes,rotor,shaft",
        },
        {
          say: "The AC exciter is an alternator turned inside out. Its field stands still, and its coils turn with the shaft.",
          cue: "brushless:field,armature",
        },
        {
          say: "Diodes on the shaft turn its current into direct current. This goes straight into the rotor, and nothing slides.",
          cue: "brushless:diodes,rotor,armature,flow",
        },
        {
          say: "The regulator feeds only the still field. Its power comes from the pilot exciter, a small alternator with a permanent magnet.",
          cue: "brushless:pilot,regulator,field",
        },
        {
          say: "No dust and no sparks: that is good for a gas plant. But it reacts more slowly, and turning diodes are hard to check.",
          cue: "compare:3",
        },
      ],
      stop: {
        question: "Which part of a brushless system stands still?",
        choices: [
          "The coils of the AC exciter",
          "The diodes",
          "The field of the AC exciter",
          "The field of the main machine",
        ],
        answer: 2,
        because:
          "Its field stands still, so the regulator can feed it with fixed wires. The coils, the diodes and the main field all turn together, so nothing has to slide between them.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Say first why the rotor needs direct current, and what an excitation system is.",
          cue: "write:1",
        },
        {
          say: "Then sketch each system with its regulator, and follow the current to the rotor.",
          cue: "write:5",
        },
        {
          say: "End with the comparison: one good and one bad side of each.",
          cue: "compare",
        },
      ],
    },
  ],
  practice: (rand) => {
    const volts = rand.of([250, 300, 400, 500]);
    const amps = rand.of([800, 1000, 1200]);
    const size = rand.of([20, 40, 50]);
    const [across, ohms] = rand.of([
      [122, 0.4],
      [202, 0.5],
      [242, 0.6],
      [242, 0.8],
    ]);
    const poles = rand.of([6, 8, 10, 12]);
    const speed = rand.of([1000, 1500, 3000]);
    return [
      sort(
        rand,
        "Which excitation system has this part?",
        {
          "DC exciter": ["A commutator on the shaft"],
          Static: [
            "A transformer on the output",
            "Thyristors that stand beside the machine",
          ],
          Brushless: [
            "Diodes that turn with the shaft",
            "An alternator with turning coils",
          ],
        },
        "Ask where the direct current is made: in a commutator, in still thyristors, or in diodes on the shaft.",
      ),
      order(
        rand,
        "Follow the power in a brushless system, from its first source to the field of the machine.",
        [
          "Pilot exciter with a permanent magnet",
          "Regulator",
          "Still field of the AC exciter",
          "Turning coils of the AC exciter",
          "Diodes on the shaft",
          "Field of the main machine",
        ],
        "From the still field to the turning coils, the energy goes through the magnetic field in the air gap. That is why no brush is needed.",
      ),
      number(
        `The field of a generator takes ${amps} A at ${volts} V. The generator gives ${size} MW. How many percent of its output is the field power?`,
        (volts * amps * 100) / (size * 1e6),
        "%",
        `$${volts} \\times ${amps} = ${(volts * amps) / 1000}$ kW, and $${(volts * amps) / 1000}/${size * 1000} = ${tidy((volts * amps * 100) / (size * 1e6), 2)}$%. A small current controls a very big machine.`,
      ),
      number(
        `An exciter gives ${across} V. The two brushes together take 2 V, and the coil of the rotor has ${ohms} Ω. How big is the field current?`,
        (across - 2) / ohms,
        "A",
        `$I_f = (${across} - 2)/${ohms} = ${tidy((across - 2) / ohms)}$ A. It is direct current, so only the resistance counts.`,
      ),
      number(
        `The AC exciter of a brushless system has ${poles} poles and turns at ${speed} rpm. Which frequency do its coils give to the diodes?`,
        (poles * speed) / 120,
        "Hz",
        `$f = PN/120 = ${poles} \\times ${speed}/120 = ${tidy((poles * speed) / 120)}$ Hz. It may be higher than 50 Hz, because the diodes make direct current of it anyway.`,
      ),
      choice(
        rand,
        "A synchronous motor drives a pump in a gas plant, where the smallest spark is a danger. Which excitation do you choose?",
        [
          "Brushless, because no contact slides",
          "Static, because no part of it turns",
          "A DC exciter, because it needs no grid",
          "Static, because its brushes carry little current",
        ],
        "Static excitation still has brushes on the slip rings of the rotor, and they can spark. Only the brushless system has no sliding contact at all.",
      ),
      choice(
        rand,
        "A generator with static excitation is at full speed, but it gives no voltage. What is missing?",
        [
          "A first field current, for example from a battery",
          "A higher speed, so that the thyristors can work",
          "A pilot exciter with diodes on the shaft",
          "A load, because the transformer needs its current",
        ],
        "The transformer takes its power from the output. Without a field there is no output, and without an output there is no field. The battery breaks this circle.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Explain brushless excitation of a synchronous machine with a sketch. Name one advantage and one disadvantage.",
      guide: [
        [
          1,
          "Sketch: pilot exciter, regulator, AC exciter, diodes and rotor, with the shaft",
        ],
        [
          1,
          "AC exciter: its field stands still, and its armature turns with the shaft",
        ],
        [
          1,
          "Diodes on the shaft make direct current, and it goes straight to the main field",
        ],
        [
          1,
          "Good: no brushes, so no dust, no sparks and little upkeep. Bad: slower than static, or the diodes are hard to check",
        ],
      ],
      figure: {
        label:
          "A brushless system: pilot exciter, regulator, AC exciter, diodes and rotor.",
        draw: brushless,
      },
    }),
    () => ({
      ask: "Why does the field of a synchronous machine need direct current? Describe static excitation, and compare it with a DC exciter.",
      guide: [
        [
          1,
          "The poles must keep their direction, so that the rotor locks with the rotating field of the stator",
        ],
        [
          1,
          "Static: a transformer on the output, a thyristor rectifier, then slip rings and brushes",
        ],
        [
          0.5,
          "The regulator shifts the signal of the thyristors, and so it sets the field current",
        ],
        [0.5, "A generator needs a battery for the first field current"],
        [
          1,
          "DC exciter: a generator with a commutator on the shaft. It is slower and wears more, but it needs no other source",
        ],
      ],
    }),
  ],
  past: { test: [], final: [] },
};
export default lesson;
