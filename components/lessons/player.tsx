"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ComponentType,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { Pause, Play, RotateCcw, SkipBack, SkipForward } from "lucide-react";
import QuestionText from "@/components/questions/question-text";
import { Button } from "@/components/ui/button";
import type { ReadyLesson } from "@/lib/lessons/lessons";
import {
  askAt,
  clock,
  lineAt,
  resumeAt,
  startOf,
  type Time,
} from "@/lib/lessons/timeline";
import { cn } from "@/lib/utils";
import { ABOVE_TABS, bringIntoView, useInView } from "./bring-into-view";
import QuickCheck from "./quick-check";
import { letSleep, speak } from "./speaker";
import Stage from "./stage";

const SPEEDS = [1, 1.25, 1.5, 0.8];
/** Part of the lines someone has to hear before the lesson counts. */
const HEARD_ENOUGH = 0.8;
/** After this long without the voice, headphones may switch off. */
const QUIET = 60_000;

/**
 * A lesson that is drawn here instead of being a video file. The track is the
 * clock: the picture is worked out from its time, so jumping, slowing down and
 * a slow connection can never put the voice and the picture out of step.
 */
export default function Player({
  lesson,
  Scene,
  from = 0,
  finished: over,
  open = false,
  onStart,
  onFinish,
}: {
  lesson: Pick<ReadyLesson, "title" | "scenes" | "stages" | "track">;
  /** Draws the stage, in a lesson that has its own drawings. */
  Scene?: ComponentType<{ cue?: string }>;
  /** The number of the scene to begin with. */
  from?: number;
  /** There is a next step now, so the button of this one steps back. */
  finished: boolean;
  /** Hearing it is still to do, so say so when most of it was skipped. */
  open?: boolean;
  /** It plays for the first time. */
  onStart?: () => void;
  onFinish: () => void;
}) {
  const audio = useRef<HTMLAudioElement>(null);
  /** Reads the questions. The lesson keeps its place meanwhile. */
  const reader = useRef<HTMLAudioElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const { scenes, track } = lesson;
  const times: Time[] = track.lines;
  const lines = scenes.flatMap((scene, index) =>
    scene.lines.map((line) => ({ ...line, scene: index })),
  );
  const lastOf = scenes.map((_, index) =>
    lines.findLastIndex((line) => line.scene === index),
  );

  const first = lines.findIndex((line) => line.scene === from);
  const begin = first ? startOf(times, first) : track.begin;
  const [at, setAt] = useState(first);
  const [seconds, setSeconds] = useState(begin);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [failed, setFailed] = useState(false);
  /** It is over, and too little of it was heard. */
  const [skipped, setSkipped] = useState(false);
  const skip = useInView(skipped);
  const [asking, setAsking] = useState<number>();
  const [reading, setReading] = useState(false);
  const answered = useRef(new Set<number>());
  const heard = useRef(new Set<number>());
  const finished = useRef(false);
  const played = useRef(false);

  const stop = asking === undefined ? undefined : scenes[asking].stop;
  const line = lines[at];
  const scene = scenes[line.scene];
  // A formula stays until the next one of its scene, which may be empty.
  const formula = lines
    .slice(0, at + 1)
    .findLast((one) => one.scene === line.scene && one.formula)?.formula;

  const follow = useCallback(() => {
    const player = audio.current;
    if (!player) return;
    const now = player.currentTime;
    const next = lineAt(times, now);
    setSeconds(now);
    setAt(next);
    if (player.paused) return;
    const { start, end } = times[next];
    if (now > (start + end) / 2) heard.current.add(next);
    const index = lines[next].scene;
    if (
      scenes[index].stop &&
      !answered.current.has(index) &&
      next === lastOf[index] &&
      now >= askAt(times, next)
    ) {
      player.pause();
      setAsking(index);
    }
    // The lists come from the lesson, which never changes while it is open.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!playing) return;
    let frame = requestAnimationFrame(function step() {
      follow();
      frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [playing, follow]);

  // Not at once, because a question or its answer comes in between.
  useEffect(() => {
    if (playing || reading) return;
    const timer = setTimeout(letSleep, QUIET);
    return () => clearTimeout(timer);
  }, [playing, reading]);
  useEffect(() => letSleep, []);

  const read = () => {
    const player = reader.current;
    if (!player || !stop) return;
    player.currentTime = startOf([stop.time], 0);
    // The question is on the screen too, so it is no problem without a sound.
    speak(player, speed).catch(() => {});
  };
  useEffect(() => {
    if (asking === undefined) return;
    read();
    const player = reader.current;
    // Going on, or jumping to another part, ends the question.
    return () => player?.pause();
    // Only a new question is read by itself.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [asking]);

  const play = async (to?: number) => {
    const player = audio.current;
    if (!player) return;
    setAsking(undefined);
    setFailed(false);
    setSkipped(false);
    const now = started ? player.currentTime : begin;
    if (!played.current) {
      played.current = true;
      setStarted(true);
      // Safari only plays by itself what a press has loaded.
      reader.current?.load();
      onStart?.();
      // The keys work from here, and the button that was pressed is gone.
      stage.current?.focus({ preventScroll: true });
      bringIntoView(frame.current);
    }
    player.currentTime = resumeAt(times, to ?? now);
    try {
      await speak(player, speed);
    } catch (error) {
      // Pausing right after playing is not a problem.
      if ((error as Error).name !== "AbortError") setFailed(true);
    }
  };
  const goTo = (target: number) => {
    const to = Math.max(0, Math.min(times.length - 1, target));
    const player = audio.current;
    if (!player) return;
    const wasPlaying = !player.paused;
    setStarted(true);
    player.currentTime = startOf(times, to);
    setAsking(undefined);
    setSkipped(false);
    setAt(to);
    setSeconds(player.currentTime);
    if (wasPlaying) void play();
  };
  const toggle = () => {
    if (audio.current?.paused === false) audio.current.pause();
    else if (skipped)
      void play(
        startOf(
          times,
          times.findIndex((_, i) => !heard.current.has(i)),
        ),
      );
    else void play(ended ? track.begin : undefined);
  };
  const length = track.seconds - begin;
  /** Where each part begins, and how long it is. */
  const spans = scenes.map((_, index) => {
    const start = times[lines.findIndex((one) => one.scene === index)].start;
    return { start, length: times[lastOf[index]].end - start };
  });
  /** The browser rounds, so it may be a little before the beginning. */
  const passed = Math.max(0, seconds - track.begin);
  const ended = !playing && seconds >= track.seconds - 0.2;

  /** Someone watches it. A question or its result is not below it yet. */
  const busy = asking === undefined && !ended;

  /** Goes to the sentence that is said at a place of the progress bar. */
  const seek = ({ clientX, currentTarget }: PointerEvent<HTMLElement>) => {
    const parts = [...currentTarget.children].map((part) =>
      part.getBoundingClientRect(),
    );
    // Between two parts, it is the end of the first one.
    const part = Math.max(
      0,
      parts.findLastIndex(({ left }) => left <= clientX),
    );
    const { left, width } = parts[part];
    const share = Math.max(0, Math.min(1, (clientX - left) / (width || 1)));
    const { start, length } = spans[part];
    const to = Math.min(lineAt(times, start + share * length), lastOf[part]);
    if (to !== at) goTo(to);
  };

  const keys = (event: KeyboardEvent) => {
    // A button that was just pressed keeps the space bar for itself.
    const button = event.target !== stage.current;
    if (asking !== undefined) return;
    // Ctrl K opens "Go to", and Alt with an arrow is the browser's way back.
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.key === "k" || (event.key === " " && !button)) toggle();
    else if (event.key === "ArrowLeft") goTo(at - 1);
    else if (event.key === "ArrowRight") goTo(at + 1);
    else return;
    event.preventDefault();
  };

  return (
    <section aria-label={lesson.title} className="grid gap-4">
      <div
        ref={frame}
        onKeyDown={keys}
        // `clip` and not `hidden`, or the controls could not stick to the page.
        className="border-line bg-sheet scroll-my-3 overflow-clip rounded-xl border"
      >
        <div
          ref={stage}
          role="group"
          aria-label="Lesson. Space plays and pauses, the arrow keys move by one sentence."
          tabIndex={0}
          // Like any video. Without a mouse there are the keys and the button.
          onClick={() => {
            if (started && asking === undefined) toggle();
          }}
          data-guide="lesson-stage"
          className="focus-visible:ring-ring/30 grid grid-cols-1 rounded-t-xl outline-none focus-visible:ring-2 focus-visible:ring-inset"
        >
          <p className="text-muted-foreground px-4 pt-3 text-sm lg:px-6">
            {scene.title}
            <span className="sr-only">
              , part {line.scene + 1} of {scenes.length}
            </span>
          </p>
          <div className="relative flex min-h-16 items-center justify-center-safe overflow-x-auto overflow-y-hidden px-4 text-lg lg:text-xl">
            {formula && <QuestionText pieces={formula} />}
          </div>
          {/* Only as large as the screen has room for, with the words and the
              controls below it, so that nobody scrolls during a lesson. */}
          <div className="relative mx-auto flex aspect-[340/217] w-full max-w-[min(42rem,max(16rem,calc((100svh-27rem)*1.567)))] flex-col justify-center px-3 lg:max-w-[min(42rem,max(16rem,calc((100svh-24rem)*1.567)))] lg:px-6">
            <div className={cn(!started && "opacity-20")}>
              {Scene ? (
                <Scene cue={line.cue} />
              ) : (
                <Stage stages={lesson.stages} cue={line.cue} />
              )}
            </div>
            {!started && (
              <div className="absolute inset-0 flex items-center justify-center">
                <Button size="lg" onClick={() => void play()}>
                  <Play aria-hidden /> Play,{" "}
                  {length < 90
                    ? Math.round(length / 10) * 10 + " seconds"
                    : Math.round(length / 60) + " minutes"}
                </Button>
              </div>
            )}
          </div>
          {/* What is said, for a quiet room and for a noisy one. */}
          <p
            data-guide="lesson-words"
            className="border-line flex min-h-24 items-center justify-center border-t px-4 py-3 text-center text-base text-balance lg:min-h-20 lg:text-lg"
          >
            <span>
              <QuestionText pieces={line.text} />
            </span>
          </p>
        </div>

        {/* Stays at the bottom of the screen while the lesson is taller. */}
        <div
          // The timer keeps clear of it, until there is something below it.
          data-bottom-bar={busy ? "lesson" : undefined}
          data-guide="lesson-controls"
          className={cn(
            "bg-sheet border-line z-10 border-t px-3 pb-2 lg:px-4",
            // Down to the edge, over the space at the end of a page. A question
            // below the lesson needs the room.
            busy && "sticky -bottom-[calc(1.5rem+var(--timer-room))]",
          )}
        >
          <nav aria-label="Parts of the lesson">
            <ol
              className="flex cursor-pointer touch-none gap-1 select-none"
              onPointerDown={(event) => {
                if (event.button) return;
                event.currentTarget.setPointerCapture(event.pointerId);
                seek(event);
              }}
              onPointerMove={(event) => {
                if (event.currentTarget.hasPointerCapture(event.pointerId))
                  seek(event);
              }}
            >
              {scenes.map((part, index) => {
                const { start, length } = spans[index];
                const done = Math.max(
                  0,
                  Math.min(1, (seconds - start) / length),
                );
                const here = index === line.scene;
                return (
                  <li
                    key={part.id}
                    style={{ flexGrow: length }}
                    className="basis-0"
                  >
                    <button
                      type="button"
                      aria-label={part.title}
                      aria-current={here ? "step" : undefined}
                      title={part.title}
                      // The pointer has already gone to its place in the part.
                      onClick={({ detail }) => {
                        if (!detail)
                          goTo(lines.findIndex((one) => one.scene === index));
                      }}
                      className="group relative flex h-11 w-full items-center outline-none lg:h-9"
                    >
                      <span className="bg-steel group-hover:bg-dash group-focus-visible:ring-ring block h-2 w-full overflow-hidden rounded-xs group-focus-visible:ring-2">
                        <span
                          className="bg-action block h-full"
                          style={{ width: done * 100 + "%" }}
                        />
                      </span>
                      {here && (
                        <span
                          aria-hidden
                          className="bg-action absolute size-4 -translate-x-1/2 rounded-full"
                          style={{ left: done * 100 + "%" }}
                        />
                      )}
                    </button>
                  </li>
                );
              })}
            </ol>
          </nav>
          {/* As high as its buttons before they are there. */}
          <div className="flex min-h-11 flex-wrap items-center gap-x-1 sm:gap-x-2 lg:min-h-10">
            {started && asking === undefined && (
              <>
                <Button
                  variant={over ? "outline" : "default"}
                  onClick={toggle}
                  className="sm:min-w-28"
                >
                  {playing ? (
                    <>
                      <Pause aria-hidden />
                      <span className="max-sm:sr-only">Pause</span>
                    </>
                  ) : skipped ? (
                    <>
                      <Play aria-hidden /> Play what you skipped
                    </>
                  ) : ended ? (
                    <>
                      <RotateCcw aria-hidden /> Watch again
                    </>
                  ) : (
                    <>
                      <Play aria-hidden />
                      <span className="max-sm:sr-only">Play</span>
                    </>
                  )}
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Hear the last sentence again"
                  title="Hear the last sentence again"
                  disabled={at === 0 && seconds < times[0].start}
                  onClick={() =>
                    goTo(seconds - times[at].start > 1.5 ? at : at - 1)
                  }
                >
                  <SkipBack aria-hidden />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Next sentence"
                  title="Next sentence"
                  disabled={at === times.length - 1}
                  onClick={() => goTo(at + 1)}
                >
                  <SkipForward aria-hidden />
                </Button>
                <Button
                  variant="ghost"
                  aria-label={`Speed ${speed} times`}
                  title="Speed"
                  className="px-3 tabular-nums"
                  onClick={() => {
                    const next =
                      SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length];
                    setSpeed(next);
                    if (audio.current) audio.current.playbackRate = next;
                  }}
                >
                  {speed}×
                </Button>
              </>
            )}
            <p className="text-muted-foreground ml-auto text-sm tabular-nums">
              {clock(passed)} / {clock(track.seconds - track.begin)}
            </p>
          </div>
        </div>
      </div>

      {asking !== undefined && stop && (
        <QuickCheck
          key={asking}
          check={stop}
          reading={reading}
          onRead={read}
          onQuiet={() => reader.current?.pause()}
          onDone={() => {
            answered.current.add(asking);
            void play();
          }}
        />
      )}
      {skipped && (
        <p ref={skip} role="status" className={cn("text-base", ABOVE_TABS)}>
          This step is done once you have heard most of the lesson. You skipped
          a part of it.
        </p>
      )}
      {failed && (
        <p role="alert" className="text-destructive text-base">
          The voice could not start. Check your connection and press Play again.
        </p>
      )}

      <audio
        ref={audio}
        src={track.src}
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setFailed(true)}
        // Goes on when another tab is open, and then no frames are drawn.
        onTimeUpdate={follow}
        onEnded={() => {
          setPlaying(false);
          setSeconds(track.seconds);
          if (finished.current) return;
          if (heard.current.size >= times.length * HEARD_ENOUGH) {
            finished.current = true;
            onFinish();
          } else setSkipped(open);
        }}
      />
      {scenes.some(({ stop }) => stop) && (
        <audio
          ref={reader}
          src={track.questions}
          preload="auto"
          onPlay={() => setReading(true)}
          onPause={() => setReading(false)}
          // The next question is in the same file, after a second of silence.
          onTimeUpdate={({ currentTarget }) => {
            if (stop && currentTarget.currentTime >= stop.time.end)
              currentTarget.pause();
          }}
        />
      )}
    </section>
  );
}
