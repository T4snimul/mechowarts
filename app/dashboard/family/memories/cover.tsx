"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Memory } from "@/lib/memories/words";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";
import css from "./memories.module.css";

const EACH = 7000;
const MOST = 6;

/** A few pictures from all over the album, wide ones before tall ones. */
function choose(pictures: Memory[]) {
  const wide = pictures.filter(({ width, height }) => width > height);
  const from = wide.length ? wide : pictures;
  const step = Math.max(1, (from.length - 1) / (MOST - 1));
  return [
    ...new Set(
      Array.from(
        { length: Math.min(MOST, from.length) },
        (_, i) => from[Math.min(from.length - 1, Math.round(i * step))],
      ),
    ),
  ];
}

/** The top of an album: its name over pictures that slowly change. */
export default function Cover({
  name,
  detail,
  pictures,
  quiet,
  children,
}: {
  name: string;
  detail: string;
  pictures: Memory[];
  /** Something else is on top of it. */
  quiet: boolean;
  children: ReactNode;
}) {
  const slides = choose(pictures);
  const [turn, setTurn] = useState(0);
  const [paused, setPaused] = useState(false);
  const still = useReducedMotion();
  const moves = slides.length > 1 && !still;
  const now = turn % slides.length;
  useEffect(() => {
    if (!moves || paused || quiet) return;
    const timer = setInterval(() => {
      if (!document.hidden) setTurn((turn) => turn + 1);
    }, EACH);
    return () => clearInterval(timer);
  }, [moves, paused, quiet]);

  return (
    <header
      className={cn(
        css.cover,
        "relative isolate -mx-4.5 overflow-hidden first:-mt-6 lg:-mx-7.5",
      )}
      style={{ backgroundImage: `url("${slides[0].blur}")` }}
    >
      <div aria-hidden>
        {slides.map(({ id, large }, i) => {
          const near =
            i === now ||
            i === (now + slides.length - 1) % slides.length ||
            // The next one loads before its turn.
            (moves && i === (now + 1) % slides.length);
          return (
            near && (
              // eslint-disable-next-line @next/next/no-img-element -- ours, in the right size already
              <img
                key={id}
                src={large}
                alt=""
                data-now={i === now || undefined}
                className={css.slide}
              />
            )
          );
        })}
        <div className={css.shade} />
      </div>
      {moves && (
        <Button
          variant="ghost"
          size="icon"
          aria-label={paused ? "Move the pictures" : "Hold the pictures still"}
          title={paused ? "Move the pictures" : "Hold the pictures still"}
          onClick={() => setPaused(!paused)}
          className="absolute top-3 right-3 rounded-full bg-black/35 text-white hover:bg-black/55 hover:text-white dark:hover:bg-black/55"
        >
          {paused ? <Play aria-hidden /> : <Pause aria-hidden />}
        </Button>
      )}
      <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-x-6 gap-y-4 px-4.5 py-5 text-white lg:px-7.5 lg:py-8">
        <div>
          <h1 className={css.name}>{name}</h1>
          <p className="mt-2 text-base text-white/85 tabular-nums">{detail}</p>
        </div>
        <div className="flex flex-wrap gap-2">{children}</div>
      </div>
    </header>
  );
}
