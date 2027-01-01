"use client";

import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { LONGEST, SHORTEST } from "@/lib/focus/format";

/** One turn of the dial is an hour, and each of its marks a minute. */
const TURN = 60;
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
 * Keeps the page still under a finger that turns the dial. `touch-action` can't
 * do it: browsers leave it out for the shapes of a drawing, take the finger for
 * scrolling, and the dial stops after a step. React can't do it either, because
 * its own touch listeners are passive.
 */
function holdPage(node: HTMLElement | null) {
  if (!node) return;
  const hold = (event: TouchEvent) => event.preventDefault();
  node.addEventListener("touchstart", hold, { passive: false });
  return () => node.removeEventListener("touchstart", hold);
}

/**
 * A dial with sixty marks, one for each minute that is left. They go out as
 * time passes. A second hour has its own ring inside the first. With `onTurn`
 * it is also a knob that sets the time.
 */
export default function Dial({
  left,
  total,
  onTurn,
  label = "Focus time",
  min = SHORTEST,
  max = LONGEST,
}: {
  /** In minutes. */
  left: number;
  total: number;
  onTurn?: (minutes: number) => void;
  /** What it sets, and the least and the most of it. */
  label?: string;
  min?: number;
  max?: number;
}) {
  const within = (minutes: number, slack = 0) =>
    Math.min(max + slack, Math.max(min - slack, minutes));
  const held = useRef<{ mark: number; minutes: number }>(undefined);
  /** Where the finger holds the knob, also between two marks. */
  const [turned, setTurned] = useState<number>();
  const lit = Math.ceil(left);
  const rings = total > TURN ? [0, 1] : [0];
  /** Inside the marks, where the minutes are written. */
  const inner = rings.length > 1 ? 63 : 74;
  const turnTo = (minutes: number) => {
    const next = within(Math.round(minutes));
    if (next !== total) onTurn?.(next);
  };
  const drawing = (
    <>
      {[60, 15, 30, 45].map((minute, i) => (
        <span
          key={minute}
          aria-hidden
          style={{
            left: 50 + [0, 1, 0, -1][i] * (inner / 2) + "%",
            top: 50 + [-1, 0, 1, 0][i] * (inner / 2) + "%",
          }}
          className="bg-page text-muted-foreground absolute -translate-1/2 px-1 text-sm leading-none tabular-nums @max-3xs:hidden"
        >
          {minute}
        </span>
      ))}
      <svg
        viewBox="0 0 200 200"
        className="absolute inset-0 size-full"
        strokeLinecap="round"
        aria-hidden
      >
        <circle
          cx="100"
          cy="100"
          r="99.5"
          fill="none"
          strokeWidth="0.5"
          className="stroke-line"
        />
        <circle
          cx="100"
          cy="100"
          r={inner}
          fill="none"
          strokeWidth="0.5"
          strokeDasharray="2 2.5"
          className="stroke-line"
        />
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
              transform={`rotate(${((turned ?? total) * 360) / TURN} 100 100)`}
              className="fill-action stroke-page"
            />
            {/* Only this ring can be held, so a phone still scrolls from the
              middle. */}
            <circle
              cx="100"
              cy="100"
              r="84"
              fill="none"
              stroke="transparent"
              strokeWidth="32"
              pointerEvents="stroke"
              className="cursor-grab active:cursor-grabbing"
            />
          </>
        )}
      </svg>
    </>
  );
  if (!onTurn) return drawing;
  return (
    <div
      ref={holdPage}
      role="slider"
      tabIndex={0}
      aria-label={label}
      aria-valuemin={min}
      aria-valuemax={max}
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
          : (total > TURN ? TURN : 0) + (mark < min / 2 ? TURN : mark);
        held.current = { mark, minutes };
        event.currentTarget.setPointerCapture(event.pointerId);
        setTurned(within(minutes));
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
        setTurned(within(minutes));
        turnTo(minutes);
      }}
      onLostPointerCapture={() => {
        held.current = undefined;
        // It settles on the nearest mark.
        setTurned(undefined);
      }}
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
