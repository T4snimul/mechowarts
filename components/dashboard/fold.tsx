"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { FOLD_COOKIE, writeFolded, type TodaySection } from "./fold-cookie";
import { remember } from "./sidebar-cookie";

const Folds = createContext<{
  folded: TodaySection[];
  toggle: (name: TodaySection) => void;
}>({ folded: [], toggle: () => {} });

/** Keeps which parts of Today are folded on this device. */
export function FoldProvider({
  defaultFolded,
  children,
}: {
  defaultFolded: TodaySection[];
  children: ReactNode;
}) {
  const [folded, setFolded] = useState(defaultFolded);
  function toggle(name: TodaySection) {
    const next = folded.includes(name)
      ? folded.filter((other) => other !== name)
      : [...folded, name];
    setFolded(next);
    remember(FOLD_COOKIE, writeFolded(next));
  }
  return <Folds value={{ folded, toggle }}>{children}</Folds>;
}

const contentId = (name: TodaySection) => "today-" + name;
export const foldTitleId = (name: TodaySection) => contentId(name) + "-title";

/** For what folds away. Wide screens have room, so there it always shows. */
export function useFold(name: TodaySection) {
  const open = !useContext(Folds).folded.includes(name);
  return { id: contentId(name), open, hide: open ? "" : "max-lg:hidden" };
}

/** The title of a part of Today. On a phone all of it is the button. */
export function FoldHeader({
  name,
  title,
  note,
  aside,
  className,
}: {
  name: TodaySection;
  title: string;
  /** Stands beside the title while the part is folded. */
  note?: string;
  /** A link beside the title. */
  aside?: ReactNode;
  className?: string;
}) {
  const { toggle } = useContext(Folds);
  const { id, open, hide } = useFold(name);
  return (
    <div
      className={cn(
        "relative isolate flex min-h-11 items-center justify-between gap-x-4 lg:min-h-8",
        className,
      )}
    >
      <h2 id={foldTitleId(name)} className="text-section text-ink min-w-0">
        {title}
      </h2>
      <div className="flex shrink-0 items-center gap-3">
        {note && !open && (
          <span className="text-muted-foreground text-sm lg:hidden">
            {note}
          </span>
        )}
        {aside && <div className={cn("relative z-10", hide)}>{aside}</div>}
        <ChevronDown
          aria-hidden
          className={cn(
            "text-muted-foreground size-5 transition-transform lg:hidden",
            open && "rotate-180",
          )}
        />
      </div>
      <button
        type="button"
        aria-labelledby={foldTitleId(name)}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => toggle(name)}
        className="absolute inset-0 rounded-sm lg:hidden"
      />
    </div>
  );
}

/** A part of Today that folds into its title on a phone. */
export default function FoldSection({
  name,
  title,
  note,
  aside,
  guide,
  className,
  children,
}: {
  name: TodaySection;
  title: string;
  note?: string;
  aside?: ReactNode;
  guide?: string;
  /** Of what is below the title. */
  className?: string;
  children: ReactNode;
}) {
  const { id, hide } = useFold(name);
  return (
    <section
      aria-labelledby={foldTitleId(name)}
      data-guide={guide}
      className="min-w-0"
    >
      <FoldHeader name={name} title={title} note={note} aside={aside} />
      <div id={id} className={cn("pt-2", className, hide)}>
        {children}
      </div>
    </section>
  );
}
