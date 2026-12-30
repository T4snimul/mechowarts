"use client";

import { usePathname, useRouter } from "next/navigation";
import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { createPortal } from "react-dom";
import { GripVertical, Minus, Pause, Play, Square, Timer } from "lucide-react";
import ConfirmAction from "@/components/shared/confirm-action";
import { Button } from "@/components/ui/button";
import { changeFocus } from "@/lib/focus/change";
import { countdown } from "@/lib/focus/format";
import {
  restoreWindow,
  useFocus,
  useFocusSession,
  type FocusSnapshot,
} from "@/lib/focus/store";
import { useTimeLeft } from "@/lib/focus/use-time-left";
import { cn } from "@/lib/utils";

/** The timer page shows the same time, much larger. */
const PAGE = "/dashboard/pomodoro";
/** How far one press of an arrow key moves it. */
const STEP = 24;
/** A finger that presses may slip this far, in pixels, before it drags. */
const SLIP = 4;
const arrows: Record<string, [right: number, bottom: number]> = {
  ArrowLeft: [STEP, 0],
  ArrowRight: [-STEP, 0],
  ArrowUp: [0, STEP],
  ArrowDown: [0, -STEP],
};

/**
 * The running timer, on top of every page. It can be moved out of the way, or
 * hidden until only its time is left, and stays like that on this device.
 */
export default function FocusWindow({
  roll,
  initial,
}: {
  roll: string;
  initial: FocusSnapshot;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const session = useFocusSession(initial);
  const { asOf, guess, window: saved, setWindow, endBreak } = useFocus();
  const left = useTimeLeft(session);
  const [failed, setFailed] = useState(false);
  const box = useRef<HTMLElement>(null);
  /** Where it was taken hold of, and where it was then. */
  const held = useRef<{ x: number; y: number; right: number; bottom: number }>(
    undefined,
  );
  const [moving, setMoving] = useState<{ right: number; bottom: number }>();
  /** The press that just ended moved it, so it is not a click. */
  const dragged = useRef(false);
  useEffect(restoreWindow, []);

  // Until the browser has its own copy of the timer, there is no page to be on.
  if (!asOf || left === undefined || pathname.startsWith(PAGE)) return null;

  const run = async (action: Parameters<typeof changeFocus>[1]) => {
    const result = await changeFocus(roll, action);
    setFailed(!result);
    // The page below may show the time that was just counted.
    if (result?.counted) router.refresh();
  };
  const here = () => {
    const { right, bottom } = box.current!.getBoundingClientRect();
    return { right: innerWidth - right, bottom: innerHeight - bottom };
  };
  const drag = {
    onPointerDown: (event: PointerEvent) => {
      if (event.button) return;
      dragged.current = false;
      held.current = { x: event.clientX, y: event.clientY, ...here() };
      event.currentTarget.setPointerCapture(event.pointerId);
    },
    onPointerMove: ({ clientX, clientY }: PointerEvent) => {
      const from = held.current;
      if (!from) return;
      const x = clientX - from.x;
      const y = clientY - from.y;
      if (!dragged.current && Math.hypot(x, y) < SLIP) return;
      dragged.current = true;
      setMoving({ right: from.right - x, bottom: from.bottom - y });
    },
    onLostPointerCapture: () => {
      held.current = undefined;
      // Where it is, which may be less far than the finger went.
      if (moving) setWindow({ ...saved, place: here() });
      setMoving(undefined);
    },
    onKeyDown: (event: KeyboardEvent) => {
      const by = arrows[event.key];
      if (!by) return;
      event.preventDefault();
      const { right, bottom } = here();
      setWindow({
        ...saved,
        place: {
          right: Math.max(0, right + by[0]),
          bottom: Math.max(0, bottom + by[1]),
        },
      });
    },
  };
  const place = moving ?? saved.place;
  const paused = !!session && !session.endsAt;
  // How much of the screen it needs to stay in view: less while it is hidden.
  const [width, height] = saved.hidden
    ? ["8rem", "3.5rem"]
    : ["15rem", "8.5rem"];
  const time = <span className="tabular-nums">{countdown(left)}</span>;

  return createPortal(
    <section
      ref={box}
      aria-label="Focus timer"
      data-hidden={saved.hidden || undefined}
      // The screen may be smaller now than when it was put there.
      style={
        place && {
          top: "auto",
          right: `clamp(0.5rem, ${place.right}px, 100vw - ${width})`,
          bottom: `clamp(0.5rem, ${place.bottom}px, 100dvh - ${height})`,
        }
      }
      className="focus-window fixed z-40"
    >
      {saved.hidden ? (
        <Button
          variant="outline"
          className={cn(
            "touch-none rounded-full text-base shadow-lg",
            moving && "cursor-grabbing",
          )}
          aria-label="Show the timer"
          title="Press to show, drag to move"
          {...drag}
          onClick={(event) => {
            // A key press is always a click, and has no `detail`.
            if (dragged.current && event.detail) return;
            setWindow({ ...saved, hidden: false });
          }}
        >
          {paused ? <Pause aria-hidden /> : <Timer aria-hidden />}
          {time}
        </Button>
      ) : (
        <div className="bg-sheet border-line text-ink grid w-56 gap-1 rounded-xl border p-2 shadow-lg">
          <div className="flex items-center">
            <button
              type="button"
              aria-label="Move the timer. The arrow keys move it too."
              title="Drag to move"
              className={cn(
                "text-muted-foreground flex min-h-10 min-w-0 flex-1 touch-none items-center gap-1 rounded-md text-sm select-none",
                moving ? "cursor-grabbing" : "cursor-grab",
              )}
              {...drag}
            >
              <GripVertical aria-hidden className="size-4 shrink-0" />
              {!session
                ? "Break"
                : paused
                  ? "Paused"
                  : left < 0
                    ? "Extra time"
                    : "Focus"}
            </button>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Hide the timer"
              title="Hide"
              onClick={() => setWindow({ ...saved, hidden: true })}
            >
              <Minus aria-hidden />
            </Button>
          </div>
          <div className="flex items-center justify-between gap-1 pl-2">
            <span role="timer" className="text-title leading-none">
              {time}
            </span>
            {session ? (
              <span className="flex">
                <Button
                  variant="ghost"
                  size="icon"
                  disabled={!!guess}
                  aria-label={paused ? "Resume the timer" : "Pause the timer"}
                  title={paused ? "Resume" : "Pause"}
                  onClick={() =>
                    void run({
                      type: paused ? "resume" : "pause",
                      id: session.id,
                    })
                  }
                >
                  {paused ? <Play aria-hidden /> : <Pause aria-hidden />}
                </Button>
                <ConfirmAction
                  title="Stop this focus session?"
                  description="Every full minute so far counts toward your study totals."
                  tone="default"
                  keep="Keep going"
                  confirm="Stop timer"
                  onConfirm={() => void run({ type: "stop", id: session.id })}
                >
                  <Button
                    variant="ghost"
                    size="icon"
                    disabled={!!guess}
                    aria-label="Stop the timer"
                    title="Stop"
                  >
                    <Square aria-hidden />
                  </Button>
                </ConfirmAction>
              </span>
            ) : (
              <Button variant="ghost" size="sm" onClick={endBreak}>
                End break
              </Button>
            )}
          </div>
          {failed && (
            <p role="alert" className="text-destructive px-2 pb-1 text-sm">
              Couldn’t update the timer. Try again.
            </p>
          )}
        </div>
      )}
    </section>,
    document.body,
  );
}
