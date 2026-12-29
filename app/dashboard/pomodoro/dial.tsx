"use client";

import { useRef, type KeyboardEvent, type PointerEvent } from "react";
import { LONGEST, SHORTEST } from "@/lib/focus/format";

/** One turn of the dial is an hour, and each of its marks a minute. */
const TURN = 60;
const within = (minutes: number, slack = 0) =>
  Math.min(LONGEST + slack, Math.max(SHORTEST - slack, minutes));
/** How far a key turns it. */
const keys: Record<string, number> = {
  ArrowUp: 1,
  ArrowRight: 1,
  ArrowDown: -1,
  ArrowLeft: -1,
  PageUp: 5,
  PageDown: -5,
  Home: -LONGEST,
  End: LONGEST,
};

/** The mark under the finger, from 0 at the top to 60, clockwise. */
function markAt({ currentTarget, clientX, clientY }: PointerEvent) {
  const { left, top, width, height } = currentTarget.getBoundingClientRect();
  const angle = Math.atan2(
    clientX - left - width / 2,
    top + height / 2 - clientY,
  );
  return ((angle / (2 * Math.PI)) * TURN + TURN) % TURN;
}
/** The shorter way round from one mark to another. */
const between = (from: number, to: number) =>
  ((to - from + 1.5 * TURN) % TURN) - TURN / 2;

/**
 * A dial with sixty marks, one for each minute that is left. They go out as
 * time passes. A second hour has its own ring inside the first. With `onTurn`
 * it is also a knob that sets the time.
 */
export default function Dial({
  left,
  total,
  onTurn,
}: {
  /** In minutes. */
  left: number;
  total: number;
  onTurn?: (minutes: number) => void;
}) {
  const held = useRef<{ mark: number; minutes: number }>(undefined);
  const lit = Math.ceil(left);
  const rings = total > TURN ? [0, 1] : [0];
  const turnTo = (minutes: number) => {
    const next = within(Math.round(minutes));
    if (next !== total) onTurn?.(next);
  };
  const drawing = (
    <svg
      viewBox="0 0 200 200"
      className="absolute inset-0 size-full"
      strokeLinecap="round"
      aria-hidden
    >
      {rings.map((ring) =>
        Array.from({ length: TURN }, (_, i) => (
          <line
            key={ring + "-" + i}
            x1="100"
            x2="100"
            y1={3 + ring * 17}
            y2={(i % 5 ? 11 : 16) + ring * (i % 5 ? 14 : 12)}
            strokeWidth="2"
            transform={`rotate(${(i * 360) / TURN} 100 100)`}
            className={
              (onTurn ? "" : "transition-colors duration-300 ") +
              (ring * TURN + i < lit ? "stroke-action" : "stroke-line")
            }
          />
        )),
      )}
      {onTurn && (
        <>
          <circle
            cx="100"
            cy={total > TURN ? 24 : 9.5}
            r="7"
            strokeWidth="3"
            transform={`rotate(${(total * 360) / TURN} 100 100)`}
            className="fill-action stroke-sheet"
          />
          {/* Only this ring turns, so a phone still scrolls from the middle. */}
          <circle
            cx="100"
            cy="100"
            r="84"
            fill="none"
            stroke="transparent"
            strokeWidth="32"
            pointerEvents="stroke"
            className="cursor-grab touch-none active:cursor-grabbing"
          />
        </>
      )}
    </svg>
  );
  if (!onTurn) return drawing;
  return (
    <div
      role="slider"
      tabIndex={0}
      aria-label="Focus time"
      aria-valuemin={SHORTEST}
      aria-valuemax={LONGEST}
      aria-valuenow={total}
      aria-valuetext={total + " minutes"}
      data-guide="dial"
      className="pointer-events-none absolute inset-0 rounded-full select-none"
      onPointerDown={(event) => {
        if (event.button) return;
        const mark = markAt(event);
        // Taking hold of the knob keeps the time. Anywhere else it jumps there.
        const near = Math.abs(between(total % TURN, mark)) < 3;
        const minutes = near
          ? total
          : (total > TURN ? TURN : 0) + (mark < SHORTEST / 2 ? TURN : mark);
        held.current = { mark, minutes };
        event.currentTarget.setPointerCapture(event.pointerId);
        turnTo(minutes);
      }}
      onPointerMove={(event) => {
        const from = held.current;
        if (!from) return;
        const mark = markAt(event);
        // Turned a little too far, the knob is still under the finger on the
        // way back.
        const minutes = within(
          from.minutes + between(from.mark, mark),
          TURN / 2,
        );
        held.current = { mark, minutes };
        turnTo(minutes);
      }}
      onLostPointerCapture={() => (held.current = undefined)}
      onKeyDown={(event: KeyboardEvent) => {
        const by = keys[event.key];
        if (!by) return;
        event.preventDefault();
        turnTo(total + by);
      }}
    >
      {drawing}
    </div>
  );
}
