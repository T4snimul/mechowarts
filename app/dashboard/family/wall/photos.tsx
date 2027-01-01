"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import type { WallPhoto } from "@/lib/wall/data";

/** So many are in the post. The others are one press away. */
const IN_POST = 4;
const light =
  "text-white hover:bg-white/15 hover:text-white dark:hover:bg-white/15";

/** The photos of a post. Each opens on the whole screen. */
export default function Photos({
  photos,
  author,
}: {
  photos: WallPhoto[];
  author: string;
}) {
  const [open, setOpen] = useState<number | null>(null);
  const one = photos.length === 1;
  const hidden = photos.length - IN_POST;
  const alt = (index: number) =>
    one
      ? `Photo from ${author}`
      : `Photo ${index + 1} of ${photos.length} from ${author}`;
  const now = open === null ? undefined : photos[open];
  const go = (step: number) => {
    if (open !== null && photos[open + step]) setOpen(open + step);
  };
  return (
    <>
      <div
        className={cn(
          "grid gap-2",
          !one && "grid-cols-2",
          // Three leave no hole: one is as large as the other two.
          photos.length === 3 && "sm:aspect-2/1 sm:grid-cols-3 sm:grid-rows-2",
        )}
      >
        {photos.slice(0, IN_POST).map((photo, index) => (
          <button
            key={photo.id}
            type="button"
            aria-label={
              "Open: " +
              alt(index) +
              (hidden > 0 && index === IN_POST - 1
                ? `, and ${hidden} more`
                : "")
            }
            onClick={() => setOpen(index)}
            className={cn(
              "relative overflow-hidden rounded-md bg-cover bg-center",
              !one && "aspect-4/3",
              photos.length === 3 && "sm:aspect-auto",
              photos.length === 3 && !index && "col-span-2 sm:row-span-2",
            )}
            style={{
              backgroundImage: `url("${photo.blur}")`,
              ...(one && {
                aspectRatio: photo.width / photo.height,
                // A tall photo would push everything else off the screen.
                width: `min(100%, ${photo.width}px, ${((70 * photo.width) / photo.height).toFixed(1)}dvh)`,
              }),
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- ours, in the right size already */}
            <img
              src={photo.small}
              alt=""
              loading="lazy"
              decoding="async"
              className="absolute inset-0 size-full object-cover"
            />
            {hidden > 0 && index === IN_POST - 1 && (
              <span className="text-title absolute inset-0 grid place-items-center bg-black/55 text-white tabular-nums">
                +{hidden}
              </span>
            )}
          </button>
        ))}
      </div>
      {now && open !== null && (
        <Dialog open onOpenChange={() => setOpen(null)}>
          <DialogContent
            showCloseButton={false}
            aria-describedby={undefined}
            onKeyDown={({ key }) => {
              if (key === "ArrowLeft") go(-1);
              if (key === "ArrowRight") go(1);
            }}
            className="top-0 left-0 flex h-dvh w-full max-w-none translate-none flex-col gap-0 rounded-none bg-black p-0 text-white ring-0 max-sm:p-0 sm:max-h-none sm:max-w-none"
          >
            <DialogTitle className="sr-only">{alt(open)}</DialogTitle>
            <div className="flex h-14 shrink-0 items-center gap-1 px-2">
              <p
                role="status"
                className="flex-1 px-2 text-sm text-white/75 tabular-nums"
              >
                {!one && `${open + 1} of ${photos.length}`}
              </p>
              {!one && (
                <>
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Photo before"
                    disabled={!open}
                    className={light}
                    onClick={() => go(-1)}
                  >
                    <ChevronLeft aria-hidden className="size-6" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Next photo"
                    disabled={open === photos.length - 1}
                    className={light}
                    onClick={() => go(1)}
                  >
                    <ChevronRight aria-hidden className="size-6" />
                  </Button>
                </>
              )}
              <DialogClose asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Close"
                  className={light}
                >
                  <X aria-hidden className="size-5" />
                </Button>
              </DialogClose>
            </div>
            <div className="min-h-0 flex-1 pb-4">
              {/* eslint-disable-next-line @next/next/no-img-element -- ours, in the right size already */}
              <img
                key={now.id}
                src={now.large}
                alt={alt(open)}
                className="size-full object-contain"
              />
            </div>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}
