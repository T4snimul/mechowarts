import { arrow, box, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { code } from "./parts-cpp";
import { java, schedule, seconds, timeline } from "./parts-java";

/** Four jobs of 2 s of work and 3 s of waiting, on one core. */
const compare = [
  text(10, 34, "1 thread", { at: "start", small: true, part: "one" }),
  timeline(schedule(1, 1, 2, 3).spans, 12, 26, { part: "one" }),
  text(10, 212, "4 threads", { at: "start", small: true, part: "many" }),
  timeline(schedule(4, 1, 2, 3).spans, 100, 26, { part: "many" }),
  seconds(350, 26, 20),
];

const lesson: Lesson = {
  id: "java-threads",
  course: "CSE 2187",
  title: "Threads in Java",
  topics: ["Threads", "Concept of Threading"],
  asked:
    "In three of the eight finals, 2021 to 2023, for 2 to 4 marks: what multithreading is, why it is faster, and a program that starts threads with the Runnable interface.",
  recap: "write",
  stages: {
    inside: {
      label:
        "One program. On top its memory with the objects, which all threads share. Below, three threads for the sensor, the motor and the screen, each with its own stack.",
      draw: [
        path("M15 0H665V405H15z", { tone: "soft", dashed: true }),
        box(45, 30, 590, 90, "objects in memory, shared by all", {
          part: "shared",
        }),
        ["sensor", "motor", "screen"].map((name, i) => [
          arrow(135 + i * 205, 194, 135 + i * 205, 126, { part: "shared" }),
          box(45 + i * 205, 200, 180, 90, ["thread", name], {
            part: "threads",
            tone: "action",
          }),
          box(45 + i * 205, 305, 180, 70, "own stack", { part: "stack" }),
        ]),
      ],
    },
    compare: {
      label:
        "Four jobs, each works for 2 seconds and then waits for 3. One thread does them one after the other and needs 20 seconds. Four threads on one core work while the others wait, and need 11 seconds.",
      draw: compare,
    },
    cores: {
      label:
        "Four jobs that only work, 2 seconds each. One core needs 8 seconds. Four cores do them side by side in 2 seconds.",
      draw: [
        text(10, 34, "1 core", { at: "start", small: true, part: "one" }),
        [0, 1, 2, 3].map((job) =>
          timeline(
            [{ lane: 0, works: true, from: job * 2, to: job * 2 + 2 }],
            12,
            64,
            {
              part: "one",
            },
          ),
        ),
        text(10, 212, "4 cores", { at: "start", small: true, part: "many" }),
        timeline(schedule(4, 4, 2, 0).spans, 100, 64, { part: "many" }),
        seconds(350, 64, 8, 2),
      ],
    },
    job: {
      steps: code(
        "class Job implements Runnable {",
        "  public void run() {",
        "    System.out.println(",
        '      "ready");',
        "  }",
        "}",
      ),
    },
    start: {
      steps: code(
        "for (int i = 0; i < 3; i++) {",
        "  Job job = new Job();",
        "  Thread t = new Thread(job);",
        "  t.start();",
        "}",
      ),
    },
    child: {
      steps: code(
        "class Blink extends Thread {",
        "  public void run() {",
        "    System.out.println(",
        '      "tick");',
        "  }",
        "}",
        "new Blink().start();",
      ),
    },
    calls: {
      head: ["`t.start()`", "`t.run()`"],
      rows: [
        ["a new thread", "no new thread"],
        ["both go on", "`main` has to wait"],
        ["once for each `t`", "as often as you like"],
      ],
    },
    life: {
      label:
        "The life of a thread. New goes to Runnable with start. From Runnable it can go to Waiting with sleep and come back when the time is over. When run ends, it is Terminated.",
      draw: [
        box(10, 60, 120, 70, "New", { part: "new" }),
        arrow(134, 95, 254, 95, { part: "new run", tone: "action" }),
        text(194, 28, "start( )", { part: "new run", tone: "action" }),
        box(260, 60, 160, 70, "Runnable", { part: "run" }),
        arrow(424, 95, 504, 95, { part: "end" }),
        text(464, 28, "run( ) ends", { part: "end" }),
        box(510, 60, 165, 70, "Terminated", { part: "end" }),
        arrow(300, 134, 300, 274, { part: "wait" }),
        arrow(380, 274, 380, 134, { part: "wait" }),
        text(280, 204, "sleep( )", { part: "wait", at: "end" }),
        text(400, 204, "time is over", { part: "wait", at: "start" }),
        box(260, 280, 160, 70, "Waiting", { part: "wait" }),
      ],
    },
    write: {
      steps: [
        "Thread: one line of work inside a program",
        "Faster: others work while one waits, and every core is used",
        "`class Job implements Runnable`",
        "`public void run()` holds the work",
        "`new Thread(new Job()).start();`",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "Many things at once",
      lines: [
        {
          say: "A robot reads its sensor, turns its motor and shows a screen. If it did one after the other, the motor would wait for the screen.",
          cue: "inside:threads",
        },
        {
          say: "A thread is one line of work inside a program. Multithreading means that several of them run at the same time.",
          text: "A **thread** is one line of work inside a program. **Multithreading** means that several of them run at the same time.",
          cue: "inside:threads",
        },
        {
          say: "All threads of a program share its objects. So one can read what another one has measured.",
          cue: "inside:shared,threads",
        },
        {
          say: "Only the stack is their own. It holds the variables of the functions that a thread is in.",
          text: "Only the **stack** is their own. It holds the variables of the functions that a thread is in.",
          cue: "inside:stack,threads",
        },
      ],
    },
    {
      id: "fast",
      title: "Why it is faster",
      lines: [
        {
          say: "Most jobs wait a lot: for a file, for the network, or for a sensor. With one thread, the processor waits with them.",
          cue: "compare:one",
        },
        {
          say: "With four threads, the next job works while the first one waits. The same four jobs are done in about half of the time.",
          text: "With four threads, the next job works while the first one waits. The same four jobs take 11 s, and not 20 s.",
          cue: "compare:many",
        },
        {
          say: "And if the processor has several cores, threads really work at the same moment.",
          cue: "cores:one,many",
          formula: "\\text{time} \\approx \\dfrac{\\text{work}}{\\text{cores}}",
        },
      ],
      stop: {
        question:
          "One core, and four jobs that never wait. Each works for 2 s. How long do four threads need?",
        say: "There is one core, and there are four jobs that never wait. Each works for two seconds. How long do four threads need?",
        choices: ["2 s", "About 8 s", "4 s", "Half a second"],
        answer: 1,
        because:
          "One core does one thing at a time, so the work is still $4 \\times 2 = 8$ s. Threads only help when somebody waits, or when there are more cores.",
      },
    },
    {
      id: "make",
      title: "Two ways to make a thread",
      lines: [
        {
          say: "The first way: your class implements the interface Runnable. It has to have a function called run, with the work in it.",
          text: "The first way: your class implements the interface `Runnable`. It has to have a function called `run`, with the work in it.",
          cue: "job:6",
        },
        {
          say: "Then give your object to a new thread, and call start. A loop makes as many as you need, here three.",
          text: "Then give your object to a new `Thread`, and call `start`. A loop makes as many as you need, here three.",
          cue: "start:5",
        },
        {
          say: "The second way: your class extends Thread. That is shorter, but then it can't have another base class.",
          text: "The second way: your class extends `Thread`. That is shorter, but then it can't have another base class.",
          cue: "child:7",
        },
        {
          say: "In both ways you write run, but you call start. If you call run yourself, it is a normal call, and no new thread is made.",
          text: "In both ways you write `run`, but you call `start`. If you call `run` yourself, it is a normal call, and no new thread is made.",
          cue: "calls:2",
        },
      ],
      stop: {
        question: "Why do many programmers like `Runnable` more?",
        say: "Why do many programmers like Runnable more?",
        choices: [
          "Its threads run faster",
          "It starts by itself",
          "It needs no `run`",
          "The class can still extend another one",
        ],
        answer: 3,
        because:
          "Java allows only one base class, and `extends Thread` uses it up. Interfaces have no such limit. The speed is the same.",
      },
    },
    {
      id: "life",
      title: "Who runs when",
      lines: [
        {
          say: "After start, a thread is ready to run. The system decides when each one gets its turn.",
          cue: "life:new,run",
        },
        {
          say: "So the lines of two threads can come in any order, and the order can be different each time.",
          cue: "life:run",
        },
        {
          say: "A thread can also sleep for a moment. When its run is over, it ends, and you can't start it again.",
          text: "A thread can also sleep for a moment. When its `run` is over, it ends, and you can't start it again.",
          cue: "life:wait,end",
        },
        {
          say: "Careful when two threads change the same number: one change can get lost. The word synchronized lets them in one by one.",
          text: "Careful when two threads change the same number: one change can get lost. The word `synchronized` lets them in one by one.",
          cue: "inside:shared,threads",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define a thread, and say that several of them share one program.",
          cue: "write:1",
        },
        {
          say: "For the speed, give both reasons, and draw the two time lines with their waiting times.",
          cue: "write:2",
        },
        {
          say: "For the program, write the class with Runnable first. Don't forget public in front of run.",
          text: "For the program, write the class with `Runnable` first. Don't forget `public` in front of `run`.",
          cue: "write:4",
        },
        {
          say: "Then a loop in main, with a new thread and start.",
          text: "Then a loop in `main`, with a new thread and `start`.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const files = rand.of([5, 6, 8]);
    const wait = rand.of([3, 4]);
    const cores = rand.of([2, 4]);
    const work = rand.of([24, 32, 40]);
    const threads = rand.of([3, 4, 5]);
    const lines = rand.of([2, 6]);
    return [
      number(
        `A program loads ${files} files from the network. Each one takes ${wait} s, and nearly all of that is waiting. How many seconds does it save with ${files} threads in place of one?`,
        files * wait - wait,
        "s",
        `One after the other takes ${files} times ${wait} = ${files * wait} s. With ${files} threads all of them wait at the same time, so it takes about ${wait} s. That saves ${files * wait - wait} s.`,
      ),
      number(
        `A calculation needs ${work} s on one core, without any waiting. It is split evenly among ${cores * 2} threads, and the processor has ${cores} cores. How long does it take?`,
        work / cores,
        "s",
        `Only ${cores} threads can work at the same moment, one on each core: ${work} / ${cores} = ${work / cores} s. More threads than cores don't help here.`,
      ),
      number(
        `How many lines does this program print?${java(`
class Job implements Runnable {
  public void run() {
    for (int i = 0; i < ${lines}; i++)
      System.out.println("ready");
  }
}
public class Test {
  public static void main(String[] args) {
    for (int k = 0; k < ${threads}; k++)
      new Thread(new Job()).start();
  }
}`)}`,
        threads * lines,
        "",
        `There are ${threads} threads, and each one prints ${lines} lines: ${threads * lines}. Their order doesn't matter here, because all lines are the same.`,
        0.5,
      ),
      choice(
        rand,
        "Thread `a` prints `A`, and thread `b` prints `B`. `main` calls `a.start(); b.start();` What appears on the screen?",
        [
          "Both letters, and their order can change",
          "Always `A` first, because it started first",
          "Only `A`, because `b` has to be called later",
          "Always `B` first, because it started last",
        ],
        "`start` only says that a thread may run. The system decides who gets the processor first, and that can differ each time.",
      ),
      choice(
        rand,
        "`main` calls `t.run();` and not `t.start();`. What happens?",
        [
          "`main` does the work of `run` itself, and then goes on",
          "The thread `t` starts and does the work",
          "The compiler refuses the line",
          "Nothing, because `t` has not been started",
        ],
        "`run` is a normal function too, so the call is allowed. But no new thread is made, and `main` has to wait until `run` is over.",
      ),
      order(
        rand,
        "Write a program with a second thread. Put the steps in order.",
        [
          "Write `class Job implements Runnable`",
          "Put the work into its `public void run()`",
          "In `main`, make the object `new Job()`",
          "Give it to `new Thread(...)`",
          "Call `start()`",
          "The JVM calls `run()` in the new thread",
        ],
        "You write `run`, you call `start`, and the JVM calls `run`. The object with the work has to be there before the thread that gets it.",
      ),
      sort(
        rand,
        "`implements Runnable` or `extends Thread`?",
        {
          "`implements Runnable`": [
            "The class can still have another base class",
            "The object goes into `new Thread(...)`",
          ],
          "`extends Thread`": [
            "The only place for a base class is taken",
            "You call `start()` on your own object",
          ],
        },
        "Both need a `run` with the work. With `Runnable`, the work and the thread are two objects. With `Thread`, they are one.",
      ),
    ];
  },
  written: [
    (rand) => {
      const n = rand.of([3, 5, 6]);
      const word = rand.of(["belt ready", "pump on", "door closed"]);
      return {
        ask: `Write a Java program with the interface \`Runnable\`. It starts ${n} threads, and each of them prints \`${word}\`.`,
        guide: [
          [
            2,
            `The class with the work. \`run\` has to be public${java(`
class Job implements Runnable {
  public void run() {
    System.out.println("${word}");
  }
}`)}`,
          ],
          [
            1,
            `A loop in \`main\` that runs ${n} times${java(`
public class Test {
  public static void main(String[] args) {
    for (int i = 0; i < ${n}; i++) {`)}`,
          ],
          [
            1,
            `Each time a new thread gets a job, and \`start\` lets it run. The screen shows \`${word}\` ${n} times${java(`
      Thread t = new Thread(new Job());
      t.start();
    }
  }
}`)}`,
          ],
        ],
      };
    },
    () => ({
      ask: "What is multithreading? Four jobs each work for 2 s and then wait for 3 s for a sensor. Show with a drawing why four threads are faster than one, even on a single core.",
      guide: [
        [
          1,
          "Several threads, or lines of work, run in one program at the same time and share its memory",
        ],
        [
          2,
          "The drawing: one thread needs $4 \\times (2 + 3) = 20$ s. With four threads the works follow each other without a break, and the waiting times lie beside each other: $4 \\times 2 + 3 = 11$ s",
        ],
        [
          1,
          "The processor uses the time in which others wait. With several cores, threads also work at the same moment",
        ],
      ],
      figure: {
        label:
          "One thread needs 20 seconds for the four jobs, four threads need 11 seconds.",
        draw: compare,
      },
    }),
  ],
  past: {
    test: [],
    final: [
      "6058cd6f-9371-4b96-90ab-21a25505623d",
      "16d07e85-4aa0-4d31-b394-ba52e6fb8d12",
      "4dc93864-d5d3-4233-a6fb-2a2946cdde58",
    ],
  },
};
export default lesson;
