"use client";

import { useTheme } from "next-themes";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent,
} from "react";
import { Maximize, Minus, Plus } from "lucide-react";
import TeacherAvatar from "@/components/schedule/teacher-avatar";
import { Button } from "@/components/ui/button";
import {
  clampView,
  fitView,
  gather,
  RUET,
  zoomView,
  type Point,
  type Size,
  type Spot,
  type View,
} from "@/lib/alumni/map";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";
import { drawMap } from "./draw";
import { useShapes } from "./use-shapes";

const ease = (t: number) => 1 - (1 - t) ** 3;
/** Runs for some time, once for each frame. Returns a way to stop it. */
function during(ms: number, step: (part: number) => void) {
  const start = performance.now();
  let frame = requestAnimationFrame(function next(now) {
    const part = Math.min(1, Math.max(0, now - start) / ms);
    step(ease(part));
    if (part < 1) frame = requestAnimationFrame(next);
  });
  return () => cancelAnimationFrame(frame);
}

/**
 * A map of our own, so nobody else learns who looks at it. One finger moves it
 * sideways and leaves up and down to the page. Two fingers move and zoom it.
 */
export default function WorldMap({
  spots,
  everyone,
  chosen,
  onChoose,
}: {
  /** The places to show now. */
  spots: Spot[];
  /** All places. The first view has room for them. */
  everyone: Spot[];
  /** The keys of the chosen places. */
  chosen: string[];
  onChoose: (keys: string[]) => void;
}) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [size, setSize] = useState<Size | null>(null);
  const [moved, setMoved] = useState<View | null>(null);
  const [drawn, setDrawn] = useState(0);
  const { resolvedTheme } = useTheme();
  const still = useReducedMotion();
  const shapes = useShapes();

  useLayoutEffect(() => {
    const measure = () => {
      const { clientWidth: width, clientHeight: height } = box.current!;
      if (width && height) setSize({ width, height });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(box.current!);
    return () => observer.disconnect();
  }, []);

  const whole = useMemo(
    () => size && fitView([RUET, ...everyone], size),
    [everyone, size],
  );
  const view = size && whole && (moved ? clampView(moved, size) : whole);
  const k = view?.k;
  const pins = useMemo(() => (k ? gather(spots, k) : []), [spots, k]);

  // The latest view, for gestures that go on between two renders.
  const now = useRef(view);
  useLayoutEffect(() => {
    now.current = view;
    if (view && size && canvas.current)
      drawMap(canvas.current, {
        view,
        size,
        shapes,
        pins: pins.map(({ at }) => at),
        drawn: still ? 1 : drawn,
      });
  }, [view, size, shapes, pins, drawn, still, resolvedTheme]);

  // The ways from RUET grow once, when the map is there.
  useEffect(() => {
    if (shapes && !still) return during(1100, setDrawn);
  }, [shapes, still]);

  const stop = useRef(() => {});
  useEffect(() => () => stop.current(), []);
  const change = useCallback((next: (view: View) => View) => {
    stop.current();
    if (!now.current) return;
    now.current = next(now.current);
    setMoved(now.current);
  }, []);
  const fly = (to: View) => {
    stop.current();
    const from = now.current;
    if (still || !from) return setMoved(to);
    stop.current = during(450, (part) =>
      setMoved({
        x: from.x + (to.x - from.x) * part,
        y: from.y + (to.y - from.y) * part,
        k: from.k * (to.k / from.k) ** part,
      }),
    );
  };

  // React listens to the wheel without being able to keep the page still.
  useEffect(() => {
    const element = box.current!;
    const wheel = (event: WheelEvent) => {
      if ((!event.ctrlKey && !event.metaKey) || !size) return;
      event.preventDefault();
      const { left, top } = element.getBoundingClientRect();
      const at = { x: event.clientX - left, y: event.clientY - top };
      change((view) => zoomView(view, size, 2 ** (-event.deltaY / 120), at));
    };
    element.addEventListener("wheel", wheel, { passive: false });
    return () => element.removeEventListener("wheel", wheel);
  }, [size, change]);

  const fingers = useRef(new Map<number, Point>());
  function press(event: PointerEvent<HTMLDivElement>) {
    if (event.button || (event.target as Element).closest("button, a")) return;
    event.currentTarget.setPointerCapture?.(event.pointerId);
    fingers.current.set(event.pointerId, {
      x: event.clientX,
      y: event.clientY,
    });
  }
  function drag(event: PointerEvent<HTMLDivElement>) {
    if (!fingers.current.has(event.pointerId) || !size) return;
    const before = middle(fingers.current);
    fingers.current.set(event.pointerId, {
      x: event.clientX,
      y: event.clientY,
    });
    const after = middle(fingers.current);
    const { left, top } = event.currentTarget.getBoundingClientRect();
    change((view) =>
      zoomView(
        clampView(
          {
            k: view.k,
            x: view.x - (after.x - before.x) / view.k,
            y: view.y - (after.y - before.y) / view.k,
          },
          size,
        ),
        size,
        before.apart ? after.apart / before.apart : 1,
        { x: after.x - left, y: after.y - top },
      ),
    );
  }
  const lift = (event: PointerEvent) =>
    void fingers.current.delete(event.pointerId);

  return (
    <div
      ref={box}
      data-guide="map"
      role="group"
      aria-label="Map of workplaces"
      onPointerDown={press}
      onPointerMove={drag}
      onPointerUp={lift}
      onPointerCancel={lift}
      onDoubleClick={(event) => {
        if (!size || !view || (event.target as Element).closest("button"))
          return;
        const { left, top } = event.currentTarget.getBoundingClientRect();
        fly(
          zoomView(view, size, 2.5, {
            x: event.clientX - left,
            y: event.clientY - top,
          }),
        );
      }}
      className="relative h-full touch-pan-y overflow-hidden select-none active:cursor-grabbing lg:cursor-grab"
    >
      <canvas ref={canvas} aria-hidden className="absolute inset-0 size-full" />
      {view &&
        size &&
        pins.map(({ at, spots, people }) => {
          const px = size.width / 2 + (at.x - view.x) * view.k;
          const py = size.height / 2 + (at.y - view.y) * view.k;
          if (px < -20 || py < -20 || px > size.width + 20 || py > size.height)
            return null;
          const [{ key, city, country }] = spots;
          const keys = spots.map((spot) => spot.key);
          const open =
            !!chosen.length && keys.every((key) => chosen.includes(key));
          const more = spots.length - 1;
          return (
            <button
              key={key}
              type="button"
              aria-pressed={open}
              aria-label={`${city}, ${country}${more ? ` and ${more} more` : ""}, ${people.length === 1 ? people[0].name : people.length + " graduates"}`}
              onClick={() => {
                // Several places in one pin come apart a little each time.
                const again = open && chosen.length === keys.length;
                onChoose(again ? [] : keys);
                if (more && !again) fly(fitView(spots, size, 1));
              }}
              style={{ transform: `translate(${px}px, ${py}px)` }}
              className={cn(
                "group absolute top-0 left-0 -mt-6 -ml-10 flex w-20 cursor-pointer flex-col items-center outline-none",
                open && "z-10",
              )}
            >
              <span
                className={cn(
                  "bg-sheet group-focus-visible:ring-ring relative rounded-full p-0.5 ring-2 transition-shadow group-focus-visible:ring-4",
                  open
                    ? "ring-action ring-4"
                    : "ring-action/60 group-hover:ring-action",
                )}
              >
                <TeacherAvatar
                  size="md"
                  name={people[0].name}
                  photo={people[0].image ?? undefined}
                />
                {people.length > 1 && (
                  <span className="bg-action text-on-action ring-sheet absolute -top-1.5 -right-2 grid h-5 min-w-5 place-items-center rounded-full px-1 text-xs font-semibold tabular-nums ring-2">
                    {people.length}
                  </span>
                )}
              </span>
              <span className="text-ink mt-0.5 max-w-24 truncate text-sm font-medium [text-shadow:0_0_3px_var(--page),0_0_3px_var(--page),0_0_3px_var(--page),0_0_6px_var(--page)]">
                {city}
                {more > 0 && " +" + more}
              </span>
            </button>
          );
        })}
      {size && view && (
        <div className="absolute bottom-3 left-3 flex gap-2 lg:bottom-5 lg:left-7.5">
          <Button
            variant="outline"
            size="icon"
            aria-label="Zoom in"
            title="Zoom in"
            onClick={() => fly(zoomView(view, size, 2))}
          >
            <Plus aria-hidden />
          </Button>
          <Button
            variant="outline"
            size="icon"
            aria-label="Zoom out"
            title="Zoom out"
            onClick={() => fly(zoomView(view, size, 0.5))}
          >
            <Minus aria-hidden />
          </Button>
          <Button
            variant="outline"
            size="icon"
            aria-label="Show every place"
            title="Show every place"
            onClick={() => {
              onChoose([]);
              fly(whole!);
            }}
          >
            <Maximize aria-hidden />
          </Button>
        </div>
      )}
      <a
        href="https://www.geonames.org"
        target="_blank"
        rel="noopener noreferrer"
        className="text-muted-foreground bg-page/80 absolute right-0 bottom-0 rounded-tl-md px-2 py-1 text-xs hover:underline max-lg:py-3 lg:right-auto lg:bottom-6.5 lg:left-44 lg:rounded-md lg:text-sm"
      >
        Places by GeoNames
      </a>
    </div>
  );
}

/** The middle of all fingers, and how far apart they are. */
function middle(fingers: Map<number, Point>) {
  const points = [...fingers.values()];
  const mean = (of: (point: Point) => number) =>
    points.reduce((sum, point) => sum + of(point), 0) / points.length;
  const [x, y] = [mean((point) => point.x), mean((point) => point.y)];
  return { x, y, apart: mean((point) => Math.hypot(point.x - x, point.y - y)) };
}
