import { chain, circle, line, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";

const block = (x: number, y: number, w: number, h: number) =>
  path(`M${x} ${y}h${w}v${h}h${-w}z`, { tone: "soft" });

const compass = ["north", "east", "south", "west"];
const digits = [
  "oh",
  "one",
  "two",
  "three",
  "four",
  "five",
  "six",
  "seven",
  "eight",
  "nine",
];

const lesson: Lesson = {
  id: "lab-telephoning",
  course: "Hum 1228",
  title: "On the telephone, and giving directions",
  topics: ["Telephoning and Direction", "Telephoning"],
  asked:
    "The syllabus of this sessional names it twice, for listening and for speaking. We have no old papers of it. The usual exercises: play a call, take a message, follow a way on a map.",
  recap: "keep",
  stages: {
    call: {
      label:
        "Five boxes in a row that make up a phone call: greet, say who, say why, check, close.",
      draw: [
        chain(["greet", "who", "why", "check", "bye"], {
          y: 130,
          h: 90,
          gap: 30,
        }),
        text(340, 290, "This is Rumi Paul from ...", {
          part: "2",
          only: true,
        }),
        text(340, 250, "Good morning.", { part: "1", only: true }),
        text(340, 250, "I'm calling about ...", { part: "3", only: true }),
        text(340, 250, "Let me read that back.", { part: "4", only: true }),
        text(340, 290, "Thank you for your help.", { part: "5", only: true }),
      ],
    },
    phrases: {
      head: ["You want to", "Say"],
      rows: [
        ["reach somebody", "Could I speak to Mr Ali, please?"],
        ["let him wait", "Could you hold the line, please?"],
        ["connect him", "I'll put you through."],
        ["take a message", "Can I take a message?"],
        ["hear it again", "Could you repeat that, please?"],
      ],
    },
    numbers: {
      head: ["You see", "You say"],
      rows: [
        ["0", "oh or zero"],
        ["55", "double five"],
        ["01755", "oh one seven, double five"],
        ["B or D?", "B for Bravo, D for Delta"],
        ["15 or 50?", "one five, or five zero"],
      ],
    },
    map: {
      label:
        "A street map. You start at the bottom and go up. The way passes a first side street and turns right into the second one. On the right side of it stands the clinic, opposite the bank. A mosque stands at the first corner.",
      draw: [
        block(10, 330, 230, 80),
        block(10, 150, 230, 120),
        block(10, -8, 230, 98),
        block(310, 330, 360, 80),
        block(310, 150, 360, 120),
        block(310, -8, 360, 98),
        text(126, 372, "park", { tone: "soft" }),
        text(126, 210, "mosque", { part: "mosque" }),
        text(560, 40, "bank", { part: "bank" }),
        path("M480 158h170v64h-170z", { part: "clinic", tone: "action" }),
        text(565, 190, "clinic", { part: "clinic", tone: "action" }),
        circle(275, 396, 9, [], { part: "start way" }),
        path("M275 384V120H540m-14 -9l14 9l-14 9", {
          part: "way",
          tone: "action",
        }),
        text(420, 300, "1st right", { part: "first", small: true }),
        line(284, 300, 350, 300, { part: "first", dashed: true }),
        text(400, 62, "2nd right", { part: "second", small: true }),
        text(330, 372, "you", { part: "start", at: "start" }),
      ],
    },
    where: {
      head: ["Word", "Means"],
      rows: [
        ["go past the mosque", "leave it behind you"],
        ["opposite the bank", "on the other side of the street"],
        ["next to it", "wall to wall"],
        ["at the corner", "where two streets meet"],
        ["the second turning", "count the streets"],
      ],
    },
    keep: {
      points: [
        "Greet, say who you are, say why you call",
        "Spell names, say numbers one by one",
        "Read the message back",
        "Directions: start, go past, turn, arrive",
        "Count streets, and name something big to see",
      ],
    },
  },
  scenes: [
    {
      id: "call",
      title: "A call has five parts",
      lines: [
        {
          say: "On the phone nobody sees you nod. Your voice has to do all the work, so the call follows a fixed plan.",
          cue: "call",
        },
        {
          say: "Greet, and at once say your name and where you call from.",
          cue: "call:1,2",
        },
        {
          say: "Then say in one sentence why you call. I'm calling about the broken printer.",
          cue: "call:3",
        },
        {
          say: "If the person is not there, leave a message: your name, your number, the reason, and when you can be reached.",
          cue: "phrases:4",
        },
        {
          say: "Before you close, read the facts back. Then thank the other one, and say goodbye.",
          cue: "call:4,5",
        },
      ],
      stop: {
        question:
          "Somebody wants to talk to your boss, who is in a meeting. What do you say?",
        choices: [
          "He is not here. Bye.",
          "Who are you?",
          "I'm afraid he is in a meeting. Can I take a message?",
          "Call again some other day.",
        ],
        answer: 2,
        because:
          "It gives the reason politely, and offers help. The others end the call, and the caller has reached nothing.",
      },
    },
    {
      id: "numbers",
      title: "Names and numbers",
      lines: [
        {
          say: "Most mistakes on the phone are wrong names and wrong numbers. So say digits one by one, in small groups.",
          cue: "numbers:3",
        },
        {
          say: "In English, zero is often read as oh, and two equal digits as double five.",
          cue: "numbers:2",
        },
        {
          say: "Some letters sound alike. So add a word that everybody knows: B for Bravo, D for Delta.",
          cue: "numbers:4",
        },
        {
          say: "Fifteen and fifty sound alike too. Ask: one five, or five zero?",
          cue: "numbers:5",
        },
      ],
    },
    {
      id: "map",
      title: "Showing the way",
      lines: [
        {
          say: "Somebody asks: how do I get to the clinic? First make sure that both of you start at the same place.",
          cue: "map:start,clinic",
        },
        {
          say: "Go straight on, past the mosque. Don't take the first street on the right.",
          cue: "map:way,mosque,first",
        },
        {
          say: "Take the second turning on the right. The clinic is on your right, opposite the bank.",
          cue: "map:way,second,clinic,bank",
        },
        {
          say: "Give few steps, count the streets, and name things that can be seen from far away.",
          cue: "where:2",
        },
        {
          say: "Left and right change when you turn. So always think of the direction in which the other one is walking.",
          cue: "map:way",
        },
      ],
      stop: {
        question: "The shop is opposite the school. Where is it?",
        choices: [
          "On the other side of the street, facing the school",
          "Behind the school",
          "Wall to wall with the school",
          "At the end of the street",
        ],
        answer: 0,
        because:
          "Opposite means face to face across the street. Wall to wall would be next to.",
      },
    },
    {
      id: "wrong",
      title: "What goes wrong",
      lines: [
        {
          say: "On the phone, don't say I am Rumi. Say: this is Rumi, or Rumi speaking.",
          cue: "phrases:1",
        },
        {
          say: "Don't act as if you had understood. Ask once more, and nobody will mind.",
          cue: "phrases:5",
        },
        {
          say: "And don't just hang up. End with thanks, and a goodbye that the other one can answer.",
          cue: "call:5",
        },
      ],
    },
    {
      id: "keep",
      title: "What to remember",
      lines: [
        {
          say: "Greet, who, why, check, goodbye.",
          cue: "keep:1",
        },
        {
          say: "Spell names, say numbers in groups, and read the message back.",
          cue: "keep:3",
        },
        {
          say: "For the way: the start, what to go past, which turning, and what stands beside the goal.",
          cue: "keep:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [a, b, c] = [
      rand.of([2, 3, 4]),
      rand.of([5, 6, 7]),
      rand.of([1, 8, 9]),
    ];
    const start = rand.of([0, 1, 2, 3]);
    const turns = rand.of([
      ["right", "right"],
      ["left", "right"],
      ["left", "left"],
      ["right", "left", "right"],
      ["left", "right", "left"],
    ]);
    const end = turns.reduce(
      (way, turn) => (way + (turn === "right" ? 1 : 3)) % 4,
      start,
    );
    const [want, say, others] = rand.of([
      [
        "ask the caller to wait a moment",
        "Could you hold the line, please?",
        [
          "Stay there!",
          "Could you keep the phone, please?",
          "Wait me a minute.",
        ],
      ],
      [
        "connect the caller with somebody else",
        "I'll put you through to the workshop.",
        [
          "I'll throw you to the workshop.",
          "I'll put you off to the workshop.",
          "I give you the workshop now.",
        ],
      ],
      [
        "say who is speaking",
        "This is Tania Roy speaking.",
        [
          "I am Tania Roy speaking you.",
          "Here is Tania Roy talking.",
          "Me is Tania Roy.",
        ],
      ],
    ] as const);
    return [
      order(
        rand,
        "Put this call in order.",
        [
          "Good morning, Delta Tools. How can I help you?",
          "Good morning. This is Nabil from Kushtia. Could I speak to Ms Sen, please?",
          "I'm afraid she is out. Can I take a message?",
          "Yes, please. Could she call me back about the drill? My number is 0191 335 408.",
          "Of course. Let me read that back: 0191, 335, 408.",
          "That's right. Thank you, goodbye.",
        ],
        "The one who is called speaks first. The message comes after the offer to take it, and the check comes before goodbye.",
      ),
      number(
        `You hear a room number: "${digits[a]}, double ${digits[b]}, ${digits[c]}". Which number do you write?`,
        a * 1000 + b * 110 + c,
        "",
        `Double ${digits[b]} means two of them: ${a}, ${b}, ${b}, ${c}. So it is ${a * 1000 + b * 110 + c}.`,
        0.001,
      ),
      choice(
        rand,
        `You walk ${compass[start]}. You turn ${turns.join(", then ")}. In which direction do you walk now?`,
        [
          `To the ${compass[end]}`,
          ...compass
            .filter((_, i) => i !== end)
            .map((name) => `To the ${name}`),
        ],
        `Turn right, and north becomes east, east becomes south, and so on. Turn left, and it goes the other way round. At the end you walk ${compass[end]}.`,
      ),
      choice(
        rand,
        `On the phone you want to ${want}. What do you say?`,
        [say, ...others],
        "These are fixed phrases. Learn them as a whole, because word by word they come out wrong.",
      ),
      sort(
        rand,
        "Who says it: the person who calls, or the person who answers?",
        {
          "Who calls": [
            "I'm calling about your advert.",
            "Could I speak to Mr Barua, please?",
          ],
          "Who answers": [
            "Who's calling, please?",
            "I'll put you through.",
            "Can I take a message?",
          ],
        },
        "The caller has a reason and wants somebody. The one who answers finds out who it is, connects, or takes the message.",
      ),
      order(
        rand,
        "Tell a visitor the way to the museum. Put it in order.",
        [
          "Go out of the station and turn left.",
          "Go straight on until you see a red bridge.",
          "Don't cross it. Turn right just before it.",
          "Take the next street on the left.",
          "The museum is the last house there, with two stone lions.",
        ],
        "Start where the visitor stands. The bridge has to be seen before one can turn in front of it. The goal comes last, with something to recognise it by.",
      ),
      choice(
        rand,
        "You could not catch the surname of a caller. What is best?",
        [
          "Could you spell your surname for me, please?",
          "What?",
          "Your name is very difficult.",
          "OK, no problem, I'll write something.",
        ],
        "Asking for the spelling is normal and polite. A wrong name makes the whole message useless.",
      ),
    ];
  },
  viva: [
    {
      ask: "How do you begin a formal phone call?",
      say: "I greet, say my name and where I call from, and then the reason: Good morning, this is Rumi Paul from Bogura. I'm calling about the course.",
    },
    {
      ask: "What do you say when you want somebody to wait?",
      say: "Could you hold the line for a moment, please?",
    },
    {
      ask: "The person who is wanted is not there. What do you do?",
      say: "I say that I'm afraid he is not available, give a reason if I may, and offer to take a message.",
    },
    {
      ask: "What belongs in a phone message?",
      say: "The caller's name and number, the date and time, the reason, and what should be done.",
    },
    {
      ask: "How do you say the number 0 1 7 double 4 in English?",
      say: "Oh one seven, double four. Zero in place of oh is right too.",
    },
    {
      ask: "Why do we spell with words, such as D for Delta?",
      say: "Because letters such as B, D and P sound alike on the phone. A known word makes them clear.",
    },
    {
      ask: "What is the difference between opposite and next to?",
      say: "Opposite is on the other side of the street, face to face. Next to is on the same side, side by side.",
    },
    {
      ask: "Tell me the way from this room to the main gate.",
      say: "Name the start, then the steps in order: go down the stairs, turn left, go past the library, and the gate is in front of you.",
    },
    {
      ask: "You did not understand something on the phone. What do you say?",
      say: "I'm sorry, I didn't catch that. Could you repeat it more slowly, please?",
    },
  ],
};
export default lesson;
