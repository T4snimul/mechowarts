import { arrow, circle, line, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";

/** An electric kettle from the side, with its spout at the left. */
const kettle: Draw = [
  path("M250 110L222 320H438L410 110Z", { part: "body" }),
  path("M250 110q80 -46 160 0M322 78a8 8 0 1 1 16 0v8h-16z", { part: "lid" }),
  path("M247 134L206 122L216 158L240 190", { part: "spout" }),
  path(
    "M412 124H470q24 0 24 24V262q0 24 -24 24H434M414 150H460q8 0 8 8V252q0 8 -8 8H431",
    {
      part: "handle",
    },
  ),
  path("M206 330H454V356H206Z", { part: "base" }),
  path("M454 344H520", { part: "base", dashed: true }),
  path("M440 294h34v16h-34z", { part: "switch", tone: "action", fill: true }),
  text(330, 210, "1.7 L", { part: "body size", small: true }),
];
const names: Draw = [
  text(330, 26, "lid", { part: "lid" }),
  text(120, 100, "spout", { part: "spout" }),
  line(160, 108, 198, 122, { part: "spout", tone: "soft" }),
  text(576, 190, "handle", { part: "handle" }),
  line(500, 190, 524, 190, { part: "handle", tone: "soft" }),
  text(562, 302, "switch", { part: "switch", tone: "action" }),
  line(482, 302, 508, 302, { part: "switch", tone: "soft" }),
  text(330, 390, "base with cable", { part: "base" }),
  text(120, 256, "steel body", { part: "body" }),
  line(202, 256, 222, 256, { part: "body", tone: "soft" }),
];

/** A table lamp for the question on paper. */
const lamp: Draw = [
  path("M200 330H380V352H200Z"),
  path("M290 330V200L400 110"),
  circle(290, 200, 8),
  path("M364 96L420 150L500 128L396 30Z", { tone: "action" }),
  text(290, 386, "heavy base", {}),
  text(180, 210, "joint", {}),
  line(220, 206, 276, 202, { tone: "soft" }),
  text(480, 230, "arm, 30 cm", { at: "start", small: true }),
  line(472, 224, 352, 162, { tone: "soft" }),
  text(560, 60, "LED head", {}),
  line(484, 66, 452, 78, { tone: "soft" }),
];

const goods = [
  {
    name: "a power bank",
    vague: "It is small and holds a lot.",
    exact: "It is 14 cm long, weighs 210 g and holds 10 000 mAh.",
    feature: "It has two USB ports.",
    benefit: "You and a friend can charge at the same time.",
  },
  {
    name: "a school bag",
    vague: "It is quite big and really light.",
    exact: "It holds 22 litres and weighs 540 g.",
    feature: "The bottom is made of rubber.",
    benefit: "Your books stay dry on a wet floor.",
  },
  {
    name: "a table fan",
    vague: "It is a strong fan of a good size.",
    exact: "Its blades are 30 cm long, and it takes 45 W.",
    feature: "The motor has a speed control with five steps.",
    benefit: "You can sleep without noise at night.",
  },
];

const lesson: Lesson = {
  id: "product-description",
  course: "Hum 1227",
  title: "Describing a product",
  topics: ["Product Description"],
  asked:
    "In one of the ten finals we have, in 2018, as a whole question for 12 marks: name the features of a good description, then draw and describe one everyday product.",
  recap: "write",
  stages: {
    kettle: {
      label:
        "An electric kettle from the side, with its parts named: lid, spout, steel body of 1.7 litres, handle, switch, and the base with its cable.",
      draw: [kettle, names],
    },
    size: {
      label:
        "The same kettle with its measures: 24 centimetres high and 21 centimetres wide without the cable.",
      draw: [
        kettle,
        path("M196 74H150M196 356H150", { part: "size", tone: "soft" }),
        arrow(166, 215, 166, 78, { part: "size", tone: "action" }),
        arrow(166, 215, 166, 352, { part: "size", tone: "action" }),
        text(84, 215, "24 cm", { part: "size", tone: "action" }),
        path("M206 364V400M494 300V400", { part: "size", tone: "soft" }),
        arrow(300, 386, 210, 386, { part: "size", tone: "action" }),
        arrow(400, 386, 490, 386, { part: "size", tone: "action" }),
        text(350, 386, "21 cm", { part: "size", tone: "action" }),
        text(590, 100, "steel", { part: "stuff" }),
        text(590, 140, "0.9 kg", { part: "stuff" }),
        text(590, 180, "1500 W", { part: "stuff" }),
      ],
    },
    parts: {
      head: ["Part", "Tells"],
      rows: [
        ["Definition", "what it is, and for whom"],
        ["Looks", "shape, size, weight, material"],
        ["Parts", "one after the other, with a drawing"],
        ["Working", "what happens when you use it"],
        ["Benefits", "what the user gets from it"],
        ["Care", "safety, cleaning, guarantee"],
      ],
    },
    benefit: {
      head: ["Feature", "Benefit"],
      rows: [
        ["Double wall", "The outside stays cool to touch."],
        ["Switches off by itself", "It can't boil dry."],
        ["Stands loose on its base", "You can pour without a cable."],
      ],
    },
    exact: {
      head: ["Vague", "Exact"],
      rows: [
        ["quite big", "holds 1.7 litres"],
        ["strong material", "stainless steel, 0.5 mm"],
        ["boils fast", "boils one litre in four minutes"],
      ],
    },
    write: {
      steps: [
        "A large, labelled drawing with measures",
        "Definition: what, for whom, what for",
        "Looks and parts, from top to bottom",
        "How it works, and the benefits",
        "Care and guarantee, in the present tense",
      ],
    },
  },
  scenes: [
    {
      id: "look",
      title: "Make somebody see it",
      lines: [
        {
          say: "Your friend has never seen an electric kettle. You are on the phone. After your words, could she draw it?",
          cue: "kettle",
        },
        {
          say: "That is the aim of a product description. The reader should see the thing, understand it, and know whether it helps him.",
          cue: "kettle",
        },
        {
          say: "Start with a definition. An electric kettle is a kitchen machine that boils water for a small household.",
          cue: "parts:1",
        },
        {
          say: "Then the parts, in a clear order. From top to bottom: lid, spout, body, handle, switch and base.",
          cue: "kettle:lid,spout,body,handle,switch,base",
        },
      ],
      stop: {
        question: "Which sentence defines a product well?",
        choices: [
          "A torch is a very useful thing.",
          "A torch is a small lamp with a battery that you carry in the dark.",
          "I bought my torch in Khulna.",
          "A torch has a switch and a glass.",
        ],
        answer: 1,
        because:
          "It names the class, a lamp, and then what makes it special: a battery, and carrying it in the dark. The last one only names two parts.",
      },
    },
    {
      id: "exact",
      title: "Exact words",
      lines: [
        {
          say: "Big, light and strong mean something else to everybody. A measure means the same to all.",
          cue: "exact",
        },
        {
          say: "So give size, weight and material. The kettle is twenty four centimetres high, and made of steel.",
          text: "So give size, weight and material. The kettle is 24 cm high, and made of steel.",
          cue: "size:size,stuff",
        },
        {
          say: "Put the measures in the drawing too, with arrows. Then a glance is enough.",
          cue: "size:size",
        },
      ],
    },
    {
      id: "benefit",
      title: "Feature and benefit",
      lines: [
        {
          say: "How does it work? Press the switch, a plate in the bottom heats the water, and steam turns the switch off again.",
          cue: "kettle:switch,body",
        },
        {
          say: "A feature is what the product has. A benefit is what the user gets from it.",
          cue: "benefit:1",
        },
        {
          say: "Write them together. It switches off by itself, so it can never boil dry.",
          cue: "benefit:2",
        },
        {
          say: "In a manual, facts are enough. When you want to sell, the benefit comes first, but it still has to be true.",
          cue: "benefit",
        },
      ],
      stop: {
        question: "Which of these is a benefit and not a feature?",
        choices: [
          "The bag has three pockets.",
          "The bag is made of nylon.",
          "The bag weighs half a kilo.",
          "You find your keys at once.",
        ],
        answer: 3,
        because:
          "It tells what the user gains. Pockets, nylon and weight are things that the bag has.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Begin with a large drawing. Name at least five parts, and add two measures.",
          cue: "write:1",
        },
        {
          say: "Define the product in one sentence. Then describe how it looks, and go through the parts in a fixed order.",
          cue: "write:3",
        },
        {
          say: "Say how it works, and give two or three features with their benefits.",
          cue: "write:4",
        },
        {
          say: "Close with care and guarantee. Use the present tense, short sentences, and numbers with units.",
          cue: "write:5",
        },
        {
          say: "If they ask for the common features of a description, this table is your answer.",
          cue: "parts",
        },
      ],
    },
  ],
  practice: (rand) => {
    const one = rand.of(goods);
    const two = rand.of(goods.filter((other) => other !== one));
    const scale = rand.of([2, 4, 5]);
    const high = rand.of([200, 240, 300]);
    return [
      choice(
        rand,
        `You describe ${one.name}. Which sentence is best?`,
        [
          one.exact,
          one.vague,
          "It has the perfect size and weight for everybody.",
          "Its size and weight are written on the box.",
        ],
        "Numbers with units let the reader see the thing. Words like small, strong or perfect say something else to each reader.",
      ),
      sort(
        rand,
        "Feature or benefit?",
        {
          Feature: [one.feature, two.feature],
          Benefit: [one.benefit, two.benefit],
        },
        "A feature is what the product has. A benefit is what the user gets from it.",
      ),
      order(
        rand,
        "Put this description of a stapler in order.",
        [
          "A stapler is a hand tool that joins sheets of paper.",
          "It is 13 cm long and made of steel and plastic.",
          "It has an arm on top, a rail for the staples, and a base.",
          "When you press the arm, a staple goes through the paper and is bent below.",
          "So your pages stay together without glue.",
          "Keep it dry, and refill it with staples of size 24/6.",
        ],
        "Definition, looks, parts, working, benefit, care. Each step uses words that the reader has already met.",
      ),
      number(
        `You draw a bottle that is ${high} mm high at a scale of 1:${scale}. How high is it on your paper, in mm?`,
        high / scale,
        "mm",
        `Every length is divided by ${scale}: $${high}/${scale} = ${high / scale}$ mm. The number beside the arrow is still ${high} mm, the real one.`,
        0.5,
      ),
      choice(
        rand,
        "Which definition is best?",
        rand.of([
          [
            "A drill is a power tool that makes round holes in wood, metal or stone.",
            "A drill is something that every home should have.",
            "A drill has a motor, a handle and a switch.",
            "A drill is when you make holes.",
          ],
          [
            "A thermometer is an instrument that measures temperature.",
            "A thermometer is important for doctors.",
            "A thermometer is long, thin and made of glass.",
            "A thermometer is when somebody has a fever.",
          ],
        ]),
        "A definition gives the class (tool, instrument) and then what sets it apart. Parts, praise and is when don't define.",
      ),
      sort(
        rand,
        "You describe a rice cooker. To which part does each sentence belong?",
        {
          Looks: ["It is round, white and 26 cm wide."],
          Parts: ["A pot stands on a hot plate, under a lid with a hole."],
          Working: [
            "When the water is gone, the pot gets hotter, and the switch falls.",
          ],
          Care: ["Pull the plug before you wash the pot."],
        },
        "Looks can be seen from outside. Parts name what it is made of. Working tells what happens. Care tells the user what to do.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Which features should a product description have? Draw a table lamp with a movable arm, and describe it.",
      guide: [
        [
          3,
          "Features of a description: definition, looks (shape, size, weight, material), parts, working, benefits, care and guarantee, in clear and exact words",
        ],
        [
          3,
          "A large and clean drawing with at least five names (head, arm, joint, base, switch or cable) and two measures",
        ],
        [
          1,
          "Definition: a lamp for a desk that lights a small area for reading",
        ],
        [
          2,
          "Looks and parts in a fixed order, such as from the base up to the head, with material and size",
        ],
        [
          2,
          "How it works, and features with benefits: the joint turns, so the light falls where you read",
        ],
        [1, "Care: dry cloth, plug pulled out first. Present tense, units"],
      ],
      figure: { label: "A table lamp with its parts named", draw: lamp },
    }),
  ],
  past: {
    test: [],
    final: ["69a8a267-2337-439a-adf5-efb16bb34f12"],
  },
};
export default lesson;
