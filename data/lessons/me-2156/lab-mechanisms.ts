import { arrow, box, circle, dot, line, path, text } from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { spring } from "../me-2155/parts-dynamics";
import { shape, surface, toward, turn } from "../me-2155/parts-statics";
import { gear, geneva, load, sliderCrank } from "./parts-lab-me";

/** A saw tooth wheel. Its steep sides stop it from turning with the clock. */
const teeth = 14;
const ratchet = Array.from({ length: teeth }, (_, i) => [
  toward(240, 210, 90 + (i * 360) / teeth, 100),
  toward(240, 210, 90 + (i * 360) / teeth, 126),
]).flat();

const lesson: Lesson = {
  id: "lab-mechanisms",
  course: "ME 2156",
  title: "Mechanisms and joints: what they do and where",
  topics: ["Study of mechanisms and joints"],
  asked:
    "The first experiment of the manual, with eleven mechanisms. The report wants a description, the function and the uses of each one, and most viva questions of earlier series are about them.",
  recap: "board",
  stages: {
    slider: {
      label:
        "A slider crank. The crank turns, the rod joins it to a block, and the block slides between two guides.",
      draw: [
        sliderCrank([146, 210], 104, 330, 52),
        text(140, 262, "crank", { part: "crank", tone: "action" }),
        text(360, 116, "rod", { part: "rod" }),
        text(520, 288, "slider", { part: "slider" }),
        arrow(572, 210, 660, 210, { part: "slider", tone: "action" }),
      ],
    },
    yoke: {
      label:
        "A Scotch yoke. A pin on the wheel runs in an upright slot. The slot belongs to a bar, and the bar slides left and right.",
      draw: [
        circle(330, 210, 110, [], { part: "wheel" }),
        dot(330, 210, { part: "wheel" }),
        line(330, 210, ...toward(330, 210, 40, 84), {
          part: "wheel pin",
          tone: "action",
        }),
        path("M370 100h50v220h-50zM383 122h24v176h-24z", { part: "slot" }),
        circle(394.3, 156, 10, [], { part: "pin", tone: "action" }),
        path("M370 196H90V224H370M420 196H610V224H420", { part: "slot bar" }),
        box(120, 176, 60, 20, [], { part: "guide" }),
        box(120, 224, 60, 20, [], { part: "guide" }),
        box(500, 176, 60, 20, [], { part: "guide" }),
        box(500, 224, 60, 20, [], { part: "guide" }),
        arrow(618, 210, 672, 210, { part: "bar", tone: "action" }),
        text(480, 90, "slot", { part: "slot" }),
        text(250, 346, "wheel", { part: "wheel" }),
        text(150, 146, "bar", { part: "bar slot" }),
      ],
    },
    cam: {
      label:
        "A cam below a rod with a roller. The cam is round with a nose on one side. When the nose comes up, it lifts the rod.",
      draw: [
        path(
          "M259.9 292.3A70 70 0 1 0 400.1 292.3L377.8 211.8A50 50 0 0 0 282.2 211.8Z",
          { part: "cam", tone: "action" },
        ),
        dot(330, 290, { part: "cam" }),
        circle(330, 156, 20, [], { part: "follower" }),
        box(318, 20, 24, 116, [], { part: "follower" }),
        surface(300, 40, 300, 106, { part: "guide" }),
        surface(360, 106, 360, 40, { part: "guide" }),
        turn(330, 290, 96, 330, 385, { part: "cam", tone: "action" }),
        text(190, 300, "cam", { part: "cam", tone: "action" }),
        text(460, 156, "follower", { part: "follower" }),
        arrow(420, 110, 420, 30, { part: "follower", tone: "action" }),
      ],
    },
    ratchet: {
      label:
        "A wheel with slanted teeth and a drum. A load hangs on the right of the drum. The pawl lies in a tooth and stops the wheel from turning back.",
      draw: [
        shape(ratchet, { part: "wheel" }),
        circle(240, 210, 44, [], { part: "drum" }),
        dot(240, 210, { part: "drum" }),
        load(284, 210, 140, { part: "load" }),
        path("M243 107V88L262 82L418 42L424 60Z", {
          part: "pawl",
          tone: "action",
        }),
        circle(421, 51, 9, [], { part: "pawl", tone: "action" }),
        spring(
          340,
          4,
          340,
          62,
          { part: "pawl" },
          { turns: 3, wide: 9, lead: 6 },
        ),
        surface(376, 4, 304, 4, { part: "pawl" }),
        turn(240, 210, 154, 150, 215, { part: "free", tone: "action" }),
        text(490, 62, "pawl", { part: "pawl", tone: "action" }),
        text(470, 220, "steep side", { part: "wheel" }),
        text(400, 374, "load", { part: "load" }),
        text(70, 330, "free", { part: "free", tone: "action" }),
      ],
    },
    geneva: {
      label:
        "A Geneva drive with four slots. A pin on the crank wheel enters a slot, turns the slotted wheel by a quarter, and leaves it.",
      draw: [
        geneva([220, 200], 230, 4, 14),
        turn(450, 200, 120, 310, 385, { part: "pin", tone: "action" }),
        text(450, 34, "pin", { part: "pin", tone: "action" }),
        text(220, 390, "Geneva wheel", { part: "wheel" }),
        text(560, 340, "crank", { part: "pin lock" }),
      ],
    },
    shafts: {
      head: ["Mechanism", "Its two shafts"],
      rows: [
        ["Chain and sprocket", "parallel, far apart"],
        ["Bevel gear", "meet, often at 90°"],
        ["Worm gear", "cross at 90°, never meet"],
        ["Universal joint", "meet at an angle that changes"],
      ],
    },
    worm: {
      label:
        "A worm gear. The worm looks like a screw and lies across the top of a toothed wheel.",
      draw: [
        gear(320, 278, 106, 30, { part: "wheel" }),
        circle(320, 278, 24, [], { part: "wheel" }),
        path(
          "M190 118H450V168H190ZM110 130H190M110 156H190M450 130H550M450 156H550",
          {
            part: "worm",
            tone: "action",
          },
        ),
        path(
          "M212 168L224 118M236 168L248 118M260 168L272 118M284 168L296 118M308 168L320 118M332 168L344 118M356 168L368 118M380 168L392 118M404 168L416 118M428 168L440 118",
          { part: "worm", tone: "action" },
        ),
        text(320, 78, "worm", { part: "worm", tone: "action" }),
        text(500, 300, "wheel", { part: "wheel" }),
        turn(320, 278, 66, 130, 50, { part: "wheel" }),
      ],
    },
    gyro: {
      label:
        "A gyroscope. A heavy disc spins on its axis inside two rings, so the frame can tilt and the axis stays as it was.",
      draw: [
        circle(320, 200, 160, [], { part: "rings" }),
        path("M320 40V14M320 360V386M160 200H198M442 200H480", {
          part: "rings",
        }),
        path("M198 200A122 107 0 1 0 442 200A122 107 0 1 0 198 200Z", {
          part: "rings",
        }),
        line(320, 93, 320, 307, { part: "axis", tone: "action" }),
        path("M240 200A80 39 0 1 0 400 200A80 39 0 1 0 240 200Z", {
          part: "disc",
          tone: "action",
        }),
        text(560, 90, "rings", { part: "rings" }),
        text(570, 290, "disc", { part: "disc", tone: "action" }),
        text(334, 130, "axis", { part: "axis", tone: "action", at: "start" }),
        line(398, 212, 530, 276, { part: "disc", tone: "action" }),
      ],
    },
    board: {
      points: [
        "Say three things: what goes in, what comes out, one use",
        "**Back and forth:** slider crank, yoke, cam, quick return",
        "**One way:** ratchet. **Step by step:** Geneva",
        "**Shaft to shaft:** chain, bevel, worm, universal joint",
        "**Keeps its direction:** gyroscope",
      ],
    },
  },
  scenes: [
    {
      id: "slide",
      title: "From turning to sliding",
      lines: [
        {
          say: "Motors turn. But a pump or a saw has to go back and forth. So many mechanisms only change the kind of motion.",
          cue: "slider:crank,slider",
        },
        {
          say: "The slider crank does it with a crank, a rod and a block in a guide. An engine uses it the other way: the piston turns the shaft.",
          cue: "slider:crank,rod,slider",
        },
        {
          say: "The Scotch yoke has no rod. The pin of the wheel runs in a slot, and the whole bar moves with it. You find it in valve drives.",
          cue: "yoke:pin,slot,bar",
        },
        {
          say: "A cam is a wheel that isn't round. Its follower rides on the edge, so the shape of the cam decides the motion.",
          cue: "cam:cam,follower",
        },
        {
          say: "That is how an engine opens each valve at the right moment, and keeps it closed for the rest of the turn.",
          cue: "cam:follower",
        },
      ],
    },
    {
      id: "steps",
      title: "One way, and step by step",
      lines: [
        {
          say: "A ratchet lets a wheel turn one way only. The pawl slides over the slanted side of each tooth.",
          cue: "ratchet:free,wheel,pawl",
        },
        {
          say: "Backwards, the steep side runs into the pawl and stops. So a hoist holds its load when you let go of the handle.",
          cue: "ratchet:pawl,load,drum",
        },
        {
          say: "A Geneva drive makes steps out of a steady turn. The pin enters a slot, pushes the wheel on, and leaves again.",
          cue: "geneva:pin,wheel",
        },
        {
          say: "Then the round disc of the crank lies in the hollow side of the wheel, and holds it still until the pin comes back.",
          cue: "geneva:lock,wheel",
        },
        {
          say: "With four slots, one turn of the crank gives a quarter turn of the wheel. It moves a table from job to job.",
          cue: "geneva:wheel",
          formula: "\\text{step} = \\dfrac{360°}{\\text{slots}}",
        },
      ],
      stop: {
        question:
          "A Geneva wheel has 6 slots. How often does the crank turn for one full turn of the wheel?",
        say: "A Geneva wheel has six slots. How often does the crank turn for one full turn of the wheel?",
        choices: ["Once", "Four times", "Six times", "Twelve times"],
        answer: 2,
        because:
          "Each turn of the crank moves the wheel by one slot, which is 60°. So a full turn needs 6 turns of the crank.",
      },
    },
    {
      id: "shafts",
      title: "From shaft to shaft",
      lines: [
        {
          say: "The next group carries the turning on to another shaft. Which one you take depends on how the two shafts lie.",
          cue: "shafts:4",
        },
        {
          say: "A chain is for parallel shafts that are far apart, as on a bicycle. It can't slip, but it is noisy and needs oil.",
          cue: "shafts:1",
        },
        {
          say: "Bevel gears turn a corner. Their shafts meet, as in the differential of a car.",
          cue: "shafts:2",
        },
        {
          say: "In a worm gear a screw turns a wheel. The shafts cross without meeting, and one turn of a simple worm moves the wheel by only one tooth.",
          cue: "worm:worm,wheel",
          formula:
            "\\dfrac{N_{worm}}{N_{wheel}} = \\dfrac{\\text{teeth}}{\\text{starts}}",
        },
        {
          say: "So it is slow and strong. Most worm gears also hold by themselves: the wheel can't turn the worm back.",
          cue: "worm:wheel",
        },
        {
          say: "A universal joint is a cross between two forks. It carries the turning to the wheels of a truck while the axle moves up and down.",
          cue: "shafts:4",
          formula: "",
        },
      ],
      stop: {
        question:
          "A small lift must stay where it is when the motor stops. Which gear fits best?",
        choices: [
          "A bevel gear",
          "A chain and sprocket",
          "A worm gear",
          "A universal joint",
        ],
        answer: 2,
        because:
          "The load can't drive the worm backwards, because the friction in its flat thread is too big. The others turn both ways.",
      },
    },
    {
      id: "gyro",
      title: "The odd one: the gyroscope",
      lines: [
        {
          say: "The gyroscope passes no power on. A heavy disc spins fast, and its axis keeps its direction in space.",
          cue: "gyro:disc,axis",
        },
        {
          say: "The rings let the frame tilt around it. So the angle between them tells a ship or a plane how it has turned.",
          cue: "gyro:rings,axis",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "For each mechanism, say what goes in, what comes out, and one machine that uses it.",
          cue: "board:1",
        },
        {
          say: "Sort them in your head: back and forth, one way, step by step, and shaft to shaft.",
          cue: "board:4",
        },
        {
          say: "And be ready to sketch the slider crank, the ratchet and the Geneva wheel.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const starts = rand.of([1, 2]);
    const wheel = rand.of([30, 40, 60]);
    const worm = rand.of([600, 900, 1200]);
    const slots = rand.of([5, 6, 8]);
    const [small, big, pedal] = rand.of([
      [16, 48, 60],
      [18, 45, 70],
      [15, 45, 80],
    ] as const);
    return [
      sort(
        rand,
        "What do these mechanisms make out of a steady turn?",
        {
          "Back and forth": ["Slider crank", "Scotch yoke", "Cam and follower"],
          "Another turning shaft": ["Bevel gear", "Worm gear", "Chain drive"],
          "Turn, stop, turn": ["Geneva drive"],
        },
        "The first three end in a part that slides. The next three end in a shaft that also turns all the time. Only the Geneva wheel rests between its steps.",
      ),
      number(
        `A worm with ${starts === 1 ? "one start" : "two starts"} turns at ${worm} rpm. Its wheel has ${wheel} teeth. How fast does the wheel turn?`,
        (worm * starts) / wheel,
        "rpm",
        `The ratio is $${wheel}/${starts} = ${wheel / starts}$. So the wheel turns at $${worm}/${wheel / starts} = ${(worm * starts) / wheel}$ rpm.`,
      ),
      number(
        `A Geneva wheel should turn by ${360 / slots}° at each step. How many slots does it need?`,
        slots,
        "slots",
        `One turn of the crank moves the wheel by one slot. $360°/${360 / slots}° = ${slots}$.`,
        1,
      ),
      number(
        `A bicycle has ${big} teeth at the pedals and ${small} at the back wheel. You pedal at ${pedal} rpm. How fast does the back wheel turn?`,
        (pedal * big) / small,
        "rpm",
        `The chain moves the same number of teeth on both: $${pedal} \\times ${big} = N \\times ${small}$. So $N = ${(pedal * big) / small}$ rpm.`,
      ),
      choice(
        rand,
        "A hoist lets its load slip back a little before the ratchet holds. How can you make this way shorter?",
        [
          "Take a wheel with more teeth",
          "Take a wheel with fewer teeth",
          "Turn the handle faster",
          "Take a longer pawl",
        ],
        "The wheel can run back by one tooth at most, until a steep side meets the pawl. More teeth make this way shorter.",
      ),
      choice(
        rand,
        "Two shafts lie in one plane and meet at 90°. Which gear joins them?",
        ["Bevel gear", "Worm gear", "Spur gear", "Chain and sprocket"],
        "Bevel gears are parts of two cones whose tips are at the point where the shafts meet. A worm gear is for shafts that cross without meeting, and the others need parallel shafts.",
      ),
    ];
  },
  viva: [
    {
      ask: "What is a mechanism?",
      say: "Links that are joined so that the motion of one of them gives a definite motion of the others. It passes motion on or changes its kind.",
    },
    {
      ask: "What does a slider crank do, and where is it used?",
      say: "It changes turning into back and forth, or the other way round. Pumps and compressors use the first, and an engine uses the second.",
    },
    {
      ask: "How does a Scotch yoke differ from a slider crank?",
      say: "It has no connecting rod. The crank pin slides in a slot of the bar, so the bar moves as an exact sine of the crank angle.",
    },
    {
      ask: "What are the parts of a ratchet mechanism?",
      say: "A wheel with slanted teeth and a pawl that a spring presses into them. It allows turning in one direction only.",
    },
    {
      ask: "Where do you find a ratchet?",
      say: "In hoists and jacks, in a ratchet spanner, in cable ties, and in the free wheel of a bicycle.",
    },
    {
      ask: "What is a Geneva mechanism for?",
      say: "It turns a steady rotation into steps with a rest between them. Film projectors and indexing tables use it.",
    },
    {
      ask: "What is the difference between a bevel gear and a worm gear?",
      say: "The shafts of bevel gears meet. The shafts of a worm gear cross without meeting, and it gives a much bigger reduction in one step.",
    },
    {
      ask: "Why can't the wheel usually drive the worm?",
      say: "The thread of the worm has a small angle, so friction is stronger than the push along the thread. This is called self locking.",
    },
    {
      ask: "Where is a universal joint used?",
      say: "In the drive shaft of a car or a truck. It joins two shafts that meet at an angle, and the angle may change while they turn.",
    },
    {
      ask: "What decides the motion of a cam follower?",
      say: "The shape of the cam. The follower rests on the round part and rises on the nose.",
    },
    {
      ask: "Chain or belt: when do you choose a chain?",
      say: "When the speed ratio has to be exact and the shafts are far apart. A chain doesn't slip, but it is noisier and needs oil.",
    },
    {
      ask: "Why does a gyroscope keep its direction?",
      say: "Because of its angular momentum. A fast heavy disc has a lot of it, and without an outside moment its direction doesn't change.",
    },
  ],
};
export default lesson;
