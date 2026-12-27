"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Expand, ImagePlus, Play } from "lucide-react";
import EmptyNote from "@/components/shared/empty-note";
import { Button } from "@/components/ui/button";
import { altText, byYear, photosText, type Memory } from "@/lib/memories/words";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";
import AddPhotos from "./add-photos";
import Cover from "./cover";
import css from "./memories.module.css";
import Viewer from "./viewer";

/** Marks a photo as loaded, so that it comes out of its blurred copy. */
function there(image: HTMLImageElement | null) {
  if (image?.complete) image.dataset.there = "";
}

/** The photos of one series: a moving cover, then every photo by year. */
export default function Album({
  code,
  pictures,
  canAdd,
}: {
  code: string;
  pictures: Memory[];
  canAdd: boolean;
}) {
  const [open, setOpen] = useState<{ id: string; play: boolean } | null>(null);
  const still = useReducedMotion();
  const list = useRef<HTMLDivElement>(null);
  const years = byYear(pictures);
  const dated = years.flatMap(({ year }) => year ?? []);
  const name = code + " Series";
  const several = pictures.length > 1;

  /** The photo grows out of its place in the album, and goes back into it. */
  function change(next: typeof open) {
    const id = next?.id ?? open?.id;
    const place = () =>
      list.current?.querySelector<HTMLElement>(`[data-photo="${id}"]`);
    const show = () => {
      flushSync(() => setOpen(next));
      if (!next) place()?.focus();
    };
    if (still || !document.startViewTransition || (next && open)) return show();
    const mark = (name: string) =>
      place()?.style.setProperty("view-transition-name", name);
    if (next) mark("memory");
    const moving = document.startViewTransition(() => {
      show();
      mark(next ? "" : "memory");
    });
    void moving.finished.finally(() => mark(""));
  }

  if (!pictures.length)
    return (
      <>
        <h1 className="sr-only">Memories of {name}</h1>
        <EmptyNote
          title={`The album of ${name} is empty`}
          action={
            canAdd && (
              <AddPhotos code={code}>
                <Button data-guide="add-photos">
                  <ImagePlus aria-hidden />
                  Add photos
                </Button>
              </AddPhotos>
            )
          }
        >
          {canAdd
            ? "Add the first tour, the last lab and everything between. All of you can add photos."
            : `Its photos will appear here when somebody of ${name} adds them.`}
        </EmptyNote>
      </>
    );

  return (
    <>
      <Cover
        key={code}
        name={name}
        detail={
          photosText(pictures.length) +
          (dated.length > 1
            ? `, ${dated[0]} to ${dated.at(-1)}`
            : dated.length
              ? ", " + dated[0]
              : "")
        }
        pictures={pictures}
        quiet={!!open}
      >
        <Button
          data-guide={several ? "watch" : undefined}
          onClick={() => change({ id: pictures[0].id, play: several })}
        >
          {several ? <Play aria-hidden /> : <Expand aria-hidden />}
          {several ? "Watch" : "See the photo"}
        </Button>
        {canAdd && (
          <AddPhotos code={code}>
            <Button
              data-guide="add-photos"
              variant="ghost"
              className="border-white/50 bg-black/30 text-white hover:bg-black/50 hover:text-white dark:hover:bg-black/50"
            >
              <ImagePlus aria-hidden />
              Add photos
            </Button>
          </AddPhotos>
        )}
      </Cover>
      <div ref={list} data-guide="photos" className="flex flex-col gap-10">
        {/* The cover shows the class photo already, when it is the only one. */}
        {(dated.length ? years : []).map(({ year, pictures: some }) => (
          <section key={year ?? ""} aria-label={year ?? "Class photo"}>
            <h2 className="mb-3 flex items-baseline gap-3">
              <span className="text-title text-ink tabular-nums">
                {year ?? "Class photo"}
              </span>
              {year && (
                <span className="text-muted-foreground text-base tabular-nums">
                  {photosText(some.length)}
                </span>
              )}
            </h2>
            <div className={css.rows}>
              {some.map((picture, i) => (
                <button
                  key={picture.id}
                  type="button"
                  data-photo={picture.id}
                  aria-label={"Open: " + altText(picture, code)}
                  onClick={() => change({ id: picture.id, play: false })}
                  className={cn(
                    css.photo,
                    !i && picture.width > picture.height && css.lead,
                  )}
                  style={
                    {
                      "--shape": picture.width / picture.height,
                      backgroundImage: `url("${picture.blur}")`,
                    } as React.CSSProperties
                  }
                >
                  {/* eslint-disable-next-line @next/next/no-img-element -- ours, in the right size already */}
                  <img
                    src={picture.small}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    ref={there}
                    onLoad={(event) => there(event.currentTarget)}
                    onError={(event) => there(event.currentTarget)}
                  />
                  {picture.caption && (
                    <span className={css.words}>
                      <span className="line-clamp-2 text-sm font-medium">
                        {picture.caption}
                      </span>
                    </span>
                  )}
                </button>
              ))}
            </div>
          </section>
        ))}
      </div>
      {!dated.length && (
        <EmptyNote title="Only the class photo is here so far">
          {canAdd
            ? "Add the first tour, the last lab and everything between. All of you can add photos."
            : `More will appear when somebody of ${name} adds them.`}
        </EmptyNote>
      )}
      {open && (
        <Viewer
          code={code}
          pictures={pictures}
          openId={open.id}
          play={open.play}
          onOpen={(id) => change({ id, play: open.play })}
          onClose={() => change(null)}
        />
      )}
    </>
  );
}
