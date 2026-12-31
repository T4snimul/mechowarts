import {
  arrow,
  circle,
  dot,
  graph,
  line,
  path,
  placeIn,
  text,
  type Draw,
  type Graph,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { MU, tidy, wave } from "./parts-eee1287-c";

/** A winding seen from the side: a box with slanted wires. */
const bobbin = (x: number, y: number, w: number, h: number, part: string) => [
  path(`M${x} ${y}h${w}v${h}h${-w}z`, { part }),
  path(
    Array.from(
      { length: Math.floor(h / 16) },
      (_, i) => `M${x} ${y + 14 + i * 16}l${w} -10`,
    ).join(""),
    { part, tone: "soft" },
  ),
];

/** A relay from the side, at rest or with current in its coil. */
const relay = (on: boolean): Draw => {
  const end = on ? 160 : 96;
  const left = on ? 149 : 158;
  return [
    path("M90 156h26v188h204v26H90z", { part: "yoke" }),
    path("M215 344V162h40v182", { part: "yoke" }),
    bobbin(180, 196, 110, 132, "coil"),
    path("M290 210H350M290 314H350", { part: "coil" }),
    text(364, 262, "coil", { part: "coil", at: "start" }),
    on
      ? [
          arrow(306, 210, 340, 210, { part: "coil", tone: "action" }),
          arrow(235, 90, 235, 146, { part: "pull", tone: "action" }),
          text(262, 108, "F", { part: "pull", tone: "action" }),
        ]
      : [],
    // The armature turns on the edge of the yoke.
    path(`M50 ${left}L103 150L480 ${end}`, { part: "arm", tone: "action" }),
    path(`M50 ${left + 8}L103 158L480 ${end + 8}`, {
      part: "arm",
      tone: "action",
    }),
    path(
      `M50 ${left + 8}V190l-10 8l20 16l-20 16l20 16l-20 16l20 16l-20 16l10 8V344H90`,
      { part: "spring" },
    ),
    line(103, 150, 103, 76, { part: "com" }),
    text(103, 46, "COM", { part: "com" }),
    dot(480, end + 4, { part: "arm", tone: "action" }),
    path("M480 95V76H590", { part: "nc" }),
    text(628, 76, "NC", { part: "nc" }),
    path("M480 169V190H590", { part: "no" }),
    text(628, 190, "NO", { part: "no" }),
  ];
};

/** The pull of an electromagnet at a gap in mm, with the same current. */
const pull = (gap: number) => 9 / (gap + 0.5) ** 2 / 4;
const frame: Graph = { at: [70, 45, 540, 300], x: [0, 3], y: [0, 9.5] };
const at = placeIn(frame);
const force: Draw = [
  graph({
    ...frame,
    xName: "gap",
    yName: "F",
    curves: [{ f: pull, part: "pull", tone: "action" }],
  }),
  dot(...at(2.4, pull(2.4)), { part: "open" }),
  text(at(2.4, 0)[0], at(0, pull(2.4))[1] - 34, "open: weak", { part: "open" }),
  dot(...at(0.05, pull(0.05)), { part: "closed", tone: "action" }),
  text(110, at(0, pull(0.05))[1] + 4, "closed: strong", {
    part: "closed",
    tone: "action",
    at: "start",
  }),
];

/** A float that pushes an iron core into a coil on alternating current. */
const tank: Draw = [
  path("M40 170V380H330V170", { part: "tank" }),
  path("M40 290q18 -10 36 0t36 0t36 0M222 290q18 -10 36 0t36 0t36 0", {
    part: "water",
    tone: "action",
  }),
  text(88, 336, "water", { part: "water", tone: "action" }),
  path("M148 262h74v44h-74z", { part: "float" }),
  line(185, 262, 185, 160, { part: "float" }),
  text(244, 226, "float", { part: "float", at: "start" }),
  path("M173 76h24v84h-24z", { part: "iron", fill: true }),
  bobbin(150, 24, 70, 100, "coil"),
  path("M220 34H560V160M560 230V330H420V244M420 180V114H220", {
    part: "circuit",
  }),
  wave([560, 160], [560, 230], { part: "circuit" }),
  circle(420, 212, 32, "A", { part: "circuit" }),
  text(136, 60, "coil", { part: "coil", at: "end" }),
];

const lesson: Lesson = {
  id: "relay-force",
  course: "EEE 1287",
  title: "Relays, and what magnetic force is used for",
  topics: ["Relays", "Applications of magnetic force"],
  asked:
    "Rarely: one final asked where a mechatronic system uses magnetic circuits, another how to measure the water level with one, each for 3 marks. No paper has asked for the relay itself.",
  recap: "write",
  stages: {
    off: {
      label:
        "A relay without current. A coil sits on an iron core. Above it an iron armature turns on the edge of the yoke. A spring keeps it up, so it touches the contact NC.",
      draw: relay(false),
    },
    on: {
      label:
        "The same relay with current in its coil. The core has pulled the armature down, and now it touches the contact NO.",
      draw: relay(true),
    },
    force: {
      label:
        "The pull against the gap, with the same current. With an open gap it is weak. As the gap closes, it rises steeply.",
      draw: force,
    },
    uses: {
      head: ["Device", "The field"],
      rows: [
        ["Motor", "turns a shaft"],
        ["Loudspeaker", "moves a cone"],
        ["Relay", "closes contacts"],
        ["Solenoid valve", "opens a valve"],
        ["Lifting magnet", "holds steel"],
        ["Sensor", "finds a position"],
      ],
    },
    tank: {
      label:
        "A water tank with a float. The float carries an iron rod that reaches into a coil above the tank. The coil is in series with an ammeter and an alternating source.",
      draw: tank,
    },
    write: {
      steps: [
        "Relay: a small current in a coil moves contacts for a big one",
        "At rest COM touches NC. With current it touches NO",
        "Pull at one pole face: $F = \\dfrac{B^2A}{2\\mu_0}$. On a wire: $F = BIl$",
        "Uses: relay, valve, motor, loudspeaker, lifting magnet, sensor",
        "Level: float, iron in the coil, $\\mathcal{R}$ falls, $L$ rises, AC current falls",
      ],
    },
  },
  scenes: [
    {
      id: "relay",
      title: "A switch that a coil moves",
      lines: [
        {
          say: "A control circuit works with a small current. A pump needs ten amperes. A relay stands between them: a switch that is moved by a coil.",
          cue: "off:coil,nc,no,arm",
        },
        {
          say: "At rest, a spring holds the armature up. The common contact touches N C: normally closed.",
          cue: "off:spring,arm,com,nc",
        },
        {
          say: "Now send a current through the coil. The core becomes a magnet, and pulls the armature down against the spring.",
          cue: "on:coil,pull,arm",
        },
        {
          say: "The common contact leaves N C, and touches N O: normally open. The pump runs.",
          cue: "on:com,arm,no",
        },
        {
          say: "Switch the current off, and the spring brings it back. For this the core has to be soft iron, that keeps no field.",
          cue: "off:spring,yoke",
        },
        {
          say: "Between the coil and the contacts there is no wire, only a field. So the small circuit is safe from the big one.",
          cue: "on:coil,no,com",
        },
      ],
      stop: {
        question:
          "A lamp has to go on when the power of the coil fails. Between which contacts do you put it?",
        choices: ["COM and NO", "NC and NO", "COM and NC", "Across the coil"],
        answer: 2,
        because:
          "Without current the spring keeps COM on NC. So the lamp gets its supply just when the coil has none.",
      },
    },
    {
      id: "force",
      title: "How strong is the pull",
      lines: [
        {
          say: "Two pieces of iron with flux between them want to come together. The force grows with the square of B.",
          cue: "on:pull,arm,yoke",
          formula: "F=\\dfrac{B^2A}{2\\mu_0}",
        },
        {
          say: "Take half a tesla on four square centimetres. That gives forty newtons, enough to hold four kilograms.",
          cue: "on:pull,arm",
          formula:
            "\\dfrac{0.5^2\\times4\\times10^{-4}}{2\\times4\\pi\\times10^{-7}}\\approx40\\text{ N}",
        },
        {
          say: "The gap decides nearly everything. When it is open, its reluctance is big, so the flux is small and the pull is weak.",
          cue: "force:open,pull",
          formula: "",
        },
        {
          say: "As it closes, the pull rises steeply. So a relay needs less current to stay closed than it needed to close.",
          cue: "force:closed,pull",
        },
        {
          say: "There is a second kind of force: the one on a wire in a field. It turns motors and moves loudspeakers.",
          cue: "uses:2",
          formula: "F=BIl",
        },
      ],
      stop: {
        question:
          "$B$ in the gap of an electromagnet doubles. What happens to its pull?",
        say: "B in the gap of an electromagnet doubles. What happens to its pull?",
        choices: [
          "It doubles",
          "It becomes four times as big",
          "It is halved",
          "It stays the same",
        ],
        answer: 1,
        because: "$F$ goes with $B^2$, and $2^2 = 4$.",
      },
    },
    {
      id: "uses",
      title: "Where it is used",
      lines: [
        {
          say: "A mechatronic system is full of it. Actuators use the force to move something.",
          cue: "uses:5",
          formula: "",
        },
        {
          say: "And sensors use it the other way round. Something moves, and the magnetic circuit changes.",
          cue: "uses:6",
        },
      ],
    },
    {
      id: "level",
      title: "Measure a water level",
      lines: [
        {
          say: "Here is one that an exam asked for. A float swims on the water and carries an iron rod.",
          cue: "tank:water,float,iron",
        },
        {
          say: "The water rises, and the rod goes deeper into the coil. Iron replaces air, so the reluctance falls.",
          cue: "tank:iron,coil",
          formula: "\\mathcal{R}=\\dfrac{l}{\\mu A}",
        },
        {
          say: "With less reluctance, the same coil has more inductance.",
          cue: "tank:coil,iron",
          formula: "L=\\dfrac{N^2}{\\mathcal{R}}",
        },
        {
          say: "More inductance lets less alternating current through. So the meter falls when the water rises, and you can mark its scale in metres.",
          cue: "tank:circuit,water",
          formula: "I\\approx\\dfrac{V}{\\omega L}",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw the relay: coil, core, armature, spring and contacts.",
          cue: "write:1",
        },
        { say: "Say what happens with current, and without.", cue: "write:2" },
        { say: "Give the force, and the devices that use it.", cue: "write:4" },
        {
          say: "For the water level, follow the chain from the float to the meter.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const b = rand.of([0.4, 0.6, 0.8, 1]);
    const area = rand.of([2, 5, 6]);
    const f = (b ** 2 * area * 1e-4) / (2 * MU);
    const now = rand.of([12, 20, 45]);
    const times = rand.of([2, 3, 1.5]);
    const field = rand.of([0.3, 0.5, 0.8]);
    const amps = rand.of([4, 10, 15]);
    const long = rand.of([0.1, 0.2, 0.25]);
    const turnsOf = rand.of([200, 400, 500]);
    const rel = rand.of([800000, 500000, 1000000]);
    return [
      number(
        `An electromagnet has $B = ${b}$ T on a pole face of ${area} cm². How big is its pull, in N?`,
        f,
        "N",
        `$F = \\dfrac{B^2A}{2\\mu_0} = \\dfrac{${b}^2 \\times ${area} \\times 10^{-4}}{2 \\times 4\\pi \\times 10^{-7}} = ${tidy(f, 1)}$ N.`,
      ),
      number(
        `A lifting magnet pulls with ${now} N. Then its $B$ becomes ${times} times as big. How big is the pull now, in N?`,
        now * times ** 2,
        "N",
        `The pull goes with $B^2$: $${now} \\times ${times}^2 = ${tidy(now * times ** 2)}$ N.`,
      ),
      number(
        `A straight wire of ${long} m carries ${amps} A across a field of ${field} T, at a right angle. How big is the force on it, in N?`,
        field * amps * long,
        "N",
        `$F = BIl = ${field} \\times ${amps} \\times ${long} = ${tidy(field * amps * long, 3)}$ N.`,
      ),
      number(
        `The coil of a level sensor has ${turnsOf} turns, and its magnetic circuit has a reluctance of ${rel} A/Wb. How big is its inductance, in mH?`,
        (turnsOf ** 2 / rel) * 1000,
        "mH",
        `$L = \\dfrac{N^2}{\\mathcal{R}} = \\dfrac{${turnsOf}^2}{${rel}} = ${tidy((turnsOf ** 2 / rel) * 1000)}$ mH.`,
      ),
      order(
        rand,
        "A relay switches a pump on. Put what happens in order.",
        [
          "A small current flows in the coil",
          "The core becomes a magnet",
          "The armature moves against the spring",
          "COM touches NO",
          "The big current flows to the pump",
        ],
        "Electric, then magnetic, then a movement, and then electric again.",
      ),
      sort(
        rand,
        "Actuator or sensor?",
        {
          Actuator: ["Solenoid valve", "Lifting magnet", "Loudspeaker"],
          Sensor: [
            "Float with an iron rod in a coil",
            "Inductive proximity switch",
          ],
        },
        "An actuator turns a current into a movement. A sensor turns a position into a signal.",
      ),
      choice(
        rand,
        "Why is the core of a relay made of soft iron?",
        [
          "It loses its field when the current stops",
          "It keeps its field when the current stops",
          "It conducts the current to the contacts",
          "It is soft enough for the armature to bend",
        ],
        "A hard material would keep the armature down after switching off. Soft iron has a small remanence and is easy to demagnetize.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Explain, with a sketch, how a magnetic circuit can measure the water level in a tank.",
      guide: [
        [
          1,
          "Sketch: a float with an iron rod, the coil above it, an AC source and a meter",
        ],
        [
          1,
          "When the water rises, the rod goes deeper into the coil. The reluctance falls, and $L = \\dfrac{N^2}{\\mathcal{R}}$ rises",
        ],
        [
          1,
          "The AC current $I \\approx \\dfrac{V}{\\omega L}$ falls. So the meter can be marked with the level",
        ],
      ],
      figure: { label: "A float moves iron in a coil.", draw: tank },
    }),
    () => ({
      ask: "Draw an electromagnetic relay and explain how it works. Name four other uses of magnetic force in mechatronic systems.",
      guide: [
        [
          1,
          "Sketch: coil on a core of soft iron, yoke, armature, spring, and the contacts COM, NC and NO",
        ],
        [
          1,
          "With current, the core pulls the armature, and COM goes from NC to NO. Without it, the spring brings it back",
        ],
        [
          1,
          "A small current controls a big one, and both circuits are separated",
        ],
        [
          1,
          "Four uses, such as a solenoid valve, a motor, a loudspeaker, a lifting magnet or a brake",
        ],
      ],
      figure: { label: "A relay at rest.", draw: relay(false) },
    }),
  ],
  past: {
    test: [],
    final: [
      "fab536e0-fee7-44dc-9eae-f12cdbc83aab",
      "512bf9cd-364f-47fa-a45c-132a3792d421",
    ],
  },
};
export default lesson;
