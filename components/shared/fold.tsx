"use client";

import {
  createContext,
  useContext,
  useEffect,
  useEffectEvent,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { ChevronDown } from "lucide-react";
import { remember } from "@/components/dashboard/sidebar-cookie";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { FOLD_COOKIE, writeFolded } from "./fold-cookie";

const Folds = createContext<{
  folded: string[];
  /** Folds these parts away, or opens them. */
  fold: (names: string[], away: boolean) => void;
}>({ folded: [], fold: () => {} });
export const useFolds = () => useContext(Folds);

const NONE: string[] = [];

/** Keeps which parts of the pages are folded. */
export function FoldProvider({
  defaultFolded,
  children,
}: {
  /** From the cookie of this device. Without it, nothing is remembered. */
  defaultFolded?: string[];
  children: ReactNode;
}) {
  const [folded, setFolded] = useState(defaultFolded ?? NONE);
  const keep = !!defaultFolded;
  const value = useMemo(
    () => ({
      folded,
      fold(names: string[], away: boolean) {
        const rest = folded.filter((name) => !names.includes(name));
        const next = away ? [...rest, ...names] : rest;
        setFolded(next);
        if (keep) remember(FOLD_COOKIE, writeFolded(next));
      },
    }),
    [folded, keep],
  );
  return <Folds value={value}>{children}</Folds>;
}

const contentId = (name: string) => "fold-" + name;
export const foldTitleId = (name: string) => contentId(name) + "-title";

/**
 * For what folds away. With `phones` it only does so there, because wide
 * screens have the room for something small beside the rest.
 */
export function useFold(name: string, phones = false) {
  const open = !useFolds().folded.includes(name);
  const hide = open ? "" : phones ? "max-lg:hidden" : "hidden";
  return { id: contentId(name), open, hide };
}

const looks = {
  section: "text-section text-ink",
  /** A part of a section, which has its own title above. */
  part: "text-ink text-base font-semibold",
  label: "text-muted-foreground text-sm font-normal",
};

type Header = {
  /** Its own name in the whole app, of small letters, digits and dashes. */
  name: string;
  title: string;
  /** Stands beside the title while the part is folded. */
  note?: string;
  /** A link or a choice beside the title. */
  aside?: ReactNode;
  /** It only folds on phones. */
  phones?: boolean;
  look?: keyof typeof looks;
  /** The title changes in place, so screen readers say the new one. */
  live?: boolean;
};

/** The title of a part of a page. All of it is the button. */
export function FoldHeader({
  name,
  title,
  note,
  aside,
  phones,
  look = "section",
  live,
  className,
}: Header & { className?: string }) {
  const { fold } = useFolds();
  const { id, open, hide } = useFold(name, phones);
  const Heading = look === "part" ? "h3" : "h2";
  const wide = phones && "lg:hidden";
  return (
    <div
      className={cn(
        // Offset the dashboard scroll container's pt-6.
        "group/fold bg-sheet sticky -top-6 isolate z-20 -my-1 flex min-h-11 items-center justify-between gap-x-4",
        phones && "lg:min-h-8",
        className,
      )}
    >
      <Heading
        id={foldTitleId(name)}
        className={cn("min-w-0 wrap-anywhere", looks[look])}
      >
        <span role={live ? "status" : undefined}>{title}</span>
      </Heading>
      <div className="flex shrink-0 items-center gap-3">
        {note && !open && (
          <span
            className={cn("text-muted-foreground text-sm tabular-nums", wide)}
          >
            {note}
          </span>
        )}
        {aside && <div className={cn("relative z-10", hide)}>{aside}</div>}
        <ChevronDown
          aria-hidden
          className={cn(
            "text-muted-foreground group-hover/fold:text-ink size-5 transition-transform motion-reduce:transition-none",
            wide,
            open && "rotate-180",
          )}
        />
      </div>
      <button
        type="button"
        aria-labelledby={foldTitleId(name)}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => fold([name], open)}
        className={cn("absolute inset-0 rounded-sm", wide)}
      />
    </div>
  );
}

/** A part of a page that folds into its title, and stays so on this device. */
export default function FoldSection({
  id: anchor,
  unframed,
  guide,
  className,
  children,
  ...header
}: Header & {
  /** The children already have their own sheets. */
  unframed?: boolean;
  /** Where a link to this part leads. */
  id?: string;
  /** The name a page guide finds it by. */
  guide?: string;
  /** Of what is below the title. */
  className?: string;
  children: ReactNode;
}) {
  const { name, phones } = header;
  const { fold } = useFolds();
  const { id, open, hide } = useFold(name, phones);
  const section = useRef<HTMLElement>(null);
  const wanted = useRef<HTMLElement>(null);

  // A link that leads to something in here opens it first.
  const follow = useEffectEvent(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    if (open || !target || !section.current?.contains(target)) return;
    wanted.current = target;
    fold([name], false);
  });
  useEffect(() => {
    const onHash = () => follow();
    onHash();
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  useEffect(() => {
    if (!open || !wanted.current) return;
    wanted.current.scrollIntoView();
    wanted.current = null;
  }, [open]);

  return (
    <section
      ref={section}
      id={anchor}
      aria-labelledby={foldTitleId(name)}
      data-guide={guide}
      className={cn("min-w-0 scroll-mt-4", !unframed && "sheet")}
    >
      <FoldHeader {...header} className={unframed ? "bg-page" : undefined} />
      <div id={id} className={cn("pt-2", className, hide)}>
        {children}
      </div>
    </section>
  );
}

/** Folds all of these parts at once, or opens them again. */
export function FoldAll({
  names,
  className,
}: {
  names: string[];
  className?: string;
}) {
  const { folded, fold } = useFolds();
  const closed = names.every((name) => folded.includes(name));
  return (
    <Button
      type="button"
      variant="ghost"
      className={cn("text-action -mx-3 px-3", className)}
      onClick={() => fold(names, !closed)}
    >
      {closed ? "Open all" : "Close all"}
    </Button>
  );
}
