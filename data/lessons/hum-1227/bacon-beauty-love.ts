import { arrow, box, circle, line, path, text } from "@/lib/lessons/draw";
import { choice, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { bar, person } from "./parts-hum1227-b";

/** A face: an oval with eyes, a nose and a mouth. */
const face = (x: number, y: number, part: string, smile = 0) => [
  path(`M${x - 62} ${y}a62 82 0 1 0 124 0a62 82 0 1 0 -124 0z`, { part }),
  circle(x - 24, y - 16, 6, [], { part }),
  circle(x + 24, y - 16, 6, [], { part }),
  path(`M${x} ${y - 6}v24h-8`, { part }),
  path(`M${x - 22} ${y + 40}q22 ${smile} 44 0`, { part }),
];
const stone = (x: number, y: number) =>
  `M${x - 30} ${y - 26}h60l20 24l-50 46l-50 -46zM${x - 50} ${y - 2}h100`;

const lesson: Lesson = {
  id: "bacon-beauty-love",
  course: "Hum 1227",
  title: "Bacon: Of Beauty and Of Love",
  topics: ["Of Beauty", "Of Love"],
  asked:
    "No paper that we have asked about these two essays. Finals did ask to explain famous sentences from other essays of Bacon, so know two or three of each.",
  recap: "write",
  stages: {
    stone: {
      label:
        "Two rings. On the left a stone in a plain ring. On the right the same stone, lost between many small ornaments.",
      draw: [
        circle(170, 250, 90, [], { part: "plain" }),
        path(stone(170, 122), { part: "plain gem", tone: "action" }),
        text(170, 385, "plain set", { part: "plain" }),
        circle(510, 250, 90, [], { part: "rich" }),
        path(stone(510, 122), { part: "rich" }),
        [
          [430, 180],
          [408, 215],
          [398, 255],
          [590, 180],
          [612, 215],
          [622, 255],
          [440, 130],
          [580, 130],
          [510, 66],
        ].map(([x, y]) => circle(x, y, 12, [], { part: "rich" })),
        text(510, 385, "too much around it", { part: "rich" }),
      ],
    },
    parts: {
      label:
        "Three steps, each higher: colour, features, and on top graceful motion.",
      draw: [
        box(20, 290, 210, 110, "colour", { part: "colour" }),
        box(230, 200, 210, 200, ["features", "of the face"], {
          part: "favour",
        }),
        box(440, 110, 210, 290, ["graceful", "motion"], {
          part: "motion",
          tone: "action",
        }),
        text(545, 70, "the best part", { part: "motion", tone: "action" }),
      ],
    },
    painters: {
      label:
        "Three faces. The first is built on measuring lines. The second is put together from parts of other faces. The third simply smiles.",
      draw: [
        face(115, 170, "measure"),
        path("M115 60V280M30 154H200M30 210H200M53 60V280M177 60V280", {
          part: "measure",
          tone: "soft",
          dashed: true,
        }),
        text(115, 330, "by numbers", { part: "measure" }),
        face(340, 170, "collect"),
        path("M272 154H408M272 192H408", { part: "collect", tone: "soft" }),
        text(340, 330, "best parts", { part: "collect" }),
        face(565, 170, "alive", 30),
        text(565, 330, "by felicity", { part: "alive", tone: "action" }),
      ],
    },
    fruit: {
      points: [
        "Beauty is like summer fruit: it does not last",
        "In youth it can lead to a loose life",
        "In age it can leave regret",
        "In a good person it makes virtue shine",
      ],
    },
    stage: {
      head: ["", "Love there"],
      rows: [
        ["On the stage", "comedies, and some tragedies"],
        ["In life", "much mischief: it lures or destroys"],
      ],
    },
    idol: {
      label:
        "A small person kneels before a second person, who stands on a high block. A bubble over the kneeling one says: perfect.",
      draw: [
        box(430, 300, 180, 90, "idol", { part: "idol" }),
        person(520, 298, 200, { part: "idol" }),
        circle(170, 262, 20, [], { part: "lover" }),
        path("M170 282L160 346H110M160 346L176 390H120M166 304L214 286", {
          part: "lover",
        }),
        path("M60 60h240v90h-90l-30 40l-6 -40h-114z", {
          part: "praise",
          tone: "action",
        }),
        text(180, 105, "you are perfect", { part: "praise", tone: "action" }),
        line(40, 392, 650, 392),
      ],
    },
    reward: {
      label:
        "From I love you, two arrows lead on: one to love in return, the other to secret contempt.",
      draw: [
        box(20, 160, 200, 90, "you love", { part: "you" }),
        arrow(224, 185, 356, 100, { part: "back" }),
        box(360, 50, 290, 90, "love in return", { part: "back" }),
        arrow(224, 225, 356, 310, { part: "contempt", tone: "action" }),
        box(360, 270, 290, 90, "secret contempt", {
          part: "contempt",
          tone: "action",
        }),
      ],
    },
    apart: {
      label:
        "Two rooms with a thick wall between them: love on the left, and serious work on the right.",
      draw: [
        path("M30 90h620v230h-620z"),
        bar(332, 205, 16, 230, { part: "wall", tone: "action" }),
        text(180, 205, "love", { part: "love" }),
        text(500, 205, "serious work", { part: "work" }),
        text(340, 360, "keep them apart", { part: "wall", tone: "action" }),
      ],
    },
    loves: {
      head: ["Kind of love", "What it does to mankind"],
      rows: [
        ["Love in marriage", "makes it"],
        ["Love of friends", "perfects it"],
        ["Wanton (loose) love", "corrupts it and makes it low"],
      ],
    },
    write: {
      steps: [
        "Beauty: virtue like a stone, best plain set",
        "Motion above features, features above colour",
        "Love: good for the stage, dangerous in life",
        "To love and to be wise is impossible; keep it out of business",
        "Fair ending: beauty shows virtue, friendly love perfects mankind",
      ],
    },
  },
  scenes: [
    {
      id: "stone",
      title: "Virtue and beauty",
      lines: [
        {
          say: "Of Beauty begins with a picture. Virtue is like a rich stone, best plain set.",
          text: "Of Beauty begins with a picture: “Virtue is like a rich stone, best plain set.”",
          cue: "stone:plain,gem",
        },
        {
          say: "A plain ring lets us see the stone. In the same way, goodness shows best in a person who is pleasant to look at, but no great beauty.",
          cue: "stone:plain,gem",
        },
        {
          say: "Very beautiful people, he says, often care more for good manners than for virtue.",
          cue: "stone:rich",
        },
        {
          say: "But he is fair, and names exceptions: Augustus Caesar and others were great men and also beautiful.",
          cue: "stone:rich",
        },
      ],
    },
    {
      id: "motion",
      title: "The best part of beauty",
      lines: [
        {
          say: "What makes somebody beautiful? The features of the face count more than its colour. And graceful motion counts more than both.",
          cue: "parts:colour,favour,motion",
        },
        {
          say: "That is why the best part of beauty is what no picture can express.",
          cue: "parts:motion",
        },
        {
          say: "He laughs at two kinds of painters. One measures a face by geometry. The other collects the best parts of many faces.",
          cue: "painters:measure,collect",
        },
        {
          say: "A good painter works by felicity, a kind of happy luck, as a musician finds a tune. And great beauty always has something strange in it.",
          cue: "painters:alive",
        },
        {
          say: "Beauty is like summer fruit. It does not last. But in a good person, it makes virtue shine.",
          cue: "fruit:4",
        },
      ],
      stop: {
        question:
          "A photo of your aunt looks plain, but everybody who meets her calls her beautiful. How would Bacon explain it?",
        choices: [
          "Her colour is better than her features",
          "Old people are always more beautiful",
          "Her beauty is in the way she moves",
          "The proportions of the photo are wrong",
        ],
        answer: 2,
        because:
          "For Bacon the best part of beauty is graceful motion, and no picture can show it.",
      },
    },
    {
      id: "love",
      title: "Love on the stage and in life",
      lines: [
        {
          say: "Of Love is a warning. Love is good for the stage, where it makes comedies, and sometimes tragedies. In life it does much mischief.",
          cue: "stage:2",
        },
        {
          say: "Great people, he says, were almost never mad with love. He names two exceptions from Rome: Mark Antony and Appius Claudius.",
          cue: "stage:2",
        },
        {
          say: "A lover kneels before a little idol, and speaks only in exaggerations. No proud man ever thought so highly of himself.",
          cue: "idol:lover,praise,idol",
        },
        {
          say: "So the old saying is true: it is impossible to love and to be wise.",
          text: "So the old saying is true: “it is impossible to love and to be wise.”",
          cue: "idol:praise",
        },
        {
          say: "And love is always answered: either with love, or with a secret contempt.",
          cue: "reward:you,back,contempt",
        },
      ],
    },
    {
      id: "limits",
      title: "What to do with love",
      lines: [
        {
          say: "It grows when we are weak: in great success, and in great trouble. That shows that it is a child of folly.",
          cue: "reward:you",
        },
        {
          say: "If you can't keep love out, keep it apart from your serious work.",
          cue: "apart:love,wall,work",
        },
        {
          say: "But he does not reject all love. Love in marriage makes mankind, and the love of friends perfects it.",
          cue: "loves:2",
        },
        {
          say: "Only wanton love, which means loose love, corrupts it. Love that is not spent on one person can also turn into charity towards many.",
          cue: "loves:3",
        },
      ],
      stop: {
        question: "Which advice about love does Bacon really give?",
        choices: [
          "Never love anybody",
          "Marry only for money",
          "Love is best when it is not returned",
          "Keep it apart from serious business",
        ],
        answer: 3,
        because:
          "He knows that many can't keep love out. Then it must keep its place, because it harms fortunes when it mixes with business.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Of Beauty in two sentences: virtue shines best in a plain setting. And graceful motion is more than features or colour.",
          cue: "write:2",
        },
        {
          say: "Of Love in two sentences: it suits the stage, and does harm in life. It makes wise people foolish, so keep it apart from work.",
          cue: "write:4",
        },
        {
          say: "Then show that he is fair. Beauty can make virtue shine, and friendly love perfects mankind.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [quote, right, wrong, why] = rand.of([
      [
        "Virtue is like a rich stone, best plain set.",
        "Goodness needs no great beauty around it",
        [
          "Good people should wear no jewels",
          "Goodness is as rare and costly as a stone",
          "Only plain people can be good",
        ],
        "The setting of the stone is the body. A simple one lets the stone shine. He does not say that beautiful people can't be good: he names some who were great.",
      ],
      [
        "There is no excellent beauty that hath not some strangeness in the proportion.",
        "Great beauty always has something unusual",
        [
          "Strange people think that they are beautiful",
          "Beauty follows exact proportions",
          "Beautiful things from abroad are the best",
        ],
        "That is why a face made by geometry pleases nobody but its painter.",
      ],
      [
        "It is impossible to love and to be wise.",
        "Love takes away clear judgment",
        [
          "Wise people can teach us how to love",
          "Only clever people fall in love",
          "Love makes us wise in the end",
        ],
        "The lover sees only perfection. He judges the loved person better than any proud man judges himself.",
      ],
    ] as [string, string, string[], string][]);
    return [
      choice(rand, `“${quote}” What does Bacon mean?`, [right, ...wrong], why),
      order(
        rand,
        "What counts more for Bacon? Order from the least to the most.",
        ["Colour", "Features of the face", "Graceful motion"],
        "In his words, the beauty of favour (the features) is more than that of colour, and that of gracious motion is more than that of favour.",
      ),
      sort(
        rand,
        "Which essay says it?",
        {
          "Of Beauty": [
            "It is like summer fruit that can't last",
            "A picture can't show the best part of it",
            "It can make virtues shine",
          ],
          "Of Love": [
            "The stage owes more to it than life does",
            "It is a child of folly",
            "It should be kept out of business",
          ],
        },
        "Summer fruit, the picture and shining virtue are about beauty. The stage, folly and business are about love.",
      ),
      sort(
        rand,
        "What does each love do to mankind?",
        {
          "Makes it": ["Love between husband and wife"],
          "Perfects it": ["Love between friends"],
          "Corrupts it": ["Loose, wanton love"],
        },
        "These are the last words of the essay: marriage makes mankind, friendship perfects it, and wanton love corrupts it.",
      ),
      choice(
        rand,
        "What happens, according to Bacon, when love is not returned?",
        [
          "The loved person secretly looks down on the lover",
          "The lover becomes wise and calm",
          "The loved person feels pity and gives in",
          "The love is forgotten within days",
        ],
        "He calls it a true rule: love is rewarded with love, or with an inward and secret contempt.",
      ),
      choice(
        rand,
        "Why does Bacon laugh at the painter who takes the best parts of many faces?",
        [
          "Fine parts together do not make a fine whole",
          "It is not allowed to copy a face",
          "Painters should paint only old people",
          "The parts would have different colours",
        ],
        "A face can have no single good part and still please as a whole. Beauty is found by felicity, and no rule makes it.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "What is the best part of beauty, according to Bacon? Explain what he says about the painters.",
      guide: [
        [
          1,
          "In Of Beauty he puts the features of the face above its colour, and graceful motion above both",
        ],
        [1, "A picture can't show this best part, and nor can a first look"],
        [
          2,
          "Painters: one builds a face by geometry, another joins the best parts of many faces. Their faces please only themselves",
        ],
        [
          1,
          "Great beauty has something strange in its proportion. A painter finds it by felicity, as a musician finds a tune, and not by rule",
        ],
      ],
    }),
    () => ({
      ask: "“It is impossible to love and to be wise.” Explain this line from Bacon's Of Love. Does Bacon reject every kind of love?",
      guide: [
        [
          1,
          "Of Love is a warning against love as a mad passion. It suits the stage, but does mischief in life",
        ],
        [
          1,
          "The lover exaggerates everything and kneels before a little idol, so his judgment is gone",
        ],
        [
          1,
          "What it costs: he who puts it first loses riches and wisdom. It should be kept apart from serious business",
        ],
        [
          2,
          "He does not reject every kind: love in marriage makes mankind, and friendly love perfects it. Only wanton love corrupts",
        ],
      ],
    }),
  ],
  past: { test: [], final: [] },
};
export default lesson;
