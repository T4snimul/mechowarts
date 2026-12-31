import { arrow, box, line, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { person } from "./parts-hum1127-b";

const names = ["family", "faith", "school", "state", "market"];
const temple: Draw = [
  path("M20 110L340 16L660 110z", { part: "roof" }),
  text(340, 80, "society", { part: "roof" }),
  names.map((name, i) => {
    const x = 34 + i * 128;
    return [
      path(`M${x} 122h100v16h-100zM${x + 12} 138v166h76v-166`, {
        part: name,
        tone: "action",
      }),
      path(`M${x} 304h100v16h-100z`, { part: name, tone: "action" }),
      text(x + 50, 352, name, { part: name }),
    ];
  }),
  path("M10 376H670v24H10z", { part: "roof" }),
];

const organs: Draw = [
  box(230, 16, 220, 86, ["parliament", "makes laws"], { part: "make" }),
  box(14, 270, 232, 86, ["government", "carries out"], {
    part: "carry",
    tone: "action",
  }),
  box(434, 270, 232, 86, ["courts", "judge"], { part: "judge" }),
  path("M272 106L156 262", { part: "check", dashed: true }),
  path("M408 106L524 262", { part: "check", dashed: true }),
  path("M250 313H430", { part: "check", dashed: true }),
  text(340, 214, "each limits", { part: "check", tone: "action" }),
  text(340, 248, "the others", { part: "check", tone: "action" }),
];

const linked: Draw = [
  box(20, 40, 200, 70, "family", { part: "family" }),
  box(460, 40, 200, 70, "market", { part: "market" }),
  box(20, 290, 200, 70, "school", { part: "school" }),
  box(460, 290, 200, 70, "state", { part: "state" }),
  arrow(224, 60, 454, 60, { part: "family", tone: "action" }),
  text(340, 34, "work", { part: "family", tone: "action" }),
  arrow(456, 94, 226, 94, { part: "market" }),
  text(340, 126, "wages", { part: "market" }),
  arrow(560, 114, 560, 286, { part: "market" }),
  text(576, 200, "taxes", { part: "market", at: "start" }),
  arrow(456, 325, 226, 325, { part: "state" }),
  text(340, 358, "money, rules", { part: "state" }),
  arrow(120, 286, 120, 114, { part: "school" }),
  text(136, 200, "skills, values", { part: "school", at: "start" }),
];

const families: Draw = [
  line(340, 40, 340, 330, { tone: "soft" }),
  person(110, 220, 110, { part: "nuclear" }),
  person(200, 220, 104, { part: "nuclear" }),
  path("M130 176H180", { part: "nuclear" }),
  person(155, 320, 64, { part: "nuclear", tone: "action" }),
  path("M155 180V250", { part: "nuclear" }),
  text(155, 366, "nuclear", { part: "nuclear" }),
  person(460, 110, 90, { part: "joint" }),
  person(540, 110, 86, { part: "joint" }),
  person(390, 226, 90, { part: "joint" }),
  person(460, 226, 86, { part: "joint" }),
  person(550, 226, 90, { part: "joint" }),
  person(620, 226, 86, { part: "joint" }),
  person(424, 322, 62, { part: "joint", tone: "action" }),
  person(560, 322, 62, { part: "joint", tone: "action" }),
  person(610, 322, 62, { part: "joint", tone: "action" }),
  text(505, 366, "joint", { part: "joint" }),
];

const lesson: Lesson = {
  id: "social-institutions",
  course: "Hum 1127",
  title: "Social, political and economic institutions",
  topics: ["Institutions: social", "Political and economic"],
  asked:
    "The question bank has no paper of this course yet, so this goes as deep as a question of 5 to 7 marks: define an institution, and describe the functions of family, state and economy.",
  recap: "write",
  stages: {
    temple: {
      label:
        "A temple whose roof is society. Five pillars carry it: family, faith, school, state and market.",
      draw: temple,
    },
    needs: {
      head: ["Institution", "The need it meets"],
      rows: [
        ["Family", "children, care, first rules"],
        ["Religion", "meaning, shared morals"],
        ["Education", "knowledge, skills, roles"],
        ["Politics", "order, decisions, defence"],
        ["Economy", "goods, services, jobs"],
      ],
    },
    families: {
      label:
        "On the left a nuclear family: two parents and one child. On the right a joint family: two grandparents, two couples and three children in one home.",
      draw: families,
    },
    merton: {
      head: ["Function", "Example: the school"],
      rows: [
        ["Manifest: planned, known", "teaches reading and science"],
        [
          "Latent: neither planned nor seen",
          "friends for life, a place to be while parents work",
        ],
      ],
    },
    organs: {
      label:
        "The three organs of the state in a triangle. Parliament makes laws, the government carries them out, and the courts judge. Dashed lines say that each limits the others.",
      draw: organs,
    },
    weber: {
      head: ["Authority", "Obeyed because", "Example"],
      rows: [
        ["Traditional", "it was always so", "a king, an elder"],
        ["Charismatic", "of the person", "a great leader"],
        ["Legal-rational", "of the rules", "an elected minister"],
      ],
    },
    economy: {
      head: ["System", "Who owns", "Who decides"],
      rows: [
        ["Capitalism", "private owners", "prices, profit"],
        ["Socialism", "the state", "a plan"],
        ["Mixed", "both", "prices and state"],
      ],
    },
    linked: {
      label:
        "Four institutions in a ring. The family gives work to the market and gets wages. The market pays taxes to the state. The state gives money and rules to the school. The school gives skills and values to the family.",
      draw: linked,
    },
    write: {
      steps: [
        "Define: lasting rules and roles around one basic need",
        "Five: family, religion, education, politics, economy",
        "Political: three organs of the state, three kinds of authority",
        "Economic: property, work, market; capitalism, socialism, mixed",
        "They depend on each other. Manifest and latent functions",
      ],
    },
  },
  scenes: [
    {
      id: "temple",
      title: "The pillars of society",
      lines: [
        {
          say: "Every society must raise children, share out goods and settle quarrels. For each such need it has a lasting way.",
          cue: "temple:roof",
        },
        {
          say: "Such a lasting set of rules and roles around one basic need is called an institution.",
          cue: "temple",
        },
        {
          say: "So the family is an institution. Your own family is only one group that follows its rules.",
          cue: "temple:family",
        },
        {
          say: "Most textbooks name five: family, religion, education, politics and the economy.",
          cue: "needs:5",
        },
      ],
      stop: {
        question: "Which of these is an institution, and not a single group?",
        choices: [
          "The class of this year",
          "The Rahman family in Bogura",
          "Marriage",
          "The staff of one bank",
        ],
        answer: 2,
        because:
          "Marriage is a set of rules and roles that lasts, whoever marries. The other three are groups with certain members.",
      },
    },
    {
      id: "social",
      title: "Social institutions",
      lines: [
        {
          say: "The family gives birth, care and the first rules. A nuclear family is a couple and its children.",
          cue: "families:nuclear",
        },
        {
          say: "In a joint family, several couples and generations share one home. In towns it becomes rarer.",
          cue: "families:joint",
        },
        {
          say: "Religion gives meaning and shared morals. Education passes on knowledge, and prepares people for their roles.",
          cue: "needs:3",
        },
        {
          say: "Robert Merton asked for two kinds of function. The manifest one is planned. The latent one comes unplanned.",
          cue: "merton:2",
        },
      ],
      stop: {
        question:
          "A university wants to teach engineering. Many students also find their future business partners there. What is the second effect?",
        choices: [
          "A latent function",
          "A manifest function",
          "Charismatic authority",
          "A cultural trait",
        ],
        answer: 0,
        because:
          "Nobody planned it, and it is not the purpose of a university, but it happens and has an effect.",
      },
    },
    {
      id: "politics",
      title: "Political institutions",
      lines: [
        {
          say: "Politics decides who may use power. Its largest institution is the state, with a territory, a people and a government.",
          cue: "organs",
        },
        {
          say: "The state has three organs. Parliament makes laws, the government carries them out, and the courts judge.",
          cue: "organs:make,carry,judge",
        },
        {
          say: "They are kept apart, so that nobody holds all the power. Each one limits the others.",
          cue: "organs:check",
        },
        {
          say: "Why do people obey? Max Weber found three kinds of authority: by tradition, by charisma and by law.",
          cue: "weber:3",
        },
      ],
      stop: {
        question:
          "People obey a tax officer. When she retires, they obey the next one just the same. Which authority is this?",
        choices: [
          "Traditional",
          "Legal-rational",
          "Charismatic",
          "None, it is only force",
        ],
        answer: 1,
        because:
          "They obey the office and its rules, and not the person. Charisma would leave together with her.",
      },
    },
    {
      id: "economy",
      title: "Economic institutions",
      lines: [
        {
          say: "The economy answers three questions: what to make, how to make it, and who gets it.",
          cue: "economy",
        },
        {
          say: "Its institutions are property, work for a wage, money and the market.",
          cue: "economy:1",
        },
        {
          say: "In capitalism private owners decide by profit. In socialism the state owns and plans. Most countries mix the two.",
          cue: "economy:3",
        },
        {
          say: "No institution stands alone. The family sends workers to the market, and wages come back.",
          cue: "linked:family,market",
        },
        {
          say: "Taxes feed the state, the state pays for schools, and schools give skills back to families.",
          cue: "linked:market,state,school",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define an institution, and say that it is a set of rules and not a building or a group.",
          cue: "write:1",
        },
        {
          say: "Then take the kind that is asked, and give its functions, each with an example.",
          cue: "write:4",
        },
        {
          say: "End with how they hang together. The temple with five pillars is an easy drawing for this.",
          cue: "temple",
        },
      ],
    },
  ],
  practice: (rand) => [
    sort(
      rand,
      "To which institution does it belong?",
      {
        Family: ["Marriage", "Care for a grandparent"],
        Politics: ["An election", "A court judgement"],
        Economy: ["Wages", "Private property"],
      },
      "Ask which basic need it serves: care and children, order and decisions, or goods and jobs.",
    ),
    sort(
      rand,
      "Which kind of authority, after Weber?",
      {
        Traditional: ["A prince follows his father on the throne"],
        Charismatic: [
          "Thousands follow a speaker because of his gift",
          "A prophet wins people without any office",
        ],
        "Legal-rational": [
          "A judge decides by the written law",
          "A minister is obeyed until the term ends",
        ],
      },
      "Tradition rests on custom, charisma on the person, and legal-rational authority on written rules.",
    ),
    sort(
      rand,
      "Which organ of the state does it?",
      {
        Parliament: ["Passes the yearly budget as a law"],
        Government: ["Builds a bridge and collects taxes", "Runs the police"],
        Courts: [
          "Decides whether an arrest was legal",
          "Settles a dispute about land by law",
        ],
      },
      "One makes the law, one carries it out, and one says what is right in a single case.",
    ),
    choice(
      rand,
      "Which sentence describes an institution best?",
      [
        "Lasting rules and roles that meet a basic need of society",
        "A large building where many people work every day",
        "A group of friends who meet regularly and like each other",
        "An idea that one person has about a better society",
      ],
      "Buildings and groups come and go. The rules and roles stay, such as those of marriage or property.",
    ),
    choice(
      rand,
      rand.of([
        "A new rail line is built to carry people. Along it, new towns grow, which nobody had planned. What are these towns, in the words of Merton?",
        "A food programme gives school meals against hunger. As a side effect that nobody planned, children of different groups become friends. What is this friendship, in the words of Merton?",
      ]),
      [
        "A latent function",
        "A manifest function",
        "A folkway",
        "A legal-rational authority",
      ],
      "The manifest function is the one that people planned. What comes unplanned is latent.",
    ),
    choice(
      rand,
      "In a country, shops and farms are private. The state runs the railway and sets a lowest wage. Which system is it?",
      [
        "A mixed economy",
        "Pure capitalism",
        "Pure socialism",
        "A subsistence economy",
      ],
      "Private owners and the state both own and both decide, so it is mixed. Most countries are like this.",
    ),
  ],
  written: [
    () => ({
      ask: "What is a social institution? Describe the functions of the family, and explain how it depends on the economy and on the state.",
      guide: [
        [
          2,
          "Definition: lasting rules and roles around a basic need, not a group or a building",
        ],
        [
          3,
          "Functions of the family: having children, care, first socialization, economic support, status",
        ],
        [1, "With the economy: it gives workers and gets wages and goods"],
        [
          1,
          "With the state: law on marriage, schools and allowances, against taxes and citizens",
        ],
      ],
    }),
    () => ({
      ask: "Explain the three types of authority of Max Weber, and the three organs of a state. Why are the organs kept separate?",
      guide: [
        [3, "Traditional, charismatic, legal-rational, each with an example"],
        [
          2,
          "Parliament makes laws, the government carries them out, the courts judge",
        ],
        [
          1,
          "Separate, so that no one holds all the power and each checks the others",
        ],
      ],
    }),
  ],
  past: { test: [], final: [] },
};
export default lesson;
