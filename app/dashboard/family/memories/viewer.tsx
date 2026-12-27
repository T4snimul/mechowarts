"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Pencil,
  Play,
  Trash2,
  X,
} from "lucide-react";
import { useScheduleAction } from "@/components/schedule/use-schedule-action";
import ConfirmAction from "@/components/shared/confirm-action";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { deleteMemory } from "@/lib/memories/actions";
import { altText, type Memory } from "@/lib/memories/words";
import { formatDateLabel } from "@/lib/schedule/dates";
import { cn } from "@/lib/utils";
import EditPhoto from "./edit-photo";
import css from "./memories.module.css";

/** How long each picture stays while they play. */
const EACH = 5500;
const light =
  "text-white hover:bg-white/15 hover:text-white dark:hover:bg-white/15 aria-expanded:bg-white/15 aria-expanded:text-white";

/** One picture on the whole screen, with the way to the others. */
export default function Viewer({
  code,
  pictures,
  openId,
  play,
  onOpen,
  onClose,
}: {
  code: string;
  pictures: Memory[];
  openId: string;
  /** Goes on by itself from the start. */
  play: boolean;
  onOpen: (id: string) => void;
  onClose: () => void;
}) {
  const index = Math.max(
    0,
    pictures.findIndex(({ id }) => id === openId),
  );
  const now = pictures[index];
  const [playing, setPlaying] = useState(play);
  const [before, setBefore] = useState<Memory | null>(null);
  const [there, setThere] = useState("");
  const [idle, setIdle] = useState(false);
  const [asking, setAsking] = useState(false);
  const action = useScheduleAction(openId);
  const stage = useRef<HTMLDivElement>(null);
  const last = index === pictures.length - 1;
  const caption = altText(now, code);

  function go(step: number) {
    const next = pictures[index + step];
    if (!next) return;
    setBefore(now);
    onOpen(next.id);
  }
  const goOn = useRef(() => {});
  useEffect(() => {
    goOn.current = () => (last ? setPlaying(false) : go(1));
  });
  // The time only runs once the picture is there.
  useEffect(() => {
    if (!playing || asking || there !== openId) return;
    const timer = setTimeout(() => goOn.current(), EACH);
    return () => clearTimeout(timer);
  }, [playing, asking, there, openId]);

  // While they play, the controls leave the picture alone.
  const rest = useRef<ReturnType<typeof setTimeout>>(undefined);
  const stir = () => {
    setIdle(false);
    clearTimeout(rest.current);
    rest.current = setTimeout(() => setIdle(true), 2600);
  };
  useEffect(() => {
    rest.current = setTimeout(() => setIdle(true), 2600);
    return () => clearTimeout(rest.current);
  }, []);

  const swipe = useRef<number | null>(null);
  const follow = (far: number, slow: boolean) => {
    stage.current!.style.transition = slow ? "translate 0.25s ease" : "none";
    stage.current!.style.translate = far ? far + "px 0" : "";
  };
  function release(event: PointerEvent) {
    if (swipe.current === null) return;
    const far = event.clientX - swipe.current;
    swipe.current = null;
    follow(0, true);
    if (event.type === "pointerup" && Math.abs(far) > 56) {
      setPlaying(false);
      go(far < 0 ? 1 : -1);
    }
  }

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        showCloseButton={false}
        aria-describedby={undefined}
        // The album puts it on the photo that was open last.
        onCloseAutoFocus={(event) => event.preventDefault()}
        onPointerMove={stir}
        onKeyDown={(event) => {
          stir();
          if ((event.target as Element).closest("input, textarea")) return;
          const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
          if (step) {
            setPlaying(false);
            go(step);
          } else if (event.key === " " && event.target === event.currentTarget)
            setPlaying(!playing);
        }}
        className={cn(
          css.stage,
          playing && css.playing,
          playing && idle && css.idle,
          "top-0 left-0 block h-dvh w-full max-w-none translate-none overflow-hidden rounded-none p-0 ring-0 duration-0 max-sm:p-0 sm:max-h-none sm:max-w-none",
        )}
      >
        <DialogTitle className="sr-only">{caption}</DialogTitle>
        <p role="status" className="sr-only">
          {playing ? "" : `Photo ${index + 1} of ${pictures.length}`}
        </p>
        {[before, now].map(
          (picture) =>
            picture && (
              <div
                key={picture.id}
                aria-hidden
                className={cn(css.glow, picture === now ? css.come : css.go)}
                style={{ backgroundImage: `url("${picture.blur}")` }}
              />
            ),
        )}
        <div
          ref={stage}
          className="absolute inset-x-0 top-14 bottom-24 touch-pan-y touch-pinch-zoom select-none"
          onPointerDown={(event) => {
            if (event.pointerType === "mouse") return;
            if (event.isPrimary) swipe.current = event.clientX;
            // A second finger zooms.
            else {
              swipe.current = null;
              follow(0, true);
            }
          }}
          onPointerMove={(event) => {
            if (swipe.current !== null)
              follow(event.clientX - swipe.current, false);
          }}
          onPointerUp={release}
          onPointerCancel={release}
        >
          {[before, now].map(
            (picture) =>
              picture && (
                <div
                  key={picture.id}
                  className={cn(css.frame, picture === now ? css.come : css.go)}
                  onAnimationEnd={(event) => {
                    if (picture !== now && event.target === event.currentTarget)
                      setBefore(null);
                  }}
                  style={
                    {
                      "--shape": picture.width / picture.height,
                      backgroundImage: `url("${picture.small}")`,
                      viewTransitionName:
                        picture === now ? "memory" : undefined,
                    } as React.CSSProperties
                  }
                >
                  {/* eslint-disable-next-line @next/next/no-img-element -- ours, in the right size already */}
                  <img
                    src={picture.large}
                    alt={picture === now ? caption : ""}
                    draggable={false}
                    onLoad={() => setThere(picture.id)}
                    onError={() => setThere(picture.id)}
                  />
                </div>
              ),
          )}
        </div>
        {!last && (
          <link rel="preload" as="image" href={pictures[index + 1].large} />
        )}
        {playing && !asking && (
          <div
            key={openId}
            aria-hidden
            style={{ animationDuration: EACH + "ms" }}
            className={cn(
              css.timeline,
              "absolute inset-x-0 top-0 h-0.5 bg-white/70",
            )}
          />
        )}
        <div
          className={cn(
            css.controls,
            "absolute inset-x-0 top-0 flex h-14 items-center gap-1 px-2 pt-[env(safe-area-inset-top)]",
          )}
        >
          <p className="flex-1 px-2 text-sm text-white/75 tabular-nums">
            {index + 1} of {pictures.length}
          </p>
          {now.mine && now.takenOn && (
            <>
              <EditPhoto
                key={now.id}
                photo={now}
                onOpenChange={(open) => {
                  setAsking(open);
                  if (open) setPlaying(false);
                }}
              >
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Change the caption or day"
                  title="Change the caption or day"
                  className={light}
                >
                  <Pencil aria-hidden />
                </Button>
              </EditPhoto>
              <ConfirmAction
                title="Delete this photo?"
                description={`It disappears from the album of ${code} Series for everyone. It can’t be brought back.`}
                confirm="Delete"
                onConfirm={() => {
                  const next = pictures[index + 1] ?? pictures[index - 1];
                  void action.run(
                    () => deleteMemory({ id: now.id }),
                    () => (next ? onOpen(next.id) : onClose()),
                  );
                }}
              >
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Delete this photo"
                  title="Delete this photo"
                  disabled={action.pending}
                  onClick={() => setPlaying(false)}
                  className={light}
                >
                  <Trash2 aria-hidden />
                </Button>
              </ConfirmAction>
            </>
          )}
          <DialogClose asChild>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Close"
              title="Close"
              className={light}
            >
              <X aria-hidden className="size-5" />
            </Button>
          </DialogClose>
        </div>
        <div className="absolute inset-x-0 bottom-0 flex h-24 items-center gap-3 px-4 pb-[env(safe-area-inset-bottom)] lg:px-6">
          <div className="min-w-0 flex-1">
            <p className="line-clamp-2 text-base font-medium wrap-anywhere">
              {now.caption}
            </p>
            <p className="truncate text-sm text-white/75">
              {[
                now.takenOn && formatDateLabel(now.takenOn),
                now.by && "added by " + now.by,
              ]
                .filter(Boolean)
                .join(", ")}
            </p>
            {action.error && (
              <p role="alert" className="text-sm text-white">
                {action.error.message}
              </p>
            )}
          </div>
          <div className={cn(css.controls, "flex shrink-0 items-center")}>
            <Button
              variant="ghost"
              size="icon-lg"
              aria-label="Photo before"
              disabled={!index}
              onClick={() => {
                setPlaying(false);
                go(-1);
              }}
              className={light}
            >
              <ChevronLeft aria-hidden className="size-6" />
            </Button>
            {pictures.length > 1 && (
              <Button
                variant="ghost"
                size="icon-lg"
                aria-label={playing ? "Pause" : "Play"}
                onClick={() => {
                  if (!playing && last) {
                    setBefore(now);
                    onOpen(pictures[0].id);
                  }
                  setPlaying(!playing);
                }}
                className={cn(light, "rounded-full border-white/40")}
              >
                {playing ? <Pause aria-hidden /> : <Play aria-hidden />}
              </Button>
            )}
            <Button
              variant="ghost"
              size="icon-lg"
              aria-label="Next photo"
              disabled={last}
              onClick={() => {
                setPlaying(false);
                go(1);
              }}
              className={light}
            >
              <ChevronRight aria-hidden className="size-6" />
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
