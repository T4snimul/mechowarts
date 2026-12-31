import { arrow, line, path, text } from "../draw";
import type { Play } from "../types";

/** How long one pause lasts, in seconds. */
const PAUSE = 2;
const secondsOf = (words: number, pace: number, pauses: number) =>
  (words / pace) * 60 + pauses * PAUSE;
const clock = (seconds: number) => {
  const all = Math.round(seconds);
  return `${Math.floor(all / 60)}:${String(all % 60).padStart(2, "0")}`;
};
/** The place of a second on the time line, which ends at twelve minutes. */
const at = (seconds: number) => 30 + (seconds / 720) * 610;

export const plays: Record<string, Play> = {
  "lab-formal-speech": {
    knobs: [
      {
        id: "words",
        name: "Words in the text",
        from: 200,
        to: 1000,
        step: 20,
        start: 900,
      },
      {
        id: "pace",
        name: "Words in a minute",
        from: 90,
        to: 190,
        step: 5,
        start: 160,
      },
      { id: "pauses", name: "Pauses", from: 0, to: 20, step: 1, start: 2 },
    ],
    goals: [
      {
        ask: "You are given five minutes. Speak calmly, 120 to 140 words in a minute, make at least 8 pauses, and end between 4:30 and 5:00.",
        hint: "Set the pace and the pauses first. If the bar is still too long, take words out of the text.",
        done: ({ words, pace, pauses }) => {
          const seconds = secondsOf(words, pace, pauses);
          return (
            pace >= 120 &&
            pace <= 140 &&
            pauses >= 8 &&
            seconds >= 270 &&
            seconds <= 300
          );
        },
      },
      {
        ask: "Somebody can't let go of a text of 900 words or more. Bring it under 6:00 with at least 5 pauses. How fast must he speak?",
        hint: "The words have to stay at 900 or above, so only the pace can help. Look at it when it fits: could you follow such a speech for long?",
        done: ({ words, pace, pauses }) =>
          words >= 900 && pauses >= 5 && secondsOf(words, pace, pauses) < 360,
      },
    ],
    show: ({ words, pace, pauses }) => {
      const seconds = secondsOf(words, pace, pauses);
      const end = at(seconds);
      const over = seconds > 300;
      const step = (end - 30) / (pauses + 1);
      return {
        label: `A time line of twelve minutes. The speech takes ${clock(seconds)}, and the limit stands at five minutes.`,
        draw: [
          arrow(30, 290, 664, 290),
          [0, 5, 10].map((minute) => [
            line(at(minute * 60), 282, at(minute * 60), 298),
            text(at(minute * 60), 322, String(minute), { small: true }),
          ]),
          text(640, 362, "minutes", { at: "end", small: true }),
          line(at(300), 60, at(300), 276, { dashed: true }),
          text(at(300), 34, "limit"),
          path(`M30 150H${end}V230H30Z`, { tone: over ? "ink" : "action" }),
          Array.from({ length: pauses }, (_, i) =>
            line(30 + step * (i + 1), 150, 30 + step * (i + 1), 230, {
              tone: over ? "ink" : "action",
            }),
          ),
          text(30, 118, clock(seconds), {
            tone: over ? "ink" : "action",
            at: "start",
          }),
        ],
        read: [
          ["Time", clock(seconds)],
          ["In pauses", `${pauses * PAUSE} s`],
        ],
      };
    },
  },
};
