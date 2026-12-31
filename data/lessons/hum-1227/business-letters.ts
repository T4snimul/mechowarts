import { text, type Draw } from "@/lib/lessons/draw";
import { choice, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { page, paper, writing } from "./parts-hum1227-c";

/** One letter, small, with its blocks where a style puts them. */
const small = (
  x: number,
  part: string,
  name: string,
  /** How far the date and the close are moved to the right. */
  right: number,
  indent: number,
): Draw => [
  paper(x, 20, 200, 300),
  writing(x + 18 + right, 52, [66, 58], { part, tone: "action" }, 12),
  writing(x + 18, 90, [84, 70, 76], { part }, 12),
  [138, 190].map((y) => [
    writing(x + 18 + indent, y, [160 - indent], {
      part,
      tone: indent ? "action" : undefined,
    }),
    writing(x + 18, y + 12, [160, 154, 110], { part }, 12),
  ]),
  writing(x + 18 + right, 256, [60, 72], { part, tone: "action" }, 28),
  text(x + 100, 356, name, { part }),
];

const required = [
  "Heading with the sender's address",
  "Date",
  "Inside address",
  "Salutation",
  "Body",
  "Complimentary close",
  "Signature and name",
];
const optional = [
  "Reference number",
  "Attention line",
  "Enclosure note",
  "Copy notation (cc)",
  "Reference initials",
  "Postscript",
];

const complaints = [
  {
    goods: "40 table lamps",
    shop: "Alo Lighting, Dhaka",
    fault: "Eleven of them did not light, and two had broken switches.",
    effect: "So we could not open our reading room on Sunday.",
    want: "Please send thirteen new lamps by 20 May.",
    warn: "Otherwise we shall have to ask for our money back.",
  },
  {
    goods: "a water pump",
    shop: "Nodi Machinery, Bogura",
    fault: "It leaks at the shaft and gives only half of the promised flow.",
    effect: "As a result, our field has been dry for a week.",
    want: "Please repair or replace the pump within seven days.",
    warn: "Otherwise we shall have to buy one elsewhere and claim the cost.",
  },
  {
    goods: "600 printed notebooks",
    shop: "Kagoj Press, Khulna",
    fault: "The name of our school is misspelt on every cover.",
    effect: "We therefore can't sell them at our fair.",
    want: "Please print the covers again before 3 March.",
    warn: "Otherwise we shall have to cancel the order.",
  },
];

const lesson: Lesson = {
  id: "business-letters",
  course: "Hum 1227",
  title: "Business letters: parts, layout and complaints",
  topics: ["Letter and Email Writing"],
  asked:
    "In seven of the ten finals we have: a letter for 5 to 10 marks, in five of them a complaint, or the parts of a letter for 4 to 6. A class test asked for the answer to a complaint, for 15 marks.",
  recap: "write",
  stages: {
    letter: {
      label:
        "A letter in full block style, everything at the left. From the top: heading, date, inside address, subject, salutation, body, close, signature and enclosure.",
      draw: page([
        { part: "heading", name: "heading", y: 18, lengths: [150, 120] },
        { part: "date", name: "date", y: 60, lengths: [90] },
        {
          part: "inside",
          name: "inside address",
          y: 88,
          lengths: [130, 150, 110],
        },
        {
          part: "subject",
          name: "subject",
          y: 144,
          lengths: [230],
          nameY: 142,
        },
        {
          part: "salute",
          name: "salutation",
          y: 172,
          lengths: [100],
          nameY: 176,
        },
        {
          part: "body",
          name: "body",
          y: 200,
          lengths: [290, 294, 286, 294, 200],
        },
        { part: "close", name: "close", y: 290, lengths: [120] },
        {
          part: "sign",
          name: "signature, name",
          y: 324,
          lengths: [100, 130],
          tone: "action",
        },
        { part: "enc", name: "enclosure", y: 382, lengths: [70] },
      ]),
    },
    optional: {
      head: ["Optional part", "Job"],
      rows: [
        ["Reference no.", "find it in a file"],
        ["Attention line", "one person in a firm"],
        ["Ref. initials", "writer and typist"],
        ["Encl.", "what lies in it"],
        ["cc", "who else gets it"],
        ["P.S.", "one last point"],
      ],
    },
    pairs: {
      head: ["You start with", "You close with"],
      rows: [
        ["Dear Sir or Madam", "Yours faithfully"],
        ["Dear Ms Akter", "Yours sincerely"],
        ["In American letters", "Sincerely"],
      ],
    },
    styles: {
      label:
        "Three small letters. In full block everything starts at the left. In modified block the date and the close stand right of the middle. Semi block is the same, and the first line of each paragraph is moved in.",
      draw: [
        small(10, "full", "full block", 0, 0),
        small(240, "modified", "modified", 84, 0),
        small(470, "semi", "semi block", 84, 26),
      ],
    },
    complaint: {
      steps: [
        "Background: what you ordered, and when",
        "Problem: what is wrong, and what it did to you",
        "Solution: what they should do, and by when",
        "Warning, only if needed",
        "Closing: polite, waiting for an answer",
      ],
    },
    reply: {
      steps: [
        "Thank them for telling you",
        "Show that you understand the trouble",
        "Say what your check has found",
        "Give the decision: repair, money back, or no",
        "End with something good for the future",
      ],
    },
    write: {
      steps: [
        "Heading, date, inside address, at the left",
        "Subject and salutation",
        "Body: why you write, the facts, what you want",
        "Matching close, signature, name and title",
        "Enclosure and copies, if there are any",
      ],
    },
  },
  scenes: [
    {
      id: "parts",
      title: "The parts of a letter",
      lines: [
        {
          say: "A firm gets fifty letters a day. Because each has its parts in the same places, one look tells who wrote, when, and why.",
          cue: "letter",
        },
        {
          say: "On top is the heading: your own address, or the printed letterhead of your firm. Below it comes the full date.",
          cue: "letter:heading,date",
        },
        {
          say: "The inside address is that of the receiver: name, title, firm and address, always at the left. It is the same as on the envelope.",
          cue: "letter:inside",
        },
        {
          say: "Then a subject line, and the salutation. In some books the subject stands below the salutation. Both are in use.",
          cue: "letter:subject,salute",
        },
        {
          say: "After the body come the formal close, room for your signature, and below it your name and title.",
          cue: "letter:body,close,sign",
        },
      ],
    },
    {
      id: "optional",
      title: "The small parts",
      lines: [
        {
          say: "Greeting and close belong together. If you don't know the name, write Dear Sir or Madam, and close with Yours faithfully.",
          cue: "pairs:1",
        },
        {
          say: "If you know the name, use it, and close with Yours sincerely.",
          cue: "pairs:2",
        },
        {
          say: "Other parts are optional. A reference number helps to find the letter, and an attention line sends it to one person.",
          cue: "optional:2",
        },
        {
          say: "Reference initials show who wrote the letter, in capitals, and who typed it, in small letters.",
          cue: "optional:3",
        },
        {
          say: "A postscript stands after everything else. It adds one point, or makes the most important one stand out.",
          cue: "optional:6",
        },
      ],
      stop: {
        question:
          "A letter begins with Dear Sir or Madam. How should it close in British style?",
        choices: [
          "Yours sincerely",
          "Yours faithfully",
          "Yours lovingly",
          "Best wishes",
        ],
        answer: 1,
        because:
          "No name at the top goes with Yours faithfully. Yours sincerely needs a name, and the other two are for friends.",
      },
    },
    {
      id: "styles",
      title: "Three layouts",
      lines: [
        {
          say: "In full block, every line starts at the left. It is the easiest one, so use it in the exam.",
          cue: "styles:full",
        },
        {
          say: "In modified block, the date and the close move to the right of the middle. The rest stays at the left.",
          cue: "styles:modified",
        },
        {
          say: "Semi block does the same, and also moves the first line of each paragraph in.",
          cue: "styles:semi",
        },
      ],
    },
    {
      id: "complaint",
      title: "Complain, and answer",
      lines: [
        {
          say: "A complaint should get you a repair. So give facts, not anger. Start with the order: what, how many, when.",
          cue: "complaint:1",
        },
        {
          say: "Then say what is wrong, and what harm it did to you.",
          cue: "complaint:2",
        },
        {
          say: "Say clearly what you want and by which date. A warning comes only when nothing else helps.",
          cue: "complaint:4",
        },
        {
          say: "To answer a complaint, thank the customer first, and show that you understand.",
          cue: "reply:2",
        },
        {
          say: "Tell what you found before you give the decision. If the answer is no, offer something else. Never blame the customer.",
          cue: "reply:5",
        },
      ],
      stop: {
        question: "Which sentence belongs in a good letter of complaint?",
        choices: [
          "Your firm is a gang of thieves.",
          "We hope that something can be done some day.",
          "Please replace the three cracked bowls by 12 June.",
          "The bowls were not very nice, to be honest.",
        ],
        answer: 2,
        because:
          "It says what is wrong, what you want and until when. Insults close the door, and vague wishes give the firm nothing to do.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Lay out the page first. Heading, date, inside address, subject and salutation bring marks before you write one sentence.",
          cue: "write:2",
        },
        {
          say: "Give the body three short paragraphs: why you write, the facts, and what should happen now.",
          cue: "write:3",
        },
        {
          say: "Use the close that fits the salutation. Then sign, and put your name and title below.",
          cue: "write:4",
        },
        {
          say: "When you are asked for the parts, draw this page, label it, and give each part one line. Then add the optional ones.",
          cue: "letter",
        },
      ],
    },
  ],
  practice: (rand) => {
    const one = rand.of(complaints);
    const [greeting, close, wrong, why] = rand.of([
      [
        "Dear Sir or Madam",
        "Yours faithfully",
        "Yours sincerely",
        "No name is known, so it is Yours faithfully.",
      ],
      [
        "Dear Dr Sultana",
        "Yours sincerely",
        "Yours faithfully",
        "The name is known, so it is Yours sincerely.",
      ],
      [
        "Dear Mr Hoque",
        "Yours sincerely",
        "Yours faithfully",
        "The name is known, so it is Yours sincerely.",
      ],
    ] as const);
    const [part, job] = rand.of([
      [
        "Inside address",
        "gives the name, title, firm and address of the person who gets the letter",
      ],
      [
        "Reference initials",
        "shows who wrote the letter and who typed it, such as MR:sa",
      ],
      ["Attention line", "sends a letter to a firm on to one person in it"],
      ["Enclosure note", "tells that a price list lies in the envelope too"],
      ["Postscript", "adds one more point below the signature"],
    ] as const);
    const [style, look] = rand.of([
      ["Full block", "Every line starts at the left margin."],
      [
        "Modified block",
        "The date and the close stand right of the middle. Paragraphs start at the left margin.",
      ],
      [
        "Semi block",
        "The date and the close stand right of the middle. The first line of each paragraph is moved in.",
      ],
    ] as const);
    return [
      order(
        rand,
        "Put these parts of a letter in order, from the top of the page.",
        [
          "Heading",
          "Date",
          "Inside address",
          "Salutation",
          "Body",
          "Complimentary close",
          "Signature",
        ],
        "First who writes and when, then to whom. The greeting opens the body, and the close ends it.",
      ),
      sort(
        rand,
        "Which parts does every letter need, and which are optional?",
        {
          "Every letter": rand.mix(required).slice(0, 3),
          Optional: rand.mix(optional).slice(0, 3),
        },
        "A letter without address, date, greeting, body, close and signature is not complete. The other parts are there only when they have a job.",
      ),
      choice(
        rand,
        `A British letter starts with "${greeting}". Which close fits?`,
        [close, wrong, "Yours lovingly", "See you soon"],
        why,
      ),
      choice(
        rand,
        `Which part of a letter ${job}?`,
        [
          part,
          ...rand
            .mix([
              "Inside address",
              "Reference initials",
              "Attention line",
              "Enclosure note",
              "Postscript",
              "Heading",
            ])
            .filter((name) => name !== part)
            .slice(0, 3),
        ],
        `${part}: this part ${job}.`,
      ),
      order(
        rand,
        `You bought ${one.goods} from ${one.shop}. Put your complaint in order.`,
        [
          `On 2 February we ordered ${one.goods} from you.`,
          one.fault,
          one.effect,
          one.want,
          one.warn,
          "We look forward to your answer.",
        ],
        "Background, problem, its effect, solution, warning, closing. A reader who knows the facts first will accept what you ask for.",
      ),
      choice(
        rand,
        `${look} Which layout is it?`,
        [
          style,
          ...["Full block", "Modified block", "Semi block"].filter(
            (name) => name !== style,
          ),
        ],
        "Look at two things: where the date and the close stand, and whether the paragraphs are moved in.",
      ),
      choice(
        rand,
        "You answer a customer whose claim you must refuse. In which order do you write?",
        [
          "Thanks, what you found, the refusal, another offer",
          "The refusal, what you found, thanks",
          "The mistake of the customer, the refusal, thanks",
          "Thanks, the refusal, and no reason",
        ],
        "After a refusal in the first line, nobody reads the reasons. So the facts come before the decision, and something useful comes last.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Name the parts of a business letter in order, and say in one line what each is for. Which parts are optional?",
      guide: [
        [1, "Heading or letterhead with the sender's address, and the date"],
        [
          1,
          "Inside address: name, title, firm and address of the receiver, at the left",
        ],
        [1, "Subject line and salutation, such as Dear Sir or Madam"],
        [1, "Body: why you write, the details, what should happen next"],
        [
          1,
          "Complimentary close that fits the salutation, signature, typed name and title",
        ],
        [
          1,
          "Optional: reference number, attention line, reference initials, enclosure, copy notation, postscript. A labelled drawing of the page is the shortest answer",
        ],
      ],
      figure: { label: "The layout of a letter", draw: letterDraw() },
    }),
    (rand) => {
      const one = rand.of(complaints);
      return {
        ask: `You ordered ${one.goods} from ${one.shop}. ${one.fault} Write a letter of complaint.`,
        guide: [
          [
            2,
            `Layout: your address, date, inside address (The Manager, ${one.shop}), subject, Dear Sir or Madam`,
          ],
          [1, "Background: what you ordered, how many, and the date"],
          [1, `The problem and its effect: ${one.effect}`],
          [1, `A clear wish with a date: ${one.want}`],
          [
            1,
            "Polite closing, Yours faithfully, signature and name. Encl.: a copy of the bill",
          ],
        ],
      };
    },
  ],
  past: {
    test: [
      "04c9bcf6-4f6b-48bb-a714-3a8acee1f055",
      "e2bdf4a5-a9f5-4404-a351-aa7f4c72a298",
    ],
    final: [
      "282728c3-18b8-4cd5-8681-bc303efd210c",
      "3968e880-2b53-40b5-bba7-a9531f2027fd",
      "183b9e11-4993-41fe-a814-437119726432",
      "d78c2dfa-b95c-45ac-a17e-ae0bbeef7403",
      "e2763e6e-c34c-469b-9731-4b239b3ea313",
      "fbcbd118-f8c5-4c01-bf5d-54ab44fce1e3",
    ],
  },
};
export default lesson;

function letterDraw(): Draw {
  const stage = lesson.stages?.letter;
  return stage && "draw" in stage ? stage.draw : [];
}
