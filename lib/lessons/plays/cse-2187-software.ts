import {
  cocomo,
  estimate,
  network,
  plan,
  robotJobs,
  tankGraph,
  tidy,
  type Class,
} from "@/data/lessons/cse-2187/parts-software";
import {
  arrow,
  box,
  dot,
  graph,
  line,
  path,
  placeIn,
  text,
  type Graph,
} from "../draw";
import type { Play } from "../types";

// ---- A fan that has to run from 30 to 60 degrees, with borders -------------

const wanted = (t: number) => t >= 30 && t <= 60;
/** Three programs, each with one mistake. */
const programs: ((t: number) => boolean)[] = [
  (t) => t >= 30 && t < 60,
  (t) => t > 30 && t <= 60,
  (t) => (t >= 30 && t < 45) || (t > 45 && t <= 60),
];

// ---- The program that fills a tank -----------------------------------------

/** Runs it, and writes down every node. */
function fill(level: number, valve: number) {
  const seen = [1, 2];
  let n = 0;
  while (level < 90) {
    seen.push(3, valve === 1 ? 4 : 5, 6, 2);
    level += valve === 1 ? 8 : 3;
    n++;
  }
  seen.push(7);
  const ran = seen.slice(1).map((node, i) => `${seen[i]}-${node}`);
  return { n, ran, seen };
}

// ---- COCOMO ----------------------------------------------------------------

const kinds = Object.keys(cocomo) as Class[];
const effort: Graph = { at: [80, 44, 440, 300], x: [0, 60], y: [0, 500] };
const onEffort = placeIn(effort);

// ---- Modules ---------------------------------------------------------------

const modules: Graph = { at: [70, 44, 460, 300], x: [0, 20], y: [0, 200] };
const onModules = placeIn(modules);
const both = (n: number, price: number) => 144 / n + price * n;

/** By the id of the lesson. */
export const plays: Record<string, Play> = {
  "testing-strategies": {
    knobs: [
      {
        id: "version",
        name: "Version of the program",
        from: 1,
        to: 3,
        step: 1,
        start: 1,
      },
      {
        id: "t",
        name: "Test value",
        unit: "°C",
        from: 0,
        to: 90,
        step: 1,
        start: 40,
      },
    ],
    goals: [
      {
        ask: "The fan has to run from 30 to 60 °C, and both ends count. Version 1 has one error. Which test value finds it?",
        hint: "Errors love the borders. Try the last value inside, at each end.",
        done: ({ version, t }) => version === 1 && t === 60,
      },
      {
        ask: "Version 2 has another error. Find it with as few tests as you can.",
        hint: "The upper end is right now. Which border is left?",
        done: ({ version, t }) => version === 2 && t === 30,
      },
      {
        ask: "Version 3 passes at every border. Now you can see its code. Which value finds the error?",
        hint: "Read both conditions. One value in the middle belongs to neither of them.",
        done: ({ version, t }) => version === 3 && t === 45,
      },
    ],
    show: ({ version, t }) => {
      const [should, does] = [wanted(t), programs[version - 1](t)];
      const x = (value: number) => 40 + (value / 90) * 600;
      const say = (on: boolean) => (on ? "on" : "off");
      return {
        label: `At ${t} degrees the fan should be ${say(should)}, and version ${version} turns it ${say(does)}. ${should === does ? "The test passes." : "The test finds an error."}`,
        draw: [
          version === 3
            ? [
                text(340, 60, "t >= 30 && t < 45", { small: true }),
                text(340, 96, "|| t > 45 && t <= 60", { small: true }),
                path("M150 30H530V126H150z"),
              ]
            : [
                path("M150 30H530V126H150z", { fill: true }),
                text(76, 78, `t = ${t}`),
                text(600, 78, say(does)),
              ],
          path(`M${x(0)} 230H${x(90)}`),
          path(`M${x(30)} 206H${x(60)}V254H${x(30)}z`, { tone: "action" }),
          text(x(45), 180, "fan on", { tone: "action" }),
          text(x(15), 180, "off"),
          text(x(75), 180, "off"),
          text(x(30), 180, "30", { small: true, tone: "action" }),
          text(x(60), 180, "60", { small: true, tone: "action" }),
          dot(x(t), 230),
          arrow(x(t), 330, x(t), 244),
          text(Math.min(Math.max(x(t), 60), 620), 354, `${t}`),
          text(340, 400, should === does ? "the test passes" : "error found!", {
            tone: should === does ? "ink" : "action",
          }),
        ],
        read: [
          ["Should be", say(should)],
          ["Program says", say(does)],
          ["Test", should === does ? "passes" : "finds the error"],
        ],
      };
    },
  },
  "basis-path-testing": {
    knobs: [
      { id: "level", name: "level", from: 60, to: 100, step: 1, start: 70 },
      { id: "valve", name: "valve", from: 0, to: 1, step: 1, start: 1 },
    ],
    goals: [
      {
        ask: "Force the shortest path, 1-2-7.",
        hint: "The loop may not run at all. When is `level < 90` false at once?",
        done: ({ level }) => level >= 90,
      },
      {
        ask: "Force the path 1-2-3-4-6-2-7, with exactly one pass through the loop.",
        hint: "Node 4 needs `valve` 1. After one step of 8, `level` has to be at least 90.",
        done: ({ level, valve }) => valve === 1 && level >= 82 && level < 90,
      },
      {
        ask: "Now the path 1-2-3-5-6-2-7, again with one pass.",
        hint: "Node 5 needs `valve` 0, and there `level` grows only by 3.",
        done: ({ level, valve }) => valve === 0 && level >= 87 && level < 90,
      },
    ],
    show: ({ level, valve }) => {
      const { n, ran, seen } = fill(level, valve);
      const way =
        n < 2
          ? seen.join("-")
          : `1-2, then 3-${valve ? 4 : 5}-6-2 (${n} times), then 7`;
      return {
        label: `The flow graph of the tank program. With level ${level} and valve ${valve} it runs ${way}, and prints ${n}.`,
        draw: [
          tankGraph(ran),
          text(530, 230, `prints ${n}`, { tone: "action" }),
        ],
        read: [
          ["Path", way],
          ["Passes of the loop", String(n)],
        ],
      };
    },
  },
  "cocomo-estimation": {
    knobs: [
      {
        id: "kloc",
        name: "Size",
        unit: "KLOC",
        from: 2,
        to: 60,
        step: 1,
        start: 40,
      },
      {
        id: "kind",
        name: "Class: 0 organic, 1 semidetached, 2 embedded",
        from: 0,
        to: 2,
        step: 1,
        start: 0,
      },
    ],
    goals: [
      {
        ask: "You have 10 months. How large can an organic project be at most?",
        hint: "Less code takes less time. Stop at the largest size that isn't above 10 months.",
        done: ({ kloc, kind }) => kind === 0 && kloc === 14,
      },
      {
        ask: "Your team has 10 people. How large can a semidetached project be at most?",
        hint: "Set the class to 1, and watch the people. Anything above 10 needs an eleventh.",
        done: ({ kloc, kind }) => kind === 1 && kloc === 31,
      },
      {
        ask: "An organic project with 60 KLOC takes 177 person-months. How much embedded code do you get for that effort at most?",
        hint: "Set the class to 2. It's less than half of the 60 KLOC.",
        done: ({ kloc, kind }) => kind === 2 && kloc === 25,
      },
    ],
    show: ({ kloc, kind }) => {
      const now = estimate(kinds[kind], kloc);
      const [x, y] = onEffort(kloc, now.effort);
      return {
        label: `Effort against size for the three classes. ${kinds[kind]}, ${kloc} KLOC: ${tidy(now.effort, 0)} person-months.`,
        draw: [
          graph({
            ...effort,
            xName: "KLOC",
            yName: "person-months",
            xMarks: [20, 40],
            yMarks: [250, 500],
            curves: kinds.map((one, i) => ({
              f: (size: number) => (size > 0 ? estimate(one, size).effort : 0),
              tone: i === kind ? ("action" as const) : ("soft" as const),
            })),
          }),
          kinds.map((one, i) =>
            text(
              onEffort(60, 0)[0] + 10,
              onEffort(0, estimate(one, 60).effort)[1],
              ["organic", "semi", "embedded"][i],
              { at: "start", tone: i === kind ? "action" : "soft" },
            ),
          ),
          line(x, onEffort(0, 0)[1], x, y, { dashed: true }),
          dot(x, y),
        ],
        read: [
          ["Effort", `${tidy(now.effort, 1)} person-months`],
          ["Time", `${tidy(now.months, 1)} months`],
          ["People", `${tidy(now.people, 1)}`],
        ],
      };
    },
  },
  "project-schedule": {
    knobs: [
      { id: "b", name: "Days for B", from: 1, to: 9, step: 1, start: 5 },
      { id: "c", name: "Days for C", from: 1, to: 9, step: 1, start: 3 },
      { id: "e", name: "Days for E", from: 1, to: 9, step: 1, start: 5 },
    ],
    goals: [
      {
        ask: "Make A-C-E-F the only critical path.",
        hint: "Give C or E more days, until B and D have slack.",
        done: ({ b, c, e }) => {
          const { dates } = plan(robotJobs(b, c, e));
          return dates.B.slack > 0 && dates.D.slack > 0 && dates.E.slack === 0;
        },
      },
      {
        ask: "Go back to 5, 3 and 5 days. The robot has to be ready after 11 days, not 13. Save as few days of work as you can.",
        hint: "Take days from the critical path first. After a while another path is critical too, and has to get shorter as well.",
        done: ({ b, c, e }) =>
          plan(robotJobs(b, c, e)).end === 11 && b + c + e === 10,
      },
      {
        ask: "Now make all three paths equally long.",
        hint: "D takes 4 days. What does that say about E, and about B and C?",
        done: ({ b, c, e }) => b === c && e === 4,
      },
    ],
    show: ({ b, c, e }) => {
      const jobs = robotJobs(b, c, e);
      const { dates, end } = plan(jobs);
      const paths: [string, number][] = [
        ["A-B-D-F", b + 8],
        ["A-C-D-F", c + 8],
        ["A-C-E-F", c + e + 4],
      ];
      const critical = paths
        .filter(([, days]) => days === end)
        .map(([name]) => name)
        .join(", ");
      const slack = jobs
        .filter(({ name }) => dates[name].slack > 0)
        .map(({ name }) => `${name} ${dates[name].slack}`)
        .join(", ");
      return {
        label: `The network of six tasks. It takes ${end} days. Critical: ${critical}.`,
        draw: network(jobs),
        read: [
          ["Finished after", `${end} days`],
          ["Critical", critical],
          ["Slack", slack || "none"],
        ],
      };
    },
  },
  "software-quality": {
    knobs: [
      {
        id: "reviews",
        name: "Reviews find",
        unit: "%",
        from: 0,
        to: 90,
        step: 5,
        start: 30,
      },
      {
        id: "tests",
        name: "Tests find, of the rest",
        unit: "%",
        from: 0,
        to: 90,
        step: 5,
        start: 50,
      },
    ],
    goals: [
      {
        ask: "The software has 400 faults. Raise the DRE to at least 0.9.",
        hint: "Then at most 40 of the 400 may reach the users.",
        done: ({ reviews, tests }) => (100 - reviews) * (100 - tests) <= 1000,
      },
      {
        ask: "There is little time at the end, and tests find only half of what is left. Reach 0.9 all the same.",
        hint: "Leave the tests at 50%. The rest has to be found earlier, by reviews.",
        done: ({ reviews, tests }) => tests === 50 && reviews >= 80,
      },
      {
        ask: "Now at most 6 of the 400 faults may reach the users.",
        hint: "Neither filter can do that alone. But a tenth of a tenth is only a hundredth.",
        done: ({ reviews, tests }) => (100 - reviews) * (100 - tests) <= 150,
      },
    ],
    show: ({ reviews, tests }) => {
      const left = 400 * (1 - reviews / 100);
      const out = left * (1 - tests / 100);
      const bar = (x: number, count: number, name: string, last = false) => {
        const h = (count / 400) * 260;
        const tone = last ? ("action" as const) : ("ink" as const);
        return [
          box(x, 330 - h, 130, h, [], { tone }),
          text(x + 65, 330 - h - 24, `${tidy(count, 0)}`, { tone }),
          text(x + 65, 362, name, { small: true, tone }),
        ];
      };
      return {
        label: `400 faults are made. After the reviews ${tidy(left, 0)} are left, and after the tests ${tidy(out, 0)}, which reach the users.`,
        draw: [
          line(30, 330, 650, 330),
          bar(50, 400, "made"),
          bar(275, left, "after reviews"),
          bar(500, out, "at the users", true),
          arrow(196, 200, 260, 200, { tone: "soft" }),
          arrow(420, 200, 485, 200, { tone: "soft" }),
        ],
        read: [
          ["Found before", String(tidy(400 - out, 0))],
          ["Found by users", String(tidy(out, 0))],
          ["DRE", String(tidy((400 - out) / 400, 3))],
        ],
      };
    },
  },
  "software-modules": {
    knobs: [
      {
        id: "n",
        name: "Number of modules",
        from: 1,
        to: 20,
        step: 1,
        start: 2,
      },
      {
        id: "price",
        name: "Cost to join one module",
        unit: "thousand Tk",
        from: 1,
        to: 9,
        step: 1,
        start: 4,
      },
    ],
    goals: [
      {
        ask: "To join one module costs 4 thousand Tk. Which number of modules is the cheapest?",
        hint: "Go to the lowest point of the curve. There both parts of the cost are equal.",
        done: ({ n, price }) => price === 4 && n === 6,
      },
      {
        ask: "With clear interfaces it costs only 1 thousand Tk. Find the cheapest number again.",
        hint: "Joining is cheap now, so more modules pay off.",
        done: ({ n, price }) => price === 1 && n === 12,
      },
      {
        ask: "In a tangle of global data it costs 9 thousand Tk. What is the cheapest now?",
        hint: "Every module is dear to join, so you want only a few.",
        done: ({ n, price }) => price === 9 && n === 4,
      },
    ],
    show: ({ n, price }) => {
      const [x, y] = onModules(n, both(n, price));
      return {
        label: `Cost against the number of modules. With ${n} modules it is ${tidy(both(n, price), 0)} thousand Tk.`,
        draw: [
          graph({
            ...modules,
            xName: "modules",
            yName: "thousand Tk",
            xMarks: [5, 10],
            yMarks: [100],
            curves: [
              { f: (m) => 144 / m, from: 1, tone: "soft" },
              { f: (m) => price * m, tone: "soft" },
              { f: (m) => both(m, price), from: 1, tone: "action" },
            ],
          }),
          text(onModules(20, 0)[0] + 28, onModules(0, 8)[1], "to write", {
            at: "start",
            tone: "soft",
          }),
          text(
            onModules(20, 0)[0] + 10,
            onModules(0, Math.max(price * 20, 45))[1] + 8,
            "to join",
            { at: "start", tone: "soft" },
          ),
          dot(x, y),
          line(x, onModules(0, 0)[1], x, y + 8, { dashed: true }),
        ],
        read: [
          ["Writing", `${tidy(144 / n, 0)} thousand Tk`],
          ["Joining", `${price * n} thousand Tk`],
          ["Together", `${tidy(both(n, price), 0)} thousand Tk`],
        ],
      };
    },
  },
};
