import { arrow, box, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { code, listing } from "../cse-2187/parts-cpp";

const lesson: Lesson = {
  id: "lab-first-class",
  course: "CSE 2188",
  title: "From a task sheet to your first class",
  topics: ["Classes and encapsulation in C++"],
  asked:
    "The second experiment in the reports of the 23 series wanted, among other things, a value that is set and read through two functions, with a check for wrong input. We have no list of the viva, so our questions follow from the code.",
  recap: "board",
  stages: {
    sheet: {
      label:
        "On the left the words of the sheet, on the right the class Battery. The charge becomes int charge. Set and show become set and get. Zero to a hundred becomes an if.",
      draw: [
        text(130, 40, "the sheet", { tone: "soft" }),
        box(380, 14, 280, 54, "class Battery", { part: "owner" }),
        path("M380 68V364H660V68", { part: "owner" }),
        ["its charge", "set, show", "0 to 100"].map((words, i) => {
          const part = ["data", "verbs", "rule"][i];
          const y = 124 + i * 92;
          return [
            box(20, y - 32, 220, 64, words, { part, dashed: true }),
            arrow(246, y, 374, y, { part }),
            text(520, y, ["int charge", "set( ), get( )", "if ( )"][i], {
              part,
              tone: "action",
            }),
          ];
        }),
      ],
    },
    guard: {
      label:
        "Main sends a value to a check. The check asks if it lies between 0 and 100. Yes leads to the charge, which is private. No leads down to the word refused.",
      draw: [
        box(10, 150, 110, 80, "main", { part: "ask" }),
        arrow(124, 190, 216, 190, { part: "ask" }),
        text(168, 158, "80", { part: "good", only: true, tone: "action" }),
        text(168, 158, "150", { part: "bad", only: true, tone: "action" }),
        path("M222 190L332 110L442 190L332 270z", {
          part: "ask",
          tone: "action",
        }),
        text(332, 190, "0 to 100 ?", { part: "ask" }),
        arrow(446, 190, 514, 190, { part: "yes" }),
        text(478, 158, "yes", { part: "yes" }),
        box(520, 150, 150, 80, "charge", { part: "yes data" }),
        text(595, 262, "private", { part: "yes data", tone: "soft" }),
        arrow(332, 274, 332, 338, { part: "no" }),
        text(352, 304, "no", { part: "no", at: "start" }),
        box(242, 344, 180, 56, "refused", { part: "no" }),
      ],
    },
    class: {
      steps: code(
        "class Battery {",
        "  int charge = 0;",
        "public:",
        "  void set(int c);",
        "  int get() { return charge; }",
        "};",
      ),
    },
    body: {
      steps: code(
        "void Battery::set(int c) {",
        "  if (c < 0 || c > 100) {",
        '    cout << "refused" << endl;',
        "    return;",
        "  }",
        "  charge = c;",
        "}",
      ),
    },
    main: {
      steps: code(
        "Battery b;",
        "b.set(80);",
        "cout << b.get() << endl;",
        "b.set(150);",
        "cout << b.get() << endl;",
      ),
    },
    errors: {
      head: ["g++ says", "Look for"],
      rows: [
        ["`is private within this context`", "`main` touches `charge`"],
        ["`expected ';' after class definition`", "the last brace"],
        ["`was not declared in this scope`", "`Battery::` is missing"],
        ["`ld returned 1 exit status`", "a body is not written"],
      ],
    },
    board: {
      points: [
        "**Class:** one thing with its data and functions",
        "`private`: only the class itself gets in",
        "`set` checks the value, `get` shows it",
        "First value in the class, so it is never unknown",
        "Show one good and one refused value",
      ],
    },
  },
  scenes: [
    {
      id: "sheet",
      title: "The words become code",
      lines: [
        {
          say: "Our own sheet: the program sets the charge of a battery and shows it. The charge must stay between zero and a hundred.",
          text: "Our own sheet: the program sets the charge of a battery and shows it. The charge must stay between 0 and 100.",
          cue: "sheet:data,verbs,rule",
        },
        {
          say: "Who has the charge? The battery. So that is the name of the class.",
          cue: "sheet:owner",
        },
        {
          say: "A thing that has to be remembered becomes data. Here it is one whole number, the charge.",
          cue: "sheet:data",
        },
        {
          say: "What you do with it becomes a function. Set and show, so we need two.",
          cue: "sheet:verbs",
        },
        {
          say: "And every must becomes an if. Put it inside the function. Then nobody can forget it.",
          text: "And every **must** becomes an `if`. Put it inside the function. Then nobody can forget it.",
          cue: "sheet:rule",
        },
      ],
    },
    {
      id: "guard",
      title: "One door with a guard",
      lines: [
        {
          say: "The charge is private. So main has only one way in, and there stands a check.",
          text: "The charge is `private`. So `main` has only one way in, and there stands a check.",
          cue: "guard:ask,data",
        },
        {
          say: "Eighty is fine. It gets in and is stored.",
          text: "80 is fine. It gets in and is stored.",
          cue: "guard:ask,good,yes",
        },
        {
          say: "A hundred and fifty is refused. The old value stays, and a message says why.",
          text: "150 is refused. The old value stays, and a message says why.",
          cue: "guard:ask,bad,no",
        },
        {
          say: "Give the charge a first value in the class. If the very first set is refused, there is no old value to keep.",
          cue: "class:2",
        },
      ],
      stop: {
        question:
          "Somebody writes only `int charge;`. Then `Battery b; b.set(150); cout << b.get();` What appears after the message?",
        say: "Somebody gives the charge no first value. The first thing main does is to set a hundred and fifty. What does get show after the message?",
        choices: [
          "100, the highest value that is allowed",
          "150, because it was set",
          "Any number, nobody can say which",
          "Nothing, it doesn't compile",
        ],
        answer: 2,
        because:
          "150 was refused, and nothing was stored before. So `charge` still holds what lay in that memory. On your computer it may even be 0, and then you don't notice the mistake.",
      },
    },
    {
      id: "build",
      title: "Small steps, each one compiled",
      lines: [
        {
          say: "Write the class with its data and the names of its functions. Compile at once. A mistake is easy to find in six lines.",
          cue: "class:6",
        },
        {
          say: "Now the body, below the class. Battery and two colons say where it belongs.",
          text: "Now the body, below the class. `Battery::` says where it belongs.",
          cue: "body:1",
        },
        {
          say: "Ask for the wrong values first, and leave. The two sides are joined with or, because no number is too small and too big at once.",
          text: "Ask for the wrong values first, and leave. The two sides are joined with `||`, or, because no number is too small and too big at once.",
          cue: "body:5",
        },
        {
          say: "What comes after that is a good value, so store it.",
          cue: "body:6",
        },
        {
          say: "In main, set a good value and print it. Then try a wrong one, and print again. It has to be eighty both times.",
          text: "In `main`, set a good value and print it. Then try a wrong one, and print again. It has to be 80 both times.",
          cue: "main:5",
        },
      ],
    },
    {
      id: "errors",
      title: "What the compiler means",
      lines: [
        {
          say: "Private within this context: main went past the guard. Don't make the data public. Call set.",
          cue: "errors:1",
        },
        {
          say: "Not declared in this scope, and the line is inside a body? You forgot the class name in front of the function.",
          cue: "errors:3",
        },
        {
          say: "Undefined reference comes at the very end, from the linker. The class promised a function, but its body is missing.",
          cue: "errors:4",
        },
      ],
      stop: {
        question:
          "The class has `void set(int c);`. Below it stands only `void set(int c) { charge = c; }`. What does the compiler complain about?",
        say: "The class has the function set. Below it, the body begins without the name of the class. What does the compiler complain about?",
        choices: [
          "`set` exists twice",
          "`charge` is private",
          "The last semicolon is missing",
          "`charge` was not declared in this scope",
        ],
        answer: 3,
        because:
          "Without `Battery::` it is a normal function, and such a function has no `charge`. Write `void Battery::set(int c)`.",
      },
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Say what a class is, and show in your code what is private and what is public.",
          cue: "board:2",
        },
        {
          say: "Explain why the data is hidden: every change goes through one function, and that one checks it.",
          cue: "board:3",
        },
        {
          say: "Then run it, and set a wrong value on purpose. The old one stays. That is encapsulation at work.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const first = rand.of([20, 30, 40]);
    const more = rand.of([25, 35, 45]);
    const over = rand.of([70, 80, 90]);
    const values = rand.of([
      [40, -5, 100, 130, 75],
      [-20, 60, 101, 0, 99],
      [55, 120, -1, 100, 200],
    ]);
    const kept = values.filter((v) => v >= 0 && v <= 100);
    return [
      sort(
        rand,
        "Another sheet: a pump has a flow and a name. You can start it, stop it and show it. The flow is never negative. What becomes what?",
        {
          "Private data": ["the flow", "the name"],
          "A function": ["start it", "stop it", "show it"],
          "An `if`": ["never negative"],
        },
        "What the pump has is data, and what you do with it is a function. A rule becomes an `if` inside the function that changes the flow.",
      ),
      number(
        `What does this program print?${listing(`
class Tank {
  int litres = 0;
public:
  void fill(int l) {
    if (l < 0 || litres + l > 100)
      return;
    litres += l;
  }
  int get() { return litres; }
};
int main() {
  Tank t;
  t.fill(${first});
  t.fill(${over + more});
  t.fill(${more});
  cout << t.get();
}`)}`,
        first + more,
        "",
        `${first} fits. ${first} + ${over + more} would be more than 100, so that call changes nothing. Then ${more} comes on top: ${first} + ${more} = ${first + more}.`,
        0.5,
      ),
      number(
        `\`set\` refuses with \`if (c < 0 || c > 100) return;\`. The calls are \`set(${values.join(")`, `set(")})\`. What does \`get()\` give at the end?`,
        kept.at(-1)!,
        "",
        `Stored are ${kept.join(", ")}, one after the other. The limits 0 and 100 are allowed. The last stored value counts, and that is ${kept.at(-1)}.`,
        0.5,
      ),
      choice(
        rand,
        "A grip force has to stay from 5 to 60. Which line refuses the wrong values?",
        [
          "`if (f < 5 || f > 60) return;`",
          "`if (f < 5 && f > 60) return;`",
          "`if (f > 5 || f < 60) return;`",
          "`if (5 < f < 60) return;`",
        ],
        "Too small or too big. With `&&` a number would have to be both at once, so nothing is ever refused.",
      ),
      order(
        rand,
        "`charge` stays private, `set` has its body below the class, and `main` comes last. Put the lines of the file in order.",
        [
          "`class Battery {`",
          "`int charge = 0;`",
          "`public:`",
          "`void set(int c);`",
          "`};`",
          "`void Battery::set(int c) { charge = c; }`",
          "`int main() { Battery b; b.set(80); }`",
        ],
        "What stands before `public:` is private. The class names the function first, and only then its body can stand below.",
      ),
      rand.of([
        () =>
          choice(
            rand,
            "Every line is accepted. But at the very end you read `ld returned 1 exit status`, and above it the name `Battery::get()`. What is missing?",
            [
              "The body of `get`",
              "The line `public:`",
              "An object in `main`",
              "The name `get` in the class",
            ],
            "The class says that `get` exists, so each line compiles. Only when everything is put together, the linker looks for the body and finds none.",
          ),
        () =>
          choice(
            rand,
            "The class has `void set(int c);`. Below it stands `void Battery::set(double c) { }`. What do you read?",
            [
              "`no declaration matches`",
              "`expected ';' after class definition`",
              "`is private within this context`",
              "Nothing, `int` and `double` fit",
            ],
            "Name, return type and arguments have to be the same in both places. The compiler doesn't find `set(double)` in the class.",
          ),
      ])(),
    ];
  },
  viva: [
    {
      ask: "What is the difference between a class and an object?",
      say: "The class is the plan. The object is a real thing made from it, with its own values in memory.",
    },
    {
      ask: "What is encapsulation?",
      say: "Data and the functions that work on it are kept together in one class, and the data is reached only through these functions.",
    },
    {
      ask: "Why is the charge private in your program?",
      say: "So that main can't write a wrong value into it. Every change has to go through set, and set checks it.",
    },
    {
      ask: "What happens when you write no public or private at all?",
      say: "In a class, everything is private then. In a struct, everything is public.",
    },
    {
      ask: "What does the double colon mean?",
      say: "It is the scope resolution operator. It says to which class the function belongs.",
    },
    {
      ask: "Can you write the body inside the class as well?",
      say: "Yes. For one short line I do that. A longer body stands below the class, so that the class stays easy to read.",
    },
    {
      ask: "Why does the class end with a semicolon?",
      say: "Because it is a declaration, and C plus plus lets me name objects right behind the brace. The semicolon ends it.",
    },
    {
      ask: "What does your program do with a wrong value?",
      say: "It prints a message and keeps the old value. I can show it: I set a hundred and fifty, and get still gives eighty.",
    },
    {
      ask: "Why does the get function exist, if it only returns the value?",
      say: "The data is private, so main can't read it either. With get, main may read it, but still can't change it.",
    },
    {
      ask: "Every line compiles, but the linker can't find a function. What did you do wrong?",
      say: "I declared it and called it, but there is no body. Or I wrote the body and forgot the class name in front of it.",
    },
  ],
};
export default lesson;
