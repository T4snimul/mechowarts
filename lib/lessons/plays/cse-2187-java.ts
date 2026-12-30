import {
  above,
  bits,
  blockchain,
  chainOf,
  faults,
  link,
  node,
  places,
  schedule,
  seconds,
  timeline,
} from "@/data/lessons/cse-2187/parts-java";
import { arrow, box, dot, path, text, type Look } from "../draw";
import type { Play } from "../types";

const operators = ["&", "|", "^", "<<", ">>"];
const calculate = (a: number, op: number, b: number) =>
  [a & b, a | b, a ^ b, a << b, a >> b][op];

/** Payments of four blocks. The second one can be changed. */
const payments = [5, 10, 3, 8];
/** The chain after the cheat, with some blocks worked out again. */
const cheat = (pays: number, redo: number) => {
  const blocks = chainOf(payments);
  const changed = chainOf(payments.map((one, i) => (i === 1 ? pays : one)));
  return blocks.map((block, i) =>
    i >= 1 && i <= redo ? changed[i] : i === 1 ? { ...block, pays } : block,
  );
};
const isBroken = (pays: number, redo: number) =>
  faults(cheat(pays, redo)).some((one) => one.hash || one.prev);

const listed = [10, 20, 30, 40];
/**
 * What a walk from head finds, after 25 went in behind some node. When p gets
 * its new pointer first, 25 can only copy the way to itself.
 */
const walk = (behind: number, wrong: number, step: number) => {
  const before = listed.slice(0, behind);
  const after = listed.slice(behind);
  if (step === 0) return { found: listed, lost: [] as number[], loop: false };
  if (!wrong)
    return {
      found: step === 1 ? listed : [...before, 25, ...after],
      lost: [],
      loop: false,
    };
  return { found: [...before, 25], lost: after, loop: step === 2 };
};

const SIZE = 5;

/** By the id of the lesson. */
export const plays: Record<string, Play> = {
  "java-data-types": {
    knobs: [
      { id: "a", name: "a", from: 0, to: 15, step: 1, start: 12 },
      {
        id: "op",
        name: "Operator: 0 &, 1 |, 2 ^, 3 <<, 4 >>",
        from: 0,
        to: 4,
        step: 1,
        start: 0,
      },
      { id: "b", name: "b", from: 0, to: 4, step: 1, start: 1 },
    ],
    goals: [
      {
        ask: "Leave `a` at 12. Choose an operator and `b`, so that the result is 15.",
        hint: "12 is 1100 in bits, and 15 is 1111. Which two bits are missing?",
        done: ({ a, op, b }) => a === 12 && calculate(a, op, b) === 15,
      },
      {
        ask: "Now make 40 with a shift to the left.",
        hint: "Each place doubles the number. 40 is 5 doubled three times, or 10 doubled twice.",
        done: ({ a, op, b }) => op === 3 && calculate(a, op, b) === 40,
      },
      {
        ask: "`a >> 2` drops two bits. Find the biggest `a` that still gives 3.",
        hint: "The result keeps only the bits 11. The two that drop out can be anything, so make them ones.",
        done: ({ a, op, b }) => op === 4 && b === 2 && a === 15,
      },
    ],
    show: ({ a, op, b }) => {
      const result = calculate(a, op, b);
      const shift = op > 2;
      const row = (name: string, value: number, y: number, look: Look = {}) => [
        text(70, y + 28, name, { at: "end", ...look }),
        bits(90, y, value, 8, look),
        text(530, y + 28, `= ${value}`, { at: "start", ...look }),
      ];
      return {
        label: `a is ${a} and b is ${b}. The result of a ${operators[op]} b is ${result}.`,
        draw: [
          text(340, 20, `a ${operators[op]} b`),
          row("a", a, 70),
          shift
            ? text(
                306,
                178,
                b === 0
                  ? "no shift"
                  : `${b} ${b === 1 ? "place" : "places"} to the ${op === 3 ? "left" : "right"}`,
                { tone: "soft" },
              )
            : row("b", b, 150),
          arrow(306, 222, 306, 262, { tone: "action" }),
          row("", result, 280, { tone: "action" }),
        ],
        read: [
          [`a ${operators[op]} b`, String(result)],
          ["In bits", result.toString(2)],
        ],
      };
    },
  },
  "java-threads": {
    knobs: [
      { id: "threads", name: "Threads", from: 1, to: 4, step: 1, start: 1 },
      { id: "cores", name: "Cores", from: 1, to: 4, step: 1, start: 1 },
      {
        id: "wait",
        name: "Each job waits",
        unit: "s",
        from: 0,
        to: 4,
        step: 1,
        start: 3,
      },
    ],
    goals: [
      {
        ask: "Four jobs each work for 2 s and then wait for 3 s. One thread needs 20 s. Get down to 11 s with one core.",
        hint: "While one job waits, another one can work. Give the program more threads.",
        done: ({ threads, cores, wait }) =>
          wait === 3 && cores === 1 && schedule(threads, 1, 2, 3).end <= 11,
      },
      {
        ask: "Now let the jobs never wait. With one core, do more threads still help? Try all four.",
        hint: "Set the waiting time to 0, keep one core, and go to four threads. Watch the time.",
        done: ({ threads, cores, wait }) =>
          wait === 0 && cores === 1 && threads === 4,
      },
      {
        ask: "The jobs still don't wait. Get all of them done in 2 s.",
        hint: "Four jobs can only work at the same moment when each one has a core and a thread.",
        done: ({ threads, cores, wait }) =>
          wait === 0 && schedule(threads, cores, 2, 0).end === 2,
      },
    ],
    show: ({ threads, cores, wait }) => {
      const { spans, end } = schedule(threads, cores, 2, wait);
      return {
        label: `Four jobs on ${threads} ${threads > 1 ? "threads" : "thread"} and ${cores} ${cores > 1 ? "cores" : "core"}. Each works for 2 seconds and waits for ${wait}. All are done after ${end} seconds.`,
        draw: [
          Array.from({ length: threads }, (_, i) =>
            text(104, 42 + i * 72, `thread ${i + 1}`, {
              small: true,
              at: "end",
            }),
          ),
          timeline(spans, 20, 22, {}, { step: 72 }),
          path(`M${120 + end * 22} 4V318`, { tone: "action", dashed: true }),
          seconds(330, 22, 24),
          text(340, 396, "filled: works, dashed: waits", {
            tone: "soft",
            small: true,
          }),
        ],
        read: [
          ["Done after", `${end} s`],
          ["One thread needs", `${4 * (2 + wait)} s`],
        ],
      };
    },
  },
  "files-data-structures": {
    knobs: [
      {
        id: "pays",
        name: "Payment in block 2",
        from: 5,
        to: 15,
        step: 1,
        start: 10,
      },
      {
        id: "redo",
        name: "Blocks worked out again, from block 2 on",
        from: 0,
        to: 3,
        step: 1,
        start: 0,
      },
    ],
    goals: [
      {
        ask: "The payment in block 2 is 10. Change it, and leave the rest alone. Does the chain notice?",
        hint: "Move the first slider. Block 2 still has the hash of the old payment.",
        done: ({ pays, redo }) => pays !== 10 && redo === 0,
      },
      {
        ask: "Now hide the cheat. Work out the hash of block 2 again. Where does the chain break now?",
        hint: "Set the second slider to 1. Block 3 still keeps the old hash of block 2.",
        done: ({ pays, redo }) => pays !== 10 && redo === 1,
      },
      {
        ask: "Go on until the whole chain fits again, with the wrong payment.",
        hint: "Every later block has to be worked out again too.",
        done: ({ pays, redo }) => pays !== 10 && !isBroken(pays, redo),
      },
    ],
    show: ({ pays, redo }) => {
      const blocks = cheat(pays, redo);
      const wrong = faults(blocks);
      const own = wrong.findIndex((one) => one.hash);
      const before = wrong.findIndex((one) => one.prev);
      const news =
        own >= 0
          ? `hash of block ${own + 1} is wrong`
          : before >= 0
            ? `block ${before + 1} doesn't fit`
            : "the chain fits";
      return {
        label: `Four blocks. Block 2 pays ${pays}. Result: ${news}.`,
        draw: [
          blockchain(blocks, {
            x: 4,
            y: 90,
            w: 144,
            gap: 32,
            changed: pays === 10 ? -1 : 1,
          }),
          own >= 0 ? path(`M${4 + own * 176} 268h144`, { tone: "action" }) : [],
          text(340, 330, news, { tone: "action" }),
        ],
        read: [
          ["Result", news],
          ["Blocks made again", String(redo)],
        ],
      };
    },
  },
  "linked-lists": {
    knobs: [
      {
        id: "behind",
        name: "25 goes: 0 to the front, 1 to 4 behind this node",
        from: 0,
        to: 4,
        step: 1,
        start: 1,
      },
      {
        id: "wrong",
        name: "First arrow: 0 from 25, 1 to 25",
        from: 0,
        to: 1,
        step: 1,
        start: 0,
      },
      { id: "step", name: "Step", from: 0, to: 2, step: 1, start: 0 },
    ],
    goals: [
      {
        ask: "Put 25 into the list, so that it stays sorted. Do both steps.",
        hint: "It has to go behind 20, the second node. Begin with the arrow from 25.",
        done: ({ behind, wrong, step }) =>
          behind === 2 && wrong === 0 && step === 2,
      },
      {
        ask: "Now begin with the wrong arrow. Lose 30 and 40, and make 25 point to itself.",
        hint: "Stay behind the second node, and let the arrow to 25 be the first one.",
        done: ({ behind, wrong, step }) =>
          behind === 2 && wrong === 1 && step === 2,
      },
      {
        ask: "Lose the whole old list with this mistake.",
        hint: "At the front, the only way to the list is in `head`.",
        done: ({ behind, wrong, step }) =>
          behind === 0 && wrong === 1 && step >= 1,
      },
    ],
    show: ({ behind, wrong, step }) => {
      const { found, lost, loop } = walk(behind, wrong, step);
      const x = (i: number) => 118 + i * 130;
      const mine = 53 + behind * 130;
      const y = 130;
      const low = 290;
      // Has the arrow from 25 or the arrow to 25 been set?
      const from = wrong ? step === 2 : step >= 1;
      const to = wrong ? step >= 1 : step === 2;
      const last = listed.length;
      const hot: Look = { tone: "action" };
      return {
        label: `The list 10, 20, 30, 40 and the new node 25 after step ${step}. From head you reach ${found.join(", ")}${loop ? ", and then 25 again and again" : ""}. ${lost.length ? `Lost: ${lost.join(", ")}.` : "Nothing is lost."}`,
        draw: [
          box(2, y + 2, 84, 52, "head"),
          behind === 0 && to
            ? arrow(44, y + 58, mine + 26, low - 5, hot)
            : arrow(88, y + 28, x(0) - 4, y + 28),
          listed.map((value, i) => {
            const gone = lost.includes(value);
            const look: Look = gone ? { tone: "soft", dashed: true } : {};
            // The node before 25 gets a new arrow in one of the steps.
            const moved = to && i === behind - 1;
            return [
              node(x(i), y, String(value), {
                ...look,
                last: i === last - 1 && !moved,
              }),
              moved
                ? link(x(i), y, mine + 26, low - 5, hot)
                : i < last - 1
                  ? link(x(i), y, x(i + 1) - 4, y + 28, look)
                  : [],
            ];
          }),
          behind ? above(x(behind - 1) + 31, y, "p", hot, 60) : [],
          node(mine, low, "25", {
            ...hot,
            last: from && !loop && behind === last,
          }),
          from && !loop && behind < last
            ? link(mine, low, x(behind) + 36, y + 62, hot)
            : [],
          loop
            ? [
                dot(mine + 83, low + 28, hot),
                path(
                  `M${mine + 83} ${low + 28}v66h-52v-32m-7 14l7 -14l7 14`,
                  hot,
                ),
              ]
            : [],
        ],
        read: [
          ["From head", found.join(" ") + (loop ? " 25 25 …" : "")],
          ["Lost", lost.length ? lost.join(" ") : "nothing"],
        ],
      };
    },
  },
  "stacks-queues": {
    knobs: [
      { id: "put", name: "Values put in", from: 0, to: 9, step: 1, start: 3 },
      {
        id: "took",
        name: "Values taken out",
        from: 0,
        to: 9,
        step: 1,
        start: 1,
      },
    ],
    goals: [
      {
        ask: "The array has 5 places. Fill the queue, so that all 5 are used.",
        hint: "What is inside is what went in, less what came out.",
        done: ({ put, took }) => put - took === SIZE,
      },
      {
        ask: "Now let `front` stand at place 3, with 4 values inside. Which places do they use?",
        hint: "`front` moves by one place for each value that is taken out. Then put in 4 more than that.",
        done: ({ put, took }) => took % SIZE === 3 && put - took === 4,
      },
      {
        ask: "Empty the queue, but not at the start: `front` should be at place 2.",
        hint: "Empty means that as many came out as went in. The places alone don't tell you, so the program counts.",
        done: ({ put, took }) => put === took && took % SIZE === 2,
      },
    ],
    show: ({ put, took }) => {
      const inside = put - took;
      const front = took % SIZE;
      const next = put % SIZE;
      // More can't come out than went in, and no more than 5 fit.
      const wrong =
        inside < 0
          ? "you can't take more than you put"
          : inside > SIZE
            ? "too many at once: full"
            : "";
      const cells = Array.from({ length: SIZE }, () => "");
      if (!wrong)
        for (let i = took; i < put; i++) cells[i % SIZE] = String(i + 1);
      const x = (place: number) => 90 + place * 100 + 50;
      return {
        label: wrong
          ? `Not possible: ${wrong}.`
          : `A circular queue with 5 places and ${inside} ${inside === 1 ? "value" : "values"}. Front is at place ${front}, and ${inside === SIZE ? "the queue is full" : `the next value goes to place ${next}`}.`,
        draw: [
          places(90, 160, cells, (place) =>
            cells[place] ? { tone: "action" } : { tone: "soft" },
          ),
          wrong
            ? text(340, 330, wrong, { tone: "action" })
            : [
                text(x(front), 86, "front"),
                arrow(x(front), 106, x(front), 154),
                inside < SIZE
                  ? [
                      arrow(x(next), 320, x(next), 272, { tone: "action" }),
                      text(x(next), 344, "next", { tone: "action" }),
                    ]
                  : text(340, 330, "full", { tone: "action" }),
              ],
        ],
        read: [
          ["Inside", wrong ? "not possible" : String(inside)],
          [
            "Next place",
            wrong || inside === SIZE
              ? "none"
              : `(${front} + ${inside}) % 5 = ${next}`,
          ],
        ],
      };
    },
  },
};
