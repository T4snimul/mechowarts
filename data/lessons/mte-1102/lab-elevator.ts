import { arrow, box, line, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  code,
  journey,
  oneWay,
  shaft,
  tidy,
  travelled,
} from "./parts-mte1101-c";

const lesson: Lesson = {
  id: "lab-elevator",
  course: "MTE 1102",
  title: "Control an elevator with four floors",
  topics: ["Design and simulation of an elevator control system"],
  asked:
    "An assignment: design and simulate an elevator for four floors, with calls, floor sensors, a motor, a door and a good order of stops. The board then asks how yours decides.",
  recap: "board",
  stages: {
    shaft: {
      label:
        "A shaft with four floors. The car stands at floor 2, with a closed door. A rope goes over a pulley to a counterweight. At each floor a switch tells that the car is there.",
      draw: [
        shaft(2, false),
        text(440, 110, "motor and rope", { part: "rope", at: "start" }),
        text(440, 170, "counterweight", { part: "weight", at: "start" }),
        text(440, 260, "car", { part: "car", at: "start", tone: "action" }),
        text(440, 320, "floor switches", {
          part: "switches",
          at: "start",
          tone: "action",
        }),
      ],
    },
    parts: {
      head: ["Job", "Our part"],
      rows: [
        ["Call the car", "push buttons"],
        ["Find the floor", "limit switch or IR"],
        ["Lift the car", "DC motor, L298"],
        ["Move the door", "servo"],
        ["Show the floor", "LCD or a digit"],
        ["Decide", "Arduino Mega"],
      ],
    },
    states: {
      label:
        "Four states. From idle, a call leads to moving. The wanted floor leads from moving to door open. After 3 seconds the door closes. If there are more calls the car moves again, otherwise it is idle.",
      draw: [
        box(40, 60, 190, 80, "idle", { part: "idle" }),
        box(450, 60, 190, 80, "moving", { part: "moving", tone: "action" }),
        box(450, 290, 190, 80, "door open", { part: "open" }),
        box(40, 290, 190, 80, "closing", { part: "closing" }),
        arrow(234, 100, 445, 100, { part: "idle moving" }),
        text(340, 74, "a call", { part: "idle moving" }),
        arrow(545, 144, 545, 286, { part: "moving open" }),
        text(532, 232, "at the floor", { part: "moving open", at: "end" }),
        arrow(446, 330, 235, 330, { part: "open closing" }),
        text(340, 356, "3 s", { part: "open closing" }),
        arrow(135, 286, 135, 144, { part: "closing idle" }),
        text(122, 215, "none", { part: "closing idle", at: "end" }),
        arrow(234, 288, 446, 144, { part: "closing moving" }),
        text(290, 194, "more", { part: "closing moving" }),
      ],
    },
    plan: {
      label:
        "Two plans for the calls 4, 2 and 3, with the car at floor 1. In the order of the calls it goes 1, 4, 2, 3 and travels 6 floors. When it finishes one way first, it goes 1, 2, 3, 4 and travels only 3.",
      draw: [
        [1, 2, 3, 4].map((f) => [
          line(50, 330 - (f - 1) * 80, 650, 330 - (f - 1) * 80, {
            tone: "soft",
          }),
          text(24, 330 - (f - 1) * 80, String(f)),
        ]),
        journey(70, 52, 1, [4, 2, 3], { part: "first" }),
        text(226, 46, "first call first", { part: "first" }),
        text(226, 378, "6 floors", { part: "first" }),
        journey(470, 52, 1, oneWay(1, true, [4, 2, 3]), {
          part: "way",
          tone: "action",
        }),
        text(550, 46, "one way first", { part: "way", tone: "action" }),
        text(550, 378, "3 floors", { part: "way", tone: "action" }),
      ],
    },
    read: {
      steps: code(
        "int at = -1;",
        "for (int i = 0; i < 4; i++) {",
        "  if (digitalRead(BT[i]) == LOW)",
        "    want[i] = true;",
        "  if (digitalRead(SW[i]) == LOW)",
        "    at = here = i;",
        "}",
      ),
    },
    next: {
      steps: code(
        "int next(int dir) {",
        "  int f = here + dir;",
        "  while (f >= 0 && f < 4) {",
        "    if (want[f]) return f;",
        "    f += dir;",
        "  }",
        "  return -1;",
        "}",
      ),
    },
    move: {
      steps: code(
        "if (doorBusy()) return;",
        "if (at >= 0 && want[at]) {",
        "  stopAndOpen();",
        "  want[at] = false;",
        "}",
        "if (next(dir) < 0) dir = -dir;",
        "if (next(dir) >= 0) drive(dir);",
        "else stopMotor();",
      ),
    },
    pull: {
      label:
        "Two forces on the pulley. On one side hangs the car with its load, 1000 kilograms. On the other side the counterweight, 800 kilograms. The motor lifts only the difference of 200.",
      draw: [
        path("M270 90A70 70 0 0 1 410 90", { part: "rope" }),
        line(270, 90, 270, 180, { part: "rope" }),
        line(410, 90, 410, 200, { part: "rope" }),
        box(150, 180, 224, 110, ["car + load", "600 + 400 kg"], {
          part: "car",
          tone: "action",
        }),
        path("M392 200h40v90h-40z", { part: "weight", fill: true }),
        text(446, 245, "800 kg", { part: "weight", at: "start" }),
        text(340, 350, "motor lifts 200 kg at 1 m/s", {
          part: "motor",
          tone: "action",
        }),
      ],
    },
    wrong: {
      head: ["Mistake", "What happens"],
      rows: [
        ["`delay`, door open", "calls get lost"],
        ["No check of `at`", "opens too early"],
        ["`here` never set", "car runs too far"],
        ["No brake", "car sinks"],
        ["`want` not cleared", "stops for ever"],
      ],
    },
    board: {
      points: [
        "Say your parts, and one reason for each",
        "Draw the states: idle, moving, open, closing",
        "Finish one way first, then turn. It saves way and energy",
        "Door opens only at a floor, with the motor stopped",
        "$P = (m_{car} + m_{load} - m_{cw})\\,g\\,v$",
      ],
    },
  },
  scenes: [
    {
      id: "parts",
      title: "What it needs",
      lines: [
        {
          say: "Four floors, one car, and people who press buttons at the same time. This is a complete mechatronic system.",
          cue: "shaft:shaft,floors,car",
        },
        {
          say: "At each floor sits a switch. The car presses it, and so the controller knows where the car is.",
          cue: "shaft:switches,car",
        },
        {
          say: "For each job choose one part, and have a reason. A limit switch is cheap and sure, and an infrared sensor does not wear out.",
          cue: "parts",
        },
      ],
      stop: {
        question:
          "The car is between floor 2 and floor 3. What do the four floor switches say?",
        say: "The car is between two floors. What do the four floor switches say?",
        choices: [
          "Two of them are pressed",
          "None is pressed",
          "All are pressed",
          "The nearest one is pressed",
        ],
        answer: 1,
        because:
          "No switch is touched there. So the program has to remember the last floor, and the direction.",
      },
    },
    {
      id: "states",
      title: "Four states",
      lines: [
        {
          say: "Don't begin with code. Draw what the elevator can be: idle, moving, open or closing. It is always in exactly one state.",
          cue: "states",
        },
        {
          say: "A call starts the motor. Only the switch of a wanted floor leads to an open door.",
          cue: "states:idle,moving,open",
        },
        {
          say: "After three seconds the door closes. If more calls wait, it moves on. Otherwise it rests.",
          cue: "states:open,closing,idle",
        },
      ],
    },
    {
      id: "plan",
      title: "In which order?",
      lines: [
        {
          say: "The car is at floor one, and the calls come in the order four, two, three.",
          cue: "plan:first",
        },
        {
          say: "Who follows this order travels six floors. That is slow, and costs energy.",
          cue: "plan:first",
          formula: "3 + 2 + 1 = 6",
        },
        {
          say: "Better: go up, and stop at every wanted floor on the way. Turn only when nobody waits above. Now it is three floors.",
          cue: "plan:way",
          formula: "1 + 1 + 1 = 3",
        },
      ],
      stop: {
        question:
          "The car goes up and is at floor 2. Floors 1, 3 and 4 are wanted, and floor 1 was called first. Where does it stop next?",
        say: "The car goes up and is at floor two. Floors one, three and four are wanted, and floor one was called first. Where does it stop next?",
        choices: ["Floor 1", "Floor 4", "It waits", "Floor 3"],
        answer: 3,
        because:
          "It finishes its way up first: 3, then 4. After that it turns and goes down to 1.",
      },
    },
    {
      id: "code",
      title: "The core of the code",
      lines: [
        {
          say: "Read all buttons in every round, and remember each call. The floor switches tell where we are.",
          cue: "read",
          formula: "",
        },
        {
          say: "One small function looks for the next wanted floor in one direction. Minus one means: nobody there.",
          cue: "next",
        },
        {
          say: "At a wanted floor, stop, open, and forget this call. Nobody ahead? Then turn round.",
          cue: "move:6",
        },
        {
          say: "Don't wait with delay while the door is open. Nobody reads the buttons in this time. Look at the clock with millis.",
          text: "Don't wait with `delay` while the door is open. Nobody reads the buttons in this time. Look at the clock with `millis()`.",
          cue: "wrong:1",
        },
      ],
    },
    {
      id: "energy",
      title: "The counterweight",
      lines: [
        {
          say: "The heavy car hangs against a counterweight. It weighs as much as the car and half of the full load.",
          cue: "pull:car,weight,rope",
          formula: "m_{cw} = 600 + \\dfrac{400}{2} = 800\\text{ kg}",
        },
        {
          say: "So the motor lifts only the difference. Even with a full car, that is two hundred kilograms and not a thousand.",
          cue: "pull:motor,car,weight",
          formula: "P = 200 \\times 9.81 \\times 1 \\approx 2\\text{ kW}",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "They ask why you took this sensor and this motor. One good reason for each is enough.",
          cue: "board:1",
        },
        {
          say: "Then they press three buttons in their mind, and you say the order of the stops.",
          cue: "board:3",
        },
        {
          say: "And safety: the door opens only at a floor, and a brake holds the car when the power fails.",
          cue: "board:4",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [from, calls] = rand.of([
      [1, [3, 2, 4]],
      [2, [4, 1, 3]],
      [1, [4, 3, 2]],
      [3, [1, 4, 2]],
    ] as [number, number[]][]);
    const plain = travelled(from, calls);
    const smart = oneWay(from, true, calls);
    const less = travelled(from, smart);
    const car = rand.of([500, 700, 900]);
    const load = rand.of([200, 300, 400]);
    const weight = car + 200;
    const speed = rand.of([0.5, 1, 1.5]);
    const push = (car + load - weight) * 9.81 * speed;
    const stops = rand.of([2, 3]);
    const between = rand.of([3, 4, 6]);
    const seconds = stops * 5 + 3 * between;
    const chain = (floors: number[]) => [from, ...floors].join(", ");
    return [
      number(
        `The car stands at floor ${from}. The calls come in the order ${calls.join(", ")}, and a simple program follows this order. How many floors does the car travel?`,
        plain,
        "floors",
        `It goes ${chain(calls)}. Add the floors between the stops: ${plain}.`,
        0,
      ),
      number(
        `The same calls: the car is at floor ${from} and begins upward, and the wanted floors are ${calls.join(", ")}. Now it finishes one way before it turns. How many floors does it travel?`,
        less,
        "floors",
        `It goes ${chain(smart)}. That is ${less} instead of ${plain}.`,
        0,
      ),
      push === 0
        ? number(
            `A car of ${car} kg with a load of ${load} kg hangs against a counterweight of ${weight} kg. Which mass does the motor lift?`,
            0,
            "kg",
            `$${car} + ${load} - ${weight} = 0$. Both sides are equal, so the motor only has to beat the friction.`,
          )
        : number(
            `A car of ${car} kg with a load of ${load} kg goes up with ${speed} m/s. The counterweight has ${weight} kg. Which power does it need, without friction? Take g = 9.81 m/s².`,
            push / 1000,
            "kW",
            `The difference is $${car} + ${load} - ${weight} = ${car + load - weight}$ kg. $P = ${car + load - weight} \\times 9.81 \\times ${speed} = ${tidy(push, 0)}$ W.`,
          ),
      number(
        `Going from floor 1 to floor 4 the car makes ${stops} stops, the last one at floor 4. Each floor takes ${between} s of travel, and each stop 5 s for the door. After how many seconds is the last door closed?`,
        seconds,
        "s",
        `Three floors take $3 \\times ${between} = ${3 * between}$ s, and the doors $${stops} \\times 5 = ${stops * 5}$ s. Together ${seconds} s.`,
      ),
      order(
        rand,
        "The car is on its way to a wanted floor. Put the steps in order.",
        [
          "The switch of the floor is pressed",
          "The motor stops, and the brake holds",
          "The door opens",
          "The door stays open for 3 seconds",
          "The door closes",
          "The motor starts for the next call",
        ],
        "The door moves only while the car stands, and the car moves only while the door is closed.",
      ),
      sort(
        rand,
        "Input or output of the controller?",
        {
          Input: ["Call buttons", "Floor switches", "Light beam in the door"],
          Output: ["Motor driver", "Door servo", "Floor display"],
        },
        "Inputs tell where the car and the people are. Outputs move something or show something.",
      ),
      choice(
        rand,
        "Somebody presses a button while the door is open, and the call is lost. What is the best cure?",
        [
          "Measure the 3 seconds with `millis()`, and read the buttons all the time",
          "Use a longer `delay` for the door",
          "Take a stronger motor",
          "Read the buttons only at floor 1",
        ],
        "During a `delay` the program does nothing else. With `millis()` it compares times, and goes on reading.",
      ),
    ];
  },
  viva: [
    {
      ask: "How does your elevator know its floor?",
      say: "At every floor there is a limit switch. The car presses it, the pin reads LOW, and the program stores this floor.",
    },
    {
      ask: "Why a limit switch and not an IR sensor?",
      say: "It is cheap, simple, and light or dust doesn't disturb it. An IR sensor doesn't wear out, because nothing touches it.",
    },
    {
      ask: "In which order does your car stop?",
      say: "It finishes one direction first and stops at all wanted floors on the way. Then it turns. This saves way and energy.",
    },
    {
      ask: "What if two people press at the same time?",
      say: "Every call is stored in a list. The program doesn't lose any, and serves them in the direction of travel.",
    },
    {
      ask: "Which states does your program have?",
      say: "Idle, moving, door open and door closing.",
    },
    {
      ask: "How do you make sure that the door never opens between two floors?",
      say: "The code opens it only when a floor switch is pressed and the motor is stopped.",
    },
    {
      ask: "Why is there a counterweight?",
      say: "It balances the car and about half of the load. So the motor lifts only the difference, and needs less power.",
    },
    {
      ask: "Why a geared DC motor for the car?",
      say: "It is easy to reverse and to control with PWM, and the gears give a large torque at a low speed.",
    },
    {
      ask: "Why a servo for the door?",
      say: "It goes to a fixed angle and stays there. So open and closed are just two angles.",
    },
    {
      ask: "What happens when the power fails?",
      say: "A brake with a spring closes by itself and holds the car. The brake needs power to open, not to hold.",
    },
    {
      ask: "Why a Mega and not an Uno?",
      say: "Buttons inside and outside, switches, LCD, motor and door need more than twenty pins. The Mega has 54 digital ones.",
    },
  ],
};
export default lesson;
