import { arrow, box, circle, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { head, tidy, valve, zigzag } from "./parts-me1255-c";

/** A pump in a pipe that runs upwards. */
const pump = (x: number, y: number, r: number, part: string): Draw => [
  circle(x, y, r, [], { part }),
  path(
    `M${x - r * 0.87} ${y + r / 2}L${x} ${y - r}L${x + r * 0.87} ${y + r / 2}`,
    { part },
  ),
];

const simple: Draw = [
  path("M4 44H296V376H4z", {
    part: "compressor",
    tone: "action",
    dashed: true,
    only: true,
  }),
  box(20, 60, 210, 70, "generator", { part: "generator" }),
  arrow(126, 0, 126, 56, { part: "generator qg", tone: "action" }),
  text(144, 22, "Q_G", { part: "generator qg", tone: "action", at: "start" }),
  box(20, 290, 210, 70, "absorber", { part: "absorber" }),
  arrow(126, 364, 126, 418, { part: "absorber qa", tone: "action" }),
  text(144, 396, "Q_A", { part: "absorber qa", tone: "action", at: "start" }),
  path("M60 290V232M60 188V130", { part: "strong pump" }),
  head(60, 160, "up", { part: "strong pump" }),
  pump(60, 210, 22, "strong pump"),
  text(94, 210, "pump", { part: "strong pump", at: "start" }),
  text(78, 262, "strong", { part: "strong", at: "start" }),
  path("M200 130V190M200 230V290", { part: "weak" }),
  head(200, 260, "down", { part: "weak" }),
  valve(200, 210, false, { part: "weak" }),
  text(216, 162, "weak", { part: "weak", at: "start" }),
  path("M230 95H420M560 95H630V190", { part: "vapour" }),
  head(330, 95, "right", { part: "vapour" }),
  zigzag(420, 95, 140, { part: "condenser" }),
  text(490, 146, "condenser", { part: "condenser" }),
  arrow(490, 62, 490, 4, { part: "condenser qh", tone: "action" }),
  text(508, 26, "Q_H", { part: "condenser qh", tone: "action", at: "start" }),
  valve(630, 210, false, { part: "expansion" }),
  text(600, 210, "valve", { part: "expansion", at: "end" }),
  path("M630 230V325H560M420 325H230", { part: "back" }),
  head(330, 325, "left", { part: "back" }),
  zigzag(420, 325, 140, { part: "evaporator" }),
  text(490, 276, "evaporator", { part: "evaporator" }),
  arrow(490, 416, 490, 358, { part: "evaporator qc", tone: "action" }),
  text(508, 392, "Q_C", { part: "evaporator qc", tone: "action", at: "start" }),
];

const practical: Draw = [
  box(20, 30, 210, 90, "analyser", { part: "analyser" }),
  box(20, 120, 210, 60, "generator", { part: "generator" }),
  arrow(310, 150, 234, 150, { part: "generator", tone: "action" }),
  text(322, 150, "Q_G", { part: "generator", tone: "action", at: "start" }),
  box(20, 225, 210, 44, [], { part: "exchanger" }),
  text(248, 247, "heat exchanger", { part: "exchanger", at: "start" }),
  box(20, 350, 210, 56, "absorber", { part: "absorber" }),
  path("M60 350V328M60 288V180", { part: "strong" }),
  head(60, 203, "up", { part: "strong" }),
  pump(60, 308, 20, "strong"),
  text(92, 308, "pump", { part: "strong", at: "start" }),
  path("M200 180V288M200 328V350", { part: "weak" }),
  head(200, 203, "down", { part: "weak" }),
  valve(200, 308, false, { part: "weak" }),
  path("M230 50H290", { part: "vapour" }),
  head(262, 50, "right", { part: "vapour" }),
  box(290, 24, 150, 52, "rectifier", { part: "rectifier" }),
  path("M320 76V104H230", { part: "rectifier" }),
  head(272, 104, "left", { part: "rectifier" }),
  path("M440 50H480M600 50H650V190", { part: "vapour" }),
  zigzag(480, 50, 120, { part: "condenser" }),
  text(540, 100, "condenser", { part: "condenser" }),
  valve(650, 210, false, { part: "expansion" }),
  text(620, 210, "valve", { part: "expansion", at: "end" }),
  path("M650 230V378H600M480 378H230", { part: "back" }),
  head(350, 378, "left", { part: "back" }),
  zigzag(480, 378, 120, { part: "evaporator" }),
  text(540, 330, "evaporator", { part: "evaporator" }),
];

const lesson: Lesson = {
  id: "vapor-absorption",
  course: "ME 1255",
  title: "Vapour absorption: cooling with heat",
  topics: ["Vapor compression and Vapor absorption types"],
  asked:
    "In four finals, for 2 to 4 marks, and once in a class test for 6: the sketch of the simple or the practical system, or how it differs from vapour compression.",
  recap: "write",
  stages: {
    simple: {
      label:
        "The simple absorption system. On the left, a generator above an absorber. A pump brings strong solution up to the generator, and weak solution comes back down through a valve. On the right are the condenser on top, the expansion valve, and the evaporator below, whose vapour goes to the absorber.",
      draw: simple,
    },
    practical: {
      label:
        "The practical system. A heat exchanger lies between the absorber and the generator. An analyser stands on the generator, and a rectifier comes after it, before the condenser. Water drips back from the rectifier to the analyser.",
      draw: practical,
    },
    extra: {
      head: ["Added part", "What it does"],
      rows: [
        ["Heat exchanger", "Hot weak solution warms the strong one"],
        ["Analyser", "Trays that take out most water"],
        ["Rectifier", "Cools the vapour: the last water drips back"],
      ],
    },
    compare: {
      head: ["", "Compression", "Absorption"],
      rows: [
        ["Runs on", "shaft work", "heat"],
        ["Moves", "compressor", "small pump"],
        ["COP", "often 3 to 5", "mostly < 1"],
        ["Noise", "more", "less"],
        ["Size", "small", "big"],
        ["Part load", "worse", "the same"],
      ],
    },
    write: {
      steps: [
        "Draw condenser, valve and evaporator as before",
        "Instead of the compressor: absorber, pump, generator, valve",
        "Practical: add heat exchanger, analyser and rectifier",
        "Follow the ammonia, then the solution",
        "$COP = \\dfrac{Q_C}{Q_G + W_P}$, and a table of differences",
      ],
    },
  },
  scenes: [
    {
      id: "simple",
      title: "A compressor made of heat",
      lines: [
        {
          say: "A compressor needs a lot of electricity. But some places have waste steam or strong sun. Can heat do its job?",
          cue: "simple:compressor,condenser,expansion,evaporator,vapour,back",
        },
        {
          say: "Condenser, valve and evaporator stay as they are. The refrigerant is often ammonia.",
          cue: "simple:condenser,expansion,evaporator",
        },
        {
          say: "Cold water loves ammonia. In the absorber, water takes up the vapour from the evaporator. This keeps the pressure there low.",
          cue: "simple:absorber,back",
        },
        {
          say: "It gets warm while it does that, and warm water holds less ammonia. So the absorber has to be cooled.",
          cue: "simple:absorber,qa",
        },
        {
          say: "Now we have a liquid that is rich in ammonia, the strong solution. A small pump raises its pressure.",
          cue: "simple:strong,pump",
        },
        {
          say: "To press a liquid takes very little work, because its volume is small. This is the trick of the whole system.",
          cue: "simple:strong,pump",
          formula: "w_P \\approx v\\,\\Delta p",
        },
      ],
      stop: {
        question:
          "Why does the pump need so much less work than a compressor would?",
        choices: [
          "It works at a lower pressure difference",
          "It moves a liquid, which has a small volume",
          "It gets a part of its work from the generator",
          "It moves less ammonia than a compressor would",
        ],
        answer: 1,
        because:
          "The work is about volume times pressure difference. Pressures and ammonia are the same as with a compressor, but the liquid takes hundreds of times less room than vapour.",
      },
    },
    {
      id: "generator",
      title: "Boil it out again",
      lines: [
        {
          say: "In the generator, heat drives the ammonia out of the water. It goes to the condenser as hot vapour at high pressure.",
          cue: "simple:generator,qg,vapour,condenser",
          formula: "",
        },
        {
          say: "What stays behind is a weak solution. It goes back down through a valve, and takes up ammonia again.",
          cue: "simple:weak,absorber",
        },
        {
          say: "So there are two rings: ammonia goes all the way round, and water only between absorber and generator.",
          cue: "simple:strong,pump,weak,generator,absorber",
        },
        {
          say: "Heat comes in at the generator and the evaporator. It leaves at the condenser and the absorber.",
          cue: "simple:qg,qc,qh,qa",
          formula: "Q_G + Q_C + W_P = Q_H + Q_A",
        },
        {
          say: "Here we pay for heat. So the C O P is the cooling, divided by the heat of the generator and the little pump work.",
          text: "Here we pay for heat. So the COP is the cooling, divided by the heat of the generator and the little pump work.",
          cue: "simple:qc,qg,pump",
          formula: "COP = \\dfrac{Q_C}{Q_G + W_P}",
        },
      ],
    },
    {
      id: "practical",
      title: "The practical system",
      lines: [
        {
          say: "A real plant has three more parts. The heat exchanger lets the hot weak solution warm the strong one, so the generator needs less heat.",
          cue: "practical:exchanger,strong,weak",
          formula: "",
        },
        {
          say: "Some water boils off with the ammonia. It would freeze in the expansion valve and block it.",
          cue: "practical:generator,expansion",
        },
        {
          say: "So the vapour first rises over trays in the analyser. Most of the water stays there and runs back.",
          cue: "practical:analyser",
        },
        {
          say: "Then the rectifier cools it a little. Water condenses before ammonia does, so the last of it drips back.",
          cue: "practical:rectifier,analyser",
        },
        {
          say: "Learn the three jobs like this.",
          cue: "extra",
        },
      ],
      stop: {
        question:
          "The rectifier of an ammonia plant fails. What goes wrong first?",
        choices: [
          "Ammonia can't dissolve in the absorber",
          "The pump has to lift vapour",
          "The weak solution gets too cold",
          "Ice can block the expansion valve",
        ],
        answer: 3,
        because:
          "Water vapour now gets into the condenser and to the expansion valve. Behind the valve it is far below 0 °C, so the water freezes.",
      },
    },
    {
      id: "compare",
      title: "Compression or absorption?",
      lines: [
        {
          say: "Its C O P is low, often below one. But that heat may cost nothing, while a compressor needs costly shaft work.",
          text: "Its COP is low, often below one. But that heat may cost nothing, while a compressor needs costly shaft work.",
          cue: "compare:3",
        },
        {
          say: "Only the pump moves, so it is quiet and lasts long. But it is big, and it takes more time to get cold.",
          cue: "compare:6",
        },
        {
          say: "Big buildings often use water as the refrigerant, and lithium bromide to absorb it. That can't cool below zero degrees.",
          cue: "compare",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw the right side as in the compression system. In place of the compressor, draw absorber, pump, generator and a valve.",
          cue: "write:2",
        },
        {
          say: "If they ask for the practical system, add the heat exchanger, the analyser and the rectifier.",
          cue: "write:3",
        },
        {
          say: "Follow the ammonia first, then the solution. End with the C O P and the differences.",
          text: "Follow the ammonia first, then the solution. End with the COP and the differences.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const heat = rand.of([50, 80, 100]);
    const cop = rand.of([0.5, 0.6, 0.7]);
    const small = rand.of([1, 2]);
    const cold = tidy(cop * (heat + small), 1);
    const tG = rand.of([90, 100, 120]);
    const tH = rand.of([27, 32, 37]);
    const tC = rand.of([-13, -3, 7]);
    const [g, h, c] = [tG + 273, tH + 273, tC + 273];
    const best = (c * (g - h)) / (g * (h - c));
    const tons = rand.of([10, 20, 40]);
    return [
      number(
        `The generator of an absorption plant gets ${heat} kW of heat, and its pump ${small} kW of work. The evaporator takes in ${cold} kW. What is the COP?`,
        cold / (heat + small),
        "",
        `$COP = \\dfrac{Q_C}{Q_G + W_P} = \\dfrac{${cold}}{${heat} + ${small}} = ${tidy(cold / (heat + small), 2)}$.`,
      ),
      number(
        `The generator of an absorption plant gets ${heat} kW, the pump ${small} kW, and the evaporator takes in ${cold} kW. The condenser gives off ${tidy(cold * 1.05, 0)} kW. How much heat leaves the absorber, in kW?`,
        heat + small + cold - tidy(cold * 1.05, 0),
        "kW",
        `In all, $${heat} + ${small} + ${cold} = ${tidy(heat + small + cold, 1)}$ kW come in, and the same has to leave. After the condenser, ${tidy(heat + small + cold - tidy(cold * 1.05, 0), 1)} kW are left for the absorber.`,
      ),
      number(
        `An absorption plant gets its heat at ${tG} °C, cools a room at ${tC} °C and gives off heat at ${tH} °C. An ideal one has $COP = \\dfrac{T_G - T_H}{T_G} \\times \\dfrac{T_C}{T_H - T_C}$, in kelvin. How high is that?`,
        best,
        "",
        `$\\dfrac{${g} - ${h}}{${g}} \\times \\dfrac{${c}}{${h} - ${c}} = ${tidy((g - h) / g, 3)} \\times ${tidy(c / (h - c), 2)} = ${tidy(best, 2)}$. The first part is a Carnot engine, the second the refrigerator that it could drive. Real plants are far below it.`,
      ),
      number(
        `A factory wastes steam. An absorption plant with a COP of ${cop} has to give ${tons} TR of cooling (3.5 kW each). How much heat does it need, in kW? Leave out the pump.`,
        (tons * 3.5) / cop,
        "kW",
        `The cooling is $${tons} \\times 3.5 = ${tidy(tons * 3.5)}$ kW. So $Q_G = ${tidy(tons * 3.5)}/${cop} = ${tidy((tons * 3.5) / cop, 1)}$ kW.`,
      ),
      sort(
        rand,
        "Compression or absorption system?",
        {
          Compression: [
            "Needs shaft work",
            "High COP",
            "Small for its cooling",
          ],
          Absorption: [
            "Can run on waste steam",
            "Its only moving part is a pump",
            "Works well at part load",
          ],
        },
        "Absorption trades a high COP for cheap heat, less noise and fewer moving parts.",
      ),
      order(
        rand,
        "Follow the ammonia through the simple absorption system. Begin after the evaporator.",
        [
          "Cold water takes it up in the absorber",
          "A pump raises the solution to high pressure",
          "Heat drives it out in the generator",
          "It becomes liquid in the condenser",
          "It passes the expansion valve",
        ],
        "Absorber, pump and generator together do what the compressor did: they take in vapour at low pressure and give it out at high pressure.",
      ),
      choice(
        rand,
        "What is the strong solution in an ammonia plant?",
        [
          "Water with much ammonia, on its way to the generator",
          "Water with little ammonia, on its way to the absorber",
          "Liquid ammonia without water, after the condenser",
          "Ammonia vapour with much water, after the generator",
        ],
        "Strong means rich in ammonia. It comes from the absorber. The generator takes the ammonia out, and the weak solution returns.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Draw the practical vapour absorption refrigeration system and explain how it works. Say what the heat exchanger, the analyser and the rectifier are for.",
      guide: [
        [
          2,
          "The sketch: absorber, pump, heat exchanger, generator, analyser, rectifier, condenser, expansion valve and evaporator, with arrows",
        ],
        [
          1,
          "Absorber: cold water takes up the ammonia vapour. The pump lifts the strong solution to the generator, where heat drives the ammonia out",
        ],
        [
          1,
          "Condenser, expansion valve and evaporator work as in the compression system. The weak solution returns to the absorber",
        ],
        [
          1,
          "Heat exchanger: hot weak solution warms the strong one, so $Q_G$ falls",
        ],
        [
          1,
          "Analyser and rectifier take water out of the vapour, or it would freeze in the expansion valve",
        ],
      ],
      figure: {
        label:
          "The practical absorption system with heat exchanger, analyser and rectifier.",
        draw: practical,
      },
    }),
    () => ({
      ask: "What are the differences between vapour compression and vapour absorption refrigeration? Name one place where you would choose the absorption system, and say why.",
      guide: [
        [1, "Energy: shaft work against heat"],
        [1, "Moving parts, noise and wear: compressor against a small pump"],
        [1, "COP: often 3 to 5 against often below 1. Size: small against big"],
        [
          1,
          "A place with cheap heat: waste steam of a factory, or strong sun and no grid",
        ],
      ],
    }),
  ],
  past: {
    test: ["aa06a2c7-86fb-45f1-9bfe-0f6141c79f2b"],
    final: [
      "e3e00fd3-6179-489f-9e61-de761dbff6a5",
      "a265bee7-10b8-472c-a9ce-bfdfc334232e",
      "5f215940-15ea-42ac-9aa0-ede60b76b75d",
      "869df779-8f14-4561-a227-68222f500b49",
    ],
  },
};
export default lesson;
