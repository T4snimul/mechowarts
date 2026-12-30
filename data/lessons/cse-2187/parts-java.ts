import {
  arrow,
  box,
  dot,
  line,
  path,
  text,
  type Draw,
  type Look,
} from "@/lib/lessons/draw";

/** A whole Java program below a sentence. */
export const java = (words: string) =>
  "\n\n```java\n" + words.replace(/^\n|\n\s*$/g, "") + "\n```";

/** How wide and high a node of a linked list is. */
export const NODE = { w: 104, h: 56 };

/** A node of a linked list: its value, and the place of its pointer. */
export const node = (
  x: number,
  y: number,
  value: string,
  look: Look & { last?: boolean } = {},
): Draw => {
  const { last, ...rest } = look;
  return [
    box(x, y, 62, NODE.h, value, rest),
    path(`M${x + 62} ${y}h42v${NODE.h}h-42`, rest),
    // A line across the pointer means null.
    last ? line(x + 62, y + NODE.h, x + 104, y, rest) : [],
  ];
};

/** From the pointer of a node at (x, y) to somewhere else. */
export const link = (
  x: number,
  y: number,
  toX: number,
  toY: number,
  look: Look = {},
): Draw => [
  dot(x + 83, y + NODE.h / 2, look),
  arrow(x + 83, y + NODE.h / 2, toX, toY, look),
];

/** A pointer variable above a node, with its arrow down. */
export const above = (
  x: number,
  y: number,
  name: string,
  look: Look = {},
  w = 84,
): Draw => [
  box(x - w / 2, y - 112, w, 52, name, look),
  arrow(x, y - 58, x, y - 5, look),
];

/** A row of places of an array, with the number of each below it. */
export const places = (
  x: number,
  y: number,
  values: string[],
  look: (place: number) => Look = () => ({}),
  w = 100,
): Draw =>
  values.map((value, i) => [
    box(x + i * w, y, w, 64, value, look(i)),
    text(x + i * w + w / 2, y + 88, String(i), { small: true, tone: "soft" }),
  ]);

/** Bits from the highest to the lowest, one box for each. */
export const bits = (
  x: number,
  y: number,
  value: number,
  count: number,
  look: Look = {},
  w = 52,
): Draw =>
  Array.from({ length: count }, (_, i) => {
    const one = (value >> (count - 1 - i)) & 1;
    return box(x + i * w, y, w, 56, String(one), {
      ...look,
      tone: one ? (look.tone ?? "ink") : "soft",
    });
  });

export type Span = {
  /** Which thread, from 0. */
  lane: number;
  works: boolean;
  from: number;
  to: number;
};

/**
 * Jobs that each work for some seconds and then wait for a file or a sensor.
 * A thread takes the next job when its last one is done. It can only work
 * while it has a core.
 */
export function schedule(
  threads: number,
  cores: number,
  work: number,
  wait: number,
  jobs = 4,
) {
  const lanes = Array.from({ length: threads }, () => ({
    work: 0,
    wait: 0,
    busy: false,
    since: 0,
  }));
  const spans: Span[] = [];
  let left = jobs;
  let time = 0;
  while (left || lanes.some((lane) => lane.work || lane.wait)) {
    for (const lane of lanes)
      if (left && !lane.work && !lane.wait) {
        left--;
        Object.assign(lane, { work, wait, since: time });
      }
    // Who has a core keeps it. Then those who wait for one the longest.
    const asking = lanes
      .filter((lane) => lane.work && !lane.busy)
      .toSorted((a, b) => a.since - b.since);
    const free = cores - lanes.filter((lane) => lane.busy).length;
    for (const lane of asking.slice(0, free)) lane.busy = true;
    lanes.forEach((lane, i) => {
      const works = lane.busy;
      if (!works && (lane.work || !lane.wait)) return;
      const last = spans.findLast((span) => span.lane === i);
      if (last && last.to === time && last.works === works) last.to++;
      else spans.push({ lane: i, works, from: time, to: time + 1 });
      if (works) lane.busy = --lane.work > 0;
      else lane.wait--;
    });
    time++;
  }
  return { spans, end: time };
}

/** Teal is working, a dashed box is waiting. One row for each thread. */
export const timeline = (
  spans: Span[],
  y: number,
  scale: number,
  look: Look = {},
  { left = 120, step = 60, h = 44 } = {},
): Draw =>
  spans.map(({ lane, works, from, to }) => {
    const x = left + from * scale;
    const w = (to - from) * scale;
    const top = y + lane * step;
    return works
      ? path(`M${x + 2} ${top}h${w - 4}v${h}h${4 - w}z`, {
          ...look,
          tone: "action",
          fill: true,
        })
      : [
          path(`M${x + 2} ${top}h${w - 4}v${h}h${4 - w}z`, {
            ...look,
            tone: "soft",
            dashed: true,
          }),
          w > 74
            ? text(x + w / 2, top + h / 2, "waits", { ...look, small: true })
            : [],
        ];
  });

/** Seconds below a timeline. */
export const seconds = (
  y: number,
  scale: number,
  to: number,
  every = 4,
  look: Look = {},
  left = 120,
): Draw => [
  line(left, y, left + to * scale, y, look),
  Array.from({ length: Math.floor(to / every) + 1 }, (_, i) => [
    path(`M${left + i * every * scale} ${y - 6}v12`, look),
    text(left + i * every * scale, y + 26, i ? String(i * every) : "0 s", {
      ...look,
      small: true,
    }),
  ]),
];

export type Block = { pays: number; prev: number; hash: number };

/** A toy hash with three digits. A real one, SHA-256, has 64 signs. */
export const hashOf = (prev: number, pays: number) =>
  100 + ((prev * 31 + pays * 17 + 7) % 900);

/** Blocks that each hold the hash of the one before. */
export const chainOf = (payments: number[]) => {
  const blocks: Block[] = [];
  for (const pays of payments) {
    const prev = blocks.at(-1)?.hash ?? 0;
    blocks.push({ pays, prev, hash: hashOf(prev, pays) });
  }
  return blocks;
};

/** Does its hash fit what it holds, and does it fit the block before? */
export const faults = (blocks: Block[]) =>
  blocks.map(({ pays, prev, hash }, i) => ({
    hash: hash !== hashOf(prev, pays),
    prev: prev !== (blocks[i - 1]?.hash ?? 0),
  }));

/** The chain, with a cross where something does not fit. */
export const blockchain = (
  blocks: Block[],
  { x = 10, y = 110, w = 190, gap = 45, changed = -1 } = {},
): Draw => {
  const wrong = faults(blocks);
  const left = (i: number) => x + i * (w + gap);
  const digits = (value: number) => String(value).padStart(3, "0");
  return blocks.map(({ pays, prev, hash }, i) => [
    text(left(i) + w / 2, y - 28, `block ${i + 1}`, { part: "blocks" }),
    box(left(i), y, w, 58, `pays ${pays}`, {
      part: "data",
      tone: i === changed ? "action" : "ink",
    }),
    box(left(i), y + 58, w, 58, `prev ${digits(prev)}`, { part: "prev" }),
    box(left(i), y + 116, w, 58, `hash ${digits(hash)}`, { part: "hash" }),
    i
      ? [
          arrow(left(i) - 2, y + 92, left(i) - gap + 4, y + 134, {
            part: "link",
            tone: wrong[i].prev ? "soft" : "action",
            dashed: wrong[i].prev,
          }),
          wrong[i].prev
            ? path(`M${left(i) - gap / 2 - 13} ${y + 100}l26 26m0 -26l-26 26`, {
                part: "wrong",
              })
            : [],
        ]
      : [],
  ]);
};
